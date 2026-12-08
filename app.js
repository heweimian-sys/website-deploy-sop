(() => {
  const UI_MOCK = {
    ghSettings: `<svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="340" fill="#f6f8fa"/>
      <rect width="720" height="48" fill="#ffffff" stroke="#d0d7de"/>
      <text x="24" y="30" font-family="sans-serif" font-size="14" font-weight="600" fill="#1f2328">your-name / my-website</text>
      <rect x="275" y="14" width="52" height="22" rx="11" fill="none" stroke="#1F3FB0" stroke-width="2"/>
      <text x="301" y="29" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="600" fill="#1F3FB0">Public</text>
      <rect x="0" y="48" width="720" height="42" fill="#ffffff" stroke="#d0d7de"/>
      <text x="26" y="74" font-family="sans-serif" font-size="13" fill="#656d76">Code</text>
      <text x="86" y="74" font-family="sans-serif" font-size="13" fill="#656d76">Issues</text>
      <text x="155" y="74" font-family="sans-serif" font-size="13" fill="#656d76">Pull requests</text>
      <text x="264" y="74" font-family="sans-serif" font-size="13" fill="#656d76">Actions</text>
      <rect x="336" y="54" width="78" height="30" rx="6" fill="#eaeef2" stroke="#C8432B" stroke-width="2.5"/>
      <text x="375" y="74" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#C8432B">Settings</text>
      <circle cx="416" cy="54" r="11" fill="#C8432B"/><text x="416" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">1</text>
      <rect x="24" y="108" width="180" height="210" fill="#ffffff" stroke="#d0d7de" rx="6"/>
      <text x="40" y="136" font-family="sans-serif" font-size="12" fill="#656d76">General</text>
      <text x="40" y="166" font-family="sans-serif" font-size="12" fill="#656d76">Collaborators</text>
      <rect x="32" y="182" width="164" height="32" rx="6" fill="#e8eefc" stroke="#1F3FB0" stroke-width="2.5"/>
      <text x="44" y="202" font-family="sans-serif" font-size="13" font-weight="700" fill="#1F3FB0">Pages</text>
      <circle cx="196" cy="182" r="11" fill="#1F3FB0"/><text x="196" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">2</text>
      <rect x="224" y="108" width="472" height="210" fill="#ffffff" stroke="#d0d7de" rx="6"/>
      <text x="246" y="138" font-family="sans-serif" font-size="16" font-weight="600" fill="#1f2328">GitHub Pages</text>
      <text x="246" y="166" font-family="sans-serif" font-size="12" fill="#656d76">Build and deployment → Source</text>
      <rect x="246" y="176" width="210" height="30" rx="6" fill="#f6f8fa" stroke="#d0d7de"/>
      <text x="258" y="196" font-family="sans-serif" font-size="12" fill="#1f2328">Deploy from a branch ▾</text>
      <text x="246" y="230" font-family="sans-serif" font-size="12" fill="#656d76">Branch</text>
      <rect x="246" y="240" width="96" height="32" rx="6" fill="#f6f8fa" stroke="#1F3FB0" stroke-width="2"/>
      <text x="260" y="260" font-family="sans-serif" font-size="12" font-weight="600" fill="#1f2328">main ▾</text>
      <rect x="352" y="240" width="106" height="32" rx="6" fill="#f6f8fa" stroke="#1F3FB0" stroke-width="2"/>
      <text x="366" y="260" font-family="sans-serif" font-size="12" font-weight="600" fill="#1f2328">/ (root) ▾</text>
      <rect x="470" y="240" width="76" height="32" rx="6" fill="#1F3FB0"/>
      <text x="508" y="260" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#fff">Save</text>
      <circle cx="546" cy="240" r="11" fill="#C8432B"/><text x="546" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">3</text>
    </svg>`,
    ghLive: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="190" fill="#f6f8fa"/>
      <rect x="24" y="24" width="672" height="142" rx="8" fill="#ffffff" stroke="#1F3FB0" stroke-width="2"/>
      <rect x="44" y="44" width="632" height="46" rx="6" fill="#eef6ee" stroke="#1a7f37"/>
      <text x="60" y="72" font-family="sans-serif" font-size="14" font-weight="600" fill="#1a7f37">✓ Your site is live at https://你的用户名.github.io/仓库名/</text>
      <rect x="44" y="106" width="128" height="36" rx="6" fill="#1F3FB0"/>
      <text x="108" y="129" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#fff">Visit site ↗</text>
      <text x="190" y="129" font-family="sans-serif" font-size="13" fill="#656d76">等待 1~2 分钟后刷新页面，点击此按钮即可访问！</text>
    </svg>`,
    ghActions: `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="220" fill="#f6f8fa"/>
      <rect x="24" y="20" width="672" height="180" rx="8" fill="#ffffff" stroke="#d0d7de"/>
      <text x="44" y="52" font-family="sans-serif" font-size="14" font-weight="600" fill="#1f2328">仓库顶部 → Actions（查看每次上线是否成功）</text>
      <rect x="44" y="70" width="632" height="44" rx="6" fill="#f6f8fa" stroke="#1a7f37"/>
      <circle cx="68" cy="92" r="10" fill="#1a7f37"/><text x="68" y="96" text-anchor="middle" font-size="12" fill="#fff">✓</text>
      <text x="90" y="97" font-family="sans-serif" font-size="13" font-weight="600" fill="#1f2328">pages build and deployment · 绿色对勾 = 已成功上线</text>
      <rect x="44" y="126" width="632" height="44" rx="6" fill="#fff5f5" stroke="#C8432B"/>
      <circle cx="68" cy="148" r="10" fill="#C8432B"/><text x="68" y="152" text-anchor="middle" font-size="12" fill="#fff">✕</text>
      <text x="90" y="153" font-family="sans-serif" font-size="13" font-weight="600" fill="#C8432B">构建失败 = 点进去把红色报错复制给 AI 修复</text>
    </svg>`,
    feishuUI: `<svg viewBox="0 0 720 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="240" fill="#f5f6f7"/>
      <rect x="20" y="18" width="680" height="48" rx="8" fill="#ffffff" stroke="#dee0e3"/>
      <text x="40" y="47" font-family="sans-serif" font-size="15" font-weight="700" fill="#1f2329">飞书工作台 → 飞书妙搭</text>
      <rect x="520" y="27" width="76" height="30" rx="6" fill="#f0f4ff" stroke="#1F3FB0"/>
      <text x="558" y="46" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="600" fill="#1F3FB0">预览</text>
      <rect x="606" y="27" width="78" height="30" rx="6" fill="#1F3FB0"/>
      <text x="645" y="46" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#fff">发布 ↗</text>
      <rect x="20" y="80" width="210" height="140" rx="8" fill="#ffffff" stroke="#dee0e3"/>
      <text x="38" y="110" font-family="sans-serif" font-size="13" font-weight="600" fill="#1f2329">① 新建页面 / AI 生成</text>
      <text x="38" y="136" font-family="sans-serif" font-size="12" fill="#646a73">输入你想展示的内容</text>
      <text x="38" y="158" font-family="sans-serif" font-size="12" fill="#646a73">或拖拽组件拼装</text>
      <rect x="246" y="80" width="454" height="140" rx="8" fill="#ffffff" stroke="#1F3FB0" stroke-width="2"/>
      <text x="270" y="114" font-family="sans-serif" font-size="14" font-weight="600" fill="#1F3FB0">② 预览电脑与手机效果 → ③ 点击右上角「发布」</text>
      <text x="270" y="144" font-family="sans-serif" font-size="13" fill="#1f2329">选择「公开访问」或「组织内可见」</text>
      <text x="270" y="170" font-family="sans-serif" font-size="13" fill="#1a7f37">✓ 国内网络 100% 免翻墙秒开，复制链接即可分享</text>
    </svg>`,
    pathCheck: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="200" fill="#f4f2ed"/>
      <rect x="24" y="20" width="320" height="160" rx="8" fill="#fff5f5" stroke="#C8432B" stroke-width="2"/>
      <text x="44" y="52" font-family="sans-serif" font-size="14" font-weight="700" fill="#C8432B">✕ 错误写法（上线后会裂图/没样式）</text>
      <text x="44" y="88" font-family="monospace" font-size="13" fill="#141414">&lt;img src="/assets/logo.png"&gt;</text>
      <text x="44" y="118" font-family="sans-serif" font-size="12.5" fill="#6D6A63">开头带斜杠 / 会找不到仓库子目录里的图片</text>
      <rect x="376" y="20" width="320" height="160" rx="8" fill="#eef6ee" stroke="#1a7f37" stroke-width="2"/>
      <text x="396" y="52" font-family="sans-serif" font-size="14" font-weight="700" fill="#1a7f37">✓ 正确写法（相对路径，直接可用）</text>
      <text x="396" y="88" font-family="monospace" font-size="13" fill="#141414">&lt;img src="assets/logo.png"&gt;</text>
      <text x="396" y="118" font-family="sans-serif" font-size="12.5" fill="#6D6A63">同时确认仓库根目录有小写的 index.html</text>
    </svg>`
  };

  const MODULES = [
    {
      id: "overview", shortTitle: "选型指南", coverDesc: "3 种免费方式怎么选", cat: "prep", num: "01",
      title: "新手先看：3 种免费上线方式怎么选？",
      sub: "OVERVIEW / 01 · 新手选型",
      meta: "第 1 课 · 完全零基础 · 30 秒看懂选哪一种",
      accent: "#1F3FB0",
      syn: "把做好的网页发到网上，根本不用花钱买服务器！目前最实用、完全免费的上线方式有 3 种，按“谁来看”和“有没有代理”挑一种就行：",
      links: [
        { label: "打开 GitHub 官网", url: "https://github.com/", primary: true },
        { label: "打开飞书妙搭平台", url: "https://miaoda.feishu.cn/" },
        { label: "打开 Cloudflare 控制台", url: "https://dash.cloudflare.com/" }
      ],
      steps: [
        { title: "方式一：GitHub Pages（已经有 HTML 网页文件首选）", desc: "如果网页是 AI 写的纯静态 HTML 页面（无数据库），把文件上传到公开仓库并打开 Pages 开关，即可生成 <code>https://用户名.github.io/仓库名/</code>。", linkText: "新建 GitHub 仓库 →", linkUrl: "https://github.com/new" },
        { title: "方式二：飞书妙搭（只有一个想法、希望国内快速打开首选）", desc: "如果还没有现成代码，或主要给国内同事、客户看，直接用「飞书妙搭」输入需求生成页面并发布，无需装 Git。", linkText: "打开飞书妙搭平台 →", linkUrl: "https://miaoda.feishu.cn/" },
        { title: "方式三：Cloudflare Pages（已有代码仓库且需免费后端/不限流）", desc: "免费且不限流量，支持 D1 数据库。部分国内网络下控制台或访问可能受限，若打不开可改用方式一或方式二。", linkText: "打开 Cloudflare 控制台 →", linkUrl: "https://dash.cloudflare.com/" }
      ],
      prompt: "我完全不懂代码，现在有一个做好的网页项目想免费上线。请帮我看看项目文件夹，告诉我它最适合用 GitHub Pages、飞书妙搭还是 Cloudflare Pages？",
      credit: "第 1 课 · 你只负责点击，技术判断全交给 AI"
    },
    {
      id: "network", shortTitle: "网络代理", coverDesc: "分清何时开代理", cat: "prep", num: "02",
      title: "网络环境说明：什么时候要开代理？",
      sub: "NETWORK / 02 · 国内访问与代理",
      meta: "第 2 课 · 避开“打不开”的坑",
      accent: "#C8432B",
      syn: "很多新手明明每一步都点对了，最后却打不开页面，90% 是因为没分清哪些网站需要开代理（翻墙软件）、哪些不用。",
      links: [
        { label: "打开 GitHub 官网", url: "https://github.com/", primary: true },
        { label: "打开飞书妙搭平台", url: "https://miaoda.feishu.cn/" }
      ],
      steps: [
        { title: "操作 GitHub / Cloudflare 后台时：建议开代理", desc: "注册账号、登录后台或用 AI 往 GitHub 推送代码（<code>git push</code>）时，如果一直转圈或报超时错误，打开代理会更稳定；如果只用网页拖拽上传，一般直连或开代理均可。" },
        { title: "使用「飞书妙搭」时：无需代理", desc: "飞书妙搭是国内平台，登录、搭建与发布都不需要代理。", linkText: "打开飞书妙搭平台 →", linkUrl: "https://miaoda.feishu.cn/" },
        { title: "访客访问你上线的网站时：通常不用开代理", desc: "GitHub Pages（<code>*.github.io</code>）在国内大部分地区可以直接打开；飞书妙搭由目标读者按你设置的权限直接打开。" }
      ],
      prompt: "我在上传代码到 GitHub 时总是失败，提示连接超时。我的电脑是【macOS / Windows】，代理软件是【Clash / 无】。请一步步教我怎么解决。",
      credit: "第 2 课 · 先分清网络，少走一半弯路"
    },
    {
      id: "prep", shortTitle: "上线体检", coverDesc: "首页与相对路径检查", cat: "prep", num: "03",
      title: "上线前 30 秒体检：别让首页变 404 或裂图",
      sub: "CHECKLIST / 03 · 上线前准备",
      meta: "第 3 课 · 检查 index.html 与图片路径",
      accent: "#1F3FB0",
      syn: "在把网站发到 GitHub 之前，只要检查 2 个地方：根目录有没有小写的 index.html，以及图片路径有没有多写开头的斜杠。",
      links: [
        { label: "新建 GitHub 仓库", url: "https://github.com/new", primary: true },
        { label: "查看本教程示例仓库", url: "https://github.com/" }
      ],
      steps: [
        { title: "检查 1：必须有一个叫 index.html 的首页文件", desc: "浏览器打开网址时默认只认 <code>index.html</code>（全小写）。如果你的首页叫 <code>home.html</code>，上线后会显示 404 找不到页面。" },
        { title: "检查 2：图片和样式要用「相对路径」", desc: "看下图对比：千万不要写成 <code>/assets/xxx.png</code>（开头带斜杠），要去掉开头的斜杠写成 <code>assets/xxx.png</code>。", svg: UI_MOCK.pathCheck, caption: "图解：去掉路径最前面的斜杠 / ，保证 GitHub Pages 不裂图" },
        { title: "检查 3：不会命令行怎么把文件传上 GitHub？直接网页拖拽！", desc: "新建公开仓库后，点击仓库页面里的 <code>uploading an existing file</code>（或右上角 <code>Add file → Upload files</code>），把本地的 <code>index.html</code> 和 <code>assets</code> 文件夹直接拖进去，点底部绿色按钮 <code>Commit changes</code> 即可。", linkText: "直达：新建 GitHub 公开仓库 →", linkUrl: "https://github.com/new" }
      ],
      prompt: "请帮我检查当前项目：1. 根目录有没有小写的 index.html？2. HTML/CSS 里的图片和资源路径有没有带开头的斜杠 / ？如果有请直接帮我改成相对路径。",
      credit: "第 3 课 · 体检做完，上线一次性成功"
    },
    {
      id: "ghpages", shortTitle: "GitHub 上线", coverDesc: "从网页文件到公开网址", cat: "github", num: "04",
      title: "方式一：GitHub Pages 完整上线路线（附标注图）",
      sub: "METHOD 01 / 04 · GITHUB PAGES",
      meta: "第 4 课 · 上传文件 → 开启 Pages → 复制网址 → 验收",
      accent: "#1F3FB0",
      syn: "完整闭环路线：把网页文件传到公开仓库 → 开启 Pages → 拿到正式网址 → 无痕窗口验收。跟着下面 4 步点哪里、填什么，做完就能发给别人访问。",
      links: [
        { label: "新建 GitHub 仓库", url: "https://github.com/new", primary: true },
        { label: "查看 Pages 官方文档", url: "https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" },
        { label: "查看 Actions 官方文档", url: "https://docs.github.com/zh/actions" }
      ],
      steps: [
        { title: "第 1 步：上传 index.html 和图片资源到公开仓库", desc: "点上方「新建 GitHub 仓库」，填个仓库名并选 <code>Public</code>（公开）。创建后点击页面里的 <code>uploading an existing file</code>，把本地 <code>index.html</code> 和 <code>assets</code> 拖进去，点底部绿色按钮 <code>Commit changes</code>。", done: "在仓库文件列表里能看到 index.html。", linkText: "打开新建 GitHub 仓库页 →", linkUrl: "https://github.com/new" },
        { title: "第 2 步：进入你的仓库 Settings → Pages 选分支并保存", desc: "在你自己仓库主页顶部点 ① <code>Settings</code> → 左侧点 ② <code>Pages</code> → Source 保持 <code>Deploy from a branch</code> → Branch 选 <code>main</code> 和 <code>/ (root)</code> → 点 ③ <code>Save</code>。", svg: UI_MOCK.ghSettings, caption: "标注图：按 ① Settings → ② Pages → ③ 选 main + /(root) 点 Save（点击可放大）", done: "Branch 显示 main 且页面提示已保存。", linkText: "查看 Pages 官方文档 →", linkUrl: "https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" },
        { title: "第 3 步：等 1~2 分钟刷新，看到绿色提示条即成功", desc: "刷新当前 Pages 设置页，顶部出现 <code>Your site is live at https://你的用户名.github.io/仓库名/</code> 就说明上线成功，点击 <code>Visit site</code> 复制正式网址。", svg: UI_MOCK.ghLive, done: "出现 Your site is live at... 绿色提示条且 Visit site 可打开。", caption: "标注图：看到 Your site is live at... 即为上线成功（点击可放大）" },
        { title: "第 4 步：用浏览器无痕窗口 + 手机打开验收", desc: "把正式网址放到浏览器无痕窗口和手机浏览器里打开，确认不用登录也能看、图片没裂、手机不横向晃动。" }
      ],
      prompt: "我已经把代码放到 GitHub 仓库【填仓库地址】，请先帮我检查根目录是否有小写的 index.html、图片是否为相对路径，并告诉我 Settings → Pages 的 Branch 应该选哪一项（先说明再操作）。",
      credit: "第 4 课 · 方式一：从上传到验收完整闭环"
    },
    {
      id: "actions", shortTitle: "框架构建", coverDesc: "React / Vue 自动打包", cat: "github", num: "05",
      title: "进阶：如果是 React / Vue / Vite 项目怎么办？",
      sub: "GITHUB ACTIONS / 05 · 框架自动构建",
      meta: "第 5 课 · 方式一进阶 · 交给 AI 配工作流",
      accent: "#141414",
      syn: "如果文件夹里有 package.json（而不是单个 index.html），直接选分支上线会白屏。这种项目让 AI 配好 GitHub Actions 自动打包即可。",
      links: [
        { label: "打开 Actions 查看进度", url: "https://docs.github.com/zh/actions", primary: true },
        { label: "GitHub Pages 设置页", url: "https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" }
      ],
      steps: [
        { title: "第 1 步：把下面提示词发给 AI，让它自动配好工作流", desc: "把仓库地址发给 AI，让它生成 <code>.github/workflows/deploy.yml</code> 并推到 GitHub，再把 Pages 的 Source 改为 <code>GitHub Actions</code>。" },
        { title: "第 2 步：去 Actions 页面看是不是绿色对勾", desc: "推送后点开仓库顶部 <code>Actions</code>，绿色对勾（✓）代表上线成功；红色叉号（✕）点进去把报错复制给 AI。", svg: UI_MOCK.ghActions, caption: "标注图：绿色对勾代表成功，红色叉号复制日志给 AI（点击可放大）", linkText: "直达 Actions 状态页 →", linkUrl: "https://docs.github.com/zh/actions" }
      ],
      prompt: "我的项目里有 package.json（是 Vite/React/Vue 框架项目），请帮我配置好 base 路径和 .github/workflows/deploy.yml 自动部署到 GitHub Pages，并帮我推送上去。",
      credit: "第 5 课 · 框架项目全自动打包发布"
    },
    {
      id: "feishu", shortTitle: "飞书发布", coverDesc: "用想法生成可分享网页", cat: "feishu", num: "06",
      title: "用飞书妙搭发布网页",
      sub: "METHOD 02 / 06 · 飞书妙搭",
      meta: "第 6 课 · 国内秒开 · 不用装 Git · 附真实截图",
      accent: "#1F3FB0",
      syn: "准备一个飞书账号和一段网页需求。完成后，你会拿到一个可分享的链接。",
      links: [
        { label: "打开飞书妙搭平台", url: "https://miaoda.feishu.cn/", primary: true },
        { label: "查看飞书官方图文教程", url: "https://www.feishu.cn/content/article/7592171136612306139" }
      ],
      steps: [
        { title: "描述你要做的网页", desc: "打开飞书妙搭并登录，在输入框写清楚网页给谁看、要展示什么，选择搭建模式后生成。", done: "妙搭生成了可以打开的网页预览。", img: "assets/feishu-step1-create.png", caption: "真实截图 1：输入需求、选择搭建模式（点击可放大）", linkText: "打开飞书妙搭平台 →", linkUrl: "https://miaoda.feishu.cn/" },
        { title: "预览桌面与手机效果", desc: "检查生成后的页面内容（如图为团建活动网页示例），确认按钮文字和手机端排版无误。", done: "电脑端和手机端页面都显示完整、无错位。", img: "assets/feishu-step2-preview.png", caption: "真实截图 2：成品效果预览（点击可放大）" },
        { title: "发布并确认权限", desc: "点击右上角「发布」，设置可见范围后复制链接，请一位目标读者打开，确认权限符合预期。", done: "目标读者在对应网络下能正常打开页面。", img: "assets/feishu-step3-publish.png", caption: "真实截图 3：发布面板与访问链接（点击可放大）", linkText: "查看飞书官方图文教程 →", linkUrl: "https://www.feishu.cn/content/article/7592171136612306139" }
      ],
      prompt: "我想把这套网页的内容搬到「飞书妙搭」上发布，请帮我把页面内容整理成清晰的模块文案和按钮链接清单，方便我直接填进飞书妙搭。",
      credit: "第 6 课 · 方式二：国内直连最稳定的方案"
    },
    {
      id: "cfpages", shortTitle: "Cloudflare 部署", coverDesc: "免费不限流托管", cat: "cf", num: "07",
      title: "方式三：Cloudflare Pages 图文上线（真实截图）",
      sub: "METHOD 03 / 07 · CLOUDFLARE PAGES",
      meta: "第 7 课 · 免费不限流 · 附真实中文后台截图",
      accent: "#C8432B",
      syn: "Cloudflare Pages 免费不限流量，下面每一步都附带真实后台截图，跟着红框点就行（部分网络下登录后台建议开代理）。",
      links: [
        { label: "打开 Cloudflare 控制台", url: "https://dash.cloudflare.com/", primary: true },
        { label: "查看构建配置文档", url: "https://developers.cloudflare.com/pages/configuration/build-configuration/" }
      ],
      steps: [
        { title: "可选（第 0 步）：如习惯中文界面，可先切换为简体中文", desc: "默认英文界面不影响后续操作；如果你想看中文菜单，登录 Cloudflare 后点击右上角头像图标 → 找到 <code>Language</code> → 选择 <code>简体中文</code>（以下截图均基于中文界面）。", img: "assets/new-cf-user-menu.png", caption: "可选截图 A：点击右上角头像图标打开用户菜单（点击可放大）" },
        { title: "可选：在语言子菜单中点击「简体中文」", desc: "选中「简体中文」后，界面菜单会立刻切换为中文。", img: "assets/new-cf-language-settings.png", caption: "可选截图 B：选择「简体中文」（点击可放大）" },
        { title: "第 1 步：正式开始——左侧进入「计算 → Workers 和 Pages」", desc: "在左侧菜单展开「计算」（Workers & Pages），点击「Workers 和 Pages」。", img: "assets/new-cf-workers-pages-full.png", caption: "真实截图 1：左侧菜单「计算 → Workers 和 Pages」入口（点击可放大）" },
        { title: "第 2 步：点击右上角「创建应用程序」", desc: "进入后点击右上角蓝色的「创建应用程序」按钮。", img: "assets/new-cf-workers-pages.png", caption: "真实截图 2：右上角「创建应用程序」按钮位置（点击可放大）" },
        { title: "第 3 步：点「Continue with GitHub」或底部 Pages 入口", desc: "点击「Continue with GitHub」，或拉到底部点「想要部署 Pages？开始使用」。", img: "assets/new-cf-create-page-full.png", caption: "真实截图 3：选择「Continue with GitHub」（点击可放大）" },
        { title: "第 4 步：导入 Git 仓库并填写构建命令与输出目录", desc: "授权并选中你的 GitHub 仓库后，按项目类型对照填写：<br>• <strong>纯 HTML 网站</strong>：构建命令留空，输出目录填 <code>/</code>（或留空）<br>• <strong>Vite / React / Vue 项目</strong>：构建命令填 <code>npm run build</code>，输出目录填 <code>dist</code>", img: "assets/new-cf-pages-create.png", caption: "真实截图 4：导入现有 Git 存储库（点击可放大）", linkText: "查看 Cloudflare 构建配置文档 →", linkUrl: "https://developers.cloudflare.com/pages/configuration/build-configuration/" },
        { title: "第 5 步：查看部署列表与正式网址并验收", desc: "点击「保存并部署」后，在「部署」列表看到绿色成功状态即可复制 <code>https://xxx.pages.dev</code> 正式地址，用无痕窗口和手机试开验收。", img: "assets/new-cf-pages-deployments-list.png", caption: "真实截图 5：Pages 部署记录与状态列表（点击可放大）" }
      ],
      prompt: "我要把 GitHub 仓库【填仓库地址】部署到 Cloudflare Pages，请用大白话告诉我：1. 构建命令填什么？2. 输出目录填什么？",
      credit: "第 7 课 · 方式三：Cloudflare Pages 真实截图指南"
    },
    {
      id: "cfd1", shortTitle: "D1 与令牌", coverDesc: "数据库与自动密钥", cat: "cf", num: "08",
      title: "Cloudflare D1 数据库与 API 令牌（真实截图）",
      sub: "BACKEND & TOKEN / 08 · 数据库与密钥",
      meta: "第 8 课 · 方式三进阶 · 仅需要后端时看",
      accent: "#C8432B",
      syn: "纯展示网站可跳过本课！只有网站需要保存数据（搜索/登录/留言），或想把密钥给 AI 自动部署 Cloudflare 时才需要看。",
      links: [
        { label: "直达 Cloudflare API 令牌页", url: "https://dash.cloudflare.com/profile/api-tokens", primary: true },
        { label: "直达 Cloudflare 控制台", url: "https://dash.cloudflare.com/" }
      ],
      steps: [
        { title: "第 1 步：创建 D1 数据库", desc: "左侧菜单点「存储和数据库 → D1 SQLite 数据库」，创建数据库并输入名称（如 <code>zhixin-logs</code>）。", img: "assets/new-cf-d1-create-form-detail.png", caption: "真实截图 1：输入数据库名称并创建 D1 数据库（点击可放大）" },
        { title: "第 2 步：回到 Pages 项目绑定数据库", desc: "进入 Pages 项目 → 设置 → 函数 → 绑定 → 添加 D1 数据库，变量名写代码约定名（如 <code>DB</code>），保存后重新部署。", img: "assets/new-cf-pages-bindings.png", caption: "真实截图 2：在 Pages 绑定区域添加 D1 数据库（点击可放大）" },
        { title: "第 3 步：申请 API Token（给 AI 的自动操作钥匙）", desc: "左侧「管理帐户 → 帐户 API 令牌」→ 创建令牌，勾选 Pages 编辑和 D1 编辑权限，然后点底部「继续以显示摘要」→「创建令牌」，创建后立刻复制保存（只显示一次）。", img: "assets/new-cf-create-token-full.png", caption: "真实截图 3：创建 API 令牌页面与权限配置（点击可放大）", linkText: "直达：Cloudflare API 令牌管理页 →", linkUrl: "https://dash.cloudflare.com/profile/api-tokens" },
        { title: "第 4 步：点击「审核令牌 / 创建令牌」完成生成", desc: "核对权限范围后点击页面底部的确认按钮即可生成 Token。", img: "assets/new-cf-token-review.png", caption: "真实截图 4：页面底部「审核令牌」按钮位置（点击可放大）" }
      ],
      prompt: "这是我的后端项目仓库【填地址】，请帮我确认 Cloudflare Pages 绑定 D1 数据库时，变量名应该填什么？",
      credit: "第 8 课 · 纯静态展示网站可跳过本课"
    },
    {
      id: "verify", shortTitle: "上线验收", coverDesc: "无痕与手机端检查", cat: "ops", num: "09",
      title: "上线后 1 分钟验收：电脑能看 ≠ 手机能看",
      sub: "QA CHECKLIST / 09 · 上线后验收",
      meta: "第 9 课 · 必做检查 · 避免发给别人打不开",
      accent: "#1F3FB0",
      syn: "看到后台提示成功只是第一步，把链接发给同事或客户前，花 1 分钟按下面 3 步验收一遍。",
      links: [
        { label: "打开本 SOP 正式网址验收", url: "https://pages.github.com/", primary: true },
        { label: "GitHub 服务状态监控", url: "https://www.githubstatus.com/" }
      ],
      steps: [
        { title: "1. 用浏览器的「无痕/隐私窗口」打开网址", desc: "用无痕窗口打开也能正常显示，才说明未登录的访客都能看到。" },
        { title: "2. 一定要用微信或手机浏览器打开看看", desc: "很多网页电脑上正常，手机上文字会挤在一起或出现左右晃动；有问题直接手机截图发给 AI 修改。" },
        { title: "3. 点一遍页面里的按钮、图片和链接", desc: "确认图片全都能显示出来、按钮点击都有反应、跳转地址无报错。" }
      ],
      prompt: "我的网站已经上线在【填网址】，但在手机浏览器打开时排版有点乱/有横向滚动条，请帮我修改移动端响应式样式并推送更新。",
      credit: "第 9 课 · 手机验证通过再发出去"
    },
    {
      id: "trouble", shortTitle: "报错排查", coverDesc: "404 与裂图快速修复", cat: "ops", num: "10",
      title: "遇到 404 或报错怎么办？（4 种常见情况）",
      sub: "TROUBLESHOOT / 10 · 新手排错",
      meta: "第 10 课 · 不要慌 · 不要反复点部署",
      accent: "#C8432B",
      syn: "遇到报错不要慌，也不要反复点重新部署。99% 的问题都在下面这 4 种情况里，对号入座或复制报错发给 AI。",
      links: [
        { label: "查看 Actions 报错日志", url: "https://docs.github.com/zh/actions", primary: true },
        { label: "检查 Pages 分支设置", url: "https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" }
      ],
      steps: [
        { title: "情况 1：打开显示 404（找不到网页）", desc: "刚点 Save 先等 1–2 分钟刷新；若还不行，检查仓库是否设为 <code>Public</code>、根目录是否有 <code>index.html</code>。" },
        { title: "情况 2：网页能打开，但排版全乱、图片全裂了", desc: "代码里图片路径开头多写了一个斜杠 <code>/</code>（参考第 3 课），让 AI 统一改成相对路径并推送即可。" },
        { title: "情况 3：改了代码推送后，网页还是老样子", desc: "浏览器缓存了旧页面。Mac 按 <code>Cmd + Shift + R</code>、Win 按 <code>Ctrl + Shift + R</code> 强制刷新即可。" },
        { title: "情况 4：Actions 或 Cloudflare 出现红色报错", desc: "点开红色报错记录，把红色文字复制发给 AI，AI 会帮你改好。", svg: UI_MOCK.ghActions, caption: "图解：在 Actions 页面找到红色叉号，复制日志发给 AI（点击可放大）" }
      ],
      prompt: "我的网站上线遇到问题（404 / 裂图 / 红色报错），仓库是【填地址】，网址是【填网址】，报错内容如下：\n【粘贴报错或描述现象】\n请直接帮我修好并推送。",
      credit: "第 10 课 · 报错截图发 AI，30 秒定位原因"
    },
    {
      id: "prompts", shortTitle: "AI 模板", coverDesc: "先预览再提交的提示词", cat: "ops", num: "11",
      title: "直接复制给 AI 用的万能提问模板",
      sub: "AI PROMPTS / 11 · 复制即用",
      meta: "第 11 课 · 不会写代码也能轻松维护",
      accent: "#1F3FB0",
      syn: "不用记专业术语。以后新上线网站、改文字图片或排查故障，直接复制下面模板发给 AI 最省事。",
      links: [
        { label: "我的 GitHub 仓库列表", url: "https://github.com/?tab=repositories", primary: true },
        { label: "生成新的推送 Token", url: "https://github.com/settings/tokens/new?description=ai-deploy&scopes=repo" }
      ],
      steps: [
        { title: "技巧 1：一次给齐 3 样东西", desc: "把<strong>仓库地址 + 网站链接 + 你想改什么/报错截图</strong>一起发给 AI，AI 能一次性搞定。" },
        { title: "技巧 2：明确让 AI 帮你推送到 GitHub", desc: "在最后加上“请改好后直接帮我提交并推送到 GitHub”，AI 就会自动完成代码提交。" }
      ],
      prompt: "我想更新已经上线的网站：\n仓库地址：【填你的 GitHub 仓库地址】\n网站地址：【填你的上线网址】\n我想修改的内容：【比如：把首页标题改成…… / 增加一个按钮】\n\n请先帮我修改并给出本地预览效果，说明改了哪些文件，等我确认后再提交并推送到 main 分支。",
      credit: "第 11 课 · 模板在手，改版不求人"
    },
    {
      id: "maintain", shortTitle: "维护回退", coverDesc: "日常改版与安全撤回", cat: "ops", num: "12",
      title: "以后怎么改网站内容？如何退回旧版？",
      sub: "MAINTENANCE / 12 · 更新与回退",
      meta: "第 12 课 · 推送即更新 · 改坏可随时撤回",
      accent: "#141414",
      syn: "无论是 GitHub Pages 还是 Cloudflare Pages，以后改完代码推送到 GitHub 的 main 分支，1~2 分钟后网站就会自动变成新版！",
      links: [
        { label: "查看仓库历史提交记录", url: "https://github.com/", primary: true },
        { label: "Pages 设置页", url: "https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" }
      ],
      steps: [
        { title: "日常更新：只需要推送到 main 分支", desc: "不用再进 Settings 重新配置。让 AI 推送新代码到 <code>main</code> 分支后，等 1~2 分钟刷新网页即可。" },
        { title: "飞书妙搭更新：画布修改后点「发布」", desc: "在飞书妙搭编辑器里改好文字或图片，再点一次右上角「发布」即可覆盖上线。" },
        { title: "万一改坏了怎么办？随时回退", desc: "GitHub 会记住每一次修改。改坏时直接让 AI 帮你“回退到上一个正常版本并推送”，网站就能恢复原样。" }
      ],
      prompt: "刚才更新上去的新版本有问题，请帮我用 git 回退到上一个正常的版本，并推送到 GitHub 让网站恢复。",
      credit: "第 12 课 · 恭喜你已经掌握全部上线流程"
    }
  ];

  const CAT_TARGET = { all: 0, prep: 0, github: 3, feishu: 5, cf: 6, ops: 8 };
  const stage = document.getElementById("stage");
  const shelf = document.getElementById("shelf");
  const tapes = [];
  const N = MODULES.length;
  const TOTAL = N * 2;

  for (let copy = 0; copy < 2; copy++) {
    for (let i = 0; i < N; i++) {
      const m = MODULES[i];
      const v = copy * N + i;
      const el = document.createElement("div");
      el.className = "tape";
      el.dataset.v = v;
      el.style.setProperty("--accent", m.accent);
      el.innerHTML = `
        <div class="face sp">
          <div class="sp-bar"></div>
          <div class="sp-num">${m.num}</div>
          <div class="sp-title">${m.shortTitle}</div>
          <div class="sp-tag">SOP</div>
        </div>
        <div class="face cv">
          <div class="cv-top">
            <div class="cv-mod">MODULE ${m.num}</div>
            <div class="cv-title">${m.shortTitle}</div>
            <div class="cv-meta">${m.coverDesc}</div>
          </div>
          <div class="cv-art"><div class="cv-badge">${m.num}</div></div>
          <div class="cv-foot">
            <span>点击打开图文教程 →</span>
            <span class="cv-pill">FREE</span>
          </div>
        </div>`;
      stage.appendChild(el);
      tapes.push({ v, i, el });
    }
  }

  let H = 0, ws = 0, d = 0, gap = 0, W = window.innerWidth;
  function measure() {
    W = window.innerWidth;
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;left:-9999px;height:var(--H);visibility:hidden;";
    document.body.appendChild(probe);
    H = probe.getBoundingClientRect().height || 320;
    probe.remove();
    ws = H * 142 / 840;
    d = H * 474 / 900;
    gap = H * 0.035;
    stage.style.setProperty("--ws", ws + "px");
    stage.style.setProperty("--d", d + "px");
    updateTabs();
    renderShelf();
  }

  let s = 3, T = 3, active = -1;
  let dragging = false, dragMoved = false, dragStartX = 0, dragT0 = 0, wheelTimer = null;
  let rafId = null, lastTime = 0;

  const capTitle = document.getElementById("capTitle");
  const capSub = document.getElementById("capSub");
  const capYear = document.getElementById("capYear");
  const capLinks = document.getElementById("capLinks");
  const tabInd = document.getElementById("tabInd");
  const tabBtns = [...document.querySelectorAll(".tab")];
  const detail = document.getElementById("detail");
  const posterNav = document.getElementById("posterNav");
  const lightbox = document.getElementById("lightbox");

  function updateTabs(idx = active) {
    if (idx < 0) return;
    const cat = MODULES[idx].cat;
    const activeBtn = tabBtns.find(b => b.dataset.cat === cat) || tabBtns[0];
    tabBtns.forEach(b => b.classList.toggle("is-active", b === activeBtn));
    tabInd.style.width = activeBtn.offsetWidth + "px";
    tabInd.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  }

  function setActive(idx) {
    if (idx === active) return;
    active = idx;
    const m = MODULES[idx];
    capTitle.textContent = m.title;
    capSub.textContent = m.sub;
    capYear.textContent = m.meta;
    capLinks.innerHTML = `<button class="cap-link solid lbl" type="button" id="openCapBtn">打开本课</button>`;
    document.getElementById("openCapBtn").addEventListener("click", () => openDetail(active));
    updateTabs(idx);
  }

  function smoothstep(x) { return x * x * (3 - 2 * x); }
  function B(r) { return Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) * 0.5 : (r > 0 ? 0.5 : -0.5); }

  function renderShelf() {
    const curIdx = ((Math.round(s) % N) + N) % N;
    setActive(curIdx);
    const maxVis = W / 2 + 1.5 * d;

    for (const t of tapes) {
      let r = ((t.v - s) % TOTAL + TOTAL) % TOTAL;
      if (r > TOTAL / 2) r -= TOTAL;
      const x = r * (ws + gap) + (d - ws + 1.6 * gap) * B(r);
      if (Math.abs(x) > maxVis) { t.el.style.visibility = "hidden"; continue; }
      t.el.style.visibility = "visible";
      const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
      const ry = -90 * o;
      const rz = -4.2 * o;
      const z = o * 0.18 * H;
      const y = -o * 0.02 * H;
      t.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateZ(${rz.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      t.el.style.zIndex = Math.round(100 - Math.abs(r) * 4);
    }
  }

  function startLoop() {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const k = dragging ? 22 : 9;
    const diff = T - s;
    if (Math.abs(diff) < 0.001 && !dragging) {
      s = T;
      renderShelf();
      rafId = null;
      return;
    }
    s += diff * (1 - Math.exp(-k * dt));
    if (s > N * 3 || s < -N * 3) {
      const shift = Math.round(s / N) * N;
      s -= shift; T -= shift;
    }
    renderShelf();
    rafId = requestAnimationFrame(tick);
  }

  function moveTo(newT) { T = newT; startLoop(); }

  shelf.addEventListener("pointerdown", e => {
    if (detail.classList.contains("is-open")) return;
    dragging = true; dragMoved = false; dragStartX = e.clientX; dragT0 = T;
    shelf.classList.add("is-dragging");
    shelf.setPointerCapture(e.pointerId);
    startLoop();
  });
  shelf.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 12) dragMoved = true;
    if (dragMoved) moveTo(dragT0 - dx / (ws + gap));
  });
  shelf.addEventListener("pointerup", e => {
    if (!dragging) return;
    dragging = false;
    shelf.classList.remove("is-dragging");
    if (dragMoved) moveTo(Math.round(T));
    else {
      const tapeEl = e.target.closest(".tape");
      if (tapeEl) {
        const v = Number(tapeEl.dataset.v);
        let r = ((v - s) % TOTAL + TOTAL) % TOTAL;
        if (r > TOTAL / 2) r -= TOTAL;
        if (Math.abs(r) < 0.5) openDetail(active);
        else moveTo(Math.round(T + r));
      }
    }
  });

  shelf.addEventListener("wheel", e => {
    if (detail.classList.contains("is-open")) return;
    e.preventDefault();
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    moveTo(T + (delta / (ws + gap)) * 0.45);
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => moveTo(Math.round(T)), 140);
  }, { passive: false });

  document.getElementById("prevBtn").addEventListener("click", () => moveTo(Math.round(T) - 1));
  document.getElementById("nextBtn").addEventListener("click", () => moveTo(Math.round(T) + 1));

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetIdx = CAT_TARGET[btn.dataset.cat] ?? 0;
      const curMod = ((Math.round(T) % N) + N) % N;
      let diff = targetIdx - curMod;
      if (diff > N / 2) diff -= N;
      if (diff < -N / 2) diff += N;
      moveTo(Math.round(T) + diff);
    });
  });

  window.addEventListener("keydown", e => {
    const lbOpen = lightbox.classList.contains("is-open");
    const isOpen = detail.classList.contains("is-open");
    if (e.key === "Escape" && lbOpen) lightbox.classList.remove("is-open");
    else if (e.key === "Escape" && isOpen) closeDetail();
    else if (e.key === "ArrowLeft" && !isOpen) moveTo(Math.round(T) - 1);
    else if (e.key === "ArrowRight" && !isOpen) moveTo(Math.round(T) + 1);
    else if (e.key === "Enter" && !isOpen && document.activeElement === document.body) openDetail(active);
  });

  function renderDetailContent(idx) {
    const m = MODULES[idx];
    document.getElementById("dSub").textContent = m.sub;
    document.getElementById("dTitle").textContent = m.title;
    document.getElementById("dMeta").textContent = m.meta;
    document.getElementById("dSyn").textContent = m.syn;
    document.getElementById("dLinks").innerHTML = m.links.map(l =>
      `<a class="d-btn lbl ${l.primary ? "primary" : ""}" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`
    ).join("");
    document.getElementById("dSteps").innerHTML = m.steps.map((st, i) => {
      const media = st.img
        ? `<div class="step-shot" data-cap="${st.caption || st.title}"><img src="${st.img}" alt="${st.title}" loading="lazy"><div class="shot-cap">${st.caption || st.title}</div></div>`
        : (st.svg ? `<div class="step-shot" data-cap="${st.caption || st.title}">${st.svg}<div class="shot-cap">${st.caption || st.title}</div></div>` : "");
      const stepUrl = st.linkUrl ? `<a class="step-link" href="${st.linkUrl}" target="_blank" rel="noopener noreferrer">${st.linkText}</a>` : "";
      const doneHtml = st.done ? `<div class="step-done"><span class="done-tag">完成标志</span><span>${st.done}</span></div>` : "";
      return `<div class="step-card">
        <div class="step-head"><div class="step-num">${i + 1}</div><div class="step-title">${st.title}</div></div>
        <div class="step-desc">${st.desc}</div>
        ${doneHtml}
        ${stepUrl}
        ${media}
      </div>`;
    }).join("");
    document.getElementById("dPromptText").textContent = m.prompt;
    document.getElementById("dCredit").textContent = m.credit;

    posterNav.innerHTML = MODULES.map((item, i) =>
      `<li><button class="poster-nav-btn ${i === idx ? "is-cur" : ""}" data-idx="${i}">${item.num} · ${item.shortTitle}</button></li>`
    ).join("");
    posterNav.querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => {
        const nextIdx = Number(b.dataset.idx);
        moveTo(nextIdx);
        openDetail(nextIdx);
      });
    });
  }

  function openDetail(idx = active, updateHash = true) {
    renderDetailContent(idx);
    detail.scrollTop = 0;
    detail.classList.add("is-open");
    if (updateHash && MODULES[idx]) {
      history.replaceState(null, "", "#" + MODULES[idx].id);
    }
  }
  function closeDetail() {
    detail.classList.remove("is-open");
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }

  document.querySelectorAll("[data-entry]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = MODULES.findIndex(m => m.id === btn.dataset.entry);
      if (idx >= 0) {
        s = idx; T = idx;
        renderShelf();
        openDetail(idx);
      }
    });
  });

  document.getElementById("copyLessonLinkBtn").addEventListener("click", () => {
    const id = MODULES[active]?.id || "";
    const url = location.origin + location.pathname + (id ? "#" + id : "");
    navigator.clipboard?.writeText(url);
    const btn = document.getElementById("copyLessonLinkBtn");
    btn.textContent = "已复制链接 ✓";
    setTimeout(() => { btn.textContent = "复制本课链接"; }, 1400);
  });

  function openFromHash() {
    const id = location.hash.replace(/^#/, "");
    if (!id) return;
    const idx = MODULES.findIndex(m => m.id === id);
    if (idx >= 0) {
      s = idx; T = idx;
      renderShelf();
      openDetail(idx, false);
    }
  }
  window.addEventListener("hashchange", openFromHash);

  document.getElementById("closeBtn").addEventListener("click", closeDetail);
  document.getElementById("copyBtn").addEventListener("click", () => {
    navigator.clipboard?.writeText(document.getElementById("dPromptText").textContent || "");
    const btn = document.getElementById("copyBtn");
    btn.textContent = "已复制";
    setTimeout(() => { btn.textContent = "复制提示词"; }, 1200);
  });

  let lbZoomed = false;
  const zoomBtn = document.getElementById("zoomToggleBtn");
  function setLbZoom(zoomed) {
    lbZoomed = zoomed;
    const el = document.querySelector("#lightboxMedia img, #lightboxMedia svg");
    if (el) el.style.width = zoomed ? "200%" : "100%";
    zoomBtn.textContent = zoomed ? "还原 1×" : "放大 2×";
  }
  zoomBtn.addEventListener("click", () => setLbZoom(!lbZoomed));

  document.addEventListener("click", e => {
    const shot = e.target.closest(".step-shot");
    if (shot) {
      const media = shot.querySelector("img, svg");
      if (media) {
        document.getElementById("lightboxCap").textContent = shot.dataset.cap || "图片预览（支持双指缩放/拖动）";
        document.getElementById("lightboxMedia").innerHTML = media.outerHTML;
        setLbZoom(false);
        lightbox.classList.add("is-open");
      }
    }
  });
  document.getElementById("lightboxClose").addEventListener("click", () => lightbox.classList.remove("is-open"));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.classList.remove("is-open"); });

  window.addEventListener("resize", measure);
  measure();
  openFromHash();
})();
