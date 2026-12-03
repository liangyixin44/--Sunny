晴晴 · 陪伴宠物
一个元气、活泼、会认真倾听的桌面宠物原型：Windows 桌面悬浮窗 + 可安装的手机 PWA。聊天记录和可选模型配置默认保存在当前设备浏览器本地。
快速开始
需要 Node.js 20 或更新版本。
npm install
npm run desktop
桌面窗口默认置顶、无边框，可拖动顶部栏移动。开发浏览器版可运行 npm run dev；Windows 安装包可用 npm run package:win 生成在 release/。
手机安装
先将网页部署到支持 HTTPS 的主机（例如 GitHub Pages、Cloudflare Pages 或自己的服务器）。Android 用 Chrome 打开网址后选择“安装应用”；iPhone/iPad 用 Safari 打开后点“分享 → 添加到主屏幕”。这会安装 PWA，不需要应用商店。若要发布到 Google Play / App Store，还需进一步使用 Capacitor 打包、签名并按商店流程发布。
聊天与手机主动消息
- 未配置模型时，晴晴使用内置的中文陪伴回复；遇到累、难过、孤单等表达会尝试多句回应，并继续追问。
- 点“设置”可连接 OpenAI 兼容的 Chat Completions 接口。聊天记录会发送给配置的服务商；密钥只存在当前浏览器的本地存储。
- 若后台 Web Push 服务已配置，通知开关会登记此设备，服务端会按所选频率主动发送问候；需 HTTPS 和持续运行的公网服务器。没有配置服务时，页面内提醒只在应用打开时运行，浏览器/系统可能会限制后台计时器。
- 复制 .env.example 为 .env，配置 VAPID 密钥后运行 npm run start:server。VAPID 密钥可用 npx web-push generate-vapid-keys 生成。将网站和 /api 路由部署到同一个 HTTPS 域名；服务器会每分钟检查已订阅设备并按频率推送。切勿把 VAPID 私钥放到网页代码中。
GitHub 发布
项目未绑定远程仓库。将整个 SunnyBuddy 文件夹推送到新建的 GitHub 仓库即可。`.github/workflows/windows-release.yml` 可在 Actions 中手动运行生成 Windows 安装包；创建 v0.1.0 这类标签并推送后，会自动把安装包附到 GitHub Release。手机安装版从部署后的 HTTPS 地址添加到主屏幕。GitHub Pages 可托管静态 PWA 前端；若要后台主动推送，需另部署 server/ 并将 /api 指向该服务。
下一步
此项目是可运行原型。若需要持续离线运行的原生桌面宠物、完整后台推送调度、Android APK 或 iOS 商店版，还需要补齐应用签名、正式推送服务和部署配置。
