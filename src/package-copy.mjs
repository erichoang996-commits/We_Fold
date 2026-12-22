// Per-language labels, buying guidance and examples. Quantities live in package-scope.mjs.
// Each layout uses / between separate screens or pages, not between sections on one page.
const translations = {}
const labels = [
  'page','pages','upTo','screens','language','revision','revisions',
  'details','sections','structure','views','optional','terms','care','support',
  'site','market','keywords','report','minutes','firstDay','firstDays',
  'policy','seoWork','seoTerms','basicWork','standardWork','shopWork','careNote','motionNote',
  'storeNote','supportSetup','supportSetupD','supportSystem','supportSystemD','supportNote',
]
function add(lang, block) {
  const [units, headings, monthly, ...lines] = block.trim().split('\n')
  const words = [...units.split('|'), ...headings.split('|'), ...monthly.split('|')]
  words.push(...lines.splice(0, labels.length - words.length))
  if (words.length !== labels.length || words.some(s=>!s)) throw Error('Missing scope label in '+lang)
  const layouts = {}
  for (const line of lines) {
    const [key, layout, features] = line.split('|')
    if (!layout || layouts[key]) throw Error('Invalid example in '+lang+' '+key)
    layouts[key] = { layout: layout.split('/'), features }
  }
  translations[lang] = { ...Object.fromEntries(labels.map((key,i)=>[key,words[i]])), layouts }
}

export function packageCopy(lang) {
  return translations[lang === 'zh-HK' || lang === 'zh-TW' ? 'zh-Hant' : lang]
}

add('en', `
1 page|# pages|Up to # pages|# core screens|1 language|1 revision round|# revision rounds
Package details|Sections on this page|Example pages|Example screens|Optional extras|Scope and fees|Maintenance|Customer support
1 website|1 target market|Track # keywords|1 monthly report|# min/month|First reply within 1 business day|First reply within # business days
One round covers one consolidated list of changes to the agreed design. Extra pages, languages and monthly services cost extra. You supply the translations.
I check indexing and search terms, refine titles, copy and internal links, then report on impressions, clicks and the next changes to make.
Rankings vary. Local listings, analytics setup and extra language versions are separate services.
For occasional edits. I check the site and enquiry form and make small text or image changes.
For regular updates. I check the site, update content and fix minor issues.
For online stores. I test checkout, update products and fix minor issues.
Response time covers the first reply. I confirm the repair time after checking the issue.
New animations, new 3D models and redesigns cost extra.
We agree on product count and payment setup before development. Product uploads and payment provider fees are separate.
Live chat setup
I connect your existing chat tool, enable offline messages and test sending and receiving.
Customer support system
Live chat, assignment to agents, ticket status and conversation history.
Third-party fees are separate. Your team responds to customers.
landing|Offer, benefits and sign-up|Give one campaign a clear sign-up or enquiry button.
personal|Bio, expertise, services and contact|Introduce yourself, explain how to work with you and link to your contact channels.
portfolio|Selected work/Project story/About and contact|Showcase finished work in a gallery and explain your process with images.
business|Home/About/Services/Work/Contact|Present your services and projects and collect enquiries through a form.
corporate|Company profile/Divisions/News and careers|Guide partners and applicants to the right department, updates or vacancies.
catalog|Categories/Product specifications/Request a quote|Let buyers browse by range, compare specifications and request a price.
shop|Product listing/Product details/Cart/Checkout|Shoppers can filter products, review details, manage their cart and check out.
industry|Services/Service details/How it works/Application|Guide visitors from selecting a service to requesting an appointment or applying.
motionSite|Home/About/Services/Gallery/Contact|Scroll reveals, animated buttons, mobile layouts, WhatsApp and basic SEO.
interactiveSite|Home/Studio/Services/Gallery/Project/Process/FAQ/Contact|Custom cursor, parallax, page transitions and an interactive gallery with mobile layouts.
premiumSite|Home/Studio/Team/Services/Work/Project A/Project B/Project C/Process/Insights/FAQ/Contact|Branded intro, animated typography, scroll sequences, transitions and performance tuning.
immersiveSite|Home/3D viewer/Details/Specifications/Contact
cmsSite|Dashboard/Page editor/Media library/Preview
memberSite|Registration/Sign-in/Profile/Member area/Access settings
bookingSystem|Services/Time slots/Booking request/Booking details/Staff calendar
storeSystem|Products/Stock/Orders/Order details/Fulfilment/Payment settings
crmSystem|Customers/Enquiries/Sales pipeline/Follow-ups
saasPlatform|Sign-in/Workspace/Dashboard/Core workflow/Roles
supportSystem|Chat widget/Inbox/Agent assignment/Ticket details/History
web|Home/About/Services/Project/Contact|Custom content structure, responsive layouts, accessible components, development and launch support.
`)

add('zh-Hans', `
1 页|# 页|最多 # 页|# 个核心界面|1 种语言|1 轮修改|# 轮修改
查看套餐明细|单页内容|页面示例|界面示例|可另购|服务范围与费用|网站维护|在线客服
1 个网站|1 个目标市场|跟踪 # 个关键词|每月 1 份报告|每月 # 分钟|1 个工作日内首次回复|# 个工作日内首次回复
每轮修改可集中提交一次约定设计范围内的意见。加页、加语言和月费服务另计，新增语言的定稿译文由你提供。
我会检查收录情况、研究顾客的搜索词，优化标题、正文和站内链接。月报会列出搜索曝光、点击表现和下一步建议。
搜索排名会变动。商家资料优化、访问追踪设置和新增语言另计。
适合偶尔更新的网站。我会检查网页和询价表单，小幅修改文字或替换图片。
适合经常发布资讯的网站。我会检查网站、更新内容并修复小问题。
适合持续接单的网店。我会测试下单和结账流程、更新商品并修复小问题。
首次回复时间指收到需求后多久回应。检查问题后，我会说明预计处理时间。
全新动画、制作新 3D 模型和大幅改版另计。
开工前确认商品数量和收款方式。商品上架服务和支付平台收费另计。
在线客服工具接入
接入你已有的聊天工具，设置在线客服入口和离线留言，并测试双方收发消息。
定制客服系统
顾客可以在线聊天，团队可以分配客服、更新工单状态和查询历史对话。
第三方平台费用另计。客服消息由你的团队回复。
landing|活动介绍、核心卖点、报名或询价入口|聚焦一次推广，引导访客点击报名或发起询价。
personal|个人简介、专业领域、合作方式、联系方式|展示你的经历和服务，让潜在客户直接联系你。
portfolio|精选作品/项目详情/关于与联系|用图集展示成品，搭配过程图片说明项目的设计思路。
business|首页/关于我们/服务介绍/作品展示/联系我们|介绍主营服务、展示过往作品，并通过询价表单收集客户需求。
corporate|公司简介/业务部门/企业动态与招聘|按部门整理业务，让合作方找到对应团队，求职者查看招聘信息。
catalog|产品分类/规格详情/产品询价|按系列浏览产品、比较规格，选好型号后提交询价。
shop|商品列表/商品详情/购物车/结账|顾客可筛选商品、查看详情、调整购物车并进入结账流程。
industry|服务列表/项目详情/办理流程/申请入口|按行业流程引导顾客选择服务、提交预约申请或报名。
motionSite|首页/关于我们/服务/图库/联系|含滚动进场、按钮动效、手机适配、WhatsApp 入口和基础 SEO。
interactiveSite|首页/工作室/服务/互动展厅/项目详情/流程/常见问题/联系|含鼠标跟随、视差滚动、页面转场、互动作品集和手机适配。
premiumSite|首页/品牌/团队/服务/作品集/项目一/项目二/项目三/流程/资讯/常见问题/联系|含品牌开场、文字动画、滚动控制、页面转场和性能优化。
immersiveSite|首页/3D 展示/产品介绍/技术规格/联系
cmsSite|管理面板/页面编辑/图片库/发布预览
memberSite|注册/登录/个人资料/会员专区/权限设置
bookingSystem|服务选择/可约时段/预约申请/预约详情/员工日历
storeSystem|商品管理/库存/订单列表/订单详情/发货管理/支付设置
crmSystem|客户档案/询价记录/销售阶段/跟进任务
saasPlatform|登录/工作区/数据面板/核心业务流程/角色权限
supportSystem|在线聊天窗口/客服收件箱/客服分配/工单详情/历史对话
web|首页/品牌介绍/服务/项目详情/联系|按业务定制网站结构与版式，适配手机和电脑，完成开发并协助上线。
`)

