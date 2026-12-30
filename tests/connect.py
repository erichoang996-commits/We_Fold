"""Run against a local build. Every outbound request is intercepted, including email."""
from os import getenv
from urllib.parse import urlsplit, unquote
from share_target import share_target
from playwright.sync_api import sync_playwright, expect
import re

base = getenv('TEST_URL', 'http://127.0.0.1:3000/')
assert urlsplit(base).hostname in ('127.0.0.1','localhost')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width,lang in [(390,'zh-Hans/'), (820,'ms/'), (1440,'')]:
        t=browser.new_page(viewport={'width':width,'height':900}, timezone_id='Asia/Tokyo', reduced_motion='reduce')
        errors, requests = [], []
        t.on('pageerror',lambda error:errors.append(str(error)))
        t.set_default_timeout(5500)
        t.evaluate('window.name=""')
        t.add_init_script("window.open = url => { window.testChat = url }")
        def intercept(route):
            if route.request.url.startswith(base):
                return route.continue_()
            if route.request.url=='https://formsubmit.co/ajax/Sales@kitafold.com' and route.request.method=='POST':
                requests.append(route.request.post_data_json)
                return route.fulfill(json={'success':True,'message':'Activate Form' if fail else 'OK'})
            errors.append(route.request.url)
            route.abort()
        t.route('**/*',intercept)
        def field(name):return t.locator('#connect-form [name='+name+']')
        def review():t.click('#connect-form button[type=submit]')
        for page in ('partners','join','referral','consultation','meeting'):
            fail=True
            t.goto(base+lang+page+'/')
            assert t.evaluate('document.body.scrollWidth<=innerWidth+1')
            field('customer').fill('Test Customer')
            field('reply').fill('bad')
            field('details').fill('A local test <b>untrusted</b>')
            if page=='join':field('portfolio').fill('https://example.com/work')
            if page=='meeting':
                field('when').fill('2020-01-01T10:00')
                assert not field('when').evaluate('e=>e.checkValidity()')
                field('when').fill('2099-05-01T14:00')
                assert '13:00' in t.inner_text('#malaysia')
            review()
            assert not t.is_visible('#connect-review')
            field('reply').fill('test@example.com')
            review()
            assert t.is_visible('#connect-review') and not t.locator('pre b').count()
            assert t.evaluate('document.body.scrollWidth<=innerWidth+1')
            count=len(requests)
            t.click('[data-deliver]')
            assert len(requests)==count
            t.click('[data-edit]')
            assert field('details').input_value().startswith('A local test')
            review()
            t.check('.connect-consent input')
            t.click('[data-chat]')
            chat=unquote(t.evaluate('window.testChat'))
            assert chat.startswith('https://wa.me/601128347635?text=') and 'A local test' in chat
            t.click('[data-deliver]')
            t.wait_for_selector('#connect-status[data-error]')
            assert len(requests)==count+1
            fail=False
            t.click('[data-deliver]')
            t.wait_for_selector('#connect-review',state='hidden')
            assert len(requests)==count+2
            sent=requests[-1]
            assert sent==requests[-2] and sent['Request']==page
            assert sent['message'] in chat and sent['Reference'] in t.inner_text('#connect-status')
            if page=='meeting':assert sent['UTC']=='2099-05-01T05:00:00.000Z'
            if page=='join':assert 'https://example.com/work' in sent['message']
            if page in ('partners','referral'):
                via=sent['Reference']
                assert re.fullmatch('KF-[0-9A-F]{12}',via)
                assert t.input_value('.connect-invite input')=='https://kitafold.com/'+lang+'consultation/?via='+via
                t.goto(base+lang+'consultation/?via='+via)
                assert via in t.inner_text('[data-via]') and 'via=' not in t.url
            if page in ('consultation','meeting'):assert sent['Referral']==via
        t.goto(base+'zh-Hans/quote/?add=business')
        assert via in unquote(share_target(t))
        t.click('[data-via] button')
        assert via not in unquote(share_target(t))
        t.goto(base+lang+'meeting/?via=invalid')
        assert not t.is_visible('[data-via]')
        assert not errors,errors
        print(width,'five requests, consent, WhatsApp, retries, referral, quote removal, KL time OK',flush=True)
        t.close()
    browser.close()
