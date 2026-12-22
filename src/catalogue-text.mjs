// Each line is a name and its scope, in the order of the catalogue groups below.
import { packageCopy } from './package-copy.mjs'
import { motionSites, motionExtras, motionCarePlans, systemSites } from '../pricing.mjs'

const keys = [...motionSites, ...motionExtras, ...motionCarePlans, ...systemSites.filter(k => k !== 'supportSystem')]
const sections = ['motionWeb', 'animationOptions', 'motionSupport', 'webSystems']
const copy = {}

function add(lang, text) {
  const [groups, ...lines] = text.trim().split('\n')
  const labels = groups.split('|')
  if (lines.length !== keys.length || labels.length !== sections.length || labels.some((v) => !v))
    throw Error('Incomplete catalogue for ' + lang)
  const t = Object.fromEntries(sections.map((key, i) => [key, labels[i]]))
  for (const [i, key] of keys.entries()) {
    const [name, scope] = lines[i].split('|')
    if (!name || !scope) throw Error(lang + '/' + key)
    t[key] = name
    t[key + 'D'] = scope
  }
  copy[lang] = t
}

export function catalogueText(lang) {
  const entries = copy[lang === 'zh-HK' || lang === 'zh-TW' ? 'zh-Hant' : lang]
  if (!entries) throw Error('Missing catalogue for ' + lang)
  const {supportSystem, supportSystemD, supportSetup, supportSetupD, care, support} = packageCopy(lang)
  return { ...entries, supportSystem, supportSystemD, supportSetup, supportSetupD, careFilter: care, supportFilter: support }
}

add('en', `
Motion websites|Animation add-ons|Motion care|Web systems
Basic Motion Website|Up to 5 pages, 2 revision rounds, scroll and button effects, mobile layouts, WhatsApp and basic SEO.
Interactive Website|Up to 8 pages and 3 revision rounds. Custom cursor, parallax, page transitions and an interactive gallery.
Premium Animated Website|Up to 12 pages and 3 revision rounds. Branded intro, typography, scroll sequences, transitions and performance tuning.
Immersive 3D Website|360° WebGL product views with pointer and scroll controls, optimised for mobile. Custom modelling costs extra.
Text Animation|Reveal headlines in sequence with an alternative for visitors who prefer less motion.
Button Effects|Visual feedback on hover, keyboard focus and touch.
Image Reveals|Fade, slide or reveal images as visitors scroll.
Custom Cursor|A branded pointer that reacts to links and images. Touchscreens keep normal tap controls.
Smooth Scrolling|Tune scroll speed and stopping points between sections.
Parallax Scrolling|Move foreground and background at different speeds to create depth.
Page Transitions|Coordinate how one page exits and the next appears.
Interactive Gallery|Let visitors preview projects on hover and explore them by touch.
Brand Intro Animation|Open with a sequence of images and text that leads into your logo.
Logo Animation|Animate your existing vector logo for the web.
Interactive Sound|Add optional sounds to selected actions, with a mute control. Playback follows browser settings.
Scroll Animation|Let scrolling control the timing of text and image sequences.
3D Product Viewer|Drag to rotate a product through 360°. Custom modelling is quoted separately.
Basic Motion Care|Check text and image effects on mobile and make minor fixes within the agreed scope.
Interactive Site Care|Test pointer, scroll and touch interactions and make agreed minor fixes.
Premium Motion Care|Review intro and page transitions, browser compatibility and performance. Includes agreed minor fixes.
3D Website Care|Check 3D loading, rendering, rotation and mobile performance. New models are extra.
CMS Website|Edit pages and images in a dashboard and preview changes before publishing.
Membership Website|Registration, sign-in, profiles and access to members-only content.
Booking Management|Customers choose available slots. Staff manage appointments and requests in a calendar.
E-commerce System|Manage products, stock, orders and fulfilment. Payment setup is agreed before development.
CRM System|Organise customer records, enquiries, deal stages and follow-up tasks.
SaaS Platform|Accounts, roles and a dashboard for your core workflow. Subscription and payment features are scoped separately.
`)

add('zh-Hans', `
动态网站|动画加购|动态网站维护|功能型网站
基础动态网站|最多 5 页、2 轮修改，含滚动进场、按钮互动、手机适配、WhatsApp 入口和基础 SEO。
互动式网站|最多 8 页、3 轮修改，含鼠标跟随、视差滚动、页面转场和互动作品集。
高端创意动态网站|最多 12 页、3 轮修改，含品牌开场、文字动效、滚动控制、转场和性能优化。
沉浸式 3D 网站|通过鼠标和滚动控制 WebGL 产品展示，支持 360° 旋转和手机适配。定制建模另计。
文字进场动画|标题按阅读顺序出现，并为偏好减少动画的访客保留静态版本。
按钮互动效果|为鼠标悬停、键盘聚焦和触屏点击提供视觉反馈。
图片进场动画|图片进入视野时淡入、滑入或逐步展开。
自定义鼠标跟随|光标经过图片和链接时显示品牌互动效果，手机保留点按操作。
平滑滚动效果|调整页面区块之间的滚动速度和停靠位置。
视差滚动动画|前景和背景以不同速度移动，增加画面层次感。
页面切换动画|设计指定页面之间的退出和进场效果。
动态作品集展示|鼠标悬停预览项目，手机上可触控查看作品细节。
品牌开场动画|编排图文进场顺序，以品牌标志收尾并进入首页。
Logo 动画|使用现有矢量标志制作适合网页播放的动态效果。
网站互动音效|为指定操作添加提示音和静音开关，播放遵循浏览器设置。
高级滚动控制动画|用滚动进度控制文字和画面的变化顺序。
3D 产品互动展示|拖动产品查看 360° 外观与细节，定制建模另计。
基础动态网站维护|检查图文动效与手机播放，在约定范围内小修。
互动式网站维护|测试光标、滚动、链接及触屏操作，含约定的小修。
高端动画网站维护|检查开场、转场、浏览器兼容性和性能，含约定的小修。
3D 互动网站维护|检查场景加载、渲染、旋转及手机性能，新模型另计。
CMS 后台管理网站|在后台编辑网页和图片，预览后再发布。
会员登录系统网站|会员注册、登录、个人资料和专属内容权限管理。
在线预约管理系统|顾客选择时段，员工通过后台日历管理申请和预约。
完整电商管理系统|管理商品、库存、订单和发货状态，支付方式开发前确认。
客户管理系统 CRM|整理客户资料、询价和销售阶段，分配跟进任务。
SaaS 软件平台|规划用户账号、工作区权限和核心业务面板，订阅及支付功能另行确认。
`)

