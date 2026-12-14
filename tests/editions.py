"""Test the published price logic with isolated fixtures. All requests stay local."""
from pathlib import Path
import os
from urllib.parse import urlparse, unquote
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
        assert '每种语言的页数 10' in unquote(p.get_attribute('#send','href'))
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
