"""Verify every published guide and the generated homepage under both hosting roots."""
import os
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright, expect
from guide_cases import cards, ROOT

root = ROOT/'public'
origin = 'http://guide.test'
errors = []

def serve(route):
    url = urlsplit(route.request.url)
    if url.netloc != 'guide.test':
        return route.abort()
    if not url.path.startswith(prefix):
        errors.append(url.path)
        return route.abort()
    path = (root / unquote(url.path[len(prefix):])).resolve()
    if path.is_dir():
        path /= 'index.html'
    if not path.is_relative_to(root) or not path.is_file():
        errors.append(str(path))
        return route.abort()
    route.fulfill(path=path)

def icons():
    expected = ['favicon.ico','assets/logo.svg','assets/favicon-48.png','apple-touch-icon.png']
    found = page.locator('head link[rel*="icon"]').evaluate_all('els=>els.map(e=>e.href)')
    for path in expected:
        assert (root/path).is_file() and origin+prefix+path in found, (page.url,path)
    expect(page.locator('meta[property="og:image"]')).to_have_attribute('content','https://travel-guide-art.pages.dev/assets/travel-icon.png')
    assert (root/'assets/travel-icon.png').is_file()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-zygote','--disable-gpu'])
    page = browser.new_page(viewport={'width':393,'height':852})
    page.set_default_timeout(4500)
    page.route('**/*', serve)
    page.on('pageerror',lambda error: errors.append(str(error)))
    for prefix in ['/', '/travel-guide/']:
        home = origin+prefix
        page.goto(home)
        icons()
        expect(page.locator('.post')).to_have_count(len(cards))
        for i, card in enumerate(cards):
            link = page.locator('.post').nth(i)
            expect(link.locator('h2')).to_have_text(card['name'])
            link.click()
            assert page.url.split('#')[0] == home+card['href'], page.url
            page.reload()
            icons()
            assert card['name'] in page.title()
            page.locator('header a').first.click()
            expect(page.locator('.post')).to_have_count(len(cards))
            assert page.url.split('#')[0] in (home, home+'index.html'), page.url
            print(prefix,card['name'],flush=True)
    browser.close()
assert not errors, errors
