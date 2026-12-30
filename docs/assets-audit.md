# 六地视觉资产盘点 · 2026-12-30

基线 [db056f5](https://github.com/liaoyiming222-art/travel-guide/tree/db056f5/public)，仅统计发布目录的正式攻略和组件。基线中的审核页、测试页和历史源稿不计为可复用实现。清理后仅保留明信片规范引用的[人物对比页](../public/review/people/index.html)，其几何人物直接读取正式素材。验收条件为六地均可打开、示例可操作、资源路径存在、导出可重现、每个重复项能定位到调用方。

## 5.1 逐站核对

六站都有总站明信片、地图、地点详情与手绘关闭、季节、缩放、交通及准备。下表列出差异及本次填补的示例缺口。点击站名查原始坐标、文案与交互。

| 正式来源 | 原有资产和差异 | 本次接入地图库的内容 | 重复维护点 |
|---|---|---|---|
| [伊犁](../public/guide/yili/index.html) | 总览和四区，山路季节状态 | 竖幅地图、放大与四季 | paint、show 与阿勒泰相似 |
| [长白山](../public/guide/changbaishan/index.html) | 总览和两坡，双轨铁路，分坡住宿 | 三张手机构图、分坡记忆、加减和全图 | showLodge 包装、旧票务结构 |
| [三亚](../public/guide/sanya/index.html) | 总览和四湾，按湾选住 | 五张主图及西岛、南山、森林公园、蜈支洲岛 | stayInfo、titleArt、内联票务 |
| [黄山](../public/guide/huangshan/index.html) | 四季总览 SVG、登山图热点 | 双图切换和独立缩放，修正导出副标题 | switchView、双缩放器、票务标记 |
| [普吉岛](../public/guide/phuket/index.html) | 总览、本岛、出海，共用住处 | 皮皮岛、两种船线、出海换住 | openCard、titleArt、内联票务 |
| [阿勒泰](../public/guide/altay/index.html) | 总览和四区，禾木住宿只读 | 村内图及原来缺的喀纳斯冬季票样 | paint、show、示例数据副本 |

## 5.2 组件索引

- [地图](https://liaoyiming222-art.github.io/travel-guide/components/maps/#live)直接嵌入正式页，切换尺寸后使用框内顶部导航。局部快捷入口点击同一组生产按钮。上方微型场景用模拟时间，切季、封路、点时长和地点；下方可下载 [8 类卡、3 款景点、7 种交通和关闭状态、3 个枢纽图标](../public/assets/maps/)。[笔形关闭](../public/assets/close-pen.svg)配 preview-close.css，打开示例后点笔形按钮。
- [详情](../public/components/details/index.html)按 examples 的点位打开六地景点及四地住宿，调用 [SpotDetail](../public/assets/spot-detail.js)。[交通](../public/components/transport/index.html)切换直达与换乘，来源 [transport-card.js](../public/assets/transport-card.js)。
- [票根](../public/components/tickets/index.html)的 samples 和[准备](../public/components/prep/index.html)的 samples 是排版样本。阿勒泰取 tickets() 的喀纳斯冬季分支。更新内容以六站源码为准。 [明信片](../public/components/postcards/index.html)读 [destinations.json](../public/assets/postcards/destinations.json)。

## 5.3 复用检查与建议

六站均调用 TripPrep.render、renderTransport、SpotDetail.open，均保留 pen-close。五站直接调用 GuideMap.spot，黄山通过 [导出脚本](../tools/export-map-assets.py)写入四季图。六站共用 tickets/cards.css。长白山通过 ticketSkin 动态加载到 Shadow DOM，其他五站在文档中引入。阿勒泰调用 renderTickets，其余五站自行组装票根内容。四站调用 openStay，其中禾木不传 select。

1. 优先从正式数据生成准备与门票样本，减少双写。逐站迁移到 renderTickets 时保留项目按钮及季节条件，用点击后标题和票价对照。
2. 三亚和普吉岛共用标题绘制、季节按钮和缩放外壳的候选实现，保留各自 draw、手机坐标、船线和住宿状态。伊犁和阿勒泰可抽取 show 中的导航及缩放复位逻辑，保留地形和通行规则。
3. 住宿只共享弹窗参数与关闭约定。分坡、分湾、跨图和只读分别测试，避免一个全局选项覆盖各区。黄山热点与长白山线路单独维护。本轮未迁移生产渲染器。

### 首轮本地验收记录（6ae0ad5，后续复测见 [QA](../QA.md)）

Chromium 模拟，六组件页各查 320、393、1470 宽的根宽。地图页实点 6 个站、5 个局部入口、关闭示例、季节与封路，Enter 选中公路后读出“雪都机场 → 游客中心 · 关闭”。三亚四导览在三档尺寸均返回区域图，窄屏放大复位，桌面按生产规则隐藏放大。详情页 10 个示例均出现对应标题。切换准备、交通过滤及票根，阿勒泰显示冬季全域票。六页所查链接分别为地图 35、详情 6、准备 17、交通 15、票根 17、明信片 44，各页去重后站内路径无缺失，未验证所有站外链接。导出 --check 修正后通过，四季生产 SVG 无改动。
