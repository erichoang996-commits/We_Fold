// Titles, introductions and form prompts are bundled for the active locale only.
export const connectRoutes = ['partners', 'join', 'referral', 'consultation', 'meeting']
const translations = {}
function add(lang, block) {
  const [titles, ...rows] = block.trim().split('\n')
  const names = titles.split('|')
  const extra = rows.pop().split('|')
  if (names.length !== 5 || rows.length !== 5 || extra.length !== 9) throw Error(lang)
  const [portfolio, permission, sent, future, code, invite, copyLink, details, review] = extra
  const words = { portfolio, permission, sent, future, code, invite, copyLink, details, review }
  connectRoutes.forEach((key, i) => {
    const [intro, prompt] = rows[i].split('|')
    if (!intro || !prompt) throw Error(lang + '/' + key)
    words[key] = { title: names[i], intro, prompt }
  })
  translations[lang] = words
}
export const connectCopy = lang => translations[lang === 'zh-TW' ? 'zh-Hant' : lang]

add('en', `
Become a partner|Join KitaFold|Refer a business|Free website consultation|Request a meeting
You introduce businesses that need a website. I handle design, development and delivery. We agree on commission in writing before the first introduction.|Which businesses do you work with? How would you introduce KitaFold?
I work with independent designers and developers on individual projects. We agree on scope, fees and availability before each project.|What did you build in the example below? When are you available?
Know a business that needs a better website? Register your own details only. Share your link after we agree on the referral terms so the client can contact me directly.|Which industry are you referring? Please leave out the client’s personal details.
Tell me where customers get stuck. I’ll suggest a first step for your website, search visibility or enquiries. The initial conversation is free.|What do you sell? What would you like visitors to do? Include your website if you have one.
Choose a future time in your device’s time zone. I’ll confirm the time and send the meeting link separately. Your request does not reserve a slot.|What would you like to discuss on the call?
Portfolio URL|I agree to share these details with Eric via {provider} for a reply.|Request submitted. Eric will confirm the next steps separately.|Choose a valid future time.|Referral code|Personal referral link|Copy link|Details|Review details
`)
add('zh-Hans', `
成为销售伙伴|自由职业者合作|推荐客户|免费网站咨询|预约线上会议
你负责介绍有建站需求的商家，我负责设计、开发和交付。首次介绍前，我们会书面确认佣金和结算条件。|你熟悉哪些行业？打算如何向商家介绍 KitaFold？
我按项目与独立设计师、开发者合作。每次开工前，双方先确认工作范围、费用和时间。|在下方作品中，你负责了哪些部分？什么时候可以接项目？
身边有商家想改善网站？只需登记你自己的资料。双方确认推荐条件后，把专属链接发给对方，让客户主动联系我。|你想介绍哪个行业的商家？请勿填写对方的个人资料。
告诉我顾客在哪一步离开，我会建议你先改善哪个页面、如何让更多人搜到你，或如何让顾客更方便询价。首次咨询免费。|你提供什么服务？希望访客看完后做什么？已有网站可附上网址。
按设备所在时区选择希望开会的时间。我会另行确认时间并发会议链接。提交申请后，请等我回复再安排行程。|这次想讨论什么？可以附上网站或项目资料。
作品链接|我同意通过 {provider} 将以上资料交给 Eric，以便他回复。|申请已提交，Eric 会另行联系你确认下一步。|请选择有效的未来时间。|推荐码|专属推荐链接|复制链接|详细说明|核对资料
`)
add('zh-Hant', `
成為銷售夥伴|自由工作者合作|推薦客戶|免費網站諮詢|預約線上會議
你介紹有建站需求的商家，我負責設計、開發及交付。首次介紹前，雙方會書面確認佣金與結算條件。|你熟悉哪些行業？打算如何介紹 KitaFold？
我按專案與獨立設計師、開發者合作。開始前先確認工作範圍、費用及時程。|你負責了下方作品的哪些部分？何時可以接案？
認識想改善網站的商家嗎？只需登記你自己的資料。雙方確認推薦條件後，把專屬連結發給對方，讓客戶主動聯絡我。|你想介紹哪個行業的商家？請勿填寫對方的個人資料。
告訴我顧客在哪一步離開，我會建議如何改善網站、搜尋曝光或詢價流程。首次諮詢免費。|你提供什麼服務？希望訪客採取什麼行動？可附上網址。
按裝置所在時區選擇開會時間。我會另行確認時間並傳送會議連結。提交申請後，請等待確認。|想討論什麼？可附上網站或專案資料。
作品連結|我同意透過 {provider} 將以上資料交給 Eric 以便回覆。|申請已提交，Eric 會另行聯絡你確認下一步。|請選擇有效的未來時間。|推薦碼|專屬推薦連結|複製連結|詳細說明|核對資料
`)
add('ms', `
Rakan jualan|Sertai KitaFold|Rujuk perniagaan|Konsultasi web percuma|Mohon pertemuan
Anda perkenalkan perniagaan yang memerlukan laman web. Saya urus reka bentuk, pembangunan dan penyerahan. Komisen dipersetujui secara bertulis sebelum rujukan pertama.|Apakah sektor pelanggan anda dan bagaimana anda akan memperkenalkan KitaFold?
Saya bekerjasama dengan pereka dan pembangun bebas mengikut projek. Skop, bayaran dan jadual dipersetujui sebelum bermula.|Apakah sumbangan anda dalam contoh di bawah? Bila anda boleh mula?
Daftarkan maklumat anda sahaja. Selepas syarat dipersetujui, kongsi pautan anda supaya pelanggan boleh menghubungi saya sendiri.|Apakah sektor perniagaan tersebut? Jangan sertakan data peribadi pelanggan.
Ceritakan masalah pelanggan anda. Saya akan cadangkan langkah pertama untuk menambah baik laman, carian atau pertanyaan. Sesi pertama percuma.|Apa yang anda jual? Apa yang anda mahu pelawat lakukan? Sertakan pautan jika ada.
Pilih masa mengikut zon waktu peranti anda. Saya akan sahkan masa dan hantar pautan secara berasingan. Permohonan ini belum menempah slot.|Apa yang ingin anda bincangkan?
Pautan portfolio|Saya bersetuju berkongsi maklumat ini dengan Eric melalui {provider} untuk mendapat balasan.|Permohonan dihantar. Eric akan menghubungi anda untuk pengesahan.|Pilih masa akan datang yang sah.|Kod rujukan|Pautan rujukan anda|Salin pautan|Butiran|Semak maklumat
`)
add('vi', `
Đối tác kinh doanh|Cộng tác với KitaFold|Giới thiệu khách hàng|Tư vấn web miễn phí|Đề nghị lịch hẹn
Bạn giới thiệu doanh nghiệp cần website. Tôi thiết kế, lập trình và bàn giao. Hai bên thống nhất hoa hồng bằng văn bản trước lần giới thiệu đầu tiên.|Bạn làm việc với ngành nào và sẽ giới thiệu KitaFold ra sao?
Tôi hợp tác với nhà thiết kế và lập trình viên tự do theo dự án. Phạm vi, chi phí và lịch làm việc được thống nhất trước.|Bạn phụ trách phần nào trong sản phẩm bên dưới? Khi nào bạn sẵn sàng?
Chỉ đăng ký thông tin của bạn. Sau khi thống nhất điều kiện, chia sẻ liên kết để khách hàng tự liên hệ với tôi.|Doanh nghiệp thuộc lĩnh vực nào? Không ghi thông tin cá nhân của khách.
Hãy nói về khó khăn của khách hàng. Tôi sẽ gợi ý cách cải thiện website, tìm kiếm hoặc lượt liên hệ. Buổi tư vấn đầu tiên miễn phí.|Bạn bán gì? Bạn muốn khách truy cập làm gì? Có thể gửi đường dẫn website.
Chọn thời gian theo múi giờ thiết bị. Tôi sẽ xác nhận và gửi liên kết họp riêng. Yêu cầu này chưa giữ chỗ.|Bạn muốn trao đổi điều gì?
Liên kết hồ sơ năng lực|Tôi đồng ý gửi thông tin này cho Eric qua {provider} để nhận phản hồi.|Đã gửi yêu cầu. Eric sẽ liên hệ để xác nhận.|Chọn thời gian hợp lệ trong tương lai.|Mã giới thiệu|Liên kết giới thiệu của bạn|Sao chép liên kết|Chi tiết|Kiểm tra thông tin
`)
add('th', `
ร่วมเป็นพันธมิตรฝ่ายขาย|ร่วมงานกับ KitaFold|แนะนำลูกค้า|ปรึกษาเรื่องเว็บไซต์ฟรี|ขอนัดประชุม
คุณแนะนำธุรกิจที่ต้องการเว็บไซต์ ผมดูแลการออกแบบ พัฒนา และส่งมอบ เราจะตกลงค่าคอมมิชชันเป็นลายลักษณ์อักษรก่อนแนะนำลูกค้ารายแรก|คุณทำงานกับธุรกิจใดและจะแนะนำ KitaFold อย่างไร
ผมร่วมงานกับนักออกแบบและนักพัฒนาอิสระเป็นรายโครงการ โดยตกลงขอบเขต ค่าตอบแทน และเวลาก่อนเริ่มงาน|คุณรับผิดชอบส่วนใดในตัวอย่างด้านล่าง และพร้อมเริ่มเมื่อใด
กรอกเฉพาะข้อมูลของคุณ เมื่อตกลงเงื่อนไขแล้วให้แชร์ลิงก์เพื่อให้ลูกค้าติดต่อผมเอง|ธุรกิจอยู่ในอุตสาหกรรมใด โปรดอย่าระบุข้อมูลส่วนตัวของลูกค้า
บอกผมว่าลูกค้าติดขัดที่จุดไหน ผมจะแนะนำวิธีปรับเว็บไซต์ เพิ่มการมองเห็น หรือช่วยให้ติดต่อได้ง่ายขึ้น ปรึกษาครั้งแรกฟรี|คุณขายอะไร อยากให้ผู้เข้าชมทำอะไร แนบเว็บไซต์ได้หากมี
เลือกเวลาตามเขตเวลาของอุปกรณ์ ผมจะยืนยันเวลาและส่งลิงก์ประชุมแยกต่างหาก การส่งคำขอยังไม่ใช่การจอง|คุณอยากคุยเรื่องอะไร
ลิงก์ผลงาน|ฉันยินยอมให้ส่งข้อมูลนี้ถึง Eric ผ่าน {provider} เพื่อรับการตอบกลับ|ส่งคำขอแล้ว Eric จะติดต่อกลับเพื่อยืนยัน|โปรดเลือกเวลาในอนาคตที่ถูกต้อง|รหัสแนะนำ|ลิงก์แนะนำของคุณ|คัดลอกลิงก์|รายละเอียด|ตรวจสอบข้อมูล
`)
add('km', `
ដៃគូលក់|ចូលរួមជាមួយ KitaFold|ណែនាំអតិថិជន|ប្រឹក្សាគេហទំព័រឥតគិតថ្លៃ|ស្នើសុំការប្រជុំ
អ្នកណែនាំអាជីវកម្មដែលត្រូវការគេហទំព័រ។ ខ្ញុំរចនា អភិវឌ្ឍ និងប្រគល់ការងារ។ យើងព្រមព្រៀងកម្រៃជាលាយលក្ខណ៍អក្សរមុនការណែនាំដំបូង។|តើអ្នកធ្វើការក្នុងវិស័យណា ហើយនឹងណែនាំ KitaFold ដូចម្តេច?
ខ្ញុំសហការជាមួយអ្នករចនា និងអ្នកអភិវឌ្ឍឯករាជ្យតាមគម្រោង។ យើងព្រមព្រៀងលើការងារ ថ្លៃ និងពេលវេលាមុនចាប់ផ្តើម។|តើអ្នកបានធ្វើផ្នែកណានៃគំរូខាងក្រោម ហើយអាចចាប់ផ្តើមពេលណា?
ចុះឈ្មោះតែព័ត៌មានរបស់អ្នក។ ក្រោយពេលព្រមព្រៀងលក្ខខណ្ឌ សូមផ្ញើតំណឱ្យអតិថិជនទាក់ទងខ្ញុំដោយផ្ទាល់។|តើអាជីវកម្មនេះនៅក្នុងវិស័យណា? កុំបញ្ចូលទិន្នន័យផ្ទាល់ខ្លួនរបស់អតិថិជន។
ប្រាប់ខ្ញុំអំពីបញ្ហារបស់អតិថិជន។ ខ្ញុំនឹងណែនាំវិធីកែលម្អគេហទំព័រ ការស្វែងរក ឬការសាកសួរ។ ការប្រឹក្សាដំបូងឥតគិតថ្លៃ។|តើអ្នកលក់អ្វី ហើយចង់ឱ្យអ្នកចូលមើលធ្វើអ្វី? អាចផ្ញើតំណគេហទំព័រ។
ជ្រើសម៉ោងតាមតំបន់ពេលវេលាឧបករណ៍។ ខ្ញុំនឹងបញ្ជាក់ម៉ោង និងផ្ញើតំណប្រជុំពេលក្រោយ។ សំណើនេះមិនទាន់ជាការកក់ទេ។|តើអ្នកចង់ពិភាក្សាអំពីអ្វី?
តំណស្នាដៃ|ខ្ញុំយល់ព្រមផ្ញើព័ត៌មានទៅ Eric តាម {provider} ដើម្បីទទួលចម្លើយ។|បានផ្ញើសំណើ។ Eric នឹងទាក់ទងដើម្បីបញ្ជាក់។|ជ្រើសពេលត្រឹមត្រូវនាពេលខាងមុខ។|កូដណែនាំ|តំណណែនាំរបស់អ្នក|ចម្លងតំណ|ព័ត៌មានលម្អិត|ពិនិត្យព័ត៌មាន
`)
add('ja', `
営業パートナー|制作パートナー募集|お客様のご紹介|無料サイト相談|オンライン面談の申込
サイト制作を必要とする企業をご紹介ください。設計から納品まで私が担当し、初回紹介の前に手数料を書面で取り決めます。|どの業種とつながりがありますか？KitaFold をどう紹介しますか？
フリーランスのデザイナーや開発者と案件ごとに協力しています。着手前に作業範囲、料金、日程を合意します。|以下の作品の担当範囲と稼働可能な時期を教えてください。
ご自身の情報のみ登録してください。条件合意後に専用リンクを共有し、お客様から直接ご連絡いただけます。|ご紹介先の業種を教えてください。個人情報は記入しないでください。
お客様がつまずく箇所を教えてください。サイト改善や検索、問い合わせにつながる一歩をご提案します。初回相談は無料です。|取扱商品と訪問者に期待する行動を教えてください。URLも記入できます。
端末の現地時間でご希望の日時をお選びください。後ほど日時を確認し、面談リンクを送ります。申込時点では未確定です。|面談で何について話したいですか？
作品のURL|返信のため、{provider} 経由で Eric に情報を送ることに同意します。|送信しました。Eric より改めてご連絡します。|現在より後の有効な日時を指定してください。|紹介コード|専用紹介リンク|リンクをコピー|詳細|入力内容を確認
`)
add('ko', `
영업 파트너|KitaFold와 협업|고객 소개|무료 웹사이트 상담|온라인 미팅 신청
웹사이트가 필요한 업체를 소개해 주세요. 디자인부터 납품까지 제가 담당합니다. 첫 소개 전에 수수료 조건을 서면으로 합의합니다.|주로 어떤 업종과 일하고 KitaFold를 어떻게 소개할 계획인가요?
프리랜서 디자이너 및 개발자와 프로젝트별로 협업합니다. 시작 전에 범위와 비용, 일정을 합의합니다.|아래 작업에서 맡은 역할과 가능한 일정을 알려 주세요.
본인 정보만 등록해 주세요. 조건 합의 후 전용 링크를 공유하면 고객이 직접 문의할 수 있습니다.|소개할 업종을 알려 주세요. 고객의 개인정보는 제외해 주세요.
고객이 어디에서 어려움을 겪는지 알려 주세요. 사이트와 검색 노출, 문의 과정을 개선할 첫 단계를 제안합니다. 첫 상담은 무료입니다.|어떤 상품을 판매하며 방문자의 어떤 행동을 원하시나요? 사이트 주소도 좋습니다.
기기의 시간대를 기준으로 희망 일시를 선택하세요. 이후 일정을 확인하고 회의 링크를 보내드립니다. 신청만으로 예약이 확정되지는 않습니다.|무엇을 논의하고 싶으신가요?
포트폴리오 URL|답변을 위해 {provider}을 통해 Eric에게 정보를 보내는 데 동의합니다.|신청을 보냈습니다. Eric이 별도로 연락드립니다.|유효한 미래 시간을 선택하세요.|추천 코드|개인 추천 링크|링크 복사|상세 내용|내용 확인
`)
add('id', `
Mitra penjualan|Bergabung dengan KitaFold|Referensikan klien|Konsultasi web gratis|Ajukan pertemuan
Anda mengenalkan bisnis yang perlu situs web. Saya menangani desain, pengembangan dan peluncuran. Komisi disepakati secara tertulis sebelum rujukan pertama.|Industri apa yang Anda kenal? Bagaimana Anda memperkenalkan KitaFold?
Saya bekerja sama dengan desainer dan pengembang lepas per proyek. Lingkup, biaya dan jadwal disepakati sebelum mulai.|Apa peran Anda pada karya di bawah dan kapan Anda tersedia?
Daftarkan data Anda saja. Setelah ketentuan disepakati, bagikan tautan agar calon klien bisa menghubungi saya sendiri.|Apa bidang usahanya? Jangan sertakan data pribadi klien.
Ceritakan kendala pelanggan Anda. Saya akan menyarankan langkah pertama untuk situs, hasil pencarian atau pertanyaan. Konsultasi awal gratis.|Apa yang Anda jual dan apa yang Anda harapkan dari pengunjung? Sertakan tautan bila ada.
Pilih waktu sesuai zona waktu perangkat. Saya akan mengonfirmasi dan mengirim tautan rapat secara terpisah. Permintaan belum mengunci jadwal.|Apa yang ingin Anda bahas?
URL portofolio|Saya setuju mengirim data ini ke Eric melalui {provider} untuk mendapat balasan.|Permintaan terkirim. Eric akan menghubungi Anda untuk konfirmasi.|Pilih waktu yang valid setelah saat ini.|Kode referensi|Tautan referensi Anda|Salin tautan|Detail|Periksa data
`)
add('es', `
Colabora en ventas|Trabaja con KitaFold|Recomienda un negocio|Consulta web gratuita|Solicita una reunión
Tú me presentas negocios que necesitan una web. Yo me ocupo del diseño, desarrollo y entrega. Acordamos la comisión por escrito antes de la primera presentación.|¿Con qué sectores trabajas? ¿Cómo presentarías KitaFold?
Colaboro con profesionales independientes de diseño y desarrollo por proyecto. Acordamos alcance, honorarios y plazos antes de empezar.|¿Qué hiciste en el ejemplo de abajo? ¿Cuándo estás disponible?
Registra solo tus propios datos. Tras acordar las condiciones, comparte tu enlace para que el cliente me contacte directamente.|¿De qué sector es el negocio? Omite los datos personales del cliente.
Cuéntame qué frena a tus clientes. Te propondré un primer paso para mejorar la web, la visibilidad o las consultas. La primera conversación es gratuita.|¿Qué vendes y qué quieres que hagan tus visitas? Puedes incluir tu web.
Elige la hora en la zona horaria de tu dispositivo. Te confirmaré la cita y enviaré el enlace por separado. La solicitud no reserva la hora.|¿Qué quieres tratar en la reunión?
URL del portafolio|Acepto compartir estos datos con Eric por {provider} para recibir una respuesta.|Solicitud enviada. Eric se pondrá en contacto para confirmar.|Elige una hora futura válida.|Código de referencia|Tu enlace de recomendación|Copiar enlace|Detalles|Revisar datos
`)
add('fr', `
Partenaire commercial|Collaborer avec KitaFold|Recommander une entreprise|Consultation web gratuite|Demander un rendez-vous
Vous me présentez des entreprises qui ont besoin d’un site. Je gère le design, le développement et la livraison. La commission est convenue par écrit avant la première présentation.|Quels secteurs connaissez-vous ? Comment présenteriez-vous KitaFold ?
Je collabore avec des designers et développeurs indépendants par projet. Nous fixons le périmètre, les tarifs et le calendrier avant de commencer.|Quel était votre rôle dans cet exemple ? Quelles sont vos disponibilités ?
Indiquez uniquement vos coordonnées. Après accord sur les conditions, partagez votre lien pour que le client me contacte directement.|Dans quel secteur travaille cette entreprise ? N’indiquez pas les coordonnées du client.
Expliquez ce qui freine vos clients. Je proposerai une première action pour améliorer le site, sa visibilité ou les demandes. Le premier échange est gratuit.|Que vendez-vous et quelle action attendez-vous des visiteurs ? Vous pouvez joindre votre URL.
Choisissez une heure dans le fuseau de votre appareil. Je confirmerai le rendez-vous et enverrai le lien séparément. Cette demande ne réserve pas de créneau.|De quoi souhaitez-vous discuter ?
URL du portfolio|J’accepte de transmettre ces informations à Eric via {provider} pour recevoir une réponse.|Demande envoyée. Eric vous contactera pour la suite.|Choisissez une heure valide à venir.|Code de recommandation|Votre lien de recommandation|Copier le lien|Précisions|Vérifier les informations
`)
add('de', `
Vertriebspartner werden|Mit KitaFold arbeiten|Ein Unternehmen empfehlen|Kostenlose Website-Beratung|Termin anfragen
Du vermittelst Unternehmen, die eine Website brauchen. Ich übernehme Design, Entwicklung und Übergabe. Vor der ersten Vermittlung vereinbaren wir die Provision schriftlich.|Mit welchen Branchen arbeitest du? Wie würdest du KitaFold vorstellen?
Ich arbeite projektweise mit selbstständigen Designern und Entwicklern zusammen. Umfang, Honorar und Termine klären wir vor Beginn.|Was war dein Beitrag zum Beispiel unten? Wann hast du Zeit?
Gib nur deine eigenen Daten an. Sobald wir die Bedingungen geklärt haben, teile deinen Link, damit Interessierte mich direkt kontaktieren können.|Um welche Branche geht es? Bitte keine persönlichen Daten Dritter eintragen.
Wo kommen deine Kunden nicht weiter? Ich schlage einen ersten Schritt für deine Website, Sichtbarkeit oder Anfragen vor. Das Erstgespräch ist kostenlos.|Was bietest du an? Was sollen Besucher tun? Füge gern deine Website hinzu.
Wähle eine Zeit in der Zeitzone deines Geräts. Ich bestätige den Termin und sende den Link separat. Die Anfrage reserviert noch keinen Termin.|Was möchtest du besprechen?
Portfolio-URL|Ich stimme der Weitergabe an Eric über {provider} zur Beantwortung zu.|Anfrage gesendet. Eric meldet sich zur Bestätigung.|Wähle einen gültigen Zeitpunkt in der Zukunft.|Empfehlungscode|Dein Empfehlungslink|Link kopieren|Details|Angaben prüfen
`)
add('pt-BR', `
Parceria comercial|Trabalhe com a KitaFold|Indique uma empresa|Consultoria web gratuita|Solicite uma reunião
Você apresenta empresas que precisam de um site. Eu cuido do design, desenvolvimento e entrega. Combinamos a comissão por escrito antes da primeira indicação.|Com quais setores você trabalha? Como apresentaria a KitaFold?
Trabalho com designers e desenvolvedores independentes por projeto. Combinamos escopo, valor e prazo antes de começar.|Qual foi sua contribuição no exemplo abaixo? Quando tem disponibilidade?
Cadastre apenas seus dados. Após o acordo sobre as condições, compartilhe seu link para que o cliente fale diretamente comigo.|Qual é o setor da empresa? Não informe dados pessoais do cliente.
Conte o que dificulta a vida dos seus clientes. Vou sugerir um primeiro passo para melhorar o site, as buscas ou o contato. A primeira conversa é gratuita.|O que você vende? O que deseja que os visitantes façam? Inclua o site se tiver.
Escolha um horário no fuso do dispositivo. Vou confirmar e enviar o link separadamente. A solicitação ainda não reserva o horário.|O que deseja discutir na reunião?
URL do portfólio|Concordo em compartilhar estes dados com Eric via {provider} para receber uma resposta.|Solicitação enviada. Eric entrará em contato para confirmar.|Escolha um horário futuro válido.|Código de indicação|Seu link de indicação|Copiar link|Detalhes|Revisar dados
`)

