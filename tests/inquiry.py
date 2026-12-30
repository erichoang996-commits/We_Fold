"""Run the production form against a disposable local build. No outbound emails or WhatsApp messages."""
import json
import os
from pathlib import Path
from subprocess import run, check_output
from tempfile import TemporaryDirectory
from urllib.parse import urlparse, parse_qs, unquote
from share_target import share_target
from playwright.sync_api import sync_playwright, expect

root = Path.cwd()
site = 'http://127.0.0.1:3000/'
errors = []
images = os.environ.get("INQUIRY_SHOTS")

def fixture(folder):
    for file in ['build.mjs','index.html','site.js','pricing.mjs','sculpture.js','style.css','assets','src','tools']:
        (folder/file).symlink_to(root/file)
    market = check_output(['node','--input-type=module','-e',
        "import {sampleMarket} from './tests/example.mjs';console.log(JSON.stringify(sampleMarket))"])
    (folder/'snapshot.json').write_bytes(market)
    run(['node',str(root/'build.mjs')],cwd=folder,check=True,env={'PATH':os.environ['PATH'],'KITAFOLD_RATE_CACHE':'snapshot.json'})

with TemporaryDirectory() as temp, sync_playwright() as pl:
    folder=Path(temp)
    fixture(folder)
    browser=pl.chromium.launch(executable_path='/usr/bin/chromium')
    for width in (390,820,1440):
        submitted=[]
        p=browser.new_page(viewport={'width':width,'height':960 if width>450 else 844},
                           locale='en-US',reduced_motion='reduce',has_touch=width==390,is_mobile=width==390)
        p.set_default_timeout(10000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        def mock(route):
            r=route.request
            url=urlparse(r.url)
            if url.netloc=='127.0.0.1:3000':
                path=folder/'dist'/url.path.strip('/')
                if path.is_dir(): path=path/'index.html'
                route.fulfill(path=str(path))
                return
            if r.url=='https://formsubmit.co/ajax/Sales@kitafold.com':
                if r.method=='OPTIONS':
                    route.fulfill(status=204,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type'})
                    return
                assert r.method=='POST'
                submitted.append(r.post_data_json)
                result={'success':'false','message':'Needs activation'} if len(submitted)==1 else {'success':'true'}
                route.fulfill(json=result,headers={'Access-Control-Allow-Origin':'*'})
                return
            errors.append(url.netloc)
            route.abort()
        p.route('**/*',mock)
        def capture(filename,selector=None):
            if not images:return
            p.evaluate('document.fonts.ready')
            path=str(Path(images)/(filename+'-'+str(width)+'.png'))
            p.wait_for_timeout(350)
            if selector:p.locator(selector).screenshot(path=path)
            else:p.screenshot(path=path)
        p.goto(site+'zh-Hans/quote/')
        assert p.locator('.extras-list input').first.is_disabled()
        p.check('[name=siteType][value=landing]')
        p.click('[data-key=pages] button:last-child')
        p.click('[data-key=seo] button:last-child')
        p.check('[name=siteType][value=business]')
        assert p.locator('input[name=siteType]:checked').count()==1
        assert p.input_value('[data-key=landing] input')=='0'
        assert p.input_value('[data-key=pages] input')=='1'
        assert 'US$516.14' in p.inner_text('#result') and 'US$108.00' in p.inner_text('#result')
        p.evaluate('window.scrollTo(0,0)')
        capture('type')
        p.locator('#extra-services').evaluate("e=>e.scrollIntoView()")
        capture('extras')
        p.fill('#customer','测试客户')
        p.fill('#reply','invalid')
        p.fill('#brief-note','网站需要中英文，增加一个关于我们页面。')
        p.click('#review')
        assert not p.locator('dialog').is_visible()
        p.fill('#reply','hello@example.com')
        # Carry a real catalogue choice into an existing draft without replacing services.
        p.goto(site+'zh-Hans/work/#portfolio')
        p.click('.website .use-style[href$="ref=04-kenny-store"]')
        expect(p.locator('#chosen-style bdi')).to_have_text('KENNY STORE',timeout=20000)
        assert p.input_value('#brief-note')=='网站需要中英文，增加一个关于我们页面。'
        assert 'ref=' not in p.url and not submitted
        p.reload()
        assert p.input_value('#reply')=='hello@example.com'
        assert p.input_value('[data-key=business] input')=='1'
        p.locator('#brief').evaluate('e=>e.scrollIntoView()')
        capture('contact')
        p.click('#review')
        assert p.locator('dialog').is_visible()
        assert not submitted
        assert p.locator('#deliver').is_disabled()
        # The generic dialog input rule must not turn a checkbox into a full-width field.
        assert p.locator('.consent input').evaluate('el=>el.offsetWidth===20')
        assert p.locator('.consent').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
        assert p.locator('dialog').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
        p.check('.consent input')
        p.click('#deliver')
        expect(p.locator('#submission-status')).to_contain_text('暂时无法确认')
        assert submitted[0]['Reference'] in p.inner_text('#submission-status')
        assert p.locator('#review-wa').is_enabled()
        assert 'US$516.14' in p.inner_text('.receipt')
        assert p.locator('#deliver').is_enabled()
        reference = submitted[0]['Reference']
        p.reload()
        assert reference in unquote(share_target(p))
        p.click('#review')
        assert reference in p.inner_text('#submission-status')
        assert p.locator('#deliver').is_disabled() and len(submitted)==1
        p.check('.consent input')
        p.evaluate("()=>{document.getElementById('deliver').click();document.getElementById('deliver').click()}")
        expect(p.locator('#submission-status')).to_contain_text('询价已提交')
        assert len(submitted)==2 and submitted[0]==submitted[1]
        data=submitted[-1]
        assert data['email']=='hello@example.com' and data['Website']=='business'
        assert data['One-time estimate']=='USD 516.14' and data['Monthly estimate']=='USD 108.00'
        wa=urlparse(share_target(p, '#review-wa'))
        assert wa.netloc=='wa.me' and wa.path=='/601128347635'
        message=parse_qs(wa.query)['text'][0]
        assert message==data['Reference']+'\n'+data['Customer estimate and brief']
        assert message.count('KENNY STORE')==1
        assert 'https://fnfmobilitymy-boop.github.io/hangover/?v=airflow-lite-3' in message
        assert '关于我们' in message and '测试客户' in message and 'US$258.07' in message
        p.keyboard.press('Escape')
        p.click('#review')
        assert not p.locator('#deliver').is_visible()
        p.keyboard.press('Escape')
        p.check('[name=siteType][value=existing]')
        assert 'US$516.14' not in p.inner_text('#result')
        assert 'US$128.14' in p.inner_text('#result')
        p.click('#reset')
        assert p.locator('#chosen-style').is_hidden()
        assert p.input_value('#customer')=='' and p.input_value('#reply')==''
        assert not p.locator('input[name=siteType]:checked').count()
        assert p.evaluate('document.body.scrollWidth<=innerWidth')
        p.goto(site+'zh-Hans/quote/#activate-inbox')
        expect(p.locator('#activate-form')).to_be_visible()
        assert p.locator('#activate-form').get_attribute('action')=='https://formsubmit.co/Sales@kitafold.com'
        assert p.locator('#activate-form').evaluate('f=>Array.from(new FormData(f).keys())')==['_subject','name','message']
        assert len(submitted)==2
        print(width,'type, extras, contact, restore, retry, email and WhatsApp match, reset OK',flush=True)
        p.close()
    browser.close()
    assert not errors, errors
