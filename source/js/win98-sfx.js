/* ============================================================
   Authentic Windows 98 System Sound Effects Engine
   - Startup / IR Begin / Ding / Error / Min / Restore / Recycle / Tada / Shutdown: Real Win98 MP3s
   - Click: Authentic Win98 / IE START.WAV ("啧"), zero-latency AudioBuffer + HTMLAudio fallback
   ============================================================ */
(function () {
  if (window.Win98SFX) return;

  var BASE = '/audio/win98/';
  var FILES = {
    startup:  BASE + 'startup.mp3',
    hdd:      BASE + 'hdd_boot.mp3',
    chime:    BASE + 'ir_begin.mp3',
    chimeEnd: BASE + 'ir_end.mp3',
    ding:     BASE + 'ding.mp3',
    error:    BASE + 'error.mp3',
    minimize: BASE + 'minimize.mp3',
    restore:  BASE + 'restore.mp3',
    recycle:  BASE + 'recycle.mp3',
    tada:     BASE + 'tada.mp3',
    shutdown: BASE + 'shutdown.mp3',
    click:    BASE + 'start.wav'
  };

  var cache = {};
  function preload(key) {
    if (!FILES[key] || cache[key]) return cache[key];
    var a = new Audio(FILES[key]);
    a.preload = 'auto';
    cache[key] = a;
    return a;
  }

  var isHomePage = (location.pathname === '/' || location.pathname === '/index.html');

  // Homepage only: preload lightweight UI SFX after load & during browser idle; subpages load on demand
  if (isHomePage) {
    var warmLightSfx = function () {
      var run = function () {
        ['chime', 'chimeEnd', 'ding', 'minimize', 'restore', 'tada'].forEach(preload);
      };
      if (window.requestIdleCallback) {
        window.requestIdleCallback(run, { timeout: 3500 });
      } else {
        setTimeout(run, 1800);
      }
    };
    if (document.readyState === 'complete') warmLightSfx();
    else window.addEventListener('load', warmLightSfx, { once: true });
  }

  var hddAudio = null;
  function stopHddBoot() {
    if (!hddAudio) return;
    try {
      hddAudio.pause();
      hddAudio.currentTime = 0;
    } catch (_) {}
    hddAudio = null;
  }
  function startHddBoot() {
    stopHddBoot();
    try {
      var a = new Audio(FILES.hdd);
      a.volume = 0.55;
      hddAudio = a;
      a.addEventListener('ended', function () {
        if (hddAudio === a) hddAudio = null;
      });
      a.play().catch(function () {});
    } catch (_) {}
  }

  function play(key, vol) {
    if (!FILES[key]) return;
    try {
      var inst = new Audio(FILES[key]);
      inst.volume = typeof vol === 'number' ? vol : 0.80;
      inst.play().catch(function () {});
    } catch (_) {}
  }

  // Authentic Win98 / IE START.WAV click ("啧") via Web Audio buffer (fallback to HTMLAudio)
  var ac = null;
  var clickRawBuf = null;
  var clickAudioBuf = null;
  var clickDecoding = false;

  if (window.fetch) {
    fetch(FILES.click)
      .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
      .then(function (buf) {
        if (buf) clickRawBuf = buf;
      })
      .catch(function () {});
  }

  function ensureClickDecoded() {
    if (clickAudioBuf || clickDecoding || !clickRawBuf || !ac) return;
    clickDecoding = true;
    try {
      ac.decodeAudioData(
        clickRawBuf.slice(0),
        function (decoded) {
          clickAudioBuf = decoded;
          clickDecoding = false;
        },
        function () {
          clickDecoding = false;
        }
      );
    } catch (_) {
      clickDecoding = false;
    }
  }

  function playSoftTick() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        if (!ac) ac = new AC();
        if (ac.state === 'suspended') ac.resume().catch(function () {});
        ensureClickDecoded();
        if (clickAudioBuf && ac.state === 'running') {
          var src = ac.createBufferSource();
          src.buffer = clickAudioBuf;
          var g = ac.createGain();
          g.gain.setValueAtTime(0.90, ac.currentTime);
          src.connect(g);
          g.connect(ac.destination);
          src.start(0);
          return;
        }
      }
    } catch (_) {}
    play('click', 0.90);
  }

  // Classic PC Speaker BIOS POST Beep ("滴!") at 0.2s after page open or on BIOS screen
  var beepPlayed = false;
  function firePostBeepTone() {
    if (!ac || ac.state !== 'running') return;
    try {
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

  function emitPostBeepOsc() {
    if (beepPlayed || !ac || ac.state !== 'running') return;
    beepPlayed = true;
    firePostBeepTone();
  }

  function triggerBiosBeep() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ac) ac = new AC();
      if (ac.state === 'running') {
        firePostBeepTone();
      } else if (ac.state === 'suspended') {
        var rp = ac.resume();
        if (rp && rp.then) {
          rp.then(function () {
            if (ac && ac.state === 'running') firePostBeepTone();
          }).catch(function () {});
        }
      }
    } catch (_) {}
  }

  function playPostBeep() {
    if (beepPlayed) return;
    try {
      // Do not create/resume AudioContext before user gesture, otherwise pending resume()
      // would fire a delayed BIOS beep on a later normal click.
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ac) ac = new AC();
      if (ac.state === 'running') {
        emitPostBeepOsc();
      } else if (ac.state === 'suspended') {
        var startedAt = Date.now();
        var rp = ac.resume();
        if (rp && rp.then) {
          rp.then(function () {
            if (Date.now() - startedAt > 500) return;
            if (ac && ac.state === 'running') emitPostBeepOsc();
          }).catch(function () {});
        }
      }
    } catch (_) {}
  }

  // Try BIOS POST beep 200ms after homepage opens (once per session)
  var logonKey = 'w98-logon-sfx-played';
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
    var sm = target.getAttribute && target.getAttribute('data-sm');
    var act = target.getAttribute && target.getAttribute('data-act');
    var wp = target.getAttribute && target.getAttribute('data-wp');
    if (id === 'wvBsodBtn' || id === 'wmpMinBtn' || id === 'wmpListBtn' || id === 'menuWinverBtn' || id === 'sbWinverTrigger' || id === 'mainMinBtn' || id === 'mainMaxBtn' || id === 'mainCloseBtn' || id === 'npMinBtn' || id === 'npMaxBtn' || id === 'npCloseBtn' || id === 'tbNotepadBtn' || id === 'rcMinBtn' || id === 'rcMaxBtn' || id === 'rcCloseBtn' || id === 'rcEmptyBtn' || id === 'rcRestoreBtn' || id === 'tbRecycleBtn' || id === 'dosMinBtn' || id === 'dosMaxBtn' || id === 'dosCloseBtn' || id === 'tbDosBtn' || id === 'trayVol' || id === 'qqNudgeBtn' || id === 'menuRebootBtn' || id === 'qRebootFromClose' || id === 'tbRestoreBtn' || id === 'tbStartBtn' || id === 'qFakeShutdown' || id === 'rbConfirm') return;
    if (sm === 'winver' || sm === 'welcome' || sm === 'reboot' || sm === 'shutdown' || sm === 'light' || sm === 'toggle' || sm === 'dos' || sm === 'screensaver') return;
    if (act === 'winver' || act === 'bsod' || act === 'reboot' || act === 'light' || act === 'crt' || act === 'screensaver') return;
    if (wp) return;
    if (target.classList && (target.classList.contains('w98-np-mitem') || target.classList.contains('w98-card-min'))) return;
    if (id === 'sClear') { play('recycle', 0.82); return; }
    if (id === 'modeToggleBtn' || id === 'darkmode') { play('restore', 0.58); return; }
    if (id === 'mClose' || id === 'mCloseTop' || id === 'sClose' || id === 'sCloseTop' || id === 'lCloseTop' || id === 'wvCloseTop' || id === 'wvOk' || id === 'qCloseTop' || id === 'qStay' || id === 'rbCloseTop' || id === 'rbCancel' || id === 'welCloseTop' || id === 'welCloseBtn') {
      play('minimize', 0.56);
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
    beep: triggerBiosBeep,
    hddStart: startHddBoot,
    hddStop: stopHddBoot,
    chime: function () { play('chime', 0.62); },
    chimeEnd: function () { play('chimeEnd', 0.62); },
    popup: function () { play('chime', 0.62); },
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
