"""SenseVoice-small local STT sidecar for OpenCluely.

Usage: python server.py <model_dir> <port> [language]

Speaks a tiny localhost HTTP protocol:
  GET  /health     -> {"ok": true, "ready": true}
  POST /transcribe -> body is a 16 kHz mono 16-bit WAV; returns {"text": "..."}

The process exits as soon as its stdin pipe closes (i.e. when the app quits).
"""
import io
import json
import os
import re
import sys
import threading
import time
import wave
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import numpy as np
import sherpa_onnx

MODEL_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 17890
LANG = sys.argv[3] if len(sys.argv) > 3 else "zh"
if LANG not in ("auto", "zh", "en", "ja", "ko", "yue"):
    LANG = "auto"

_MODEL_INT8 = os.path.join(MODEL_DIR, "model.int8.onnx")
_MODEL_FP32 = os.path.join(MODEL_DIR, "model.onnx")
# Default to the fast int8 model. fp32 (model.onnx, 938 MB) is kept as an
# optional higher-precision model, enabled with SENSEVOICE_FP32=1 (or when the
# int8 file is absent). Measured on the sample WAVs, fp32 gave no real CER gain
# and was ~20–25% slower, so it is opt-in.
MODEL_PATH = ""
try:
    _p0 = open(_MODEL_INT8, "rb")
    _p0.close()
    MODEL_PATH = _MODEL_INT8
except Exception:
    pass
if os.environ.get("SENSEVOICE_FP32") == "1" or MODEL_PATH == "":
    try:
        _p1 = open(_MODEL_FP32, "rb")
        _p1.close()
        MODEL_PATH = _MODEL_FP32
    except Exception:
        pass
if MODEL_PATH == "":
    MODEL_PATH = _MODEL_INT8
TOKENS_PATH = os.path.join(MODEL_DIR, "tokens.txt")

_THREADS = max(2, min(8, os.cpu_count() or 4))
REC = sherpa_onnx.OfflineRecognizer.from_sense_voice(
    model=MODEL_PATH,
    tokens=TOKENS_PATH,
    num_threads=_THREADS,
    use_itn=True,
    language=LANG,
    debug=False,
)
_LOCK = threading.Lock()
_READY = False


def _decode_wav(data):
    with wave.open(io.BytesIO(data), "rb") as w:
        channels = w.getnchannels()
        width = w.getsampwidth()
        rate = w.getframerate()
        raw = w.readframes(w.getnframes())
    if width != 2:
        raise ValueError(f"unsupported sample width: {width}")
    samples = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if channels > 1:
        samples = samples.reshape(-1, channels)[:, 0]
    if rate != 16000 and samples.size > 0:
        # Linear resample fallback; the app always sends 16 kHz.
        n = int(round(samples.size * 16000.0 / rate))
        xp = np.linspace(0, 1, samples.size, endpoint=False)
        x = np.linspace(0, 1, n, endpoint=False)
        samples = np.interp(x, xp, samples).astype(np.float32)
    return samples


# ---------------------------------------------------------------------------
# Post-processing: common technical-term correction (code words excluded from
# the Chinese-only rule). The SenseVoice model reliably mis-spells many English
# developer terms (dacker/queubbernet/readies/thon/...), so we normalise them
# here. No model cost, no added latency.
# ---------------------------------------------------------------------------

_TERM_CANON = {
    "react": "React",
    "typescript": "TypeScript",
    "javascript": "JavaScript",
    "node.js": "Node.js",
    "nodejs": "Node.js",
    "python": "Python",
    "java": "Java",
    "golang": "Golang",
    "rust": "Rust",
    "c++": "C++",
    "html": "HTML",
    "css": "CSS",
    "sql": "SQL",
    "mysql": "MySQL",
    "postgresql": "PostgreSQL",
    "postgres": "PostgreSQL",
    "sqlite": "SQLite",
    "redis": "Redis",
    "docker": "Docker",
    "kubernetes": "Kubernetes",
    "hashmap": "HashMap",
    "array": "Array",
    "string": "String",
    "boolean": "Boolean",
    "springboot": "Spring Boot",
    "spring boot": "Spring Boot",
    "linux": "Linux",
    "windows": "Windows",
    "git": "Git",
    "api": "API",
    "json": "JSON",
    "yaml": "YAML",
    "onnx": "ONNX",
    "torch": "Torch",
    "numpy": "Numpy",
    "tauri": "Tauri",
    "svelte": "Svelte",
}

_TERM_ALIAS = {
    "readies": "Redis", "readis": "Redis", "redies": "Redis", "radis": "Redis",
    "redice": "Redis", "redis": "Redis",
    "dacker": "Docker", "doker": "Docker", "docer": "Docker", "dockor": "Docker",
    "dorker": "Docker",
    "kubernet": "Kubernetes", "kubernete": "Kubernetes", "kubernetz": "Kubernetes",
    "queubbernet": "Kubernetes", "quebernet": "Kubernetes", "cubernet": "Kubernetes",
    "qbernet": "Kubernetes", "kubbanet": "Kubernetes", "kubernat": "Kubernetes",
    "thon": "Python", "pthon": "Python", "pyton": "Python", "pithon": "Python",
    "pyhton": "Python", "pythen": "Python", "pie thon": "Python",
    "typepescript": "TypeScript", "typescrip": "TypeScript", "typescrpt": "TypeScript",
    "typescripe": "TypeScript", "tipserscript": "TypeScript", "typescrit": "TypeScript",
    "hshmap": "HashMap", "hasmap": "HashMap", "hashmp": "HashMap", "hashmpa": "HashMap",
    "javas cript": "JavaScript", "javascrip": "JavaScript", "jasascript": "JavaScript",
    "springbot": "Spring Boot", "springboo": "Spring Boot", "springboat": "Spring Boot",
    "githab": "GitHub", "githup": "GitHub",
}