add('zh-Hant', `
動態網站|動畫加購|動態網站維護|功能型網站
基礎動態網站|最多 5 頁、2 輪修改，含捲動進場、按鈕互動、手機版、WhatsApp 和基礎 SEO。
互動式網站|最多 8 頁、3 輪修改，含游標跟隨、視差捲動、轉場及互動作品集。
高階動態網站|最多 12 頁、3 輪修改，含品牌開場、文字動畫、捲動控制、轉場及效能優化。
沉浸式 3D 網站|以游標及捲動控制 WebGL 產品展示，支援 360° 旋轉及手機版。客製建模另計。
文字進場動畫|讓標題依序出現，也提供減少動態效果的版本。
按鈕互動效果|為游標停留、鍵盤聚焦及觸控提供視覺回饋。
圖片進場動畫|捲動時讓圖片淡入、滑入或逐步展開。
自訂游標|游標經過圖片及連結時顯示互動效果，手機保留點按操作。
平滑捲動|調整區塊間的捲動速度及停止位置。
視差捲動|利用前景和背景的速度差營造景深。
頁面轉場|設計頁面離開及進場的銜接動畫。
互動作品集|支援游標預覽及觸控瀏覽作品細節。
品牌開場動畫|圖文依序進場，最後呈現品牌標誌並進入首頁。
標誌動畫|以現有向量標誌製作網頁動畫。
網站互動音效|加入操作音效及靜音開關，播放依瀏覽器設定。
進階捲動動畫|以捲動進度控制文字及畫面變化。
3D 產品展示|拖曳旋轉產品 360°，客製建模另計。
基礎動態網站維護|檢查圖文動畫及手機播放，含約定的小幅修正。
互動式網站維護|測試游標、捲動及觸控，含約定的小幅修正。
高階動畫維護|檢查開場、轉場、相容性及效能，含約定的小幅修正。
3D 網站維護|檢查載入、算圖、旋轉及手機效能，新增模型另計。
CMS 內容管理網站|從後台編輯頁面與圖片，預覽後發布。
會員系統網站|會員註冊、登入、個人資料及內容權限管理。
線上預約系統|顧客選時段，員工透過後台日曆管理預約。
電商管理系統|管理商品、庫存、訂單及出貨，付款方式開發前確認。
客戶管理系統 CRM|整理客戶資料、詢價、銷售進度及跟進工作。
SaaS 軟體平台|帳號、角色權限和核心業務面板，訂閱與付款功能另議。
`)

add('ms', `
Laman beranimasi|Animasi tambahan|Penjagaan animasi|Sistem web
Laman animasi asas|Sehingga 5 halaman, 2 pusingan semakan, kesan tatal dan butang, paparan mudah alih, WhatsApp dan SEO asas.
Laman interaktif|Sehingga 8 halaman, 3 semakan, kursor khas, paralaks, peralihan dan galeri interaktif.
Laman animasi premium|Sehingga 12 halaman, 3 semakan, pengenalan jenama, animasi teks, kawalan tatal dan pengoptimuman prestasi.
Laman 3D imersif|Paparan produk WebGL 360° dengan kursor dan tatal pada komputer dan telefon. Model khas dicaj berasingan.
Animasi teks|Paparkan tajuk mengikut turutan dengan pilihan kurang gerakan.
Kesan butang|Maklum balas visual untuk kursor, fokus papan kekunci dan sentuhan.
Animasi imej|Imej muncul beransur-ansur atau meluncur ketika ditatal.
Kursor khas|Kursor bertindak balas pada pautan dan gambar tanpa mengubah kawalan sentuh.
Tatal lancar|Laraskan kelajuan tatal dan tempat berhenti antara bahagian.
Tatal paralaks|Gerakkan latar depan dan belakang pada kelajuan berbeza.
Peralihan halaman|Selaraskan animasi keluar dan masuk antara halaman.
Galeri interaktif|Pratonton projek dengan kursor atau lihat butiran melalui sentuhan.
Animasi pengenalan jenama|Susun teks dan gambar sebelum logo muncul di halaman utama.
Animasi logo|Animasikan logo vektor sedia ada untuk laman web.
Bunyi interaktif|Tambah bunyi tindakan dan suis senyap mengikut tetapan pelayar.
Animasi kawalan tatal|Gunakan tatal untuk mengawal turutan teks dan imej.
Paparan produk 3D|Seret untuk memutar produk 360°. Model khas dicaj berasingan.
Penjagaan animasi asas|Semak kesan teks dan imej pada telefon serta pembaikan kecil yang dipersetujui.
Penjagaan laman interaktif|Uji kursor, tatal dan sentuhan serta buat pembaikan kecil yang dipersetujui.
Penjagaan animasi premium|Semak pengenalan, peralihan, keserasian pelayar dan prestasi.
Penjagaan laman 3D|Semak pemuatan, paparan, putaran dan prestasi mudah alih. Model baharu dicaj berasingan.
Laman CMS|Sunting halaman dan gambar dalam panel pentadbir dan pratonton sebelum terbit.
Laman keahlian|Pendaftaran, log masuk, profil dan akses kandungan ahli.
Sistem tempahan|Pelanggan memilih masa dan kakitangan mengurus tempahan dalam kalendar.
Sistem e-dagang|Urus produk, stok, pesanan dan penghantaran. Tetapkan kaedah bayaran sebelum pembangunan.
Sistem CRM|Urus rekod pelanggan, pertanyaan, peringkat jualan dan tindakan susulan.
Platform SaaS|Akaun, peranan dan papan pemuka operasi. Skop langganan dan bayaran dibincangkan berasingan.
`)

