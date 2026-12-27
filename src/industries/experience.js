// Run after site.js has installed currency and optional, consent-gated analytics.
document.addEventListener('DOMContentLoaded', () => {
  const kit = JSON.parse($('#state').textContent).industry
  if (!kit) return
  const {w, sectors} = kit
  const event = name => document.dispatchEvent(new CustomEvent('kf-action',{detail:name}))
  const fmt = (n, code) => new Intl.NumberFormat(lang,{style:'currency',currency:code}).format(n)
  const int = n => new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(n)
  const forecast = $('#potential')
  if (forecast) {
    const unit = forecast.querySelector('select')
    const fields = [...forecast.querySelectorAll('input')]
    if (['SGD','MYR'].includes(fx.code)) unit.value=fx.code
    forecast.oninput = () => {
      const [traffic, rate, win, order] = fields.map(input=>input.valueAsNumber)
      const leads = traffic*rate/100
      const sales = leads*win/100
      const labels = [int(traffic),rate+'%',win+'%',fmt(order,unit.value)]
      fields.forEach((input,i)=>input.previousElementSibling.textContent=labels[i])
      const results = [int(leads),int(sales),fmt(sales*order,unit.value)]
      forecast.querySelectorAll('.projection b,.projection strong').forEach((el,i)=>el.textContent=results[i])
    }
    forecast.oninput()
    forecast.addEventListener('change',()=>event('estimate_potential'),{once:true})
  }

  const audit=$('#audit')
  if (audit) audit.querySelector('button').onclick=()=>{
    // Template contents are inert. Never attach an untrusted node or use its URLs.
    const code = audit.querySelector('textarea').value
    const output = audit.querySelector('[role=status]')
    if(!/<head[\s>]/i.test(code) || !/<body[\s>]/i.test(code)) {
      output.textContent=w.noHTML
      return
    }
    const template = document.createElement('template')
    template.innerHTML = code
    const doc=template.content
    const results=[
      !!doc.querySelector('title')?.textContent.trim(),
      !!doc.querySelector('meta[name="description" i]')?.content.trim(),
      doc.querySelectorAll('h1').length===1,
      !doc.querySelector('img:not([alt])'),
      !!doc.querySelector('meta[name="viewport" i]')?.content.trim(),
      ![...doc.querySelectorAll('meta[name=robots i],meta[name=googlebot i]')].some(m=>/\b(noindex|none)\b/i.test(m.content))
    ]
    const labels=['Title','Description','H1','ALT','Viewport','Robots']
    output.replaceChildren(...results.map((ok,i)=>{
      const p=document.createElement('p')
      p.textContent=(ok?'✓ ':'→ ')+labels[i]+' · '+(ok?w.checked:w.checks[i])
      return p
    }))
    event('seo_check')
  }
  const kitBox=$('.studio-kit')
  if (!kitBox) return
  const display=$('.kit-window'), form=$('#kit-demo'), art=$('.kit-art img')
  const logo=$('.kit-head img'), icon=$('#kit-logo'), contact=$('#kit-phone')
  const receipt=$('.kit-receipt'), picker=$('#pick-sector')
  const name=$('#kit-name'), color=$('#kit-color'), theme=$('#kit-theme')
  const plan=$('#kit-plan'), discuss=$('#kit-discuss')
  const warning=$('.kit-warning')
  const whatsapp = discuss.href.split('?')[0]
  let sector, imageURL, logoError=''
  function identity(){
    const phone=contact.value.trim()
    const valid=!phone || /^\+?[0-9 ()-]+$/.test(phone) && /^\d{8,15}$/.test(phone.replace(/\D/g,''))
    warning.textContent=logoError || (!valid?w.phoneError:'')
    $('.kit-head span').textContent=valid && phone ? 'WhatsApp · '+phone : ''
    $('.kit-head bdi').textContent=name.value.trim() || 'Studio 08'
    display.dataset.style=theme.value
    display.style.setProperty('--accent',color.value)
    const [r,g,b]=color.value.match(/[a-f\d]{2}/ig).map(x=>parseInt(x,16)/255)
    const lum=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4
    display.style.setProperty('--on-accent',.2126*lum(r)+.7152*lum(g)+.0722*lum(b)>.179?'#000':'#fff')
    // Pass only catalogue labels and design settings. No prospect phone, file or demo details.
    const summary=[w.names[sectors.indexOf(sector)],w.styles[+theme.value],color.value,document.querySelector('link[rel=canonical]').href].join(' · ')
    discuss.href=whatsapp+'?text='+encodeURIComponent('Hi Eric! '+summary)
  }
  for (const field of [name,color,theme,contact]) field.oninput=identity
  function removeLogo(){
    if(imageURL) URL.revokeObjectURL(imageURL)
    imageURL=null
    logoError=''
    logo.hidden=true
    logo.removeAttribute('src')
  }
  icon.onchange=()=>{
    const file=icon.files[0]
    removeLogo()
    if(file){
      if (file.size>2*1024*1024 || !['image/png','image/jpeg','image/webp'].includes(file.type)) logoError=w.invalid
      else {
        imageURL=URL.createObjectURL(file)
        logo.onerror=()=>{ removeLogo(); logoError=w.invalid; identity() }
        logo.onload=()=>logo.hidden=false
        logo.src=imageURL
      }
    }
    identity()
  }
  const viewport=$('.kit-viewport')
  function resizePreview(){
    // Let phones inspect the same two-column layout as the wide preview.
    const wide=!display.classList.contains('compact')
    display.style.zoom=wide && viewport.clientWidth ? Math.min(1,viewport.clientWidth/720) : 1
  }
  new ResizeObserver(resizePreview).observe(viewport)
  for(const button of $$('[data-screen]')) button.onclick=()=>{
    display.classList.toggle('compact',button.dataset.screen==='mobile')
    resizePreview()
    for(const el of $$('[data-screen]')) el.setAttribute('aria-pressed',String(el===button))
  }
  if(viewport.clientWidth<620)$('[data-screen=mobile]').click()
  const select=(key,label,opts)=>`<label>${label}<select name="${key}">${opts.map((choice,i)=>`<option value="${i}">${choice}</option>`).join('')}</select></label>`
  const input=(key,label,type='text',attrs='')=>`<label>${label}<input name="${key}" type="${type}" required maxlength="60" ${attrs}></label>`
  const number=(key,label,value,min=1,max=1000000,step=1)=>input(key,label,'number',`value="${value}" min="${min}" max="${max}" step="${step}"`)
  const dayMY=d=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kuala_Lumpur'}).format(d)
  const date=(label)=>{
    const next=dayMY(Date.now()+86400000)
    return input('day',label,'date',`min="${next}" value="${next}"`)
  }
  const slot=()=>date(w.day)+select('slot',w.times,['10:00','12:00','14:00','16:00'])
  const unit=()=>select('unit',t.currency,fx.code==='SGD'?['SGD','MYR']:['MYR','SGD'])
  const price=()=>number('price',w.perUnit,100,0.01,1000000,.01)
  const qty=()=>number('qty',w.quantity,1,1,99)
  function toolsFor(i) {
    if(i===0) return select('room',w.room,w.rooms)+number('area',w.measure,120)+unit()+number('cost',w.unitCost,100,.01,100000,.01)+number('extra',w.extra,10,0,100)+input('district',w.area)+date(w.visit)
    if(i===1) return select('size',w.size,w.seats)+select('finish',w.colour,w.finish)+qty()+input('postcode',w.postcode,'text','inputmode="numeric" pattern="[0-9]{5,6}" maxlength="6"')
    if(i===2) return select('service',w.service,w.treatments)+select('person',w.therapist,['Ari','Jo','Sam'])+slot()
    const choice=select('service',w.names[i],w.options[i-3].split('|'))
    switch(i){
      case 3:return choice+select('person',w.therapist,['Alex','Rae'])+slot()
      case 4:case 9:return choice+unit()+price()+qty()
      case 5:return choice+unit()+number('loan',w.loan,40000,1,10000000)+number('months',w.months,60,1,420)+number('apr',w.rate,4,0,50,.01)+slot()
      case 6:return choice+input('area',w.area)+slot()
      case 7:case 8:return choice+slot()
      case 10:return choice+unit()+number('weight',w.weight,10,.1,10000,.1)+number('distance',w.distance,20)+number('fee',w.fee,1,.01,100,.01)
      default:return choice+number('qty',w.hours,8)+unit()+price()+date(w.day)
    }
  }
  const field=k=>form.elements.namedItem(k)
  const val=k=>Number(field(k)?.value)
  const label=k=>field(k)?.selectedOptions[0].textContent
  function update(){
    receipt.hidden=true
    const invalid=[...form.querySelectorAll('input[type=number]')].some(x=>!x.validity.valid)
    const code=label('unit')
    let total=''
    if(sector==='renovation'){
      total=w.budget+' · '+fmt(val('area')*val('cost')*(100+val('extra'))/100,code)
      art.style.filter=['','sepia(.45)','grayscale(.8)'][val('room')]
    } else if(sector==='furniture'){
      art.style.filter=['','hue-rotate(55deg) saturate(.7)','hue-rotate(188deg) saturate(.45)'][val('finish')]
      art.style.transform='scale('+(0.9+val('size')*.1)+')'
      total=label('size')+' × '+val('qty')+' · '+label('finish')
    } else if(sector==='auto'){
      const r=val('apr')/1200,n=val('months')
      total=w.monthly+' · '+fmt(r ? val('loan')*r/(1-(1+r)**(-n)) : val('loan')/n,code)
    } else if(sector==='logistics'){
      total=w.total+' · '+fmt(val('weight')*val('distance')*val('fee'),code)
    } else if(field('price')) total=w.subtotal+' · '+fmt(val('price')*val('qty'),code)
    else total=label('service')+' · '+label('slot')
    $('.kit-cost').textContent=invalid?w.invalidInput:total
  }
  function switchTo(key){
    if(!sectors.includes(key))return
    sector=key
    const i=sectors.indexOf(key)
    if(picker)picker.value=key
    art.hidden=i>2
    art.removeAttribute('style')
    if(i<3)art.src=asset('industries/'+key+'.svg')
    $('.kit-art strong').textContent=i<3?'':w.names[i]
    form.querySelector('h3').textContent=i===1?w.product:w.names[i]
    $('.kit-fields').innerHTML=toolsFor(i)
    plan.href=quote+'?industry='+key
    identity()
    update()
  }
  $('#kit-clear').onclick=()=>{
    name.value=contact.value=icon.value=''
    color.value='#233b34'
    theme.value='0'
    removeLogo()
    switchTo(sector)
  }
  form.oninput=update
  form.onsubmit=e=>{
    e.preventDefault()
    if(field('day') && field('day').value<=dayMY(Date.now())) {
      receipt.textContent=w.unavailable
    } else {
      const lines=[...form.querySelectorAll('input,select')].map(x=>x.labels[0].firstChild.textContent+' · '+(x.tagName==='SELECT'?x.selectedOptions[0].textContent:x.value))
      const note=sector==='beauty'?w.confirm:w.only
      receipt.textContent=['DEMO / '+$('.kit-head bdi').textContent,...lines,$('.kit-cost').textContent,note].join('\n')
      event('demo_complete')
    }
    receipt.hidden=false
    receipt.scrollIntoView({block:'nearest'})
  }
  if(picker){
    picker.onchange=()=>{switchTo(picker.value);history.replaceState(null,'','#'+sector)}
    const fromHash=()=>{
      if(!sectors.includes(location.hash.slice(1)))return
      switchTo(location.hash.slice(1))
      kitBox.scrollIntoView({block:'start',behavior:'instant'})
    }
    switchTo(picker.value)
    fromHash()
    addEventListener('hashchange',fromHash)
  } else switchTo(kitBox.dataset.industry)
})
