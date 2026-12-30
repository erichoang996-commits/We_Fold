# KitaFold

用 Node.js 22 或 24 在仓库目录运行 `npm start`。无第三方运行依赖。构建器会把模板、语言文本和公开配置输出到 `dist/`，预览服务在 3000 端口运行，额外返回 `X-Robots-Tag: noindex, nofollow`。修改后执行 `npm run build` 再刷新。同一浏览器标签会暂存询价选择及备注，点击重置清除。

用 `python tools/preview.py KitaFold.html` 把已构建网页、字体和动画打包成一个可离线查看的 HTML。用现代浏览器打开。应用内置文件预览器可能禁止脚本或自动播放。下载海报或联系 WhatsApp 时需要浏览器允许相应操作，联系外部平台需要联网。

## 结构

- `index.html` 是模板。入口、页面和元数据来自 `build.mjs`，导航及文案来自 `src/text.mjs` 与 `src/regions.mjs`。15 个站内语言及地区版本共 165 页，均有独立网址。
- `style.css` 负责排版、响应式布局和动态效果。标志在 `assets/k.svg`，荧光绿为 `#a3ff19`。
- `src/motion.js` 负责桌面鼠标跟随、滚轮缓动、标题进场、作品悬停预览及首页服务区的自动展开。触屏沿用原生滚动，开启系统减少动态效果后可手动展开服务。页面过渡采用 View Transition API，旧版浏览器沿用正常跳转。
- 直接进入或刷新首页会弹出 48 秒作品视频。站内返回、历史导航和指向具体内容的链接可直接浏览。首页个人介绍区可重播约 18.7 秒的原开场动画，也可直接打开 `/#intro` 或 `/zh-Hans/#intro`。开场逻辑在 `src/opening.js`，系统开启减少动态效果时会短暂显示静态服务清单。
- `assets/opening.m4a` 从提供的录屏直接提取。进入动态开场时尝试有声播放，浏览器要求手势时可点画面开声。右下角按钮只控制声音。可运行 `python tests/opening.py` 和 `python tests/opening_audio.py` 检查两种自动播放策略及画面同步。
- 首页以 Eric 的个人照片为背景。`assets/eric.webp` 是在用户提供的照片基础上用 AI 扩展的横向版本，人物和场景细节可能与原照略有不同。首页快捷联系方式由 `src/contact.mjs` 提供。首页和个人介绍页共用可拖动的网站改版对比和 `src/guides.mjs` 中的五篇本地化网站增长指南。
- 个人介绍页使用 `sculpture.js` 提供 GPU 动画，`assets/anim*.mp4` 与 `mobile.mp4` 为预渲染版本。原版黑底作品是独立的 `assets/fold.mp4`。
- 首页作品区、作品墙和询价参考共用 `src/portfolio.mjs` 中的 8 个演示站与 4 张 Kita GO 界面。只有顾客端外链到 Kita GO。其他三端使用原始截图，可放大查看。原站的 `/work/#demo-*` 书签会转到对应的功能体验页。
- 首页弹窗、首屏播放按钮和 `#showreel` 共用 `src/home.js` 中的播放器。两版 `assets/tour-{en,zh}.mp4` 使用真实项目截图、音乐和合成旁白，配有 WebVTT 字幕。优先有声播放，若受限则静音播放并提示点按开声，若完全禁止自动播放则显示播放按钮。开声和切换语言保留进度。可运行 `python tests/welcome.py` 检查。作品目录直接使用墙上的同一组图片，点击预览时才读取原图。
- 页眉、开场、页脚、浏览器图标和报价分享卡共用折叠 K 矢量文件 `assets/k.svg`。社交链接预览为 `assets/kitafold-share.png`。
- `src/features.mjs`、`src/features.js`、`src/features.css` 和 `src/gallery.mjs` 实现「功能体验」。保留 `/lab/` 网址，支持 `#demo-book`、`#demo-shop`、`#demo-landing`、`#demo-corporate` 和 `#demo-seo`。另有海报、任务看板和动效控制。预约与下单仅在本地演示，商品单价由访客选填，和服务报价相互独立。导出的日历文件仅代表下载时的模拟预约。
- 首页和服务页的 `#self-check` 由 `src/self-check.mjs`、`src/check-copy.mjs` 和 `src/self-check.js` 提供。回答仅在当前标签页的 sessionStorage 保存问题编号和选项。访客可复制或下载建议，点击 WhatsApp 后仅预填问题标题。关闭 JavaScript 后可以展开查看两种答案的建议。
- `pricing.mjs` 将公开价格按美分计算。`tools/finance.mjs` 在构建时检查私有成本、毛利下限及汇率。
- `npm test` 执行计算测试。启动预览后，可用安装了 Playwright 和 Chromium 的 Python 环境运行 `python tests/check.py`、`python tests/features.py`、`python tests/self_check.py`、`python tests/interactions.py`、`python tests/languages.py`、`python tests/showcase.py`、`python tests/hero.py` 和 `python tests/motion.py`。浏览器脚本使用本环境的 `/usr/bin/chromium`。

## 语言切换

