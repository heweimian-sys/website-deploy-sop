(() => {
  const UI_MOCK = {
    pathCheck: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="190" fill="#F8FAFC"/>
      <rect x="20" y="18" width="330" height="154" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5"/>
      <text x="38" y="48" font-family="sans-serif" font-size="13.5" font-weight="700" fill="#B91C1C">✕ 错误写法（上线后会裂图/没样式）</text>
      <text x="38" y="84" font-family="monospace" font-size="13" fill="#0F172A">&lt;img src="/assets/logo.png"&gt;</text>
      <text x="38" y="114" font-family="sans-serif" font-size="12" fill="#64748B">开头带斜杠 / 会找不到仓库子目录里的图片</text>
      <rect x="370" y="18" width="330" height="154" rx="8" fill="#ECFDF5" stroke="#0D9373" stroke-width="1.5"/>
      <text x="388" y="48" font-family="sans-serif" font-size="13.5" font-weight="700" fill="#0D9373">✓ 正确写法（相对路径，直接可用）</text>
      <text x="388" y="84" font-family="monospace" font-size="13" fill="#0F172A">&lt;img src="assets/logo.png"&gt;</text>
      <text x="388" y="114" font-family="sans-serif" font-size="12" fill="#334155">同时确认仓库根目录有小写的 index.html</text>
    </svg>`,
    ghSettings: `<svg viewBox="0 0 720 330" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="330" fill="#F8FAFC"/>
      <rect width="720" height="46" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="24" y="28" font-family="sans-serif" font-size="14" font-weight="600" fill="#0F172A">heweimian-sys / website-deploy-sop</text>
      <rect x="275" y="12" width="52" height="22" rx="11" fill="#ECFDF5" stroke="#0D9373" stroke-width="1.5"/>
      <text x="301" y="27" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="600" fill="#0D9373">Public</text>
      <rect x="0" y="46" width="720" height="40" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="26" y="71" font-family="sans-serif" font-size="13" fill="#64748B">Code</text>
      <text x="86" y="71" font-family="sans-serif" font-size="13" fill="#64748B">Issues</text>
      <text x="155" y="71" font-family="sans-serif" font-size="13" fill="#64748B">Pull requests</text>
      <text x="264" y="71" font-family="sans-serif" font-size="13" fill="#64748B">Actions</text>
      <rect x="336" y="51" width="78" height="30" rx="6" fill="#ECFDF5" stroke="#0D9373" stroke-width="2"/>
      <text x="375" y="71" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#0D9373">Settings</text>
      <circle cx="416" cy="51" r="11" fill="#0D9373"/><text x="416" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">1</text>
      <rect x="24" y="102" width="180" height="206" fill="#FFFFFF" stroke="#E2E8F0" rx="8"/>
      <text x="40" y="132" font-family="sans-serif" font-size="12" fill="#64748B">General</text>
      <text x="40" y="162" font-family="sans-serif" font-size="12" fill="#64748B">Collaborators</text>
      <rect x="32" y="178" width="164" height="32" rx="6" fill="#ECFDF5" stroke="#0D9373" stroke-width="2"/>
      <text x="44" y="198" font-family="sans-serif" font-size="13" font-weight="700" fill="#0D9373">Pages</text>
      <circle cx="196" cy="178" r="11" fill="#0D9373"/><text x="196" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">2</text>
      <rect x="224" y="102" width="472" height="206" fill="#FFFFFF" stroke="#E2E8F0" rx="8"/>
      <text x="246" y="132" font-family="sans-serif" font-size="16" font-weight="600" fill="#0F172A">GitHub Pages</text>
      <text x="246" y="160" font-family="sans-serif" font-size="12" fill="#64748B">Build and deployment → Source</text>
      <rect x="246" y="170" width="210" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="258" y="190" font-family="sans-serif" font-size="12" fill="#0F172A">Deploy from a branch ▾</text>
      <text x="246" y="224" font-family="sans-serif" font-size="12" fill="#64748B">Branch</text>
      <rect x="246" y="234" width="96" height="32" rx="6" fill="#F8FAFC" stroke="#0D9373" stroke-width="1.5"/>
      <text x="260" y="254" font-family="sans-serif" font-size="12" font-weight="600" fill="#0F172A">main ▾</text>
      <rect x="352" y="234" width="106" height="32" rx="6" fill="#F8FAFC" stroke="#0D9373" stroke-width="1.5"/>
      <text x="366" y="254" font-family="sans-serif" font-size="12" font-weight="600" fill="#0F172A">/ (root) ▾</text>
      <rect x="470" y="234" width="76" height="32" rx="6" fill="#0D9373"/>
      <text x="508" y="254" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#fff">Save</text>
      <circle cx="546" cy="234" r="11" fill="#0F172A"/><text x="546" y="238" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">3</text>
    </svg>`,
    ghLive: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="175" fill="#F8FAFC"/>
      <rect x="24" y="20" width="672" height="135" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>
      <rect x="44" y="38" width="632" height="44" rx="6" fill="#ECFDF5" stroke="#0D9373"/>
      <text x="60" y="65" font-family="sans-serif" font-size="14" font-weight="600" fill="#0D9373">✓ Your site is live at https://你的用户名.github.io/仓库名/</text>
      <rect x="44" y="98" width="128" height="36" rx="6" fill="#0D9373"/>
      <text x="108" y="121" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#fff">Visit site ↗</text>
      <text x="190" y="121" font-family="sans-serif" font-size="13" fill="#64748B">等待 1~2 分钟后刷新页面，点击此按钮即可访问</text>
    </svg>`,
    ghActions: `<svg viewBox="0 0 720 210" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="210" fill="#F8FAFC"/>
      <rect x="24" y="18" width="672" height="174" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="44" y="48" font-family="sans-serif" font-size="14" font-weight="600" fill="#0F172A">仓库顶部 → Actions（查看每次上线是否成功）</text>
      <rect x="44" y="66" width="632" height="44" rx="6" fill="#ECFDF5" stroke="#0D9373"/>
      <circle cx="68" cy="88" r="10" fill="#0D9373"/><text x="68" y="92" text-anchor="middle" font-size="12" fill="#fff">✓</text>
      <text x="90" y="93" font-family="sans-serif" font-size="13" font-weight="600" fill="#0F172A">pages build and deployment · 绿色对勾 = 已成功上线</text>
      <rect x="44" y="122" width="632" height="44" rx="6" fill="#FEF2F2" stroke="#EF4444"/>
      <circle cx="68" cy="144" r="10" fill="#EF4444"/><text x="68" y="148" text-anchor="middle" font-size="12" fill="#fff">✕</text>
      <text x="90" y="149" font-family="sans-serif" font-size="13" font-weight="600" fill="#B91C1C">构建失败 = 点进去把红色报错复制给 AI 修复</text>
    </svg>`
  };

  function renderSteps(steps, prefix) {
    return `<div class="steps-list">${steps.map((st, i) => {
      const id = `${prefix}-${i}`;
      const media = st.img
        ? `<div class="shot-box" data-cap="${st.caption || st.title}"><img src="${st.img}" alt="${st.title}" loading="lazy"><div class="shot-cap">${st.caption || st.title}（点击放大）</div></div>`
        : (st.svg ? `<div class="shot-box" data-cap="${st.caption || st.title}">${st.svg}<div class="shot-cap">${st.caption || st.title}（点击放大）</div></div>` : "");
      const link = st.linkUrl ? `<a class="step-url" href="${st.linkUrl}" target="_blank" rel="noopener noreferrer">${st.linkText}</a>` : "";
      return `<div class="step-item" data-step-id="${id}">
        <div class="step-head">
          <button class="step-check" type="button" data-check="${id}" aria-label="标记完成">${i + 1}</button>
          <div class="step-title">${st.title}</div>
        </div>
        <div class="step-desc">${st.desc}</div>
        ${link}
        ${media}
      </div>`;
    }).join("")}</div>`;
  }

  function renderPrompt(text) {
    return `<div class="prompt-card"><div class="prompt-head"><span>不会操作？复制这段话发给 AI 帮你做</span><button class="copy-btn" type="button">复制提示词</button></div><div class="prompt-body">${text}</div></div>`;
  }

  // Render Prep Section
  document.getElementById("prep").innerHTML = `
    <div class="sec-head">
      <div>
        <div class="sec-eyebrow">02 · Before You Start</div>
        <h2 class="sec-title">网络环境说明与上线前 30 秒体检</h2>
      </div>
      <div class="links-row">
        <a class="btn-outline" href="https://github.com/settings/tokens/new?description=website-deploy&scopes=repo" target="_blank" rel="noopener noreferrer">生成 GitHub 推送 Token ↗</a>
      </div>
    </div>
    <p class="sec-lead">先分清什么时候需要代理，并检查 <code>index.html</code> 和图片路径，能避开 90% 的白屏与裂图问题。</p>
    ${renderSteps([
      { title: "分清网络：操作 GitHub / CF 建议开代理，飞书妙搭无需代理", desc: "登录 GitHub、Cloudflare 后台或 <code>git push</code> 超时时请开代理；使用<strong>飞书妙搭</strong>全程国内直连免翻墙。" },
      { title: "确认仓库根目录有小写的 index.html，且仓库为 Public", desc: "浏览器默认只认全小写的 <code>index.html</code>；免费版 GitHub Pages 要求仓库设为公开（<code>Public</code>）。" },
      { title: "图片和样式必须用「相对路径」（不要带开头的斜杠 /）", desc: "写成 <code>assets/logo.png</code>，不要写成 <code>/assets/logo.png</code>，否则在子路径下会裂图。", svg: UI_MOCK.pathCheck, caption: "图解：相对路径 vs 绝对路径对比" }
    ], "prep")}
    ${renderPrompt("请帮我检查当前项目：\n1. 根目录有没有小写的 index.html？\n2. HTML/CSS 里的图片路径有没有多写开头的斜杠 / ？如果有请直接帮我改成相对路径。")}
  `;

  const FEISHU_SHOTS = {
    create: "https://p1-hera.feishucdn.com/tos-cn-i-jbbdkfciu3/5fbc848a4b584f4baf240bb334c9bbc6~tplv-jbbdkfciu3-image:0:0.image",
    preview: "https://p1-hera.feishucdn.com/tos-cn-i-jbbdkfciu3/7749222e5b254ab7a77a1047703938fc~tplv-jbbdkfciu3-image:0:0.image",
    publish: "https://p1-hera.feishucdn.com/tos-cn-i-jbbdkfciu3/e130d563348042aebba8209de9e4203f~tplv-jbbdkfciu3-image:0:0.image"
  };

  // Method Panels Data
  const METHODS = {
    github: {
      title: "用 GitHub Pages 发布已有网页",
      lead: "准备一个 GitHub 账号，把带有 index.html 的网页文件上传到你的仓库，然后按下方步骤打开 Pages。",
      links: [
        { label: "直达 Pages 设置页", url: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages", primary: true },
        { label: "查看 Actions 进度", url: "https://github.com/heweimian-sys/website-deploy-sop/actions" },
        { label: "查看上线效果", url: "https://heweimian-sys.github.io/website-deploy-sop/" }
      ],
      steps: [
        { title: "第 1–3 步：确认 Public → 点 Settings → 点 Pages → 选 main 点 Save", desc: "进入你的 GitHub 仓库后，按图中的 ① <code>Settings</code> → ② 左侧 <code>Pages</code> → ③ Branch 选 <code>main</code> 和 <code>/ (root)</code> 后点击 <code>Save</code>。", svg: UI_MOCK.ghSettings, caption: "标注图：GitHub Pages 开启位置 ①②③", linkText: "直达 Pages 设置页 →", linkUrl: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages" },
        { title: "第 4 步：等待 1–2 分钟刷新，点击 Visit site 访问", desc: "刷新页面后顶部会出现绿色提示框 <code>Your site is live at ...</code>，点击 <code>Visit site</code> 即可打开你的正式网站！", svg: UI_MOCK.ghLive, caption: "标注图：获取正式网址并访问", linkText: "查看本教程已上线网站 →", linkUrl: "https://heweimian-sys.github.io/website-deploy-sop/" },
        { title: "进阶（含 package.json 的 Vite / React / Vue 项目）", desc: "框架项目需要让 AI 生成 <code>.github/workflows/deploy.yml</code>，并在 Pages 页面把 Source 选为 <code>GitHub Actions</code>。", svg: UI_MOCK.ghActions, caption: "标注图：Actions 绿色对勾表示构建上线成功", linkText: "查看 Actions 构建状态 →", linkUrl: "https://github.com/heweimian-sys/website-deploy-sop/actions" }
      ],
      prompt: "我已经把代码推到了 GitHub 仓库【填地址】，请帮我确认：\n1. 根目录是否有 index.html，资源是否为相对路径\n2. 如果是 Vite/React/Vue 项目，请帮我配好 .github/workflows/deploy.yml 并推送"
    },
    feishu: {
      title: "用飞书妙搭生成并发布网页",
      lead: "准备一个飞书账号和一段网页需求。以下截图来自飞书官方教程，实际按钮位置可能随版本调整。",
      links: [
        { label: "打开飞书妙搭", url: "https://miaoda.feishu.cn/", primary: true },
        { label: "官方截图来源", url: "https://www.feishu.cn/content/article/7592171136612306139" }
      ],
      steps: [
        { title: "描述你想做的网页", desc: "打开妙搭，在输入框写清网页给谁看、要展示什么。按当前界面选择适合普通展示网页的模式，再提交需求。", img: FEISHU_SHOTS.create, caption: "飞书官方截图 · 创建应用" },
        { title: "预览网页并检查内容", desc: "等待页面生成，检查标题、图片和链接，发现问题就继续在对话里说明要改哪里。用手机尺寸再看一遍。", img: FEISHU_SHOTS.preview, caption: "飞书官方示例 · 团建活动网页" },
        { title: "发布并复制访问网址", desc: "确认页面后点击「发布」。根据页面提供的选项设置可访问的人，复制链接，再用无痕窗口或请同事测试。", img: FEISHU_SHOTS.publish, caption: "飞书官方截图 · 发布应用" }
      ],
      prompt: "我想把这套网页的内容搬到「飞书妙搭」上发布，请帮我整理成清晰的页面模块文案与按钮链接清单。"
    },
    cloudflare: {
      title: "把代码仓库部署到 Cloudflare Pages",
      lead: "准备 Cloudflare 账号和一个存放网站代码的 GitHub 仓库。控制台里会用到 Workers 和 Pages 入口。",
      links: [
        { label: "打开 Cloudflare 控制台", url: "https://dash.cloudflare.com/", primary: true },
        { label: "Pages 官方文档", url: "https://developers.cloudflare.com/pages/" }
      ],
      steps: [
        { title: "第 1 步：点击右上角头像图标", desc: "登录 Cloudflare 后点击右上角头像，找到 <code>Language</code>。", img: "assets/new-cf-user-menu.png", caption: "真实截图 1：右上角头像菜单" },
        { title: "第 2 步：选择「简体中文」切换语言", desc: "在语言子菜单中点击「简体中文」，界面立刻变为中文。", img: "assets/new-cf-language-settings.png", caption: "真实截图 2：切换为简体中文" },
        { title: "第 3 步：左侧进入「计算 → Workers 和 Pages」", desc: "在左侧菜单展开「计算」，点击「Workers 和 Pages」。", img: "assets/new-cf-workers-pages-full.png", caption: "真实截图 3：左侧菜单 Workers 和 Pages 入口" },
        { title: "第 4 步：点击右上角「创建应用程序」", desc: "点击右上角蓝色的「创建应用程序」按钮。", img: "assets/new-cf-workers-pages.png", caption: "真实截图 4：创建应用程序按钮" },
        { title: "第 5 步：点「Continue with GitHub」或底部 Pages 入口", desc: "点击「Continue with GitHub」，或拉到底部点「想要部署 Pages？开始使用」。", img: "assets/new-cf-create-page-full.png", caption: "真实截图 5：选择 Continue with GitHub" },
        { title: "第 6 步：选择「导入现有 Git 存储库」并保存部署", desc: "授权并选中你的 GitHub 仓库，构建配置不会填就问 AI，点「保存并部署」生成 <code>xxx.pages.dev</code>。", img: "assets/new-cf-pages-create.png", caption: "真实截图 6：导入现有 Git 存储库" }
      ],
      prompt: "我要把 GitHub 仓库【填地址】部署到 Cloudflare Pages，请告诉我构建命令和输出目录分别填什么？"
    }
  };

  function renderMethod(key) {
    const m = METHODS[key];
    document.getElementById("methodBody").innerHTML = `
      <div class="sec-head" style="margin-bottom:16px;">
        <div>
          <h2 class="sec-title">${m.title}</h2>
        </div>
        <div class="links-row">
          ${m.links.map(l => `<a class="${l.primary ? "btn-primary" : "btn-outline"}" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join("")}
        </div>
      </div>
      <p class="sec-lead" style="margin-bottom:18px;">${m.lead}</p>
      ${renderSteps(m.steps, `m-${key}`)}
      <div style="margin-top:16px;">${renderPrompt(m.prompt)}</div>
    `;
    syncDoneUI();
  }

  // Render D1 & Token
  document.getElementById("d1-token").innerHTML = `
    <div class="sec-head">
      <div>
        <div class="sec-eyebrow">03 · Cloudflare Backend (Optional)</div>
        <h2 class="sec-title">Cloudflare D1 数据库与 API 令牌（纯静态可跳过）</h2>
      </div>
      <div class="links-row">
        <a class="btn-outline" href="https://dash.cloudflare.com/profile/api-tokens" target="_blank" rel="noopener noreferrer">Cloudflare API 令牌页 ↗</a>
      </div>
    </div>
    <p class="sec-lead">只有网站需要保存搜索/登录数据，或想让 AI 自动部署 Cloudflare 时才需要看本节。</p>
    ${renderSteps([
      { title: "第 1 步：创建 D1 数据库", desc: "左侧「存储和数据库 → D1 SQLite 数据库」→ 创建数据库并输入名称（如 <code>zhixin-logs</code>）。", img: "assets/new-cf-d1-create-form-detail.png", caption: "真实截图：创建 D1 数据库表单" },
      { title: "第 2 步：回到 Pages 项目绑定数据库", desc: "进入 Pages 项目 → 设置 → 函数 → 绑定 → 添加 D1 数据库，变量名与代码一致（如 <code>DB</code>），保存后重新部署。", img: "assets/new-cf-pages-bindings.png", caption: "真实截图：Pages 绑定 D1 数据库" },
      { title: "第 3 步：申请 API Token（给 AI 自动部署用）", desc: "左侧「管理帐户 → 帐户 API 令牌」→ 创建令牌，勾选 Pages 编辑和 D1 编辑权限，创建后立刻复制保存（仅显示一次）。", img: "assets/new-cf-create-token-full.png", caption: "真实截图：创建 API 令牌权限配置", linkText: "直达 Cloudflare API 令牌页 →", linkUrl: "https://dash.cloudflare.com/profile/api-tokens" }
    ], "d1")}
  `;

  // Render Troubleshooting
  document.getElementById("trouble").innerHTML = `
    <div class="sec-head">
      <div>
        <div class="sec-eyebrow">04 · QA & Troubleshooting</div>
        <h2 class="sec-title">上线后 1 分钟验收与常见报错排错</h2>
      </div>
      <div class="links-row">
        <a class="btn-outline" href="https://github.com/heweimian-sys/website-deploy-sop/actions" target="_blank" rel="noopener noreferrer">查看 Actions 日志 ↗</a>
        <a class="btn-outline" href="https://www.githubstatus.com/" target="_blank" rel="noopener noreferrer">GitHub 状态监控 ↗</a>
      </div>
    </div>
    ${renderSteps([
      { title: "上线后先用无痕窗口 + 手机浏览器实测一遍", desc: "确认未登录也能打开、图片/按钮正常、手机端没有左右晃动或排版错位。" },
      { title: "遇到 404：等 1–2 分钟刷新 + 检查 Public 与 index.html", desc: "刚点 Save 需要约 1 分钟构建；同时确认仓库为公开且根目录有小写的 <code>index.html</code>。" },
      { title: "改了代码还是旧页面：强制刷新清缓存", desc: "Mac 按 <code>Cmd + Shift + R</code>，Windows 按 <code>Ctrl + Shift + R</code> 强制刷新即可看到最新版。" }
    ], "qa")}
  `;

  // Render Maintain & AI Prompts
  document.getElementById("maintain").innerHTML = `
    <div class="sec-head">
      <div>
        <div class="sec-eyebrow">05 · Maintenance & Prompts</div>
        <h2 class="sec-title">后续改版更新与版本回退</h2>
      </div>
      <div class="links-row">
        <a class="btn-outline" href="https://github.com/heweimian-sys/website-deploy-sop/commits/main" target="_blank" rel="noopener noreferrer">查看提交历史 ↗</a>
      </div>
    </div>
    <div class="maintenance-grid">
      <div><h3>更新 GitHub Pages</h3><p>将修改提交到 <code>main</code> 分支，等部署完成后打开网站检查。</p></div>
      <div><h3>更新飞书妙搭</h3><p>在画布里修改内容，然后再次点击「发布」。</p></div>
      <div><h3>回退已发布版本</h3><p>在提交历史中找到引起问题的提交，撤销它并重新部署。</p></div>
    </div>
    ${renderPrompt("我想更新已上线的网站：\n仓库地址：【填你的 GitHub 仓库地址】\n网站地址：【填你的上线网址】\n修改要求：【比如：把首页标题改成……】\n请直接改好代码、提交并推送到 main 分支。")}
  `;

  const previews = {
    github: [["打开 Pages 设置", UI_MOCK.ghSettings], ["找到上线网址", UI_MOCK.ghLive]],
    feishu: METHODS.feishu.steps.map(step => [step.title, step.img]),
    cloudflare: [["找到 Pages 入口", "assets/new-cf-workers-pages.png"], ["导入代码仓库", "assets/new-cf-pages-create.png"], ["查看部署结果", "assets/step-deploy-success.jpg"]]
  };
  const methodTabs = [...document.querySelectorAll(".method-tab")];
  const previewPanel = document.getElementById("showcase");
  let currentMethod = "feishu";
  let previewIndex = 0;

  function showPreview() {
    const slides = previews[currentMethod];
    const [title, art] = slides[previewIndex];
    const media = art.startsWith("<svg") ? art : `<img src="${art}" alt="">`;
    previewPanel.querySelector(".preview-count").textContent = `${previewIndex + 1} / ${slides.length}`;
    previewPanel.querySelector(".preview-title").textContent = title;
    const shot = previewPanel.querySelector(".preview-shot");
    shot.dataset.cap = title;
    shot.innerHTML = media;
    shot.getAnimations().forEach(animation => animation.cancel());
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shot.animate([{ opacity: .5, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 240, easing: "ease-out" });
    }
  }

  function switchMethod(key) {
    currentMethod = key;
    previewIndex = 0;
    methodTabs.forEach(tab => {
      const selected = tab.dataset.method === key;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-pressed", selected);
    });
    previewPanel.innerHTML = `
      <div class="preview-header">
        <div><h2>部署步骤预览</h2><p aria-live="polite"><span class="preview-count"></span> · <span class="preview-title"></span></p></div>
        <div class="preview-controls">
          <button type="button" data-preview="-1" aria-label="上一步">←</button>
          <button type="button" data-preview="1" aria-label="下一步">→</button>
        </div>
      </div>
      <button class="shot-box preview-shot" type="button" aria-label="放大当前截图"></button>
      <a class="preview-jump" href="#methodBody">从第一步开始操作 ↓</a>`;
    showPreview();
    renderMethod(key);
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
  }

  previewPanel.addEventListener("click", event => {
    const button = event.target.closest("[data-preview]");
    if (!button) return;
    const count = previews[currentMethod].length;
    previewIndex = (previewIndex + Number(button.dataset.preview) + count) % count;
    showPreview();
  });

  methodTabs.forEach(tab => tab.addEventListener("click", () => switchMethod(tab.dataset.method)));
  document.querySelectorAll("[data-switch]").forEach(link => {
    link.addEventListener("click", () => switchMethod(link.dataset.switch));
  });

  // Step checklist persistence
  const STORAGE_KEY = "deploy_sop_v11_done";
  let doneMap = {};
  try { doneMap = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch {}

  function syncDoneUI() {
    const items = [...document.querySelectorAll(".step-item[data-step-id]")];
    let doneCount = 0;
    items.forEach(item => {
      const id = item.dataset.stepId;
      const isDone = !!doneMap[id];
      item.classList.toggle("is-done", isDone);
      const btn = item.querySelector(".step-check");
      if (btn) btn.textContent = isDone ? "✓" : btn.dataset.orig || btn.textContent;
      if (isDone) doneCount++;
    });
    document.getElementById("progressText").textContent = `${doneCount} / ${items.length}`;
    document.getElementById("progressFill").style.width = items.length ? `${Math.round((doneCount / items.length) * 100)}%` : "0%";
  }

  document.addEventListener("click", e => {
    const checkBtn = e.target.closest(".step-check");
    if (checkBtn) {
      if (!checkBtn.dataset.orig) checkBtn.dataset.orig = checkBtn.textContent;
      const id = checkBtn.dataset.check;
      doneMap[id] = !doneMap[id];
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(doneMap)); } catch {}
      syncDoneUI();
    }

    const copyBtn = e.target.closest(".copy-btn");
    if (copyBtn) {
      const body = copyBtn.closest(".prompt-card")?.querySelector(".prompt-body");
      if (body) navigator.clipboard?.writeText(body.textContent || "");
      copyBtn.textContent = "已复制 ✓";
      setTimeout(() => { copyBtn.textContent = "复制提示词"; }, 1200);
    }

    const shot = e.target.closest(".shot-box");
    if (shot) {
      const media = shot.querySelector("img, svg");
      if (media) {
        document.getElementById("lightboxCap").textContent = shot.dataset.cap || "图片预览";
        document.getElementById("lightboxMedia").innerHTML = media.outerHTML;
        document.getElementById("lightbox").classList.add("is-open");
      }
    }
  });

  // Lightbox close
  const lightbox = document.getElementById("lightbox");
  document.getElementById("lightboxClose").addEventListener("click", () => lightbox.classList.remove("is-open"));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.classList.remove("is-open"); });

  // Search filter + Cmd/Ctrl+K
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    document.querySelectorAll("[data-searchable]").forEach(sec => {
      sec.classList.toggle("is-hidden", q && !sec.textContent.toLowerCase().includes(q));
    });
  });
  window.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === "Escape") {
      lightbox.classList.remove("is-open");
    }
  });

  // Init
  switchMethod("feishu");
  if (location.hash === "#maintain") {
    requestAnimationFrame(() => document.getElementById("maintain").scrollIntoView({ behavior: "instant" }));
  }
})();
