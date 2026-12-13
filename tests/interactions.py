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
        p.wait_for_function("document.querySelector('.stage video')?.currentTime>0||document.querySelector('.stage img').hidden")
        p.click('#pause')
        assert p.locator('#pause.stopped').count()
        p.click('#next')
        assert p.inner_text('.fig')=='Fold 02'
        p.click('#prev')
        p.click('#pause')
        if width<=960:p.click('#menu')
        p.click('nav a[href*="work/"]')
        p.click('[data-filter=sites]')
        assert p.locator('.project:visible').count()==2
        p.click('[data-filter=shop]')
        assert p.locator('.project:visible').count()==1
        p.click('[data-filter=seo]')
        assert p.locator('.project:visible').count()==1
        p.click('[data-filter=all]')
        assert p.locator('.project:visible').count()==4
        p.click('[data-demo=shop]')
        p.click('.variants button:nth-child(2)')
        p.click('.bag-controls button:last-child')
        assert p.inner_text('dialog .bag-icon b')=='1'
        p.click('#close')
        if width<=960:p.click('#menu')
        p.click('nav a[href*="lab/"]')
        p.click('[data-demo=planner]')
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
        p.select_option('.reserve select','14:00')
        p.click('.reserve button')
        assert '14:00' in p.inner_text('.success')
        p.click('#change')
        p.select_option('.reserve select','16:00')
        p.click('.reserve button')
        assert '16:00' in p.inner_text('.success')
        p.click('#cancel')
        assert p.locator('.reserve').count()
        p.click('#close')
        p.click('[data-demo=poster]')
        p.fill('.editor input','Kita & Fold')
        p.click('.swatches button:nth-child(2)')
        assert p.locator('#art path').first.get_attribute('fill')=='#a3ff19'
        with p.expect_download() as dl:p.click('.editor a')
        assert 'Kita &amp; Fold' in Path(dl.value.path()).read_text()
        p.click('.follow')
        assert p.input_value('[data-key=web] input')=='1'
        p.click('[data-key=web] button:last-child')
        p.click('[data-key=seo] button:last-child')
        p.fill('#brief-note','Review & confirm 设计')
        msg=unquote(p.get_attribute('#send','href'))
        assert '× 2' in msg and 'Monthly' in msg and 'Review & confirm 设计' in msg and 'USD' in msg
        p.click('.langs summary')
        p.click('.langs a[lang="zh-Hans"]')
        assert p.locator('html').get_attribute('lang')=='zh-Hans'
        assert p.input_value('[data-key=web] input')=='2'
        p.click('#reset')
        assert not p.get_attribute('#send','href')
        if width<=960:p.click('#menu')
        p.click('nav a[href*="services/"]')
        p.locator('#services summary').first.click()
        assert p.locator('#services details[open]').count()==1
        p.click('#services .spread a.pill')
        p.click('[data-filter=monthly]')
        assert p.locator('.row:visible').count()==2
        p.click('header .logo')
        p.click('.cta .under')
        p.click('[data-demo=kinetic]')
        p.wait_for_function("document.querySelector('dialog video').currentTime>0")
        p.click('#close')
        p.click('[data-demo=loop]')
        assert '144' not in p.inner_text('#title')
        p.click('#close')
        print(width,errors,'flows complete',flush=True)
        assert not errors
        p.close()
    browser.close()
