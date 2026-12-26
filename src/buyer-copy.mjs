// Each row has a question followed by the three examples shown in reading order.
// The final line labels the optional payment example in the calculator.
export const buyerCopy = {}
function add(lang, text) {
  const rows = text.trim().split('\n')
  const payment = rows.pop()
  const guides = rows.map(line => line.split('|'))
  if (!payment || guides.length !== 3 || guides.some(row => row.length !== 4 || row.some(x => !x)))
    throw Error('Incomplete buying guide for ' + lang)
  const [design, shop, seo] = guides
  buyerCopy[lang] = { 'web-design': design, ecommerce: shop, seo, payment }
}

add('en', `
How much does a website cost in Malaysia?|Running a workshop? Put the date, benefits and sign-up button on one page that matches your ad.|For a renovation firm, give visitors separate pages for services and finished projects. Let them request a quote after viewing the work.|For a design studio, reveal the gallery as visitors scroll and keep the WhatsApp button easy to reach on mobile.
Do you need a catalogue, checkout or a store dashboard?|A made-to-measure desk needs a custom quote. Show the finishes and ask for the dimensions before pricing it.|For a fixed-price lamp, let shoppers pick a product, check the cart and continue to checkout.|If staff change stock every day, plan how they will edit products and find orders after a sale.
What goes into a monthly SEO report?|Example search “kitchen renovation cost Kuala Lumpur”. Compare impressions and clicks for the service page with the previous month.|If people see the result but rarely click, test a title about pricing. Explain how materials and room size affect the quote.|If visits increase, check how many people submit a brief. Count WhatsApp clicks separately from confirmed enquiries.
How would I pay for a business website?
`)
add('zh-Hans', `
在马来西亚做一个网站要多少钱？|只推广一场课程？把日期、课程亮点和报名按钮放在同一页，顾客从广告点进来就能报名。|装修公司可以用独立页面介绍服务、展示完工项目。顾客看完实景后就能提交户型和需求。|如果你靠作品接单，可以用滚动动效逐步展示项目，让手机访客看完就能点 WhatsApp 咨询。
产品目录、网店和电商后台怎么选？|定制餐桌要先量尺寸。先展示款式和材质，让顾客看完再询价。|台灯按件定价，顾客可以选商品、核对购物车，再进入结账流程。|员工每天要改库存、查订单，就需要把商品管理和订单查询一起规划好。
SEO 月报能告诉我什么？|假设顾客搜索“吉隆坡厨房装修多少钱”，先核对服务页的展示次数和点击次数，与上月比较。|如果看见的人多、点击少，可以测试更明确的价格标题，并在页面解释面积和用料如何影响报价。|如果访问量增加，再对比收到多少份有效询价。WhatsApp 按钮点击和真正收到的咨询分开统计。
商业网站的订金和尾款怎么算？
`)
add('zh-HK', `
整一個公司網站要幾錢？|推廣一場工作坊，可將日期、賣點和報名掣放在同一頁，方便由廣告入來的訪客即時報名。|裝修公司可分頁介紹服務和完工相片，讓客人睇完實例再提交單位資料索取報價。|設計工作室可隨捲動逐步展示作品，手機版保留清晰的 WhatsApp 查詢入口。
產品目錄、網店還是管理後台？|訂造傢俬要先度尺。列出物料和款式，方便客人按需要查詢。|定價貨品可讓客人揀款、核對購物車，再前往結帳。|每日要更新存貨和跟進訂單，就要規劃同事如何管理產品和查單。
每月 SEO 報告可以點用？|以「香港廚房裝修價錢」為例，比較服務頁今個月和上個月的曝光及點擊次數。|曝光多但少人點擊，可測試以收費為題的標題，並解釋面積和物料如何影響報價。|再核對實際收到的查詢，將 WhatsApp 點擊和已收到的訊息分開統計。
公司網站的訂金和尾數點計？
`)
add('zh-TW', `
架設一個網站要多少錢？|推廣單場講座時，讓訪客從廣告直接看到時間、課程重點與報名按鈕。|室內設計公司可分頁介紹服務與完工照，讓屋主看完案例再填寫需求。|靠作品接案的工作室，可利用捲動效果呈現作品，同時保留手機版的聯絡入口。
該選商品型錄、購物網站還是電商後台？|訂製家具要先確認尺寸。先展示材質和款式，再請顧客詢價。|固定售價的燈具可讓顧客挑選商品、查看購物車並結帳。|若每天都要更新庫存、查訂單，請一併規劃後台管理流程。
每月的 SEO 報告怎麼看？|以「台北廚房裝修費用」為例，比較服務頁本月與上月的曝光和點擊次數。|若曝光高、點擊少，可測試費用導向的標題，並解釋坪數與建材如何影響報價。|接著確認實際收到多少詢價單，把 WhatsApp 點擊和有效詢問分開計算。
企業網站的訂金與尾款怎麼算？
`)
add('ms', `
Berapakah kos membina laman web di Malaysia?|Untuk satu bengkel, paparkan tarikh, manfaat dan butang daftar pada halaman yang dipautkan dalam iklan.|Kontraktor boleh mengasingkan senarai servis dan galeri projek supaya pemilik rumah boleh meminta sebut harga selepas melihat hasil kerja.|Studio reka bentuk boleh memaparkan projek semasa pelawat menatal dan memudahkan mereka menghubungi anda melalui WhatsApp.
Katalog, kedai atau sistem pengurusan?|Meja tempahan memerlukan ukuran. Tunjukkan pilihan bahan sebelum pelanggan meminta harga.|Untuk lampu berharga tetap, pelanggan boleh memilih produk, menyemak troli dan meneruskan pesanan.|Jika stok berubah setiap hari, rancang cara staf mengemas kini produk dan menyemak pesanan.
Apa yang boleh dipelajari daripada laporan SEO bulanan?|Contohnya, bandingkan paparan dan klik bulan ini dengan bulan lalu untuk carian “kos ubah suai dapur KL”.|Jika paparan tinggi tetapi klik rendah, uji tajuk tentang kos. Terangkan kesan saiz dapur dan bahan pada harga.|Semak berapa banyak borang diterima. Asingkan klik WhatsApp daripada pertanyaan sebenar.
Bagaimana deposit dan baki laman web perniagaan dikira?
`)
add('ja', `
ホームページの制作費はいくら？|単発の講座なら、広告のリンク先に日程と内容、申込ボタンをまとめます。|リフォーム会社なら、サービスと施工事例を別ページで紹介し、事例から見積もり依頼へ案内します。|デザイン事務所なら、スクロールに合わせて作品を見せ、スマホでの問い合わせを簡単にします。
商品カタログ、通販サイト、管理システムの選び方|注文家具は素材を紹介し、寸法を確認してから見積もります。|定価の照明なら、商品選択からカート確認、購入手続きまで用意します。|在庫が毎日変わるなら、商品編集と注文検索の流れも設計します。
月次 SEO レポートの見方は？|「東京 キッチン リフォーム 費用」を例に、サービスページの表示回数とクリック数を前月と比べます。|表示が多くクリックが少なければ、費用を含むタイトルを試し、広さや材料と価格の関係を説明します。|訪問後のフォーム送信数を確認します。WhatsApp のクリックと実際の相談は別に数えます。
企業サイトの着手金と残額の計算例
`)
add('ko', `
홈페이지 제작 비용은 얼마인가요?|한 번 열리는 강좌는 광고와 연결된 한 페이지에 일정과 장점, 신청 버튼을 담습니다.|인테리어 업체는 서비스와 시공 사례를 각각 보여 주고 사례를 본 고객이 바로 견적을 요청하게 합니다.|디자인 스튜디오는 스크롤에 따라 작품을 보여 주고 휴대폰에서 쉽게 문의할 수 있게 합니다.
카탈로그, 쇼핑몰, 관리 시스템 중 무엇이 필요할까요?|맞춤 가구는 소재를 먼저 보여 주고 치수를 확인한 뒤 견적을 냅니다.|정가 상품은 상품 선택부터 장바구니 확인과 결제까지 연결합니다.|재고가 매일 바뀐다면 직원이 상품을 수정하고 주문을 조회하는 과정도 설계합니다.
월간 SEO 보고서는 어떻게 읽나요?|예를 들어 ‘서울 주방 리모델링 비용’ 검색에서 서비스 페이지 노출과 클릭을 지난달과 비교합니다.|노출에 비해 클릭이 적다면 비용을 담은 제목을 시험하고 면적과 자재에 따른 가격 차이를 설명합니다.|양식이 실제로 몇 건 접수됐는지 확인하고 WhatsApp 클릭과 실제 문의를 구분합니다.
기업 홈페이지 계약금과 잔금 계산 예시
`)
add('id', `
Berapa biaya pembuatan website?|Untuk satu lokakarya, tampilkan jadwal, manfaat dan tombol daftar di halaman tujuan iklan.|Kontraktor bisa memisahkan halaman layanan dan hasil renovasi agar pengunjung dapat meminta penawaran setelah melihat proyek.|Studio desain bisa menampilkan karya saat halaman digulir dan menjaga tombol WhatsApp mudah dijangkau di ponsel.
Katalog, toko online atau sistem pengelolaan?|Untuk meja pesanan, tunjukkan bahan lalu minta ukuran sebelum memberi harga.|Untuk produk berharga tetap, arahkan pembeli dari pilihan barang ke keranjang dan pembayaran.|Jika stok berubah setiap hari, rencanakan cara staf menyunting produk dan mencari pesanan.
Bagaimana membaca laporan SEO bulanan?|Misalnya, bandingkan tayangan dan klik untuk “biaya renovasi dapur Jakarta” dengan bulan lalu.|Jika banyak tayangan tetapi sedikit klik, uji judul tentang biaya. Jelaskan pengaruh bahan dan luas dapur pada harga.|Periksa formulir yang masuk. Hitung klik WhatsApp terpisah dari pertanyaan yang benar-benar diterima.
Contoh uang muka dan sisa pembayaran website bisnis
`)
add('vi', `
Thiết kế website hết bao nhiêu tiền?|Với một buổi học, hãy đặt lịch, nội dung và nút đăng ký ngay trên trang đích của quảng cáo.|Đơn vị thi công có thể tách trang dịch vụ và công trình để khách xem ảnh thực tế rồi yêu cầu báo giá.|Studio thiết kế có thể giới thiệu từng dự án khi khách cuộn trang và giữ nút liên hệ dễ thấy trên điện thoại.
Nên chọn danh mục, cửa hàng hay hệ thống quản lý?|Bàn đặt riêng cần có kích thước. Cho khách xem vật liệu trước khi yêu cầu báo giá.|Với đèn có giá cố định, khách có thể chọn sản phẩm, kiểm tra giỏ hàng và thanh toán.|Nếu tồn kho thay đổi mỗi ngày, hãy tính cả cách nhân viên sửa sản phẩm và tìm đơn hàng.
Đọc báo cáo SEO tháng như thế nào?|Ví dụ với “chi phí sửa bếp Hà Nội”, so sánh lượt hiển thị và lượt nhấp của trang dịch vụ với tháng trước.|Nếu nhiều người thấy nhưng ít người nhấp, thử tiêu đề nói về giá. Giải thích tác động của diện tích và vật liệu đến chi phí.|Đối chiếu số yêu cầu đã nhận. Tách lượt nhấp WhatsApp khỏi số khách thực sự nhắn tin.
Cách tính tiền cọc và số dư cho website doanh nghiệp
`)
add('th', `
ทำเว็บไซต์ราคาเท่าไร?|หากโปรโมตเวิร์กช็อปครั้งเดียว ให้แสดงวันจัดงาน จุดเด่น และปุ่มสมัครในหน้าเดียวที่เชื่อมจากโฆษณา|บริษัทรับเหมาแยกหน้าบริการและผลงานได้ เพื่อให้ลูกค้าดูภาพจริงก่อนขอใบเสนอราคา|สตูดิโอออกแบบใช้เอฟเฟกต์ขณะเลื่อนดูผลงาน และวางปุ่มติดต่อให้กดง่ายบนมือถือ
ควรเลือกแคตตาล็อก ร้านค้า หรือระบบหลังบ้าน?|โต๊ะสั่งทำต้องทราบขนาด แสดงวัสดุให้เลือกก่อนขอราคา|สินค้าราคาคงที่ให้ลูกค้าเลือกสินค้า ตรวจตะกร้าและไปหน้าชำระเงินได้|หากสต็อกเปลี่ยนทุกวัน ควรวางขั้นตอนแก้ไขสินค้าและค้นหาคำสั่งซื้อให้พนักงาน
อ่านรายงาน SEO ประจำเดือนอย่างไร?|ลองเปรียบเทียบยอดแสดงผลและยอดคลิกของหน้าบริการสำหรับคำค้น “ราคารีโนเวทครัว กรุงเทพ” กับเดือนก่อน|หากมีการแสดงผลมากแต่คลิกน้อย ทดลองใช้ชื่อหน้าที่กล่าวถึงราคาและอธิบายผลของขนาดกับวัสดุต่อต้นทุน|ตรวจจำนวนแบบฟอร์มที่ได้รับจริง แยกยอดคลิก WhatsApp ออกจากจำนวนข้อความสอบถาม
ตัวอย่างเงินมัดจำและยอดคงเหลือสำหรับเว็บไซต์ธุรกิจ
`)
add('km', `
តើការបង្កើតគេហទំព័រមានតម្លៃប៉ុន្មាន?|សម្រាប់សិក្ខាសាលាមួយ ដាក់កាលបរិច្ឆេទ អត្ថប្រយោជន៍ និងប៊ូតុងចុះឈ្មោះនៅលើទំព័រដែលភ្ជាប់ពីការផ្សាយពាណិជ្ជកម្ម។|ក្រុមហ៊ុនសំណង់អាចបែងចែកទំព័រសេវាកម្ម និងរូបភាពគម្រោង ដើម្បីឱ្យអតិថិជនស្នើសុំតម្លៃក្រោយមើលស្នាដៃ។|ស្ទូឌីយោអាចបង្ហាញស្នាដៃពេលរំកិលទំព័រ និងដាក់ប៊ូតុងទាក់ទងឱ្យងាយចុចតាមទូរសព្ទ។
តើត្រូវការកាតាឡុក ហាងអនឡាញ ឬប្រព័ន្ធគ្រប់គ្រង?|តុធ្វើតាមបញ្ជាត្រូវការទំហំ។ បង្ហាញសម្ភារៈសិន រួចសុំទំហំដើម្បីកំណត់តម្លៃ។|សម្រាប់ទំនិញតម្លៃថេរ អតិថិជនអាចជ្រើសរើស ពិនិត្យកន្ត្រក ហើយបន្តទៅទូទាត់។|បើស្តុកផ្លាស់ប្តូររាល់ថ្ងៃ ត្រូវរៀបចំវិធីកែផលិតផល និងរកការបញ្ជាទិញសម្រាប់បុគ្គលិក។
តើត្រូវអានរបាយការណ៍ SEO ប្រចាំខែដូចម្តេច?|ឧទាហរណ៍ ពាក្យស្វែងរក «តម្លៃជួសជុលផ្ទះបាយ ភ្នំពេញ»។ ប្រៀបធៀបចំនួនបង្ហាញ និងចុចជាមួយខែមុន។|បើការបង្ហាញច្រើនតែចុចតិច សាកល្បងចំណងជើងដែលនិយាយពីតម្លៃ និងពន្យល់ពីទំហំ និងសម្ភារៈ។|ពិនិត្យសំណើដែលបានទទួល។ រាប់ការចុច WhatsApp ដាច់ពីសារសួរព័ត៌មានពិតប្រាកដ។
ឧទាហរណ៍ប្រាក់កក់ និងប្រាក់នៅសល់សម្រាប់គេហទំព័រអាជីវកម្ម
`)
add('es', `
¿Cuánto cuesta crear una página web?|Para un taller, reúne la fecha, las ventajas y el botón de inscripción en la página del anuncio.|Una empresa de reformas puede separar los servicios de las obras terminadas y ofrecer un presupuesto después de la galería.|Un estudio puede mostrar proyectos al desplazarse por la página y facilitar el contacto por WhatsApp desde el móvil.
¿Catálogo, tienda o panel de gestión?|Para una mesa a medida, muestra los materiales y pide las dimensiones antes de dar un precio.|Si vendes lámparas a precio fijo, permite elegir un modelo, revisar el carrito y pasar al pago.|Si el inventario cambia a diario, define cómo editar productos y buscar pedidos.
¿Qué muestra un informe mensual de SEO?|Para una búsqueda como «precio reforma cocina Madrid», compara las impresiones y los clics de la página con el mes anterior.|Si hay muchas impresiones y pocos clics, prueba un título sobre precios. Explica cómo influyen los metros cuadrados y los materiales.|Comprueba cuántos formularios recibiste. Cuenta los clics de WhatsApp por separado de las consultas reales.
Ejemplo de anticipo y saldo de una web de empresa
`)
add('fr', `
Combien coûte un site internet ?|Pour un atelier, réunissez la date, les avantages et le bouton d’inscription sur la page liée à la publicité.|Une entreprise de rénovation peut séparer les prestations des réalisations et proposer un devis après les photos.|Un studio peut dévoiler ses projets au fil du défilement et garder un accès facile à WhatsApp sur mobile.
Catalogue, boutique ou interface de gestion ?|Pour une table sur mesure, présentez les matériaux et demandez les dimensions avant de chiffrer le projet.|Pour une lampe à prix fixe, laissez le client choisir, vérifier le panier et passer au paiement.|Si le stock change chaque jour, prévoyez la modification des fiches et le suivi des commandes.
Comment lire un bilan SEO mensuel ?|Pour la requête « prix rénovation cuisine Lyon », comparez les impressions et les clics de la page au mois précédent.|Si les impressions sont nombreuses et les clics rares, testez un titre sur le prix. Détaillez le rôle de la surface et des matériaux.|Vérifiez les formulaires reçus. Comptez séparément les clics sur WhatsApp et les demandes réelles.
Exemple d’acompte et de solde pour un site professionnel
`)
add('de', `
Was kostet eine Website?|Für einen Workshop genügt oft eine Seite mit Termin, Vorteilen und Anmeldung, direkt aus der Anzeige erreichbar.|Ein Handwerksbetrieb kann Leistungen und fertige Projekte getrennt zeigen und nach den Bildern eine Angebotsanfrage anbieten.|Ein Designstudio kann Arbeiten beim Scrollen einblenden und den Kontakt per WhatsApp auf dem Handy leicht erreichbar machen.
Katalog, Onlineshop oder Warenverwaltung?|Für einen Tisch nach Maß zeigen Sie Materialien und fragen vor dem Angebot nach den Maßen.|Bei Lampen zum Festpreis können Kunden ein Produkt wählen, den Warenkorb prüfen und zur Kasse gehen.|Wenn sich der Bestand täglich ändert, planen Sie auch die Produktpflege und die Suche nach Bestellungen ein.
Was zeigt ein monatlicher SEO-Bericht?|Vergleichen Sie etwa für „Küchenrenovierung Kosten Berlin“ die Impressionen und Klicks der Leistungsseite mit dem Vormonat.|Viele Impressionen und wenige Klicks? Testen Sie einen Titel mit Preisbezug und erklären Sie, wie Fläche und Material den Preis beeinflussen.|Prüfen Sie die eingegangenen Formulare. Zählen Sie WhatsApp-Klicks getrennt von echten Anfragen.
Beispiel für Anzahlung und Restbetrag einer Firmenwebsite
`)
add('pt-BR', `
Quanto custa criar um site?|Para uma oficina, reúna a data, os benefícios e o botão de inscrição na página do anúncio.|Uma empresa de reformas pode separar serviços e projetos concluídos e oferecer um orçamento depois das fotos.|Um estúdio pode revelar trabalhos durante a rolagem e facilitar o contato por WhatsApp no celular.
Catálogo, loja ou painel de gestão?|Para uma mesa sob medida, mostre os materiais e peça as dimensões antes de passar o preço.|Para uma luminária de preço fixo, permita escolher o produto, revisar o carrinho e seguir para o pagamento.|Se o estoque muda todo dia, planeje como a equipe vai editar produtos e consultar pedidos.
Como ler o relatório mensal de SEO?|Para uma busca como “preço reforma de cozinha São Paulo”, compare impressões e cliques da página com o mês anterior.|Se houver muitas impressões e poucos cliques, teste um título sobre preço. Explique como a área e os materiais afetam o custo.|Confira os formulários recebidos. Conte os cliques no WhatsApp separadamente das consultas reais.
Exemplo de entrada e saldo de um site empresarial
`)
