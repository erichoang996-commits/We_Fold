// Short, customer-facing strings shared by the home page, catalogue and quote flow.
const fields = [
  'pitch',
  'compare',
  'scope',
  'useStyle',
  'style',
  'credit',
  'caseTitle',
  'caseBody',
  'check',
]
const words = {
  en: [
    'I design and build websites with SEO so customers can find you and ask for a quote.',
    'Compare packages',
    'Compare what’s included. Check the page count, languages and revisions with me. For shops, we’ll also agree on the product count and checkout flow.',
    'Use this style in my brief',
    'Design reference',
    'External sites are design references. I don’t claim them as client work.',
    'How I built KitaFold',
    'It’s easier to point to a design you like than describe it. I built this site so you can save a reference, try a shopping bag and compare costs before contacting me.',
    'Free website self-check',
  ],
  'zh-Hans': [
    '我为你设计、开发网站，做好 SEO，让顾客搜得到你，也能轻松询价。',
    '网站套餐对比',
    '先看包含的页数、语言和修改次数。做网店时，再和我确认商品数量、付款方式和结账流程。',
    '把这个风格加入询价单',
    '设计参考',
    '外部网站仅供设计参考，未列作我的客户案例。',
    '我怎样设计 KitaFold',
    '说不清想要什么风格？选一个你喜欢的网站就好。我把这一步接进了报价单。你还可以试用购物袋、比较套餐，再决定要和我聊哪些功能。',
    '免费自查你的网站',
  ],
  'zh-HK': [
    '我為你設計及開發網站，做好 SEO，讓顧客搜尋到你，輕鬆查詢報價。',
    '網站方案比較',
    '先比較頁數、語言及修改次數。如要開網店，再與我確認商品數量、付款方式及結帳流程。',
    '將這個風格加入報價查詢',
    '設計參考',
    '外部網站只供設計參考，並非我的客戶案例。',
    '我如何設計 KitaFold',
    '難以形容心目中的設計？我讓你直接將喜歡的網站加入查詢。你還可以試用購物袋、比較方案，再決定想和我討論哪些功能。',
    '免費自查你的網站',
  ],
  'zh-TW': [
    '我為你設計、開發網站，做好 SEO，讓顧客找得到你，也能輕鬆詢價。',
    '網站方案比較',
    '先比較頁數、語言和修改次數。開設網路商店時，再和我確認商品數量、付款方式和結帳流程。',
    '把這個風格加入詢價單',
    '設計參考',
    '外部網站僅供設計參考，未列為我的客戶案例。',
    '我如何設計 KitaFold',
    '很難形容喜歡的風格嗎？我讓你直接把網站範例加入詢價單。你也能試用購物袋、比較方案，再決定要和我討論哪些功能。',
    '免費檢查你的網站',
  ],
  ms: [
    'Saya mereka bentuk dan membina laman dengan SEO supaya pelanggan mudah mencari anda dan meminta sebut harga.',
    'Bandingkan pakej',
    'Semak jumlah halaman, bahasa dan pusingan semakan. Untuk kedai dalam talian, bincangkan juga jumlah produk dan proses pembayaran dengan saya.',
    'Sertakan gaya ini dalam permintaan',
    'Rujukan reka bentuk',
    'Laman luar ialah rujukan reka bentuk sahaja dan tidak disenaraikan sebagai projek pelanggan saya.',
    'Cara saya membina KitaFold',
    'Kadangkala lebih mudah menunjukkan reka bentuk yang anda suka. Di sini anda boleh menyimpan rujukan, mencuba beg beli-belah dan membandingkan kos sebelum menghubungi saya.',
    'Semak sendiri laman anda secara percuma',
  ],
  ja: [
    'デザインから開発、SEOまで。検索で見つけやすく、相談しやすいサイトを作ります。',
    'プラン比較',
    'ページ数、言語数、修正回数を比較してください。通販サイトでは商品数や決済方法、購入手順もご相談ください。',
    'このデザインを見積もりに添える',
    '参考デザイン',
    '外部サイトはデザインの参考例です。私の受注実績には含めていません。',
    'KitaFold の設計',
    '好みを言葉にするのが難しいときも、参考サイトを選んで見積もりに添えられるようにしました。ご相談の前にカートを試し、料金も比較できます。',
    '無料サイトセルフチェック',
  ],
  ko: [
    '웹 디자인과 개발, SEO로 고객이 쉽게 찾고 문의할 수 있는 사이트를 만듭니다.',
    '웹사이트 패키지 비교',
    '페이지 수, 언어 수, 수정 횟수를 비교해 보세요. 쇼핑몰은 상품 수와 결제 방식 및 절차도 저와 상의해 주세요.',
    '이 스타일을 견적 요청에 추가',
    '디자인 참고 사이트',
    '외부 사이트는 디자인 참고용이며 제 고객 프로젝트로 소개하지 않습니다.',
    'KitaFold를 만든 과정',
    '말로 설명하기 어려운 디자인을 직접 골라 견적에 첨부할 수 있도록 만들었습니다. 상담 전에 장바구니를 사용해 보고 비용도 비교해 보세요.',
    '무료 웹사이트 자가 점검',
  ],
  id: [
    'Saya mendesain dan membuat situs dengan SEO agar pelanggan mudah menemukan dan menghubungi Anda.',
    'Bandingkan paket',
    'Cek jumlah halaman, bahasa, dan revisi. Untuk toko online, diskusikan juga jumlah produk dan proses pembayaran dengan saya.',
    'Sertakan gaya ini dalam permintaan',
    'Referensi desain',
    'Situs eksternal hanya untuk referensi desain dan tidak saya tampilkan sebagai proyek klien.',
    'Cara saya membuat KitaFold',
    'Menunjukkan desain yang Anda suka sering kali lebih mudah. Situs ini memungkinkan Anda menyimpan referensi, mencoba keranjang belanja, dan membandingkan biaya sebelum menghubungi saya.',
    'Cek sendiri situs Anda secara gratis',
  ],
  vi: [
    'Tôi thiết kế và lập trình web, làm SEO để khách dễ tìm thấy bạn và gửi yêu cầu báo giá.',
    'So sánh gói web',
    'So sánh số trang, ngôn ngữ và số lần chỉnh sửa. Với cửa hàng trực tuyến, hãy trao đổi thêm với tôi về số sản phẩm và quy trình thanh toán.',
    'Thêm mẫu này vào yêu cầu báo giá',
    'Mẫu tham khảo',
    'Các trang bên ngoài chỉ để tham khảo thiết kế, không phải dự án khách hàng của tôi.',
    'Cách tôi xây dựng KitaFold',
    'Đôi khi chọn một mẫu bạn thích dễ hơn diễn tả bằng lời. Tôi thiết kế trang này để bạn lưu mẫu, thử giỏ hàng và so sánh chi phí trước khi liên hệ.',
    'Tự kiểm tra website miễn phí',
  ],
  th: [
    'ผมออกแบบและพัฒนาเว็บไซต์พร้อมทำ SEO ให้ลูกค้าค้นเจอและขอราคาได้ง่าย',
    'เปรียบเทียบแพ็กเกจ',
    'ดูจำนวนหน้า ภาษา และรอบแก้ไขที่รวมอยู่ในราคา สำหรับร้านค้าออนไลน์ เราจะตกลงจำนวนสินค้าและขั้นตอนการชำระเงินด้วยกัน',
    'แนบสไตล์นี้ในคำขอใบเสนอราคา',
    'แบบอ้างอิง',
    'เว็บไซต์ภายนอกใช้เป็นตัวอย่างงานออกแบบเท่านั้น ผมไม่ได้อ้างว่าเป็นผลงานที่ทำให้ลูกค้า',
    'ผมสร้าง KitaFold อย่างไร',
    'บางครั้งการเลือกแบบที่ชอบก็ง่ายกว่าการอธิบาย ผมจึงให้คุณแนบแบบที่ชอบ ลองใช้ตะกร้าสินค้า และเทียบราคาก่อนติดต่อผมได้',
    'ตรวจเว็บไซต์ด้วยตัวเองฟรี',
  ],
  km: [
    'ខ្ញុំរចនា និងបង្កើតគេហទំព័រជាមួយ SEO ដើម្បីឱ្យអតិថិជនងាយស្វែងរកអ្នក និងសុំតម្លៃ។',
    'ប្រៀបធៀបកញ្ចប់',
    'ពិនិត្យចំនួនទំព័រ ភាសា និងចំនួនដងនៃការកែប្រែ។ សម្រាប់ហាងអនឡាញ សូមពិភាក្សាជាមួយខ្ញុំអំពីចំនួនទំនិញ និងដំណើរការទូទាត់ផងដែរ។',
    'ភ្ជាប់គំរូនេះក្នុងសំណើសុំតម្លៃ',
    'គំរូរចនា',
    'គេហទំព័រខាងក្រៅសម្រាប់ជាឯកសារយោងផ្នែករចនាប៉ុណ្ណោះ។ ខ្ញុំមិនចាត់ទុកថាជាស្នាដៃសម្រាប់អតិថិជនរបស់ខ្ញុំទេ។',
    'របៀបដែលខ្ញុំបង្កើត KitaFold',
    'ពេលខ្លះការបង្ហាញគំរូដែលអ្នកចូលចិត្តងាយជាងការពណ៌នា។ ខ្ញុំបង្កើតគេហទំព័រនេះឱ្យអ្នកអាចរក្សាគំរូ សាកល្បងកន្ត្រកទំនិញ និងប្រៀបធៀបតម្លៃមុនទាក់ទងខ្ញុំ។',
    'ពិនិត្យគេហទំព័រដោយខ្លួនឯងឥតគិតថ្លៃ',
  ],
  es: [
    'Diseño y desarrollo sitios con SEO para que tus clientes te encuentren y pidan presupuesto.',
    'Comparar paquetes',
    'Compara páginas, idiomas y rondas de revisión. Si quieres una tienda, acordaremos también el número de productos y el proceso de pago.',
    'Incluir este estilo en mi solicitud',
    'Referencia de diseño',
    'Los sitios externos son referencias de diseño. No los presento como proyectos para mis clientes.',
    'Cómo creé KitaFold',
    'A veces es más fácil señalar un diseño que describirlo. Por eso aquí puedes guardar una referencia, probar el carrito y comparar precios antes de escribirme.',
    'Revisa tu web gratis',
  ],
  fr: [
    'Je crée des sites avec un SEO qui aide vos clients à vous trouver et à demander un devis.',
    'Comparer les offres',
    'Comparez le nombre de pages, de langues et de retouches. Pour une boutique, nous préciserons aussi le nombre de produits et les étapes de paiement.',
    'Joindre ce style à ma demande',
    'Référence visuelle',
    'Les sites externes sont des sources d’inspiration. Je ne les présente pas comme des réalisations pour mes clients.',
    'Comment j’ai conçu KitaFold',
    'Montrer un style est souvent plus simple que le décrire. Ici, vous pouvez joindre un exemple, essayer un panier et comparer les tarifs avant de me contacter.',
    'Testez votre site gratuitement',
  ],
  de: [
    'Ich gestalte und entwickle Websites mit SEO, damit Kunden Sie finden und direkt anfragen können.',
    'Pakete vergleichen',
    'Vergleichen Sie Seitenzahl, Sprachen und Korrekturrunden. Bei Shops klären wir auch die Produktzahl und den Ablauf an der Kasse.',
    'Diesen Stil zur Anfrage hinzufügen',
    'Designvorlage',
    'Externe Seiten dienen als Inspiration. Ich führe sie nicht als Kundenprojekte.',
    'So entstand KitaFold',
    'Ein Bild sagt oft mehr als eine Beschreibung. Hier können Sie ein Beispiel vormerken, den Warenkorb ausprobieren und Preise vergleichen, bevor Sie mich kontaktieren.',
    'Kostenloser Website-Selbstcheck',
  ],
  'pt-BR': [
    'Crio sites com SEO para seus clientes encontrarem você e pedirem um orçamento com facilidade.',
    'Comparar pacotes',
    'Compare páginas, idiomas e rodadas de revisão. Para uma loja, vamos definir também a quantidade de produtos e as etapas de pagamento.',
    'Incluir este estilo no meu pedido',
    'Referência de design',
    'Os sites externos são referências de design. Não os apresento como projetos de clientes meus.',
    'Como criei o KitaFold',
    'Às vezes é mais fácil mostrar um estilo do que descrevê-lo. Aqui você pode salvar uma referência, testar o carrinho e comparar preços antes de falar comigo.',
    'Faça uma avaliação gratuita do seu site',
  ],
}

