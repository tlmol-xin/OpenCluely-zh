//! Local SenseVoice-small engine (via sherpa-onnx) served by a tiny Python sidecar.
//!
//! The Tauri app talks to the sidecar over 127.0.0.1 HTTP: one request per
//! finalized utterance. The sidecar stays warm for the life of the app and exits
//! as soon as the app closes its stdin pipe.

use crate::config::settings::AppSettings;
use serde::Deserialize;
use std::fs;
use std::io::Write;
use std::net::{Ipv4Addr, SocketAddr, TcpStream};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::sync::{Mutex, OnceLock};
use std::time::{Duration, Instant};

const SENSE_VOICE_PORT: u16 = 17890;
const SERVER_SCRIPT: &str = include_str!("../../sensevoice/server.py");

static SIDECAR: OnceLock<Mutex<Option<Child>>> = OnceLock::new();

fn sidecar_cell() -> &'static Mutex<Option<Child>> {
    SIDECAR.get_or_init(|| Mutex::new(None))
}

#[derive(Debug, Deserialize)]
struct TranscribeReply {
    text: Option<String>,
    error: Option<String>,
}

pub fn model_dir(models_dir: &Path) -> PathBuf {
    models_dir.join("sensevoice")
}

pub fn model_path(models_dir: &Path) -> PathBuf {
    let dir = model_dir(models_dir);
    let fp32 = dir.join("model.onnx");
    if fp32.is_file() {
        return fp32;
    }
    dir.join("model.int8.onnx")
}

pub fn model_ready(models_dir: &Path) -> bool {
    let dir = model_dir(models_dir);
    (dir.join("model.onnx").is_file() || dir.join("model.int8.onnx").is_file())
        && dir.join("tokens.txt").is_file()
}

fn port_accepts() -> bool {
    let addr = SocketAddr::from((Ipv4Addr::LOCALHOST, SENSE_VOICE_PORT));
    TcpStream::connect_timeout(&addr, Duration::from_millis(150)).is_ok()
}

fn python_exe(settings: &AppSettings) -> PathBuf {
    if let Some(custom) = settings
        .sense_voice_python
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
    {
        return PathBuf::from(custom);
    }
    if let Ok(env_py) = std::env::var("SENSEVOICE_PYTHON") {
        if !env_py.trim().is_empty() {
            return PathBuf::from(env_py);
        }
    }
    for candidate in [
        r"D:\Python311\python.exe",
        r"C:\Python311\python.exe",
        r"C:\Python312\python.exe",
    ] {
        let path = Path::new(candidate);
        if path.is_file() {
            return path.to_path_buf();
        }
    }
    PathBuf::from("python")
}

fn write_server_script(dir: &Path) -> Result<PathBuf, String> {
    let script = dir.join("server.py");
    let needs_write = match fs::read_to_string(&script) {
        Ok(existing) => existing != SERVER_SCRIPT,
        Err(_) => true,
    };
    if needs_write {
        fs::write(&script, SERVER_SCRIPT)
            .map_err(|e| format!("failed writing SenseVoice sidecar script: {e}"))?;
    }
    Ok(script)
}

fn spawn_sidecar(settings: &AppSettings, models_dir: &Path) -> Result<(), String> {
    if !model_ready(models_dir) {
        return Err(format!(
            "SenseVoice model is not installed at {}",
            model_dir(models_dir).display()
        ));
    }
    let dir = model_dir(models_dir);
    let script = write_server_script(&dir)?;
    let python = python_exe(settings);
    let lang = {
        let l = settings.whisper_language.trim().to_ascii_lowercase();
        if matches!(l.as_str(), "zh" | "en" | "ja" | "ko" | "yue") {
            l
        } else {
            "zh".to_string()
        }
    };

    let log_path = dir.join("server.log");
    let log = fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(&log_path)
        .ok();

    let mut cmd = Command::new(&python);
    cmd.arg("-u")
        .arg(&script)
        .arg(&dir)
        .arg(SENSE_VOICE_PORT.to_string())
        .arg(&lang)
        .stdin(Stdio::piped())
        .stdout(Stdio::null())
        .stderr(match log {
            Some(file) => Stdio::from(file),
            None => Stdio::null(),
        });
    // Keep the sidecar windowless, and avoid flashing a console for python.exe.
    #[cfg(target_os = "windows")]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        cmd.creation_flags(CREATE_NO_WINDOW);
    }

    let child = cmd
        .spawn()
        .map_err(|e| format!("failed to start SenseVoice sidecar ({}): {e}", python.display()))?;
    tracing::info!(
        python = %python.display(),
        port = SENSE_VOICE_PORT,
        "started SenseVoice sidecar"
    );
    let mut guard = sidecar_cell()
        .lock()
        .map_err(|_| "sensevoice sidecar lock poisoned".to_string())?;
    *guard = Some(child);
    Ok(())
}

