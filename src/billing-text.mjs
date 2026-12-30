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
compare|Website packages|网站套餐|Pakej laman web|Gói website|แพ็กเกจเว็บไซต์|កញ្ចប់គេហទំព័រ|網站方案比較
addons|Add-ons|附加服务|Tambahan|Tiện ích bổ sung|บริการเสริม|សេវាបន្ថែម|附加服務
landing|Landing page|营销落地页|Halaman kempen|Trang đích|แลนดิ้งเพจ|ទំព័រផ្សព្វផ្សាយ|行銷頁面
personal|Personal brand|个人品牌网站|Jenama peribadi|Thương hiệu cá nhân|แบรนด์บุคคล|ម៉ាកផ្ទាល់ខ្លួន|個人品牌網站
portfolio|Portfolio website|作品集网站|Laman portfolio|Website hồ sơ năng lực|เว็บไซต์ผลงาน|គេហទំព័រស្នាដៃ|作品集網站
business|Business website|商业网站|Laman perniagaan|Website doanh nghiệp|เว็บไซต์ธุรกิจ|គេហទំព័រអាជីវកម្ម|商業網站
corporate|Corporate website|企业官网|Laman korporat|Website tập đoàn|เว็บไซต์องค์กร|គេហទំព័រក្រុមហ៊ុន|企業官網
catalog|Product catalogue|产品目录网站|Katalog produk|Danh mục sản phẩm|แค็ตตาล็อกสินค้า|កាតាឡុកផលិតផល|產品目錄網站
industry|Industry website|行业网站|Laman industri|Website chuyên ngành|เว็บไซต์เฉพาะอุตสาหกรรม|គេហទំព័រតាមវិស័យ|產業網站
graphic|Graphic design|平面设计|Reka bentuk grafik|Thiết kế đồ họa|กราฟิกดีไซน์|រចនាក្រាហ្វិក|平面設計
ai|AI solutions|AI 解决方案|Penyelesaian AI|Giải pháp AI|โซลูชัน AI|ដំណោះស្រាយ AI|AI 解決方案
saas|SaaS development|SaaS 开发|Pembangunan SaaS|Phát triển SaaS|พัฒนา SaaS|អភិវឌ្ឍ SaaS|SaaS 開發
landingD|Focus one campaign on sign-ups, enquiries or a launch.|围绕一次推广，让访客报名、留资或了解新品。|Fokuskan kempen pada pendaftaran, pertanyaan atau pelancaran.|Tập trung vào đăng ký, nhận tư vấn hoặc ra mắt sản phẩm.|เน้นการลงทะเบียน การสอบถาม หรือเปิดตัวสินค้าในแคมเปญเดียว|ផ្តោតលើការចុះឈ្មោះ ការសាកសួរ ឬការសម្ពោធផលិតផល។|圍繞一次推廣，讓訪客報名、留下聯絡資料或了解新品。
personalD|Introduce your expertise, story and ways to work together.|让潜在合作方了解你的经历、专长和合作方式。|Perkenalkan kepakaran, pengalaman dan cara bekerjasama.|Giới thiệu chuyên môn, câu chuyện và cách hợp tác.|แนะนำประสบการณ์ ความถนัด และวิธีร่วมงานกับคุณ|ណែនាំបទពិសោធន៍ ជំនាញ និងរបៀបសហការជាមួយអ្នក។|讓潛在合作夥伴了解你的經歷、專長和合作方式。
portfolioD|Show finished work alongside the process behind each project.|用项目图集和创作过程展示你的作品。|Tampilkan hasil kerja dan proses setiap projek.|Trưng bày tác phẩm cùng quá trình thực hiện từng dự án.|แสดงผลงานและกระบวนการทำงานของแต่ละโครงการ|បង្ហាញស្នាដៃ និងដំណើរការនៃគម្រោងនីមួយៗ។|用專案圖集和創作過程展示你的作品。
corporateD|Organize business units, company news and careers for different audiences.|按业务部门整理信息，为合作方、媒体和求职者提供不同入口。|Susun bahagian perniagaan, berita dan kerjaya untuk pelbagai pembaca.|Phân chia thông tin theo bộ phận, tin tức và tuyển dụng.|จัดข้อมูลฝ่ายธุรกิจ ข่าวบริษัท และงานสำหรับผู้เข้าชมแต่ละกลุ่ม|រៀបចំព័ត៌មានតាមផ្នែក ព័ត៌មានក្រុមហ៊ុន និងឱកាសការងារ។|按業務部門整理資訊，為合作夥伴、媒體和求職者提供不同入口。
catalogD|Let buyers compare product ranges and request a price.|客户可以按分类查找产品、比较规格，再提交询价。|Bantu pembeli membandingkan produk dan meminta harga.|Giúp khách so sánh sản phẩm và yêu cầu báo giá.|ให้ลูกค้าเปรียบเทียบสินค้าและขอใบเสนอราคา|ជួយអ្នកទិញប្រៀបធៀបផលិតផល និងស្នើសុំតម្លៃ។|客戶可以按分類查找產品、比較規格，再提交詢價。
industryD|Plan around a specialist workflow such as appointments or applications.|按行业流程规划网站，例如预约看诊或课程报名。|Rancang aliran khusus seperti tempahan atau permohonan.|Thiết kế theo quy trình ngành như đặt lịch hoặc nộp đơn.|ออกแบบตามงานเฉพาะทาง เช่น การนัดหมายหรือสมัครเรียน|រចនាតាមតម្រូវការវិស័យ ដូចជាការណាត់ជួប ឬចុះឈ្មោះ។|按行業流程規劃網站，例如預約看診或課程報名。
graphicD|Develop campaign posters, social graphics or print layouts.|为营销活动设计海报、社交媒体图片或印刷物料。|Reka poster, grafik sosial atau bahan cetak.|Thiết kế áp phích, hình ảnh mạng xã hội hoặc ấn phẩm.|ออกแบบโปสเตอร์ ภาพโซเชียล หรือสื่อสิ่งพิมพ์|រចនាផ្ទាំងផ្សាយ រូបភាពបណ្ដាញសង្គម ឬឯកសារបោះពុម្ព។|為行銷活動設計海報、社群圖片或印刷品。
aiD|Plan AI tools for search, customer questions or content workflows.|把智能搜索、常见问题解答或内容整理接入现有业务。|Rancang AI untuk carian, soalan pelanggan atau pengurusan kandungan.|Ứng dụng AI vào tìm kiếm, giải đáp hoặc xử lý nội dung.|วางแผนใช้ AI ค้นหา ตอบคำถาม หรือจัดเนื้อหา|រៀបចំ AI សម្រាប់ស្វែងរក ឆ្លើយសំណួរ ឬគ្រប់គ្រងមាតិកា។|把智慧搜尋、常見問題解答或內容整理接入現有業務。
saasD|Build account access, dashboards and the workflows behind a product.|开发账号权限、管理后台和产品的核心业务流程。|Bina akses akaun, papan pemuka dan aliran kerja produk.|Xây dựng phân quyền, bảng quản trị và quy trình sản phẩm.|พัฒนาสิทธิ์บัญชี แดชบอร์ด และขั้นตอนการทำงานหลัก|អភិវឌ្ឍសិទ្ធិគណនី ផ្ទាំងគ្រប់គ្រង និងដំណើរការសំខាន់ៗ។|開發帳號權限、管理後台和產品的核心業務流程。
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
waitBrief|Waiting for confirmation. Please keep this page open and do not submit again.|正在等待确认，请保持页面打开，不要重复提交。|Menunggu pengesahan. Biarkan halaman ini terbuka dan jangan hantar semula.|Đang chờ xác nhận. Vui lòng giữ trang này mở và không gửi lại.|กำลังรอการยืนยัน โปรดเปิดหน้านี้ไว้และอย่าส่งซ้ำ|កំពុងរង់ចាំការបញ្ជាក់។ សូមបើកទំព័រនេះទុក ហើយកុំផ្ញើម្ដងទៀត។|正在等候確認，請保持頁面開啟，不要重複提交。
failedBrief|We could not confirm receipt. To avoid duplicates, check with us on WhatsApp using this reference before resending.|暂时无法确认提交结果。为避免重复提交，请先通过 WhatsApp 向我们核对这个编号。|Penerimaan belum disahkan. Sebelum menghantar semula, semak dengan kami di WhatsApp menggunakan nombor rujukan ini.|Chưa xác nhận được yêu cầu. Trước khi gửi lại, hãy dùng mã này để kiểm tra với chúng tôi qua WhatsApp.|ยังยืนยันการรับไม่ได้ โปรดแจ้งรหัสนี้ทาง WhatsApp เพื่อตรวจสอบก่อนส่งอีกครั้ง|មិនអាចបញ្ជាក់ការទទួលបានទេ។ សូមប្រើលេខយោងនេះដើម្បីសួរយើងតាម WhatsApp មុនពេលផ្ញើម្ដងទៀត។|暫時無法確認提交結果。為免重複提交，請先透過 WhatsApp 向我們核對這個編號。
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
compare|サイトプラン|웹사이트 패키지|Paket situs|Paquetes web|Offres web|Website-Pakete|Pacotes de sites
personal|個人ブランドサイト|퍼스널 브랜딩 사이트|Situs personal branding|Marca personal|Marque personnelle|Persönliche Marke|Marca pessoal
portfolio|ポートフォリオサイト|포트폴리오 사이트|Situs portofolio|Sitio de portafolio|Site portfolio|Portfolio-Website|Site de portfólio
business|ビジネスサイト|비즈니스 사이트|Situs bisnis|Web de servicios|Site de services|Geschäftswebsite|Site de serviços
catalog|商品カタログ|제품 카탈로그|Katalog produk|Catálogo de productos|Catalogue de produits|Produktkatalog|Catálogo de produtos
industry|業種別サイト|업종별 사이트|Situs khusus industri|Web sectorial|Site métier|Branchenwebsite|Site por setor
landingD|キャンペーンの参加登録や問い合わせ、新商品の告知に特化したページ。|가입, 문의 또는 신제품 출시에 집중하는 캠페인 페이지입니다.|Arahkan satu kampanye ke pendaftaran, pertanyaan, atau peluncuran produk.|Centra una campaña en registros, consultas o un lanzamiento.|Dédiez une campagne aux inscriptions, aux demandes ou à un lancement.|Eine Seite für Anmeldungen, Anfragen oder einen Produktstart.|Destaque inscrições, pedidos ou um lançamento em uma campanha.
personalD|専門性や経歴、仕事の依頼方法を紹介します。|전문 분야, 경력, 협업 방법을 소개합니다.|Perkenalkan keahlian, pengalaman, dan cara bekerja sama.|Presenta tu especialidad, tu trayectoria y cómo trabajar contigo.|Présentez votre expertise, votre parcours et les façons de travailler avec vous.|Stellen Sie Ihre Erfahrung und Möglichkeiten der Zusammenarbeit vor.|Apresente sua experiência, história e formas de trabalhar com você.
portfolioD|作品とともに制作過程を紹介します。|완성된 작업과 제작 과정을 함께 보여 줍니다.|Tampilkan hasil karya beserta proses pembuatannya.|Muestra los trabajos y el proceso de cada proyecto.|Montrez vos réalisations et les étapes de chaque projet.|Zeigen Sie fertige Arbeiten und wie sie entstanden sind.|Mostre os projetos concluídos e o processo de criação.
corporateD|対象者ごとに事業案内、ニュース、採用情報を整理します。|방문 목적에 따라 사업 부문, 소식과 채용 정보를 정리합니다.|Tata informasi divisi, berita, dan lowongan sesuai kebutuhan pengunjung.|Organiza divisiones, noticias y empleo según cada público.|Organisez les activités, actualités et offres d’emploi par public.|Geschäftsbereiche, Neuigkeiten und Stellen nach Zielgruppe gliedern.|Organize divisões, notícias e vagas para diferentes públicos.
catalogD|商品や仕様を比較し、見積もりを依頼できます。|제품과 사양을 비교하고 견적을 요청할 수 있습니다.|Pelanggan dapat membandingkan produk dan meminta penawaran.|Permite comparar productos y solicitar precios.|Permettez de comparer les produits et de demander un tarif.|Produkte vergleichen und Preise anfragen.|Permita comparar produtos e solicitar preços.
industryD|予約や申込など、業務に合わせて導線を設計します。|예약이나 신청 등 업종에 맞는 절차를 설계합니다.|Sesuaikan alur pemesanan atau pendaftaran dengan bidang Anda.|Organiza procesos específicos como citas o inscripciones.|Adaptez le parcours à votre activité, comme la prise de rendez-vous ou les inscriptions.|Abläufe wie Terminbuchungen oder Anträge passend zur Branche gestalten.|Planeje fluxos específicos, como agendamentos ou inscrições.
chooseSite|サイトの種類を選択|사이트 유형 선택|Pilih jenis situs|Elige el tipo de web|Choisir un type de site|Websitetyp wählen|Escolha o tipo de site
customSite|オーダーメイドサイト|맞춤 웹사이트|Situs kustom|Web a medida|Site sur mesure|Individuelle Website|Site personalizado
existingSite|既存のサイトがある|이미 사이트가 있어요|Saya sudah punya situs|Ya tengo web|J’ai déjà un site|Ich habe eine Website|Já tenho um site
existingD|必要なオプションや月額サービスのみ選べます。|필요한 추가 옵션과 월간 서비스만 선택하세요.|Pilih layanan tambahan atau bulanan yang diperlukan saja.|Elige solo los extras o servicios mensuales necesarios.|Choisissez uniquement les options ou services mensuels utiles.|Wählen Sie nur die benötigten Extras oder Monatsleistungen.|Escolha apenas os extras ou serviços mensais necessários.
chooseExtras|サービスを追加|서비스 추가|Tambahkan layanan|Añadir servicios|Ajouter des services|Leistungen ergänzen|Adicionar serviços
addons|オプション|추가 옵션|Tambahan|Extras|Options|Extras|Adicionais
briefTitle|ご要望と連絡先|프로젝트 내용과 연락처|Proyek dan kontak|Proyecto y contacto|Projet et coordonnées|Projekt und Kontakt|Projeto e contato
customerName|お名前|이름|Nama Anda|Tu nombre|Votre nom|Ihr Name|Seu nome
replyTo|メールまたは WhatsApp 番号|이메일 또는 WhatsApp 번호|Email atau nomor WhatsApp|Correo o WhatsApp|E-mail ou numéro WhatsApp|E-Mail oder WhatsApp-Nummer|E-mail ou WhatsApp
badReply|正しいメールまたは国番号付きの電話番号を入力してください。|올바른 이메일이나 국가 코드가 포함된 전화번호를 입력해 주세요.|Masukkan email yang valid atau nomor telepon dengan kode negara.|Escribe un correo válido o teléfono con prefijo internacional.|Indiquez un e-mail valide ou un numéro avec indicatif international.|Gültige E-Mail oder Telefonnummer mit Ländervorwahl eingeben.|Insira um e-mail válido ou telefone com código do país.
briefHint|目的、必要な言語や機能、公開希望日をご記入ください。|목표, 언어, 기능과 출시 희망일을 알려 주세요.|Tuliskan tujuan, bahasa, fitur, dan target peluncuran.|Indica objetivos, idiomas, funciones y fecha prevista.|Indiquez les objectifs, langues, fonctions et la date prévue.|Ziele, Sprachen, Funktionen und gewünschten Starttermin angeben.|Informe objetivos, idiomas, recursos e data prevista.
review|内容を確認|문의 검토|Tinjau permintaan|Revisar consulta|Vérifier la demande|Anfrage prüfen|Revisar pedido
submitBrief|KitaFold に送信|KitaFold로 보내기|Kirim ke KitaFold|Enviar a KitaFold|Envoyer à KitaFold|An KitaFold senden|Enviar para KitaFold
submitting|送信中…|전송 중…|Mengirim…|Enviando…|Envoi…|Wird gesendet…|Enviando…
sentBrief|送信しました。受付番号を保管してください。|문의가 접수되었습니다. 접수 번호를 보관하세요.|Permintaan terkirim. Simpan nomor referensi.|Consulta enviada. Guarda la referencia.|Demande envoyée. Conservez la référence.|Anfrage gesendet. Bitte die Referenznummer aufbewahren.|Pedido enviado. Guarde o número de referência.
waitBrief|確認中です。このページを閉じずにお待ちください。再送信は不要です。|확인을 기다리고 있습니다. 이 페이지를 열어 두고 다시 제출하지 마세요.|Menunggu konfirmasi. Biarkan halaman ini terbuka dan jangan kirim ulang.|Esperando confirmación. Deja esta página abierta y no vuelvas a enviar.|En attente de confirmation. Gardez cette page ouverte sans renvoyer votre demande.|Wir warten auf die Bestätigung. Bitte diese Seite geöffnet lassen und nicht erneut senden.|Aguardando confirmação. Mantenha esta página aberta e não envie novamente.
failedBrief|受信を確認できません。再送信の前に、この番号を添えて WhatsApp でお問い合わせください。|접수 여부를 확인하지 못했습니다. 다시 보내기 전에 이 번호로 WhatsApp에서 문의해 주세요.|Penerimaan belum terkonfirmasi. Sebelum mengirim ulang, hubungi kami melalui WhatsApp dengan nomor referensi ini.|No pudimos confirmar la recepción. Antes de reenviar, consúltanos por WhatsApp con esta referencia.|Réception non confirmée. Avant de renvoyer votre demande, contactez-nous sur WhatsApp avec cette référence.|Empfang unbestätigt. Fragen Sie vor dem erneuten Senden mit dieser Nummer per WhatsApp bei uns nach.|Não foi possível confirmar o recebimento. Antes de reenviar, fale conosco pelo WhatsApp e informe este código.
privacyBrief|回答のため連絡先、要望、見積額を {provider} 経由で KitaFold に送信します。|답변을 받기 위해 연락처, 요구사항, 견적을 {provider} 서비스를 통해 KitaFold에 전송합니다.|Kirim kontak, kebutuhan, dan estimasi saya ke KitaFold melalui {provider} untuk mendapat tanggapan.|Enviar mis datos de contacto, requisitos y presupuesto a KitaFold mediante {provider} para recibir una respuesta.|Envoyer mes coordonnées, mes besoins et mon estimation à KitaFold via {provider} pour obtenir une réponse.|Meine Kontaktdaten, Anforderungen und Schätzung für eine Antwort über {provider} an KitaFold senden.|Enviar meu contato, requisitos e orçamento à KitaFold via {provider} para obter uma resposta.
testBrief|送信内容をプレビュー|전송 내용 미리보기|Pratinjau isi permintaan|Vista previa del envío|Aperçu de l’envoi|Anfragevorschau|Prévia do envio
localBrief|端末内のプレビューです。未送信です。|기기 내 미리보기입니다. 전송되지 않았습니다.|Hanya pratinjau lokal. Tidak ada pesan terkirim.|Vista previa local. No se envió nada.|Aperçu local. Aucun message envoyé.|Lokale Vorschau. Keine Nachricht gesendet.|Prévia local. Nenhuma mensagem enviada.
manualBrief|WhatsApp で送信を確定してください。|WhatsApp에서 전송을 확인하세요.|Konfirmasikan pengiriman di WhatsApp.|Confirma el envío en WhatsApp.|Confirmez l’envoi dans WhatsApp.|Versand in WhatsApp bestätigen.|Confirme o envio no WhatsApp.
pickMore|サービスを1つ以上選択してください。|서비스를 하나 이상 선택하세요.|Pilih setidaknya satu layanan.|Elige al menos un servicio.|Choisissez au moins un service.|Mindestens eine Leistung wählen.|Escolha pelo menos um serviço.
nextStep|次へ|다음|Lanjutkan|Continuar|Continuer|Weiter|Continuar
demo|テスト料金・為替レート（正式な見積もりではありません）|테스트 가격 및 환율 · 실제 견적 아님|Harga dan kurs uji · bukan penawaran resmi|Precios y tasas de prueba · sin validez comercial|Prix et taux de test · devis non contractuel|Testpreise und Kurse · kein gültiges Angebot|Preços e taxas de teste · sem validade comercial
currency|通貨|통화|Mata uang|Moneda|Devise|Währung|Moeda
auto|自動検出|자동 감지|Deteksi otomatis|Detección automática|Détection automatique|Automatisch erkennen|Detecção automática
searchFx|国名または通貨を検索|국가 또는 통화 검색|Cari negara atau mata uang|Buscar país o moneda|Rechercher un pays ou une devise|Land oder Währung suchen|Buscar país ou moeda
only|米ドルのみ|USD만 표시|Hanya USD|Solo USD|USD uniquement|Nur USD|Apenas USD
notFound|該当する通貨がありません|일치하는 통화 없음|Mata uang tidak ditemukan|Sin coincidencias|Aucune devise trouvée|Keine passende Währung|Nenhuma moeda encontrada
updated|最終確認|마지막 확인|Terakhir diperiksa|Última comprobación|Dernière vérification|Zuletzt geprüft|Última verificação
info|為替レート情報|환율 정보|Informasi kurs|Información del tipo de cambio|Informations de change|Wechselkursdetails|Informações de câmbio
source|出典|출처|Sumber|Fuente|Source|Quelle|Fonte
trading|取引日|거래일|Tanggal kurs|Fecha de cotización|Date du cours|Handelstag|Data da cotação
base|基準通貨|기준 통화|Mata uang dasar|Moneda base|Devise de base|Basiswährung|Moeda base
chosen|選択通貨|선택 통화|Mata uang pilihan|Moneda elegida|Devise sélectionnée|Gewählte Währung|Moeda selecionada
exchange|為替レート|환율|Kurs|Tipo de cambio|Taux de change|Wechselkurs|Taxa de câmbio
stale|更新待ちです。確認済みの直近のレートを表示しています。|업데이트 대기 중입니다. 최근 확인한 환율을 표시합니다.|Menunggu pembaruan. Kurs terverifikasi terakhir ditampilkan.|Actualización pendiente. Se muestra el último tipo verificado.|Mise à jour en attente. Derniers taux vérifiés affichés.|Aktualisierung ausstehend. Letzte bestätigte Kurse werden angezeigt.|Atualização pendente. Exibimos as últimas taxas verificadas.
noRates|為替情報を取得できません。お見積もりをご依頼ください。|환율 정보가 없습니다. 견적을 요청하세요.|Kurs belum tersedia. Silakan minta penawaran.|Cambio no disponible. Solicita presupuesto.|Taux indisponibles. Demandez un devis.|Keine Kurse verfügbar. Bitte Angebot anfragen.|Câmbio indisponível. Solicite um orçamento.
disclaimer|すべての見積もりは米ドル建てです。現地通貨の金額は、入手可能な最新の市場為替レートによる参考値です。実際のお支払い額は決済会社や適用為替レートにより異なる場合があります。|모든 견적은 미국 달러 기준입니다. 현지 통화 금액은 최근 이용 가능한 시장 환율로 계산한 참고 금액입니다. 최종 결제 금액은 결제 업체와 적용 환율에 따라 달라질 수 있습니다.|Semua harga dalam USD. Jumlah dalam mata uang lokal hanya sebagai referensi berdasarkan kurs pasar terbaru yang tersedia. Nilai pembayaran akhir dapat berbeda sesuai penyedia pembayaran dan kurs yang berlaku.|Todos los precios se cotizan en USD. Los importes locales son orientativos y se calculan con el último tipo de cambio de mercado disponible. El pago final puede variar según el proveedor de pago y el cambio aplicado.|Tous les prix sont en USD. Les montants locaux sont indicatifs et utilisent le dernier taux du marché disponible. Le montant final peut varier selon votre prestataire de paiement et le taux appliqué.|Alle Preise sind in USD angegeben. Beträge in Landeswährung dienen der Orientierung und basieren auf den letzten verfügbaren Marktkursen. Der endgültige Betrag kann je nach Zahlungsanbieter und Wechselkurs abweichen.|Todos os preços são em USD. Os valores locais são indicativos e usam a cotação de mercado mais recente disponível. O pagamento final pode variar conforme o provedor e a taxa de câmbio aplicada.
tax|税金|세금|Pajak|Impuesto|Taxe|Steuer|Imposto
includes|税込（{tax}）|세금 {tax} 포함|Termasuk pajak {tax}|Incluye {tax} de impuestos|Taxe de {tax} incluse|Inkl. {tax} Steuer|Inclui imposto de {tax}
from|最低料金|시작가|Mulai|Desde|À partir de|Ab|A partir de
net|税抜価格|공급가액|Harga dasar|Precio base|Prix de base|Nettopreis|Preço base
subtotal|小計|소계|Subtotal|Subtotal|Sous-total|Zwischensumme|Subtotal
total|合計|합계|Total|Total|Total|Gesamt|Total
deposit|着手金 50%|계약금 50%|Uang muka 50%|Anticipo del 50%|Acompte de 50%|50% Anzahlung|Entrada de 50%
balance|残額|잔금|Sisa pembayaran|Saldo pendiente|Solde restant|Restbetrag|Saldo restante
local|現地通貨の目安|현지 통화 예상액|Estimasi lokal|Estimación local|Estimation locale|Lokaler Richtwert|Estimativa local
final|正式見積もりを依頼|최종 견적 요청|Minta penawaran akhir|Pedir presupuesto final|Demander un devis définitif|Angebot anfordern|Solicitar orçamento final
pdf|PDF をダウンロード|PDF 다운로드|Unduh PDF|Descargar PDF|Télécharger le PDF|PDF herunterladen|Baixar PDF
history|保存済みの見積もり|저장된 견적|Penawaran tersimpan|Presupuestos guardados|Devis enregistrés|Gespeicherte Angebote|Orçamentos salvos
save|この端末に保存|이 기기에 견적 저장|Simpan di perangkat ini|Guardar en este dispositivo|Enregistrer sur cet appareil|Auf diesem Gerät speichern|Salvar neste dispositivo
corporate|企業サイト|기업 홈페이지|Situs perusahaan|Web corporativa|Site vitrine|Firmenwebsite|Site institucional
landing|ランディングページ|랜딩 페이지|Halaman promosi|Página de campaña|Page de campagne|Landingpage|Página de campanha
`,
)
add(
  ['en', 'zh-Hans', 'ms', 'vi', 'th', 'km', 'zh-Hant'],
  `
