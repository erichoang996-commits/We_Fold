import { sectors, wordsFor } from './copy.mjs'

// Use existing translated package, contact, tax and currency names throughout.
const phrases={
  en:'Do you have a website?|I need a new site|I have a website|Your industry|Main goal|Enquiries|Bookings|One-time budget|Launch month|Compare options|Apply this plan|Choose services manually|Back|Over budget|Apply replaces the current services. Contact details and notes are kept.|Other|Guide me',
  'zh-Hans':'你已经有网站吗？|还没有，需要建站|已有网站，想改进|你经营什么行业？|最想实现什么？|收集询价|接受预约|一次性预算|计划上线月份|比较推荐方案|使用此方案|自己选择服务|上一步|超出预算|采用方案会替换当前服务，保留联系人与备注。|其他|帮我选套餐',
  ms:'Sudah ada laman web?|Perlukan laman baharu|Sudah ada laman|Industri|Tujuan utama|Pertanyaan|Tempahan|Bajet sekali bayar|Bulan pelancaran|Bandingkan pilihan|Pilih pelan|Pilih sendiri|Kembali|Melebihi bajet|Pilihan menggantikan servis semasa. Maklumat hubungan dan nota dikekalkan.|Lain-lain|Bantu saya pilih',
  'zh-HK':'已有網站嗎？|需要新網站|已有網站|你的行業|主要目標|查詢|預約|一次性預算|上線月份|比較方案|使用此方案|自行選擇服務|上一步|超出預算|將取代目前服務，保留聯絡資料及備註。|其他|推薦方案',
  vi:'Bạn đã có website chưa?|Cần trang mới|Đã có website|Ngành nghề|Mục tiêu|Nhận tư vấn|Đặt lịch|Ngân sách một lần|Tháng ra mắt|So sánh gói|Chọn gói|Tự chọn dịch vụ|Quay lại|Vượt ngân sách|Thay thế dịch vụ hiện tại, giữ liên hệ và ghi chú.|Khác|Gợi ý gói',
  th:'มีเว็บไซต์แล้วหรือยัง|ต้องการเว็บใหม่|มีเว็บไซต์แล้ว|ประเภทธุรกิจ|เป้าหมาย|รับคำถาม|จองคิว|งบครั้งเดียว|เดือนเปิดตัว|เปรียบเทียบแผน|ใช้แผนนี้|เลือกบริการเอง|ย้อนกลับ|เกินงบ|เปลี่ยนบริการเดิม เก็บข้อมูลติดต่อและหมายเหตุไว้|อื่น ๆ|ช่วยเลือก',
  km:'មានគេហទំព័រហើយឬនៅ?|ត្រូវការគេហទំព័រថ្មី|មានគេហទំព័រ|វិស័យ|គោលដៅ|សំណួរ|ការកក់|ថវិកាម្តង|ខែបើកដំណើរការ|ប្រៀបធៀប|ប្រើគម្រោងនេះ|ជ្រើសសេវាផ្ទាល់|ត្រឡប់|លើសថវិកា|ជំនួសសេវាចាស់ រក្សាទំនាក់ទំនងនិងកំណត់ចំណាំ។|ផ្សេងៗ|ជួយជ្រើស',
  ja:'サイトはありますか？|新規制作|既存サイトあり|業種|目的|問い合わせ|予約|初期予算|公開月|比較|プランを適用|手動で選ぶ|戻る|予算超過|サービスを置き換え、連絡先と備考は保持します。|その他|プラン診断',
  ko:'웹사이트가 있나요?|신규 제작|기존 사이트 있음|업종|목표|문의|예약|초기 예산|출시 월|비교|플랜 적용|직접 선택|뒤로|예산 초과|기존 서비스를 교체하며 연락처와 메모는 유지합니다.|기타|추천받기',
  id:'Sudah punya situs?|Butuh situs baru|Sudah punya|Industri|Tujuan|Pertanyaan|Reservasi|Anggaran awal|Bulan peluncuran|Bandingkan|Pilih paket|Pilih manual|Kembali|Melebihi anggaran|Mengganti layanan saat ini. Kontak dan catatan disimpan.|Lainnya|Bantu pilih',
  es:'¿Tienes web?|Necesito una web|Ya tengo web|Sector|Objetivo|Consultas|Reservas|Presupuesto inicial|Mes de lanzamiento|Comparar|Usar plan|Elegir servicios|Volver|Supera el presupuesto|Sustituye servicios y conserva contacto y notas.|Otro|Recomiéndame',
  fr:'Avez-vous un site ?|Nouveau site|Site existant|Secteur|Objectif|Demandes|Réservations|Budget initial|Mois de lancement|Comparer|Utiliser ce plan|Choix manuel|Retour|Hors budget|Remplace les services et conserve le contact et les notes.|Autre|Me guider',
  de:'Haben Sie eine Website?|Neue Website|Website vorhanden|Branche|Ziel|Anfragen|Buchungen|Einmaliges Budget|Startmonat|Vergleichen|Plan übernehmen|Manuell wählen|Zurück|Über Budget|Ersetzt die Leistungen. Kontakt und Notizen bleiben erhalten.|Sonstige|Empfehlung',
  'pt-BR':'Já tem site?|Novo site|Já tenho|Setor|Objetivo|Contatos|Reservas|Orçamento inicial|Mês de lançamento|Comparar|Aplicar plano|Escolher manualmente|Voltar|Acima do orçamento|Substitui serviços e mantém contato e notas.|Outro|Ajude-me a escolher',
}
const names={
 'zh-HK':'裝修|傢俬|美容院|理髮|餐飲|汽車|地產|診所|教育|零售|物流|自由工作',
 vi:'Cải tạo|Nội thất|Làm đẹp|Tóc|Nhà hàng|Ô tô|Bất động sản|Phòng khám|Giáo dục|Bán lẻ|Logistics|Tự do',
 th:'รีโนเวท|เฟอร์นิเจอร์|ความงาม|ทำผม|ร้านอาหาร|รถยนต์|อสังหา|คลินิก|การศึกษา|ค้าปลีก|ขนส่ง|ฟรีแลนซ์',
 km:'ជួសជុល|គ្រឿងសង្ហារិម|សម្រស់|កាត់សក់|ភោជនីយដ្ឋាន|រថយន្ត|អចលនទ្រព្យ|គ្លីនិក|អប់រំ|លក់រាយ|ដឹកជញ្ជូន|ឯករាជ្យ',
 ja:'リフォーム|家具|美容|美容室|飲食|自動車|不動産|クリニック|教育|小売|物流|フリーランス',
 ko:'리모델링|가구|뷰티|미용실|식당|자동차|부동산|의원|교육|소매|물류|프리랜서',
 id:'Renovasi|Mebel|Kecantikan|Rambut|Restoran|Mobil|Properti|Klinik|Pendidikan|Ritel|Logistik|Lepas',
 es:'Reformas|Muebles|Belleza|Peluquería|Restaurante|Motor|Inmobiliaria|Clínica|Educación|Comercio|Logística|Profesional',
 fr:'Rénovation|Meubles|Beauté|Coiffure|Restaurant|Auto|Immobilier|Clinique|Éducation|Commerce|Logistique|Indépendant',
 de:'Renovierung|Möbel|Kosmetik|Friseur|Restaurant|Auto|Immobilien|Klinik|Bildung|Handel|Logistik|Freiberuflich',
 'pt-BR':'Reforma|Móveis|Beleza|Cabelo|Restaurante|Automóvel|Imóveis|Clínica|Educação|Varejo|Logística|Autônomo'
}