add('zh-Hant', `
1 頁|# 頁|最多 # 頁|# 個核心介面|1 種語言|1 輪修改|# 輪修改
查看方案內容|單頁內容|頁面範例|介面範例|可另購|服務範圍與費用|網站維護|線上客服
1 個網站|1 個目標市場|追蹤 # 個關鍵字|每月 1 份報告|每月 # 分鐘|1 個工作日內首次回覆|# 個工作日內首次回覆
每輪修改可集中提交一次約定設計範圍內的意見。新增頁面、語言和月費服務另計，翻譯定稿由你提供。
我會檢查索引狀況、研究顧客的搜尋詞，改善標題、內文和站內連結。月報列出搜尋曝光、點擊表現與下一步建議。
搜尋排名會變動。商家檔案優化、流量追蹤設定和新增語言另計。
適合偶爾更新的網站。我會檢查網頁和詢價表單，小幅修改文字或更換圖片。
適合經常發布消息的網站。我會檢查網站、更新內容並修正小問題。
適合持續接單的網店。我會測試下單和結帳流程、更新商品並修正小問題。
首次回覆時間指收到需求後多久回應。檢查問題後，我會說明預計處理時間。
新動畫、新 3D 模型和大幅改版另計。
開工前確認商品數量和收款方式。商品上架服務和支付平台費用另計。
線上客服工具串接
串接現有聊天工具，設定客服入口和離線留言，測試雙方收發訊息。
客製化客服系統
顧客可線上聊天，團隊可指派客服、更新工單狀態並查詢對話紀錄。
第三方平台費用另計。客服訊息由你的團隊回覆。
landing|活動介紹、主要賣點、報名或詢價入口|聚焦一次推廣，引導訪客報名或詢價。
personal|個人簡介、專業領域、合作方式、聯絡資訊
portfolio|精選作品/專案介紹/關於與聯絡
business|首頁/關於我們/服務介紹/作品展示/聯絡我們|介紹主要服務、展示作品，透過詢價表單收集客戶需求。
corporate|公司簡介/業務部門/最新消息與徵才
catalog|產品分類/規格詳情/產品詢價
shop|商品列表/商品詳情/購物車/結帳
industry|服務列表/項目詳情/辦理流程/申請入口
motionSite|首頁/關於我們/服務/圖庫/聯絡|含捲動進場、按鈕動效、手機版、WhatsApp 入口和基礎 SEO。
interactiveSite|首頁/工作室/服務/互動展廳/專案介紹/流程/常見問題/聯絡|含游標跟隨、視差捲動、頁面轉場、互動作品集與手機版。
premiumSite|首頁/品牌/團隊/服務/作品集/專案一/專案二/專案三/流程/消息/常見問題/聯絡|含品牌開場、文字動畫、捲動控制、轉場和效能優化。
immersiveSite|首頁/3D 展示/產品介紹/技術規格/聯絡
cmsSite|管理面板/頁面編輯/圖庫/發布預覽
memberSite|註冊/登入/個人資料/會員專區/權限設定
bookingSystem|選擇服務/可約時段/預約申請/預約詳情/員工日曆
storeSystem|商品管理/庫存/訂單列表/訂單詳情/出貨管理/付款設定
crmSystem|客戶檔案/詢價紀錄/銷售階段/跟進事項
saasPlatform|登入/工作區/儀表板/核心業務流程/角色權限
supportSystem|線上聊天/客服收件匣/指派客服/工單詳情/對話紀錄
web|首頁/品牌介紹/服務/專案詳情/聯絡
`)

add('ms', `
1 halaman|# halaman|Sehingga # halaman|# skrin utama|1 bahasa|1 pusingan semakan|# pusingan semakan
Butiran pakej|Bahagian halaman|Contoh halaman|Contoh skrin|Tambahan berbayar|Skop dan caj|Penyelenggaraan|Khidmat pelanggan
1 laman web|1 pasaran sasaran|Pantau # kata kunci|1 laporan bulanan|# minit sebulan|Balasan pertama dalam 1 hari bekerja|Balasan pertama dalam # hari bekerja
Satu pusingan merangkumi satu senarai pindaan reka bentuk yang dipersetujui. Halaman, bahasa tambahan dan servis bulanan dicaj berasingan. Anda sediakan terjemahan akhir.
Saya semak pengindeksan dan kata carian, kemudian perbaik tajuk, kandungan dan pautan dalaman. Laporan bulanan merangkumi paparan, klik dan cadangan seterusnya.
Kedudukan carian boleh berubah. Profil perniagaan, tetapan analitik dan bahasa tambahan dicaj berasingan.
Semakan laman dan borang pertanyaan serta perubahan kecil pada teks atau gambar.
Semakan berkala, kemas kini kandungan dan pembaikan kecil.
Ujian proses pembayaran, kemas kini produk dan pembaikan kecil.
Tempoh ini untuk balasan pertama. Masa pembaikan dianggarkan selepas semakan.
Animasi baharu, model 3D baharu dan reka bentuk semula dicaj berasingan.
Bilangan produk dan kaedah pembayaran dipersetujui dahulu. Muat naik produk dan yuran penyedia pembayaran dicaj berasingan.
Pemasangan sembang langsung
Saya sambungkan alat sembang anda, sediakan mesej luar talian dan uji penghantaran serta penerimaan.
Sistem khidmat pelanggan tersuai
Sembang langsung, agihan kepada ejen, status tiket dan sejarah perbualan.
Yuran pihak ketiga berasingan. Pasukan anda membalas mesej pelanggan.
landing|Tawaran, manfaat dan pendaftaran
personal|Profil, kepakaran, perkhidmatan dan hubungan
portfolio|Karya pilihan/Projek/Profil dan hubungan
business|Utama/Tentang kami/Perkhidmatan/Portfolio/Hubungi kami|Pamerkan perkhidmatan dan projek serta terima pertanyaan melalui borang.
corporate|Profil syarikat/Bahagian/Berita dan kerjaya
catalog|Kategori/Spesifikasi/Permintaan harga
shop|Senarai produk/Butiran produk/Troli/Pembayaran
industry|Perkhidmatan/Butiran/Proses/Permohonan
motionSite|Utama/Profil/Servis/Galeri/Hubungan|Kesan tatal dan butang, reka letak mudah alih, WhatsApp dan SEO asas.
interactiveSite|Utama/Studio/Servis/Galeri/Projek/Proses/Soalan lazim/Hubungan|Kursor khas, paralaks, peralihan halaman dan galeri interaktif mesra telefon.
premiumSite|Utama/Studio/Pasukan/Servis/Karya/Projek A/Projek B/Projek C/Proses/Berita/Soalan lazim/Hubungan|Pembukaan jenama, tipografi animasi, urutan tatal, peralihan dan pengoptimuman prestasi.
immersiveSite|Utama/Paparan 3D/Produk/Spesifikasi/Hubungan
cmsSite|Papan pemuka/Editor halaman/Pustaka media/Pratonton
memberSite|Pendaftaran/Log masuk/Profil/Ruang ahli/Akses
bookingSystem|Servis/Slot masa/Permohonan/Tempahan/Kalendar staf
storeSystem|Produk/Stok/Pesanan/Butiran pesanan/Penghantaran/Pembayaran
crmSystem|Pelanggan/Pertanyaan/Peringkat jualan/Susulan
saasPlatform|Log masuk/Ruang kerja/Papan pemuka/Aliran kerja/Peranan
supportSystem|Sembang/Peti masuk/Agihan ejen/Butiran tiket/Sejarah
web|Utama/Profil/Servis/Projek/Hubungan
`)

