import { kitaGo, kitaGoLabels } from './kita-go.mjs'

// The seven website demos and four Kita GO screens are the approved work set.
// Keep the filename stable for previously shared quote links.
const directory = [
  ['02-hustle-barber.webp', 833, 'THE HUSTLE BARBER CLUB', 'https://fnfmobilitymy-boop.github.io/barber/#home', 'lifestyle'],
  ['03-saloon.webp', 833, 'SALOON', 'https://fnfmobilitymy-boop.github.io/saloon/', 'lifestyle'],
  ['04-kenny-store.webp', 833, 'KENNY STORE', 'https://fnfmobilitymy-boop.github.io/hangover/?v=airflow-lite-3', 'retail'],
  ['05-property-agent.webp', 833, 'ALYSSA LIM', 'https://fnfmobilitymy-boop.github.io/property/', 'business'],
  ['06-global-mars.webp', 833, 'GLOBAL MARS', 'https://fnfmobilitymy-boop.github.io/Awishfurniture/?v=75362c2', 'retail'],
  ['08-wukong.webp', 750, 'WUKONG', 'https://fnfmobilitymy-boop.github.io/nftproject_wukong/', 'lifestyle'],
  ['09-kenny-kitchen.webp', 750, 'KENNY KITCHEN', 'https://kennykitchendemo.cfd/', 'food'],
].map(([cover, height, name, url, category]) => ({ cover, height, name, url, category, kind: 'demo' }))

export const portfolio = [...directory, ...kitaGo].map((entry, index) => ({
  ...entry,
  number: String(index + 1).padStart(2, '0'),
}))

// The first print comes from the same list as the wall and the catalogue.
export const openingPrint = portfolio.find(entry => entry.cover === '04-kenny-store.webp')