add('vi', `
Web chuyển động|Hiệu ứng bổ sung|Bảo trì hiệu ứng|Hệ thống web
Web chuyển động cơ bản|Tối đa 5 trang, 2 lần chỉnh sửa, hiệu ứng cuộn và nút, bản di động, WhatsApp và SEO cơ bản.
Web tương tác|Tối đa 8 trang, 3 lần chỉnh sửa, con trỏ riêng, thị sai, chuyển trang và thư viện tương tác.
Web chuyển động cao cấp|Tối đa 12 trang, 3 lần chỉnh sửa, mở đầu thương hiệu, chữ động, cuộn và tối ưu hiệu suất.
Web 3D tương tác|Xoay sản phẩm WebGL 360° bằng con trỏ và cuộn. Tối ưu di động, tính riêng phí dựng mô hình.
Hiệu ứng chữ|Tiêu đề xuất hiện lần lượt, có tùy chọn giảm chuyển động.
Hiệu ứng nút|Phản hồi khi rê chuột, dùng bàn phím hoặc chạm.
Hiệu ứng ảnh|Ảnh hiện dần hoặc trượt vào khi cuộn.
Con trỏ tùy chỉnh|Con trỏ phản hồi trên ảnh và liên kết, giữ thao tác chạm trên di động.
Cuộn mượt|Điều chỉnh tốc độ và điểm dừng giữa các phần.
Cuộn thị sai|Tạo chiều sâu bằng các lớp ảnh di chuyển khác tốc độ.
Chuyển trang|Kết hợp hiệu ứng rời trang và mở trang mới.
Thư viện tương tác|Xem trước dự án bằng chuột hoặc chạm để xem chi tiết.
Mở đầu thương hiệu|Sắp xếp ảnh và chữ trước khi logo xuất hiện.
Hiệu ứng logo|Tạo chuyển động từ logo vector có sẵn.
Âm thanh tương tác|Thêm âm báo và nút tắt tiếng theo cài đặt trình duyệt.
Chuyển động theo cuộn|Điều khiển trình tự chữ và ảnh bằng vị trí cuộn.
Xem sản phẩm 3D|Kéo xoay sản phẩm 360°. Phí dựng mô hình tính riêng.
Bảo trì chuyển động cơ bản|Kiểm tra ảnh và chữ động trên điện thoại, sửa nhỏ theo thỏa thuận.
Bảo trì web tương tác|Kiểm tra con trỏ, cuộn và cảm ứng, sửa nhỏ theo thỏa thuận.
Bảo trì hiệu ứng cao cấp|Kiểm tra mở đầu, chuyển trang, trình duyệt và hiệu suất.
Bảo trì web 3D|Kiểm tra tải, hiển thị, xoay và hiệu suất di động. Mô hình mới tính riêng.
Website CMS|Sửa trang và ảnh trong bảng quản trị, xem trước khi đăng.
Website thành viên|Đăng ký, đăng nhập, hồ sơ và phân quyền nội dung.
Hệ thống đặt lịch|Khách chọn giờ, nhân viên quản lý lịch hẹn và yêu cầu.
Hệ thống thương mại điện tử|Quản lý sản phẩm, tồn kho, đơn hàng và giao hàng. Thống nhất cách thanh toán trước khi phát triển.
Hệ thống CRM|Quản lý hồ sơ khách hàng, yêu cầu, tiến độ bán hàng và lịch liên hệ lại.
Nền tảng SaaS|Tài khoản, phân quyền và bảng điều khiển. Phạm vi thanh toán và đăng ký được thống nhất riêng.
`)

