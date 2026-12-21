// Only the selected language is rendered. The advice is readable without JavaScript.
const articles = {
  en: [
    'Turn visits into enquiries',
    [
      'Does your website need a redesign?',
      'Hand your phone to someone who has never seen your website. Can they tell what you sell, who it’s for and how to get a price without opening the menu?',
      'Start with the first place they hesitate. For example, replace “Welcome” with “Custom kitchens in Kuala Lumpur” and show a real installation beside a “Request a quote” button. Keep URLs that already attract customers, or redirect each one to its new page.',
    ],
    [
      'How can more local customers find you on Google?',
      'Look in Google Search Console for searches where your site appears but gets few clicks. Someone searching for “kitchen renovation costs in KL” needs a breakdown of what affects the price.',
      'Give that question its own section. Explain how materials and size change the estimate, show a real example and link to your enquiry form. Check impressions and clicks for the same search over the next few weeks.',
    ],
    [
      'People visit your site. Why aren’t they asking for a quote?',
      'Before contacting you, a customer may want to know what’s included, how long it takes and what to prepare. Answer those questions next to the service, then offer a short WhatsApp message they can edit.',
      'Try “I’m interested in a kitchen remodel. Can I send you the dimensions?” Test the link on your phone. Count the enquiries that actually arrive as well as the taps on the button.',
    ],
    [
      'Should an ad send people to your homepage?',
      'A homepage helps people explore your business. A specific offer deserves a page of its own. If your ad offers a design consultation, repeat that offer at the top of the landing page.',
      'Explain what happens in the session, how long it takes and how to book. Remove unrelated offers. Compare the cost per confirmed booking for each page using the same ad and audience.',
    ],
    [
      'How much business does your website bring in?',
      'Track three numbers for each source every month. How many people visited, how many sent a genuine enquiry and how many became paying customers? Ask where they found you and connect the enquiry to the eventual sale.',
      'If visits grow while enquiries stay flat, look at the page and its offer. If enquiries grow but orders stall, check the fit, price and response time before spending more on traffic.',
    ],
  ],
  'zh-Hans': [
    '让网站带来更多生意',
    [
      '网站该改版了吗？用手机做个小测试',
      '请一位没看过你网站的朋友用手机打开首页。先别提示他，看看他能不能说出你做什么、服务谁，以及在哪里询价。他第一次停下来犹豫的地方，就是最值得先改的地方。',
      '比如，把「欢迎来到我们的网站」换成「吉隆坡定制橱柜设计与安装」，配一张真实完工照和一个「预约量尺」按钮。改版时保留已有搜索流量的网址。必须换网址时，把旧页面逐一跳转到对应的新页面。',
    ],
    [
      '怎样提高 Google 搜索曝光，让附近的顾客找到你？',
      '打开 Google Search Console 的「效果」报告，看看顾客用哪些词搜到你。假设「吉隆坡厨房装修费用」已经有曝光，却很少有人点击，先检查网页标题和内容有没有回答顾客最关心的价格问题。',
      '用一个小节讲清楚面积、材料和安装怎样影响预算，附上真实项目的费用明细或可公开的价格范围，再放上询价入口。几周后，比较同一组关键词的曝光次数、点击率和实际询价量。',
    ],
    [
      '每天都有人浏览，为什么没人发 WhatsApp 询价？',
      '顾客可能还在想「价格包含什么？多久能完成？我该准备什么？」先在服务旁回答这些问题，再把联络按钮放在答案下方，省去顾客四处寻找联系方式的步骤。',
      '让顾客点开 WhatsApp 时就有一句可编辑的开场白，例如「我想了解定制橱柜，可以先发厨房尺寸给你吗？」用自己的手机走一遍流程，分别记录按钮点击和实际收到的询价，看看顾客在哪一步离开。',
    ],
    [
      '投放广告，该把顾客带到首页还是落地页？',
      '想让顾客认识整个品牌，可以带他们看首页。要推广一项明确的服务，就让广告和落地页讲同一件事。比如广告写「预约厨房设计咨询」，点进去第一眼就该看到咨询内容、时长和预约方式。',
      '把不相关的优惠移开，只保留一个主要行动。用相同的广告和受众比较两个页面，把广告花费除以成功预约数，就能看出哪一页更划算。',
    ],
    [
      '网站究竟带来了多少订单？先看这三个数字',
      '每月按来源记录访问人数、有效询价数和成交数。顾客来询价时问一句「你是在哪里看到我们的？」成交后把订单标回原来的询价记录，就能区分哪些生意来自搜索、广告或朋友推荐。',
      '访问增加、询价没变，先检查页面承诺和联络流程。询价增加、成交没变，看看需求是否匹配、报价是否清楚、回复是否及时。预算有限时，优先改善流失最多的那一步。',
    ],
  ],
  'zh-HK': [
    '讓網站帶來更多生意',
    [
      '網站要翻新嗎？先用手機試一試',
      '請一位未看過網站的朋友用手機打開首頁。他能否馬上講出你提供甚麼服務、服務哪些人，以及在哪裏查詢價錢？先處理令他停下來的一步。',
      '例如將「歡迎光臨」改為「九龍訂造廚櫃及安裝」，配上真實完工相片及「預約度尺」按鈕。保留已有流量的網址，若要更改，將舊網址逐一轉往相應的新頁面。',
    ],
    [
      '怎樣讓附近的客人在 Google 找到你？',
      '在 Google Search Console 找出有曝光但少人點擊的搜尋字詞。若客人搜尋「九龍廚房裝修費用」，頁面標題和內容就要回應價錢問題。',
      '列出面積、物料和安裝如何影響預算，附上可公開的報價例子及查詢方法。幾星期後再比較曝光、點擊率及實際查詢數目。',
    ],
    [
      '有人瀏覽，為何沒人用 WhatsApp 查詢？',
      '客人聯絡前往往想知道收費包括甚麼、需時多久及要準備甚麼。把答案放在服務旁邊，接着加上 WhatsApp 按鈕。',
      '預填可修改的訊息，例如「我想訂造廚櫃，可以先傳尺寸嗎？」用手機試一次，分開記錄點擊及真正收到的查詢。',
    ],
    [
      '廣告應該連到首頁還是推廣專頁？',
      '首頁適合介紹品牌。若廣告推廣廚房設計諮詢，專頁第一屏就應講清楚諮詢內容、需時和預約方法。',
      '移走無關優惠，保留一個主要預約入口。用相同廣告和受眾測試，比較每個確認預約的成本。',
    ],
    [
      '網站帶來多少生意？先看三個數字',
      '每月按來源記錄訪客、有效查詢及成交數目。問客人從哪裏認識你，成交後把訂單連回最初的查詢。',
      '訪客增加但查詢沒變，先檢查頁面及聯絡步驟。查詢多了但成交沒變，就檢視報價、回覆速度和服務是否合適。',
    ],
  ],
  'zh-TW': [
    '讓網站帶來更多生意',
    [
      '網站該改版了嗎？先用手機做個測試',
      '請沒看過你網站的朋友打開首頁，看看他能不能說出你提供什麼、適合誰，以及怎麼詢價。他第一次猶豫的地方就值得先改。',
      '例如將「歡迎光臨」換成「台北客製化廚具設計與安裝」，配上真實完工照和「預約丈量」按鈕。改版時保留已有流量的網址，或設定對應的重新導向。',
    ],
    [
      '如何提升 Google 搜尋曝光，讓在地顧客找到你？',
      '在 Google Search Console 找出有曝光卻很少被點擊的查詢。如果顧客搜尋「台北廚房裝修費用」，標題和內文都該回應價格問題。',
      '說明坪數、材質與安裝如何影響預算，附上可公開的估價範例和詢價入口。幾週後再比對曝光次數、點閱率和實際詢價量。',
    ],
    [
      '有人瀏覽，為什麼沒人傳訊息詢價？',
      '先說明報價包含什麼、製作時間及需要準備的資料，再把 WhatsApp 按鈕放在旁邊。',
      '預填可編輯的訊息，例如「我想訂製廚具，可以先提供尺寸嗎？」用手機測試，分開記錄按鈕點擊次數和實際收到的詢價。',
    ],
    [
      '廣告要連到首頁還是活動頁？',
      '首頁適合介紹品牌。若廣告主打廚房設計諮詢，就讓活動頁一開始說清楚諮詢內容、時間和預約方法。',
      '移除不相關的優惠，保留一個主要行動。使用相同廣告和受眾，比較每筆確認預約的廣告成本。',
    ],
    [
      '網站帶來多少訂單？先看三個數字',
      '每月依來源記錄訪客數、有效詢價數和成交數。詢問顧客從哪裡找到你，成交後把訂單連回原來的詢價紀錄。',
      '流量增加但詢價沒變，先檢查頁面內容和聯絡流程。詢價多了但成交沒變，就檢視需求、報價與回覆速度。',
    ],
  ],
  ms: [
    'Dapatkan lebih banyak pertanyaan melalui laman web',
    [
      'Sudah tiba masanya untuk mengubah laman web?',
      'Minta rakan membuka laman anda di telefon. Adakah mereka tahu apa yang anda tawarkan, untuk siapa dan cara meminta harga?',
      'Gantikan tajuk umum dengan “Kabinet dapur tempahan di Kuala Lumpur”. Tunjukkan gambar kerja sebenar dan cara menempah sesi ukuran. Kekalkan alamat halaman yang masih menarik pelanggan.',
    ],
    [
      'Bagaimana pelanggan setempat boleh menemui anda di Google?',
      'Cari pertanyaan dengan banyak paparan tetapi sedikit klik dalam Google Search Console. Bagi carian “kos ubah suai dapur KL”, jelaskan faktor yang menentukan harga.',
      'Huraikan kesan saiz, bahan dan pemasangan. Selepas beberapa minggu, bandingkan paparan, klik dan pertanyaan sebenar.',
    ],
    [
      'Ramai pelawat tetapi WhatsApp senyap?',
      'Terangkan skop harga, tempoh kerja dan maklumat yang perlu disediakan. Sediakan mesej seperti “Boleh saya hantar ukuran dapur?”',
      'Uji pautan di telefon. Bandingkan jumlah klik dengan mesej yang benar-benar diterima.',
    ],
    [
      'Patutkah iklan menuju ke laman utama?',
      'Gunakan laman utama untuk memperkenalkan jenama. Untuk iklan konsultasi, sediakan halaman khusus dengan kandungan sesi, tempoh dan cara menempah.',
      'Uji kedua-dua halaman dengan iklan dan khalayak yang sama. Bandingkan kos setiap tempahan yang disahkan.',
    ],
    [
      'Berapa banyak jualan datang daripada laman web?',
      'Catat pelawat, pertanyaan yang sesuai dan jualan bulanan mengikut sumber. Padankan setiap jualan dengan pertanyaan asal.',
      'Jika trafik naik tetapi pertanyaan mendatar, semak tawaran. Jika pertanyaan naik tanpa jualan, semak harga dan masa respons.',
    ],
  ],
  id: [
    'Ubah kunjungan menjadi peluang usaha',
    [
      'Kapan situs perlu didesain ulang?',
      'Minta teman membuka situs di ponsel. Bisakah ia mengenali layanan, sasaran pelanggan, dan cara meminta harga?',
      'Ganti sapaan umum dengan “Lemari dapur kustom di Jakarta”. Tambahkan foto asli serta tombol jadwal pengukuran. Pertahankan URL yang mendatangkan pelanggan.',
    ],
    [
      'Bagaimana pelanggan sekitar menemukan Anda di Google?',
      'Cari kata kunci dengan banyak tayangan tetapi sedikit klik di Google Search Console. Untuk “biaya renovasi dapur”, jawab pertanyaan harga di halaman layanan.',
      'Jelaskan pengaruh ukuran, bahan, dan pemasangan. Setelah beberapa minggu, bandingkan tayangan, klik, dan permintaan penawaran.',
    ],
    [
      'Banyak pengunjung, tetapi WhatsApp sepi?',
      'Jelaskan cakupan harga, durasi pengerjaan, dan data yang perlu disiapkan. Beri contoh pesan yang bisa diubah, seperti “Boleh saya kirim ukuran dapur?”',
      'Coba di ponsel dan bandingkan klik dengan pesan yang benar-benar masuk.',
    ],
    [
      'Iklan sebaiknya menuju halaman mana?',
      'Beranda cocok untuk memperkenalkan merek. Iklan konsultasi sebaiknya menuju halaman khusus yang menjelaskan isi sesi, durasi, dan cara memesan.',
      'Uji dengan iklan dan audiens yang sama. Hitung biaya setiap pemesanan yang dikonfirmasi.',
    ],
    [
      'Berapa banyak penjualan yang berasal dari situs?',
      'Catat pengunjung, permintaan penawaran yang relevan, dan transaksi tiap bulan per sumber. Kaitkan transaksi dengan permintaan awal.',
      'Jika hanya trafik yang naik, periksa penawaran. Jika banyak yang bertanya tetapi tidak membeli, tinjau harga dan kecepatan respons.',
    ],
  ],
  vi: [
    'Biến lượt truy cập thành cơ hội bán hàng',
    [
      'Khi nào nên thiết kế lại website?',
      'Nhờ một người mở trang trên điện thoại. Họ có nhận ra bạn bán gì, cho ai và cách hỏi giá không?',
      'Thử thay lời chào bằng “Tủ bếp theo yêu cầu tại Hà Nội”, kèm ảnh công trình thật và nút hẹn đo đạc. Giữ các URL đang thu hút khách.',
    ],
    [
      'Làm sao để khách gần bạn tìm thấy bạn trên Google?',
      'Trong Google Search Console, tìm truy vấn có nhiều lượt hiển thị nhưng ít lượt nhấp. Với “chi phí sửa bếp”, hãy giải thích giá trên trang dịch vụ.',
      'Nêu rõ ảnh hưởng của diện tích, vật liệu và công lắp đặt. Sau vài tuần, so sánh lượt hiển thị, lượt nhấp và yêu cầu báo giá.',
    ],
    [
      'Nhiều lượt xem nhưng ít tin nhắn WhatsApp?',
      'Giải thích giá gồm những gì, thời gian thực hiện và thông tin cần chuẩn bị. Gợi ý tin nhắn có thể sửa như “Tôi gửi kích thước bếp được không?”',
      'Thử trên điện thoại. So sánh lượt nhấp với số tin nhắn thực nhận.',
    ],
    [
      'Quảng cáo nên dẫn đến trang chủ hay trang đích?',
      'Trang chủ giúp giới thiệu thương hiệu. Nếu quảng cáo buổi tư vấn thiết kế, trang đích nên nêu nội dung, thời lượng và cách đặt lịch.',
      'Giữ nguyên quảng cáo và nhóm khách khi thử nghiệm. So sánh chi phí cho mỗi lịch hẹn được xác nhận.',
    ],
    [
      'Website mang về bao nhiêu đơn hàng?',
      'Theo dõi số khách truy cập, yêu cầu báo giá phù hợp và đơn hàng theo từng nguồn mỗi tháng. Gắn đơn hàng với yêu cầu ban đầu.',
      'Nếu chỉ lượt xem tăng, xem lại nội dung và cách liên hệ. Nếu nhiều người hỏi nhưng ít mua, kiểm tra báo giá và tốc độ phản hồi.',
    ],
  ],
  th: [
    'เปลี่ยนผู้เข้าชมให้เป็นลูกค้า',
    [
      'ถึงเวลาปรับโฉมเว็บไซต์หรือยัง?',
      'ให้เพื่อนเปิดเว็บบนมือถือ ดูว่าเขาบอกได้ไหมว่าคุณขายอะไร เหมาะกับใคร และขอราคาได้ที่ไหน',
      'ลองเปลี่ยนคำต้อนรับเป็น “รับทำตู้ครัวตามสั่งในกรุงเทพฯ” พร้อมภาพผลงานจริงและปุ่มนัดวัดพื้นที่ เก็บ URL ที่ยังพาลูกค้ามาไว้',
    ],
    [
      'ทำอย่างไรให้คนในพื้นที่เจอคุณบน Google?',
      'เปิด Google Search Console หาคำค้นที่แสดงผลบ่อยแต่มีคนคลิกน้อย หากคนค้นว่า “ราคารีโนเวทครัว” ให้ตอบเรื่องราคาในหน้าบริการ',
      'อธิบายผลของขนาด วัสดุ และค่าติดตั้งต่อราคา อีกไม่กี่สัปดาห์ค่อยเปรียบเทียบการแสดงผล คลิก และคำขอใบเสนอราคา',
    ],
    [
      'คนเข้าเว็บเยอะแต่ไม่มีใครทัก WhatsApp?',
      'บอกว่าราคารวมอะไร ใช้เวลากี่วัน และต้องเตรียมอะไร พร้อมข้อความที่แก้ไขได้ เช่น “ขอส่งขนาดครัวก่อนได้ไหม”',
      'ลองใช้บนมือถือ แล้วเทียบจำนวนคลิกกับข้อความที่ได้รับจริง',
    ],
    [
      'โฆษณาควรพาไปหน้าไหน?',
      'หน้าแรกเหมาะกับการแนะนำแบรนด์ หากโฆษณาบริการปรึกษา ให้นำไปหน้าที่บอกรายละเอียด ระยะเวลา และวิธีจอง',
      'ทดสอบกับโฆษณาและกลุ่มเป้าหมายเดียวกัน แล้วเทียบค่าใช้จ่ายต่อการจองที่ยืนยันแล้ว',
    ],
    [
      'เว็บไซต์ช่วยสร้างยอดขายแค่ไหน?',
      'บันทึกจำนวนผู้เข้าชม ผู้สนใจจริง และยอดสั่งซื้อแยกตามแหล่งที่มาทุกเดือน เชื่อมคำสั่งซื้อกับข้อความแรกของลูกค้า',
      'ถ้าคนดูเพิ่มแต่คนทักเท่าเดิม ให้ตรวจหน้าบริการ ถ้าคนทักเพิ่มแต่ยอดขายเท่าเดิม ให้ดูราคาและเวลาตอบกลับ',
    ],
  ],
  km: [
    'បង្កើនអតិថិជនតាមគេហទំព័រ',
    [
      'ពេលណាគួរកែលម្អគេហទំព័រ?',
      'ឱ្យមិត្តម្នាក់បើកទំព័រដើមលើទូរសព្ទ។ តើគាត់ដឹងថាអ្នកលក់អ្វី សម្រាប់អ្នកណា និងសួរតម្លៃនៅទីណាទេ?',
      'សាកប្រើចំណងជើង «ទូផ្ទះបាយតាមតម្រូវការនៅភ្នំពេញ» ជាមួយរូបស្នាដៃពិត និងប៊ូតុងណាត់វាស់ទំហំ។ រក្សាអាសយដ្ឋានទំព័រដែលនាំអតិថិជនមក។',
    ],
    [
      'ធ្វើដូចម្តេចឱ្យអតិថិជនជិតខាងរកឃើញអ្នកលើ Google?',
      'ប្រើ Google Search Console ដើម្បីមើលពាក្យស្វែងរកដែលមានការបង្ហាញច្រើន ប៉ុន្តែចុចតិច។ បើគេសួរតម្លៃជួសជុលផ្ទះបាយ សូមឆ្លើយនៅលើទំព័រសេវាកម្ម។',
      'ពន្យល់ពីទំហំ សម្ភារៈ និងថ្លៃដំឡើង។ បន្ទាប់ពីពីរបីសប្ដាហ៍ សូមប្រៀបធៀបការបង្ហាញ ការចុច និងសំណើសុំតម្លៃ។',
    ],
    [
      'មានអ្នកមើលច្រើន តែគ្មានសារ WhatsApp?',
      'បញ្ជាក់អ្វីដែលរួមក្នុងតម្លៃ រយៈពេល និងព័ត៌មានដែលត្រូវត្រៀម។ ផ្ដល់គំរូសារដែលអាចកែបាន ដូចជា «តើខ្ញុំអាចផ្ញើទំហំផ្ទះបាយបានទេ?»',
      'សាកលើទូរសព្ទ ហើយប្រៀបធៀបការចុចនឹងសារដែលទទួលបានពិត។',
    ],
    [
      'ផ្សាយពាណិជ្ជកម្មគួរនាំទៅទំព័រណា?',
      'ទំព័រដើមសម្រាប់ណែនាំម៉ាក។ សម្រាប់ការប្រឹក្សា សូមបង្កើតទំព័របង្ហាញខ្លឹមសារ រយៈពេល និងរបៀបកក់។',
      'ប្រើការផ្សាយ និងក្រុមគោលដៅដូចគ្នា ដើម្បីប្រៀបធៀបចំណាយក្នុងមួយការកក់ដែលបានបញ្ជាក់។',
    ],
    [
      'តើគេហទំព័រនាំមកការបញ្ជាទិញប៉ុន្មាន?',
      'រាល់ខែ កត់ចំនួនអ្នកចូលមើល សំណើសួរតម្លៃពិត និងការលក់តាមប្រភព។ ភ្ជាប់ការលក់នឹងសំណើដំបូង។',
      'បើអ្នកមើលកើនតែសំណើមិនកើន សូមពិនិត្យទំព័រ។ បើសំណើកើនតែការលក់មិនកើន សូមពិនិត្យតម្លៃ និងពេលឆ្លើយតប។',
    ],
  ],
  ja: [
    'サイトを新しい仕事につなげる',
    [
      'サイトをリニューアルすべきタイミングは？',
      '初めて見る人にスマホでトップページを開いてもらいます。誰に何を提供し、どこで見積もりを頼めるかがすぐ伝わるでしょうか。',
      '例えば「ようこそ」を「東京のオーダーキッチン設計・施工」に替え、施工例と採寸予約を添えます。集客できているページのURLは維持しましょう。',
    ],
    [
      '近くのお客様に Google で見つけてもらうには？',
      'Google Search Console で、表示回数が多くクリックの少ない検索語を調べます。「キッチン改装 費用」であれば、費用を左右する条件を明示します。',
      '広さや材料、施工費の例を載せ、数週間後に表示回数、クリック、お問い合わせを比較します。',
    ],
    [
      '閲覧は多いのに問い合わせが少ないのはなぜ？',
      '料金の範囲、納期、必要な情報を説明し、「キッチンの寸法を送ってもいいですか？」など編集できる WhatsApp メッセージを用意します。',
      'スマホから試し、ボタンを押した回数と実際に届いた相談件数を分けて確認します。',
    ],
    [
      '広告からどのページに誘導すべき？',
      'ブランド紹介にはトップページ、設計相談の広告には相談内容、所要時間、予約方法を示す専用ページが適しています。',
      '同じ広告と対象者で試し、確定した予約1件あたりの費用を比較します。',
    ],
    [
      'サイト経由の受注を把握するには？',
      '流入元ごとに月間の訪問者数、具体的な相談件数、受注件数を記録し、受注と最初の相談を結び付けます。',
      '閲覧だけ増えるなら案内や連絡方法を、相談だけ増えるなら見積もり内容と返信速度を見直します。',
    ],
  ],
  ko: [
    '방문을 실제 문의로 연결하는 법',
    [
      '지금 웹사이트를 개편해야 할까요?',
      '사이트를 처음 보는 사람에게 휴대폰으로 첫 화면을 보여 주세요. 무엇을 누구에게 판매하고 어디서 견적을 받는지 알아볼 수 있나요?',
      '예를 들어 환영 문구 대신 “서울 맞춤 주방 가구 제작”을 쓰고 실제 시공 사진과 실측 예약 버튼을 더하세요. 유입이 많은 주소는 유지하세요.',
    ],
    [
      '주변 고객이 Google에서 내 사이트를 찾게 하려면?',
      'Google Search Console에서 노출은 많지만 클릭이 적은 검색어를 찾으세요. “주방 공사 비용”이라면 가격을 결정하는 요인을 알려 주세요.',
      '면적, 자재, 설치비 사례를 보여 주고 몇 주 뒤 노출, 클릭, 실제 문의를 비교하세요.',
    ],
    [
      '방문은 많은데 WhatsApp 문의가 없다면?',
      '가격에 포함된 항목과 작업 기간, 준비물을 먼저 설명하세요. “주방 치수를 보내도 될까요?”처럼 수정 가능한 첫 메시지도 준비하세요.',
      '휴대폰에서 직접 테스트하고 버튼 클릭 수와 실제 받은 메시지 수를 따로 확인하세요.',
    ],
    [
      '광고를 홈페이지와 전용 페이지 중 어디로 연결할까요?',
      '브랜드 소개에는 홈페이지가 적합합니다. 상담 광고는 상담 내용, 소요 시간, 예약 방법이 있는 전용 페이지로 연결하세요.',
      '같은 광고와 대상 고객을 기준으로 확정 예약 한 건당 비용을 비교하세요.',
    ],
    [
      '사이트에서 발생한 주문은 몇 건일까요?',
      '유입 경로별 월 방문자 수, 유효 문의 수, 계약 수를 기록하세요. 계약을 최초 문의와 연결해 보세요.',
      '방문만 늘면 안내와 연락 방법을 점검하고 문의만 늘면 견적과 응답 시간을 살펴보세요.',
    ],
  ],
  es: [
    'Convierte visitas en consultas',
    [
      '¿Tu web necesita un rediseño?',
      'Pide a alguien que abra la web en su móvil. ¿Entiende qué ofreces, para quién y cómo pedir precio?',
      'Prueba un título como “Cocinas a medida en Madrid”, con una foto real y un botón para reservar una visita. Conserva las URL que ya atraen clientes.',
    ],
    [
      '¿Cómo te encuentran en Google los clientes de tu zona?',
      'Busca en Google Search Console consultas con muchas impresiones y pocos clics. Para “precio de reformar una cocina”, explica de qué depende el presupuesto.',
      'Incluye ejemplos de superficie, materiales e instalación. Compara impresiones, clics y consultas unas semanas después.',
    ],
    [
      '¿Muchas visitas pero pocos mensajes en WhatsApp?',
      'Aclara qué incluye el precio, cuánto se tarda y qué datos hacen falta. Ofrece un mensaje editable, como “¿Puedo enviar las medidas de la cocina?”.',
      'Prueba el enlace en el móvil. Cuenta por separado los clics y los mensajes recibidos.',
    ],
    [
      '¿Conviene enviar los anuncios a la página de inicio?',
      'La portada presenta tu marca. Si anuncias una consulta de diseño, crea una página con el contenido, la duración y la forma de reservar.',
      'Mantén el mismo anuncio y público para comparar el coste de cada reserva confirmada.',
    ],
    [
      '¿Cuántas ventas genera tu web?',
      'Anota cada mes las visitas, consultas relevantes y ventas por canal. Vincula cada pedido con el primer contacto.',
      'Si solo suben las visitas, revisa la oferta. Si crecen las consultas pero no las ventas, comprueba los precios y el tiempo de respuesta.',
    ],
  ],
  fr: [
    'Transformez les visites en demandes',
    [
      'Faut-il refaire votre site ?',
      'Montrez votre accueil sur un téléphone. Une personne qui découvre votre activité peut-elle identifier votre offre, votre public et le moyen de demander un devis ?',
      'Essayez « Cuisines sur mesure à Lyon », avec une photo de réalisation et un bouton de prise de rendez-vous. Conservez les URL qui attirent déjà des clients.',
    ],
    [
      'Comment apparaître sur Google auprès des clients locaux ?',
      'Dans Google Search Console, cherchez les requêtes souvent affichées mais peu cliquées. Pour « prix rénovation cuisine », précisez ce qui détermine le budget.',
      'Détaillez la surface, les matériaux et la pose. Quelques semaines plus tard, comparez les impressions, les clics et les demandes reçues.',
    ],
    [
      'Pourquoi si peu de messages sur WhatsApp ?',
      'Précisez ce que couvre le tarif, les délais et les informations nécessaires. Proposez un message modifiable comme « Puis-je envoyer les dimensions de ma cuisine ? »',
      'Testez le lien sur mobile et distinguez les clics des messages réellement reçus.',
    ],
    [
      'Où envoyer les visiteurs de vos annonces ?',
      'La page d’accueil présente votre activité. Pour une consultation, créez une page qui décrit la séance, sa durée et les modalités de réservation.',
      'Avec la même annonce et le même public, comparez le coût par réservation confirmée.',
    ],
    [
      'Combien de ventes votre site génère-t-il ?',
      'Chaque mois, comptez les visiteurs, les demandes pertinentes et les ventes par source. Reliez chaque commande à la première demande.',
      'Si seules les visites augmentent, revoyez votre offre. Si les demandes restent sans suite, vérifiez le devis et le délai de réponse.',
    ],
  ],
  de: [
    'Aus Besuchen werden Anfragen',
    [
      'Braucht Ihre Website einen neuen Auftritt?',
      'Zeigen Sie jemandem die Startseite auf dem Handy. Erkennt die Person das Angebot, die Zielgruppe und den Weg zum Kostenvoranschlag?',
      'Probieren Sie „Maßküchen in Köln“ mit einem echten Projektfoto und einem Termin für das Aufmaß. Behalten Sie erfolgreiche URLs bei.',
    ],
    [
      'Wie finden Kunden aus der Nähe Sie bei Google?',
      'Suchen Sie in der Google Search Console nach häufig angezeigten, selten angeklickten Suchbegriffen. Bei „Kosten Küchenumbau“ zählt eine klare Preiserklärung.',
      'Zeigen Sie den Einfluss von Fläche, Material und Montage. Vergleichen Sie nach einigen Wochen Impressionen, Klicks und Anfragen.',
    ],
    [
      'Viele Besuche, aber kaum Nachrichten auf WhatsApp?',
      'Erklären Sie Leistungsumfang, Dauer und benötigte Angaben. Bieten Sie eine bearbeitbare Nachricht wie „Kann ich Ihnen die Küchenmaße schicken?“ an.',
      'Testen Sie den Link auf dem Handy und zählen Sie Klicks und eingegangene Anfragen getrennt.',
    ],
    [
      'Wohin sollte eine Anzeige führen?',
      'Die Startseite stellt Ihre Marke vor. Eine Anzeige für eine Beratung braucht eine Seite mit Ablauf, Dauer und Buchungsmöglichkeit.',
      'Vergleichen Sie bei gleicher Anzeige und Zielgruppe die Kosten pro bestätigtem Termin.',
    ],
    [
      'Wie viele Aufträge bringt Ihre Website?',
      'Erfassen Sie je Quelle monatlich Besucher, passende Anfragen und Aufträge. Verknüpfen Sie jeden Auftrag mit der ersten Anfrage.',
      'Steigen nur die Besuche, prüfen Sie die Seite. Steigen nur die Anfragen, prüfen Sie Preis, Passung und Antwortzeit.',
    ],
  ],
  'pt-BR': [
    'Transforme visitas em pedidos',
    [
      'Está na hora de renovar o site?',
      'Mostre a página inicial a alguém pelo celular. A pessoa entende o que você oferece, para quem e como pedir um orçamento?',
      'Experimente “Cozinhas planejadas em São Paulo”, com uma foto real e um botão para agendar uma medição. Mantenha os endereços que já atraem clientes.',
    ],
    [
      'Como atrair clientes da região pelo Google?',
      'No Google Search Console, procure buscas com muitas impressões e poucos cliques. Para “preço da reforma de cozinha”, explique o que define o orçamento.',
      'Mostre o impacto do tamanho, dos materiais e da instalação. Compare impressões, cliques e pedidos de orçamento após algumas semanas.',
    ],
    [
      'Muitas visitas e poucas mensagens no WhatsApp?',
      'Explique o que o preço inclui, os prazos e quais dados enviar. Ofereça uma mensagem editável como “Posso enviar as medidas da cozinha?”',
      'Teste no celular. Compare os cliques com as mensagens recebidas.',
    ],
    [
      'Para onde levar quem clica no anúncio?',
      'A página inicial apresenta sua marca. Para anunciar uma consultoria, crie uma página com o conteúdo da sessão, duração e agendamento.',
      'Use o mesmo anúncio e público para comparar o custo por agendamento confirmado.',
    ],
    [
      'Quantas vendas o site gera?',
      'Registre visitantes, pedidos de orçamento relevantes e vendas por origem a cada mês. Relacione cada venda ao primeiro contato.',
      'Se só as visitas crescem, reveja a oferta. Se os pedidos aumentam sem vendas, confira o preço e o tempo de resposta.',
    ],
  ],
}

// Reuse the practical first step for each self-check result.
export function checkAdvice(lang) {
  const [, mobile, search, , , measurement] = articles[lang]
  return [mobile[1], search[1], measurement[1], measurement[2]]
}

const topics = ['web', 'seo', 'business', 'landing', null]

export function growthGuide(lang, t, link, arrow) {
  const [title, ...rows] = articles[lang]
  if (rows.length !== topics.length) throw Error('Missing guide for ' + lang)
  const items = rows.map(([question, advice, example], i) => {
    const key = topics[i]
    const href = key ? link('quote') + '?add=' + key : link('services')
    const label = key ? t[key] + ' · ' + t.quote : t.services
    return `<details>
      <summary class="journal">${question}${arrow()}</summary>
      <div class="guide-body">
        <p>${advice}</p><p>${example}</p>
        <a class="under" href="${href}">${label} ${arrow()}</a>
      </div>
    </details>`
  })
  return `<section class="wrap block" id="blog" aria-labelledby="growth-title">
    <small class="guide-label">${t.journal}</small>
    <h2 id="growth-title">${title}</h2>${items.join('')}
  </section>`
}
