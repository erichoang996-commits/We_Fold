// All tier previews and final amounts come from the same USD catalogue.
export function recommendedPlans(existing, industry, goal, options) {
  const newBuild = {
    enquiry: [[industry==='freelance'?'personal':'landing'],[industry==='renovation'?'portfolio':'industry'],['business']],
    catalog: [['catalog'],['catalog','productBatch'],['catalog','productBatch','productViewer']],
    shop: [['shop'],['shop','productBatch'],['storeSystem']],
    booking: [['landing','scheduling'],['business','scheduling'],['bookingSystem']],
  }
  const upgrades = {
    enquiry: [['audit'],['audit','tracking'],['audit','tracking','localProfile']],
    catalog: [['productBatch'],['productBatch','tracking'],['productBatch','productViewer']],
    shop: [['features'],['features','productBatch'],['features','productBatch','tracking']],
    booking: [['scheduling'],['scheduling','tracking'],['scheduling','tracking','supportSetup']],
  }
  return (existing?upgrades:newBuild)[goal].map(keys=>{
    const items=Object.fromEntries(keys.map(k=>[k,1]))
    if(options.seo) items.seo=1
    if(options.maintenance) items[goal==='shop'?'shopCare':'maintenance']=1
    if(options.languages) items.languages=1
    return {items, site:existing?'existing':keys[0]}
  })
}

function installPlanner({params, fx, scopes, apply, currentSite}){
  const panel=$('#plan')
  if(!panel) return {}
  const wizard=panel.querySelector('form'), fields=wizard.elements
  const steps=[...wizard.querySelectorAll('fieldset')]
  const plans=$('#plans'), back=panel.querySelector('[data-back]'), next=panel.querySelector('[data-next]')
  const go = node=>node.scrollIntoView({behavior:'instant',block:'start'})
  const action=name=>document.dispatchEvent(new CustomEvent('kf-action',{detail:name}))
  let step=0, goalEdited=false
  const launch=fields.namedItem('launch')
  launch.min=new Date().toISOString().slice(0,7)
  const industry=fields.namedItem('sector')
  const sector=params.get('industry') || params.get('sector')
  const preselect=[...industry.options].some(o=>o.value===sector)
  const scheduling=params.get('add')==='scheduling'
  const summary=$('#plan-summary')
  const compact = flag=>$('.calculator').classList.toggle('plan-selected',flag)
  function suggest(){
    const key=industry.value
    if(!goalEdited) fields.namedItem('goal').value=scheduling || ['beauty','hair','clinic','education'].includes(key)?'booking':
      key==='furniture'?'catalog':['restaurant','retail'].includes(key)?'shop':'enquiry'
  }
  function initialize(){
    if(preselect)industry.value=sector
    else industry.value=scheduling?'beauty':'other'
    if(currentSite)fields.namedItem('presence').value=currentSite==='existing'?'existing':'new'
    suggest()
  }
  initialize()
  industry.onchange=suggest
  wizard.onchange=e=>{ if(e.target.name==='goal')goalEdited=true }
  const selected=k=>fields.namedItem(k).value
  function render(){
    const existing=selected('presence')==='existing'
    const opts=Object.fromEntries(['seo','maintenance','languages'].map(k=>[k,fields.namedItem(k).checked]))
    const choices=recommendedPlans(existing,industry.value,selected('goal'),opts)
    const limit=Number(selected('budget'))
    const limitCents=cents(limit.toFixed(2))
    const bill=choices.map(({items,site})=>calculate(items,config,scopes[site]?.count||1))
    plans.replaceChildren()
    const within=limit?bill.map((b,i)=>b.groups[0].usd!=null&&b.groups[0].usd<=limitCents?i:-1).filter(i=>i>=0):[1]
    const pick=within.includes(1)?1:within[0]
    for(const [i,{items,site}] of choices.entries()){
      const card=document.createElement('article')
      if(i===pick)card.className='suggested'
      const {groups,lines}=bill[i]
      const title=['Essential','Business','Professional'][i]
      const costs=groups.filter(g=>g.count).map(g=>{
        const label=g.recurring?t.monthly:t.once
        if(g.usd==null)return `<p>${label} · ${t.onRequest}</p>`
        return `<p>${label}<strong>${g.from?t.from+' ':''}${fx.money(g.usd)}</strong>${fx.local(g.usd)}</p>`
      }).join('')
      const above=limit && groups[0].usd!=null && !within.includes(i)
      card.innerHTML=`<h3>${title} ${i===pick?'✓':''}</h3>
        <ul>${lines.map(l=>`<li>${t[l.key]}${l.key==='languages'?' × 1 · '+t.languageScope+' '+l.languagePages:''}</li>`).join('')}</ul>
        <small>${scopes[site]?.facts || t.existingSite}</small>
        ${costs}
        ${groups[0].deposit!=null ? `<small>${t.deposit} · ${groups[0].from?t.from+' ':''}${fx.money(groups[0].deposit)} ${fx.local(groups[0].deposit)}</small>`:''}
        <small>${groups[0].usd!=null?t.includes.replace('{tax}',fx.rateLabel):''}</small>
        ${above?`<b>${plans.dataset.over}</b>`:''}<button class="pill ink" type="button">${plans.dataset.apply} ↘</button>`
      card.querySelector('button').onclick=()=>{
        const info=[industry.selectedOptions[0].textContent,wizard.querySelector('[name=goal]:checked').parentNode.textContent,
          limit?steps[3].querySelector('legend').textContent+' · USD '+limit:'',
          launch.value?launch.labels[0].textContent+' · '+launch.value:''].filter(Boolean)
        summary.textContent=info.join(' · ')
        apply(items,site,summary.textContent)
        action('plan_selected')
        toggle(false)
        compact(true)
        go($('.calculator aside'))
      }
      plans.append(card)
    }
  }
  function toggle(open){
    wizard.hidden=!open
    panel.querySelector('.kit-links').hidden=open
  }
  function show(index,scroll=true){
    step=index
    steps.forEach((s,i)=>s.disabled=s.hidden=i!==step)
    panel.querySelector('progress').value=step+1
    panel.querySelector('.planner-bar b').textContent='0'+(step+1)+' / 05'
    back.hidden=!step
    next.hidden=step===4
    compact(step>0)
    if(step===4)render()
    if(scroll)go(panel)
  }
  wizard.onsubmit=e=>{
    e.preventDefault()
    if(step===0)action('planner_start')
    if(step<4)show(step+1)
  }
  back.onclick=()=>show(step-1)
  panel.querySelector('[data-open]').onclick=()=>{toggle(true);show(0)}
  for(const btn of panel.querySelectorAll('[data-manual]'))btn.onclick=()=>{
    compact(false)
    toggle(false)
    go($('#website-type'))
  }
  show(0,false)
  if((preselect || scheduling) && !params.get('sector'))requestAnimationFrame(()=>go(panel))
  return {
    reprice(){if(step===4&&!wizard.hidden)render()},
    reset(){wizard.reset();goalEdited=false;industry.value='other';suggest();toggle(true);show(0,false)}
  }
}
