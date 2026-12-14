// Keys match the public catalogue, so the same sample always selects the right quote item.
export const examples = { corporate: 'sites', shop: 'shop', landing: 'sites', seo: 'seo' }

function searchArtwork() {
  const rings = Array.from({ length: 7 }, (_, i) => {
    const r = ((i + 1) * Math.PI) / 16
    const x = (92 * Math.cos(r)).toFixed(2)
    const y = (92 * Math.sin(r)).toFixed(2)
    return `<ellipse rx="${y}" ry="92"/><path d="M-${x} ${y}H${x}M-${x} -${y}H${x}"/>`
  }).join('')
  return `<svg class="atlas" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width="1.25">
    <circle r="92"/><path d="M-92 0H92M0-92V92"/>${rings}</svg>
    <div class="query"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7.5"/><path d="M15 15l7 7"/></svg>KitaFold<i></i>
    <svg class="click-arrow" viewBox="0 0 50 60"><path fill="currentColor" stroke="white" stroke-width="2" d="M3 3v49l12-12 8 17 9-4-8-17h18Z"/></svg></div>`
}

// The same artwork appears in the gallery and in the interactive preview.
export function sampleArt(key) {
  let content
  if (key === 'corporate') {
    content = `<div class="photo"></div><div class="photo inside"></div>
      <div class="sample-top"><b class="arch-studio"><svg viewBox="0 0 40 32" fill="currentColor"><path d="M0 32 16 0h8L8 32zm13 0L26.5 5 40 32h-9l-5-11-5 11z"/></svg>Arch Studio</b><i class="menu-lines"></i></div>
      <div class="residence">Forest<br><em>House</em></div>
      <div class="sample-base"><i class="frame-number"></i><i class="frame-track"></i>02</div>`
  } else if (key === 'shop') {
    content = `<div class="photo"></div>
      <div class="sample-top"><b class="sona">Sona<sup>™</sup></b><div class="bag-icon">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none"><path d="M4 7h16l1 14H3ZM8 10V6a4 4 0 0 1 8 0v4"/></svg><b>0</b></div></div>
      <div class="sample-base"><b>S–01</b><div class="chips"><i></i><i></i><i></i></div></div>`
  } else if (key === 'landing') {
    content = `<div class="photo"></div>
      <div class="sample-top"><svg viewBox="0 0 56 24" fill="currentColor"><path d="M0 24 14 0h11L11 24zm16 0L30 0h11L27 24zm16 0L46 0h10L42 24Z"/></svg></div>
      <div class="tempo">TEMPO<br>RUN CLUB</div>
      <div class="sample-base"><b>5K</b><b>10K</b><b>21K</b></div>`
  } else content = searchArtwork()
  return `<div class="cover sample sample-${key}" lang="en" aria-hidden="true">${content}</div>`
}

