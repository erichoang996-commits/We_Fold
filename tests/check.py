"""Run after npm start with Python Playwright and system Chromium."""
from pathlib import Path
from subprocess import check_output
from playwright.sync_api import sync_playwright
from markets import ROUTES as regional, EDITIONS as editions
regional=regional+['industries/','industries/renovation/','industries/furniture/','industries/beauty/','social-or-website/']
import os,json,xml.etree.ElementTree as ET
root=Path('dist').resolve()
site=os.getenv('TEST_URL','http://127.0.0.1:3000/')
languages=['en','zh-Hans','ms','ja','ko','id','zh-HK','zh-TW','vi','th','km','es','fr','de','pt-BR']
routes=['','work/','services/','lab/','pricing/','studio/','quote/','process/','faq/','contact/','privacy/','partners/','join/','referral/','consultation/','meeting/','web-design/','ecommerce/','seo/']
urls=[el[0].text for el in ET.parse(root/'sitemap.xml').getroot()]
assert len(set(urls))==len(urls)==len(languages)*len(routes)+len(editions)*len(regional)
portfolio=json.loads(check_output(['node','--input-type=module','-e',
    "import {portfolio} from './src/portfolio.mjs';console.log(JSON.stringify(portfolio))"]))
external=[e['url'] for e in portfolio if e['url'].startswith('https://')]
assert len(set(external))==9 and len(portfolio)==12
assert {file.name for file in (root/'assets/portfolio').glob('*.webp')}=={e['cover'] for e in portfolio}
titles,descriptions=set(),set()
errors=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium')
    t=b.new_page(reduced_motion='reduce')
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    for lang in languages:
        for route in routes+(regional if lang in editions else []):
            path=('' if lang=='en' else lang+'/')+route
            t.goto(site+path)
            if not route:
                t.click('dialog[open] #close')
            t.evaluate('document.fonts.ready')
            assert t.locator('html').get_attribute('lang')==lang
            assert t.locator('h1').count()==1
            assert t.locator('main').evaluate('main=>!main.textContent.includes("undefined")'),path
            assert t.evaluate("new Set([...document.querySelectorAll('[id]')].map(e=>e.id)).size===document.querySelectorAll('[id]').length"),path
            if route in ['', 'studio/']:
                assert 'Eric' in t.inner_text('h1')
                assert t.locator('#blog details').count()==5
                assert t.locator('#blog details .guide-body p').count()==10
                assert t.locator('.comparison input[type=range]').count()==1
                assert not t.locator('.feature video').count()
                assert t.locator('.stage').count()==int(route=='studio/')
            canonical=t.locator('[rel=canonical]').get_attribute('href')
            assert canonical in urls and canonical=='https://kitafold.com/'+path
            assert json.loads(t.locator('script[type="application/ld+json"]').inner_text())['url']==canonical
            assert t.locator('[property="og:url"]').get_attribute('content')==canonical
            alts=t.locator('link[hreflang]').evaluate_all('els=>Object.fromEntries(els.map(e=>[e.hreflang,e.href]))')
            assert set(alts)==set((editions if route in regional else languages)+['x-default'])
            for code,url in alts.items():
                assert url in urls and url=='https://kitafold.com/'+('' if code in ['x-default','en'] else code+'/')+route
            title=t.title()
            if route=='':
                assert title.startswith('Kita Fold · Eric — ') and title.count('Eric')==1, title
                assert title==t.locator('meta[property="og:title"]').get_attribute('content')
                assert title==t.locator('meta[name="twitter:title"]').get_attribute('content')
            titles.add(title)
            descriptions.add(t.locator('meta[name=description]').get_attribute('content'))
            if route=='work/':
                links=t.locator('.website a[target="_blank"][rel~="noopener"][rel~="noreferrer"]')
                assert links.evaluate_all('els=>els.map(el=>el.getAttribute("href"))')==external
                assert t.locator('.website[data-kind=demo]').count()==8
                assert t.locator('.website[data-kind=reference]').count()==0
                assert t.locator('.website[data-kind=project] .website-desc').count()==4
                assert t.locator('.website[data-kind=project] a[aria-haspopup=dialog]').count()==3
                images=t.locator('.wall-print img').evaluate_all('els=>els.map(el=>el.src)')
                assert images==[site+'assets/portfolio/'+e['cover'] for e in portfolio]
            for raw,href in t.locator('a[href]').evaluate_all('els=>els.map(el=>[el.getAttribute("href"),el.href.split(/[?#]/)[0]])'):
                if route=='work/' and raw in external:continue
                if href=='https://wa.me/601128347635' and route.startswith('industries/'):continue
                if href in ('mailto:Sales@kitafold.com','https://wa.me/601128347635'):
                    assert route in ('','contact/','privacy/') or t.locator(
                        f'.footer-direct a[href="{href}"]').count()==1, (path,href)
                    continue
                assert href.startswith(site) and (root/href[len(site):]).exists(),href
            for width in [320,390,768,1024,1440]:
                t.set_viewport_size(dict(width=width,height=880))
                results=t.evaluate("""()=>{
                  const issues=[]
                  if(document.body.scrollWidth>innerWidth+1)issues.push(document.body.scrollWidth)
                  for(const el of document.querySelectorAll('header,.hero h1 span,.cta,footer .spread,.row,.project,.feature,.goal-result,.client-body,.footer-links,.website,.work-toolbar,.hero-links a')){
                    if(el.getBoundingClientRect().right>innerWidth+1)issues.push(el.className)
                  }
                  const nav=document.querySelector('nav')
                  if(nav.clientWidth&&nav.getBoundingClientRect().right>document.querySelector('.actions').getBoundingClientRect().left)issues.push('navigation')
                  return issues
                }""")
                if results:errors.append((path,width,results))
        print(lang,'checked',flush=True)
    print(len(titles),'titles',len(descriptions),'descriptions',errors,flush=True)
    assert len(titles)==len(descriptions)==len(urls)
    assert not errors
    b.close()
