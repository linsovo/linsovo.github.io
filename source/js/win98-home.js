/* ============================================================
   LiNSO ARCHIVE 98 — Homepage Interactive Desktop Engine
   Externalized for browser cacheability (?v=2.3.0)
   ============================================================ */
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
  const HOME_DATA = window.__W98_HOME_DATA__ || {};
 POSTS = Array.isArray(HOME_DATA.posts) ? HOME_DATA.posts : [];
 ALL_POSTS = Array.isArray(HOME_DATA.allPosts) ? HOME_DATA.allPosts : [];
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
        content: (el.querySelector('content') && el.querySelector('content').textContent || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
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
    return '你好泠潇，想和你交换友链！\n\n站名：' + n + '\n网址：' + u + '\n头像：' + a + '\n简介：' + d + '\n\n我已将 LiNSO ARCHIVE 98 添加到我的友链页面。';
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
      { t: '在线', ico: '/img/qq/st-online.png?v=2.3.0' },
      { t: '忙碌', ico: '/img/qq/st-busy.png?v=2.3.0' },
      { t: '离开', ico: '/img/qq/st-away.png?v=2.3.0' },
      { t: '隐身', ico: '/img/qq/st-invisible.png?v=2.3.0' }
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
          showToast((info.playing ? '正在播放：' : '已暂停：') + info.label, '<img class="w98-toast-ico" src="/img/win98/wmp64-icon.png?v=2.3.0" alt="">' + stateSvg);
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
  const RC_ICO_FULL = '/img/win98/recycle_bin_full_cool-0.png?v=2.3.0';
  const RC_ICO_EMPTY = '/img/win98/recycle_bin_empty_cool-0.png?v=2.3.0';
  const RC_DEFAULT_ITEMS = [
    { name: '未发布的鸽子测评_v3_最终版.doc', loc: 'C:\\我的文档', size: '128 KB', ico: '/img/win98/write_wordpad-0.png?v=2.3.0', tip: '咕咕咕…寒假一定发，真的！(｡•̀ᴗ-)✧' },
    { name: '2005年的烦恼.tmp', loc: 'C:\\WINDOWS\\Temp', size: '64 KB', ico: '/img/win98/file_lines-0.png', tip: '已过期的临时烦恼文件，建议点击「清空回收站」直接倒掉。' },
    { name: '半夜三点的胡思乱想.txt', loc: 'C:\\桌面', size: '17 KB', ico: '/img/win98/notepad_file-0.png?v=2.3.0', tip: '来自凌晨 03:00 的草稿：早点睡觉比啥都强。' }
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
    dosAppend('   (C)Copyright Microsoft Corp 1981-1998.  LiNSO ARCHIVE 98 [v2.3.0]');
    dosAppend('<span class="dos-grn">输入 help 查看可用指令（支持 dir / neofetch / ping / matrix / open）</span><br>');
  }
  function runDosCommand(raw) {
    const line = raw.trim();
    dosAppend('<span class="dos-hi">C:\\LiNSO_ARCHIVE&gt;</span> ' + escHtml(line));
    if (!line) return;
    dosHistory.push(line);
    if (dosHistory.length > 40) dosHistory.shift();
    dosHistIdx = dosHistory.length;
    const parts = line.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    if (cmd === 'help' || cmd === '?') {
      dosAppend(
        '<span class="dos-cyn">可用指令清单：</span>\n' +
        '  <span class="dos-ylw">dir</span>              列出全站文章与虚拟目录\n' +
        '  <span class="dos-ylw">open &lt;编号/词&gt;</span>   直接打开指定文章（如 open 1）\n' +
        '  <span class="dos-ylw">neofetch</span>         查看 LiNSO-Workstation 硬件档案\n' +
        '  <span class="dos-ylw">ping</span>             测试连接 2005.linsovo.com\n' +
        '  <span class="dos-ylw">type readme.txt</span>  读取 README_2005.txt\n' +
        '  <span class="dos-ylw">matrix</span>           进入黑客帝国绿色代码雨（任意键退出）\n' +
        '  <span class="dos-ylw">screensaver</span>      启动 Windows 98 星空穿越屏保\n' +
        '  <span class="dos-ylw">winver / bsod / tada</span>  触发系统彩蛋\n' +
        '  <span class="dos-ylw">ver / date / cls / exit</span>  版本、时间、清屏、退出'
      );
      return;
    }
    if (cmd === 'cls' || cmd === 'clear') {
      if (dosOut) dosOut.innerHTML = '';
      return;
    }
    if (cmd === 'ver') {
      dosAppend('<span class="dos-grn">Windows 98 [Version 4.10.2222 A] — LiNSO ARCHIVE 98 v2.3.0</span>');
      return;
    }
    if (cmd === 'date' || cmd === 'time') {
      const d = new Date();
      dosAppend('当前系统时间：' + escHtml(d.toLocaleString('zh-CN')) + '  (GMT+08:00 海口)');
      return;
    }
    if (cmd === 'dir' || cmd === 'ls') {
      dosAppend(' Volume in drive C is LINSO_98\n Directory of C:\\LiNSO_ARCHIVE\\POSTS\n');
      ALL_POSTS.forEach((p, i) => {
        const num = String(i + 1).padStart(2, '0');
        dosAppend('  <span class="dos-ylw">[' + num + ']</span> ' + escHtml(p.date) + '  &lt;' + escHtml(p.cat) + '&gt;  ' + escHtml(p.title));
      });
      dosAppend('\n  ' + ALL_POSTS.length + ' File(s)   WMP64: 13 Track(s)   输入 <span class="dos-grn">open 1</span> 可直达对应文章');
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
        '<span class="dos-cyn">   _____ ____</span>     <span class="dos-hi">linso@LiNSO-Workstation</span>\n' +
        '<span class="dos-cyn">  |  _  |  _ |</span>    -----------------------\n' +
        '<span class="dos-cyn">  |_| |_|_| |_|</span>   <span class="dos-ylw">OS:</span> Windows 98 SE × QQ 2005 (v2.3.0)\n' +
        '<span class="dos-grn">  |  _  |  _ |</span>    <span class="dos-ylw">Host:</span> BEVERLY ITX / HP Dragonfly G2\n' +
        '<span class="dos-grn">  |_| |_|_| |_|</span>   <span class="dos-ylw">CPU:</span> AMD Ryzen 7 5700X / i5-1135G7\n' +
        '                  <span class="dos-ylw">GPU:</span> AMD Radeon RX 6600 XT\n' +
        '                  <span class="dos-ylw">Mobile:</span> vivo S50 Pro mini / REDMI K Pad\n' +
        '                  <span class="dos-ylw">Camera:</span> SONY A5000 / DJI Pocket 3\n' +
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
  const VOL_ICO_ON = '/img/win98/loudspeaker_rays-1.png?v=2.3.0';
  const VOL_ICO_MUTE = '/img/win98/loudspeaker_muted-1.png?v=2.3.0';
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
    setup:   { name: 'Windows 95',     url: '/img/wallpapers/wp-win95.png?v=2.3.0' },
    clouds:  { name: 'Windows 98',     url: '/img/wallpapers/wp-win98.jpg?v=2.3.0' },
    winme:   { name: 'Windows Me',     url: '/img/wallpapers/wp-winme.jpg?v=2.3.0' },
    bliss:   { name: 'Windows XP',     url: '/img/wallpapers/wp-winxp.jpg?v=2.3.0' }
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
    ico: '/img/favicon.png?v=2.3.0'
  };
  const WEL_ITEMS = {
    about: {
      title: '认识本站与作者',
      desc: '了解站长泠潇（Linso / linsovo）的自我介绍、正在做的事、技能树与联系方式，或者顺路翻一翻开篇碎碎念《LiNSO Starter Edition》。',
      hint: '点击左侧此项，前往「关于我」页面 >>',
      ico: '/img/win98/users-2.png?v=2.3.0'
    },
    friends: {
      title: '连接到网上邻居',
      desc: '想和同样热爱折腾的个人博客交换友链吗？打开「网上邻居向导」，一键复制本站友链信息，或填写你的站点资料直接生成申请邮件。',
      hint: '点击左侧此项，打开「网上邻居向导」>>',
      ico: '/img/win98/network-neighborhood.png?v=2.3.0'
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
      ico: '/img/win98/wmp64-icon.png?v=2.3.0'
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

  // ============================================================
  // QQ 2005 Guestbook (Stepped Auto-Scroll + Turnstile + Admin)
  // ============================================================
  let closeGbModal = function () {};
  (function initGuestbook() {
    const gbFeed = document.getElementById('gbFeed');
    const gbForm = document.getElementById('gbForm');
    const gbNick = document.getElementById('gbNick');
    const gbMsg = document.getElementById('gbMsg');
    const gbHp = document.getElementById('gbHp');
    const gbSendBtn = document.getElementById('gbSendBtn');
    const gbChar = document.getElementById('gbChar');
    const gbCount = document.getElementById('gbCount');
    const gbStatusTxt = document.getElementById('gbStatusTxt');
    const gbPrevBtn = document.getElementById('gbPrevBtn');
    const gbNextBtn = document.getElementById('gbNextBtn');
    const gbPauseBtn = document.getElementById('gbPauseBtn');
    const gbTitlebar = document.getElementById('gbTitlebar');
    const gbLimitMeta = document.getElementById('gbLimitMeta');
    const gbAdminToggle = document.getElementById('gbAdminToggle');
    const gbModal = document.getElementById('gbModal');
    if (!gbFeed || !gbForm || !gbModal) return;

    const cfg = Object.assign(
      { apiBase: '', turnstileSiteKey: '', maxLen: 100, dailyLimit: 3, stepIntervalMs: 3600 },
      HOME_DATA.guestbook || {}
    );
    const apiBase = String(cfg.apiBase || '').replace(/\/+$/, '');
    const isLocalPreview = !apiBase;

    const gbModalTitle = document.getElementById('gbModalTitle');
    const gbPreview = document.getElementById('gbPreview');
    const gbPrevNick = document.getElementById('gbPrevNick');
    const gbPrevMsg = document.getElementById('gbPrevMsg');
    const gbVerifyBox = document.getElementById('gbVerifyBox');
    const gbVerifyTip = document.getElementById('gbVerifyTip');
    const gbTurnstileMount = document.getElementById('gbTurnstileMount');
    const gbAdminPanel = document.getElementById('gbAdminPanel');
    const gbAdminKeyInput = document.getElementById('gbAdminKeyInput');
    const gbModalErr = document.getElementById('gbModalErr');
    const gbConfirmBtn = document.getElementById('gbConfirmBtn');
    const gbCancelBtn = document.getElementById('gbCancelBtn');
    const gbCloseTop = document.getElementById('gbCloseTop');

    const LOCAL_STORE_KEY = 'w98-gb-preview-msgs-v1';
    const LOCAL_RATE_KEY = 'w98-gb-preview-rate-v1';
    const ADMIN_KEY_SESSION = 'w98-gb-admin-key';

    const SEED_MESSAGES = [
      { id: 'seed-1', nick: '泠潇', is_host: 1, created_at: '2026-12-20 22:00', content: '欢迎来到 LiNSO ARCHIVE 98！欢迎在这里留个脚印，顺便听听右边 WMP 6.4 的歌单~' },
      { id: 'seed-2', nick: 'Aloe', is_host: 0, created_at: '2026-12-20 22:14', content: '这版 Win98 皮肤的 1px 像素指针和 AMIBIOS 自检太有味儿了，串门打卡！' },
      { id: 'seed-3', nick: 'Clover Yan', is_host: 0, created_at: '2026-12-20 22:28', content: '看到左下角日期时钟下面终于有新邻居了，提前占个前排沙发。' },
      { id: 'seed-4', nick: '奔腾III 800MHz', is_host: 0, created_at: '2026-12-20 22:41', content: '从 B 站程泠潇Lab 摸过来的，P30 那篇冷饭测评写得很戳老旗舰党。' },
      { id: 'seed-5', nick: '千禧冲浪手', is_host: 0, created_at: '2026-12-20 23:01', content: '踩一踩空间！逐条切换加上悬停暂停比匀速滚舒服太多了。' }
    ];

    let messages = [];
    let manualPaused = false;
    let hoverPaused = false;
    let inputPaused = false;
    let modalMode = 'post'; // 'post' | 'admin'
    let pendingPayload = null;
    let verifyToken = '';
    let tsWidgetId = null;
    let tsScriptPromise = null;
    let stepTimer = null;
    let animRaf = 0;
    let wheelCooldownUntil = 0;
    let submitting = false;

    const prefersReducedMotion = () =>
      Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const escHtml = (s) =>
      String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const getAdminKey = () => {
      try { return sessionStorage.getItem(ADMIN_KEY_SESSION) || ''; } catch (_) { return ''; }
    };
    const setAdminKey = (val) => {
      try {
        if (val) sessionStorage.setItem(ADMIN_KEY_SESSION, val);
        else sessionStorage.removeItem(ADMIN_KEY_SESSION);
      } catch (_) {}
      syncAdminUi();
    };

    const getTodayCst = () => {
      const d = new Date(Date.now() + 8 * 3600 * 1000);
      return d.toISOString().slice(0, 10);
    };
    const formatShortTime = (raw) => {
      const s = String(raw || '');
      if (s.length >= 16) return s.slice(5, 16);
      return s;
    };
    const nowCstFull = () => {
      const d = new Date(Date.now() + 8 * 3600 * 1000);
      return d.toISOString().slice(0, 16).replace('T', ' ');
    };

    // Keep both nickname and message inputs empty by default
    if (gbNick) gbNick.value = '';
    if (gbMsg) gbMsg.value = '';

    function syncAdminUi() {
      const unlocked = Boolean(getAdminKey());
      if (gbAdminToggle) {
        gbAdminToggle.hidden = !unlocked;
        gbAdminToggle.classList.toggle('unlocked', unlocked);
        gbAdminToggle.textContent = '站长模式(已解锁)';
      }
      if (gbLimitMeta) {
        gbLimitMeta.hidden = unlocked;
      }
      renderMessages();
    }

    function updateCharCount() {
      if (!gbMsg || !gbChar) return;
      const len = gbMsg.value.length;
      gbChar.textContent = len + '/' + cfg.maxLen;
      gbChar.classList.toggle('near', len >= Math.floor(cfg.maxLen * 0.85) && len < cfg.maxLen);
      gbChar.classList.toggle('full', len >= cfg.maxLen);
    }
    if (gbMsg) {
      gbMsg.setAttribute('maxlength', String(cfg.maxLen));
      gbMsg.addEventListener('input', updateCharCount);
      updateCharCount();
    }

    function updateStatusText() {
      if (!gbStatusTxt) return;
      const suffix = isLocalPreview ? ' [本地预览]' : '';
      if (prefersReducedMotion()) {
        gbStatusTxt.textContent = '⏹ 已遵循系统减弱动态效果' + suffix;
        return;
      }
      if (manualPaused) {
        gbStatusTxt.textContent = '⏸ 已手动暂停轮播' + suffix;
      } else if (hoverPaused || inputPaused || gbModal.classList.contains('open')) {
        gbStatusTxt.textContent = '⏸ 已暂停（浏览或输入中）' + suffix;
      } else {
        gbStatusTxt.textContent = '▶ 逐条轮播中 · 悬停或输入时暂停' + suffix;
      }
    }

    function renderMessages() {
      const isAdmin = Boolean(getAdminKey());
      if (!messages.length) {
        gbFeed.innerHTML = '<div class="gb-empty">还没有留言，来抢个 2005 年的沙发吧 ^^</div>';
        if (gbCount) gbCount.textContent = '0 条';
        return;
      }
      gbFeed.innerHTML = messages.map((m) => {
        const host = Boolean(m.is_host);
        const pinned = Boolean(m.is_pinned);
        return (
          '<article class="gb-item' + (pinned ? ' is-pinned' : '') + '" data-id="' + escHtml(m.id) + '">' +
            '<div class="gb-item-hd">' +
              (pinned ? '<span class="gb-pin-tag">置顶</span>' : '') +
              '<span class="gb-nick-name' + (host ? ' is-host' : '') + '">' + escHtml(m.nick) + '</span>' +
              (host ? '<span class="gb-host-tag">站长</span>' : '') +
              '<span class="gb-time">' + escHtml(formatShortTime(m.created_at)) + '</span>' +
              (isAdmin ? '<button class="gb-del-btn" type="button" data-del-id="' + escHtml(m.id) + '" title="删除此条留言">删</button>' : '') +
            '</div>' +
            '<div class="gb-item-txt">' + escHtml(m.content) + '</div>' +
          '</article>'
        );
      }).join('');
      if (gbCount) gbCount.textContent = messages.length + ' 条';
    }

    // Stepped Per-Item Auto-Scroll ("慢慢的一条切下一条")
    function cancelScrollAnim() {
      if (animRaf) {
        cancelAnimationFrame(animRaf);
        animRaf = 0;
      }
    }

    function smoothScrollTo(targetTop, durationMs, force) {
      cancelScrollAnim();
      const startTop = gbFeed.scrollTop;
      const delta = targetTop - startTop;
      if (Math.abs(delta) < 1) {
        gbFeed.scrollTop = targetTop;
        return;
      }
      const startTime = performance.now();
      function frame(now) {
        if (!force && (manualPaused || hoverPaused || inputPaused || gbModal.classList.contains('open'))) {
          animRaf = 0;
          return;
        }
        const t = Math.min(1, (now - startTime) / durationMs);
        // Smooth cubic ease-in-out
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        gbFeed.scrollTop = startTop + delta * eased;
        if (t < 1) {
          animRaf = requestAnimationFrame(frame);
        } else {
          animRaf = 0;
        }
      }
      animRaf = requestAnimationFrame(frame);
    }

    function stepByDirection(dir, force) {
      const maxScroll = gbFeed.scrollHeight - gbFeed.clientHeight;
      if (maxScroll <= 6) return;
      const curTop = gbFeed.scrollTop;
      const items = gbFeed.querySelectorAll('.gb-item');
      if (dir > 0) {
        if (curTop >= maxScroll - 6) {
          smoothScrollTo(0, force ? 420 : 720, force);
          return;
        }
        let nextTop = null;
        for (let i = 0; i < items.length; i++) {
          const top = items[i].offsetTop;
          if (top > curTop + 6) {
            nextTop = Math.min(top, maxScroll);
            break;
          }
        }
        smoothScrollTo(nextTop !== null ? nextTop : 0, force ? 360 : 680, force);
      } else {
        if (curTop <= 6) {
          smoothScrollTo(maxScroll, 420, force);
          return;
        }
        let prevTop = 0;
        for (let i = items.length - 1; i >= 0; i--) {
          const top = items[i].offsetTop;
          if (top < curTop - 6) {
            prevTop = top;
            break;
          }
        }
        smoothScrollTo(prevTop, 360, force);
      }
    }

    function stepNextItem() {
      if (manualPaused || hoverPaused || inputPaused || gbModal.classList.contains('open')) return;
      if (prefersReducedMotion()) return;
      if (Date.now() < wheelCooldownUntil) return;
      stepByDirection(1, false);
    }

    function startStepTicker() {
      if (stepTimer) clearInterval(stepTimer);
      stepTimer = setInterval(stepNextItem, cfg.stepIntervalMs);
    }

    // Pause bindings
    ['mouseenter', 'touchstart'].forEach((ev) => {
      gbFeed.addEventListener(ev, () => {
        hoverPaused = true;
        cancelScrollAnim();
        updateStatusText();
      }, { passive: true });
    });
    ['mouseleave', 'touchend', 'touchcancel'].forEach((ev) => {
      gbFeed.addEventListener(ev, () => {
        hoverPaused = false;
        updateStatusText();
      }, { passive: true });
    });
    gbFeed.addEventListener('wheel', () => {
      cancelScrollAnim();
      wheelCooldownUntil = Date.now() + 6500;
    }, { passive: true });

    [gbNick, gbMsg].forEach((el) => {
      if (!el) return;
      el.addEventListener('focus', () => {
        inputPaused = true;
        cancelScrollAnim();
        updateStatusText();
      });
      el.addEventListener('blur', () => {
        inputPaused = false;
        updateStatusText();
      });
    });

    if (gbPrevBtn) {
      gbPrevBtn.addEventListener('click', () => {
        wheelCooldownUntil = Date.now() + 6500;
        stepByDirection(-1, true);
      });
    }
    if (gbNextBtn) {
      gbNextBtn.addEventListener('click', () => {
        wheelCooldownUntil = Date.now() + 6500;
        stepByDirection(1, true);
      });
    }
    if (gbPauseBtn) {
      gbPauseBtn.addEventListener('click', () => {
        manualPaused = !manualPaused;
        if (manualPaused) cancelScrollAnim();
        gbPauseBtn.textContent = manualPaused ? '▶ 恢复' : '⏸ 暂停';
        updateStatusText();
      });
    }

    // Load messages (Remote Worker API or Local Preview fallback)
    async function loadMessages() {
      if (isLocalPreview) {
        try {
          const raw = localStorage.getItem(LOCAL_STORE_KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          messages = Array.isArray(parsed) && parsed.length ? parsed : SEED_MESSAGES.slice();
        } catch (_) {
          messages = SEED_MESSAGES.slice();
        }
        renderMessages();
        updateStatusText();
        return;
      }
      try {
        const res = await fetch(apiBase + '/api/messages?page=home', { method: 'GET' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        messages = Array.isArray(data.messages) ? data.messages : [];
        renderMessages();
        updateStatusText();
      } catch (_) {
        gbFeed.innerHTML = '<div class="gb-empty">留言服务器连接超时，请稍后再试 (56K 拨号中...)</div>';
        if (gbCount) gbCount.textContent = '离线';
      }
    }

    // Lazy-load Cloudflare Turnstile script only when needed
    function ensureTurnstileScript() {
      if (window.turnstile) return Promise.resolve(window.turnstile);
      if (tsScriptPromise) return tsScriptPromise;
      tsScriptPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        s.async = true;
        s.defer = true;
        s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile init failed')));
        s.onerror = () => reject(new Error('无法加载 Cloudflare Turnstile 验证组件'));
        document.head.appendChild(s);
      });
      return tsScriptPromise;
    }

    function clearTurnstile() {
      if (window.turnstile && tsWidgetId !== null) {
        try { window.turnstile.remove(tsWidgetId); } catch (_) {}
      }
      tsWidgetId = null;
      verifyToken = '';
      if (gbTurnstileMount) gbTurnstileMount.innerHTML = '';
    }

    async function mountVerifyWidget() {
      clearTurnstile();
      if (isLocalPreview || !cfg.turnstileSiteKey) {
        gbVerifyTip.textContent = '当前为本地预览模式（尚未接入 Cloudflare），点击下方按钮模拟通过人机验证：';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gb-sim-check';
        btn.textContent = '☐ 点此通过模拟人机验证';
        btn.addEventListener('click', () => {
          verifyToken = 'local-preview-ok';
          btn.classList.add('passed');
          btn.textContent = '☑ 验证已通过，可点击「确认发送」';
          gbModalErr.textContent = '';
          if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
        });
        gbTurnstileMount.appendChild(btn);
        return;
      }
      gbVerifyTip.textContent = '请完成下方 Cloudflare Turnstile 验证，通过后留言立即上墙（每人每天最多 ' + cfg.dailyLimit + ' 条）：';
      gbTurnstileMount.innerHTML = '<span style="font-size:12px;color:var(--text-2)">正在加载人机验证...</span>';
      try {
        const ts = await ensureTurnstileScript();
        gbTurnstileMount.innerHTML = '';
        const mode = root.getAttribute('data-mode') === 'light' ? 'light' : 'dark';
        tsWidgetId = ts.render(gbTurnstileMount, {
          sitekey: cfg.turnstileSiteKey,
          theme: mode,
          callback: (token) => {
            verifyToken = token;
            gbModalErr.textContent = '';
          },
          'expired-callback': () => {
            verifyToken = '';
            gbModalErr.textContent = '验证已过期，请重新勾选。';
          },
          'error-callback': () => {
            verifyToken = '';
            gbModalErr.textContent = '验证加载失败，请检查网络后重试。';
          }
        });
      } catch (err) {
        gbTurnstileMount.innerHTML = '';
        gbModalErr.textContent = err && err.message ? err.message : '验证组件加载失败';
      }
    }

    function openGbModal(mode, payload) {
      modalMode = mode;
      pendingPayload = payload || null;
      gbModalErr.textContent = '';
      cancelScrollAnim();

      if (mode === 'admin') {
        gbModalTitle.textContent = '站长通道 — 管理口令';
        gbPreview.style.display = 'none';
        gbVerifyBox.style.display = 'none';
        gbAdminPanel.classList.add('show');
        gbAdminKeyInput.value = getAdminKey();
        gbConfirmBtn.textContent = getAdminKey() ? '保存 / 清空退出' : '解锁站长模式';
        gbModal.classList.add('open');
        setTimeout(() => gbAdminKeyInput.focus(), 30);
      } else {
        gbModalTitle.textContent = '安全验证 — 访客留言室';
        gbPreview.style.display = '';
        gbVerifyBox.style.display = '';
        gbPrevNick.textContent = payload.nick;
        gbPrevMsg.textContent = payload.content;
        const savedAdmin = getAdminKey();
        gbAdminPanel.classList.toggle('show', Boolean(savedAdmin));
        gbAdminKeyInput.value = savedAdmin;
        gbConfirmBtn.textContent = '确认发送 >>';
        gbModal.classList.add('open');
        mountVerifyWidget();
      }
      updateStatusText();
    }

    closeGbModal = function () {
      if (!gbModal.classList.contains('open')) return;
      gbModal.classList.remove('open');
      clearTurnstile();
      pendingPayload = null;
      submitting = false;
      gbConfirmBtn.disabled = false;
      updateStatusText();
    };

    gbCloseTop.addEventListener('click', closeGbModal);
    gbCancelBtn.addEventListener('click', closeGbModal);
    gbModal.addEventListener('click', (e) => { if (e.target === gbModal) closeGbModal(); });

    if (gbAdminToggle) {
      gbAdminToggle.addEventListener('click', () => openGbModal('admin'));
    }
    if (gbAdminKeyInput) {
      gbAdminKeyInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && modalMode === 'admin') {
          e.preventDefault();
          gbConfirmBtn.click();
        }
      });
    }

    // Hidden trigger: double-click guestbook titlebar (or 3 quick taps on mobile) to open admin passphrase modal
    if (gbTitlebar) {
      gbTitlebar.addEventListener('dblclick', (e) => {
        if (e.target.closest('button')) return;
        openGbModal('admin');
      });
      let tapCount = 0;
      let tapResetTimer = null;
      gbTitlebar.addEventListener('touchend', (e) => {
        if (e.target.closest('button')) return;
        tapCount += 1;
        if (tapResetTimer) clearTimeout(tapResetTimer);
        if (tapCount >= 3) {
          tapCount = 0;
          openGbModal('admin');
        } else {
          tapResetTimer = setTimeout(() => { tapCount = 0; }, 550);
        }
      }, { passive: true });
    }

    // Inline form submit -> direct instant post (no Turnstile modal friction)
    gbForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitting) return;
      const nick = (gbNick.value || '').trim().slice(0, 16) || '匿名网友';
      const content = (gbMsg.value || '').trim();
      const website = gbHp ? (gbHp.value || '').trim() : '';
      if (!content) {
        if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
        if (typeof showToast === 'function') showToast('先写点什么再发送吧 ^^');
        gbMsg.focus();
        return;
      }
      if (content.length > cfg.maxLen) {
        if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
        if (typeof showToast === 'function') showToast('留言不能超过 ' + cfg.maxLen + ' 字哦');
        return;
      }

      const adminKey = getAdminKey();
      submitting = true;
      if (gbSendBtn) { gbSendBtn.disabled = true; gbSendBtn.textContent = '发送中'; }

      if (isLocalPreview) {
        const today = getTodayCst();
        let rateObj = { day: today, count: 0 };
        try {
          const r = JSON.parse(localStorage.getItem(LOCAL_RATE_KEY) || '{}');
          if (r.day === today) rateObj = r;
        } catch (_) {}
        if (!adminKey && rateObj.count >= cfg.dailyLimit) {
          submitting = false;
          if (gbSendBtn) { gbSendBtn.disabled = false; gbSendBtn.textContent = '发送'; }
          if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
          if (typeof showToast === 'function') showToast('今天已经留满 ' + cfg.dailyLimit + ' 条啦，明天再来串门吧 ^^');
          return;
        }
        const newItem = {
          id: 'local-' + Date.now(),
          nick,
          is_host: adminKey ? 1 : 0,
          is_pinned: 0,
          created_at: nowCstFull(),
          content
        };
        let insertAt = 0;
        while (insertAt < messages.length && messages[insertAt].is_pinned) insertAt++;
        messages.splice(insertAt, 0, newItem);
        try {
          localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(messages.slice(0, 60)));
          if (!adminKey) localStorage.setItem(LOCAL_RATE_KEY, JSON.stringify({ day: today, count: rateObj.count + 1 }));
        } catch (_) {}
        renderMessages();
        gbFeed.scrollTop = 0;
        gbNick.value = '';
        gbMsg.value = '';
        updateCharCount();
        submitting = false;
        if (gbSendBtn) { gbSendBtn.disabled = false; gbSendBtn.textContent = '发送'; }
        if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
        if (typeof showToast === 'function') showToast('留言已上墙！（本地预览模式）');
        return;
      }

      try {
        const res = await fetch(apiBase + '/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nick,
            content,
            page: 'home',
            website,
            adminKey: adminKey || undefined
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || ('发送失败 (HTTP ' + res.status + ')'));
        }
        if (data.message) {
          let insertAt = 0;
          while (insertAt < messages.length && messages[insertAt].is_pinned) insertAt++;
          messages.splice(insertAt, 0, data.message);
          renderMessages();
          gbFeed.scrollTop = 0;
        } else {
          await loadMessages();
          gbFeed.scrollTop = 0;
        }
        gbNick.value = '';
        gbMsg.value = '';
        updateCharCount();
        if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
        if (typeof showToast === 'function') showToast('留言成功，已立刻上墙！');
      } catch (err) {
        if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
        if (typeof showToast === 'function') showToast(err && err.message ? err.message : '发送失败，请稍后重试');
      } finally {
        submitting = false;
        if (gbSendBtn) { gbSendBtn.disabled = false; gbSendBtn.textContent = '发送'; }
      }
    });

    // Confirm button inside modal
    gbConfirmBtn.addEventListener('click', async () => {
      if (submitting) return;
      if (modalMode === 'admin') {
        const key = (gbAdminKeyInput.value || '').trim();
        if (!key) {
          if (getAdminKey()) {
            setAdminKey('');
            if (typeof showToast === 'function') showToast('已退出站长通道');
            if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
            closeGbModal();
          } else {
            gbModalErr.textContent = '请输入站长口令。';
            if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
            gbAdminKeyInput.focus();
          }
          return;
        }
        if (isLocalPreview) {
          setAdminKey(key);
          if (typeof showToast === 'function') {
            showToast('已启用站长通道（本地预览模式）');
          }
          if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
          closeGbModal();
          return;
        }
        submitting = true;
        gbConfirmBtn.disabled = true;
        gbConfirmBtn.textContent = '验证中...';
        gbModalErr.textContent = '';
        try {
          const res = await fetch(apiBase + '/api/admin/verify', {
            method: 'POST',
            headers: { 'X-Admin-Key': key }
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            throw new Error(data.error || ('口令验证失败 (HTTP ' + res.status + ')'));
          }
          setAdminKey(key);
          if (typeof showToast === 'function') {
            showToast('口令验证通过，已启用站长通道（发帖自动带 [站长] 标识并开启删帖）');
          }
          if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
          closeGbModal();
        } catch (err) {
          gbModalErr.textContent = err && err.message ? err.message : '口令验证失败，请重试';
          if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
          gbAdminKeyInput.focus();
          gbAdminKeyInput.select();
        } finally {
          submitting = false;
          gbConfirmBtn.disabled = false;
          gbConfirmBtn.textContent = getAdminKey() ? '保存 / 清空退出' : '解锁站长模式';
        }
        return;
      }
      if (!pendingPayload) return;
      if (!verifyToken) {
        gbModalErr.textContent = '请先完成上方人机验证再发送。';
        if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
        return;
      }

      const adminKey = (gbAdminKeyInput.value || '').trim();
      submitting = true;
      gbConfirmBtn.disabled = true;
      gbConfirmBtn.textContent = '发送中...';
      gbModalErr.textContent = '';

      if (isLocalPreview) {
        // Local preview mode: enforce daily 3-message limit unless admin key provided
        const today = getTodayCst();
        let rateObj = { day: today, count: 0 };
        try {
          const r = JSON.parse(localStorage.getItem(LOCAL_RATE_KEY) || '{}');
          if (r.day === today) rateObj = r;
        } catch (_) {}

        if (!adminKey && rateObj.count >= cfg.dailyLimit) {
          submitting = false;
          gbConfirmBtn.disabled = false;
          gbConfirmBtn.textContent = '确认发送 >>';
          gbModalErr.textContent = '今天已经留满 ' + cfg.dailyLimit + ' 条啦，明天再来串门吧 ^^';
          if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
          return;
        }

        const newItem = {
          id: 'local-' + Date.now(),
          nick: pendingPayload.nick,
          is_host: adminKey ? 1 : 0,
          created_at: nowCstFull(),
          content: pendingPayload.content
        };
        messages.unshift(newItem);
        try {
          localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(messages.slice(0, 60)));
          if (!adminKey) {
            localStorage.setItem(LOCAL_RATE_KEY, JSON.stringify({ day: today, count: rateObj.count + 1 }));
          }
        } catch (_) {}
        renderMessages();
        gbFeed.scrollTop = 0;
        gbNick.value = '';
        gbMsg.value = '';
        updateCharCount();
        if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
        if (typeof showToast === 'function') showToast('留言已上墙！（本地预览模式）');
        closeGbModal();
        return;
      }

      try {
        const res = await fetch(apiBase + '/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nick: pendingPayload.nick,
            content: pendingPayload.content,
            page: 'home',
            turnstileToken: verifyToken,
            adminKey: adminKey || undefined
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || ('发送失败 (HTTP ' + res.status + ')'));
        }
        if (data.message) {
          let insertAt = 0;
          while (insertAt < messages.length && messages[insertAt].is_pinned) insertAt++;
          messages.splice(insertAt, 0, data.message);
          renderMessages();
          gbFeed.scrollTop = 0;
        } else {
          await loadMessages();
          gbFeed.scrollTop = 0;
        }
        gbNick.value = '';
        gbMsg.value = '';
        updateCharCount();
        if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
        if (typeof showToast === 'function') showToast('留言成功，已立刻上墙！');
        closeGbModal();
      } catch (err) {
        submitting = false;
        gbConfirmBtn.disabled = false;
        gbConfirmBtn.textContent = '确认发送 >>';
        gbModalErr.textContent = err && err.message ? err.message : '发送失败，请稍后重试';
        if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
        if (window.turnstile && tsWidgetId !== null) {
          try { window.turnstile.reset(tsWidgetId); } catch (_) {}
          verifyToken = '';
        }
      }
    });

    // Admin delete delegation
    gbFeed.addEventListener('click', async (e) => {
      const btn = e.target.closest('.gb-del-btn[data-del-id]');
      if (!btn) return;
      const id = btn.getAttribute('data-del-id');
      const key = getAdminKey();
      if (!id || !key) return;
      if (!window.confirm('确认删除这条留言吗？')) return;

      if (isLocalPreview) {
        messages = messages.filter((m) => String(m.id) !== String(id));
        try { localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(messages)); } catch (_) {}
        renderMessages();
        if (window.Win98SFX && window.Win98SFX.recycle) window.Win98SFX.recycle();
        if (typeof showToast === 'function') showToast('已删除该条留言（本地预览）');
        return;
      }

      try {
        const res = await fetch(apiBase + '/api/messages/' + encodeURIComponent(id), {
          method: 'DELETE',
          headers: { 'X-Admin-Key': key }
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (res.status === 403) setAdminKey('');
          throw new Error(data.error || ('删除失败 (HTTP ' + res.status + ')'));
        }
        messages = messages.filter((m) => String(m.id) !== String(id));
        renderMessages();
        if (window.Win98SFX && window.Win98SFX.recycle) window.Win98SFX.recycle();
        if (typeof showToast === 'function') showToast('已从服务器删除该条留言');
      } catch (err) {
        if (window.Win98SFX && window.Win98SFX.error) window.Win98SFX.error();
        if (typeof showToast === 'function') showToast(err && err.message ? err.message : '删除失败，请检查站长口令');
      }
    });

    syncAdminUi();
    loadMessages();
    startStepTicker();
  })();

  // ============================================================
  // Tray Clock Popup (TIMEDATE.cpl, Reuses Win98 Stepped Zoom Bar)
  // ============================================================
  const tbClockBtn = document.getElementById('tbClock');
  const clockPopEl = document.getElementById('w98ClockPop');
  const clockPopClose = document.getElementById('clkPopClose');
  const clockPopBar = clockPopEl ? clockPopEl.querySelector('.w98-sw-bar') : null;

  function openClockPop() {
    if (!clockPopEl || clockPopEl.classList.contains('open')) return;
    if (typeof closeStartMenu === 'function') closeStartMenu();
    if (typeof hideCtx === 'function') hideCtx();
    if (tbClockBtn) tbClockBtn.classList.add('active');
    if (window.Win98SFX && window.Win98SFX.restore) window.Win98SFX.restore();
    const fromRect = tbClockBtn ? tbClockBtn.getBoundingClientRect() : null;
    clockPopEl.style.visibility = 'hidden';
    clockPopEl.classList.add('open');
    const toRect = (clockPopBar || clockPopEl).getBoundingClientRect();
    clockPopEl.classList.remove('open');
    clockPopEl.style.visibility = '';
    animateWin98Bar(fromRect, toRect, () => {
      clockPopEl.classList.add('open');
    });
  }

  function closeClockPop(silent) {
    if (!clockPopEl || !clockPopEl.classList.contains('open')) return;
    const fromRect = (clockPopBar || clockPopEl).getBoundingClientRect();
    const toRect = tbClockBtn ? tbClockBtn.getBoundingClientRect() : null;
    if (tbClockBtn) tbClockBtn.classList.remove('active');
    clockPopEl.classList.remove('open');
    if (!silent && window.Win98SFX && window.Win98SFX.minimize) window.Win98SFX.minimize();
    animateWin98Bar(fromRect, toRect);
  }

  if (tbClockBtn && clockPopEl) {
    tbClockBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (clockPopEl.classList.contains('open')) closeClockPop();
      else openClockPop();
    });
    if (clockPopClose) {
      clockPopClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeClockPop();
      });
    }
    document.addEventListener('click', (e) => {
      if (!clockPopEl.classList.contains('open')) return;
      if (clockPopEl.contains(e.target) || tbClockBtn.contains(e.target)) return;
      closeClockPop(true);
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
    if (e.key === 'Escape') { closeStartMenu(); closeClockPop(true); hideCtx(); close(); closeSearch(); closeAddLink(); closeGbModal(); closeWelcome(); closeWinver(); closeQ(); closeReboot(); closeNotepad(); closeRecycle(); closeDos(); }
  });
})();
