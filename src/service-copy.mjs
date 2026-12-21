// Each locale has its own positioning and buying guidance. Rates stay in the catalogue.
export const specialties = {
  'web-design': { demo: 'business', items: ['business', 'motionSite', 'interactiveSite', 'web'] },
  ecommerce: { demo: 'shop', items: ['catalog', 'shop', 'storeSystem', 'shopCare'] },
  seo: { demo: 'seo', items: ['audit', 'localProfile', 'localeSeo', 'seo', 'tracking'] },
}
export const serviceCopy = {}
function add(lang, block) {
  const [titles, pitch, ...lines] = block.trim().split('\n')
  const [home, ...names] = titles.split('|')
  if (lines.length !== 3 || names.length !== 3 || !pitch.includes('SEO')) throw Error(lang)
  const copy = serviceCopy[lang] = { home, pitch }
  Object.keys(specialties).forEach((key, i) => {
    const [intro, advice] = lines[i].split('|')
    if (!names[i] || !intro || !advice) throw Error(lang + '/' + key)
    copy[key] = { title: names[i], intro, advice }
  })
}

add('en', `
Eric · Freelance Web Design & SEO in Malaysia|Business website design|E-commerce website development|Local & multilingual SEO
I’m a freelance web designer in Malaysia. I build websites and online stores, and help businesses worldwide get found through SEO.
Give visitors a clear route from your services to an enquiry. I design and build mobile-friendly websites with you, from the first draft to launch.|For a service business, start with your offer, who you help and how to get a price. Bring a service list, two photos you own and a typical customer question. I’ll map the pages and test the enquiry form with you.
Let shoppers compare products, choose options and check out on their phones. I help you decide which parts of the store you need to manage yourself.|If every order needs a custom price, a catalogue with an enquiry form may be enough. For online sales, bring a sample product, delivery areas and payment requirements. We’ll agree on checkout, stock and order handling before development.
Find out how customers search for your business. I check which pages search engines can read and improve the wording for each market and language.|Start with one service and one market. Match the page to the customer’s question, then compare search impressions, clicks and genuine enquiries. Rankings can change. I don’t guarantee a particular position.
`)
add('zh-Hans', `
马来西亚自由网站设计师 Eric 与 SEO 服务|企业网站设计与开发|电商网站设计与开发|本地与多语言 SEO 优化
我是马来西亚的独立网站设计师，为全球客户制作企业官网、线上商店，并通过 SEO 帮助顾客找到你的业务。
顾客打开网站后，能看懂你的服务、判断是否适合自己，再轻松询价。我直接负责页面规划、手机端设计、开发和上线。|准备一份服务清单、两张可公开的照片，以及顾客最常问的问题。例如装修公司可以先展示施工范围和报价依据，再让顾客通过 WhatsApp 发送尺寸。上线前我们会一起测试询价流程。
让顾客在手机上比较商品、选择规格和结账。我会根据你的收款与发货方式，帮你选合适的商品目录、网店或电商管理系统。|如果每笔订单都要单独报价，可以先用产品目录配询价表单。想直接收款，请准备一件商品的规格、配送地区和付款需求。开发前一起确定库存、支付接入和订单处理范围。
顾客用什么词找你的服务？我会检查网页能否被搜索引擎读取，并按目标地区和语言调整页面标题、内容和站内链接。|先选一项服务和一个市场。例如顾客搜“吉隆坡装修价格”，就用真实的计价依据回答问题。后续对照搜索曝光、点击和有效询价，找出值得继续优化的页面。搜索排名会变化，无法保证特定名次。
`)
add('zh-HK', `
馬來西亞自由身網頁設計師 Eric 及 SEO 服務|企業網頁設計及開發|網店設計及開發|本地及多語言 SEO 服務
我在馬來西亞為世界各地的商戶設計網站、開發網店，並透過 SEO 讓更多顧客找到你的服務。
讓顧客在手機了解你的服務，再直接查詢報價。我會跟你商討內容，負責設計、開發及上線。|準備服務清單、兩張可公開的相片及顧客常問的問題。我會先規劃頁面，再跟你一起測試查詢流程。
讓顧客在手機比較貨品、選擇款式及結帳。我會按你的收款及送貨方式規劃網店。|如果每張訂單要獨立報價，可先用產品目錄配合查詢表格。計劃在網上收款，請準備貨品規格、送貨範圍及付款要求，開發前確認庫存及訂單流程。
了解顧客用甚麼字眼搜尋你的服務。我會檢查網頁能否被收錄，再按地區及語言改善標題和內容。|先從一項服務及一個市場入手，回答顧客的實際問題，再比較搜尋曝光、點擊及有效查詢。排名會變動，無法保證指定名次。
`)
add('zh-TW', `
馬來西亞接案網頁設計師 Eric 與 SEO 服務|企業官網設計與開發|購物網站設計與開發|在地與多語系 SEO 優化
我是住在馬來西亞的自由接案設計師，為全球客戶製作官網與購物網站，並透過 SEO 協助顧客找到你的服務。
讓訪客從手機看懂你的服務並主動詢價。我會直接與你討論內容，負責網站規劃、設計、開發與上線。|準備服務清單、兩張可公開的照片及顧客常問的問題。我會先規劃網頁，再與你一起測試詢價流程。
讓顧客在手機比較商品、挑選規格並結帳。我會依照你的金流與物流需求規劃購物網站。|客製商品若需個別報價，可以先用型錄搭配詢價表單。想直接收款，請準備商品規格、配送地區及付款方式，開發前確認庫存與訂單管理需求。
了解顧客如何搜尋你的服務。我會檢查網站能否被檢索，並依照目標市場與語言調整標題及內容。|從一項服務與一個市場開始，回答顧客真正關心的問題，再追蹤搜尋曝光、點擊與有效詢價。排名會變動，無法保證特定名次。
`)
add('ms', `
Pereka web bebas di Malaysia dan SEO|Reka bentuk laman web perniagaan|Pembangunan kedai dalam talian|SEO tempatan dan pelbagai bahasa
Saya pereka web bebas di Malaysia. Saya membina laman dan kedai dalam talian serta membantu perniagaan di seluruh dunia melalui SEO.
Bantu pelanggan memahami perkhidmatan anda dan meminta sebut harga melalui telefon. Saya urus reka bentuk, pembangunan dan pelancaran laman.|Sediakan senarai perkhidmatan, dua gambar milik anda dan soalan yang kerap ditanya. Kita akan susun halaman dan uji borang pertanyaan bersama.
Pelanggan boleh membandingkan produk, memilih variasi dan membuat pesanan melalui telefon. Saya merancang kedai mengikut cara anda menerima bayaran dan menghantar produk.|Jika setiap pesanan perlu sebut harga, katalog dengan borang pertanyaan mungkin memadai. Untuk jualan dalam talian, sediakan contoh produk, kawasan penghantaran dan kaedah bayaran. Kita tentukan pengurusan stok dan pesanan sebelum mula.
Ketahui cara pelanggan mencari perniagaan anda. Saya semak kebolehcapaian halaman oleh enjin carian dan sesuaikan kandungan mengikut bahasa serta pasaran.|Mulakan dengan satu perkhidmatan dan satu pasaran. Jawab soalan pelanggan, kemudian bandingkan paparan, klik dan pertanyaan sebenar. Kedudukan carian berubah dan tidak boleh dijamin.
`)
add('vi', `
Thiết kế web tự do tại Malaysia và SEO|Thiết kế website doanh nghiệp|Phát triển website bán hàng|SEO địa phương và đa ngôn ngữ
Tôi là nhà thiết kế web tự do tại Malaysia. Tôi xây dựng website, cửa hàng trực tuyến và làm SEO cho khách hàng trên toàn thế giới.
Giúp khách hàng hiểu dịch vụ và yêu cầu báo giá ngay trên điện thoại. Tôi trực tiếp lên cấu trúc, thiết kế và triển khai website.|Chuẩn bị danh sách dịch vụ, hai ảnh bạn sở hữu và một câu hỏi thường gặp. Chúng ta sẽ cùng sắp xếp các trang và thử biểu mẫu liên hệ.
Để khách hàng so sánh sản phẩm, chọn phiên bản và thanh toán trên điện thoại. Tôi lên kế hoạch theo quy trình bán hàng của bạn.|Nếu mỗi đơn cần báo giá riêng, danh mục kèm biểu mẫu có thể đã đủ. Nếu bán trực tuyến, hãy chuẩn bị sản phẩm mẫu, vùng giao hàng và hình thức thanh toán để thống nhất quy trình xử lý đơn.
Tìm hiểu cách khách hàng tìm kiếm dịch vụ. Tôi kiểm tra khả năng lập chỉ mục và chỉnh nội dung theo thị trường, ngôn ngữ.|Bắt đầu với một dịch vụ và một thị trường. Trả lời câu hỏi của khách rồi so sánh lượt hiển thị, nhấp và liên hệ thực tế. Thứ hạng có thể thay đổi và không thể đảm bảo.
`)
add('th', `
นักออกแบบเว็บไซต์อิสระในมาเลเซียและ SEO|ออกแบบเว็บไซต์ธุรกิจ|พัฒนาร้านค้าออนไลน์|SEO ท้องถิ่นและหลายภาษา
ผมเป็นนักออกแบบเว็บไซต์อิสระในมาเลเซีย สร้างเว็บไซต์ ร้านค้าออนไลน์ และทำ SEO ให้ลูกค้าทั่วโลก
ช่วยให้ลูกค้าเข้าใจบริการและขอราคาได้จากมือถือ ผมดูแลตั้งแต่การวางเนื้อหา ออกแบบ พัฒนา จนถึงเปิดใช้จริง|เตรียมรายการบริการ รูปภาพที่คุณมีสิทธิ์ใช้สองภาพ และคำถามที่พบบ่อย เราจะวางโครงหน้าและทดสอบแบบฟอร์มด้วยกัน
ให้ลูกค้าเปรียบเทียบสินค้า เลือกตัวเลือก และชำระเงินจากมือถือ ผมวางแผนร้านตามวิธีขายและจัดส่งของคุณ|ถ้าต้องเสนอราคาทีละรายการ แคตตาล็อกพร้อมแบบฟอร์มอาจเพียงพอ ถ้าจะขายออนไลน์ ให้เตรียมตัวอย่างสินค้า พื้นที่จัดส่ง และวิธีชำระเงิน เพื่อกำหนดขั้นตอนจัดการคำสั่งซื้อ
ดูว่าลูกค้าค้นหาธุรกิจอย่างไร ผมตรวจว่าเครื่องมือค้นหาเข้าถึงหน้าใดได้บ้าง และปรับเนื้อหาตามตลาดและภาษา|เริ่มจากหนึ่งบริการในหนึ่งตลาด ตอบคำถามลูกค้า แล้วเปรียบเทียบยอดแสดงผล การคลิก และการติดต่อจริง อันดับค้นหาเปลี่ยนได้และไม่สามารถรับประกันได้
`)
add('km', `
អ្នករចនាគេហទំព័រឯករាជ្យនៅម៉ាឡេស៊ី និង SEO|រចនាគេហទំព័រអាជីវកម្ម|អភិវឌ្ឍហាងអនឡាញ|SEO ក្នុងតំបន់ និងច្រើនភាសា
ខ្ញុំជាអ្នករចនាគេហទំព័រឯករាជ្យនៅម៉ាឡេស៊ី។ ខ្ញុំបង្កើតគេហទំព័រ ហាងអនឡាញ និងផ្តល់សេវា SEO ដល់អតិថិជនទូទាំងពិភពលោក។
ឱ្យអតិថិជនយល់ពីសេវាកម្ម និងស្នើតម្លៃតាមទូរសព្ទ។ ខ្ញុំរៀបចំមាតិកា រចនា និងដាក់គេហទំព័រឱ្យដំណើរការ។|ត្រៀមបញ្ជីសេវាកម្ម រូបថតពីរសន្លឹកដែលអ្នកមានសិទ្ធិប្រើ និងសំណួរញឹកញាប់។ យើងនឹងរៀបចំទំព័រ និងសាកល្បងទម្រង់ទំនាក់ទំនងរួមគ្នា។
ឱ្យអតិថិជនប្រៀបធៀបទំនិញ ជ្រើសរើស និងបង់ប្រាក់តាមទូរសព្ទ។ ខ្ញុំរៀបចំហាងតាមវិធីលក់របស់អ្នក។|បើត្រូវផ្តល់តម្លៃរាល់ការបញ្ជាទិញ កាតាឡុកនិងទម្រង់សាកសួរអាចគ្រប់គ្រាន់។ សម្រាប់ការលក់អនឡាញ សូមត្រៀមទំនិញគំរូ តំបន់ដឹកជញ្ជូន និងវិធីបង់ប្រាក់។
ស្វែងយល់ពីរបៀបដែលអតិថិជនស្វែងរកសេវារបស់អ្នក។ ខ្ញុំពិនិត្យទំព័រ និងកែសម្រួលមាតិកាតាមភាសា និងទីផ្សារ។|ចាប់ផ្តើមពីសេវាមួយ និងទីផ្សារមួយ។ ឆ្លើយសំណួរអតិថិជន រួចប្រៀបធៀបការបង្ហាញ ការចុច និងសំណួរពិត។ ចំណាត់ថ្នាក់អាចផ្លាស់ប្តូរ និងមិនអាចធានាបានទេ។
`)
add('ja', `
マレーシアのフリーランスWebデザイナーとSEO|企業サイトの設計・制作|ECサイト制作|地域と多言語のSEO対策
マレーシアを拠点に、世界各地のお客様のWeb制作、ネットショップ開発、SEO対策を担当しています。
スマホでサービスを理解し、見積もりを依頼できるサイトを作ります。構成からデザイン、開発、公開まで私が担当します。|サービス一覧、使用できる写真2点、よくある質問を用意してください。ページを整理し、お問い合わせの流れを一緒に確認します。
商品の比較、選択、決済をスマホで行えるようにします。販売と配送の方法に合わせて構成をご提案します。|個別見積もりならカタログと問い合わせフォームで十分な場合もあります。ネット販売では商品例、配送地域、決済方法を基に在庫管理と注文処理を決めます。
お客様が検索に使う言葉を調べ、検索エンジンがページを読み取れるか確認し、市場と言語に合わせて内容を調整します。|まず一つのサービスと市場を選び、質問に答えるページを作ります。表示回数、クリック、実際の問い合わせを比較します。特定の検索順位は保証できません。
`)
add('ko', `
말레이시아 프리랜서 웹 디자이너와 SEO|기업 홈페이지 제작|온라인 쇼핑몰 개발|지역 및 다국어 SEO
말레이시아를 기반으로 전 세계 고객에게 웹사이트와 쇼핑몰 제작, SEO 서비스를 제공합니다.
고객이 모바일에서 서비스를 이해하고 견적을 요청하도록 설계합니다. 기획부터 디자인, 개발, 공개까지 직접 맡습니다.|서비스 목록, 사용할 수 있는 사진 두 장과 자주 받는 질문을 준비하세요. 페이지를 구성하고 문의 양식을 함께 점검합니다.
모바일에서 상품을 비교하고 옵션을 선택해 결제하도록 만듭니다. 판매와 배송 방식에 맞춰 쇼핑몰을 설계합니다.|개별 견적이 필요하다면 상품 목록과 문의 양식으로 충분할 수 있습니다. 온라인 결제에는 상품 예시, 배송 지역, 결제 수단을 바탕으로 재고와 주문 처리 범위를 정합니다.
고객이 어떤 말로 검색하는지 살펴보고 검색 엔진의 페이지 접근과 시장별 언어 및 문구를 개선합니다.|먼저 서비스 하나와 시장 하나를 정합니다. 고객의 질문에 답하고 노출, 클릭, 실제 문의를 비교합니다. 특정 검색 순위는 보장할 수 없습니다.
`)
add('id', `
Desainer web lepas di Malaysia dan SEO|Desain situs bisnis|Pengembangan toko online|SEO lokal dan multibahasa
Saya desainer web lepas di Malaysia. Saya membuat situs, toko online dan mengerjakan SEO untuk klien di seluruh dunia.
Bantu pelanggan memahami layanan dan meminta penawaran lewat ponsel. Saya menangani struktur, desain, pengembangan dan peluncuran.|Siapkan daftar layanan, dua foto milik Anda dan satu pertanyaan yang sering muncul. Kita akan menyusun halaman dan menguji formulir bersama.
Pelanggan bisa membandingkan produk, memilih variasi dan membayar lewat ponsel. Saya merancang toko sesuai proses penjualan Anda.|Jika setiap produk memerlukan penawaran khusus, katalog dan formulir mungkin cukup. Untuk penjualan online, siapkan contoh produk, area kirim dan metode pembayaran agar kita bisa menentukan alur pesanan.
Cari tahu bagaimana pelanggan mencari bisnis Anda. Saya memeriksa akses mesin pencari dan memperbaiki konten sesuai pasar serta bahasa.|Mulai dengan satu layanan di satu pasar. Jawab pertanyaan pelanggan lalu bandingkan tayangan, klik dan pertanyaan nyata. Peringkat dapat berubah dan tidak bisa dijamin.
`)
add('es', `
Diseñador web freelance en Malasia y SEO|Diseño web para empresas|Desarrollo de tiendas online|SEO local y multilingüe
Trabajo desde Malasia para clientes de todo el mundo. Diseño webs y tiendas online y mejoro su visibilidad con SEO.
Ayuda a tus clientes a entender tu oferta y pedir presupuesto desde el móvil. Me ocupo de la estructura, el diseño y el desarrollo hasta la publicación.|Prepara una lista de servicios, dos fotos propias y una pregunta habitual. Organizaremos las páginas y probaremos juntos el formulario.
Facilita la comparación de productos, la elección de opciones y el pago desde el móvil. Adapto la tienda a tu forma de vender.|Si cada pedido necesita presupuesto, puede bastar un catálogo con formulario. Para vender online, trae un producto de ejemplo, las zonas de envío y los métodos de pago. Definiremos el control de existencias y pedidos.
Descubre cómo te buscan tus clientes. Compruebo que los buscadores puedan leer las páginas y adapto el contenido a cada idioma y mercado.|Empieza con un servicio y un mercado. Responde a preguntas reales y compara impresiones, clics y consultas recibidas. Las posiciones en los buscadores varían y no se pueden garantizar.
`)
add('fr', `
Designer web indépendant en Malaisie et SEO|Création de sites pour entreprises|Développement de boutiques en ligne|SEO local et multilingue
Designer web indépendant en Malaisie, je crée des sites et des boutiques en ligne et accompagne mes clients partout dans le monde en SEO.
Aidez vos clients à comprendre vos services et demander un devis sur mobile. Je prends en charge la conception, le développement et la mise en ligne.|Préparez la liste de vos services, deux photos à vous et une question fréquente. Nous organiserons les pages et testerons ensemble le formulaire.
Vos clients peuvent comparer les produits, choisir les options et payer sur mobile. Je conçois la boutique selon votre façon de vendre.|Pour les prix sur devis, un catalogue et un formulaire peuvent suffire. Pour vendre en ligne, préparez un exemple de produit, les zones de livraison et les moyens de paiement. Nous définirons la gestion du stock et des commandes.
Découvrez les recherches de vos clients. Je vérifie l’accès des moteurs de recherche aux pages et adapte le contenu aux langues et marchés visés.|Commencez par un service sur un marché. Répondez aux questions des clients puis comparez les impressions, les clics et les demandes reçues. Le classement varie et aucune position ne peut être garantie.
`)
add('de', `
Freier Webdesigner in Malaysia und SEO|Webdesign für Unternehmen|Onlineshop erstellen lassen|Lokale und mehrsprachige SEO
Als freier Webdesigner in Malaysia entwickle ich Websites und Shops für Kunden weltweit und unterstütze sie bei der SEO.
Zeig deinen Kunden am Handy, was du anbietest und wie sie ein Angebot anfragen. Ich übernehme Planung, Design, Entwicklung und Veröffentlichung.|Bring eine Liste deiner Leistungen, zwei eigene Fotos und eine häufige Kundenfrage mit. Wir planen die Seiten und testen das Formular gemeinsam.
Kunden können Produkte vergleichen, Varianten wählen und mobil bezahlen. Ich richte den Shop nach deinem Verkaufsablauf aus.|Bei individuellen Preisen genügt oft ein Katalog mit Anfrageformular. Für den Onlineverkauf klären wir anhand eines Artikels die Liefergebiete, Zahlungsarten, Bestände und Bestellabläufe.
Finde heraus, wie Kunden nach deinem Angebot suchen. Ich prüfe die Zugänglichkeit für Suchmaschinen und passe die Inhalte an Markt und Sprache an.|Wir beginnen mit einer Leistung und einem Markt. Wir beantworten Kundenfragen und vergleichen Einblendungen, Klicks und echte Anfragen. Suchpositionen ändern sich und sind nicht garantiert.
`)
add('pt-BR', `
Web designer freelancer na Malásia e SEO|Criação de sites empresariais|Desenvolvimento de lojas virtuais|SEO local e multilíngue
Sou web designer freelancer na Malásia. Crio sites e lojas virtuais e trabalho com SEO para clientes de todo o mundo.
Ajude os clientes a entender seus serviços e pedir orçamento pelo celular. Cuido da estrutura, do design, do desenvolvimento e da publicação.|Prepare uma lista de serviços, duas fotos suas e uma pergunta frequente. Vamos organizar as páginas e testar o formulário juntos.
Seus clientes podem comparar produtos, escolher opções e pagar pelo celular. Planejo a loja conforme seus processos de venda e entrega.|Se cada pedido exige orçamento, um catálogo com formulário pode bastar. Para vender online, prepare um produto de exemplo, regiões de entrega e formas de pagamento. Vamos definir o controle de estoque e pedidos.
Descubra como os clientes procuram sua empresa. Verifico o acesso dos buscadores às páginas e adapto o conteúdo a cada idioma e mercado.|Comece com um serviço em um mercado. Responda às perguntas dos clientes e compare impressões, cliques e contatos reais. A posição nos resultados pode variar e não é garantida.
`)
