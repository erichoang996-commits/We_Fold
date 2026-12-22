"""Use offline fixtures via npm run demo, and npm start for the empty-config checks."""
from share_target import share_target
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import unquote
import os, re, tempfile, subprocess, json
demo=os.getenv('DEMO_URL','http://127.0.0.1:3001/')
default=os.getenv('TEST_URL','http://127.0.0.1:3000/')
errors=[]

def page(browser,region='zh-MY',width=1440):
    p=browser.new_page(viewport={'width':width,'height':900},locale=region,reduced_motion='reduce',accept_downloads=True)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(6000)
    return p

def choose(p,code,search=None):
    p.click('.currency summary')
    p.wait_for_selector('[data-currency="auto"]',state="attached")
    if search:
        p.fill('.currency input',search)
        assert p.locator('[data-currency]:visible').count()==1,(search,p.locator('[data-currency]:visible').all_inner_texts())
    p.click(f'[data-currency="{code}"]')
    assert not p.locator('.currency-panel').is_visible()

def code(p):
    return p.inner_text('.currency summary b')
def seo(p):
    return p.evaluate("""()=>[location.href,document.documentElement.lang,...Array.from(document.querySelectorAll('link[hreflang],link[rel=canonical],script[type="application/ld+json"]'),e=>e.outerHTML)]""")
def check_width(p):
    assert p.evaluate('document.body.scrollWidth<=innerWidth'),p.url
    assert p.evaluate('''()=>Array.from(document.querySelectorAll(".row,.bill-row,header,aside")).every(e=>e.scrollWidth<=e.clientWidth+1)'''), p.url

with sync_playwright() as pl, tempfile.TemporaryDirectory() as tmp:
    browser=pl.chromium.launch(executable_path='/usr/bin/chromium')
    for region,path,want in [('en-MY','zh-Hans/','MYR'),('zh-SG','zh-Hans/','SGD'),('vi-VN','','VND'),('th-TH','th/','THB'),('km-KH','km/','KHR'),('zh-CN','zh-Hans/','CNY'),('ja-JP','ja/','JPY'),('fr-FR','fr/','EUR')]:
        p=page(browser,region,390)
        p.goto(demo+path+'quote/?add=business')
        assert code(p)==want,(region,code(p))
        assert '≈' in p.inner_text('#result')
        before=seo(p)
        check_width(p)
        choose(p,'USD')
        assert '≈' not in p.inner_text('#result')
        choose(p,want,want)
        assert code(p)==want and seo(p)==before
        assert p.input_value('[data-key=business] input')=='1'
        print(region,path,want,'auto, USD and manual OK',flush=True)
        p.close()

    for w in (390,820,1440):
        p=page(browser,width=w)
        p.goto(demo+'zh-Hans/quote/?add=business')
        p.click('[data-key=pages] button:last-child')
        p.click('[data-key=seo] button:last-child')
        p.fill('#brief-note','网站预算 & dates')
        before=seo(p)
        msg=unquote(share_target(p))
        for required in ('US$477.91','US$38.23','US$516.14','US$258.07','US$108.00','RM450.63','网站预算 & dates'):
            assert required in msg,required
        assert msg.count('US$258.07')==2 and msg.startswith('https://wa.me/')
        p.click('.currency summary')
        p.wait_for_selector('#fx-list button')
        assert p.locator('#fx-list button').count()==25
        p.fill('.currency input','Thailand')
        p.press('.currency input','Enter')
        assert code(p)=='THB'
        choose(p,'MYR','Malaysia')
        choose(p,'VND','Vietnam')
        choose(p,'SGD','Singapore')
        p.click('[data-info=business]')
        assert all(s in p.inner_text('#detail') for s in ('US$359.26','US$28.74','US$388.00','S$503.87'))
        p.keyboard.press('Escape')
        assert seo(p)==before
        p.reload()
        assert code(p)=='SGD' and p.input_value('[data-key=seo] input')=='1'
        assert p.input_value('#brief-note')=='网站预算 & dates'
        choose(p,'auto')
        assert code(p)=='MYR'
        p.click('#save-quote')
        old=p.inner_text('.receipt')
        p.click('#close')
        choose(p,'JPY')
        assert p.locator('.site-choice').count()==21
        assert p.locator('.extras-list .row').count()==32
        p.fill('#customer','Demo customer')
        p.fill('#reply','demo@example.com')
        check_width(p)
        p.click('#history')
        assert p.inner_text('.receipt')==old
        p.click('#close')
        p.click('#final')
        assert 'JPY' in p.inner_text('.receipt')
        p.click('#close')
        with p.expect_download() as down:p.click('#pdf')
        file=Path(tmp)/'quote.pdf'
        down.value.save_as(file)
        data=file.read_bytes()
        assert data.startswith(b'%PDF-1.4') and data.endswith(b'%%EOF\n')
        assert b'1 0 obj' in data and data[int(data.split(b'startxref\n')[-1].split()[0]):][:4]==b'xref'
        subprocess.check_call(['pdfinfo',str(file)],stdout=subprocess.DEVNULL)
        p.pdf(path=str(file))
        text=subprocess.check_output(['pdftotext',str(file),'-']).decode()
        assert '516.14' in text and '108.00' in text and 'JPY' in text
        p.context.grant_permissions(['clipboard-write','clipboard-read'])
        assert p.locator('.quote-actions .kf-icon:visible').count() == 5
        p.click('#copy')
        assert '516.14' in p.evaluate('navigator.clipboard.readText()')
        assert p.is_visible('#copy .kf-icon')
        assert p.inner_text('#copy span') == p.evaluate("JSON.parse(document.querySelector('#state').textContent).t.copied")
        def change_market(route):
            response=route.fetch()
            body=response.text().replace('"USD":"4.1725"','"USD":"4.25"').replace('"business":35926','"business":35000')
            route.fulfill(response=response,body=body)
        p.route('**/zh-Hans/quote/**',change_market)
        p.reload()
        assert '516.14' not in p.inner_text('#result')
        p.click('#history')
        assert p.inner_text('.receipt')==old
        p.click('#close')
        p.click('#reset')
        assert p.is_disabled('#send')
        print(w,'quote, deposit, monthly, copy, PDF, print, links and frozen history OK',flush=True)
        p.close()

    p=page(browser,'en-US')
    def edge(route):
        response=route.fetch()
        route.fulfill(response=response,headers={**response.headers,'Server-Timing':'kf-country;desc="SG"'})
    p.route('**/pricing/',edge)
    p.goto(demo+'zh-Hans/pricing/')
    assert code(p)=='SGD'
    choose(p,'THB')
    p.reload()
    assert code(p)=='THB'
    choose(p,'auto')
    assert code(p)=='SGD'
    p.close()
    for locale in ('','ms/','vi/','km/','th/','zh-Hans/'):
        p=page(browser,'en-MY',320)
        p.goto(demo+locale+'quote/?add=business')
        for width in (320,390,768,1024,1440):
            p.set_viewport_size({'width':width,'height':820})
            check_width(p)
        p.click('.market-note button')
        assert p.locator('.fx-data').count() and 'MYR' in p.inner_text('.fx-data')
        p.close()
    p=page(browser)
    p.goto(default+'zh-Hans/quote/?add=web')
    assert code(p)=='USD' and '询价' in p.inner_text('#result')
    assert 'US$0' not in p.inner_text('#result')
    p.click('.currency summary')
    p.wait_for_selector('#fx-list button')
    assert p.locator('#fx-list button').count()==2
    p.close()
    print('edge priority, 6 locales, 5 widths, inquiry-only mode OK',flush=True)
    browser.close()
    assert not errors,errors
