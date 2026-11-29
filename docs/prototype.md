# 原型事实

只记 `src/index.html`（2026-11-29）里已经存在的东西；判断见 [experience.md](experience.md)。

## 形态与交付

- 单文件 `src/index.html`（1056 行），产物即源码，无构建步骤。
- push main → GitHub Actions 上传 OSS `qtgame-love-site` → CDN love.game.quanttide.com。
- `assets/comic/page1–4.png` 已补齐，来源 `quanttide-create/data/profile/panels/1_咖啡厅重逢/`；4 页共 10 镜。

## 叙事结构

- 四幕：序、其二 · 她坐下来、其三 · 毛巾、其四 · 两杯咖啡。
- 她/他双视角，节点 ID 共用；每视角 36–37 条台词、4 个选择点，每点 4 个选项。
- 结局各三种：雨过天晴 / 伞下的距离 / 擦肩而过（她）；等到天晴 / 未说出口 / 窗内窗外（他）。

## 数值与判定

- 心 `heart` 0–8；勇气 `courage` 初始 3、上限 4。
- 选项心动值固定 2 / 2 / 1 / 0；前两项通常带 `need:1`，最终真话带 `need:2`；勇气不足的按钮外观与其余相同，点击只弹提示，不推进。
- 完美结局条件：`spokeTruth && heart >= 5`；真话选项标 `climax:true` 且需勇气 ≥ 2。
- `startGame()` 每次重置 `spokeTruth`。

## 反馈与节奏

- 选项数据仍带 `lost`，但不再展示：选完直接播即时反馈，结局不再列「错过的瞬间」。
- HUD 不再显示心动与勇气；数值仍在内部计算。
- 章节卡 1900 + 650 ms 不可跳过；打字机 28 ms/字；每句台词需一次点击推进。
- 背景统一 `blur(5px) brightness(.66)`；画廊 4 页可打开，副标题「全10镜」与内容一致；全程无音频。