_TERM_WORDS_RE = r"[A-Za-z][A-Za-z0-9+#\.\-]*"


def _term_edit(a, b):
    prev = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        cur = [i] + [0] * len(b)
        for j in range(1, len(b) + 1):
            c = 0 if a[i - 1] == b[j - 1] else 1
            cur[j] = min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + c)
        prev = cur
    return prev[len(b)]


def _term_pair_fix(a, b):
    x = a.lower()
    y = b.lower()
    if x == "my" and (y.startswith("sq") or y.startswith("sequ")):
        return "MySQL"
    if x == "spring" and (y.startswith("bo") or y.startswith("b0")):
        return "Spring Boot"
    if x in ("java", "javas") and (y.startswith("scri") or y.startswith("crip")):
        return "JavaScript"
    if x == "type" and (y.startswith("scri") or y.startswith("crip")):
        return "TypeScript"
    if x in ("hash", "hsh", "has", "hax") and y.startswith("map"):
        return "HashMap"
    if x == "node" and y in ("js", "j.s", "js.", "gs"):
        return "Node.js"
    if x in ("kuber", "kubber", "quber", "cuber", "queber", "kube", "kubba", "qber") and y.startswith("net"):
        return "Kubernetes"
    if x == "git" and y in ("hub", "hab", "hup"):
        return "GitHub"
    return None


_TERM_STOP = {
    "strong", "sting", "spring", "springs", "prints", "point", "points", "class",
    "const", "float", "break", "return", "import", "export", "define", "module",
    "object", "parent", "public", "static", "while", "write", "white", "world",
    "worker", "workes", "ready", "reads", "reach", "reaction", "reacts", "server",
    "source", "order", "other", "every", "never", "under", "index", "input",
}


def _term_fix_wrod(word):
    low = word.lower()
    if low in _TERM_ALIAS:
        return _TERM_ALIAS[low]
    if low in _TERM_CANON:
        return _TERM_CANON[low]
    if len(low) < 4 or low in _TERM_STOP:
        return word
    best = None
    best_d = 99
    for cand in _TERM_CANON:
        if " " in cand or len(cand) < 4:
            continue
        # Fuzzy fallback: same first two letters and same last letter, small
        # relative edit distance. Prevents common words (spring/reach/...) from
        # being "corrected" into tech terms.
        if cand[:2] != low[:2] or cand[-1] != low[-1]:
            continue
        if abs(len(cand) - len(low)) > 2:
            continue
        small = min(len(cand), len(low))
        d = _term_edit(low, cand)
        if small <= 5 and d > 1:
            continue
        if d > 3:
            continue
        if d * 100 > small * 30:
            continue
        if d < best_d:
            best = cand
            best_d = d
    if best is not None:
        return _TERM_CANON[best]
    return word


def _term_fix(text):
    if not text:
        return text
    toks = []
    for m in re.finditer(_TERM_WORDS_RE, text):
        s, e = m.span()
        toks.append((s, e, m.group(0)))
    out = []
    pos = 0
    i = 0
    n = len(toks)
    while i < n:
        s, e, w = toks[i]
        if i + 1 < n:
            s2, e2, w2 = toks[i + 1]
            mid = text[e:s2]
            if mid == "" or mid.strip() == "":
                rep = _term_pair_fix(w, w2)
                if rep is not None:
                    out.append(text[pos:s])
                    out.append(rep)
                    pos = e2
                    i += 2
                    continue
        out.append(text[pos:s])
        out.append(_term_fix_wrod(w))
        pos = e
        i += 1
    out.append(text[pos:])
    return "".join(out)


def transcribe(data):
    samples = _decode_wav(data)
    if samples.size == 0:
        return ""
    with _LOCK:
        stream = REC.create_stream()
        stream.accept_waveform(16000, samples)
        REC.decode_stream(stream)
        return _term_fix(stream.result.text.strip())


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        pass

    def _send(self, code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path.startswith("/health"):
            self._send(200, {"ok": True, "ready": _READY, "lang": LANG})
        else:
            self._send(404, {"error": "not found"})

    def do_POST(self):
        if not self.path.startswith("/transcribe"):
            self._send(404, {"error": "not found"})
            return
        try:
            length = int(self.headers.get("Content-Length") or "0")
            data = self.rfile.read(length)
            t0 = time.time()
            text = transcribe(data)
            ms = int((time.time() - t0) * 1000)
            self._send(200, {"text": text, "ms": ms})
        except Exception as exc:  # noqa: BLE001
            try:
                self._send(500, {"error": f"{type(exc).__name__}: {exc}"})
            except Exception:
                pass


def _watch_stdin():
    try:
        sys.stdin.buffer.read()
    except Exception:
        pass
    os._exit(0)


def main():
    global _READY
    # Touch the model once so the first real request does not pay lazy init cost.
    try:
        rec_warm = REC.create_stream()
        rec_warm.accept_waveform(16000, np.zeros(8000, dtype=np.float32))
        REC.decode_stream(rec_warm)
    except Exception:
        pass
    _READY = True
    if os.environ.get("SENSEVOICE_NO_WATCHDOG") != "1":
        threading.Thread(target=_watch_stdin, daemon=True).start()
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    srv.daemon_threads = True
    srv.serve_forever()


if __name__ == "__main__":
    main()