add('th', `
เว็บแอนิเมชัน|เอฟเฟกต์เสริม|ดูแลแอนิเมชัน|ระบบเว็บไซต์
เว็บแอนิเมชันพื้นฐาน|สูงสุด 5 หน้า แก้ไข 2 รอบ มีเอฟเฟกต์เลื่อนและปุ่ม รองรับมือถือ WhatsApp และ SEO พื้นฐาน
เว็บโต้ตอบ|สูงสุด 8 หน้า แก้ไข 3 รอบ มีเคอร์เซอร์ พารัลแลกซ์ การเปลี่ยนหน้าและแกลเลอรีโต้ตอบ
เว็บแอนิเมชันพรีเมียม|สูงสุด 12 หน้า แก้ไข 3 รอบ มีอินโทรแบรนด์ ข้อความเคลื่อนไหวและปรับประสิทธิภาพ
เว็บ 3 มิติ|หมุนสินค้า WebGL ได้ 360° รองรับเมาส์และมือถือ คิดค่าทำโมเดลแยก
ข้อความเคลื่อนไหว|แสดงหัวข้อตามลำดับ พร้อมโหมดลดการเคลื่อนไหว
เอฟเฟกต์ปุ่ม|แสดงผลเมื่อชี้เมาส์ ใช้แป้นพิมพ์หรือแตะ
เอฟเฟกต์แสดงภาพ|ภาพค่อย ๆ ปรากฏหรือเลื่อนเข้ามา
เคอร์เซอร์เฉพาะแบรนด์|เปลี่ยนเคอร์เซอร์เมื่อชี้รูปและลิงก์ พร้อมรองรับการแตะ
เลื่อนหน้าอย่างนุ่มนวล|ปรับความเร็วและจุดหยุดระหว่างส่วน
การเลื่อนแบบพารัลแลกซ์|แยกความเร็วของภาพหน้าและพื้นหลังให้มีมิติ
เอฟเฟกต์เปลี่ยนหน้า|เชื่อมแอนิเมชันออกและเข้าหน้าใหม่
แกลเลอรีโต้ตอบ|ชี้เพื่อดูตัวอย่างหรือแตะเพื่อดูรายละเอียดผลงาน
อินโทรแบรนด์|จัดลำดับภาพและข้อความก่อนแสดงโลโก้
โลโก้เคลื่อนไหว|สร้างแอนิเมชันจากไฟล์โลโก้เวกเตอร์เดิม
เสียงโต้ตอบ|เพิ่มเสียงเมื่อใช้งานและปุ่มปิดเสียงตามการตั้งค่าเบราว์เซอร์
แอนิเมชันตามการเลื่อน|ควบคุมลำดับภาพและข้อความด้วยการเลื่อน
แสดงสินค้า 3 มิติ|ลากหมุนสินค้า 360° คิดค่าทำโมเดลแยก
ดูแลแอนิเมชันพื้นฐาน|ตรวจเอฟเฟกต์ภาพและข้อความบนมือถือ แก้ไขเล็กน้อยตามข้อตกลง
ดูแลเว็บโต้ตอบ|ทดสอบเคอร์เซอร์ การเลื่อนและการสัมผัส รวมการแก้ไขเล็กน้อย
ดูแลแอนิเมชันพรีเมียม|ตรวจอินโทร การเปลี่ยนหน้า เบราว์เซอร์และประสิทธิภาพ
ดูแลเว็บ 3 มิติ|ตรวจการโหลด การแสดงผล การหมุนและมือถือ โมเดลใหม่คิดแยก
เว็บไซต์ CMS|แก้ไขหน้าและภาพในระบบหลังบ้าน พร้อมดูก่อนเผยแพร่
เว็บไซต์สมาชิก|สมัคร เข้าสู่ระบบ จัดการโปรไฟล์และสิทธิ์เนื้อหา
ระบบจัดการการจอง|ลูกค้าเลือกเวลา พนักงานจัดการนัดหมายผ่านปฏิทิน
ระบบอีคอมเมิร์ซ|จัดการสินค้า สต็อก คำสั่งซื้อและจัดส่ง ตกลงวิธีรับเงินก่อนพัฒนา
ระบบ CRM|รวมข้อมูลลูกค้า การสอบถาม ขั้นตอนขายและงานติดตาม
แพลตฟอร์ม SaaS|บัญชีผู้ใช้ บทบาทและแดชบอร์ด ตกลงขอบเขตการสมัครและชำระเงินแยก
`)

