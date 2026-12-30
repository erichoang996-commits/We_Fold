"""Run after npm run build. All origins are intercepted, including tags and forms."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
from playwright.sync_api import sync_playwright, expect
from share_target import share_target

root = Path('dist').resolve()
origin = 'https://kitafold.com'
measurement = 'G-R8XEL5Q5TQ'
tag_url = 'https://www.googletagmanager.com/gtm.js?id=GTM-NRD95GT2'
fallback = 'https://www.googletagmanager.com/gtag/js?id=' + measurement

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path='/usr/bin/chromium')
    for width, language in [(390, '/zh-Hans'), (1440, '')]:
        p = browser.new_page(viewport={'width': width, 'height': 844}, reduced_motion='reduce')
        p.set_default_timeout(9000)
        errors, tags, forms = [], [], []
        fail_container = False
        p.on('pageerror', lambda e: errors.append(str(e)))
        def route(r):
            url = r.request.url
            u = urlsplit(url)
            if u.hostname == 'kitafold.com':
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
                return r.fulfill(content_type='application/javascript', body="""
                    window.mainTag = window === top && document.currentScript.parentElement === document.head
                    window.initialConsent = window.dataLayer[0][2].analytics_storage
                """)
            if url == 'https://formsubmit.co/ajax/Sales@kitafold.com':
                headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'content-type'}
                if r.request.method=='OPTIONS':
                    return r.fulfill(status=204,headers=headers)
                forms.append(r.request.post_data_json)
                return r.fulfill(json={'success':len(forms)>1},headers=headers)
            errors.append(url)
            r.abort()
        p.context.route('**/*', route)
        def commands():
            return p.evaluate('window.dataLayer.map(args=>args.event ? [args.event] : Array.from(args))')
        def events():
            return [row[1] for row in commands() if row[0]=='event']
        def disabled():
            return p.evaluate("id => window['ga-disable-' + id]", measurement)
        p.goto(origin + language + '/#intro')
        assert tags == [tag_url] and p.evaluate("mainTag && initialConsent === 'denied'")
        assert not p.locator('iframe').count() and disabled() and not events()
        assert not any(row[0] == 'config' for row in commands())
        p.wait_for_selector('#analytics-choice', timeout=15000)
        p.click('[data-choice=no]')
        p.reload()
        assert disabled() and not events() and not p.context.cookies(origin)
        assert not p.is_visible('#analytics-choice')
        p.click('#analytics-settings')
        p.click('[data-choice=yes]')
        assert not disabled() and events()==['page_view']
        assert commands().count(['gtm.js'])==1
        p.goto(origin + language + '/quote/?add=business&via=KF-000000000001&email=canary%40example.test#brief',
               referer='https://example.com/canary?phone=12345678')
        assert tags == [tag_url]*3
        configs = [r for r in commands() if r[0]=='config']
        assert len(configs)==1 and configs[0][1]==measurement
        options = configs[0][2]
        assert options['page_location']==origin + language + '/quote/'
        assert options['page_referrer']=='https://example.com/' and not options['send_page_view']
        p.click('[data-key=pages] button:last-child')
        p.fill('#customer','Private customer')
        p.fill('#reply','test-reply@example.test')
        p.fill('#brief-note','Private project brief')
        p.click('#review')
        p.check('.consent input')
        p.click('#deliver')
        expect(p.locator('#deliver')).to_be_enabled()
        assert 'generate_lead' not in events()
        assert not p.locator('a[href*="?text="], a[href*="&body="]').count()
        assert 'Private project brief' in unquote(share_target(p,'#backup-email'))
        # Hold the provider acknowledgement while the user tries to submit again.
        p.evaluate('''() => {
          const send = window.fetch
          window.fetch = (...args) => new Promise((resolve, reject) => {
            window.confirmPost = () => send(...args).then(resolve, reject)
          })
        }''')
        p.click('#deliver')
        assert p.locator('#review-wa').is_disabled() and p.is_disabled('#deliver')
        assert p.inner_text('#submission-status') and p.is_hidden('#backup-email')
        p.evaluate("document.querySelector('#deliver').click()")
        assert 'generate_lead' not in events()
        p.evaluate("window.confirmPost()")
        expect(p.locator('#submission-status')).to_have_class('delivered')
        assert events().count('generate_lead')==1 and p.is_enabled('#review-wa')
        assert 'Private customer' in unquote(share_target(p,'#review-wa'))
        p.keyboard.press('Escape')
        p.click('#review')
        p.keyboard.press('Escape')
        serialized = json.dumps(commands(), default=str)
        assert not any(s in serialized for s in ('Private','canary','test-reply','12345678','KF-','wa.me','?text=','@','Sales','?add='))
        assert events()==['page_view','quote_start','select_content','select_content','email_click','generate_lead','whatsapp_click'],commands()
        assert len(forms)==2
        p.evaluate("document.cookie='_ga=test;path=/'")
        p.click('#analytics-settings')
        p.click('[data-choice=no]')
        assert disabled() and not p.context.cookies(origin)
        before = events()
        assert 'test-reply' in unquote(share_target(p))
        assert events() == before
        p.click('#analytics-settings')
        p.click('[data-choice=yes]')
        assert events() == before and not disabled()
        fail_container = True
        p.reload()
        p.wait_for_function("window.mainTag")
        assert tags == [tag_url]*4+[fallback]
        assert p.input_value('#customer')=='Private customer'
        assert events()==['page_view'] and not errors, (commands(), errors)
        print(width, 'main tag, consent, private drafts, enquiry retries, opt-out, re-enable and fallback passed', flush=True)
        # The guide campaign is opt-in. Never forward arbitrary query strings.
        p.goto(origin+language+'/services/?utm_source=facebook&utm_medium=social&utm_campaign=kitafold_guides&email=canary')
        opts=next(a[2] for a in commands() if a[0]=='config')
        assert opts['campaign_source']=='facebook' and opts['campaign_name']=='kitafold_guides'
        assert opts['campaign_medium']=='social' and opts['page_location']==origin+language+'/services/'
        assert 'canary' not in json.dumps(commands(), default=str)
        p.evaluate("""() => document.querySelector('[data-guide="web-design"]').addEventListener('click',e=>e.preventDefault())""")
        p.click('[data-guide=web-design]')
        assert events()==['page_view','service_guide_click']
        p.goto(origin+language+'/web-design/?utm_source=canary&utm_medium=social&utm_campaign=kitafold_guides')
        assert 'canary' not in json.dumps(commands(), default=str) and 'campaign_source' not in json.dumps(commands(), default=str)
        p.evaluate("""() => document.querySelector('[data-estimate="business"]').addEventListener('click',e=>e.preventDefault())""")
        p.click('[data-estimate=business]')
        assert events()==['page_view','guide_quote_click']
        p.click('#analytics-settings')
        p.click('[data-choice=no]')
        p.click('[data-estimate=business]')
        assert events()==['page_view','guide_quote_click'] and not errors
        print(width, 'guide attribution, clicks and consent passed', flush=True)
        # Forwarding a package to friends is not a WhatsApp enquiry to the studio.
        landing=origin+language+'/pricing/?utm_source=google&utm_medium=cpc&utm_campaign=kitafold_my_web&gclid=Private-Click-12345&email=canary'
        p.goto(landing)
        assert not events()
        p.click('#analytics-settings')
        p.click('[data-choice=yes]')
        opts=next(a[2] for a in commands() if a[0]=='config')
        assert opts['campaign_medium']=='cpc' and opts['campaign_source']=='google'
        assert opts['campaign_name']=='kitafold_my_web'
        assert opts['page_location']==landing.split('?')[0]
        p.evaluate('''() => document.addEventListener('click',e=>{
          if(e.target.closest('a')) e.preventDefault()
        },true)''')
        p.click('.row [data-share=business]')
        p.locator('.share-networks a[href^="https://wa.me/"]').evaluate('a=>a.click()')
        assert events()==['page_view']
        p.keyboard.press('Escape')
        p.locator('.footer-direct a[href^="https://wa.me/"]').evaluate('a=>a.click()')
        assert events()==['page_view','whatsapp_click']
        assert not any(s in json.dumps(commands(),default=str) for s in ('canary','Private-Click','?text=','wa.me'))
        p.goto(origin+language+'/contact/?gclid=Private-Click-54321&utm_campaign=canary')
        opts=next(a[2] for a in commands() if a[0]=='config')
        assert opts['campaign_source']=='google' and opts['campaign_medium']=='cpc'
        assert 'campaign_name' not in opts and 'Private-Click' not in json.dumps(commands(),default=str)
        assert not errors, errors
        print(width,'paid search, clean URL, sharing vs enquiries passed',flush=True)
        p.close()
    browser.close()
