"""Run against npm start. No forms, mail or external services are used."""
import os
from playwright.sync_api import sync_playwright

base = os.environ.get('TEST_URL', 'http://127.0.0.1:3000/')
errors = []


def swipe(page, target):
    target.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    box = target.bounding_box()
    x, y = box['x'] + box['width'] * .8, box['y'] + box['height'] * .55
    client = page.context.new_cdp_session(page)
    for i in range(9):
        client.send('Input.dispatchTouchEvent', {
            'type': 'touchMove' if i else 'touchStart',
            'touchPoints': [{'x': x - 13*i, 'y': y}]})
    client.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})


with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width, path in [(1440, ''), (320, 'zh-Hans/'), (768, 'th/')]:
        touch = width < 900
        p = b.new_page(viewport=dict(width=width, height=850), is_mobile=touch, has_touch=touch,
                       reduced_motion='reduce' if touch else 'no-preference')
        p.set_default_timeout(12000)
        p.on('pageerror', lambda error: errors.append(str(error)))
        p.on('response', lambda r: errors.append((r.url, r.status)) if r.status >= 400 else None)
        p.goto(base + path)
        p.locator('#intro').wait_for(state='hidden', timeout=24000)
        p.evaluate('document.fonts.ready')
        if not touch:
            assert p.locator('.hello a').get_attribute('href') == 'https://wa.me/601128347635'
            p.click('.hello button')
            assert not p.is_visible('.hello')
        assert p.locator('.works img.work-photo:visible').count() == 12
        assert p.evaluate("!performance.getEntriesByType('resource').some(r=>r.name.includes('/assets/tour-'))")
        p.click('.watch')
        player = p.locator('.reel video')
        assert player.is_visible()
        voice = 'zh' if 'zh-' in path else 'en'
        assert player.get_attribute('src').endswith('tour-' + voice + '.mp4')
        p.wait_for_function("document.querySelector('.reel video').currentTime > 0")
        assert player.evaluate("v=>Math.abs(v.duration-48)<.1 && v.controls && v.playsInline")
        player.evaluate("v=>{v.pause();v.textTracks[0].mode='showing';v.currentTime=18.5}")
        other = 'en' if voice=='zh' else 'zh'
        p.click('[data-voice="'+other+'"]')
        p.wait_for_function("document.querySelector('.reel video').currentTime >= 18")
        assert player.get_attribute('src').endswith('tour-' + other + '.mp4')
        p.wait_for_function("document.querySelector('.reel video').textTracks[0].cues?.length === 15")
        assert p.locator('dialog').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
        assert '/quote/' in p.locator('.reel-panel .pill').get_attribute('href')
        assert p.locator('.reel-panel .under').get_attribute('href') == 'https://wa.me/601128347635'
        node = player.element_handle()
        p.keyboard.press('Escape')
        p.wait_for_selector('dialog', state='hidden')
        p.wait_for_function("v=>v.paused && !v.hasAttribute('src')",arg=node)
        p.click('.fold-controls [data-forward]')
        assert p.inner_text('.fold-controls output') == '02'
        p.click('.fold-controls [data-back]')
        assert p.inner_text('.fold-controls output') == '01'
        assert p.locator('.fold-controls button:visible').evaluate_all(
            'els=>els.every(e=>e.getBoundingClientRect().x>=0 && e.getBoundingClientRect().right<=innerWidth)')
        if not touch:
            # Let the first row's scroll animation settle before moving to the next.
            first=p.locator('.offerings details').first
            first.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_function("document.querySelector('.offerings details').open")
            first.evaluate("el=>Promise.all(el.getAnimations({subtree:true}).map(a=>a.finished))")
            p.locator('.offerings summary').nth(1).hover()
            p.wait_for_function("getComputedStyle(document.querySelector('.service-preview.art-shop')).opacity>0.5")
        if touch:
            swipe(p, p.locator('.goal-visual'))
        else:
            p.click('.goal-controls button:last-child')
        assert p.is_visible('.goal-visual.art-shop')
        assert p.is_visible('#goal-shop')
        p.click('.goal-controls button:first-child')
        assert p.is_visible('#goal-business')
        p.click('[data-goal=seo]')
        assert p.is_visible('.goal-visual.art-seo')
        p.click('.to-top')
        p.wait_for_function('scrollY===0')
        assert p.evaluate('document.body.scrollWidth<=innerWidth')
        p.click('.tour-link')
        assert p.is_visible('.reel video')
        p.click('#close')
        print(width, 'original portfolio reel, artwork, goal controls, back to top OK', flush=True)
        p.close()
    b.close()
assert not errors, errors