add('km', `
គេហទំព័រមានចលនា|ចលនាបន្ថែម|ថែទាំចលនា|ប្រព័ន្ធវេប
គេហទំព័រចលនាមូលដ្ឋាន|រហូតដល់ ៥ ទំព័រ កែ ២ ជុំ ចលនាពេលអូស ប៊ូតុង ទូរសព្ទ WhatsApp និង SEO មូលដ្ឋាន។
គេហទំព័រអន្តរកម្ម|រហូតដល់ ៨ ទំព័រ កែ ៣ ជុំ ទ្រនិចកណ្ដុរ ចលនាស្រទាប់ ការប្ដូរទំព័រ និងវិចិត្រសាល។
គេហទំព័រចលនាកម្រិតខ្ពស់|រហូតដល់ ១២ ទំព័រ កែ ៣ ជុំ ចលនាបើកបង្ហាញម៉ាក អក្សរ ការអូស និងកែលម្អល្បឿន។
គេហទំព័រ 3D|បង្វិលផលិតផល WebGL 360° និងប្រើលើទូរសព្ទ។ ការបង្កើតម៉ូដែលគិតថ្លៃដាច់ដោយឡែក។
ចលនាអក្សរ|បង្ហាញចំណងជើងតាមលំដាប់ និងជម្រើសកាត់បន្ថយចលនា។
ចលនាប៊ូតុង|ឆ្លើយតបពេលដាក់ទ្រនិច ប្រើក្ដារចុច ឬប៉ះ។
ចលនារូបភាព|រូបភាពលេចឡើងបន្តិចម្ដងៗពេលអូស។
ទ្រនិចផ្ទាល់ខ្លួន|ប្ដូរទ្រនិចពេលលើរូប ឬតំណ និងរក្សាការប៉ះលើទូរសព្ទ។
អូសទំព័ររលូន|កំណត់ល្បឿន និងចំណុចឈប់រវាងផ្នែក។
ចលនាស្រទាប់|ផ្ទៃមុខ និងផ្ទៃក្រោយផ្លាស់ទីក្នុងល្បឿនខុសគ្នា។
ចលនាប្ដូរទំព័រ|ភ្ជាប់ចលនាចេញ និងចូលទំព័របន្ទាប់។
វិចិត្រសាលអន្តរកម្ម|មើលគម្រោងជាមុន ឬប៉ះដើម្បីមើលលម្អិត។
ចលនាណែនាំម៉ាក|បង្ហាញអក្សរ និងរូបភាពមុននិមិត្តសញ្ញា។
ចលនាឡូហ្គោ|បង្កើតចលនាពីឡូហ្គោវ៉ិចទ័រដែលមានស្រាប់។
សំឡេងអន្តរកម្ម|បន្ថែមសំឡេង និងប៊ូតុងបិទសំឡេងតាមការកំណត់កម្មវិធីរុករក។
ចលនាតាមការអូស|គ្រប់គ្រងលំដាប់អក្សរ និងរូបភាពពេលអូស។
បង្ហាញផលិតផល 3D|អូសបង្វិល 360°។ ការធ្វើម៉ូដែលគិតថ្លៃបន្ថែម។
ថែទាំចលនាមូលដ្ឋាន|ពិនិត្យចលនាអក្សរ និងរូបលើទូរសព្ទ ព្រមទាំងកែតម្រូវតិចតួច។
ថែទាំគេហទំព័រអន្តរកម្ម|សាកល្បងទ្រនិច ការអូស និងការប៉ះ ហើយកែតម្រូវតាមកិច្ចព្រមព្រៀង។
ថែទាំចលនាកម្រិតខ្ពស់|ពិនិត្យចលនាបើក ការប្ដូរទំព័រ ភាពឆបគ្នា និងល្បឿន។
ថែទាំគេហទំព័រ 3D|ពិនិត្យការផ្ទុក ការបង្ហាញ ការបង្វិល និងទូរសព្ទ។ ម៉ូដែលថ្មីគិតថ្លៃបន្ថែម។
គេហទំព័រ CMS|កែទំព័រ និងរូបភាពក្នុងផ្ទាំងគ្រប់គ្រង ហើយមើលមុនបោះពុម្ព។
គេហទំព័រសមាជិក|ចុះឈ្មោះ ចូលគណនី ប្រវត្តិរូប និងសិទ្ធិមើលមាតិកា។
ប្រព័ន្ធកក់ពេល|អតិថិជនជ្រើសម៉ោង បុគ្គលិកគ្រប់គ្រងការកក់ក្នុងប្រតិទិន។
ប្រព័ន្ធហាងអនឡាញ|គ្រប់គ្រងទំនិញ ស្តុក ការបញ្ជាទិញ និងដឹកជញ្ជូន។ ព្រមព្រៀងវិធីទូទាត់មុនអភិវឌ្ឍ។
ប្រព័ន្ធ CRM|គ្រប់គ្រងទិន្នន័យអតិថិជន សំណួរ ការលក់ និងការតាមដាន។
វេទិកា SaaS|គណនី តួនាទី និងផ្ទាំងគ្រប់គ្រង។ ការជាវ និងការទូទាត់ពិភាក្សាដោយឡែក។
`)

add('ja', `
動きのあるサイト|追加アニメーション|動作保守|ウェブシステム
基本アニメーションサイト|最大5ページ、修正2回。スクロールとボタンの演出、スマホ対応、WhatsApp、基本SEO。
インタラクティブサイト|最大8ページ、修正3回。カーソル、視差、画面遷移と作品ギャラリー。
プレミアム動画演出サイト|最大12ページ、修正3回。ブランドの導入、文字とスクロールの演出、表示速度の改善。
没入型3Dサイト|WebGLで商品を360°回転。スマホにも対応。専用モデル制作は別料金。
文字アニメーション|見出しを順番に表示。動きを抑える設定にも対応。
ボタンの演出|ホバー、キーボード操作、タップに反応。
画像の表示演出|スクロールに合わせて画像をフェードまたはスライド表示。
カスタムカーソル|画像やリンクに反応。スマホは通常のタップ操作。
スムーズスクロール|セクション間の移動速度と停止位置を調整。
視差スクロール|前景と背景の速度差で奥行きを演出。
ページ遷移演出|前の画面と次の画面を滑らかにつなぐ演出。
作品ギャラリー|ホバーでプレビューし、タップで作品の詳細を表示。
ブランドのオープニング|文字と画像を順番に表示してロゴへつなげます。
ロゴアニメーション|既存のベクターロゴに動きを加えます。
操作音|ブラウザー設定に従い、操作音と消音機能を追加。
スクロール連動演出|スクロールで文字や画像の動きを制御。
3D商品ビューア|ドラッグで360°回転。モデリングは別料金。
基本アニメーション保守|スマホの文字と画像の動作確認と合意範囲内の軽微な修正。
操作機能の保守|カーソル、スクロール、タッチ操作の確認と軽微な修正。
高度な演出の保守|導入と画面遷移、ブラウザー互換性、表示速度の確認。
3Dサイト保守|読込、描画、回転、スマホの性能を確認。新規モデルは別料金。
CMSサイト|管理画面から画像や文章を編集し、公開前に確認。
会員サイト|会員登録、ログイン、プロフィールと閲覧権限。
予約管理システム|お客様が時間を選び、担当者がカレンダーで予約を管理。
EC管理システム|商品、在庫、注文、発送を管理。決済方法は事前に確認。
顧客管理システム CRM|顧客情報、問い合わせ、商談状況と次の対応を一元管理。
SaaSプラットフォーム|アカウント、権限、業務用画面。契約と課金の機能は別途相談。
`)

