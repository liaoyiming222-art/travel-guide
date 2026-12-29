# 小箱出发 · 景点详情弹窗

[六地实景示例](https://liaoyiming222-art.github.io/travel-guide/components/details/) · [组件](../public/assets/spot-detail.js) · [样式](../public/assets/spot-detail.css)

从地图打开一个景点，先看名称、实景、游玩时长和费用，再看游玩说明、预约提示和交通。手绘时钟、门票、清单和路线图标复用行前准备资产。保留标题右侧的手绘笔 A 款按钮，图标 36 像素，点击范围 44 像素。

## 接入

在 public/guide/目的地/index.html 中引入以下资源。标题栏首个子元素用于名称，弹窗最后一个子元素用于内容。沿用已有弹窗时保留各页面原有的关闭事件。

```html
<link rel="stylesheet" href="../../assets/preview-close.css">
<link rel="stylesheet" href="../../assets/spot-detail.css">
<script src="../../assets/spot-detail.js"></script>
<dialog id="place">
  <div class="preview-heading" tabindex="-1" autofocus>
    <h2 id="place-title"></h2>
    <button class="pen-close" aria-label="关闭详情" onclick="this.closest('dialog').close()"></button>
  </div>
  <div></div>
</dialog>
<script>
function openPlace(item) {
  SpotDetail.open(document.getElementById('place'), {
    title:item.name, photo:item.image, credit:item.credit,
    duration:item.duration, price:item.price, description:item.intro,
    booking:item.booking, note:item.note, travel:item.travel
  })
}
</script>
```

保留 assets/close-pen.svg 以及 assets/prep/ 中的 clock、ticket、list、route 四个 SVG。字段为纯文本，缺项自动隐藏。不要用免费代替未知价格。路线时间单独放在交通栏。照片使用 16∶9 容器，focusY 为垂直取景位置百分比。保留作者、来源和许可信息。backup 是备用照片地址，两次加载失败后收起图片及署名。sourceLink 可用于保留原有图片授权说明页。

阿勒泰使用 illustration 传入原比例的季节插画节点，journeys 传入多条交通节点。两者只接受由项目构建的可信 DOM。详情不放分区、导览或入住按钮。地图交互遵循[统一规范](maps.md#地图交互)。

## 住宿详情

[四地示例](https://liaoyiming222-art.github.io/travel-guide/components/details/#stay-phuket)

调用同一组件的住宿入口，复用标题、关闭按钮、图片、说明和交通信息。住宿价 rate 与门票价 price 分开，保留原有计价单位。周边图片在 credit、photoAlt 中写明实景地点，缺图时保留文字或当地插画。

```js
SpotDetail.openStay(dialog, {
  title: area.name, description: area.summary, rate: area.rate,
  travel: area.transport, current: selected === area.id,
  select: () => selectStay(area.id)
})
```

支持路线切换时传入 current 与 select，当前住宿仅显示状态。无路线联动时省略两项。查看、关闭、按 Esc 均不改变选择。只在用户确认后更新地图，普通景点不显示选住操作。

## 验收

逐一检查 393×852、1470×956 和 320×740。有图、无图、长名称、长费用、季节变化和多条交通信息均应正常显示。滚动时标题及关闭按钮可见。复测点击关闭、Tab、Esc、反复打开、地图选中状态、住宿切换和分区入口。示例页直接加载六地正式页面，修改页面入口函数后同步复测。

[六站交互与尺寸基准](maps.md#六站上线设计决策) · [发布验收清单](../QA.md)