businessD|5 pages, 1 language and 2 revision rounds for your services, work and enquiry form.|5 页、1 种语言、2 轮修改，展示主营服务和作品，并设置询价入口。|5 halaman, 1 bahasa dan 2 pusingan semakan untuk perkhidmatan, kerja dan pertanyaan.|5 trang, 1 ngôn ngữ và 2 vòng chỉnh sửa cho dịch vụ, dự án và biểu mẫu liên hệ.|5 หน้า 1 ภาษา แก้ไข 2 รอบ พร้อมบริการ ผลงาน และแบบฟอร์มสอบถาม|5 ទំព័រ 1 ភាសា និងកែបាន 2 ជុំ សម្រាប់សេវា ស្នាដៃ និងការសាកសួរ។|5 頁、1 種語言、2 輪修改，展示主要服務、作品和詢價方式。
simplePage|Additional page|普通加页|Halaman tambahan|Thêm trang|เพิ่มหน้า|បន្ថែមទំព័រ|新增一般頁面
simplePageD|Reuse an existing layout with your final copy and images.|沿用现有版式，替换你提供的定稿图文，并检查手机显示。|Guna susun atur sedia ada dengan teks dan gambar anda.|Dùng bố cục hiện có với nội dung và hình ảnh bạn cung cấp.|ใช้โครงหน้าเดิมพร้อมข้อความและภาพที่คุณเตรียมให้|ប្រើប្លង់ដើមជាមួយអត្ថបទ និងរូបភាពរបស់អ្នក។|沿用現有版面，替換你提供的圖文並檢查手機顯示。
pages|Custom page design|全新页面设计|Reka bentuk halaman baharu|Thiết kế trang mới|ออกแบบหน้าใหม่|រចនាទំព័រថ្មី|全新頁面設計
pagesD|A new page with its own design and responsive layout.|单独设计一个新页面的结构和版式，适配手机及电脑。|Reka bentuk khas untuk satu halaman pada telefon dan komputer.|Bố cục riêng cho một trang trên máy tính và điện thoại.|ออกแบบเฉพาะหนึ่งหน้าสำหรับมือถือและคอมพิวเตอร์|ប្លង់ថ្មីមួយទំព័រសម្រាប់ទូរសព្ទ និងកុំព្យូទ័រ។|獨立設計一頁的結構和版面，配合手機及電腦瀏覽。
languages|Additional language|增加语言|Bahasa tambahan|Thêm ngôn ngữ|เพิ่มภาษา|បន្ថែមភាសា|新增語言
languagesD|You supply final translations. Includes language switching, layouts, navigation and language tags. Request a quote for over 10 pages.|你提供定稿译文，费用包括语言切换、排版、导航和语言标签设置。超过 10 页另行报价。|Anda sediakan terjemahan. Termasuk pilihan bahasa, susun atur, navigasi dan tag bahasa. Lebih 10 halaman perlu sebut harga.|Bạn cung cấp bản dịch. Bao gồm chuyển ngôn ngữ, bố cục, điều hướng và thẻ ngôn ngữ. Trên 10 trang báo giá riêng.|คุณเตรียมคำแปล รวมเมนูเปลี่ยนภาษา การจัดหน้า ระบบนำทางและแท็กภาษา เกิน 10 หน้าขอราคาแยก|អ្នកផ្តល់អត្ថបទបកប្រែ។ រួមមានការប្តូរភាសា ប្លង់ ម៉ឺនុយ និងស្លាកភាសា។ លើស 10 ទំព័រ សូមស្នើតម្លៃ។|你提供定稿譯文，費用包含語言切換、排版、導覽與語言標籤。超過 10 頁另行報價。
languageScope|Pages per language|每种语言的页数|Halaman setiap bahasa|Số trang mỗi ngôn ngữ|จำนวนหน้าต่อภาษา|ទំព័រក្នុងមួយភាសា|每種語言的頁數
scheduling|Booking setup|预约工具接入|Persediaan tempahan|Kết nối đặt lịch|เชื่อมระบบจอง|ភ្ជាប់ប្រព័ន្ធកក់|預約工具串接
schedulingD|Connect an existing scheduling tool and test one booking flow.|接入现有预约工具，测试一条从选时间到确认的流程。|Sambung alat tempahan sedia ada dan uji satu proses tempahan.|Kết nối công cụ có sẵn và kiểm tra một quy trình đặt lịch.|เชื่อมเครื่องมือเดิมและทดสอบการจองหนึ่งขั้นตอนจนเสร็จ|ភ្ជាប់ឧបករណ៍ដែលមានស្រាប់ និងសាកល្បងការកក់មួយ។|串接現有預約工具，測試一套預約確認流程。
features|Custom feature|复杂功能定制|Fungsi khas|Tính năng tùy chỉnh|พัฒนาฟังก์ชันเฉพาะ|មុខងារតាមតម្រូវការ|進階功能開發
featuresD|A bespoke workflow or advanced filters. Scope confirmed before work starts.|按需求开发专属业务流程或高级筛选，开工前确认范围。|Aliran kerja khas atau penapis lanjutan mengikut skop yang dipersetujui.|Quy trình riêng hoặc bộ lọc nâng cao theo phạm vi đã thống nhất.|กระบวนการเฉพาะหรือตัวกรองขั้นสูงตามขอบเขตที่ตกลง|បង្កើតលំហូរការងារ ឬតម្រងកម្រិតខ្ពស់តាមការព្រមព្រៀង។|按需求開發專屬流程或進階篩選，事前確認範圍。
audit|Website audit|网站速度与体验检查|Audit laman web|Kiểm tra website|ตรวจสอบเว็บไซต์|ពិនិត្យគេហទំព័រ|網站速度與體驗檢查
auditD|Check performance, mobile layouts and enquiry forms on up to 3 pages.|检查最多 3 个页面的加载速度、手机显示及询价表单，列出优化建议。|Semak kelajuan, paparan telefon dan borang pertanyaan sehingga 3 halaman.|Kiểm tra tốc độ, bố cục di động và biểu mẫu liên hệ trên tối đa 3 trang.|ตรวจความเร็ว การแสดงผลบนมือถือและแบบฟอร์มสอบถามสูงสุด 3 หน้า|ពិនិត្យល្បឿន ការបង្ហាញលើទូរសព្ទ និងទម្រង់ទំនាក់ទំនង រហូតដល់ 3 ទំព័រ។|檢查最多 3 頁的載入速度、手機顯示及詢價表單。
localProfile|Google Business Profile|Google 商家资料优化|Profil Perniagaan Google|Hồ sơ doanh nghiệp Google|โปรไฟล์ธุรกิจ Google|ប្រវត្តិរូបអាជីវកម្ម Google|Google 商家檔案優化
localProfileD|Optimise the categories, services and contact details of one location.|优化一个地点的商家分类、服务项目和联系方式。|Optimumkan kategori, perkhidmatan dan maklumat hubungan satu lokasi.|Tối ưu danh mục, dịch vụ và liên hệ cho một địa điểm.|ปรับหมวดหมู่ บริการและข้อมูลติดต่อของหนึ่งสาขา|កែលម្អប្រភេទ សេវា និងទំនាក់ទំនងសម្រាប់មួយទីតាំង។|優化一個地點的商家分類、服務與聯絡資料。
tracking|Analytics and enquiry tracking|Google Analytics 与询价追踪|Analitik dan penjejakan pertanyaan|Phân tích và theo dõi liên hệ|วิเคราะห์และติดตามการติดต่อ|វិភាគ និងតាមដានការសាកសួរ|Google Analytics 與詢價追蹤
trackingD|Set up Google Analytics, successful form submissions and WhatsApp click tracking.|配置访问分析，分别记录表单提交成功和 WhatsApp 按钮点击。|Tetapkan Google Analytics, jejak penghantaran borang dan klik WhatsApp.|Cài Google Analytics, theo dõi gửi biểu mẫu thành công và lượt nhấp WhatsApp.|ตั้งค่า Google Analytics ติดตามการส่งแบบฟอร์มสำเร็จและคลิก WhatsApp|ដំឡើង Google Analytics និងតាមដានការផ្ញើទម្រង់ជោគជ័យ និងការចុច WhatsApp។|設定流量分析，分別記錄表單成功送出和 WhatsApp 點擊。
localeSeo|Multilingual SEO|多语言 SEO 优化|SEO pelbagai bahasa|SEO đa ngôn ngữ|SEO หลายภาษา|SEO ច្រើនភាសា|多語言 SEO 優化
localeSeoD|Local keywords, titles and descriptions for up to 5 pages per language.|每种语言最多 5 页，研究当地搜索词并优化标题和描述。|Kata kunci tempatan, tajuk dan penerangan sehingga 5 halaman setiap bahasa.|Từ khóa địa phương, tiêu đề và mô tả cho tối đa 5 trang mỗi ngôn ngữ.|คำค้นท้องถิ่น ชื่อและคำอธิบายสูงสุด 5 หน้าต่อภาษา|ពាក្យស្វែងរកក្នុងតំបន់ ចំណងជើង និងការពិពណ៌នារហូតដល់ 5 ទំព័រក្នុងមួយភាសា។|每種語言最多 5 頁，研究當地搜尋詞並優化標題和描述。
productBatch|Product entry · 10 items|商品上传 · 每 10 件|Muat naik 10 produk|Đăng 10 sản phẩm|ลงสินค้า 10 รายการ|បញ្ចូលផលិតផល 10 មុខ|商品上架 · 每 10 件
productBatchD|Upload a batch of up to 10 products using your photos, details and prices.|每组最多 10 件商品，使用你提供的图片、规格和价格上架。|Sehingga 10 produk setiap kumpulan menggunakan gambar, butiran dan harga anda.|Tối đa 10 sản phẩm mỗi đợt với hình, thông tin và giá do bạn cung cấp.|สูงสุด 10 รายการต่อชุด โดยใช้ภาพ รายละเอียดและราคาของคุณ|រហូតដល់ 10 មុខក្នុងមួយក្រុម ដោយប្រើរូបភាព ព័ត៌មាន និងតម្លៃរបស់អ្នក។|每組最多 10 件商品，使用你提供的圖片、規格和價格。
maintenance|Basic maintenance|基础维护|Penyelenggaraan asas|Bảo trì cơ bản|ดูแลพื้นฐาน|ថែទាំមូលដ្ឋាន|基礎維護
maintenanceD|30 min/month for site and form checks and minor text or image edits. Reply within 3 business days.|每月 30 分钟，检查网站和表单，少量更换图文。3 个工作日内首次回应。|30 minit sebulan untuk semakan laman, borang dan suntingan kecil. Balasan dalam 3 hari bekerja.|30 phút/tháng kiểm tra trang, biểu mẫu và sửa nội dung nhỏ. Phản hồi trong 3 ngày làm việc.|30 นาทีต่อเดือน ตรวจเว็บ แบบฟอร์ม และแก้ไขเล็กน้อย ตอบภายใน 3 วันทำการ|30 នាទីក្នុងមួយខែ ពិនិត្យគេហទំព័រ ទម្រង់ និងកែតិចតួច។ ឆ្លើយក្នុង 3 ថ្ងៃធ្វើការ។|每月 30 分鐘，檢查網站和表單，少量更換圖文。3 個工作天內首次回覆。
standardCare|Standard maintenance|标准维护|Penyelenggaraan standard|Bảo trì tiêu chuẩn|ดูแลมาตรฐาน|ថែទាំស្តង់ដារ|標準維護
standardCareD|90 min/month including checks, content updates and minor fixes. Reply within 2 business days.|每月 90 分钟，含基础检查、内容更新和小修。2 个工作日内首次回应。|90 minit sebulan untuk semakan, kemas kini kandungan dan pembaikan kecil. Balasan dalam 2 hari bekerja.|90 phút/tháng kiểm tra, cập nhật nội dung và sửa lỗi nhỏ. Phản hồi trong 2 ngày làm việc.|90 นาทีต่อเดือน ตรวจเว็บ อัปเดตเนื้อหาและแก้ปัญหาเล็กน้อย ตอบภายใน 2 วันทำการ|90 នាទីក្នុងមួយខែ ពិនិត្យ កែខ្លឹមសារ និងជួសជុលតិចតួច។ ឆ្លើយក្នុង 2 ថ្ងៃធ្វើការ។|每月 90 分鐘，包含基礎檢查、內容更新及小修。2 個工作天內首次回覆。
shopCare|E-commerce maintenance|电商维护|Penyelenggaraan e-dagang|Bảo trì cửa hàng|ดูแลร้านค้า|ថែទាំហាងអនឡាញ|電商維護
shopCareD|3 hours/month for checkout tests, product updates and minor fixes. Reply within 1 business day.|每月 3 小时，检查下单流程、更新商品并修复小问题。1 个工作日内首次回应。|3 jam sebulan untuk ujian pesanan, kemas kini produk dan pembaikan kecil. Balasan dalam 1 hari bekerja.|3 giờ/tháng kiểm tra đặt hàng, cập nhật sản phẩm và sửa lỗi nhỏ. Phản hồi trong 1 ngày làm việc.|3 ชั่วโมงต่อเดือน ทดสอบการสั่งซื้อ อัปเดตสินค้าและแก้ไขเล็กน้อย ตอบภายใน 1 วันทำการ|3 ម៉ោងក្នុងមួយខែ សាកល្បងការបញ្ជាទិញ កែផលិតផល និងជួសជុលតិចតួច។ ឆ្លើយក្នុង 1 ថ្ងៃធ្វើការ។|每月 3 小時，檢查結帳流程、更新商品及小修。1 個工作天內首次回覆。
careTerms|Choose one plan per site. SEO is optional. Extra time, domains, hosting, paid plugins and redesigns are quoted separately.|每个网站选择一档维护，SEO 可单独购买。超时服务、域名、主机、付费插件和重大改版另行报价。|Pilih satu pelan setiap laman. SEO boleh dibeli berasingan. Masa tambahan, domain, pengehosan, pemalam berbayar dan reka bentuk semula dicaj berasingan.|Chọn một gói cho mỗi website. SEO có thể mua riêng. Giờ thêm, tên miền, hosting, tiện ích trả phí và thiết kế lại được báo giá riêng.|เลือกหนึ่งแผนต่อเว็บไซต์ ซื้อ SEO แยกได้ เวลาที่เกิน โดเมน โฮสติ้ง ปลั๊กอินเสียเงินและการออกแบบใหม่คิดแยก|ជ្រើសមួយគម្រោងក្នុងមួយគេហទំព័រ។ អាចទិញ SEO ដាច់ដោយឡែក។ ម៉ោងបន្ថែម ដែន បង្ហោះ កម្មវិធីជំនួយបង់ប្រាក់ និងរចនាឡើងវិញ គិតថ្លៃផ្សេង។|每個網站選一個維護方案，SEO 可獨立購買。超時服務、網域、主機、付費外掛和改版另行報價。
`,
)
add(
  ['ja', 'ko', 'id', 'es', 'fr', 'de', 'pt-BR'],
  `
