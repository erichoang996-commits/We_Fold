"""Run after npm run build. All requests are fulfilled locally, even on the production origin."""
import json
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

root = Path('dist').resolve()
origin = 'https://kitafold.com'
measurement = 'G-R8XEL5Q5TQ'
tag_url = 'https://www.googletagmanager.com/gtm.js?id=GTM-NRD95GT2'
fallback = 'https://www.googletagmanager.com/gtag/js?id=' + measurement
for path in root.rglob('index.html'):
    text = path.read_text()
    assert text.count('data-ga="' + measurement + '"') == 1 and text.split('</head>')[0].count(tag_url) == 1
    assert text.count('id="analytics-choice"') == 1
    assert text.count('id="analytics-settings"') == 1

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path='/usr/bin/chromium')
    for width, language in [(390, '/zh-Hans'), (1440, '')]:
        p = browser.new_page(viewport={'width':width,'height':844}, reduced_motion='reduce')
        p.set_default_timeout(6500)
        errors, tags, forms = [], [], []
        fail_container = False
        p.on('pageerror',lambda e: errors.append(str(e)))
        def route(r):
            url = r.request.url
            u = urlsplit(url)
            if u.hostname in ('kitafold.com','localhost'):
                file = root / u.path.lstrip('/')
                if file.is_dir():
                    file = file / 'index.html'
                if root in file.resolve().parents and file.is_file():
                    return r.fulfill(path=file)
            if url in (tag_url, fallback):
                assert not r.request.headers.get('referer')
                tags.append(url)
                if url == tag_url and fail_container:
                    return r.fulfill(status=404,body='')
                return r.fulfill(content_type='application/javascript',
                    body="document.cookie='_ga=test;path=/';window.tagLoaded=true;")
            if url == 'https://formsubmit.co/ajax/Sales@kitafold.com':
                headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'content-type'}
                if r.request.method=='OPTIONS':
                    return r.fulfill(status=204,headers=headers)
                forms.append(r.request.post_data_json)
                return r.fulfill(json={'success':len(forms)>1},headers=headers)
            errors.append(url)
            r.abort()
        p.context.route('**/*',route)
        def events():
            p.wait_for_function("document.querySelector('iframe')?.contentWindow?.tagLoaded")
            return p.evaluate("document.querySelector('iframe').contentWindow.dataLayer.map(args=>args.event ? [args.event] : Array.from(args))")
        p.goto('http://localhost/quote/')
        assert not p.is_visible('#analytics-choice') and not tags
        p.goto(origin + language + '/#intro')
        assert not p.is_visible('#analytics-choice')
        p.wait_for_selector('#analytics-choice', timeout=12000)
        assert not tags
        p.click('[data-choice=no]')
        p.reload()
        assert not p.is_visible('#analytics-choice') and not tags
        p.click('#analytics-settings')
        p.click('[data-choice=yes]')
        data = events()
        assert tags == [tag_url] and data[-1][:2] == ['event','page_view']
        assert data[0][2]['ad_storage']=='denied' and data[3][1]==measurement
        assert data[2][0]=='set' and data[2][1]['send_page_view'] is False
        assert data.count(['gtm.js'])==1
        p.goto(origin + language + '/quote/?add=business&via=KF-000000000001&email=canary%40example.test#brief',
               referer='https://example.com/canary?phone=12345678')
        data = events()
        assert tags == [tag_url,tag_url]
        assert data[3][2]['page_location']==origin + language + '/quote/'
        assert data[3][2]['page_referrer']=='https://example.com/'
        assert data[3][2]['send_page_view'] is False
        p.click('[data-key=pages] button:last-child')
        p.fill('#customer','Private customer')
        p.fill('#reply','test-reply@example.test')
        p.fill('#brief-note','Private project brief')
        p.click('#review')
        p.check('.consent input')
        p.click('#deliver')
        expect(p.locator('#deliver')).to_be_enabled()
        assert not any(row[:2]==['event','generate_lead'] for row in events())
        p.click('#deliver')
        expect(p.locator('#submission-status')).to_have_class('delivered')
        p.evaluate("""() => {
          const link = document.querySelector('#review-wa')
          link.addEventListener('click', e=>e.preventDefault())
          link.click()
        }""")
        p.keyboard.press('Escape')
        p.click('#review')
        p.keyboard.press('Escape')
        data = events()
        serialized = json.dumps(data, default=str)
        assert not any(s in serialized for s in ('Private','canary','test-reply','12345678','KF-','wa.me','?text=','@','Sales','?add='))
        assert [e[1] for e in data if e[0]=='event'] == [
            'page_view','quote_start','select_content','select_content','generate_lead','whatsapp_click'
        ],data
        assert len(forms)==2
        p.click('#analytics-settings')
        p.click('[data-choice=no]')
        assert not p.locator('iframe').count()
        assert not p.context.cookies(origin)
        p.reload()
        assert not p.locator('iframe').count() and len(tags)==2
        assert p.input_value('#customer')=='Private customer'
        fail_container = True
        p.click('#analytics-settings')
        p.click('[data-choice=yes]')
        data = events()
        assert tags == [tag_url,tag_url,tag_url,fallback]
        assert sum(1 for item in data if item[:2] == ['event','page_view']) == 1
        assert not errors,errors
        print(width, 'consent, refusal, restore, withdrawal, canonical, service selection, retries and lead privacy OK',flush=True)
        p.close()
    browser.close()
