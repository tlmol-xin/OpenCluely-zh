// Modified for OpenCluely-CN (new file): runtime Chinese dictionary + regex rules.
// 中文字典：key 为界面上的英文原文（渲染后的文本节点内容，空白已归一化），value 为中文。
// 只翻译“用户可见文案”，代码、快捷键、模型名、URL 保持原样。

export const DICT: Record<string, string> = {
  // ── Onboarding / 首次设置 ─────────────────────────────
  'First-Time Setup': '首次设置',
  'Initializing Invisible Copilot': '正在初始化隐身助手',
  'Loading @OpenCluely ·': '正在加载 @OpenCluely ·',
  'Undetectable AI Copilot Built for Live Screens': '为实时屏幕打造的隐身 AI 助手',
  'Zero accounts, zero telemetry. OpenCluely hides from Zoom, Teams, Meet, Discord & OBS, hears audio invisibly offline, and types clean code without touching your clipboard.':
    '无需账号、无遥测。OpenCluely 在 Zoom、Teams、Meet、Discord 与 OBS 中不可见，可离线隐身收听音频，并能输出干净代码而不会动你的剪贴板。',
  'Invisible Overlay:': '隐身浮层：',
  'Hidden on recordings; clicking controls never triggers browser tab-switch alerts.':
    '录制中同样隐藏；点击控件不会触发浏览器的「标签页切换」提示。',
  'Invisible Audio Input': '隐身音频输入',
  'Listen Audio': '收听音频',
  'Silent mic + speaker loopback capture offline via Whisper — zero cloud keys.':
    '离线用 Whisper 采集麦克风与系统声音——无需任何云端密钥。',
  'Stealth Screen & Focus': '隐身屏幕与焦点',
  'Invisible on Screen Share': '屏幕共享中不可见',
  'Invisible on Zoom, Teams, Meet, Discord & OBS': '在 Zoom、Teams、Meet、Discord 与 OBS 中不可见',
  'Offline Voice & Quick Shortcuts': '离线语音与快捷操作',
  'Pick your private offline speech model (no cloud key needed). Download or switch models anytime in Settings.':
    '选择本地离线语音模型（不需要云端密钥）。可随时在设置中下载或切换。',
  'Select Area': '框选区域',
  'Whole Screen': '整屏',
  'Snip & Code Auto-Type': '截图与代码自动输入',
  'Instant screen/area OCR, clean Code Sidebar & Play/Pause humanized typing.':
    '屏幕/区域即时 OCR、干净的代码侧栏，以及可暂停的拟人化输入。',
  'Connect Your AI Engine': '连接你的 AI 引擎',
  'Pick a default provider & paste your key, or switch anytime among 7 providers in Settings (':
    '选择默认服务商并粘贴密钥，或随时在设置中切换 7 家服务商（',
  '— focused on fast, private, local-first desktop AI tools built in Rust, Tauri, and Svelte.':
    '——专注用 Rust、Tauri 与 Svelte 打造快速、私密、本地优先的桌面 AI 工具。',
  'API Key': 'API 密钥',
  'Save Key': '保存密钥',
  'Saved': '已保存',
  'Key Stored Securely': '密钥已安全保存',
  'Stored locally in Windows Credential Manager · Starts with':
    '仅保存在本机 Windows 凭据管理器中 · 密钥以',
  'Stored locally in Windows Credential Manager · Optional URL & extra options in Settings':
    '仅保存在本机 Windows 凭据管理器中 · 自定义 URL 与更多选项在设置里',
  'No API key needed — connects directly to local Ollama at':
    '无需 API 密钥——直接连接本机 Ollama：',
  'Protected': '已保护',
  'Continue': '继续',
  'Back': '返回',
  'Settings': '设置',
  'Launch OpenCluely': '启动 OpenCluely',
  'Skip →': '跳过 →',

  // ── Settings / 设置 ──────────────────────────────────
  'Preferences': '偏好设置',
  'AI Models': 'AI 模型',
  'Global Shortcuts': '全局快捷键',
  'Windows Notes': 'Windows 说明',
  'Windows x64': 'Windows 64 位',
  'AI API key not set — configure in Settings...': '未设置 API 密钥 —— 请在设置里配置…',
  'Listening... speak or type follow-up in this session...': '正在聆听… 直接说或输入追问…',
  'Ask follow-up in same session (text or mic)...': '在同一会话里追问（文字或麦克风）…',
  'Save': '保存',
  'Cancel': '取消',
  'Quit': '退出',
  'OK': '确定',
  'Download': '下载',
  'Downloading': '下载中',
  'Download failed (': '下载失败（',
  'Paused': '已暂停',
  'Ready': '就绪',
  'Active': '已启用',
  'Experimental': '实验性',
  'Key Stored': '密钥已保存',
  'Reset All Settings': '重置所有设置',
  'Reset Defaults': '恢复默认',
  'Start from Onboarding': '重新运行新手引导',
  'Setup Wizard & Factory Defaults': '新手引导与出厂默认',
  'Re-run the welcome walkthrough or restore all app preferences to default values.':
    '重新运行欢迎引导，或把所有偏好恢复为默认值。',
  'Hide from Screen Share & Recording': '在屏幕共享与录制中隐藏',
  'Hidden from Zoom, Meet, Teams, Discord & OBS without stealing window focus.':
    '在 Zoom、Meet、Teams、Discord 与 OBS 中隐藏，且不抢走窗口焦点。',
  'Click Through Overlay': '浮层点击穿透',
  'Mouse clicks pass straight through Toolbar & Answer Box':
    '鼠标点击直接穿透工具栏与回答框',
  'Lets you click buttons behind OpenCluely without moving it. Press Alt+A anytime to turn clicks back on. Settings stays clickable.':
    '可以直接点击 OpenCluely 后面的按钮而无需移开它。随时按 Alt+A 恢复点击。设置窗口始终可点击。',
  'Never Steal Keyboard Focus': '从不抢走键盘焦点',
  'Keeps your active browser or editor selected when you click toolbar buttons, so sites don\'t notice you clicked another window.':
    '点击工具栏按钮时，浏览器或编辑器保持为活动窗口，网站不会察觉你点过别的窗口。',
  'Prevents "tab switched" browser alerts when clicking buttons':
    '防止点击按钮时触发浏览器「标签页已切换」警告',
  'Sound Input Source': '声音输入源',
  'Listen to your mic, computer audio, or both': '收听麦克风、电脑声音，或两者',
  'Pick "Both" for live calls/interviews, "Computer Speaker Only" to capture video/meeting audio, or "Microphone Only" for voice chat.':
    '「两者」适合实时通话/面试，「仅电脑声音」用于采集视频/会议音频，「仅麦克风」用于语音对话。',
  'Voice Recognition Engine': '语音识别引擎',
  '14 languages supported': '支持 14 种语言',
  'Free offline transcription or cloud API': '免费离线转写，或使用云端 API',
  'Choose Offline Voice to convert speech to text privately on your PC with zero API cost, or pick a cloud service if you already have a key.':
    '选择「离线语音」可完全在本机把语音转成文字，零 API 费用；若你已有密钥也可选择云端服务。',
  'Offline Voice Models (No Key Needed)': '离线语音模型（无需密钥）',
  'Download once to turn speech into text locally on your PC. Small (~190 MB) works well on any laptop; Base (~60 MB) is fastest.':
    '下载一次即可在本机把语音转成文字。Small（约 190 MB）在各种笔记本上都够用；Base（约 60 MB）速度最快。',
  'Cloud Speech API Key (': '云端语音 API 密钥（',
  'Fast Local Screen Reader': '本地快速读屏',
  'Reads screen text locally (<60ms) before uploading images':
    '上传图片前先在本机读取屏幕文字（<60ms）',
  'Extracts text right on your PC first so AI answers faster using less data. Turn off to always send full screenshot images instead.':
    '先在本机提取文字，让 AI 回答更快、更省流量。关闭后则始终发送完整截图。',
  'Auto-Watch Screen Changes': '自动监视屏幕变化',
  'Polls screen pixel hashes and auto-solves on visible changes (use Snap/Snip for exact control)':
    '轮询屏幕像素哈希，画面变化时自动解答（需要精确控制时用截屏/框选）',
  'How it works: every 2.5s it captures your full desktop, computes a fast sampled pixel hash, and triggers OCR/AI whenever pixels differ from the last frame. Can fire when switching tabs or flickering — manual Snap (Ctrl+Shift+S) or Snip (Ctrl+Shift+A) stays exact.':
    '原理：每 2.5 秒抓一次整个桌面，计算抽样像素哈希，画面与上一帧不同就触发 OCR/AI。切换标签页或画面闪烁时也可能误触发——手动截屏（Ctrl+Shift+S）或框选（Ctrl+Shift+A）更精确。',
  'Select Area (': '框选区域（',
  'Whole Screen (': '整屏（',
  'Auto-Type Controls': '自动输入控制',
  'Auto-Type Speed (': '自动输入速度（',
  'Controls typing speed when you click the Keyboard/Type button. Slower speeds look more natural in live editors.':
    '控制点击「键盘/输入」按钮后的打字速度。慢一些在实时编辑器里更像真人。',
  'Auto-Type Countdown (': '自动输入倒计时（',
  'Live countdown before typing starts so you can click your editor':
    '开始输入前的实时倒计时，方便你先点好编辑器',
  'Shows a live countdown in the Answer Deck after clicking Type (default 5 seconds). Set to 0s to begin typing immediately.':
    '点击「输入」后在回答区显示实时倒计时（默认 5 秒）。设为 0 秒则立即开始输入。',
  'Pause Wait Time (': '停顿等待时间（',
  'How long to wait after someone stops talking': '对方停止说话后等待多久',
  'Higher values wait longer during natural breathing pauses so a question isn\'t split into two incomplete parts.':
    '数值越大，遇到自然换气停顿时等待越久，避免一个问题被切成两半。',
  'Match Code Editor Auto-Indent': '匹配编辑器自动缩进',
  'Prevents double spaces when auto-typing into IDEs': '避免向 IDE 自动输入时出现双倍空格',
  'VS Code, LeetCode, and online editors auto-indent after Enter. When ON, OpenCluely clears the editor\'s guessed indent on each newline and types the snippet\'s exact spaces so Python dedents and brace languages stay aligned.':
    'VS Code、LeetCode 等在线编辑器会在回车后自动缩进。开启后，OpenCluely 会在每次换行时清除编辑器猜测的缩进，按代码片段里的真实空格输入，让 Python 正确退格、括号类语言保持对齐。',
  'Tap-to-Type Mode': '按键输入模式',
  'Tap': '按键',
  'Type': '输入',
  'Test': '测试',
  'Pause': '暂停',
  'Play / Pause / End': '播放 / 暂停 / 结束',
  'Adds a Tap checkbox to code snippets so any key you type outputs the next snippet character':
    '在代码片段上加「按键」勾选框，你每敲一个键就输出片段的下一个字符',
  'How it works: when enabled and ticked on a snippet in the Code Sidebar, Windows installs a temporary low-level keyboard hook that intercepts printable letters, numbers, and Space (ignoring Ctrl/Alt/Win shortcuts) and types one character of the selected snippet per tap — matching your exact hand pace and pausing whenever you stop. Press Esc or untick the snippet box to stop anytime.':
    '原理：开启并在代码侧栏勾选某个片段后，Windows 会临时装一个低级键盘钩子，拦截可打印字母、数字和空格（忽略 Ctrl/Alt/Win 快捷键），你每敲一次就输出该片段的一个字符——完全跟随你的手速，停手即暂停。随时按 Esc 或取消勾选即可停止。',
  'Default Answer Style': '默认回答风格',
  'Sets the default answering style (Coding, System Design, Behavioral, Quiz, etc.). General questions always still work.':
    '设置默认回答风格（编码、系统设计、行为面、测验等）。通用问题始终可用。',
  'Preferred Coding Language': '首选编程语言',
  'Used when writing code solutions unless the question specifically asks for another language.':
    '在写代码解答时使用，除非题目明确要求其他语言。',
  'Tailors how OpenCluely formats solutions': '决定 OpenCluely 以什么格式组织答案',
  'Pick Answer Style & Language': '选择回答风格与语言',
  'Window Visibility / Transparency (': '窗口可见度 / 透明度（',
  'Solid Background (Higher Privacy)': '纯色背景（更高隐私）',
  'Switches the frosted glass look to a crisp dark solid panel while keeping screen-share invisibility enabled.':
    '把磨砂玻璃外观换成清晰的深色纯色面板，同时保持屏幕共享隐身。',
  'Turns off see-through glass blur for extra compatibility': '关闭透明磨砂模糊，提升兼容性',
  'Lower makes the overlay more see-through so text behind it stays readable; higher makes answers easier to read.':
    '数值越低浮层越透明、后面的内容越清楚；数值越高回答越清晰。',
  'Your Resume & Role Context (Optional)': '你的简历与岗位背景（可选）',
  'Saved only on your PC so AI can tailor interview/meeting replies to your background. You can also drop a .txt/.md resume file here.':
    '只保存在本机，用于让 AI 结合你的背景定制面试/会议回答。也可以把 .txt/.md 简历拖到这里。',
  'Drop .txt / .md resume file to import into Candidate Profile':
    '拖入 .txt / .md 简历文件以导入候选人档案',
  'Save Local Profile': '保存本地档案',
  'One Connected Session': '一个连续会话',
  'Active mode:': '当前模式：',
  'Live Voice & Mic Chat (': '实时语音与麦克风对话（',
  'Quick Start (0 to 10 Workflow)': '快速上手（0 到 10 全流程）',
  '— screen, snips, voice, dropped files, and follow-ups stay in the selected chat until deleted; switch chats with':
    '——屏幕、截图、语音、拖入的文件与追问都会留在所选对话中，直到你删除；用',
  '— opens Answer Box with live captions & voice dictation in the same session.':
    '——在同一会话中打开回答框，带实时字幕与语音听写。',
  '— opens Answer Box with loading indicator and puts clean comment-free code in the right Code Sidebar.':
    '——打开带加载指示的回答框，并把无注释的干净代码放进右侧代码侧栏。',
  '— click': '—— 点击',
  'in the Code Sidebar and control it with': '在代码侧栏中，并用',
  '":00-":59': '":00-":59',
  'Administrator Windows:': '管理员权限的 Windows：',
  'Windows blocks standard apps from auto-typing into apps running as Administrator. If blocked, OpenCluely copies your snippet to clipboard automatically so you can press':
    'Windows 禁止普通程序向以管理员身份运行的窗口自动输入。若被拦截，OpenCluely 会自动把片段复制到剪贴板，你只需按',
  'SmartScreen on Direct Downloads:': '直接下载时的 SmartScreen：',
  'Unsigned public builds show': '未签名的公开版本会显示',
  'on first install until signed with an Authenticode certificate.':
    '（首次安装时），直到使用 Authenticode 证书签名。',
  'More info → Run anyway': '更多信息 → 仍要运行',
  'OpenCluely Repo': 'OpenCluely 仓库',
  'Author & Maintainer': '作者与维护者',
  'Built & maintained by': '由以下作者构建与维护',
  'Open Source Creator': '开源作者',
  'Website · techycsr.dev': '官网 · techycsr.dev',
  'GitHub · @TechyCSR': 'GitHub · @TechyCSR',
  'X · @OpenCluely': 'X · @OpenCluely',
  '@OpenCluely V2 · 100% Local & Private': '@OpenCluely V2 · 100% 本地与私密',
  '100% private, screen-share invisible desktop AI copilot with zero telemetry or cloud accounts.':
    '100% 私密、屏幕共享不可见的桌面 AI 助手，无任何遥测与云账号。',

  // ── Answer Deck / 回答区 ─────────────────────────────
  'Answer': '回答',
  'Code Sidebar': '代码侧栏',
  'New Chat': '新对话',
  'Open AI Models & API Keys': '打开 AI 模型与 API 密钥',
  'Analyzing context & generating answer...': '正在分析上下文并生成回答…',
  'Drop image or text/code file to solve in this session': '拖入图片或文本/代码文件，在本会话中解答',
  'Saved chats stay stored until you delete them. Switch chats anytime with':
    '已保存的对话会一直保留，直到你删除。随时用以下快捷键切换对话',
  '— whatever chat is open receives your Screen, Snip, Voice, Drop, and Follow-up questions.':
    '——当前打开的对话会接收你的屏幕、截图、语音、拖入文件与追问。',
  'Set in Settings': '在设置中设置',
  '· comment-free ready': '· 无注释代码已就绪',
  'Code (': '代码（',
  'ms read': '毫秒读取',
  'streaming': '流式输出',
  'Cancelled': '已取消',

  // ── Pill / Snipper / 其它 ────────────────────────────
  'Snap': '截屏',
  'LIVE': '实时',
  'Drag across region to capture & solve · Esc or Right-Click to cancel':
    '拖动框选区域即可截取并解答 · Esc 或右键取消',

  // ── 补充：文本节点（扫描漏网）────────────────────────
  Copy: '复制',
  Resume: '继续',
  'Set an AI Key': '设置 AI 密钥',
  'No diagnostic entries matching filter.': '没有匹配该筛选条件的诊断日志。',
  'Offline Voice & Screen:': '离线语音与屏幕：',
  'Diagnostics Logger (': '诊断日志（',
  'Local Whisper audio + fast Windows OCR + Code Sidebar & Play/Pause typing.':
    '本地 Whisper 语音 + 快速 Windows OCR + 代码侧栏与播放/暂停输入。',
  'Enable ordered fallback providers. Keys save directly into Windows Credential Manager.':
    '启用按顺序排列的备用服务商。密钥直接保存到 Windows 凭据管理器。',
  'How fast Play/Pause types code into your editor': '播放/暂停把代码敲进编辑器的速度',
  'directly on the floating toolbar; drag empty spaces on the toolbar to move it anywhere.':
    '可直接在浮动工具栏上操作；拖动工具栏的空白处即可把它移到任意位置。',
  'You see OpenCluely normally on your monitor, while anyone watching your screen share or recording sees only your desktop behind it.':
    '你自己在屏幕上能正常看到 OpenCluely，而任何观看你屏幕共享或录制画面的人，只会看到它背后的桌面。',
  stars: '星标',
  downloads: '下载量',

  // ── 补充：占位符 / 悬浮提示（title、placeholder、aria-label）──
  'What does this do?': '这是做什么的？',
  'Audio channel mode: Dual / Loopback / Mic': '音频通道模式：双路 / 系统声音 / 麦克风',
  'Azure Speech Key': 'Azure 语音密钥',
  'Base URL': '基础 URL',
  'Clear logs': '清空日志',
  'Click through overlay — clicks pass through Toolbar & Answer Box (Alt+A)':
    '点击穿透浮层——鼠标点击直接穿过工具栏与答案框（Alt+A）',
  'Copy latest full answer': '复制最近一次的完整回答',
  'Copy snippet to clipboard': '复制代码片段到剪贴板',
  'Delete active chat': '删除当前对话',
  Dismiss: '关闭',
  'Dismiss error': '关闭错误提示',
  'End auto-typing (Esc)': '结束自动输入（Esc）',
  'Hide Answer Box': '隐藏答案框',
  'Hide OpenCluely (Ctrl+Shift+V · Panic clear Ctrl+Alt+Q)':
    '隐藏 OpenCluely（Ctrl+Shift+V · 紧急清屏 Ctrl+Alt+Q）',
  'How Auto-Watch actually works': '自动盯屏究竟是怎么工作的',
  'How Tap-to-Type actually works': '轻敲输入究竟是怎么工作的',
  'Model ID': '模型 ID',
  'Next saved chat': '下一个已保存对话',
  'Open Answer & Chat window (Ctrl+Shift+C)': '打开答案与对话窗口（Ctrl+Shift+C）',
  'Open TechyCSR/OpenCluely on GitHub': '在 GitHub 打开 TechyCSR/OpenCluely',
  'Paste Deepgram API Key': '粘贴 Deepgram API 密钥',
  'Paste key resume highlights / projects (stored strictly locally)...':
    '粘贴简历亮点 / 项目经历（仅保存在本地）...',
  'Pause auto-typing': '暂停自动输入',
  'Previous saved chat': '上一个已保存对话',
  'Refresh logs': '刷新日志',
  'Region (e.g. eastus)': '区域（如 eastus）',
  'Reset all settings to default values': '把所有设置恢复为默认值',
  'Resume auto-typing (Play)': '继续自动输入（播放）',
  'Settings & API Keys (Ctrl+,)': '设置与 API 密钥（Ctrl+,）',
  'Show/hide extracted code snippets sidebar': '显示/隐藏提取出的代码片段侧栏',
  'Star TechyCSR/OpenCluely on GitHub': '在 GitHub 上给 TechyCSR/OpenCluely 点星',
  'Start a new saved chat (previous chats remain accessible via < >)':
    '新建一个已保存对话（旧对话可通过 < > 访问）',
  'Start typing immediately': '立即开始输入',
  'Tap-to-Type: tick to output this snippet 1 char per keystroke (Esc stops)':
    '轻敲输入：勾选后每按一次键输出该片段的一个字符（Esc 停止）',
  'Target Role (e.g. Senior Systems Engineer)': '目标岗位（如 高级系统工程师）',

  // —— 设置页 / 数据数组里的文案（静态扫描补全）——
  'About': '关于',
  'AI Engine': 'AI 引擎',
  'Privacy': '隐私',
  'Voice & Ready': '语音与就绪',
  'Audio & Whisper': '音频与 Whisper',
  'Skills & Profile': '技能与档案',
  'Stealth & Keys': '隐身与密钥',
  'Guide & Logs': '指南与日志',
  'Invisible on Share': '共享中不可见',
  'Visible on Share': '共享中可见',
  'Fast multimodal default via Google AI Studio key.':
    '通过 Google AI Studio 密钥启用的快速多模态默认模型。',
  'Sub-300ms token generation & fast Whisper fallback.':
    '低于 300ms 的 token 生成速度，以及快速的 Whisper 兜底。',
  'Access free and frontier models behind one BYOK key.':
    '用一个自带密钥即可访问免费与前沿模型。',
  'Vision & reasoning fallback via OpenAI key.':
    '通过 OpenAI 密钥启用的视觉与推理兜底。',
  '100% offline local inference with zero API keys.':
    '100% 离线本地推理，无需任何 API 密钥。',
  'Meta, DeepSeek, LM Studio, or vLLM compatible endpoint.':
    '兼容 Meta、DeepSeek、LM Studio 或 vLLM 的端点。',
  'User-authored system instruction profile.': '由用户自定义的系统指令档案。',
  'Paste API Key': '粘贴 API 密钥',
  'Optional Bearer API Key': '可选 Bearer API 密钥',
  'Azure Region': 'Azure 区域',
  'Azure Region not set': '未设置 Azure 区域',
  'Azure Speech': 'Azure 语音',
  'Azure Speech key not set': '未设置 Azure 语音密钥',
  'Deepgram API key not set': '未设置 Deepgram API 密钥',
  'Groq API key not set': '未设置 Groq API 密钥',
  'No AI provider enabled': '未启用任何 AI 服务商',
  'No logs recorded': '暂无日志',
  'All settings restored to factory defaults (API keys kept safe).':
    '所有设置已恢复出厂默认（API 密钥已安全保留）。',
  'Key & Region Needed': '需要密钥与区域',
  'Key & Region Stored': '密钥与区域已保存',
  'Key Stored · Region Missing': '密钥已保存 · 缺少区域',
  'Region Stored · Key Missing': '区域已保存 · 缺少密钥',
  'Deep coding and system design reasoning.': '深入的编码与系统设计推理。',
  'Direct answers, dictation help, and open-ended technical Q&A.':
    '直接答案、听写辅助与开放式技术问答。',
  'Concise Situation-Task-Action-Result answers grounded in resume/JD.':
    '基于简历/JD 的简洁 STAR（情境-任务-行动-结果）回答。',
  'Optimal algorithms, clean code, and Big-O complexity.':
    '最优算法、整洁代码与 Big-O 复杂度。',
  'Scalable architecture, bottlenecks, storage, and trade-offs.':
    '可扩展架构、瓶颈、存储与取舍。',
  'Production queries, window functions, and schema indexing.':
    '生产级查询、窗口函数与模式索引。',
  'Frontend/backend bugs, APIs, React/Svelte, CSS, and SQL fixes.':
    '前后端缺陷、API、React/Svelte、CSS 与 SQL 修复。',
  'Fastest accurate option selection with brief verification.':
    '最快给出准确选项，并附简短验证。',
  'Fastest multimodal · Free tier': '最快的多模态 · 免费额度',
  'Ultra-low latency Llama / Whisper': '超低延迟的 Llama / Whisper',
  'All models via single key': '一个密钥调用所有模型',
  '100% offline · No API key': '100% 离线 · 无需 API 密钥',
  'Offline Voice (No API Key)': '离线语音（无需 API 密钥）',
  'Groq Cloud Voice': 'Groq 云端语音',
  'Local Ollama': '本地 Ollama',
  'Ollama (Local)': 'Ollama（本地）',
  'OpenAI-Compatible': '兼容 OpenAI',
  'Base English · Instant (~60 MB)': 'Base 英文 · 即时可用（约 60 MB）',
  'Small Multilingual · Recommended (~190 MB)':
    'Small 多语言 · 推荐（约 190 MB）',
  'Fastest startup and low memory usage on laptops.':
    '启动最快，笔记本上内存占用低。',
  'Great accuracy for technical terms & interviews.':
    '对专业术语和面试场景准确率更高。',
  'General & Meeting': '通用 & 会议',
  'DSA & Coding': '数据结构与算法 & 编码',
  'System Design': '系统设计',
  'SQL & Data': 'SQL 与数据',
  'Web Dev & Debug': 'Web 开发与调试',
  'Behavioral (STAR)': '行为面试（STAR）',
  'Quiz / MCQ': '测验 / 选择题',
  'Custom Prompt': '自定义提示词',
  'Send follow-up': '发送追问',
  'Send transcript to AI': '把转写内容发给 AI',
  'Both (You + Speaker Audio)': '两者（你的麦克风 + 扬声器音频）',
  'Computer Speaker Only': '仅电脑扬声器',
  'Your Microphone Only': '仅你的麦克风',
  'Microphone Only': '仅麦克风',
  'Speaker': '扬声器',
  'Screen': '屏幕',
  'Snip': '截图',
  'Snip screen area & solve': '框选屏幕区域并解题',
  'Snap full screen & solve': '截取整个屏幕并解题',
  'Snap screen & solve (Ctrl+Shift+S)': '截图并解题（Ctrl+Shift+S）',
  'Select region snip (Ctrl+Shift+A)': '框选区域截图（Ctrl+Shift+A）',
  'Click through overlay toggle': '点击穿透浮层开关',
  'Hide / show OpenCluely': '隐藏 / 显示 OpenCluely',
  'Hide everything & clear session': '隐藏全部并清除会话',
  'Open / close Settings': '打开 / 关闭设置',
  'Open Answer & Chat box': '打开答案与对话框',
  'Start / stop voice listening': '开始 / 停止语音收听',
  'Stop voice listening (Alt+R)': '停止语音收听（Alt+R）',
  'Toggle real-time speech listening (Alt+R)': '切换实时语音收听（Alt+R）',
  'Voice input into chat (Alt+R)': '语音输入到对话（Alt+R）',
  'Stop auto-typing or cancel snip': '停止自动输入或取消截图',
  'Auto-type this snippet into your editor': '将此代码片段自动输入到编辑器',
  'Auto-type selected code into your active editor (Esc stops)':
    '把选中的代码自动输入到当前编辑器（Esc 停止）',
  'Humanized Auto-Type (Esc stops)': '拟人化自动输入（Esc 停止）',
  'Auto-typing stopped': '自动输入已停止',
  'Tap-to-Type stopped': '轻敲输入已停止',
  'Voice model not downloaded': '语音模型未下载',
  'Workspace ready': '工作区就绪',
  'Unknown AI error': '未知 AI 错误',
  'Unknown error': '未知错误',
  'all ai routes failed': '所有 AI 路由均失败',
  'Chat 1': '对话 1',
  'Custom': '自定义',
  'Chat': '对话',
  'Voice': '语音',
  'Both': '两者',
  'Select': '选择',
  'Selected': '已选中',
  'Copied': '已复制',
  'Capturing': '采集中',
  'Typing': '输入中',
  'Instant': '即时',
  'Enter': '回车',
  'Escape': 'Esc',
  'api key': 'API 密钥',
  'not set': '未设置',
  'not downloaded': '未下载',
  'tab switched': '标签页已切换',
  '•••••••••••• (enter new to replace)': '••••••••••••（输入新值以替换）',
  'Hidden from screen share · Never steals focus':
    '屏幕共享中不可见 · 从不抢占焦点',
  'Hidden from screen share · Solid view': '屏幕共享中不可见 · 纯色模式',
  'Hidden from screen share · Glass view': '屏幕共享中不可见 · 玻璃模式',
};

