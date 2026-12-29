import { formatMoney, unitQuote } from '../pricing.mjs'
import { buyingGuide } from './buyer-guide.mjs'
import { icon } from './icons.mjs'
import { serviceCopy, specialties } from './service-copy.mjs'

// Keep the navigation short. Search titles can explain what people will find.
const searchTitles = {
  ms: {
    'web-design': 'Harga reka bentuk laman web di Malaysia',
    ecommerce: 'Pakej laman web e-dagang di Malaysia',
    seo: 'Servis SEO bulanan di Malaysia dan laporan prestasi',
  },
  en: {
    'web-design': 'Website design in Malaysia • Packages & prices',
    ecommerce: 'E-commerce website design in Malaysia',
    seo: 'Monthly SEO services in Malaysia • Local & multilingual',
    work: 'Website design portfolio & Kita GO app screens',
    services: 'Web design, e-commerce & SEO services',
    pricing: 'Website design prices, SEO & monthly maintenance',
    studio: 'Eric, freelance web designer in Malaysia',
    lab: 'Try a booking system, shopping cart & website features',
    quote: 'Website cost calculator & project quote',
    process: 'Web design process, from brief to launch',
    faq: 'Website costs, timelines & maintenance FAQ',
    contact: 'Contact Eric about web design & SEO',
    partners: 'Web design sales partnerships',
    join: 'Freelance web design & development collaborations',
    referral: 'Refer a business for web design',
    meeting: 'Request a website project call with Eric',
  },
  'zh-Hans': {
    'web-design': '马来西亚网站设计与制作费用｜企业网站配套比较',
    ecommerce: '马来西亚电商网站设计｜网店、产品目录与后台报价',
    seo: '马来西亚 SEO 优化服务｜每月费用、关键词跟踪与月报',
    work: '网站设计作品集与 Kita GO 应用界面',
    services: '企业官网、电商建站与 SEO 服务',
    pricing: '网站制作价格、SEO 与每月维护费用',
    studio: '认识 Eric，马来西亚独立网站设计师',
    lab: '在线体验预约、购物车与网站互动功能',
    quote: '网站费用计算器与在线报价',
    process: '网站制作流程，从需求沟通到上线',
    faq: '建站价格、交期和维护常见问题',
    contact: '联系 Eric 咨询网站设计和 SEO',
    partners: '网站设计销售伙伴合作申请',
    join: '自由设计师与开发者项目合作',
    referral: '推荐有网站设计需求的商家',
    meeting: '预约与 Eric 在线讨论建站需求',
  },
}
const revised = {
  en: {
    servicesIntro: 'Do you need more enquiries, an online store or better search visibility? Compare what I can build, try the features and see how much each option costs.',
    pricingIntro: 'Compare website packages and add only what you need. USD prices include 8% tax. Monthly SEO and maintenance are listed separately from one-time work.',
    quoteIntro: 'Choose a new website or add services to an existing one. See your one-time estimate, 50% deposit and monthly costs before you contact me.',
    studioIntro: 'I’m Eric, the designer and developer behind KitaFold in Malaysia. I work directly with clients worldwide, from planning the first page to testing enquiries and improving search visibility after launch.',
    contactIntro: 'Tell me what you sell, who you serve and what visitors should do next. Share a website if you have one, or request a free first conversation.',
    faqIntro: 'Find out what a website package covers, when the deposit is due and which changes or maintenance services cost extra.',
    processIntro: 'See what to prepare, how we agree on the price and when you can try the site on your phone before launch.',
    privacyIntro: 'See how I handle forms, saved estimates and referral codes, and how to request a correction or deletion.',
  },
  'zh-Hans': {
    servicesIntro: '想让顾客主动询价、在线下单，还是更容易搜到你？从业务目标出发，先试用功能，再比较适合你的建站和 SEO 方案。',
    pricingIntro: '比较建站套餐，按需加购页面、语言和互动功能。美元报价已含 8% 税，一次性制作费与每月 SEO、维护费分开列出。',
    quoteIntro: '新建网站或改进现有网站？选好服务，就能看到一次性费用、50% 订金和每月开支。确认后再把需求发给我。',
    studioIntro: '我是 Eric，KitaFold 的设计师和开发者。我在马来西亚，远程服务世界各地的客户。从规划首页、测试询价流程，到上线后的搜索优化，你都直接和我沟通。',
    contactIntro: '告诉我你做什么生意、客户是谁，希望他们看完网站后做什么。已有网站可以附上网址，暂时没想好方案也可以先免费聊聊。',
    faqIntro: '一个套餐包含几页？什么时候付订金？哪些修改需要额外付费？先看清服务范围，再决定适合你的方案。',
    processIntro: '从准备资料、确认报价到手机预览和上线，看看每个阶段我会做什么、哪些地方需要你确认。',
    privacyIntro: '了解表单、已保存的报价和推荐码如何使用，以及如何申请更正或删除资料。',
  },
}
// Use the same tax-inclusive amounts as the visible cards. Do not quote
// unavailable prices or amounts from a demo in search or social descriptions.
function searchSummary(lang, page, config) {
  if (config.demo || !specialties[page] || !['en', 'zh-Hans', 'ms'].includes(lang)) return
  const key = specialties[page].demo
  const { usd, from } = unitQuote(key, config)
  if (usd == null || from) return
  const amount = formatMoney(usd, 'USD', lang)
  const descriptions = {
    en: {
      'web-design': `A five-page business website from KitaFold costs ${amount} including tax. Compare a single landing page, a company site and a motion website in Malaysia.`,
      ecommerce: `KitaFold’s four-page online store costs ${amount} including tax. Try the cart and compare a product catalogue, a checkout and a store with an admin dashboard.`,
      seo: `Monthly SEO at ${amount} including tax covers one market, 10 keywords, up to three pages and a report. See how to compare search clicks with enquiries.`,
    },
    'zh-Hans': {
      'web-design': `在马来西亚做一个网站要多少钱？KitaFold 五页商业网站含税 ${amount}，含一种语言和两轮修改。比较单页推广、企业官网和动态网站的价格，在线试算订金。`,
      ecommerce: `四页电商网站含税 ${amount}。了解产品目录、购物车结账和电商管理后台各自适合的业务，先试用购物流程再选择套餐。`,
      seo: `SEO 服务每月含税 ${amount}，覆盖一个目标市场，跟踪 10 个关键词、优化最多 3 页，附一份月报。了解怎样从搜索曝光和点击追踪到有效询价。`,
    },
    ms: {
      'web-design': `Laman web perniagaan lima halaman berharga ${amount} termasuk cukai. Bandingkan harga laman promosi, laman syarikat dan laman beranimasi di Malaysia.`,
      ecommerce: `Kedai dalam talian empat halaman berharga ${amount} termasuk cukai. Cuba troli dan bandingkan katalog, kedai dan sistem pengurusan pesanan.`,
      seo: `SEO bulanan ${amount} termasuk cukai untuk satu pasaran, 10 kata kunci, sehingga tiga halaman dan satu laporan. Bandingkan klik dengan pertanyaan sebenar.`,
    },
  }
  return descriptions[lang][page]
}