/// Start the sidecar ahead of the first utterance so its model load is hidden
/// behind the user speaking. Safe to call repeatedly and cheap when healthy.
pub fn prewarm(settings: &AppSettings, models_dir: &Path) {
    if !model_ready(models_dir) || port_accepts() {
        return;
    }
    if let Err(err) = spawn_sidecar(settings, models_dir) {
        tracing::warn!(error = %err, "SenseVoice prewarm failed");
    }
}

fn ensure_running(settings: &AppSettings, models_dir: &Path) -> Result<(), String> {
    let mut guard = sidecar_cell()
        .lock()
        .map_err(|_| "sensevoice sidecar lock poisoned".to_string())?;
    if let Some(child) = guard.as_mut() {
        match child.try_wait() {
            Ok(None) => return Ok(()),
            Ok(Some(_)) => *guard = None,
            Err(err) => return Err(format!("failed checking SenseVoice sidecar: {err}")),
        }
    }
    if port_accepts() {
        return Ok(());
    }
    drop(guard);
    spawn_sidecar(settings, models_dir)
}

fn log_tail(models_dir: &Path, max_lines: usize) -> String {
    let log_path = model_dir(models_dir).join("server.log");
    let Ok(text) = fs::read_to_string(log_path) else {
        return String::new();
    };
    let lines: Vec<&str> = text.lines().rev().take(max_lines).collect();
    lines.into_iter().rev().collect::<Vec<_>>().join(" | ")
}

pub async fn transcribe(
    client: &reqwest::Client,
    settings: &AppSettings,
    models_dir: &Path,
    samples_16khz: &[f32],
) -> Result<String, String> {
    if samples_16khz.is_empty() {
        return Ok(String::new());
    }
    if !model_ready(models_dir) {
        return Err(format!(
            "SenseVoice model is not installed at {}",
            model_dir(models_dir).display()
        ));
    }
    ensure_running(settings, models_dir)?;

    let health_url = format!("http://127.0.0.1:{SENSE_VOICE_PORT}/health");
    let deadline = Instant::now() + Duration::from_secs(45);
    let mut last_err = String::new();
    loop {
        match client
            .get(&health_url)
            .timeout(Duration::from_millis(600))
            .send()
            .await
        {
            Ok(resp) if resp.status().is_success() => {
                if let Ok(body) = resp.json::<serde_json::Value>().await {
                    if body.get("ready").and_then(|v| v.as_bool()) == Some(true) {
                        break;
                    }
                }
            }
            Ok(resp) => last_err = format!("health HTTP {}", resp.status()),
            Err(e) => last_err = e.to_string(),
        }
        if Instant::now() >= deadline {
            return Err(format!(
                "SenseVoice sidecar did not become ready: {last_err}{}",
                {
                    let tail = log_tail(models_dir, 4);
                    if tail.is_empty() {
                        String::new()
                    } else {
                        format!(" ({tail})")
                    }
                }
            ));
        }
        tokio::time::sleep(Duration::from_millis(120)).await;
    }

    let wav = crate::stt::cloud_stt::encode_pcm16_wav(samples_16khz, 16_000);
    let url = format!("http://127.0.0.1:{SENSE_VOICE_PORT}/transcribe");
    let resp = client
        .post(&url)
        .header("Content-Type", "audio/wav")
        .timeout(Duration::from_secs(120))
        .body(wav)
        .send()
        .await
        .map_err(|e| format!("SenseVoice request failed: {e}"))?;
    let status = resp.status();
    let reply: TranscribeReply = resp
        .json()
        .await
        .map_err(|e| format!("SenseVoice response decode failed: {e}"))?;
    if !status.is_success() {
        return Err(format!(
            "SenseVoice HTTP {status}: {}",
            reply.error.unwrap_or_else(|| "unknown error".to_string())
        ));
    }
    if let Some(err) = reply.error {
        return Err(format!("SenseVoice error: {err}"));
    }
    let text = reply.text.unwrap_or_default().trim().to_string();
    if text.is_empty() {
        return Ok(String::new());
    }
    let _ = std::io::stdout().flush();
    Ok(text)
}

/// Test hook: stop a sidecar spawned by this process.
pub fn shutdown() {
    if let Ok(mut guard) = sidecar_cell().lock() {
        if let Some(mut child) = guard.take() {
            let _ = child.kill();
            let _ = child.wait();
        }
    }
}
