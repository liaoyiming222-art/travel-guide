# 小箱出发 · 交通路线卡片

[在线切换季节和卡片类型](https://liaoyiming222-art.github.io/travel-guide/components/transport/) · [公共组件与路线数据](../public/assets/transport-card.js) · [展示页源码](../public/components/transport/index.html)

让读者看清从上海出发在哪儿换乘、每段花多久、票价多少。多个分区共用同一条进出路线时，放在总览。伊犁、三亚、普吉岛和阿勒泰在总览展示。长白山西坡和北坡各有路线，黄山把进山交通放在登山图下。

## 按行程选版式

| 游客需要比较什么 | 排版 | 对照 |
| --- | --- | --- |
| 一条直达线路 | 起终点分列两侧，时长和价格在线段中间，窄屏可分行 | [三亚](https://liaoyiming222-art.github.io/travel-guide/components/transport/#sanya) |
| 多个出发站或直达方案 | 每个方案独立一行，共用卡头。共用的末段接驳只写一次 | [黄山](https://liaoyiming222-art.github.io/travel-guide/components/transport/#huangshan) |
| 直达与换乘，或多条换乘路线 | 每个换乘站对应一个节点，站名在线上，每段方式、耗时与价格在线下居中 | [长白山西坡](https://liaoyiming222-art.github.io/travel-guide/components/transport/#west) |

卡头固定为「交通路线　上海出发」。每段只标一次时长和价格。把跨站移动单列为一段，保留出租车的「/车」单位。票价、班次来源留在调研记录。

## 手机效果

以下为 390 px 视口的组件截图。用截图核对布局，用在线示例查看当前内容。视觉改版时同步更新受影响的截图。

| 三亚 · 雨季 | 黄山 · 全年 | 长白山西坡 · 夏季 |
| --- | --- | --- |
| ![直飞](transport/sanya.png) | ![两条高铁](transport/huangshan.png) | ![直飞、空铁联程和高铁](transport/west.png) |

## 单独使用图标、线型或配色

[预览并下载](https://liaoyiming222-art.github.io/travel-guide/components/transport/#assets) · [源文件目录](../public/assets/transport/) · [配色 CSS](../public/assets/transport/colors.css)

整卡用下方的 `renderTransport`。只需要图标或路线时，在攻略页直接引用 SVG，无需加载卡片脚本。

| 用途 | 文件 |
| --- | --- |
| 卡头 | 行李箱 `trip.svg`、纸飞机 `paper.svg` |
| 方案图标 | 飞机 `plane.svg`、列车 `train.svg`、换乘 `change.svg` |
| 路线 | `line-flight.svg`、`line-rail.svg`、`line-metro.svg`、`line-road.svg`、`line-walk.svg` |

从 `public/guide/目的地/index.html` 引用的例子如下。图标保持原比例，线型设为 20 px 高，宽度跟随容器。自带起终点和方向箭头，适合独立路段。

```html
<link rel="stylesheet" href="../../assets/transport/colors.css">
<div style="color:var(--trip-text)">
  <img src="../../assets/transport/plane.svg" width="30" alt=""> 直飞
  <img src="../../assets/transport/line-flight.svg" width="100%" height="20" alt="飞往">
</div>
```

同一文件多次使用时，优先通过 `img` 引用，隔离 SVG 内部的图案和遮罩 ID。颜色变量见在线资产页。

### 维护方式

正式卡片仍由 `transport-card.js` 渲染。修改组件后，在仓库根目录运行 `node tools/export-transport.mjs`，再运行 `node tools/export-transport.mjs --check` 核对导出文件。脚本提取图标、配色和航线曲线。其余 CSS 线型、端点和箭头由[导出脚本](../tools/export-transport.mjs)用 SVG 绘制，改动形状时同步调整脚本，并在展示页对照「卡片示例」和「基础资产」。

## 新目的地接入

1. 在公共组件的 `data` 中新增目的地，沿用相近案例的结构。路线格式为 `[标题, 图标, 站点数组, 路段数组]`，每段为 `[方式, 耗时, 价格]`。站点数比路段数多一。图标用 `plane`、`train` 或 `change`。金额省略 ¥，免费段填「免费」。
2. 在攻略页放置独立容器，载入组件。切换季节时用当前季节索引再次调用。四季按春夏秋冬传 0、1、2、3，旱雨季传 0、1，全年固定线路省略第三个参数。组件标题固定为「上海出发」，修改出发地时同步调整标题与路线数据。现有数据函数将春秋合并，新增目的地若需区分春秋，先扩展季节判断。
3. 在展示页的 `examples` 添加名称、锚点和季节选项，复用同一份路线数据。图标、线型和排版由公共组件统一维护。

```html
<div id="traffic"></div>
<script src="../../assets/transport-card.js"></script>
<script>
  const host = document.querySelector('#traffic')
  let selected = 0
renderTransport(host, '长白山北坡', 1, selected, index => { selected = index })
</script>
```

第四、五参数分别为选中索引和切换回调。长白山传入两项，支持鼠标、Enter 和空格选线。其他五站省略两项，保留信息展示。资产页按相同规则预览，选择不会写回攻略。

| 方式字段 | 组件画法 |
| --- | --- |
| 飞行 | 蓝色弧形虚线 |
| 高铁、动车、城际、火车、夜车 | 棕色轨道线 |
| 地铁 | 紫色双线 |
| 打车 | 绿色实线 |
| 步行 | 灰蓝点线 |

单段直达用 `direct`，由图标决定航线或铁路线。多段路线逐段填写上表中的方式。增加自驾、大巴等新字段时，先在 `card` 中映射到相应线型，避免落入默认航线或铁路。

## 提交前验收

- 对照行程逐段读图，站点顺序、箭头、时长和价格一一对应。
- 切遍目的地支持的季节，检查路线增减、价格变化和切回后的状态。
- 在窄手机、常用手机、桌面检查长站名和最高位数票价，文字之间留有间距，页面无横向滚动。按需检查路线选中状态及键盘操作。

[六站交互与尺寸基准](maps.md#六站上线设计决策) · [发布验收清单](../QA.md)