add('vi', `
1 trang|# trang|Tối đa # trang|# màn hình chính|1 ngôn ngữ|1 vòng chỉnh sửa|# vòng chỉnh sửa
Chi tiết gói|Các phần trên trang|Ví dụ về các trang|Màn hình mẫu|Mua thêm|Phạm vi và chi phí|Bảo trì|Hỗ trợ khách hàng
1 website|1 thị trường|Theo dõi # từ khóa|1 báo cáo mỗi tháng|# phút mỗi tháng|Phản hồi đầu tiên trong 1 ngày làm việc|Phản hồi đầu tiên trong # ngày làm việc
Mỗi vòng gồm một danh sách góp ý cho thiết kế đã thống nhất. Trang, ngôn ngữ bổ sung và dịch vụ hàng tháng tính riêng. Bạn cung cấp bản dịch cuối.
Tôi kiểm tra lập chỉ mục và từ khóa, tối ưu tiêu đề, nội dung và liên kết nội bộ. Báo cáo tháng nêu lượt hiển thị, lượt nhấp và đề xuất tiếp theo.
Thứ hạng có thể thay đổi. Hồ sơ doanh nghiệp, cài đặt đo lường và thêm ngôn ngữ tính riêng.
Kiểm tra trang và biểu mẫu liên hệ, chỉnh sửa nhỏ nội dung hoặc hình ảnh.
Kiểm tra định kỳ, cập nhật nội dung và sửa lỗi nhỏ.
Thử quy trình đặt hàng và thanh toán, cập nhật sản phẩm và sửa lỗi nhỏ.
Thời hạn trên áp dụng cho phản hồi đầu tiên. Tôi sẽ báo thời gian xử lý sau khi kiểm tra.
Hoạt ảnh mới, mô hình 3D mới và thiết kế lại tính riêng.
Thống nhất số sản phẩm và cách thanh toán trước khi làm. Phí đăng sản phẩm và phí cổng thanh toán tính riêng.
Tích hợp chat trực tuyến
Kết nối công cụ chat của bạn, bật tin nhắn ngoại tuyến và thử gửi nhận.
Hệ thống chăm sóc khách hàng
Chat trực tuyến, phân công nhân viên, trạng thái yêu cầu và lịch sử trò chuyện.
Phí bên thứ ba tính riêng. Đội ngũ của bạn trả lời khách hàng.
landing|Ưu đãi, lợi ích và đăng ký
personal|Tiểu sử, chuyên môn, dịch vụ và liên hệ
portfolio|Tác phẩm/Dự án/Giới thiệu và liên hệ
business|Trang chủ/Giới thiệu/Dịch vụ/Dự án/Liên hệ|Giới thiệu dịch vụ và dự án, nhận yêu cầu báo giá qua biểu mẫu.
corporate|Doanh nghiệp/Phòng ban/Tin tức và tuyển dụng
catalog|Danh mục/Thông số/Hỏi giá
shop|Danh sách sản phẩm/Chi tiết/Giỏ hàng/Thanh toán
industry|Dịch vụ/Chi tiết/Quy trình/Đăng ký
motionSite|Trang chủ/Giới thiệu/Dịch vụ/Thư viện/Liên hệ|Hiệu ứng cuộn và nút bấm, giao diện di động, WhatsApp và SEO cơ bản.
interactiveSite|Trang chủ/Studio/Dịch vụ/Thư viện/Dự án/Quy trình/Hỏi đáp/Liên hệ|Con trỏ riêng, hiệu ứng thị sai, chuyển trang và thư viện tương tác cho di động.
premiumSite|Trang chủ/Studio/Đội ngũ/Dịch vụ/Tác phẩm/Dự án A/Dự án B/Dự án C/Quy trình/Tin tức/Hỏi đáp/Liên hệ|Mở đầu thương hiệu, chữ động, hiệu ứng cuộn, chuyển trang và tối ưu hiệu suất.
immersiveSite|Trang chủ/Xem 3D/Sản phẩm/Thông số/Liên hệ
cmsSite|Bảng điều khiển/Sửa trang/Thư viện/Xem trước
memberSite|Đăng ký/Đăng nhập/Hồ sơ/Khu thành viên/Quyền truy cập
bookingSystem|Dịch vụ/Khung giờ/Yêu cầu/Chi tiết lịch hẹn/Lịch nhân viên
storeSystem|Sản phẩm/Tồn kho/Đơn hàng/Chi tiết đơn/Giao hàng/Thanh toán
crmSystem|Khách hàng/Yêu cầu/Bán hàng/Việc cần làm
saasPlatform|Đăng nhập/Không gian làm việc/Bảng điều khiển/Quy trình/Vai trò
supportSystem|Chat/Hộp thư/Phân công/Chi tiết yêu cầu/Lịch sử
web|Trang chủ/Giới thiệu/Dịch vụ/Dự án/Liên hệ
`)

