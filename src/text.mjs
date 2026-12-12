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
work|Work|作品|Portfolio|作品|작업|Karya
services|Services|服务|Servis|サービス|서비스|Layanan
pricing|Pricing|价格|Harga|料金|가격|Harga
lab|Playground|实验室|Interaktif|体験ラボ|실험실|Eksperimen
studio|Studio|工作室|Studio|スタジオ|스튜디오|Studio
quote|Get a quote|获取报价|Minta sebut harga|見積もり|견적 받기|Minta penawaran
talk|Let’s talk|联系我|Hubungi saya|お問い合わせ|문의하기|Hubungi saya
view|View work|查看作品|Lihat karya|作品を見る|작업 보기|Lihat karya
design|Design that|创意设计|Reka bentuk|デザインで|디자인으로|Desain yang
unfold|unfolds.|层层展开。|berlapis.|ひらく。|펼치다.|berkembang.
intro|An independent digital studio crafting distinct brands, websites and digital products.|独立数字设计工作室，专注品牌形象、网站设计与数字产品开发。|Studio digital bebas yang mencipta identiti jenama, laman web dan produk digital.|ブランド、ウェブサイト、デジタルプロダクトを手がける独立系デザインスタジオ。|브랜드, 웹사이트와 디지털 제품을 만드는 독립 디자인 스튜디오입니다.|Studio digital independen untuk identitas merek, situs web, dan produk digital.
homeTitle|Independent web design and development studio|独立网站设计与开发工作室|Studio reka bentuk dan pembangunan web|ウェブデザインと開発スタジオ|독립 웹 디자인 및 개발 스튜디오|Studio desain dan pengembangan web
workTitle|Selected work|精选作品|Karya terpilih|制作実績|주요 작업|Karya pilihan
workIntro|Personal explorations in motion, visual identity and product design. Open a study to try it yourself.|个人动态设计、视觉识别及产品设计实验。打开作品，亲自体验交互。|Eksperimen peribadi dalam gerakan, identiti visual dan produk. Buka untuk mencuba.|モーション、ビジュアル、プロダクトの自主制作。各作品を開いて体験できます。|모션과 아이덴티티, 제품 디자인 개인 프로젝트입니다. 열어서 직접 체험하세요.|Eksplorasi pribadi dalam gerak, identitas visual, dan produk. Buka untuk mencoba.
all|All|全部|Semua|すべて|전체|Semua
allWork|All work|所有作品|Semua karya|作品一覧|모든 작업|Semua karya
motion|Motion|动态设计|Gerakan|モーション|모션|Gerak
identity|Branding|品牌识别|Penjenamaan|ブランディング|브랜딩|Identitas
product|Digital product|数字产品|Produk digital|プロダクト|디지털 제품|Produk digital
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
servicesTitle|What I do|服务项目|Servis saya|提供サービス|서비스 안내|Layanan saya
servicesIntro|Choose a single deliverable or combine design, development and ongoing support in one brief.|选择单项服务，或将设计、开发和持续支持组合成一份项目需求。|Pilih satu servis atau gabungkan reka bentuk, pembangunan dan sokongan berterusan.|単体の制作からデザイン、開発、継続サポートまで自由に組み合わせられます。|디자인, 개발과 지속적인 지원을 단독 또는 통합해서 의뢰하세요.|Pilih satu layanan atau gabungkan desain, pengembangan, dan dukungan berkelanjutan.
pricingTitle|Services & pricing|服务与价格|Servis dan harga|サービスと料金|서비스 및 가격|Layanan dan harga
pricingIntro|Compare one-time projects and monthly support. Prices are in USD. Request a custom estimate for unlisted rates.|对比单次项目和月度支持。统一以美元计价，未标价项目请询价。|Bandingkan projek sekali bayar dan sokongan bulanan dalam USD. Minta anggaran jika harga tidak tertera.|単発制作と月額サポートを比較。通貨は米ドルです。未掲載の料金はご相談ください。|일회성 프로젝트와 월간 지원을 비교하세요. 모든 가격은 미국 달러이며 미정 항목은 문의해 주세요.|Bandingkan proyek sekali bayar dan dukungan bulanan dalam USD. Minta estimasi untuk harga yang belum tercantum.
labTitle|Playground|互动实验室|Ruang interaktif|体験ラボ|인터랙티브 랩|Ruang eksperimen
labIntro|Make a poster, plan a sprint or test a booking flow. These demos run in your browser without sending data.|设计海报、规划任务或体验预约流程。演示都在浏览器里运行，不会发送数据。|Cipta poster, susun tugas atau uji tempahan dalam pelayar tanpa menghantar data.|ポスター制作、タスク管理、予約フローをブラウザで体験。データは送信されません。|포스터 제작, 작업 관리, 예약을 브라우저에서 직접 체험하세요. 데이터는 전송되지 않습니다.|Buat poster, atur tugas, atau coba reservasi di browser tanpa mengirim data.
studioTitle|Inside KitaFold|关于 KitaFold|Tentang KitaFold|KitaFold について|KitaFold 소개|Mengenal KitaFold
studioIntro|I bring typography, interaction and code together. My process starts with the action a visitor needs to take, then works back to the simplest interface that gets them there.|我将排版、交互和编程结合起来。从访客要完成的动作出发，反推最简洁的操作路径。|Saya menggabungkan tipografi, interaksi dan kod. Saya bermula dengan tujuan pelawat untuk membina antara muka yang ringkas.|文字、動き、コードを組み合わせ、訪問者の目的から逆算してシンプルな画面を設計します。|타이포그래피와 인터랙션, 코드를 결합합니다. 방문자의 목적에서 출발해 가장 단순한 화면을 설계합니다.|Saya memadukan tipografi, interaksi, dan kode. Dari tujuan pengunjung, saya merancang antarmuka sesederhana mungkin.
quoteTitle|Project estimate|项目报价|Anggaran projek|見積もり|프로젝트 견적|Estimasi proyek
quoteIntro|Choose services and quantities. Review your USD estimate and prepare a WhatsApp inquiry.|选择服务与数量，查看美元估算，生成 WhatsApp 询价消息。|Pilih servis dan kuantiti, semak anggaran USD dan sediakan mesej WhatsApp.|内容と数量を選び、米ドルでの概算を確認して WhatsApp で相談できます。|서비스와 수량을 선택해 USD 견적을 확인하고 WhatsApp 문의를 준비하세요.|Pilih layanan dan jumlah, periksa estimasi USD, dan siapkan pesan WhatsApp.
onRequest|On request|询价|Atas permintaan|要相談|별도 문의|Hubungi kami
once|One-time|单次|Sekali bayar|単発|일회성|Sekali bayar
monthly|Monthly|每月|Bulanan|月額|월간|Bulanan
add|Add|添加|Tambah|追加|추가|Tambah
remove|Remove|移除|Buang|削除|삭제|Hapus
estimate|Estimate|预估费用|Anggaran|概算|예상 금액|Estimasi
send|Open WhatsApp|打开 WhatsApp|Buka WhatsApp|WhatsApp を開く|WhatsApp 열기|Buka WhatsApp
chooser|No studio number set. Choose the recipient yourself in WhatsApp.|尚未设置工作室号码，请在 WhatsApp 自行选择收件人。|Nombor studio belum ditetapkan. Pilih penerima sendiri.|スタジオの番号は未設定です。送信先を選択してください。|번호 미설정. WhatsApp에서 수신자를 선택하세요.|Nomor studio belum diatur. Pilih penerima di WhatsApp.
copy|Copy brief|复制询价单|Salin butiran|内容をコピー|내용 복사|Salin ringkasan
copied|Copied|已复制|Disalin|コピー済み|복사됨|Disalin
reset|Reset|重置|Tetapkan semula|リセット|초기화|Atur ulang
note|Project details and timing|项目需求与时间|Butiran dan tempoh projek|ご要望と納期|프로젝트 내용과 일정|Detail dan waktu proyek
empty|Select a service to start.|请选择服务开始估算。|Pilih servis untuk mula.|サービスを選択してください。|서비스를 선택하세요.|Pilih layanan untuk memulai.
missing|Pending confirmation|待确认|Menunggu pengesahan|確認待ち|확인 대기|Menunggu konfirmasi
rate|MYR conversion|马币换算|Penukaran MYR|MYR 換算|MYR 환산|Konversi MYR
quantity|Quantity|数量|Kuantiti|数量|수량|Jumlah
unit|Unit|单位|Unit|単位|단위|Satuan
print|Print / PDF|打印 / PDF|Cetak / PDF|印刷 / PDF|인쇄 / PDF|Cetak / PDF
`)
add(`
web|Website design & development|网站设计与开发|Reka bentuk dan pembangunan web|ウェブサイト制作|웹 디자인 및 개발|Desain dan pengembangan web
webD|Responsive layouts, content structure, accessible components and launch support.|响应式排版、内容架构、无障碍组件与上线支持。|Susun atur responsif, struktur kandungan, kebolehcapaian dan pelancaran.|レスポンシブ設計、情報構成、アクセシビリティと公開支援。|반응형 레이아웃, 콘텐츠 설계, 접근성 및 출시 지원.|Tata letak responsif, struktur konten, aksesibilitas, dan peluncuran.
brand|Brand identity|品牌视觉识别|Identiti jenama|ブランドデザイン|브랜드 아이덴티티|Identitas merek
brandD|Logo exploration, typography, color systems and brand guidelines.|标志探索、字体搭配、色彩系统与使用规范。|Logo, tipografi, sistem warna dan panduan jenama.|ロゴ、書体、配色とブランドガイド。|로고, 서체, 색상 및 브랜드 가이드.|Eksplorasi logo, tipografi, warna, dan panduan merek.
app|Product & SaaS design|产品与 SaaS 设计|Reka bentuk produk dan SaaS|プロダクト・SaaS 設計|제품 및 SaaS 디자인|Desain produk dan SaaS
appD|User flows, interactive prototypes, dashboards and reusable interface libraries.|用户流程、交互原型、管理面板与组件库。|Aliran pengguna, prototaip, papan pemuka dan pustaka komponen.|ユーザーフロー、試作品、ダッシュボードと UI ライブラリ。|사용자 흐름, 프로토타입, 대시보드, 컴포넌트.|Alur pengguna, prototipe, dasbor, dan pustaka komponen.
creative|Creative development|创意开发|Pembangunan kreatif|クリエイティブ開発|크리에이티브 개발|Pengembangan kreatif
creativeD|Real-time 3D, scroll choreography and interactions for touch and pointer.|实时 3D、滚动编排、触摸及指针交互。|3D masa nyata, gerakan skrol dan interaksi sentuhan.|リアルタイム 3D、スクロール演出とタッチ操作。|실시간 3D, 스크롤 및 터치 인터랙션.|3D waktu nyata, animasi gulir, dan interaksi sentuh.
film|AI video production|AI 影片制作|Produksi video AI|AI 動画制作|AI 영상 제작|Produksi video AI
filmD|Storyboards, art direction, motion design and edits for different formats.|分镜脚本、美术指导、动态设计与多格式剪辑。|Papan cerita, arahan seni, grafik gerak dan suntingan.|絵コンテ、アートディレクション、モーションと編集。|스토리보드, 아트 디렉션, 모션과 편집.|Papan cerita, arahan seni, animasi, dan penyuntingan.
shop|E-commerce|电商网站|E-dagang|EC サイト|온라인 쇼핑몰|Toko daring
shopD|Product discovery, catalog filters, shopping cart and checkout flows.|商品发现、目录筛选、购物车及结账流程。|Carian produk, penapis, troli dan pembayaran.|商品検索、絞り込み、カートと購入手続き。|상품 검색, 필터, 장바구니 및 결제 흐름.|Pencarian, filter, keranjang, dan alur pembayaran.
seo|Ongoing SEO|持续 SEO 优化|SEO berterusan|継続 SEO 対策|지속적인 SEO 관리|SEO berkelanjutan
seoD|Technical audits, multilingual search intent, content recommendations and reporting.|技术审查、多语种搜索意图分析、内容建议及报告。|Audit teknikal, carian pelbagai bahasa, cadangan kandungan dan laporan.|技術監査、多言語の検索意図分析、記事提案とレポート。|기술 진단, 다국어 검색 의도 분석, 콘텐츠 제안 및 보고.|Audit teknis, pencarian multibahasa, rekomendasi konten, dan laporan.
retainer|Design subscription|长期设计订阅|Langganan reka bentuk|月額デザイン|디자인 구독|Langganan desain
retainerD|A shared queue for new screens, campaign assets and design system updates.|通过共享任务清单管理新界面、营销素材和设计系统更新。|Senarai tugas bersama untuk skrin, kempen dan sistem reka bentuk.|画面や広告素材、デザインシステムの更新をタスク一覧で管理。|화면, 캠페인 소재, 디자인 시스템 업데이트 요청을 함께 관리합니다.|Antrean bersama untuk layar baru, materi kampanye, dan pembaruan desain.
care|SaaS maintenance|SaaS 维护|Penyelenggaraan SaaS|SaaS 保守|SaaS 유지보수|Pemeliharaan SaaS
careD|Bug fixes, performance checks, small improvements and release support.|缺陷修复、性能检查、小型迭代与发布支持。|Pembaikan pepijat, semakan prestasi, penambahbaikan dan sokongan keluaran.|不具合修正、速度確認、機能改善とリリース支援。|버그 수정, 성능 점검, 개선 및 배포 지원.|Perbaikan bug, pemeriksaan performa, peningkatan, dan dukungan rilis.
tryIt|Try it|动手体验|Cuba|体験する|체험하기|Coba
kinetic|Kinetic studies|动态形态研究|Kajian kinetik|動きの研究|움직임 연구|Studi kinetik
kineticD|A moving sculpture built from 144 plates. Watch the edges form a continuous surface as each plate turns.|由 144 块薄片组成的动态雕塑。观察每片转动时，边缘如何连成连续曲面。|Arca bergerak dengan 144 kepingan. Perhatikan tepinya membentuk permukaan ketika berputar.|144 枚の板でつくる立体。回転に合わせて縁がひとつの面を描きます。|144개의 판이 회전하며 연속적인 표면을 만듭니다.|Patung bergerak dari 144 keping. Lihat tepinya menyatu saat berputar.
poster|Poster maker|海报设计器|Pembuat poster|ポスター制作|포스터 만들기|Pembuat poster
posterD|A flexible typographic identity. Change the headline and palette, then download your own vector poster.|灵活的文字视觉系统。调整标题与色彩，下载自己的矢量海报。|Tukar tajuk dan warna, kemudian muat turun poster vektor anda.|見出しと配色を変えて、ベクターポスターをダウンロード。|제목과 색상을 바꾸고 벡터 포스터를 다운로드하세요.|Ubah judul dan warna, lalu unduh poster vektor Anda.
planner|Sprint planner|任务看板|Papan tugas|タスク管理|작업 보드|Papan tugas
plannerD|A compact SaaS workspace. Add a task and move it through three stages to update progress.|轻量 SaaS 工作台。创建任务，在三个阶段之间移动并查看实时进度。|Tambah tugas dan gerakkan melalui tiga peringkat untuk mengemas kini kemajuan.|タスクを追加し、3 段階のステータスで進捗を確認します。|작업을 추가하고 세 단계를 옮기며 진행 상황을 확인하세요.|Buat tugas dan pindahkan di antara tiga tahap untuk memperbarui progres.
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
