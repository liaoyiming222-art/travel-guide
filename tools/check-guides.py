"""Run from repository root with Python 3, Playwright and Chromium."""

import os, re, sys
from pathlib import Path
from urllib.parse import unquote, urlsplit
from playwright.sync_api import sync_playwright

from guide_cases import cases, titles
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
    if len(case["areas"]) > 1 or btn(area).count():
        selected(area)
    if sub:
        if case.get("localSelected"):
            selected(sub+"导览")
        assert btn(case["back"]).is_visible()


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
        a, b, axis = case["anchor"]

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
    for value in case["seasons"]:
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
        assert w == 1470 and not case["desktopZoom"]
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
        for d, case in cases.items():
            p.goto("http://guide.test/guide/" + d + "/")
            for area in case["areas"]:
                for sub in [None] + case.get("locals", {}).get(area, []):
                    try:
                        if len(case["areas"]) > 1 or btn(area).count():
                            click(area)
                        if sub:
                            click(sub + "导览")
                        inspect(area, sub)
                        if sub:
                            if d == "phuket" and sub == "皮皮岛":
                                click("途经天堂湾")
                                click("直达浮桥")
                            click(case["back"])
                            assert not btn(case["back"]).count()
                            selected(area)
                    except Exception as e:
                        msg = (w, d, sub or area, str(e)[:105])
                        print("FAIL", msg, flush=True)
                        errors.append(msg)
                        p.goto("http://guide.test/guide/" + d + "/")
    browser.close()
if errors:
    sys.exit(str(errors[:8]))