export function discover({lang,page,t,c,words,directory,config}) {
  const copy = serviceCopy[lang]
  const detail = specialties[page] && copy[page]
  const updates = revised[lang] || {}
  for (const key of ['servicesIntro','pricingIntro','quoteIntro','studioIntro'])
    if (updates[key]) t[key] = updates[key]
  const heading = words[page]?.title || detail?.title || directory?.heading || c[page+'Title'] || t[page+'Title']
  const desc = page === 'home' ? copy.pitch : words[page]?.intro || detail?.intro ||
    updates[page+'Intro'] || directory?.description || c[page+'Intro'] || t[page+'Intro']
  const topic = ['services','quote','pricing','process','faq','contact','lab','studio','work'].includes(page)
  const label = searchTitles[lang]?.[page] ||
    (topic ? heading + ' · ' + (page === 'studio' ? t.web : copy['web-design'].title) : heading)
  t.homeTitle = `Kita Fold · Eric — ${copy.home}`
  t.intro = copy.pitch
  const title = page === 'home' ? t.homeTitle : label + ' — KitaFold'
  return { title, desc:searchSummary(lang,page,config) || desc, detail, pitch:copy.pitch }
}

export const serviceLinks = ({lang,link,arrow,scope}, except) =>
  `<div class="specialty-links">${Object.keys(specialties).filter(key=>key!==except).map(key=>
    `<a class="under" href="${link(key)}">${icon(specialties[key].demo === 'business' ? 'web' : specialties[key].demo)}${serviceCopy[lang][key].title}${arrow()}</a>`).join('')}
    <a class="under" href="${link('pricing')}#website-care">${icon('monthly')}${scope.w.care}${arrow()}</a>
    <a class="under" href="${link('pricing')}#customer-support">${icon('motionSupport')}${scope.w.support}${arrow()}</a></div>`

export function servicePage(tools, page, detail, words, price, marketNote) {
  const {link,arrow,t} = tools
  const {demo,items} = specialties[page]
  const crumb = `<div class="wrap service-path"><a href="${link('home')}">${t.home}</a> / <a href="${link('services')}">${t.services}</a> / ${detail.title}</div>`
  const choices = items.map(key => `<article class="row">
    <div><h3 id="service-${key}">${t[key]}</h3>${tools.scope.render(key) || `<small>${t[key+'D']}</small>`}</div>
    ${price(key)}
    <div class="offer-actions">${tools.share(key)}<a class="round" href="${link('quote')}?add=${key}" aria-label="${t.quote} · ${t[key]}">${arrow()}</a></div>
    </article>`).join('')
  return `${crumb}<section class="wrap specialty">
    <div class="service-lead"><h1>${detail.title}</h1><p>${detail.intro}</p>
    <div class="journey-links"><a class="pill lime" href="${link('consultation')}">${words.consultation.title}${arrow()}</a>
      <a class="under" href="${link('lab')}#demo-${demo}">${t.view} ${arrow()}</a></div></div>
    <div class="service-advice dark"><span>Eric / KitaFold</span><p>${detail.advice}</p></div>
    ${buyingGuide(tools, page, price)}
    <div class="service-rates"><h2>${t.pricingTitle}</h2>${marketNote}${choices}
    <div class="journey-links"><a class="under" href="${link('pricing')}">${t.pricingTitle} ${arrow()}</a>
    <a class="under" href="${link('meeting')}">${words.meeting.title} ${arrow()}</a></div>
    ${serviceLinks(tools,page)}</div></section>`
}

