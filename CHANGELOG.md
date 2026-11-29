# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

---

## [Unreleased]

- 补齐 React 测试规范四层并设为部署闸门：eslint（react-hooks 规则，顺手修掉 useMemo 内联与 effect 内 setState 两处写法、删掉原单文件遗留的死变量 typeTimer，诗意提示改为挂载即播的 CSS 周期动画）；Vitest 单元（store、导出脚本）；Vitest 组件与集成（Testing Library 覆盖 Hud/Dialogue/ChapterCard/Choices/四屏/PoemToast，假时钟 + 真实剧本正本驱动引擎完整通关，验证完美/普通/错过三种结局与锁选项诗意提示，53 用例）；Playwright 端到端（channel:chrome 免下载，画廊图片解码与她视角通关、他视角开局，2 用例）。CI 顺序改为 install → lint/test/test:e2e → build → 上传，测试不过不发版；`npm run export:senses` 重构出纯函数 buildSenses 供漂移守卫测试，再生仍零 diff。
- 修 CDN 回源重写：love.game 的 `back_to_origin_url_rewrite` 旧规则只豁免 index/404、漏了 `assets/`，Vite 产物（JS/CSS/剧本/图片全在 `/assets/` 下）被整条改写成 index.html、线上白屏；改为家族同款 `^/(?!index\.html$|404\.html$|assets/).*` 并删除旧配置（源站对象经签名 URL 验证完好），线上资源回读、四屏几何、通关与画廊图片全部复验通过。
- 重构为 React + Vite 工程（仓根为工程根）：根 `index.html` + `src/` 引擎与组件，剧本数据独立为 `public/assets/story/story.json` 正本、运行时读取，漫画底图移至 `public/assets/comic/`；玩法、数值、文案与原单文件逐字一致，标题/视角/对话/选择四屏几何与线上版逐项对齐（迁移中修过一处 `#titleScreen` id 丢失导致的横排）。
- CI 改为构建部署：`npm ci && npm run build` 后上传 `dist/`（404 兜底同源 `dist/index.html`），不再直接上传源码目录。
- 新增 `scripts/export-senses.mjs`（`npm run export:senses`）：按 A 方案从剧本正本导出 `assets/senses/` 读稿，再生与手提取版零 diff；senses README 注明正本方向。
- 提取原型既有剧本：`src/index.html` 的双视角剧情与结局数据原样搬成 `assets/senses/` 14 篇——四幕 × 双视角 8 篇场景（含选择、反馈与错过的可能）＋六种结局，逐条与源码对账无缺漏；数值与节点 ID 只在篇首做对齐标注。
- 新增 `assets/senses/`：游戏剧本落点，一个场景一个文件、按剧情顺序编号、需要时加视角后缀；README 文档表同步。
- 补齐 `src/assets/comic/page1–4.png`（来源 quanttide-create 的「咖啡厅重逢」分镜，4 页 10 镜），修 `deploy-site.yml` 只上传 index.html 导致图片不发布的问题；浏览器实走主流程与画廊，无控制台错误。
- 关泄漏：HUD 不再显示心动/勇气，取消锁定提示与「另一个你」即时弹窗、结局错过清单；`startGame()` 重置 `spokeTruth`。`docs/prototype.md` 与 `docs/experience.md` 同步。
- 删除 `docs/forms.md`：形态候选对照不再单列；首选 1 + 2 保留在 index 的当前状态说明。
- 重写 `docs/`：全部删除后按主题重建为 index / design / prototype / experience 四篇；事实与判断分文件，README 文档表同步并修正「尚无实现」的过时状态。
- 初始化仓库：README 说明游戏以 fiction 为原型，创始人已授权给公司。
- 新增 `docs/forms.md`：五种候选形态（互动视觉小说、事业经营数值、舆论场模拟、重生循环、LLM 对手戏）逐条对照三条准入条件；README 文档表与意图仓链接同步。
- `docs/forms.md` 定形态 1 + 2（分支叙事 × 事业经营数值）为首选组合：心理与情感的变化推动事业的变化，这条因果是剧情暗线。
- 部署上线：新增 `.github/workflows/deploy-site.yml`，push main 即发布 `src/` 静态页到 https://love.game.quanttide.com/（OSS 桶 `qtgame-love-site` + CDN `love.game.quanttide.com`，照 qtgame 部署惯例）。
