// 游戏引擎：从原 src/index.html 的控制脚本逐行移植，只把 DOM 操作换成 store 写入。
// 玩法、数值、时序与原版一致；剧本数据运行时从 /assets/story/story.json 读取。
import { getState, setState } from './store.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MAX_HEART = 8;
const MAX_COURAGE = 4;

let view = null;                // { her: {story, endings, ...}, him: {...} }
let skipType = false;
let waitingChoice = false;
let advanceResolve = null;      // waitAdvance 的 resolve
let typeTimer = null;
let poemId = 0;

export function prefetchStory() {
  ensureStory().catch((err) => setState({ storyError: String(err) }));
}

async function ensureStory() {
  if (view) return view;
  const res = await fetch('/assets/story/story.json');
  if (!res.ok) throw new Error('剧本数据加载失败（HTTP ' + res.status + '）');
  const data = await res.json();
  view = {
    her: { story: data.storyHer, endings: data.endingsHer, name: '知微', badge: '她的视角 · 奔赴', badgeClass: 'her' },
    him: { story: data.storyHim, endings: data.endingsHim, name: '亭神', badge: '他的视角 · 等待', badgeClass: 'him' },
  };
  return view;
}

/* ===== 场景切换 ===== */
function setScene(s) {
  if (s === getState().scene) return;
  setState({ scene: s });
}

/* ===== 打字机 ===== */
function typeText(str) {
  return new Promise((resolve) => {
    let i = 0;
    setState({ text: '' });
    function step() {
      if (skipType) {
        setState({ text: str });
        typeTimer = null;
        resolve();
        return;
      }
      if (i < str.length) {
        i += 1;
        setState({ text: str.slice(0, i) });
        typeTimer = setTimeout(step, str[i - 1] === '\n' ? 90 : 28);
      } else {
        setState({ text: str });
        typeTimer = null;
        resolve();
      }
    }
    step();
  });
}

function waitAdvance() {
  return new Promise((resolve) => {
    advanceResolve = resolve;
  });
}

// 应用根节点点击入口：等台词时推进（点击继续 / 跳过打字）
export function onAppClick(e) {
  if (e.target.closest('.choices-wrap') || e.target.closest('.btn')) return;
  if (waitingChoice) return;
  if (advanceResolve) {
    const r = advanceResolve;
    advanceResolve = null;
    r();
  }
}

async function playLines(lines) {
  for (const ln of lines) {
    if (ln.scene) setScene(ln.scene);
    setState({
      speakerText: ln.s === 'narration' ? '旁白' : ln.s === 'him' ? '亭神' : '知微',
      speakerClass: ln.s === 'narration' ? 'narration' : ln.s === 'him' ? 'him' : 'her',
    });
    skipType = false;
    const p = typeText(ln.t);
    await waitAdvance();
    skipType = true;
    await p;
  }
}

/* ===== 诗意提示 ===== */
function showPoem(msg) {
  poemId += 1;
  setState({ poem: { msg, id: poemId } });
}

/* ===== 选择 ===== */
async function showChoices(node) {
  waitingChoice = true;
  setState({ dialogueVisible: false, choices: node });
  if (node.scene) setScene(node.scene);
}

export async function onChoice(c, locked) {
  if (!waitingChoice) return;
  if (locked) {
    showPoem('这句话到了嘴边，却终究没有那份勇气说出口。');
    return;
  }
  waitingChoice = false;
  const st = getState();
  const patch = { choices: null };
  if (c.heart) {
    const nh = Math.min(MAX_HEART, st.heart + c.heart);
    if (nh > st.heart) {
      patch.heart = nh;
      patch.heartsPulse = st.heartsPulse + 1;
    }
  }
  if (c.cr) {
    const nc = Math.max(0, Math.min(MAX_COURAGE, st.courage + c.cr));
    if (nc !== st.courage) {
      patch.courage = nc;
      if (c.cr < 0) {
        patch.courageShrink = true;
        setTimeout(() => setState({ courageShrink: false }), 260);
      }
    }
  }
  if (c.climax) patch.spokeTruth = true;
  setState(patch);
  await sleep(280);
  if (c.reply && c.reply.length) {
    setState({ dialogueVisible: true });
    await playLines(c.reply);
  }
  if (c.next === 'endingCheck') decideEnding();
  else playNode(c.next);
}

/* ===== 结局 ===== */
function showEnding(key) {
  const st = getState();
  const v = view[st.pov];
  const e = v.endings[key];
  if (key === 'miss') setScene('s03');
  setState({
    hudVisible: false,
    dialogueVisible: false,
    choices: null,
    ending: { icon: e.icon, title: e.title, en: e.en, text: e.text, badge: v.badge, badgeClass: v.badgeClass },
  });
  setTimeout(() => setState({ screen: 'ending' }), 500);
}

function decideEnding() {
  // 完美结局的门槛不只是心动，更需要「在最后鼓起勇气说出那句话」。
  const st = getState();
  if (st.spokeTruth && st.heart >= 5) showEnding('perfect');
  else if (st.heart >= 3) showEnding('normal');
  else showEnding('miss');
}

/* ===== 章节卡 ===== */
async function showChapter(num, title, sub) {
  setState({ chapterCard: { show: true, num: 'CH.' + num, title, sub } });
  await sleep(1900);
  setState((s) => ({ chapterCard: s.chapterCard ? { ...s.chapterCard, show: false } : null }));
  await sleep(650);
}

async function playNode(id) {
  const node = view[getState().pov].story[id];
  if (!node) return;
  if (node.chapter) {
    setState({ chapterTag: node.chapter[1] });
    await showChapter(node.chapter[0], node.chapter[2], node.chapter[3]);
  }
  if (node.lines) await playLines(node.lines);
  if (node.choices) await showChoices(node);
  else if (node.next) playNode(node.next);
}

/* ===== 流程控制 ===== */
export async function startGame(selectedPov) {
  try {
    await ensureStory();
  } catch (err) {
    setState({ storyError: String(err) });
    return;
  }
  const st = getState();
  const pov = selectedPov || st.pov;
  const v = view[pov];
  setState({
    pov,
    heart: 0,
    courage: 3,
    spokeTruth: false,
    heartsPulse: 0,
    courageShrink: false,
    poem: null,
    screen: 'game',
    galleryOpen: false,
    hudVisible: true,
    badgeText: v.name + (pov === 'her' ? ' · 她' : ' · 他'),
    badgeClass: v.badgeClass,
    dialogueVisible: true,
    choices: null,
    chapterCard: null,
    ending: null,
    text: '',
    storyError: null,
  });
  setScene('s01');
  await sleep(300);
  playNode('start');
}

export function showPovScreen() {
  setState({ screen: 'pov', hudVisible: false });
}

export function showTitle() {
  setState({ screen: 'title' });
}

export function openGallery() {
  setState({ galleryOpen: true });
}

export function closeGallery() {
  setState({ galleryOpen: false });
}