businessD|5ページ、1言語、修正2回。サービス、実績、お問い合わせを掲載。|5페이지, 1개 언어, 수정 2회. 서비스와 작업 사례, 문의 양식을 담습니다.|5 halaman, 1 bahasa, 2 putaran revisi untuk layanan, karya, dan formulir kontak.|5 páginas, 1 idioma y 2 rondas de cambios para servicios, proyectos y consultas.|5 pages, 1 langue et 2 séries de retouches pour vos services, projets et demandes.|5 Seiten, 1 Sprache und 2 Korrekturrunden für Leistungen, Referenzen und Kontakt.|5 páginas, 1 idioma e 2 rodadas de ajustes para serviços, projetos e contato.
simplePage|ページ追加|페이지 추가|Halaman tambahan|Página adicional|Page supplémentaire|Zusätzliche Seite|Página adicional
simplePageD|既存のレイアウトにご用意いただいた原稿と画像を反映。|기존 레이아웃에 고객이 제공한 원고와 이미지를 적용합니다.|Gunakan tata letak lama dengan teks dan gambar Anda.|Reutilizo el diseño existente con tus textos e imágenes.|Reprise de la mise en page avec vos textes et visuels.|Bestehendes Layout mit deinen fertigen Texten und Bildern.|Uso o layout existente com seus textos e imagens.
pages|新規ページデザイン|맞춤 페이지 디자인|Desain halaman baru|Diseño de página nueva|Page sur mesure|Individuelles Seitendesign|Página personalizada
pagesD|スマホとPCに対応する独自のレイアウトを1ページ制作。|모바일과 PC용 신규 페이지 하나를 디자인합니다.|Satu halaman dengan tata letak khusus untuk ponsel dan komputer.|Una página con diseño propio para móvil y ordenador.|Création d’une page originale adaptée au mobile et à l’ordinateur.|Neues Layout für eine Seite auf Mobilgeräten und am Computer.|Novo layout para uma página em celulares e computadores.
languages|言語追加|언어 추가|Bahasa tambahan|Idioma adicional|Langue supplémentaire|Weitere Sprache|Idioma adicional
languagesD|翻訳原稿はご支給ください。言語切替、レイアウト、ナビ、言語タグを設定。11ページ以上は別途見積もり。|번역문은 고객이 제공합니다. 언어 전환, 레이아웃, 메뉴 및 언어 태그 포함. 10페이지 초과 시 별도 견적.|Anda menyediakan terjemahan. Termasuk pengalih bahasa, tata letak, navigasi dan tag bahasa. Di atas 10 halaman perlu penawaran khusus.|Tú aportas la traducción. Incluye selector, maquetación, navegación y etiquetas de idioma. Más de 10 páginas requieren presupuesto.|Vous fournissez les traductions. Sélecteur, mise en page, navigation et balises de langue inclus. Sur devis au-delà de 10 pages.|Du lieferst die Übersetzung. Sprachwahl, Layout, Navigation und Sprachkennzeichnungen sind enthalten. Ab 11 Seiten auf Anfrage.|Você fornece a tradução. Inclui seletor, diagramação, navegação e marcação de idioma. Acima de 10 páginas, sob consulta.
languageScope|1言語あたりのページ数|언어별 페이지 수|Halaman per bahasa|Páginas por idioma|Pages par langue|Seiten je Sprache|Páginas por idioma
scheduling|予約ツール連携|예약 도구 연동|Integrasi reservasi|Integración de reservas|Module de réservation|Buchungen einrichten|Integração de reservas
schedulingD|既存ツールを接続し、予約から確認までの流れを1つテスト。|기존 도구를 연결하고 예약 과정 한 건을 테스트합니다.|Hubungkan alat yang sudah ada dan uji satu alur reservasi.|Conexión de una herramienta existente y prueba de una reserva.|Connexion de votre outil et test d’un parcours de réservation.|Ein vorhandenes Tool verbinden und eine Buchung testen.|Conexão com a ferramenta atual e teste de uma reserva.
features|機能の個別開発|맞춤 기능|Fitur khusus|Función a medida|Fonction sur mesure|Individuelle Funktion|Recurso personalizado
featuresD|専用の業務フローや高度な絞り込み。着手前に範囲を確定。|별도 업무 흐름 또는 고급 필터. 작업 전에 범위를 정합니다.|Alur kerja khusus atau filter lanjutan sesuai kesepakatan.|Proceso personalizado o filtros avanzados según el alcance acordado.|Parcours spécifique ou filtres avancés selon le périmètre convenu.|Eigener Ablauf oder erweiterte Filter nach Absprache.|Fluxo próprio ou filtros avançados conforme o escopo combinado.
audit|サイト診断|웹사이트 진단|Audit situs|Auditoría web|Audit du site|Website-Check|Auditoria do site
auditD|最大3ページの速度、モバイル表示、フォームを確認。|최대 3페이지의 속도, 모바일 표시와 문의 양식을 점검합니다.|Periksa kecepatan, tampilan ponsel dan formulir kontak hingga 3 halaman.|Velocidad, vista móvil y formularios en hasta 3 páginas.|Vitesse, affichage mobile et formulaires sur 3 pages maximum.|Geschwindigkeit, mobile Ansicht und Formulare auf bis zu 3 Seiten.|Velocidade, visualização no celular e formulários em até 3 páginas.
localProfile|Google ビジネス プロフィール|Google 비즈니스 프로필|Profil Bisnis Google|Perfil de Empresa en Google|Fiche Google Business Profile|Google Unternehmensprofil|Perfil da Empresa no Google
localProfileD|1拠点のカテゴリ、サービス、連絡先を最適化。|한 지점의 카테고리, 서비스, 연락처 최적화.|Optimalkan kategori, layanan dan kontak satu lokasi.|Optimización de categorías, servicios y contacto de una ubicación.|Catégories, services et coordonnées d’un établissement.|Kategorien, Leistungen und Kontakt für einen Standort optimieren.|Categorias, serviços e dados de contato de um estabelecimento.
tracking|アクセス解析と問い合わせ計測|방문 및 문의 측정|Analitik dan pelacakan kontak|Analítica y consultas|Mesure des demandes|Analyse und Anfragen|Análise e acompanhamento
trackingD|Google Analytics、フォーム送信成功、WhatsAppのクリックを設定。|Google Analytics, 양식 전송 완료 및 WhatsApp 클릭 측정 설정.|Atur Google Analytics, pelacakan formulir terkirim dan klik WhatsApp.|Google Analytics, envíos de formularios y clics en WhatsApp.|Google Analytics, envois de formulaire réussis et clics WhatsApp.|Google Analytics, erfolgreiche Formulare und WhatsApp-Klicks erfassen.|Google Analytics, envios de formulário e cliques no WhatsApp.
localeSeo|多言語SEO|다국어 SEO|SEO multibahasa|SEO multilingüe|SEO multilingue|Mehrsprachiges SEO|SEO multilíngue
localeSeoD|1言語5ページまでの検索語調査、タイトルと説明文の改善。|언어별 최대 5페이지의 지역 키워드, 제목과 설명 최적화.|Kata kunci lokal, judul dan deskripsi hingga 5 halaman per bahasa.|Búsquedas locales, títulos y descripciones de hasta 5 páginas por idioma.|Recherches locales, titres et descriptions de 5 pages par langue au maximum.|Lokale Suchbegriffe, Titel und Beschreibungen für bis zu 5 Seiten je Sprache.|Buscas locais, títulos e descrições de até 5 páginas por idioma.
productBatch|商品登録 · 10点|상품 등록 · 10개|Unggah 10 produk|Alta de 10 productos|Ajout de 10 produits|10 Produkte einpflegen|Cadastro de 10 produtos
productBatchD|支給画像、仕様、価格から最大10点を登録。|제공한 이미지, 정보와 가격으로 최대 10개를 등록합니다.|Hingga 10 produk per kelompok dengan foto, rincian dan harga Anda.|Hasta 10 productos con tus fotos, datos y precios.|Jusqu’à 10 fiches avec vos images, informations et tarifs.|Bis zu 10 Produkte mit deinen Bildern, Angaben und Preisen.|Até 10 produtos com suas fotos, detalhes e preços.
maintenance|基本保守|기본 유지관리|Pemeliharaan dasar|Mantenimiento básico|Maintenance de base|Basis-Wartung|Manutenção básica
maintenanceD|月30分。サイトとフォームの確認、軽微な修正。3営業日以内に返信。|월 30분. 사이트와 양식 점검, 간단한 수정. 영업일 3일 이내 답변.|30 menit/bulan untuk pemeriksaan situs, formulir dan suntingan kecil. Respons dalam 3 hari kerja.|30 min al mes para revisar web y formularios y hacer pequeños cambios. Respuesta en 3 días laborables.|30 min par mois pour le site, les formulaires et les petites retouches. Réponse sous 3 jours ouvrés.|30 Min. im Monat für Website, Formulare und kleine Änderungen. Antwort in 3 Werktagen.|30 min por mês para verificar o site, formulários e pequenas alterações. Resposta em 3 dias úteis.
standardCare|標準保守|표준 유지관리|Pemeliharaan standar|Mantenimiento estándar|Maintenance standard|Standard-Wartung|Manutenção padrão
standardCareD|月90分。点検、内容更新、軽微な修正。2営業日以内に返信。|월 90분. 점검, 내용 업데이트와 간단한 수정. 영업일 2일 이내 답변.|90 menit/bulan untuk pemeriksaan, pembaruan konten dan perbaikan kecil. Respons dalam 2 hari kerja.|90 min al mes para revisiones, contenido y ajustes. Respuesta en 2 días laborables.|90 min par mois pour les contrôles, le contenu et les corrections. Réponse sous 2 jours ouvrés.|90 Min. im Monat für Prüfungen, Inhalte und kleine Korrekturen. Antwort in 2 Werktagen.|90 min por mês para verificações, conteúdo e pequenos ajustes. Resposta em 2 dias úteis.
shopCare|EC保守|쇼핑몰 유지관리|Pemeliharaan toko|Mantenimiento de tienda|Maintenance boutique|Shop-Wartung|Manutenção de loja
shopCareD|月3時間。注文テスト、商品更新、軽微な修正。1営業日以内に返信。|월 3시간. 주문 테스트, 상품 업데이트와 간단한 수정. 영업일 1일 이내 답변.|3 jam/bulan untuk uji pesanan, pembaruan produk dan perbaikan kecil. Respons dalam 1 hari kerja.|3 h al mes para probar pedidos, actualizar productos y corregir fallos menores. Respuesta en 1 día laborable.|3 h par mois pour tester les commandes, actualiser les produits et corriger les petits défauts. Réponse sous 1 jour ouvré.|3 Std. im Monat für Bestelltests, Produktpflege und kleine Korrekturen. Antwort in 1 Werktag.|3 h por mês para testar pedidos, atualizar produtos e fazer ajustes. Resposta em 1 dia útil.
careTerms|1サイトにつき1プラン。SEOは単独でも利用可能です。追加時間、ドメイン、サーバー、有料プラグイン、改修は別料金です。|사이트당 한 가지 플랜을 선택하세요. SEO는 별도 구매 가능합니다. 추가 시간, 도메인, 호스팅, 유료 플러그인과 개편은 별도 견적입니다.|Pilih satu paket per situs. SEO dapat dibeli terpisah. Waktu tambahan, domain, hosting, plugin berbayar dan desain ulang dihitung terpisah.|Un plan por web. SEO opcional. Las horas extra, el dominio, el alojamiento, los complementos de pago y el rediseño se cotizan aparte.|Un forfait par site. SEO disponible séparément. Temps supplémentaire, domaine, hébergement, extensions payantes et refonte sur devis.|Ein Plan je Website. SEO separat buchbar. Zusatzzeit, Domain, Hosting, kostenpflichtige Plugins und Neugestaltung nach Absprache.|Um plano por site. SEO opcional. Horas extras, domínio, hospedagem, plugins pagos e reformulação têm orçamento separado.
`,
)
export function billingText(lang) {
  return { ...texts.en, ...texts[lang.startsWith('zh-') && lang !== 'zh-Hans' ? 'zh-Hant' : lang] }
}