在右上角点击旗帜，可按语言、地区或代码搜索。站内选项由 `src/languages.mjs` 生成，保留当前页面和有效的页内位置，报价与备注留在本标签。香港和台湾分别使用 zh-HK 和 zh-TW。越南语、泰语、高棉语分别使用 vi、th、km。

其余 235 个选项由 `src/translate-options.js` 提供，点击后在新标签页打开 Google Translate。只传送对应英文页面的公开网址，不传送查询参数、报价或表单资料。此部分依赖第三方网络服务及其支持的语种，没有独立的站内 SEO 页面。旗帜代表常用地区，不限定一种语言的使用范围。SVG 图标来自 flag-icons，字体和语言列表的授权说明见 `assets/LICENSE`。

## 网站设计与 SEO

当前主要提供网站设计与制作、SEO。服务页可比较八种网站，附加项包括页面、语言、功能和网站维护。四个可操作示例用于说明网页交互，未列为客户案例。旧业务的配置键以 inactiveServices 保留，不再接收报价或进入公开的服务目录。语言切换与货币切换独立，旧业务选择不会继续计费。

首页和服务页的 `#find` 提供四种目标，连接对应服务的 USD 价格、互动示例和报价。已有网站可直接选体验检查或查看月费。合作流程 `/process/`、常见问题 `/faq/`、联系 Eric `/contact/`、隐私与询价资料 `/privacy/` 使用 `src/client-pages.mjs` 与 `src/customer-copy.mjs` 生成，复用公开报价与联系信息。修改资料处理方式时，请同步所有地区版本的说明。

## 收取项目需求

报价页按网站类型、附加服务和联系方式分三步。一次只选一种网站，可保留多站数量。已有网站的客户可以单独选 SEO 或维护。切换网站类型会替换基础套餐并保留其他选项。报价、PDF、邮件和 WhatsApp 使用同一份金额明细。

