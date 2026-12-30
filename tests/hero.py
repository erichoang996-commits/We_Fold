"""Check the home page, responsive redesign demo and business guides locally."""
import os
from playwright.sync_api import sync_playwright

site = os.getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width, height, path in [(320, 568, 'zh-Hans/'), (390, 844, ''), (820, 1100, 'th/'),
                                (1366, 768, 'zh-Hans/'), (1918, 718, '')]:
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width<=820,
                                is_mobile=width<=820, reduced_motion='reduce')
        page.set_default_timeout(8500)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(site+path)
        page.locator('#intro').wait_for(state='hidden', timeout=24000)
        page.click('dialog[open] #close')
        page.evaluate("document.fonts.ready")
        assert page.inner_text('#welcome') == 'Hi, I’m Eric.'
        assert 'SEO' in page.inner_text('.hero-copy p')
        assert page.locator('.hero-scene img').evaluate('img=>img.naturalWidth>0')
        assert not page.locator('.stage,.hero video,.feature video').count()
        assert page.locator('.hero-contact a').evaluate_all('nodes=>nodes.map(n=>n.href)') == [
            'mailto:Sales@kitafold.com','https://wa.me/601128347635']
        assert page.locator('.about-link').bounding_box()['y'] > page.locator('header').bounding_box()['height']
        assert page.locator('.hero').bounding_box()['height'] <= height+1
        assert page.locator('body').evaluate('el=>el.scrollWidth<=innerWidth')
        for label in ['langs','currency']:
            page.click(f'.{label} summary')
            panel=page.locator(f'.{label} > div').first.bounding_box()
            assert panel['x'] >= 0 and panel['x']+panel['width'] <= width+1, panel
            page.keyboard.press('Escape')
        assert page.locator('.hero-links .kf-icon:visible').count() == 3
        assert not page.locator('.kf-icon:not([aria-hidden=true])').count()
        page.focus('#menu')
        page.keyboard.press('Enter')
        assert page.locator('#nav .kf-icon:visible').count() == page.locator('#nav a').count()
        assert page.locator('#nav a').first.evaluate('a=>a===document.activeElement')
        page.keyboard.press('Escape')
        assert page.locator('#menu').evaluate('btn=>btn===document.activeElement')
        screen = page.locator('.compare-screen')
        screen.scroll_into_view_if_needed()
        slider=screen.locator('input')
        rect=slider.bounding_box()
        x=rect['x']+rect['width']/2
        y=rect['y']+rect['height']/2
        if width<=820:
            client=page.context.new_cdp_session(page)
            for step in range(11):
                client.send('Input.dispatchTouchEvent', {'type':'touchMove' if step else 'touchStart',
                            'touchPoints':[{'x':x+rect['width']*.03*step,'y':y}]})
            client.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]})
        else:
            page.mouse.move(x,y)
            page.mouse.down()
            page.mouse.move(x + rect['width']*.3, y, steps=6)
            page.mouse.up()
        assert int(slider.input_value()) > 70, (width, slider.input_value())
        for n in ['0','50','100']:
            page.click(f'[data-split="{n}"]')
            assert slider.input_value()==n
            assert page.locator('.comparison').evaluate("el=>el.style.getPropertyValue('--split')")==n+'%'
        slider.press('Home')
        assert slider.input_value()=='0'
        for i, k in enumerate(['web', 'seo', 'business', 'landing', None]):
            entry=page.locator('#blog details').nth(i)
            entry.locator('summary').click()
            assert entry.locator('.guide-body p').count()==2
            assert entry.evaluate('el=>el.open')
            assert entry.evaluate("el=>getComputedStyle(el,'::details-content').transitionDuration === '0s'")
            entry.locator('.guide-body').wait_for(state='visible')
            assert entry.locator('a').get_attribute('href').endswith(
                'services/index.html' if k is None else 'quote/index.html?add='+k)
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            entry.locator('summary').click()
        page.click('.feature-copy a')
        assert page.input_value('[data-key=web] input') == '1'
        print(width, path, 'hero, contact links, menu, comparison drag, guides and quote OK',flush=True)
        page.close()
    browser.close()
assert not errors, errors
