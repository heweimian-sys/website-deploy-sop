(() => {
  const UI_MOCK = {
    ghSettings: `<svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="340" fill="#f6f8fa"/>
      <rect width="720" height="48" fill="#ffffff" stroke="#d0d7de"/>
      <text x="24" y="30" font-family="sans-serif" font-size="14" font-weight="600" fill="#1e3219">heweimian-sys / website-deploy-sop</text>
      <rect x="275" y="14" width="52" height="22" rx="11" fill="#9aff00" stroke="#1e3219" stroke-width="1.5"/>
      <text x="301" y="29" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="600" fill="#1e3219">Public</text>
      <rect x="0" y="48" width="720" height="42" fill="#ffffff" stroke="#d0d7de"/>
      <text x="26" y="74" font-family="sans-serif" font-size="13" fill="#656d76">Code</text>
      <text x="86" y="74" font-family="sans-serif" font-size="13" fill="#656d76">Issues</text>
      <text x="155" y="74" font-family="sans-serif" font-size="13" fill="#656d76">Pull requests</text>
      <text x="264" y="74" font-family="sans-serif" font-size="13" fill="#656d76">Actions</text>
      <rect x="336" y="54" width="78" height="30" rx="6" fill="#f7eef1" stroke="#f66a06" stroke-width="2.5"/>
      <text x="375" y="74" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#f66a06">Settings</text>
      <circle cx="416" cy="54" r="11" fill="#f66a06"/><text x="416" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">1</text>
      <rect x="24" y="108" width="180" height="210" fill="#ffffff" stroke="#d0d7de" rx="6"/>
      <text x="40" y="136" font-family="sans-serif" font-size="12" fill="#656d76">General</text>
      <text x="40" y="166" font-family="sans-serif" font-size="12" fill="#656d76">Collaborators</text>
      <rect x="32" y="182" width="164" height="32" rx="6" fill="#e9f3eb" stroke="#1ad1e6" stroke-width="2.5"/>
      <text x="44" y="202" font-family="sans-serif" font-size="13" font-weight="700" fill="#1e3219">Pages</text>
      <circle cx="196" cy="182" r="11" fill="#1ad1e6"/><text x="196" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3219">2</text>
      <rect x="224" y="108" width="472" height="210" fill="#ffffff" stroke="#1ad1e6" rx="6"/>
      <text x="246" y="138" font-family="sans-serif" font-size="16" font-weight="600" fill="#1e3219">GitHub Pages</text>
      <text x="246" y="166" font-family="sans-serif" font-size="12" fill="#656d76">Build and deployment → Source</text>
      <rect x="246" y="176" width="210" height="30" rx="6" fill="#f6f8fa" stroke="#d0d7de"/>
      <text x="258" y="196" font-family="sans-serif" font-size="12" fill="#1e3219">Deploy from a branch ▾</text>
      <text x="246" y="230" font-family="sans-serif" font-size="12" fill="#656d76">Branch</text>
      <rect x="246" y="240" width="96" height="32" rx="6" fill="#f6f8fa" stroke="#1ad1e6" stroke-width="2"/>
      <text x="260" y="260" font-family="sans-serif" font-size="12" font-weight="600" fill="#1e3219">main ▾</text>
      <rect x="352" y="240" width="106" height="32" rx="6" fill="#f6f8fa" stroke="#1ad1e6" stroke-width="2"/>
      <text x="366" y="260" font-family="sans-serif" font-size="12" font-weight="600" fill="#1e3219">/ (root) ▾</text>
      <rect x="470" y="240" width="76" height="32" rx="6" fill="#9aff00" stroke="#1e3219" stroke-width="1.5"/>
      <text x="508" y="260" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#1e3219">Save</text>
      <circle cx="546" cy="240" r="11" fill="#f66a06"/><text x="546" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">3</text>
    </svg>`,
    ghLive: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="190" fill="#ffffff"/>
      <rect x="24" y="24" width="672" height="142" rx="10" fill="#ffffff" stroke="#1ad1e6" stroke-width="2"/>
      <rect x="44" y="44" width="632" height="46" rx="6" fill="#e9f3eb" stroke="#1e3219"/>
      <text x="60" y="72" font-family="sans-serif" font-size="14" font-weight="600" fill="#1e3219">✓ Your site is live at https://你的用户名.github.io/仓库名/</text>
      <rect x="44" y="106" width="128" height="36" rx="5" fill="#9aff00" stroke="#1e3219"/>
      <text x="108" y="129" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#1e3219">Visit site ↗</text>
      <text x="190" y="129" font-family="sans-serif" font-size="13" fill="#243f42">等待 1~2 分钟后刷新页面，点击此按钮即可访问！</text>
    </svg>`,
    ghActions: `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="220" fill="#ffffff"/>
      <rect x="24" y="20" width="672" height="180" rx="10" fill="#ffffff" stroke="#1ad1e6"/>
      <text x="44" y="52" font-family="sans-serif" font-size="14" font-weight="600" fill="#1e3219">仓库顶部 → Actions（查看每次上线是否成功）</text>
      <rect x="44" y="70" width="632" height="44" rx="6" fill="#e9f3eb" stroke="#1e3219"/>
      <circle cx="68" cy="92" r="10" fill="#9aff00" stroke="#1e3219"/><text x="68" y="96" text-anchor="middle" font-size="12" fill="#1e3219">✓</text>
      <text x="90" y="97" font-family="sans-serif" font-size="13" font-weight="600" fill="#1e3219">pages build and deployment · 绿色对勾 = 已成功上线</text>
      <rect x="44" y="126" width="632" height="44" rx="6" fill="#f7eef1" stroke="#42242e"/>
      <circle cx="68" cy="148" r="10" fill="#f66a06"/><text x="68" y="152" text-anchor="middle" font-size="12" fill="#fff">✕</text>
      <text x="90" y="153" font-family="sans-serif" font-size="13" font-weight="600" fill="#42242e">构建失败 = 点进去把红色报错复制给 AI 修复</text>
    </svg>`,
    feishuUI: `<svg viewBox="0 0 720 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="240" fill="#ffffff"/>
      <rect x="20" y="18" width="680" height="48" rx="8" fill="#f7eef1" stroke="#42242e"/>
      <text x="40" y="47" font-family="sans-serif" font-size="15" font-weight="700" fill="#42242e">飞书工作台 → 飞书妙搭</text>
      <rect x="520" y="27" width="76" height="30" rx="5" fill="#ffffff" stroke="#1e3219"/>
      <text x="558" y="46" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="600" fill="#1e3219">预览</text>
      <rect x="606" y="27" width="78" height="30" rx="5" fill="#9aff00" stroke="#1e3219"/>
      <text x="645" y="46" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#1e3219">发布 ↗</text>
      <rect x="20" y="80" width="210" height="140" rx="8" fill="#e9f3eb" stroke="#1e3219"/>
      <text x="38" y="110" font-family="sans-serif" font-size="13" font-weight="600" fill="#1e3219">① 新建页面 / AI 生成</text>
      <text x="38" y="136" font-family="sans-serif" font-size="12" fill="#243f42">输入你想展示的内容</text>
      <text x="38" y="158" font-family="sans-serif" font-size="12" fill="#243f42">或拖拽组件拼装</text>
      <rect x="246" y="80" width="454" height="140" rx="8" fill="#f2ad0d" stroke="#4d2f1a" stroke-width="2"/>
      <text x="270" y="114" font-family="sans-serif" font-size="14" font-weight="600" fill="#4d2f1a">② 预览电脑与手机效果 → ③ 点击右上角「发布」</text>
      <text x="270" y="144" font-family="sans-serif" font-size="13" fill="#4d2f1a">选择「公开访问」或「组织内可见」</text>
      <text x="270" y="170" font-family="sans-serif" font-size="13" fill="#1e3219">✓ 国内网络 100% 免翻墙秒开，复制链接即可分享</text>
    </svg>`,
    pathCheck: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="200" fill="#ffffff"/>
      <rect x="24" y="20" width="320" height="160" rx="8" fill="#f7eef1" stroke="#42242e" stroke-width="2"/>
      <text x="44" y="52" font-family="sans-serif" font-size="14" font-weight="700" fill="#f66a06">✕ 错误写法（上线后会裂图/没样式）</text>
      <text x="44" y="88" font-family="monospace" font-size="13" fill="#42242e">&lt;img src="/assets/logo.png"&gt;</text>
      <text x="44" y="118" font-family="sans-serif" font-size="12.5" fill="#42242e">开头带斜杠 / 会找不到仓库子目录里的图片</text>
      <rect x="376" y="20" width="320" height="160" rx="8" fill="#e9f3eb" stroke="#1e3219" stroke-width="2"/>
      <text x="396" y="52" font-family="sans-serif" font-size="14" font-weight="700" fill="#1e3219">✓ 正确写法（相对路径，直接可用）</text>
      <text x="396" y="88" font-family="monospace" font-size="13" fill="#1e3219">&lt;img src="assets/logo.png"&gt;</text>
      <text x="396" y="118" font-family="sans-serif" font-size="12.5" fill="#243f42">同时确认仓库根目录有小写的 index.html</text>
    </svg>`
  };

  const MODULES = [
    {
      id: "overview", cat: "prep", num: "01", tag: "新手准备",
      title: "3 种免费上线方式怎么选？",
      meta: "第 1 课 · 30 秒选型指南",
      syn: "把做好的网页发到网上不用花钱买服务器！根据“谁来看”和“有没有代理”从下面 3 种免费方式里挑一种就行：",
      links: [
        { label: "GitHub 登录", url: "https://github.com/login", primary: true },
        { label: "飞书官网", url: "https://www.feishu.cn/" },
        { label: "Cloudflare 控制台", url: "https://dash.cloudflare.com/" }
      ],
      steps: [
        { title: "方式一：GitHub Pages（纯静态网页最推荐）", desc: "如果网页是 AI 写的 HTML 页面（无复杂数据库），代码放在 GitHub 上打开开关即可免费生成 <code>https://用户名.github.io/仓库名/</code>。", linkText: "直达：GitHub 新建仓库 →", linkUrl: "https://github.com/new" },
        { title: "方式二：飞书妙搭（国内免翻墙秒开首选）", desc: "如果网页主要给国内同事、客户看，或觉得 GitHub 太复杂，直接用飞书里的「飞书妙搭」搭建并发布，国内打开速度极快。", linkText: "直达：飞书工作台 →", linkUrl: "https://www.feishu.cn/" },
        { title: "方式三：Cloudflare Pages（带数据库/海外访问）", desc: "免费不限流量且支持 D1 数据库。部分国内网络下访问受限时，直接改用方式一或方式二即可。", linkText: "直达：Cloudflare 控制台 →", linkUrl: "https://dash.cloudflare.com/" }
      ],
      prompt: "我完全不懂代码，现在有一个做好的网页项目想免费上线。请帮我看看项目文件夹，告诉我它最适合用 GitHub Pages、飞书妙搭还是 Cloudflare Pages？"
    },
    {
      id: "network", cat: "prep", num: "02", tag: "新手准备",
      title: "网络环境：什么时候要开代理？",
      meta: "第 2 课 · 避开“打不开”的坑",
      syn: "很多新手每一步都点对了却打不开页面，90% 是没分清哪些平台需要开代理（翻墙软件）、哪些不用。",
      links: [
        { label: "打开 GitHub", url: "https://github.com/", primary: true },
        { label: "生成推送 Token", url: "https://github.com/settings/tokens/new?description=website-deploy&scopes=repo" }
      ],
      steps: [
        { title: "操作 GitHub / Cloudflare 后台时：建议开代理", desc: "注册账号、登录后台或用 AI 往 GitHub 推送代码（<code>git push</code>）时，如果一直转圈或报超时错误，打开代理就会通畅。", linkText: "直达：生成 GitHub 推送 Token →", linkUrl: "https://github.com/settings/tokens/new?description=website-deploy&scopes=repo" },
        { title: "使用「飞书妙搭」时：完全不用开代理", desc: "飞书妙搭是国内平台，制作、预览、发布以及别人点开链接，全都不需要代理，100% 直连秒开。", linkText: "直达：飞书官网 →", linkUrl: "https://www.feishu.cn/" },
        { title: "别人访问你上线的网站时：通常不用开代理", desc: "GitHub Pages（<code>*.github.io</code>）大部分地区可直连；飞书妙搭更是 100% 国内直连。" }
      ],
      prompt: "我在上传代码到 GitHub 时总是失败，提示连接超时。我的电脑是【macOS / Windows】，代理软件是【Clash / 无】。请一步步教我怎么解决。"
    },
    {
      id: "prep", cat: "prep", num: "03", tag: "新手准备",
      title: "上线前体检：别让首页变 404 或裂图",
      meta: "第 3 课 · 检查 index.html 与相对路径",
      syn: "把网站发到 GitHub 之前，只需检查 2 个地方：根目录有没有小写的 index.html，以及图片路径有没有多写开头的斜杠。",
      links: [
        { label: "新建 GitHub 仓库", url: "https://github.com/new", primary: true },
        { label: "本教程示例仓库", url: "https://github.com/heweimian-sys/website-deploy-sop" }
      ],
      steps: [
        { title: "检查 1：必须有一个叫 index.html 的首页文件", desc: "浏览器打开网址时默认只认 <code>index.html</code>（全小写）。如果首页叫 <code>home.html</code>，上线后会显示 404 找不到页面。" },
        { title: "检查 2：图片和样式要用「相对路径」", desc: "看下图对比：千万不要写成 <code>/assets/xxx.png</code>（开头带斜杠），要去掉开头的斜杠写成 <code>assets/xxx.png</code>。", svg: UI_MOCK.pathCheck, caption: "图解：去掉路径最前面的斜杠 / ，保证 GitHub Pages 不裂图" }
      ],
      prompt: "请帮我检查当前项目：1. 根目录有没有小写的 index.html？2. HTML/CSS 里的图片和资源路径有没有带开头的斜杠 / ？如果有请直接帮我改成相对路径。"
    },
    {
      id: "ghpages", cat: "github", num: "04", tag: "方式一 · GitHub Pages",
      title: "GitHub Pages 手把手上线（附标注图）",
      meta: "第 4 课 · 最推荐 · 按图点击 4 步上线",
      syn: "最简单、零第三方账号的上线方法。代码推到 GitHub 仓库后，按照下面标注图里的 ① ② ③ 点几下，1 分钟就上线！",
      links: [
        { label: "直达 Pages 设置页", url: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages", primary: true },
        { label: "查看发布进度", url: "https://github.com/heweimian-sys/website-deploy-sop/actions" },
        { label: "查看上线效果", url: "https://heweimian-sys.github.io/website-deploy-sop/" }
      ],
      steps: [
        { title: "第 1–3 步：确认 Public → 点 Settings → 点 Pages → 选 main 点 Save", desc: "进入仓库后按示意图红蓝圆圈顺序操作：① 点顶部 <code>Settings</code>；② 左侧菜单点 <code>Pages</code>；③ Branch 选 <code>main</code> 和 <code>/ (root)</code> 后点 <code>Save</code>。", svg: UI_MOCK.ghSettings, caption: "标注图：按 ① Settings → ② Pages → ③ 选 main + /(root) 点 Save", linkText: "直达 Pages 设置页 →", linkUrl: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages" },
        { title: "第 4 步：等 1~2 分钟刷新页面，点击 Visit site 访问", desc: "点完 Save 后等 1~2 分钟<strong>刷新当前网页</strong>，页面顶部会出现绿色提示框和你的正式网址！", svg: UI_MOCK.ghLive, caption: "标注图：出现 Your site is live at... 后点击 Visit site 即可访问", linkText: "查看本教程已上线网站 →", linkUrl: "https://heweimian-sys.github.io/website-deploy-sop/" }
      ],
      prompt: "我已经把代码推到了 GitHub 仓库【填仓库地址】，现在要去 Settings → Pages 开启上线，请告诉我 Branch 和目录应该分别选哪一项？"
    },
    {
      id: "actions", cat: "github", num: "05", tag: "方式一进阶",
      title: "React / Vue / Vite 框架自动构建上线",
      meta: "第 5 课 · 交给 AI 配 GitHub Actions",
      syn: "如果文件夹里有 package.json（而不是单个 index.html），直接选分支上线会白屏。这种项目让 AI 配好 GitHub Actions 自动打包即可。",
      links: [
        { label: "打开 Actions 进度", url: "https://github.com/heweimian-sys/website-deploy-sop/actions", primary: true },
        { label: "Pages 设置页", url: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages" }
      ],
      steps: [
        { title: "第 1 步：把下面提示词发给 AI，让它自动配好工作流", desc: "把仓库地址发给 AI，让它生成 <code>.github/workflows/deploy.yml</code> 并推到 GitHub，再把 Pages 的 Source 改为 <code>GitHub Actions</code>。" },
        { title: "第 2 步：去 Actions 页面看是不是绿色对勾", desc: "推送后点开仓库顶部 <code>Actions</code>，绿色对勾（✓）代表上线成功；红色叉号（✕）点进去把报错复制给 AI。", svg: UI_MOCK.ghActions, caption: "标注图：绿色对勾代表成功，红色叉号复制日志给 AI", linkText: "直达 Actions 状态页 →", linkUrl: "https://github.com/heweimian-sys/website-deploy-sop/actions" }
      ],
      prompt: "我的项目里有 package.json（Vite/React/Vue 框架项目），请帮我配置好 base 路径和 .github/workflows/deploy.yml 自动部署到 GitHub Pages，并帮我推送上去。"
    },
    {
      id: "feishu", cat: "feishu", num: "06", tag: "方式二 · 飞书妙搭",
      title: "飞书妙搭手把手上线（国内免翻墙）",
      meta: "第 6 课 · 国内秒开 · 不用装 Git · 4 步发布",
      syn: "不想折腾 GitHub 账号和代理，或者网站主要给国内团队和客户看，用「飞书妙搭」最省心，国内任何网络打开都是秒开。",
      links: [
        { label: "打开飞书工作台", url: "https://www.feishu.cn/", primary: true },
        { label: "飞书妙搭介绍", url: "https://www.feishu.cn/product/base" }
      ],
      steps: [
        { title: "第 1–3 步：打开飞书妙搭 → 生成页面 → 预览 → 点击发布", desc: "登录飞书进入工作台「飞书妙搭」。新建页面后可用文字描述让 AI 生成，或按模块填入文案和链接；预览电脑端与手机端没问题后点击右上角「发布」。", svg: UI_MOCK.feishuUI, caption: "标注图：飞书妙搭搭建、双端预览与一键发布流程", linkText: "直达飞书官网登录 →", linkUrl: "https://www.feishu.cn/" },
        { title: "第 4 步：设置公开访问权限并复制链接", desc: "发布时选择「互联网公开访问」或「仅组织内成员可见」，复制生成的在线链接即可发给所有人访问，无需翻墙。" }
      ],
      prompt: "我想把这套网页的内容搬到「飞书妙搭」上发布，请帮我把页面内容整理成清晰的模块文案和按钮链接清单，方便我直接填进飞书妙搭。"
    },
    {
      id: "cfpages", cat: "cf", num: "07", tag: "方式三 · Cloudflare",
      title: "Cloudflare Pages 图文上线（真实截图）",
      meta: "第 7 课 · 免费不限流 · 附真实后台截图",
      syn: "Cloudflare Pages 免费不限流量，下面每一步都附带真实后台截图，跟着红框点就行（部分网络下登录后台建议开代理）。",
      links: [
        { label: "Cloudflare 控制台", url: "https://dash.cloudflare.com/", primary: true },
        { label: "Pages 官方文档", url: "https://developers.cloudflare.com/pages/" }
      ],
      steps: [
        { title: "第 1 步：点击右上角头像图标", desc: "登录 Cloudflare 后点击右上角头像，找到 <code>Language</code>。", img: "assets/new-cf-user-menu.png", caption: "真实截图 1：点击右上角头像图标打开用户菜单" },
        { title: "第 2 步：选择「简体中文」切换语言", desc: "在语言子菜单中点击「简体中文」，界面立刻变为中文。", img: "assets/new-cf-language-settings.png", caption: "真实截图 2：选择「简体中文」" },
        { title: "第 3 步：左侧进入「计算 → Workers 和 Pages」", desc: "在左侧菜单展开「计算」，点击「Workers 和 Pages」。", img: "assets/new-cf-workers-pages-full.png", caption: "真实截图 3：左侧菜单「计算 → Workers 和 Pages」入口" },
        { title: "第 4 步：点击右上角「创建应用程序」", desc: "进入后点击右上角蓝色的「创建应用程序」按钮。", img: "assets/new-cf-workers-pages.png", caption: "真实截图 4：右上角「创建应用程序」按钮位置" },
        { title: "第 5 步：点「Continue with GitHub」或底部 Pages 入口", desc: "点击「Continue with GitHub」，或拉到底部点「想要部署 Pages？开始使用」。", img: "assets/new-cf-create-page-full.png", caption: "真实截图 5：选择「Continue with GitHub」或底部「开始使用」" },
        { title: "第 6 步：选择「导入现有 Git 存储库」并保存部署", desc: "授权并选中你的 GitHub 仓库，构建配置不会填就问 AI，点「保存并部署」生成 <code>xxx.pages.dev</code>。", img: "assets/new-cf-pages-create.png", caption: "真实截图 6：导入现有 Git 存储库" }
      ],
      prompt: "我要把 GitHub 仓库【填仓库地址】部署到 Cloudflare Pages，请用大白话告诉我：1. 构建命令填什么？2. 输出目录填什么？"
    },
    {
      id: "cfd1", cat: "cf", num: "08", tag: "方式三进阶",
      title: "Cloudflare D1 数据库与 API 令牌（真实截图）",
      meta: "第 8 课 · 仅需要后端或自动部署时看",
      syn: "纯展示网站可跳过本课！只有网站需要保存数据（搜索/登录/留言），或想把密钥给 AI 自动部署 Cloudflare 时才需要看。",
      links: [
        { label: "Cloudflare API 令牌页", url: "https://dash.cloudflare.com/profile/api-tokens", primary: true },
        { label: "Cloudflare 控制台", url: "https://dash.cloudflare.com/" }
      ],
      steps: [
        { title: "第 1 步：创建 D1 数据库", desc: "左侧菜单点「存储和数据库 → D1 SQLite 数据库」，创建数据库并输入名称（如 <code>zhixin-logs</code>）。", img: "assets/new-cf-d1-create-form-detail.png", caption: "真实截图 1：输入数据库名称并创建 D1 数据库" },
        { title: "第 2 步：回到 Pages 项目绑定数据库", desc: "进入 Pages 项目 → 设置 → 函数 → 绑定 → 添加 D1 数据库，变量名写代码约定名（如 <code>DB</code>），保存后重新部署。", img: "assets/new-cf-pages-bindings.png", caption: "真实截图 2：在 Pages 绑定区域添加 D1 数据库" },
        { title: "第 3 步：申请 API Token（给 AI 的自动操作钥匙）", desc: "左侧「管理帐户 → 帐户 API 令牌」→ 创建令牌，勾选 Pages 编辑和 D1 编辑权限，创建后立刻复制保存（只显示一次）。", img: "assets/new-cf-create-token-full.png", caption: "真实截图 3：创建 API 令牌页面与权限配置", linkText: "直达：Cloudflare API 令牌管理页 →", linkUrl: "https://dash.cloudflare.com/profile/api-tokens" }
      ],
      prompt: "这是我的后端项目仓库【填地址】，请帮我确认 Cloudflare Pages 绑定 D1 数据库时，变量名应该填什么？"
    },
    {
      id: "verify", cat: "ops", num: "09", tag: "验收与排错",
      title: "上线后 1 分钟验收：电脑能看 ≠ 手机能看",
      meta: "第 9 课 · 必做检查清单",
      syn: "看到后台提示成功只是第一步，把链接发给同事或客户前，花 1 分钟按下面 3 步验收一遍。",
      links: [
        { label: "打开本 SOP 正式网址", url: "https://heweimian-sys.github.io/website-deploy-sop/", primary: true },
        { label: "GitHub 状态监控", url: "https://www.githubstatus.com/" }
      ],
      steps: [
        { title: "1. 用浏览器的「无痕/隐私窗口」打开网址", desc: "用无痕窗口打开也能正常显示，才说明未登录的访客都能看到。" },
        { title: "2. 一定要用微信或手机浏览器打开看看", desc: "很多网页电脑上正常，手机上文字会挤在一起或出现左右晃动；有问题直接手机截图发给 AI 修改。" },
        { title: "3. 点一遍页面里的按钮、图片和链接", desc: "确认图片全都能显示出来、按钮点击都有反应、跳转地址无报错。" }
      ],
      prompt: "我的网站已经上线在【填网址】，但在手机浏览器打开时排版有点乱/有横向滚动条，请帮我修改移动端响应式样式并推送更新。"
    },
    {
      id: "trouble", cat: "ops", num: "10", tag: "验收与排错",
      title: "遇到 404 或报错怎么办？（4 种常见情况）",
      meta: "第 10 课 · 新手排错指南",
      syn: "遇到报错不要慌，也不要反复点重新部署。99% 的问题都在下面这 4 种情况里，对号入座或复制报错发给 AI。",
      links: [
        { label: "查看 Actions 日志", url: "https://github.com/heweimian-sys/website-deploy-sop/actions", primary: true },
        { label: "检查 Pages 设置", url: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages" }
      ],
      steps: [
        { title: "情况 1：打开显示 404（找不到网页）", desc: "刚点 Save 先等 1–2 分钟刷新；若还不行，检查仓库是否设为 <code>Public</code>、根目录是否有 <code>index.html</code>。" },
        { title: "情况 2：网页能打开，但排版全乱、图片全裂了", desc: "代码里图片路径开头多写了一个斜杠 <code>/</code>（参考第 3 课），让 AI 统一改成相对路径并推送即可。" },
        { title: "情况 3：改了代码推送后，网页还是老样子", desc: "浏览器缓存了旧页面。Mac 按 <code>Cmd + Shift + R</code>、Win 按 <code>Ctrl + Shift + R</code> 强制刷新即可。" },
        { title: "情况 4：Actions 或 Cloudflare 出现红色报错", desc: "点开红色报错记录，把红色文字复制发给 AI，AI 会帮你改好。", svg: UI_MOCK.ghActions, caption: "图解：在 Actions 页面找到红色叉号，复制日志发给 AI" }
      ],
      prompt: "我的网站上线遇到问题（404 / 裂图 / 红色报错），仓库是【填地址】，网址是【填网址】，报错内容如下：\n【粘贴报错或描述现象】\n请直接帮我修好并推送。"
    },
    {
      id: "prompts", cat: "ops", num: "11", tag: "验收与排错",
      title: "直接复制给 AI 用的万能提问模板",
      meta: "第 11 课 · 不会代码也能轻松改版",
      syn: "不用记专业术语。以后新上线网站、改文字图片或排查故障，直接复制下面模板发给 AI 最省事。",
      links: [
        { label: "我的 GitHub 仓库列表", url: "https://github.com/heweimian-sys?tab=repositories", primary: true },
        { label: "生成新的推送 Token", url: "https://github.com/settings/tokens/new?description=ai-deploy&scopes=repo" }
      ],
      steps: [
        { title: "技巧 1：一次给齐 3 样东西", desc: "把<strong>仓库地址 + 网站链接 + 你想改什么/报错截图</strong>一起发给 AI，AI 能一次性搞定。" },
        { title: "技巧 2：明确让 AI 帮你推送到 GitHub", desc: "在最后加上“请改好后直接帮我提交并推送到 GitHub”，AI 就会自动完成代码提交。" }
      ],
      prompt: "我想更新已经上线的网站：\n仓库地址：【填你的 GitHub 仓库地址】\n网站地址：【填你的上线网址】\n我想修改的内容：【比如：把首页标题改成…… / 增加一个可点击的网址按钮】\n请直接帮我改好代码、提交并推送到 GitHub 的 main 分支。"
    },
    {
      id: "maintain", cat: "ops", num: "12", tag: "验收与排错",
      title: "以后怎么改网站内容？如何退回旧版？",
      meta: "第 12 课 · 推送即更新 · 改坏可随时撤回",
      syn: "无论是 GitHub Pages 还是 Cloudflare Pages，以后改完代码推送到 GitHub 的 main 分支，1~2 分钟后网站就会自动变成新版！",
      links: [
        { label: "查看历史提交记录", url: "https://github.com/heweimian-sys/website-deploy-sop/commits/main", primary: true },
        { label: "Pages 设置页", url: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages" }
      ],
      steps: [
        { title: "日常更新：只需要推送到 main 分支", desc: "不用再进 Settings 重新配置。让 AI 推送新代码到 <code>main</code> 分支后，等 1~2 分钟刷新网页即可。" },
        { title: "飞书妙搭更新：画布修改后点「发布」", desc: "在飞书妙搭编辑器里改好文字或图片，再点一次右上角「发布」即可覆盖上线。" },
        { title: "万一改坏了怎么办？随时回退", desc: "GitHub 会记住每一次修改。改坏时直接让 AI 帮你“回退到上一个正常版本并推送”，网站就能恢复原样。" }
      ],
      prompt: "刚才更新上去的新版本有问题，请帮我用 git 回退到上一个正常的版本，并推送到 GitHub 让网站恢复。"
    }
  ];

  // Cute 30-second picker
  let quizAudience = "global";
  let quizData = "static";
  const quizText = document.getElementById("quizText");
  const quizOpenBtn = document.getElementById("quizOpenBtn");

  function updateQuiz() {
    let recIdx = 3;
    let msg = "推荐你用【方式一 · GitHub Pages】：免费、零第三方账号，2 分钟上线！";
    if (quizData === "db") {
      recIdx = 6;
      msg = "推荐你用【方式三 · Cloudflare Pages】：免费且支持 D1 数据库和后端函数！";
    } else if (quizAudience === "cn") {
      recIdx = 5;
      msg = "推荐你用【方式二 · 飞书妙搭】：国内 100% 免翻墙秒开，也不用折腾 Git！";
    }
    quizText.textContent = msg;
    quizOpenBtn.dataset.open = String(recIdx);
  }

  document.querySelectorAll(".quiz-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.group;
      document.querySelectorAll(`.quiz-opt[data-group="${group}"]`).forEach(b => b.classList.remove("is-picked"));
      btn.classList.add("is-picked");
      if (group === "aud") quizAudience = btn.dataset.val;
      else quizData = btn.dataset.val;
      updateQuiz();
    });
  });

  // Render lessons grid
  const lessonsGrid = document.getElementById("lessonsGrid");
  const filterPills = [...document.querySelectorAll(".filter-pill")];
  const modalBackdrop = document.getElementById("modalBackdrop");
  let currentIdx = 0;

  function renderLessons(cat = "all") {
    const list = cat === "all" ? MODULES : MODULES.filter(m => m.cat === cat);
    lessonsGrid.innerHTML = list.map(m => {
      const idx = MODULES.indexOf(m);
      return `<article class="lesson-card">
        <div class="lesson-meta-row">
          <span class="lesson-num">第 ${m.num} 课</span>
          <span>${m.tag}</span>
        </div>
        <h3 class="lesson-name">${m.title}</h3>
        <p class="lesson-summary">${m.syn}</p>
        <div class="lesson-urls">
          ${m.links.map(l => `<a class="url-chip" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join("")}
        </div>
        <button class="open-lesson-btn" type="button" data-open="${idx}">打开图文步骤 + 截图 →</button>
      </article>`;
    }).join("");
  }

  function openModal(idx) {
    currentIdx = idx;
    const m = MODULES[idx];
    document.getElementById("mSub").textContent = `${m.tag} · 第 ${m.num} 课`;
    document.getElementById("mTitle").textContent = m.title;
    document.getElementById("mMeta").textContent = m.meta;
    document.getElementById("mSyn").textContent = m.syn;
    document.getElementById("mLinks").innerHTML = m.links.map(l =>
      `<a class="modal-link-btn ${l.primary ? "primary" : ""}" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`
    ).join("");
    document.getElementById("mSteps").innerHTML = m.steps.map((st, i) => {
      const media = st.img
        ? `<div class="step-shot"><img src="${st.img}" alt="${st.title}" loading="lazy"><div class="shot-cap">${st.caption || st.title}</div></div>`
        : (st.svg ? `<div class="step-shot">${st.svg}<div class="shot-cap">${st.caption || st.title}</div></div>` : "");
      const stepUrl = st.linkUrl ? `<a class="step-link" href="${st.linkUrl}" target="_blank" rel="noopener noreferrer">${st.linkText}</a>` : "";
      return `<div class="step-card">
        <div class="step-head"><div class="step-num">${i + 1}</div><div class="step-title">${st.title}</div></div>
        <div class="step-desc">${st.desc}</div>
        ${stepUrl}
        ${media}
      </div>`;
    }).join("");
    document.getElementById("mPrompt").textContent = m.prompt;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.scrollTop = 0;
  }

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
  }

  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      filterPills.forEach(p => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      renderLessons(pill.dataset.cat);
    });
  });

  document.addEventListener("click", e => {
    const openBtn = e.target.closest("[data-open]");
    if (openBtn) openModal(Number(openBtn.dataset.open));
  });

  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.getElementById("prevLessonBtn").addEventListener("click", () => {
    openModal((currentIdx - 1 + MODULES.length) % MODULES.length);
  });
  document.getElementById("nextLessonBtn").addEventListener("click", () => {
    openModal((currentIdx + 1) % MODULES.length);
  });
  document.getElementById("copyBtn").addEventListener("click", () => {
    navigator.clipboard?.writeText(document.getElementById("mPrompt").textContent || "");
    const btn = document.getElementById("copyBtn");
    btn.textContent = "已复制 ✓";
    setTimeout(() => { btn.textContent = "复制提示词"; }, 1200);
  });
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) closeModal();
  });

  updateQuiz();
  renderLessons("all");
})();
