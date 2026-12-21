from share_target import share_target
from playwright.sync_api import sync_playwright
from urllib.parse import unquote
from pathlib import Path
import os

url=os.getenv('TEST_URL','http://127.0.0.1:3000/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width in [390,820,1440]:
        errors=[]
        p=browser.new_page(viewport={'width':width,'height':860},accept_downloads=True)
        p.on('pageerror', lambda e:errors.append(str(e)))
        p.set_default_timeout(5500)
        p.goto(url)
        p.locator('#intro').wait_for(state='hidden', timeout=24000)
        assert p.locator('#welcome').inner_text() == 'Hi, I’m Eric.'
        assert p.locator('.hero-scene img').evaluate('img=>img.naturalWidth>0')
        assert not p.locator('.stage').count()
        p.click('#menu')
        assert p.locator('nav').is_visible()
        p.keyboard.press('Escape')
        assert not p.locator('nav').is_visible()
        p.click('.about-link')
        p.wait_for_url('**/studio/index.html')
        assert 'Eric' in p.inner_text('.profile h1') and 'KitaFold' in p.inner_text('.profile p')
        p.wait_for_function("document.querySelector('.stage video')?.currentTime>0||document.querySelector('.stage img').hidden")
        p.click('#pause')
        assert p.locator('#pause.stopped').count()
        p.click('#next')
        assert p.inner_text('.fig')=='Fold 02'
        p.click('#prev')
        p.click('#pause')
        if width<=960:p.click('#menu')
        p.click('nav a[href*="work/"]')
        p.select_option('.demo-filter select','sites')
        assert p.locator('.project:visible').count()==2
        p.select_option('.demo-filter select','shop')
        assert p.locator('.project:visible').count()==1
        p.select_option('.demo-filter select','seo')
        assert p.locator('.project:visible').count()==1
        p.select_option('.demo-filter select','all')
        assert p.locator('.project:visible').count()==4
        p.click('[data-demo=shop]')
        p.click('.variants button:nth-child(2)')
        p.click('.bag-controls button:last-child')
        assert p.inner_text('#live-example .bag-icon b')=='1'
        p.click('.reset-demo')
        assert p.inner_text('#live-example .bag-icon b')=='0'
        if width<=960:p.click('#menu')
        p.click('nav a[href*="lab/"]')
        p.click('[data-demo=kinetic]')
        p.wait_for_function("document.querySelector('dialog video').currentTime>0")
        p.click('.play-rates button:last-child')
        assert p.locator('dialog video').evaluate('video=>video.playbackRate')==2
        p.click('#close')
        p.click('[data-demo=planner]')
        p.locator('dialog').evaluate('el=>Promise.all(el.getAnimations().map(a=>a.finished))')
        assert p.locator('.task').count()==3
        p.fill('.new-task input','New layout')
        p.click('.new-task button')
        assert p.locator('.task').count()==4
        p.click('.task:has-text("New layout") button:last-child')
        p.click('.task:has-text("New layout") button:last-child')
        assert p.locator('progress').evaluate('el=>el.value')==2
        p.click('.task:has-text("New layout") button:nth-child(2)')
        assert p.locator('.task').count()==3
        p.keyboard.press('Escape')
        p.click('[data-demo=book]')
        p.check('.reserve input[value="14:00"]')
        p.click('.reserve button')
        assert '14:00' in p.inner_text('.success')
        p.click('#change')
        assert p.get_attribute('#live-example .follow','href').endswith('?add=scheduling')
        p.check('.reserve input[value="16:00"]')
        p.click('.reserve button')
        assert '16:00' in p.inner_text('.success')
        p.click('#cancel')
        assert p.is_visible('.reserve') and not p.is_visible('.success')
        p.click('[data-demo=poster]')
        p.fill('.editor input','Kita & Fold')
        p.click('.swatches button:nth-child(2)')
        assert p.locator('#art path').first.get_attribute('fill')=='#a3ff19'
        with p.expect_download() as dl:p.click('.editor a')
        assert 'Kita &amp; Fold' in Path(dl.value.path()).read_text()
        p.click('dialog .follow')
        assert p.input_value('[data-key=web] input')=='1'
        p.click('[data-key=web] button:last-child')
        p.click('[data-key=seo] button:last-child')
        p.fill('#brief-note','Review & confirm 设计')
        msg=unquote(share_target(p))
        assert '× 2' in msg and 'Monthly' in msg and 'Review & confirm 设计' in msg and 'USD' in msg
        p.click('.langs summary')
        p.click('.langs a[lang="zh-Hans"]')
        assert p.locator('html').get_attribute('lang')=='zh-Hans'
        assert p.input_value('[data-key=web] input')=='2'
        p.click('#reset')
        assert p.is_disabled('#send')
        if width<=960:p.click('#menu')
        p.click('nav a[href*="services/"]')
        p.locator('#services summary').first.click()
        assert p.locator('#services details[open]').count()==1
        p.click('#services .spread a.pill')
        p.click('[data-filter=monthly]')
        monthly = p.locator('.row:visible [data-price]').evaluate_all('els => els.map(e => e.dataset.price)')
        assert monthly == ['seo','maintenance','standardCare','shopCare',
                           'motionCare','interactiveCare','premiumCare','immersiveCare'], monthly
        p.click('header .logo')
        p.click('.hero-foot .scroll')
        p.wait_for_url('**/*#projects')
        for n in ['100','0','50']:
            p.click(f'[data-split="{n}"]')
            assert p.input_value('.comparison input')==n
        p.locator('.comparison input').press('ArrowRight')
        assert p.input_value('.comparison input')=='51'
        assert p.locator('#blog summary').count()==5
        p.locator('#blog summary').nth(1).click()
        assert 'Google' in p.inner_text('#blog details[open]')
        p.locator('#blog details[open] a').click()
        assert p.input_value('[data-key=seo] input')=='1'
        print(width,errors,'flows complete',flush=True)
        assert not errors
        p.close()
    browser.close()
