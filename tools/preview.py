"""Pack the built site into one self-contained review file, without publishing."""
import base64,json,mimetypes,re,sys
from pathlib import Path
root=Path(sys.argv[2]) if len(sys.argv)>2 else Path('dist')
pages={p.relative_to(root).as_posix():re.sub(r'<!-- KF analytics -->.*?<!-- /KF analytics -->', '', p.read_text(), flags=re.S) for p in root.rglob('index.html')}
assets={}
for path in [*root.glob('*.js'),*root.glob('*.css'),*(root/'assets').rglob('*')]:
    if path.is_file() and path.name!='LICENSE':
        assets[path.relative_to(root/'assets').as_posix() if path.parent!=root else path.name]=[mimetypes.guess_type(str(path))[0],base64.b64encode(path.read_bytes()).decode()]
data=json.dumps([pages,assets],ensure_ascii=False).replace('<',r'\u003c')
license=(root/'assets/LICENSE').read_text().replace('--','—')
doc=r"""<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="data:image/svg+xml;base64,PREVIEW_ICON"><title>KitaFold · Offline preview</title><style>body{margin:0}iframe{border:0;width:100%;height:100%;position:fixed;inset:0}</style></head>
<body><iframe title="KitaFold"></iframe>
<script>
const [pages,assets]=DATA_HERE
const frame=document.querySelector('iframe')
const files={}
function blob(data,mime){
 return URL.createObjectURL(new Blob([data],{type:mime}))
}
for(const [key,[type,data]] of Object.entries(assets)){
 if(key.endsWith('.css'))continue
 files[key]=blob(Uint8Array.from(atob(data),c=>c.charCodeAt(0)),type)
}
function resolveMedia(html){
 return html.replace(/(?:\.\.?\/)*assets\/((?:(?:flags|portfolio|thumbs)\/)?[a-zA-Z0-9.-]+)/g,(match,name)=>files[name]||match)
}
for(const key of ['style.css','home.css','portfolio.css','features.css','connect.css','share.css']){
 const data=Uint8Array.from(atob(assets[key][1]),c=>c.charCodeAt(0))
 files[key]=blob(resolveMedia(new TextDecoder().decode(data)),'text/css')
}
// Give the offline frame the same page transition as the multi-page build.
const style=document.createElement('link')
style.rel='stylesheet'
style.href=files['style.css']
document.head.append(style)
function draw(){
 if(document.startViewTransition && matchMedia('(prefers-reduced-motion: no-preference)').matches){
   document.startViewTransition(()=>new Promise(render))
 }else render()
}
function render(ready){
 let route=new URL(location.hash.slice(1)||START_ROUTE,'https://offline.invalid/')
 let page=pages[route.pathname.slice(1)+(route.pathname.endsWith('/')?'index.html':'')]||pages['index.html']
 page=resolveMedia(page.replace(/(?:\.\.?\/)+(site\.js|share\.js|share\.css|connect\.js|connect\.css|features\.js|features\.css|quote\.js|style\.css|home\.css|sculpture\.js|home\.js|portfolio\.css|portfolio\.js)/g,(_,name)=>files[name]))
 const state=JSON.stringify({files,search:route.search,enter:!!ready}).replace(/</g,'\\u003c')
 frame.srcdoc=page.replace('<head>','<head><script>window.kfOffline='+state+'<\/script>')
 frame.onload=()=>{
   const d=frame.contentDocument
   document.title=d.title
   ready?.()
   if(route.hash)d.getElementById(route.hash.slice(1))?.scrollIntoView()
   d.addEventListener('click',e=>{
     const href=e.target.closest('a')?.getAttribute('href')
     if(!href || /^(https?:|data:|blob:|mailto:)/.test(href))return
     e.preventDefault()
     if(href.startsWith('#')){d.getElementById(href.slice(1))?.scrollIntoView();return}
     const path=new URL(href,route)
     const to=path.pathname.slice(1)+path.search+path.hash
     if(location.hash==='#'+to)draw()
     else location.hash=to
   })
 }
}
onhashchange=draw
render()
</script></body></html>"""
Path(sys.argv[1]).write_text(doc.replace('PREVIEW_ICON',assets['favicon.svg'][1]).replace('START_ROUTE',json.dumps(sys.argv[3] if len(sys.argv)>3 else 'index.html').replace('<',r'\u003c')).replace('DATA_HERE',data)+'\n<!--'+license+'-->')