export function planner(lang,t) {
  const l=lang==='zh-TW'?'zh-HK':lang
  const [question,fresh,existing,industry,goal,enquire,book,cost,date,compare,apply,manual,back,over,replace,other,help]=phrases[l].split('|')
  const options=wordsFor(l)?.names || names[l].split('|')
  const radios=(name,items)=>items.map(([key,label])=>`<label><input type="radio" required name="${name}" value="${key}">${label}</label>`).join('')
  return `<section class="wrap planner" id="plan">
    <form autocomplete="off">
      <div class="planner-bar"><strong>${help}</strong><b>01 / 05</b></div>
      <progress max="5" value="1"></progress>
      <fieldset><legend>${question}</legend>
        ${radios('presence',[['new',fresh],['existing',existing]])}</fieldset>
      <fieldset hidden disabled><legend>${industry}</legend>
        <select name="sector" aria-label="${industry}">${[...sectors,'other'].map((key,i)=>`<option value="${key}">${options[i]||other}</option>`).join('')}</select></fieldset>
      <fieldset hidden disabled><legend>${goal}</legend>
        ${radios('goal',[['enquiry',enquire],['catalog',t.catalog],['shop',t.shop],['booking',book]])}
        <div class="plan-extras">${['seo','maintenance','languages'].map(k=>`<label><input type="checkbox" name="${k}">${t[k]}</label>`).join('')}</div></fieldset>
      <fieldset hidden disabled><legend>${cost}</legend>
        <label>${cost} · USD <input type="number" min="1" step=".01" max="10000000" name="budget" placeholder="USD"></label>
        <label>${date}<input type="month" name="launch" maxlength="7" pattern="[0-9]{4}-(0[1-9]|1[012])" placeholder="YYYY-MM"></label></fieldset>
      <fieldset hidden disabled><legend>${compare}</legend><p>${replace}</p>
        <div id="plans" data-over="${over}" data-apply="${apply}"></div></fieldset>
      <div class="plan-buttons"><button type="button" data-back hidden>← ${back}</button>
      <button class="pill lime" data-next type="submit">${t.nextStep} →</button>
      <button class="under" data-manual type="button">${manual} ↘</button></div>
    </form>
    <div class="kit-links" hidden><button type="button" class="under" data-open>${help} ↗</button><button type="button" data-manual class="under">${manual} ↘</button></div>
  </section>`
}
