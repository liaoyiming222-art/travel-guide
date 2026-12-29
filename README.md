# 小箱出发 · 旅行攻略

[总站](https://liaoyiming222-art.github.io/travel-guide/) 已收录长白山、三亚、黄山、普吉岛、伊犁、阿勒泰。先从总览辨认交通与方位，再从顶部选择分区。票价和耗时供规划参考。

## 维护与发布

在仓库根目录运行 `python -m http.server 8000 --directory public`。访问 [本地总站](http://localhost:8000/)。新增目的地时按明信片规范维护数据并生成入口。GitHub Pages 直接发布 main 的 public 目录，触发范围见 [工作流](.github/workflows/pages.yml)。atlas-src 的早期生成方案仅作历史参考。

## 制作与复测

[交互资产库](https://liaoyiming222-art.github.io/travel-guide/components/maps/#live) · [六站资产与复用](docs/assets-audit.md) · [验收清单和实测](QA.md)

[总站明信片](docs/postcards.md) · [地图与设计决策](docs/maps.md) · [详情与住宿](docs/spot-detail.md) · [门票](docs/tickets.md) · [行前准备](docs/prep.md) · [交通](docs/transport.md)
