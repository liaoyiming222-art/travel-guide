# 小箱出发 · 互动地图

[交互示例与下载](https://liaoyiming222-art.github.io/travel-guide/components/maps/) · [公共组件](../public/assets/map-visual.js) · [独立 SVG](../public/assets/maps/) · [完整用例](../public/components/maps/index.html)

先确定游客从哪里来、在哪里换乘、住哪里、去哪里玩。按真实大致方位组织地图，调整间距让每段路都能看清。总览负责选方向，分区负责走路线。

## 地图交互

新目的地与已有地图共用以下约定。

- 总览、分区和局部导览中的景点一次点击打开[详情](spot-detail.md)，无底部操作按钮。群岛和景区使用整体介绍。关闭后保留当前分区、季节、缩放和滚动位置。
- 城镇和区域显示区域信息。车站、机场、码头和集散中心显示交通或换乘信息。时长独立响应，突出对应路段，不能触发地点动作。
- 点击住宿卡片先打开[住宿详情](spot-detail.md#住宿详情)。查看及关闭不改变路线。确认后高亮住宿、更新路线，保留分区、季节、缩放和滚动位置。长白山分别保存两坡选择，三亚按海湾保存，普吉岛多图共用。出海跳岛仅显示当前住处，保留图内切换。禾木村仅显示信息。
- 只有明确的导航控件切换地图。入口在上方导航或导览栏，保留返回区域地图的路径。地点副标题不使用跳转提示。
- 验收时在 320、390 和 1280 像素宽度检查触控与键盘操作。逐一验证总览、分区、局部导览、住宿联动和季节切换，检查首次点击、关闭后位置和重复打开。

## 地点按用途分类

| 内容 | kind | 画法 |
| --- | --- | --- |
| 景点 | spot | 深绿白字，配当地特色 SVG。核心景点可在卡片顶部加插画 |
| 城镇、区域 | city | 暖白底深字 |
| 机场、铁路站、水运码头 | air、rail、pier | 淡蓝、淡紫、薄荷绿，自动配左侧图标 |
| 住宿区域 | stay | 暖橙，可传 price，选中后加深 |
| 游客中心、门票站、换乘点 | service | 浅灰小圆角，纯文字 |
| 时长 | time | 深灰蓝白字，尺寸小于地点卡片 |

同一地点有多种用途时，按这一步的游客行动选择。比如进村换车用 service，选住处用 stay。

## 路线按路段绑定

每段给一个稳定且唯一的 id。飞机 flight 蓝色长虚线，高铁 rail 棕色双轨，驾车 road 绿色实线，步行 walk 紫色点线，接驳 bus 靛蓝短虚线，轮船 boat 青色波浪，索道 cable 紫色双线。白色衬线隔开底图。线型承担识别功能，图标放在地点上。

用 closed 表示已确认的关闭状态，保留原 mode。四季或旱雨季切换时更新背景、实景预览和已核实的通行状态。时长贴在对应路段，拥挤时用短引线，只有地点才设节点。未知耗时可省略 label。

## 在 public/guide/目的地/index.html 中使用

```html
<svg id="tour" viewBox="0 0 340 170" style="width:100%"></svg>
<script src="../../assets/map-visual.js?v=spots1"></script>
<script>
const leg = GuideMap.leg({
  id:'airport-transfer', mode:'road', d:'M70 40 L270 130',
  x:170, y:85, label:'约25分', closed:false
})
const from = GuideMap.card({kind:'air', name:'雪都机场', x:70, y:40})
const to = GuideMap.card({kind:'service', name:'游客中心', x:270, y:130})
document.querySelector('#tour').innerHTML = leg.line + from + to + leg.tag
</script>
```

示例时长用于排版。多段地图依次绘制全部线路、地点和时长。时长自带点击及键盘高亮。地点传入 id 后，用 data-point 绑定点击及键盘详情。图标路径 icon 和路线 d 使用项目内的可信数据。独立 SVG 适合静态排版，修改公共实现后运行 python tools/export-map-assets.py 重新导出，依赖 Playwright 和 Chromium。

## 景点卡片

用 GuideMap.spot 生成景点组内的图形，外层 g 保留 data-place="spot"、点位标识、选中状态和点击及键盘事件。坐标以卡片中心为准。地图资产页可下载三种独立 SVG。

```js
GuideMap.spot({name:'鹿回头',coast:true})
GuideMap.spot({name:'大东海',subtitle:'1–2 小时',coast:true})
GuideMap.spot({name:'赛里木湖',top:true,size:59})
```

左侧图标使用暖米白圆底。subtitle 可以是游玩时长、导览入口或开放提示，路段时长另画。top 仅用于上方留有空间的单行地标，预留插画宽度的 50/76 作为额外高度。拥挤处用圆底款。w 是最小宽度，实际宽度随文字增长。artwork 仅传项目内可信 SVG。保留当地专用图标时需按卡片坐标定位。

黄山总览将组件直接写入四季 SVG。更新后执行导出脚本，同步三个组件示例和四季总览，登山原图保持原样。

## 发布前核验

在 320、390、1280 像素宽度逐个切换分区与季节。先看全图能否分清景点、住宿、交通和换乘，再放大检查长地名与时间框。逐个点击时长，只突出对应路段。验证景点弹窗、季节图片、图例与实际路线、总站往返。运行 python tools/export-map-assets.py --check 校验导出文件。
