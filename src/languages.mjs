import { locales } from './text.mjs'

// Display order, representative flag, short label, localized controls, extra search terms.
const menu = {
  en: ['us', 'EN', 'Language', 'Search language or region', 'No matches', 'English'],
  'zh-Hans': [
    'cn',
    '简中',
    '语言',
    '搜索语言或地区',
    '没有匹配的语言',
    '中文 普通话 简中 中国大陆 Mandarin Chinese',
  ],
  'zh-HK': [
    'hk',
    '香港',
    '語言',
    '搜尋語言或地區',
    '找不到相符語言',
    '繁体中文 繁中 港版 香港 Hong Kong Chinese',
  ],
  'zh-TW': [
    'tw',
    '台灣',
    '語言',
    '搜尋語言或地區',
    '找不到符合的語言',
    '繁体中文 繁中 台版 台灣 臺灣 台湾 Taiwan Chinese',
  ],
  ms: [
    'my',
    'MS',
    'Bahasa',
    'Cari bahasa atau wilayah',
    'Tiada hasil',
    '马来语 马来西亚 Bahasa Malaysia Malay',
  ],
  vi: [
    'vn',
    'VI',
    'Ngôn ngữ',
    'Tìm ngôn ngữ hoặc khu vực',
    'Không có kết quả',
    '越南 越南语 Việt Nam Vietnam Vietnamese',
  ],
  th: ['th', 'TH', 'ภาษา', 'ค้นหาภาษาหรือภูมิภาค', 'ไม่พบภาษา', '泰国 泰國 泰语 Thailand Thai'],
  km: [
    'kh',
    'KM',
    'ភាសា',
    'ស្វែងរកភាសា ឬតំបន់',
    'រកមិនឃើញ',
    '柬埔寨 高棉语 高棉語 កម្ពុជា Cambodia Cambodian Khmer',
  ],
  id: [
    'id',
    'ID',
    'Bahasa',
    'Cari bahasa atau wilayah',
    'Tidak ada hasil',
    '印尼 印度尼西亚 Indonesian',
  ],
  ja: ['jp', 'JA', '言語', '言語や地域を検索', '一致する言語がありません', '日本 日语 Japanese'],
  ko: ['kr', 'KO', '언어', '언어 또는 지역 검색', '일치하는 언어 없음', '韩国 韓国 韓語 韩语 Korean'],
  es: ['es', 'ES', 'Idioma', 'Buscar idioma o región', 'Sin resultados', '西班牙 西班牙语 西语 Spanish'],
  fr: ['fr', 'FR', 'Langue', 'Langue ou région', 'Aucun résultat', '法国 法语 French'],
  de: ['de', 'DE', 'Sprache', 'Sprache oder Region', 'Keine Treffer', '德国 德语 German'],
  'pt-BR': [
    'br',
    'PT',
    'Idioma',
    'Idioma ou região',
    'Sem resultados',
    '葡语 葡萄牙语 巴西 Portuguese Brazilian',
  ],
}

export function languageMenu(lang, root, link, englishPage, available) {
  const [current, code, title, search, empty] = menu[lang]
  const flag = (region, lazy = false) =>
    `<img class="flag" width="24" height="18" alt="" ${lazy ? 'loading="lazy"' : ''} src="${root}assets/flags/${region}.svg">`
  return `<details class="langs" data-page="${englishPage}">
    <summary aria-label="${code} · ${title} · ${locales[lang]}">${flag(current)}<b>${code}</b><i></i></summary>
    <div class="language-panel">
      <label><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input type="search" placeholder="${search}" aria-label="${search}" autocomplete="off" spellcheck="false"><output aria-live="polite"></output></label>
      <div class="language-scroll">
        <div class="native-languages">${Object.entries(menu)
          .filter(([key]) => !available || available.includes(key))
          .map(
            ([key, [region, , , , , keywords]]) =>
              `<a lang="${key}" hreflang="${key}" data-region="${region}" data-find="${keywords}" href="${link(key)}" ${key === lang ? 'aria-current="true"' : ''}>${flag(region, true)}<bdi>${locales[key]}</bdi>${key === lang ? '<span aria-hidden="true">✓</span>' : ''}</a>`,
          )
          .join('')}</div>
        <section class="more-languages" hidden><h3>Google Translate ↗</h3><div></div></section>
        <p role="status" hidden>${empty}</p>
      </div>
    </div>
  </details>`
}
