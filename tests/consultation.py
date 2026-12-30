"""Exercise customer paths and language-specific layouts locally, without sending inquiries."""
from os import getenv
from urllib.parse import unquote
from share_target import share_target
from playwright.sync_api import sync_playwright

base = getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    tab = browser.new_page(reduced_motion='reduce', is_mobile=True, has_touch=True)
    tab.set_default_timeout(6500)
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.route('https://**/*', lambda route: route.abort())
    tab.goto(base)
    langs = tab.locator('.native-languages a').evaluate_all('links=>links.map(a=>a.lang)')
    assert len(langs) == 15

    for lang in langs:
        site = base + ('' if lang == 'en' else lang + '/')
        tab.goto(site)
        tab.click('dialog[open] #close')
        tab.evaluate('document.fonts.ready')
        assert tab.get_attribute('.hero-actions .under','href')=='https://wa.me/601128347635'
        assert tab.get_attribute('.hero-actions .pill','href').endswith('quote/index.html')
        for w,h in [(320,568),(390,844),(768,1024),(820,800),(1024,768),(1280,720),(1440,900)]:
            tab.set_viewport_size(dict(width=w,height=h))
            problems = tab.evaluate("""()=>{
              const rect = sel => document.querySelector(sel).getBoundingClientRect()
              const collides = (a,b)=>a.left<b.right && a.right>b.left && a.bottom>b.top && a.top<b.bottom
              const watch=rect('.watch')
              const errors=[]
              for(const a of document.querySelectorAll('.hero-actions a, .hero-links a')) {
                const r=a.getBoundingClientRect()
                if(r.right>innerWidth+1 || r.left<0 || r.bottom>innerHeight+1 ||
                   collides(r,watch)||collides(r,rect('.scroll'))) errors.push(a.innerText)
              }
              if(rect('.about-link').top<rect('header').bottom-1) errors.push('header')
              return errors
            }""")
            if problems: errors.append((lang, w, problems))
        tab.set_viewport_size(dict(width=320,height=640))
        tab.goto(site+'services/#self-check')
        # Choose the last topic first. The old widget only reacted to the first missing answer.
        row = tab.locator('[data-issue=track]')
        row.locator('summary').click()
        assert row.locator('.issue-tip').is_visible()
        row.locator('[data-answer=no]').click()
        assert row.locator('[data-route=no]').is_visible()
        assert row.locator('[data-count]').inner_text()=='1'
        assert row.locator('.under').get_attribute('href').endswith('#service-tracking')
        row.locator('[data-clear]').click()
        assert tab.evaluate('document.body.scrollWidth <= innerWidth')
        tab.goto(site)
        tab.click('dialog[open] #close')
        tab.click('.hero-links a[href$="#compare-plans"]')
        tab.wait_for_url('**/pricing/index.html#compare-plans')
        pair = tab.locator('.choose-pair select')
        assert pair.count()==2 and tab.locator('.plan-pair article:visible').count()==2
        for key in ['business','corporate','portfolio','industry','landing','personal','catalog']:
            pair.first.select_option(key)
            assert tab.is_visible(f'[data-offer="{key}"]')
            assert tab.locator('.plan-pair article:visible').first.get_attribute('data-offer')==key
            assert pair.nth(1).locator(f'option[value="{key}"]').evaluate('opt=>opt.disabled')
            assert tab.evaluate('document.body.scrollWidth<=innerWidth')
        assert tab.locator('.plan-pair article:visible').count()==2
        tab.click('[data-offer=catalog] a')
        assert tab.input_value('[name=siteType]:checked')=='catalog'
        print(lang,'hero, self-check, two-plan comparison and quote navigation OK',flush=True)

    tab.fill('#brief-note','A'*600)
    tab.goto(base+'work/#portfolio')
    assert tab.locator('a.use-style').count()==12
    tab.click('a.use-style[href$="ref=06-global-mars"]')
    assert tab.inner_text('#chosen-style bdi')=='GLOBAL MARS'
    assert tab.input_value('#brief-note')=='A'*600
    assert tab.input_value('[name=siteType]:checked')=='catalog'
    tab.goto(base+'zh-Hans/quote/?ref=unknown')
    assert 'fnfmobilitymy-boop.github.io/Awishfurniture/' in unquote(share_target(tab))
    tab.click('#chosen-style button')
    tab.reload()
    assert tab.is_hidden('#chosen-style')
    assert tab.input_value('#brief-note')=='A'*600
    assert 'fnfmobilitymy-boop.github.io/Awishfurniture/' not in unquote(share_target(tab))
    tab.goto(base+'zh-Hans/work/#kita-go')
    tab.click('#kita-go-owner a[aria-haspopup]')
    tab.click('dialog a[href*="ref="]')
    assert 'Kita GO' in tab.inner_text('#chosen-style bdi')
    assert tab.input_value('#brief-note')=='A'*600
    assert tab.input_value('[name=siteType]:checked')=='catalog'
    summary=unquote(share_target(tab))
    assert 'https://kitafold.com/zh-Hans/work/#kita-go-owner' in summary and 'kitagota.my' not in summary
    print('Reference added, preserved across languages, unknown input ignored and removal saved',flush=True)
    browser.close()
assert not errors,errors
