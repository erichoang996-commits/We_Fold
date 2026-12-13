// Regional content for the pricing interface. The language and currency preferences are independent.
const texts = {}
function add(languages, rows) {
  for (const [i, lang] of languages.entries()) {
    const entries = (texts[lang] ||= {})
    for (const row of rows.trim().split('\n')) {
      const [key, ...columns] = row.split('|')
      if (columns.length !== languages.length || !columns[i]) throw Error(row)
      entries[key] = columns[i]
    }
  }
}
add(
  ['en', 'zh-Hans', 'ms', 'vi', 'th', 'km', 'zh-Hant'],
  `
currency|Currency|货币|Mata wang|Tiền tệ|สกุลเงิน|រូបិយប័ណ្ណ|貨幣
auto|Auto detect|自动识别|Kesan automatik|Tự nhận diện|ตรวจหาอัตโนมัติ|រកដោយស្វ័យប្រវត្តិ|自動識別
searchFx|Search country or currency|搜索国家、地区或货币|Cari negara atau mata wang|Tìm quốc gia hoặc tiền tệ|ค้นหาประเทศหรือสกุลเงิน|ស្វែងរកប្រទេស ឬរូបិយប័ណ្ណ|搜尋國家、地區或貨幣
only|USD only|仅显示美元|USD sahaja|Chỉ USD|เฉพาะ USD|តែ USD|只顯示美元
notFound|No matching currency|没有匹配的货币|Tiada mata wang sepadan|Không tìm thấy tiền tệ|ไม่พบสกุลเงิน|រកមិនឃើញរូបិយប័ណ្ណ|沒有符合的貨幣
updated|Last checked|最近更新检查|Semakan terakhir|Kiểm tra gần nhất|ตรวจสอบล่าสุด|ពិនិត្យចុងក្រោយ|最近更新檢查
info|Exchange rate information|汇率信息|Maklumat kadar pertukaran|Thông tin tỷ giá|ข้อมูลอัตราแลกเปลี่ยน|ព័ត៌មានអត្រាប្ដូរប្រាក់|匯率資訊
source|Source|数据来源|Sumber|Nguồn|แหล่งข้อมูล|ប្រភព|資料來源
trading|Market date|交易日期|Tarikh pasaran|Ngày giao dịch|วันที่ซื้อขาย|កាលបរិច្ឆេទជួញដូរ|交易日期
base|Base currency|报价货币|Mata wang asas|Tiền tệ cơ sở|สกุลเงินหลัก|រូបិយប័ណ្ណគោល|報價貨幣
chosen|Selected currency|所选货币|Mata wang pilihan|Tiền tệ đã chọn|สกุลเงินที่เลือก|រូបិយប័ណ្ណដែលបានជ្រើស|所選貨幣
exchange|Exchange rate|换算汇率|Kadar pertukaran|Tỷ giá|อัตราแลกเปลี่ยน|អត្រាប្ដូរប្រាក់|換算匯率
stale|Update pending. Showing the last verified rates.|汇率暂未更新，当前使用最近一次验证的数据。|Kemas kini tertangguh. Kadar terakhir yang disahkan digunakan.|Tỷ giá chưa cập nhật. Đang dùng dữ liệu đã xác minh gần nhất.|รออัปเดต กำลังใช้อัตราล่าสุดที่ตรวจสอบแล้ว|កំពុងរង់ចាំការធ្វើបច្ចុប្បន្នភាព។ ប្រើអត្រាចុងក្រោយដែលបានផ្ទៀងផ្ទាត់។|匯率暫未更新，目前使用最近一次核實的資料。
noRates|Rates unavailable. Please request a quote.|暂无有效汇率，请联系询价。|Kadar belum tersedia. Sila minta sebut harga.|Chưa có tỷ giá. Vui lòng liên hệ báo giá.|ไม่มีข้อมูลอัตราแลกเปลี่ยน กรุณาขอใบเสนอราคา|មិនមានអត្រាប្ដូរប្រាក់ទេ។ សូមសួរតម្លៃ។|暫無有效匯率，請聯絡詢價。
disclaimer|All prices are quoted in USD. Local currency amounts are provided for reference using the latest available market exchange rates. Final payment amounts may vary depending on your payment provider and the applicable exchange rate.|所有价格均以美元报价。当地货币金额按最近可用的市场汇率换算，仅供参考。实际付款金额可能因支付服务商和适用汇率而有所不同。|Semua harga disebut dalam USD. Amaun mata wang tempatan adalah untuk rujukan berdasarkan kadar pertukaran pasaran terkini yang tersedia. Amaun bayaran akhir mungkin berbeza mengikut penyedia pembayaran dan kadar pertukaran yang terpakai.|Tất cả giá được báo bằng USD. Số tiền theo nội tệ chỉ để tham khảo, dựa trên tỷ giá thị trường mới nhất hiện có. Số tiền thanh toán cuối cùng có thể thay đổi tùy nhà cung cấp dịch vụ thanh toán và tỷ giá áp dụng.|ราคาทั้งหมดเสนอเป็นดอลลาร์สหรัฐ จำนวนเงินในสกุลท้องถิ่นเป็นข้อมูลอ้างอิงโดยใช้อัตราแลกเปลี่ยนในตลาดล่าสุดที่มีอยู่ ยอดชำระจริงอาจแตกต่างกันตามผู้ให้บริการชำระเงินและอัตราแลกเปลี่ยนที่ใช้|តម្លៃទាំងអស់គិតជាដុល្លារអាមេរិក។ ចំនួនទឹកប្រាក់ក្នុងរូបិយប័ណ្ណក្នុងស្រុកគឺសម្រាប់ជាឯកសារយោង ដោយប្រើអត្រាប្ដូរប្រាក់ទីផ្សារចុងក្រោយដែលមាន។ ចំនួនប្រាក់ត្រូវបង់ពិតប្រាកដអាចខុសគ្នា អាស្រ័យលើអ្នកផ្ដល់សេវាទូទាត់ និងអត្រាប្ដូរប្រាក់ដែលអនុវត្ត។|所有價格均以美元報價。當地貨幣金額按最近可用的市場匯率換算，僅供參考。實際付款金額可能因支付服務商及適用匯率而有所不同。
tax|Tax|税费|Cukai|Thuế|ภาษี|ពន្ធ|稅金
includes|Includes {tax} tax|已含 {tax} 税费|Termasuk cukai {tax}|Đã gồm thuế {tax}|รวมภาษี {tax}|រួមពន្ធ {tax}|已含 {tax} 稅金
from|From|起价|Dari|Từ|เริ่มต้น|ចាប់ពី|起價
net|Base price|税前单价|Harga asas|Giá gốc|ราคาก่อนภาษี|តម្លៃគោល|未稅單價
subtotal|Subtotal|税前小计|Subjumlah|Tạm tính|ยอดก่อนภาษี|សរុបមុនពន្ធ|未稅小計
total|Total|合计|Jumlah|Tổng cộng|ยอดรวม|សរុប|合計
deposit|50% deposit|50% 订金|Deposit 50%|Đặt cọc 50%|มัดจำ 50%|កក់ 50%|50% 訂金
balance|Remaining balance|剩余尾款|Baki bayaran|Còn lại|ยอดคงเหลือ|ប្រាក់នៅសល់|剩餘尾款
local|Local estimate|当地货币参考金额|Anggaran tempatan|Ước tính nội tệ|ประมาณการเงินท้องถิ่น|ការប៉ាន់ប្រមាណក្នុងស្រុក|當地貨幣參考金額
final|Request final quote|索取正式报价|Minta sebut harga akhir|Yêu cầu báo giá chính thức|ขอใบเสนอราคาสุดท้าย|សុំសម្រង់តម្លៃចុងក្រោយ|索取正式報價
pdf|Download PDF|下载 PDF|Muat turun PDF|Tải PDF|ดาวน์โหลด PDF|ទាញយក PDF|下載 PDF
history|Saved quotes|历史报价|Sebutharga disimpan|Báo giá đã lưu|ใบเสนอราคาที่บันทึกไว้|សម្រង់តម្លៃដែលបានរក្សាទុក|歷史報價
save|Save quote on this device|在此设备保存报价|Simpan pada peranti ini|Lưu báo giá trên thiết bị|บันทึกในอุปกรณ์นี้|រក្សាទុកលើឧបករណ៍នេះ|在此裝置儲存報價
compare|Website packages|网站套餐对比|Pakej laman web|Gói website|แพ็กเกจเว็บไซต์|កញ្ចប់គេហទំព័រ|網站方案比較
addons|Add-ons|附加服务|Tambahan|Tiện ích bổ sung|บริการเสริม|សេវាបន្ថែម|附加服務
landing|Landing page|营销落地页|Halaman kempen|Trang đích|แลนดิ้งเพจ|ទំព័រផ្សព្វផ្សាយ|行銷頁面
personal|Personal brand|个人品牌网站|Jenama peribadi|Thương hiệu cá nhân|แบรนด์บุคคล|ម៉ាកផ្ទាល់ខ្លួន|個人品牌網站
portfolio|Portfolio website|作品集网站|Laman portfolio|Website hồ sơ năng lực|เว็บไซต์ผลงาน|គេហទំព័រស្នាដៃ|作品集網站
business|Business website|商业网站|Laman perniagaan|Website doanh nghiệp|เว็บไซต์ธุรกิจ|គេហទំព័រអាជីវកម្ម|商業網站
corporate|Corporate website|企业官网|Laman korporat|Website tập đoàn|เว็บไซต์องค์กร|គេហទំព័រក្រុមហ៊ុន|企業官網
catalog|Product catalogue|产品目录网站|Katalog produk|Danh mục sản phẩm|แค็ตตาล็อกสินค้า|កាតាឡុកផលិតផល|產品目錄網站
industry|Industry website|行业网站|Laman industri|Website chuyên ngành|เว็บไซต์เฉพาะอุตสาหกรรม|គេហទំព័រតាមវិស័យ|產業網站
pages|Additional page|增加页面|Halaman tambahan|Trang bổ sung|เพิ่มหน้า|ទំព័របន្ថែម|增加頁面
languages|Additional language|增加语言|Bahasa tambahan|Ngôn ngữ bổ sung|เพิ่มภาษา|ភាសាបន្ថែម|增加語言
features|Additional feature|增加功能|Fungsi tambahan|Tính năng bổ sung|เพิ่มฟังก์ชัน|មុខងារបន្ថែម|增加功能
graphic|Graphic design|平面设计|Reka bentuk grafik|Thiết kế đồ họa|กราฟิกดีไซน์|រចនាក្រាហ្វិក|平面設計
ai|AI solutions|AI 解决方案|Penyelesaian AI|Giải pháp AI|โซลูชัน AI|ដំណោះស្រាយ AI|AI 解決方案
saas|SaaS development|SaaS 开发|Pembangunan SaaS|Phát triển SaaS|พัฒนา SaaS|អភិវឌ្ឍ SaaS|SaaS 開發
maintenance|Website maintenance|网站维护|Penyelenggaraan laman web|Bảo trì website|ดูแลเว็บไซต์|ថែទាំគេហទំព័រ|網站維護
landingD|Focus one campaign on sign-ups, enquiries or a launch.|围绕一次推广，让访客报名、留资或了解新品。|Fokuskan kempen pada pendaftaran, pertanyaan atau pelancaran.|Tập trung vào đăng ký, nhận tư vấn hoặc ra mắt sản phẩm.|เน้นการลงทะเบียน การสอบถาม หรือเปิดตัวสินค้าในแคมเปญเดียว|ផ្តោតលើការចុះឈ្មោះ ការសាកសួរ ឬការសម្ពោធផលិតផល។|圍繞一次推廣，讓訪客報名、留下聯絡資料或了解新品。
personalD|Introduce your expertise, story and ways to work together.|让潜在合作方了解你的经历、专长和合作方式。|Perkenalkan kepakaran, pengalaman dan cara bekerjasama.|Giới thiệu chuyên môn, câu chuyện và cách hợp tác.|แนะนำประสบการณ์ ความถนัด และวิธีร่วมงานกับคุณ|ណែនាំបទពិសោធន៍ ជំនាញ និងរបៀបសហការជាមួយអ្នក។|讓潛在合作夥伴了解你的經歷、專長和合作方式。
portfolioD|Show finished work alongside the process behind each project.|用项目图集和创作过程展示你的作品。|Tampilkan hasil kerja dan proses setiap projek.|Trưng bày tác phẩm cùng quá trình thực hiện từng dự án.|แสดงผลงานและกระบวนการทำงานของแต่ละโครงการ|បង្ហាញស្នាដៃ និងដំណើរការនៃគម្រោងនីមួយៗ។|用專案圖集和創作過程展示你的作品。
businessD|Help customers find a service, review your work and get in touch.|介绍主营服务和代表项目，引导客户联系或询价。|Bantu pelanggan melihat servis, hasil kerja dan cara menghubungi anda.|Giúp khách xem dịch vụ, dự án và gửi yêu cầu tư vấn.|แนะนำบริการและผลงาน พร้อมช่องทางติดต่อขอราคา|បង្ហាញសេវាកម្ម ស្នាដៃ និងវិធីទាក់ទងស្នើសុំតម្លៃ។|介紹主要服務和代表專案，引導客戶聯絡或詢價。
corporateD|Organize business units, company news and careers for different audiences.|按业务部门整理信息，为合作方、媒体和求职者提供不同入口。|Susun bahagian perniagaan, berita dan kerjaya untuk pelbagai pembaca.|Phân chia thông tin theo bộ phận, tin tức và tuyển dụng.|จัดข้อมูลฝ่ายธุรกิจ ข่าวบริษัท และงานสำหรับผู้เข้าชมแต่ละกลุ่ม|រៀបចំព័ត៌មានតាមផ្នែក ព័ត៌មានក្រុមហ៊ុន និងឱកាសការងារ។|按業務部門整理資訊，為合作夥伴、媒體和求職者提供不同入口。
catalogD|Let buyers compare product ranges and request a price.|客户可以按分类查找产品、比较规格，再提交询价。|Bantu pembeli membandingkan produk dan meminta harga.|Giúp khách so sánh sản phẩm và yêu cầu báo giá.|ให้ลูกค้าเปรียบเทียบสินค้าและขอใบเสนอราคา|ជួយអ្នកទិញប្រៀបធៀបផលិតផល និងស្នើសុំតម្លៃ។|客戶可以按分類查找產品、比較規格，再提交詢價。
industryD|Plan around a specialist workflow such as appointments or applications.|按行业流程规划网站，例如预约看诊或课程报名。|Rancang aliran khusus seperti tempahan atau permohonan.|Thiết kế theo quy trình ngành như đặt lịch hoặc nộp đơn.|ออกแบบตามงานเฉพาะทาง เช่น การนัดหมายหรือสมัครเรียน|រចនាតាមតម្រូវការវិស័យ ដូចជាការណាត់ជួប ឬចុះឈ្មោះ។|按行業流程規劃網站，例如預約看診或課程報名。
pagesD|Extend a package with additional content pages.|在套餐基础上增加独立的内容页面。|Tambah halaman kandungan di luar pakej.|Thêm trang nội dung ngoài gói.|เพิ่มหน้าเนื้อหานอกแพ็กเกจ|បន្ថែមទំព័រមាតិកាលើកញ្ចប់ដែលបានជ្រើស។|在套餐基礎上增加獨立的內容頁面。
languagesD|Adapt page layouts and navigation for another language.|为新增语言调整页面排版和导航。|Sesuaikan susun atur dan navigasi untuk bahasa baharu.|Điều chỉnh bố cục và điều hướng cho ngôn ngữ mới.|ปรับหน้าตาและเมนูสำหรับภาษาเพิ่มเติม|កែប្លង់ និងម៉ឺនុយសម្រាប់ភាសាបន្ថែម។|為新增語言調整頁面排版和導覽。
featuresD|Add a workflow such as a booking form or product filter.|增加预约表单、产品筛选等交互功能。|Tambah borang tempahan atau penapis produk.|Thêm tính năng như đặt lịch hoặc lọc sản phẩm.|เพิ่มฟังก์ชัน เช่น แบบฟอร์มจองหรือตัวกรองสินค้า|បន្ថែមមុខងារដូចជាសំណុំបែបបទកក់ ឬតម្រងផលិតផល។|增加預約表單、產品篩選等互動功能。
graphicD|Develop campaign posters, social graphics or print layouts.|为营销活动设计海报、社交媒体图片或印刷物料。|Reka poster, grafik sosial atau bahan cetak.|Thiết kế áp phích, hình ảnh mạng xã hội hoặc ấn phẩm.|ออกแบบโปสเตอร์ ภาพโซเชียล หรือสื่อสิ่งพิมพ์|រចនាផ្ទាំងផ្សាយ រូបភាពបណ្ដាញសង្គម ឬឯកសារបោះពុម្ព។|為行銷活動設計海報、社群圖片或印刷品。
aiD|Plan AI tools for search, customer questions or content workflows.|把智能搜索、常见问题解答或内容整理接入现有业务。|Rancang AI untuk carian, soalan pelanggan atau pengurusan kandungan.|Ứng dụng AI vào tìm kiếm, giải đáp hoặc xử lý nội dung.|วางแผนใช้ AI ค้นหา ตอบคำถาม หรือจัดเนื้อหา|រៀបចំ AI សម្រាប់ស្វែងរក ឆ្លើយសំណួរ ឬគ្រប់គ្រងមាតិកា។|把智慧搜尋、常見問題解答或內容整理接入現有業務。
saasD|Build account access, dashboards and the workflows behind a product.|开发账号权限、管理后台和产品的核心业务流程。|Bina akses akaun, papan pemuka dan aliran kerja produk.|Xây dựng phân quyền, bảng quản trị và quy trình sản phẩm.|พัฒนาสิทธิ์บัญชี แดชบอร์ด และขั้นตอนการทำงานหลัก|អភិវឌ្ឍសិទ្ធិគណនី ផ្ទាំងគ្រប់គ្រង និងដំណើរការសំខាន់ៗ។|開發帳號權限、管理後台和產品的核心業務流程。
maintenanceD|Keep published pages, forms and site performance in good shape.|更新已上线的页面，检查表单和加载速度，修复显示问题。|Kemas kini halaman, semak borang dan pantau prestasi.|Cập nhật trang, kiểm tra biểu mẫu và hiệu suất.|อัปเดตหน้าเว็บ ตรวจแบบฟอร์มและความเร็ว|កែទំព័រ ពិនិត្យសំណុំបែបបទ និងល្បឿនគេហទំព័រ។|更新已上線的頁面，檢查表單和載入速度，修復顯示問題。
chooseSite|Choose a website type|选择网站类型|Pilih jenis laman web|Chọn loại website|เลือกประเภทเว็บไซต์|ជ្រើសប្រភេទគេហទំព័រ|選擇網站類型
customSite|Custom website|定制网站|Laman web tersuai|Website tùy chỉnh|เว็บไซต์ตามสั่ง|គេហទំព័រតាមតម្រូវការ|客製網站
existingSite|I already have a website|已有网站|Saya sudah ada laman web|Tôi đã có website|มีเว็บไซต์แล้ว|មានគេហទំព័ររួចហើយ|已有網站
existingD|Choose only the extras or monthly services you need.|只添加所需功能、SEO 或维护，不收建站费。|Pilih tambahan atau servis bulanan sahaja.|Chỉ chọn dịch vụ bổ sung hoặc hàng tháng.|เลือกเฉพาะบริการเสริมหรือรายเดือน|ជ្រើសតែសេវាបន្ថែម ឬសេវាប្រចាំខែ។|只選附加功能、SEO 或維護，不收建站費。
chooseExtras|Add services|添加其他服务|Tambah servis|Thêm dịch vụ|เพิ่มบริการ|បន្ថែមសេវាកម្ម|加入其他服務
briefTitle|Tell us about your project|留下需求和联系方式|Maklumat projek dan hubungan|Mô tả dự án và liên hệ|รายละเอียดโครงการและช่องทางติดต่อ|ព័ត៌មានគម្រោង និងទំនាក់ទំនង|填寫需求和聯絡方式
customerName|Your name|你的称呼|Nama anda|Tên của bạn|ชื่อของคุณ|ឈ្មោះរបស់អ្នក|你的稱呼
replyTo|Email or WhatsApp number|邮箱或 WhatsApp 号码|E-mel atau nombor WhatsApp|Email hoặc số WhatsApp|อีเมลหรือเบอร์ WhatsApp|អ៊ីមែល ឬលេខ WhatsApp|電郵或 WhatsApp 號碼
badReply|Enter a valid email or phone number with country code.|请填写有效邮箱，或含国家码的电话号码。|Masukkan e-mel yang sah atau telefon dengan kod negara.|Nhập email hợp lệ hoặc số điện thoại có mã quốc gia.|กรอกอีเมลหรือเบอร์โทรพร้อมรหัสประเทศ|បញ្ចូលអ៊ីមែលត្រឹមត្រូវ ឬលេខទូរសព្ទជាមួយលេខកូដប្រទេស។|請填寫有效電郵或含國碼的電話號碼。
briefHint|What should your website do? Include any languages, features and target launch date.|希望网站实现什么功能？可以写下需要的语言、功能和预计上线时间。|Nyatakan fungsi, bahasa dan tarikh pelancaran yang anda inginkan.|Bạn muốn website có chức năng, ngôn ngữ và ngày ra mắt nào?|ระบุฟังก์ชัน ภาษา และวันที่ต้องการเปิดเว็บไซต์|បញ្ជាក់មុខងារ ភាសា និងកាលបរិច្ឆេទដែលចង់ដាក់ឱ្យប្រើ។|請描述網站功能、語言和預計上線時間。
review|Review enquiry|核对需求和报价|Semak pertanyaan|Kiểm tra yêu cầu|ตรวจสอบคำขอ|ពិនិត្យសំណើ|核對需求及報價
submitBrief|Send to KitaFold|提交给 KitaFold|Hantar kepada KitaFold|Gửi cho KitaFold|ส่งถึง KitaFold|ផ្ញើទៅ KitaFold|提交給 KitaFold
submitting|Sending…|正在提交…|Menghantar…|Đang gửi…|กำลังส่ง…|កំពុងផ្ញើ…|正在提交…
sentBrief|Enquiry submitted. Keep your reference number.|询价已提交，请保留询价编号。|Pertanyaan dihantar. Simpan nombor rujukan anda.|Đã gửi yêu cầu. Hãy lưu mã tham chiếu.|ส่งคำขอแล้ว โปรดเก็บเลขอ้างอิงไว้|បានដាក់សំណើ។ សូមរក្សាលេខយោង។|詢價已提交，請保留編號。
failedBrief|Submission could not be confirmed. Your details are still here. Please retry or use WhatsApp.|暂时无法确认提交结果。已保留内容，可重试或通过 WhatsApp 联系。|Penghantaran belum disahkan. Cuba lagi atau gunakan WhatsApp.|Chưa xác nhận được yêu cầu. Hãy thử lại hoặc dùng WhatsApp.|ยังยืนยันการส่งไม่ได้ โปรดลองอีกครั้งหรือใช้ WhatsApp|មិនអាចបញ្ជាក់ការផ្ញើបានទេ។ សូមព្យាយាមម្ដងទៀត ឬប្រើ WhatsApp។|無法確認提交結果，請重試或使用 WhatsApp。
privacyBrief|Send my contact details, requirements and estimate to KitaFold via {provider} for a reply.|同意通过 {provider} 将我的联系方式、需求和估价发给 KitaFold，以便回复。|Hantar butiran hubungan, keperluan dan anggaran saya kepada KitaFold melalui {provider} untuk balasan.|Gửi thông tin liên hệ, yêu cầu và dự toán của tôi cho KitaFold qua {provider} để nhận phản hồi.|ยินยอมให้ส่งข้อมูลติดต่อ ความต้องการและราคาประเมินให้ KitaFold ผ่าน {provider} เพื่อรับการตอบกลับ|យល់ព្រមផ្ញើព័ត៌មានទំនាក់ទំនង សំណើ និងតម្លៃប៉ាន់ស្មានទៅ KitaFold តាម {provider} ដើម្បីទទួលការឆ្លើយតប។|同意透過 {provider} 將我的聯絡方式、需求和估價發給 KitaFold，以便回覆。
testBrief|Preview what KitaFold receives|预览商家收到的内容|Pratonton mesej untuk KitaFold|Xem trước nội dung KitaFold nhận|ดูตัวอย่างข้อมูลที่ KitaFold จะได้รับ|មើលសារដែល KitaFold នឹងទទួល|預覽商家收到的內容
localBrief|Local preview only. No message was sent.|仅供预览，未对外发送。|Pratonton tempatan sahaja. Tiada mesej dihantar.|Chỉ xem trước. Chưa gửi tin nhắn.|แสดงตัวอย่างเท่านั้น ยังไม่ได้ส่งข้อความ|មើលសាកល្បងប៉ុណ្ណោះ។ មិនបានផ្ញើសារទេ។|僅供預覽，未對外傳送。
manualBrief|Confirm Send in WhatsApp to share this enquiry.|请在 WhatsApp 中确认发送这份询价。|Sahkan penghantaran dalam WhatsApp.|Nhấn gửi trong WhatsApp để hoàn tất.|ยืนยันการส่งใน WhatsApp|សូមបញ្ជាក់ការផ្ញើក្នុង WhatsApp។|請在 WhatsApp 中確認傳送這份詢價。
pickMore|Choose at least one service.|请至少选择一项服务。|Pilih sekurang-kurangnya satu servis.|Chọn ít nhất một dịch vụ.|เลือกอย่างน้อยหนึ่งบริการ|សូមជ្រើសរើសសេវាមួយយ៉ាងតិច។|請至少選擇一項服務。
nextStep|Continue|下一步|Seterusnya|Tiếp tục|ถัดไป|បន្ត|下一步
demo|Test prices and rates · not a live quote|测试价格及汇率 · 非正式报价|Harga dan kadar ujian · bukan sebut harga sebenar|Giá và tỷ giá thử nghiệm · không phải báo giá chính thức|ราคาและอัตราทดลอง ไม่ใช่ใบเสนอราคาจริง|តម្លៃ និងអត្រាសាកល្បង មិនមែនសម្រង់តម្លៃផ្លូវការ|測試價格及匯率 · 非正式報價
`,
)
add(
  ['ja', 'ko', 'id', 'es', 'fr', 'de', 'pt-BR'],
  `
corporate|企業サイト|기업 홈페이지|Situs perusahaan|Web corporativa|Site vitrine|Firmenwebsite|Site institucional
landing|ランディングページ|랜딩 페이지|Halaman promosi|Página de campaña|Page de campagne|Landingpage|Página de campanha
`,
)
export function billingText(lang) {
  return { ...texts.en, ...texts[lang.startsWith('zh-') && lang !== 'zh-Hans' ? 'zh-Hant' : lang] }
}
