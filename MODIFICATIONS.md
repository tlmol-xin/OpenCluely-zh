# 修改清单（相对上游 OpenCluely v2.0.8）

本仓库基于 [TechyCSR/OpenCluely](https://github.com/TechyCSR/OpenCluely) v2.0.8 源码，
以下为本仓库相对上游的显著改动。上游许可为 MIT（见 `LICENSE`）；
从 [aliang621z/OpenCluely-CN](https://github.com/aliang621z/OpenCluely-CN) 引入的部分按
Apache-2.0 保留声明（见 `NOTICE` 与 `LICENCE-APACHE-2.0`）。

## 界面汉化（简体中文）

| 文件 | 改动 |
| :-- | :-- |
| `index.html` | `lang="zh-CN"`、标题「OpenCluely 浮条」 |
| `src/App.svelte`、`src/windows/AnswerDeck.svelte`、`src/windows/CommandPill.svelte`、`src/windows/Onboarding.svelte`、`src/windows/SnipperOverlay.svelte`、`src/windows/SettingsDrawer.svelte` | 界面文案直接译为简体中文 |
| `src/components/ModelPicker.svelte`、`src/lib/catalog.ts`、`src/lib/readiness.ts`、`src/lib/chatSync.ts`、`src/lib/markdown.ts` | 模型选择、内建技能名、就绪/Settings 提示、对话同步、代码块按钮中文化；`readiness.ts` 的 `errorNeedsSettingsAction` 兼容中文子串 |
| `src/lib/zh.ts`、`src/lib/zh-localize.ts`（来自 OpenCluely-CN，Apache-2.0 原样引入） | 运行时 DOM 汉化层：约 320 条词典 + 18 条正则，TreeWalker 遍历文本节点与 `placeholder/title/aria-label/alt`，MutationObserver 增量翻译；跳过 `<pre>/<code>/<textarea>/<kbd>` 等，代码块与终端内容保持原文 |
| `src/lib/zh-localize.ts` 等 | 注：OpenCluely-CN 词典按 2.0.3 文案编写，2.0.8 新增文案未在词典中的会回退英文 |
| `src-tauri/tauri.conf.json` | 5 个窗口标题改为 终端 / 答案 / 截图 / 设置 / 引导；`productName`、`identifier`、`version` 不变 |
| `src/stores/app.svelte.ts`、`src-tauri/src/config/settings.rs` | 前端默认 `vadSilenceMs`/`vad_silence_ms` 1800→800 |
| `src-tauri/target/release/nsis/x64/English.nsh`（构建产物模板，每次构建后被重生成） | 安装器 28 条语言串译为简体中文 |

## 本地语音识别：SenseVoice 侧车（新增）

| 文件 | 改动 |
| :-- | :-- |
| `src-tauri/sensevoice/server.py` | SenseVoice-small 本地 STT 侧车（Python 本地 HTTP 服务，端口 17890，`/transcribe` 接收 16 kHz 单声道 WAV）；默认 `model.int8.onnx`，`SENSEVOICE_FP32=1` 可选 fp32；固定最多 8 线程 |
| `sensevoice/server.py` 术语纠错 | 零模型成本的后处理词表：规范表/别名表/停用词表/相邻词成对/编辑距离模糊回退，纠正 dacker→Docker、queubbernet→Kubernetes、readies→Redis、typescript→TypeScript、spring boot、hash map 等 |
| `src-tauri/src/stt/sense_voice.rs` | Rust 侧：侧车生命周期（按 stdin 管道退出）、模型检测（`model.onnx`/`model.int8.onnx`）、健康检查、预热 `prewarm()`、转写请求与错误信息 |
| `src-tauri/src/pipeline.rs`、`src-tauri/src/lib.rs`、`src-tauri/src/stt/mod.rs` | 接入 `SttEngineMode::SenseVoice` 引擎分支；`stt/mod.rs` 引擎模块导出 |

## 本地语音识别：Whisper 路径优化（思路与部分代码来自 OpenCluely-CN，Apache-2.0）

| 文件 | 改动 |
| :-- | :-- |
| `src-tauri/Cargo.toml` | 新增依赖 `ferrous-opencc = { version = "0.4.0", default-features = false, features = ["t2s-conversion"] }`（Apache-2.0，繁→简） |
| `src-tauri/src/stt/whisper.rs` | `normalize_transcript()`（仅 Whisper 判定为中文时以 OpenCC 转简体）；`warmup()` 1 秒静音预热；`load_ms / full_ms / total_ms / chars` 计时日志；语言映射 `zh-cn/zh-hans/chinese/中文/mandarin → zh` |
| `src-tauri/src/pipeline.rs` | `PipelineRuntime::warmup_voice()`：仅本地 Whisper 且模型存在时后台预热 |
| `src-tauri/src/lib.rs` | `setup` 中 `AppState` 就绪后调用 `warmup_voice` |
| `src-tauri/src/stt/vad.rs` | 实时 partial 间隔 900 → 450 ms |
| `src/windows/SettingsDrawer.svelte` | 「停顿等待时间」滑块下限 700 → 400（上限 3200、步进 100 不变） |

## 前后端字符串契约同步

| 文件 | 改动 |
| :-- | :-- |
| `src-tauri/src/lib.rs` | 占位提示改为「正在截取所选区域并分析…」「正在截取屏幕并分析…」「正在读取拖入文件…」；自动输入停止串改为「已停止自动打字」 |
| `src-tauri/src/platform/windows/typer.rs` | 「已停止自动打字」「已停止跟打」 |
| `src-tauri/src/config/chats.rs` | 占位判定兼容中英前缀；`has_default_title` 兼容「对话」；加载占位仍保留英文前缀兼容旧会话与单测 |
| `src/App.svelte` | `handleTyperError` 兼容中英停止串 |

## 未改动的部分

界面汉化只做文案替换与 DOM 翻译，不改上游的截图、采集、对话、自动输入、快捷键等业务逻辑；
上游引擎/路由/更新逻辑保持原样。构建环境文件 `src-tauri/.cargo/config.toml` 增加了本机使用的
crates.io → rsproxy 稀疏索引映射（可不采用，改用官方索引即可）。

## 构建提示

```sh
npx tauri build --bundles nsis -c '{"bundle":{"createUpdaterArtifacts":false}}'
```

构建会重生成 `src-tauri/target/release/nsis/x64/installer.nsi` 与 `English.nsh`：
- `installer.nsi` 的 `; Copy resources` 下默认只有 `WebView2Loader.dll` 一行，需要手动补上
  `libstdc++-6.dll`、`libgcc_s_seh-1.dll`、`libwinpthread-1.dll` 三行的 `File /a "/oname=..."`；
- `English.nsh` 会被重写为英文，需重新汉化后再用 `makensis.exe -V2 installer.nsi` 生成安装包。
