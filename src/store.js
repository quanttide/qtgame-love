import { useSyncExternalStore } from 'react';

// 全局游戏状态：引擎（engine.js）按原版命令式流程写入，组件只读渲染。
const initial = {
  screen: 'title',        // title | pov | game | ending
  galleryOpen: false,
  pov: 'her',
  heart: 0,
  courage: 3,
  spokeTruth: false,
  heartsPulse: 0,         // 心动变化时递增，驱动心跳动画重播
  courageShrink: false,   // 勇气下降时光点收缩一瞬
  scene: 'title',
  hudVisible: false,
  badgeText: '',
  badgeClass: '',
  chapterTag: '序 章',
  dialogueVisible: false,
  speakerText: '旁白',
  speakerClass: 'narration',
  text: '',
  choices: null,          // 选择节点 {scene, prompt, choices}
  chapterCard: null,      // {show, num, title, sub}
  ending: null,           // {icon, title, en, text, badge, badgeClass}
  poem: null,             // {msg, id}
  storyError: null,
};

let state = initial;
const listeners = new Set();

export function setState(patch) {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
  listeners.forEach((l) => l());
}

export function getState() {
  return state;
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useGame() {
  return useSyncExternalStore(subscribe, getState);
}