// 需要按模式替换的文案（含数字/变量）。顺序即优先级，先命中先返回。
export const RULES: Array<[RegExp, string]> = [
  [
    /^AI API key not set \(([^)]+)\)\. Open Settings -> AI Models to add a key or enable Ollama\.$/,
    '未设置 $1 的 API 密钥。请在 设置 → AI 模型 里添加密钥或启用 Ollama。',
  ],
  [
    /^AI API key not set \(([^)]+)\)\. Open Settings -> AI Models\.$/,
    '未设置 $1 的 API 密钥。请在 设置 → AI 模型 里添加。',
  ],
  [
    /^Voice model \(([^)]+)\) not downloaded\. Open Settings -> Audio & Whisper to download it\.$/,
    '语音模型（$1）未下载。请在 设置 → 音频与 Whisper 里下载。',
  ],
  [
    /^Voice model \(([^)]+)\) not downloaded\. Open Settings -> Audio & Whisper\.$/,
    '语音模型（$1）未下载。请在 设置 → 音频与 Whisper 里下载。',
  ],
  [
    /^Groq API key not set for Voice\. Add it in Settings -> AI Models or switch to Offline Voice\.$/,
    '语音功能的 Groq API 密钥未设置。请在 设置 → AI 模型 里添加，或改用离线语音。',
  ],
  [
    /^Deepgram API key not set\. Add it in Settings -> Audio & Whisper\.$/,
    'Deepgram API 密钥未设置。请在 设置 → 音频与 Whisper 里添加。',
  ],
  [/^(\d+)\/(\d+) · Chat (\d+)$/, '$1/$2 · 对话 $3'],
  [/^Chat (\d+) Ready$/, '对话 $1 就绪'],
  [/^Chat (\d+)$/, '对话 $1'],
  [/^(\w+) API key not set$/, '未设置 $1 API 密钥'],
  [/^Pause Wait Time \((\d+) ms\)$/, '停顿等待时间（$1 毫秒）'],
  [/^Auto-Type Speed \((\d+) WPM\)$/, '自动输入速度（$1 WPM）'],
  [/^Auto-Type Countdown \((\d+)s\)$/, '自动输入倒计时（$1 秒）'],
  [/^Window Visibility \/ Transparency \((\d+)%\)$/, '窗口可见度 / 透明度（$1%）'],
  [/^Diagnostics Logger \((\d+)\)$/i, '诊断日志（$1）'],
  [/^([\d,]+) stars? · ([\d,]+) downloads?$/, '$1 星标 · $2 次下载'],
  [/^([\d,]+) stars?$/, '$1 星标'],
  [/^([\d,]+) downloads?$/, '$1 次下载'],
  [/^(\d+) ms$/, '$1 毫秒'],
];

export function translate(input: string): string | undefined {
  for (const [re, out] of RULES) {
    if (re.test(input)) {
      const hit = input.replace(re, out);
      return hit === input ? undefined : hit;
    }
  }
  return DICT[input];
}
