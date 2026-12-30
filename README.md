# 小箱出发 · 旅行攻略

[总站](https://travel-guide-art.pages.dev/) 已收录长白山、三亚、黄山、普吉岛、伊犁、阿勒泰。先从总览辨认交通与方位，再从顶部选择分区。票价和耗时供规划参考。

## [制作新目的地](docs/start-guide.md)

从参考站选择、资料表与独立预览开始。入口为 `python tools/start-guide.py <slug> <名称>`。

## 维护与发布

在仓库根目录运行 `python -m http.server 8000 --directory public`。访问 [本地总站](http://localhost:8000/)。新增目的地时按明信片规范维护数据并生成入口。Cloudflare Pages 跟随 main 发布 public。GitHub Pages 作为备用，需先在 [Pages 设置](https://github.com/liaoyiming222-art/travel-guide/settings/pages) 选择 GitHub Actions，触发范围见 [工作流](.github/workflows/pages.yml)。atlas-src 的早期生成方案仅作历史参考。

分别核实 [Cloudflare](https://travel-guide-art.pages.dev/) 和 [GitHub Pages](https://liaoyiming222-art.github.io/travel-guide/)。首次启用备用站后可从 [发布工作流](https://github.com/liaoyiming222-art/travel-guide/actions/workflows/pages.yml) 手动选择 main 运行。检查站点标题、目的地直达、返回、图标类型和实际页面内容，不能仅看 HTTP 状态。

## 制作与复测

[交互资产库](https://travel-guide-art.pages.dev/components/maps/#live) · [六站资产与复用](docs/assets-audit.md) · [验收清单和实测](QA.md)

[总站明信片](docs/postcards.md) · [地图与设计决策](docs/maps.md) · [详情与住宿](docs/spot-detail.md) · [门票](docs/tickets.md) · [行前准备](docs/prep.md) · [交通](docs/transport.md)

## 目录与归档

| 位置 | 用途 |
| --- | --- |
| public/index.html、public/guide/ | 总站及正式攻略 |
| public/assets/、public/components/ | 共享资源和交互示例 |
| [人物对比页](public/review/people/index.html) | 明信片规范引用的设计对照，保留原网址 |
| docs/、QA.md | 设计规范、资产盘点与验收记录 |
| tools/ | 导出及回归脚本 |
| [atlas-src/](atlas-src/README.md) | 历史源稿与旧版构建，输出与正式站隔离 |

临时试验放在发布目录外。审核结束后，先核对正式页面、组件和文档引用，再将有复用价值的原稿归档。已下线的[测试副本](https://github.com/liaoyiming222-art/travel-guide/tree/9854ed51aacc5c2d41a80b9ea1f3e8f95e3a1bbd/public/test)和[审核记录](https://github.com/liaoyiming222-art/travel-guide/tree/9854ed51aacc5c2d41a80b9ea1f3e8f95e3a1bbd/public/review)可在清理前的提交中查阅。
