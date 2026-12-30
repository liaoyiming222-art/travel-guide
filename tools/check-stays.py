"""Run from repository root with Python 3, Playwright and Chromium."""

import os
from pathlib import Path
from urllib.parse import unquote, urlsplit
from playwright.sync_api import sync_playwright

from guide_cases import cases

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


pw = sync_playwright().start()
b = pw.chromium.launch(
    executable_path=os.getenv("CHROMIUM"), args=["--disable-gpu", "--no-zygote"]
)
p = b.new_page(viewport=dict(width=393, height=852))
p.route("**/*", serve)
p.on("pageerror", lambda e: errors.append(str(e)))
p.set_default_timeout(2000)


def tap(label):
    p.locator("button:visible").filter(has_text=label).first.click()


def point(label):
    p.locator('g[aria-label*="' + label + '"]:visible').first.click()
    assert p.locator("dialog[open]").count()


def sig():
    return p.evaluate(
        """()=>[...document.querySelectorAll('g[data-focus],g[data-route]')].filter(e=>e.getBoundingClientRect().width).map(e=>e.textContent+e.querySelector('path')?.getAttribute('d')).join('|')"""
    )


def picked():
    return p.locator("g[data-place=picked]:visible").first.text_content()


for width, height in [(393,852), (1470,956), (320,740)]:
    p.set_viewport_size(dict(width=width, height=height))
    print(width, height)
    for d, case in cases.items():
        areas = case['stays']
        if not areas:
            continue
        p.goto("http://guide.test/guide/" + d + "/")
        for area, name, mode in areas:
            if len(case["areas"]) > 1:
                tap(area)
            before = sig()
            point(name)
            p.keyboard.press("Escape")
            assert not p.locator("dialog[open]").count() and before == sig()
            point(name)
            if mode == "readonly":
                assert not p.locator(".sd-select").count()
                p.keyboard.press("Escape")
                assert not p.locator("dialog[open]").count() and before == sig()
                print(d, "read only")
                continue
            p.locator(".sd-select").click()
            assert sig() != before and name in picked()
            print(
                d,
                name,
                sig() != before,
                p.locator("g[data-place=picked]:visible").all_text_contents(),
                flush=True,
            )
        if d in ["sanya", "changbaishan"]:
            tap(areas[0][0])
            assert areas[0][1] in picked()
            print("return", p.locator("g[data-place=picked]:visible").all_text_contents())
        if d == "phuket":
            tap("出海跳岛")
            point("卡伦")
            tap("邦涛")
            assert "邦涛" in picked()
            print("change", p.locator("g[data-place=picked]:visible").all_text_contents())
            tap("皮皮岛导览")
            a = sig()
            tap("途经天堂湾")
            assert sig() != a
            print("route change", sig() != a)
            tap("直达浮桥")
            assert sig() == a
            print("restore", sig() == a)

b.close()
pw.stop()
assert not errors, errors