// Compact, task-specific action labels for the homepage and hands-on preview.
const labels = {
  en: 'Explore the house|Try the bag|Make a race pass|Edit a search result|Your brand name|Try checkout|Demo order complete|Race nickname|Mobile|Desktop|Open interactive demos|Only a demo. Nothing is sent.|Filter demos',
  'zh-Hans':
    '切换内外景|试试购物袋|生成体验票|编辑搜索结果|你的品牌名称|模拟结账|模拟订单已完成|参赛昵称|手机|电脑|进入互动体验区|仅供体验，不会提交任何资料。|筛选示例',
  ms: 'Terokai rumah|Cuba beg beli-belah|Cipta pas larian|Edit hasil carian|Nama jenama anda|Cuba daftar keluar|Pesanan demo selesai|Nama panggilan pelari|Telefon|Komputer|Buka demo interaktif|Demo sahaja. Tiada data dihantar.|Tapis demo',
  ja: '内観と外観を切り替える|カートを試す|参加証を作る|検索結果を編集|ブランド名|購入手続きを試す|デモ注文が完了しました|ランナー名|スマホ|パソコン|デモを体験する|デモです。入力内容は送信されません。|デモを絞り込む',
  ko: '집 둘러보기|장바구니 체험|참가증 만들기|검색 결과 편집|브랜드 이름|모의 결제|모의 주문 완료|참가자 별명|모바일|데스크톱|데모 체험하기|체험용이며 입력 내용은 전송되지 않습니다.|데모 필터',
  id: 'Jelajahi rumah|Coba keranjang|Buat tiket lari|Edit hasil pencarian|Nama merek Anda|Coba pembayaran|Pesanan simulasi selesai|Nama panggilan pelari|Ponsel|Komputer|Buka demo interaktif|Hanya simulasi. Data tidak dikirim.|Filter demo',
  'zh-HK':
    '切換室內外景|試用購物袋|製作體驗票|編輯搜尋結果|你的品牌名稱|模擬結帳|模擬訂單已完成|參賽暱稱|手機|電腦|進入互動體驗區|只供體驗，不會提交任何資料。|篩選示範',
  'zh-TW':
    '切換室內外景|試用購物車|製作體驗票|編輯搜尋結果|你的品牌名稱|模擬結帳|模擬訂單已完成|參賽暱稱|手機|電腦|進入互動體驗區|僅供體驗，不會送出任何資料。|篩選範例',
  vi: 'Khám phá ngôi nhà|Thử giỏ hàng|Tạo vé chạy|Sửa kết quả tìm kiếm|Tên thương hiệu của bạn|Thử thanh toán|Đã hoàn tất đơn hàng mẫu|Biệt danh người chạy|Điện thoại|Máy tính|Trải nghiệm bản mẫu|Chỉ là bản dùng thử. Không gửi dữ liệu.|Lọc bản mẫu',
  th: 'ชมบ้าน|ลองใช้ตะกร้า|สร้างบัตรวิ่ง|แก้ไขผลการค้นหา|ชื่อแบรนด์ของคุณ|จำลองการชำระเงิน|จำลองคำสั่งซื้อสำเร็จ|ชื่อเล่นนักวิ่ง|มือถือ|คอมพิวเตอร์|ลองใช้งานตัวอย่าง|ตัวอย่างเท่านั้น ไม่มีการส่งข้อมูล|กรองตัวอย่าง',
  km: 'មើលផ្ទះ|សាកល្បងកន្ត្រក|បង្កើតសំបុត្ររត់|កែលទ្ធផលស្វែងរក|ឈ្មោះម៉ាករបស់អ្នក|សាកល្បងទូទាត់|ការបញ្ជាទិញសាកល្បងបានបញ្ចប់|ឈ្មោះហៅក្រៅអ្នករត់|ទូរសព្ទ|កុំព្យូទ័រ|បើកការសាកល្បង|នេះជាការសាកល្បង។ មិនមានការផ្ញើទិន្នន័យទេ។|ត្រងគំរូ',
  es: 'Explora la casa|Prueba la cesta|Crea tu pase|Edita el resultado|Nombre de tu marca|Simular compra|Pedido de prueba completado|Apodo del corredor|Móvil|Ordenador|Probar las demos|Solo es una prueba. No se envían datos.|Filtrar demos',
  fr: 'Visiter la maison|Tester le panier|Créer un pass|Modifier le résultat|Nom de votre marque|Simuler la commande|Commande fictive terminée|Pseudo du coureur|Mobile|Ordinateur|Ouvrir les démos|Démonstration sans envoi de données.|Filtrer les démos',
  de: 'Haus ansehen|Warenkorb testen|Startpass erstellen|Suchtreffer bearbeiten|Dein Markenname|Testkauf abschließen|Testbestellung abgeschlossen|Spitzname|Handy|Desktop|Demos ausprobieren|Nur eine Demo. Keine Daten werden gesendet.|Demos filtern',
  'pt-BR':
    'Explore a casa|Teste a sacola|Crie seu passe|Edite o resultado|Nome da sua marca|Simular compra|Pedido de teste concluído|Apelido do corredor|Celular|Computador|Abrir demos interativas|Apenas uma simulação. Nenhum dado será enviado.|Filtrar demos',
}
export function demoLabels(lang) {
  const keys = [
    'corporateAction',
    'shopAction',
    'landingAction',
    'seoAction',
    'demoBrand',
    'checkout',
    'checkoutDone',
    'nickname',
    'phoneView',
    'desktopView',
    'tryDemos',
    'localDemo',
    'demoFilter',
  ]
  const words = labels[lang].split('|')
  if (words.length !== keys.length || !words.every(Boolean))
    throw Error('Missing demo labels for ' + lang)
  return Object.fromEntries(keys.map((key, i) => [key, words[i]]))
}
