#!/usr/bin/env node
/**
 * 正本方向 A：public/assets/story/story.json 是剧本正本，
 * 本脚本把正本导出为 assets/senses/ 的人读稿（一个场景一个文件）。
 * 改剧本改 story.json，然后 `npm run export:senses` 再生读稿。
 *
 * 输出格式与 2026-11-29 的首版提取逐字一致（再生应零 diff）。
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const story = JSON.parse(readFileSync(join(root, 'public/assets/story/story.json'), 'utf8'));
const outDir = join(root, 'assets/senses');
mkdirSync(outDir, { recursive: true });

const SPK = { narration: '叙述', her: '她', him: '他' };
const POV = { her: '她', him: '他' };
const SCENES = [
  ['01', '序', 'start', 'c1'],
  ['02', '她坐下来', 'ch2', 'c2'],
  ['03', '毛巾', 'ch3', 'c3'],
  ['04', '两杯咖啡', 'ch4', 'c4'],
];

function sceneFile(pov, num, title, ck, nk) {
  const s = story[`story${pov[0].toUpperCase()}${pov.slice(1)}`];
  const ch = s[ck];
  const node = s[nk];
  const cn = ch.chapter || ['', '', '', ''];
  const L = [
    `# ${num} ${title} · ${POV[pov]}视角`,
    '',
    `章节：${cn[1]} ｜ 副题：${cn[3]} ｜ 节点 ${ck} → ${nk}`,
    '',
    `## ${cn[2]}`,
    '',
  ];
  for (const ln of ch.lines) L.push(`- ${SPK[ln.s]}：${ln.t}`);
  L.push('', '## 选择', '', node.prompt, '');
  node.choices.forEach((o, i) => {
    L.push(`**${i + 1}. ${o.text}**`);
    for (const rr of o.reply || []) L.push(`- ${SPK[rr.s]}：${rr.t}`);
    L.push(`- 错过的可能：${o.lost}`);
    L.push('');
  });
  return L.join('\n').replace(/\s+$/, '') + '\n';
}

function endingFile(pov, key) {
  const e = story[`endings${pov[0].toUpperCase()}${pov.slice(1)}`][key];
  const L = [
    `# 05 结局 · ${POV[pov]} — ${e.title}`,
    '',
    `节点 ${key} ｜ ${e.en} ｜ ${e.icon}`,
    '',
    e.text,
    '',
  ];
  return L.join('\n');
}

let n = 0;
for (const pov of ['her', 'him']) {
  for (const [num, title, ck, nk] of SCENES) {
    writeFileSync(join(outDir, `${num}-${title}-${POV[pov]}.md`), sceneFile(pov, num, title, ck, nk));
    n++;
  }
  for (const key of ['perfect', 'normal', 'miss']) {
    writeFileSync(join(outDir, `05-${POV[pov]}-${story[`endings${pov[0].toUpperCase()}${pov.slice(1)}`][key].title}.md`), endingFile(pov, key));
    n++;
  }
}
console.log(`导出 ${n} 篇 → assets/senses/`);