客户核对需求并确认分享后，表单通过 FormSubmit 转发到 Sales@kitafold.com。首次启用可打开 [邮箱启用入口](https://kitafold.com/zh-Hans/quote/#activate-inbox) 并点击发送激活邮件，再到邮箱中点击激活链接，建议再用真实浏览器核实是否收到询价。服务返回成功只表示请求被接受。普通 WhatsApp 通过 +601128347635 的预填链接发送，需要客户确认。网站等待服务确认最多 60 秒。若未确认，询价页会在当前标签页保留同一份需求的 KF 编号，提示先核对收件情况，避免重复发送。已提交记录保存在当前设备的本地历史中。客户填写的内容和浏览器估价在接单前需要人工复核。

src/contact.mjs 只包含公开收件渠道与已确认的美元含税价。若使用 FormSubmit 的公开替代标识，可在仓库 Actions 变量 KITAFOLD_INQUIRY_URL 中填写完整的 https://formsubmit.co/ajax/ 路径，亦支持 Formspree 公开表单地址。不要放入访问令牌。正常发布、定时构建和重试均不触发邮箱激活。仅带有指定启用标记的首次 push 工作流会请求激活。python tests/editions.py 验证语言分段、维护互斥、货币切换和报价。python tests/inquiry.py 会在隔离构建中模拟邮件提交、失败和重试，并阻止真实外发。

## 咨询统计

同意分析的访客直接联系接单 WhatsApp 时触发 `whatsapp_click`，分享套餐给朋友不计入。服务确认收到询价、咨询或会议请求后触发 `generate_lead`。打开 WhatsApp 无法确认消息是否实际发送，表单确认也不能证明邮件已进收件箱。

Google Ads 的最终到达网址后缀可用 `utm_source=google&utm_medium=cpc&utm_campaign=kitafold_my_web`。分析代码只发送已识别的来源、媒介和活动名，不把原始查询参数发给 GA4。广告归因和转化导入仍需在已关联的账号中核实。

## 报价与汇率设置

正式 50 项价格均含 8% 税。KF-24 至 KF-50 以 RM4.20 兑换 US$1 一次性换算为美元，四舍五入至美分。网站本币参考价仍使用 BNM 牌价。每组先按含税总额倒算税前小计，再取税费差额。商业网站单价 US$388.00，复用版式加一页共 US$437.00，全新设计一页共 US$516.14。已批准的售价不由测试数据或用户输入生成。未提供成本的项目只采用确认售价，不假设零成本或已通过毛利审核。若录入私有价格与成本，构建会检验利润及售价一致性。

内部成本与利润资料保存在仓库和预览目录以外。将本地 JSON 路径赋给环境变量 KITAFOLD_CONFIG。发布时可在 GitHub 仓库 Settings → Secrets and variables → Actions 添加名为 KITAFOLD_CONFIG_JSON 的 Secret，内容为同一份 JSON。只在构建步骤读取，勿直接修改 dist、提交私有配置或把内部成本写入前端。空对象 {} 使用公开的正式价目表和业务联系方式。

| 私有配置 | 说明 |
| --- | --- |
| whatsapp | 本地测试用号码，含国家码，不含加号或空格。正式构建的接单链接和表单统一使用 src/contact.mjs 中的公开业务号码。 |
| taxPercent | 默认 8，按百分数填写，最多两位小数。税务适用性由经营者核实。 |
| margin | 有内部成本时填写最低毛利率，0 至 0.99 之间的小数。 |
| offers | 用服务 ID 作为键，每个值为独立服务配置。仅填已确认的价格。 |
| offers.ID.myr | 内部 MYR 基价，最多两位小数。兼容已有固定美元单价 usd。两者只填一项。 |
| offers.ID.costMyr / costUsd | 对应成本，至少填一项，若都有则相加。 |
| offers.ID.taxable | 布尔值，只有 true 的项目计税。 |
| offers.ID.taxIncluded | 已含税项目同时设置 taxable 和 taxIncluded 为 true，保留原含税总价。 |
| offers.ID.from | true 表示起价。 |

支持的 ID 列在 pricing.mjs。web 为定制网站，八种网站为 landing、personal、portfolio、business、corporate、catalog、shop、industry。simplePage 为普通加页，pages 保留全新页面设计。新增语言按每种语言的页数单独计算，客户提供译文。第 1 页 US$29，第 2–5 页每页加 US$12.50，第 6–10 页每页加 US$12，更多则询价。商业网站默认 5 页，单页网站默认 1 页，可在价目表和报价器调整。维护方案 maintenance、standardCare、shopCare 三选一，可单独加购 seo。其他一次性服务的标识在 oneTimeExtras。历史报价使用保存时的快照。

本地命令如下。第一条中的路径需替换为私有文件所在位置。财务报告只在本地运行，不要把报告传到公开日志。

```sh
export KITAFOLD_CONFIG=/path/to/kitafold.private.json
npm run rates
node tools/finance.mjs
npm start
```

构建时读取 [BNM 午间市场中间价](https://data.gov.my/data-catalogue/exchangerates_daily_1200) 的本地快照。更新器先请求官方 API，再读取官方 CSV。只取最新交易日的 middle 行。普通货币列以 1 个外币单位对应的 MYR 为单位，只有明确表示 100 单位的字段才除以 100。数据格式见[官方元数据](https://github.com/data-gov-my/datagovmy-meta/blob/main/data-catalogue/exchangerates_daily_1200.json)。总共尝试三轮，校验日期、币种、数值和数量级后原子写入 .cache/bnm.json。校验失败保留最近可信数据并显示未更新提示。周末和休市日沿用最近交易日。无可用基础数据或未配单价时显示询价。没有独立汇率的币种不会出现在货币列表中。

客户选择优先级为手动保存、服务器提供的可信国家、浏览器明确地区、USD。GitHub Pages 本身没有访客国家字段。如以后接入可控的边缘服务，可按请求注入 Server-Timing 响应头 kf-country;desc="MY" 或 visitor-country meta 标签，注意按国家区分缓存。没有调用定位服务、保存 IP 或从页面语言推断国家。货币偏好和已保存或已打开 WhatsApp 分享的报价保存在浏览器本地。清除站点数据会清除历史，正式交付请另存 PDF。网页不能确认 WhatsApp 是否实际发送，亦不提供跨设备的签发记录。

计价在服务端构建阶段将内部 MYR 换为 USD 美分，成本除以 1 减最低毛利率得到下限，向上取整到分。低于下限会阻止新构建，不会自动调整价格。浏览器用整数分汇总应税、免税和已含税项目。月费独立，订金为一次性含税总额的一半，尾款取差额。当地金额按同一交易日交叉汇率换算，各行独立四舍五入，订金和尾款的当地显示可能与当地合计相差一个最小单位。最终以 USD 为准。

## 预览与测试

- npm start 启动 3000 端口的正常预览。npm run demo 在 3001 端口使用独立的 demo-dist 目录，带有醒目的测试标识，价格和汇率仅为算术测试样本。CI 拒绝演示构建，不得发布 demo-dist。
- npm test 包括金额、税费、币种、API/CSV、缓存、成本保密及结构化数据。启动上述两个预览后，用 python tests/currency.py 检查浏览器行为。最后一项询价检查使用无商业配置、无市场缓存的正常构建。
- 单文件预览可用 python tools/preview.py KitaFold.html dist zh-Hans/services/index.html 导出。测试版可用 python tools/preview.py KitaFold-Test.html demo-dist 'zh-Hans/quote/index.html?add=business' 导出。单文件中的汇率快照不联网刷新。

## 发布

仅当决定正式发布后才将改动合入 main。现有 GitHub Pages 工作流会在推送 main 或手动触发时执行测试、更新汇率、构建及发布 dist，并核对线上文件。新的定时设置在合入默认分支且 GitHub Actions 可用后生效。每天 UTC 05:10 即马来西亚时间 13:10 尝试更新，工作日 13:40 和 15:10 补查，当天交易日数据已命中缓存时跳过重复请求和定时发布。GitHub 定时任务有可能排队延迟。GitHub Actions 缓存只包含公开市场数据。刷新或重新打开网页后可见最近发布的价格，已保存的报价使用原始快照。
