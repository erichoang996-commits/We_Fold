"""All local. Read prepared WhatsApp links without opening or sending them."""
from os import getenv
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlparse, parse_qs
from share_target import share_target
from playwright.sync_api import sync_playwright, expect

base = getenv('TEST_URL', 'http://127.0.0.1:3000/')
errors = []
topics = ['lead', 'search', 'speed', 'contact', 'price', 'ad', 'cart', 'local', 'trust', 'track']
with sync_playwright() as pw, TemporaryDirectory() as temp:
    b = pw.chromium.launch(executable_path='/usr/bin/chromium')
    p = b.new_page(viewport=dict(width=320, height=640), is_mobile=True, has_touch=True,
                   reduced_motion='reduce', accept_downloads=True)
    p.set_default_timeout(5500)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('https://**/*', lambda r: (errors.append(r.request.url),r.abort()))
    p.goto(base)
    languages = p.locator('.native-languages a').evaluate_all('links=>links.map(a=>a.lang)')
    assert len(languages)==15
    for n, lang in enumerate(languages):
        path = base + ('' if lang == 'en' else lang + '/') + ('services/' if n%2 else '')
        p.goto(path+'#self-check')
        p.evaluate('document.fonts.ready')
        assert p.locator('.issue').evaluate_all('rows=>rows.map(r=>r.dataset.issue)')==topics
        result=p.evaluate("""()=>{
          const rows=[...document.querySelectorAll('[data-issue]')]
          let tips=[],actions=[]
          const fail=(id)=>{throw new Error(id)}
          for (const row of rows.reverse()){
            const id=row.dataset.issue
            row.querySelector('summary').click()
            const tip=row.querySelector('.issue-tip')
            if(!tip.offsetWidth||!tip.textContent.trim()) fail(id+' tip')
            tips.push(tip.textContent)
            for (const answer of ['no','yes']) {
              row.querySelector('[data-answer='+answer+']').click()
              const active=[...row.querySelectorAll('[data-route]')].filter(r=>r.offsetWidth)
              if(active.length!==1||active[0].dataset.route!==answer) fail(id+' answer')
              if(row.querySelector('[aria-pressed=true]').dataset.answer!==answer) fail(id+' state')
              if(row.querySelector('[data-count]').textContent!==String(tips.length)) fail(id+' count')
              if(document.body.scrollWidth>innerWidth+1) fail(id+' overflow')
              actions.push(active[0].querySelector('p').textContent)
            }
          }
          return [new Set(tips).size,new Set(actions).size]
        }""")
        assert result==[10,20], (lang,result)
        p.locator('.view-plan:visible').first.click()
        assert p.locator('.action-plan li').count()==10
        assert p.locator('.action-plan li h3').first.inner_text()==p.inner_text('[data-issue=track] strong')
        assert p.locator('dialog').evaluate('dialog=>dialog.scrollWidth<=dialog.clientWidth+1'),lang
        p.keyboard.press('Escape')
        p.locator('[data-clear]:visible').first.click()
        assert not p.locator('[data-answered],.issue[open],.view-plan:visible').count()
        print(lang, '10 immediate tips and 20 independent follow-ups, multi-item plan and reset OK',flush=True)
    p.goto(base+'zh-Hans/quote/?add=business')
    p.fill('#brief-note','keep my draft')
    p.goto(base+'zh-Hans/services/#self-check')
    for topic in ['cart','lead']:
        p.click(f'[data-issue={topic}] summary')
        p.click(f'[data-issue={topic}] [data-answer=yes]')
    p.click('[data-issue=lead] [data-answer=no]')
    p.click('[data-issue=lead] .view-plan')
    plan=p.locator('.action-plan')
    assert plan.locator('li').count()==2
    assert p.text_content('[data-issue=lead] [data-route=no] p') in plan.inner_text()
    assert p.text_content('[data-issue=lead] [data-route=yes] p') not in plan.inner_text()
    wa=urlparse(share_target(p, '[data-discuss]'))
    text=parse_qs(wa.query)['text'][0]
    assert wa.netloc=='wa.me' and wa.path=='/601128347635'
    assert '没人询价' in text and '购物车' in text and 'keep my draft' not in text
    p.context.grant_permissions(['clipboard-write','clipboard-read'])
    plan.locator('[data-copy]').click()
    p.wait_for_function("document.querySelector('[data-copy]').textContent==='已复制'")
    clipboard=p.evaluate('navigator.clipboard.readText()')
    with p.expect_download() as download:
        plan.locator('[data-download]').click()
    file=Path(temp)/'plan.txt'
    download.value.save_as(file)
    assert file.read_text(encoding='utf-8-sig')==clipboard
    assert '购物车' in clipboard and '没人询价' in clipboard and 'keep my draft' not in clipboard
    p.keyboard.press('Escape')
    p.reload()
    assert p.is_visible('.check-intro .view-plan')
    p.click('.check-intro .view-plan')
    assert plan.locator('li').count()==2
    p.keyboard.press('Escape')
    assert p.locator('[data-answered]').count()==2
    p.click('[data-issue=cart] summary')
    p.click('[data-issue=cart] .try-demo')
    p.wait_for_url('**/zh-Hans/lab/index.html#demo-shop')
    assert p.is_visible('.unit-price')
    p.goto(base+'#self-check')
    assert p.locator('[data-answered]').count()==2
    p.click('[data-issue=cart] summary')
    p.click('[data-issue=cart] .view-plan')
    assert 'Shoppers' in plan.inner_text() and '购物车' not in plan.inner_text()
    p.keyboard.press('Escape')
    p.click('[data-issue=cart] [data-answer=yes]')
    assert p.locator('[data-answered]').count()==1
    p.goto(base+'zh-Hans/quote/')
    assert p.input_value('#brief-note')=='keep my draft'
    assert p.input_value('[name=siteType]:checked')=='business'
    print('Copy, download, WhatsApp draft, reload, deselect, language and quote isolation OK',flush=True)

    desk=b.new_page(viewport=dict(width=1440,height=880))
    desk.set_default_timeout(7000)
    desk.on('pageerror', lambda e: errors.append(str(e)))
    desk.add_init_script("""Object.defineProperty(window,'sessionStorage',{get(){throw Error('disabled')}})
      Object.defineProperty(navigator,'clipboard',{value:undefined})""")
    desk.goto(base+'zh-Hans/#self-check')
    desk.locator('[data-issue=price] summary').press('Enter')
    desk.locator('[data-issue=price] [data-answer=no]').press('Space')
    assert desk.is_visible('[data-issue=price] [data-route=no]')
    desk.click('.check-intro .view-plan')
    desk.click('[data-copy]')
    assert '价格' in desk.input_value('.action-plan textarea')
    desk.keyboard.press('Escape')
    assert desk.evaluate("document.activeElement.matches('.view-plan')")
    desk.click('.check-intro [data-clear]')
    assert not desk.locator('[data-answered]').count()
    p.close()
    desk.close()
    plain=b.new_page(java_script_enabled=False, reduced_motion='reduce')
    plain.set_default_timeout(6000)
    plain.goto(base+'zh-Hans/services/#self-check')
    question = plain.locator('[data-issue=search] summary')
    expect(question).to_be_in_viewport()
    box=question.bounding_box()
    plain.mouse.click(box['x']+box['width']/2,box['y']+box['height']/2)
    assert plain.locator('[data-route]:visible').count()==2
    assert not plain.locator('.issue-choices:visible,.view-plan:visible').count()
    print('Keyboard, clipboard fallback, disabled storage and no-JS guidance OK',flush=True)
    b.close()
assert not errors,errors
