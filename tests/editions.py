"""Test the published price logic with isolated fixtures. All requests stay local."""
from pathlib import Path
import os
from urllib.parse import urlparse, unquote
from share_target import share_target
from playwright.sync_api import sync_playwright
from subprocess import check_output, run
from tempfile import TemporaryDirectory

site = os.getenv('TEST_URL','http://127.0.0.1:3000/')
root = Path.cwd()
errors = []

with TemporaryDirectory() as directory, sync_playwright() as pw:
    build=Path(directory)
    for src in ['src','assets','tools','site.js','build.mjs','index.html','sculpture.js','style.css','pricing.mjs']:
        (build/src).symlink_to(root/src)
    (build/'snapshot.json').write_bytes(check_output(['node','--input-type=module','-e',
        "import {sampleMarket} from './tests/example.mjs';console.log(JSON.stringify(sampleMarket))"]))
    run(['node',str(root/'build.mjs')],cwd=build,check=True,env={'PATH':os.environ['PATH'],'KITAFOLD_RATE_CACHE':'snapshot.json'})
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w in [390,820,1440]:
        p=b.new_page(viewport=dict(width=w,height=900),is_mobile=w<800,has_touch=w<900,reduced_motion='reduce',locale='en-US')
        p.set_default_timeout(8000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        def local(route):
            u=urlparse(route.request.url)
            file=build/'dist'/u.path.lstrip('/')
            if file.is_dir():file=file/'index.html'
            if u.netloc!=urlparse(site).netloc or not file.is_file():
                errors.append(u.path)
                route.abort()
            else:route.fulfill(path=file)
        p.route('**/*',local)
        # The comparison reads the same USD catalogue and live currency controls as the price list.
        p.goto(site+'zh-Hans/pricing/#compare-plans')
        pair = p.locator('.plan-pair article:visible')
        assert pair.count()==2 and 'US$388.00' in pair.first.inner_text()
        assert 'US$186.36' in pair.last.inner_text()
        p.locator('.choose-pair select').first.select_option('landing')
        assert 'US$62.12' in pair.first.inner_text()
        p.click('.currency summary')
        p.click('[data-currency="MYR"]')
        assert 'RM' in pair.first.inner_text() and 'RM' in pair.last.inner_text()
        assert pair.first.locator('.cost').inner_text() == p.locator('.row [data-price=landing]').inner_text()
        p.click('.currency summary')
        p.click('[data-currency="USD"]')
        assert 'RM' not in pair.first.inner_text()
        # Visitors can open the care and support groups directly, then quote either service.
        def visible_prices():
            return p.locator('.row:visible [data-price]').evaluate_all('els=>els.map(e=>e.dataset.price)')
        p.click('.specialty-links a[href$="#website-care"]')
        p.wait_for_selector('#website-care[aria-pressed=true]')
        assert visible_prices()==['maintenance','standardCare','shopCare','motionCare','interactiveCare','premiumCare','immersiveCare']
        p.click('[data-filter=seo]')
        assert set(visible_prices())=={'audit','tracking','localProfile','localeSeo','seo'}
        p.click('.specialty-links a[href$="#customer-support"]')
        p.wait_for_selector('#customer-support[aria-pressed=true]')
        assert visible_prices()==['supportSystem','supportSetup']
        p.click('.row [data-package=supportSetup] summary')
        assert '第三方' in p.inner_text('.row [data-package=supportSetup]')
        p.click('.row a[href$="add=supportSetup"]')
        assert p.input_value('[name=siteType]:checked')=='existing'
        assert 'US$99.00' in p.inner_text('#result') and 'US$49.50' in p.inner_text('#result')
        p.click('.site-choice [data-package=supportSystem] summary')
        assert p.input_value('[name=siteType]:checked')=='existing'
        assert '工单详情' in p.inner_text('[data-package=supportSystem]')
        p.click('#reset')
        p.goto(site+'zh-Hans/pricing/#customer-support')
        assert visible_prices()==['supportSystem','supportSetup']
        p.click('.row a[href$="add=supportSystem"]')
        assert p.input_value('[name=siteType]:checked')=='supportSystem'
        assert p.input_value('#language-pages')=='5'
        p.click('[data-key=seo] button:last-child')
        p.click('[data-key=motionCare] button:last-child')
        for fragment in ['US$925.71','US$462.86','US$462.85','US$143.48','5 个核心界面','跟踪 10 个关键词','每月 45 分钟']:
            assert fragment in p.inner_text('#result') and fragment in p.text_content('#print-quote')
            assert fragment in unquote(share_target(p))
        p.click('#reset')
        # Client-facing paths, with real catalogue prices and isolated currency data.
        p.goto(site+'zh-Hans/services/#find')
        for key,price in [('business','388.00'),('shop','186.36'),('landing','62.12'),('seo','108.00')]:
            p.click(f'[data-goal={key}]')
            box=p.locator('[data-suggestion]:visible')
            assert box.count()==1 and box.get_attribute('data-suggestion')==key
            assert 'US$'+price in box.inner_text()
            assert box.locator('.pill').get_attribute('href').endswith('?add='+key)
            assert box.locator('.under').get_attribute('href').endswith('#demo-'+key)
        p.click('[data-goal=business]')
        p.click('#goal-business .under')
        p.click('.reset-demo')
        p.click('.langs summary')
        p.click('.native-languages [lang=en]')
        p.wait_for_url('**/work/index.html#demo-business')
        p.click('#live-example .follow')
        assert p.input_value('[name=siteType]:checked')=='business' and 'US$388.00' in p.inner_text('#result')
        p.click('#reset')
        p.goto(site+'zh-Hans/#find')
        p.click('.existing-actions a[href*="add=audit"]')
        assert p.input_value('[name=siteType]:checked')=='existing'
        assert 'US$69.00' in p.inner_text('#result')
        p.click('#reset')
        p.click('.brief-privacy a')
        assert 'FormSubmit' in p.inner_text('.data-notice') and '{provider}' not in p.inner_text('main')
        p.click('.footer-links a[href*="contact/"]')
        assert p.get_attribute('.reach .pill','href')=='https://wa.me/601137952214'
        assert p.get_attribute('.reach-info > .under','href')=='mailto:Sales@kitafold.com'
        p.click('.reach-quote a[href*="process/"]')
        assert p.locator('.steps-guide li').count()==4 and 'US$388.00' in p.inner_text('.process-example')
        p.click('.footer-links a[href*="faq/"]')
        assert p.locator('.answers details').count()==7
        p.click('.answers details:nth-child(3) summary')
        assert 'US$49.00' in p.inner_text('.answers') and 'US$128.14' in p.inner_text('.answers')
        p.click('.answers details:nth-child(4) summary')
        p.click('.answers details:nth-child(4) a')
        assert p.url.endswith('pricing/index.html#languages')
        p.goto(site+'zh-Hans/studio/')
        assert 'Cuberto' not in p.content()
        p.click('.studio-examples [data-demo=shop]')
        p.click('.bag-controls button:last-child')
        assert p.inner_text('dialog .bag-icon b')=='1'
        p.click('#close')
        print(w,'goal to quote, existing site, studio demo, contact, process, FAQ and privacy OK',flush=True)
        p.goto(site+'zh-Hans/lab/#demo-shop')
        p.fill('.unit-price','19.00')
        p.fill('.shipping','2')
        p.click('.bag-controls button:last-child')
        p.click('.bag-controls button:last-child')
        p.click('.checkout')
        p.click('.currency summary')
        p.click('[data-currency="MYR"]')
        assert 'RM166.90' in p.inner_text('.review') and 'US$40.00' in p.inner_text('.review')
        p.click('.currency summary')
        p.click('[data-currency="USD"]')
        assert 'RM166.90' not in p.inner_text('.review')
        print(w,'cart gross amount, shipping and local estimate OK',flush=True)
        p.goto(site+'zh-Hans/quote/?add=business')
        def more(key):p.click(f'[data-key="{key}"] button:last-child')
        def bill():return p.inner_text('#result')
        def check():
            assert p.evaluate("document.body.scrollWidth<=innerWidth+1")
            assert p.evaluate("Array.from(document.querySelectorAll('.bill-row,.row,.cost')).every(e=>e.scrollWidth<=e.clientWidth+2)")
        assert p.input_value('#language-pages')=='5'
        more('languages')
        assert 'US$467.00' in bill() and 'US$233.50' in bill()
        more('languages')
        assert 'US$546.00' in bill()
        more('standardCare')
        more('seo')
        assert 'US$167.00' in bill() and 'US$273.00' in bill()
        more('shopCare')
        assert 'US$237.00' in bill() and p.input_value('[data-key=standardCare] input')=='0'
        p.select_option('#language-pages','10')
        assert 'US$666.00' in bill()
        p.click('[data-info=languages]')
        assert 'US$139.00' in p.inner_text('#detail')
        p.keyboard.press('Escape')
        p.click('.currency summary')
        p.click('[data-currency="MYR"]')
        assert 'RM' in bill() and 'US$666.00' in bill()
        p.reload()
        assert p.input_value('#language-pages')=='10' and 'US$666.00' in bill()
        assert '每种语言的页数 10' in unquote(share_target(p))
        assert '每种语言的页数 10' in p.text_content('#print-quote')
        check()
        p.select_option('#language-pages','11')
        assert '询价' in bill() and 'US$237.00' in bill() and 'US$333.00' not in bill()
        p.click('#reset')
        p.check('[name=siteType][value=landing]')
        more('languages')
        assert 'US$91.12' in bill()
        p.goto(site+'zh-Hans/pricing/')
        p.select_option('#language-pages','3')
        assert 'US$54.00' in p.inner_text('[data-price=languages]')
        check()
        p.click('a[href*="add=languages"]')
        assert 'US$116.12' in bill()
        assert p.input_value('#language-pages')=='3'
        p.close()
        print(w,'pricing menu, language coverage, care tiers, USD/MYR, WhatsApp and drafts passed',flush=True)
    assert not errors,errors
    b.close()
