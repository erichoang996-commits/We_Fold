"""Run against npm start to check the home film, autoplay policies and sound."""
from os import getenv
from playwright.sync_api import sync_playwright

base = getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []


def visit(browser, path, mobile=False, block_all=False):
    size = dict(width=390, height=844) if mobile else dict(width=1366, height=768)
    page = browser.new_page(viewport=size, is_mobile=mobile, has_touch=mobile)
    page.route('https://**/*', lambda route: route.abort())
    page.on('pageerror', lambda error: errors.append(str(error)))
    if block_all:
        page.add_init_script("""const play = HTMLMediaElement.prototype.play
          HTMLMediaElement.prototype.play = function() {
            if (this.closest('.reel') && !navigator.userActivation.hasBeenActive)
              return Promise.reject(new DOMException('Blocked', 'NotAllowedError'))
            return play.call(this)
          }""")
    page.goto(base + path, wait_until='domcontentloaded')
    return page


def check_sound(page):
    page.wait_for_function("""() => {
      const v = document.querySelector('dialog[open] .reel video')
      return v && !v.paused && !v.muted && v.volume > 0 && v.currentTime > .2
    }""")
    assert page.get_attribute('.reel-sound', 'aria-pressed') == 'true'
    assert not page.is_visible('#intro')
    assert not page.is_visible('.reel-start')


with sync_playwright() as pw:
    for allow in [True, False]:
        policy = 'no-user-gesture-required' if allow else 'document-user-activation-required'
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--autoplay-policy='+policy])
        p = visit(browser, 'zh-Hans/?utm_source=test', mobile=not allow)
        player = p.locator('dialog[open] .reel video')
        player.wait_for()
        p.wait_for_function("document.querySelector('.reel video').currentTime > .3")
        assert player.evaluate('v=>v.muted') == (not allow)
        assert player.evaluate('v=>v.webkitAudioDecodedByteCount > 0 || v.muted')
        if not allow:
            assert p.is_visible('.reel-sound[aria-pressed=false]')
            start = player.evaluate('v=>v.currentTime')
            p.tap('.reel-sound')
            assert player.evaluate('v=>v.currentTime') >= start
        check_sound(p)
        p.click('.reel-sound')
        p.wait_for_selector('.reel-sound[aria-pressed=false]')
        assert player.evaluate('v=>v.muted && !v.paused')
        p.click('.reel-sound')
        check_sound(p)
        original = player.element_handle()
        p.click('#close')
        p.wait_for_function("v=>v.paused && !v.hasAttribute('src')", arg=original)
        assert not p.is_visible('dialog')
        print(policy, 'sound, mute and close OK', flush=True)
        p.close()

        if not allow:
            p = visit(browser, '', mobile=True, block_all=True)
            p.tap('.reel-start')
            check_sound(p)
            p.mouse.click(5, 5)
            p.wait_for_selector('dialog', state='hidden')
            p.reload(wait_until='domcontentloaded')
            p.wait_for_selector('dialog[open] .reel')
            p.close()
            print('Playback on tap and welcome after refresh OK', flush=True)
        else:
            p = visit(browser, '#projects')
            assert not p.is_visible('dialog') and not p.is_visible('#intro')
            assert p.evaluate("!performance.getEntriesByType('resource').some(r=>r.name.includes('/assets/tour-'))")
            p.evaluate("location.hash='showreel'")
            check_sound(p)
            p.keyboard.press('Escape')
            p.wait_for_selector('dialog', state='hidden')
            p.goto(base + 'zh-Hans/', referer=base + 'zh-Hans/work/', wait_until='domcontentloaded')
            assert not p.is_visible('dialog') and not p.is_visible('#intro')
            p.click('.intro-replay')
            p.wait_for_selector('#intro')
            assert not p.is_visible('dialog')
            p.close()
            print('Direct links, internal return and separate intro OK', flush=True)
        browser.close()
assert not errors, errors
