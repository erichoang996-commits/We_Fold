// Only the customer app has a public destination. Keep the catalogue and
// shared briefs on this domain for the operational parts of the service.
const screens = {
  owner: [25, 1917, 926],
  driver: [26, 560, 905],
  merchant: [27, 532, 927],
  customer: [28, 557, 899],
}
const roles = Object.keys(screens)
export const kitaGo = roles.map((role) => {
  const [number, width, height] = screens[role]
  return {
    role, width, height, screen: true,
    category: 'kitago',
    kind: 'project',
    cover: `${number}-kita-go-${role}.webp`,
    name: 'Kita GO · ' + role[0].toUpperCase() + role.slice(1),
    url: role === 'customer' ? 'https://go.kitagota.my/ride1/customer/' : '#kita-go-' + role,
  }
})

// Project type, screenshot label, preview, public app, zoom, and the title
// and description for each of the four views, in the order defined above.
const copy = {
  'en': [
    'Ride & food delivery platform', 'Product screenshots', 'View screenshot', 'Open web app', 'Zoom',
    'Owner console', 'The owner can review orders and tickets, track the last seven days of orders and check which payments or refunds need attention.',
    'Driver app', 'Drivers can go online, find orders and check earnings, wallet activity and messages from one home screen.',
    'Merchant onboarding', 'Restaurants enter their city, address and cuisine, add a storefront photo and review the delivery and pickup fees before applying.',
    'Customer web app', 'Customers can book a ride or airport transfer, send a parcel, order food or schedule a pickup. Orders and wallet details are a tap away.',
  ],
  'zh-Hans': [
    '叫车与外卖配送平台', '真实界面截图', '查看原图', '体验网页版', '放大查看',
    '老板管理后台', '老板可查看近 7 天的订单趋势、班次汇总和客服进度，跟进待回复工单、付款审核与退款。',
    '司机接单端', '司机可以上线接单、查找订单，随时查看收入、钱包和消息，还能从首页进入安全中心。',
    '商家入驻系统', '商家填写城市和店铺地址，选择餐饮类型、上传店面照片，确认配送与自取费率后提交审核。',
    '顾客端网页应用', '顾客可以叫车、预约机场接送、同城送件或点外卖，也能在底部导航查看订单、钱包和消息。',
  ],
  'zh-HK': [
    '叫車及外賣平台', '實際介面截圖', '查看原圖', '試用網頁版', '放大檢視',
    '東主管理後台', '東主可查看過去 7 天的訂單走勢、待回覆的查詢、待審核付款及退款事項，亦可查看更次摘要和客服工作情況。',
    '司機接單平台', '司機可上線接單、搜尋訂單，並在首頁查看收入、錢包、安全功能及訊息。',
    '商戶入駐系統', '商戶填寫城市和店舖地址、選擇菜式及上載店面相片，確認外賣配送和自取費率後提交審批。',
    '顧客網頁版', '顧客可以叫車、預約機場接送、安排同城送件或叫外賣，亦可查看訂單、錢包及訊息。',
  ],
  'zh-TW': [
    '叫車與外送平台', '實際介面截圖', '查看原圖', '體驗網頁版', '放大檢視',
    '負責人管理後台', '負責人可以查看近 7 天的訂單趨勢、待回覆工單、待審核款項和待退款項目，也能查看班次摘要與客服工作狀況。',
    '司機接單平台', '司機可以上線接單、搜尋訂單，並從首頁查看收入、錢包、安全功能及訊息。',
    '商家入駐系統', '商家填寫所在城市與店面地址、選擇餐飲類型並上傳店面照片，確認外送與自取費率後送出申請。',
    '顧客網頁版', '顧客可以叫車、預約機場接送、安排市內快遞或訂餐，也能查看訂單、錢包及訊息。',
  ],
  'ms': [
    'Platform e-panggilan dan penghantaran makanan', 'Paparan sebenar aplikasi', 'Lihat tangkapan skrin', 'Buka aplikasi web', 'Zum',
    'Panel pemilik', 'Pemilik boleh menyemak trend pesanan tujuh hari, tiket yang menunggu balasan, pembayaran yang perlu disemak dan bayaran balik yang belum selesai.',
    'Aplikasi pemandu', 'Pemandu boleh mula menerima tempahan, mencari pesanan serta menyemak pendapatan, dompet dan mesej di skrin utama.',
    'Pendaftaran peniaga', 'Peniaga mengisi bandar dan alamat, memilih jenis masakan, memuat naik foto kedai dan menyemak kadar penghantaran serta ambil sendiri sebelum menghantar permohonan.',
    'Aplikasi web pelanggan', 'Pelanggan boleh menempah perjalanan atau pengangkutan lapangan terbang, menghantar bungkusan, memesan makanan dan menyemak pesanan serta dompet.',
  ],
  'ja': [
    '配車・フードデリバリーサービス', '実際の画面', '画面を拡大', 'ウェブ版を開く', '拡大',
    'オーナー管理画面', 'オーナーは直近7日間の注文推移、未返信の問い合わせ、確認待ちの支払い、返金が必要な注文を一覧で把握できます。',
    'ドライバー向けアプリ', 'ホーム画面から受付を開始し、注文の検索、収入やウォレット、メッセージの確認ができます。',
    '加盟店の登録申請', '店舗の所在都市と住所、料理のジャンルを入力し、外観の写真を登録。配達と店頭受取の手数料を確認して審査を申請できます。',
    '利用者向けウェブアプリ', '配車や空港送迎の予約、市内の荷物配送、料理の注文ができ、注文履歴やウォレットもすぐに確認できます。',
  ],
  'ko': [
    '차량 호출 및 음식 배달 플랫폼', '실제 서비스 화면', '화면 확대', '웹 앱 열기', '확대',
    '사업주 관리 화면', '사업주는 최근 7일간의 주문 추이, 답변 대기 중인 문의, 검토가 필요한 결제와 환불할 주문을 한눈에 볼 수 있습니다.',
    '기사용 앱', '홈 화면에서 운행을 시작하고 주문을 검색하거나 수입, 지갑 및 메시지를 확인할 수 있습니다.',
    '가맹점 입점 신청', '도시와 매장 주소, 음식 종류를 입력하고 매장 사진을 첨부한 후 배달 및 포장 수수료를 확인하고 심사를 신청합니다.',
    '고객용 웹 앱', '차량 호출과 공항 픽업 예약, 시내 배송, 음식 주문을 한곳에서 이용하고 주문 내역과 지갑도 확인할 수 있습니다.',
  ],
  'vi': [
    'Nền tảng đặt xe và giao đồ ăn', 'Ảnh chụp giao diện thực tế', 'Xem ảnh gốc', 'Mở ứng dụng web', 'Phóng to',
    'Trang quản lý của chủ doanh nghiệp', 'Chủ doanh nghiệp xem xu hướng đơn hàng trong 7 ngày qua, yêu cầu chờ trả lời, thanh toán cần kiểm tra và khoản cần hoàn tiền.',
    'Ứng dụng tài xế', 'Tài xế có thể bật trạng thái nhận đơn, tìm đơn và kiểm tra thu nhập, ví cùng tin nhắn ngay trên màn hình chính.',
    'Đăng ký cửa hàng', 'Chủ quán nhập thành phố và địa chỉ, chọn loại món ăn, tải ảnh mặt tiền và kiểm tra phí giao hàng cũng như phí tự lấy trước khi gửi duyệt.',
    'Ứng dụng web cho khách', 'Khách có thể đặt xe, hẹn đón tại sân bay, gửi hàng nội thành hoặc đặt món và xem đơn hàng, ví hay tin nhắn.',
  ],
  'th': [
    'แพลตฟอร์มเรียกรถและสั่งอาหาร', 'ภาพหน้าจอจริง', 'ดูภาพขนาดเต็ม', 'เปิดเว็บแอป', 'ขยาย',
    'ระบบสำหรับเจ้าของกิจการ', 'เจ้าของดูแนวโน้มคำสั่งซื้อในช่วง 7 วันที่ผ่านมา คำถามที่รอตอบ การชำระเงินที่รอตรวจสอบ และรายการที่รอคืนเงินได้ในหน้าเดียว',
    'แอปสำหรับคนขับ', 'คนขับเปิดรับงาน ค้นหาคำสั่งซื้อ ตรวจสอบรายได้ กระเป๋าเงิน และข้อความได้จากหน้าหลัก',
    'ระบบสมัครร้านค้า', 'ร้านค้ากรอกเมืองและที่อยู่ เลือกประเภทอาหาร เพิ่มรูปหน้าร้าน และตรวจสอบค่าธรรมเนียมการจัดส่งและการรับเองก่อนส่งใบสมัคร',
    'เว็บแอปสำหรับลูกค้า', 'ลูกค้าเรียกรถ จองรถรับส่งสนามบิน ส่งพัสดุในเมือง หรือสั่งอาหารได้ พร้อมดูรายการสั่งซื้อ กระเป๋าเงิน และข้อความ',
  ],
  'km': [
    'វេទិកាហៅឡាន និងដឹកអាហារ', 'រូបថតអេក្រង់ពិត', 'មើលរូបភាពធំ', 'បើកកម្មវិធីវេប', 'ពង្រីក',
    'ផ្ទាំងគ្រប់គ្រងសម្រាប់ម្ចាស់', 'ម្ចាស់អាចពិនិត្យមើលការបញ្ជាទិញក្នុងរយៈពេល ៧ ថ្ងៃចុងក្រោយ សំណើដែលរង់ចាំការឆ្លើយតប ការទូទាត់ដែលត្រូវពិនិត្យ និងប្រាក់ដែលត្រូវបង្វិលសង។',
    'កម្មវិធីសម្រាប់អ្នកបើកបរ', 'អ្នកបើកបរអាចបើកទទួលការងារ ស្វែងរកការបញ្ជាទិញ និងមើលប្រាក់ចំណូល កាបូបប្រាក់ និងសារនៅលើទំព័រដើម។',
    'ការចុះឈ្មោះហាង', 'ម្ចាស់ហាងបញ្ចូលក្រុង អាសយដ្ឋាន និងប្រភេទម្ហូប បន្ថែមរូបថតមុខហាង និងពិនិត្យថ្លៃសេវាដឹកជញ្ជូននិងមកយកផ្ទាល់ មុនផ្ញើពាក្យស្នើសុំ។',
    'កម្មវិធីវេបសម្រាប់អតិថិជន', 'អតិថិជនអាចហៅឡាន កក់សេវាដឹកទៅព្រលានយន្តហោះ ផ្ញើកញ្ចប់ក្នុងក្រុង បញ្ជាទិញអាហារ និងមើលការបញ្ជាទិញ កាបូបប្រាក់ និងសារ។',
  ],
  'id': [
    'Platform transportasi dan pesan antar makanan', 'Tangkapan layar aplikasi', 'Lihat layar penuh', 'Buka aplikasi web', 'Perbesar',
    'Panel pemilik', 'Pemilik dapat melihat tren pesanan selama tujuh hari terakhir, tiket yang belum dijawab, pembayaran yang perlu diperiksa, dan pengembalian dana yang tertunda.',
    'Aplikasi pengemudi', 'Pengemudi dapat mengaktifkan penerimaan pesanan, mencari pesanan, dan melihat penghasilan, dompet, serta pesan dari layar utama.',
    'Pendaftaran mitra usaha', 'Pemilik usaha mengisi kota dan alamat, memilih jenis masakan, mengunggah foto toko, lalu memeriksa biaya pengantaran dan pengambilan sebelum mengajukan pendaftaran.',
    'Aplikasi web pelanggan', 'Pelanggan dapat memesan kendaraan, antar jemput bandara atau makanan, mengirim paket dalam kota serta memeriksa pesanan dan dompet.',
  ],
  'es': [
    'Plataforma de transporte y comida a domicilio', 'Capturas de pantalla reales', 'Ver captura', 'Abrir aplicación web', 'Ampliar',
    'Panel del propietario', 'El propietario puede consultar los pedidos de los últimos siete días, las consultas sin responder, los pagos pendientes de revisión y los reembolsos por tramitar.',
    'Aplicación para conductores', 'Los conductores se conectan para recibir solicitudes, buscan pedidos y consultan ingresos, saldo y mensajes desde la pantalla de inicio.',
    'Registro de comercios', 'El restaurante indica la ciudad, la dirección y el tipo de cocina, sube una foto del local y revisa las tarifas de entrega y recogida antes de enviar la solicitud.',
    'Aplicación web para clientes', 'Los clientes pueden reservar viajes o traslados al aeropuerto, enviar paquetes, pedir comida y consultar sus pedidos y su saldo.',
  ],
  'fr': [
    'Plateforme de transport et de livraison de repas', 'Captures d’écran du service', 'Agrandir la capture', 'Ouvrir l’application web', 'Agrandir',
    'Espace propriétaire', 'Le propriétaire peut suivre les commandes des sept derniers jours, les demandes en attente de réponse, les paiements à vérifier et les remboursements à effectuer.',
    'Application chauffeur', 'Les chauffeurs se rendent disponibles, recherchent des commandes et consultent leurs revenus, leur portefeuille et leurs messages depuis l’accueil.',
    'Inscription des restaurants', 'Le restaurant indique sa ville, son adresse et sa spécialité, ajoute une photo de la devanture et vérifie les frais de livraison et de retrait avant d’envoyer sa demande.',
    'Application web client', 'Les clients peuvent réserver un trajet ou un transfert aéroport, envoyer un colis et commander un repas. Ils retrouvent aussi leurs commandes et leur portefeuille.',
  ],
  'de': [
    'Plattform für Fahrten und Essenslieferungen', 'Originalansichten', 'Bild vergrößern', 'Web-App öffnen', 'Vergrößern',
    'Inhaberbereich', 'Der Inhaber sieht die Bestellungen der letzten sieben Tage, offene Anfragen, zu prüfende Zahlungen und ausstehende Erstattungen.',
    'Fahrer-App', 'Fahrer können sich verfügbar melden, Aufträge suchen und auf der Startseite Einnahmen, Guthaben und Nachrichten einsehen.',
    'Händlerregistrierung', 'Restaurants geben Ort, Adresse und Küchenrichtung an, laden ein Foto hoch und prüfen vor dem Absenden die Gebühren für Lieferung und Abholung.',
    'Web-App für Kunden', 'Kunden können Fahrten und Flughafentransfers buchen, Pakete verschicken, Essen bestellen und ihre Bestellungen und ihr Guthaben einsehen.',
  ],
  'pt-BR': [
    'Plataforma de corridas e entrega de refeições', 'Capturas de tela do aplicativo', 'Ampliar imagem', 'Abrir aplicativo web', 'Ampliar',
    'Painel do proprietário', 'O proprietário acompanha os pedidos dos últimos sete dias, os chamados sem resposta, os pagamentos em análise e os reembolsos pendentes.',
    'Aplicativo do motorista', 'O motorista fica disponível para receber pedidos, busca corridas e consulta ganhos, carteira e mensagens na tela inicial.',
    'Cadastro de estabelecimentos', 'O restaurante informa a cidade, o endereço e a culinária, envia uma foto da fachada e confere as taxas de entrega e retirada antes de solicitar a aprovação.',
    'Aplicativo web do cliente', 'O cliente pode pedir uma corrida, agendar um traslado para o aeroporto, enviar encomendas, pedir comida e consultar pedidos e saldo.',
  ],
}

export function kitaGoLabels(lang) {
  const [type, screenLabel, preview, open, zoom, ...strings] = copy[lang]
  if (strings.length !== roles.length * 2) throw Error('Incomplete Kita GO copy for ' + lang)
  return {
    type, screenLabel, preview, open, zoom,
    ...Object.fromEntries(roles.map((role, i) => [
      role, { title: 'Kita GO · ' + strings[i * 2], body: strings[i * 2 + 1] },
    ])),
  }
}