add('ko', `
모션 웹사이트|애니메이션 추가|모션 유지관리|웹 시스템
기본 모션 사이트|최대 5페이지, 수정 2회. 스크롤과 버튼 효과, 모바일, WhatsApp, 기본 SEO 포함.
인터랙티브 사이트|최대 8페이지, 수정 3회. 커서, 시차 스크롤, 화면 전환 및 작품 갤러리.
프리미엄 모션 사이트|최대 12페이지, 수정 3회. 브랜드 인트로, 글자와 스크롤 효과, 성능 최적화.
몰입형 3D 사이트|WebGL로 제품을 360° 회전하고 모바일에 맞게 최적화합니다. 모델링 별도.
텍스트 애니메이션|제목을 순서대로 표시하고 동작 줄이기를 지원합니다.
버튼 효과|마우스, 키보드 포커스 및 터치에 반응합니다.
이미지 등장 효과|스크롤할 때 이미지가 서서히 나타나거나 이동합니다.
맞춤 커서|이미지와 링크에 반응하며 모바일 터치를 유지합니다.
부드러운 스크롤|영역 간 이동 속도와 정지 위치를 조정합니다.
시차 스크롤|전경과 배경 속도의 차이로 깊이를 표현합니다.
페이지 전환|기존 화면과 다음 화면을 자연스럽게 연결합니다.
작품 갤러리|마우스로 미리 보고 터치로 상세 내용을 확인합니다.
브랜드 인트로|글자와 이미지에 이어 로고가 나타납니다.
로고 애니메이션|기존 벡터 로고에 움직임을 더합니다.
인터랙션 사운드|브라우저 설정에 맞는 효과음과 음소거 기능을 추가합니다.
스크롤 연동 효과|스크롤로 텍스트와 이미지의 움직임을 제어합니다.
3D 제품 뷰어|드래그로 제품을 360° 회전합니다. 모델링 별도.
기본 모션 유지관리|모바일 글자와 이미지 효과 점검 및 합의된 소규모 수정.
인터랙션 유지관리|커서, 스크롤, 터치 점검과 소규모 수정.
프리미엄 모션 유지관리|인트로, 페이지 전환, 호환성과 성능 점검.
3D 사이트 유지관리|로딩, 렌더링, 회전과 모바일 성능 점검. 새 모델 별도.
CMS 웹사이트|관리 화면에서 페이지와 이미지를 편집하고 미리 봅니다.
회원 사이트|가입, 로그인, 프로필과 콘텐츠 접근 권한 관리.
예약 관리 시스템|고객은 시간을 선택하고 직원은 달력에서 예약을 관리합니다.
쇼핑몰 관리 시스템|상품, 재고, 주문, 배송 관리. 결제 방식은 사전 협의.
고객 관리 CRM|고객 정보, 문의, 영업 단계와 후속 작업 관리.
SaaS 플랫폼|계정, 역할, 업무 대시보드. 구독과 결제 범위는 별도 협의.
`)

add('id', `
Situs animasi|Animasi tambahan|Perawatan animasi|Sistem web
Situs animasi dasar|Hingga 5 halaman, 2 revisi, efek gulir dan tombol, tampilan ponsel, WhatsApp dan SEO dasar.
Situs interaktif|Hingga 8 halaman, 3 revisi, kursor khusus, paralaks, transisi dan galeri interaktif.
Situs animasi premium|Hingga 12 halaman, 3 revisi, pembuka merek, animasi teks, gulir dan optimasi kinerja.
Situs 3D imersif|Produk WebGL 360° dengan kontrol gulir dan dukungan ponsel. Model khusus dihitung terpisah.
Animasi teks|Tampilkan judul berurutan dengan opsi mengurangi gerakan.
Efek tombol|Umpan balik saat disorot, difokuskan atau disentuh.
Animasi gambar|Gambar muncul perlahan atau bergeser saat digulir.
Kursor khusus|Kursor bereaksi pada gambar dan tautan tanpa mengubah kontrol sentuh.
Gulir halus|Atur kecepatan dan titik berhenti antarbagian.
Gulir paralaks|Lapisan depan dan belakang bergerak dengan kecepatan berbeda.
Transisi halaman|Selaraskan animasi keluar dan masuk antarhalaman.
Galeri interaktif|Pratinjau proyek dengan kursor atau sentuhan.
Animasi pembuka merek|Susun teks dan gambar sebelum logo tampil.
Animasi logo|Animasikan logo vektor Anda untuk situs.
Suara interaktif|Efek suara dan kontrol bisu mengikuti pengaturan peramban.
Animasi saat menggulir|Kendalikan urutan teks dan gambar dengan gerakan gulir.
Tampilan produk 3D|Seret untuk memutar produk 360°. Biaya model terpisah.
Perawatan animasi dasar|Periksa teks dan gambar di ponsel serta perbaikan kecil sesuai kesepakatan.
Perawatan situs interaktif|Uji kursor, gulir dan sentuhan serta lakukan perbaikan kecil.
Perawatan animasi premium|Periksa pembuka, transisi, kompatibilitas dan kinerja.
Perawatan situs 3D|Uji pemuatan, tampilan, rotasi dan kinerja ponsel. Model baru terpisah.
Situs CMS|Edit halaman dan gambar di dasbor lalu tinjau sebelum terbit.
Situs anggota|Pendaftaran, login, profil dan akses konten anggota.
Sistem reservasi|Pelanggan memilih waktu dan staf mengelola janji di kalender.
Sistem toko daring|Kelola produk, stok, pesanan dan pengiriman. Metode pembayaran disepakati di awal.
Sistem CRM|Kelola data pelanggan, permintaan, tahap penjualan dan tindak lanjut.
Platform SaaS|Akun, peran dan dasbor kerja. Fitur langganan dan pembayaran dibahas terpisah.
`)

