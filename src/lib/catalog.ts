import type { CodingLanguageMeta, LlmProviderId, SkillMeta } from './types';

export const CODING_LANGUAGES: readonly CodingLanguageMeta[] = [
  { id: 'cpp', label: 'C++', shortLabel: 'C++', shikiLang: 'cpp' },
  { id: 'python', label: 'Python', shortLabel: 'Py', shikiLang: 'python' },
  { id: 'java', label: 'Java', shortLabel: 'Java', shikiLang: 'java' },
  { id: 'javascript', label: 'JavaScript', shortLabel: 'JS', shikiLang: 'javascript' },
  { id: 'typescript', label: 'TypeScript', shortLabel: 'TS', shikiLang: 'typescript' },
  { id: 'c', label: 'C', shortLabel: 'C', shikiLang: 'c' },
  { id: 'go', label: 'Go', shortLabel: 'Go', shikiLang: 'go' },
  { id: 'rust', label: 'Rust', shortLabel: 'Rust', shikiLang: 'rust' },
  { id: 'csharp', label: 'C#', shortLabel: 'C#', shikiLang: 'csharp' },
  { id: 'kotlin', label: 'Kotlin', shortLabel: 'Kt', shikiLang: 'kotlin' },
  { id: 'swift', label: 'Swift', shortLabel: 'Swift', shikiLang: 'swift' },
  { id: 'php', label: 'PHP', shortLabel: 'PHP', shikiLang: 'php' },
  { id: 'ruby', label: 'Ruby', shortLabel: 'Rb', shikiLang: 'ruby' },
  { id: 'bash', label: 'Bash', shortLabel: 'Sh', shikiLang: 'bash' },
  { id: 'pseudocode', label: '伪代码', shortLabel: '伪码', shikiLang: 'text' },
];

export const BUILTIN_SKILLS: readonly SkillMeta[] = [
  {
    id: 'dsa',
    name: '算法与编码',
    shortLabel: '算法',
    description: '最优算法、干净代码与大 O 复杂度。',
    requiresCodeLanguage: true,
  },
  {
    id: 'system_design',
    name: '系统设计',
    shortLabel: '系统',
    description: '可扩展架构、瓶颈、存储与权衡。',
  },
  {
    id: 'sql',
    name: 'SQL 与数据',
    shortLabel: 'SQL',
    description: '生产级查询、窗口函数与模式索引。',
  },
  {
    id: 'mcq',
    name: '选择题 / MCQ',
    shortLabel: '选择',
    description: '最快选准选项，并附简短核验。',
    requiresCodeLanguage: false,
  },
  {
    id: 'behavioral',
    name: '行为面（STAR）',
    shortLabel: 'STAR',
    description: '用简历/JD 支撑，按情-任-行-果精练作答。',
    requiresCodeLanguage: false,
  },
  {
    id: 'webdev',
    name: 'Web 开发与调错',
    shortLabel: 'Web',
    description: '前后端 bug、API、React/Svelte、CSS 与 SQL 修复。',
    requiresCodeLanguage: true,
  },
  {
    id: 'general',
    name: '通用与会议',
    shortLabel: '通用',
    description: '直答、口述帮助与开放式技术问答。',
  },
  {
    id: 'custom',
    name: '自定义提示词',
    shortLabel: '自定',
    description: '你自己写的系统指令档案。',
  },
];

export interface ProviderPresetMeta {
  id: LlmProviderId;
  name: string;
  defaultModel: string;
  requiresKey: boolean;
  defaultBaseUrl?: string;
  hint: string;
}

export const PROVIDER_PRESETS: readonly ProviderPresetMeta[] = [
  {
    id: 'gemini',
    name: 'Google Gemini',
    defaultModel: 'gemini-2.5-flash',
    requiresKey: true,
    hint: '用 Google AI Studio 密钥，快速多模默认线路。',
  },
  {
    id: 'groq',
    name: 'Groq',
    defaultModel: 'openai/gpt-oss-120b',
    requiresKey: true,
    hint: '低于 300ms 的出字速度，兼作 Whisper 快速后备。',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    defaultModel: 'openrouter/auto',
    requiresKey: true,
    hint: '一个 BYOK 密钥通达免费与前沿模型。',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    defaultModel: 'gpt-4.1-mini',
    requiresKey: true,
    hint: '用 OpenAI 密钥作认图与推理后备。',
  },
  {
    id: 'anthropic',
    name: 'Anthropic Claude',
    defaultModel: 'claude-sonnet-4-20250514',
    requiresKey: true,
    hint: '深度编码与系统设计推理。',
  },
  {
    id: 'ollama',
    name: 'Ollama（本地）',
    defaultModel: 'qwen2.5-coder:7b',
    requiresKey: false,
    defaultBaseUrl: 'http://127.0.0.1:11434',
    hint: '100% 离线本机推理，零 API 密钥。',
  },
  {
    id: 'custom',
    name: 'OpenAI-Compatible',
    defaultModel: 'llama-3.3-70b-instruct',
    requiresKey: false,
    defaultBaseUrl: 'http://127.0.0.1:1234/v1',
    hint: 'Meta、DeepSeek、LM Studio 或 vLLM 兼容端点。',
  },
];

export interface ShortcutMeta {
  keys: string;
  action: string;
}

export const GLOBAL_SHORTCUTS: readonly ShortcutMeta[] = [
  { keys: 'Ctrl+Shift+S', action: '整屏截图并解答' },
  { keys: 'Ctrl+Shift+A', action: '划选屏幕区域并解答' },
  { keys: 'Ctrl+Shift+V', action: '隐藏 / 显示 OpenCluely' },
  { keys: 'Alt+A', action: '穿透浮层开关' },
  { keys: 'Alt+R', action: '开始 / 停止语音收听' },
  { keys: 'Ctrl+Shift+C', action: '打开答题与对话窗口' },
  { keys: 'Ctrl+,', action: '打开 / 关闭设置' },
  { keys: 'Ctrl+Alt+Q', action: '全隐并清屏' },
  { keys: 'Esc', action: '停止自动打字或取消划选' },
];

export function findSkill(skillId: string): SkillMeta {
  return BUILTIN_SKILLS.find((s) => s.id === skillId) ?? BUILTIN_SKILLS[0];
}

export function findLanguage(languageId: string): CodingLanguageMeta {
  return CODING_LANGUAGES.find((l) => l.id === languageId) ?? CODING_LANGUAGES[0];
}
