"""Run against npm start. All outbound gallery links are intercepted."""
from os import getenv
from playwright.sync_api import sync_playwright

base = getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []

def ready(page):
    page.wait_for_function("document.querySelectorAll('.wall-print img').length === 26")
    page.wait_for_function("document.querySelectorAll('.wall-piece').length === 26")
    page.evaluate("Promise.all([...document.querySelectorAll('.wall-piece')].flatMap(t=>t.getAnimations().map(a=>a.finished)))")

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w, h, lang in [(1366, 820, ''), (390, 844, 'zh-Hans/'), (820, 1040, 'vi/')]:
        touch = w < 1000
        tab = browser.new_page(viewport=dict(width=w, height=h), is_mobile=touch, has_touch=touch)
        tab.set_default_timeout(6000)
        tab.on('pageerror', lambda error: errors.append(str(error)))
        tab.context.route('https://**/*', lambda route: route.fulfill(body=''))
        tab.goto(base + lang + 'work/')
        # The initial stack must animate on a fresh visit, not just on replay.
        tab.wait_for_function("document.querySelectorAll('.wall-piece').length === 26")
        tab.wait_for_function('''[...document.querySelectorAll('.wall-piece')].every(t=>
             t.getAnimations().some(a=>a.effect.getKeyframes().length>=3))''')
        ready(tab)
        assert tab.locator('.wall-print img').evaluate_all('''async covers=>{
            await Promise.all(covers.map(img=>img.decode()))
            return covers.every(img=>img.currentSrc.includes('/thumbs/'))
        }''')
        assert tab.evaluate("!performance.getEntriesByType('resource').some(r=>r.name.includes('/assets/portfolio/'))")
        assert tab.evaluate('document.body.scrollWidth <= innerWidth')
        assert tab.locator('.wall-piece').evaluate_all("""links=>links.every((link,i)=>{
            const item=document.querySelectorAll('.website a[target]')[i]
            return link.href===item.href && link.querySelector('img').src===item.querySelector('img').src &&
                link.querySelector('small').textContent===item.querySelector('small').textContent
        })""")
        tile=tab.locator('.wall-piece').nth(3)
        shot=tile.locator('.wall-print')
        front=tab.locator('.wall-piece.is-front')
        start=tile.bounding_box()
        cx=start['x']+start['width']/2
        cy=start['y']+start['height']/2
        if touch:
            tab.touchscreen.tap(cx,cy)
            assert tab.locator('.is-touch').count()==1
        else:
            tab.mouse.move(cx,cy)
            tab.wait_for_selector('.wall-piece.is-front')
            assert tab.locator('.pointer').get_attribute('data-mode')=='wall'
        tab.wait_for_timeout(560)
        assert front.inner_text()==tile.inner_text()
        assert shot.locator('img').evaluate('''async img=>{
            await img.decode()
            return img.currentSrc.includes('/portfolio/') && img.naturalWidth===1200
        }''')
        assert shot.bounding_box()['width'] > start['width']*2
        with tab.expect_popup() as opened:
            if touch:
                tab.touchscreen.tap(cx,cy)
            else:
                tab.mouse.click(cx,cy)
        popup=opened.value
        popup.wait_for_load_state()
        assert popup.url==tile.evaluate('a=>a.href') and popup.evaluate('!window.opener')
        popup.close()
        if touch:
            client=tab.context.new_cdp_session(tab)
            for step in range(11):
                client.send('Input.dispatchTouchEvent', {'type':'touchMove' if step else 'touchStart',
                            'touchPoints':[{'x':cx-w*.025*step,'y':cy}]})
            client.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]})
            tab.wait_for_timeout(700)
            assert front.count()==0 and tab.evaluate('scrollY')==0
        else:
            tab.mouse.move(w*.82,h*.24,steps=12)
            tab.wait_for_timeout(800)
            assert tile.bounding_box()['y'] > start['y']+40
        assert tile.bounding_box()['x'] < start['x']-w*.1
        tab.click('.wall-replay')
        tab.wait_for_timeout(430)
        assert tab.locator('.wall-piece').evaluate_all("""tiles=>tiles.every(t=>{
            const r=t.getBoundingClientRect()
            return Math.abs(r.x+r.width/2-innerWidth/2)<innerWidth*.12
        })""")
        ready(tab)
        for name, expected in [('demo',7),('reference',15),('kitago',4),('all',26)]:
            tab.click(f'[data-wall-filter="{name}"]')
            assert tab.locator('.wall-piece:visible').count()==expected
            assert tab.locator('.website:visible').count()==expected
        tab.click('.wall-bar a')
        tab.wait_for_function("Math.abs(document.querySelector('#portfolio').getBoundingClientRect().top)<130")
        assert tab.locator('.find-website input').is_visible()
        tab.emulate_media(reduced_motion='reduce')
        tab.goto(base+lang+'work/')
        ready(tab)
        assert tab.locator('.wall-replay').is_hidden()
        start=tile.bounding_box()
        tab.mouse.move(w*.75,h*.25)
        tab.wait_for_timeout(200)
        assert tile.bounding_box()==start
        print(w,'gallery, preview, external URL, pan, replay, filters, catalogue and reduced motion OK',flush=True)
        tab.context.close()
    browser.close()
assert not errors, errors
