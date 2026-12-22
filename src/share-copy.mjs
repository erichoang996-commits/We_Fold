// Action labels for the share sheet. Price labels and service names come from the catalogue.
const labels = ['share','shareAll','native','copy','copyText','copied','manual','save','hint','view','scan','retry','image']
const translations = {
  en: 'Share|Share all services|Share via apps|Copy link|Copy details|Copied|Select and copy the text below.|Save image|If the app is missing, paste the link or send the image.|View all services|Scan for details and current pricing|Image unavailable. Copy the link instead.|Share image',
  'zh-Hans': '分享|分享全部服务与价格|选择应用分享|复制链接|复制套餐文案|已复制|请手动复制下方内容。|保存图片|若分享菜单里没有目标应用，可粘贴链接或发送图片。|查看全部服务与价格|扫码查看详情与最新价格|图片暂时无法生成，可复制链接。|分享图片',
  'zh-Hant': '分享|分享所有服務與價格|選擇應用程式分享|複製連結|複製方案內容|已複製|請手動複製下方內容。|儲存圖片|若分享選單沒有目標應用程式，可貼上連結或傳送圖片。|查看所有服務與價格|掃碼查看詳情與最新價格|圖片暫時無法產生，可複製連結。|分享圖片',
  ms: 'Kongsi|Kongsi semua servis dan harga|Kongsi melalui aplikasi|Salin pautan|Salin butiran|Disalin|Pilih dan salin teks di bawah.|Simpan imej|Jika aplikasi tiada, tampal pautan atau hantar imej.|Lihat semua servis dan harga|Imbas untuk butiran dan harga terkini|Imej tidak tersedia. Salin pautan.|Kongsi imej',
  vi: 'Chia sẻ|Chia sẻ bảng giá dịch vụ|Chọn ứng dụng|Sao chép liên kết|Sao chép nội dung|Đã sao chép|Chọn và sao chép nội dung bên dưới.|Lưu ảnh|Nếu không thấy ứng dụng, hãy dán liên kết hoặc gửi ảnh.|Xem tất cả dịch vụ và giá|Quét để xem chi tiết và giá mới nhất|Ảnh chưa có. Hãy sao chép liên kết.|Chia sẻ ảnh',
  th: 'แชร์|แชร์บริการและราคาทั้งหมด|แชร์ผ่านแอป|คัดลอกลิงก์|คัดลอกรายละเอียด|คัดลอกแล้ว|เลือกและคัดลอกข้อความด้านล่าง|บันทึกรูป|หากไม่พบแอป ให้วางลิงก์หรือส่งรูป|ดูบริการและราคาทั้งหมด|สแกนเพื่อดูรายละเอียดและราคาล่าสุด|ไม่มีรูป กรุณาคัดลอกลิงก์|แชร์รูป',
  km: 'ចែករំលែក|ចែករំលែកសេវា និងតម្លៃទាំងអស់|ចែករំលែកតាមកម្មវិធី|ចម្លងតំណ|ចម្លងព័ត៌មាន|បានចម្លង|សូមជ្រើសរើស និងចម្លងអត្ថបទខាងក្រោម។|រក្សាទុករូបភាព|បើរកមិនឃើញកម្មវិធី សូមបិទភ្ជាប់តំណ ឬផ្ញើរូបភាព។|មើលសេវា និងតម្លៃទាំងអស់|ស្កេនមើលព័ត៌មាន និងតម្លៃថ្មីបំផុត|គ្មានរូបភាព សូមចម្លងតំណ។|ចែករំលែករូបភាព',
  ja: '共有|全サービスと料金を共有|アプリで共有|リンクをコピー|詳細をコピー|コピーしました|下の文章を選択してコピーしてください。|画像を保存|アプリがない場合はリンクを貼り付けるか画像を送信してください。|全サービスと料金を見る|スキャンして詳細と最新料金を確認|画像を作成できません。リンクをコピーしてください。|画像を共有',
  ko: '공유|모든 서비스와 가격 공유|앱으로 공유|링크 복사|상세 정보 복사|복사 완료|아래 내용을 선택해 복사하세요.|이미지 저장|앱이 없으면 링크를 붙여넣거나 이미지를 보내세요.|전체 서비스 및 가격 보기|스캔하여 상세 정보와 최신 가격 확인|이미지 대신 링크를 복사하세요.|이미지 공유',
  id: 'Bagikan|Bagikan semua layanan dan harga|Bagikan lewat aplikasi|Salin tautan|Salin detail|Disalin|Pilih lalu salin teks di bawah.|Simpan gambar|Jika aplikasi tidak tersedia, tempel tautan atau kirim gambar.|Lihat semua layanan dan harga|Pindai untuk detail dan harga terbaru|Gambar tidak tersedia. Salin tautan.|Bagikan gambar',
  es: 'Compartir|Compartir servicios y precios|Compartir en aplicaciones|Copiar enlace|Copiar detalles|Copiado|Selecciona y copia el texto de abajo.|Guardar imagen|Si falta la aplicación, pega el enlace o envía la imagen.|Ver servicios y precios|Escanea para ver detalles y precios actuales|Imagen no disponible. Copia el enlace.|Compartir imagen',
  fr: 'Partager|Partager les services et tarifs|Partager via une application|Copier le lien|Copier les détails|Copié|Sélectionnez et copiez le texte ci-dessous.|Enregistrer l’image|Si votre application manque, collez le lien ou envoyez l’image.|Tous les services et tarifs|Scannez pour voir le détail et les tarifs à jour|Image indisponible. Copiez le lien.|Partager l’image',
  de: 'Teilen|Alle Leistungen und Preise teilen|Über Apps teilen|Link kopieren|Details kopieren|Kopiert|Bitte den Text unten markieren und kopieren.|Bild speichern|Falls die App fehlt, den Link einfügen oder das Bild senden.|Alle Leistungen und Preise|Für Details und aktuelle Preise scannen|Bild nicht verfügbar. Bitte Link kopieren.|Bild teilen',
  'pt-BR': 'Compartilhar|Compartilhar serviços e preços|Compartilhar por aplicativo|Copiar link|Copiar detalhes|Copiado|Selecione e copie o texto abaixo.|Salvar imagem|Se o aplicativo não aparecer, cole o link ou envie a imagem.|Ver serviços e preços|Escaneie para ver detalhes e preços atuais|Imagem indisponível. Copie o link.|Compartilhar imagem',
}

export function shareCopy(lang) {
  const values = translations[['zh-HK','zh-TW'].includes(lang) ? 'zh-Hant' : lang].split('|')
  if (values.length !== labels.length || values.some(v => !v)) throw Error('Missing share text for ' + lang)
  return Object.fromEntries(labels.map((k,i) => [k,values[i]]))
}
