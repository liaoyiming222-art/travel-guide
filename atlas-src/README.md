# 旅行手册
直接打开 public/index.html 即可本地使用，发布时以 public 为站点目录。Travel-Atlas.html 是单文件离线审核版。
在 atlas-src 目录运行 node build.cjs 可重新生成首页、长白山内页及上级目录的审核版。base.html 是 Stage6 原始文件。home.css 控制首页，header.html 包含页眉，icons.svg 是玩法图形库。
新增目的地时，在仓库根目录的 public/guide/目的地标识/index.html 放置独立页面，以 ../../index.html 返回总站。将封面与透明人物放到 public/assets，并在 destinations.json 加一项。activities 每项含图形编号与名称。published 为 true 才会展示。运行构建后检查 public 首页。单文件审核版当前只内嵌长白山，新增目的地后以 public 目录为准。
