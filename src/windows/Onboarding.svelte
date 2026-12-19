<script lang="ts">
  import { onDestroy, onMount, untrack } from 'svelte';
  import {
    ArrowRight,
    AudioLines,
    Check,
    CheckCircle2,
    Cpu,
    Download,
    ExternalLink,
    EyeOff,
    GripHorizontal,
    Keyboard,
    KeyRound,
    Mic,
    Shield,
    Sparkles,
    Star,
  } from 'lucide-svelte';
  import { handleDragRegionMouseDown } from '../lib/drag';
  import { clonePlain } from '../lib/clone';
  import type { AppSettings, GitHubRepoStats, LlmProviderId, StealthStatus } from '../lib/types';

  interface Props {
    settings: AppSettings;
    stealth: StealthStatus;
    apiKeysConfigured?: Record<string, boolean>;
    githubStats?: GitHubRepoStats | null;
    resetTick?: number;
    skipLoader?: boolean;
    onSaveKey?: (provider: string, key: string) => void;
    onVerifyKey?: (provider: LlmProviderId, key?: string) => Promise<string>;
    onOpenUrl?: (url: string) => void;
    onFinish: (next: AppSettings) => void;
  }

  let {
    settings,
    stealth,
    apiKeysConfigured = {},
    githubStats = null,
    resetTick = 0,
    skipLoader = false,
    onSaveKey,
    onVerifyKey,
    onOpenUrl,
    onFinish,
  }: Props = $props();

  let showLoader = $state(untrack(() => !skipLoader));
  let loadProgress = $state(0);
  let step = $state(1);
  let draft = $state<AppSettings>(untrack(() => clonePlain(settings)));
  // The onboarding can mount before the saved settings load. Until the user picks a provider
  // or a model here, the draft follows them, or Finish would save the defaults over them.
  let draftEdited = false;
  let apiKeyDraft = $state('');
  let keySavedNotice = $state<string | null>(null);
  let verifyState = $state<{ ok: boolean; msg: string } | null>(null);
  let verifying = $state(false);
  let loaderInterval: ReturnType<typeof setInterval> | null = null;
  let loaderDoneTimer: ReturnType<typeof setTimeout> | null = null;
  let handledResetTick = 0;

  const activeProvider = $derived(
    (draft.routes.find((r) => r.enabled)?.provider ?? 'gemini') as LlmProviderId
  );

  const stepsMeta = [
    { id: 1, label: '隐私说明' },
    { id: 2, label: 'AI 引擎' },
    { id: 3, label: '语音就绪' },
  ];

  function clearLoaderTimers() {
    if (loaderInterval) {
      clearInterval(loaderInterval);
      loaderInterval = null;
    }
    if (loaderDoneTimer) {
      clearTimeout(loaderDoneTimer);
      loaderDoneTimer = null;
    }
  }

  function startLoaderSequence() {
    clearLoaderTimers();
    if (skipLoader) {
      showLoader = false;
      loadProgress = 100;
      return;
    }
    showLoader = true;
    loadProgress = 12;
    loaderInterval = setInterval(() => {
      loadProgress = Math.min(96, loadProgress + 14);
    }, 150);
    loaderDoneTimer = setTimeout(() => {
      loadProgress = 100;
      clearLoaderTimers();
      showLoader = false;
    }, 1150);
  }

  onMount(() => {
    startLoaderSequence();
  });

  onDestroy(() => {
    clearLoaderTimers();
  });

  $effect(() => {
    const latest = clonePlain(settings);
    if (!draftEdited) draft = latest;
  });

  $effect(() => {
    if (resetTick > handledResetTick) {
      handledResetTick = resetTick;
      step = 1;
      draft = clonePlain(settings);
      draftEdited = false;
      apiKeyDraft = '';
      keySavedNotice = null;
      verifyState = null;
      startLoaderSequence();
    }
  });

  function skipIntroLoader() {
    clearLoaderTimers();
    loadProgress = 100;
    showLoader = false;
  }

  function saveInlineKey() {
    const trimmed = apiKeyDraft.trim();
    if (!trimmed || !onSaveKey) return;
    onSaveKey(activeProvider, trimmed);
    apiKeyDraft = '';
    verifyState = null;
    keySavedNotice = `已将 ${activeProvider.toUpperCase()} 密钥保存到 Windows 凭据管理器`;
    setTimeout(() => {
      keySavedNotice = null;
    }, 3000);
  }

  async function testInlineKey() {
    if (!onVerifyKey) return;
    const targetProvider = activeProvider;
    const typed = apiKeyDraft.trim() || undefined;
    verifying = true;
    verifyState = null;
    try {
      const msg = await onVerifyKey(targetProvider, typed);
      if (typed && onSaveKey) {
        onSaveKey(targetProvider, typed);
        if (activeProvider === targetProvider) {
          apiKeyDraft = '';
        }
      }
      if (activeProvider === targetProvider) {
        verifyState = { ok: true, msg };
      }
    } catch (err) {
      if (activeProvider === targetProvider) {
        verifyState = { ok: false, msg: err instanceof Error ? err.message : String(err) };
      }
    } finally {
      verifying = false;
    }
  }

  function finish() {
    draft.onboardingCompleted = true;
    onFinish(clonePlain(draft));
  }
