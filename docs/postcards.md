# 小箱出发 · 总站明信片

[五张实卡](https://liaoyiming222-art.github.io/travel-guide/components/postcards/) · [下载封面、人物、邮戳和玩法图标](https://liaoyiming222-art.github.io/travel-guide/components/postcards/#assets) · [目的地数据](../public/assets/postcards/destinations.json) · [组件目录](../public/assets/postcards/)

## 新增目的地

1. 从当地最有辨识度的景色选封面。对照长白山和三亚的手绘插画，保持明亮天空、清晰前后景，主体在手机裁切后仍完整。把 WebP 封面和透明背景 SVG 人物放在 public/assets 下。人物按 28 px 高度观察动作和轮廓，沿用已定稿的简化精度。
2. 选三个能帮助游客区分目的地的短标签。按含义从资产页选择图标，填文件名去掉 .svg。新增玩法图标采用 48 × 48 画布、深蓝圆角描边和清晰色块，存入 public/assets/postcards。
3. 在 destinations.json 中增加一条记录。标题默认深蓝，可选 green 或 ocean。封面和邮票共用原图，按主体位置选用 crop 为 center 或 stamp 为 left。五张卡片统一使用深蓝「查看攻略」和同一枚邮戳。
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
  "cover": "huangshan.webp", "person": "traveler.svg",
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

## 验收

在窄屏、手机横屏和桌面查看。封面约占内容宽度的三分之二。检查人物脚底与卡片上沿、邮戳与邮票的叠放、标签与图标对应关系。核对地区、名称、封面和整卡链接指向同一目的地。键盘聚焦和点击都应能打开攻略。

![390 像素宽度的总站示例](postcards/mobile.png)