export function consultation(lang) {
  const row = words[lang]
  if (row?.length !== fields.length || row.some((text) => !text))
    throw Error('Missing consultation text for ' + lang)
  return Object.fromEntries(fields.map((key, i) => [key, row[i]]))
}

// Prices and descriptions come from the same functions as the main list.
export function comparePlans({ d, scope, packages, t, link, arrow, price, share }) {
  const options = (key) =>
    packages.map((k) => `<option value="${k}" ${k === key ? 'selected' : ''}>${t[k]}</option>`).join('')
  return `<details class="plan-compare" id="compare-plans">
    <summary>${d.compare}<span aria-hidden="true">+</span></summary>
    <div class="choose-pair">${['business', 'shop'].map((key, i) => `<label><span>0${i + 1}</span><select aria-label="${t.chooseSite} ${i + 1}">${options(key)}</select></label>`).join('')}</div>
    <div class="plan-pair" aria-live="polite">${packages
      .map(
        (k) => `<article data-offer="${k}" hidden><h3>${t[k]}</h3>
       ${price(k)}${scope.render(k, true)}
       <div class="offer-actions"><a class="under" href="${link('quote')}?add=${k}">${t.quote} ${arrow()}</a>${share(k)}</div>
    </article>`,
      )
      .join('')}</div>
  </details>`
}

export function siteCase({ d, t, link, arrow }) {
  const steps = [
    ['work', '#portfolio', d.style],
    ['work', '#demo-shop', t.view],
    ['pricing', '#compare-plans', d.compare],
  ]
  return `<section class="wrap case" id="kitafold">
    <div><small>01 / KitaFold · Eric</small><h2>${d.caseTitle}</h2><p>${d.caseBody}</p></div>
    <ol>${steps.map(([page, hash, label], i) => `<li><a href="${link(page)}${hash}"><small>0${i + 1}</small>${label}${arrow()}</a></li>`).join('')}</ol>
  </section>`
}
