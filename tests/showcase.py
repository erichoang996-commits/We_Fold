"""Check the interactive site examples in a local build. No requests leave localhost."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

site = os.getenv('TEST_URL', 'http://127.0.0.1:3000/')
examples = ['corporate', 'shop', 'landing', 'seo']
errors = []

def verify_demo(tab, key, touch):
    tab.locator(f'.project[data-demo={key}]').click()
    modal = tab.locator('dialog[open]')
    assert modal.locator('h2').inner_text() == tab.locator(f'.project[data-demo={key}] strong').inner_text().strip()
    assert modal.evaluate('m => m.scrollWidth <= m.clientWidth + 1')
    assert modal.locator('.follow').get_attribute('href').endswith('/quote/index.html?add=' + key)
    assert tab.locator(f'.project[data-demo={key}] .sample').get_attribute('lang') == 'en'
    if key == 'corporate':
        assert modal.locator('.residence').inner_text().split() == ['Forest', 'House']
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
        assert modal.locator('output').inner_text().endswith('× 0')
    elif key == 'landing':
        tab.click('.distances button:last-child')
        tab.click('.join')
        assert modal.locator('output').inner_text().startswith('✓ 21K')
        tab.click('.join')
        assert not modal.locator('output').inner_text()
    else:
        for field, preview in [('input', '.snippet-title'), ('textarea', '.snippet-copy')]:
            example = '<em>Web & SEO</em> 中文 · ' + field
            modal.locator(field).fill(example)
            assert modal.locator(preview).text_content() == example
            assert not modal.locator(preview + ' em').count()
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
            tab.goto(site+language+('' if key == 'corporate' else 'work/'))
            assert tab.locator('.project').evaluate_all('nodes=>nodes.map(x=>x.dataset.demo)') == examples
            verify_demo(tab, key, touch)
        print(width, 'all previews, quote selections and retained draft OK', flush=True)
        tab.close()
    assert not errors, errors
    browser.close()
