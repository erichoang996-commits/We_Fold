import { kitaGo, kitaGoLabels } from './kita-go.mjs'

// Keep the supplied order, including the original query strings and fragment.
const directory = [
  [
    '01-rs-antique.webp',
    800,
    'RS ANTIQUE',
    'https://fnfmobilitymy-boop.github.io/RS-/?v=d391bc6',
    'business',
  ],
  [
    '02-hustle-barber.webp',
    833,
    'THE HUSTLE BARBER CLUB',
    'https://fnfmobilitymy-boop.github.io/barber/#home',
    'lifestyle',
    true,
  ],
  ['03-saloon.webp', 833, 'SALOON', 'https://fnfmobilitymy-boop.github.io/saloon/', 'lifestyle', true],
  [
    '04-kenny-store.webp',
    833,
    'KENNY STORE',
    'https://fnfmobilitymy-boop.github.io/hangover/?v=airflow-lite-3',
    'retail',
    true,
  ],
  [
    '05-property-agent.webp',
    833,
    'ALYSSA LIM',
    'https://fnfmobilitymy-boop.github.io/property/',
    'business',
    true,
  ],
  [
    '06-global-mars.webp',
    833,
    'GLOBAL MARS',
    'https://fnfmobilitymy-boop.github.io/Awishfurniture/?v=75362c2',
    'retail',
    true,
  ],
  ['07-travthru.webp', 845, 'TRAVTHRU', 'https://travthru.com/', 'travel'],
  [
    '08-wukong.webp',
    750,
    'WUKONG',
    'https://fnfmobilitymy-boop.github.io/nftproject_wukong/',
    'lifestyle',
    true,
  ],
  ['09-kenny-kitchen.webp', 750, 'KENNY KITCHEN', 'https://kennykitchendemo.cfd/', 'food', true],
  ['10-bloomthis.webp', 898, 'BloomThis', 'https://bloomthis.co', 'retail'],
  ['12-flower-empire.webp', 866, 'Flower Empire', 'https://flowerempire.sg/', 'retail'],
  [
    '13-infinity-asia.webp',
    640,
    'Infinity Asia Travel & Tours',
    'https://infinityasiatraveltours.biz',
    'travel',
  ],
  ['15-james-clear.webp', 634, 'James Clear', 'https://jamesclear.com', 'lifestyle'],
  ['16-pgh.webp', 643, 'PGH', 'https://www.pgh.my', 'lifestyle'],
  ['17-alpro-pharmacy.webp', 635, 'Alpro Pharmacy', 'https://alpropharmacy.com.my', 'health'],
  [
    '18-legendary-car-rental.webp',
    623,
    'Legendary Car Rental',
    'https://legendarycarrental.com/',
    'travel',
  ],
  ['19-prestige-global.webp', 638, 'Prestige Global', 'https://prestige-global.com', 'business'],
  ['20-tnt-design.webp', 603, 'TNT Design', 'https://www.tntdesign.com.my/', 'business'],
  [
    '21-restoran-green-view.webp',
    629,
    'Restoran Green View',
    'https://www.restorangreenview.com/',
    'food',
  ],
  ['22-hamburger-america.webp', 638, 'Hamburger America', 'https://www.hamburgeramerica.com/', 'food'],
  ['23-prince-court.webp', 633, 'Prince Court', 'https://princecourt.com/', 'health'],
  ['24-london-medical.webp', 651, 'London Medical', 'https://londonmedical.co.uk/', 'health'],
].map(([cover, height, name, url, category, demo = false]) => ({
  cover,
  height,
  name,
  url,
  category,
  kind: demo ? 'demo' : 'reference',
}))

export const portfolio = [...directory, ...kitaGo].map((entry, index) => ({
  ...entry,
  number: String(index + 1).padStart(2, '0'),
}))

// The first print comes from the same list as the wall and the catalogue.
export const openingPrint = portfolio[3]