add('th', `
1 หน้า|# หน้า|สูงสุด # หน้า|# หน้าจอหลัก|1 ภาษา|แก้ไข 1 รอบ|แก้ไข # รอบ
รายละเอียดแพ็กเกจ|ส่วนต่าง ๆ ในหน้า|ตัวอย่างหน้าเว็บ|ตัวอย่างหน้าจอ|บริการเสริม|ขอบเขตและค่าใช้จ่าย|ดูแลเว็บไซต์|บริการลูกค้า
1 เว็บไซต์|1 ตลาดเป้าหมาย|ติดตาม # คีย์เวิร์ด|รายงานเดือนละ 1 ฉบับ|# นาทีต่อเดือน|ตอบกลับครั้งแรกภายใน 1 วันทำการ|ตอบกลับครั้งแรกภายใน # วันทำการ
การแก้ไขหนึ่งรอบคือการรวบรวมความคิดเห็นส่งครั้งเดียวตามแบบที่ตกลงกัน หน้าและภาษาเพิ่มเติม รวมถึงบริการรายเดือนคิดแยก คุณจัดเตรียมคำแปลฉบับสมบูรณ์
ผมตรวจการจัดทำดัชนีและคำค้น ปรับชื่อหน้า เนื้อหา และลิงก์ภายใน รายงานรายเดือนสรุปยอดแสดงผล คลิก และสิ่งที่ควรทำต่อ
อันดับค้นหาเปลี่ยนแปลงได้ การปรับโปรไฟล์ธุรกิจ ตั้งค่าการวิเคราะห์ และเพิ่มภาษาคิดแยก
ตรวจหน้าเว็บและแบบฟอร์มติดต่อ แก้ข้อความหรือรูปภาพเล็กน้อย
ตรวจเว็บไซต์ อัปเดตเนื้อหาและแก้ปัญหาเล็กน้อยเป็นประจำ
ทดสอบการสั่งซื้อและชำระเงิน อัปเดตสินค้าและแก้ปัญหาเล็กน้อย
เวลานี้สำหรับการตอบกลับครั้งแรก จะแจ้งระยะเวลาแก้ไขหลังตรวจปัญหา
แอนิเมชันใหม่ โมเดล 3D ใหม่และการออกแบบใหม่คิดแยก
ตกลงจำนวนสินค้าและวิธีชำระเงินก่อนเริ่ม ค่าลงสินค้าและค่าธรรมเนียมผู้ให้บริการชำระเงินคิดแยก
ติดตั้งแชตสด
เชื่อมต่อเครื่องมือแชตที่คุณมี ตั้งค่าฝากข้อความออฟไลน์และทดสอบรับส่งข้อความ
ระบบบริการลูกค้า
แชตสด มอบหมายเจ้าหน้าที่ ติดตามสถานะคำร้องและดูประวัติการสนทนา
ค่าบริการภายนอกคิดแยก ทีมของคุณเป็นผู้ตอบลูกค้า
landing|ข้อเสนอ จุดเด่น และการลงทะเบียน
personal|ประวัติ ความเชี่ยวชาญ บริการ และช่องทางติดต่อ
portfolio|ผลงาน/รายละเอียดโครงการ/เกี่ยวกับและติดต่อ
business|หน้าแรก/เกี่ยวกับเรา/บริการ/ผลงาน/ติดต่อ|แนะนำบริการและผลงาน พร้อมแบบฟอร์มขอใบเสนอราคา
corporate|บริษัท/ฝ่ายงาน/ข่าวสารและรับสมัครงาน
catalog|หมวดหมู่/ข้อมูลสินค้า/ขอราคา
shop|รายการสินค้า/รายละเอียดสินค้า/ตะกร้า/ชำระเงิน
industry|บริการ/รายละเอียด/ขั้นตอน/ใบสมัคร
motionSite|หน้าแรก/เกี่ยวกับ/บริการ/แกลเลอรี/ติดต่อ|เอฟเฟกต์เลื่อนหน้าและปุ่ม รองรับมือถือ WhatsApp และ SEO พื้นฐาน
interactiveSite|หน้าแรก/สตูดิโอ/บริการ/แกลเลอรี/โครงการ/ขั้นตอน/คำถามพบบ่อย/ติดต่อ|เคอร์เซอร์เฉพาะ พารัลแลกซ์ เอฟเฟกต์เปลี่ยนหน้า และแกลเลอรีโต้ตอบบนมือถือ
premiumSite|หน้าแรก/สตูดิโอ/ทีม/บริการ/ผลงาน/โครงการ A/โครงการ B/โครงการ C/ขั้นตอน/ข่าว/คำถามพบบ่อย/ติดต่อ|แอนิเมชันเปิดแบรนด์ ตัวอักษรเคลื่อนไหว เอฟเฟกต์เลื่อนและเปลี่ยนหน้า พร้อมปรับประสิทธิภาพ
immersiveSite|หน้าแรก/มุมมอง 3D/สินค้า/ข้อมูลจำเพาะ/ติดต่อ
cmsSite|แดชบอร์ด/แก้ไขหน้า/คลังสื่อ/ดูตัวอย่าง
memberSite|สมัคร/เข้าสู่ระบบ/โปรไฟล์/พื้นที่สมาชิก/สิทธิ์
bookingSystem|บริการ/เวลา/คำขอจอง/รายละเอียด/ปฏิทินทีม
storeSystem|สินค้า/สต็อก/คำสั่งซื้อ/รายละเอียด/จัดส่ง/ชำระเงิน
crmSystem|ลูกค้า/คำถาม/ขั้นตอนการขาย/ติดตาม
saasPlatform|เข้าสู่ระบบ/พื้นที่ทำงาน/แดชบอร์ด/งานหลัก/บทบาท
supportSystem|แชต/กล่องข้อความ/มอบหมาย/รายละเอียดคำร้อง/ประวัติ
web|หน้าแรก/เกี่ยวกับ/บริการ/โครงการ/ติดต่อ
`)

