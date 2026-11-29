# 原型事实

只记当前实现里已经存在的东西；判断见 [experience.md](experience.md)。

## 形态与交付

- React + Vite 工程，仓根即工程根：根 `index.html` 为入口，`src/` 是引擎（`engine.js` 状态机）与组件，`public/assets/story/story.json` 是剧本正本（运行时读取），`public/assets/comic/page1–4.png` 是漫画底图；`npm run build` 产物 `dist/`，无样式预处理器。
- push main → GitHub Actions `npm ci && npm run build` → 上传 `dist/` 到 OSS `qtgame-love-site` → CDN love.game.quanttide.com。
- 漫画底图 `public/assets/comic/page1–4.png`，来源 `quanttide-create/data/profile/panels/1_咖啡厅重逢/`；4 页共 10 镜。
- `assets/senses/` 的场景读稿由 `npm run export:senses` 从剧本正本导出，不手改。
- 测试四层，均为部署前置闸门（CI 先测后构建）：eslint（react-hooks 规则）、Vitest 单元（store、导出脚本）、Vitest 组件与集成（Testing Library + 假时钟跑真实引擎全流程、三种结局）、Playwright 端到端（真浏览器画廊加载与通关）；本机入口 `npm run lint` / `npm test` / `npm run test:e2e`。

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
