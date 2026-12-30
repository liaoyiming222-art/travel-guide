"""Create an isolated, locally previewable draft. Never write into public/."""
from pathlib import Path
import argparse, csv, html, json, re, shutil

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("slug")
parser.add_argument("name")
args = parser.parse_args()
slug, name = args.slug, args.name.strip()
if not re.fullmatch(r'[a-z0-9][a-z0-9_-]*',slug) or not name:
    parser.error("请使用小写英文或数字开头的目录名，并填写目的地中文名")
if (root/'public/guide'/slug).exists():
    parser.error("正式站已存在")
out = root/'drafts'/slug
if out.exists():
    parser.error("草稿已存在，请继续维护原稿")
guide = out/'public/guide'/slug
guide.mkdir(parents=True)
for src in ('assets','apple-touch-icon.png','favicon.ico','index.html'):
    source = root/'public'/src
    (shutil.copytree if source.is_dir() else shutil.copy2)(source, out/'public'/src)
page = (root/'templates/guide.html').read_text(encoding='utf-8').replace('{{NAME}}',html.escape(name))
(guide/'index.html').write_text(page,encoding='utf-8')
for file, columns in {
    '点位':'ID 分区 名称 类型 经度 纬度 坐标系 游玩时长 图片及许可 票务ID',
    '路段':'起点ID 终点ID 方向 交通方式 距离 耗时 费用 计价单位 季节限制',
    '票务':'票务ID 点位ID 价格 包含项 预约渠道 放票规则 开放条件',
    '住宿':'分区 点位ID 可选或只读 价格 计价单位 对应路段',
}.items():
    with (out/(file+'.csv')).open('w',encoding='utf-8-sig',newline='') as f:
        csv.writer(f).writerow((columns+' 来源 核验日期 适用期 待核实项').split())
card=dict(name=name,region='',href=f'guide/{slug}/index.html',cover=slug+'.webp',person=slug+'.svg',features=[['',''] for _ in range(3)])
case=dict(areas=['总览'],anchor=['示例入口','示例景点',0],seasons=[],desktopZoom=True,stays=[])
for file, value in [('postcard',card),('cases',{slug:case})]:
    (out/(file+'.json')).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'python -m http.server 8000 --bind 127.0.0.1 --directory drafts/{slug}/public')
print(f'http://127.0.0.1:8000/guide/{slug}/')
