"""Production checks use only public GETs. Run the interactive tests on a local build."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

ORIGIN = 'https://kitafold.com/'
ROUTES = ['malaysia/', 'singapore/', 'malaysia/website-cost/', 'malaysia/local-seo/',
          'malaysia/multilingual-website/', 'singapore/website-redesign/',
          'singapore/ecommerce-website/', 'singapore/seo-enquiries/']
EDITIONS = ['en', 'zh-Hans', 'ms']


def check_pages(request, base=ORIGIN):
    def get(path):
        response = request.get(base + path, timeout=12000, max_redirects=0)
        assert response.status == 200, (path, response.status)
        # The development server deliberately sets noindex on every local response.
        if base == ORIGIN and path.endswith('/'):
            assert 'noindex' not in response.headers.get('x-robots-tag', '').lower(), path
        return response.text()

    assert '.region-lead' in get('markets.css')
    sitemap = get('sitemap.xml')
    for lang in EDITIONS:
        prefix = '' if lang == 'en' else lang + '/'
        for route in ROUTES:
            path = prefix + route
            url = ORIGIN + path
            assert f'<loc>{url}</loc>' in sitemap, url
            html = get(path)
            assert f'<html lang="{lang}">' in html, url
            assert f'<link rel="canonical" href="{url}">' in html, url
            assert 'name="robots" content="noindex' not in html, url
            assert html.count('rel="alternate" hreflang=') == 4, url
            assert 'class="region-art"' in html and 'data-estimate=' in html, url
            if route.endswith('website-cost/'):
                assert '?add=business&amp;bundle=bilingual' in html, url
    print(f'::notice::Verified {len(ROUTES)*len(EDITIONS)} regional pages on {base} with HTTP 200, sitemap, canonicals and quote links.')


def exercise(browser, base):
    errors = []
    for lang, width in zip(EDITIONS, [1440, 390, 320]):
        prefix = '' if lang == 'en' else lang + '/'
        p = browser.new_page(viewport={'width':width,'height':860}, reduced_motion='reduce', locale='en-US')
        p.set_default_timeout(7000)
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.route('**/*',lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        p.goto(base + prefix + 'services/')
        p.locator('.region-links a').first.click()
        assert p.url == base + prefix + 'malaysia/'
        p.locator('.region-links a').first.click()
        assert p.url == base + prefix + 'malaysia/website-cost/'
        p.locator('#brief input').first.check()
        p.locator('.region-example [data-local-currency]').click()
        expect(p.locator('#brief input').first).to_be_checked()
        expect(p.locator('.region-example dd small').nth(2)).to_contain_text('RM')
        assert p.locator('.region-example dd').evaluate_all(
            "els=>els.map(e=>Number(e.querySelector('small').dataset.referenceCents))"
        ) == [38800,7900,46700,23350,23350]
        assert p.evaluate("sessionStorage.getItem('kf-items')") is None
        p.locator('.region-example a').click()
        expect(p.locator('#result')).to_contain_text('467.00')
        expect(p.locator('#result')).to_contain_text('233.50')
        expect(p.locator('#language-pages')).to_have_value('5')
        p.wait_for_load_state("load")
        assert p.evaluate("JSON.parse(sessionStorage['kf-items'])") == {'business':1,'languages':1}
        p.goto(base + prefix + 'singapore/')
        expect(p.locator('.currency summary')).to_contain_text('MYR')
        p.locator('[data-local-currency]').click()
        expect(p.locator('.currency summary')).to_contain_text('SGD')
        expect(p.locator('[data-price=business] .reference')).to_contain_text('S$')
        p.locator('[data-share=business]').click()
        expect(p.locator('.share-preview img')).to_be_visible()
        assert 'pricing%2Fbusiness' in p.locator('.share-networks a').first.get_attribute('href')
        p.keyboard.press('Escape')
        p.locator('.region-art').click()
        expect(p.locator('#live-example .sample-shop')).to_be_visible()
        p.goto(base + prefix + 'singapore/seo-enquiries/')
        p.locator('[data-estimate=seo]').click()
        p.wait_for_load_state("load")
        assert p.evaluate("JSON.parse(sessionStorage['kf-items'])") == {'business':1,'languages':1,'seo':1}
        p.goto(base + prefix + 'malaysia/website-cost/')
        p.locator('.region-example a').click()
        p.wait_for_load_state("load")
        assert p.evaluate("JSON.parse(sessionStorage['kf-items'])") == {'business':1,'languages':1,'seo':1}
        expect(p.locator('#result')).to_contain_text('467.00')
        p.goto(base + prefix + 'malaysia/multilingual-website/')
        p.select_option('#language-pages','5')
        expect(p.locator('[data-price=languages] strong')).to_contain_text('79.00')
        assert 'langPages=5' in p.locator('[data-estimate=languages]').get_attribute('href')
        p.goto(base + prefix + 'malaysia/local-seo/')
        p.locator('.langs summary').click()
        p.locator('.native-languages a[lang=ms]').click()
        assert p.url == base + 'ms/malaysia/local-seo/'
        expect(p.locator('.currency summary')).to_contain_text('SGD')
        p.locator('.region-art').click()
        expect(p.locator('#live-example .snippet')).to_be_visible()
        p.close()
        print(lang, width, 'passed', flush=True)
    assert not errors, errors


if __name__ == '__main__':
    site = os.getenv('TEST_URL','http://127.0.0.1:3000/')
    assert urlsplit(site).hostname in ['localhost','127.0.0.1']
    with sync_playwright() as pw:
        check_pages(pw.request.new_context(), site)
        chrome = pw.chromium.launch(executable_path='/usr/bin/chromium')
        exercise(chrome, site)
        chrome.close()
