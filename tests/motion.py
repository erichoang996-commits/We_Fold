"""Run against npm start. Exercise native input and the reduced-motion alternative."""
from playwright.sync_api import sync_playwright
import os

site = os.getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []


def load(browser, **options):
    tab = browser.new_page(**options)
    tab.on('pageerror', lambda error: errors.append(str(error)))
    tab.set_default_timeout(5500)
    tab.goto(site)
    tab.locator('#intro').wait_for(state='hidden', timeout=24000)
    tab.wait_for_function("!!document.querySelector('.pointer')")
    return tab


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    page = load(browser, viewport={'width': 1366, 'height': 820})
    mouse = page.mouse
    dot = page.locator('.pointer')
    mouse.move(40, 300)
    assert dot.get_attribute('data-mode') == 'dot'
    page.click('#menu')
    page.wait_for_timeout(400)
    link = page.locator('nav a').first.bounding_box()
    mouse.move(link['x']+35,link['y']+22)
    assert dot.get_attribute('data-mode') == 'link'
    page.keyboard.press('Escape')
    assert page.evaluate("document.activeElement.id") == 'menu'
    mouse.click(950, 320)
    mouse.move(950, 320)
    assert page.evaluate('scrollY') == 0
    page.wait_for_function("Math.abs(document.querySelector('.pointer').getBoundingClientRect().x-950)<1")
    assert page.locator('nav a').first.evaluate('el=>!el.style.translate')
    assert not page.locator('.kinetic video').count()

    page.evaluate("""() => {
        window.samples = []
        addEventListener('scroll', () => samples.push(scrollY), {passive:true})
    }""")
    mouse.wheel(0, 650)
    page.wait_for_function('scrollY > 135')
    mouse.wheel(0, -130)
    page.wait_for_timeout(900)
    samples = page.evaluate('samples')
    assert len(samples) > 5 and max(samples) < 650 and samples[-1] < max(samples), samples
    assert page.locator('header').bounding_box()['y'] >= -1
    # Horizontal and zoom gestures must stay native.
    for flags in ['deltaX:200', 'ctrlKey:true', 'metaKey:true', 'shiftKey:true']:
        assert page.evaluate(
            "document.body.dispatchEvent(new WheelEvent('wheel',"
            "{bubbles:true,cancelable:true,deltaY:10," + flags + "}))")
    print('Pointer modes, easing, immediate reversal, header and browser gestures passed', flush=True)

    projects = page.locator('#projects')
    mouse.wheel(0, projects.bounding_box()['y'])
    page.wait_for_function("Math.abs(document.querySelector('#projects').getBoundingClientRect().top)<1")
    assert page.locator('header').bounding_box()['y'] < -70
    assert projects.evaluate('el=>parseFloat(getComputedStyle(el).borderTopLeftRadius)') > 40
    art = page.locator('.project .sample-corporate')
    art.hover()
    page.wait_for_function("getComputedStyle(document.querySelector('.inside')).opacity==='1'")
    assert dot.get_attribute('data-mode') == 'project'
    page.locator('.project .sample-shop').hover()
    page.wait_for_function("getComputedStyle(document.querySelector('.inside')).opacity==='0'")
    page.locator('.project .sample-shop').click()
    page.wait_for_selector('dialog[open]')
    y = page.evaluate('scrollY')
    mouse.wheel(0, 400)
    page.wait_for_timeout(300)
    assert page.evaluate('scrollY') == y
    assert not dot.get_attribute('data-mode')
    page.keyboard.press('Escape')

    row = page.locator('#services details').first
    mouse.wheel(0, row.bounding_box()['y'] - 400)
    page.wait_for_function("document.querySelector('#services details').open")
    page.wait_for_timeout(750)
    mouse.wheel(0, -530)
    page.wait_for_function("!document.querySelector('#services details').open")
    mouse.wheel(0, 530)
    page.wait_for_function("document.querySelector('#services details').open")
    page.wait_for_timeout(800)
    row.locator('summary').click()
    assert not row.evaluate('el=>el.open')
    page.locator('.all-work a').click()
    page.wait_for_url('**/work/index.html#demo-shop')
    assert page.locator('#live-example .variants').is_visible()
    assert page.locator('h1 .slice').count() == 4
    page.wait_for_function("!document.body.classList.contains('arriving')")
    page.goto(site+'lab/')
    assert not page.locator('.kinetic video').count()
    page.locator('.demos .kinetic').hover()
    page.wait_for_function("document.querySelector('.kinetic video')?.currentTime>0")
    page.mouse.move(5, 100)
    assert page.locator('.kinetic video').evaluate('v=>v.paused')
    print('Section reveal, gallery and video hover, dialog, service rows and page change passed', flush=True)
    page.close()

    touch = load(browser, viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    client = touch.context.new_cdp_session(touch)
    for y in range(680, 200, -20):
        client.send('Input.dispatchTouchEvent', {'type': 'touchStart' if y == 680 else 'touchMove',
                    'touchPoints': [{'x': 180, 'y': y}]})
        touch.wait_for_timeout(18)
    client.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    touch.wait_for_function('scrollY>300')
    assert not touch.locator('.pointer').get_attribute('data-mode')
    assert touch.locator('.hero-scene img').evaluate('img=>img.naturalWidth>0')
    touch.goto(site+'studio/')
    assert touch.locator('.fig').inner_text() == 'Fold 01'
    assert touch.evaluate('document.body.scrollWidth<=innerWidth')
    touch.close()

    quiet = load(browser, reduced_motion='reduce')
    quiet.mouse.move(600, 220)
    quiet.locator('#services').evaluate('el=>el.scrollIntoView()')
    quiet.wait_for_timeout(400)
    assert not quiet.locator('#services details[open]').count()
    assert not quiet.locator('.pointer').get_attribute('data-mode')
    assert quiet.evaluate("document.getAnimations().length") == 0
    quiet.locator('#services summary').first.click()
    assert quiet.locator('#services details[open]').count() == 1
    assert not errors, errors
    print('Touch swipe, reduced motion and keyboard-friendly controls passed', flush=True)
    browser.close()
