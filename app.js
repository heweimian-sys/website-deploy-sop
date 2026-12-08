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
    </svg>`,
    feishuUI: `<svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="230" fill="#F8FAFC"/>
      <rect x="20" y="16" width="680" height="46" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="40" y="44" font-family="sans-serif" font-size="14.5" font-weight="700" fill="#0F172A">飞书工作台 → 飞书妙搭</text>
      <rect x="520" y="24" width="76" height="30" rx="6" fill="#F1F5F9" stroke="#CBD5E1"/>
      <text x="558" y="43" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="600" fill="#334155">预览</text>
      <rect x="606" y="24" width="78" height="30" rx="6" fill="#0D9373"/>
      <text x="645" y="43" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="600" fill="#fff">发布 ↗</text>
      <rect x="20" y="76" width="210" height="136" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="38" y="106" font-family="sans-serif" font-size="13" font-weight="600" fill="#0F172A">① 新建页面 / AI 生成</text>
      <text x="38" y="132" font-family="sans-serif" font-size="12" fill="#64748B">输入你想展示的内容</text>
      <text x="38" y="154" font-family="sans-serif" font-size="12" fill="#64748B">或拖拽组件拼装</text>
      <rect x="246" y="76" width="454" height="136" rx="8" fill="#ECFDF5" stroke="#0D9373" stroke-width="1.5"/>
      <text x="270" y="110" font-family="sans-serif" font-size="14" font-weight="600" fill="#0D9373">② 预览电脑与手机效果 → ③ 点击右上角「发布」</text>
      <text x="270" y="140" font-family="sans-serif" font-size="13" fill="#0F172A">选择「公开访问」或「组织内可见」</text>
      <text x="270" y="166" font-family="sans-serif" font-size="13" fill="#334155">✓ 国内网络 100% 免翻墙秒开，复制链接即可分享</text>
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

  // Method Panels Data
  const METHODS = {
    github: {
      eyebrow: "Method 01 · Recommended",
      title: "方式一：GitHub Pages 手把手上线（附标注图）",
      lead: "最推荐的纯静态方案，零第三方账号。代码推到 GitHub 仓库后，按下面 ① ② ③ 点击 1 分钟即可上线。",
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
      eyebrow: "Method 02 · Fastest in China",
      title: "方式二：飞书妙搭手把手上线（国内免翻墙秒开）",
      lead: "不想折腾 GitHub 账号与代理，或主要面向国内同事、客户展示时，飞书妙搭是最稳妥的选择。",
      links: [
        { label: "打开飞书工作台", url: "https://www.feishu.cn/", primary: true },
        { label: "飞书妙搭介绍", url: "https://www.feishu.cn/product/base" }
      ],
      steps: [
        { title: "第 1–3 步：打开飞书妙搭 → 生成或搭建页面 → 预览 → 点击发布", desc: "登录飞书桌面端或网页版进入工作台「飞书妙搭」，新建页面后用对话生成或拖拽组件，双端预览无误后点击右上角「发布」。", svg: UI_MOCK.feishuUI, caption: "标注图：飞书妙搭搭建、预览与一键发布", linkText: "直达飞书工作台 →", linkUrl: "https://www.feishu.cn/" },
        { title: "第 4 步：设置访问权限并复制链接分享", desc: "按需选择「互联网公开访问」或「仅组织内可见」，复制在线链接即可发给所有人秒开，无需翻墙。" }
      ],
      prompt: "我想把这套网页的内容搬到「飞书妙搭」上发布，请帮我整理成清晰的页面模块文案与按钮链接清单。"
    },
    cloudflare: {
      eyebrow: "Method 03 · Free Unlimited Bandwidth",
      title: "方式三：Cloudflare Pages 图文上线（真实截图）",
      lead: "免费不限流量且支持 D1 数据库。下面每一步均附带真实中文后台截图（部分网络环境下建议开代理操作）。",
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
          <div class="sec-eyebrow">${m.eyebrow}</div>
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
    <p class="sec-lead">以后改文字或图片只需推送到 <code>main</code> 分支，1–2 分钟自动更新上线；飞书妙搭则直接在画布修改后重点击「发布」。</p>
    ${renderPrompt("我想更新已上线的网站：\n仓库地址：【填你的 GitHub 仓库地址】\n网站地址：【填你的上线网址】\n修改要求：【比如：把首页标题改成……】\n请直接改好代码、提交并推送到 main 分支。")}
  `;

  // Method tab switching
  const methodTabs = [...document.querySelectorAll(".method-tab")];
  function switchMethod(key) {
    methodTabs.forEach(t => t.classList.toggle("is-active", t.dataset.method === key));
    renderMethod(key);
  }
  methodTabs.forEach(t => t.addEventListener("click", () => switchMethod(t.dataset.method)));
  document.querySelectorAll("[data-switch]").forEach(el => {
    el.addEventListener("click", () => switchMethod(el.dataset.switch));
  });

  // 30s Recommender
  let aud = "global", data = "static";
  const pickerResult = document.getElementById("pickerResult");
  const pickerGoBtn = document.getElementById("pickerGoBtn");
  document.querySelectorAll(".picker-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const g = btn.dataset.group;
      document.querySelectorAll(`.picker-opt[data-group="${g}"]`).forEach(b => b.classList.remove("is-picked"));
      btn.classList.add("is-picked");
      if (g === "aud") aud = btn.dataset.val;
      else data = btn.dataset.val;

      let key = "github", text = "推荐方案：<strong>方式一 · GitHub Pages</strong>（免费、零第三方账号，2 分钟上线）";
      if (data === "db") {
        key = "cloudflare";
        text = "推荐方案：<strong>方式三 · Cloudflare Pages</strong>（免费不限流 + D1 数据库支持）";
      } else if (aud === "cn") {
        key = "feishu";
        text = "推荐方案：<strong>方式二 · 飞书妙搭</strong>（国内 100% 免翻墙秒开，零 Git 门槛）";
      }
      pickerResult.innerHTML = text;
      pickerGoBtn.dataset.switch = key;
    });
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
  switchMethod("github");

  // ==========================================================
  // Unseen-style White Fine Sand + 3D Cylinder CircularCarousel
  // ==========================================================
  const showcase = document.getElementById("showcase");
  const sandCanvas = document.getElementById("sandCanvas");
  const cylViewport = document.getElementById("cylViewport");
  const cylStage = document.getElementById("cylStage");

  const CYL_ITEMS = [
    { title: "GitHub Pages", sub: "方式一 · 零服务器", target: "#methods", method: "github", img: "assets/showcase-sand-1.jpg" },
    { title: "飞书妙搭", sub: "方式二 · 国内秒开", target: "#methods", method: "feishu", bg: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 55%, #38BDF8 100%)" },
    { title: "Cloudflare Pages", sub: "方式三 · 免费不限流", target: "#methods", method: "cloudflare", bg: "linear-gradient(135deg, #0F172A 0%, #065F46 55%, #34D399 100%)" },
    { title: "D1 数据库 & Token", sub: "进阶 · 免费后端", target: "#d1-token", bg: "linear-gradient(135deg, #1E1B4B 0%, #4338CA 60%, #818CF8 100%)" },
    { title: "30 秒上线体检", sub: "准备 · 相对路径", target: "#prep", bg: "linear-gradient(135deg, #18181B 0%, #0D9373 100%)" },
    { title: "404 报错排查", sub: "验收 · 手机端实测", target: "#trouble", bg: "linear-gradient(135deg, #27272A 0%, #B45309 65%, #FBBF24 100%)" },
    { title: "AI 万能提问模板", sub: "效率 · 一键复制", target: "#maintain", bg: "linear-gradient(135deg, #0F172A 0%, #334155 60%, #94A3B8 100%)" },
    { title: "Pages 设置直达", sub: "GitHub · 一键开启", url: "https://github.com/heweimian-sys/website-deploy-sop/settings/pages", bg: "linear-gradient(135deg, #064E3B 0%, #10B981 100%)" }
  ];

  // Build cylinder cards (220x220, gap=25, radius from circumference)
  const cardW = 220, gap = 25, count = CYL_ITEMS.length;
  const radius = Math.round(((cardW + gap) * count) / (2 * Math.PI));
  const cylCards = CYL_ITEMS.map((item, idx) => {
    const el = document.createElement("div");
    el.className = "cyl-card";
    const art = item.img
      ? `<img class="cyl-card-art" src="${item.img}" alt="${item.title}" style="object-fit:cover;">`
      : `<div class="cyl-card-art" style="background:${item.bg};">
           <svg viewBox="0 0 220 220" width="220" height="220" style="opacity:.45">
             <circle cx="110" cy="95" r="56" fill="none" stroke="#fff" stroke-width="1"/>
             <circle cx="110" cy="95" r="32" fill="rgba(255,255,255,0.12)"/>
             <line x1="20" y1="150" x2="200" y2="150" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
           </svg>
         </div>`;
    el.innerHTML = `${art}<div class="cyl-card-shade"></div>
      <div class="cyl-card-info">
        <span class="cyl-card-sub">${item.sub}</span>
        <span class="cyl-card-title">${item.title} ↗</span>
      </div>`;
    el.addEventListener("click", () => {
      if (cylDragMoved) return;
      if (item.url) {
        window.open(item.url, "_blank", "noopener,noreferrer");
      } else if (item.target) {
        if (item.method) switchMethod(item.method);
        document.querySelector(item.target)?.scrollIntoView({ behavior: "smooth" });
      }
    });
    cylStage.appendChild(el);
    return { el, shade: el.querySelector(".cyl-card-shade"), baseAngle: (idx * 360) / count };
  });

  // Sand particles
  const ctx = sandCanvas.getContext("2d");
  let grains = [], sandW = 0, sandH = 0;
  function initSand() {
    sandW = sandCanvas.width = showcase.clientWidth;
    sandH = sandCanvas.height = showcase.clientHeight;
    const num = Math.min(180, Math.floor((sandW * sandH) / 4800));
    grains = Array.from({ length: num }, () => ({
      x: Math.random() * sandW,
      y: Math.random() * sandH,
      r: 0.7 + Math.random() * 1.5,
      vx: 0.25 + Math.random() * 0.55,
      vy: (Math.random() - 0.5) * 0.2,
      a: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2
    }));
  }

  let rotAngle = 0, vel = 0, paused = false, cylDragging = false, cylDragMoved = false, cylStartX = 0;
  let showcaseVisible = false, animId = null, lastTs = performance.now();

  function renderCylinder() {
    cylCards.forEach(c => {
      const a = (c.baseAngle + rotAngle) % 360;
      const rad = (a * Math.PI) / 180;
      const depth = (1 - Math.cos(rad)) * 0.5; // 0 = front, 1 = back
      c.el.style.transform = `rotateX(-5deg) rotateY(${a.toFixed(2)}deg) translateZ(${radius}px)`;
      c.shade.style.setProperty("--depth-fade", (depth * 0.55).toFixed(3));
      c.el.style.zIndex = Math.round((1 - depth) * 100);
    });
  }

  function animateShowcase(now) {
    if (!showcaseVisible) { animId = null; return; }
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    // Update fine white sand
    ctx.clearRect(0, 0, sandW, sandH);
    for (const g of grains) {
      g.phase += dt * 1.4;
      g.x += g.vx + Math.sin(g.phase) * 0.18;
      g.y += g.vy + Math.cos(g.phase * 0.8) * 0.15;
      if (g.x > sandW + 4) g.x = -4;
      if (g.y < -4) g.y = sandH + 4;
      if (g.y > sandH + 4) g.y = -4;
      ctx.fillStyle = `rgba(255, 255, 255, ${g.a})`;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Update 3D cylinder drift + momentum
    if (!cylDragging) {
      if (!paused) rotAngle -= 14 * dt;
      rotAngle += vel;
      vel *= 0.94;
    }
    renderCylinder();
    animId = requestAnimationFrame(animateShowcase);
  }

  cylViewport.addEventListener("pointerenter", () => { paused = true; });
  cylViewport.addEventListener("pointerleave", () => { paused = false; });
  cylViewport.addEventListener("pointerdown", e => {
    cylDragging = true; cylDragMoved = false; cylStartX = e.clientX; vel = 0;
    cylViewport.classList.add("is-dragging");
  });
  window.addEventListener("pointermove", e => {
    if (!cylDragging) return;
    const dx = e.clientX - cylStartX;
    if (Math.abs(dx) > 4) cylDragMoved = true;
    vel = dx * 0.22;
    rotAngle += vel;
    cylStartX = e.clientX;
  });
  window.addEventListener("pointerup", () => {
    if (!cylDragging) return;
    cylDragging = false;
    cylViewport.classList.remove("is-dragging");
  });

  const obs = new IntersectionObserver(entries => {
    showcaseVisible = entries[0].isIntersecting;
    if (showcaseVisible && !animId) {
      lastTs = performance.now();
      animId = requestAnimationFrame(animateShowcase);
    }
  }, { threshold: 0.05 });
  obs.observe(showcase);

  window.addEventListener("resize", initSand);
  initSand();
  renderCylinder();
})();
