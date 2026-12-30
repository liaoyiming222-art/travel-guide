"""Join the published postcard manifest to per-guide interaction checks."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
cards = json.loads((ROOT / 'public/assets/postcards/destinations.json').read_text(encoding='utf-8'))
cases = json.loads((ROOT / 'tools/guide-cases.json').read_text(encoding='utf-8'))
titles = {Path(c['href']).parent.name: c['name'] for c in cards}
if not cards or len(titles) != len(cards) or titles.keys() != cases.keys():
    raise ValueError(f"检查重复入口或缺少对应测试配置 tools/guide-cases.json: {titles.keys() ^ cases.keys()}")
for slug, case in cases.items():
    areas = case['areas']
    a,b,axis = case['anchor']
    if not areas or areas[0] != '总览' or not a or not b or axis not in (0,1):
        raise ValueError(f"{slug}: 请填写总览、方位锚点及坐标轴")
    if not isinstance(case['seasons'], list) or not isinstance(case['stays'], list):
        raise ValueError(f"{slug}: seasons 和 stays 应为数组")
    for group in [*case.get('locals',{}), *(row[0] for row in case['stays'])]:
        if group not in areas:
            raise ValueError(f"{slug}: 未登记分区 {group}")
    for area, name, mode in case['stays']:
        if mode not in ('readonly','select'):
            raise ValueError(f"{slug}: {name} 住宿模式错误")
