"""Exercise the production sharing UI locally. No message is sent or social platform loaded."""
from pathlib import Path
from subprocess import check_output, run
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import sync_playwright
import os

public = 'https://kitafold.com'
site = 'http://127.0.0.1:3000'
root = Path.cwd()
errors = []
with TemporaryDirectory() as tmp, sync_playwright() as pw:
    cwd = Path(tmp)
    for name in ['src', 'assets', 'tools', 'site.js', 'build.mjs', 'index.html', 'sculpture.js', 'style.css', 'pricing.mjs']:
        (cwd/name).symlink_to(root/name)
    (cwd/'snapshot.json').write_bytes(check_output(['node','--input-type=module','-e',
        "import {sampleMarket} from './tests/example.mjs';console.log(JSON.stringify(sampleMarket))"]))
    run(['node',str(root/'build.mjs')], cwd=cwd, check=True,
        env={'PATH':os.environ['PATH'], 'KITAFOLD_RATE_CACHE':'snapshot.json'})
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    def local(route):
        url = urlsplit(route.request.url)
        path = cwd/'dist'/url.path.lstrip('/')
        if path.is_dir(): path = path/'index.html'
        if url.netloc != urlsplit(site).netloc or not path.is_file():
            errors.append(route.request.url)
            route.abort()
        else:
            route.fulfill(path=path)
    for w in [320,390,820,1440]:
        p=browser.new_page(viewport=dict(width=w,height=864),locale='zh-MY',is_mobile=w<700,
                           has_touch=w<900,reduced_motion='reduce')
        p.on('pageerror',lambda err:errors.append(str(err)))
        p.set_default_timeout(6000)
        p.route('**/*',local)
        p.add_init_script("""
            Object.defineProperty(navigator,'clipboard',{value:{writeText:async text => {window.copied=text}}})
            navigator.share=async payload=>{window.shared=payload}
            navigator.canShare=({files})=>files?.length===1
            sessionStorage.setItem('kf-customer','DO-NOT-SHARE')
            sessionStorage.setItem('kf-reply','private@example.com')
            sessionStorage.setItem('kf-note','PRIVATE-NOTE')
        """)
        base = '/zh-Hans/pricing/'
        p.goto(site+base+'?name=DO-NOT-SHARE&via=KF-123456789ABC')
        assert p.locator('.row [data-share]').count()==52
        target = public+base+'business/'
        p.click('.row [data-share=business]')
        p.wait_for_selector('.share-preview img')
        assert p.evaluate('document.querySelector("dialog").scrollWidth <= document.querySelector("dialog").clientWidth+1')
        assert p.locator('.share-preview img').evaluate('e=>e.naturalWidth')==1080
        p.click('[data-copy-link]')
        assert p.evaluate('window.copied')==target
        p.click('[data-copy-text]')
        text=p.evaluate('window.copied')
        for word in [target,'KitaFold','Eric','5 页','2 轮修改','US$388.00','8%','联系我们']:
            assert word in text, word
        for private in ['DO-NOT-SHARE','private@example.com','PRIVATE-NOTE','KF-123456789ABC','?name=']:
            assert private not in text
        targets=p.locator('.share-networks a').evaluate_all('links=>links.map(a=>a.href)')
        assert [urlsplit(link).hostname for link in targets]==['wa.me','social-plugins.line.me','www.facebook.com','www.linkedin.com']
        for link,field in zip(targets,['text','url','u','url']):
            assert parse_qs(urlsplit(link).query)[field][0]==(text if field=='text' else target)
        p.click('.share-native')
        assert p.evaluate('shared.url')==target
        p.click('.send-poster')
        assert p.evaluate('shared.files[0].type')=='image/png'
        with p.expect_download() as dl: p.click('.save-poster')
        assert dl.value.path().read_bytes()[:8]==b'\x89PNG\r\n\x1a\n'
        p.keyboard.press('Escape')
        p.select_option('#language-pages','3')
        p.click('.row [data-share=languages]')
        p.click('[data-copy-link]')
        assert p.evaluate('window.copied')==public+base+'languages-3/'
        p.goto(site+base+'languages-3/?price=0.01')
        assert 'US$54.00' in p.inner_text('.offer-fee') and 'RM' in p.inner_text('.offer-fee')
        assert 'US$54.00' in p.title() and 'US$0.01' not in p.title()
        p.click('.offer-line button')
        p.click('[data-copy-link]')
        assert p.evaluate('window.copied')==public+base+'languages-3/'
        p.keyboard.press('Escape')
        p.click('.offer-fee a.pill')
        assert p.input_value('#language-pages')=='3' and 'US$54.00' in p.inner_text('#result')
        p.goto(site+base+'support-system/')
        assert '工单详情' in p.inner_text('.offer-copy') and 'US$925.71' in p.inner_text('.offer-fee')
        p.click('.langs summary')
        p.click('.native-languages [lang=en]')
        assert p.url.endswith('/pricing/support-system/index.html')
        p.click('.offer-line a')
        p.wait_for_selector('#catalogue')
        assert p.locator('.row .scope-more[open]').count()==29
        p.evaluate("""() => { navigator.share=undefined
            navigator.clipboard.writeText=async()=>{throw new Error('denied')} }""")
        p.click('[data-share=all]')
        assert p.locator('.share-native').is_hidden()
        p.click('[data-copy-link]')
        assert p.input_value('.share-options textarea')==public+'/pricing/#catalogue'
        p.close()
        print(w,'share, clipboard, app handoff, image, destinations and language quote passed',flush=True)
    assert not errors,errors
    browser.close()