// Keep examples labelled separately from the four original product screens.
const wording = {
  'en': "Website portfolio & demos|Explore seven demo websites I designed and four original Kita GO screens for owners, drivers, merchants and customers.|Search by name or website|No matches|Show all|Retail|Lifestyle|Business|Dining",
  'zh-Hans': "网站作品集|查看我设计的 7 个演示网站，以及 Kita GO 的老板端、司机端、商家入驻和顾客端原始界面。|搜索名称或网址|没有匹配的网站|显示全部|零售电商|生活与创意|企业服务|餐饮",
  'zh-HK': "網頁設計作品集|瀏覽我設計的 7 個示範網站，以及 Kita GO 的老闆端、司機端、商戶登記和顧客端原始畫面。|搜尋名稱或網址|找不到相符網站|顯示全部|零售電商|生活與創意|企業服務|餐飲",
  'zh-TW': "網站作品集|瀏覽我設計的 7 個示範網站，以及 Kita GO 的業主、司機、商家註冊和顧客端原始畫面。|搜尋名稱或網址|找不到相符網站|顯示全部|零售電商|生活與創意|企業服務|餐飲",
  'ms': "Portfolio web dan demo|Terokai tujuh laman demo rekaan saya dan empat paparan asal Kita GO untuk pemilik, pemandu, peniaga dan pelanggan.|Cari nama atau laman|Tiada padanan|Tunjukkan semua|Runcit|Gaya hidup|Perniagaan|Restoran",
  'ja': "ウェブサイト集とデモ|私がデザインした7つのデモサイトと、オーナー・ドライバー・加盟店・利用者向けのKita GOの実際の4画面をご覧ください。|名前またはURLで検索|該当するサイトはありません|すべて表示|小売・通販|ライフスタイル|ビジネス|飲食",
  'ko': "웹 포트폴리오와 데모|제가 디자인한 데모 사이트 7개와 운영자, 기사, 가맹점, 고객을 위한 Kita GO의 실제 화면 4개를 살펴보세요.|이름 또는 주소 검색|검색 결과가 없습니다|모두 보기|쇼핑|라이프스타일|비즈니스|음식점",
  'id': "Portofolio web dan demo|Lihat tujuh situs demo rancangan saya dan empat tampilan asli Kita GO untuk pemilik, pengemudi, mitra usaha, dan pelanggan.|Cari nama atau situs|Tidak ada hasil|Tampilkan semua|Ritel|Gaya hidup|Bisnis|Restoran",
  'vi': "Bộ sưu tập web và demo|Xem 7 website mẫu tôi thiết kế và 4 giao diện thực tế của Kita GO dành cho chủ doanh nghiệp, tài xế, đối tác và khách hàng.|Tìm tên hoặc địa chỉ web|Không có kết quả|Hiển thị tất cả|Bán lẻ|Phong cách sống|Doanh nghiệp|Ẩm thực",
  'th': "ผลงานเว็บไซต์และเดโม|ชมเว็บไซต์ตัวอย่าง 7 เว็บที่ผมออกแบบ และหน้าจอจริงของ Kita GO สำหรับเจ้าของ คนขับ ร้านค้า และลูกค้า|ค้นหาชื่อหรือเว็บไซต์|ไม่พบผลลัพธ์|แสดงทั้งหมด|ค้าปลีก|ไลฟ์สไตล์|ธุรกิจ|ร้านอาหาร",
  'km': "បណ្ដុំគេហទំព័រ និងការសាកល្បង|មើលគេហទំព័រគំរូ ៧ ដែលខ្ញុំបានរចនា និងអេក្រង់ពិតរបស់ Kita GO ចំនួន ៤ សម្រាប់ម្ចាស់ អ្នកបើកបរ អាជីវករ និងអតិថិជន។|ស្វែងរកឈ្មោះ ឬគេហទំព័រ|គ្មានលទ្ធផល|បង្ហាញទាំងអស់|លក់រាយ|របៀបរស់នៅ|អាជីវកម្ម|ភោជនីយដ្ឋាន",
  'es': "Portafolio web y demos|Explora siete sitios de demostración que diseñé y cuatro pantallas reales de Kita GO para propietarios, conductores, comercios y clientes.|Buscar nombre o sitio|Sin resultados|Mostrar todo|Comercio|Estilo de vida|Empresas|Restauración",
  'fr': "Portfolio web et démos|Découvrez mes sept sites de démonstration et quatre écrans réels de Kita GO pour les propriétaires, les chauffeurs, les commerçants et les clients.|Rechercher un nom ou un site|Aucun résultat|Tout afficher|Commerce|Art de vivre|Entreprises|Restauration",
  'de': "Webportfolio und Demos|Entdecke sieben von mir gestaltete Demo-Websites und vier echte Kita GO-Ansichten für Betreiber, Fahrer, Händler und Kunden.|Name oder Website suchen|Keine Treffer|Alle anzeigen|Handel|Lifestyle|Unternehmen|Gastronomie",
  'pt-BR': "Portfólio web e demos|Conheça sete sites de demonstração que criei e quatro telas reais do Kita GO para proprietários, motoristas, lojistas e clientes.|Buscar nome ou site|Nenhum resultado|Mostrar tudo|Varejo|Estilo de vida|Empresas|Restaurantes",
}
const galleryControls = {
  en: ['Catalogue', 'Replay', 'Tap again to open'],
  'zh-Hans': ['作品目录', '重新播放', '再点一次打开'],
  'zh-HK': ['作品目錄', '重新播放', '再按一下開啟'],
  'zh-TW': ['作品目錄', '重新播放', '再點一下開啟'],
  ms: ['Katalog', 'Ulang tayang', 'Ketik lagi untuk membuka'],
  ja: ['一覧', '再生し直す', 'もう一度タップして開く'],
  ko: ['목록', '다시 재생', '다시 탭하여 열기'],
  id: ['Katalog', 'Putar ulang', 'Ketuk lagi untuk membuka'],
  vi: ['Danh mục', 'Phát lại', 'Chạm lần nữa để mở'],
  th: ['แค็ตตาล็อก', 'เล่นซ้ำ', 'แตะอีกครั้งเพื่อเปิด'],
  km: ['បញ្ជី', 'ចាក់ឡើងវិញ', 'ចុចម្ដងទៀតដើម្បីបើក'],
  es: ['Catálogo', 'Repetir', 'Toca de nuevo para abrir'],
  fr: ['Catalogue', 'Rejouer', 'Touchez à nouveau pour ouvrir'],
  de: ['Katalog', 'Wiederholen', 'Zum Öffnen erneut tippen'],
  'pt-BR': ['Catálogo', 'Repetir', 'Toque de novo para abrir'],
}
const sectors = ['retail', 'lifestyle', 'business', 'food']
const fields = [
  'heading',
  'description',
  'search',
  'empty',
  'reset',
  ...sectors,
  'catalogue',
  'replay',
  'visit',
]
export function portfolioLabels(lang) {
  const values = [...wording[lang].split('|'), ...galleryControls[lang]]
  if (values.length !== fields.length) throw Error('Incomplete portfolio translation ' + lang)
  return { ...Object.fromEntries(fields.map((field, i) => [field, values[i]])), project: kitaGoLabels(lang) }
}

