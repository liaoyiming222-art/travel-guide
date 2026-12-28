# 旅行指南 · Travel Guide

以交互地图为核心的旅行攻略。首个目的地是冬季长白山，可比较西坡与北坡的住宿、接驳、游玩路线和票价，并使用行前清单。

## 使用

用浏览器打开 public/index.html，或在仓库根目录运行 python3 -m http.server 8000 --directory public。从总站选择目的地。长白山页面可用 #west 或 #north 直达分区。

## 部署

使用 main 分支的 public 目录，无需构建。适用于 Cloudflare Pages 和 Vercel 静态托管。新增目的地时按明信片规范生成总站入口。

## 内容

交通时间和价格为规划参考。图片与参考资料的出处可在景点预览和资料来源中查看。交互检查见 [QA.md](QA.md)。

## 可复用设计

[总站明信片](docs/postcards.md) · [互动地图规范及组件](docs/maps.md) · [地图资产预览](https://liaoyiming222-art.github.io/travel-guide/components/maps/)
