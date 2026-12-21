"""Real browser input and local downloads only, no live orders or submissions."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

site = os.getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []


def download(page, selector):
    with page.expect_download() as item:
        page.click(selector)
    return Path(item.value.path()).read_text(encoding='utf-8-sig')


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w, lang in [(320, 'zh-Hans/'), (820, 'vi/'), (1440, '')]:
        p = browser.new_page(viewport={'width':w, 'height':840}, reduced_motion='reduce',
                             is_mobile=w<850, has_touch=w<850, timezone_id='Asia/Kuala_Lumpur')
        p.set_default_timeout(5500)
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.route('https://**/*', lambda r: (errors.append(r.request.url),r.abort()))
        p.goto(site+lang+'lab/')
        stage = p.locator('#live-example')

        def flow(key):
            p.click(f'.feature-tab[data-demo={key}]')
            assert p.url.endswith('#demo-'+key)
            assert p.locator('.feature-tab[aria-pressed=true]').get_attribute('data-demo') == key
            assert p.evaluate('document.body.scrollWidth<=innerWidth+1')

        assert p.locator('.feature-tab').count()==5
        assert p.locator('.demos [data-demo]').count()==3
        assert stage.is_visible() and p.is_visible('.reserve')
        assert p.locator('.month button').first.is_disabled()
        date = p.locator('.reserve [type=date]')
        date.fill('2020-01-01')
        p.click('.reserve button')
        assert p.is_visible('.reserve') and not p.is_visible('.success')
        p.click('.reset-demo')
        p.click('.month button:last-child')
        assert not date.input_value()
        p.click('.reserve button')
        assert not p.is_visible('.success')
        p.locator('.days button:enabled').nth(8).click()
        chosen = date.input_value()
        assert chosen.endswith('-09')
        p.check('.reserve [value="14:00"]')
        p.click('.reserve button')
        assert '14:00' in p.inner_text('.success') and chosen in p.inner_text('.success')
        p.click('#change')
        assert date.input_value()==chosen and p.is_checked('.reserve [value="14:00"]')
        p.check('.reserve [value="16:00"]')
        p.click('.reserve button')
        ics = download(p, '.book-result a')
        assert 'DTSTART:'+chosen.replace('-','')+'T160000' in ics and 'T140000' not in ics
        assert 'DEMO' in ics and 'ATTENDEE' not in ics
        assert stage.locator('.follow').get_attribute('href').endswith('?add=scheduling')
        flow('shop')
        p.fill('.unit-price','12.33')
        for i in [0,1,0]:
            p.locator('.variants button').nth(i).click()
            p.click('.bag-controls button:last-child')
        assert stage.locator('.bag-icon b').inner_text()=='3'
        assert '36.99' in p.inner_text('.cart-sum').replace(',','.')
        p.fill('.shipping','3.01')
        total = p.inner_text('.cart-sum').replace(',','.')
        assert '40.00' in total and '8%' in total and '2.96' in total, total
        flow('book')
        assert '16:00' in p.inner_text('.success')
        p.click('#cancel')
        assert p.is_visible('.reserve') and not p.is_visible('.book-result')
        flow('shop')
        assert stage.locator('.bag-icon b').inner_text()=='3'
        for bad in ['-2','0','0.001','1000001']:
            p.fill('.unit-price',bad)
            p.click('.checkout')
            assert not p.is_visible('.review')
        p.fill('.unit-price','12.33')
        p.fill('.shipping','-3')
        p.click('.checkout')
        assert not p.is_visible('.review')
        p.fill('.shipping','3.01')
        p.click('.checkout')
        p.click('.review .under')
        assert p.is_visible('.checkout') and not p.is_visible('.review')
        p.click('.checkout')
        p.click('.bag-controls button:first-child')
        assert not p.is_visible('.review')
        p.click('.checkout')
        p.click('.review .pill')
        assert stage.locator('.bag-icon b').inner_text()=='0'
        order = download(p,'[download="Sona-demo.txt"]')
        assert '27.67' in order.replace(',','.') and '40.00' not in order and 'DEMO' in order,order
        p.click('.reset-demo')
        assert not p.is_visible('.receipt') and not p.input_value('.unit-price')
        flow('seo')
        p.fill('.sample-controls input','A & B <store>')
        p.fill('.sample-controls textarea','Test "quotes" and emojis 🛍')
        p.click('.devices button:last-child')
        assert p.is_visible('.mobile-snippet')
        snippet=download(p,'[download="SEO.txt"]')
        assert '<title>A &amp; B &lt;store&gt;</title>' in snippet and '&quot;quotes&quot;' in snippet
        flow('corporate')
        p.fill('.sample-controls input','Eric')
        p.click('.frames button:last-child')
        assert stage.locator('.arch-studio').text_content()=='Eric'
        assert stage.locator('.interior').count()==1
        flow('landing')
        p.fill('.sample-controls input','KitaFold')
        p.click('.distances button:last-child')
        p.click('.join')
        ticket = download(p,'.ticket-link')
        assert 'KitaFold' in ticket and '21K' in ticket and 'DEMO PASS' in ticket
        for key in ['poster','kinetic','planner']:
            p.click('.demos .'+{'poster':'prints','planner':'sprint','kinetic':'kinetic'}[key])
            assert p.is_visible('dialog[open]')
            if key=='poster':
                p.fill('.editor input','Hello <Eric>')
                assert 'Hello &lt;Eric&gt;' in download(p,'.editor a')
            if key=='planner':
                p.fill('.new-task input','My shop')
                p.click('.new-task button')
                p.click('.task:has-text("My shop") button:last-child')
                assert 'My shop' in p.locator('.board article').nth(1).inner_text()
            if key=='kinetic':
                p.click('.play-rates button:first-of-type')
                assert p.locator('dialog video').evaluate('v=>v.playbackRate===0.5 && v.controls')
            assert p.locator('dialog').evaluate('d=>d.scrollWidth<=d.clientWidth+1')
            p.keyboard.press('Escape')
        flow('shop')
        p.click('.langs summary')
        p.click('.native-languages a[lang="zh-TW"]')
        p.wait_for_url('**/zh-TW/lab/index.html#demo-shop')
        assert p.is_visible('.mini-cart') is False and p.is_visible('.unit-price')
        p.click('#live-example .follow')
        assert p.input_value('[name=siteType]:checked')=='shop'
        print(w,lang,'all 8 demos, edits, downloads, language link, quote path OK', flush=True)
        p.close()
    p=browser.new_page(reduced_motion='reduce', viewport={'width':320,'height':740})
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(site+'lab/')
    languages=p.locator('.native-languages a').evaluate_all('els=>els.map(a=>a.lang)')
    assert len(languages)==15
    for lang in languages:
        p.goto(site+('' if lang=='en' else lang+'/')+'lab/')
        p.evaluate('document.fonts.ready')
        for key in ['book','shop','landing','corporate','seo']:
            p.locator(f'.feature-tab[data-demo={key}]').evaluate('b=>b.click()')
            if key=='shop':
                p.evaluate("document.querySelector('.bag-controls button:last-child').click();document.querySelector('.checkout').click()")
            assert 'undefined' not in p.inner_text('main'),(lang,key)
            assert p.evaluate('document.body.scrollWidth<=innerWidth+1'),(lang,key)
        print(lang,'5 live panels at 320px OK',flush=True)
    browser.close()
assert not errors, errors
