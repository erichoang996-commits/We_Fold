# KitaFold

用 Node.js 22 或 24 在仓库目录运行 `npm start`。无第三方运行依赖。构建器会把模板、语言文本和公开配置输出到 `dist/`，预览服务在 3000 端口运行，额外返回 `X-Robots-Tag: noindex, nofollow`。修改后执行 `npm run build` 再刷新。同一浏览器标签会暂存询价选择及备注，点击重置清除。

用 `python tools/preview.py KitaFold.html` 把已构建网页、字体和动画打包成一个可离线查看的 HTML。用现代浏览器打开。应用内置文件预览器可能禁止脚本或自动播放。下载海报或联系 WhatsApp 时需要浏览器允许相应操作，联系外部平台需要联网。

## 结构

- `index.html` 是模板。入口、页面和元数据来自 `build.mjs`，导航及文案来自 `src/text.mjs` 与 `src/regions.mjs`。15 个站内语言及地区版本共 105 页，均有独立网址。
- `style.css` 负责排版、响应式布局和动态效果。标志在 `assets/k.svg`，荧光绿为 `#a3ff19`。
- `src/motion.js` 负责桌面鼠标跟随、滚轮缓动、标题进场、作品悬停预览及首页服务区的自动展开。触屏沿用原生滚动，开启系统减少动态效果后可手动展开服务。页面过渡采用 View Transition API，旧版浏览器沿用正常跳转。
- `sculpture.js` 提供 GPU 动画，`assets/anim*.mp4` 与 `mobile.mp4` 为预渲染版本。原版黑底作品是独立的 `assets/fold.mp4`。
- `src/gallery.mjs` 和 `site.js` 包含作品、体验、交互和询价。真实作品可在这里替换个人实验。工作室参考图来自用户提供的 Cuberto 视频，公开使用前请替换或确认授权。
- `pricing.mjs` 将公开价格按美分计算。`tools/finance.mjs` 在构建时检查私有成本、毛利下限及汇率。
- `npm test` 执行计算测试。启动预览后，可用安装了 Playwright 和 Chromium 的 Python 环境运行 `python tests/check.py`、`python tests/interactions.py`、`python tests/languages.py` 和 `python tests/motion.py`。浏览器脚本使用本环境的 `/usr/bin/chromium`。

## 语言切换

在右上角点击旗帜，可按语言、地区或代码搜索。站内选项由 `src/languages.mjs` 生成，保留当前页面和有效的页内位置，报价与备注留在本标签。香港和台湾分别使用 zh-HK 和 zh-TW。越南语、泰语、高棉语分别使用 vi、th、km。

其余 235 个选项由 `src/translate-options.js` 提供，点击后在新标签页打开 Google Translate。只传送对应英文页面的公开网址，不传送查询参数、报价或表单资料。此部分依赖第三方网络服务及其支持的语种，没有独立的站内 SEO 页面。旗帜代表常用地区，不限定一种语言的使用范围。SVG 图标来自 flag-icons，字体和语言列表的授权说明见 `assets/LICENSE`。

## 补充报价资料

私有资料请保存在仓库、预览目录和下载目录之外。只给 `KITAFOLD_CONFIG` 传本地 JSON 文件路径。文件可以从空对象 `{}` 开始，未配置的服务显示询价。

| 字段 | 值 |
| --- | --- |
| whatsapp | 包含国家码的纯数字字符串，不带加号和空格。未配置时，由用户在 WhatsApp 中自行选收件人。 |
| fx.myrPerUsd | 从 Touch ’n Go 核实的每 1 USD 对应 MYR 数量。若拿到的是每 1 MYR 对应 USD，先取倒数。 |
| fx.checkedAt | 实际核实时间，UTC ISO 格式，以 Z 结尾。 |
| fx.validHours | 1 至 168 小时内自行确定的有效期。 |
| margin | 最低毛利率，小数，0 至 0.99。 |
| offers | 以服务 ID 为键的对象。每个值需要 usd（销售单价，美元）、costUsd（美元成本），可加 costMyr（另计的马币成本）。 |

一次性服务 ID 为 web、brand、app、creative、film、shop，月费服务为 seo、retainer、care。只填写已有正式报价的项目。每个已配置的 offer 都需要 margin。运行以下本地命令，替换路径后使用。

```sh
export KITAFOLD_CONFIG=/path/to/kitafold.private.json
node tools/finance.mjs
npm run build
```

核算采用成本除以（1 减最低毛利率），向上舍入到美分。低于下限会阻止新构建，不会擅自加价。存在马币成本时，过期汇率会阻止重建。页面在汇率过期后停止显示马币换算，仍展示最后一次构建通过的美元价格。更新时重新核实 Touch ’n Go，修改汇率和时间，执行上述命令。没有连接任何自动抓取汇率的服务。前端报价仅作估算，正式接单需重新核价。

## 发布

推送到 main 后，GitHub Actions 会运行测试并构建 dist，再把静态网站发布到 https://kitafold.com/。发布后会核对首页、中文页面、作品页和动效资源是否与构建结果一致。预览服务器的 noindex 响应头仅在本地使用。

当前工作流没有注入商业配置。未配置的服务会显示询价，汇率留空，WhatsApp 由用户选择收件人。以后如需在 CI 中使用业务配置，请通过私密文件传入，避免在仓库、日志和构建产物中公开成本。
