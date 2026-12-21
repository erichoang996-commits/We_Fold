import { sampleArt } from './showcase.mjs'
import { cover, experiments } from './gallery.mjs'

const labels = {
  en: 'Appointments|Shopping cart|Event sign-up|Brand gallery|SEO preview|Download|Unit price (USD, optional)|Review order|Confirm demo order|Try more tools|Playback speed|Shipping',
  'zh-Hans':
    '在线预约|购物结账|活动报名|品牌展示|SEO 预览|下载|商品单价（USD，选填）|核对订单|确认模拟下单|更多互动工具|播放速度|运费',
  ms: 'Tempahan|Troli|Daftar acara|Galeri jenama|Pratonton SEO|Muat turun|Harga seunit (USD, pilihan)|Semak pesanan|Sahkan pesanan demo|Alat interaktif lain|Kelajuan main balik|Penghantaran',
  ja: '日時予約|買い物|イベント申込|ブランド紹介|SEOプレビュー|ダウンロード|単価（USD、任意）|注文内容の確認|デモ注文を確定|その他の体験|再生速度|送料',
  ko: '예약|장바구니|행사 신청|브랜드 소개|SEO 미리보기|다운로드|개당 가격(USD, 선택)|주문 확인|체험 주문 확정|다른 도구 체험|재생 속도|배송비',
  id: 'Reservasi|Keranjang|Daftar acara|Galeri merek|Pratinjau SEO|Unduh|Harga satuan (USD, opsional)|Tinjau pesanan|Konfirmasi pesanan demo|Alat interaktif lain|Kecepatan putar|Ongkir',
  'zh-HK':
    '網上預約|購物結帳|活動報名|品牌展示|SEO 預覽|下載|商品單價（USD，選填）|核對訂單|確認模擬下單|更多互動工具|播放速度|運費',
  'zh-TW':
    '線上預約|購物結帳|活動報名|品牌展示|SEO 預覽|下載|商品單價（USD，選填）|核對訂單|確認模擬下單|更多互動工具|播放速度|運費',
  vi: 'Đặt lịch|Giỏ hàng|Đăng ký sự kiện|Thương hiệu|Xem trước SEO|Tải xuống|Đơn giá (USD, tùy chọn)|Xem lại đơn|Xác nhận đơn thử|Công cụ khác|Tốc độ phát|Phí giao hàng',
  th: 'จองเวลา|ตะกร้าสินค้า|สมัครกิจกรรม|แสดงแบรนด์|ตัวอย่าง SEO|ดาวน์โหลด|ราคาต่อชิ้น (USD ไม่บังคับ)|ตรวจสอบคำสั่งซื้อ|ยืนยันคำสั่งซื้อจำลอง|เครื่องมืออื่น ๆ|ความเร็วในการเล่น|ค่าส่ง',
  km: 'កក់ពេល|កន្ត្រកទំនិញ|ចុះឈ្មោះ|បង្ហាញម៉ាក|មើល SEO|ទាញយក|តម្លៃឯកតា (USD មិនបង្ខំ)|ពិនិត្យការបញ្ជាទិញ|បញ្ជាក់ការសាកទិញ|ឧបករណ៍ផ្សេងទៀត|ល្បឿនចាក់|ថ្លៃដឹកជញ្ជូន',
  es: 'Citas|Carrito|Inscripción|Tu marca|Vista SEO|Descargar|Precio unitario (USD, opcional)|Revisar pedido|Confirmar pedido de prueba|Más herramientas|Velocidad de reproducción|Envío',
  fr: 'Rendez-vous|Panier|Inscription|Votre marque|Aperçu SEO|Télécharger|Prix unitaire (USD, facultatif)|Vérifier la commande|Confirmer la commande fictive|Autres outils|Vitesse de lecture|Livraison',
  de: 'Termin|Warenkorb|Anmeldung|Ihre Marke|SEO-Vorschau|Herunterladen|Stückpreis (USD, optional)|Bestellung prüfen|Testbestellung bestätigen|Weitere Werkzeuge|Wiedergabegeschwindigkeit|Versand',
  'pt-BR':
    'Agendar|Carrinho|Inscrição|Sua marca|Prévia SEO|Baixar|Preço unitário (USD, opcional)|Revisar pedido|Confirmar pedido de teste|Outras ferramentas|Velocidade de reprodução|Frete',
}
const keys = [
  'bookTab',
  'shopTab',
  'landingTab',
  'corporateTab',
  'seoTab',
  'saveFile',
  'unitPrice',
  'reviewOrder',
  'demoOrder',
  'moreTools',
  'playRate',
  'shipping',
]
export function featureCopy(lang) {
  const words = labels[lang].split('|')
  if (words.length !== keys.length || !words.every(Boolean))
    throw Error('Missing feature labels: ' + lang)
  return Object.fromEntries(keys.map((key, i) => [key, words[i]]))
}

export function featurePage({ t, root, arrow, link, d }) {
  const flows = ['book', 'shop', 'landing', 'corporate', 'seo']
  const tabs = flows
    .map(
      (
        key,
        i,
      ) => `<button type="button" class="feature-tab" data-demo="${key}" aria-pressed="${!i}" aria-controls="live-example">
    <small aria-hidden="true">0${i + 1}</small><b>${t[key + 'Tab']}</b>${i ? `<span hidden>${sampleArt(key)}</span>` : ''}</button>`,
    )
    .join('')
  const tools = experiments
    .map(
      (key) => `<div>
    <div aria-hidden="true">${cover(key, t, root)}</div>
    <h3><button data-demo="${key}" aria-haspopup="dialog">${t[key]} ${arrow()}</button></h3>
    <p>${t[key + 'D']}</p>
    </div>`,
    )
    .join('')
  const shortcuts = [
    [link('services') + '#self-check', d.check],
    [link('pricing') + '#compare-plans', d.compare],
    [link('quote'), t.quote],
    [link('work') + '#portfolio', t.work],
  ]
  return `<section class="wrap flow-stage" aria-label="${t.lab}">
    <div id="feature-switch" role="group" aria-label="${t.lab}">${tabs}</div>
    <div id="live-example" role="region" aria-label="${t.lab}"></div>
    <noscript>${flows.map((key) => `<p>${t[key + 'Tab']} · ${t[key === 'book' ? 'bookD' : key + 'Sample']}</p>`).join('')}</noscript>
    </section>
    <section class="wrap tool-suite">
      <h2>${t.moreTools}</h2><div class="demos">${tools}</div>
    </section>
    <div class="wrap flow-shortcuts">${shortcuts.map(([href, text]) => `<a class="under" href="${href}">${text} ${arrow()}</a>`).join('')}</div>`
}
