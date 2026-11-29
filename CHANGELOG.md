# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

---

## [Unreleased]

- 新增 `assets/senses/`：游戏剧本素材落点，README 立结构规划——`sources/` 素材摘录、`acts/` 四幕 × 双视角成稿、`endings/` 六结局合拢，附写作约定；README 文档表同步。
- 补齐 `src/assets/comic/page1–4.png`（来源 quanttide-create 的「咖啡厅重逢」分镜，4 页 10 镜），修 `deploy-site.yml` 只上传 index.html 导致图片不发布的问题；浏览器实走主流程与画廊，无控制台错误。
- 关泄漏：HUD 不再显示心动/勇气，取消锁定提示与「另一个你」即时弹窗、结局错过清单；`startGame()` 重置 `spokeTruth`。`docs/prototype.md` 与 `docs/experience.md` 同步。
- 删除 `docs/forms.md`：形态候选对照不再单列；首选 1 + 2 保留在 index 的当前状态说明。
- 重写 `docs/`：全部删除后按主题重建为 index / design / prototype / experience 四篇；事实与判断分文件，README 文档表同步并修正「尚无实现」的过时状态。
- 初始化仓库：README 说明游戏以 fiction 为原型，创始人已授权给公司。
- 新增 `docs/forms.md`：五种候选形态（互动视觉小说、事业经营数值、舆论场模拟、重生循环、LLM 对手戏）逐条对照三条准入条件；README 文档表与意图仓链接同步。
- `docs/forms.md` 定形态 1 + 2（分支叙事 × 事业经营数值）为首选组合：心理与情感的变化推动事业的变化，这条因果是剧情暗线。
- 部署上线：新增 `.github/workflows/deploy-site.yml`，push main 即发布 `src/` 静态页到 https://love.game.quanttide.com/（OSS 桶 `qtgame-love-site` + CDN `love.game.quanttide.com`，照 qtgame 部署惯例）。
