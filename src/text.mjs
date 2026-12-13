import { traditional, southeastAsia, international } from './regions.mjs'
export const locales = {
  en: 'English',
  'zh-Hans': '简体中文',
  ms: 'Bahasa Melayu',
  ja: '日本語',
  ko: '한국어',
  id: 'Bahasa Indonesia',
}
export const copy = Object.fromEntries(Object.keys(locales).map((lang) => [lang, {}]))
function add(rows, languages = Object.keys(locales)) {
  for (const row of rows.trim().split('\n')) {
    const [key, ...values] = row.split('|')
    if (values.length !== languages.length || !values.every(Boolean)) throw Error(row)
    languages.forEach((lang, i) => {
      if (key in copy[lang]) throw Error('Duplicate translation: ' + lang + '/' + key)
      copy[lang][key] = values[i]
    })
  }
}
add(`
home|Home|首页|Utama|ホーム|홈|Beranda
work|Demos|示例|Demo|制作例|예시|Demo
services|Services|服务|Servis|サービス|서비스|Layanan
pricing|Pricing|价格|Harga|料金|가격|Harga
lab|Playground|实验室|Interaktif|体験ラボ|실험실|Eksperimen
studio|Studio|工作室|Studio|スタジオ|스튜디오|Studio
quote|Get a quote|获取报价|Minta sebut harga|見積もり|견적 받기|Minta penawaran
talk|Let’s talk|获取报价|Hubungi saya|お問い合わせ|문의하기|Hubungi saya
view|Explore demos|查看示例|Lihat demo|制作例を見る|예시 보기|Lihat demo
design|Web design|网站设计|Reka bentuk|デザインで|디자인으로|Desain yang
unfold|& SEO.|与 SEO|berlapis.|ひらく。|펼치다.|berkembang.
intro|I design and build websites, then improve how customers find them through search.|我为个人和企业设计、制作网站，也通过 SEO 帮助顾客在搜索时找到你的服务。|Saya mereka bentuk dan membina laman web serta membantu pelanggan menemui perniagaan anda melalui SEO.|ウェブサイトのデザインと制作から、検索で見つけてもらうための SEO まで対応します。|웹사이트 디자인과 제작부터 검색을 통한 고객 유입을 돕는 SEO까지 함께합니다.|Saya mendesain dan membangun situs web serta membantu pelanggan menemukan bisnis Anda melalui SEO.
homeTitle|Independent web design and development studio|网站设计、制作与 SEO 优化|Studio reka bentuk dan pembangunan web|ウェブデザインと開発スタジオ|독립 웹 디자인 및 개발 스튜디오|Studio desain dan pengembangan web
workTitle|Web & SEO demos|建站与 SEO 示例|Demo laman dan SEO|サイト制作とSEOの例|웹사이트와 SEO 예시|Contoh situs dan SEO
workIntro|Try an online store, a campaign page or a company site. Preview a search result, then get a quote for the services you need.|体验顾客怎样浏览官网、选购商品或报名活动，再看看你的网站在搜索结果中如何显示。选好服务，就能获取报价。|Terokai laman seni bina, cuba membeli-belah atau daftar untuk larian. Lihat juga contoh paparan laman anda dalam hasil carian.|建築事務所のサイトで写真を切り替えたり、商品を選んだり、ランニングの参加登録を試せます。検索結果の表示もプレビューできます。|건축 사무소의 사진을 넘기고 상품을 고르거나 러닝 참가 신청을 체험해 보세요. 검색 결과에 내 사이트가 어떻게 표시될지도 살펴볼 수 있어요.|Jelajahi rumah, coba keranjang belanja, atau daftar lari. Lihat juga contoh tampilan situs Anda di hasil pencarian.
all|All|全部|Semua|すべて|전체|Semua
allWork|Browse all demos|浏览全部示例|Semua demo|制作例一覧|전체 예시 보기|Semua demo
sites|Websites|网站设计|Laman web|ウェブサイト|웹사이트|Situs web
corporateSample|Switch between the exterior and interior of a house in this architecture studio demo.|切换外景与室内照片，看看建筑事务所如何在官网展示一栋住宅。|Beralih antara gambar luar dan dalam rumah di laman contoh studio seni bina ini.|建築事務所のサイト例で、家の外観と内観を切り替えてみましょう。|건축 사무소 사이트 예시에서 주택 외관과 실내 사진을 전환해 보세요.|Beralih antara foto luar dan dalam rumah di contoh situs studio arsitektur ini.
shopSample|Choose a finish and add headphones to the demo bag. Each colour has its own quantity.|选个颜色，把耳机放入模拟购物袋。每种颜色都能单独调整数量。|Pilih warna dan masukkan fon kepala ke dalam beg demo. Laraskan kuantiti setiap warna.|色を選んでヘッドホンをカートに追加。色ごとに数量を変更できます。|색상을 고르고 헤드폰을 체험용 장바구니에 담아 보세요. 색상별로 수량을 변경할 수 있어요.|Pilih warna dan masukkan headphone ke keranjang demo. Atur jumlah tiap warna.
landingSample|Pick a distance and try the sign-up. This demo won’t register you for a race.|选择跑步距离，体验活动报名。这里只做模拟，不会提交报名信息。|Pilih jarak dan cuba mendaftar. Demo ini tidak menghantar pendaftaran sebenar.|距離を選んで参加申し込みを体験できます。実際の登録は行われません。|거리를 선택하고 참가 신청을 체험해 보세요. 실제로 등록되지는 않아요.|Pilih jarak dan coba mendaftar. Demo ini tidak mengirim pendaftaran asli.
seoSample|Edit the page title and description to preview a search result. Search engines may show different text.|修改网页标题和简介，实时预览搜索结果。搜索引擎实际显示的内容可能不同。|Ubah tajuk dan keterangan untuk melihat pratonton hasil carian. Paparan sebenar mungkin berbeza.|ページのタイトルと説明を変更して検索結果をプレビューできます。実際の表示とは異なる場合があります。|페이지 제목과 설명을 바꿔 검색 결과를 미리 보세요. 실제 표시 내용은 다를 수 있어요.|Edit judul dan deskripsi untuk melihat pratinjau hasil pencarian. Tampilan sebenarnya bisa berbeda.
bag|Add to bag|加入购物袋|Masuk beg|カートに追加|장바구니에 담기|Tambah ke keranjang
tones|Red,Blue,Black|红色,蓝色,黑色|Merah,Biru,Hitam|レッド,ブルー,ブラック|레드,블루,블랙|Merah,Biru,Hitam
joinRun|Try signing up|模拟报名|Cuba daftar|申し込み体験|신청 체험|Coba daftar
signedUp|Demo complete|模拟报名成功|Demo selesai|体験完了|체험 완료|Demo selesai
description|Description|网页简介|Keterangan|説明文|설명|Deskripsi
pause|Pause|暂停|Jeda|一時停止|일시 정지|Jeda
play|Play|播放|Main|再生|재생|Putar
back|Previous|上一个|Sebelumnya|前へ|이전|Sebelumnya
next|Next|下一个|Seterusnya|次へ|다음|Berikutnya
close|Close|关闭|Tutup|閉じる|닫기|Tutup
menu|Menu|菜单|Menu|メニュー|메뉴|Menu
scroll|Scroll to explore|向下探索|Skrol ke bawah|スクロール|아래로 스크롤|Gulir ke bawah
top|Back to top|回到顶部|Kembali ke atas|トップへ|맨 위로|Ke atas
project|Start a project|开启项目|Mulakan projek|相談する|프로젝트 시작|Mulai proyek
contact|Let’s work together.|一起做点新东西。|Mari bekerjasama.|一緒につくろう。|함께 만들어요.|Mari bekerja sama.
servicesTitle|Web design & SEO|网站设计与 SEO|Servis saya|提供サービス|서비스 안내|Layanan saya
servicesIntro|Start with a landing page, portfolio, business site or online store. I design and build the site and offer ongoing SEO after launch.|推广活动可以从一个落地页开始，展示业务可以做企业官网，在线销售则适合电商网站。我负责设计和开发，也提供上线后的 SEO 优化。|Pilih halaman kempen, portfolio, laman perniagaan atau kedai dalam talian. Saya menyediakan reka bentuk, pembangunan dan SEO selepas pelancaran.|ランディングページやポートフォリオ、企業サイト、ECサイトの制作と公開後のSEOに対応します。|랜딩 페이지, 포트폴리오, 기업 사이트, 쇼핑몰을 디자인하고 제작합니다. 출시 후 SEO도 지원합니다.|Pilih halaman promosi, portofolio, situs bisnis atau toko online. Saya menangani desain, pengembangan dan SEO setelah peluncuran.
pricingTitle|Services & pricing|服务与价格|Servis dan harga|サービスと料金|서비스 및 가격|Layanan dan harga
pricingIntro|Compare one-time projects and monthly support. Prices are in USD. Request a custom estimate for unlisted rates.|先选网站类型，再按需增加页面、语言或功能。建站费和每月 SEO 费用分开计算，美元报价以外的金额仅供参考。|Bandingkan projek sekali bayar dan sokongan bulanan dalam USD. Minta anggaran jika harga tidak tertera.|単発制作と月額サポートを比較。通貨は米ドルです。未掲載の料金はご相談ください。|일회성 프로젝트와 월간 지원을 비교하세요. 모든 가격은 미국 달러이며 미정 항목은 문의해 주세요.|Bandingkan proyek sekali bayar dan dukungan bulanan dalam USD. Minta estimasi untuk harga yang belum tercantum.
labTitle|Playground|互动实验室|Ruang interaktif|体験ラボ|인터랙티브 랩|Ruang eksperimen
labIntro|Make a poster, plan a sprint or test a booking flow. These demos run in your browser without sending data.|给海报换个配色，移动看板上的任务，或走一遍预约流程。这里的操作只在你的浏览器里生效。|Cipta poster, susun tugas atau uji tempahan dalam pelayar tanpa menghantar data.|ポスター制作、タスク管理、予約フローをブラウザで体験。データは送信されません。|포스터 제작, 작업 관리, 예약을 브라우저에서 직접 체험하세요. 데이터는 전송되지 않습니다.|Buat poster, atur tugas, atau coba reservasi di browser tanpa mengirim data.
studioTitle|Inside KitaFold|关于 KitaFold|Tentang KitaFold|KitaFold について|KitaFold 소개|Mengenal KitaFold
studioIntro|I bring typography, interaction and code together. My process starts with the action a visitor needs to take, then works back to the simplest interface that gets them there.|我负责网站设计、开发和 SEO。开始画页面之前，我会先和你一起弄清楚，访客怎样找到你，又该如何联系你。|Saya menggabungkan tipografi, interaksi dan kod. Saya bermula dengan tujuan pelawat untuk membina antara muka yang ringkas.|文字、動き、コードを組み合わせ、訪問者の目的から逆算してシンプルな画面を設計します。|타이포그래피와 인터랙션, 코드를 결합합니다. 방문자의 목적에서 출발해 가장 단순한 화면을 설계합니다.|Saya memadukan tipografi, interaksi, dan kode. Dari tujuan pengunjung, saya merancang antarmuka sesederhana mungkin.
quoteTitle|Project estimate|项目报价|Anggaran projek|見積もり|프로젝트 견적|Estimasi proyek
quoteIntro|Choose a website type, add services and review your one-time and monthly costs before sending your enquiry.|先选网站类型，再按需添加页面、语言、功能或 SEO。一次性费用和月费会随选择更新。|Pilih servis dan kuantiti, semak anggaran USD dan sediakan mesej WhatsApp.|内容と数量を選び、米ドルでの概算を確認して WhatsApp で相談できます。|서비스와 수량을 선택해 USD 견적을 확인하고 WhatsApp 문의를 준비하세요.|Pilih layanan dan jumlah, periksa estimasi USD, dan siapkan pesan WhatsApp.
onRequest|On request|询价|Atas permintaan|要相談|별도 문의|Hubungi kami
once|One-time|单次|Sekali bayar|単発|일회성|Sekali bayar
monthly|Monthly|每月|Bulanan|月額|월간|Bulanan
add|Add|添加|Tambah|追加|추가|Tambah
remove|Remove|移除|Buang|削除|삭제|Hapus
estimate|Estimate|预估费用|Anggaran|概算|예상 금액|Estimasi
send|Open WhatsApp|打开 WhatsApp|Buka WhatsApp|WhatsApp を開く|WhatsApp 열기|Buka WhatsApp
chooser|No studio number set. Choose the recipient yourself in WhatsApp.|尚未设置工作室号码，请在 WhatsApp 自行选择收件人。|Nombor studio belum ditetapkan. Pilih penerima sendiri.|スタジオの番号は未設定です。送信先を選択してください。|번호 미설정. WhatsApp에서 수신자를 선택하세요.|Nomor studio belum diatur. Pilih penerima di WhatsApp.
copy|Copy brief|复制报价单|Salin butiran|内容をコピー|내용 복사|Salin ringkasan
copied|Copied|已复制|Disalin|コピー済み|복사됨|Disalin
reset|Reset|重置|Tetapkan semula|リセット|초기화|Atur ulang
note|Project details and timing|项目需求与时间|Butiran dan tempoh projek|ご要望と納期|프로젝트 내용과 일정|Detail dan waktu proyek
empty|Select a service to start.|请选择服务开始估算。|Pilih servis untuk mula.|サービスを選択してください。|서비스를 선택하세요.|Pilih layanan untuk memulai.
missing|Pending confirmation|待确认|Menunggu pengesahan|確認待ち|확인 대기|Menunggu konfirmasi
quantity|Quantity|数量|Kuantiti|数量|수량|Jumlah
unit|Unit|单位|Unit|単位|단위|Satuan
print|Print / PDF|打印报价单|Cetak / PDF|印刷 / PDF|인쇄 / PDF|Cetak / PDF
`)
add(`
web|Website design & development|网站设计与制作|Reka bentuk dan pembangunan web|ウェブサイト制作|웹 디자인 및 개발|Desain dan pengembangan web
webD|Responsive layouts, content structure, accessible components and launch support.|从网站结构、页面排版到开发上线，为手机和电脑分别调整浏览体验，让访客更容易看懂你的服务并发起询价。|Susun atur responsif, struktur kandungan, kebolehcapaian dan pelancaran.|レスポンシブ設計、情報構成、アクセシビリティと公開支援。|반응형 레이아웃, 콘텐츠 설계, 접근성 및 출시 지원.|Tata letak responsif, struktur konten, aksesibilitas, dan peluncuran.
brand|Brand identity|品牌视觉识别|Identiti jenama|ブランドデザイン|브랜드 아이덴티티|Identitas merek
brandD|Logo exploration, typography, color systems and brand guidelines.|从标志草图出发，确定字体、配色和使用规范，让网站和宣传物料保持一致。|Logo, tipografi, sistem warna dan panduan jenama.|ロゴ、書体、配色とブランドガイド。|로고, 서체, 색상 및 브랜드 가이드.|Eksplorasi logo, tipografi, warna, dan panduan merek.
app|Product & SaaS design|产品与 SaaS 设计|Reka bentuk produk dan SaaS|プロダクト・SaaS 設計|제품 및 SaaS 디자인|Desain produk dan SaaS
appD|User flows, interactive prototypes, dashboards and reusable interface libraries.|梳理用户从注册到完成任务的每一步，用交互原型验证流程，再整理后台界面和可复用组件。|Aliran pengguna, prototaip, papan pemuka dan pustaka komponen.|ユーザーフロー、試作品、ダッシュボードと UI ライブラリ。|사용자 흐름, 프로토타입, 대시보드, 컴포넌트.|Alur pengguna, prototipe, dasbor, dan pustaka komponen.
creative|Creative development|创意开发|Pembangunan kreatif|クリエイティブ開発|크리에이티브 개발|Pengembangan kreatif
creativeD|Real-time 3D, scroll choreography and interactions for touch and pointer.|将实时 3D 和滚动动画融入页面，让画面回应鼠标移动和手指滑动。|3D masa nyata, gerakan skrol dan interaksi sentuhan.|リアルタイム 3D、スクロール演出とタッチ操作。|실시간 3D, 스크롤 및 터치 인터랙션.|3D waktu nyata, animasi gulir, dan interaksi sentuh.
film|AI video production|AI 影片制作|Produksi video AI|AI 動画制作|AI 영상 제작|Produksi video AI
filmD|Storyboards, art direction, motion design and edits for different formats.|从分镜和画面风格开始，用 AI 辅助制作动态影像，再按投放平台剪辑不同版本。|Papan cerita, arahan seni, grafik gerak dan suntingan.|絵コンテ、アートディレクション、モーションと編集。|스토리보드, 아트 디렉션, 모션과 편집.|Papan cerita, arahan seni, animasi, dan penyuntingan.
shop|E-commerce|电商网站|E-dagang|EC サイト|온라인 쇼핑몰|Toko daring
shopD|Product discovery, catalog filters, shopping cart and checkout flows.|让顾客从分类筛选、查看商品到加入购物车和结账，顺畅地完成一次购买。|Carian produk, penapis, troli dan pembayaran.|商品検索、絞り込み、カートと購入手続き。|상품 검색, 필터, 장바구니 및 결제 흐름.|Pencarian, filter, keranjang, dan alur pembayaran.
seo|Ongoing SEO|SEO 搜索优化|SEO berterusan|継続 SEO 対策|지속적인 SEO 관리|SEO berkelanjutan
seoD|Technical audits, multilingual search intent, content recommendations and reporting.|了解顾客会用哪些词搜索你的服务，检查页面能否被收录，再优化标题、内容和站内链接，跟踪搜索表现。|Audit teknikal, carian pelbagai bahasa, cadangan kandungan dan laporan.|技術監査、多言語の検索意図分析、記事提案とレポート。|기술 진단, 다국어 검색 의도 분석, 콘텐츠 제안 및 보고.|Audit teknis, pencarian multibahasa, rekomendasi konten, dan laporan.
retainer|Design subscription|长期设计订阅|Langganan reka bentuk|月額デザイン|디자인 구독|Langganan desain
retainerD|A shared queue for new screens, campaign assets and design system updates.|把新页面、活动素材和组件更新放进同一份任务清单，按优先级持续交付。|Senarai tugas bersama untuk skrin, kempen dan sistem reka bentuk.|画面や広告素材、デザインシステムの更新をタスク一覧で管理。|화면, 캠페인 소재, 디자인 시스템 업데이트 요청을 함께 관리합니다.|Antrean bersama untuk layar baru, materi kampanye, dan pembaruan desain.
care|SaaS maintenance|SaaS 维护|Penyelenggaraan SaaS|SaaS 保守|SaaS 유지보수|Pemeliharaan SaaS
careD|Bug fixes, performance checks, small improvements and release support.|处理产品上线后的问题，跟踪性能变化，完成小功能更新并协助发布。|Pembaikan pepijat, semakan prestasi, penambahbaikan dan sokongan keluaran.|不具合修正、速度確認、機能改善とリリース支援。|버그 수정, 성능 점검, 개선 및 배포 지원.|Perbaikan bug, pemeriksaan performa, peningkatan, dan dukungan rilis.
tryIt|Try it|动手体验|Cuba|体験する|체험하기|Coba
kinetic|Kinetic studies|动态形态研究|Kajian kinetik|動きの研究|움직임 연구|Studi kinetik
kineticD|A moving sculpture built from 144 plates. Watch the edges form a continuous surface as each plate turns.|由 144 块薄片组成的动态雕塑。观察每片转动时，边缘如何连成连续曲面。|Arca bergerak dengan 144 kepingan. Perhatikan tepinya membentuk permukaan ketika berputar.|144 枚の板でつくる立体。回転に合わせて縁がひとつの面を描きます。|144개의 판이 회전하며 연속적인 표면을 만듭니다.|Patung bergerak dari 144 keping. Lihat tepinya menyatu saat berputar.
poster|Poster maker|海报设计器|Pembuat poster|ポスター制作|포스터 만들기|Pembuat poster
posterD|A flexible typographic identity. Change the headline and palette, then download your own vector poster.|灵活的文字视觉系统。调整标题与色彩，下载自己的矢量海报。|Tukar tajuk dan warna, kemudian muat turun poster vektor anda.|見出しと配色を変えて、ベクターポスターをダウンロード。|제목과 색상을 바꾸고 벡터 포스터를 다운로드하세요.|Ubah judul dan warna, lalu unduh poster vektor Anda.
planner|Sprint planner|任务看板|Papan tugas|タスク管理|작업 보드|Papan tugas
plannerD|A compact SaaS workspace. Add a task and move it through three stages to update progress.|网页看板练习。创建任务，在三个阶段之间移动并查看实时进度。|Tambah tugas dan gerakkan melalui tiga peringkat untuk mengemas kini kemajuan.|タスクを追加し、3 段階のステータスで進捗を確認します。|작업을 추가하고 세 단계를 옮기며 진행 상황을 확인하세요.|Buat tugas dan pindahkan di antara tiga tahap untuk memperbarui progres.
book|Booking flow|在线预约|Tempahan|予約体験|예약 체험|Reservasi
bookD|Pick a local date and time, then try changing or cancelling your demo appointment.|选择本地日期和时间，体验改期和取消模拟预约。|Pilih tarikh dan masa tempatan. Cuba tukar atau batalkan tempahan demo.|現地日時を選び、デモ予約の変更やキャンセルを体験。|현지 날짜와 시간을 선택하고 데모 예약을 변경하거나 취소하세요.|Pilih tanggal dan waktu setempat, lalu ubah atau batalkan reservasi demo.
headline|Headline|标题|Tajuk|見出し|제목|Judul
download|Download SVG|下载 SVG|Muat turun SVG|SVG 保存|SVG 다운로드|Unduh SVG
color|Color|颜色|Warna|色|색상|Warna
task|Task|任务|Tugas|タスク|작업|Tugas
todo|To do|待办|Belum mula|未着手|할 일|Belum mulai
doing|In progress|进行中|Sedang dibuat|進行中|진행 중|Dikerjakan
done|Done|完成|Siap|完了|완료|Selesai
date|Date|日期|Tarikh|日付|날짜|Tanggal
time|Time|时间|Masa|時間|시간|Waktu
confirm|Confirm demo|确认演示预约|Sahkan demo|デモ予約確定|데모 예약 확정|Konfirmasi demo
cancel|Cancel|取消|Batal|キャンセル|취소|Batal
change|Reschedule|改期|Tukar masa|日時変更|일정 변경|Ubah jadwal
booked|Demo booked|模拟预约成功|Demo ditempah|デモ予約完了|데모 예약 완료|Demo dipesan
journal|Studio notes|工作室笔记|Nota studio|制作ノート|작업 노트|Catatan studio
loop|Designing a seamless loop|无缝循环的秘密|Gerakan tanpa putus|ループの設計|자연스러운 루프|Gerakan tanpa jeda
loopD|In Kinetic Studies, each plate turns 180° in 7.5 seconds. The trick is symmetry. Frame 180 already matches frame zero, so the film ends on 179 to keep the motion smooth.|动态形态研究中，每片在 7.5 秒内转动 180°。对称结构让第 180 帧与首帧相同，故视频停在第 179 帧，循环更流畅。|Setiap kepingan berpusing 180° dalam 7.5 saat. Bingkai 180 sama dengan awal, jadi animasi berakhir pada 179.|各板は 7.5 秒で半回転。対称なので 180 コマ目は最初と同じです。179 で終えると滑らかに繋がります。|각 판은 7.5초에 180도 회전합니다. 180번째 프레임이 처음과 같아 179에서 끊으면 매끄럽게 이어집니다.|Setiap keping berputar 180° dalam 7,5 detik. Bingkai 180 sama dengan awal, jadi animasi berakhir pada 179.
neon|Using neon on screen|如何使用荧光绿|Neon pada skrin|蛍光色の使い方|네온 컬러 활용|Neon di layar
neonD|Neon green is hard to read on white. Put black text on a green surface and check the result in grayscale. The action should stay easy to find.|荧光绿文字在白底上难以阅读。将黑字放在绿底上，用灰阶检查操作入口是否依然清晰。|Teks hijau neon sukar dibaca pada putih. Gunakan teks hitam di atas hijau dan semak dalam skala kelabu.|白地に蛍光色の文字は読みにくいため、緑地に黒文字を置き、グレー表示で視認性を確認します。|흰 바탕에 네온 글자는 읽기 어렵습니다. 녹색 위에 검은 글씨를 놓고 흑백으로 확인하세요.|Hijau neon sulit dibaca di atas putih. Gunakan teks hitam di atas hijau dan periksa dalam skala abu-abu.
refs|Visual references · Cuberto|视觉参考 · Cuberto|Rujukan visual · Cuberto|参考作品 · Cuberto|디자인 참고 · Cuberto|Referensi visual · Cuberto
`)

function include(names, rows) {
  const languages = Object.keys(names)
  Object.assign(locales, names)
  for (const lang of languages) copy[lang] = {}
  add(rows, languages)
  for (const lang of languages) {
    for (const key of Object.keys(copy.en)) {
      if (!copy[lang][key]) throw Error('Missing translation: ' + lang + '/' + key)
    }
  }
}
include({ 'zh-HK': '繁體中文（香港）', 'zh-TW': '繁體中文（台灣）' }, traditional)
include({ vi: 'Tiếng Việt', th: 'ภาษาไทย', km: 'ភាសាខ្មែរ' }, southeastAsia)
include({ es: 'Español', fr: 'Français', de: 'Deutsch', 'pt-BR': 'Português (Brasil)' }, international)
