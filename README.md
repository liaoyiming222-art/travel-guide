# 旅行指南 · Travel Guide

以交互地图为核心的旅行攻略。首个目的地是冬季长白山，可比较西坡与北坡的住宿、接驳、游玩路线和票价，并使用行前清单。

## 使用

用浏览器打开 public/index.html，或在仓库根目录运行 python3 -m http.server 8000 --directory public。默认显示两坡总览，地址末尾加 #west 或 #north 可直达分区。

## 部署

使用 main 分支的 public 目录，无需构建。适用于 Cloudflare Pages 和 Vercel 静态托管。更新攻略时替换 public/index.html。

## 内容

交通时间和价格为规划参考。图片与参考资料的出处可在景点预览和资料来源中查看。交互检查见 [QA.md](QA.md)。