function escapeText(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export function portfolioSection({ labels, t, arrow, root, d, link }) {
  const button = (id, name) =>
    `<button type="button" aria-controls="website-list" data-sector="${id}" aria-pressed="${id === 'all'}">${name}</button>`
  const { project } = labels
  const entries = portfolio
    .map(({ cover, width = 1200, height, name, url, category, number, kind, role, screen }) => {
      const work = project[role]
      const shape = width > height ? 'wide' : 'portrait'
      const title = escapeText(work?.title ?? name)
      const preview = url.startsWith('#')
      const badge = preview ? project.preview : project.open
      const target = preview ? 'target="_self" aria-haspopup="dialog"' : 'rel="noopener noreferrer" target="_blank"'
      return `
    <li class="website" data-category="${category}" data-kind="${kind}"${screen ? ` data-screen="${shape}"` : ''} id="${work ? `kita-go-${role}` : cover.slice(0, -5)}">
      <a href="${escapeText(url)}" ${target}>
        <span ${role === 'owner' ? 'id="kita-go" ' : ''}class="website-cover">
          <img src="${root}assets/portfolio/${cover}" srcset="${root}assets/thumbs/${cover} 1x" alt="${title}" width="${width}" height="${height}" loading="lazy" decoding="async">
        </span>
        <span class="website-info">
          <span class="website-meta"><span class="website-no">${number}</span>
            ${kind === 'demo' ? '<small lang="en">DEMO</small>' : `<small>${escapeText(badge)}</small>`}
            <span>${escapeText(work ? project.type : labels[category])}</span>
          </span>
          <bdi>${title}</bdi>
          ${work ? `<span class="website-desc">${escapeText(work.body)}</span>` : ''}
          ${arrow()}
        </span>
      </a>
      ${screen && !preview ? `<button class="view-screen" type="button" aria-haspopup="dialog" aria-label="${project.preview} · ${title}">${project.preview}</button>` : ''}
      <a class="use-style" href="${link('quote')}?ref=${cover.replace('.webp', '')}" aria-label="${d.useStyle} · ${title}">${d.useStyle} ${arrow()}</a>
    </li>`
    })
    .join('')
  const demos = directory.length
  const group = (id, label, n) =>
    `<button type="button" data-wall-filter="${id}" aria-pressed="${id === 'all'}" aria-controls="wall-stage website-list">${label}<sup>${n}</sup></button>`
  return `<section class="work-wall" aria-label="${t.work}">
    <div id="wall-stage" data-visit="${labels.visit}" data-opening="${openingPrint.number}">
      <a class="wall-piece opening-print" href="${escapeText(openingPrint.url)}" target="_blank" rel="noopener noreferrer" aria-label="${openingPrint.name}">
        <span class="wall-print"><img alt="" width="1200" height="${openingPrint.height}" fetchpriority="high" src="${root}assets/portfolio/${openingPrint.cover}" srcset="${root}assets/thumbs/${openingPrint.cover} 1x"></span>
      </a>
    </div>
    <div class="wall-bar">
      <a href="#portfolio" aria-label="${labels.catalogue}">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M1 1h6v6H1zm8 0h6v6H9zM1 9h6v6H1zm8 0h6v6H9z"/></svg>
        <span>${labels.catalogue}</span></a>
      <div role="group" aria-label="${t.work}">
        ${group('all', t.all, portfolio.length)}
        ${group('kitago', 'Kita GO', kitaGo.length)}
        ${group('demo', 'DEMO', demos)}
      </div>
      <button type="button" class="wall-replay" aria-label="${labels.replay}">
        <svg viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.6" aria-hidden="true"><path d="M2 2v6h6M2 8a8 8 0 1 1 1 7"/></svg>
        <span>${labels.replay}</span>
      </button>
    </div>
  </section>
  <section id="portfolio" aria-labelledby="portfolio-title" data-zoom="${escapeText(project.zoom || project.preview)}">
    <div class="wrap">
      <div class="intro work-head">
        <div><h1 id="portfolio-title">${escapeText(labels.heading)}</h1>
          <a href="#kita-go" class="under">Kita GO · ${escapeText(project.type)} ${arrow('down')}</a>
        </div>
        <div><p>${escapeText(labels.description)}</p><p class="credits"><span class="cover-note">Kita GO · ${escapeText(project.screenLabel)}</span></p><a href="${link('lab')}" class="under" data-lab>${t.tryDemos} ${arrow('down')}</a>
        <a class="under" href="${link('studio')}#kitafold">${d.caseTitle} ${arrow()}</a></div>
      </div>
      <div class="work-toolbar">
        <div class="sectors" role="group" aria-label="${t.work}">
          ${button('all', t.all)}${button('kitago', 'Kita GO')}${button('demo', 'DEMO')}${sectors.map((k) => button(k, escapeText(labels[k]))).join('')}
        </div>
        <div class="find-website">
          <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>
          <input type="search" placeholder="${labels.search}" aria-label="${labels.search}" autocomplete="off" spellcheck="false" aria-controls="website-list">
          <output aria-live="polite" aria-atomic="true"><b>${portfolio.length}</b> / ${portfolio.length}</output>
        </div>
      </div>
      <ol id="website-list">${entries}</ol>
      <div class="work-empty" hidden>
        <p role="status">${labels.empty}</p><button type="button" class="pill outline">${labels.reset}</button>
      </div>
    </div>
  </section>`
}