add('es', `
Webs animadas|Animaciones|Mantenimiento de animación|Sistemas web
Web animada básica|Hasta 5 páginas, 2 revisiones, efectos de desplazamiento y botones, móvil, WhatsApp y SEO básico.
Web interactiva|Hasta 8 páginas, 3 revisiones, cursor, paralaje, transiciones y galería interactiva.
Web animada premium|Hasta 12 páginas, 3 revisiones, introducción de marca, texto animado, desplazamiento y optimización.
Web 3D inmersiva|Productos WebGL en 360° con control por cursor y desplazamiento. Modelado a medida aparte.
Animación de texto|Títulos en secuencia con opción de movimiento reducido.
Efectos de botones|Respuesta al cursor, al teclado y al tacto.
Entrada de imágenes|Las imágenes aparecen o se deslizan al avanzar por la página.
Cursor personalizado|Reacciona a enlaces e imágenes sin alterar el control táctil.
Desplazamiento suave|Ajuste de velocidad y paradas entre secciones.
Efecto de paralaje|Las capas se mueven a distintas velocidades para dar profundidad.
Transiciones de página|Coordina la salida de una página y la entrada de la siguiente.
Galería interactiva|Vista previa con el cursor y detalles al tocar.
Introducción de marca|Secuencia de imágenes y texto que culmina en tu logotipo.
Animación de logotipo|Anima tu logotipo vectorial para la web.
Sonido interactivo|Sonidos opcionales con control de silencio según el navegador.
Animación al desplazarse|El desplazamiento controla la secuencia de texto e imágenes.
Visor de productos 3D|Gira el producto 360° al arrastrar. Modelado aparte.
Mantenimiento básico de animación|Revisión de textos e imágenes en móvil y pequeños ajustes acordados.
Mantenimiento interactivo|Pruebas de cursor, desplazamiento y tacto con ajustes menores.
Mantenimiento de animación premium|Revisión de transiciones, introducción, compatibilidad y rendimiento.
Mantenimiento 3D|Revisión de carga, renderizado, rotación y móvil. Modelos nuevos aparte.
Web con CMS|Edita páginas e imágenes y revisa los cambios antes de publicar.
Web de miembros|Registro, acceso, perfiles y contenido exclusivo.
Gestión de reservas|Los clientes eligen horario y el equipo gestiona las citas en un calendario.
Sistema de comercio electrónico|Gestión de productos, existencias, pedidos y envíos. Pagos acordados antes del desarrollo.
Sistema CRM|Centraliza contactos, consultas, etapas de venta y tareas de seguimiento.
Plataforma SaaS|Cuentas, permisos y panel de trabajo. Suscripciones y pagos se definen aparte.
`)

add('fr', `
Sites animés|Animations|Suivi des animations|Systèmes web
Site animé essentiel|Jusqu’à 5 pages, 2 révisions, effets de défilement et boutons, mobile, WhatsApp et SEO de base.
Site interactif|Jusqu’à 8 pages, 3 révisions, curseur, parallaxe, transitions et galerie interactive.
Site animé premium|Jusqu’à 12 pages, 3 révisions, introduction de marque, texte animé, défilement et optimisation.
Site 3D immersif|Produits WebGL à 360° avec curseur et défilement, adaptés au mobile. Modélisation en supplément.
Animation de texte|Titres en séquence avec option de mouvement réduit.
Effets de boutons|Retour visuel au survol, au clavier et au toucher.
Apparition des images|Fondu ou glissement des images au défilement.
Curseur personnalisé|Réagit aux liens et aux images sans modifier les gestes tactiles.
Défilement fluide|Réglage de la vitesse et des arrêts entre les sections.
Parallaxe|Les plans se déplacent à des vitesses différentes pour créer de la profondeur.
Transitions de pages|Enchaînement des animations de sortie et d’entrée.
Galerie interactive|Aperçu au survol et détails au toucher.
Introduction de marque|Séquence de textes et d’images qui révèle votre logo.
Animation du logo|Mise en mouvement du logo vectoriel existant.
Sons interactifs|Sons facultatifs avec commande de sourdine selon les réglages du navigateur.
Animation au défilement|Le défilement contrôle la séquence des textes et des images.
Vue produit 3D|Rotation à 360° par glissement. Modélisation en supplément.
Suivi des animations simples|Vérification du texte et des images sur mobile et petites corrections convenues.
Suivi du site interactif|Tests du curseur, du défilement et des gestes tactiles avec petites corrections.
Suivi des animations premium|Contrôle de l’introduction, des transitions, des navigateurs et des performances.
Maintenance 3D|Contrôle du chargement, du rendu, de la rotation et du mobile. Nouveaux modèles en supplément.
Site avec CMS|Modifiez les pages et les images avec aperçu avant publication.
Espace membres|Inscription, connexion, profils et accès aux contenus privés.
Gestion des réservations|Choix du créneau par le client et gestion des rendez-vous dans un calendrier.
Gestion e-commerce|Produits, stocks, commandes et expéditions. Paiements définis avant le développement.
Gestion client CRM|Suivi des clients, demandes, étapes de vente et relances.
Plateforme SaaS|Comptes, rôles et tableau de bord. Abonnements et paiements définis séparément.
`)

