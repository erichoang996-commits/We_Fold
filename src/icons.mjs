// Build-time, 24-unit line drawings. Keep the visible, translated label as the
// accessible name. No icon font, client-side loader or external sprite.
const paths = {
  share: 'M8 11 16 6M8 13l8 5M5.5 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM18.5 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM18.5 22a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z',
  work: 'M3 4h7v8H3zM14 4h7v4h-7zM3 16h7v4H3zM14 12h7v8h-7z',
  services: 'm12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  lab: 'M8 3V1m-4 3L2.5 2.5M3 8H1m6-1 14 5.5-6 2.5-2.5 6Z',
  pricing: 'M3 3h9l9.5 9.5-9 9L3 12zM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  studio: 'M16.5 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1',
  process: 'M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm0 0h9.5a3.5 3.5 0 1 1 0 7h-11a3.5 3.5 0 0 0 0 7H21m-3-3 3 3-3 3',
  faq: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4.5 2.6C12.4 12.2 12 13 12 14m0 3h.01',
  contact: 'M4 4h16a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 20 17H9l-6.5 4V5.5A1.5 1.5 0 0 1 4 4Zm3 5h10M7 12.5h6',
  mail: 'M2 5h20v14H2zM2 5l10 8L22 5',
  quote: 'M5 2h14v20H5zM8.5 6h7M9 11h.1m2.9 0h.1m2.9 0h.1M9 14.5h.1m2.9 0h.1m2.9 0V18M9 18h3',
  compare: 'M3 4h18v16H3zM12 4v16M6 9h3m-3 4h2m7-4h3m-3 4h2m-2 3h3',
  web: 'M2 4h20v16H2zM2 9h20m-13 0v11M5.5 6.5h.1m3 0h.1',
  shop: 'M4 7h16l1.5 14h-19ZM8 10V6a4 4 0 0 1 8 0v4',
  landing: 'M3 9h5l12-5v14L8 14H3zM8 9v5m-3 0 2 7h4l-2-6',
  seo: 'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16.25 16.25 22 22M7 12v-1m3.5 1V9m3.5 3V7',
  motionWeb: 'M7 3l14 9-14 9zM3 7v10',
  webSystems: 'M12 3 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 5l9 5',
  addons: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zm11 3.5h7m-3.5-3.5v7',
  animationOptions: 'M2 12 12 2l10 10-10 10zM8 12h8m-3-3 3 3-3 3',
  monthly: 'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4m-8 8 3 3 5-5',
  motionSupport: 'M3 13v-1a9 9 0 0 1 18 0v5a4 4 0 0 1-4 4h-4M3 12h4v6H5a2 2 0 0 1-2-2Zm18 0h-4v6h3',
  copy: 'M8 8h13v13H8zM4 16H3V3h13v1',
  pdf: 'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',
  print: 'M6 8V3h12v5M6 17H2V8h20v9h-4m-12-3h12v7H6zm12-3h.1',
  save: 'M6 3h12v18l-6-4-6 4z',
  history: 'M3 4v5h5M3 9a9 9 0 1 1 .5 7M12 7v5l4 2',
}

const whatsapp = `<path d="M3.5 17A9.8 9.8 0 1 1 7 20.5L2 22z"/>
  <path stroke="none" fill="currentColor" d="M7.4 6.9c.4-.4.9-.4 1.4-.4.4 0 .7.1.9.6l1.1 2.5c.2.5-.1.8-.5 1.3l-.6.7a8.3 8.3 0 0 0 4.1 3.5l1-1.3c.3-.4.6-.4 1-.2l2.4 1.2c.3.1.4.4.3.9-.2 1.6-1.9 2.6-3.4 2.3-4.7-.9-8.7-5.4-8.7-8.5 0-1 .3-1.9 1-2.6Z"/>`

export function icon(name) {
  if (name !== 'whatsapp' && !Object.hasOwn(paths, name)) throw Error('Unknown icon: ' + name)
  const art = name === 'whatsapp' ? whatsapp : `<path d="${paths[name]}"/>`
  return `<svg class="kf-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="24" height="24">${art}</svg>`
}
