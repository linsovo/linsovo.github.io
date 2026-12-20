'use strict';

/**
 * LiNSO ARCHIVE — Win98 x QQ 2005 Dynamic Homepage Generator
 * Overrides root index.html while keeping all Butterfly subpages
 * (/posts/*, /archives/, /categories/, /tags/, /about/) intact.
 */
hexo.extend.filter.register('after_generate', function () {
  const posts = hexo.locals.get('posts').sort('date', -1).toArray();
  const totalPosts = String(posts.length).padStart(4, '0');
  const allPosts = posts.map((p) => {
    const dt = p.date ? p.date.format('YYYY-MM-DD') : '';
    const cat = p.categories && p.categories.length ? p.categories.toArray()[0].name : '随笔';
    const rawDesc = p.description
      || (p.excerpt ? p.excerpt.replace(/<[^>]+>/g, ' ').trim() : '')
      || (p.content ? p.content.replace(/<[^>]+>/g, ' ').trim() : '');
    const desc = rawDesc.replace(/\s+/g, ' ').slice(0, 120);
    const url = '/' + String(p.path || '').replace(/^\/+/, '');
    return { title: p.title || '未命名文章', date: dt, cat, desc, url };
  });
  const latest = allPosts.slice(0, 3);

  const esc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const postArticlesHtml = latest
    .map(
      (p, idx) =>
        `            <article class="y2k-post" data-pid="${idx}">\n` +
        `              <div class="y2k-post-top"><h3>${esc(p.title)}</h3><span class="y2k-post-date">${esc(p.date)}</span></div>\n` +
        `              <p>${esc(p.desc)}</p>\n` +
        `            </article>`
    )
    .join('\n');

  const postsJson = JSON.stringify(latest).replace(/</g, '\\u003c');
  const allPostsJson = JSON.stringify(allPosts.map((p) => ({ title: p.title, date: p.date, cat: p.cat, url: p.url }))).replace(/</g, '\\u003c');

  const html = `<!DOCTYPE html>
<html lang="zh-CN" data-skin="colorful" data-mode="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LiNSO ARCHIVE 98 — 数码评测/技术分享/碎碎念</title>
  <meta name="description" content="请不要害怕让我们相遇的这个世界">
  <link rel="icon" href="/img/favicon.png?v=2.3.0">
  <script>
    (function () {
      try {
        var m = localStorage.getItem('win98-mode');
        if (m !== 'dark' && m !== 'light') {
          var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
          m = mq ? (mq.matches ? 'dark' : 'light') : ((new Date().getHours() >= 7 && new Date().getHours() < 19) ? 'light' : 'dark');
        }
        document.documentElement.setAttribute('data-mode', m);
      } catch (_) {}
    })();
  </script>
  <link rel="stylesheet" href="/fonts/oppo-sans/result.css" media="print" onload="this.media='all'">
  <link rel="stylesheet" href="/fonts/chill-bitmap/result.css" media="print" onload="this.media='all'">
  <noscript>
    <link rel="stylesheet" href="/fonts/oppo-sans/result.css">
    <link rel="stylesheet" href="/fonts/chill-bitmap/result.css">
  </noscript>
  <link rel="stylesheet" href="/css/win98-home.css?v=2.3.0">
  <link rel="stylesheet" href="/css/wmp64.css?v=2.3.0">
</head>
<body>
  <!-- Full-Frame Crisp Retro Desktop Wallpaper Layer (On-Demand) -->
  <div class="w98-wp-layer" id="w98WpLayer" aria-hidden="true"><img id="w98WpImg" alt=""></div>

  <!-- Authentic 1998 AMIBIOS Pixel-Art POST Screen (Reboot & Wake-from-Shutdown) -->
  <div class="w98-bios" id="w98Bios" aria-hidden="true">
    <div class="w98-bios-screen">
      <div class="w98-bios-top">
        <div class="w98-bios-award">
          <img class="w98-bios-award-ico" src="/img/win98/bios-ami.png?v=2.3.0" alt="American Megatrends" width="180" height="48" loading="lazy">
        </div>
        <img class="w98-bios-epa" src="/img/win98/bios-epa.png?v=2.3.0" alt="EPA POLLUTION PREVENTER" width="136" height="84" loading="lazy">
      </div>
      <div class="w98-bios-body" id="w98BiosBody">
        <div class="w98-bios-line w98-bios-hi" data-bios-step="0">AMIBIOS(C)1998 American Megatrends, Inc.</div>
        <div class="w98-bios-gap"></div>
        <div class="w98-bios-line" data-bios-step="1">LiNSO-440BX ACPI BIOS Revision 2.3.0</div>
        <div class="w98-bios-line" data-bios-step="1">CPU: Intel(R) Pentium(R) III CPU @ 800MHz</div>
        <div class="w98-bios-line" data-bios-step="1">  Speed: 800MHz</div>
        <div class="w98-bios-line" data-bios-step="2">Total Memory: <span class="w98-bios-hi" id="biosMemCount">16384K</span> (SDRAM-100)</div>
        <div class="w98-bios-line" data-bios-step="3">Detected Devices...</div>
        <div class="w98-bios-line" data-bios-step="4">Pri Master : IDE Hard Disk - LiNSO_ARCHIVE.exe [2005MB]</div>
        <div class="w98-bios-line" data-bios-step="5">Pri Slave  : ATAPI CD-ROM  - WMP 6.4 Audio (13 Tracks)</div>
        <div class="w98-bios-line" data-bios-step="6">Sec Master : PCI Audio/VGA - Voodoo3 3000 / SB Live! 5.1</div>
        <div class="w98-bios-line" data-bios-step="6">Sec Slave  : Not Detected</div>
        <div class="w98-bios-gap"></div>
        <div class="w98-bios-line w98-bios-hi" data-bios-step="7">Starting Windows 98 ............ <span class="w98-bios-cur"></span></div>
      </div>
      <div class="w98-bios-foot">
        <div>Hit <span class="w98-bios-hi">&lt;DEL&gt;</span> if you want to run SETUP, click or press any key to skip POST</div>
        <div>61-1205-001169-00101111-071595-440BX-LiNSO211-H</div>
      </div>
    </div>
  </div>

  <!-- Fast Win98 Welcome Login Splash (Plays once per browser session, ~1.1s, click/key to skip) -->
  <div class="w98-boot" id="w98Boot" aria-hidden="true">
    <div class="w98-boot-win">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/win98-flag-0.png" alt="">
          <span class="y2k-tb-title">欢迎使用 LiNSO ARCHIVE 98</span>
        </div>
      </div>
      <div class="w98-boot-body">
        <img src="/img/win98/win98-flag.png" alt="">
        <div style="flex:1;min-width:0">
          <div class="w98-boot-hd">正在登录到 LiNSO-Workstation ...</div>
          <div class="w98-boot-sub" id="bootStatus">正在加载个人桌面与 2005 时代组件</div>
          <div class="w98-boot-bar"><i id="bootBarFill"></i></div>
        </div>
      </div>
      <div class="w98-boot-skip">点击屏幕或按任意键立即跳过 &gt;&gt;</div>
    </div>
  </div>

  <div class="y2k-frame">
    <!-- Authentic Win98 Titlebar -->
    <div class="y2k-titlebar" id="mainTitlebar" title="双击打开 winver.exe 彩蛋">
      <div class="y2k-tb-left">
        <img src="/img/favicon-16.png?v=2.3.0" alt="">
        <span class="y2k-tb-title">LiNSO_ARCHIVE.exe</span>
        <span class="y2k-tb-status">— 泠潇更(mō)新(yú)中…… 梦想是睡到自然醒(。-ω-)zzz</span>
      </div>
      <div style="display:flex;align-items:center;gap:4px;flex:none">
        <div class="tb-switches" aria-label="切换显示模式">
          <button class="tb-sw" id="modeToggleBtn" type="button" data-sfx="restore" title="切换开关灯模式">(つω⊂) 开灯</button>
        </div>
        <div class="w98-controls">
          <button class="w98-btn" id="mainMinBtn" type="button" data-sfx="custom" title="最小化到任务栏">
            <svg viewBox="0 0 9 9" fill="#000"><rect x="1" y="7" width="6" height="2"/></svg>
          </button>
          <button class="w98-btn" id="mainMaxBtn" type="button" data-sfx="custom" title="最大化 / 还原">
            <svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg>
          </button>
          <button class="w98-btn" id="mainCloseBtn" type="button" data-sfx="custom" title="关闭窗口">
            <svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Classic Win98 Menu Bar (In-Page Section Jump + About + Reboot) -->
    <nav class="w98-menubar" aria-label="窗口菜单">
      <a href="#postsBlock">文档(<u>A</u>)</a>
      <a href="#skillsBlock">技能(<u>K</u>)</a>
      <a href="#guestbookBlock">留言(<u>G</u>)</a>
      <a href="#devicesBlock">设备(<u>D</u>)</a>
      <a href="#friendsBlock">友链(<u>L</u>)</a>
      <a href="javascript:void(0)" id="menuWinverBtn" data-sfx="custom">关于(<u>H</u>)</a>
      <a href="javascript:void(0)" id="menuRebootBtn" data-sfx="custom">重启(<u>R</u>)</a>
    </nav>

    <!-- Scheme A: Win98 Icon Toolbar (Site Pages + Categories + Tags + Search) -->
    <div class="w98-toolbar" role="toolbar" aria-label="快捷工具栏">
      <a class="w98-tbtn w98-tbtn-hi" href="/about/">
        <img src="/img/win98/users-2.png?v=2.3.0" alt=""><span>关于我 · 正经简介</span>
      </a>
      <a class="w98-tbtn w98-tbtn-hi" href="/posts/kai-zhang/">
        <img src="/img/win98/write_wordpad-0.png?v=2.3.0" alt=""><span>开篇自述 · 碎碎念</span>
      </a>
      <span class="w98-tsep" aria-hidden="true"></span>
      <a class="w98-tbtn" href="/archives/">
        <img src="/img/win98/directory_open_file_mydocs-4.png?v=2.3.0" alt=""><span>全部文章 (${posts.length})</span>
      </a>
      <a class="w98-tbtn" href="/categories/">
        <img src="/img/win98/book.png" alt=""><span>分类</span>
      </a>
      <a class="w98-tbtn" href="/tags/">
        <img src="/img/win98/badge.png" alt=""><span>标签</span>
      </a>
      <span class="w98-tsep" aria-hidden="true"></span>
      <button class="w98-tbtn" id="openSearchBtn" type="button" title="站内搜索 (Ctrl+K)">
        <img src="/img/win98/search.png?v=2.3.0" alt=""><span>搜索</span>
      </button>
    </div>

    <!-- Hero Header: Live Scrolling Typewriter Subtitle + QQ 2005 Card -->
    <header class="y2k-hero">
      <div>
        <h1 class="y2k-h1">LiNSO ARCHIVE</h1>
        <div class="y2k-typed-row">
          <span id="typedText">请不要害怕这个让我们相遇的世界</span><span class="y2k-caret" aria-hidden="true"></span>
        </div>
        <p class="y2k-tagline">数码评测 / 硬件折腾 / 碎碎念</p>
      </div>

      <!-- QQ 2005 Classic Profile Card -->
      <aside class="qq08-card" tabindex="0">
        <div class="qq08-bar">
          <span>QQ 2005 · 个人资料</span>
          <div class="qq08-bar-r">
            <button class="qq08-nudge" id="qqNudgeBtn" type="button" data-sfx="custom" title="给 2005 年的泠潇发送一个窗口抖动！" aria-label="发送窗口抖动"><img src="/img/qq/nudge.png?v=2.3.0" alt=""></button>
            <span class="qq08-online" id="qqStatusToggle" title="点击切换 QQ 在线状态"><img class="qq08-st-ico" id="qqStatusDot" src="/img/qq/st-online.png?v=2.3.0" alt=""><span id="qqStatusTxt">在线</span></span>
          </div>
        </div>
        <div class="qq08-main">
          <div class="qq08-avatar" title="2005 像素版 · 悬停穿越回 2026 高清原图">
            <img class="qq-ava-retro" src="/img/mayadajie-2005.png" alt="泠潇">
            <img class="qq-ava-hd" data-src="/img/mayadajie.jpg" alt="" style="visibility:hidden">
          </div>
          <div style="min-width:0">
            <div class="qq08-name-row">
              <span class="qq08-name">泠潇</span>
              <span class="qq08-lvl-icons" title="QQ等级：1皇冠 2月亮 3星星 (Lv.75)">
                <img src="/img/qq/lvl-crown.png?v=2.3.0" alt="皇冠" width="14" height="14">
                <img src="/img/qq/lvl-moon.png?v=2.3.0" alt="月亮" width="14" height="14">
                <img src="/img/qq/lvl-moon.png?v=2.3.0" alt="月亮" width="14" height="14">
                <img src="/img/qq/lvl-star.png?v=2.3.0" alt="星星" width="14" height="14">
                <img src="/img/qq/lvl-star.png?v=2.3.0" alt="星星" width="14" height="14">
                <img src="/img/qq/lvl-star.png?v=2.3.0" alt="星星" width="14" height="14">
              </span>
            </div>
            <p class="qq08-sign">被困在十七岁的夏天永远长不大的某人，<br>爱好是数码、音乐和写作</p>
            <div class="qq08-hint">◂ 悬停查看详细资料</div>
          </div>
        </div>
        <div class="qq08-drawer">
          <div class="qq08-drawer-hd">详细资料</div>
          <div class="qq08-drawer-grid">
            <div class="qq08-field"><img src="/img/win98/users-2.png?v=2.3.0" alt=""><b>性别</b>男</div>
            <div class="qq08-field"><img src="/img/win98/clock.png" alt=""><b>时区</b>UTC+8</div>
            <div class="qq08-field"><img src="/img/win98/world.png" alt=""><b>所在地</b>海南海口</div>
            <div class="qq08-field"><img src="/img/win98/badge.png" alt=""><b>MBTI</b>ENFP-T</div>
            <div class="qq08-field"><img src="/img/win98/book.png" alt=""><b>学校</b>海南大学 · 传播学（在读）</div>
          </div>
        </div>
        <div class="qq08-foot">
          <a href="mailto:linsovo@qq.com"><img src="/img/win98/mail-w98.png" alt=""><span>邮箱</span></a>
          <a href="https://github.com/linsovo" target="_blank" rel="noopener"><img src="/img/win98/console_prompt-0.png?v=2.3.0" alt=""><span>GitHub</span></a>
          <a href="https://space.bilibili.com/114187952" target="_blank" rel="noopener"><img src="/img/win98/tvx_128-2.png?v=2.3.0" alt=""><span>B站 · 程泠潇Lab</span></a>
        </div>
      </aside>
    </header>

    <!-- Main Two-Column MDI Workspace: 4 Authentic Win98 Sub-Windows -->
    <div class="y2k-body">
      <div class="y2k-col">
        <!-- Sub-Window 1: My Documents -->
        <section class="w98-subwin" id="postsBlock">
          <div class="w98-sw-bar">
            <span class="w98-sw-title">
              <img src="/img/win98/directory_open_file_mydocs-4.png?v=2.3.0" alt="">
              <span>我的文档</span>
            </span>
            <div class="w98-sw-actions">
              <button class="w98-sw-link" id="randomPostBtn" type="button" title="手气不错：随机打开一篇文章"><img src="/img/win98/web_file_set-0.png?v=2.3.0" alt=""><span>随机一篇</span></button>
              <a class="w98-sw-link" href="/archives/">全部归档 (${posts.length}) &gt;&gt;</a>
            </div>
          </div>
          <div class="w98-sw-body">
${postArticlesHtml}
          </div>
        </section>

        <!-- Sub-Window 2: System Properties (Exact Skill Percentages) -->
        <section class="w98-subwin" id="skillsBlock">
          <div class="w98-sw-bar">
            <span class="w98-sw-title">
              <img src="/img/win98/monitor-win98.png" alt="">
              <span>系统属性</span>
            </span>
            <span class="w98-sw-meta">悬停查看熟练度</span>
          </div>
          <div class="w98-sw-body">
            <div class="sk-groups">
              <div class="sk-row">
                <span class="sk-lbl">视听语言</span>
                <div class="sk-grid">
                  <div class="sk-item" data-tip="剪映专业版 · 90%" data-pct="90"><div class="sk-ico"><img src="/img/win98/movie_maker-0.png" alt="剪映"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="Canva · 80%" data-pct="80"><div class="sk-ico"><img src="/img/win98/paint_file-2.png" alt="Canva"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="PowerPoint · 80%" data-pct="80"><div class="sk-ico"><img src="/img/win98/ppt-1994.png?v=2.3.0" alt="PowerPoint"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="Photoshop · 60%" data-pct="60"><div class="sk-ico"><img src="/img/win98/ps-7.png?v=2.3.0" alt="Photoshop"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="FL Studio · 30%" data-pct="30"><div class="sk-ico"><img src="/img/win98/fl-studio.png" alt="FL Studio"></div><div class="sk-bar-10"></div></div>
                </div>
              </div>
              <div class="sk-row">
                <span class="sk-lbl">计算机</span>
                <div class="sk-grid">
                  <div class="sk-item" data-tip="Scratch · 90%" data-pct="90"><div class="sk-ico"><img src="/img/win98/scratch-cat.png" alt="Scratch"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="Windows · 75%" data-pct="75"><div class="sk-ico"><img src="/img/win98/win98-flag.png" alt="Windows"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="macOS · 75%" data-pct="75"><div class="sk-ico"><img src="/img/win98/finder-os8.png?v=2.3.0" alt="Mac OS"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="Ubuntu · 45%" data-pct="45"><div class="sk-ico"><img src="/img/win98/ubuntu-2004.svg" alt="Ubuntu 2004"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="Python · 35%" data-pct="35"><div class="sk-ico"><img src="/img/win98/python-old.png" alt="Python"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="C++ · 25%" data-pct="25"><div class="sk-ico"><img src="/img/win98/devcpp.png" alt="C++"></div><div class="sk-bar-10"></div></div>
                </div>
              </div>
              <div class="sk-row">
                <span class="sk-lbl">阅读与写作</span>
                <div class="sk-grid">
                  <div class="sk-item" data-tip="中文 · 90%" data-pct="90"><div class="sk-ico"><span class="sk-font-paper sk-lang-zh"><img src="/img/win98/file_lines-0.png" alt="中文"><b>文</b></span></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="English · 75%" data-pct="75"><div class="sk-ico"><span class="sk-font-paper sk-lang-en"><img src="/img/win98/file_lines-0.png" alt="English"><b>En</b></span></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="한국어 · 35%" data-pct="35"><div class="sk-ico"><span class="sk-font-paper sk-lang-ko"><img src="/img/win98/file_lines-0.png" alt="한국어"><b>한</b></span></div><div class="sk-bar-10"></div></div>
                </div>
              </div>
              <div class="sk-row">
                <span class="sk-lbl">其余技能</span>
                <div class="sk-extra">主持与朗诵、声乐、舞蹈、辩论、摄影、装机</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Sub-Window: Guestbook (Stepped Per-Item Auto-Scroll + Inline Quick Input) -->
        <section class="w98-subwin" id="guestbookBlock">
          <div class="w98-sw-bar gb-bar" id="gbTitlebar">
            <span class="w98-sw-title">
              <img src="/img/win98/write_wordpad-0.png?v=2.3.0" alt="">
              <span>访客留言室</span>
            </span>
            <div class="w98-sw-actions">
              <button class="w98-sw-link gb-step-btn" id="gbPrevBtn" type="button" title="上一条留言" aria-label="上一条留言">▲</button>
              <button class="w98-sw-link gb-step-btn" id="gbNextBtn" type="button" title="下一条留言" aria-label="下一条留言">▼</button>
              <button class="w98-sw-link" id="gbPauseBtn" type="button" title="暂停 / 恢复自动切换">⏸ 暂停</button>
              <span class="w98-sw-meta" id="gbCount">加载中...</span>
            </div>
          </div>
          <div class="w98-sw-body gb-body">
            <div class="gb-feed" id="gbFeed" aria-label="访客留言列表">
              <div class="gb-loading">正在连接到留言服务器...</div>
            </div>
          </div>
          <form class="gb-form" id="gbForm" autocomplete="off">
            <input class="gb-hp" id="gbHp" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
            <input class="gb-input gb-nick" id="gbNick" type="text" maxlength="16" placeholder="昵称(选填)" aria-label="你的昵称（选填）">
            <div class="gb-msg-wrap">
              <input class="gb-input gb-msg" id="gbMsg" type="text" maxlength="100" placeholder="留句话吧（限 100 字）" aria-label="留言内容">
              <span class="gb-char" id="gbChar">0/100</span>
            </div>
            <button class="y2k-btn gb-send-btn" id="gbSendBtn" type="submit" data-sfx="custom">发送</button>
          </form>
          <div class="gb-status">
            <span id="gbStatusTxt">▶ 逐条轮播中 · 悬停或输入时暂停</span>
            <span class="gb-status-meta" id="gbLimitMeta">每日限 3 条</span>
            <button class="gb-admin-btn" id="gbAdminToggle" type="button" hidden title="点击管理或退出站长模式">站长模式</button>
          </div>
        </section>
      </div>

      <div class="y2k-col">
        <!-- Sub-Window 3: Device Manager -->
        <section class="w98-subwin" id="devicesBlock">
          <div class="w98-sw-bar">
            <span class="w98-sw-title">
              <img src="/img/win98/dm-title.png" alt="">
              <span>设备管理器</span>
            </span>
            <span class="w98-sw-meta">6 项已安装</span>
          </div>
          <div class="w98-sw-body dm-body">
            <div class="dm-root">
              <button class="dm-box" id="dmRootToggle" type="button" title="展开/折叠全部">-</button>
              <img src="/img/win98/computer_explorer_cool-0.png?v=2.3.0" alt="">
              <span class="dm-root-name">LiNSO-Workstation</span>
            </div>
            <ul class="dm-tree" id="dmTree">
              <li class="dm-node">
                <div class="dm-row">
                  <button class="dm-box" type="button" title="展开/折叠">-</button>
                  <div class="dm-item">
                    <img src="/img/win98/computer_2_cool-0.png?v=2.3.0" alt="计算机">
                    <span class="y2k-dev-model">BEVERLY ITX 主机</span>
                    <span class="y2k-dev-role">计算机</span>
                  </div>
                </div>
                <ul class="dm-sub">
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/chip_ramdrive-5.png?v=2.3.0" alt="处理器">
                      <span class="dm-leaf-name">AMD Ryzen 7 5700X</span>
                    </div>
                  </li>
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/expansion_board_modem-1.png?v=2.3.0" alt="显示适配器">
                      <span class="dm-leaf-name">AMD Radeon RX 6600 XT</span>
                    </div>
                  </li>
                </ul>
              </li>
              <li class="dm-node">
                <div class="dm-row">
                  <button class="dm-box" type="button" title="展开/折叠">-</button>
                  <div class="dm-item">
                    <img src="/img/win98/laptop.png" alt="笔记本">
                    <span class="y2k-dev-model">HP EliteBook Dragonfly G2</span>
                    <span class="y2k-dev-role">笔记本</span>
                  </div>
                </div>
                <ul class="dm-sub">
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/chip_ramdrive-5.png?v=2.3.0" alt="处理器">
                      <span class="dm-leaf-name">Intel Core i5-1135G7</span>
                    </div>
                  </li>
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/expansion_board_modem-1.png?v=2.3.0" alt="显示适配器">
                      <span class="dm-leaf-name">Intel Iris Xe Graphics</span>
                    </div>
                  </li>
                </ul>
              </li>
              <li class="dm-node">
                <div class="dm-row">
                  <button class="dm-box" type="button" title="展开/折叠">-</button>
                  <div class="dm-item">
                    <img src="/img/win98/tablet-pad.png" alt="平板电脑">
                    <span class="y2k-dev-model">REDMI K Pad</span>
                    <span class="y2k-dev-role">平板电脑</span>
                  </div>
                </div>
                <ul class="dm-sub">
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/device_rhombic_chip.png?v=2.3.0" alt="SoC">
                      <span class="dm-leaf-name">MediaTek Dimensity 9400 Plus</span>
                    </div>
                  </li>
                </ul>
              </li>
              <li class="dm-node">
                <div class="dm-row">
                  <button class="dm-box" type="button" title="展开/折叠">-</button>
                  <div class="dm-item">
                    <img src="/img/win98/w98-phone.png" alt="手机">
                    <span class="y2k-dev-model">vivo S50 Pro mini</span>
                    <span class="y2k-dev-role">手机</span>
                  </div>
                </div>
                <ul class="dm-sub">
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/device_rhombic_chip.png?v=2.3.0" alt="SoC">
                      <span class="dm-leaf-name">Snapdragon 8 Gen 5</span>
                    </div>
                  </li>
                </ul>
              </li>
              <li class="dm-node">
                <div class="dm-row">
                  <button class="dm-box" type="button" title="展开/折叠">-</button>
                  <div class="dm-item">
                    <img src="/img/win98/camera-0.png" alt="相机">
                    <span class="y2k-dev-model">SONY A5000</span>
                    <span class="y2k-dev-role">相机</span>
                  </div>
                </div>
                <ul class="dm-sub">
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/camera_2-1.png?v=2.3.0" alt="镜头">
                      <span class="dm-leaf-name">SONY E PZ 16-50mm F3.5-5.6 OSS</span>
                    </div>
                  </li>
                </ul>
              </li>
              <li class="dm-node">
                <div class="dm-row">
                  <button class="dm-box" type="button" title="展开/折叠">-</button>
                  <div class="dm-item">
                    <img src="/img/win98/dv.png" alt="采编设备">
                    <span class="y2k-dev-model">DJI Pocket 3</span>
                    <span class="y2k-dev-role">采编设备</span>
                  </div>
                </div>
                <ul class="dm-sub">
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/microphone-1.png?v=2.3.0" alt="麦克风">
                      <span class="dm-leaf-name">DJI Mic mini</span>
                    </div>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </section>

        <!-- Sub-Window 4: Network Neighborhood -->
        <section class="w98-subwin" id="friendsBlock">
          <div class="w98-sw-bar">
            <span class="w98-sw-title">
              <img src="/img/win98/network-neighborhood.png?v=2.3.0" alt="">
              <span>网上邻居</span>
            </span>
            <span class="w98-sw-meta">互换友链请发邮件</span>
          </div>
          <div class="w98-sw-body">
            <div class="y2k-friends-grid">
              <a class="y2k-friend" href="https://siao.dev" target="_blank" rel="noopener">
                <img src="https://aloe-assets.23451234.xyz/2026/01/avatar.png" alt="Aloe" loading="lazy">
                <div style="min-width:0"><div class="y2k-friend-n">Aloe</div><div class="y2k-friend-d">網際網路、虛擬機、C++、Arch Linux</div></div>
              </a>
              <a class="y2k-friend" href="https://cloveryan.com/" target="_blank" rel="noopener">
                <img src="https://cloveryan.com/favicon.png" alt="Clover Yan 的小屋" loading="lazy">
                <div style="min-width:0"><div class="y2k-friend-n">Clover Yan 的小屋</div><div class="y2k-friend-d">生命是灰色的，理论之树常青。</div></div>
              </a>
              <a class="y2k-friend y2k-friend-add" href="javascript:void(0)" id="openAddLinkBtn">
                <span class="y2k-friend-ico"><img src="/img/win98/net-wizard.png" alt="网上邻居向导" loading="lazy"></span>
                <div style="min-width:0">
                  <div class="y2k-friend-n">网上邻居向导</div>
                  <div class="y2k-friend-d">添加新站点 · 申请互换友链</div>
                </div>
              </a>
            </div>
          </div>
        </section>

        <!-- Dock Slot for Windows Media Player 6.4 on Homepage -->
        <div id="wmpHomeDock"></div>

        <!-- Classic Web 1.0 88x31 Pixel Badges Strip -->
        <section class="w98-subwin" id="badgesBlock">
          <div class="w98-sw-bar">
            <span class="w98-sw-title">
              <img src="/img/win98/badge.png" alt="">
              <span>徽章墙</span>
            </span>
            <span class="w98-sw-meta">88×31 Web 1.0</span>
          </div>
          <div class="w98-sw-body badges-bar">
            <img class="w98-badge-img" data-badge="win98" src="/img/badges/badge-win98.png" alt="WIN98 SE" title="点击打开 winver.exe" loading="lazy">
            <img class="w98-badge-img" data-badge="y2k" src="/img/badges/badge-y2k.png" alt="Y2K LAB" title="Y2K Chrome Lab" loading="lazy">
            <img class="w98-badge-img" data-badge="crt" id="crtBadgeBtn" src="/img/badges/badge-crt.png" alt="HEXO 8.1" title="点击开关 CRT 显像管扫描线滤镜" loading="lazy">
            <img class="w98-badge-img" data-badge="audio" src="/img/badges/badge-audio.png" alt="R2 AUDIO" title="Cloudflare R2 Audio" loading="lazy">
            <img class="w98-badge-img" data-badge="haikou" src="/img/badges/badge-haikou.png" alt="HAIKOU" title="Made in Haikou" loading="lazy">
            <img class="w98-badge-img" data-badge="oppo" src="/img/badges/badge-oppo.png" alt="OPPO SANS" title="OPPO Sans 4.0" loading="lazy">
            <img class="w98-badge-img" data-badge="2005" src="/img/badges/badge-2005.png" alt="EST. 2005" title="Est. 2005" loading="lazy">
          </div>
        </section>
      </div>
    </div>

    <!-- 2000s Retro Status Bar & Real Counters (Hexo + Busuanzi + Uptime) -->
    <footer class="y2k-statusbar">
      <div class="y2k-sb-group">
        <span class="y2k-sb-cell"><span class="y2k-dot"></span><span>Ready · Haikou, China</span></span>
        <span class="y2k-sb-cell">文章 <span class="y2k-counter">${totalPosts}</span></span>
        <span class="y2k-sb-cell">运行 <span class="y2k-counter" id="siteRunDays">0001</span> 天</span>
        <span class="y2k-sb-cell">访客 <span class="y2k-counter" id="busuanzi_value_site_uv">--</span></span>
        <span class="y2k-sb-cell">浏览 <span class="y2k-counter" id="busuanzi_value_site_pv">--</span></span>
      </div>
      <div class="y2k-sb-group">
        <span class="y2k-sb-cell" id="sbWinverTrigger" data-sfx="custom" style="cursor:var(--cur-hand)" title="彩蛋：点击查看 winver">cout &lt;&lt; "Hello World!" &lt;&lt; endl; Commit?(Y/N) y_</span>
        <span class="y2k-sb-cell">© 2026 泠潇</span>
      </div>
    </footer>
  </div>

  <!-- Retro Win98 Article Preview Modal -->
  <div class="modal-bg" id="pModal">
    <div class="modal-box">
      <div class="y2k-titlebar">
        <span class="y2k-tb-title" id="mWinTitle">ARTICLE_PREVIEW.txt</span>
        <button class="w98-btn" id="mCloseTop" type="button" data-sfx="minimize" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body">
        <div class="modal-meta"><span id="mCat"></span><span id="mDate"></span></div>
        <h3 class="modal-title" id="mTitle"></h3>
        <p class="modal-desc" id="mDesc"></p>
        <div class="modal-foot">
          <button class="y2k-btn" id="mClose" type="button" data-sfx="minimize">关闭</button>
          <a class="y2k-btn" id="mLink" href="#">阅读全文 &gt;&gt;</a>
        </div>
      </div>
    </div>
  </div>

  <!-- Retro Win98 Local Search Modal -->
  <div class="modal-bg" id="sModal">
    <div class="modal-box s-modal-box">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/search.png?v=2.3.0" alt="" loading="lazy">
          <span class="y2k-tb-title">查找：所有文件 — FIND.exe</span>
        </div>
        <button class="w98-btn" id="sCloseTop" type="button" data-sfx="minimize" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body s-modal-body">
        <div class="s-tip">……很不高兴为您服务^^</div>
        <div class="s-input-row">
          <input class="s-input" id="sInput" type="search" placeholder="输入关键词查找文章……很不高兴为您服务^^" autocomplete="off">
          <button class="y2k-btn" id="sClear" type="button" data-sfx="recycle">清空</button>
        </div>
        <div class="s-results" id="sResults">
          <div class="s-empty">输入任意关键词即可检索全站文章与正文内容。</div>
        </div>
        <div class="s-foot">
          <span id="sCount">就绪 · 共索引 ${posts.length} 篇文章</span>
          <button class="y2k-btn" id="sClose" type="button" data-sfx="minimize">关闭 (ESC)</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Retro Win98 Add Friend Link Wizard Modal -->
  <div class="modal-bg" id="lModal">
    <div class="modal-box l-modal-box">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/network-neighborhood.png?v=2.3.0" alt="" loading="lazy">
          <span class="y2k-tb-title">网上邻居向导 — 申请交换友链</span>
        </div>
        <button class="w98-btn" id="lCloseTop" type="button" data-sfx="minimize" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body l-modal-body">
        <div class="l-sec-hd">第一步：本站友链信息（点击即可复制）</div>
        <div class="l-my-info">
          <div class="l-row"><b>站名</b><span>LiNSO ARCHIVE 98</span><button class="y2k-btn l-cp" type="button" data-sfx="ding" data-copy="LiNSO ARCHIVE 98">复制</button></div>
          <div class="l-row"><b>网址</b><span>https://linsovo.com</span><button class="y2k-btn l-cp" type="button" data-sfx="ding" data-copy="https://linsovo.com">复制</button></div>
          <div class="l-row"><b>头像</b><span>https://linsovo.com/img/favicon.png</span><button class="y2k-btn l-cp" type="button" data-sfx="ding" data-copy="https://linsovo.com/img/favicon.png">复制</button></div>
          <div class="l-row"><b>简介</b><span>请不要害怕让我们相遇的这个世界</span><button class="y2k-btn l-cp" type="button" data-sfx="ding" data-copy="请不要害怕让我们相遇的这个世界">复制</button></div>
        </div>
        <div class="l-sec-hd" style="margin-top:12px">第二步：填写你的站点信息</div>
        <div class="l-form">
          <label><span>站点名称</span><input class="s-input" id="flName" type="text" placeholder="例如：泠潇的小屋"></label>
          <label><span>站点网址</span><input class="s-input" id="flUrl" type="url" placeholder="https://example.com"></label>
          <label><span>头像链接</span><input class="s-input" id="flAvatar" type="url" placeholder="https://example.com/avatar.png"></label>
          <label><span>一句话简介</span><input class="s-input" id="flDesc" type="text" placeholder="简单介绍一下你的站点吧"></label>
        </div>
        <div class="l-foot">
          <span id="lStatus">欢迎同频的个人博客互换友链</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="y2k-btn" id="lCopyTpl" type="button" data-sfx="ding">复制申请文本</button>
            <button class="y2k-btn l-btn-pri" id="lSendMail" type="button">发送邮件申请 &gt;&gt;</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Retro Win98 Guestbook Verification & Admin Passphrase Modal -->
  <div class="modal-bg" id="gbModal" role="dialog" aria-modal="true" aria-label="留言人机验证">
    <div class="modal-box gb-modal-box">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/write_wordpad-0.png?v=2.3.0" alt="" loading="lazy">
          <span class="y2k-tb-title" id="gbModalTitle">安全验证 — 访客留言室</span>
        </div>
        <button class="w98-btn" id="gbCloseTop" type="button" data-sfx="minimize" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body gb-modal-body">
        <div class="gb-preview" id="gbPreview">
          <div class="gb-preview-hd"><b id="gbPrevNick"></b><span>待发送预览</span></div>
          <div class="gb-preview-txt" id="gbPrevMsg"></div>
        </div>
        <div class="gb-verify-box" id="gbVerifyBox">
          <div class="gb-verify-tip" id="gbVerifyTip">请完成下方人机验证，通过后留言将立即上墙（每人每天最多 3 条）：</div>
          <div class="gb-turnstile-mount" id="gbTurnstileMount"></div>
        </div>
        <div class="gb-admin-panel" id="gbAdminPanel">
          <label class="gb-admin-lbl" for="gbAdminKeyInput">
            <span>站长口令（可选，仅站长本人使用）</span>
            <input class="s-input" id="gbAdminKeyInput" type="password" autocomplete="off" placeholder="留空则以普通访客身份发送">
          </label>
          <div class="gb-admin-hint" id="gbAdminHint">输入正确口令可发布带 [站长] 标签的留言，并在列表启用删帖按钮。</div>
        </div>
        <div class="gb-modal-msg" id="gbModalErr" role="alert"></div>
        <div class="gb-modal-foot">
          <button class="y2k-btn" id="gbCancelBtn" type="button" data-sfx="minimize">取消</button>
          <button class="y2k-btn l-btn-pri" id="gbConfirmBtn" type="button" data-sfx="custom">确认发送 &gt;&gt;</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Authentic Windows 98 Welcome Screen (WELCOME.EXE Replica, On-Demand) -->
  <div class="modal-bg" id="welModal" role="dialog" aria-label="欢迎使用 LiNSO ARCHIVE 98">
    <div class="modal-box wel-modal-box">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/win98-flag-0.png" alt="" loading="lazy">
          <span class="y2k-tb-title">欢迎使用 LiNSO ARCHIVE 98</span>
        </div>
        <button class="w98-btn" id="welCloseTop" type="button" data-sfx="minimize" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="wel-banner">
        <div class="wel-brand-wrap">
          <div class="wel-sup">LiNSO® Personal Edition</div>
          <div class="wel-logo">LiNSO ARCHIVE <span>98</span></div>
          <div class="wel-sub">Second Edition · 1998–2005 千禧复古个人档案室</div>
        </div>
        <img class="wel-flag" src="/img/win98/win98-flag.png" alt="Windows 98" loading="lazy">
      </div>
      <div class="wel-stripe" aria-hidden="true"></div>
      <div class="wel-split">
        <aside class="wel-nav" aria-label="欢迎目录">
          <div class="wel-nav-hd">目录</div>
          <button class="wel-item" type="button" data-wel="about">
            <img src="/img/win98/users-2.png?v=2.3.0" alt="" loading="lazy"><span>认识本站与作者</span>
          </button>
          <button class="wel-item" type="button" data-wel="friends">
            <img src="/img/win98/network-neighborhood.png?v=2.3.0" alt="" loading="lazy"><span>连接到网上邻居</span>
          </button>
          <button class="wel-item" type="button" data-wel="discover">
            <img src="/img/win98/win98-flag-0.png" alt="" loading="lazy"><span>探索 98 主题彩蛋</span>
          </button>
          <button class="wel-item" type="button" data-wel="music">
            <img src="/img/win98/wmp64-icon.png?v=2.3.0" alt="" loading="lazy"><span>开启千禧音乐电台</span>
          </button>
        </aside>
        <div class="wel-stage">
          <h3 class="wel-stage-title" id="welStageTitle">欢迎使用 LiNSO ARCHIVE 98</h3>
          <p class="wel-stage-desc" id="welStageDesc">欢迎来到泠潇的千禧复古电子档案室！这里收录了数码冷饭测评、硬件折腾记录与碎碎念，外覆 Windows 98 SE × QQ 2005 原味外壳。<br><br>将鼠标移到左侧「目录」各项上查看说明，点击即可直达对应功能。</p>
          <div class="wel-stage-hint" id="welStageHint">提示：请不要害怕让我们相遇的这个世界 ^^</div>
          <img class="wel-watermark" id="welStageWatermark" src="/img/favicon.png?v=2.3.0" alt="" aria-hidden="true" loading="lazy">
        </div>
      </div>
      <div class="wel-foot">
        <span class="wel-foot-tip">可随时从开始菜单或桌面重新打开</span>
        <button class="y2k-btn wel-close-btn" id="welCloseBtn" type="button" data-sfx="minimize">关闭(<u>C</u>)</button>
      </div>
    </div>
  </div>

  <!-- Authentic Windows 98 winver.exe Easter Egg Modal (All 4 Retro Easter Eggs!) -->
  <div class="modal-bg" id="wvModal">
    <div class="modal-box wv-modal-box">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/win98-flag-0.png" alt="" loading="lazy">
          <span class="y2k-tb-title">关于 LiNSO ARCHIVE — winver.exe</span>
        </div>
        <button class="w98-btn" id="wvCloseTop" type="button" data-sfx="minimize" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body wv-body">
        <div class="wv-banner">
          <img src="/img/win98/win98-flag.png" alt="Win98" loading="lazy">
          <div>
            <div class="wv-brand">LiNSO ARCHIVE <span>98</span></div>
            <div class="wv-ver">Second Edition · Version 4.10.2222 A</div>
          </div>
        </div>
        <div class="wv-hr"></div>
        <div class="wv-text">
          <p><strong>LiNSO ARCHIVE</strong> 个人归档系统（Win98 复古外壳）</p>
          <div class="wv-lic">
            <div><b>产品 ID：</b>QY7TT-VJ7VG-7QPHY-QXHD3-B838Q</div>
            <div><b>安装目录：</b>C:\\WINDOWS\\LiNSO_ARCHIVE</div>
            <div><b>授权给：</b>正在屏幕前浏览这里的你</div>
          </div>
        </div>
        <div class="wv-hr"></div>
        <div class="wv-specs">
          <div class="wv-hw"><span>处理器：</span>Intel Pentium III 800MHz (Coppermine)<em class="wv-secret"> / 虚拟超频至 Ryzen 7 5700X</em></div>
          <div class="wv-hw"><span>显卡：</span>3dfx Voodoo3 3000 (16MB SDRAM)<em class="wv-secret"> / 其实是 RX 6600 XT</em></div>
          <div class="wv-hw"><span>声卡：</span>Sound Blaster Live! 5.1<em class="wv-secret" id="wvNowPlaying">（正在循环播放千禧金曲中）</em></div>
          <div class="wv-hw"><span>网络：</span>56K 拨号 Modem<em class="wv-secret">（拨号音滋滋作响中…）</em></div>
        </div>
        <div class="wv-hr"></div>
        <div class="wv-res">
          <div><span>可用物理内存：</span>64,000 KB（其中 63,999 KB 用于怀念十七岁的夏天）</div>
          <div><span>系统资源：</span>88% 可用（摸鱼中，请勿强制结束任务）</div>
        </div>
        <div class="wv-msg" id="wvMemMsg" style="display:none"></div>
        <div class="wv-foot">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="y2k-btn" id="wvCleanMem" type="button" data-sfx="recycle">清理内存</button>
            <button class="y2k-btn" id="wvBsodBtn" type="button" data-sfx="custom">蓝屏测试</button>
          </div>
          <button class="y2k-btn l-btn-pri wv-ok" id="wvOk" type="button" data-sfx="minimize">确定</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Win98 Close Window Confirm Modal (Synced Line-by-Line Grayscale Veil) -->
  <div class="w98-gray-fade" id="qModal" role="dialog" aria-label="关闭 Windows">
    <div class="w98-gray-veil" id="qVeil"></div>
    <div class="w98-gray-dialog">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/win98-flag-0.png" alt="" loading="lazy">
          <span class="y2k-tb-title">关闭 Windows</span>
        </div>
        <button class="w98-btn" id="qCloseTop" type="button" data-sfx="minimize" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body" style="padding:18px 20px">
        <div style="display:flex;align-items:center;gap:14px">
          <img src="/img/win98/win98-flag.png" alt="" loading="lazy" style="width:36px;height:36px;image-rendering:pixelated;flex:none">
          <div style="font-family:var(--font-win98);font-size:13px;line-height:1.65">无法关闭 LiNSO ARCHIVE：<br>你确定要离开 2005 年吗？</div>
        </div>
        <div style="margin-top:16px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap">
          <button class="y2k-btn" id="qRebootFromClose" type="button" data-sfx="custom">重新启动</button>
          <button class="y2k-btn" id="qFakeShutdown" type="button" data-sfx="custom">假装关机</button>
          <button class="y2k-btn l-btn-pri" id="qStay" type="button" data-sfx="minimize">再逛一会</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Authentic Windows 98 Line-by-Line Grayscale Reboot Dialog -->
  <div class="w98-gray-fade" id="rbModal" role="dialog" aria-label="重新启动计算机">
    <div class="w98-gray-veil" id="rbVeil"></div>
    <div class="w98-gray-dialog">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/win98-flag-0.png" alt="" loading="lazy">
          <span class="y2k-tb-title">重新启动 Windows 98</span>
        </div>
        <button class="w98-btn" id="rbCloseTop" type="button" data-sfx="minimize" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body" style="padding:18px 20px">
        <div style="display:flex;align-items:flex-start;gap:14px">
          <img src="/img/win98/win98-flag.png" alt="" loading="lazy" style="width:36px;height:36px;image-rendering:pixelated;flex:none;margin-top:2px">
          <div style="font-family:var(--font-win98);font-size:12.5px;line-height:1.7">
            确定要重新启动 <b>LiNSO ARCHIVE 98</b> 吗？<br>
            <span style="opacity:.82">将清空本次本地状态缓存（开机记录、音量与开关灯偏好、播放进度），并从开机动画重新开始。</span>
          </div>
        </div>
        <div style="margin-top:16px;display:flex;justify-content:flex-end;gap:8px">
          <button class="y2k-btn" id="rbCancel" type="button" data-sfx="minimize">取消</button>
          <button class="y2k-btn l-btn-pri" id="rbConfirm" type="button" data-sfx="custom">确定重启</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Authentic Win98 Shutting Down Splash (Matches Boot Screen, Block-by-Block Progress -> Orange Screen) -->
  <div class="w98-boot" id="w98ShuttingDown" role="dialog" aria-label="正在关闭 Windows 98">
    <div class="w98-boot-win">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/win98-flag-0.png" alt="" loading="lazy">
          <span class="y2k-tb-title" id="sdSplashTitle">正在关闭 LiNSO ARCHIVE 98</span>
        </div>
      </div>
      <div class="w98-boot-body">
        <img src="/img/win98/win98-flag.png" alt="" loading="lazy">
        <div style="flex:1;min-width:0">
          <div class="w98-boot-hd" id="sdSplashHd">正在关闭 LiNSO-Workstation ...</div>
          <div class="w98-boot-sub" id="sdSplashStatus">正在保存十七岁的夏天与个人桌面设置...</div>
          <div class="w98-boot-bar"><i id="sdBarFill"></i></div>
        </div>
      </div>
      <div class="w98-boot-skip" id="sdSplashSkip">点击屏幕或按任意键立即跳过 &gt;&gt;</div>
    </div>
  </div>

  <!-- Authentic Win98 Safe-to-Turn-Off Shutdown Screen -->
  <div class="w98-shutdown" id="w98Shutdown" role="dialog" aria-label="Windows 98 关机画面">
    <div class="w98-shutdown-main">现在您可以安全地关闭计算机了。</div>
    <div class="w98-shutdown-sub">（点击屏幕或按任意键重新开机回到 LiNSO ARCHIVE）</div>
  </div>

  <!-- Authentic Windows 98 BSOD Easter Egg Overlay -->
  <div class="w98-bsod" id="w98Bsod" role="dialog" aria-label="Windows 98 蓝屏彩蛋">
    <div class="w98-bsod-inner">
      <div class="w98-bsod-tag-wrap"><span class="w98-bsod-tag">LiNSO ARCHIVE 98</span></div>
      <p>发生了致命异常 0E，位于 0028:C0051205，模块 LINSO.VXD。当前应用程序将被终止。</p>
      <p>* 按任意键或点击屏幕任意位置返回正常的 LiNSO ARCHIVE。</p>
      <p>* 按 CTRL+ALT+DEL……算了，还是别重启了，刚写好的博客还没保存呢。</p>
      <p class="w98-bsod-cta">按任意键继续 <span class="w98-bsod-cur">_</span></p>
    </div>
  </div>

  <!-- Authentic Win98 Desktop Icons (Visible when Main Window is Minimized) -->
  <div class="w98-desktop-icons" id="w98DesktopIcons" aria-label="Windows 98 桌面图标">
    <button class="w98-dicon" type="button" data-dicon="restore" title="双击还原 LiNSO_ARCHIVE.exe">
      <img src="/img/favicon.png?v=2.3.0" alt="" loading="lazy"><span>LiNSO_ARCHIVE.exe</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="computer" title="双击查看系统属性">
      <img src="/img/win98/computer_explorer_cool-0.png?v=2.3.0" alt="" loading="lazy"><span>我的电脑</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="network" title="双击打开网上邻居向导">
      <img src="/img/win98/network-neighborhood.png?v=2.3.0" alt="" loading="lazy"><span>网上邻居</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="recycle" title="双击打开回收站">
      <img id="dIconRecycleImg" src="/img/win98/recycle_bin_full_cool-0.png?v=2.3.0" alt="" loading="lazy"><span>回收站</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="welcome" title="双击打开欢迎向导">
      <img src="/img/win98/tip.png?v=2.3.0" alt="" loading="lazy"><span>欢迎向导</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="wmp" title="双击播放 / 暂停音乐">
      <img src="/img/win98/wmp64-icon.png?v=2.3.0" alt="" loading="lazy"><span>WMP 6.4</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="readme" title="双击打开记事本">
      <img src="/img/win98/notepad_file-0.png?v=2.3.0" alt="" loading="lazy"><span>README_2005.txt</span>
    </button>
  </div>

  <!-- Authentic Win98 Start Menu (Shown from Taskbar Start Button) -->
  <div class="w98-startmenu" id="w98StartMenu" role="menu" aria-label="Windows 98 开始菜单">
    <div class="w98-sm-side"><span>LiNSO<b>98</b></span></div>
    <div class="w98-sm-list">
      <button class="w98-sm-item" type="button" data-sm="toggle" data-sfx="custom"><img src="/img/favicon.png?v=2.3.0" alt="" loading="lazy"><span id="smToggleLbl">最小化 LiNSO_ARCHIVE.exe</span></button>
      <div class="w98-sm-sep"></div>
      <a class="w98-sm-item" href="/archives/"><img src="/img/win98/directory_open_file_mydocs-4.png?v=2.3.0" alt="" loading="lazy"><span>文档(<u>D</u>) · 全部归档</span></a>
      <a class="w98-sm-item" href="/about/"><img src="/img/win98/users-2.png?v=2.3.0" alt="" loading="lazy"><span>关于我 · 正经简介</span></a>
      <a class="w98-sm-item" href="/posts/kai-zhang/"><img src="/img/win98/write_wordpad-0.png?v=2.3.0" alt="" loading="lazy"><span>开篇自述 · 碎碎念</span></a>
      <button class="w98-sm-item" type="button" data-sm="search"><img src="/img/win98/search.png?v=2.3.0" alt="" loading="lazy"><span>查找(<u>F</u>) · 站内搜索</span></button>
      <button class="w98-sm-item" type="button" data-sm="welcome" data-sfx="custom"><img src="/img/win98/tip.png?v=2.3.0" alt="" loading="lazy"><span>欢迎使用(<u>W</u>) · welcome</span></button>
      <button class="w98-sm-item" type="button" data-sm="dos" data-sfx="custom"><img src="/img/win98/console_prompt-0.png?v=2.3.0" alt="" loading="lazy"><span>MS-DOS 方式(<u>C</u>) · cmd</span></button>
      <button class="w98-sm-item" type="button" data-sm="screensaver" data-sfx="custom"><img src="/img/win98/display_properties-0.png?v=2.3.0" alt="" loading="lazy"><span>星空屏保(<u>S</u>) · starfield</span></button>
      <button class="w98-sm-item" type="button" data-sm="winver" data-sfx="custom"><img src="/img/win98/msinfo32-0.png?v=2.3.0" alt="" loading="lazy"><span>关于本机(<u>H</u>) · winver</span></button>
      <a class="w98-sm-item" href="/404.html"><img src="/img/win98/console_prompt-0.png?v=2.3.0" alt="" loading="lazy"><span>未知扇区(<u>4</u>) · 404.exe</span></a>
      <div class="w98-sm-sep"></div>
      <button class="w98-sm-item" type="button" data-sm="light" data-sfx="custom"><img src="/img/win98/standby_monitor_moon_cool-0.png?v=2.3.0" alt="" loading="lazy"><span>切换开关灯(<u>T</u>)</span></button>
      <button class="w98-sm-item" type="button" data-sm="reboot" data-sfx="custom"><img src="/img/win98/restart_monitor_cool-0.png?v=2.3.0" alt="" loading="lazy"><span>重新启动(<u>R</u>)...</span></button>
      <button class="w98-sm-item" type="button" data-sm="shutdown" data-sfx="custom"><img src="/img/win98/shut_down_cool-0.png?v=2.3.0" alt="" loading="lazy"><span>关闭系统(<u>U</u>)...</span></button>
    </div>
  </div>

  <!-- Authentic Windows 98 Notepad (NOTEPAD.EXE, Floating Read-Only Window) -->
  <div class="w98-notepad" id="w98Notepad" role="region" aria-label="README_2005.txt - 记事本">
    <div class="y2k-titlebar w98-np-bar" id="npTitlebar">
      <div class="y2k-tb-left">
        <img src="/img/win98/notepad_file-0.png?v=2.3.0" alt="" loading="lazy">
        <span class="y2k-tb-title">README_2005.txt - 记事本</span>
      </div>
      <div class="w98-controls">
        <button class="w98-btn" id="npMinBtn" type="button" data-sfx="custom" title="最小化到任务栏"><svg viewBox="0 0 9 9" fill="#000"><rect x="1" y="7" width="6" height="2"/></svg></button>
        <button class="w98-btn" id="npMaxBtn" type="button" data-sfx="custom" title="最大化 / 还原"><svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg></button>
        <button class="w98-btn" id="npCloseBtn" type="button" data-sfx="custom" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
    </div>
    <div class="w98-np-menubar" role="menubar" aria-label="记事本菜单">
      <button class="w98-np-mitem" type="button" data-sfx="custom" data-np-menu="file">文件(<u>F</u>)</button>
      <button class="w98-np-mitem" type="button" data-sfx="custom" data-np-menu="edit">编辑(<u>E</u>)</button>
      <button class="w98-np-mitem" type="button" data-sfx="custom" data-np-menu="search">搜索(<u>S</u>)</button>
      <button class="w98-np-mitem" type="button" data-sfx="custom" data-np-menu="help">帮助(<u>H</u>)</button>
    </div>
    <pre class="w98-np-paper" id="npPaper">==================================================
  README_2005.txt  —  LiNSO ARCHIVE 98
==================================================

给翻到桌面角落的你：

你竟然真的把主窗口最小化来翻我的桌面了……
既然都逛到这里了，别忘了点一下左下角开始菜单，
在空白桌面点右键还可以换经典壁纸，或者早点去睡觉吧 ^^

--------------------------------------------------
时间：2005-12-05
位置：C:\\WINDOWS\\Desktop\\README_2005.txt
属性：只读 (Read-Only)
署名：来自 2005 年的泠潇</pre>
  </div>

  <!-- Authentic Windows 98 Recycle Bin (Floating Window) -->
  <div class="w98-notepad w98-recycle" id="w98Recycle" role="region" aria-label="回收站">
    <div class="y2k-titlebar w98-np-bar" id="rcTitlebar">
      <div class="y2k-tb-left">
        <img id="rcTitleIcon" src="/img/win98/recycle_bin_full_cool-0.png?v=2.3.0" alt="" loading="lazy">
        <span class="y2k-tb-title">回收站</span>
      </div>
      <div class="w98-controls">
        <button class="w98-btn" id="rcMinBtn" type="button" data-sfx="custom" title="最小化到任务栏"><svg viewBox="0 0 9 9" fill="#000"><rect x="1" y="7" width="6" height="2"/></svg></button>
        <button class="w98-btn" id="rcMaxBtn" type="button" data-sfx="custom" title="最大化 / 还原"><svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg></button>
        <button class="w98-btn" id="rcCloseBtn" type="button" data-sfx="custom" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
    </div>
    <div class="w98-rc-toolbar">
      <button class="w98-rc-btn" id="rcEmptyBtn" type="button" data-sfx="custom">清空回收站</button>
      <button class="w98-rc-btn" id="rcRestoreBtn" type="button" data-sfx="custom">恢复默认文件</button>
    </div>
    <div class="w98-rc-view" id="rcView">
      <div class="w98-rc-head"><span>名称</span><span>原位置</span><span style="text-align:right">大小</span></div>
      <div id="rcList"></div>
    </div>
    <div class="w98-rc-status">
      <span id="rcStatusLeft">3 个对象</span>
      <span id="rcStatusRight">209 KB</span>
    </div>
  </div>

  <!-- Authentic Windows 98 Interactive MS-DOS Prompt (Floating Window) -->
  <div class="w98-notepad w98-dos" id="w98Dos" role="region" aria-label="MS-DOS 方式">
    <div class="y2k-titlebar w98-np-bar" id="dosTitlebar">
      <div class="y2k-tb-left">
        <img src="/img/win98/console_prompt-0.png?v=2.3.0" alt="" loading="lazy">
        <span class="y2k-tb-title">MS-DOS 方式 — COMMAND.COM</span>
      </div>
      <div class="w98-controls">
        <button class="w98-btn" id="dosMinBtn" type="button" data-sfx="custom" title="最小化到任务栏"><svg viewBox="0 0 9 9" fill="#000"><rect x="1" y="7" width="6" height="2"/></svg></button>
        <button class="w98-btn" id="dosMaxBtn" type="button" data-sfx="custom" title="最大化 / 还原"><svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg></button>
        <button class="w98-btn" id="dosCloseBtn" type="button" data-sfx="custom" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
    </div>
    <div class="w98-dos-wrap" id="dosWrap">
      <div class="w98-dos-out" id="dosOut"></div>
      <div class="w98-dos-line">
        <span class="w98-dos-prompt">C:\\LiNSO_ARCHIVE&gt;</span>
        <input class="w98-dos-input" id="dosInput" type="text" autocomplete="off" spellcheck="false" aria-label="MS-DOS 命令行输入">
      </div>
      <canvas class="w98-dos-matrix" id="dosMatrix" title="点击或按任意键退出黑客帝国模式"></canvas>
    </div>
  </div>

  <!-- Authentic Windows 98 Starfield Screensaver -->
  <div class="w98-screensaver" id="w98Screensaver" role="dialog" aria-label="Windows 98 星空穿越屏幕保护程序">
    <canvas id="ssCanvas"></canvas>
    <div class="w98-ss-hint">Windows 98 星空穿越 · 移动鼠标或按任意键返回 LiNSO ARCHIVE</div>
  </div>

  <!-- Authentic Win98 Bottom Taskbar (Shown when Main Window is Minimized) -->
  <div class="w98-taskbar" id="w98Taskbar" aria-label="Windows 98 任务栏">
    <div class="w98-tb-l">
      <button class="w98-start-btn" id="tbStartBtn" type="button" data-sfx="custom" title="打开 Windows 98 开始菜单">
        <img src="/img/win98/win98-flag-0.png" alt=""><span>开始</span>
      </button>
      <button class="w98-task-item active" id="tbRestoreBtn" type="button" data-sfx="custom" title="点击最小化 / 还原 LiNSO_ARCHIVE.exe">
        <img src="/img/favicon-16.png?v=2.3.0" alt=""><span>LiNSO_ARCHIVE.exe</span>
      </button>
      <button class="w98-task-item np-task-btn" id="tbNotepadBtn" type="button" data-sfx="custom" title="点击最小化 / 还原 README_2005.txt">
        <img src="/img/win98/notepad_file-0.png?v=2.3.0" alt="" loading="lazy"><span>README_2005.txt</span>
      </button>
      <button class="w98-task-item rc-task-btn" id="tbRecycleBtn" type="button" data-sfx="custom" title="点击最小化 / 还原 回收站">
        <img id="tbRecycleIcon" src="/img/win98/recycle_bin_full_cool-0.png?v=2.3.0" alt="" loading="lazy"><span>回收站</span>
      </button>
      <button class="w98-task-item dos-task-btn" id="tbDosBtn" type="button" data-sfx="custom" title="点击最小化 / 还原 MS-DOS 方式">
        <img src="/img/win98/console_prompt-0.png?v=2.3.0" alt="" loading="lazy"><span>MS-DOS 方式</span>
      </button>
    </div>
    <div class="w98-tray">
      <button class="w98-tray-btn w98-tray-modem" id="trayModem" type="button" title="56K 拨号已连接 (50.6 Kbps)" aria-label="56K 拨号网络状态">
        <img src="/img/win98/network_cool_two_pcs-0.png?v=2.3.0" alt="">
      </button>
      <button class="w98-tray-btn w98-tray-vol" id="trayVol" type="button" data-sfx="custom" title="音量控制：点击切换 WMP 6.4 静音" aria-label="WMP 6.4 音量静音切换">
        <img id="trayVolImg" src="/img/win98/loudspeaker_rays-1.png?v=2.3.0" alt="">
      </button>
      <button class="w98-tray-clk" id="tbClock" type="button" data-sfx="custom" title="点击打开 日期/时间 属性 (TIMEDATE.cpl)" aria-label="打开日期和时间属性">00:00</button>
    </div>
  </div>

  <!-- Authentic Win98 Tray Clock Popup (TIMEDATE.cpl, Bottom-Right Stepped Slide-Up) -->
  <section class="w98-clock-pop" id="w98ClockPop" role="dialog" aria-label="日期/时间 属性">
    <div class="w98-sw-bar">
      <span class="w98-sw-title">
        <img src="/img/win98/time_and_date-0.png?v=2.3.0" alt="">
        <span>日期/时间 属性</span>
      </span>
      <div class="w98-sw-actions">
        <span class="w98-sw-meta">TIMEDATE.cpl</span>
        <button class="w98-btn" id="clkPopClose" type="button" data-sfx="custom" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
    </div>
    <div class="w98-sw-body dt-body">
      <div class="dt-clock-face" aria-hidden="true">
        <canvas id="clkCanvas" width="42" height="42"></canvas>
      </div>
      <div class="dt-info">
        <div class="dt-time" id="dtDigital">00:00:00</div>
        <div class="dt-date" id="dtDateStr">加载日期中...</div>
        <div class="dt-tz">当前时区：(GMT+08:00) 中国标准时间 · 海口</div>
      </div>
    </div>
  </section>

  <!-- Authentic Win98 Minimize/Maximize Stepped Black Bar -->
  <div class="w98-anim-bar" id="w98AnimBar" aria-hidden="true"></div>

  <!-- Optional CRT Scanline Overlay & Win98 Toast & Desktop Context Menu -->
  <div class="w98-crt-overlay" aria-hidden="true"></div>
  <div class="w98-toast" id="w98Toast" role="status" aria-live="polite"></div>
  <div class="w98-ctxmenu" id="w98CtxMenu" role="menu">
    <button class="w98-ctx-item" type="button" data-act="refresh"><span>刷新桌面 (E)</span><span>F5</span></button>
    <div class="w98-ctx-subwrap" id="ctxWpWrap">
      <button class="w98-ctx-item" type="button" id="ctxWpTrigger"><span>更换壁纸 (W)</span><span class="w98-ctx-arrow">▸</span></button>
      <div class="w98-ctx-submenu" id="ctxWpSubmenu" role="menu">
        <button class="w98-ctx-item" type="button" data-wp="default" data-sfx="custom"><span class="w98-wp-chk"></span><span>Windows 98 默认</span></button>
        <div class="w98-ctx-sep"></div>
        <button class="w98-ctx-item" type="button" data-wp="setup" data-sfx="custom"><span class="w98-wp-chk"></span><span>Windows 95</span></button>
        <button class="w98-ctx-item" type="button" data-wp="clouds" data-sfx="custom"><span class="w98-wp-chk"></span><span>Windows 98</span></button>
        <button class="w98-ctx-item" type="button" data-wp="winme" data-sfx="custom"><span class="w98-wp-chk"></span><span>Windows Me</span></button>
        <button class="w98-ctx-item" type="button" data-wp="bliss" data-sfx="custom"><span class="w98-wp-chk"></span><span>Windows XP</span></button>
        <div class="w98-ctx-sep"></div>
        <button class="w98-ctx-item" type="button" data-wp="random" data-sfx="custom"><span class="w98-wp-chk"></span><span>随机换一张</span></button>
      </div>
    </div>
    <button class="w98-ctx-item" type="button" data-act="light" data-sfx="custom"><span>切换开关灯 (T)</span></button>
    <button class="w98-ctx-item" type="button" data-act="crt" data-sfx="custom"><span>CRT 显像管滤镜 (C)</span></button>
    <button class="w98-ctx-item" type="button" data-act="screensaver" data-sfx="custom"><span>星空屏保预览 (S)</span></button>
    <div class="w98-ctx-sep"></div>
    <button class="w98-ctx-item" type="button" data-act="winver" data-sfx="custom"><span>关于本机 winver (A)</span></button>
    <button class="w98-ctx-item" type="button" data-act="bsod" data-sfx="custom"><span>触发蓝屏测试 (B)</span></button>
    <button class="w98-ctx-item" type="button" data-act="reboot" data-sfx="custom"><span>重新启动 (R)...</span></button>
  </div>

  <script async src="//busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js"></script>
  <script src="/js/win98-sfx.js?v=2.3.0"></script>
  <script src="/js/wmp64.js?v=2.3.0"></script>
  <script>window.__W98_HOME_DATA__ = { posts: ${postsJson}, allPosts: ${allPostsJson}, guestbook: { apiBase: 'https://gb.linsovo.com', turnstileSiteKey: '0x4AAAAAAG5F2Hx2SWkbh3sb', maxLen: 100, dailyLimit: 3, stepIntervalMs: 3600 } };</script>
  <script src="/js/win98-home.js?v=2.3.0"></script>
</body>
</html>`;

  hexo.route.set('index.html', html);

  // Authentic Windows 98 Error Dialog 404 Page
  const html404 = `<!DOCTYPE html>
<html lang="zh-CN" data-skin="colorful" data-mode="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>404 找不到文件 — LiNSO ARCHIVE 98</title>
  <link rel="icon" href="/img/favicon.png?v=2.3.0">
  <script>
    (function () {
      try {
        var m = localStorage.getItem('win98-mode');
        if (m !== 'dark' && m !== 'light') {
          var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
          m = mq ? (mq.matches ? 'dark' : 'light') : ((new Date().getHours() >= 7 && new Date().getHours() < 19) ? 'light' : 'dark');
        }
        document.documentElement.setAttribute('data-mode', m);
      } catch (_) {}
    })();
  </script>
  <link rel="stylesheet" href="/fonts/chill-bitmap/result.css" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="/fonts/chill-bitmap/result.css"></noscript>
  <link rel="stylesheet" href="/css/win98-home.css?v=2.3.0">
  <style>
    body{display:flex;align-items:center;justify-content:center;padding:24px;font-family:var(--font-win98);-webkit-font-smoothing:none}
    .e404-win{width:min(94vw,520px);border:2px outset var(--line-hi);background:var(--panel);box-shadow:6px 6px 0 rgba(0,0,0,.48)}
    [data-mode="light"] .e404-win{background:#c0c0c0;border-color:#fff}
    .e404-body{padding:20px 22px 18px}
    .e404-top{display:flex;align-items:flex-start;gap:16px}
    .e404-top img{width:40px;height:40px;image-rendering:pixelated;flex:none;margin-top:2px}
    .e404-code{font-size:22px;font-weight:700;line-height:1.2;color:var(--accent-hi)}
    [data-mode="light"] .e404-code{color:#000080}
    .e404-msg{margin-top:8px;font-size:13px;line-height:1.7;color:var(--text)}
    .e404-path{margin-top:10px;padding:6px 10px;border:2px inset var(--line-hi);background:#141414;font-size:12px;color:#58b4ff;word-break:break-all}
    [data-mode="light"] .e404-path{background:#fff;border-color:#808080;color:#0044cc}
    .e404-foot{margin-top:18px;padding-top:12px;border-top:1px solid var(--line);display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
  </style>
</head>
<body>
  <main class="e404-win">
    <div class="y2k-titlebar">
      <div class="y2k-tb-left">
        <img src="/img/win98/win98-flag-0.png" alt="">
        <span class="y2k-tb-title">C:\\LiNSO_ARCHIVE\\404.exe — 找不到文件</span>
      </div>
      <div class="w98-controls">
        <a class="w98-btn" href="/" title="返回主页" aria-label="返回主页"><svg viewBox="0 0 9 9" fill="#000" aria-hidden="true"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></a>
      </div>
    </div>
    <div class="e404-body">
      <div class="e404-top">
        <img src="/img/win98/msg-error.png" alt="错误">
        <div style="min-width:0;flex:1">
          <div class="e404-code">404 NOT FOUND</div>
          <p class="e404-msg">Windows 找不到你请求的页面。<br>请确认路径拼写正确，或该文件已遗失在十七岁的夏天。</p>
          <div class="e404-path" id="errPath">C:\\LiNSO_ARCHIVE\\...</div>
        </div>
      </div>
      <div class="e404-foot">
        <button class="y2k-btn" id="errBackBtn" type="button">返回上一页 (B)</button>
        <a class="y2k-btn" href="/archives/">查看归档 (A)</a>
        <a class="y2k-btn l-btn-pri" href="/">返回主页 (H)</a>
      </div>
    </div>
  </main>
  <script>
    (function(){
      var el=document.getElementById('errPath');
      if(el){
        var p=location.pathname;
        try{p=decodeURIComponent(p);}catch(_){}
        el.textContent='路径：'+p;
      }
      var backBtn=document.getElementById('errBackBtn');
      if(backBtn){
        backBtn.addEventListener('click',function(){
          if(history.length>1){
            var cur=location.href;
            history.back();
            setTimeout(function(){if(location.href===cur)location.href='/';},250);
          }else{
            location.href='/';
          }
        });
      }
      try{
        var errSfx=new Audio('/audio/win98/error.mp3');
        errSfx.volume=0.85;
        errSfx.play().catch(function(){
          document.addEventListener('pointerdown',function(){errSfx.play().catch(function(){});},{once:true});
        });
      }catch(_){}
    })();
  </script>
</body>
</html>`;

  hexo.route.set('404.html', html404);
});
