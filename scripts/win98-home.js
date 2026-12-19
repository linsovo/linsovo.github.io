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
  <link rel="icon" href="/img/favicon.png?v=2.2.0">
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
  <link rel="stylesheet" href="/css/win98-home.css?v=2.2.0">
  <link rel="stylesheet" href="/css/wmp64.css?v=2.2.0">
</head>
<body>
  <!-- Full-Frame Crisp Retro Desktop Wallpaper Layer (On-Demand) -->
  <div class="w98-wp-layer" id="w98WpLayer" aria-hidden="true"><img id="w98WpImg" alt=""></div>

  <!-- Authentic 1998 AMIBIOS Pixel-Art POST Screen (Reboot & Wake-from-Shutdown) -->
  <div class="w98-bios" id="w98Bios" aria-hidden="true">
    <div class="w98-bios-screen">
      <div class="w98-bios-top">
        <div class="w98-bios-award">
          <img class="w98-bios-award-ico" src="/img/win98/bios-ami.png?v=2.2.0" alt="American Megatrends" width="180" height="48" loading="lazy">
          <div>
            <div class="w98-bios-hi">AMIBIOS (C)1998 American Megatrends, Inc.</div>
            <div>LiNSO-440BX AGPSet BIOS Revision 2.2.0</div>
          </div>
        </div>
        <img class="w98-bios-epa" src="/img/win98/bios-epa.png?v=2.2.0" alt="EPA POLLUTION PREVENTER" width="136" height="84" loading="lazy">
      </div>
      <div class="w98-bios-body" id="w98BiosBody">
        <div class="w98-bios-line w98-bios-hi" data-bios-step="0">AMIBIOS Release 12/05/1998 S — Energy Star Ally</div>
        <div class="w98-bios-gap"></div>
        <div class="w98-bios-line" data-bios-step="1">Intel Pentium(R) III Processor 800MHz (Coppermine)</div>
        <div class="w98-bios-line" data-bios-step="2">Checking NVRAM.. <span class="w98-bios-hi" id="biosMemCount">16384K</span></div>
        <div class="w98-bios-gap"></div>
        <div class="w98-bios-line" data-bios-step="3">American Megatrends Plug and Play BIOS Extension v1.0A</div>
        <div class="w98-bios-line" data-bios-step="3">Copyright (C) 1998, American Megatrends, Inc.</div>
        <div class="w98-bios-gap"></div>
        <div class="w98-bios-line" data-bios-step="4">  Auto-Detecting Pri Master ... IDE Hard Disk : LiNSO_ARCHIVE.exe [2005MB]</div>
        <div class="w98-bios-line" data-bios-step="5">  Auto-Detecting Pri Slave  ... ATAPI CD-ROM  : WMP 6.4 Audio (13 Tracks)</div>
        <div class="w98-bios-line" data-bios-step="6">  Auto-Detecting Sec Master ... PCI Audio/VGA : Voodoo3 3000 / SB Live! 5.1</div>
        <div class="w98-bios-line" data-bios-step="6">  Auto-Detecting Sec Slave  ... Not Detected</div>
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
        <img src="/img/favicon-16.png?v=2.2.0" alt="">
        <span class="y2k-tb-title">LiNSO_ARCHIVE.exe</span>
        <span class="y2k-tb-status">— 泠潇更(mō)新(yú)中…… 梦想是睡到自然醒(。-ω-)zzz</span>
      </div>
      <div style="display:flex;align-items:center;gap:4px;flex:none">
        <div class="tb-switches" aria-label="切换显示模式">
          <button class="tb-sw" id="modeToggleBtn" type="button" title="切换开关灯模式">(つω⊂) 开灯</button>
        </div>
        <div class="w98-controls">
          <button class="w98-btn" id="mainMinBtn" type="button" title="最小化到任务栏">
            <svg viewBox="0 0 9 9" fill="#000"><rect x="1" y="7" width="6" height="2"/></svg>
          </button>
          <button class="w98-btn" id="mainMaxBtn" type="button" title="最大化 / 还原">
            <svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg>
          </button>
          <button class="w98-btn" id="mainCloseBtn" type="button" title="关闭窗口">
            <svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Classic Win98 Menu Bar (In-Page Section Jump + About + Reboot) -->
    <nav class="w98-menubar" aria-label="窗口菜单">
      <a href="#postsBlock">文档(<u>A</u>)</a>
      <a href="#skillsBlock">技能(<u>K</u>)</a>
      <a href="#devicesBlock">设备(<u>D</u>)</a>
      <a href="#friendsBlock">友链(<u>L</u>)</a>
      <a href="javascript:void(0)" id="menuWinverBtn">关于(<u>H</u>)</a>
      <a href="javascript:void(0)" id="menuRebootBtn">重启(<u>R</u>)</a>
    </nav>

    <!-- Scheme A: Win98 Icon Toolbar (Site Pages + Categories + Tags + Search) -->
    <div class="w98-toolbar" role="toolbar" aria-label="快捷工具栏">
      <a class="w98-tbtn w98-tbtn-hi" href="/about/">
        <img src="/img/win98/users-2.png?v=2.2.0" alt=""><span>关于我 · 正经简介</span>
      </a>
      <a class="w98-tbtn w98-tbtn-hi" href="/posts/kai-zhang/">
        <img src="/img/win98/write_wordpad-0.png?v=2.2.0" alt=""><span>开篇自述 · 碎碎念</span>
      </a>
      <span class="w98-tsep" aria-hidden="true"></span>
      <a class="w98-tbtn" href="/archives/">
        <img src="/img/win98/directory_open_file_mydocs-4.png?v=2.2.0" alt=""><span>全部文章 (${posts.length})</span>
      </a>
      <a class="w98-tbtn" href="/categories/">
        <img src="/img/win98/book.png" alt=""><span>分类</span>
      </a>
      <a class="w98-tbtn" href="/tags/">
        <img src="/img/win98/badge.png" alt=""><span>标签</span>
      </a>
      <span class="w98-tsep" aria-hidden="true"></span>
      <button class="w98-tbtn" id="openSearchBtn" type="button" title="站内搜索 (Ctrl+K)">
        <img src="/img/win98/search.png?v=2.2.0" alt=""><span>搜索</span>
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
            <button class="qq08-nudge" id="qqNudgeBtn" type="button" title="给 2005 年的泠潇发送一个窗口抖动！" aria-label="发送窗口抖动"><img src="/img/qq/nudge.png?v=2.2.0" alt=""></button>
            <span class="qq08-online" id="qqStatusToggle" title="点击切换 QQ 在线状态"><img class="qq08-st-ico" id="qqStatusDot" src="/img/qq/st-online.png?v=2.2.0" alt=""><span id="qqStatusTxt">在线</span></span>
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
                <img src="/img/qq/lvl-crown.png?v=2.2.0" alt="皇冠" width="14" height="14">
                <img src="/img/qq/lvl-moon.png?v=2.2.0" alt="月亮" width="14" height="14">
                <img src="/img/qq/lvl-moon.png?v=2.2.0" alt="月亮" width="14" height="14">
                <img src="/img/qq/lvl-star.png?v=2.2.0" alt="星星" width="14" height="14">
                <img src="/img/qq/lvl-star.png?v=2.2.0" alt="星星" width="14" height="14">
                <img src="/img/qq/lvl-star.png?v=2.2.0" alt="星星" width="14" height="14">
              </span>
            </div>
            <p class="qq08-sign">被困在十七岁的夏天永远长不大的某人，<br>爱好是数码、音乐和写作</p>
            <div class="qq08-hint">◂ 悬停查看详细资料</div>
          </div>
        </div>
        <div class="qq08-drawer">
          <div class="qq08-drawer-hd">详细资料</div>
          <div class="qq08-drawer-grid">
            <div class="qq08-field"><img src="/img/win98/users-2.png?v=2.2.0" alt=""><b>性别</b>男</div>
            <div class="qq08-field"><img src="/img/win98/clock.png" alt=""><b>时区</b>UTC+8</div>
            <div class="qq08-field"><img src="/img/win98/world.png" alt=""><b>所在地</b>海南海口</div>
            <div class="qq08-field"><img src="/img/win98/badge.png" alt=""><b>MBTI</b>ENFP-T</div>
            <div class="qq08-field"><img src="/img/win98/book.png" alt=""><b>学校</b>海南大学 · 传播学（在读）</div>
          </div>
        </div>
        <div class="qq08-foot">
          <a href="mailto:linsovo@qq.com"><img src="/img/win98/mail-w98.png" alt=""><span>邮箱</span></a>
          <a href="https://github.com/linsovo" target="_blank" rel="noopener"><img src="/img/win98/console_prompt-0.png?v=2.2.0" alt=""><span>GitHub</span></a>
          <a href="https://space.bilibili.com/114187952" target="_blank" rel="noopener"><img src="/img/win98/tvx_128-2.png?v=2.2.0" alt=""><span>B站 · 程泠潇Lab</span></a>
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
              <img src="/img/win98/directory_open_file_mydocs-4.png?v=2.2.0" alt="">
              <span>我的文档</span>
            </span>
            <div class="w98-sw-actions">
              <button class="w98-sw-link" id="randomPostBtn" type="button" title="手气不错：随机打开一篇文章"><img src="/img/win98/web_file_set-0.png?v=2.2.0" alt=""><span>随机一篇</span></button>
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
                  <div class="sk-item" data-tip="PowerPoint · 80%" data-pct="80"><div class="sk-ico"><img src="/img/win98/ppt-1994.png?v=2.2.0" alt="PowerPoint"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="Photoshop · 60%" data-pct="60"><div class="sk-ico"><img src="/img/win98/ps-7.png?v=2.2.0" alt="Photoshop"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="FL Studio · 30%" data-pct="30"><div class="sk-ico"><img src="/img/win98/fl-studio.png" alt="FL Studio"></div><div class="sk-bar-10"></div></div>
                </div>
              </div>
              <div class="sk-row">
                <span class="sk-lbl">计算机</span>
                <div class="sk-grid">
                  <div class="sk-item" data-tip="Scratch · 90%" data-pct="90"><div class="sk-ico"><img src="/img/win98/scratch-cat.png" alt="Scratch"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="Windows · 75%" data-pct="75"><div class="sk-ico"><img src="/img/win98/win98-flag.png" alt="Windows"></div><div class="sk-bar-10"></div></div>
                  <div class="sk-item" data-tip="macOS · 75%" data-pct="75"><div class="sk-ico"><img src="/img/win98/finder-os8.png?v=2.2.0" alt="Mac OS"></div><div class="sk-bar-10"></div></div>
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

        <!-- Sub-Window: Date/Time Properties (Live Analog + Digital Clock) -->
        <section class="w98-subwin" id="clockBlock">
          <div class="w98-sw-bar">
            <span class="w98-sw-title">
              <img src="/img/win98/time_and_date-0.png?v=2.2.0" alt="">
              <span>日期/时间 属性</span>
            </span>
            <span class="w98-sw-meta">TIMEDATE.cpl</span>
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
              <img src="/img/win98/computer_explorer_cool-0.png?v=2.2.0" alt="">
              <span class="dm-root-name">LiNSO-Workstation</span>
            </div>
            <ul class="dm-tree" id="dmTree">
              <li class="dm-node">
                <div class="dm-row">
                  <button class="dm-box" type="button" title="展开/折叠">-</button>
                  <div class="dm-item">
                    <img src="/img/win98/computer_2_cool-0.png?v=2.2.0" alt="计算机">
                    <span class="y2k-dev-model">BEVERLY ITX 主机</span>
                    <span class="y2k-dev-role">计算机</span>
                  </div>
                </div>
                <ul class="dm-sub">
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/chip_ramdrive-5.png?v=2.2.0" alt="处理器">
                      <span class="dm-leaf-name">AMD Ryzen 7 5700X</span>
                    </div>
                  </li>
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/expansion_board_modem-1.png?v=2.2.0" alt="显示适配器">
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
                      <img src="/img/win98/chip_ramdrive-5.png?v=2.2.0" alt="处理器">
                      <span class="dm-leaf-name">Intel Core i5-1135G7</span>
                    </div>
                  </li>
                  <li class="dm-leaf">
                    <div class="dm-leaf-item">
                      <img src="/img/win98/expansion_board_modem-1.png?v=2.2.0" alt="显示适配器">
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
                      <img src="/img/win98/device_rhombic_chip.png?v=2.2.0" alt="SoC">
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
                      <img src="/img/win98/device_rhombic_chip.png?v=2.2.0" alt="SoC">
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
                      <img src="/img/win98/camera_2-1.png?v=2.2.0" alt="镜头">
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
                      <img src="/img/win98/microphone-1.png?v=2.2.0" alt="麦克风">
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
              <img src="/img/win98/network-neighborhood.png?v=2.2.0" alt="">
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
              <span>千禧徽章墙</span>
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
        <span class="y2k-sb-cell" id="sbWinverTrigger" style="cursor:var(--cur-hand)" title="彩蛋：点击查看 winver">cout &lt;&lt; "Hello World!" &lt;&lt; endl; Commit?(Y/N) y_</span>
        <span class="y2k-sb-cell">© 2026 泠潇</span>
      </div>
    </footer>
  </div>

  <!-- Retro Win98 Article Preview Modal -->
  <div class="modal-bg" id="pModal">
    <div class="modal-box">
      <div class="y2k-titlebar">
        <span class="y2k-tb-title" id="mWinTitle">ARTICLE_PREVIEW.txt</span>
        <button class="w98-btn" id="mCloseTop" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body">
        <div class="modal-meta"><span id="mCat"></span><span id="mDate"></span></div>
        <h3 class="modal-title" id="mTitle"></h3>
        <p class="modal-desc" id="mDesc"></p>
        <div class="modal-foot">
          <button class="y2k-btn" id="mClose" type="button">关闭</button>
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
          <img src="/img/win98/search.png?v=2.2.0" alt="" loading="lazy">
          <span class="y2k-tb-title">查找：所有文件 — FIND.exe</span>
        </div>
        <button class="w98-btn" id="sCloseTop" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body s-modal-body">
        <div class="s-tip">……很不高兴为您服务^^</div>
        <div class="s-input-row">
          <input class="s-input" id="sInput" type="search" placeholder="输入关键词查找文章……很不高兴为您服务^^" autocomplete="off">
          <button class="y2k-btn" id="sClear" type="button">清空</button>
        </div>
        <div class="s-results" id="sResults">
          <div class="s-empty">输入任意关键词即可检索全站文章与正文内容。</div>
        </div>
        <div class="s-foot">
          <span id="sCount">就绪 · 共索引 ${posts.length} 篇文章</span>
          <button class="y2k-btn" id="sClose" type="button">关闭 (ESC)</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Retro Win98 Add Friend Link Wizard Modal -->
  <div class="modal-bg" id="lModal">
    <div class="modal-box l-modal-box">
      <div class="y2k-titlebar">
        <div class="y2k-tb-left">
          <img src="/img/win98/network-neighborhood.png?v=2.2.0" alt="" loading="lazy">
          <span class="y2k-tb-title">网上邻居向导 — 申请交换友链</span>
        </div>
        <button class="w98-btn" id="lCloseTop" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body l-modal-body">
        <div class="l-sec-hd">第一步：本站友链信息（点击即可复制）</div>
        <div class="l-my-info">
          <div class="l-row"><b>站名</b><span>LiNSO ARCHIVE 98</span><button class="y2k-btn l-cp" type="button" data-copy="LiNSO ARCHIVE 98">复制</button></div>
          <div class="l-row"><b>网址</b><span>https://linsovo.com</span><button class="y2k-btn l-cp" type="button" data-copy="https://linsovo.com">复制</button></div>
          <div class="l-row"><b>头像</b><span>https://linsovo.com/img/favicon.png</span><button class="y2k-btn l-cp" type="button" data-copy="https://linsovo.com/img/favicon.png">复制</button></div>
          <div class="l-row"><b>简介</b><span>请不要害怕让我们相遇的这个世界</span><button class="y2k-btn l-cp" type="button" data-copy="请不要害怕让我们相遇的这个世界">复制</button></div>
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
            <button class="y2k-btn" id="lCopyTpl" type="button">复制申请文本</button>
            <button class="y2k-btn l-btn-pri" id="lSendMail" type="button">发送邮件申请 &gt;&gt;</button>
          </div>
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
        <button class="w98-btn" id="welCloseTop" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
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
            <img src="/img/win98/users-2.png?v=2.2.0" alt="" loading="lazy"><span>认识本站与作者</span>
          </button>
          <button class="wel-item" type="button" data-wel="friends">
            <img src="/img/win98/network-neighborhood.png?v=2.2.0" alt="" loading="lazy"><span>连接到网上邻居</span>
          </button>
          <button class="wel-item" type="button" data-wel="discover">
            <img src="/img/win98/win98-flag-0.png" alt="" loading="lazy"><span>探索 98 主题彩蛋</span>
          </button>
          <button class="wel-item" type="button" data-wel="music">
            <img src="/img/win98/wmp64-icon.png?v=2.2.0" alt="" loading="lazy"><span>开启千禧音乐电台</span>
          </button>
        </aside>
        <div class="wel-stage">
          <h3 class="wel-stage-title" id="welStageTitle">欢迎使用 LiNSO ARCHIVE 98</h3>
          <p class="wel-stage-desc" id="welStageDesc">欢迎来到泠潇的千禧复古电子档案室！这里收录了数码冷饭测评、硬件折腾记录与碎碎念，外覆 Windows 98 SE × QQ 2005 原味外壳。<br><br>将鼠标移到左侧「目录」各项上查看说明，点击即可直达对应功能。</p>
          <div class="wel-stage-hint" id="welStageHint">提示：请不要害怕让我们相遇的这个世界 ^^</div>
          <img class="wel-watermark" id="welStageWatermark" src="/img/favicon.png?v=2.2.0" alt="" aria-hidden="true" loading="lazy">
        </div>
      </div>
      <div class="wel-foot">
        <span class="wel-foot-tip">可随时从开始菜单或桌面重新打开</span>
        <button class="y2k-btn wel-close-btn" id="welCloseBtn" type="button">关闭(<u>C</u>)</button>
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
        <button class="w98-btn" id="wvCloseTop" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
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
            <button class="y2k-btn" id="wvCleanMem" type="button">清理内存</button>
            <button class="y2k-btn" id="wvBsodBtn" type="button">蓝屏测试</button>
          </div>
          <button class="y2k-btn l-btn-pri wv-ok" id="wvOk" type="button">确定</button>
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
        <button class="w98-btn" id="qCloseTop" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
      <div class="modal-body" style="padding:18px 20px">
        <div style="display:flex;align-items:center;gap:14px">
          <img src="/img/win98/win98-flag.png" alt="" loading="lazy" style="width:36px;height:36px;image-rendering:pixelated;flex:none">
          <div style="font-family:var(--font-win98);font-size:13px;line-height:1.65">无法关闭 LiNSO ARCHIVE：<br>你确定要离开 2005 年吗？</div>
        </div>
        <div style="margin-top:16px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap">
          <button class="y2k-btn" id="qRebootFromClose" type="button">重新启动</button>
          <button class="y2k-btn" id="qFakeShutdown" type="button">假装关机</button>
          <button class="y2k-btn l-btn-pri" id="qStay" type="button">再逛一会</button>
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
        <button class="w98-btn" id="rbCloseTop" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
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
          <button class="y2k-btn" id="rbCancel" type="button">取消</button>
          <button class="y2k-btn l-btn-pri" id="rbConfirm" type="button">确定重启</button>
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
      <img src="/img/favicon.png?v=2.2.0" alt="" loading="lazy"><span>LiNSO_ARCHIVE.exe</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="computer" title="双击查看系统属性">
      <img src="/img/win98/computer_explorer_cool-0.png?v=2.2.0" alt="" loading="lazy"><span>我的电脑</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="network" title="双击打开网上邻居向导">
      <img src="/img/win98/network-neighborhood.png?v=2.2.0" alt="" loading="lazy"><span>网上邻居</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="recycle" title="双击打开回收站">
      <img id="dIconRecycleImg" src="/img/win98/recycle_bin_full_cool-0.png?v=2.2.0" alt="" loading="lazy"><span>回收站</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="welcome" title="双击打开欢迎向导">
      <img src="/img/win98/tip.png?v=2.2.0" alt="" loading="lazy"><span>欢迎向导</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="wmp" title="双击播放 / 暂停音乐">
      <img src="/img/win98/wmp64-icon.png?v=2.2.0" alt="" loading="lazy"><span>WMP 6.4</span>
    </button>
    <button class="w98-dicon" type="button" data-dicon="readme" title="双击打开记事本">
      <img src="/img/win98/notepad_file-0.png?v=2.2.0" alt="" loading="lazy"><span>README_2005.txt</span>
    </button>
  </div>

  <!-- Authentic Win98 Start Menu (Shown from Taskbar Start Button) -->
  <div class="w98-startmenu" id="w98StartMenu" role="menu" aria-label="Windows 98 开始菜单">
    <div class="w98-sm-side"><span>LiNSO<b>98</b></span></div>
    <div class="w98-sm-list">
      <button class="w98-sm-item" type="button" data-sm="toggle"><img src="/img/favicon.png?v=2.2.0" alt="" loading="lazy"><span id="smToggleLbl">最小化 LiNSO_ARCHIVE.exe</span></button>
      <div class="w98-sm-sep"></div>
      <a class="w98-sm-item" href="/archives/"><img src="/img/win98/directory_open_file_mydocs-4.png?v=2.2.0" alt="" loading="lazy"><span>文档(<u>D</u>) · 全部归档</span></a>
      <a class="w98-sm-item" href="/about/"><img src="/img/win98/users-2.png?v=2.2.0" alt="" loading="lazy"><span>关于我 · 正经简介</span></a>
      <a class="w98-sm-item" href="/posts/kai-zhang/"><img src="/img/win98/write_wordpad-0.png?v=2.2.0" alt="" loading="lazy"><span>开篇自述 · 碎碎念</span></a>
      <button class="w98-sm-item" type="button" data-sm="search"><img src="/img/win98/search.png?v=2.2.0" alt="" loading="lazy"><span>查找(<u>F</u>) · 站内搜索</span></button>
      <button class="w98-sm-item" type="button" data-sm="welcome"><img src="/img/win98/tip.png?v=2.2.0" alt="" loading="lazy"><span>欢迎使用(<u>W</u>) · welcome</span></button>
      <button class="w98-sm-item" type="button" data-sm="dos"><img src="/img/win98/console_prompt-0.png?v=2.2.0" alt="" loading="lazy"><span>MS-DOS 方式(<u>C</u>) · cmd</span></button>
      <button class="w98-sm-item" type="button" data-sm="screensaver"><img src="/img/win98/display_properties-0.png?v=2.2.0" alt="" loading="lazy"><span>星空屏保(<u>S</u>) · starfield</span></button>
      <button class="w98-sm-item" type="button" data-sm="winver"><img src="/img/win98/msinfo32-0.png?v=2.2.0" alt="" loading="lazy"><span>关于本机(<u>H</u>) · winver</span></button>
      <a class="w98-sm-item" href="/404.html"><img src="/img/win98/console_prompt-0.png?v=2.2.0" alt="" loading="lazy"><span>未知扇区(<u>4</u>) · 404.exe</span></a>
      <div class="w98-sm-sep"></div>
      <button class="w98-sm-item" type="button" data-sm="light"><img src="/img/win98/standby_monitor_moon_cool-0.png?v=2.2.0" alt="" loading="lazy"><span>切换开关灯(<u>T</u>)</span></button>
      <button class="w98-sm-item" type="button" data-sm="reboot"><img src="/img/win98/restart_monitor_cool-0.png?v=2.2.0" alt="" loading="lazy"><span>重新启动(<u>R</u>)...</span></button>
      <button class="w98-sm-item" type="button" data-sm="shutdown"><img src="/img/win98/shut_down_cool-0.png?v=2.2.0" alt="" loading="lazy"><span>关闭系统(<u>U</u>)...</span></button>
    </div>
  </div>

  <!-- Authentic Windows 98 Notepad (NOTEPAD.EXE, Floating Read-Only Window) -->
  <div class="w98-notepad" id="w98Notepad" role="region" aria-label="README_2005.txt - 记事本">
    <div class="y2k-titlebar w98-np-bar" id="npTitlebar">
      <div class="y2k-tb-left">
        <img src="/img/win98/notepad_file-0.png?v=2.2.0" alt="" loading="lazy">
        <span class="y2k-tb-title">README_2005.txt - 记事本</span>
      </div>
      <div class="w98-controls">
        <button class="w98-btn" id="npMinBtn" type="button" title="最小化到任务栏"><svg viewBox="0 0 9 9" fill="#000"><rect x="1" y="7" width="6" height="2"/></svg></button>
        <button class="w98-btn" id="npMaxBtn" type="button" title="最大化 / 还原"><svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg></button>
        <button class="w98-btn" id="npCloseBtn" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
    </div>
    <div class="w98-np-menubar" role="menubar" aria-label="记事本菜单">
      <button class="w98-np-mitem" type="button" data-np-menu="file">文件(<u>F</u>)</button>
      <button class="w98-np-mitem" type="button" data-np-menu="edit">编辑(<u>E</u>)</button>
      <button class="w98-np-mitem" type="button" data-np-menu="search">搜索(<u>S</u>)</button>
      <button class="w98-np-mitem" type="button" data-np-menu="help">帮助(<u>H</u>)</button>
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
        <img id="rcTitleIcon" src="/img/win98/recycle_bin_full_cool-0.png?v=2.2.0" alt="" loading="lazy">
        <span class="y2k-tb-title">回收站</span>
      </div>
      <div class="w98-controls">
        <button class="w98-btn" id="rcMinBtn" type="button" title="最小化到任务栏"><svg viewBox="0 0 9 9" fill="#000"><rect x="1" y="7" width="6" height="2"/></svg></button>
        <button class="w98-btn" id="rcMaxBtn" type="button" title="最大化 / 还原"><svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg></button>
        <button class="w98-btn" id="rcCloseBtn" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
      </div>
    </div>
    <div class="w98-rc-toolbar">
      <button class="w98-rc-btn" id="rcEmptyBtn" type="button">清空回收站</button>
      <button class="w98-rc-btn" id="rcRestoreBtn" type="button">恢复默认文件</button>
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
        <img src="/img/win98/console_prompt-0.png?v=2.2.0" alt="" loading="lazy">
        <span class="y2k-tb-title">MS-DOS 方式 — COMMAND.COM</span>
      </div>
      <div class="w98-controls">
        <button class="w98-btn" id="dosMinBtn" type="button" title="最小化到任务栏"><svg viewBox="0 0 9 9" fill="#000"><rect x="1" y="7" width="6" height="2"/></svg></button>
        <button class="w98-btn" id="dosMaxBtn" type="button" title="最大化 / 还原"><svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg></button>
        <button class="w98-btn" id="dosCloseBtn" type="button" title="关闭"><svg viewBox="0 0 9 9" fill="#000"><path d="M1 1h1v1h1v1h1v1h1V3h1V2h1V1h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H4v1H3v1H2v1H1V7h1V6h1V5h1V4H3V3H2V2H1V1z"/></svg></button>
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
      <button class="w98-start-btn" id="tbStartBtn" type="button" title="打开 Windows 98 开始菜单">
        <img src="/img/win98/win98-flag-0.png" alt=""><span>开始</span>
      </button>
      <button class="w98-task-item active" id="tbRestoreBtn" type="button" title="点击最小化 / 还原 LiNSO_ARCHIVE.exe">
        <img src="/img/favicon-16.png?v=2.2.0" alt=""><span>LiNSO_ARCHIVE.exe</span>
      </button>
      <button class="w98-task-item np-task-btn" id="tbNotepadBtn" type="button" title="点击最小化 / 还原 README_2005.txt">
        <img src="/img/win98/notepad_file-0.png?v=2.2.0" alt="" loading="lazy"><span>README_2005.txt</span>
      </button>
      <button class="w98-task-item rc-task-btn" id="tbRecycleBtn" type="button" title="点击最小化 / 还原 回收站">
        <img id="tbRecycleIcon" src="/img/win98/recycle_bin_full_cool-0.png?v=2.2.0" alt="" loading="lazy"><span>回收站</span>
      </button>
      <button class="w98-task-item dos-task-btn" id="tbDosBtn" type="button" title="点击最小化 / 还原 MS-DOS 方式">
        <img src="/img/win98/console_prompt-0.png?v=2.2.0" alt="" loading="lazy"><span>MS-DOS 方式</span>
      </button>
    </div>
    <div class="w98-tray">
      <button class="w98-tray-btn w98-tray-modem" id="trayModem" type="button" title="56K 拨号已连接 (50.6 Kbps)" aria-label="56K 拨号网络状态">
        <img src="/img/win98/network_cool_two_pcs-0.png?v=2.2.0" alt="">
      </button>
      <button class="w98-tray-btn w98-tray-vol" id="trayVol" type="button" title="音量控制：点击切换 WMP 6.4 静音" aria-label="WMP 6.4 音量静音切换">
        <img id="trayVolImg" src="/img/win98/loudspeaker_rays-1.png?v=2.2.0" alt="">
      </button>
      <span class="w98-tray-clk" id="tbClock">00:00</span>
    </div>
  </div>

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
        <button class="w98-ctx-item" type="button" data-wp="default"><span class="w98-wp-chk"></span><span>Windows 98 默认</span></button>
        <div class="w98-ctx-sep"></div>
        <button class="w98-ctx-item" type="button" data-wp="setup"><span class="w98-wp-chk"></span><span>Windows 95</span></button>
        <button class="w98-ctx-item" type="button" data-wp="clouds"><span class="w98-wp-chk"></span><span>Windows 98</span></button>
        <button class="w98-ctx-item" type="button" data-wp="winme"><span class="w98-wp-chk"></span><span>Windows Me</span></button>
        <button class="w98-ctx-item" type="button" data-wp="bliss"><span class="w98-wp-chk"></span><span>Windows XP</span></button>
        <div class="w98-ctx-sep"></div>
        <button class="w98-ctx-item" type="button" data-wp="random"><span class="w98-wp-chk"></span><span>随机换一张</span></button>
      </div>
    </div>
    <button class="w98-ctx-item" type="button" data-act="light"><span>切换开关灯 (T)</span></button>
    <button class="w98-ctx-item" type="button" data-act="crt"><span>CRT 显像管滤镜 (C)</span></button>
    <button class="w98-ctx-item" type="button" data-act="screensaver"><span>星空屏保预览 (S)</span></button>
    <div class="w98-ctx-sep"></div>
    <button class="w98-ctx-item" type="button" data-act="winver"><span>关于本机 winver (A)</span></button>
    <button class="w98-ctx-item" type="button" data-act="bsod"><span>触发蓝屏测试 (B)</span></button>
    <button class="w98-ctx-item" type="button" data-act="reboot"><span>重新启动 (R)...</span></button>
  </div>

  <script async src="//busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js"></script>
  <script src="/js/win98-sfx.js?v=2.2.0"></script>
  <script src="/js/wmp64.js?v=2.2.0"></script>
  <script>
    (function () {
      const root = document.documentElement;
      const modeBtn = document.getElementById('modeToggleBtn');
      root.setAttribute('data-skin', 'colorful');
      const mqDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
      const getAutoMode = () => {
        if (mqDark) return mqDark.matches ? 'dark' : 'light';
        const hr = new Date().getHours();
        return (hr >= 7 && hr < 19) ? 'light' : 'dark';
      };
      function setMode(m, manual) {
        root.setAttribute('data-mode', m);
        modeBtn.textContent = m === 'dark' ? '(つω⊂) 开灯' : '(-ω-) 关灯';
        try {
          if (manual) localStorage.setItem('win98-mode', m);
          localStorage.setItem('theme', JSON.stringify({ value: m, expiry: Date.now() + 86400000 * 365 }));
        } catch (_) {}
      }
      const toggleMode = () => setMode(root.getAttribute('data-mode') === 'dark' ? 'light' : 'dark', true);
      modeBtn.addEventListener('click', toggleMode);
      try {
        const manualMode = localStorage.getItem('win98-mode');
        if (manualMode === 'dark' || manualMode === 'light') {
          setMode(manualMode, false);
        } else {
          setMode(getAutoMode(), false);
        }
      } catch (_) {
        setMode(getAutoMode(), false);
      }
      if (mqDark) {
        const onSysTheme = (e) => {
          try { if (localStorage.getItem('win98-mode')) return; } catch (_) {}
          setMode(e.matches ? 'dark' : 'light', false);
        };
        if (mqDark.addEventListener) mqDark.addEventListener('change', onSysTheme);
        else if (mqDark.addListener) mqDark.addListener(onSysTheme);
      }

      // Authentic 1998 Award Modular BIOS POST Screen + Win98 Login Splash
      const biosEl = document.getElementById('w98Bios');
      const biosMemEl = document.getElementById('biosMemCount');
      const bootEl = document.getElementById('w98Boot');
      const bootFill = document.getElementById('bootBarFill');
      const bootStatus = document.getElementById('bootStatus');

      function runBiosPost(onComplete) {
        if (!biosEl) { if (onComplete) onComplete(); return; }
        const lines = biosEl.querySelectorAll('.w98-bios-line');
        lines.forEach((el) => el.classList.remove('vis'));
        if (biosMemEl) biosMemEl.textContent = '16384K';
        biosEl.classList.add('show');
        if (window.Win98SFX && window.Win98SFX.beep) window.Win98SFX.beep();

        const timers = [];
        let finished = false;
        const finishBios = (e) => {
          if (e) { e.preventDefault(); e.stopPropagation(); }
          if (finished) return;
          finished = true;
          timers.forEach((t) => clearTimeout(t));
          biosEl.removeEventListener('click', finishBios);
          document.removeEventListener('keydown', finishBios, true);
          biosEl.classList.remove('show');
          if (onComplete) onComplete();
        };

        const showStep = (idx) => {
          biosEl.querySelectorAll('[data-bios-step="' + idx + '"]').forEach((el) => el.classList.add('vis'));
        };
        timers.push(setTimeout(() => showStep(0), 60));
        timers.push(setTimeout(() => showStep(1), 220));
        timers.push(setTimeout(() => { showStep(2); if (biosMemEl) biosMemEl.textContent = '16384K'; }, 360));
        timers.push(setTimeout(() => { if (biosMemEl) biosMemEl.textContent = '32768K'; }, 520));
        timers.push(setTimeout(() => { if (biosMemEl) biosMemEl.textContent = '49152K'; }, 680));
        timers.push(setTimeout(() => { if (biosMemEl) biosMemEl.textContent = '65536K OK'; }, 840));
        timers.push(setTimeout(() => showStep(3), 1040));
        timers.push(setTimeout(() => showStep(4), 1260));
        timers.push(setTimeout(() => showStep(5), 1480));
        timers.push(setTimeout(() => showStep(6), 1720));
        timers.push(setTimeout(() => showStep(7), 1980));
        timers.push(setTimeout(() => finishBios(), 2550));

        timers.push(setTimeout(() => {
          if (finished) return;
          biosEl.addEventListener('click', finishBios);
          document.addEventListener('keydown', finishBios, true);
        }, 120));
      }

      function runBootSplash(forceShow, withHdd) {
        if (!bootEl || !bootFill) return;
        if (!forceShow) {
          let alreadyBooted = false;
          try { alreadyBooted = sessionStorage.getItem('w98-booted') === '1'; } catch (_) {}
          if (alreadyBooted) {
            bootEl.style.display = 'none';
            return;
          }
        }
        document.body.classList.add('w98-boot-pending');
        bootFill.style.width = '0px';
        if (bootStatus) bootStatus.textContent = '正在加载个人桌面与 2005 时代组件';
        bootEl.style.display = '';
        bootEl.classList.remove('boot-hiding');
        bootEl.classList.add('show');
        if (withHdd && window.Win98SFX && window.Win98SFX.hddStart) {
          window.Win98SFX.hddStart();
        }
        let bootStepTimer = null;
        let done = false;
        const stopPointer = (e) => { e.preventDefault(); e.stopPropagation(); };
        const finishBoot = (e) => {
          if (e) { e.preventDefault(); e.stopPropagation(); }
          if (done) return;
          done = true;
          if (bootStepTimer) { clearTimeout(bootStepTimer); bootStepTimer = null; }
          if (window.Win98SFX && window.Win98SFX.hddStop) window.Win98SFX.hddStop();
          bootEl.removeEventListener('pointerdown', stopPointer, true);
          bootEl.removeEventListener('click', finishBoot);
          document.removeEventListener('keydown', finishBoot);
          try { sessionStorage.setItem('w98-booted', '1'); } catch (_) {}
          if (window.Win98SFX) window.Win98SFX.tryPlayLogonOnce();
          bootEl.classList.add('boot-hiding');
          setTimeout(() => {
            bootEl.style.display = 'none';
            bootEl.classList.remove('boot-hiding');
            bootEl.classList.remove('show');
          }, 90);
          document.body.classList.remove('w98-boot-pending');
          document.body.classList.add('w98-desktop-reveal');
          setTimeout(() => { document.body.classList.remove('w98-desktop-reveal'); }, 2150);
        };
        bootEl.addEventListener('pointerdown', stopPointer, true);
        bootEl.addEventListener('click', finishBoot);
        document.addEventListener('keydown', finishBoot);
        // Authentic Win98 discrete block-by-block progress bar (15px per block, zero smooth slide)
        const bootBarWrap = bootFill.parentElement;
        const maxW = Math.max(150, (bootBarWrap ? bootBarWrap.clientWidth : 390) - 8);
        const totalBlocks = Math.max(10, Math.floor((maxW + 3) / 15));
        let curBlock = 0;
        const stepBootBar = () => {
          if (done) return;
          curBlock = Math.min(totalBlocks, curBlock + 1);
          bootFill.style.width = (curBlock >= totalBlocks ? maxW : curBlock * 15 - 3) + 'px';
          const ratio = curBlock / totalBlocks;
          if (bootStatus) {
            if (ratio >= 0.72) bootStatus.textContent = '欢迎回来，正在打开桌面...';
            else if (ratio >= 0.36) bootStatus.textContent = '正在初始化设备管理器与 QQ 2005 个人资料...';
          }
          if (curBlock >= totalBlocks) {
            bootStepTimer = setTimeout(finishBoot, 220);
            return;
          }
          // Slight authentic Win98 disk-read stutter rhythm (fast ticks with occasional brief pause)
          const baseMs = Math.round((withHdd ? 3550 : 2550) / totalBlocks);
          const jitter = (curBlock % 7 === 0) ? baseMs * 2.1 : (curBlock % 4 === 0 ? baseMs * 0.55 : baseMs);
          bootStepTimer = setTimeout(stepBootBar, Math.max(45, Math.round(jitter)));
        };
        bootStepTimer = setTimeout(stepBootBar, 90);
      }

      let needBiosBoot = false;
      try {
        needBiosBoot = sessionStorage.getItem('w98-bios-boot') === '1';
        if (needBiosBoot) sessionStorage.removeItem('w98-bios-boot');
      } catch (_) {}
      if (needBiosBoot) {
        document.body.classList.add('w98-boot-pending');
        if (bootEl) bootEl.style.display = 'none';
        runBiosPost(() => runBootSplash(true, true));
      } else {
        runBootSplash(false, false);
      }

      // Site uptime counter (since 2026-11-22)
      const daysEl = document.getElementById('siteRunDays');
      if (daysEl) {
        const diff = Math.max(1, Math.floor((Date.now() - Date.parse('2026-11-22T00:00:00+08:00')) / 86400000));
        daysEl.textContent = String(diff).padStart(4, '0');
      }

      // Solid continuous Win98 progress bars (exact percentages)
      document.querySelectorAll('.sk-item[data-pct]').forEach((el) => {
        const pct = Math.max(0, Math.min(100, Number(el.dataset.pct)));
        const bar = el.querySelector('.sk-bar-10');
        const fill = document.createElement('i');
        fill.className = 'on';
        fill.style.width = pct + '%';
        bar.appendChild(fill);
      });

      // Interactive Win98 Device Manager 2-Level Tree
      const dmRoot = document.getElementById('dmRootToggle');
      const dmTree = document.getElementById('dmTree');
      if (dmRoot && dmTree) {
        const clearDmSel = () => dmTree.querySelectorAll('.dm-selected').forEach((el) => el.classList.remove('dm-selected'));
        dmRoot.addEventListener('click', () => {
          const collapsed = dmTree.classList.toggle('collapsed');
          dmRoot.textContent = collapsed ? '+' : '-';
        });
        dmTree.querySelectorAll('.dm-node').forEach((node) => {
          const btn = node.querySelector(':scope > .dm-row > .dm-box');
          const rowItem = node.querySelector(':scope > .dm-row > .dm-item');
          const toggleNode = () => {
            const c = node.classList.toggle('spec-hidden');
            if (btn) btn.textContent = c ? '+' : '-';
          };
          if (btn) btn.addEventListener('click', toggleNode);
          if (rowItem) {
            rowItem.addEventListener('click', () => { clearDmSel(); rowItem.classList.add('dm-selected'); });
            rowItem.addEventListener('dblclick', toggleNode);
          }
        });
        dmTree.querySelectorAll('.dm-leaf-item').forEach((leaf) => {
          leaf.addEventListener('click', () => { clearDmSel(); leaf.classList.add('dm-selected'); });
        });
      }

      // Live Typewriter Scrolling Subtitle
      const SUBS = [
        '请不要害怕这个让我们相遇的世界',
        '因为怀着喜欢复古科技的心情，所以这样做了……！(｡•̀ᴗ-)✧',
        '会更新数码测评 / 硬件折腾记录 / 碎碎念',
        '不知道……先空着吧'
      ];
      const typedEl = document.getElementById('typedText');
      let s = 0, c = SUBS[0].length, del = false;
      function tick() {
        const cur = SUBS[s];
        if (!del) {
          if (c < cur.length) { typedEl.textContent = cur.slice(0, ++c); setTimeout(tick, 85); }
          else { del = true; setTimeout(tick, 2500); }
        } else {
          if (c > 0) { typedEl.textContent = cur.slice(0, --c); setTimeout(tick, 42); }
          else { del = false; s = (s + 1) % SUBS.length; setTimeout(tick, 350); }
        }
      }
      setTimeout(() => { del = true; tick(); }, 2600);

      // Article Quick Preview Modal & Random Post Button (Dynamic Hexo Posts)
      const POSTS = ${postsJson};
      const ALL_POSTS = ${allPostsJson};
      const randomPostBtn = document.getElementById('randomPostBtn');
      if (randomPostBtn && ALL_POSTS.length) {
        randomPostBtn.addEventListener('click', () => {
          let lastUrl = '';
          try { lastUrl = sessionStorage.getItem('w98-last-rand') || ''; } catch (_) {}
          const pool = ALL_POSTS.length > 1 ? ALL_POSTS.filter((p) => p.url !== lastUrl) : ALL_POSTS;
          const pick = pool[Math.floor(Math.random() * pool.length)] || ALL_POSTS[0];
          try { sessionStorage.setItem('w98-last-rand', pick.url); } catch (_) {}
          showToast('🎲 手气不错：正在打开《' + pick.title + '》');
          setTimeout(() => { location.href = pick.url; }, 160);
        });
      }
      const modal = document.getElementById('pModal');
      const close = () => modal.classList.remove('open');
      document.querySelectorAll('[data-pid]').forEach((el) => el.addEventListener('click', () => {
        const p = POSTS[Number(el.dataset.pid)];
        if (!p) return;
        document.getElementById('mWinTitle').textContent = 'ARTICLE_PREVIEW.txt';
        document.getElementById('mCat').textContent = p.cat;
        document.getElementById('mDate').textContent = p.date;
        document.getElementById('mTitle').textContent = p.title;
        document.getElementById('mDesc').textContent = p.desc;
        const mLink = document.getElementById('mLink');
        mLink.href = p.url;
        mLink.style.display = '';
        modal.classList.add('open');
      }));
      document.getElementById('mClose').addEventListener('click', close);
      document.getElementById('mCloseTop').addEventListener('click', close);
      modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

      // Win98 Local Search Modal (reads Hexo /search.xml)
      const sModal = document.getElementById('sModal');
      const sInput = document.getElementById('sInput');
      const sResults = document.getElementById('sResults');
      const sCount = document.getElementById('sCount');
      let searchIndex = null;
      const escHtml = (t) => String(t || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      async function ensureIndex() {
        if (searchIndex) return searchIndex;
        sCount.textContent = '正在读取索引 /search.xml ...';
        try {
          const res = await fetch('/search.xml');
          const txt = await res.text();
          const doc = new DOMParser().parseFromString(txt, 'text/xml');
          searchIndex = Array.from(doc.querySelectorAll('entry')).map((el) => ({
            title: (el.querySelector('title') && el.querySelector('title').textContent || '').trim(),
            url: (el.querySelector('url') && el.querySelector('url').textContent || '').trim(),
            content: (el.querySelector('content') && el.querySelector('content').textContent || '').replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').trim()
          }));
          sCount.textContent = '就绪 · 共索引 ' + searchIndex.length + ' 篇文章';
        } catch (_) {
          searchIndex = POSTS.map((p) => ({ title: p.title, url: p.url, content: p.desc }));
          sCount.textContent = '就绪 · 已回退首页索引';
        }
        return searchIndex;
      }
      function runSearch() {
        if (!searchIndex) return;
        const q = sInput.value.trim().toLowerCase();
        if (q === 'winver' || q === 'winver.exe') {
          sInput.value = '';
          sResults.innerHTML = '<div class="s-empty">输入任意关键词即可检索全站文章与正文内容。</div>';
          sCount.textContent = '就绪 · 共索引 ' + searchIndex.length + ' 篇文章';
          closeSearch();
          openWinver(true);
          return;
        }
        if (q === 'bsod') {
          sInput.value = '';
          sResults.innerHTML = '<div class="s-empty">输入任意关键词即可检索全站文章与正文内容。</div>';
          sCount.textContent = '就绪 · 共索引 ' + searchIndex.length + ' 篇文章';
          closeSearch();
          document.getElementById('wvBsodBtn').click();
          return;
        }
        if (q === 'tada') {
          if (window.Win98SFX && window.Win98SFX.tada) window.Win98SFX.tada();
          sCount.textContent = '彩蛋已触发！';
          sResults.innerHTML = '<div class="s-empty">Tada! 恭喜发现隐藏音效指令 ~ 试试输入 cmd / bsod / winver</div>';
          return;
        }
        if (q === 'cmd' || q === 'cmd.exe') {
          sInput.value = '';
          sResults.innerHTML = '<div class="s-empty">输入任意关键词即可检索全站文章与正文内容。</div>';
          sCount.textContent = '就绪 · 共索引 ' + searchIndex.length + ' 篇文章';
          closeSearch();
          openDos();
          return;
        }
        if (!q) {
          sResults.innerHTML = '<div class="s-empty">输入任意关键词即可检索全站文章与正文内容。</div>';
          sCount.textContent = '就绪 · 共索引 ' + searchIndex.length + ' 篇文章';
          return;
        }
        const hits = searchIndex.filter((it) => it.title.toLowerCase().includes(q) || it.content.toLowerCase().includes(q));
        sCount.textContent = '找到 ' + hits.length + ' 条匹配结果';
        if (!hits.length) {
          sResults.innerHTML = '<div class="s-empty">没找到包含「' + escHtml(sInput.value.trim()) + '」的文件……换个词试试？</div>';
          return;
        }
        sResults.innerHTML = hits.map((it) => {
          const idx = it.content.toLowerCase().indexOf(q);
          const start = Math.max(0, idx - 26);
          const snip = (start > 0 ? '…' : '') + it.content.slice(start, start + 100) + (start + 100 < it.content.length ? '…' : '');
          return '<a class="s-hit" href="' + escHtml(it.url) + '"><div class="s-hit-t">' + escHtml(it.title) + '</div><div class="s-hit-d">' + escHtml(snip) + '</div></a>';
        }).join('');
      }
      const openSearch = async () => {
        sModal.classList.add('open');
        setTimeout(() => sInput.focus(), 40);
        await ensureIndex();
        runSearch();
      };
      const closeSearch = () => sModal.classList.remove('open');
      document.getElementById('openSearchBtn').addEventListener('click', openSearch);
      document.getElementById('sClose').addEventListener('click', closeSearch);
      document.getElementById('sCloseTop').addEventListener('click', closeSearch);
      document.getElementById('sClear').addEventListener('click', () => { sInput.value = ''; runSearch(); sInput.focus(); });
      sInput.addEventListener('input', runSearch);
      sModal.addEventListener('click', (e) => { if (e.target === sModal) closeSearch(); });
      // Add Friend Link Wizard Modal
      const lModal = document.getElementById('lModal');
      const lStatus = document.getElementById('lStatus');
      const openAddLink = () => lModal.classList.add('open');
      const closeAddLink = () => lModal.classList.remove('open');
      document.getElementById('openAddLinkBtn').addEventListener('click', openAddLink);
      document.getElementById('lCloseTop').addEventListener('click', closeAddLink);
      lModal.addEventListener('click', (e) => { if (e.target === lModal) closeAddLink(); });
      lModal.querySelectorAll('.l-cp').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.copy || '';
          if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
          const old = btn.textContent;
          btn.textContent = '已复制';
          lStatus.textContent = '已复制：' + val;
          setTimeout(() => { btn.textContent = old; }, 1200);
        });
      });
      function buildLinkBody() {
        const n = (document.getElementById('flName').value || '').trim() || '（请填写站名）';
        const u = (document.getElementById('flUrl').value || '').trim() || '（请填写网址）';
        const a = (document.getElementById('flAvatar').value || '').trim() || '（请填写头像链接）';
        const d = (document.getElementById('flDesc').value || '').trim() || '（请填写简介）';
        return '你好泠潇，想和你交换友链！\\n\\n站名：' + n + '\\n网址：' + u + '\\n头像：' + a + '\\n简介：' + d + '\\n\\n我已将 LiNSO ARCHIVE 98 添加到我的友链页面。';
      }
      document.getElementById('lCopyTpl').addEventListener('click', () => {
        const txt = buildLinkBody();
        if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
        lStatus.textContent = '已复制友链申请文本，直接粘贴发到 linsovo@qq.com 即可！';
      });
      document.getElementById('lSendMail').addEventListener('click', () => {
        const subj = encodeURIComponent('申请交换友链 - ' + ((document.getElementById('flName').value || '').trim() || '来自访客'));
        const body = encodeURIComponent(buildLinkBody());
        location.href = 'mailto:linsovo@qq.com?subject=' + subj + '&body=' + body;
        lStatus.textContent = '正在呼出邮件客户端……若未弹出可点击左侧「复制申请文本」。';
      });

      // Sync Sound Blaster easter egg with WMP 6.4 live track
      const wvNowPlaying = document.getElementById('wvNowPlaying');
      function syncSoundcardTrack(detail) {
        if (!wvNowPlaying) return;
        const info = detail || (window.WMP64 && window.WMP64.getCurrentTrack ? window.WMP64.getCurrentTrack() : null);
        if (info && info.label) {
          wvNowPlaying.textContent = (info.playing ? '（正在播放：' : '（当前待播：') + info.label + '）';
        }
      }
      window.addEventListener('wmp64:trackChange', (e) => syncSoundcardTrack(e.detail));

      // Win98 winver.exe Easter Egg Modal + Clean Memory + BSOD Test
      const wvModal = document.getElementById('wvModal');
      const wvMemMsg = document.getElementById('wvMemMsg');
      const bsodEl = document.getElementById('w98Bsod');
      const openWinver = () => {
        if (wvMemMsg) wvMemMsg.style.display = 'none';
        syncSoundcardTrack();
        if (window.Win98SFX && window.Win98SFX.tada) window.Win98SFX.tada();
        wvModal.classList.add('open');
      };
      const closeWinver = () => wvModal.classList.remove('open');
      let bsodOpenedAt = 0;
      const closeBsod = () => bsodEl.classList.remove('open');
      document.getElementById('menuWinverBtn').addEventListener('click', openWinver);
      document.getElementById('sbWinverTrigger').addEventListener('click', openWinver);
      document.getElementById('mainTitlebar').addEventListener('dblclick', (e) => {
        if (e.target && e.target.closest && e.target.closest('button')) return;
        openWinver();
      });
      document.getElementById('wvCloseTop').addEventListener('click', closeWinver);
      document.getElementById('wvOk').addEventListener('click', closeWinver);
      wvModal.addEventListener('click', (e) => { if (e.target === wvModal) closeWinver(); });
      document.getElementById('wvCleanMem').addEventListener('click', () => {
        wvMemMsg.style.display = 'block';
        wvMemMsg.textContent = '[提示] 已成功释放 128 KB 烦恼与焦虑，当前心情良好！';
      });
      function playBsodSound() {
        if (window.Win98SFX && window.Win98SFX.error) {
          window.Win98SFX.error();
        }
      }
      document.getElementById('wvBsodBtn').addEventListener('click', (e) => {
        if (e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
        if (window.WMP64 && window.WMP64.pause) window.WMP64.pause();
        closeWinver();
        bsodEl.classList.remove('open');
        void bsodEl.offsetWidth;
        bsodEl.classList.add('open');
        bsodOpenedAt = Date.now();
        playBsodSound();
      });
      bsodEl.addEventListener('click', closeBsod);

      // 1) Live Pixelated Win98 Analog & Digital Clock (42x42 Bresenham pixel canvas, cached static face)
      const dtDigital = document.getElementById('dtDigital');
      const dtDateStr = document.getElementById('dtDateStr');
      const clkCv = document.getElementById('clkCanvas');
      const clkCtx = clkCv ? clkCv.getContext('2d') : null;
      const WEEKS = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
      let clkFaceBg = null;
      if (clkCtx) {
        clkFaceBg = document.createElement('canvas');
        clkFaceBg.width = 42;
        clkFaceBg.height = 42;
        const bgCtx = clkFaceBg.getContext('2d');
        const cx = 21, cy = 21, r = 18;
        for (let y = 0; y < 42; y++) {
          for (let x = 0; x < 42; x++) {
            const dist = Math.hypot(x - cx, y - cy);
            if (dist <= r - 1) { bgCtx.fillStyle = '#c0c0c0'; bgCtx.fillRect(x, y, 1, 1); }
            else if (dist <= r + 0.4) { bgCtx.fillStyle = '#000000'; bgCtx.fillRect(x, y, 1, 1); }
          }
        }
        for (let i = 0; i < 12; i++) {
          const ang = (i * Math.PI) / 6;
          const px = Math.round(cx + Math.sin(ang) * 14);
          const py = Math.round(cy - Math.cos(ang) * 14);
          bgCtx.fillStyle = i % 3 === 0 ? '#008080' : '#404040';
          bgCtx.fillRect(px, py, i % 3 === 0 ? 2 : 1, i % 3 === 0 ? 2 : 1);
        }
      }
      function drawPxLine(ctx, x0, y0, x1, y1, color) {
        x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
        ctx.fillStyle = color;
        let dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
        let sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy;
        while (true) {
          ctx.fillRect(x0, y0, 1, 1);
          if (x0 === x1 && y0 === y1) break;
          let e2 = 2 * err;
          if (e2 > -dy) { err -= dy; x0 += sx; }
          if (e2 < dx) { err += dx; y0 += sy; }
        }
      }
      function updateClock() {
        const now = new Date();
        const pad = (n) => (n < 10 ? '0' : '') + n;
        const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
        if (dtDigital) dtDigital.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
        const tbClk = document.getElementById('tbClock');
        if (tbClk) tbClk.textContent = pad(h) + ':' + pad(m);
        if (dtDateStr) dtDateStr.textContent = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + WEEKS[now.getDay()];
        if (!clkCtx) return;
        const cx = 21, cy = 21;
        clkCtx.clearRect(0, 0, 42, 42);
        if (clkFaceBg) clkCtx.drawImage(clkFaceBg, 0, 0);
        const hAng = (((h % 12) + m / 60) * Math.PI) / 6;
        const mAng = ((m + s / 60) * Math.PI) / 30;
        const sAng = (s * Math.PI) / 30;
        drawPxLine(clkCtx, cx, cy, cx + Math.sin(hAng) * 9, cy - Math.cos(hAng) * 9, '#000080');
        drawPxLine(clkCtx, cx, cy, cx + Math.sin(mAng) * 13, cy - Math.cos(mAng) * 13, '#000000');
        drawPxLine(clkCtx, cx, cy, cx + Math.sin(sAng) * 14, cy - Math.cos(sAng) * 14, '#cc0000');
        clkCtx.fillStyle = '#000000';
        clkCtx.fillRect(cx, cy, 2, 2);
      }
      updateClock();
      setInterval(updateClock, 1000);

      // 2) QQ 2005 Online Status Clickable Cycle & Hover-On-Demand HD Avatar
      const qqAvaWrap = document.querySelector('.qq08-avatar');
      const qqAvaHd = qqAvaWrap ? qqAvaWrap.querySelector('.qq-ava-hd') : null;
      if (qqAvaWrap && qqAvaHd) {
        const loadQqHd = () => {
          if (qqAvaHd.getAttribute('src') || !qqAvaHd.dataset.src) return;
          qqAvaHd.onload = () => { qqAvaHd.style.visibility = ''; };
          qqAvaHd.src = qqAvaHd.dataset.src;
          if (qqAvaHd.complete && qqAvaHd.naturalWidth > 0) qqAvaHd.style.visibility = '';
        };
        qqAvaWrap.addEventListener('pointerenter', loadQqHd, { once: true });
        qqAvaWrap.addEventListener('focusin', loadQqHd, { once: true });
        qqAvaWrap.addEventListener('touchstart', loadQqHd, { once: true, passive: true });
      }
      const qqToggle = document.getElementById('qqStatusToggle');
      const qqDot = document.getElementById('qqStatusDot');
      const qqTxt = document.getElementById('qqStatusTxt');
      if (qqToggle && qqDot && qqTxt) {
        const STATES = [
          { t: '在线', ico: '/img/qq/st-online.png?v=2.2.0' },
          { t: '忙碌', ico: '/img/qq/st-busy.png?v=2.2.0' },
          { t: '离开', ico: '/img/qq/st-away.png?v=2.2.0' },
          { t: '隐身', ico: '/img/qq/st-invisible.png?v=2.2.0' }
        ];
        let stIdx = 0;
        qqToggle.addEventListener('click', (e) => {
          e.stopPropagation();
          stIdx = (stIdx + 1) % STATES.length;
          qqTxt.textContent = STATES[stIdx].t;
          qqDot.src = STATES[stIdx].ico;
          if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
        });
      }
      // QQ 2005 Window Nudge Easter Egg
      const qqNudgeBtn = document.getElementById('qqNudgeBtn');
      let nudgeCooldown = 0;
      function triggerQqNudge() {
        const now = Date.now();
        if (now - nudgeCooldown < 900) return;
        nudgeCooldown = now;
        const frame = document.querySelector('.y2k-frame');
        if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
        if (frame) {
          frame.classList.remove('w98-nudge');
          void frame.offsetWidth;
          frame.classList.add('w98-nudge');
          setTimeout(() => frame.classList.remove('w98-nudge'), 460);
        }
        showToast('⚡ 你向 2005 年的泠潇发送了一个窗口抖动！');
      }
      if (qqNudgeBtn) {
        qqNudgeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          triggerQqNudge();
        });
      }
      if (qqAvaWrap) {
        qqAvaWrap.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          triggerQqNudge();
        });
      }

      // 3) Main Window Close Button -> Leave 2005 Confirm (Synced Grayscale Scan) -> Win98 Shutdown Splash -> Safe Shutdown Screen
      const qModal = document.getElementById('qModal');
      const qVeil = document.getElementById('qVeil');
      const sdSplashEl = document.getElementById('w98ShuttingDown');
      const sdSplashTitle = document.getElementById('sdSplashTitle');
      const sdSplashHd = document.getElementById('sdSplashHd');
      const sdSplashStatus = document.getElementById('sdSplashStatus');
      const sdBarFill = document.getElementById('sdBarFill');
      const sdEl = document.getElementById('w98Shutdown');
      const closeQ = () => qModal.classList.remove('open');
      const closeSd = () => {
        sdEl.classList.remove('open');
        try { sessionStorage.removeItem('w98-logon-sfx-played'); } catch (_) {}
        document.body.classList.add('w98-boot-pending');
        runBiosPost(() => runBootSplash(true, true));
      };

      function runShutdownSplash(isReboot, onComplete) {
        if (!sdSplashEl || !sdBarFill) { if (onComplete) onComplete(); return; }
        if (sdSplashTitle) sdSplashTitle.textContent = isReboot ? '正在重新启动 LiNSO ARCHIVE 98' : '正在关闭 LiNSO ARCHIVE 98';
        if (sdSplashHd) sdSplashHd.textContent = isReboot ? '正在重新启动 LiNSO-Workstation ...' : '正在关闭 LiNSO-Workstation ...';
        const msgs = isReboot
          ? ['正在清空本地状态缓存与个人偏好...', '正在停止 Windows Media Player 6.4 与声卡驱动...', '即将重新启动 LiNSO-Workstation，请稍候...']
          : ['正在保存十七岁的夏天与个人桌面设置...', '正在停止 Windows Media Player 6.4 与声卡驱动...', '正在安全关闭 LiNSO_ARCHIVE.exe，请稍候...'];
        if (sdSplashStatus) sdSplashStatus.textContent = msgs[0];
        sdBarFill.style.width = '0px';
        sdSplashEl.style.display = '';
        sdSplashEl.classList.add('show');

        let sdTimer = null;
        let finished = false;
        const finishSplash = (e) => {
          if (e) { e.preventDefault(); e.stopPropagation(); }
          if (finished) return;
          finished = true;
          if (sdTimer) { clearTimeout(sdTimer); sdTimer = null; }
          sdSplashEl.removeEventListener('click', finishSplash);
          document.removeEventListener('keydown', finishSplash, true);
          sdSplashEl.classList.remove('show');
          if (onComplete) onComplete();
        };
        setTimeout(() => {
          if (finished) return;
          sdSplashEl.addEventListener('click', finishSplash);
          document.addEventListener('keydown', finishSplash, true);
        }, 80);

        const barWrap = sdBarFill.parentElement;
        const maxW = Math.max(150, (barWrap ? barWrap.clientWidth : 390) - 8);
        const totalBlocks = Math.max(10, Math.floor((maxW + 3) / 15));
        let curBlock = 0;
        const stepBar = () => {
          if (finished) return;
          curBlock = Math.min(totalBlocks, curBlock + 1);
          sdBarFill.style.width = (curBlock >= totalBlocks ? maxW : curBlock * 15 - 3) + 'px';
          const ratio = curBlock / totalBlocks;
          if (sdSplashStatus) {
            if (ratio >= 0.70) sdSplashStatus.textContent = msgs[2];
            else if (ratio >= 0.35) sdSplashStatus.textContent = msgs[1];
          }
          if (curBlock >= totalBlocks) {
            sdTimer = setTimeout(() => finishSplash(), 260);
            return;
          }
          // ~3.3s total so it resolves right with the 3.6s Win98 shutdown chime
          const baseMs = Math.round(3050 / totalBlocks);
          const jitter = (curBlock % 6 === 0) ? baseMs * 2.0 : (curBlock % 4 === 0 ? baseMs * 0.6 : baseMs);
          sdTimer = setTimeout(stepBar, Math.max(50, Math.round(jitter)));
        };
        sdTimer = setTimeout(stepBar, 100);
      }

      document.getElementById('mainCloseBtn').addEventListener('click', () => {
        if (window.Win98SFX && window.Win98SFX.chimeEnd) window.Win98SFX.chimeEnd();
        qModal.classList.remove('open');
        if (qVeil) { qVeil.style.animation = 'none'; void qVeil.offsetWidth; qVeil.style.animation = ''; }
        qModal.classList.add('open');
      });
      document.getElementById('qCloseTop').addEventListener('click', closeQ);
      document.getElementById('qStay').addEventListener('click', closeQ);
      document.getElementById('qFakeShutdown').addEventListener('click', () => {
        closeQ();
        if (window.WMP64 && window.WMP64.pause) window.WMP64.pause();
        if (window.Win98SFX && window.Win98SFX.shutdown) window.Win98SFX.shutdown();
        runShutdownSplash(false, () => {
          sdEl.classList.add('open');
        });
      });
      sdEl.addEventListener('click', closeSd);

      // 4) Win98 Line-by-Line Grayscale Reboot (Clears local site cache & restarts from boot)
      const rbModal = document.getElementById('rbModal');
      const rbVeil = document.getElementById('rbVeil');
      const openReboot = () => {
        if (window.Win98SFX && window.Win98SFX.chimeEnd) window.Win98SFX.chimeEnd();
        rbModal.classList.remove('open');
        if (rbVeil) { rbVeil.style.animation = 'none'; void rbVeil.offsetWidth; rbVeil.style.animation = ''; }
        rbModal.classList.add('open');
      };
      const closeReboot = () => rbModal.classList.remove('open');
      document.getElementById('menuRebootBtn').addEventListener('click', openReboot);
      document.getElementById('qRebootFromClose').addEventListener('click', () => { closeQ(); openReboot(); });
      document.getElementById('rbCloseTop').addEventListener('click', closeReboot);
      document.getElementById('rbCancel').addEventListener('click', closeReboot);
      document.getElementById('rbConfirm').addEventListener('click', () => {
        closeReboot();
        if (window.WMP64 && window.WMP64.pause) window.WMP64.pause();
        if (window.Win98SFX && window.Win98SFX.shutdown) window.Win98SFX.shutdown();
        try {
          sessionStorage.clear();
          sessionStorage.setItem('w98-bios-boot', '1');
          ['win98-mode', 'wmp64-vol', 'wmp64-vol-v2', 'w98-notepad', 'w98-crt', 'w98-wallpaper', 'w98-welcome-seen', 'w98-welcome-always', 'w98-recycle-empty', 'theme'].forEach((k) => localStorage.removeItem(k));
        } catch (_) {}
        runShutdownSplash(true, () => {
          location.reload();
        });
      });

      // 5) Toast Helper + Badge Wall Interactive Easter Eggs (Including CRT Scanline Toggle)
      const toastEl = document.getElementById('w98Toast');
      let toastTimer = null;
      function showToast(msg, iconHtml) {
        if (!toastEl) return;
        if (iconHtml) {
          toastEl.innerHTML = '';
          const wrap = document.createElement('span');
          wrap.className = 'w98-toast-inner';
          wrap.innerHTML = iconHtml;
          const txt = document.createElement('span');
          txt.textContent = msg;
          wrap.appendChild(txt);
          toastEl.appendChild(wrap);
        } else {
          toastEl.textContent = msg;
        }
        toastEl.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toastEl.classList.remove('show'); }, 2600);
      }
      const crtBadge = document.getElementById('crtBadgeBtn');
      function setCrt(on, silent) {
        document.body.classList.toggle('crt-on', !!on);
        if (crtBadge) crtBadge.classList.toggle('active', !!on);
        try { localStorage.setItem('w98-crt', on ? '1' : '0'); } catch (_) {}
        if (!silent) {
          if (on) {
            if (window.Win98SFX && window.Win98SFX.chime) window.Win98SFX.chime();
          } else {
            if (window.Win98SFX && window.Win98SFX.chimeEnd) window.Win98SFX.chimeEnd();
          }
          showToast(on ? '[CRT 显像管滤镜] 已开启扫描线模式（再次点击徽章可关闭）' : '[CRT 显像管滤镜] 已关闭，恢复清晰显示');
        }
      }
      try { if (localStorage.getItem('w98-crt') === '1') setCrt(true, true); } catch (_) {}

      const BADGE_TIPS = {
        y2k: '✦ Y2K Chrome Lab — 致敬 1998–2005 千禧数码黄金年代',
        audio: '♫ Cloudflare R2 Audio — 13 首 1999–2011 复古金曲随时待命',
        haikou: '🌴 Made in Haikou — 海南大学传播学在读，海风与代码同频',
        oppo: 'Aa OPPO Sans 4.0 — 现代阅读体验 × 点阵像素外壳的混搭美学',
        '2005': '★ Est. 2005 — 请不要害怕让我们相遇的这个世界'
      };
      const CHIME_BADGES = { y2k: true };
      document.querySelectorAll('.w98-badge-img[data-badge]').forEach((img) => {
        img.addEventListener('click', () => {
          const k = img.dataset.badge;
          if (k === 'win98') { openWinver(); return; }
          if (k === 'crt') { setCrt(!document.body.classList.contains('crt-on')); return; }
          if (CHIME_BADGES[k]) {
            if (window.Win98SFX && window.Win98SFX.chime) window.Win98SFX.chime();
          } else {
            if (window.Win98SFX && window.Win98SFX.click) window.Win98SFX.click();
          }
          if (BADGE_TIPS[k]) showToast(BADGE_TIPS[k]);
        });
      });

      // 6) Always-On Win98 Bottom Taskbar + Authentic Start Menu + Stepped Black-Bar Min/Max Animation
      const mainFrame = document.querySelector('.y2k-frame');
      const mainTitlebarEl = document.getElementById('mainTitlebar');
      const animBarEl = document.getElementById('w98AnimBar');
      const startMenuEl = document.getElementById('w98StartMenu');
      const startBtnEl = document.getElementById('tbStartBtn');
      const tbTaskBtn = document.getElementById('tbRestoreBtn');
      const smToggleLbl = document.getElementById('smToggleLbl');
      let animBarTimer = null;
      let animBarDone = null;
      function animateWin98Bar(fromRect, toRect, onDone) {
        if (animBarTimer) { clearInterval(animBarTimer); animBarTimer = null; }
        if (animBarDone) { const prevDone = animBarDone; animBarDone = null; prevDone(); }
        if (!animBarEl || !fromRect || !toRect) { if (onDone) onDone(); return; }
        animBarDone = onDone || null;
        const steps = 11;
        let step = 0;
        const paint = (t) => {
          const l = Math.round(fromRect.left + (toRect.left - fromRect.left) * t);
          const top = Math.round(fromRect.top + (toRect.top - fromRect.top) * t);
          const w = Math.max(24, Math.round(fromRect.width + (toRect.width - fromRect.width) * t));
          const h = Math.max(18, Math.round(fromRect.height + (toRect.height - fromRect.height) * t));
          animBarEl.style.left = l + 'px';
          animBarEl.style.top = top + 'px';
          animBarEl.style.width = w + 'px';
          animBarEl.style.height = h + 'px';
        };
        animBarEl.style.display = 'block';
        paint(0);
        animBarTimer = setInterval(() => {
          step++;
          if (step >= steps) {
            clearInterval(animBarTimer);
            animBarTimer = null;
            animBarEl.style.display = 'none';
            const cb = animBarDone;
            animBarDone = null;
            if (cb) cb();
            return;
          }
          paint(step / steps);
        }, 28);
      }
      let smCloseTimer = null;
      const openStartMenu = () => {
        if (!startMenuEl) return;
        if (smCloseTimer) { clearTimeout(smCloseTimer); smCloseTimer = null; }
        startMenuEl.classList.remove('closing');
        startMenuEl.classList.add('open');
        if (startBtnEl) startBtnEl.classList.add('active');
      };
      const closeStartMenu = () => {
        if (startBtnEl) startBtnEl.classList.remove('active');
        if (!startMenuEl || !startMenuEl.classList.contains('open')) return;
        if (smCloseTimer) { clearTimeout(smCloseTimer); smCloseTimer = null; }
        startMenuEl.classList.remove('open');
        startMenuEl.classList.add('closing');
        smCloseTimer = setTimeout(() => {
          startMenuEl.classList.remove('closing');
          smCloseTimer = null;
        }, 165);
      };
      const syncTaskbarState = () => {
        const isMin = !!(mainFrame && mainFrame.classList.contains('minimized'));
        document.body.classList.toggle('w98-minimized', isMin);
        if (tbTaskBtn) tbTaskBtn.classList.toggle('active', !isMin);
        if (smToggleLbl) smToggleLbl.textContent = isMin ? '还原 LiNSO_ARCHIVE.exe' : '最小化 LiNSO_ARCHIVE.exe';
      };
      const dIcons = document.querySelectorAll('.w98-dicon[data-dicon]');
      let dIconTimers = [];
      const hideDesktopIcons = () => {
        dIconTimers.forEach((t) => clearTimeout(t));
        dIconTimers = [];
        dIcons.forEach((b) => b.classList.remove('shown', 'selected'));
      };
      const revealDesktopIconsSeq = () => {
        hideDesktopIcons();
        if (!mainFrame || !mainFrame.classList.contains('minimized')) return;
        dIcons.forEach((b, i) => {
          dIconTimers.push(setTimeout(() => {
            if (mainFrame && mainFrame.classList.contains('minimized')) b.classList.add('shown');
          }, i * 65));
        });
      };
      const minimizeWin = () => {
        closeStartMenu();
        if (!mainFrame || mainFrame.classList.contains('minimized')) return;
        const fromRect = mainTitlebarEl ? mainTitlebarEl.getBoundingClientRect() : null;
        const toRect = tbTaskBtn ? tbTaskBtn.getBoundingClientRect() : null;
        if (window.Win98SFX && window.Win98SFX.minimize) window.Win98SFX.minimize();
        hideDesktopIcons();
        mainFrame.classList.add('minimized');
        syncTaskbarState();
        if (fromRect && toRect && fromRect.width > 0) {
          animateWin98Bar(fromRect, toRect, revealDesktopIconsSeq);
        } else {
          revealDesktopIconsSeq();
        }
      };
      const restoreWin = () => {
        closeStartMenu();
        if (!mainFrame || !mainFrame.classList.contains('minimized')) return;
        const fromRect = tbTaskBtn ? tbTaskBtn.getBoundingClientRect() : null;
        if (window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore();
        hideDesktopIcons();
        mainFrame.style.visibility = 'hidden';
        mainFrame.classList.remove('minimized');
        const toRect = mainTitlebarEl ? mainTitlebarEl.getBoundingClientRect() : null;
        syncTaskbarState();
        if (fromRect && toRect && toRect.width > 0) {
          animateWin98Bar(fromRect, toRect, () => {
            mainFrame.style.visibility = '';
          });
        } else {
          mainFrame.style.visibility = '';
        }
      };
      const toggleMinWin = () => {
        if (mainFrame && mainFrame.classList.contains('minimized')) restoreWin();
        else minimizeWin();
      };
      const minBtnMain = document.getElementById('mainMinBtn');
      const maxBtnMain = document.getElementById('mainMaxBtn');
      if (minBtnMain && mainFrame) {
        minBtnMain.addEventListener('click', minimizeWin);
      }
      if (tbTaskBtn && mainFrame) {
        tbTaskBtn.addEventListener('click', toggleMinWin);
      }
      if (startBtnEl && startMenuEl) {
        startBtnEl.addEventListener('click', (e) => {
          e.stopPropagation();
          if (startMenuEl.classList.contains('open')) closeStartMenu();
          else openStartMenu();
          if (window.Win98SFX && window.Win98SFX.click) window.Win98SFX.click();
        });
        startMenuEl.querySelectorAll('[data-sm]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const act = btn.dataset.sm;
            closeStartMenu();
            if (act === 'toggle') toggleMinWin();
            else if (act === 'search') { restoreWin(); openSearch(); }
            else if (act === 'welcome') { restoreWin(); openWelcome(true); }
            else if (act === 'dos') openDos();
            else if (act === 'screensaver') openScreensaver();
            else if (act === 'winver') { restoreWin(); openWinver(); }
            else if (act === 'light') { if (window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore(); toggleMode(); }
            else if (act === 'reboot') openReboot();
            else if (act === 'shutdown') document.getElementById('mainCloseBtn').click();
          });
        });
      }
      syncTaskbarState();

      // 6b) Classic Win98 Desktop Icons (Click to Select, Double-Click or Touch to Open)
      const clearDIconSel = () => dIcons.forEach((b) => b.classList.remove('selected'));
      function openDesktopIcon(act) {
        clearDIconSel();
        if (act === 'restore') { restoreWin(); return; }
        if (act === 'computer') { openWinver(); return; }
        if (act === 'network') { openAddLink(); return; }
        if (act === 'welcome') { openWelcome(true); return; }
        if (act === 'wmp') {
          const wmpPlay = document.getElementById('wmpPlay');
          if (wmpPlay) wmpPlay.click();
          setTimeout(() => {
            const info = window.WMP64 && window.WMP64.getCurrentTrack ? window.WMP64.getCurrentTrack() : null;
            if (info) {
              const stateSvg = info.playing
                ? '<svg class="w98-toast-svg" width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><polygon points="2,2 8,5 2,8"/></svg>'
                : '<svg class="w98-toast-svg" width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="2" height="6"/><rect x="6" y="2" width="2" height="6"/></svg>';
              showToast((info.playing ? '正在播放：' : '已暂停：') + info.label, '<img class="w98-toast-ico" src="/img/win98/wmp64-icon.png?v=2.2.0" alt="">' + stateSvg);
            }
          }, 120);
          return;
        }
        if (act === 'readme') {
          openNotepad();
          return;
        }
        if (act === 'recycle') {
          openRecycle();
        }
      }

      // 6c) Shared Floating Window Z-Index Stacking & Drag Helper
      let floatZ = 9550;
      function bringFloatToFront(winEl) {
        if (!winEl) return;
        floatZ++;
        winEl.style.zIndex = String(floatZ);
      }
      function makeWinDraggable(winEl, barEl) {
        if (!winEl || !barEl) return;
        let dragOffX = 0, dragOffY = 0, dragging = false;
        winEl.addEventListener('pointerdown', () => bringFloatToFront(winEl));
        barEl.addEventListener('pointerdown', (e) => {
          if (e.target && e.target.closest && e.target.closest('button')) return;
          if (winEl.classList.contains('np-max')) return;
          bringFloatToFront(winEl);
          const rect = winEl.getBoundingClientRect();
          winEl.classList.add('np-dragged');
          winEl.style.left = rect.left + 'px';
          winEl.style.top = rect.top + 'px';
          dragOffX = e.clientX - rect.left;
          dragOffY = e.clientY - rect.top;
          dragging = true;
          if (barEl.setPointerCapture) barEl.setPointerCapture(e.pointerId);
        });
        barEl.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const x = Math.max(0, Math.min(window.innerWidth - 120, e.clientX - dragOffX));
          const y = Math.max(0, Math.min(window.innerHeight - 60, e.clientY - dragOffY));
          winEl.style.left = x + 'px';
          winEl.style.top = y + 'px';
        });
        const endDrag = () => { dragging = false; };
        barEl.addEventListener('pointerup', endDrag);
        barEl.addEventListener('pointercancel', endDrag);
      }
      function animateFloatRestore(winEl, barEl, tbBtn, onReady) {
        if (!winEl) return;
        const fromRect = (tbBtn && tbBtn.classList.contains('vis')) ? tbBtn.getBoundingClientRect() : null;
        winEl.style.visibility = 'hidden';
        winEl.classList.add('open');
        bringFloatToFront(winEl);
        const toRect = barEl ? barEl.getBoundingClientRect() : null;
        if (fromRect && toRect && fromRect.width > 0 && toRect.width > 0) {
          animateWin98Bar(fromRect, toRect, () => {
            winEl.style.visibility = '';
            if (onReady) onReady();
          });
        } else {
          winEl.style.visibility = '';
          if (onReady) onReady();
        }
      }
      function animateFloatMinimize(winEl, barEl, tbBtn) {
        if (!winEl || !winEl.classList.contains('open')) return;
        const fromRect = barEl ? barEl.getBoundingClientRect() : null;
        const toRect = tbBtn ? tbBtn.getBoundingClientRect() : null;
        winEl.classList.remove('open');
        winEl.style.visibility = '';
        if (fromRect && toRect && fromRect.width > 0 && toRect.width > 0) {
          animateWin98Bar(fromRect, toRect);
        }
      }
      function toggleFloatMax(winEl, barEl, maxBtn) {
        if (!winEl) return;
        bringFloatToFront(winEl);
        const fromRect = barEl ? barEl.getBoundingClientRect() : null;
        const willMax = !winEl.classList.contains('np-max');
        winEl.classList.toggle('np-max', willMax);
        const toRect = barEl ? barEl.getBoundingClientRect() : null;
        winEl.classList.toggle('np-max', !willMax);
        if (window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore();
        const applyMax = () => {
          winEl.classList.toggle('np-max', willMax);
          if (maxBtn) {
            maxBtn.innerHTML = willMax ? ICON_WIN_UNMAX : ICON_WIN_MAX;
            maxBtn.title = willMax ? '还原窗口大小' : '最大化 / 还原';
          }
        };
        if (fromRect && toRect && fromRect.width > 0 && toRect.width > 0) {
          animateWin98Bar(fromRect, toRect, applyMax);
        } else {
          applyMax();
        }
      }

      // Authentic Windows 98 Notepad (Floating Read-Only Window + Titlebar Drag + Taskbar Button)
      const npWin = document.getElementById('w98Notepad');
      const npBar = document.getElementById('npTitlebar');
      const npMinBtn = document.getElementById('npMinBtn');
      const npMaxBtn = document.getElementById('npMaxBtn');
      const npCloseBtn = document.getElementById('npCloseBtn');
      const tbNpBtn = document.getElementById('tbNotepadBtn');
      let npRunning = false;
      function syncNotepadTaskbar() {
        if (!tbNpBtn || !npWin) return;
        tbNpBtn.classList.toggle('vis', npRunning);
        tbNpBtn.classList.toggle('active', npRunning && npWin.classList.contains('open'));
      }
      function openNotepad() {
        if (!npWin) return;
        const wasOpen = npWin.classList.contains('open');
        const wasMinimized = npRunning && !wasOpen;
        npRunning = true;
        if (wasMinimized) {
          animateFloatRestore(npWin, npBar, tbNpBtn);
        } else {
          npWin.style.visibility = '';
          npWin.classList.add('open');
          bringFloatToFront(npWin);
        }
        syncNotepadTaskbar();
        if (!wasOpen && window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore();
      }
      function minimizeNotepad() {
        if (!npWin || !npWin.classList.contains('open')) return;
        if (window.Win98SFX && window.Win98SFX.minimize) window.Win98SFX.minimize();
        animateFloatMinimize(npWin, npBar, tbNpBtn);
        syncNotepadTaskbar();
      }
      function closeNotepad() {
        if (!npWin) return;
        const wasVisible = npWin.classList.contains('open');
        npRunning = false;
        npWin.classList.remove('open', 'np-max', 'np-dragged');
        npWin.style.visibility = '';
        npWin.style.left = '';
        npWin.style.top = '';
        if (npMaxBtn) npMaxBtn.innerHTML = ICON_WIN_MAX;
        syncNotepadTaskbar();
        if (wasVisible && window.Win98SFX && window.Win98SFX.minimize) window.Win98SFX.minimize();
      }
      if (npMinBtn) npMinBtn.addEventListener('click', minimizeNotepad);
      if (npCloseBtn) npCloseBtn.addEventListener('click', closeNotepad);
      if (tbNpBtn) {
        tbNpBtn.addEventListener('click', () => {
          if (npWin && npWin.classList.contains('open')) minimizeNotepad();
          else openNotepad();
        });
      }
      if (npMaxBtn && npWin) {
        npMaxBtn.addEventListener('click', () => toggleFloatMax(npWin, npBar, npMaxBtn));
      }
      if (npWin) {
        npWin.querySelectorAll('[data-np-menu]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const m = btn.dataset.npMenu;
            if (m === 'file') { closeNotepad(); return; }
            if (m === 'help') { openWinver(); return; }
            if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
            showToast('[记事本] README_2005.txt 为只读文件，仅供浏览 ^^');
          });
        });
      }
      makeWinDraggable(npWin, npBar);

      // 6d) Authentic Windows 98 Recycle Bin (Full/Empty Icons + Empty SFX + Nostalgic Items)
      const RC_KEY = 'w98-recycle-empty';
      const RC_ICO_FULL = '/img/win98/recycle_bin_full_cool-0.png?v=2.2.0';
      const RC_ICO_EMPTY = '/img/win98/recycle_bin_empty_cool-0.png?v=2.2.0';
      const RC_DEFAULT_ITEMS = [
        { name: '未发布的鸽子测评_v3_最终版.doc', loc: 'C:\\\\我的文档', size: '128 KB', ico: '/img/win98/write_wordpad-0.png?v=2.2.0', tip: '咕咕咕…寒假一定发，真的！(｡•̀ᴗ-)✧' },
        { name: '2005年的烦恼.tmp', loc: 'C:\\\\WINDOWS\\\\Temp', size: '64 KB', ico: '/img/win98/file_lines-0.png', tip: '已过期的临时烦恼文件，建议点击「清空回收站」直接倒掉。' },
        { name: '半夜三点的胡思乱想.txt', loc: 'C:\\\\桌面', size: '17 KB', ico: '/img/win98/notepad_file-0.png?v=2.2.0', tip: '来自凌晨 03:00 的草稿：早点睡觉比啥都强。' }
      ];
      const rcWin = document.getElementById('w98Recycle');
      const rcBar = document.getElementById('rcTitlebar');
      const rcMinBtn = document.getElementById('rcMinBtn');
      const rcMaxBtn = document.getElementById('rcMaxBtn');
      const rcCloseBtn = document.getElementById('rcCloseBtn');
      const rcEmptyBtn = document.getElementById('rcEmptyBtn');
      const rcRestoreBtn = document.getElementById('rcRestoreBtn');
      const rcListEl = document.getElementById('rcList');
      const rcStatusLeft = document.getElementById('rcStatusLeft');
      const rcStatusRight = document.getElementById('rcStatusRight');
      const tbRcBtn = document.getElementById('tbRecycleBtn');
      const dIconRcImg = document.getElementById('dIconRecycleImg');
      const rcTitleIcon = document.getElementById('rcTitleIcon');
      const tbRcIcon = document.getElementById('tbRecycleIcon');
      let rcRunning = false;
      let rcIsEmpty = false;
      try { rcIsEmpty = localStorage.getItem(RC_KEY) === '1'; } catch (_) {}

      function renderRecycle() {
        const ico = rcIsEmpty ? RC_ICO_EMPTY : RC_ICO_FULL;
        if (dIconRcImg) dIconRcImg.src = ico;
        if (rcTitleIcon) rcTitleIcon.src = ico;
        if (tbRcIcon) tbRcIcon.src = ico;
        if (rcEmptyBtn) rcEmptyBtn.disabled = rcIsEmpty;
        if (rcRestoreBtn) rcRestoreBtn.disabled = !rcIsEmpty;
        if (rcStatusLeft) rcStatusLeft.textContent = rcIsEmpty ? '0 个对象' : RC_DEFAULT_ITEMS.length + ' 个对象';
        if (rcStatusRight) rcStatusRight.textContent = rcIsEmpty ? '已释放 209 KB 过期焦虑' : '209 KB';
        if (!rcListEl) return;
        rcListEl.innerHTML = '';
        if (rcIsEmpty) {
          rcListEl.innerHTML = '<div class="w98-rc-empty">回收站空空如也 ~<br>点击上方「恢复默认文件」可随时把草稿捡回来。</div>';
          return;
        }
        RC_DEFAULT_ITEMS.forEach((it) => {
          const row = document.createElement('button');
          row.type = 'button';
          row.className = 'w98-rc-row';
          row.innerHTML =
            '<span class="w98-rc-name"><img src="' + it.ico + '" alt=""><span>' + escHtml(it.name) + '</span></span>' +
            '<span class="w98-rc-loc">' + escHtml(it.loc) + '</span>' +
            '<span class="w98-rc-size">' + escHtml(it.size) + '</span>';
          let lastType = 'mouse';
          row.addEventListener('pointerdown', (e) => { lastType = e.pointerType || 'mouse'; });
          row.addEventListener('click', () => {
            rcListEl.querySelectorAll('.w98-rc-row.selected').forEach((r) => r.classList.remove('selected'));
            row.classList.add('selected');
            if (lastType === 'touch') {
              lastType = 'mouse';
              showToast('[回收站] ' + it.tip);
            }
          });
          row.addEventListener('dblclick', () => {
            showToast('[回收站] ' + it.tip);
          });
          rcListEl.appendChild(row);
        });
      }
      function syncRecycleTaskbar() {
        if (!tbRcBtn || !rcWin) return;
        tbRcBtn.classList.toggle('vis', rcRunning);
        tbRcBtn.classList.toggle('active', rcRunning && rcWin.classList.contains('open'));
      }
      function openRecycle() {
        if (!rcWin) return;
        const wasOpen = rcWin.classList.contains('open');
        const wasMinimized = rcRunning && !wasOpen;
        rcRunning = true;
        renderRecycle();
        if (wasMinimized) {
          animateFloatRestore(rcWin, rcBar, tbRcBtn);
        } else {
          rcWin.style.visibility = '';
          rcWin.classList.add('open');
          bringFloatToFront(rcWin);
        }
        syncRecycleTaskbar();
        if (!wasOpen && window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore();
      }
      function minimizeRecycle() {
        if (!rcWin || !rcWin.classList.contains('open')) return;
        if (window.Win98SFX && window.Win98SFX.minimize) window.Win98SFX.minimize();
        animateFloatMinimize(rcWin, rcBar, tbRcBtn);
        syncRecycleTaskbar();
      }
      function closeRecycle() {
        if (!rcWin) return;
        const wasVisible = rcWin.classList.contains('open');
        rcRunning = false;
        rcWin.classList.remove('open', 'np-max', 'np-dragged');
        rcWin.style.visibility = '';
        rcWin.style.left = '';
        rcWin.style.top = '';
        if (rcMaxBtn) rcMaxBtn.innerHTML = ICON_WIN_MAX;
        syncRecycleTaskbar();
        if (wasVisible && window.Win98SFX && window.Win98SFX.minimize) window.Win98SFX.minimize();
      }
      if (rcMinBtn) rcMinBtn.addEventListener('click', minimizeRecycle);
      if (rcCloseBtn) rcCloseBtn.addEventListener('click', closeRecycle);
      if (tbRcBtn) {
        tbRcBtn.addEventListener('click', () => {
          if (rcWin && rcWin.classList.contains('open')) minimizeRecycle();
          else openRecycle();
        });
      }
      if (rcMaxBtn && rcWin) {
        rcMaxBtn.addEventListener('click', () => toggleFloatMax(rcWin, rcBar, rcMaxBtn));
      }
      if (rcEmptyBtn) {
        rcEmptyBtn.addEventListener('click', () => {
          if (rcIsEmpty) return;
          rcIsEmpty = true;
          try { localStorage.setItem(RC_KEY, '1'); } catch (_) {}
          if (window.Win98SFX && window.Win98SFX.recycle) window.Win98SFX.recycle();
          renderRecycle();
          showToast('[回收站] 已清空回收站，顺便帮你倒掉了 209 KB 过期焦虑 ^^');
        });
      }
      if (rcRestoreBtn) {
        rcRestoreBtn.addEventListener('click', () => {
          if (!rcIsEmpty) return;
          rcIsEmpty = false;
          try { localStorage.removeItem(RC_KEY); } catch (_) {}
          if (window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore();
          renderRecycle();
          showToast('[回收站] 已恢复 3 份怀旧草稿。');
        });
      }
      renderRecycle();
      makeWinDraggable(rcWin, rcBar);

      // 6e) Authentic Windows 98 Interactive MS-DOS Prompt (COMMAND.COM)
      const dosWin = document.getElementById('w98Dos');
      const dosBar = document.getElementById('dosTitlebar');
      const dosMinBtn = document.getElementById('dosMinBtn');
      const dosMaxBtn = document.getElementById('dosMaxBtn');
      const dosCloseBtn = document.getElementById('dosCloseBtn');
      const tbDosBtn = document.getElementById('tbDosBtn');
      const dosWrap = document.getElementById('dosWrap');
      const dosOut = document.getElementById('dosOut');
      const dosInput = document.getElementById('dosInput');
      const dosMatrixCv = document.getElementById('dosMatrix');
      let dosRunning = false;
      let dosBootedOnce = false;
      let dosHistory = [];
      let dosHistIdx = -1;
      let dosPingTimers = [];
      let matrixTimer = null;
      let matrixStartedAt = 0;

      function dosAppend(htmlStr) {
        if (!dosOut) return;
        const div = document.createElement('div');
        div.innerHTML = htmlStr;
        dosOut.appendChild(div);
        dosOut.scrollTop = dosOut.scrollHeight;
      }
      function clearDosTimers() {
        dosPingTimers.forEach((t) => clearTimeout(t));
        dosPingTimers = [];
      }
      function stopDosMatrix() {
        if (matrixTimer) { clearInterval(matrixTimer); matrixTimer = null; }
        if (dosMatrixCv) dosMatrixCv.classList.remove('show');
      }
      function startDosMatrix() {
        if (!dosMatrixCv || !dosWrap) return;
        stopDosMatrix();
        matrixStartedAt = Date.now();
        dosMatrixCv.classList.add('show');
        const w = dosMatrixCv.width = Math.max(240, dosWrap.clientWidth || 480);
        const h = dosMatrixCv.height = Math.max(160, dosWrap.clientHeight || 280);
        const ctx = dosMatrixCv.getContext('2d');
        const cols = Math.floor(w / 12);
        const drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -20));
        const chars = '01LINSO982005ABCDEF@#$%&*';
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, w, h);
        matrixTimer = setInterval(() => {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#22c55e';
          ctx.font = '12px monospace';
          for (let i = 0; i < drops.length; i++) {
            const ch = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(ch, i * 12, drops[i] * 14);
            if (drops[i] * 14 > h && Math.random() > 0.96) drops[i] = 0;
            drops[i]++;
          }
        }, 55);
      }
      if (dosMatrixCv) {
        dosMatrixCv.addEventListener('click', () => {
          stopDosMatrix();
          if (dosInput) dosInput.focus();
        });
      }
      function dosBanner() {
        dosAppend('<span class="dos-hi">Microsoft(R) Windows 98</span>');
        dosAppend('   (C)Copyright Microsoft Corp 1981-1998.  LiNSO ARCHIVE 98 [v2.2.0]');
        dosAppend('<span class="dos-grn">输入 help 查看可用指令（支持 dir / neofetch / ping / matrix / open）</span><br>');
      }
      function runDosCommand(raw) {
        const line = raw.trim();
        dosAppend('<span class="dos-hi">C:\\\\LiNSO_ARCHIVE&gt;</span> ' + escHtml(line));
        if (!line) return;
        dosHistory.push(line);
        if (dosHistory.length > 40) dosHistory.shift();
        dosHistIdx = dosHistory.length;
        const parts = line.split(/\\s+/);
        const cmd = parts[0].toLowerCase();
        const arg = parts.slice(1).join(' ');

        if (cmd === 'help' || cmd === '?') {
          dosAppend(
            '<span class="dos-cyn">可用指令清单：</span>\\n' +
            '  <span class="dos-ylw">dir</span>              列出全站文章与虚拟目录\\n' +
            '  <span class="dos-ylw">open &lt;编号/词&gt;</span>   直接打开指定文章（如 open 1）\\n' +
            '  <span class="dos-ylw">neofetch</span>         查看 LiNSO-Workstation 硬件档案\\n' +
            '  <span class="dos-ylw">ping</span>             测试连接 2005.linsovo.com\\n' +
            '  <span class="dos-ylw">type readme.txt</span>  读取 README_2005.txt\\n' +
            '  <span class="dos-ylw">matrix</span>           进入黑客帝国绿色代码雨（任意键退出）\\n' +
            '  <span class="dos-ylw">screensaver</span>      启动 Windows 98 星空穿越屏保\\n' +
            '  <span class="dos-ylw">winver / bsod / tada</span>  触发系统彩蛋\\n' +
            '  <span class="dos-ylw">ver / date / cls / exit</span>  版本、时间、清屏、退出'
          );
          return;
        }
        if (cmd === 'cls' || cmd === 'clear') {
          if (dosOut) dosOut.innerHTML = '';
          return;
        }
        if (cmd === 'ver') {
          dosAppend('<span class="dos-grn">Windows 98 [Version 4.10.2222 A] — LiNSO ARCHIVE 98 v2.2.0</span>');
          return;
        }
        if (cmd === 'date' || cmd === 'time') {
          const d = new Date();
          dosAppend('当前系统时间：' + escHtml(d.toLocaleString('zh-CN')) + '  (GMT+08:00 海口)');
          return;
        }
        if (cmd === 'dir' || cmd === 'ls') {
          dosAppend(' Volume in drive C is LINSO_98\\n Directory of C:\\\\LiNSO_ARCHIVE\\\\POSTS\\n');
          ALL_POSTS.forEach((p, i) => {
            const num = String(i + 1).padStart(2, '0');
            dosAppend('  <span class="dos-ylw">[' + num + ']</span> ' + escHtml(p.date) + '  &lt;' + escHtml(p.cat) + '&gt;  ' + escHtml(p.title));
          });
          dosAppend('\\n  ' + ALL_POSTS.length + ' File(s)   WMP64: 13 Track(s)   输入 <span class="dos-grn">open 1</span> 可直达对应文章');
          return;
        }
        if (cmd === 'open' || cmd === 'cd') {
          if (!arg) { dosAppend('<span class="dos-err">用法：open &lt;文章编号或关键词&gt;（先输入 dir 查看编号）</span>'); return; }
          const n = parseInt(arg, 10);
          let hit = null;
          if (!isNaN(n) && n >= 1 && n <= ALL_POSTS.length) hit = ALL_POSTS[n - 1];
          else {
            const q = arg.toLowerCase();
            hit = ALL_POSTS.find((p) => p.title.toLowerCase().includes(q) || p.url.toLowerCase().includes(q));
          }
          if (hit) {
            dosAppend('<span class="dos-grn">正在打开《' + escHtml(hit.title) + '》...</span>');
            setTimeout(() => { location.href = hit.url; }, 220);
          } else {
            dosAppend('<span class="dos-err">找不到匹配文章：' + escHtml(arg) + '</span>');
          }
          return;
        }
        if ((cmd === 'type' && arg.toLowerCase().includes('readme')) || cmd === 'readme') {
          const npPaper = document.getElementById('npPaper');
          dosAppend(escHtml(npPaper ? npPaper.textContent : 'README_2005.txt'));
          return;
        }
        if (cmd === 'neofetch' || cmd === 'sysinfo') {
          const runDays = document.getElementById('siteRunDays') ? document.getElementById('siteRunDays').textContent : '0001';
          dosAppend(
            '<span class="dos-cyn">   _____ ____</span>     <span class="dos-hi">linso@LiNSO-Workstation</span>\\n' +
            '<span class="dos-cyn">  |  _  |  _ |</span>    -----------------------\\n' +
            '<span class="dos-cyn">  |_| |_|_| |_|</span>   <span class="dos-ylw">OS:</span> Windows 98 SE × QQ 2005 (v2.2.0)\\n' +
            '<span class="dos-grn">  |  _  |  _ |</span>    <span class="dos-ylw">Host:</span> BEVERLY ITX / HP Dragonfly G2\\n' +
            '<span class="dos-grn">  |_| |_|_| |_|</span>   <span class="dos-ylw">CPU:</span> AMD Ryzen 7 5700X / i5-1135G7\\n' +
            '                  <span class="dos-ylw">GPU:</span> AMD Radeon RX 6600 XT\\n' +
            '                  <span class="dos-ylw">Mobile:</span> vivo S50 Pro mini / REDMI K Pad\\n' +
            '                  <span class="dos-ylw">Camera:</span> SONY A5000 / DJI Pocket 3\\n' +
            '                  <span class="dos-ylw">Uptime:</span> ' + escHtml(runDays) + ' days · ' + ALL_POSTS.length + ' posts'
          );
          return;
        }
        if (cmd === 'ping') {
          clearDosTimers();
          const host = arg || '2005.linsovo.com';
          dosAppend('Pinging ' + escHtml(host) + ' [20.05.12.05] with 32 bytes of data:');
          [17, 19, 16, 18].forEach((ms, i) => {
            dosPingTimers.push(setTimeout(() => {
              dosAppend('Reply from 20.05.12.05: bytes=32 <span class="dos-grn">time=' + ms + 'ms</span> TTL=98');
            }, (i + 1) * 320));
          });
          dosPingTimers.push(setTimeout(() => {
            dosAppend('Ping statistics: Sent = 4, Received = 4, Lost = 0 (0% loss) — <span class="dos-cyn">十七岁的夏天信号满格 ^^</span>');
          }, 1550));
          return;
        }
        if (cmd === 'matrix') {
          dosAppend('<span class="dos-grn">Entering The Matrix...（点击画面或按任意键退出）</span>');
          startDosMatrix();
          return;
        }
        if (cmd === 'winver') { openWinver(); return; }
        if (cmd === 'bsod') { document.getElementById('wvBsodBtn').click(); return; }
        if (cmd === 'tada') {
          if (window.Win98SFX && window.Win98SFX.tada) window.Win98SFX.tada();
          dosAppend('<span class="dos-ylw">Tada! ♪ 经典 Win98 欢呼音效已触发</span>');
          return;
        }
        if (cmd === 'screensaver' || cmd === 'screensaver.scr' || cmd === 'starfield' || cmd === 'starfield.scr' || cmd === 'ss' || (cmd === 'screen' && arg.toLowerCase() === 'saver')) {
          dosAppend('<span class="dos-grn">正在启动 Windows 98 星空穿越屏保...（移动鼠标或按任意键返回）</span>');
          openScreensaver();
          return;
        }
        if (cmd === 'exit' || cmd === 'quit') {
          closeDos();
          return;
        }
        dosAppend('<span class="dos-err">Bad command or file name: ' + escHtml(cmd) + '</span>（输入 help 查看指令）');
      }
      function syncDosTaskbar() {
        if (!tbDosBtn || !dosWin) return;
        tbDosBtn.classList.toggle('vis', dosRunning);
        tbDosBtn.classList.toggle('active', dosRunning && dosWin.classList.contains('open'));
      }
      function openDos() {
        if (!dosWin) return;
        const wasOpen = dosWin.classList.contains('open');
        const wasMinimized = dosRunning && !wasOpen;
        dosRunning = true;
        if (!dosBootedOnce) {
          dosBootedOnce = true;
          dosBanner();
        }
        if (wasMinimized) {
          animateFloatRestore(dosWin, dosBar, tbDosBtn, () => {
            if (dosInput) dosInput.focus();
          });
        } else {
          dosWin.style.visibility = '';
          dosWin.classList.add('open');
          bringFloatToFront(dosWin);
          setTimeout(() => { if (dosInput) dosInput.focus(); }, 40);
        }
        syncDosTaskbar();
        if (!wasOpen && window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore();
      }
      function minimizeDos() {
        if (!dosWin || !dosWin.classList.contains('open')) return;
        stopDosMatrix();
        if (window.Win98SFX && window.Win98SFX.minimize) window.Win98SFX.minimize();
        animateFloatMinimize(dosWin, dosBar, tbDosBtn);
        syncDosTaskbar();
      }
      function closeDos() {
        if (!dosWin) return;
        const wasVisible = dosWin.classList.contains('open');
        clearDosTimers();
        stopDosMatrix();
        dosRunning = false;
        dosWin.classList.remove('open', 'np-max', 'np-dragged');
        dosWin.style.visibility = '';
        dosWin.style.left = '';
        dosWin.style.top = '';
        if (dosMaxBtn) dosMaxBtn.innerHTML = ICON_WIN_MAX;
        syncDosTaskbar();
        if (wasVisible && window.Win98SFX && window.Win98SFX.minimize) window.Win98SFX.minimize();
      }
      if (dosMinBtn) dosMinBtn.addEventListener('click', minimizeDos);
      if (dosCloseBtn) dosCloseBtn.addEventListener('click', closeDos);
      if (tbDosBtn) {
        tbDosBtn.addEventListener('click', () => {
          if (dosWin && dosWin.classList.contains('open')) minimizeDos();
          else openDos();
        });
      }
      if (dosMaxBtn && dosWin) {
        dosMaxBtn.addEventListener('click', () => toggleFloatMax(dosWin, dosBar, dosMaxBtn));
      }
      if (dosWrap && dosInput) {
        dosWrap.addEventListener('click', () => {
          if (!matrixTimer) dosInput.focus();
        });
        dosInput.addEventListener('keydown', (e) => {
          if (matrixTimer) { e.preventDefault(); e.stopPropagation(); stopDosMatrix(); return; }
          if (e.key === 'Enter') {
            e.preventDefault();
            e.stopPropagation();
            const val = dosInput.value;
            dosInput.value = '';
            runDosCommand(val);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (dosHistory.length && dosHistIdx > 0) {
              dosHistIdx--;
              dosInput.value = dosHistory[dosHistIdx];
            }
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (dosHistIdx < dosHistory.length - 1) {
              dosHistIdx++;
              dosInput.value = dosHistory[dosHistIdx];
            } else {
              dosHistIdx = dosHistory.length;
              dosInput.value = '';
            }
          } else if (e.ctrlKey && e.key.toLowerCase() === 'c') {
            clearDosTimers();
            dosAppend('^C');
          }
        });
      }
      makeWinDraggable(dosWin, dosBar);

      // 6f) Authentic Windows 98 Starfield Screensaver (Manual Trigger + 3-Min Idle Auto-Launch)
      const ssEl = document.getElementById('w98Screensaver');
      const ssCanvas = document.getElementById('ssCanvas');
      let ssRaf = null;
      let ssOpenAt = 0;
      let ssLastPtr = null;
      let ssIdleTimer = null;

      function closeScreensaver() {
        if (!ssEl || !ssEl.classList.contains('open')) return;
        ssEl.classList.remove('open');
        if (ssRaf) { cancelAnimationFrame(ssRaf); ssRaf = null; }
        ssLastPtr = null;
        resetSsIdle();
        if (dosWin && dosWin.classList.contains('open') && dosInput) {
          setTimeout(() => dosInput.focus(), 30);
        }
      }
      function openScreensaver() {
        if (!ssEl || !ssCanvas || ssEl.classList.contains('open')) return;
        closeStartMenu();
        if (typeof hideCtx === 'function') hideCtx();
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        ssEl.classList.add('open');
        ssOpenAt = Date.now();
        ssLastPtr = null;
        const ctx = ssCanvas.getContext('2d');
        let w = ssCanvas.width = window.innerWidth;
        let h = ssCanvas.height = window.innerHeight;
        const COUNT = 220;
        const stars = Array.from({ length: COUNT }, () => ({
          x: (Math.random() - 0.5) * w,
          y: (Math.random() - 0.5) * h,
          z: Math.random() * w + 1
        }));
        const draw = () => {
          if (!ssEl.classList.contains('open')) return;
          if (ssCanvas.width !== window.innerWidth || ssCanvas.height !== window.innerHeight) {
            w = ssCanvas.width = window.innerWidth;
            h = ssCanvas.height = window.innerHeight;
          }
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, w, h);
          const cx = w * 0.5, cy = h * 0.5;
          for (let i = 0; i < COUNT; i++) {
            const st = stars[i];
            st.z -= 5.2;
            if (st.z <= 2) {
              st.x = (Math.random() - 0.5) * w;
              st.y = (Math.random() - 0.5) * h;
              st.z = w;
            }
            const k = 260 / st.z;
            const px = Math.round(st.x * k + cx);
            const py = Math.round(st.y * k + cy);
            if (px < 0 || px >= w || py < 0 || py >= h) {
              st.z = w;
              continue;
            }
            const ratio = 1 - st.z / w;
            const sz = ratio > 0.78 ? 3 : (ratio > 0.45 ? 2 : 1);
            ctx.fillStyle = ratio > 0.72 ? '#ffffff' : (ratio > 0.35 ? '#cbd5e1' : '#64748b');
            ctx.fillRect(px, py, sz, sz);
          }
          ssRaf = requestAnimationFrame(draw);
        };
        ssRaf = requestAnimationFrame(draw);
      }
      if (ssEl) {
        ssEl.addEventListener('pointerdown', (e) => {
          if (Date.now() - ssOpenAt < 350) return;
          e.preventDefault();
          closeScreensaver();
        });
        ssEl.addEventListener('pointermove', (e) => {
          if (Date.now() - ssOpenAt < 650) return;
          if (!ssLastPtr) { ssLastPtr = { x: e.clientX, y: e.clientY }; return; }
          if (Math.hypot(e.clientX - ssLastPtr.x, e.clientY - ssLastPtr.y) > 14) {
            closeScreensaver();
          }
        });
      }
      function canAutoScreensaver() {
        if (document.hidden) return false;
        if (ssEl && ssEl.classList.contains('open')) return false;
        if (document.querySelector('.modal-bg.open, .w98-bsod.open, .w98-shutdown.open, .w98-gray-fade.open, .w98-bios.show, .w98-boot.show')) return false;
        return true;
      }
      function resetSsIdle() {
        if (ssIdleTimer) clearTimeout(ssIdleTimer);
        ssIdleTimer = setTimeout(() => {
          if (canAutoScreensaver()) openScreensaver();
        }, 180000);
      }
      ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => {
        document.addEventListener(ev, resetSsIdle, { passive: true });
      });
      resetSsIdle();

      // 6g) System Tray 56K Modem & Volume Speaker Controls
      const trayModemBtn = document.getElementById('trayModem');
      const trayVolBtn = document.getElementById('trayVol');
      const trayVolImg = document.getElementById('trayVolImg');
      const VOL_ICO_ON = '/img/win98/loudspeaker_rays-1.png?v=2.2.0';
      const VOL_ICO_MUTE = '/img/win98/loudspeaker_muted-1.png?v=2.2.0';
      function syncTrayModemTip() {
        if (!trayModemBtn) return;
        const d = document.getElementById('siteRunDays') ? document.getElementById('siteRunDays').textContent : '0001';
        trayModemBtn.title = '56K 拨号已连接 (50.6 Kbps) · 站点已运行 ' + d + ' 天';
      }
      syncTrayModemTip();
      if (trayModemBtn) {
        trayModemBtn.addEventListener('click', () => {
          const d = document.getElementById('siteRunDays') ? document.getElementById('siteRunDays').textContent : '0001';
          showToast('📡 56K V.90 拨号已连接 (50.6 Kbps) · 站点已稳定运行 ' + d + ' 天');
        });
      }
      function syncTrayVol(detail) {
        if (!trayVolBtn) return;
        const info = detail || (window.WMP64 && window.WMP64.getCurrentTrack ? window.WMP64.getCurrentTrack() : null);
        if (!info) return;
        const muted = !!info.muted;
        const playing = !!info.playing && !muted;
        trayVolBtn.classList.toggle('muted', muted);
        trayVolBtn.classList.toggle('playing', playing);
        if (trayVolImg) trayVolImg.src = muted ? VOL_ICO_MUTE : VOL_ICO_ON;
        const pct = Math.round((typeof info.volume === 'number' ? info.volume : 0.25) * 100);
        trayVolBtn.title = muted ? 'WMP 6.4 已静音（点击恢复声音）' : ('WMP 6.4 音量 ' + pct + '%（点击静音）');
      }
      window.addEventListener('wmp64:trackChange', (e) => syncTrayVol(e.detail));
      syncTrayVol();
      if (trayVolBtn) {
        trayVolBtn.addEventListener('click', () => {
          if (window.WMP64 && window.WMP64.toggleMute) {
            const muted = window.WMP64.toggleMute();
            const pct = Math.round((window.WMP64.getVolume ? window.WMP64.getVolume() : 0.25) * 100);
            if (window.Win98SFX && window.Win98SFX.click) window.Win98SFX.click();
            showToast(muted ? '[音量控制] WMP 6.4 已静音' : ('[音量控制] WMP 6.4 已恢复音量 (' + pct + '%)'));
          }
        });
      }
      dIcons.forEach((btn) => {
        let lastPtrType = 'mouse';
        btn.addEventListener('pointerdown', (e) => {
          lastPtrType = e.pointerType || 'mouse';
        });
        btn.addEventListener('click', (e) => {
          // Touch tap or keyboard Enter/Space opens directly on click (avoids pointerup->click ghost-closing modals)
          if (lastPtrType === 'touch' || e.detail === 0) {
            lastPtrType = 'mouse';
            openDesktopIcon(btn.dataset.dicon);
            return;
          }
          clearDIconSel();
          btn.classList.add('selected');
        });
        btn.addEventListener('dblclick', () => openDesktopIcon(btn.dataset.dicon));
      });
      document.addEventListener('click', (e) => {
        if (e.target === document.body || e.target === document.documentElement) clearDIconSel();
      });
      const ICON_WIN_MAX = '<svg viewBox="0 0 9 9" fill="#000"><path d="M0 0h9v9H0V0zm1 2v6h7V2H1z"/></svg>';
      const ICON_WIN_UNMAX = '<svg viewBox="0 0 9 9" fill="#000"><path d="M2 0h7v6H7v3H0V3h2V0zm1 2v1h4v2h1V2H3zM1 5v3h5V5H1z"/></svg>';
      if (maxBtnMain && mainFrame) {
        maxBtnMain.addEventListener('click', () => {
          const fromRect = mainTitlebarEl ? mainTitlebarEl.getBoundingClientRect() : null;
          const willMax = !mainFrame.classList.contains('maximized');
          mainFrame.classList.toggle('maximized', willMax);
          const toRect = mainTitlebarEl ? mainTitlebarEl.getBoundingClientRect() : null;
          mainFrame.classList.toggle('maximized', !willMax);
          if (window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore();
          const applyMax = () => {
            mainFrame.classList.toggle('maximized', willMax);
            maxBtnMain.innerHTML = willMax ? ICON_WIN_UNMAX : ICON_WIN_MAX;
            maxBtnMain.title = willMax ? '还原窗口大小' : '最大化 / 还原';
          };
          if (fromRect && toRect && fromRect.width > 0 && toRect.width > 0) {
            animateWin98Bar(fromRect, toRect, applyMax);
          } else {
            applyMax();
          }
        });
      }

      // 7) Authentic Win98 Desktop Context Menu + On-Demand Crisp Wallpaper Switcher
      const WP_KEY = 'w98-wallpaper';
      const WALLPAPERS = {
        default: { name: 'Windows 98 默认', url: '' },
        setup:   { name: 'Windows 95',     url: '/img/wallpapers/wp-win95.png?v=2.2.0' },
        clouds:  { name: 'Windows 98',     url: '/img/wallpapers/wp-win98.jpg?v=2.2.0' },
        winme:   { name: 'Windows Me',     url: '/img/wallpapers/wp-winme.jpg?v=2.2.0' },
        bliss:   { name: 'Windows XP',     url: '/img/wallpapers/wp-winxp.jpg?v=2.2.0' }
      };
      const WP_POOL = ['setup', 'clouds', 'winme', 'bliss'];
      let currentWp = 'default';
      const wpImgEl = document.getElementById('w98WpImg');
      const ctxMenu = document.getElementById('w98CtxMenu');
      const ctxWpWrap = document.getElementById('ctxWpWrap');
      const ctxWpTrigger = document.getElementById('ctxWpTrigger');
      function syncWpChecks() {
        if (!ctxMenu) return;
        ctxMenu.querySelectorAll('[data-wp]').forEach((btn) => {
          const chk = btn.querySelector('.w98-wp-chk');
          if (chk) chk.textContent = btn.dataset.wp === currentWp ? '✓' : '';
        });
      }
      function applyWallpaper(id, save, notify) {
        const key = WALLPAPERS[id] ? id : 'default';
        currentWp = key;
        const info = WALLPAPERS[key];
        if (info.url && wpImgEl) {
          wpImgEl.src = info.url;
          document.body.classList.add('has-wallpaper');
        } else {
          if (wpImgEl) wpImgEl.removeAttribute('src');
          document.body.classList.remove('has-wallpaper');
        }
        syncWpChecks();
        if (save) {
          try {
            if (key === 'default') localStorage.removeItem(WP_KEY);
            else localStorage.setItem(WP_KEY, key);
          } catch (_) {}
        }
        if (notify) {
          if (window.Win98SFX && window.Win98SFX.chime) window.Win98SFX.chime();
          showToast('[桌面壁纸] 已切换为 ' + info.name);
        }
      }
      try {
        const savedWp = localStorage.getItem(WP_KEY);
        if (savedWp && WALLPAPERS[savedWp]) applyWallpaper(savedWp, false, false);
        else syncWpChecks();
      } catch (_) { syncWpChecks(); }

      const hideCtx = () => {
        if (ctxMenu) ctxMenu.classList.remove('open');
        if (ctxWpWrap) ctxWpWrap.classList.remove('sub-open');
      };
      document.addEventListener('contextmenu', (e) => {
        if (!ctxMenu) return;
        if (e.target !== document.body && e.target !== document.documentElement) return;
        e.preventDefault();
        if (ctxWpWrap) ctxWpWrap.classList.remove('sub-open');
        ctxMenu.classList.add('open');
        const mw = ctxMenu.offsetWidth || 180;
        const mh = ctxMenu.offsetHeight || 220;
        const x = Math.min(e.clientX, window.innerWidth - mw - 8);
        const y = Math.min(e.clientY, window.innerHeight - mh - 8);
        ctxMenu.style.left = Math.max(8, x) + 'px';
        ctxMenu.style.top = Math.max(8, y) + 'px';
        if (ctxWpWrap) {
          ctxWpWrap.classList.toggle('flip-left', Math.max(8, x) + mw + 190 > window.innerWidth);
        }
        if (window.Win98SFX && window.Win98SFX.click) window.Win98SFX.click();
      });
      if (ctxWpTrigger && ctxWpWrap) {
        ctxWpTrigger.addEventListener('click', (e) => {
          e.stopPropagation();
          ctxWpWrap.classList.toggle('sub-open');
        });
      }
      document.addEventListener('click', (e) => {
        if (ctxMenu && ctxMenu.classList.contains('open') && !ctxMenu.contains(e.target)) hideCtx();
        if (startMenuEl && startMenuEl.classList.contains('open') && !startMenuEl.contains(e.target) && e.target !== startBtnEl && !(startBtnEl && startBtnEl.contains(e.target))) closeStartMenu();
      });
      if (ctxMenu) {
        ctxMenu.querySelectorAll('.w98-ctx-item[data-act]').forEach((item) => {
          item.addEventListener('click', () => {
            const act = item.dataset.act;
            hideCtx();
            if (act === 'refresh') location.reload();
            else if (act === 'light') { if (window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore(); toggleMode(); }
            else if (act === 'crt') setCrt(!document.body.classList.contains('crt-on'));
            else if (act === 'screensaver') openScreensaver();
            else if (act === 'winver') openWinver();
            else if (act === 'bsod') document.getElementById('wvBsodBtn').click();
            else if (act === 'reboot') openReboot();
          });
        });
        ctxMenu.querySelectorAll('.w98-ctx-item[data-wp]').forEach((item) => {
          item.addEventListener('click', (e) => {
            e.stopPropagation();
            const wp = item.dataset.wp;
            hideCtx();
            if (wp === 'random') {
              const pool = WP_POOL.filter((k) => k !== currentWp);
              const next = pool[Math.floor(Math.random() * pool.length)] || WP_POOL[0];
              applyWallpaper(next, true, true);
            } else {
              applyWallpaper(wp, true, true);
            }
          });
        });
      }

      // 8) Page Visibility Tab Title Easter Egg
      const origTitle = document.title;
      let titleTimer = null;
      document.addEventListener('visibilitychange', () => {
        if (titleTimer) { clearTimeout(titleTimer); titleTimer = null; }
        if (document.hidden) {
          document.title = '(-ω-) 泠潇在 2005 年等你回来...';
        } else {
          document.title = '(｡•̀ᴗ-)✧ 欢迎回到 2005！';
          titleTimer = setTimeout(() => { document.title = origTitle; }, 2000);
        }
      });

      // 8b) Authentic Windows 98 Welcome Screen (WELCOME.EXE, On-Demand via Start Menu or Desktop)
      const welModal = document.getElementById('welModal');
      const welStageTitle = document.getElementById('welStageTitle');
      const welStageDesc = document.getElementById('welStageDesc');
      const welStageHint = document.getElementById('welStageHint');
      const welStageWatermark = document.getElementById('welStageWatermark');
      const WEL_DEFAULT = {
        title: '欢迎使用 LiNSO ARCHIVE 98',
        desc: '欢迎来到泠潇的千禧复古电子档案室！这里收录了数码冷饭测评、硬件折腾记录与碎碎念，外覆 Windows 98 SE × QQ 2005 原味外壳。<br><br>将鼠标移到左侧「目录」各项上查看说明，点击即可直达对应功能。',
        hint: '提示：请不要害怕让我们相遇的这个世界 ^^',
        ico: '/img/favicon.png?v=2.2.0'
      };
      const WEL_ITEMS = {
        about: {
          title: '认识本站与作者',
          desc: '了解站长泠潇（Linso / linsovo）的自我介绍、正在做的事、技能树与联系方式，或者顺路翻一翻开篇碎碎念《LiNSO Starter Edition》。',
          hint: '点击左侧此项，前往「关于我」页面 >>',
          ico: '/img/win98/users-2.png?v=2.2.0'
        },
        friends: {
          title: '连接到网上邻居',
          desc: '想和同样热爱折腾的个人博客交换友链吗？打开「网上邻居向导」，一键复制本站友链信息，或填写你的站点资料直接生成申请邮件。',
          hint: '点击左侧此项，打开「网上邻居向导」>>',
          ico: '/img/win98/network-neighborhood.png?v=2.2.0'
        },
        discover: {
          title: '探索 98 主题彩蛋',
          desc: '整张桌面藏了不少 1998–2005 的小机关：双击标题栏打开 winver.exe 与 LINSO.VXD 蓝屏测试、点击徽章墙开关 CRT 显像管滤镜、把主窗最小化翻桌面图标，或在 Ctrl+K 搜索里输入 cmd / tada / bsod！',
          hint: '点击左侧此项，立即体验 winver.exe >>',
          ico: '/img/win98/win98-flag.png'
        },
        music: {
          title: '开启千禧音乐电台',
          desc: '右侧停靠着 Windows Media Player 6.4 播放器，精选 13 首 1999–2011 年代复古金曲（宇多田光、梁静茹、孙燕姿、BoA、Britney、S.H.E 等），支持切页自动续播与马赛克专辑封面。',
          hint: '点击左侧此项，立即播放并定位到 WMP 6.4 >>',
          ico: '/img/win98/wmp64-icon.png?v=2.2.0'
        }
      };
      function renderWelcomeStage(info) {
        if (!info) return;
        if (welStageTitle) welStageTitle.textContent = info.title;
        if (welStageDesc) welStageDesc.innerHTML = info.desc;
        if (welStageHint) welStageHint.textContent = info.hint;
        if (welStageWatermark) welStageWatermark.src = info.ico;
      }
      function openWelcome(playChime) {
        if (!welModal) return;
        renderWelcomeStage(WEL_DEFAULT);
        welModal.querySelectorAll('.wel-item').forEach((b) => b.classList.remove('active'));
        if (playChime && window.Win98SFX && window.Win98SFX.chime) window.Win98SFX.chime();
        welModal.classList.add('open');
      }
      function closeWelcome() {
        if (welModal) welModal.classList.remove('open');
      }
      if (welModal) {
        document.getElementById('welCloseTop').addEventListener('click', closeWelcome);
        document.getElementById('welCloseBtn').addEventListener('click', closeWelcome);
        welModal.addEventListener('click', (e) => { if (e.target === welModal) closeWelcome(); });
        const welNav = welModal.querySelector('.wel-nav');
        if (welNav) {
          welNav.addEventListener('mouseleave', () => {
            welModal.querySelectorAll('.wel-item').forEach((b) => b.classList.remove('active'));
            renderWelcomeStage(WEL_DEFAULT);
          });
        }
        welModal.querySelectorAll('.wel-item[data-wel]').forEach((btn) => {
          const k = btn.dataset.wel;
          const activate = () => {
            welModal.querySelectorAll('.wel-item').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderWelcomeStage(WEL_ITEMS[k]);
          };
          btn.addEventListener('mouseenter', activate);
          btn.addEventListener('focus', activate);
          btn.addEventListener('click', () => {
            closeWelcome();
            if (k === 'about') { location.href = '/about/'; return; }
            if (k === 'friends') { openAddLink(); return; }
            if (k === 'discover') { openWinver(); return; }
            if (k === 'music') {
              restoreWin();
              const dock = document.getElementById('wmpHomeDock');
              if (dock && dock.scrollIntoView) {
                setTimeout(() => dock.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
              }
              const info = window.WMP64 && window.WMP64.getCurrentTrack ? window.WMP64.getCurrentTrack() : null;
              const playBtn = document.getElementById('wmpPlay');
              if (playBtn && (!info || !info.playing)) playBtn.click();
            }
          });
        });
      }

      document.addEventListener('keydown', (e) => {
        if (ssEl && ssEl.classList.contains('open')) {
          if (Date.now() - ssOpenAt < 220) return;
          e.preventDefault();
          closeScreensaver();
          return;
        }
        if (sdEl.classList.contains('open')) { e.preventDefault(); closeSd(); return; }
        if (bsodEl.classList.contains('open')) {
          e.preventDefault();
          e.stopPropagation();
          if (Date.now() - bsodOpenedAt < 300) return;
          closeBsod();
          return;
        }
        if (matrixTimer) {
          if (Date.now() - matrixStartedAt < 180) return;
          e.preventDefault();
          stopDosMatrix();
          if (dosInput) dosInput.focus();
          return;
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
        if (e.key === 'Escape') { closeStartMenu(); hideCtx(); close(); closeSearch(); closeAddLink(); closeWelcome(); closeWinver(); closeQ(); closeReboot(); closeNotepad(); closeRecycle(); closeDos(); }
      });
    })();
  </script>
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
  <link rel="icon" href="/img/favicon.png?v=2.2.0">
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
  <link rel="stylesheet" href="/css/win98-home.css?v=2.2.0">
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
