// Owner, operations and support are staff-only. Link to their local showcases,
// including in saved quotes. Only the customer app is a public destination.
const roles = ['owner', 'admin', 'support', 'customer']
export const kitaGo = roles.map((role, index) => ({
  role,
  category: 'kitago',
  kind: 'project',
  cover: `${25 + index}-kita-go-${role}.webp`,
  height: 800,
  name: 'Kita GO · ' + role[0].toUpperCase() + role.slice(1),
  url: role === 'customer' ? 'https://go.kitagota.my/ride1/customer/' : '#kita-go-' + role,
}))

// Project type, cover disclosure, staff preview, public app, then title and
// description for each role. Keep the same project identity in every language.
const copy = {
  en: [
    'Ride & food delivery platform', 'Illustrated covers', 'View staff role', 'Open web app',
    'Owner console', 'The business owner approves access for operations and support staff. Each team has its own workspace.',
    'Admin console', 'The operations team uses a dedicated dashboard for day-to-day ride and food delivery operations.',
    'Support desk', 'Support agents help customers with questions about a ride or a food order in a dedicated workspace.',
    'Customer web app', 'Choose a pickup point, compare ride prices, order food and check your orders in a mobile browser.',
  ],
  'zh-Hans': [
    '叫车与外卖配送平台', '封面为示意图', '查看后台介绍', '体验网页版',
    '老板管理后台', '老板在这里审批运营和客服人员的账号，让不同团队进入各自的工作台。',
    '运营管理后台', '叫车和外卖共用一个运营入口，方便运营团队在同一后台处理两类业务的日常工作。',
    '客服工作台', '客服人员在专用工作台跟进顾客的行程和外卖订单问题，例如上车地点或送餐进度。',
    '顾客端网页应用', '在手机浏览器里选上车点和目的地、比较车型与车费，也可以点外卖、查看订单。',
  ],
  'zh-HK': [
    '叫車及外賣平台', '封面為示意圖', '查看後台介紹', '試用網頁版',
    '東主管理後台', '東主在這裏審批營運及客服人員的帳戶，讓各團隊使用自己的工作台。',
    '營運管理後台', '營運人員透過獨立後台，處理叫車及外賣配送的日常營運工作。',
    '客服工作台', '客服人員在專用工作台跟進乘客的行程查詢，以及顧客的外賣訂單問題。',
    '顧客網頁版', '用手機瀏覽器選擇上車點和目的地、比較車種及車費，亦可叫外賣和查看訂單。',
  ],
  'zh-TW': [
    '叫車與外送平台', '封面為示意圖', '查看後台介紹', '體驗網頁版',
    '負責人管理後台', '負責人在這裡審核營運及客服人員的帳號，讓各團隊使用專屬工作區。',
    '營運管理後台', '營運人員透過獨立後台，處理叫車和餐點外送兩項服務的日常營運工作。',
    '客服工作台', '客服人員在專屬工作區處理乘客的行程問題，以及顧客的外送訂單查詢。',
    '顧客網頁版', '用手機瀏覽器選擇上車地點和目的地、比較車種與車資，也能訂餐及查看訂單。',
  ],
  ms: [
    'Platform e-panggilan dan penghantaran makanan', 'Ilustrasi antara muka', 'Lihat peranan staf', 'Buka aplikasi web',
    'Panel pemilik', 'Pemilik meluluskan akses untuk kakitangan operasi dan khidmat pelanggan. Setiap pasukan mempunyai ruang kerja sendiri.',
    'Panel pentadbir', 'Pasukan operasi mengurus urusan harian bagi tempahan perjalanan dan penghantaran makanan melalui panel khusus.',
    'Khidmat pelanggan', 'Ejen membantu pelanggan yang mempunyai pertanyaan tentang perjalanan atau pesanan makanan melalui ruang kerja khusus.',
    'Aplikasi web pelanggan', 'Pilih lokasi jemputan, bandingkan tambang, pesan makanan dan semak pesanan melalui pelayar telefon.',
  ],
  ja: [
    '配車・フードデリバリーサービス', '画面はイメージです', 'スタッフ向け機能を見る', 'ウェブ版を開く',
    'オーナー管理画面', 'オーナーが運営担当者とサポート担当者のアカウントを承認し、各チームが専用画面を使えるようにします。',
    '運営管理画面', '運営チームが配車とフードデリバリーの日常業務を行うための専用管理画面です。',
    'サポートデスク', '担当者が乗車や料理の注文に関する利用者からの問い合わせに対応する専用画面です。',
    '利用者向けウェブアプリ', 'スマホのブラウザで乗車場所を選び、料金を比較できます。料理の注文や注文履歴の確認もできます。',
  ],
  ko: [
    '차량 호출 및 음식 배달 플랫폼', '화면 예시', '직원용 기능 보기', '웹 앱 열기',
    '사업주 관리 화면', '사업주가 운영 및 고객 지원 담당자의 계정을 승인하면 각 팀이 전용 업무 화면을 사용할 수 있습니다.',
    '운영 관리 화면', '운영팀이 전용 관리 화면에서 차량 호출 및 음식 배달 서비스의 일상 업무를 처리합니다.',
    '고객 지원 데스크', '상담원이 전용 업무 화면에서 고객의 차량 이용 및 음식 주문 문의에 응대합니다.',
    '고객용 웹 앱', '모바일 브라우저에서 탑승 위치를 선택하고 요금을 비교하거나 음식을 주문하고 주문 내역을 확인할 수 있습니다.',
  ],
  vi: [
    'Nền tảng đặt xe và giao đồ ăn', 'Ảnh minh họa', 'Xem vai trò nhân viên', 'Mở ứng dụng web',
    'Trang quản lý của chủ doanh nghiệp', 'Chủ doanh nghiệp duyệt quyền truy cập của nhân viên vận hành và hỗ trợ để từng nhóm sử dụng không gian làm việc riêng.',
    'Trang quản trị vận hành', 'Đội ngũ vận hành quản lý hoạt động đặt xe và giao đồ ăn hằng ngày trên trang quản trị riêng.',
    'Bàn hỗ trợ khách hàng', 'Nhân viên hỗ trợ xử lý thắc mắc của khách về chuyến đi hoặc đơn đồ ăn trong không gian làm việc riêng.',
    'Ứng dụng web cho khách', 'Chọn điểm đón, so sánh giá xe, đặt món và xem đơn hàng ngay trên trình duyệt điện thoại.',
  ],
  th: [
    'แพลตฟอร์มเรียกรถและสั่งอาหาร', 'ภาพประกอบ', 'ดูบทบาทพนักงาน', 'เปิดเว็บแอป',
    'ระบบสำหรับเจ้าของกิจการ', 'เจ้าของอนุมัติบัญชีของทีมปฏิบัติการและทีมบริการลูกค้า เพื่อให้แต่ละทีมเข้าใช้พื้นที่ทำงานของตนเอง',
    'ระบบจัดการงานปฏิบัติการ', 'ทีมปฏิบัติการดูแลงานเรียกรถและส่งอาหารประจำวันผ่านแผงควบคุมเฉพาะ',
    'ระบบบริการลูกค้า', 'เจ้าหน้าที่ใช้พื้นที่ทำงานเฉพาะเพื่อตอบคำถามเกี่ยวกับการเดินทางและคำสั่งซื้ออาหารของลูกค้า',
    'เว็บแอปสำหรับลูกค้า', 'เลือกจุดรับ เปรียบเทียบค่าโดยสาร สั่งอาหาร และตรวจสอบคำสั่งซื้อผ่านเบราว์เซอร์บนมือถือ',
  ],
  km: [
    'វេទិកាហៅឡាន និងដឹកអាហារ', 'រូបភាពបង្ហាញជាឧទាហរណ៍', 'មើលតួនាទីបុគ្គលិក', 'បើកកម្មវិធីវេប',
    'ផ្ទាំងគ្រប់គ្រងសម្រាប់ម្ចាស់', 'ម្ចាស់អនុម័តគណនីបុគ្គលិកប្រតិបត្តិការ និងបុគ្គលិកសេវាអតិថិជន ដើម្បីឱ្យក្រុមនីមួយៗប្រើកន្លែងធ្វើការផ្ទាល់ខ្លួន។',
    'ផ្ទាំងគ្រប់គ្រងប្រតិបត្តិការ', 'ក្រុមប្រតិបត្តិការប្រើផ្ទាំងគ្រប់គ្រងដាច់ដោយឡែកសម្រាប់ការហៅឡាន និងការដឹកអាហារប្រចាំថ្ងៃ។',
    'ផ្នែកសេវាអតិថិជន', 'បុគ្គលិកជួយឆ្លើយសំណួររបស់អតិថិជនអំពីការធ្វើដំណើរ ឬការបញ្ជាទិញអាហារនៅក្នុងកន្លែងធ្វើការផ្ទាល់ខ្លួន។',
    'កម្មវិធីវេបសម្រាប់អតិថិជន', 'ជ្រើសរើសកន្លែងមកយក ប្រៀបធៀបថ្លៃធ្វើដំណើរ បញ្ជាទិញអាហារ និងពិនិត្យការបញ្ជាទិញតាមកម្មវិធីរុករកលើទូរសព្ទ។',
  ],
  id: [
    'Platform transportasi dan pesan antar makanan', 'Ilustrasi tampilan', 'Lihat peran staf', 'Buka aplikasi web',
    'Panel pemilik', 'Pemilik menyetujui akses staf operasional dan layanan pelanggan agar setiap tim dapat menggunakan ruang kerjanya sendiri.',
    'Panel operasional', 'Tim operasional menggunakan dasbor khusus untuk mengelola kegiatan harian layanan transportasi dan pengantaran makanan.',
    'Layanan pelanggan', 'Staf membantu pelanggan menjawab pertanyaan tentang perjalanan atau pesanan makanan melalui ruang kerja khusus.',
    'Aplikasi web pelanggan', 'Pilih lokasi penjemputan, bandingkan tarif, pesan makanan, dan periksa pesanan melalui peramban ponsel.',
  ],
  es: [
    'Plataforma de transporte y comida a domicilio', 'Imágenes ilustrativas', 'Ver función del equipo', 'Abrir aplicación web',
    'Panel del propietario', 'El propietario aprueba el acceso de los equipos de operaciones y atención al cliente. Cada uno tiene su propio espacio de trabajo.',
    'Panel de operaciones', 'El equipo gestiona las operaciones diarias de transporte y reparto de comida desde un panel específico.',
    'Atención al cliente', 'Los agentes atienden consultas sobre trayectos y pedidos de comida en un espacio dedicado a la asistencia.',
    'Aplicación web para clientes', 'Elige un punto de recogida, compara tarifas, pide comida y consulta tus pedidos desde el navegador del móvil.',
  ],
  fr: [
    'Plateforme de transport et de livraison de repas', 'Visuels illustratifs', 'Découvrir ce rôle', 'Ouvrir l’application web',
    'Espace propriétaire', 'Le propriétaire valide l’accès des équipes d’exploitation et d’assistance à leurs espaces de travail respectifs.',
    'Gestion des opérations', 'L’équipe gère les activités quotidiennes de transport et de livraison de repas depuis un tableau de bord dédié.',
    'Service client', 'Les conseillers répondent aux questions sur les trajets et les commandes de repas depuis un espace dédié.',
    'Application web client', 'Choisissez un lieu de prise en charge, comparez les tarifs, commandez un repas et consultez vos commandes sur votre navigateur mobile.',
  ],
  de: [
    'Plattform für Fahrten und Essenslieferungen', 'Beispielansichten', 'Rolle ansehen', 'Web-App öffnen',
    'Inhaberbereich', 'Der Inhaber gibt die Zugänge für Betrieb und Kundenservice frei. Jedes Team hat seinen eigenen Arbeitsbereich.',
    'Betriebsverwaltung', 'Das Betriebsteam organisiert das Tagesgeschäft für Fahrten und Essenslieferungen über eine eigene Verwaltungsoberfläche.',
    'Kundenservice', 'Das Serviceteam beantwortet in einem eigenen Arbeitsbereich Fragen zu Fahrten und Essensbestellungen.',
    'Web-App für Kunden', 'Im mobilen Browser lassen sich Abholort und Fahrpreis auswählen, Essen bestellen und Bestellungen einsehen.',
  ],
  'pt-BR': [
    'Plataforma de corridas e entrega de refeições', 'Imagens ilustrativas', 'Conhecer a função', 'Abrir aplicativo web',
    'Painel do proprietário', 'O proprietário aprova o acesso das equipes de operações e atendimento aos respectivos espaços de trabalho.',
    'Painel de operações', 'A equipe gerencia as atividades diárias de corridas e entregas de refeições em um painel próprio.',
    'Atendimento ao cliente', 'Os atendentes esclarecem dúvidas sobre corridas e pedidos de comida em um espaço de trabalho dedicado.',
    'Aplicativo web do cliente', 'Escolha o local de embarque, compare tarifas, peça comida e consulte seus pedidos no navegador do celular.',
  ],
}

export function kitaGoLabels(lang) {
  const [type, illustration, preview, open, ...strings] = copy[lang]
  if (strings.length !== roles.length * 2) throw Error('Incomplete Kita GO copy for ' + lang)
  return {
    type, illustration, preview, open,
    ...Object.fromEntries(roles.map((role, i) => [
      role, { title: 'Kita GO · ' + strings[i * 2], body: strings[i * 2 + 1] },
    ])),
  }
}
