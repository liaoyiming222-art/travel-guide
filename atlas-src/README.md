# 旅行手册历史源稿

这里保留单文件长白山和早期总站的生成素材。旧数据使用 activities、published 字段。需要复现旧版时，在仓库根目录运行 `node atlas-src/build.cjs`。脚本从正式站读取共享素材，仅写入已忽略的 `atlas-src/output/`，生成旧版 public 目录和 Travel-Atlas.html。日常发布无需运行。

当前站点按 [根目录说明](../README.md) 预览和发布。新增攻略放在 public/guide/目的地/index.html。维护 [正式目的地数据](../public/assets/postcards/destinations.json)，按 [明信片规范](../docs/postcards.md) 生成入口，再执行 [验收清单](../QA.md)。普吉岛调研来源保留在 [SOURCES.md](phuket/SOURCES.md)。

## 保留的原稿

- [旧版人物](assets/mother.svg) 供历史构建使用，从提交 addf1e9 恢复。
- 普吉岛第二版[封面](phuket/v2/cover.webp)与[桨板插图](phuket/v2/paddle.svg)来自原测试目录，与正式素材不同，仅供设计参考。