add('km', `
1 ទំព័រ|# ទំព័រ|រហូតដល់ # ទំព័រ|# ផ្ទាំងសំខាន់|1 ភាសា|កែ 1 ជុំ|កែ # ជុំ
ព័ត៌មានកញ្ចប់|ផ្នែកក្នុងទំព័រ|ទំព័រគំរូ|ផ្ទាំងគំរូ|សេវាបន្ថែម|វិសាលភាព និងថ្លៃសេវា|ថែទាំគេហទំព័រ|សេវាអតិថិជន
1 គេហទំព័រ|1 ទីផ្សារគោលដៅ|តាមដានពាក្យគន្លឹះ # ពាក្យ|របាយការណ៍ 1 ក្នុងមួយខែ|# នាទីក្នុងមួយខែ|ឆ្លើយដំបូងក្នុង 1 ថ្ងៃធ្វើការ|ឆ្លើយដំបូងក្នុង # ថ្ងៃធ្វើការ
មួយជុំគឺបញ្ជីសំណើកែមួយតាមការរចនាដែលបានព្រមព្រៀង។ ទំព័រ ភាសាបន្ថែម និងសេវាប្រចាំខែគិតថ្លៃដាច់ដោយឡែក។ អ្នកផ្តល់អត្ថបទបកប្រែចុងក្រោយ។
ខ្ញុំពិនិត្យការចុះលិបិក្រម និងពាក្យស្វែងរក កែលម្អចំណងជើង អត្ថបទ និងតំណខាងក្នុង។ របាយការណ៍ប្រចាំខែបង្ហាញការមើលឃើញ ចំនួនចុច និងជំហានបន្ទាប់។
ចំណាត់ថ្នាក់អាចប្រែប្រួល។ ការកែប្រវត្តិអាជីវកម្ម ការដំឡើងការវិភាគ និងភាសាបន្ថែមគិតថ្លៃផ្សេង។
ពិនិត្យគេហទំព័រ និងទម្រង់ទំនាក់ទំនង កែអត្ថបទ ឬរូបភាពតិចតួច។
ពិនិត្យជាប្រចាំ ធ្វើបច្ចុប្បន្នភាពមាតិកា និងកែបញ្ហាតូចៗ។
សាកល្បងការបញ្ជាទិញ និងបង់ប្រាក់ ធ្វើបច្ចុប្បន្នភាពផលិតផល និងកែបញ្ហាតូចៗ។
ពេលនេះសម្រាប់ការឆ្លើយដំបូង។ ខ្ញុំប្រាប់រយៈពេលជួសជុលបន្ទាប់ពីពិនិត្យបញ្ហា។
ចលនាថ្មី ម៉ូដែល 3D ថ្មី និងការរចនាឡើងវិញគិតថ្លៃផ្សេង។
ព្រមព្រៀងចំនួនផលិតផល និងការទូទាត់ជាមុន។ ការបញ្ចូលផលិតផល និងកម្រៃទូទាត់គិតថ្លៃផ្សេង។
ភ្ជាប់ឧបករណ៍ជជែក
ភ្ជាប់ឧបករណ៍ជជែករបស់អ្នក បើកសារក្រៅបណ្ដាញ និងសាកល្បងផ្ញើនិងទទួល។
ប្រព័ន្ធសេវាអតិថិជន
ជជែកផ្ទាល់ បែងចែកភ្នាក់ងារ តាមដានស្ថានភាពសំណើ និងប្រវត្តិសន្ទនា។
ថ្លៃភាគីទីបីគិតផ្សេង។ ក្រុមរបស់អ្នកឆ្លើយអតិថិជន។
landing|សំណើ អត្ថប្រយោជន៍ និងការចុះឈ្មោះ
personal|ប្រវត្តិ ជំនាញ សេវា និងទំនាក់ទំនង
portfolio|ស្នាដៃ/គម្រោង/ប្រវត្តិនិងទំនាក់ទំនង
business|ទំព័រដើម/អំពីយើង/សេវា/ស្នាដៃ/ទាក់ទង|បង្ហាញសេវា និងគម្រោង ព្រមទាំងទទួលសំណើតម្លៃតាមទម្រង់។
corporate|ក្រុមហ៊ុន/ផ្នែក/ព័ត៌មាននិងការងារ
catalog|ប្រភេទ/លក្ខណៈផលិតផល/សុំតម្លៃ
shop|ផលិតផល/ព័ត៌មានលម្អិត/កន្ត្រក/ទូទាត់
industry|សេវា/ព័ត៌មាន/ដំណើរការ/ពាក្យសុំ
motionSite|ទំព័រដើម/អំពី/សេវា/រូបភាព/ទាក់ទង|ចលនាពេលរំកិល និងប៊ូតុង ប្លង់ទូរសព្ទ WhatsApp និង SEO មូលដ្ឋាន។
interactiveSite|ទំព័រដើម/ស្ទូឌីយោ/សេវា/រូបភាព/គម្រោង/ដំណើរការ/សំណួរ/ទាក់ទង|ទស្សន៍ទ្រនិចផ្ទាល់ខ្លួន ចលនាស្រទាប់ ការប្តូរទំព័រ និងវិចិត្រសាលអន្តរកម្មលើទូរសព្ទ។
premiumSite|ទំព័រដើម/ស្ទូឌីយោ/ក្រុម/សេវា/ស្នាដៃ/គម្រោង A/គម្រោង B/គម្រោង C/ដំណើរការ/ព័ត៌មាន/សំណួរ/ទាក់ទង|ចលនាណែនាំម៉ាក អក្សរ ការរំកិល ការប្តូរទំព័រ និងការកែលម្អល្បឿន។
immersiveSite|ទំព័រដើម/បង្ហាញ 3D/ផលិតផល/លក្ខណៈ/ទាក់ទង
cmsSite|ផ្ទាំងគ្រប់គ្រង/កែទំព័រ/រូបភាព/មើលជាមុន
memberSite|ចុះឈ្មោះ/ចូល/ប្រវត្តិ/សមាជិក/សិទ្ធិ
bookingSystem|សេវា/ពេលវេលា/សំណើ/ការកក់/ប្រតិទិន
storeSystem|ផលិតផល/ស្តុក/បញ្ជាទិញ/ព័ត៌មានលម្អិត/ដឹកជញ្ជូន/ទូទាត់
crmSystem|អតិថិជន/សំណួរ/ការលក់/តាមដាន
saasPlatform|ចូល/កន្លែងធ្វើការ/ផ្ទាំងគ្រប់គ្រង/លំហូរការងារ/តួនាទី
supportSystem|ជជែក/ប្រអប់សារ/បែងចែក/សំណើ/ប្រវត្តិ
web|ទំព័រដើម/អំពី/សេវា/គម្រោង/ទាក់ទង
`)

add('ja', `
1ページ|#ページ|最大#ページ|主要#画面|1言語|修正1回|修正#回
プランの詳細|ページ内の構成|ページ構成例|画面構成例|有料オプション|対応範囲と料金|サイト保守|カスタマーサポート
1サイト|対象市場1か所|キーワード#件を追跡|月次レポート1件|月#分|1営業日以内に初回返信|#営業日以内に初回返信
合意したデザインへの修正依頼をまとめて1回とします。ページ・言語の追加と月額サービスは別料金です。翻訳原稿はご用意ください。
インデックス状況と検索語を調べ、タイトル・本文・内部リンクを改善します。月次レポートでは表示回数、クリック数、次の改善案をお伝えします。
順位は変動します。ビジネスプロフィールの最適化、計測設定、言語追加は別料金です。
サイトとお問い合わせフォームの確認、テキストや画像の軽微な変更。
定期的な動作確認、コンテンツ更新、軽微な修正。
注文と決済のテスト、商品情報の更新、軽微な修正。
初回返信までの目安です。修正にかかる時間は確認後にお知らせします。
新規アニメーション、3Dモデル制作、大幅なデザイン変更は別料金です。
商品数と決済方法は事前に確認します。商品登録と決済手数料は別料金です。
チャットツール連携
既存のチャットを設置し、不在時のメッセージ受付と送受信テストを行います。
カスタマーサポートシステム
ライブチャット、担当者の割り当て、チケットの進捗管理、会話履歴。
外部サービス料金は別途必要です。顧客対応はお客様のチームが行います。
landing|特典、メリット、申込窓口
personal|自己紹介、専門分野、サービス、連絡先
portfolio|作品一覧/制作事例/プロフィールと連絡先
business|ホーム/会社紹介/サービス/実績/お問い合わせ|サービスや実績を紹介し、フォームでお問い合わせを受け付けます。
corporate|企業情報/事業部門/ニュースと採用
catalog|カテゴリー/商品仕様/見積依頼
shop|商品一覧/商品詳細/カート/決済
industry|サービス/詳細/手続き/申込
motionSite|ホーム/紹介/サービス/ギャラリー/お問い合わせ|スクロールとボタンの演出、スマホ対応、WhatsApp、基本SEO。
interactiveSite|ホーム/スタジオ/サービス/ギャラリー/事例/制作工程/よくある質問/お問い合わせ|独自カーソル、視差効果、画面遷移、スマホ対応の体験型ギャラリー。
premiumSite|ホーム/スタジオ/チーム/サービス/実績/事例A/事例B/事例C/制作工程/記事/よくある質問/お問い合わせ|ブランド動画演出、文字アニメーション、スクロール演出、画面遷移、速度調整。
immersiveSite|ホーム/3Dビュー/製品紹介/仕様/連絡先
cmsSite|管理画面/ページ編集/画像管理/プレビュー
memberSite|登録/ログイン/プロフィール/会員専用ページ/権限設定
bookingSystem|サービス/空き枠/予約申請/予約詳細/スタッフ用カレンダー
storeSystem|商品/在庫/注文一覧/注文詳細/配送/決済設定
crmSystem|顧客/お問い合わせ/商談/フォロー
saasPlatform|ログイン/ワークスペース/ダッシュボード/主要業務/権限
supportSystem|チャット/受信箱/担当割当/チケット詳細/履歴
web|ホーム/紹介/サービス/事例/お問い合わせ
`)

