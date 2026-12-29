# 小箱出发 · 门票预约卡片

[切换六个目的地示例](https://liaoyiming222-art.github.io/travel-guide/components/tickets/) · [下载分类图标与配色](https://liaoyiming222-art.github.io/travel-guide/components/tickets/#assets) · [组件文件](../public/assets/tickets/)

## 选择和填充

根据游客需要单独预约或购票的项目分组。共用预约渠道、放票时间可以放在组外写一次。按分区和季节更新对应项目，例如黄山登峰开放状态、长白山两坡票种。沿用景区自己的预约条件。

- 每张券对应一个类别，图标和类别名在上方。左列写项目，右列写价格、免费、含组合票或开放状态。
- 补充信息放在下一行，优先写预约入口、包含范围或关键限制。内容完整时可省略这一行。
- 有对应详情时，给名称绑定操作。纯文字项目保留静态名称。
- 样式以 [cards.css](../public/assets/tickets/cards.css) 为准。标题虚线对齐两侧半圆缺口，颜色按顺序循环。让容器宽度决定列数。

## 新攻略调用

以下路径适用于 public/guide/目的地/index.html。填入已核对的项目。切换分区或季节时，用新数据再次调用同一函数。

```html
<link rel="stylesheet" href="../../assets/tickets/cards.css">
<div id="booking-list"></div>
<script src="../../assets/tickets/cards.js"></script>
<script>
  const list = document.getElementById('booking-list')
  renderTickets(list, [{
    title: '海岸风光', icon: 'beach',
    items: [['椰梦长廊', '公共海岸', '海边步道']]
  }])
</script>
```

每行依次是名称、价格或状态、可选说明、可选点击回调。图标填 SVG 文件名去掉扩展名。容器的 `--ticket-paper` 与卡片外层底色一致，缺口处才会自然融入背景。

阿勒泰已使用公共生成函数。其余五站保留各自的数据和事件绑定，输出兼容的票根结构。新页面可用 [cards.js](../public/assets/tickets/cards.js) 生成。两种方式共用 CSS。长白山在 Shadow DOM 中加载样式，其他页面在文档内加载。

## 验收

1. 对照每个分区检查项目、票价、说明和点击行为。切换季节后核对对应状态。
2. 窄屏检查最长名称、价格和多行说明，宽屏检查分栏。标题图标等高，两个缺口保持开口，价格靠右。
3. 更新样式时对照下面的手机效果。展示页使用独立的内容样例，正式票价由目的地页面维护。

![黄山手机效果](tickets/mobile.png)

[六站交互与尺寸基准](maps.md#六站上线设计决策) · [发布验收清单](../QA.md)
