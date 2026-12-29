# 小箱出发 · 行前准备

[六地示例与下载](https://liaoyiming222-art.github.io/travel-guide/components/prep/) · [组件与图标](../public/assets/prep/)

在目的地总览页保留原来的页面顺序与锚点。默认列两到三条出发前需要确认的事项，优先使用本地信息。每条用一个图标、一个简短分类和一句提醒。路线时长、价格和预约细节放在对应模块，避免重复。

## 接入

将 public/assets/prep 整个目录保留在同一位置。组件脚本根据自身路径加载样式和图标，支持普通页面和长白山的 Shadow DOM。

```html
<section id="prep"></section>
<script src="../../assets/prep/prep.js"></script>
<script>
TripPrep.render(document.getElementById('prep'), [
  ['boat', '上岛', '确认出发码头、停止检票时间和返程末班船，另留候船时间。'],
  ['pack', '装备', '带好防晒用品和防水袋。']
])
</script>
```

容器使用 prep 或 packing 作为 id。每个数组依次传图标名、分类和纯文本。第三个函数参数可修改标题，默认是“行前准备”。阿勒泰分区沿用单条季节玩法，分类传空字符串。切换季节时重新调用 render，保留容器的 hidden 状态。每个目的地维护自己的提醒内容，资产页 samples 为示例快照。

## 图标与排版

清单 list、证件 pass、预约 ticket、路线 route、天气 weather、时间 clock、装备 pack、船班 boat、海边 beach、山野 mountain。标题下划线为 underline.svg。装饰图标设为空替代文本，文字完整表达内容。

移动端标题 21px、正文 15px，桌面端标题 24px、正文 16px。正文换行与首字对齐，行间用浅色虚线分隔。

## 验收

在 393×852、1470×956 和 320×740 分别切换所有分区和季节。核对总览显示、切区后隐藏总览提醒、阿勒泰分区改为当季玩法、黄山导航定位、长白山返回总览、图片加载及文字溢出。更新示例后同步检查资产页的切换和下载。

[六站交互与尺寸基准](maps.md#六站上线设计决策) · [发布验收清单](../QA.md)