add('ko', `
1페이지|#페이지|최대 #페이지|핵심 화면 #개|언어 1개|수정 1회|수정 #회
패키지 상세|페이지 구성|페이지 예시|화면 예시|유료 옵션|범위 및 비용|사이트 유지보수|고객 지원
사이트 1개|목표 시장 1곳|키워드 #개 추적|월간 보고서 1부|월 #분|영업일 기준 1일 이내 첫 답변|영업일 기준 #일 이내 첫 답변
합의된 디자인에 대한 의견을 한 번에 모아 주시면 수정 1회로 계산합니다. 페이지와 언어 추가 및 월정액 서비스는 별도이며 번역본은 고객이 제공합니다.
색인과 검색어를 확인하고 제목, 본문, 내부 링크를 개선합니다. 월간 보고서에 노출 수, 클릭 수, 다음 개선안을 담습니다.
검색 순위는 변동됩니다. 비즈니스 프로필 최적화, 분석 설정 및 언어 추가는 별도입니다.
웹사이트와 문의 양식을 확인하고 문구나 이미지를 소폭 수정합니다.
정기 점검, 콘텐츠 업데이트 및 간단한 오류 수정.
주문과 결제 테스트, 상품 업데이트 및 간단한 오류 수정.
첫 답변까지의 시간입니다. 문제 확인 후 예상 처리 시간을 안내합니다.
신규 애니메이션, 3D 모델 제작 및 전면 개편은 별도입니다.
상품 수와 결제 방식은 사전에 협의합니다. 상품 등록과 결제 수수료는 별도입니다.
실시간 채팅 연결
기존 채팅 도구 연결, 부재중 메시지 설정 및 송수신 테스트.
맞춤형 고객 지원 시스템
실시간 채팅, 상담원 배정, 문의 처리 상태 및 대화 기록.
외부 서비스 요금은 별도입니다. 고객 응대는 귀사의 담당자가 합니다.
landing|혜택, 주요 장점, 신청
personal|소개, 전문 분야, 서비스, 연락처
portfolio|주요 작품/프로젝트/소개 및 연락처
business|홈/회사 소개/서비스/작업 사례/문의|서비스와 사례를 소개하고 양식으로 문의를 받습니다.
corporate|회사 소개/사업 부문/소식 및 채용
catalog|분류/제품 사양/견적 요청
shop|상품 목록/상품 상세/장바구니/결제
industry|서비스/상세/절차/신청
motionSite|홈/소개/서비스/갤러리/문의|스크롤 및 버튼 효과, 모바일 레이아웃, WhatsApp과 기본 SEO.
interactiveSite|홈/스튜디오/서비스/갤러리/프로젝트/절차/자주 묻는 질문/문의|맞춤 커서, 시차 효과, 페이지 전환, 모바일용 인터랙티브 갤러리.
premiumSite|홈/스튜디오/팀/서비스/작품/사례 A/사례 B/사례 C/절차/소식/자주 묻는 질문/문의|브랜드 인트로, 글자 애니메이션, 스크롤 효과, 화면 전환 및 성능 최적화.
immersiveSite|홈/3D 보기/제품/사양/문의
cmsSite|관리 화면/페이지 편집/미디어/미리보기
memberSite|가입/로그인/프로필/회원 전용/권한
bookingSystem|서비스/예약 가능 시간/신청/예약 상세/직원 일정
storeSystem|상품/재고/주문 목록/주문 상세/배송/결제 설정
crmSystem|고객 정보/문의/영업 단계/후속 조치
saasPlatform|로그인/작업 공간/대시보드/핵심 업무/역할
supportSystem|채팅/받은 편지함/담당자 배정/문의 상세/기록
web|홈/소개/서비스/프로젝트/문의
`)

add('id', `
1 halaman|# halaman|Hingga # halaman|# layar utama|1 bahasa|1 putaran revisi|# putaran revisi
Detail paket|Bagian halaman|Contoh halaman|Contoh layar|Tambahan berbayar|Cakupan dan biaya|Pemeliharaan|Layanan pelanggan
1 situs|1 target pasar|Pantau # kata kunci|1 laporan bulanan|# menit per bulan|Respons pertama dalam 1 hari kerja|Respons pertama dalam # hari kerja
Satu putaran mencakup satu daftar revisi desain yang disepakati. Halaman, bahasa tambahan dan layanan bulanan dibayar terpisah. Anda menyiapkan terjemahan akhir.
Saya memeriksa indeks dan kueri pencarian, memperbaiki judul, teks dan tautan internal. Laporan bulanan memuat tayangan, klik, dan saran berikutnya.
Peringkat dapat berubah. Profil bisnis, pengaturan analitik dan penambahan bahasa dikenakan biaya terpisah.
Pengecekan situs dan formulir kontak serta perubahan kecil pada teks atau gambar.
Pengecekan rutin, pembaruan konten dan perbaikan ringan.
Uji pesanan dan pembayaran, pembaruan produk serta perbaikan ringan.
Waktu ini untuk respons pertama. Estimasi perbaikan diberikan setelah pemeriksaan.
Animasi dan model 3D baru serta desain ulang dihitung terpisah.
Jumlah produk dan cara pembayaran disepakati dahulu. Unggah produk dan biaya penyedia pembayaran dihitung terpisah.
Integrasi chat langsung
Menghubungkan alat chat Anda, mengaktifkan pesan luring serta menguji pengiriman dan penerimaan.
Sistem layanan pelanggan
Chat langsung, penugasan agen, status tiket dan riwayat percakapan.
Biaya pihak ketiga terpisah. Tim Anda membalas pesan pelanggan.
landing|Penawaran, manfaat dan pendaftaran
personal|Profil, keahlian, layanan dan kontak
portfolio|Karya pilihan/Proyek/Profil dan kontak
business|Beranda/Tentang kami/Layanan/Karya/Kontak|Tampilkan layanan dan proyek serta terima permintaan melalui formulir.
corporate|Profil perusahaan/Divisi/Berita dan karier
catalog|Kategori/Spesifikasi/Minta harga
shop|Daftar produk/Detail/Keranjang/Pembayaran
industry|Layanan/Detail/Proses/Pendaftaran
motionSite|Beranda/Profil/Layanan/Galeri/Kontak|Efek gulir dan tombol, tata letak seluler, WhatsApp dan SEO dasar.
interactiveSite|Beranda/Studio/Layanan/Galeri/Proyek/Proses/Tanya jawab/Kontak|Kursor khusus, paralaks, transisi dan galeri interaktif yang ramah seluler.
premiumSite|Beranda/Studio/Tim/Layanan/Karya/Proyek A/Proyek B/Proyek C/Proses/Berita/Tanya jawab/Kontak|Intro merek, animasi teks, efek gulir, transisi dan optimasi kinerja.
immersiveSite|Beranda/Tampilan 3D/Produk/Spesifikasi/Kontak
cmsSite|Dasbor/Editor halaman/Media/Pratinjau
memberSite|Pendaftaran/Masuk/Profil/Area anggota/Akses
bookingSystem|Layanan/Jadwal/Permintaan/Detail/Kalender staf
storeSystem|Produk/Stok/Pesanan/Detail pesanan/Pengiriman/Pembayaran
crmSystem|Pelanggan/Pertanyaan/Tahap penjualan/Tindak lanjut
saasPlatform|Masuk/Ruang kerja/Dasbor/Alur kerja/Peran
supportSystem|Chat/Kotak masuk/Penugasan/Detail tiket/Riwayat
web|Beranda/Profil/Layanan/Proyek/Kontak
`)

