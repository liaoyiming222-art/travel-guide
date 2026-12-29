# 小箱出发 · 总站明信片

[总站实卡](https://liaoyiming222-art.github.io/travel-guide/components/postcards/) · [下载封面、人物、邮戳和玩法图标](https://liaoyiming222-art.github.io/travel-guide/components/postcards/#assets) · [目的地数据](../public/assets/postcards/destinations.json) · [组件目录](../public/assets/postcards/)

## 封面设计风格

采用水粉手绘旅行插画风格。色彩明亮自然，保留细腻笔触，用色块和明暗变化表现景物的层次，弱化轮廓描边，营造轻松、治愈的旅行氛围。

选择当地最有辨识度的自然景观或人文场景作为主体。根据景物特点和季节设计视角、构图与配色，让人一眼看出目的地的特色。

## 新增目的地

1. 把 WebP 封面和透明背景 SVG 人物放在 public/assets 下。人物统一采用 [B 版几何风](https://liaoyiming222-art.github.io/travel-guide/review/people/#b)。
2. 选三个能帮助游客区分目的地的短标签。按含义从资产页选择图标，填文件名去掉 .svg。新增玩法图标采用 48 × 48 画布、深蓝圆角描边和清晰色块，存入 public/assets/postcards。
3. 在 public/assets/postcards/destinations.json 中增加一条记录。当前构建脚本会输出全部记录，未发布的目的地先不写入。标题默认深蓝，可选 green 或 ocean。封面和邮票共用原图，按主体位置选用 crop 为 center 或 stamp 为 left。各张卡片统一使用深蓝「查看攻略」和同一枚邮戳。
4. 在仓库根目录运行下方命令。将生成的 public/index.html 与所改数据、素材一起提交。展示页自动读取同一份数据。

```sh
node tools/build-postcards.mjs
node tools/build-postcards.mjs --check
```

以下是黄山的字段示例。

```json
{
  "name": "黄山", "region": "安徽",
  "href": "guide/huangshan/index.html",
  "cover": "huangshan.webp", "person": "person-hike.svg",
  "theme": "green", "stamp": "left",
  "features": [["奇松", "pine"], ["云海", "clouds"], ["登山", "hike"]]
}
```

## 单独调用

总站预生成静态卡片，关闭 JavaScript 也能进入攻略。预览页可以直接调用同一个组件。下面的示例适用于 public 下两层目录，第三个参数是到 public 的相对路径。

```html
<link rel="stylesheet" href="../../assets/postcards/cards.css">
<section id="destinations"></section>
<script src="../../assets/postcards/cards.js"></script>
<script>
  fetch('../../assets/postcards/destinations.json')
    .then(r => r.json())
    .then(data => renderPostcards(document.getElementById('destinations'), data, '../../'))
</script>
```

## 人物绘制与验收

以普吉岛浮潜和黄山登山人物为参照。人物面向右侧，约三到四头身，深棕色圆角描边，清晰的平涂色块。优先用动作和装备表现当地玩法，例如滑雪板、登山杖或脚蹼。使用透明背景 SVG，收紧画布留白，脚底或装备落在卡片上沿。

先把新人物放到总站现有人物旁，按 28 px 实际高度检查轮廓、头身比和线条粗细，再放大检查手脚与装备的衔接。用视觉对照决定简化程度，文件大小仅用于记录加载成本。

## 验收

在窄屏、手机横屏和桌面查看。封面约占内容宽度的三分之二。检查手机裁切后主体是否完整，缩成邮票后能否辨认主要景物。检查人物脚底与卡片上沿、邮戳与邮票的叠放、标签与图标对应关系。核对地区、名称、封面和整卡链接指向同一目的地。键盘聚焦和点击都应能打开攻略。

![390 像素宽度的总站示例](postcards/mobile.png)

[六站交互与尺寸基准](maps.md#六站上线设计决策) · [发布验收清单](../QA.md)
