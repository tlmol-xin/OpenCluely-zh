import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
// 接入 CN 的运行时 DOM 汉化层（词典 + 观察器），在挂载前安装。
import { installZh } from './lib/zh-localize';

installZh();

const app = mount(App, {
  target: document.getElementById('app')!,
});

export default app;
