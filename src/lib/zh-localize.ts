// Modified for OpenCluely-CN (new file): runtime DOM localization layer.
// 运行时界面汉化层。
//
// 为什么不在 Svelte 模板里逐条改：模板里英文文案遍布 7 个组件、上百处，
// 直接改模板会污染 diff，且测试里断言的是英文文案。这里用 DOM 层替换：
//   - 只处理“纯文本节点”和少量属性（placeholder/title/aria-label/alt）
//   - 跳过 <pre>/<code>/<textarea> 等，保证 AI 输出的代码和终端内容原样
//   - MutationObserver 监听后续渲染，幂等（已是中文则无匹配，不会循环）
//
// 词典在 ./zh.ts，缺词时补字典即可，无需改组件。

import { translate } from './zh';

const SKIP_TAGS = new Set(['PRE', 'CODE', 'TEXTAREA', 'SCRIPT', 'STYLE', 'KBD', 'SAMP', 'VAR']);
const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'] as const;

const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

function isSkipped(el: Element | null): boolean {
  for (let n = el; n; n = n.parentElement) {
    if (SKIP_TAGS.has(n.tagName)) return true;
    if (n.getAttribute('data-no-i18n') === '1') return true;
  }
  return false;
}

function translateTextNode(node: Text): void {
  const raw = node.nodeValue;
  if (!raw) return;
  const key = norm(raw);
  if (!key) return;
  const hit = translate(key);
  if (!hit || hit === key) return;

  const lead = /^\s*/.exec(raw)![0];
  const trail = /\s*$/.exec(raw)![0];
  node.nodeValue = lead + hit + trail;
}

function translateAttrs(el: Element): void {
  for (const attr of ATTRS) {
    const v = el.getAttribute(attr);
    if (!v) continue;
    const key = norm(v);
    const hit = translate(key);
    if (hit && hit !== key) el.setAttribute(attr, hit);
  }
}

function walk(node: Node): void {
  if (node.nodeType === Node.TEXT_NODE) {
    const parent = (node as Text).parentElement;
    if (parent && !isSkipped(parent)) translateTextNode(node as Text);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const el = node as Element;
  if (isSkipped(el)) return;
  translateAttrs(el);
  for (const child of Array.from(el.childNodes)) walk(child);
}

let installed = false;

export function installZh(): void {
  if (installed) return;
  installed = true;

  document.documentElement.lang = 'zh-CN';
  walk(document.body);

  const observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'characterData') {
        const parent = (r.target as Text).parentElement;
        if (parent && !isSkipped(parent)) translateTextNode(r.target as Text);
      } else if (r.type === 'childList') {
        for (const n of Array.from(r.addedNodes)) walk(n);
      } else if (r.type === 'attributes') {
        const el = r.target as Element;
        if (!isSkipped(el)) translateAttrs(el);
      }
    }
  });

  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRS],
  });
}
