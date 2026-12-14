"""Check first-party locale changes, keyboard search and translation link privacy."""
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit, parse_qs
import os

site = os.getenv('TEST_URL', 'http://127.0.0.1:3000/')
destinations = [('vi', 'vn', '越南'), ('th', 'th', 'Thailand'), ('km', 'kh', '柬埔寨'),
                ('zh-HK', 'hk', '香港'), ('zh-TW', 'tw', '台湾')]
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width in (390, 1440):
        tab = browser.new_page(viewport=dict(width=width, height=844), has_touch=width < 600,
                               is_mobile=width < 600, reduced_motion='reduce')
        tab.on('pageerror', lambda e: errors.append(str(e)))
        tab.on('response', lambda r: errors.append((r.url, r.status)) if r.status >= 400 else None)
        tab.set_default_timeout(5500)
        tab.goto(site + 'quote/?add=web')
        tab.evaluate('document.fonts.ready')
        assert tab.evaluate('''()=>!performance.getEntriesByType("resource")
          .some(r=>r.name.endsWith("/thai.woff2") || r.name.endsWith("/khmer.woff2"))''')
        tab.fill('#brief-note', 'Private inquiry 设计')
        tab.click('[data-key=web] button:last-child')
        field = tab.locator('.language-panel input')
        summary = tab.locator('.langs summary')
        results = tab.locator('.language-scroll a:visible')
        for code, region, term in destinations:
            summary.click()
            tab.wait_for_function("document.querySelector('.langs output').value === '250'")
            panel = tab.locator('.language-panel').bounding_box()
            assert 0 <= panel['x'] and panel['x']+panel['width'] <= width
            assert panel['y']+panel['height'] < 844
            assert tab.locator('.native-languages a').count() == 15
            field.fill(term)
            link = tab.locator(f'.native-languages [lang="{code}"]')
            assert link.is_visible(), term
            link.click()
            tab.wait_for_url('**/' + code + '/quote/index.html')
            assert tab.locator('html').get_attribute('lang') == code
            assert summary.locator('img').get_attribute('src').endswith(f'/flags/{region}.svg')
            assert summary.locator('img').evaluate('el=>el.complete && el.naturalWidth>0')
            assert tab.input_value('[data-key=web] input') == '2'
            assert tab.input_value('#brief-note') == 'Private inquiry 设计'
            print(width, code, 'flag, locale, note and quantity OK', flush=True)
        summary.click()
        field.fill('tieng viet')
        assert results.count() == 1 and results.first.get_attribute('lang') == 'vi'
        field.fill('nonexistentlang')
        assert results.count() == 0 and tab.locator('.langs [role=status]').is_visible()
        field.fill('العربية')
        assert results.first.get_attribute('lang') == 'ar'
        for url in tab.locator('.more-languages a').evaluate_all('els=>els.map(e=>e.href)'):
            parts = urlsplit(url)
            assert parts.netloc == 'translate.google.com' and parts.path == '/translate'
            query = parse_qs(parts.query)
            assert set(query) == {'u','sl','tl'}
            assert query['u'] == ['https://kitafold.com/quote/'] and query['sl'] == ['en']
        field.press('Escape')
        assert not tab.locator('.langs').evaluate('el=>el.open')
        summary.click()
        field.fill('khmer')
        field.press('ArrowDown')
        tab.keyboard.press('Enter')
        tab.wait_for_url('**/km/quote/index.html')
        tab.goto(site + 'zh-HK/#projects')
        summary.click()
        tab.locator('.langs [lang="zh-TW"]').click()
        tab.wait_for_url('**/zh-TW/index.html#projects')
        assert tab.locator('#projects').bounding_box()['y'] <= 2
        tab.close()
    assert not errors, errors
    browser.close()
    print('Language switching checks passed')