const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const locales = { en:'en_MY','zh-Hans':'zh_CN','zh-HK':'zh_HK','zh-TW':'zh_TW',ms:'ms_MY',ja:'ja_JP',ko:'ko_KR',id:'id_ID',vi:'vi_VN',th:'th_TH',km:'km_KH',es:'es_ES',fr:'fr_FR',de:'de_DE','pt-BR':'pt_BR' }
export function searchMetadata({url,page,lang,title,desc,domain,canonical,offers,t,detail,demo,local,sector}) {
  const useLogo = !!sector || !!local || ['home','studio','contact','consultation','meeting','pricing','offer'].includes(page)
  const image = domain + 'assets/' + (useLogo ? 'kitafold-share.png' : 'fold-0.webp')
  const author = { '@type':'Person', '@id':domain+'#eric',name:'Eric',url:canonical(lang,'studio'),
    image:domain+'assets/eric.webp',jobTitle:t.role,brand:{'@type':'Brand',name:'KitaFold',url:domain} }
  const schema = {
    '@context':'https://schema.org', '@id':url+'#page',
    '@type': page==='work'?'CollectionPage':page==='studio'?'AboutPage':page==='contact'?'ContactPage':'WebPage',
    name:title,inLanguage:lang,url,description:desc,image,author,
    isPartOf:{'@type':'WebSite','@id':domain+'#website',name:'KitaFold',url:domain,publisher:{'@id':author['@id']}},
  }
  if (offers.length) schema.mainEntity = { '@type':'OfferCatalog',name:t.pricingTitle,itemListElement:offers }
  if (detail) {
    schema.about={'@type':'Service',name:detail.title,description:desc,provider:{'@id':author['@id']},areaServed:'Worldwide',url}
    schema.breadcrumb={'@type':'BreadcrumbList', itemListElement:[
      [t.home, canonical(lang,'home')],[t.services,canonical(lang,'services')],[detail.title,url]
    ].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
  }
  if (sector) {
    if (sector.items.length) schema.about={'@type':'Service',name:sector.title,description:desc,url,
      provider:{'@id':author['@id']},areaServed:['Malaysia','Singapore'].map(name=>({'@type':'Country',name}))}
    const trail = [[t.home,canonical(lang,'home')],[t.services,canonical(lang,'services')],[sector.title,url]]
    schema.breadcrumb={'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
  }
  if (local) {
    const country = {'@type':'Country',name:local.country}
    const trail = [[t.home,canonical(lang,'home')],[t.services,canonical(lang,'services')],
      [local.hubTitle,canonical(lang,local.hub)]]
    if (local.article) {
      trail.push([local.title,url])
      Object.assign(schema, {'@type':'Article',headline:local.title,mainEntityOfPage:url,
        datePublished:local.published,dateModified:local.published,spatialCoverage:country})
    } else {
      schema.about = {'@type':'Service',name:local.title,description:desc,url,
        provider:{'@id':author['@id']},areaServed:country}
    }
    schema.breadcrumb = {'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],i)=>
      ({'@type':'ListItem',position:i+1,name,item}))}
  }
  const tags = [
    ['name','description',desc],
    ['name','robots',demo?'noindex,nofollow':page==='offer'?'noindex,follow':'max-image-preview:large'],
    ['property','og:site_name','KitaFold'], ['property','og:locale',local ? lang.split('-')[0]+'_'+local.code : locales[lang]],
    ['property','og:title',title], ['property','og:description',desc],
    ['property','og:type',local?.article ? 'article' : 'website'], ['property','og:url',url], ['property','og:image',image],
    ...(useLogo ? [
      ['property','og:image:type','image/png'], ['property','og:image:alt','KitaFold'],
      ['property','og:image:width','1200'], ['property','og:image:height','1200'],
      ['name','twitter:image:alt','KitaFold'],
    ] : []),
    ['name','twitter:card','summary_large_image'], ['name','twitter:title',title],
    ['name','twitter:description',desc], ['name','twitter:image',image],
  ]
  if(!demo && page==='home' && lang==='en') {
    for(const [key,env] of [['google-site-verification','KITAFOLD_GOOGLE_VERIFICATION'],['msvalidate.01','KITAFOLD_BING_VERIFICATION']]){
      const token = process.env[env]?.trim()
      if (token && /^[a-zA-Z0-9_-]{8,180}$/.test(token)) tags.push(['name',key,token])
    }
  }
  return `<title>${escape(title)}</title>
 ${tags.map(([attr,key,value])=>`<meta ${attr}="${key}" content="${escape(value)}">`).join('\n ')}
 <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`
}
