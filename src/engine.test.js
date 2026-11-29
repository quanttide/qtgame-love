import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import story from '../public/assets/story/story.json';

// 引擎集成测试：假时钟推进真实引擎（打字机/章节卡/选择/结局判定），
// 剧本数据走真实正本 story.json（fetch 打桩返回它）。
// 每个用例前重置模块，隔离引擎的模块级状态（waitingChoice、view 等）。
let store;
let engine;

const flush = (ms) => vi.advanceTimersByTimeAsync(ms);

async function clickApp() {
  engine.onAppClick({ target: { closest: () => null } });
  await flush(80);
}

// 推进到下一个「选择点」或「结局」；返回 'choice' | 'ending'
async function drive(maxSteps = 150) {
  for (let i = 0; i < maxSteps; i++) {
    const st = store.getState();
    if (st.screen === 'ending') return 'ending';
    if (st.choices) return 'choice';
    await flush(3000); // 覆盖章节卡（1900+650）与整句打字
    const st2 = store.getState();
    if (st2.screen === 'ending') return 'ending';
    if (st2.choices) return 'choice';
    await clickApp();
  }
  throw new Error('drive 超步数：未到达选择点或结局');
}

async function start(pov) {
  const p = engine.startGame(pov);
  await flush(600);
  await p;
}

async function choose(idx) {
  const st = store.getState();
  const c = st.choices.choices[idx];
  const locked = (c.need || 0) > st.courage;
  // 只等结算与反馈延迟，不等整段反馈台词（台词靠 drive 点击推进，整段等会死锁）
  const run = engine.onChoice(c, locked);
  await flush(400);
  void run;
  return locked;
}

async function playthrough(plan) {
  await start('her');
  for (const idx of plan) {
    expect(await drive()).toBe('choice');
    await choose(idx);
  }
  expect(await drive()).toBe('ending');
  return store.getState().ending;
}

beforeEach(async () => {
  vi.resetModules();
  vi.useFakeTimers();
  vi.stubGlobal('fetch', vi.fn(() =>
    Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(story) })));
  store = await import('./store.js');
  engine = await import('./engine.js');
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('引擎集成（假时钟 × 真实剧本正本）', () => {
  it('她视角开局：进游戏、徽章、首场景就位', async () => {
    await start('her');
    const st = store.getState();
    expect(st.screen).toBe('game');
    expect(st.hudVisible).toBe(true);
    expect(st.badgeText).toBe('知微 · 她');
    expect(st.badgeClass).toBe('her');
    expect(st.scene).toBe('s01');
    expect(st.dialogueVisible).toBe(true);
    expect(st.heart).toBe(0);
    expect(st.courage).toBe(3);
    expect(st.chapterCard?.show).toBe(true); // 序章转场卡
  });

  it('他视角开局：徽章与章节名正确', async () => {
    await start('him');
    expect(store.getState().badgeText).toBe('亭神 · 他');
    expect(await drive()).toBe('choice');
    expect(store.getState().chapterTag).toBe('序 · 序章');
    expect(store.getState().choices.prompt).toBe(story.storyHim.c1.prompt);
  });

  it('第一个选择点：题面/选项数与正本一致', async () => {
    await start('her');
    expect(await drive()).toBe('choice');
    const node = store.getState().choices;
    expect(node.prompt).toBe(story.storyHer.c1.prompt);
    expect(node.choices).toHaveLength(4);
  });

  it('选完走反馈台词并接到下一个选择点，心动与勇气按选项结算', async () => {
    await start('her');
    expect(await drive()).toBe('choice');
    await choose(2); // heart1, cr+1, 无门槛
    const mid = store.getState();
    expect(mid.heart).toBe(1);
    expect(mid.courage).toBe(4);
    expect(mid.dialogueVisible).toBe(true); // 反馈台词在播
    expect(await drive()).toBe('choice');
    expect(store.getState().choices.prompt).toBe(story.storyHer.c2.prompt);
  });

  it('勇气不足：点了弹诗意提示，不推进', async () => {
    await start('her');
    expect(await drive()).toBe('choice');
    store.setState({ courage: 0 });
    const locked = await choose(0); // need1 > 0
    expect(locked).toBe(true);
    expect(store.getState().poem?.msg).toContain('没有那份勇气');
    expect(store.getState().choices).not.toBeNull(); // 仍停在选择点
    expect(store.getState().heart).toBe(0);          // 未结算
    // 解锁后同一选项可正常推进（保证不把模块状态留在锁定态）
    store.setState({ courage: 4 });
    await choose(0);
    expect(store.getState().choices).toBeNull();
  });

  it('她视角完美结局：雨过天晴（说真话 + 心动达标）', async () => {
    const ending = await playthrough([2, 2, 2, 0]);
    expect(ending.title).toBe('雨过天晴');
    expect(store.getState().spokeTruth).toBe(true);
    expect(store.getState().heart).toBeGreaterThanOrEqual(5);
    expect(store.getState().hudVisible).toBe(false);
  });

  it('她视角普通结局：伞下的距离（心动够、没说真话）', async () => {
    const ending = await playthrough([0, 0, 0, 3]);
    expect(ending.title).toBe('伞下的距离');
    expect(store.getState().spokeTruth).toBe(false);
  });

  it('她视角错过结局：擦肩而过（心动不足）', async () => {
    const ending = await playthrough([3, 3, 3, 3]);
    expect(ending.title).toBe('擦肩而过');
    expect(store.getState().ending.icon).toBe('◌');
  });

  it('miss 结局把场景切回 s03', async () => {
    await playthrough([3, 3, 3, 3]);
    expect(store.getState().scene).toBe('s03');
  });
});
