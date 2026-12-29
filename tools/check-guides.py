"""Run from repository root with Python 3, Playwright and Chromium."""

import os, re, sys
from pathlib import Path
from urllib.parse import unquote, urlsplit
from playwright.sync_api import sync_playwright

regions = dict(
    yili="总览 伊宁 昭苏 巩留 唐布拉",
    changbaishan="总览 西坡 北坡",
    sanya="总览 西线 市区 亚龙湾 海棠湾",
    huangshan="总览 登山图",
    phuket="总览 本岛游玩 出海跳岛",
    altay="总览 喀纳斯 禾木 阿勒泰市 可可托海",
)
locals_by_region = {
    "西线": ["西岛", "南山"],
    "亚龙湾": ["森林公园"],
    "海棠湾": ["蜈支洲岛"],
    "出海跳岛": ["皮皮岛"],
}
titles = dict(zip(regions, "伊犁 长白山 三亚 黄山 普吉岛 阿勒泰".split()))
errors = []


def serve(route):
    url = urlsplit(route.request.url)
    if url.hostname != "guide.test":
        return route.abort()
    path = Path("public" + unquote(url.path))
    if path.is_dir():
        path = path / "index.html"
    if not path.is_file() or not path.resolve().is_relative_to(
        Path("public").resolve()
    ):
        errors.append(str(path))
        return route.abort()
    route.fulfill(path=path)


def btn(label):
    return p.locator("button:visible").filter(has_text=re.compile("^" + label)).first


def click(label):
    btn(label).click(timeout=2500)


def width():
    return p.evaluate("document.documentElement.scrollWidth")


def selected(label):
    control = btn(label)
    p.wait_for_function(
        """e=>e.getAttribute('aria-pressed')==='true'||e.classList.contains('on')""",
        arg=control.element_handle(),timeout=3000)


def layer(area, sub):
    selected(area)
    if sub:
        if d == "sanya":
            selected(sub+"导览")
            assert btn("区域地图").is_visible()
        else:
            assert btn("‹ 出海地图").is_visible()


def inspect(area, sub):
    label = sub or area
    layer(area, sub)
    assert titles[d]+"旅行手册" in p.locator("header").first.inner_text()

    p.wait_for_timeout(100)
    assert width() == w, width()
    assert titles[d] in p.title()
    margin = p.evaluate(
        """()=>{let m=document.querySelector('main'),r=m.getBoundingClientRect(),c=getComputedStyle(m);return [r.left+parseFloat(c.paddingLeft),innerWidth-r.right+parseFloat(c.paddingRight)]}"""
    )
    if w == 1470:
        assert max(abs(x - 93) for x in margin) <= 1, margin
    selector = {
        "huangshan": (
            "#hotspots button:visible"
            if label == "登山图"
            else 'g[aria-label="黄山风景区"]:visible'
        ),
        "changbaishan": 'g[aria-label*="天池"]:visible',
    }.get(d, "g[data-place=spot][role=button]:visible")
    point = p.locator(selector).first
    name = point.get_attribute("aria-label", timeout=1500) or point.text_content()
    if label == "总览":
        anchors = {
            "yili": ("赛里木湖", "伊宁", 1),
            "changbaishan": ("长白山西站", "长白山站", 0),
            "sanya": ("西岛", "蜈支洲岛", 0),
            "huangshan": ("北大门", "南大门", 1),
            "phuket": ("普吉国际机场", "神仙半岛", 1),
            "altay": ("白哈巴", "禾木村", 0),
        }
        a, b, axis = anchors[d]

        def center(text):
            return p.locator(f'g[aria-label^="{text}"]:visible').first.evaluate(
                "e=>{let r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}"
            )

        assert center(a)[axis] < center(b)[axis], (a, b)
    point.click(timeout=2500)
    dlg = p.locator("dialog[open]")
    heading = dlg.locator(".preview-heading").inner_text(timeout=1500).strip()
    assert any(k in heading for k in re.split("[， ·]", name) if len(k) >= 2), (
        name,
        heading,
    )
    assert heading and not dlg.locator(".sd-select").count()
    dlg.locator(".pen-close").click()
    assert not dlg.count()
    season = "雨季" if d in ("phuket", "sanya") else "夏"
    for value in (season, "旱季" if season == "雨季" else "冬"):
        click(value)
        selected(value)
        layer(area, sub)
        assert width() == w

    zoom = btn("放大|^＋")
    kind = "desktop"
    if zoom.count():

        def map_width():
            return p.evaluate(
                """()=>Math.max(...[...document.querySelectorAll('svg[viewBox],#mapImage')].filter(e=>!e.ownerSVGElement).map(e=>e.getBoundingClientRect().width))"""
            )

        original = map_width()
        zoom.click()
        p.wait_for_timeout(160)
        assert map_width() > original, (original, map_width())
        assert width() == w
        click("全图")
        p.wait_for_timeout(160)
        assert abs(map_width()-original)<=1, (original,map_width())
        kind = "zoom"
    else:
        assert w == 1470 and d in ("sanya","phuket")
    assert width() == w
    print(w, d, label, heading, kind, margin, flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.getenv("CHROMIUM"), args=["--disable-gpu", "--no-zygote"]
    )
    p = browser.new_page()
    p.route("**/*", serve)
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.set_default_timeout(2000)
    for w, h in [(393, 852), (1470, 956), (320, 740)]:
        p.set_viewport_size(dict(width=w, height=h))
        for d, labels in regions.items():
            p.goto("http://guide.test/guide/" + d + "/")
            for area in labels.split():
                for sub in [None] + locals_by_region.get(area, []):
                    try:
                        click(area)
                        if sub:
                            click(sub + "导览")
                        inspect(area, sub)
                        if sub:
                            if sub == "皮皮岛":
                                click("途经天堂湾")
                                click("直达浮桥")
                            click("区域地图" if d == "sanya" else "‹ 出海地图")
                            assert not btn("区域地图" if d=="sanya" else "‹ 出海地图").count()
                            selected(area)
                    except Exception as e:
                        msg = (w, d, sub or area, str(e)[:105])
                        print("FAIL", msg, flush=True)
                        errors.append(msg)
                        p.goto("http://guide.test/guide/" + d + "/")
    browser.close()
if errors:
    sys.exit(str(errors[:8]))
