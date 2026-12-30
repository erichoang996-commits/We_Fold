"""Run with npm start. Exercise both real Chromium autoplay policies and touch input."""
from os import getenv
from playwright.sync_api import sync_playwright

site = getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []
state = """() => {
  const audio = window.track
  const clock = document.querySelector('#intro').getAnimations()[0]
  return {paused: audio.paused, muted: audio.muted, time: audio.currentTime,
          diff: Math.abs(audio.currentTime - clock.currentTime / 1000)}
}"""


def verify_sound(page):
    page.wait_for_selector('.opening-audio[aria-pressed=true]')
    page.wait_for_function('!track.paused && !track.seeking && track.currentTime > 0.2')
    page.wait_for_timeout(200)
    result = page.evaluate(state)
    assert not result['paused'] and not result['muted'] and result['diff'] < .35, result
    return round(result['diff'], 3)


with sync_playwright() as pw:
    for allow in [False, True]:
        policy = 'no-user-gesture-required' if allow else 'document-user-activation-required'
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--autoplay-policy='+policy])
        for mobile in [True, False]:
            viewport = dict(width=390, height=844) if mobile else dict(width=1440, height=830)
            p = browser.new_page(viewport=viewport, is_mobile=mobile, has_touch=mobile)
            p.set_default_timeout(5500)
            p.set_default_navigation_timeout(30000)
            p.route('https://**/*', lambda r: r.abort())
            p.on('pageerror', lambda e: errors.append(str(e)))
            requested = []
            p.on('request', lambda req: requested.append(req.url) if req.url.endswith('.m4a') else None)
            p.goto(site + ('zh-Hans/' if mobile else '') + '#intro', wait_until='domcontentloaded')
            p.evaluate("window.track = document.querySelector('#intro audio')")
            button = p.locator('.opening-audio')
            button.wait_for(state='visible')
            p.wait_for_timeout(1100)
            tap = p.touchscreen.tap if mobile else p.mouse.click
            if not allow:
                assert p.is_visible('.opening-audio.prompt') and p.evaluate('track.paused')
                tap(150, 350)
            drift = verify_sound(p)
            assert requested and all(url == site+'assets/opening.m4a' for url in requested)
            activate = button.tap if mobile else button.click
            activate()
            assert p.evaluate('track.paused') and button.get_attribute('aria-pressed') == 'false'
            tap(150, 350)
            p.wait_for_timeout(540)
            assert p.evaluate('track.paused') and p.is_visible('#intro')
            activate()
            drift = max(drift, verify_sound(p))
            p.evaluate("""Object.defineProperty(document, 'hidden', {value: true, configurable: true})
                          document.dispatchEvent(new Event('visibilitychange'))""")
            before = p.evaluate(state)
            p.wait_for_timeout(400)
            assert before['paused'] and abs(p.evaluate('track.currentTime') - before['time']) < .04
            p.evaluate("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))")
            drift = max(drift, verify_sound(p))
            print(policy, viewport['width'], 'start, mute, restore and resume OK. Max sampled drift', drift, flush=True)
            if mobile and not allow:
                p.evaluate("track.addEventListener('ended', () => window.fullTrack = true)")
                p.locator('#intro').wait_for(state='hidden', timeout=22000)
                assert p.evaluate('window.fullTrack')
                assert p.evaluate("track.paused && !track.hasAttribute('src')")
                requested.clear()
                p.goto(site)
                assert not p.is_visible('#intro') and not requested
                print('Playback released and no second download on return', flush=True)
            p.close()
        if allow:
            p = browser.new_page()
            p.route('https://**/*', lambda r: r.abort())
            p.on('pageerror', lambda e: errors.append(str(e)))
            p.route('**/opening.m4a', lambda r: r.abort())
            p.goto(site+'#intro', wait_until='domcontentloaded')
            p.wait_for_function("!document.querySelector('#intro audio').hasAttribute('src')",timeout=5000)
            assert p.is_visible('#intro') and not p.is_visible('.opening-audio')
            p.wait_for_function("""document.querySelector('#intro').getAnimations()[0].currentTime > 800""")
            p.locator('#intro').wait_for(state='hidden', timeout=22000)
            assert p.is_visible('.hero') and not p.locator('main').evaluate('node=>node.inert')
            print('Missing audio does not block the opening or the home page', flush=True)
        browser.close()
assert not errors, errors