add('es', `
1 página|# páginas|Hasta # páginas|# pantallas principales|1 idioma|1 ronda de cambios|# rondas de cambios
Detalles del paquete|Secciones|Ejemplo de páginas|Ejemplo de pantallas|Extras opcionales|Alcance y tarifas|Mantenimiento|Atención al cliente
1 sitio web|1 mercado objetivo|Seguimiento de # palabras clave|1 informe mensual|# min al mes|Primera respuesta en 1 día hábil|Primera respuesta en un máximo de # días hábiles
Una ronda reúne tus comentarios sobre el diseño acordado. Las páginas e idiomas adicionales y los servicios mensuales se cobran aparte. Tú entregas las traducciones.
Reviso la indexación y las búsquedas, optimizo títulos, textos y enlaces internos e incluyo impresiones, clics y próximos pasos en el informe mensual.
Las posiciones pueden cambiar. El perfil de empresa, la configuración de analítica y los idiomas adicionales se cobran aparte.
Revisión del sitio y del formulario, con pequeños cambios de texto o imágenes.
Revisiones periódicas, actualización de contenido y pequeños arreglos.
Pruebas de compra y pago, actualización de productos y pequeños arreglos.
El plazo se refiere a la primera respuesta. Tras la revisión te indico el tiempo de reparación.
Las animaciones y modelos 3D nuevos y el rediseño se cobran aparte.
Acordamos cantidad de productos y método de pago antes de empezar. La carga de productos y las comisiones se pagan aparte.
Integración de chat
Conecto tu herramienta de chat, activo mensajes sin conexión y pruebo el envío y la recepción.
Sistema de atención al cliente
Chat en vivo, asignación de agentes, estado de solicitudes e historial de conversaciones.
Los servicios externos se pagan aparte. Tu equipo responde a los clientes.
landing|Oferta, ventajas e inscripción
personal|Presentación, experiencia, servicios y contacto
portfolio|Trabajos/Proyecto/Perfil y contacto
business|Inicio/Empresa/Servicios/Proyectos/Contacto|Presenta servicios y proyectos y recibe consultas por formulario.
corporate|Empresa/Divisiones/Noticias y empleo
catalog|Categorías/Especificaciones/Solicitud de precio
shop|Productos/Ficha/Carrito/Pago
industry|Servicios/Detalles/Proceso/Solicitud
motionSite|Inicio/Perfil/Servicios/Galería/Contacto|Efectos de desplazamiento y botones, diseño móvil, WhatsApp y SEO básico.
interactiveSite|Inicio/Estudio/Servicios/Galería/Proyecto/Proceso/Preguntas/Contacto|Cursor personalizado, paralaje, transiciones y galería interactiva para móviles.
premiumSite|Inicio/Estudio/Equipo/Servicios/Trabajos/Proyecto A/Proyecto B/Proyecto C/Proceso/Noticias/Preguntas/Contacto|Intro de marca, textos animados, desplazamiento, transiciones y optimización del rendimiento.
immersiveSite|Inicio/Visor 3D/Producto/Especificaciones/Contacto
cmsSite|Panel/Editor/Multimedia/Vista previa
memberSite|Registro/Acceso/Perfil/Área privada/Permisos
bookingSystem|Servicios/Horarios/Solicitud/Reserva/Agenda del equipo
storeSystem|Productos/Existencias/Pedidos/Detalle/Envíos/Pagos
crmSystem|Clientes/Consultas/Ventas/Seguimiento
saasPlatform|Acceso/Espacio de trabajo/Panel/Flujo principal/Roles
supportSystem|Chat/Bandeja/Asignación/Detalle de solicitud/Historial
web|Inicio/Perfil/Servicios/Proyecto/Contacto
`)

add('fr', `
1 page|# pages|Jusqu’à # pages|# écrans principaux|1 langue|1 série de retouches|# séries de retouches
Détail de la formule|Sections|Exemple de pages|Exemple d’écrans|Options payantes|Périmètre et frais|Maintenance|Service client
1 site|1 marché cible|Suivi de # mots-clés|1 bilan mensuel|# min par mois|Première réponse sous 1 jour ouvré|Première réponse sous # jours ouvrés
Une série regroupe vos retours sur la maquette convenue. Les pages et langues supplémentaires et les services mensuels sont facturés à part. Vous fournissez les traductions.
Je vérifie l’indexation et les requêtes, puis j’optimise titres, textes et liens internes. Le bilan mensuel détaille impressions, clics et actions conseillées.
Le classement peut évoluer. La fiche d’établissement, le paramétrage des statistiques et les langues supplémentaires sont facturés à part.
Contrôle du site et du formulaire, retouches légères des textes ou images.
Contrôles réguliers, mise à jour des contenus et petites corrections.
Tests du parcours d’achat, mise à jour des produits et petites corrections.
Ce délai concerne la première réponse. J’estime le temps de correction après diagnostic.
Les nouvelles animations, les nouveaux modèles 3D et la refonte sont facturés à part.
Nous convenons du nombre de produits et des modes de paiement en amont. La saisie des produits et les commissions sont en supplément.
Installation du chat
Je connecte votre outil de chat, active les messages hors ligne et teste l’envoi et la réception.
Système de service client
Chat en direct, attribution aux agents, suivi des tickets et historique des échanges.
Les frais de tiers sont à part. Votre équipe répond aux clients.
landing|Offre, avantages et inscription
personal|Profil, expertise, services et contact
portfolio|Réalisations/Projet/Profil et contact
business|Accueil/Entreprise/Services/Projets/Contact|Présentez vos services et réalisations et recevez les demandes par formulaire.
corporate|Entreprise/Divisions/Actualités et recrutement
catalog|Catégories/Caractéristiques/Demande de prix
shop|Produits/Fiche produit/Panier/Paiement
industry|Services/Détails/Étapes/Demande
motionSite|Accueil/Profil/Services/Galerie/Contact|Effets de défilement et de boutons, version mobile, WhatsApp et SEO de base.
interactiveSite|Accueil/Studio/Services/Galerie/Projet/Étapes/FAQ/Contact|Curseur personnalisé, parallaxe, transitions et galerie interactive adaptée au mobile.
premiumSite|Accueil/Studio/Équipe/Services/Réalisations/Projet A/Projet B/Projet C/Étapes/Actualités/FAQ/Contact|Introduction de marque, texte animé, défilement, transitions et optimisation des performances.
immersiveSite|Accueil/Vue 3D/Produit/Fiche technique/Contact
cmsSite|Tableau de bord/Éditeur/Médias/Aperçu
memberSite|Inscription/Connexion/Profil/Espace membre/Accès
bookingSystem|Services/Créneaux/Demande/Réservation/Agenda
storeSystem|Produits/Stock/Commandes/Détail/Expédition/Paiement
crmSystem|Clients/Demandes/Ventes/Suivi
saasPlatform|Connexion/Espace de travail/Tableau de bord/Processus/Rôles
supportSystem|Chat/Réception/Attribution/Ticket/Historique
web|Accueil/Présentation/Services/Projet/Contact
`)

