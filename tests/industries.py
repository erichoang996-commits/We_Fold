"""Run against an isolated --public build with tests/example.mjs sampleMarket, never production."""
from os import getenv
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright, expect

site=getenv('TEST_URL','http://127.0.0.1:3000/')
assert urlsplit(site).hostname in ('localhost','127.0.0.1')
errors=[]
blocked=[]
def browser_page(b,width):
    p=b.new_page(viewport={'width':width,'height':844},is_mobile=width<700,has_touch=width<700,
                 reduced_motion='reduce',locale='en-MY')
    p.set_default_timeout(9000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    def restrict(r):
        if r.request.url.startswith(site):r.continue_()
        else:
            if 'tripwire.invalid' in r.request.url:blocked.append(r.request.url)
            r.abort()
    p.route('**/*',restrict)
    return p

def choose(p,existing):
    p.check('[name=presence][value="'+('existing' if existing else 'new')+'"]')
    p.click('[data-next]')
    assert p.input_value('[name=sector]')=='beauty'
    p.click('[data-next]')
    assert p.is_checked('[name=goal][value=booking]')
    p.check('#plan [name=seo]')
    p.click('[data-next]')
    p.fill('[name=budget]','550')
    p.click('[data-next]')
    assert p.locator('#plans article').count()==3
    assert p.locator('#plans article').nth(2).inner_text()
    if not existing:
        expect(p.locator('#plans article').nth(1)).to_contain_text('243.50')
        p.click('[data-back]')
        p.click('[data-back]')
        p.check('#plan [name=languages]')
        p.click('[data-next]')
        p.click('[data-next]')
        expect(p.locator('#plans article').nth(1)).to_contain_text('566.00')
        expect(p.locator('#plans article').nth(1)).to_contain_text('283.00')
        expect(p.locator('#plans article').nth(1)).to_contain_text('× 1')
        p.click('[data-back]')
        p.click('[data-back]')
        p.uncheck('#plan [name=languages]')
        p.click('[data-next]')
        p.click('[data-next]')
    p.locator('#plans article button').nth(0 if existing else 1).click()
    due='99.00' if existing else '487.00'
    expect(p.locator('#result')).to_contain_text(due)
    expect(p.locator('#result')).to_contain_text('108.00')
    expect(p.locator('#result')).to_contain_text('49.50' if existing else '243.50')
    assert '550' in p.inner_text('#plan-summary')
    expected={'scheduling':1,'seo':1}
    if not existing:expected['business']=1
    assert p.evaluate("JSON.parse(sessionStorage['kf-items'])")==expected
    p.reload()
    expect(p.locator('#result')).to_contain_text(due)
    expect(p.locator('#plan-summary')).to_contain_text('550')
    p.click('#reset')
    expect(p.locator('#plan-brief')).to_be_hidden()

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width,locale in [(390,'zh-Hans/'),(1440,''),(320,'ms/')]:
        p=browser_page(b,width)
        root=site+locale
        p.goto(root+'industries/beauty/')
        p.fill('#kit-name','<b>Orchid</b>')
        assert p.inner_text('.kit-head bdi')=='<b>Orchid</b>'
        p.fill('#kit-phone','+601111111111')
        p.set_input_files('#kit-logo','assets/eric-small.webp')
        expect(p.locator('.kit-head img')).to_be_visible()
        p.select_option('#kit-theme','1')
        p.click('[data-screen=mobile]')
        assert p.locator('.kit-window').bounding_box()['width']<=369
        p.click('[data-screen=wide]')
        p.select_option('[name=slot]','3')
        p.click('.kit-action')
        expect(p.locator('.kit-receipt')).to_contain_text('16:00')
        link=unquote(p.locator('#kit-discuss').get_attribute('href'))
        assert link.startswith('https://wa.me/601128347635?text=') and '601111111111' not in link and 'Orchid' not in link
        p.click('#kit-plan')
        choose(p,False)
        p.goto(root+'lab/#demo-book')
        p.click('#live-example .follow')
        assert not p.locator('input[name=siteType]:checked').count()
        expect(p.locator('#send')).to_be_disabled()
        choose(p,True)
        p.goto(root+'industries/renovation/')
        p.fill('[name=area]','200')
        p.fill('[name=cost]','80')
        p.fill('[name=district]','PJ')
        p.click('.kit-action')
        expect(p.locator('.kit-receipt')).to_contain_text('PJ')
        assert '17600' in p.inner_text('.kit-cost').replace(',','').replace('.','')
        p.goto(root+'industries/furniture/')
        p.select_option('[name=size]','2')
        p.select_option('[name=finish]','2')
        p.fill('[name=qty]','3')
        p.fill('[name=postcode]','123456')
        p.click('.kit-action')
        expect(p.locator('.kit-receipt')).to_contain_text('260 cm')
        expect(p.locator('.kit-receipt')).to_contain_text('123456')
        p.goto(root+'industries/#hair')
        for key in 'hair restaurant auto property clinic education retail logistics freelance'.split():
            p.select_option('#pick-sector',key)
            if key=='property':p.fill('[name=area]','Subang')
            p.click('.kit-action')
            expect(p.locator('.kit-receipt')).to_be_visible()
            assert 'NaN' not in p.inner_text('.kit-receipt')
            assert p.evaluate('document.body.scrollWidth<=innerWidth+1'),(key,width)
        p.goto(root+'social-or-website/')
        assert '5000' in p.inner_text('.projection strong').replace(',','').replace('.','')
        p.locator('#potential input').first.press('Home')
        assert '5' not in p.inner_text('.projection strong')
        p.fill('#audit textarea','<html><head><title>Demo</title></head><body><img src="https://tripwire.invalid/x"><script>window.bad=true</script></body></html>')
        p.click('#audit button')
        assert p.locator('#audit [role=status] p').count()==6
        assert '→ ALT' in p.inner_text('#audit [role=status]')
        assert p.evaluate('!window.bad')
        assert not blocked
        assert not errors,errors
        p.close()
        print(locale,width,'all 12 demos, brand privacy, estimates, appointment, audit and calculator passed',flush=True)
    b.close()
