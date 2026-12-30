# 新目的地启动与交付

先读文件库《旅行攻略制作手册》的最新正文。这里维护代码入口和操作方法。只有目的地名称时，先交路线草图。下列示例用 `sample` 作为目录名，执行时换为目的地标识。

## 1. 选参考与确定范围

| 主要决策 | 参考页面 | 可复用内容 | 需要重新核查 |
| --- | --- | --- | --- |
| 山岳、多入口 | [黄山](../public/guide/huangshan/index.html)、[长白山](../public/guide/changbaishan/index.html) | 山下换乘与山上导览分层、分区入口 | 山门、索道方向、季节封闭、跨区交通 |
| 海滨城市 | [三亚](../public/guide/sanya/index.html) | 分湾导航、地图内局部导览、分区住宿记忆 | 海湾方位、接驳、旺季与天气 |
| 海岛与跳岛 | [普吉岛](../public/guide/phuket/index.html) | 陆路与船线、跨图选住、路线切换 | 码头、登船点、航期、返程 |
| 大范围自驾 | [伊犁](../public/guide/yili/index.html) | 走廊分区、长距离压缩、道路切换 | 山口、绕行、里程和限行 |
| 多区域与季节变化 | [阿勒泰](../public/guide/altay/index.html) | 多区切换、只读住宿、季节图 | 冬夏通行、换乘及住宿条件 |

可组合参考。路线简单时保留一张图。先列出采用的交互、不能沿用的当地数据和未决项。对照导航与官方资料，交付带方位、来回方向和换乘的草图。只采集会改变出行决策的连接。

## 2. 建立本地草稿

仓库根目录执行，Python 3.10+。脚本拒绝覆盖同名草稿或正式目录。

```sh
python tools/start-guide.py sample 样例
python -m http.server 8000 --bind 127.0.0.1 --directory drafts/sample/public
```

打开 [本地样例](http://127.0.0.1:8000/guide/sample/)。草稿在被 Git 忽略的 `drafts/sample/`。其中 public 为独立预览，含创建时的总站与资产快照，返回总站可看卡片，既有攻略请在正式本地站测试。资料表和案例配置位于 public 之外。草稿没有自动备份，跨会话前把调研记录保存到项目资料目录或文件库。

- 填点位、路段、票务、住宿四表。记录来源、核验日期、适用期和冲突项。共用点位 ID，价格与预约只维护一份事实。
- [基础页](../templates/guide.html)已接入地图、缩放、键盘打开详情、票根、行前准备和站点图标。示例是结构验证稿。用最拥挤的区域做手机和桌面两套构图，保留真实方位，确认一张后再扩展。
- 按实际需要增加季节、住宿与分区。交通脚本已载入，按[交通规范](transport.md)增加真实数据和调用，核实出发城市。按[明信片规范](postcards.md)设计封面、人物、三项玩法和邮戳，提交新旧卡对照。共用模块见[地图](maps.md)、[详情](spot-detail.md)、[票根](tickets.md)、[行前准备](prep.md)。
- 交付代表区域可点击稿和手机局部。第三次审核交付完整攻略预览、回归结果和未测范围。除非用户授权连续推进，每次审核后等待决定。

## 3. 接入与验收

在独立工作副本完成以下步骤。审核通过后才推送 main。

1. 将完成的攻略放入 `public/guide/<slug>/index.html`，仅同步新增或更改的资源。不要用整个草稿覆盖 public。删除示例点位、测试文案和 data-draft 提示，核对是否保留 noindex。产品图标返回 ../../index.html。保留模板中的 favicon.ico、SVG、48px PNG、180px Apple Touch Icon 以及 512px 分享图。前四项用相对路径，og:image 使用 https://travel-guide-art.pages.dev/assets/travel-icon.png 。用真实设备新建阅读列表条目核验，浏览器缓存表现单列。
2. 将补全的 postcard.json 对象追加至 [destinations.json](../public/assets/postcards/destinations.json)，运行 `node tools/build-postcards.mjs`。所有条目均立即生成。检查仅新增目标卡片。
3. 把 cases.json 的键值合并到 [guide-cases.json](../tools/guide-cases.json)，键与目录名一致。地图与住宿脚本会读取它。新增独特行为需增加专属断言。组件陈列按代表实例维护，新增交互时同步更新资产示例。
4. 运行 [QA 全部命令](../QA.md)。地图逐一检查真实路线、文字遮挡、弹窗、费用和季节。完整回归包含旧站。
5. 核对父提交和差异，确认没有草稿与敏感信息。推送后按 [发布说明](../README.md) 验证两个平台，记录提交号、真实访问结果和可回退版本。

### 测试配置速查

| 字段 | 如何填写 |
| --- | --- |
| areas | 从总览开始，按导航列出分区。单图可不设置切区按钮 |
| anchor | 两个总览 SVG 点位的 aria-label 前缀及坐标轴。0 表示从左至右，1 表示从上到下 |
| seasons | 验收时依次点击的按钮文字。全年无切换填空数组 |
| desktopZoom | 桌面端是否提供放大和复位，手机默认均检查 |
| stays | 每行依次是分区、住宿点、select 或 readonly。无住宿填空数组 |
| locals、back、localSelected | 可选。分区对应导览名数组、返回按钮文字、是否检查子导览选中。参照三亚和普吉岛 |

基础样例只验证共用行为。地图采用不同的点位结构、切换方式或路线反馈时，同步扩展检查脚本。若未配置，先补齐配置再判定通过。
