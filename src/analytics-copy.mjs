const measurementId = 'G-R8XEL5Q5TQ'

// Publish one real loader in the page head. Block measurement before executing vendor code.
export const googleTag = `<!-- KF analytics -->
  <script>
    window.dataLayer = window.dataLayer || []
    function gtag() { window.dataLayer.push(arguments) }
    window['ga-disable-${measurementId}'] = true
    gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    })
    gtag('set', { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
    gtag('js', new Date())
  </script>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NRD95GT2" referrerpolicy="no-referrer"
    onerror="this.dataset.failed='true'"></script>
  <!-- /KF analytics -->`

// Render just the current language. Use the same privacy notice in the panel and on /privacy/.
const words = {
  en: ['Analytics cookies', 'Allow', 'Decline',
    'May I use Google Analytics cookies to see which pages and services people explore, how they use the quote tool and when they contact me?',
    'Form details and WhatsApp messages are excluded. You can change your choice in the footer at any time.'],
  'zh-Hans': ['统计 Cookie 设置', '允许', '拒绝',
    '可以使用 Google Analytics 的 Cookie，了解访客浏览了哪些页面、选择了哪些服务，以及如何使用报价和联系功能吗？',
    '统计不包含表单内容和 WhatsApp 消息。你可以随时在页脚更改选择。'],
  'zh-HK': ['統計 Cookie 設定', '允許', '拒絕',
    '可以使用 Google Analytics 的 Cookie，了解訪客瀏覽了哪些頁面、選擇了哪些服務，以及如何使用報價和聯絡功能嗎？',
    '統計不包括表格內容和 WhatsApp 訊息。你可以隨時在頁尾更改選擇。'],
  'zh-TW': ['分析 Cookie 設定', '允許', '拒絕',
    '可以使用 Google Analytics 的 Cookie，了解訪客瀏覽了哪些頁面、選擇了哪些服務，以及如何使用報價和聯絡功能嗎？',
    '統計不包含表單內容和 WhatsApp 訊息。你可以隨時在頁尾變更選擇。'],
  ms: ['Kuki analitik', 'Benarkan', 'Tolak',
    'Bolehkah saya menggunakan kuki Google Analytics untuk memahami halaman dan perkhidmatan pilihan pengunjung serta cara mereka menggunakan alat sebut harga dan menghubungi saya?',
    'Kandungan borang dan mesej WhatsApp tidak disertakan. Anda boleh menukar pilihan pada bila-bila masa di bahagian bawah halaman.'],
  ja: ['解析用 Cookie の設定', '許可する', '拒否する',
    '閲覧されたページや選択されたサービス、見積もりやお問い合わせ機能の利用状況を把握するために、Google Analytics の Cookie を使用してもよろしいですか？',
    'フォームの内容や WhatsApp のメッセージは収集しません。設定はページ下部でいつでも変更できます。'],
  ko: ['분석 쿠키 설정', '허용', '거부',
    '방문자가 어떤 페이지와 서비스를 살펴보고 견적 및 문의 기능을 어떻게 사용하는지 파악하기 위해 Google Analytics 쿠키를 사용해도 될까요?',
    '입력한 양식 내용과 WhatsApp 메시지는 제외됩니다. 페이지 하단에서 언제든지 설정을 변경할 수 있습니다.'],
  id: ['Cookie analitik', 'Izinkan', 'Tolak',
    'Bolehkah saya menggunakan cookie Google Analytics untuk memahami halaman dan layanan yang diminati pengunjung serta cara mereka menggunakan fitur penawaran dan menghubungi saya?',
    'Isi formulir dan pesan WhatsApp tidak disertakan. Anda dapat mengubah pilihan kapan saja di bagian bawah halaman.'],
  vi: ['Cookie phân tích', 'Cho phép', 'Từ chối',
    'Tôi có thể dùng cookie của Google Analytics để biết khách xem trang nào, chọn dịch vụ nào, sử dụng công cụ báo giá và liên hệ với tôi ra sao không?',
    'Thống kê không bao gồm nội dung biểu mẫu hay tin nhắn WhatsApp. Bạn có thể đổi lựa chọn ở cuối trang bất cứ lúc nào.'],
  th: ['คุกกี้เพื่อการวิเคราะห์', 'อนุญาต', 'ปฏิเสธ',
    'ขอใช้คุกกี้ Google Analytics เพื่อดูว่าผู้เข้าชมสนใจหน้าและบริการใด ใช้เครื่องมือเสนอราคาและติดต่อฉันอย่างไรได้ไหม',
    'สถิติไม่รวมข้อมูลที่กรอกในแบบฟอร์มและข้อความ WhatsApp เปลี่ยนตัวเลือกได้ทุกเมื่อที่ท้ายหน้า'],
  km: ['ការកំណត់ខូគីវិភាគ', 'អនុញ្ញាត', 'បដិសេធ',
    'តើខ្ញុំអាចប្រើខូគី Google Analytics ដើម្បីដឹងថាអ្នកចូលមើលទំព័រណា ជ្រើសរើសសេវាកម្មអ្វី ប្រើឧបករណ៍គណនាតម្លៃ និងទាក់ទងខ្ញុំដោយរបៀបណា?',
    'ស្ថិតិមិនរួមបញ្ចូលព័ត៌មានក្នុងទម្រង់ និងសារ WhatsApp ទេ។ អ្នកអាចប្ដូរជម្រើសនៅខាងក្រោមទំព័របានគ្រប់ពេល។'],
  es: ['Cookies de análisis', 'Aceptar', 'Rechazar',
    '¿Puedo usar cookies de Google Analytics para saber qué páginas y servicios interesan a los visitantes, cómo calculan presupuestos y cómo me contactan?',
    'Se excluyen el contenido de los formularios y los mensajes de WhatsApp. Puedes cambiar tu elección al pie de la página en cualquier momento.'],
  fr: ['Cookies de mesure d’audience', 'Accepter', 'Refuser',
    'Puis-je utiliser les cookies de Google Analytics pour savoir quelles pages et quels services vous intéressent et comment vous utilisez le devis et les options de contact ?',
    'Le contenu des formulaires et des messages WhatsApp est exclu. Vous pouvez modifier votre choix à tout moment en bas de page.'],
  de: ['Analyse-Cookies', 'Zulassen', 'Ablehnen',
    'Darf ich mit Google Analytics und Cookies erfassen, welche Seiten und Leistungen Sie interessieren und wie Sie den Preisrechner und die Kontaktmöglichkeiten nutzen?',
    'Formularinhalte und WhatsApp-Nachrichten werden nicht erfasst. Sie können Ihre Auswahl jederzeit unten auf der Seite ändern.'],
  'pt-BR': ['Cookies de análise', 'Aceitar', 'Recusar',
    'Posso usar cookies do Google Analytics para entender quais páginas e serviços interessam aos visitantes e como eles usam o orçamento e entram em contato comigo?',
    'O conteúdo dos formulários e das mensagens do WhatsApp fica de fora. Você pode mudar sua escolha a qualquer momento no rodapé.'],
}
export function analyticsCopy(lang, privacyUrl, privacyTitle) {
  const [title, allow, decline, purpose, notice] = words[lang]
  return {
    settings: `<button type="button" id="analytics-settings" hidden aria-controls="analytics-choice" aria-expanded="false">${title}</button>`,
    privacy: `<div><h2>${title}</h2><p>${purpose} ${notice}</p></div>`,
    panel: `<section hidden id="analytics-choice" data-ga="${measurementId}" aria-label="${title}">
      <p>${purpose} <a href="${privacyUrl}">${privacyTitle}</a></p>
      <div><button type="button" data-choice="no">${decline}</button>
      <button type="button" data-choice="yes">${allow}</button></div>
    </section>`,
  }
}