add('zh-HK', `
加入銷售夥伴計劃|自由工作者協作|轉介客戶|免費網站顧問諮詢|預約視像會議
你為有需要的商戶牽線，我負責網站設計、開發及交付。我們會在首次轉介前以書面確認佣金及結算安排。|你熟悉哪些行業？會如何向商戶介紹 KitaFold？
我按項目與自由身設計師及開發人員合作。開始前會商討工作範圍、費用及時間表。|你在以下作品負責甚麼工作？何時可以開始？
請只登記你自己的資料。確認轉介條款後，你可以將專屬連結分享給商戶，讓對方直接聯絡我。|商戶從事哪個行業？請勿填寫對方的個人資料。
訪客為何看完就離開？告訴我你遇到的問題，我會建議改善網頁、搜尋曝光或查詢流程的第一步。首次諮詢免費。|你提供甚麼產品或服務？希望訪客採取甚麼行動？可附上網址。
請按裝置所在時區選擇方便的時段。收到申請後我會另行確認及發送視像會議連結，請待回覆後再作安排。|你想討論甚麼？可附上網站或項目資料。
作品連結|我同意透過 {provider} 把資料交給 Eric 以便回覆。|已提交申請，Eric 會另行聯絡確認。|請選擇有效的未來時間。|轉介編號|專屬轉介連結|複製連結|詳細資料|核對資料
`)
const privacy = {
  en: 'This tab remembers your referral code until you close it. You can remove it before sending a consultation, meeting request or quote. I use the code to match introductions manually.',
  'zh-Hans': '推荐码会保留到当前标签页关闭。提交咨询、预约或报价前可移除，我会用它人工核对推荐来源。',
  'zh-Hant': '推薦碼會保留至分頁關閉。送出諮詢、預約或報價前可移除，我會用它核對推薦來源。',
  'zh-HK': '轉介編號會保留至分頁關閉。你可以在提交查詢、預約或報價前移除，編號只用作核對轉介來源。',
  ms: 'Kod rujukan disimpan sehingga tab ditutup. Anda boleh membuangnya sebelum menghantar permintaan. Saya menyemak sumber rujukan secara manual.',
  vi: 'Mã giới thiệu được lưu đến khi đóng thẻ. Bạn có thể xóa trước khi gửi. Tôi dùng mã để kiểm tra nguồn giới thiệu.',
  th: 'รหัสแนะนำจะอยู่จนกว่าจะปิดแท็บ ลบได้ก่อนส่งคำขอ ผมใช้รหัสเพื่อตรวจสอบที่มาของการแนะนำ',
  km: 'កូដណែនាំត្រូវបានរក្សាទុករហូតដល់បិទផ្ទាំង។ អ្នកអាចលុបមុនផ្ញើ។ ខ្ញុំប្រើវាដើម្បីផ្ទៀងផ្ទាត់ប្រភពណែនាំ។',
  ja: '紹介コードはこのタブを閉じるまで保存されます。送信前に削除できます。紹介元の確認に使用します。',
  ko: '추천 코드는 탭을 닫을 때까지 저장되며 전송 전에 삭제할 수 있습니다. 추천 경로를 확인할 때 사용합니다.',
  id: 'Kode referensi disimpan hingga tab ditutup. Anda bisa menghapusnya sebelum mengirim. Saya memeriksa sumber rujukan secara manual.',
  es: 'El código de referencia se conserva hasta que cierres la pestaña. Puedes quitarlo antes de enviar la solicitud. Lo uso para verificar las recomendaciones.',
  fr: 'Le code de recommandation reste dans cet onglet jusqu’à sa fermeture. Vous pouvez le retirer avant l’envoi. Je vérifie les recommandations manuellement.',
  de: 'Der Empfehlungscode bleibt bis zum Schließen dieses Tabs gespeichert. Du kannst ihn vor dem Senden entfernen. Er dient der manuellen Zuordnung.',
  'pt-BR': 'O código de indicação fica na aba até ela ser fechada. Você pode removê-lo antes do envio. Uso o código para verificar as indicações.',
}
for (const [lang, notice] of Object.entries(privacy)) translations[lang].notice = notice
