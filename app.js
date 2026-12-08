(() => {
  const UI_MOCK = {
    pathCheck: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="200" fill="#ffffff"/>
      <rect x="24" y="20" width="320" height="160" rx="8" fill="#f7eef1" stroke="#42242e" stroke-width="2"/>
      <text x="44" y="52" font-family="sans-serif" font-size="14" font-weight="700" fill="#f66a06">✕ 错误写法（上线后会裂图/没样式）</text>
      <text x="44" y="88" font-family="monospace" font-size="13" fill="#42242e">&lt;img src="/assets/logo.png"&gt;</text>
      <text x="44" y="118" font-family="sans-serif" font-size="12.5" fill="#42242e">开头带斜杠 / 会找不到仓库子目录里的图片</text>
      <text x="44" y="144" font-family="sans-serif" font-size="12.5" fill="#42242e">首页文件若叫 Home.html 也会直接 404</text>
      <rect x="376" y="20" width="320" height="160" rx="8" fill="#e9f3eb" stroke="#1e3219" stroke-width="2"/>
      <text x="396" y="52" font-family="sans-serif" font-size="14" font-weight="700" fill="#1e3219">✓ 正确写法（相对路径，直接可用）</text>
      <text x="396" y="88" font-family="monospace" font-size="13" fill="#1e3219">&lt;img src="assets/logo.png"&gt;</text>
      <text x="396" y="118" font-family="sans-serif" font-size="12.5" fill="#243f42">去掉最前面的斜杠 / ，改用相对路径</text>
      <text x="396" y="144" font-family="sans-serif" font-size="12.5" fill="#243f42">同时确认仓库根目录有小写的 index.html</text>
    </svg>`,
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
    </svg>`
  };

  const CHAPTERS = [
    {
      id: "ch1",
      num: "01",
      badge: "选型 & 网络说明",
      title: "3 种免费上线方式怎么选 & 什么时候开代理",
      syn: "把做好的网页发到网上完全不用买服务器！按「谁来看」和「有没有数据库」选一种免费方式；同时分清哪一步需要开代理（翻墙软件），避开 90% 的“打不开”坑。",
      links: [
        { label: "GitHub 新建仓库", url: "https://github.com/new", primary: true },
        { label: "生成 GitHub 推送 Token", url: "https://github.com/settings/tokens/new?description=website-deploy&scopes=repo" },
        { label: "飞书官网", url: "https://www.feishu.cn/" },
        { label: "Cloudflare 控制台", url: "https://dash.cloudflare.com/" }
      ],
      steps: [
        {
          title: "方式一：GitHub Pages（纯静态网页最推荐）",
          desc: "如果网页是 AI 写的 HTML 页面（没有后台数据库），把代码放进公开仓库，打开开关就能免费生成 <code>https://用户名.github.io/仓库名/</code>。",
          linkText: "直达：新建 GitHub 仓库 →",
          linkUrl: "https://github.com/new"
        },
        {
          title: "方式二：飞书妙搭（国内免翻墙秒开首选）",
          desc: "如果网页主要给国内同事、客户看，或者不想装 Git / 开代理，直接用飞书工作台里的「飞书妙搭」，制作、发布和访问 100% 国内直连秒开。",
          linkText: "直达：打开飞书工作台 →",
          linkUrl: "https://www.feishu.cn/"
        },
        {
          title: "方式三：Cloudflare Pages（不限流量 / 需要 D1 数据库）",
          desc: "免费不限流量，且支持 D1 数据库与后端函数。如果国内网络登录后台转圈，开代理操作即可。",
          linkText: "直达：Cloudflare 控制台 →",
          linkUrl: "https://dash.cloudflare.com/"
        },
        {
          title: "代理说明：什么时候需要开代理？",
          desc: "① <strong>上传代码到 GitHub / 登录 Cloudflare 后台</strong>时，如果一直转圈或超时，建议开代理；② 使用<strong>飞书妙搭</strong>全程完全不用开代理；③ 别人打开你上线的 <code>*.github.io</code> 或飞书链接通常也不用开代理。"
        }
      ],
      prompt: "我完全不懂代码，现在有一个做好的网页项目想免费上线。请帮我看看项目文件夹，告诉我它最适合用 GitHub Pages、飞书妙搭还是 Cloudflare Pages？"
    },
    {
      id: "ch2",
      num: "02",
      badge: "上线前体检",
      title: "上线前 30 秒体检（index.html 小写 + 相对路径）",
      syn: "把网站推到 GitHub 之前，只需花 30 秒检查 2 件事：根目录有没有全小写的 index.html，以及图片/样式路径有没有多写开头的斜杠 /。",
      links: [
        { label: "新建 GitHub 仓库", url: "https://github.com/new", primary: true },
        { label: "本教程示例仓库", url: "https://github.com/heweimian-sys/website-deploy-sop" }
      ],
      steps: [
        {
          title: "检查 1：首页文件必须叫 index.html（全小写）",
          desc: "浏览器打开网址时默认只认 <code>index.html</code>。如果首页叫 <code>Home.html</code> 或 <code>Index.html</code>（大写 I），上线后会直接显示 404 找不到页面。"
        },
        {
          title: "检查 2：图片和样式要用「相对路径」",
          desc: "看下图对比：千万不要写成 <code>/assets/logo.png</code>（开头带斜杠），要去掉开头的斜杠写成 <code>assets/logo.png</code>，否则在 GitHub Pages 子目录下会裂图、没样式。",
          svg: UI_MOCK.pathCheck,
          caption: "图解：去掉路径最前面的斜杠 / ，保证 GitHub Pages 不裂图"
        }
      ],
      prompt: "请帮我检查当前项目：1. 根目录有没有全小写的 index.html？2. HTML/CSS 里的图片和资源路径有没有带开头的斜杠 / ？如果有请直接帮我改成相对路径。"
    },
    {
      id: "ch3",
      num: "03",
      badge: "方式一 · GitHub Pages",
      title: "GitHub Pages 手把手上线（附标注图与直达链接）",
      syn: "最简单、零第三方账号的上线方法！把代码推到公开（Public）仓库后，按下面标注图 ① → ② → ③ 点几下，1~2 分钟就上线。",
      links: [
        { label: "直达 Settings → Pages", url: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages", primary: true },
        { label: "查看 Actions 发布进度", url: "https://github.com/heweimian-sys/website-deploy-sop/actions" },
        { label: "新建 GitHub 仓库", url: "https://github.com/new" },
        { label: "查看本教程已上线效果", url: "https://heweimian-sys.github.io/website-deploy-sop/" }
      ],
      steps: [
        {
          title: "第 1 步：新建仓库并把代码推上去（确认是 Public 公开）",
          desc: "免费版 GitHub Pages 需要仓库为 <code>Public</code>（公开）。不会用 git 命令没关系，把新建好的仓库网址发给 AI，让 AI 帮你推送即可。",
          linkText: "直达：新建 GitHub 仓库 →",
          linkUrl: "https://github.com/new"
        },
        {
          title: "第 2 步：按标注图 ① Settings → ② Pages → ③ 选 main + /(root) 点 Save",
          desc: "进入仓库后按红蓝圆圈顺序点击：① 顶部点 <code>Settings</code>；② 左侧菜单点 <code>Pages</code>；③ Branch 下拉选 <code>main</code> 和 <code>/ (root)</code>，然后点绿色 <code>Save</code>。",
          svg: UI_MOCK.ghSettings,
          caption: "标注图：按 ① Settings → ② Pages → ③ 选 main + /(root) 点 Save",
          linkText: "直达：GitHub Pages 设置页 →",
          linkUrl: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages"
        },
        {
          title: "第 3 步：等 1~2 分钟刷新页面，点击 Visit site 访问",
          desc: "点完 Save 后等 1~2 分钟<strong>刷新当前网页</strong>，页面顶部会出现绿色提示框 <code>Your site is live at...</code>，点 <code>Visit site</code> 就能看到你的网站！",
          svg: UI_MOCK.ghLive,
          caption: "标注图：出现 Your site is live at... 后点击 Visit site 即可访问",
          linkText: "查看本教程上线效果 →",
          linkUrl: "https://heweimian-sys.github.io/website-deploy-sop/"
        },
        {
          title: "第 4 步（如果是 React / Vue / Vite 项目）：看 Actions 绿色对勾",
          desc: "如果项目里有 <code>package.json</code>，让 AI 生成 <code>.github/workflows/deploy.yml</code> 并把 Pages 的 Source 改为 <code>GitHub Actions</code>，然后点开顶部 <code>Actions</code> 看是不是绿色对勾（✓）。",
          svg: UI_MOCK.ghActions,
          caption: "标注图：Actions 绿色对勾代表构建成功，红色叉号点进去复制报错给 AI",
          linkText: "直达：GitHub Actions 状态页 →",
          linkUrl: "https://github.com/heweimian-sys/website-deploy-sop/actions"
        }
      ],
      prompt: "我已经把代码推到了 GitHub 仓库【填仓库地址】，如果项目里有 package.json 请帮我配好 .github/workflows/deploy.yml 自动部署到 GitHub Pages；如果是纯 HTML 请告诉我 Settings → Pages 里 Branch 怎么选。"
    },
    {
      id: "ch4",
      num: "04",
      badge: "方式二 · 飞书妙搭",
      title: "飞书妙搭手把手上线（国内免翻墙秒开）",
      syn: "不想折腾 GitHub 账号和代理，或者网页主要给国内同事和客户看，用「飞书妙搭」最省心——国内任何网络打开都是秒开。",
      links: [
        { label: "直达飞书官网 / 工作台", url: "https://www.feishu.cn/", primary: true },
        { label: "飞书产品介绍", url: "https://www.feishu.cn/product/base" }
      ],
      steps: [
        {
          title: "第 1 步：登录飞书工作台，打开「飞书妙搭」",
          desc: "点击上方直达链接登录飞书，在工作台找到「飞书妙搭」并新建页面。可以用文字描述让 AI 自动生成页面，也可以直接拖拽组件填入文案和链接。",
          linkText: "直达：飞书官网登录 →",
          linkUrl: "https://www.feishu.cn/"
        },
        {
          title: "第 2 步：双端预览 → 点击右上角「发布」",
          desc: "先点右上角「预览」分别看看电脑和手机显示效果，确认无误后点击绿色的「发布」按钮。",
          svg: UI_MOCK.feishuUI,
          caption: "标注图：飞书妙搭搭建、双端预览与一键发布流程"
        },
        {
          title: "第 3 步：设置访问权限并复制链接分享",
          desc: "发布弹窗里选择「互联网公开访问」或「仅组织内成员可见」，复制生成的在线链接发到微信或飞书群，国内 100% 免翻墙秒开。"
        }
      ],
      prompt: "我想把这套网页的内容搬到「飞书妙搭」上发布，请帮我把页面内容整理成清晰的模块文案和按钮链接清单，方便我直接填进飞书妙搭。"
    },
    {
      id: "ch5",
      num: "05",
      badge: "方式三 · Cloudflare Pages",
      title: "Cloudflare Pages 上线（附 6 张真实中文后台截图）",
      syn: "Cloudflare Pages 免费不限流量，适合静态站和带后端函数的项目。下面每一步都附带真实后台截图，跟着红框点就行（部分网络登录后台建议开代理）。",
      links: [
        { label: "直达 Cloudflare 控制台", url: "https://dash.cloudflare.com/", primary: true },
        { label: "Cloudflare Pages 官方文档", url: "https://developers.cloudflare.com/pages/" }
      ],
      steps: [
        {
          title: "第 1 步：点击右上角头像图标打开用户菜单",
          desc: "登录 Cloudflare 控制台后，点击右上角小人头像，找到语言设置项 <code>Language</code>。",
          img: "assets/new-cf-user-menu.png",
          caption: "真实截图 1：点击右上角头像图标打开用户菜单"
        },
        {
          title: "第 2 步：选择「简体中文」切换为中文界面",
          desc: "在语言下拉菜单中点击「简体中文」，整个后台立刻变成熟悉的中文。",
          img: "assets/new-cf-language-settings.png",
          caption: "真实截图 2：选择「简体中文」切换语言"
        },
        {
          title: "第 3 步：左侧进入「计算 → Workers 和 Pages」",
          desc: "在左侧导航栏展开「计算（Compute）」，点击「Workers 和 Pages」。",
          img: "assets/new-cf-workers-pages-full.png",
          caption: "真实截图 3：左侧菜单「计算 → Workers 和 Pages」入口"
        },
        {
          title: "第 4 步：点击右上角「创建应用程序」",
          desc: "进入 Workers 和 Pages 列表页后，点击右上角蓝色的「创建应用程序」按钮。",
          img: "assets/new-cf-workers-pages.png",
          caption: "真实截图 4：右上角「创建应用程序」按钮位置"
        },
        {
          title: "第 5 步：点「Continue with GitHub」或底部 Pages 入口",
          desc: "在新页面点「Continue with GitHub」，或者拉到页面最底部点「想要部署 Pages？开始使用」。",
          img: "assets/new-cf-create-page-full.png",
          caption: "真实截图 5：选择「Continue with GitHub」或底部「开始使用」"
        },
        {
          title: "第 6 步：导入现有 Git 存储库并保存部署",
          desc: "授权并选中你的 GitHub 仓库，填写构建命令与输出目录（不会填直接用下面提示词问 AI），点「保存并部署」即可生成 <code>xxx.pages.dev</code>。",
          img: "assets/new-cf-pages-create.png",
          caption: "真实截图 6：导入现有 Git 存储库并部署"
        }
      ],
      prompt: "我要把 GitHub 仓库【填仓库地址】部署到 Cloudflare Pages，请用大白话告诉我：1. 构建命令（Build command）填什么？2. 构建输出目录（Build output directory）填什么？"
    },
    {
      id: "ch6",
      num: "06",
      badge: "Cloudflare 进阶",
      title: "Cloudflare D1 数据库与 API 令牌（附真实截图）",
      syn: "纯展示网页可跳过本章！只有网站需要保存数据（搜索 / 登录 / 留言），或想把 API 钥匙交给 AI 自动部署 Cloudflare 时才需要操作。",
      links: [
        { label: "直达 Cloudflare API 令牌页", url: "https://dash.cloudflare.com/profile/api-tokens", primary: true },
        { label: "Cloudflare 控制台", url: "https://dash.cloudflare.com/" }
      ],
      steps: [
        {
          title: "第 1 步：创建 D1 SQLite 数据库",
          desc: "左侧菜单点「存储和数据库 → D1 SQLite 数据库」，点击创建并输入数据库名称（例如 <code>zhixin-logs</code>）。",
          img: "assets/new-cf-d1-create-form-detail.png",
          caption: "真实截图 1：输入数据库名称并创建 D1 数据库"
        },
        {
          title: "第 2 步：回到 Pages 项目绑定 D1 数据库",
          desc: "进入你的 Pages 项目 →「设置」→「函数」→「绑定」→ 添加「D1 数据库」，变量名填写代码约定名称（如 <code>DB</code>），保存后重新部署生效。",
          img: "assets/new-cf-pages-bindings.png",
          caption: "真实截图 2：在 Pages 绑定区域添加 D1 数据库"
        },
        {
          title: "第 3 步：创建 API Token（给 AI 的自动部署钥匙）",
          desc: "打开右上角头像或左侧「管理帐户 → 帐户 API 令牌」→ 创建令牌，勾选 Pages 编辑与 D1 编辑权限；创建完成后<strong>立刻复制保存</strong>（只显示一次）。",
          img: "assets/new-cf-create-token-full.png",
          caption: "真实截图 3：创建 API 令牌页面与权限配置",
          linkText: "直达：Cloudflare API 令牌管理页 →",
          linkUrl: "https://dash.cloudflare.com/profile/api-tokens"
        }
      ],
      prompt: "这是我的后端项目仓库【填仓库地址】，请帮我确认在 Cloudflare Pages 绑定 D1 数据库时，变量名称（Variable name）应该填什么？"
    },
    {
      id: "ch7",
      num: "07",
      badge: "验收 & 排错",
      title: "上线后 1 分钟验收 & 404 / 裂图 / 报错排查",
      syn: "看到后台提示成功只是第一步！发给同事客户前，先用 1 分钟做 3 项验收；如果遇到 404、图片裂开或红色报错，按下面 4 种情况对号入座。",
      links: [
        { label: "查看 Actions 日志", url: "https://github.com/heweimian-sys/website-deploy-sop/actions", primary: true },
        { label: "检查 Pages 设置", url: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages" },
        { label: "GitHub 服务状态", url: "https://www.githubstatus.com/" }
      ],
      steps: [
        {
          title: "验收 1：用浏览器的「无痕 / 隐私窗口」打开",
          desc: "无痕窗口不带你的登录信息，能正常打开才说明外部访客也一定能看到。"
        },
        {
          title: "验收 2：用手机 / 微信打开点一遍按钮与图片",
          desc: "检查手机端文字有没有挤在一起、有没有左右横向晃动，以及图片、链接是否全部正常。"
        },
        {
          title: "排查 404 / 裂图 / 缓存未更新",
          desc: "① <strong>404</strong>：刚点 Save 等 1–2 分钟刷新；确认仓库是 <code>Public</code> 且根目录有小写 <code>index.html</code>。<br>② <strong>排版乱/裂图</strong>：路径开头多了斜杠 <code>/</code>（见第 2 章）。<br>③ <strong>改了代码还是旧页面</strong>：Mac 按 <code>Cmd + Shift + R</code>，Win 按 <code>Ctrl + Shift + R</code> 强制刷新。"
        },
        {
          title: "排查红色报错：查看 Actions 状态图",
          desc: "如果 GitHub Actions 出现红色叉号（✕），点进去把红色报错文字完整复制发给 AI，AI 会直接帮你修复。",
          svg: UI_MOCK.ghActions,
          caption: "图解：绿色对勾代表成功，红色叉号点进去复制日志给 AI",
          linkText: "直达：查看 Actions 状态 →",
          linkUrl: "https://github.com/heweimian-sys/website-deploy-sop/actions"
        }
      ],
      prompt: "我的网站上线遇到问题（404 / 裂图 / 手机排版乱 / 红色报错），仓库是【填地址】，网址是【填网址】，具体现象或报错如下：\n【粘贴报错或描述现象】\n请直接帮我修好并推送到 main 分支。"
    },
    {
      id: "ch8",
      num: "08",
      badge: "更新 & 万能模板",
      title: "后续更新与版本回退 + 万能 AI 提问模板",
      syn: "网站上线后不是一锤子买卖！以后改内容只需把新代码推到 main 分支就会自动更新；万一改坏了随时让 AI 用 git 回退。下面模板直接复制就能用。",
      links: [
        { label: "查看历史提交记录", url: "https://github.com/heweimian-sys/website-deploy-sop/commits/main", primary: true },
        { label: "我的 GitHub 仓库列表", url: "https://github.com/heweimian-sys?tab=repositories" },
        { label: "生成推送 Token", url: "https://github.com/settings/tokens/new?description=ai-deploy&scopes=repo" }
      ],
      steps: [
        {
          title: "日常更新：推送到 main 分支即自动更新",
          desc: "无论是 GitHub Pages 还是 Cloudflare Pages，改完代码推送到 <code>main</code> 分支后，等 1~2 分钟刷新网页就会自动变成新版，不用重新配置。"
        },
        {
          title: "飞书妙搭更新：画布改完再点一次「发布」",
          desc: "在飞书妙搭编辑器里改好文字或图片，点击右上角「发布」即可覆盖线上版本。"
        },
        {
          title: "万一改坏了？随时用 git 回退到上一版",
          desc: "GitHub 会保留每一次历史提交（Commits）。如果新版有 Bug，直接把下面的万能模板发给 AI，让它帮你回退到上一个正常版本并推送。"
        }
      ],
      prompt: "我想更新或回退已上线的网站：\n仓库地址：【填你的 GitHub 仓库地址】\n网站地址：【填你的上线网址】\n我想做的操作：【比如：把首页标题改成…… / 回退到上一个正常版本】\n请直接帮我改好代码、提交并推送到 GitHub 的 main 分支。"
    }
  ];

  // 1. 30-second quiz recommender
  let quizAudience = "global";
  let quizData = "static";
  const quizText = document.getElementById("quizText");
  const quizOpenBtn = document.getElementById("quizOpenBtn");

  function updateQuiz() {
    let target = "#ch3";
    let msg = "推荐你用【方式一 · GitHub Pages】：免费、零第三方账号，2 分钟上线！";
    if (quizData === "db") {
      target = "#ch5";
      msg = "推荐你用【方式三 · Cloudflare Pages】：免费不限流，支持 D1 数据库和后端函数！";
    } else if (quizAudience === "cn") {
      target = "#ch4";
      msg = "推荐你用【方式二 · 飞书妙搭】：国内 100% 免翻墙秒开，也不用折腾 Git！";
    }
    quizText.textContent = msg;
    quizOpenBtn.setAttribute("href", target);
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

  // 2. Render all 8 chapters directly into #chaptersRoot with persisted checkboxes
  const STORAGE_KEY = "deploy_sop_done_steps";
  let doneMap = {};
  try {
    doneMap = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch {
    doneMap = {};
  }

  const chaptersRoot = document.getElementById("chaptersRoot");
  const progressBadge = document.getElementById("progressBadge");
  let totalSteps = 0;

  chaptersRoot.innerHTML = CHAPTERS.map(ch => {
    const linksHtml = ch.links.map(l =>
      `<a class="chapter-link-btn ${l.primary ? "primary" : ""}" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`
    ).join("");

    const stepsHtml = ch.steps.map((st, idx) => {
      totalSteps += 1;
      const stepId = `${ch.id}-step-${idx + 1}`;
      const isDone = Boolean(doneMap[stepId]);
      const mediaHtml = st.img
        ? `<div class="shot-box" role="button" tabindex="0" data-cap="${st.caption || st.title}">
             <img src="${st.img}" alt="${st.title}" loading="lazy">
             <div class="shot-cap"><span>${st.caption || st.title}</span><span class="shot-zoom-hint">点击放大 🔍</span></div>
           </div>`
        : (st.svg
          ? `<div class="shot-box" role="button" tabindex="0" data-cap="${st.caption || st.title}">
               ${st.svg}
               <div class="shot-cap"><span>${st.caption || st.title}</span><span class="shot-zoom-hint">点击放大 🔍</span></div>
             </div>`
          : "");
      const linkHtml = st.linkUrl
        ? `<a class="step-link" href="${st.linkUrl}" target="_blank" rel="noopener noreferrer">${st.linkText}</a>`
        : "";

      return `<div class="step-card ${isDone ? "is-done" : ""}" data-step-card="${stepId}">
        <div class="step-head">
          <div class="step-head-left">
            <span class="step-num">${idx + 1}</span>
            <h3 class="step-title">${st.title}</h3>
          </div>
          <label class="step-check-label">
            <input class="step-check" type="checkbox" data-step-id="${stepId}" ${isDone ? "checked" : ""}>
            <span>${isDone ? "已完成" : "标为完成"}</span>
          </label>
        </div>
        <div class="step-desc">${st.desc}</div>
        ${linkHtml}
        ${mediaHtml}
      </div>`;
    }).join("");

    return `<section class="chapter-card" id="${ch.id}" aria-labelledby="${ch.id}-title">
      <div class="chapter-head">
        <div class="chapter-meta">
          <span class="chapter-pill">第 ${ch.num} 章</span>
          <span>${ch.badge}</span>
        </div>
        <h2 class="chapter-title" id="${ch.id}-title">${ch.title}</h2>
      </div>
      <p class="chapter-syn">${ch.syn}</p>
      <div class="chapter-links">${linksHtml}</div>
      <div class="steps-list">${stepsHtml}</div>
      <div class="prompt-box">
        <div class="prompt-head">
          <span>不会操作？复制下面这段话发给 AI 帮你做</span>
          <button class="copy-btn" type="button" data-copy-target="${ch.id}-prompt">复制提示词</button>
        </div>
        <div id="${ch.id}-prompt">${ch.prompt}</div>
      </div>
    </section>`;
  }).join("");

  function updateProgress() {
    const checkedCount = document.querySelectorAll(".step-check:checked").length;
    progressBadge.textContent = `已完成 ${checkedCount}/${totalSteps}`;
  }
  updateProgress();

  // 3. Step completion checkboxes (persisted in localStorage)
  chaptersRoot.addEventListener("change", e => {
    const cb = e.target.closest(".step-check");
    if (!cb) return;
    const id = cb.dataset.stepId;
    const card = cb.closest(".step-card");
    const labelText = cb.parentElement.querySelector("span");
    doneMap[id] = cb.checked;
    if (card) card.classList.toggle("is-done", cb.checked);
    if (labelText) labelText.textContent = cb.checked ? "已完成" : "标为完成";
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(doneMap));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    updateProgress();
  });

  // 4. One-click copy for every chapter's AI prompt
  chaptersRoot.addEventListener("click", async e => {
    const btn = e.target.closest(".copy-btn");
    if (!btn) return;
    const targetEl = document.getElementById(btn.dataset.copyTarget);
    const text = targetEl ? targetEl.textContent : "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const orig = "复制提示词";
    btn.textContent = "已复制 ✓";
    setTimeout(() => { btn.textContent = orig; }, 1400);
  });

  // 5. Lightbox zoom overlay for screenshots and SVG diagrams
  const lightbox = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(shotBox) {
    const img = shotBox.querySelector("img");
    const svg = shotBox.querySelector("svg");
    lightboxCap.textContent = shotBox.dataset.cap || "大图预览";
    lightboxMedia.innerHTML = "";
    if (img) {
      const clone = document.createElement("img");
      clone.src = img.getAttribute("src");
      clone.alt = img.getAttribute("alt") || "";
      lightboxMedia.appendChild(clone);
    } else if (svg) {
      lightboxMedia.appendChild(svg.cloneNode(true));
    }
    lightbox.classList.add("is-open");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightboxMedia.innerHTML = "";
  }

  chaptersRoot.addEventListener("click", e => {
    const shotBox = e.target.closest(".shot-box");
    if (shotBox) openLightbox(shotBox);
  });
  chaptersRoot.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      const shotBox = e.target.closest(".shot-box");
      if (shotBox) {
        e.preventDefault();
        openLightbox(shotBox);
      }
    }
  });
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
  });

  // 6. Active TOC highlight on scroll
  const tocLinks = [...document.querySelectorAll(".toc-link")];
  const chapterEls = [...document.querySelectorAll(".chapter-card")];

  function setActiveToc(id) {
    tocLinks.forEach(link => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(en => en.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) setActiveToc(visible[0].target.id);
    }, { rootMargin: "-90px 0px -60% 0px", threshold: 0.05 });

    chapterEls.forEach(el => observer.observe(el));
  }

  updateQuiz();
})();
