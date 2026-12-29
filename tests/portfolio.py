"""Exercise the local gallery. Intercept new tabs without contacting third-party sites."""
from os import getenv
from playwright.sync_api import sync_playwright

base = getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width, lang in [(320, 'zh-Hans/'), (390, 'zh-HK/'), (820, 'fr/'), (1440, '')]:
        touch = width <= 820
        tab = browser.new_page(viewport=dict(width=width, height=840), is_mobile=touch,
                               has_touch=touch, reduced_motion='reduce')
        tab.set_default_timeout(8000)
        tab.on('pageerror', lambda e: errors.append(str(e)))
        tab.context.route('https://**/*', lambda route: route.fulfill(body=''))
        tab.goto(base + lang)
        link = tab.locator('.hero-links a[href$="work/index.html"]')
        assert link.locator('b').inner_text() == '26'
        link.click()
        tab.wait_for_url(base + lang + 'work/index.html')
        assert tab.evaluate('document.body.scrollWidth <= innerWidth')
        assert tab.locator('.website img[loading=lazy]').count() == 26
        assert tab.locator('.website-no').all_inner_texts() == [f'{n:02}' for n in range(1, 27)]
        # The art wall uses compact previews. Approaching the catalogue fetches originals.
        for cover in tab.locator('.website img').all():
            cover.scroll_into_view_if_needed()
            tab.wait_for_function("img => !img.hasAttribute('srcset')",arg=cover.element_handle())
        assert tab.locator('.website img').evaluate_all("""images=>Promise.all(images.map(async img=>{
            img.loading='eager'
            await img.decode()
            return img.naturalWidth===+img.getAttribute('width') &&
                   img.naturalHeight===+img.getAttribute('height')
        })).then(values=>values.length===26 && values.every(Boolean))""")
        assert tab.locator('.website[data-kind=demo] .website-no').all_inner_texts() == [
            '02', '03', '04', '05', '06', '08', '09']
        assert tab.locator('.website[data-kind=demo] small').all_inner_texts() == ['DEMO'] * 7
        assert tab.locator('.website[data-kind=reference] small').all_inner_texts() == [
            tab.inner_text('[data-sector=reference]')] * 15
        visible = tab.locator('.website:visible')
        query = tab.locator('.find-website input')
        for sector, count in [('reference', 15), ('retail', 4), ('lifestyle', 5), ('business', 4),
                              ('travel', 3), ('food', 3), ('health', 3), ('demo', 7), ('kitago', 4), ('all', 26)]:
            tab.click(f'[data-sector={sector}]')
            assert visible.count() == count, (sector, visible.count())
            assert int(tab.inner_text('.find-website output b')) == count
            assert tab.locator('[data-sector][aria-pressed=true]').get_attribute('data-sector') == sector
        query.fill('asia TrAVEl')
        assert visible.locator('bdi').inner_text() == 'Infinity Asia Travel & Tours'
        tab.click('[data-sector=demo]')
        assert not visible.count() and tab.is_visible('.work-empty')
        tab.click('.work-empty button')
        assert visible.count() == 26 and query.evaluate('el=>el===document.activeElement')
        query.fill('kennykitchendemo.cfd')
        assert visible.locator('bdi').inner_text() == 'KENNY KITCHEN'
        query.fill('')
        query.fill('Kita Go')
        assert visible.count() == 4
        query.fill('kitago driver')
        assert visible.get_attribute('id') == 'kita-go-driver'
        tab.click('.work-head a[href="#kita-go"]')
        assert visible.count() == 4
        tab.goto(base + lang + 'work/index.html#kita-go')
        tab.reload()
        assert visible.count() == 4
        assert tab.locator('#kita-go-customer a[target=_blank]').get_attribute('href') == 'https://go.kitagota.my/ride1/customer/'
        assert tab.locator('.website[data-screen="wide"]').count() == 1
        assert tab.locator('.website[data-screen="portrait"]').count() == 3
        for role in ['owner', 'driver', 'merchant', 'customer']:
            row = tab.locator('#kita-go-' + role)
            row.locator('button.view-screen' if role == 'customer' else 'a[target=_self]').click()
            assert tab.is_visible('dialog[open]')
            assert tab.inner_text('#detail h2') == row.locator('bdi').inner_text()
            assert tab.inner_text('#detail p') == row.locator('.website-desc').inner_text()
            assert tab.get_attribute('#detail img', 'src').endswith('kita-go-' + role + '.webp')
            assert tab.get_attribute('#detail a[href*="ref="]', 'href') == row.locator('a.use-style').get_attribute('href')
            assert tab.evaluate("document.querySelector('dialog').scrollWidth <= document.querySelector('dialog').clientWidth")
            zoom = tab.locator('dialog .screen-zoom')
            zoom.click()
            assert zoom.get_attribute('aria-pressed') == 'true'
            assert tab.locator('dialog img').evaluate('img=>img.getBoundingClientRect().width>=img.naturalWidth')
            assert tab.locator('dialog').evaluate('el=>el.scrollWidth<=el.clientWidth')
            zoom.click()
            assert zoom.get_attribute('aria-pressed') == 'false'
            tab.click('#close')
        tab.click('[data-sector=all]')
        assert visible.count() == 26
        if width == 1440:
            for entry in visible.filter(has=tab.locator('a[target=_blank]')).all():
                url = entry.locator('a[target]').evaluate('a=>a.href')
                with tab.expect_popup() as opened:
                    entry.locator('a[target]').click()
                popup = opened.value
                popup.wait_for_load_state()
                assert popup.url == url and popup.evaluate('!window.opener')
                popup.close()
        tab.click('.work-head a[href="#projects"]')
        tab.wait_for_url('**/work/index.html#projects')
        tab.wait_for_function("document.querySelector('#projects').getBoundingClientRect().top<145")
        for key in ['shop', 'business']:
            tab.goto(base + lang + 'work/#demo-' + key)
            tab.wait_for_function("document.querySelector('#projects').getBoundingClientRect().top<145")
            assert tab.locator('#live-example .follow').get_attribute('href').endswith('?add=' + key)
        print(width, 'gallery covers, labels, filters, search, demo navigation OK', flush=True)
        tab.context.close()
    plain = browser.new_page(java_script_enabled=False)
    plain.goto(base + 'work/')
    assert not plain.is_visible('.work-toolbar') and plain.locator('.website a:visible').count() == 26
    browser.close()
assert not errors, errors