</script>

<div class="w-full h-full p-2">
  <div
    class="hud-surface opaque-mode relative w-full h-full rounded-2xl overflow-hidden flex flex-col justify-between text-slate-100 border border-white/15 shadow-2xl"
    style="background: #0d1118;"
  >
    <!-- Subtle designer ambient aura -->
    <div
      class="pointer-events-none absolute -top-24 -left-20 h-60 w-60 rounded-full bg-emerald-500/15 blur-3xl"
    ></div>
    <div
      class="pointer-events-none absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-cyan-500/12 blur-3xl"
    ></div>

    {#if showLoader}
      <!-- @OpenCluely Brand Splash Loader -->
      <div class="relative z-10 flex-1 flex flex-col justify-between p-6">
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
          onmousedown={handleDragRegionMouseDown}
          class="flex items-center justify-between select-none cursor-grab active:cursor-grabbing"
        >
          <div class="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 pointer-events-none">
            <GripHorizontal class="w-3.5 h-3.5 text-slate-500" />
            <span>@OpenCluely V2</span>
          </div>
          <button
            type="button"
            onclick={skipIntroLoader}
            class="text-[11px] font-medium text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
          >
            跳过 →
          </button>
        </div>

        <div class="flex flex-col items-center justify-center text-center space-y-5 my-auto">
          <div class="relative flex items-center justify-center">
            <div class="absolute h-24 w-24 rounded-3xl bg-emerald-500/20 blur-xl animate-pulse"></div>
            <div class="relative h-20 w-20 rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/25 via-slate-900/90 to-cyan-500/20 flex items-center justify-center shadow-lg shadow-emerald-950/50">
              <Sparkles class="w-9 h-9 text-emerald-300 led-pulse" />
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-mono text-emerald-200">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 led-pulse"></span>
              <span>@OpenCluely V2</span>
            </div>
            <h1 class="text-xl font-semibold tracking-tight text-white">
              正在启动隐身副驾
            </h1>
            <p class="text-xs text-slate-400 max-w-xs mx-auto">
              {loadProgress < 50
                ? '正在开启共享隐身与不抢焦锁…'
                : loadProgress < 90
                  ? '正在准备本地 OCR、语音引擎与代码侧栏…'
                  : '工作空间就绪'}
            </p>
          </div>

          <div class="w-64 space-y-1.5">
            <div class="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                class="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 transition-all duration-150"
                style={`width: ${loadProgress}%`}
              ></div>
            </div>
            <div class="text-[10px] font-mono text-slate-500">
              正在载入 @OpenCluely · {loadProgress}%
            </div>
          </div>

          {#if githubStats}
            <button
              type="button"
              onclick={() => onOpenUrl?.(githubStats.repoUrl)}
              class="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-3 py-1 text-[10px] font-mono text-slate-300 transition-colors cursor-pointer"
            >
              <span class="inline-flex items-center gap-1 text-amber-300">
                <Star class="w-3 h-3 fill-amber-300" />
                {githubStats.stars.toLocaleString()} 星标
              </span>
              <span class="text-slate-600">·</span>
              <span class="inline-flex items-center gap-1 text-emerald-300">
                <Download class="w-3 h-3" />
                {githubStats.downloads.toLocaleString()} 次下载
              </span>
            </button>
          {/if}
        </div>

        <div class="flex items-center justify-center gap-4 text-[10px] text-slate-500">
          <button
            type="button"
            onclick={() => onOpenUrl?.('https://techycsr.dev')}
            class="hover:text-emerald-300 transition-colors cursor-pointer"
          >
            @TechyCSR
          </button>
          <span>·</span>
          <button
            type="button"
            onclick={() => onOpenUrl?.('https://x.com/OpenCluely')}
            class="hover:text-emerald-300 transition-colors cursor-pointer"
          >
            X @OpenCluely
          </button>
        </div>
      </div>
    {:else}
      <!-- Designer Onboarding Steps -->
      <div class="relative z-10 flex-1 flex flex-col justify-between p-6 min-h-0">
        <div class="space-y-4">
          <!-- Top Bar & Interactive Stepper -->
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <div
            onmousedown={handleDragRegionMouseDown}
            class="flex items-center justify-between pb-3 border-b border-white/10 select-none cursor-grab active:cursor-grabbing gap-3"
          >
            <div class="flex items-center gap-2 pointer-events-none shrink-0">
              <GripHorizontal class="w-3.5 h-3.5 text-slate-500" />
              <div class="h-6 w-6 rounded-lg bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center">
                <Sparkles class="w-3.5 h-3.5 text-emerald-300" />
              </div>
              <div>
                <div class="text-xs font-semibold tracking-wide text-white leading-tight">@OpenCluely V2</div>
                <div class="text-[9px] font-mono text-slate-400 leading-tight">首次设置</div>
              </div>
            </div>

            <div class="flex items-center gap-1.5">
              {#each stepsMeta as item (item.id)}
                <button
                  type="button"
                  onclick={() => {
                    if (item.id <= step) step = item.id;
                  }}
                  class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors cursor-pointer {step === item.id
                    ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                    : step > item.id
                      ? 'bg-white/10 text-emerald-300 hover:bg-white/15'
                      : 'bg-white/[0.03] text-slate-500'}"
                >
                  {#if step > item.id}
                    <Check class="w-2.5 h-2.5" />
                  {:else}
                    <span class="font-mono">{item.id}</span>
                  {/if}
                  <span>{item.label}</span>
                </button>
              {/each}
            </div>
          </div>

          {#if step === 1}
            <div class="space-y-3.5">
              <div class="rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/12 via-white/[0.02] to-cyan-500/10 p-4 space-y-2.5">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <div class="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-medium text-emerald-200">
                    <Shield class="w-3 h-3" />
                    <span>屏幕共享中隐身</span>
                  </div>

                  <button
                    type="button"
                    onclick={() => onOpenUrl?.(githubStats?.repoUrl ?? 'https://github.com/TechyCSR/OpenCluely')}
                    class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 hover:bg-black/55 px-2.5 py-0.5 text-[10px] font-mono transition-colors cursor-pointer"
                    title="在 GitHub 打开 TechyCSR/OpenCluely"
                  >
                    <span class="inline-flex items-center gap-1 text-amber-300">
                      <Star class="w-3 h-3 fill-amber-300" />
                      {githubStats ? githubStats.stars.toLocaleString() : 'GitHub'}
                    </span>
                    {#if githubStats}
                      <span class="text-slate-600">·</span>
                      <span class="inline-flex items-center gap-1 text-emerald-300">
                        <Download class="w-3 h-3" />
                        {githubStats.downloads.toLocaleString()}
                      </span>
                    {/if}
                    <ExternalLink class="w-2.5 h-2.5 text-slate-400" />
                  </button>
                </div>

                <h1 class="text-lg font-semibold text-white">为实时屏幕而生的不可探测 AI 副驾</h1>
                <p class="text-xs text-slate-300 leading-relaxed">
                  零账号、零远测。OpenCluely 在 Zoom、Teams、Meet、Discord 与 OBS 中隐身，离线偷听音频，不用剪贴板就能输入干净代码。
                </p>
              </div>

              <div class="grid grid-cols-3 gap-2.5">
                <div class="rounded-xl border border-cyan-400/20 bg-cyan-500/[0.05] p-3 space-y-1.5">
                  <AudioLines class="w-4 h-4 text-cyan-300" />
                  <div class="text-[11px] font-semibold text-slate-100">隐身音频输入</div>
                  <div class="text-[10px] text-slate-400 leading-snug">静音集音 + 系统声回环，全由本地 Whisper 离线转写，零云端密钥。</div>
                </div>
                <div class="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.05] p-3 space-y-1.5">
                  <EyeOff class="w-4 h-4 text-emerald-300" />
                  <div class="text-[11px] font-semibold text-slate-100">隐身屏幕与焦点</div>
                  <div class="text-[10px] text-slate-400 leading-snug">录屏里隐藏；点控件不会触发浏览器「已切标签」告警。</div>
                </div>
                <div class="rounded-xl border border-violet-400/20 bg-violet-500/[0.05] p-3 space-y-1.5">
                  <Keyboard class="w-4 h-4 text-violet-300" />
                  <div class="text-[11px] font-semibold text-slate-100">划选与代码自动打字</div>
                  <div class="text-[10px] text-slate-400 leading-snug">整屏/区域即时 OCR，干净代码侧栏，Play/Pause 拟人打字。</div>
                </div>
              </div>

              <div class="rounded-xl border border-emerald-400/25 bg-black/30 px-3.5 py-2.5 text-xs flex items-center justify-between">
                <span class="text-slate-200">{stealth.summary}</span>
                <span class="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-300 shrink-0">
                  <CheckCircle2 class="w-3.5 h-3.5" /> 已保护
                </span>
              </div>
            </div>
          {:else if step === 2}
            <div class="space-y-3.5">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h1 class="text-lg font-semibold text-white">接入你的 AI 引擎</h1>
                  <p class="text-xs text-slate-400 mt-0.5">
                    选一个默认提供商并贴入密钥，随时可在设置的 7 个提供商之间切换（<kbd class="font-mono text-slate-200">Ctrl+,</kbd>).
                  </p>
                </div>
                <div class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/30">
                  <Cpu class="w-4 h-4 text-emerald-300" />
                </div>
              </div>

              <div class="grid grid-cols-2 gap-2">
                {#each [
                  { id: 'gemini', title: 'Google Gemini', sub: '最快的多模 · 免费档' },
                  { id: 'groq', title: 'Groq', sub: '超低延迟 Llama / Whisper' },
                  { id: 'openrouter', title: 'OpenRouter', sub: '一个密钥通达全部模型' },
                  { id: 'ollama', title: '本地 Ollama', sub: '100% 离线 · 无需密钥' },
                ] as item (item.id)}
                  <button
                    type="button"
                    onclick={() => {
                      draftEdited = true;
                      draft.routes = draft.routes.map((r) => ({
                        ...r,
                        enabled: r.provider === item.id,
                      }));
                      apiKeyDraft = '';
                      keySavedNotice = null;
                      verifyState = null;
                    }}
                    class="rounded-xl border p-3 text-left text-xs transition-all cursor-pointer {draft.routes.find((r) => r.provider === item.id)?.enabled
                      ? 'border-emerald-400/55 bg-emerald-500/15 text-emerald-100 shadow-sm shadow-emerald-950/40'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'}"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-semibold">{item.title}</span>
                      {#if apiKeysConfigured[item.id]}
                        <span class="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-mono text-emerald-200">
                          <Check class="w-2.5 h-2.5" /> 已存
                        </span>
                      {/if}
                    </div>
                    <div class="text-[10px] text-slate-400 mt-1">{item.sub}</div>
                  </button>
                {/each}
              </div>

              {#if activeProvider === 'ollama'}
                <div class="rounded-xl border border-white/10 bg-black/30 px-3.5 py-3 text-[11px] text-slate-300">
                  无需 API 密钥，直接连接本机 Ollama：<span class="font-mono text-emerald-300">http://127.0.0.1:11434</span>。
                </div>
              {:else}
                <div class="rounded-xl border border-white/10 bg-black/30 p-3.5 space-y-2">
                  <div class="flex items-center justify-between text-[11px]">
                    <span class="inline-flex items-center gap-1.5 font-medium text-slate-200 capitalize">
                      <KeyRound class="w-3.5 h-3.5 text-emerald-300" />
                      {activeProvider} API 密钥
                    </span>
                    {#if apiKeysConfigured[activeProvider]}
                      <span class="text-[10px] font-mono text-emerald-300">密钥已安全保存</span>
                    {/if}
                  </div>
                  <div class="flex items-center gap-1.5">
                    <input
                      type="password"
                      bind:value={apiKeyDraft}
                      onkeydown={(e) => {
                        if (e.key === 'Enter') saveInlineKey();
                      }}
                      placeholder={apiKeysConfigured[activeProvider] ? '••••••••••••（输入新密钥可替换）' : `粘贴 ${activeProvider} API 密钥…`}
                      class="flex-1 rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-[11px] font-mono text-slate-100 outline-none focus:border-emerald-400/50 select-text"
                    />
                    <button
                      type="button"
                      disabled={!apiKeyDraft.trim()}
                      onclick={saveInlineKey}
                      class="rounded-lg bg-emerald-500/25 hover:bg-emerald-500/35 disabled:opacity-40 px-3 py-1.5 text-[11px] font-medium text-emerald-100 cursor-pointer"
                    >
                      保存密钥
                    </button>
                    {#if onVerifyKey}
                      <button
                        type="button"
                        disabled={verifying || (!apiKeyDraft.trim() && !apiKeysConfigured[activeProvider])}
                        onclick={() => void testInlineKey()}
                        class="rounded-lg bg-white/10 hover:bg-white/15 disabled:opacity-40 px-2.5 py-1.5 text-[11px] text-slate-200 cursor-pointer"
                      >
                        {verifying ? '...' : '测试'}
                      </button>
                    {/if}
                  </div>
                  <p class="text-[10px] text-slate-400">
                    {#if activeProvider === 'gemini'}
                      保存在本机 Windows 凭据管理器 · 以 <span class="font-mono text-slate-300">AIza...</span> 开头
                    {:else if activeProvider === 'groq'}
                      保存在本机 Windows 凭据管理器 · 以 <span class="font-mono text-slate-300">gsk_...</span> 开头
                    {:else if activeProvider === 'openrouter'}
                      保存在本机 Windows 凭据管理器 · 以 <span class="font-mono text-slate-300">sk-or-...</span> 开头
                    {:else}
                      保存在本机 Windows 凭据管理器 · 网址与更多选项可在设置里改
                    {/if}
                  </p>
                  {#if keySavedNotice}
                    <div class="text-[10px] text-emerald-300">{keySavedNotice}</div>
                  {/if}
                  {#if verifyState}
                    <div class="text-[10px] {verifyState.ok ? 'text-emerald-300' : 'text-rose-300'}">
                      {verifyState.msg}
                    </div>
                  {/if}
                </div>
              {/if}
            </div>
          {:else}
            <div class="space-y-3.5">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h1 class="text-lg font-semibold text-white">离线语音与快捷短键</h1>
                  <p class="text-xs text-slate-400 mt-0.5">
                    选一个私有离线语音模型（不需要云端密钥）。随时可在设置里下载或切换模型。
                  </p>
                </div>
                <div class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/30">
                  <Mic class="w-4 h-4 text-cyan-300" />
                </div>
              </div>

              <div class="space-y-2">
                {#each [
                  { id: 'base.en.q5_1', title: '基础英文 · 即时（约 60 MB）', desc: '启动最快，笔记本内存占用低。' },
                  { id: 'small.q5_0', title: '小型多语种 · 推荐（约 190 MB）', desc: '技术术语与面试场景准确度更好。' },
                ] as model (model.id)}
                  <button
                    type="button"
                    onclick={() => {
                      draftEdited = true;
                      draft.whisperModel = model.id as AppSettings['whisperModel'];
                    }}
                    class="w-full rounded-xl border p-3 text-left text-xs transition-all cursor-pointer flex items-center justify-between gap-3 {draft.whisperModel === model.id
                      ? 'border-cyan-400/55 bg-cyan-500/15 text-cyan-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'}"
                  >
                    <div>
                      <div class="font-semibold">{model.title}</div>
                      <div class="text-[10px] text-slate-400 mt-0.5">{model.desc}</div>
                    </div>
                    {#if draft.whisperModel === model.id}
                      <CheckCircle2 class="w-4 h-4 text-cyan-300 shrink-0" />
                    {/if}
                  </button>
                {/each}
              </div>

              <div class="rounded-xl border border-white/10 bg-black/30 p-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[10px]">
                <div class="flex items-center justify-between">
                  <span class="text-slate-400">整屏截图</span>
                  <kbd class="font-mono px-1.5 py-0.5 rounded bg-white/10 text-emerald-200">Ctrl+Shift+S</kbd>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-slate-400">划选区域</span>
                  <kbd class="font-mono px-1.5 py-0.5 rounded bg-white/10 text-emerald-200">Ctrl+Shift+A</kbd>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-slate-400">收听音频</span>
                  <kbd class="font-mono px-1.5 py-0.5 rounded bg-white/10 text-cyan-200">Alt+R</kbd>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-slate-400">设置</span>
                  <kbd class="font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-200">Ctrl+,</kbd>
                </div>
              </div>
            </div>
          {/if}
        </div>

        <!-- Bottom Nav & Links -->
        <div class="flex items-center justify-between pt-3.5 border-t border-white/10 shrink-0">
          <div class="flex items-center gap-3">
            <button
              type="button"
              disabled={step === 1}
              onclick={() => (step = Math.max(1, step - 1))}
              class="rounded-lg px-2.5 py-1.5 text-xs text-slate-400 hover:text-white disabled:opacity-0 cursor-pointer"
            >
              上一步
            </button>
            <button
              type="button"
              onclick={() => onOpenUrl?.('https://techycsr.dev')}
              class="text-[10px] text-slate-500 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              @TechyCSR
            </button>
            <button
              type="button"
              onclick={() => onOpenUrl?.('https://x.com/OpenCluely')}
              class="text-[10px] text-slate-500 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              X @OpenCluely
            </button>
          </div>

          {#if step < 3}
            <button
              type="button"
              onclick={() => (step += 1)}
              class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/25 hover:bg-emerald-500/35 border border-emerald-400/40 px-4 py-1.5 text-xs font-medium text-emerald-100 transition-colors cursor-pointer"
            >
              下一步 <ArrowRight class="w-3.5 h-3.5" />
            </button>
          {:else}
            <button
              type="button"
              onclick={finish}
              class="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 px-4 py-1.5 text-xs font-semibold text-slate-950 transition-all cursor-pointer shadow-sm shadow-emerald-950/50"
            >
              启动 OpenCluely <ArrowRight class="w-3.5 h-3.5" />
            </button>
          {/if}
        </div>
      </div>
    {/if}
  </div>
</div>
