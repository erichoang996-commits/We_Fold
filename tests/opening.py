"""Check the on-demand studio opening with real input and elapsed playback."""
from os import getenv
from playwright.sync_api import sync_playwright

site = getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    def visit(path, w, h, **opts):
        page = browser.new_page(viewport=dict(width=w,height=h), is_mobile=w<800,
                                has_touch=w<800, **opts)
        page.set_default_timeout(6500)
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.route('https://**/*',lambda route:(errors.append(route.request.url),route.abort()))
        page.goto(site+path)
        page.evaluate('document.fonts.ready')
        return page

    phone = visit('zh-Hans/#intro',390,844)
    assert phone.is_visible('#intro') and not phone.locator('#intro :is(a,button,input):not(.opening-audio)').count()
    assert phone.locator('#intro button.opening-audio').count()==1
    assert phone.locator('main').evaluate('el=>el.inert')
    phone.touchscreen.tap(190,420)
    phone.mouse.wheel(0,920)
    for key in ['Tab','Enter','Escape','Space','End','PageDown']:
        phone.keyboard.press(key)
    phone.wait_for_timeout(700)
    assert phone.is_visible('#intro') and phone.evaluate('scrollY===0 && !document.querySelector("#nav.open")')
    assert not phone.evaluate("document.activeElement.closest('main,header,footer')")
    phone.wait_for_function('''()=>document.getAnimations().some(a=>
      a.effect.target.matches('.opening-pair') && a.currentTime>4330)''')
    for i in range(6):
        # Sample the real, centred row when it comes to rest.
        expected = ['Web design','Landing pages','Online stores','Online booking','Website care','SEO'][i]
        phone.wait_for_function('''i=>getComputedStyle(
            document.querySelectorAll('.opening-captions span')[i]).opacity==='1' ''',arg=i)
        actual = phone.evaluate("""()=>{
          const rows = document.querySelectorAll('.opening-roll span')
          return Array.from(rows).find(row=>{
            const r=row.getBoundingClientRect()
            return Math.abs(r.top + r.height/2-innerHeight/2)<3
          })?.innerText
        }""")
        assert actual==expected, (actual,expected)
        if i == 1:
            # Emulate a visibility change. Finished animations must not restart.
            phone.evaluate('''()=>{
              Object.defineProperty(document,'hidden',{value:true,configurable:true})
              document.dispatchEvent(new Event('visibilitychange'))
            }''')
            phone.wait_for_timeout(1350)
            assert phone.locator('.opening-captions span').nth(i).evaluate("el=>getComputedStyle(el).opacity==='1'")
            phone.evaluate("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))")
            phone.wait_for_timeout(90)
            assert phone.locator('.opening-action i').evaluate("el=>getComputedStyle(el).opacity==='0'")
    phone.wait_for_function("""()=>getComputedStyle(
        document.querySelector('.opening-brand:last-child')).visibility==='visible'""",timeout=9500)
    assert phone.inner_text('.opening-brand:last-child')=='KitaFold'
    assert phone.locator('.opening-brand:last-child img').evaluate('i=>i.src===document.querySelector("header .logo img").src && i.naturalWidth>0')
    phone.locator('#intro').wait_for(state='hidden')
    assert phone.evaluate('!document.querySelector("[inert]") && !document.documentElement.dataset.opening')
    phone.click('#menu')
    assert phone.is_visible('#nav')
    phone.goto(site+'zh-Hans/')
    assert phone.is_visible('dialog[open] .reel') and not phone.is_visible('#intro')
    phone.goto(site)
    assert not phone.is_visible('#intro')
    phone.goto(site+'#intro')
    phone.reload()
    assert phone.is_visible('#intro')
    phone.close()
    print('Six services, real-time playback, no skip, brand, release, welcome film and replay OK',flush=True)

    for path in ['#self-check','zh-Hans/#projects','work/','quote/']:
        p=visit(path,1280,720)
        assert not p.is_visible('#intro') and not p.locator('main').evaluate('el=>el.inert')
        p.close()
    p=visit('',1280,720,java_script_enabled=False)
    assert not p.is_visible('#intro') and p.is_visible('main')
    p.close()
    p=visit('zh-Hans/#intro',320,568,reduced_motion='reduce')
    assert p.is_visible('.opening-summary') and p.locator('.opening-summary div:visible').count()==6
    assert not p.is_visible('.opening-action')
    p.keyboard.press('Escape')
    assert p.is_visible('#intro')
    p.locator('#intro').wait_for(state='hidden')
    assert p.is_visible('.hero') and not p.locator('main').evaluate('el=>el.inert')
    print('Direct section links, non-home pages, disabled JS and static motion preference OK',flush=True)
    locales = p.locator('.native-languages a').evaluate_all('els=>els.map(n=>n.lang)')
    assert len(locales)==15
    p.close()

    p=visit('#intro',1440,850)
    p.add_init_script("""Object.defineProperty(window,'sessionStorage',{get(){throw Error('Unavailable')}})""")
    for locale in locales:
        p.goto(site+('' if locale=='en' else locale+'/')+'#intro')
        p.evaluate('document.fonts.ready')
        assert p.is_visible('#intro')
        assert 'undefined' not in p.inner_text('#intro')
        # Scrub the timeline to check alignment without waiting 18 seconds per language.
        p.evaluate("""()=>{
            window.motions=document.getElementById('intro').getAnimations({subtree:true})
            for (const a of window.motions) a.pause()
        }""")
        for w,h in [(320,568),(844,390),(1440,850)]:
            p.set_viewport_size(dict(width=w,height=h))
            clipped = p.evaluate("""()=>{
              const bad=[]
              const inside=node=>{
                const r=node.getBoundingClientRect()
                if(r.left<-1||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||node.scrollWidth>node.clientWidth+1)
                  bad.push(node.textContent)
              }
              for(let i=0;i<6;i++){
                for(const a of window.motions)a.currentTime=4350+i*1250
                inside(document.querySelector('.opening-action > span'))
                inside(document.querySelectorAll('.opening-roll span')[6+i])
                const caption=document.querySelectorAll('.opening-captions span')[i]
                if(caption)inside(caption)
              }
              for(const a of window.motions)a.currentTime=17200
              inside(document.querySelector('.opening-brand:last-child'))
              return bad
            }""")
            assert not clipped,(locale,w,clipped)
    print('All 15 locales fit portrait phones, landscape phones and desktop with storage disabled',flush=True)
    browser.close()
assert not errors,errors
