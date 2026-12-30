"""Exercise the production component gallery against local public files."""
import os
from pathlib import Path
from urllib.parse import unquote, urlsplit
from playwright.sync_api import sync_playwright, expect

from guide_cases import cards

root = Path('public').resolve()
base = 'http://guide.test/'
errors = []
links = set()


def source(url):
    path = (root / unquote(urlsplit(url).path).lstrip('/')).resolve()
    assert path.is_relative_to(root), url
    if path.is_dir():
        path /= 'index.html'
    return path


def serve(route):
    if not route.request.url.startswith(base):
        return route.abort()
    path = source(route.request.url)
    if not path.is_file():
        errors.append(str(path))
        return route.abort()
    route.fulfill(path=path)


def check_links():
    for url in p.evaluate("Array.from(document.links,a=>a.href)"):
        if url.startswith(base):
            assert source(url).is_file(), url
            links.add(url)
        elif '/travel-guide/blob/main/' in url:
            assert Path(url.split('/blob/main/')[1]).is_file(), url


def gallery(name):
    p.goto(base + 'components/' + name + '/')
    if name == 'postcards':
        expect(p.locator('.post')).to_have_count(len(cards))
        assert p.locator('.post').evaluate_all('els => els.map(a => a.href)') == [base+c['href'] for c in cards]
    for tab in ['cards', 'assets']:
        link = p.locator('a[href="#' + tab + '"]')
        if link.count():
            link.click()
            expect(p.locator('#'+tab)).to_be_visible()
        check_links()
        for width, height in [(320,740),(393,852),(1470,956)]:
            p.set_viewport_size(dict(width=width,height=height))
            assert p.evaluate('document.documentElement.scrollWidth') == width, (name,tab,width)
        if not link.count():
            break
    p.set_viewport_size(dict(width=393,height=852))
    if p.locator('a[href="#cards"]').count():
        p.locator('a[href="#cards"]').click()
    print(name, 'layout + links', flush=True)


def maps():
    scene = p.locator('#scene')
    for button in p.locator('#controls button').all():
        button.click()
        expect(button).to_have_attribute('aria-pressed','true')
    road = scene.locator('[data-focus=road]')
    road.press('Enter')
    expect(scene.locator('svg')).to_have_attribute('data-focused','road')
    road.press('Space')
    expect(p.locator('#readout')).to_have_text('已取消路段高亮')
    spot = scene.locator('[data-point=spot]')
    spot.press('Enter')
    p.locator('#map-preview .pen-close').click()
    expect(spot).to_be_focused()
    p.get_by_text('打开示例',exact=True).click()
    p.locator('#pen-demo .pen-close').click()
    frame = p.frame_locator('iframe')
    for button in p.locator('#places button').all():
        button.click()
        name = button.inner_text()
        expect(frame.locator('header')).to_contain_text(name+'旅行手册')
        check_links()
        if name not in ('三亚','普吉岛'):
            continue
        tours = p.locator('#localTours button')
        expect(tours).to_have_count(4 if name=='三亚' else 1)
        for index,(w,h) in enumerate([(393,852),(1470,956),(320,740)],1):
            p.locator('#sizes button').nth(index).click()
            expect(frame.locator('html')).to_be_visible()
            assert p.frames[1].evaluate('[innerWidth,innerHeight]') == [w,h]
            for tour in tours.all():
                tour.click()
                expect(frame.locator('[aria-label="'+tour.inner_text()+'"]')).to_be_visible()
                expect(p.locator('#feedback')).to_be_empty()
        frame.locator('header a').first.click()
        p.get_by_text('重新载入'+name,exact=True).click()
        expect(frame.locator('header')).to_contain_text(name+'旅行手册')


def details():
    frame = p.frame_locator('iframe')
    for button in p.locator('[data-key]').all():
        button.click()
        dialog = frame.locator('dialog[open]')
        expect(dialog).to_be_visible()
        expect(dialog.locator('.preview-heading')).to_contain_text(p.locator('#label').inner_text())
        dialog.locator('.pen-close').click()
        p.locator('#retry').click()
        expect(dialog).to_be_visible()
        dialog.locator('.pen-close').click()
    frame.locator('header a').first.click()
    expect(p.locator('#label')).to_contain_text('已离开')
    p.locator('#retry').click()
    expect(frame.locator('dialog[open]')).to_be_visible()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu','--no-zygote'])
    p = browser.new_page()
    p.route('**/*',serve)
    p.on('pageerror',lambda error:errors.append(str(error)))
    p.set_default_timeout(4000)
    gallery('maps')
    maps()
    gallery('details')
    details()
    gallery('postcards')
    gallery('tickets')
    for button in p.locator('#tabs button').all():
        button.click()
        expect(p.locator('#origin')).to_have_text(button.inner_text()+'攻略')
        assert p.locator('#demo article').count()
        check_links()
    gallery('prep')
    for button in p.locator('#places button').all():
        button.click()
        check_links()
        for season in p.locator('#season button').all():
            season.click()
            expect(season).to_have_attribute('aria-pressed','true')
            assert p.locator('#prep li').count()
    gallery('transport')
    for select in p.locator('#list select').all():
        for i in range(select.locator('option').count()):
            select.select_option(index=i)
    for slope in ['#west','#north']:
        route = p.locator(slope+' .route').nth(1)
        route.press('Enter')
        expect(route).to_have_attribute('aria-pressed','true')
    for button in p.locator('nav button').all():
        button.click()
        expect(p.locator('#count')).to_contain_text(str(p.locator('#list article:visible').count())+' 组')
    for section in ['sanya','huangshan','west']:
        p.evaluate('id=>location.hash=id',section)
        expect(p.locator('#'+section)).to_be_visible()
    p.goto(base+'components/details/#stay-phuket')
    expect(p.frame_locator('iframe').locator('dialog[open] .preview-heading')).to_contain_text('卡伦海滩')
    assert not errors, errors
    print(len(links),'unique internal links')
    browser.close()
