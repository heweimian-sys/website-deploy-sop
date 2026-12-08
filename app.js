(() => {
  const CAT_NAMES = {
    all: "全部教程",
    prep: "新手准备",
    github: "GitHub Pages",
    feishu: "飞书妙搭",
    cf: "Cloudflare Pages",
    ops: "验收与维护"
  };

  const UI_MOCK = {
    ghSettings: `<svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="340" fill="#f6f8fa"/>
      <rect width="720" height="48" fill="#ffffff" stroke="#d0d7de"/>
      <text x="24" y="30" font-family="sans-serif" font-size="14" font-weight="600" fill="#1f2328">your-name / my-website</text>
      <rect x="210" y="14" width="52" height="22" rx="11" fill="none" stroke="#1F3FB0" stroke-width="2"/>
      <text x="236" y="29" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="600" fill="#1F3FB0">Public</text>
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
      <text x="190" y="129" font-family="sans-serif" font-size="13" fill="#656d76">等待 1~2 分钟后刷新页面，点击此按钮即可访问</text>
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
      id: "overview", cat: "prep", num: "01",
      shortTitle: "选型指南",
      coverDesc: "按手头材料选对免费路线",
      title: "我不会写代码，从哪里开始",
      outcome: "按手头材料选对路线，不走弯路",
      accent: "#1F3FB0",
      syn: "上线就是把网页变成别人也能打开的网址。先看你现在手里有什么，选下面第一条符合你情况的路线。",
      sourceLabel: "GitHub Pages 官网",
      sourceUrl: "https://pages.github.com/",
      steps: [
        { title: "只有想法，电脑里还没有网页", desc: "选飞书妙搭。比如你想做活动报名介绍页，可以用一句话告诉它网页给谁看、要放哪些内容。教程里有一段可以直接用的例子。", done: "决定用飞书妙搭，进入第 06 课开始搭建。", jumpId: "feishu", jumpLabel: "进入飞书妙搭教程 →" },
        { title: "AI 给了我一个网页文件或文件夹", desc: "如果收到的是压缩包，先解压。打开文件夹，找名为 <code>index.html</code> 的首页，双击后如果能在浏览器看到完整网页，可以先走 GitHub Pages。只有代码文本、找不到首页，或双击后不能正常显示时，先用本课底部的提示词请 AI 帮你判断。", done: "决定用 GitHub Pages，进入第 04 课开始上传。", jumpId: "ghpages", jumpLabel: "进入 GitHub Pages 教程 →" },
        { title: "项目已经在 GitHub 上", desc: "如果你能在 GitHub 打开自己的项目并看到文件列表，就已经有了「仓库」。希望以后上传新版时让平台自动重新部署，可以选 Cloudflare Pages。已有普通展示网页的话，GitHub Pages 也可以继续用。", done: "决定用 Cloudflare Pages，进入第 07 课开始部署。", jumpId: "cfpages", jumpLabel: "进入 Cloudflare 教程 →" }
      ],
      prompt: "我第一次发布网页。下面是我手上有的东西：【描述一下，或者贴文件列表；可以只贴文件名】。请先告诉我有没有可以直接打开的首页、是否需要先打包，以及我该看飞书妙搭、GitHub Pages 还是 Cloudflare Pages。请用中文告诉我第一步要做什么。"
    },
    {
      id: "network", cat: "prep", num: "02",
      shortTitle: "网络代理",
      coverDesc: "分清何时需要代理",
      title: "网络环境与访问排查",
      outcome: "分清后台操作与读者访问的网络差异",
      accent: "#C8432B",
      syn: "无需额外账号准备。看完这课，你能分清“自己打不开后台”和“读者打不开网站”两种情况该怎么办。",
      primaryCta: { label: "打开飞书妙搭平台 ↗", url: "https://miaoda.feishu.cn/" },
      docLink: { label: "打开 GitHub 首页 ↗", url: "https://github.com/" },
      sourceLabel: "GitHub 访问说明",
      sourceUrl: "https://github.com/",
      steps: [
        { title: "情况 1：你自己打不开 GitHub 或 Cloudflare 后台", desc: "注册、登录后台或用 <code>git push</code> 上传代码时如果转圈或超时，开启本地代理工具后再试；若只用飞书妙搭，登录和搭建不需要代理。", done: "能顺利打开目标平台的控制台页面。" },
        { title: "情况 2：读者打不开你发布后的网站", desc: "先用自己的手机和无痕窗口测试。若目标是国内读者且 GitHub Pages / Cloudflare 在对方网络下打不开，可改用飞书妙搭发布。", done: "至少有一位目标读者在他的网络下成功打开页面。" }
      ],
      prompt: "我在推送代码到 GitHub 时提示连接超时，我的系统是【macOS / Windows】，代理软件是【Clash / 无】。请一步步教我排查网络或改用网页上传。"
    },
    {
      id: "prep", cat: "prep", num: "03",
      shortTitle: "上线体检",
      coverDesc: "首页与相对路径检查",
      title: "上线前 30 秒体检",
      outcome: "确认入口文件与资源路径，避免 404 和裂图",
      accent: "#1F3FB0",
      syn: "准备好你的本地网页文件夹。完成后，你的文件结构可以直接用于 GitHub Pages 或 Cloudflare Pages 上线。",
      docLink: { label: "查看静态站点目录规范 ↗", url: "https://docs.github.com/zh/pages/getting-started-with-github-pages/creating-a-github-pages-site" },
      sourceLabel: "GitHub Pages 官方目录规范",
      sourceUrl: "https://docs.github.com/zh/pages/getting-started-with-github-pages/creating-a-github-pages-site",
      steps: [
        { title: "打开文件夹，找到网页首页", desc: "解压后打开装网页的那一层文件夹，找全小写的 <code>index.html</code>，然后双击它。Windows 隐藏扩展名时，可能只显示 <code>index</code>，文件类型应是 HTML 文档。", done: "第一层能找到 index.html，双击可以看到网页。" },
        { title: "先看图片、排版和按钮是否正常", desc: "在浏览器里看看图片和排版，再点一次主要按钮。如果发布后图片消失，把截图和文件列表交给 AI，请它重点检查以斜杠开头的本地资源路径。下图给出了可对照的例子。", done: "页面能正常显示，图片和主要按钮都能用。", svg: UI_MOCK.pathCheck, caption: "路径对比图：去掉开头的 / ，避免子路径下找不到图片" }
      ],
      prompt: "请帮我检查当前网页文件夹：1. 根目录有没有小写的 index.html？2. 里面引用图片、CSS、JS 有没有以 / 开头的绝对路径？请先列出修改建议，我确认后再改。"
    },
    {
      id: "ghpages", cat: "github", num: "04",
      shortTitle: "GitHub 上线",
      coverDesc: "从网页文件到公开网址",
      title: "用 GitHub Pages 发布网页",
      outcome: "上传网页文件，拿到可分享的网址",
      accent: "#1F3FB0",
      hasChecklist: true,
      syn: "先登录 GitHub，并在电脑上找到能双击打开的 <code>index.html</code>。把它和同一层里的图片、样式等文件准备好，上传时保持原来的文件夹结构。「仓库」就是 GitHub 上存放这组文件的地方。发布后，知道网址的人就能访问页面；上传前先移走密码、密钥和私人资料。",
      primaryCta: { label: "新建 GitHub 仓库 ↗", url: "https://github.com/new" },
      docLink: { label: "查看 Pages 官方文档 ↗", url: "https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" },
      sourceLabel: "GitHub Pages 发布设置文档",
      sourceUrl: "https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site",
      steps: [
        { title: "把整个网页需要的文件上传到 GitHub", desc: "点上方「新建 GitHub 仓库」，填一个名字，例如 <code>my-first-site</code>，选 <code>Public</code>（公开），再点 <code>Create repository</code>（创建仓库）。进入后点 <code>uploading an existing file</code>，把网页文件夹里的内容一起拖进去，最后点 <code>Commit changes</code>（保存这次上传）。如果仓库已经有文件，入口是 <code>Add file → Upload files</code>。", done: "在仓库文件列表里能看到 index.html 和你的资源文件夹。" },
        { title: "打开 Pages 发布开关", desc: "在你刚建好的仓库顶部点 <code>Settings</code>（设置），再点左侧 <code>Pages</code>。<code>Source</code> 选 <code>Deploy from a branch</code>，意思是发布你上传到 GitHub 的那组文件。<code>Branch</code> 选存放文件的分支，通常叫 <code>main</code>；首页在文件列表第一层时，目录选 <code>/ (root)</code>。点 <code>Save</code> 保存。", done: "页面显示你选的分支和 / (root)，设置已保存。", svg: UI_MOCK.ghSettings, caption: "GitHub 仓库设置页：按 ① Settings → ② Pages → ③ 选 main + /(root) 点 Save", troubleTitle: "没看到 Visit site？", troubleBody: "1. 刚点 Save 需要等 1~2 分钟，先刷新页面或去仓库顶栏 Actions 看是否出现绿色对勾；<br>2. 若一直没出现，检查仓库是否为 Public 以及根目录是否有小写的 index.html。" },
        { title: "等发布完成，复制正式网址", desc: "刷新当前 Pages 页面，顶部出现绿色提示条 <code>Your site is live at https://你的用户名.github.io/仓库名/</code> 后，点击 <code>Visit site</code> 复制网址。", done: "出现 Your site is live at... 绿色提示条，且 Visit site 能打开页面。", svg: UI_MOCK.ghLive, caption: "上线成功提示条：看到绿框后点 Visit site 打开网站" },
        { title: "用无痕窗口和手机打开验收", desc: "把正式网址贴到浏览器无痕窗口和手机浏览器里分别打开一次，确认图片完整、无需登录、手机不左右晃动。", done: "无痕窗口和手机都能正常访问你的网页。" }
      ],
      prompt: "我已经把网页文件放进了 GitHub 仓库【填仓库地址】，请先帮我检查 index.html 和相对路径是否正确，再告诉我 Settings → Pages 的 Branch 应该选哪一项。"
    },
    {
      id: "actions", cat: "github", num: "05",
      shortTitle: "框架构建",
      coverDesc: "React / Vue 需要先构建",
      title: "前端框架项目自动构建上线",
      outcome: "用 GitHub Actions 打包需要构建的项目",
      accent: "#141414",
      syn: "如果项目文件里有 <code>package.json</code>，它可能需要先把代码加工成浏览器能打开的网页，这一步叫「构建」。先确认项目是怎么启动和打包的，再决定是否需要 GitHub Actions 代你执行发布。",
      docLink: { label: "查看 Actions 官方文档 ↗", url: "https://docs.github.com/zh/actions" },
      sourceLabel: "GitHub Actions 官方文档",
      sourceUrl: "https://docs.github.com/zh/actions",
      steps: [
        { title: "确认项目的实际构建命令和产物目录", desc: "让 AI 读取你的 <code>package.json</code>，确认实际构建命令（如 <code>npm run build</code>）和产物目录（如 <code>dist</code> 或 <code>build</code>），并适配 <code>/仓库名/</code> 子路径。", done: "明确知道该项目的构建命令和输出目录名称。" },
        { title: "添加工作流并切换 Pages Source 为 GitHub Actions", desc: "让 AI 生成 <code>.github/workflows/deploy.yml</code> 推送到仓库，然后进入你仓库的 <code>Settings → Pages</code>，把 Source 改为 <code>GitHub Actions</code>。", done: "Pages 设置页的 Source 已切换为 GitHub Actions。" },
        { title: "进入仓库顶栏的 Actions 查看发布结果", desc: "点击你仓库顶部导航栏的 <code>Actions</code>，确认最新一次构建变为绿色对勾；若为红色叉号，点进去复制报错日志问 AI。", done: "Actions 列表出现绿色对勾，正式网址可正常访问。", svg: UI_MOCK.ghActions, caption: "Actions 状态示意：绿色对勾代表构建并上线成功" }
      ],
      prompt: "我的仓库里包含 package.json，请先查看我的构建命令和产物目录分别是什么，再给我预览 .github/workflows/deploy.yml 的修改方案，我确认后再提交。"
    },
    {
      id: "feishu", cat: "feishu", num: "06",
      shortTitle: "飞书发布",
      coverDesc: "用想法生成可分享网页",
      title: "用飞书妙搭发布网页",
      outcome: "输入需求生成网页，拿到可分享链接",
      accent: "#1F3FB0",
      hasChecklist: true,
      syn: "只有一个想法也可以从这里开始。准备一个飞书账号，想好网页给谁看、要放哪些内容。下面用一张活动介绍页做示例。",
      primaryCta: { label: "打开飞书妙搭平台 ↗", url: "https://miaoda.feishu.cn/" },
      docLink: { label: "查看飞书官方图文教程 ↗", url: "https://www.feishu.cn/content/article/7592171136612306139" },
      sourceLabel: "飞书妙搭官方图文教程",
      sourceUrl: "https://www.feishu.cn/content/article/7592171136612306139",
      steps: [
        { title: "描述你要做的网页", desc: "打开飞书妙搭，把这句话粘到输入框，再换成自己的内容。<br><br>「帮我做一个活动介绍页，给第一次参加的人看。放上活动时间、地点和报名方式，手机上也能看清。还没确定的信息先写『待补充』。」<br><br>如果界面让你选模式，做介绍页时选仅前端页面或对应的网页模式，然后开始生成。", done: "妙搭生成了可以打开的网页预览。", img: "assets/feishu-step1-create.png", caption: "创建应用界面：在输入框填写需求并选择搭建模式" },
        { title: "预览桌面与手机效果", desc: "在预览里核对活动时间、地点和报名链接，再试一下手机布局。想改哪里就在对话里直接说，例如「把报名按钮放到活动时间下面」。发布前把剩下的「待补充」换成真实信息。", done: "电脑端和手机端页面都显示完整、无错位。", img: "assets/feishu-step2-preview.png", caption: "成品预览界面：检查排版、图片与按钮是否正常" },
        { title: "发布并确认可见范围", desc: "点右上角「发布」，先看发布面板里谁能访问。只给组织内同事看，就选对应的组织范围；要发给外部的人，确认界面允许并选了适合的访问范围。发布后复制网址，发给一位目标读者试开。", done: "一位目标读者已成功打开页面。", img: "assets/feishu-step3-publish.png", caption: "发布面板：先确认右上角可见范围，再复制下方的访问链接", troubleTitle: "别人打不开链接怎么办？", troubleBody: "1. 检查发布面板里的可见范围是否误选成「仅自己可见」或「仅组织内」；<br>2. 重新保存权限后，请目标读者刷新原链接重试。" }
      ],
      prompt: "我想用飞书妙搭做一个【填网页主题】页面，目标读者是【填人群】，请帮我写一段清晰的妙搭需求描述和页面模块清单。"
    },
    {
      id: "cfpages", cat: "cf", num: "07",
      shortTitle: "Cloudflare 部署",
      coverDesc: "免费不限流托管",
      title: "用 Cloudflare Pages 部署网页",
      outcome: "连接 GitHub 仓库，拿到 pages.dev 网址",
      accent: "#C8432B",
      hasChecklist: true,
      syn: "准备一个 Cloudflare 账号，再打开你的 GitHub 项目，确认能看到网页文件。Cloudflare 会读取这个项目并给你一个 <code>pages.dev</code> 网址。如果文件仍只在电脑里，先看第 04 课的上传步骤。",
      primaryCta: { label: "打开 Cloudflare 控制台 ↗", url: "https://dash.cloudflare.com/" },
      docLink: { label: "查看构建配置文档 ↗", url: "https://developers.cloudflare.com/pages/configuration/build-configuration/" },
      sourceLabel: "Cloudflare Pages 构建配置文档",
      sourceUrl: "https://developers.cloudflare.com/pages/configuration/build-configuration/",
      optionalHtml: `
        <details class="optional-box">
          <summary><span class="opt-badge">可选</span>切换简体中文界面（默认英文不影响操作，习惯中文可展开）</summary>
          <div class="optional-body">
            <p class="step-desc">登录控制台后点击右上角头像图标 → <code>Language</code> → 选择 <code>简体中文</code>（下方正式步骤截图均基于中文界面）。</p>
            <button class="step-shot-btn" type="button" aria-label="放大：Cloudflare 右上角头像菜单" data-cap="可选步骤：点击右上角头像图标打开 Language 菜单">
              <img src="assets/new-cf-user-menu.png" alt="Cloudflare 右上角头像菜单" loading="lazy">
              <div class="shot-cap">右上角头像菜单中的 Language 入口（点击放大）</div>
            </button>
            <button class="step-shot-btn" type="button" aria-label="放大：选择简体中文" data-cap="可选步骤：在语言子菜单点击简体中文">
              <img src="assets/new-cf-language-settings.png" alt="选择简体中文" loading="lazy">
              <div class="shot-cap">在语言列表中选择「简体中文」（点击放大）</div>
            </button>
          </div>
        </details>
      `,
      steps: [
        { title: "进入左侧菜单「计算 → Workers 和 Pages」", desc: "在 Cloudflare 控制台左侧菜单展开「计算」，点击「Workers 和 Pages」。", done: "进入 Workers 和 Pages 管理列表页。", img: "assets/new-cf-workers-pages-full.png", caption: "左侧导航栏：展开「计算」并点击「Workers 和 Pages」" },
        { title: "点击右上角「创建应用程序」", desc: "在页面右上角找到并点击蓝色的「创建应用程序」按钮。", done: "跳转到创建应用程序选择页。", img: "assets/new-cf-workers-pages.png", caption: "页面右上角的蓝色「创建应用程序」按钮" },
        { title: "选择「Continue with GitHub」或底部 Pages 入口", desc: "点击「Continue with GitHub」，或滚动到底部点击「想要部署 Pages？开始使用」。", done: "进入导入 Git 存储库界面。", img: "assets/new-cf-create-page-full.png", caption: "点击「Continue with GitHub」或底部「开始使用」" },
        { title: "选中项目，再决定发布哪一层文件", desc: "允许 Cloudflare 读取要发布的 GitHub 仓库，再选你的项目。「构建命令」是发布前用来生成网页的指令；「输出目录」是装着成品网页的文件夹。<br>• <strong>第一层就是能直接打开的网页首页</strong>：构建命令留空，输出目录指向首页所在位置；首页在项目第一层时填 <code>/</code>。<br>• <strong>确认是 Vite 项目</strong>：常见填法是 <code>npm run build</code> 和 <code>dist</code>，以项目实际生成的文件夹为准。", done: "构建命令和输出目录填写完毕，点击「保存并部署」。", img: "assets/new-cf-pages-create.png", caption: "导入 Git 存储库：选择对应仓库并配置构建参数", troubleTitle: "不知道输出目录怎么填？", troubleBody: "1. 根目录直接有 index.html 的纯静态网站：构建命令留空，输出目录填 /；<br>2. Vite 项目填 dist；Create React App 项目填 build；分不清时，把仓库首页的文件列表和 package.json 里的 scripts 一栏发给 AI，问清楚怎么填再保存。" },
        { title: "查看部署列表并验收 pages.dev 网址", desc: "等待构建完成，在「部署」列表确认状态为成功，复制生成的 <code>https://xxx.pages.dev</code> 网址并用无痕窗口和手机试开。", done: "部署列表显示成功，并出现 pages.dev 网址。", img: "assets/new-cf-pages-deployments-list.png", caption: "部署列表：状态为成功后点击右侧访问链接验收" }
      ],
      prompt: "我要把 GitHub 仓库【填仓库地址】部署到 Cloudflare Pages，请帮我查看项目结构，告诉我「构建命令」和「输出目录」分别填什么。"
    },
    {
      id: "cfd1", cat: "cf", num: "08",
      shortTitle: "D1 与令牌",
      coverDesc: "数据库与自动化密钥",
      title: "Cloudflare D1 数据库与自动化令牌",
      outcome: "绑定后端数据库，按需配置 AI 自动部署密钥",
      accent: "#C8432B",
      syn: "纯展示网页可跳过本课！仅当网站需要保存搜索/登录数据，或你需要自动化部署脚本时再看本课。",
      primaryCta: { label: "打开 Cloudflare 控制台 ↗", url: "https://dash.cloudflare.com/" },
      docLink: { label: "查看 D1 官方文档 ↗", url: "https://developers.cloudflare.com/d1/" },
      sourceLabel: "Cloudflare D1 官方文档",
      sourceUrl: "https://developers.cloudflare.com/d1/",
      steps: [
        { title: "创建 D1 数据库", desc: "在控制台左侧进入「存储和数据库 → D1 SQLite 数据库」，创建数据库并输入名称（如 <code>my-app-db</code>）。", done: "在 D1 数据库列表中看到新建的数据库。", img: "assets/new-cf-d1-create-form-detail.png", caption: "创建 D1 表单：填写数据库名称后点击创建" },
        { title: "绑定数据库到 Pages 项目并重新部署", desc: "打开你的 Pages 项目 →「设置 → 函数 → 绑定」→ 添加 D1 数据库，变量名写代码约定名（如 <code>DB</code>），保存后必须重新部署一次。", done: "绑定列表显示变量名与数据库对应，且重新部署成功。", img: "assets/new-cf-pages-bindings.png", caption: "Pages 绑定设置：核对变量名与绑定的 D1 数据库" },
        { title: "需要自动化时：申请 Cloudflare API 令牌", desc: "如需让 AI 或脚本自动部署，可进入「管理帐户 → 帐户 API 令牌」创建含 Pages 编辑和 D1 编辑权限的令牌，审核后复制保存（仅显示一次）。", done: "已生成并妥善保存仅显示一次的 API 令牌。", img: "assets/new-cf-create-token-full.png", caption: "API 令牌配置：勾选 Pages 编辑与 D1 编辑权限", linkText: "打开 Cloudflare API 令牌页 ↗", linkUrl: "https://dash.cloudflare.com/profile/api-tokens" }
      ],
      prompt: "这是我的后端项目仓库【填地址】，请先查看代码里约定的 D1 绑定变量名是什么，并说明需要执行哪些初始化步骤。"
    },
    {
      id: "verify", cat: "ops", num: "09",
      shortTitle: "上线验收",
      coverDesc: "无痕与手机端检查",
      title: "上线后 1 分钟验收",
      outcome: "确认所有访客在电脑和手机都能正常访问",
      accent: "#1F3FB0",
      syn: "拿到正式网址后不要直接群发。花 1 分钟按下面 3 步检查一遍，避免“自己能看、别人打不开”。",
      primaryCta: { label: "打开本手册线上地址示例 ↗", url: "https://heweimian-sys.github.io/website-deploy-sop/" },
      docLink: { label: "查看 GitHub 服务状态 ↗", url: "https://www.githubstatus.com/" },
      sourceLabel: "GitHub 服务状态监控",
      sourceUrl: "https://www.githubstatus.com/",
      steps: [
        { title: "用浏览器「无痕 / 隐私窗口」打开你的网址", desc: "退出个人账号态后测试，确保不需要登录也能正常看到全部页面内容。", done: "无痕窗口可完整加载首页，无 404 或权限拦截。" },
        { title: "用微信或手机浏览器实际打开一次", desc: "检查手机端文字是否挤压、是否有横向滚动条、按钮是否太小点不到。", done: "手机端竖屏排版自然、无横向溢出。" },
        { title: "逐个点击页面里的按钮、截图和外链", desc: "确认所有图片都能加载、外部链接都能打开正确页面。", done: "页面核心交互和外链全部可用。" }
      ],
      prompt: "我的网站已经上线在【填网址】，在手机端打开时发现【描述排版问题】，请先给出修改方案和本地预览，我确认后再推送更新。"
    },
    {
      id: "trouble", cat: "ops", num: "10",
      shortTitle: "报错排查",
      coverDesc: "404 与裂图快速修复",
      title: "遇到 404 或报错怎么办",
      outcome: "定位常见故障原因，一步修好重新发布",
      accent: "#C8432B",
      syn: "遇到报错不要慌，也不要连续反复点重新部署。对照下面 4 种高频情况排查，或把报错复制给 AI。",
      docLink: { label: "查看 Actions 排错文档 ↗", url: "https://docs.github.com/zh/actions" },
      sourceLabel: "GitHub Actions 排错文档",
      sourceUrl: "https://docs.github.com/zh/actions",
      steps: [
        { title: "打开显示 404（找不到网页）", desc: "刚保存 Pages 设置请等 1~2 分钟再刷新；若仍 404，检查仓库是否为 <code>Public</code>、根目录是否有小写 <code>index.html</code>。", done: "仓库为 Public 且根目录存在 index.html。" },
        { title: "网页能打开，但样式全乱、图片裂了", desc: "检查 HTML/CSS 里是否写了以 <code>/</code> 开头的绝对路径（如 <code>/assets/a.png</code>），改成相对路径 <code>assets/a.png</code> 后重新上传。", done: "全部图片与样式在正式网址正常显示。" },
        { title: "推送新代码后，打开还是旧版页面", desc: "先进入你仓库的 <code>Actions</code>（或 Cloudflare 部署列表）确认最新提交已显示成功，再按 <code>Cmd+Shift+R</code> / <code>Ctrl+Shift+R</code> 强制刷新清缓存。", done: "确认最新提交已部署成功，且浏览器显示新版内容。" },
        { title: "构建记录出现红色报错", desc: "点开红色记录查看详细日志，把红色报错文字复制发给 AI 让它定位原因。", done: "找到具体报错行并交给 AI 修复。", svg: UI_MOCK.ghActions, caption: "Actions 列表：点开红色叉号查看并复制报错日志" }
      ],
      prompt: "我的网站遇到问题：\n仓库地址：【填仓库地址】\n线上网址：【填网站地址】\n报错现象或日志：【粘贴报错或截图说明】\n\n请先帮我分析原因并给出修改方案预览，我确认后再提交。"
    },
    {
      id: "prompts", cat: "ops", num: "11",
      shortTitle: "AI 模板",
      coverDesc: "先预览再提交的提示词",
      title: "向 AI 求助的万能提问模板",
      outcome: "一次给齐上下文，让 AI 先预览再安全修改",
      accent: "#1F3FB0",
      syn: "不用背命令或术语。需要 AI 帮你改网页或修报错时，一次提供「仓库地址 + 线上网址 + 期望效果 + 报错日志」，并要求先预览再提交。",
      sourceLabel: "本手册 AI 协作规范",
      sourceUrl: "https://heweimian-sys.github.io/website-deploy-sop/",
      steps: [
        { title: "每次提问带上 4 个要素", desc: "把<strong>仓库地址、线上网址、你期望的效果、当前报错日志或截图</strong>一起发给 AI，避免来回追问。", done: "提问信息完整，AI 能一次给出准确方案。" },
        { title: "默认要求「先给预览并说明改动，确认后再提交」", desc: "避免 AI 直接把未验证的改动推到线上主分支。如需进阶使用自动化令牌，可参考第 08 课「需要自动化时」一节。", done: "确认本地预览无误后再推送到线上。" }
      ],
      prompt: "我想修改/排查已上线的网站：\n1. 仓库地址：【填你的 GitHub 仓库地址】\n2. 线上网址：【填你的网站地址】\n3. 期望效果：【比如：把首屏标题改成……】\n4. 当前报错/问题：【无，或粘贴报错日志】\n\n请先帮我修改并说明改了哪些文件、给出预览效果，等我确认后再提交并推送到 main 分支。"
    },
    {
      id: "maintain", cat: "ops", num: "12",
      shortTitle: "维护回退",
      coverDesc: "日常改版与安全撤回",
      title: "后续维护与版本回退",
      outcome: "学会日常改版更新，改坏时安全撤回旧版",
      accent: "#141414",
      syn: "网站上线后需要改文字、换图片或撤回改坏的版本时，按下面流程操作即可。",
      docLink: { label: "查看 GitHub 回退操作文档 ↗", url: "https://docs.github.com/zh/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request" },
      sourceLabel: "GitHub 提交回退文档",
      sourceUrl: "https://docs.github.com/zh/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request",
      steps: [
        { title: "日常更新网站内容", desc: "GitHub Pages / Cloudflare Pages 只需把新文件上传或推送到 <code>main</code> 分支，等 1~2 分钟自动更新；飞书妙搭直接在编辑器改完后重新点击「发布」。", done: "新版本部署成功且页面内容已更新。" },
        { title: "改坏了怎么回退到旧版本", desc: "按四步撤回：<strong>进入你的仓库顶栏 Code → 点击文件列表右上角时钟图标（Commits）找到出问题的提交 → 让 AI 撤销该次改动（<code>git revert</code>）并推送 → 等待部署完成后验收</strong>。", done: "线上网址恢复到改动前的正常版本。" }
      ],
      prompt: "我刚才推送到仓库【填仓库地址】的版本有问题，请先帮我查看最近提交记录，确认要回退的提交后，再撤销改动并推送恢复。"
    }
  ];

  const CAT_FILTER = {
    all: () => MODULES.map((_, i) => i),
    prep: () => MODULES.map((m, i) => m.cat === "prep" ? i : -1).filter(i => i >= 0),
    github: () => MODULES.map((m, i) => m.cat === "github" ? i : -1).filter(i => i >= 0),
    feishu: () => MODULES.map((m, i) => m.cat === "feishu" ? i : -1).filter(i => i >= 0),
    cf: () => MODULES.map((m, i) => m.cat === "cf" ? i : -1).filter(i => i >= 0),
    ops: () => MODULES.map((m, i) => m.cat === "ops" ? i : -1).filter(i => i >= 0),
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const homeChrome = document.getElementById("homeChrome");
  const stage = document.getElementById("stage");
  const shelf = document.getElementById("shelf");
  const capTitle = document.getElementById("capTitle");
  const capOutcome = document.getElementById("capOutcome");
  const openCapBtn = document.getElementById("openCapBtn");
  const mobileArrows = document.getElementById("mobileArrows");
  const shelfCounter = document.getElementById("shelfCounter");
  const tabInd = document.getElementById("tabInd");
  const tabBtns = [...document.querySelectorAll(".tab")];
  const detail = document.getElementById("detail");
  const posterNav = document.getElementById("posterNav");
  const mobilePosterNav = document.getElementById("mobilePosterNav");
  const mobileTocBtn = document.getElementById("mobileTocBtn");
  const mobileTocDrawer = document.getElementById("mobileTocDrawer");
  const lightbox = document.getElementById("lightbox");
  const resumeBanner = document.getElementById("resumeBanner");
  const resumeText = document.getElementById("resumeText");
  const resumeGoBtn = document.getElementById("resumeGoBtn");

  let visibleIndices = CAT_FILTER.all();
  let currentCat = "all";
  let tapes = [];
  let s = 3, T = 3;
  let activeModuleIdx = 3;
  let openedModuleIdx = -1;
  let dragging = false, dragMoved = false, dragStartX = 0, dragT0 = 0, wheelTimer = null;
  let rafId = null, lastTime = 0;
  let lastFocusBeforeDetail = null, lastFocusBeforeLightbox = null;
  let H = 0, ws = 0, d = 0, gap = 0, W = window.innerWidth;

  // Progress persistence (Remember last step)
  const PROGRESS_KEY = "deploy_sop_last_step_v18";
  function saveLastStep(modIdx, stepNum = 1) {
    const m = MODULES[modIdx];
    if (!m) return;
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({ id: m.id, shortTitle: m.shortTitle, stepNum }));
      renderResumeBanner();
    } catch {}
  }
  function renderResumeBanner() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      const idx = MODULES.findIndex(m => m.id === saved.id);
      if (idx < 0) return;
      resumeText.innerHTML = `上次停留在：<strong>${saved.shortTitle} · 第 ${saved.stepNum} 步</strong>`;
      resumeGoBtn.onclick = () => openDetail(idx, resumeGoBtn, true, saved.stepNum);
      resumeBanner.classList.add("is-show");
    } catch {}
  }

  function buildShelf(cat = "all", targetModuleIdx = null) {
    currentCat = cat;
    visibleIndices = CAT_FILTER[cat] ? CAT_FILTER[cat]() : CAT_FILTER.all();
    stage.innerHTML = "";
    tapes = [];

    const M = visibleIndices.length;
    const copies = M >= 6 ? 2 : (M >= 2 ? 3 : 1);
    const TOTAL = M * copies;

    for (let copy = 0; copy < copies; copy++) {
      for (let pos = 0; pos < M; pos++) {
        const modIdx = visibleIndices[pos];
        const m = MODULES[modIdx];
        const v = copy * M + pos;
        const el = document.createElement("div");
        el.className = "tape";
        el.dataset.v = v;
        el.dataset.modIdx = modIdx;
        el.style.setProperty("--accent", m.accent);
        el.innerHTML = `
          <div class="face sp">
            <div class="sp-bar"></div>
            <div class="sp-num">${m.num}</div>
            <div class="sp-title">${m.shortTitle}</div>
          </div>
          <div class="face cv" tabindex="0" role="button" aria-label="打开第 ${m.num} 课：${m.shortTitle}">
            <div class="cv-top">
              <div class="cv-mod">第 ${m.num} 课</div>
              <div class="cv-title">${m.shortTitle}</div>
              <div class="cv-meta">${m.coverDesc}</div>
            </div>
            <div class="cv-foot">${CAT_NAMES[m.cat]}</div>
          </div>`;
        const cvEl = el.querySelector(".cv");
        cvEl.addEventListener("click", e => {
          if (dragMoved) return;
          e.stopPropagation();
          openDetail(modIdx, cvEl);
        });
        cvEl.addEventListener("keydown", e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openDetail(modIdx, cvEl);
          }
        });
        stage.appendChild(el);
        tapes.push({ v, pos, modIdx, el, sp: el.querySelector(".sp"), cv: cvEl, total: TOTAL });
      }
    }

    let startPos = 0;
    if (targetModuleIdx !== null) {
      const found = visibleIndices.indexOf(targetModuleIdx);
      if (found >= 0) startPos = found;
    } else if (cat === "all") {
      startPos = 3;
    }
    s = startPos; T = startPos;
    mobileArrows.classList.toggle("is-hidden", M <= 1);
    updateTabIndicator();
    renderShelf();
  }

  function updateTabIndicator() {
    let activeBtn = tabBtns.find(b => b.dataset.cat === currentCat) || tabBtns[0];
    tabBtns.forEach(b => {
      const isAct = b === activeBtn;
      b.classList.toggle("is-active", isAct);
      b.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    tabInd.style.width = activeBtn.offsetWidth + "px";
    tabInd.style.height = activeBtn.offsetHeight + "px";
    tabInd.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    if (!reducedMotion) {
      activeBtn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }

  function measure() {
    W = window.innerWidth;
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;left:-9999px;height:var(--H);visibility:hidden;";
    document.body.appendChild(probe);
    H = probe.getBoundingClientRect().height || 290;
    probe.remove();
    ws = H * 142 / 840;
    d = H * 474 / 900;
    gap = H * 0.035;
    stage.style.setProperty("--ws", ws + "px");
    stage.style.setProperty("--d", d + "px");
    updateTabIndicator();
    renderShelf();
  }

  function setActiveFromShelf(posInVisible) {
    const M = visibleIndices.length;
    const normPos = ((posInVisible % M) + M) % M;
    const modIdx = visibleIndices[normPos];
    activeModuleIdx = modIdx;
    const m = MODULES[modIdx];
    capTitle.textContent = m.title;
    capOutcome.textContent = m.outcome;
    openCapBtn.textContent = `打开 ${m.shortTitle} 教程`;
    shelfCounter.textContent = `${normPos + 1} / ${M}`;
  }

  function smoothstep(x) { return x * x * (3 - 2 * x); }
  function B(r) { return Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) * 0.5 : (r > 0 ? 0.5 : -0.5); }

  function renderShelf() {
    const M = visibleIndices.length;
    if (!M) return;
    setActiveFromShelf(Math.round(s));
    const maxVis = W / 2 + 1.5 * d;
    const TOTAL = tapes[0]?.total || M;

    for (const t of tapes) {
      let r = TOTAL === 1 ? 0 : (((t.v - s) % TOTAL + TOTAL) % TOTAL);
      if (TOTAL > 1 && r > TOTAL / 2) r -= TOTAL;
      const x = r * (ws + gap) + (d - ws + 1.6 * gap) * B(r);
      if (Math.abs(x) > maxVis) { t.el.style.visibility = "hidden"; continue; }
      t.el.style.visibility = "visible";
      const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
      const ry = -90 * o;
      const rz = -4.0 * o;
      const z = o * 0.18 * H;
      const y = -o * 0.02 * H;
      t.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateZ(${rz.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      const isCenter = Math.abs(r) < 0.5;
      t.el.style.zIndex = isCenter ? 200 : Math.round(100 - Math.abs(r) * 4);
      t.sp.style.pointerEvents = isCenter ? "none" : "auto";
      t.cv.style.pointerEvents = isCenter ? "auto" : "none";
    }
  }

  function startLoop() {
    if (reducedMotion) { s = T; renderShelf(); return; }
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
      s = T; renderShelf(); rafId = null; return;
    }
    s += diff * (1 - Math.exp(-k * dt));
    renderShelf();
    rafId = requestAnimationFrame(tick);
  }

  function moveTo(newT) {
    if (visibleIndices.length <= 1) return;
    T = newT;
    startLoop();
  }

  // Spine click & shelf drag
  shelf.addEventListener("pointerdown", e => {
    if (detail.classList.contains("is-open")) return;
    dragging = true; dragMoved = false; dragStartX = e.clientX; dragT0 = T;
    shelf.classList.add("is-dragging");
  });
  window.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 12) dragMoved = true;
    if (dragMoved) moveTo(dragT0 - dx / (ws + gap));
  });
  window.addEventListener("pointerup", e => {
    if (!dragging) return;
    dragging = false;
    shelf.classList.remove("is-dragging");
    if (dragMoved) {
      moveTo(Math.round(T));
      setTimeout(() => { dragMoved = false; }, 50);
    } else {
      const tapeEl = e.target.closest(".tape");
      if (tapeEl) {
        const v = Number(tapeEl.dataset.v);
        const TOTAL = tapes[0]?.total || 1;
        let r = TOTAL === 1 ? 0 : (((v - s) % TOTAL + TOTAL) % TOTAL);
        if (TOTAL > 1 && r > TOTAL / 2) r -= TOTAL;
        if (Math.abs(r) >= 0.5) moveTo(Math.round(T + r));
      }
    }
  });

  shelf.addEventListener("wheel", e => {
    if (detail.classList.contains("is-open") || visibleIndices.length <= 1) return;
    e.preventDefault();
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    moveTo(T + (delta / (ws + gap)) * 0.45);
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => moveTo(Math.round(T)), 140);
  }, { passive: false });

  document.getElementById("prevBtn").addEventListener("click", () => moveTo(Math.round(T) - 1));
  document.getElementById("nextBtn").addEventListener("click", () => moveTo(Math.round(T) + 1));
  openCapBtn.addEventListener("click", () => openDetail(activeModuleIdx, openCapBtn));

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => buildShelf(btn.dataset.cat));
  });
  document.getElementById("allTabJump").addEventListener("click", () => {
    buildShelf("all", 0);
    openDetail(0, document.getElementById("allTabJump"));
  });
  document.getElementById("logoHomeBtn").addEventListener("click", () => buildShelf("all", 3));

  const HERO_BOOKS = {
    feishu: {
      accent: "#1B2A4A",
      kicker: "第 06 课 · 飞书妙搭",
      title: "飞书发布",
      outcome: "输入需求生成网页，拿到可分享链接",
      svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="200" height="130" rx="6" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="1.5"/>
        <rect x="10" y="10" width="200" height="24" rx="6" fill="#1B2A4A"/>
        <circle cx="24" cy="22" r="3.5" fill="#EDEBE6"/><circle cx="35" cy="22" r="3.5" fill="#EDEBE6"/>
        <rect x="24" y="46" width="84" height="46" rx="4" fill="#E9EEFF" stroke="#1B2A4A"/>
        <line x1="120" y1="52" x2="192" y2="52" stroke="#1B2A4A" stroke-width="2"/>
        <line x1="120" y1="64" x2="180" y2="64" stroke="#6D6A63" stroke-width="1.5"/>
        <line x1="120" y1="76" x2="165" y2="76" stroke="#6D6A63" stroke-width="1.5"/>
        <rect x="24" y="106" width="172" height="20" rx="4" fill="#1F3FB0"/>
        <text x="110" y="120" text-anchor="middle" font-size="9" fill="#FFFFFF">生成页面预览</text>
      </svg>`
    },
    ghpages: {
      accent: "#3D5A80",
      kicker: "第 04 课 · GitHub Pages",
      title: "GitHub 上线",
      outcome: "上传网页文件，拿到可分享的网址",
      svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="14" width="110" height="80" rx="4" fill="#FFFFFF" stroke="#3D5A80" stroke-width="1.5"/>
        <text x="28" y="36" font-family="monospace" font-size="10" fill="#141414">index.html</text>
        <text x="28" y="54" font-family="monospace" font-size="10" fill="#6D6A63">styles.css</text>
        <text x="28" y="72" font-family="monospace" font-size="10" fill="#6D6A63">assets/</text>
        <path d="M134 54 H158" stroke="#1F3FB0" stroke-width="2" stroke-dasharray="3 2"/>
        <rect x="34" y="106" width="170" height="30" rx="15" fill="#E9EEFF" stroke="#1F3FB0" stroke-width="1.5"/>
        <text x="119" y="125" text-anchor="middle" font-family="monospace" font-size="10" font-weight="600" fill="#1F3FB0">username.github.io</text>
      </svg>`
    },
    cfpages: {
      accent: "#4A607A",
      kicker: "第 07 课 · Cloudflare Pages",
      title: "Cloudflare 部署",
      outcome: "连接 GitHub 仓库，拿到 pages.dev 网址",
      svg: `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="24" width="54" height="44" rx="4" fill="#FFFFFF" stroke="#4A607A" stroke-width="1.5"/>
        <text x="43" y="50" text-anchor="middle" font-size="10" fill="#141414">Git</text>
        <path d="M74 46 H94" stroke="#4A607A" stroke-width="1.5"/>
        <rect x="96" y="24" width="54" height="44" rx="4" fill="#E9EEFF" stroke="#1F3FB0" stroke-width="1.5"/>
        <text x="123" y="50" text-anchor="middle" font-size="10" fill="#1F3FB0">Build</text>
        <path d="M154 46 H172" stroke="#4A607A" stroke-width="1.5"/>
        <rect x="30" y="96" width="166" height="32" rx="4" fill="#4A607A"/>
        <text x="113" y="116" text-anchor="middle" font-family="monospace" font-size="10" fill="#FFFFFF">https://xxx.pages.dev</text>
      </svg>`
    }
  };

  let featuredRouteId = "ghpages";
  const heroBook = document.getElementById("heroBook");
  const heroBookKicker = document.getElementById("heroBookKicker");
  const heroBookTitle = document.getElementById("heroBookTitle");
  const heroBookArt = document.getElementById("heroBookArt");
  const heroBookOutcome = document.getElementById("heroBookOutcome");
  const entryPills = [...document.querySelectorAll("[data-entry]")];

  function setHeroBook(routeId, animate = true) {
    if (!HERO_BOOKS[routeId] || (routeId === featuredRouteId && animate)) return;
    featuredRouteId = routeId;
    entryPills.forEach(p => p.classList.toggle("is-featured", p.dataset.entry === routeId));
    const b = HERO_BOOKS[routeId];
    const apply = () => {
      heroBook.style.setProperty("--book-accent", b.accent);
      heroBookKicker.textContent = b.kicker;
      heroBookTitle.textContent = b.title;
      heroBookArt.innerHTML = b.svg;
      heroBookOutcome.textContent = b.outcome;
    };
    if (!animate || reducedMotion) {
      apply();
      return;
    }
    heroBook.classList.add("is-swapping");
    setTimeout(() => {
      apply();
      heroBook.classList.remove("is-swapping");
    }, 110);
  }

  heroBook.addEventListener("pointerenter", () => {
    if (reducedMotion) return;
    heroBook.classList.remove("is-rippling");
    void heroBook.offsetWidth;
    heroBook.classList.add("is-rippling");
  });
  heroBook.addEventListener("click", () => {
    const idx = MODULES.findIndex(m => m.id === featuredRouteId);
    if (idx >= 0) { buildShelf("all", idx); openDetail(idx, heroBook); }
  });
  heroBook.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      heroBook.click();
    }
  });

  entryPills.forEach(btn => {
    btn.addEventListener("mouseenter", () => setHeroBook(btn.dataset.entry, true));
    btn.addEventListener("focus", () => setHeroBook(btn.dataset.entry, true));
    btn.addEventListener("click", () => {
      const idx = MODULES.findIndex(m => m.id === btn.dataset.entry);
      if (idx >= 0) {
        buildShelf("all", idx);
        openDetail(idx, btn);
      }
    });
  });

  setHeroBook("ghpages", false);

  function renderTocList(container, curIdx) {
    container.innerHTML = MODULES.map((item, i) => `
      <li>
        <button class="poster-nav-btn ${i === curIdx ? "is-cur" : ""}" type="button" data-idx="${i}">
          <span>${item.num} · ${item.shortTitle}</span>
          ${i === curIdx ? '<span class="cur-tag">当前</span>' : ""}
        </button>
      </li>
    `).join("");
    container.querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => {
        const nextIdx = Number(b.dataset.idx);
        mobileTocDrawer.classList.remove("is-open");
        mobileTocBtn.setAttribute("aria-expanded", "false");
        openDetail(nextIdx);
      });
    });
  }

  function renderDetailContent(idx, targetStepNum = null) {
    const m = MODULES[idx];
    document.getElementById("detailTopTitle").textContent = window.innerWidth <= 767 ? `第 ${m.num} 课` : "网站部署上线 SOP";
    document.getElementById("dSub").textContent = `第 ${m.num} 课 · ${CAT_NAMES[m.cat]}`;
    document.getElementById("dTitle").textContent = m.title;
    document.getElementById("dSyn").innerHTML = m.syn;

    let linksHtml = "";
    if (m.primaryCta) {
      linksHtml += `<a class="d-btn-primary" href="${m.primaryCta.url}" target="_blank" rel="noopener noreferrer">${m.primaryCta.label}</a>`;
    }
    if (m.docLink) {
      linksHtml += `<a class="d-doc-link" href="${m.docLink.url}" target="_blank" rel="noopener noreferrer">${m.docLink.label}</a>`;
    }
    document.getElementById("dLinks").innerHTML = linksHtml;

    const stepsHtml = (m.optionalHtml || "") + m.steps.map((st, i) => {
      const stepNum = i + 1;
      const media = st.img
        ? `<button class="step-shot-btn" type="button" aria-label="放大：${st.caption || st.title}" data-cap="${st.caption || st.title}"><img src="${st.img}" alt="${st.title}" loading="lazy"><div class="shot-cap">${st.caption || st.title}</div></button>`
        : (st.svg ? `<button class="step-shot-btn" type="button" aria-label="放大：${st.caption || st.title}" data-cap="${st.caption || st.title}">${st.svg}<div class="shot-cap">${st.caption || st.title}</div></button>` : "");
      const doneHtml = st.done ? `<div class="step-done"><span class="done-tag">完成标志</span><span>${st.done}</span></div>` : "";
      const troubleHtml = st.troubleTitle ? `<details class="inline-trouble"><summary>${st.troubleTitle}</summary><div class="inline-trouble-body">${st.troubleBody}</div></details>` : "";
      const extLink = st.linkUrl ? `<a class="step-link" href="${st.linkUrl}" target="_blank" rel="noopener noreferrer">${st.linkText}</a>` : "";
      const jumpBtn = st.jumpId ? `<button class="step-link" type="button" style="background:none;border:none;padding:0;" data-jump="${st.jumpId}">${st.jumpLabel}</button>` : "";
      return `<div class="step-card" id="step-card-${stepNum}" data-step-num="${stepNum}">
        <div class="step-head">
          <div class="step-head-left">
            <div class="step-num">${stepNum}</div>
            <div class="step-title">${st.title}</div>
          </div>
          <button class="step-share-btn" type="button" data-share-step="${stepNum}" aria-label="复制第 ${stepNum} 步链接">分享这步</button>
        </div>
        <div class="step-desc">${st.desc}</div>
        ${doneHtml}
        ${troubleHtml}
        ${extLink}${jumpBtn}
        ${media}
      </div>`;
    }).join("");
    document.getElementById("dSteps").innerHTML = stepsHtml;

    const checklistWrap = document.getElementById("routeChecklistWrap");
    if (m.hasChecklist) {
      checklistWrap.innerHTML = `<div class="route-checklist">
        <div class="route-check-title">上线收尾验收清单（全部打勾即完成）</div>
        <label class="route-check-item"><input type="checkbox"> 正式网址能在浏览器无痕窗口正常打开</label>
        <label class="route-check-item"><input type="checkbox"> 目标读者确认有访问权限，能看到内容</label>
        <label class="route-check-item"><input type="checkbox"> 手机浏览器竖屏显示正常，无横向溢出</label>
        <div class="route-check-foot">
          <span style="font-size:13px;color:var(--muted);">以后要改文字或图片？</span>
          <button class="text-btn" type="button" data-jump="maintain" style="min-height:36px;">以后怎么更新内容 →</button>
        </div>
      </div>`;
    } else {
      checklistWrap.innerHTML = "";
    }

    document.getElementById("dPromptText").textContent = m.prompt;
    document.getElementById("dSourceMeta").innerHTML = `
      <span>上次核对日期：2026-12-08</span>
      <span>官方来源：<a href="${m.sourceUrl}" target="_blank" rel="noopener noreferrer">${m.sourceLabel} ↗</a></span>
    `;

    const nextIdx = (idx + 1) % MODULES.length;
    const nextMod = MODULES[nextIdx];
    document.getElementById("dNextBar").innerHTML = `<button class="d-btn-primary" type="button" id="nextLessonBtn">下一课：第 ${nextMod.num} 课 ${nextMod.shortTitle} →</button>`;
    document.getElementById("nextLessonBtn").addEventListener("click", () => openDetail(nextIdx));

    renderTocList(posterNav, idx);
    renderTocList(mobilePosterNav, idx);

    if (targetStepNum) {
      const scrollToStep = (smooth) => {
        const card = document.getElementById(`step-card-${targetStepNum}`);
        if (!card) return;
        card.classList.add("is-highlighted");
        const topH = detail.querySelector(".detail-top")?.offsetHeight || 64;
        const targetTop = Math.max(0, card.offsetTop - topH - 12);
        detail.scrollTo({ top: targetTop, behavior: smooth && !reducedMotion ? "smooth" : "auto" });
      };
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToStep(false)));
      setTimeout(() => scrollToStep(true), 320);
    }
  }

  function openDetail(idx, triggerEl = null, updateHash = true, targetStepNum = null) {
    if (!detail.classList.contains("is-open")) {
      lastFocusBeforeDetail = triggerEl || document.activeElement;
    }
    openedModuleIdx = idx;
    saveLastStep(idx, targetStepNum || 1);
    renderDetailContent(idx, targetStepNum);
    if (!targetStepNum) detail.scrollTop = 0;
    detail.classList.add("is-open");
    homeChrome.inert = true;
    if (updateHash && MODULES[idx]) {
      const hash = targetStepNum ? `#${MODULES[idx].id}/step-${targetStepNum}` : `#${MODULES[idx].id}`;
      history.replaceState(null, "", hash);
    }
    requestAnimationFrame(() => document.getElementById("closeBtn").focus());
  }

  function closeDetail() {
    detail.classList.remove("is-open");
    homeChrome.inert = false;
    openedModuleIdx = -1;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocusBeforeDetail && typeof lastFocusBeforeDetail.focus === "function") {
      lastFocusBeforeDetail.focus();
    }
  }

  document.getElementById("closeBtn").addEventListener("click", closeDetail);

  mobileTocBtn.addEventListener("click", () => {
    const open = mobileTocDrawer.classList.toggle("is-open");
    mobileTocBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  async function copyInPlace(btn, text, origLabel, okLabel = "已复制 ✓") {
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = okLabel;
    } catch {
      btn.textContent = "复制失败";
    }
    setTimeout(() => { btn.textContent = origLabel; }, 1600);
  }

  document.getElementById("copyLessonLinkBtn").addEventListener("click", () => {
    const btn = document.getElementById("copyLessonLinkBtn");
    const idx = openedModuleIdx >= 0 ? openedModuleIdx : activeModuleIdx;
    const id = MODULES[idx]?.id || "";
    const url = location.origin + location.pathname + (id ? "#" + id : "");
    copyInPlace(btn, url, "复制链接");
  });

  document.getElementById("copyBtn").addEventListener("click", () => {
    const text = document.getElementById("dPromptText").textContent || "";
    const btn = document.getElementById("copyBtn");
    copyInPlace(btn, text, "复制提示词");
  });

  detail.addEventListener("click", e => {
    const shareBtn = e.target.closest("[data-share-step]");
    if (shareBtn) {
      const stepNum = Number(shareBtn.dataset.shareStep);
      const idx = openedModuleIdx >= 0 ? openedModuleIdx : activeModuleIdx;
      const id = MODULES[idx]?.id || "";
      saveLastStep(idx, stepNum);
      const url = location.origin + location.pathname + `#${id}/step-${stepNum}`;
      copyInPlace(shareBtn, url, "分享这步");
      return;
    }

    const card = e.target.closest(".step-card[data-step-num]");
    if (card && openedModuleIdx >= 0) {
      saveLastStep(openedModuleIdx, Number(card.dataset.stepNum));
    }

    const jumpBtn = e.target.closest("[data-jump]");
    if (jumpBtn) {
      const idx = MODULES.findIndex(m => m.id === jumpBtn.dataset.jump);
      if (idx >= 0) openDetail(idx);
      return;
    }

    const shotBtn = e.target.closest(".step-shot-btn");
    if (shotBtn) {
      const media = shotBtn.querySelector("img, svg");
      if (media) {
        lastFocusBeforeLightbox = shotBtn;
        document.getElementById("lightboxCap").textContent = shotBtn.dataset.cap || "截图预览";
        document.getElementById("lightboxMedia").innerHTML = media.outerHTML;
        setLbZoom(false);
        lightbox.classList.add("is-open");
        requestAnimationFrame(() => document.getElementById("lightboxClose").focus());
      }
    }
  });

  let lbZoomed = false;
  const zoomBtn = document.getElementById("zoomToggleBtn");
  const lbHint = document.getElementById("lightboxHint");
  function setLbZoom(zoomed) {
    lbZoomed = zoomed;
    const el = document.querySelector("#lightboxMedia img, #lightboxMedia svg");
    if (el) el.style.width = zoomed ? "200%" : "100%";
    zoomBtn.textContent = zoomed ? "还原 1×" : "放大 2×";
    lbHint.classList.toggle("is-show", zoomed);
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    if (lastFocusBeforeLightbox && typeof lastFocusBeforeLightbox.focus === "function") {
      lastFocusBeforeLightbox.focus();
    }
  }
  zoomBtn.addEventListener("click", () => setLbZoom(!lbZoomed));
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });

  window.addEventListener("keydown", e => {
    const lbOpen = lightbox.classList.contains("is-open");
    const isOpen = detail.classList.contains("is-open");
    if (e.key === "Escape" && lbOpen) closeLightbox();
    else if (e.key === "Escape" && isOpen) closeDetail();
    else if (e.key === "ArrowLeft" && !isOpen) moveTo(Math.round(T) - 1);
    else if (e.key === "ArrowRight" && !isOpen) moveTo(Math.round(T) + 1);
    else if (e.key === "Enter" && !isOpen && document.activeElement === document.body) openDetail(activeModuleIdx, openCapBtn);
  });

  function openFromHash() {
    const raw = location.hash.replace(/^#/, "");
    if (!raw) return;
    const [id, stepPart] = raw.split("/");
    const idx = MODULES.findIndex(m => m.id === id);
    if (idx >= 0) {
      const stepMatch = stepPart && stepPart.match(/^step-(\d+)$/);
      const stepNum = stepMatch ? Number(stepMatch[1]) : null;
      buildShelf("all", idx);
      openDetail(idx, null, false, stepNum);
    }
  }
  window.addEventListener("hashchange", openFromHash);
  window.addEventListener("resize", measure);

  renderResumeBanner();
  buildShelf("all", 3);
  measure();
  openFromHash();
})();