add('de', `
Animierte Websites|Animationen|Animationspflege|Websysteme
Basis-Website mit Animation|Bis zu 5 Seiten, 2 Korrekturrunden, Scroll- und Button-Effekte, mobile Ansicht, WhatsApp und Basis-SEO.
Interaktive Website|Bis zu 8 Seiten, 3 Korrekturrunden, eigener Cursor, Parallaxe, Übergänge und interaktive Galerie.
Premium-Website mit Animation|Bis zu 12 Seiten, 3 Korrekturrunden, Markenintro, Textanimation, Scrollsteuerung und Optimierung.
Immersive 3D-Website|Mobile WebGL-Produktansicht mit 360°-Drehung und Scrollsteuerung. Eigene Modelle kosten extra.
Textanimation|Überschriften nacheinander einblenden, auf Wunsch mit weniger Bewegung.
Button-Effekte|Visuelle Rückmeldung für Maus, Tastatur und Touch.
Bildanimation|Bilder beim Scrollen einblenden oder einschieben.
Eigener Cursor|Reagiert auf Bilder und Links. Die Touch-Bedienung bleibt erhalten.
Sanftes Scrollen|Geschwindigkeit und Haltepunkte zwischen Abschnitten anpassen.
Parallaxeffekt|Unterschiedliche Geschwindigkeiten erzeugen räumliche Tiefe.
Seitenübergänge|Ausblenden und Einblenden beim Seitenwechsel abstimmen.
Interaktive Galerie|Projektvorschau mit der Maus und Details per Touch.
Markenintro|Bilder und Text führen zum Markenlogo.
Logoanimation|Das vorhandene Vektorlogo für die Website animieren.
Interaktive Töne|Optionale Tonsignale mit Stummschaltung gemäß Browsereinstellungen.
Scrollanimation|Scrollen steuert die Abfolge von Texten und Bildern.
3D-Produktansicht|Produkt durch Ziehen um 360° drehen. Modellierung separat.
Basis-Animationspflege|Text und Bild auf Mobilgeräten prüfen, kleine Änderungen nach Absprache.
Interaktionspflege|Cursor, Scrollen und Touch testen und kleine Fehler beheben.
Premium-Animationspflege|Intro, Übergänge, Browserkompatibilität und Leistung prüfen.
3D-Wartung|Laden, Rendering, Drehung und mobile Leistung prüfen. Neue Modelle separat.
CMS-Website|Seiten und Bilder im Editor ändern und vorab ansehen.
Mitgliederbereich|Registrierung, Anmeldung, Profile und geschützte Inhalte.
Buchungssystem|Kunden wählen freie Zeiten und das Team verwaltet Termine im Kalender.
Shopsystem|Produkte, Bestand, Bestellungen und Versand verwalten. Zahlungen vorab abstimmen.
CRM-System|Kundendaten, Anfragen, Vertriebsphasen und Folgeaufgaben bündeln.
SaaS-Plattform|Konten, Rollen und Dashboard. Abos und Zahlungen werden separat abgestimmt.
`)

add('pt-BR', `
Sites animados|Animações|Manutenção de animações|Sistemas web
Site animado básico|Até 5 páginas, 2 rodadas de revisão, efeitos de rolagem e botões, celular, WhatsApp e SEO básico.
Site interativo|Até 8 páginas, 3 rodadas de revisão, cursor, paralaxe, transições e galeria interativa.
Site animado premium|Até 12 páginas, 3 rodadas de revisão, abertura da marca, texto animado, rolagem e otimização.
Site 3D imersivo|Visão WebGL em 360° com cursor e rolagem, otimizada para celular. Modelagem à parte.
Animação de texto|Títulos em sequência com opção de movimento reduzido.
Efeitos de botão|Resposta visual ao mouse, ao teclado e ao toque.
Entrada de imagens|Imagens surgem ou deslizam durante a rolagem.
Cursor personalizado|Reage a links e imagens sem alterar os controles por toque.
Rolagem suave|Ajuste de velocidade e pontos de parada entre seções.
Paralaxe|Camadas com velocidades diferentes criam profundidade.
Transição de páginas|Coordenação dos efeitos de entrada e saída das páginas.
Galeria interativa|Prévia dos projetos com o mouse e detalhes por toque.
Abertura da marca|Sequência de texto e imagens até a exibição do logotipo.
Animação de logotipo|Animação do logotipo vetorial existente para a web.
Som interativo|Sons opcionais e controle de áudio conforme os ajustes do navegador.
Animação por rolagem|A rolagem controla a sequência de textos e imagens.
Visualizador de produto 3D|Arraste para girar em 360°. Modelagem à parte.
Manutenção básica de animações|Verificação de imagens e textos no celular e pequenas correções combinadas.
Manutenção interativa|Testes de cursor, rolagem e toque com pequenas correções.
Manutenção de animações premium|Verificação da abertura, transições, compatibilidade e desempenho.
Manutenção 3D|Testes de carregamento, renderização, rotação e celular. Novos modelos à parte.
Site com CMS|Edite páginas e imagens e visualize antes de publicar.
Área de membros|Cadastro, login, perfis e acesso a conteúdo exclusivo.
Sistema de reservas|Clientes escolhem horários e a equipe gerencia os agendamentos no calendário.
Sistema de e-commerce|Gerencie produtos, estoque, pedidos e envios. Pagamentos definidos antes do desenvolvimento.
Sistema CRM|Centralize dados dos clientes, consultas, etapas de venda e tarefas de acompanhamento.
Plataforma SaaS|Contas, permissões e painel de trabalho. Assinaturas e pagamentos definidos à parte.
`)
