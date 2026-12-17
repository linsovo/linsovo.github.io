/* ============================================================
   Authentic Windows 98 System Sound Effects Engine
   - Startup / Popup / Ding / Error / Min / Restore / Recycle: Real Win98 MP3s
   - Click: Soft, crisp IE5 / Explorer "START.WAV" tick ("啧"), never noisy
   ============================================================ */
(function () {
  if (window.Win98SFX) return;

  var BASE = '/audio/win98/';
  var FILES = {
    startup:  BASE + 'startup.mp3',
    popup:    BASE + 'popup.mp3',
    ding:     BASE + 'ding.mp3',
    error:    BASE + 'error.mp3',
    minimize: BASE + 'minimize.mp3',
    restore:  BASE + 'restore.mp3',
    recycle:  BASE + 'recycle.mp3',
    tada:     BASE + 'tada.mp3',
    shutdown: BASE + 'shutdown.mp3'
  };

  var cache = {};
  function preload(key) {
    if (cache[key]) return cache[key];
    var a = new Audio(FILES[key]);
    a.preload = 'auto';
    cache[key] = a;
    return a;
  }
  ['popup', 'ding', 'minimize', 'restore', 'tada', 'error', 'shutdown'].forEach(preload);

  function play(key, vol) {
    if (!FILES[key]) return;
    try {
      var inst = new Audio(FILES[key]);
      inst.volume = typeof vol === 'number' ? vol : 0.80;
      inst.play().catch(function () {});
    } catch (_) {}
  }

  // Subtle, authentic IE5 / Win98 Explorer navigation "啧" tick (14ms, low volume)
  var ac = null;
  function playSoftTick() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ac) ac = new AC();
      if (ac.state === 'suspended') ac.resume().catch(function () {});
      var now = ac.currentTime;
      var len = Math.floor(ac.sampleRate * 0.014);
      var buf = ac.createBuffer(1, len, ac.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
      var src = ac.createBufferSource();
      src.buffer = buf;
      var bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now);
      bp.Q.setValueAtTime(1.8, now);
      var g = ac.createGain();
      g.gain.setValueAtTime(0.45, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.016);
      src.connect(bp);
      bp.connect(g);
      g.connect(ac.destination);
      src.start(now);
    } catch (_) {}
  }

  // Classic PC Speaker BIOS POST Beep ("滴!") at 0.2s after page open (or on first gesture if autoplay blocked)
  var beepPlayed = false;
  function playPostBeep() {
    if (beepPlayed) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ac) ac = new AC();
      if (ac.state === 'suspended') {
        ac.resume().catch(function () {});
        if (ac.state === 'suspended') return;
      }
      beepPlayed = true;
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var g = ac.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1000, now);
      g.gain.setValueAtTime(0.16, now);
      g.gain.setValueAtTime(0.16, now + 0.11);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch (_) {}
  }

  // Try BIOS POST beep 200ms after homepage opens (once per session)
  var logonKey = 'w98-logon-sfx-played';
  var isHomePage = (location.pathname === '/' || location.pathname === '/index.html');
  if (isHomePage) {
    var alreadyBootedSfx = false;
    try { alreadyBootedSfx = sessionStorage.getItem(logonKey) === '1'; } catch (_) {}
    if (!alreadyBootedSfx) {
      setTimeout(playPostBeep, 200);
    }
  }

  var logonPlaying = false;
  var logonGestureArmed = false;

  function armLogonGesture() {
    if (logonGestureArmed || !isHomePage) return;
    logonGestureArmed = true;
    function cleanup() {
      logonGestureArmed = false;
      document.removeEventListener('pointerdown', onFirstGesture, true);
      document.removeEventListener('keydown', onFirstGesture, true);
    }
    function onFirstGesture(e) {
      cleanup();
      var t = e && e.target;
      if (t && t.closest && t.closest('#wmpPlay, #wmpNext, #wmpPrev, #wmpStop, #wmpMute')) {
        try { sessionStorage.setItem(logonKey, '1'); } catch (_) {}
        return;
      }
      tryPlayLogonOnce(true);
    }
    document.addEventListener('pointerdown', onFirstGesture, true);
    document.addEventListener('keydown', onFirstGesture, true);
  }

  function tryPlayLogonOnce(fromGesture) {
    if (logonPlaying) return;
    try {
      if (sessionStorage.getItem(logonKey) === '1') return;
    } catch (_) {}

    var done = false;
    var safetyTimer = null;
    function onFinish() {
      if (done) return;
      done = true;
      if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
      logonPlaying = false;
      window.__W98_STARTUP_PLAYING__ = false;
      window.dispatchEvent(new CustomEvent('w98:startupEnded'));
    }

    try {
      var a = new Audio(FILES.startup);
      a.volume = 0.42;
      a.addEventListener('ended', onFinish);
      a.addEventListener('error', onFinish);
      logonPlaying = true;
      window.__W98_STARTUP_PLAYING__ = true;
      var p = a.play();
      if (p && p.then) {
        p.then(function () {
          try { sessionStorage.setItem(logonKey, '1'); } catch (_) {}
          if (!beepPlayed && !fromGesture) playPostBeep();
          window.dispatchEvent(new CustomEvent('w98:startupStarted'));
          safetyTimer = setTimeout(onFinish, 6500);
        }).catch(function () {
          // Autoplay blocked by browser: do NOT mark played; arm first-gesture unlock instead
          logonPlaying = false;
          window.__W98_STARTUP_PLAYING__ = false;
          armLogonGesture();
          window.dispatchEvent(new CustomEvent('w98:startupWaiting'));
        });
      } else {
        try { sessionStorage.setItem(logonKey, '1'); } catch (_) {}
        window.dispatchEvent(new CustomEvent('w98:startupStarted'));
        safetyTimer = setTimeout(onFinish, 6500);
      }
    } catch (_) {
      logonPlaying = false;
      window.__W98_STARTUP_PLAYING__ = false;
      armLogonGesture();
      window.dispatchEvent(new CustomEvent('w98:startupWaiting'));
    }
  }

  document.addEventListener('pointerdown', function (e) {
    var target = e.target && e.target.closest && e.target.closest('a, button, .y2k-post, .dm-box, .menus_item, #rightside button');
    if (!target) return;

    var id = target.id || '';
    if (id === 'wvBsodBtn' || id === 'wmpMinBtn' || id === 'menuWinverBtn' || id === 'sbWinverTrigger' || id === 'mainMinBtn' || id === 'mainMaxBtn' || id === 'tbRestoreBtn' || id === 'tbStartBtn' || id === 'qFakeShutdown' || id === 'rbConfirm') return;
    if (id === 'sClear') { play('recycle', 0.82); return; }
    if (id === 'modeToggleBtn' || id === 'menuLightSwitch' || id === 'darkmode') { play('restore', 0.58); return; }
    if (id === 'mClose' || id === 'mCloseTop' || id === 'sClose' || id === 'sCloseTop' || id === 'lCloseTop' || id === 'wvCloseTop' || id === 'wvOk' || id === 'qCloseTop' || id === 'qStay' || id === 'rbCloseTop' || id === 'rbCancel') {
      play('minimize', 0.56);
      return;
    }
    if (id === 'openSearchBtn' || id === 'menuSearchBtn' || id === 'openAddLinkBtn' || target.classList.contains('y2k-post')) {
      play('popup', 0.78);
      return;
    }
    if (id === 'wvCleanMem') {
      play('recycle', 0.85);
      return;
    }
    if (id === 'lCopyTpl' || target.classList.contains('l-cp')) {
      play('ding', 0.85);
      return;
    }
    playSoftTick();
  }, { passive: true });

  window.Win98SFX = {
    play: play,
    click: playSoftTick,
    popup: function () { play('popup', 0.78); },
    ding: function () { play('ding', 0.85); },
    error: function () { play('error', 0.95); },
    minimize: function () { play('minimize', 0.56); },
    restore: function () { play('restore', 0.58); },
    recycle: function () { play('recycle', 0.82); },
    tada: function () { play('tada', 0.75); },
    shutdown: function () { play('shutdown', 0.64); },
    logon: function () { play('startup', 0.42); },
    tryPlayLogonOnce: tryPlayLogonOnce
  };
})();