add('de', `
1 Seite|# Seiten|Bis zu # Seiten|# Kernansichten|1 Sprache|1 Korrekturrunde|# Korrekturrunden
Paketdetails|Abschnitte|Beispielseiten|Beispielansichten|Kostenpflichtige Extras|Umfang und Kosten|Wartung|Kundenservice
1 Website|1 Zielmarkt|# Suchbegriffe im Blick|1 Monatsbericht|# Min. pro Monat|Erste Antwort innerhalb eines Werktags|Erste Antwort innerhalb von # Werktagen
Eine Runde bündelt dein Feedback zum vereinbarten Entwurf. Weitere Seiten, Sprachen und monatliche Dienste kosten extra. Die Übersetzungen lieferst du.
Ich prüfe Indexierung und Suchanfragen und optimiere Titel, Texte und interne Links. Der Monatsbericht zeigt Impressionen, Klicks und nächste Schritte.
Platzierungen können schwanken. Unternehmensprofil, Analyse-Einrichtung und weitere Sprachen kosten extra.
Website und Formular prüfen, kleine Text- oder Bildänderungen vornehmen.
Regelmäßige Prüfung, Aktualisierung der Inhalte und kleine Korrekturen.
Bestellablauf testen, Produkte aktualisieren und kleinere Fehler beheben.
Die Frist gilt für die erste Antwort. Den Aufwand schätze ich nach der Prüfung.
Neue Animationen, neue 3D-Modelle und ein Redesign kosten extra.
Produktanzahl und Zahlungsarten vereinbaren wir vorab. Produktpflege und Zahlungsgebühren kosten extra.
Livechat einrichten
Ich binde dein Chat-Tool ein, aktiviere Offline-Nachrichten und teste Versand und Empfang.
Kundenservice-System
Livechat, Zuweisung an Mitarbeitende, Ticketstatus und Gesprächsverlauf.
Drittanbieter berechnen separat. Dein Team beantwortet die Anfragen.
landing|Angebot, Vorteile und Anmeldung
personal|Profil, Fachgebiet, Leistungen und Kontakt
portfolio|Arbeiten/Projekt/Profil und Kontakt
business|Start/Über uns/Leistungen/Projekte/Kontakt|Leistungen und Projekte zeigen und Anfragen per Formular erhalten.
corporate|Unternehmen/Bereiche/News und Karriere
catalog|Kategorien/Produktdaten/Preisanfrage
shop|Produkte/Details/Warenkorb/Kasse
industry|Leistungen/Details/Ablauf/Antrag
motionSite|Start/Profil/Leistungen/Galerie/Kontakt|Scroll- und Button-Effekte, mobile Gestaltung, WhatsApp und Basis-SEO.
interactiveSite|Start/Studio/Leistungen/Galerie/Projekt/Ablauf/FAQ/Kontakt|Eigener Cursor, Parallaxe, Seitenübergänge und interaktive Galerie für Mobilgeräte.
premiumSite|Start/Studio/Team/Leistungen/Arbeiten/Projekt A/Projekt B/Projekt C/Ablauf/News/FAQ/Kontakt|Markenintro, animierte Schrift, Scrollsequenzen, Übergänge und Leistungsoptimierung.
immersiveSite|Start/3D-Ansicht/Produkt/Daten/Kontakt
cmsSite|Übersicht/Seiteneditor/Medien/Vorschau
memberSite|Registrierung/Anmeldung/Profil/Mitgliederbereich/Rechte
bookingSystem|Angebote/Zeiten/Anfrage/Buchung/Teamkalender
storeSystem|Produkte/Bestand/Bestellungen/Details/Versand/Zahlung
crmSystem|Kunden/Anfragen/Verkauf/Nachverfolgung
saasPlatform|Anmeldung/Arbeitsbereich/Dashboard/Kernprozess/Rollen
supportSystem|Chat/Posteingang/Zuweisung/Ticket/Verlauf
web|Start/Profil/Leistungen/Projekt/Kontakt
`)

add('pt-BR', `
1 página|# páginas|Até # páginas|# telas principais|1 idioma|1 rodada de ajustes|# rodadas de ajustes
Detalhes do pacote|Seções|Exemplo de páginas|Exemplo de telas|Extras opcionais|Escopo e valores|Manutenção|Atendimento ao cliente
1 site|1 mercado-alvo|Acompanhamento de # palavras-chave|1 relatório mensal|# min por mês|Primeira resposta em até 1 dia útil|Primeira resposta em até # dias úteis
Cada rodada reúne suas sugestões sobre o design combinado. Páginas, idiomas adicionais e serviços mensais são cobrados à parte. Você envia as traduções finais.
Verifico a indexação e as buscas e otimizo títulos, textos e links internos. O relatório mensal mostra impressões, cliques e sugestões para o próximo mês.
As posições variam. Perfil da empresa, configuração de métricas e idiomas extras são cobrados à parte.
Verificação do site e do formulário, com pequenos ajustes de texto ou imagens.
Verificações regulares, atualização de conteúdo e pequenos reparos.
Testes de compra e pagamento, atualização de produtos e pequenos reparos.
O prazo vale para a primeira resposta. Estimo o tempo de correção após a análise.
Novas animações e modelos 3D e reformulações são cobrados à parte.
Definimos a quantidade de produtos e a forma de pagamento antes de começar. Cadastro de produtos e taxas de pagamento são cobrados à parte.
Instalação de chat
Conecto sua ferramenta de chat, ativo mensagens offline e testo o envio e o recebimento.
Sistema de atendimento ao cliente
Chat ao vivo, atribuição de atendentes, status dos chamados e histórico de conversas.
Taxas de terceiros são cobradas à parte. Sua equipe responde aos clientes.
landing|Oferta, benefícios e inscrição
personal|Perfil, experiência, serviços e contato
portfolio|Trabalhos/Projeto/Perfil e contato
business|Início/Empresa/Serviços/Projetos/Contato|Apresente serviços e projetos e receba pedidos pelo formulário.
corporate|Empresa/Divisões/Notícias e carreiras
catalog|Categorias/Especificações/Orçamento
shop|Produtos/Detalhes/Carrinho/Pagamento
industry|Serviços/Detalhes/Processo/Solicitação
motionSite|Início/Perfil/Serviços/Galeria/Contato|Efeitos de rolagem e botões, layout para celular, WhatsApp e SEO básico.
interactiveSite|Início/Estúdio/Serviços/Galeria/Projeto/Processo/Dúvidas/Contato|Cursor personalizado, paralaxe, transições e galeria interativa para celular.
premiumSite|Início/Estúdio/Equipe/Serviços/Trabalhos/Projeto A/Projeto B/Projeto C/Processo/Notícias/Dúvidas/Contato|Abertura da marca, textos animados, rolagem, transições e otimização de desempenho.
immersiveSite|Início/Visualização 3D/Produto/Especificações/Contato
cmsSite|Painel/Editor/Mídia/Prévia
memberSite|Cadastro/Login/Perfil/Área de membros/Permissões
bookingSystem|Serviços/Horários/Solicitação/Reserva/Agenda da equipe
storeSystem|Produtos/Estoque/Pedidos/Detalhes/Envios/Pagamento
crmSystem|Clientes/Solicitações/Vendas/Acompanhamento
saasPlatform|Login/Espaço de trabalho/Painel/Fluxo principal/Funções
supportSystem|Chat/Caixa de entrada/Atribuição/Chamado/Histórico
web|Início/Perfil/Serviços/Projeto/Contato
`)
