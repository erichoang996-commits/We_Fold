"""Check the interactive site examples in a local build. No requests leave localhost."""
import os
from pathlib import Path
from xml.etree import ElementTree
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

site = os.getenv('TEST_URL', 'http://127.0.0.1:3000/')
examples = ['corporate', 'shop', 'landing', 'seo']
errors = []

def verify_demo(tab, key, touch):
    tab.locator(f'.feature-tab[data-demo={key}]').click()
    modal = tab.locator('#live-example')
    assert tab.evaluate('document.body.scrollWidth<=innerWidth+1')
    assert modal.locator('h2').inner_text() and tab.locator(f'.feature-tab[data-demo={key}]').get_attribute('aria-pressed')=='true'
    assert modal.evaluate('m => m.scrollWidth <= m.clientWidth + 1')
    assert modal.locator('.follow').get_attribute('href').endswith('/quote/index.html?add=' + key)
    assert tab.locator(f'.feature-tab[data-demo={key}] .sample').get_attribute('lang') == 'en'
    if key == 'corporate':
        assert modal.locator('.residence').inner_text().split() == ['Forest', 'House']
        modal.locator('input').fill('Acme & Co')
        assert modal.locator('.arch-studio').text_content()=='Acme & Co'
        tab.click('[data-demo=shop]')
        assert modal.locator('.variants').count()==1
        tab.click('[data-demo=corporate]')
        assert modal.locator('input').input_value()=='Acme & Co'
        tab.click('.views button:last-child')
        assert modal.locator('.interior').count()==1
        tab.click('.reset-demo')
        assert modal.locator('.arch-studio').text_content()=='Arch Studio'
        tab.click('.frames button:last-child')
        assert modal.locator('.interior').count() == 1
        tab.click('.frames button:first-child')
        assert tab.inner_text('.frames output') == '01 / 02'
        if touch:
            box = modal.locator('.sample').bounding_box()
            client = tab.context.new_cdp_session(tab)
            for x in range(210, 60, -20):
                client.send('Input.dispatchTouchEvent', {'type': 'touchStart' if x == 210 else 'touchMove',
                            'touchPoints': [{'x': box['x']+x, 'y': box['y']+90}]})
            client.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]})
            assert tab.inner_text('.frames output') == '02 / 02'
    elif key == 'shop':
        for i in range(3):
            modal.locator('.variants button').nth(i).click()
            assert modal.locator('.sample').get_attribute('data-tone') == str(i)
            assert not modal.locator('.bag-controls button').first.is_enabled()
            modal.locator('.bag-controls button').last.click()
        assert modal.locator('.bag-icon b').inner_text() == '3'
        modal.locator('.variants button').first.click()
        modal.locator('.bag-controls button').first.click()
        assert modal.locator('.bag-icon b').inner_text() == '2'
        assert modal.locator('.variants output').inner_text().endswith('× 0')
        tab.click('[data-demo=seo]')
        tab.click('[data-demo=shop]')
        assert modal.locator('.bag-icon b').inner_text() == '2'
        assert modal.locator('.mini-cart div button:visible').count()==2
        modal.locator('.unit-price').fill('12.33')
        modal.locator('.checkout').click()
        modal.locator('.review .pill').click()
        assert modal.locator('.receipt').is_visible()
        assert modal.locator('.bag-icon b').inner_text()=='0'
        assert not modal.locator('.mini-cart').is_visible()
    elif key == 'landing':
        tab.fill('.sample-controls input','<b>A & B</b>')
        tab.click('.distances button:last-child')
        tab.click('.join')
        assert modal.locator('output').inner_text().startswith('✓ 21K')
        with tab.expect_download() as download:
            tab.click('.ticket-link')
        ticket=ElementTree.parse(Path(download.value.path()))
        assert [s for s in ticket.getroot().itertext() if s.strip()]==['TEMPO RUN CLUB','21K','<b>A & B</b>','DEMO PASS']
        assert modal.locator('.race-pass').is_visible()
        tab.click('.join')
        assert not modal.locator('output').inner_text()
    else:
        tab.click('.devices button:last-child')
        assert modal.locator('.mobile-snippet').count()==1
        tab.click('.devices button:first-child')
        assert modal.locator('.mobile-snippet').count()==0
        for field, preview in [('input', '.snippet-title'), ('textarea', '.snippet-copy')]:
            example = '<em>Web & SEO</em> 中文 · ' + field
            modal.locator(field).fill(example)
            assert modal.locator(preview).text_content() == example
            assert not modal.locator(preview + ' em').count()
    assert modal.evaluate('m=>m.scrollWidth<=m.clientWidth+1')
    modal.locator('.follow').click()
    tab.wait_for_url('**/quote/index.html*')
    assert tab.input_value(f'[data-key={key}] input') == '1'
    # The last site choice, previous extras and draft survive a separate SEO selection.
    active = 'landing' if key == 'seo' else key
    assert tab.locator('[name=siteType]:checked').input_value() == active
    if key == 'corporate':
        tab.click('[data-key=pages] button:last-child')
        tab.fill('#brief-note','Website example 设计')
    assert tab.input_value('[data-key=pages] input') == '1'
    assert tab.input_value('#brief-note') == 'Website example 设计'

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width, language in [(320,'zh-Hans/'),(820,'vi/'),(1440,'')]:
        touch = width <= 820
        tab = browser.new_page(viewport={'width':width,'height':800}, has_touch=touch,
                               is_mobile=touch, reduced_motion='reduce')
        tab.on('pageerror', lambda error:errors.append(str(error)))
        tab.on('request', lambda r: errors.append(r.url) if r.method != 'GET' or
               urlsplit(r.url).netloc != urlsplit(site).netloc else None)
        tab.set_default_timeout(7000)
        for key in examples:
            tab.goto(site+language+'lab/')
            assert tab.locator('.feature-tab').evaluate_all('nodes=>nodes.map(x=>x.dataset.demo)') == ['book','shop','landing','corporate','seo']
            verify_demo(tab, key, touch)
        tab.goto(site+language+'work/#demo-landing')
        tab.wait_for_url('**/lab/index.html#demo-landing')
        assert tab.locator('.feature-tab[aria-pressed=true]').get_attribute('data-demo')=='landing'
        tab.click('.feature-tab[data-demo=shop]')
        assert tab.url.endswith('#demo-shop')
        tab.reload()
        assert tab.locator('.feature-tab[aria-pressed=true]').get_attribute('data-demo')=='shop'
        print(width, 'all previews, quote selections and retained draft OK', flush=True)
        tab.close()
    assert not errors, errors
    browser.close()