// Keep the directory separate from the interactive examples and from client credits.
const wording = {
  en: 'Website portfolio & demos|Explore website references by industry or try four interactive demos here. External sites open in a new tab.|Search by name or website|No matches|Show all|Retail|Lifestyle|Business|Travel & transport|Dining|Healthcare|Reference site',
  'zh-Hans':
    '网站作品集|按行业找设计灵感，点击封面查看项目介绍或访问原站。也可以在这里试用购物袋，预览搜索结果。|搜索名称或网址|没有匹配的网站|显示全部|零售电商|生活与创意|企业服务|旅游交通|餐饮|医疗健康|网站参考',
  'zh-HK':
    '網頁設計作品集|按行業瀏覽網站參考，或試用四個互動示範。外部網站會在新分頁開啟。|搜尋名稱或網址|找不到相符網站|顯示全部|零售電商|生活與創意|企業服務|旅遊交通|餐飲|醫療健康|網站參考',
  'zh-TW':
    '網站作品集|依產業瀏覽網站參考，或試用四個互動範例。外部網站會在新分頁開啟。|搜尋名稱或網址|找不到相符網站|顯示全部|零售電商|生活與創意|企業服務|旅遊交通|餐飲|醫療健康|網站參考',
  ms: 'Portfolio web dan demo|Lihat rujukan laman mengikut industri dan cuba empat demo interaktif. Laman luar dibuka dalam tab baharu.|Cari nama atau laman|Tiada padanan|Tunjukkan semua|Runcit|Gaya hidup|Perniagaan|Pelancongan dan pengangkutan|Restoran|Kesihatan|Rujukan',
  ja: 'ウェブサイト集とデモ|業種別の参考サイトを探して、4つのデモを体験できます。外部サイトは新しいタブで開きます。|名前またはURLで検索|該当するサイトはありません|すべて表示|小売・通販|ライフスタイル|ビジネス|旅行・交通|飲食|医療|参考サイト',
  ko: '웹 포트폴리오와 데모|업종별 참고 사이트를 둘러보고 네 가지 데모를 체험하세요. 외부 사이트는 새 탭에서 열립니다.|이름 또는 주소 검색|검색 결과가 없습니다|모두 보기|쇼핑|라이프스타일|비즈니스|여행 및 교통|음식점|의료|참고 사이트',
  id: 'Portofolio web dan demo|Jelajahi referensi situs per industri dan coba empat demo interaktif. Situs eksternal dibuka di tab baru.|Cari nama atau situs|Tidak ada hasil|Tampilkan semua|Ritel|Gaya hidup|Bisnis|Wisata dan transportasi|Restoran|Kesehatan|Referensi',
  vi: 'Bộ sưu tập web và demo|Xem các trang tham khảo theo ngành và thử bốn bản demo tương tác. Trang bên ngoài mở trong thẻ mới.|Tìm tên hoặc địa chỉ web|Không có kết quả|Hiển thị tất cả|Bán lẻ|Phong cách sống|Doanh nghiệp|Du lịch và vận tải|Ẩm thực|Y tế|Tham khảo',
  th: 'ผลงานเว็บไซต์และเดโม|ดูเว็บไซต์อ้างอิงตามธุรกิจและลองเดโมแบบโต้ตอบ 4 แบบ ลิงก์ภายนอกจะเปิดในแท็บใหม่|ค้นหาชื่อหรือเว็บไซต์|ไม่พบผลลัพธ์|แสดงทั้งหมด|ค้าปลีก|ไลฟ์สไตล์|ธุรกิจ|ท่องเที่ยวและขนส่ง|ร้านอาหาร|สุขภาพ|เว็บอ้างอิง',
  km: 'បណ្ដុំគេហទំព័រ និងការសាកល្បង|មើលគេហទំព័រយោងតាមវិស័យ ហើយសាកល្បងគំរូអន្តរកម្មចំនួន ៤។ តំណខាងក្រៅបើកក្នុងផ្ទាំងថ្មី។|ស្វែងរកឈ្មោះ ឬគេហទំព័រ|គ្មានលទ្ធផល|បង្ហាញទាំងអស់|លក់រាយ|របៀបរស់នៅ|អាជីវកម្ម|ទេសចរណ៍ និងដឹកជញ្ជូន|ភោជនីយដ្ឋាន|សុខភាព|គេហទំព័រយោង',
  es: 'Portafolio web y demos|Explora referencias por sector y prueba cuatro demos interactivas. Los sitios externos se abren en una pestaña nueva.|Buscar nombre o sitio|Sin resultados|Mostrar todo|Comercio|Estilo de vida|Empresas|Viajes y transporte|Restauración|Salud|Referencia',
  fr: 'Portfolio web et démos|Parcourez les sites de référence par secteur et essayez quatre démos interactives. Les liens externes s’ouvrent dans un nouvel onglet.|Rechercher un nom ou un site|Aucun résultat|Tout afficher|Commerce|Art de vivre|Entreprises|Voyages et transports|Restauration|Santé|Référence',
  de: 'Webportfolio und Demos|Entdecke Beispiele nach Branche und probiere vier interaktive Demos aus. Externe Websites öffnen sich in einem neuen Tab.|Name oder Website suchen|Keine Treffer|Alle anzeigen|Handel|Lifestyle|Unternehmen|Reisen und Verkehr|Gastronomie|Gesundheit|Inspiration',
  'pt-BR':
    'Portfólio web e demos|Veja referências por setor e experimente quatro demos interativas. Os sites externos abrem em uma nova aba.|Buscar nome ou site|Nenhum resultado|Mostrar tudo|Varejo|Estilo de vida|Empresas|Turismo e transporte|Restaurantes|Saúde|Referência',
}
const galleryControls = {
  en: ['Catalogue', 'Replay', 'Tap again to visit'],
  'zh-Hans': ['作品目录', '重新播放', '再点一次打开网站'],
  'zh-HK': ['作品目錄', '重新播放', '再按一下開啟網站'],
  'zh-TW': ['作品目錄', '重新播放', '再點一下開啟網站'],
  ms: ['Katalog', 'Ulang tayang', 'Ketik lagi untuk melawat'],
  ja: ['一覧', '再生し直す', 'もう一度タップして開く'],
  ko: ['목록', '다시 재생', '다시 탭하여 방문'],
  id: ['Katalog', 'Putar ulang', 'Ketuk lagi untuk membuka'],
  vi: ['Danh mục', 'Phát lại', 'Chạm lần nữa để mở'],
  th: ['แค็ตตาล็อก', 'เล่นซ้ำ', 'แตะอีกครั้งเพื่อเปิด'],
  km: ['បញ្ជី', 'ចាក់ឡើងវិញ', 'ចុចម្ដងទៀតដើម្បីបើក'],
  es: ['Catálogo', 'Repetir', 'Toca de nuevo para abrir'],
  fr: ['Catalogue', 'Rejouer', 'Touchez à nouveau pour ouvrir'],
  de: ['Katalog', 'Wiederholen', 'Zum Öffnen erneut tippen'],
  'pt-BR': ['Catálogo', 'Repetir', 'Toque de novo para abrir'],
}
const sectors = ['retail', 'lifestyle', 'business', 'travel', 'food', 'health']
const fields = [
  'heading',
  'description',
  'search',
  'empty',
  'reset',
  ...sectors,
  'reference',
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
      const badge = work ? (preview ? project.preview : project.open) : labels.reference
      const target = preview ? 'target="_self" aria-haspopup="dialog"' : 'rel="noopener noreferrer" target="_blank"'
      return `
    <li class="website" data-category="${category}" data-kind="${kind}"${screen ? ` data-screen="${shape}"` : ''}${work ? ` id="kita-go-${role}"` : ''}>
      <a href="${escapeText(url)}" ${target}>
        <span ${role === 'owner' ? 'id="kita-go" ' : ''}class="website-cover${cover === '01-rs-antique.webp' ? ' logo-cover' : ''}">
          <img src="${root}assets/portfolio/${cover}" srcset="${root}assets/thumbs/${cover} 1x" alt="${screen ? title : ''}" width="${width}" height="${height}" loading="lazy" decoding="async">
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
  const demos = directory.filter((entry) => entry.kind === 'demo').length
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
        ${group('reference', labels.reference, directory.length - demos)}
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
        <div><p>${escapeText(labels.description)}</p><p class="credits">${d.credit} <span class="cover-note">Kita GO · ${escapeText(project.illustration)}</span></p><a href="#projects" class="under">${t.tryDemos} ${arrow('down')}</a>
        <a class="under" href="${link('studio')}#kitafold">${d.caseTitle} ${arrow()}</a></div>
      </div>
      <div class="work-toolbar">
        <div class="sectors" role="group" aria-label="${t.work}">
          ${button('all', t.all)}${button('kitago', 'Kita GO')}${button('demo', 'DEMO')}${button('reference', labels.reference)}${sectors.map((k) => button(k, escapeText(labels[k]))).join('')}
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
