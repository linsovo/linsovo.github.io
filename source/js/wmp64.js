/* ============================================================
   Windows Media Player 6.4 — Site-Wide Floating Player
   把上传到 Cloudflare R2 的 .mp3 直链填进下方 PLAYLIST 即可播放！
   ============================================================ */
(function () {
  if (window.__WMP64_INIT__) return;
  window.__WMP64_INIT__ = true;

  // ★ 已接入自定义域 Cloudflare R2 公开桶（13 首 1999–2011 复古精选 + 本地静态 48×48 像素封面）
  var R2 = 'https://r2.linsovo.com/music/';
  var COV = '/img/covers/';
  var PLAYLIST = [
    { title: 'First Love (1999)', artist: '宇多田光', url: R2 + '01-first-love.mp3', cover: COV + '01-first-love.png' },
    { title: '勇气 (2000)', artist: '梁静茹', url: R2 + '02-yongqi.mp3', cover: COV + '02-yongqi.png' },
    { title: '绿光 (2001)', artist: '孙燕姿', url: R2 + '03-lvguang.mp3', cover: COV + '03-lvguang.png' },
    { title: 'No.1 (2002)', artist: 'BoA', url: R2 + '04-no1.mp3', cover: COV + '04-no1.png' },
    { title: 'Toxic (2003)', artist: 'Britney Spears', url: R2 + '05-toxic.mp3', cover: COV + '05-toxic.png' },
    { title: 'Ring Ring Ring (2006)', artist: 'S.H.E', url: R2 + '06-ring-ring-ring.mp3', cover: COV + '06-ring-ring-ring.png' },
    { title: '거짓말（谎言） (2007)', artist: '빅뱅（BIGBANG）', url: R2 + '07-lies.mp3', cover: COV + '07-lies.png' },
    { title: '주문（咒文） (2008)', artist: '동방신기（东方神起）', url: R2 + '08-mirotic.mp3', cover: COV + '08-mirotic.png' },
    { title: 'Fearless (2008)', artist: 'Taylor Swift', url: R2 + '13-fearless.mp3', cover: COV + '13-fearless.png' },
    { title: '소원을 말해봐（说出愿望吧） (2009)', artist: '소녀시대（少女时代）', url: R2 + '09-genie.mp3', cover: COV + '09-genie.png' },
    { title: 'Teenage Dream (2010)', artist: 'Katy Perry', url: R2 + '10-teenage-dream.mp3', cover: COV + '10-teenage-dream.png' },
    { title: 'STEP (2011)', artist: 'KARA', url: R2 + '11-step.mp3', cover: COV + '11-step.png' },
    { title: 'We Found Love (2011)', artist: 'Rihanna', url: R2 + '12-we-found-love.mp3', cover: COV + '12-we-found-love.png' }
  ];

  var KEY = 'wmp64-state';
  var VOL_KEY = 'wmp64-vol-v2';
  var DEFAULT_VOL = 0.25;
  try {
    var savedVol = parseFloat(localStorage.getItem(VOL_KEY));
    if (isFinite(savedVol) && savedVol >= 0 && savedVol <= 1) DEFAULT_VOL = savedVol;
  } catch (_) {}
  var hasSaved = false;
  var state = { idx: Math.floor(Math.random() * PLAYLIST.length), time: 0, playing: false, muted: false, collapsed: null, volume: DEFAULT_VOL };
  try {
    var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (saved && typeof saved.idx === 'number') {
      Object.assign(state, saved);
      hasSaved = true;
    }
  } catch (_) {}
  if (typeof state.volume === 'number' && state.volume >= 0 && state.volume <= 1) DEFAULT_VOL = state.volume;
  if (state.idx < 0 || state.idx >= PLAYLIST.length) state.idx = 0;

  var audio = new Audio();
  audio.preload = 'none';
  audio.muted = !!state.muted;
  audio.volume = 0;
  var pendingResumeSec = 0;

  var fadeTimer = null;
  function fadeInAudio(targetVol, durationMs) {
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    var target = typeof targetVol === 'number' ? targetVol : DEFAULT_VOL;
    var steps = 24;
    var stepMs = Math.max(20, Math.round((durationMs || 1400) / steps));
    var cur = 0;
    audio.volume = 0;
    fadeTimer = setInterval(function () {
      cur++;
      var ratio = Math.min(1, cur / steps);
      audio.volume = Number((target * ratio).toFixed(3));
      if (cur >= steps || audio.paused) {
        clearInterval(fadeTimer);
        fadeTimer = null;
      }
    }, stepMs);
  }

  function saveState() {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        idx: state.idx,
        time: isFinite(audio.currentTime) ? audio.currentTime : state.time,
        playing: !audio.paused && !audio.ended,
        muted: audio.muted,
        volume: DEFAULT_VOL,
        collapsed: box.classList.contains('wmp-docked') ? state.collapsed : box.classList.contains('collapsed')
      }));
      localStorage.setItem(VOL_KEY, String(DEFAULT_VOL));
    } catch (_) {}
  }

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  var ICON_PREV = '<svg width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="2" width="2" height="6"/><polygon points="9,2 4,5 9,8"/></svg>';
  var ICON_PLAY = '<svg width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><polygon points="2,2 8,5 2,8"/></svg>';
  var ICON_PAUSE = '<svg width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="2" height="6"/><rect x="6" y="2" width="2" height="6"/></svg>';
  var ICON_STOP = '<svg width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="6" height="6"/></svg>';
  var ICON_NEXT = '<svg width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><polygon points="1,2 6,5 1,8"/><rect x="7" y="2" width="2" height="6"/></svg>';
  var ICON_LIST = '<svg width="9" height="8" viewBox="0 0 9 8" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="2" width="9" height="1"/><rect x="1" y="3" width="7" height="1"/><rect x="2" y="4" width="5" height="1"/><rect x="3" y="5" width="3" height="1"/><rect x="4" y="6" width="1" height="1"/></svg>';
  var ICON_LIST_OPEN = '<svg width="9" height="8" viewBox="0 0 9 8" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="1" width="1" height="1"/><rect x="3" y="2" width="3" height="1"/><rect x="2" y="3" width="5" height="1"/><rect x="1" y="4" width="7" height="1"/><rect x="0" y="5" width="9" height="1"/></svg>';
  var ICON_MIN = '<svg width="10" height="8" viewBox="0 0 10 8" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="5" width="6" height="2"/></svg>';
  var ICON_RESTORE = '<svg width="10" height="8" viewBox="0 0 10 8" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="3" width="6" height="2"/><rect x="4" y="1" width="2" height="6"/></svg>';
  var ICON_VOL_ON = '<img src="/img/win98/loudspeaker_rays-1.png?v=2.3.0" alt="音量">';
  var ICON_VOL_OFF = '<img src="/img/win98/loudspeaker_muted-1.png?v=2.3.0" alt="静音">';

  var box = document.createElement('aside');
  box.className = 'wmp-box';
  box.setAttribute('aria-label', 'Windows Media Player 6.4');
  box.innerHTML =
    '<div class="wmp-bar">' +
      '<span class="wmp-bar-l"><img src="/img/win98/wmp64-icon.png?v=2.3.0" alt=""><span class="wmp-bar-t">Windows Media Player 6.4</span></span>' +
      '<span class="wmp-bar-r">' +
        '<button class="wmp-bar-btn" id="wmpListBtn" type="button" data-sfx="custom" title="展开/收起歌单 (' + PLAYLIST.length + ' 首)" aria-label="展开或收起歌单">' + ICON_LIST + '</button>' +
        '<button class="wmp-min-btn" id="wmpMinBtn" type="button" data-sfx="custom" title="折叠/展开" aria-label="折叠或展开播放器">' + ICON_MIN + '</button>' +
      '</span>' +
    '</div>' +
    '<div class="wmp-body">' +
      '<div class="wmp-top-row">' +
        '<div class="wmp-lcd">' +
          '<div class="wmp-track" id="wmpTrack"></div>' +
          '<div class="wmp-lcd-row">' +
            '<span id="wmpTime">00:00 / 00:00</span>' +
            '<span class="wmp-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
          '</div>' +
        '</div>' +
        '<div class="wmp-cover" id="wmpCover" title="专辑封面"><img class="wmp-cover-fallback" src="/img/win98/cd_audio_cd_a-4.png?v=2.3.0" alt="CD"></div>' +
      '</div>' +
      '<div class="wmp-seek" id="wmpSeek" title="点击跳转进度"><div class="wmp-seek-fill" id="wmpFill"></div></div>' +
      '<div class="wmp-ctrls">' +
        '<div class="wmp-btns">' +
          '<button class="wmp-btn" id="wmpPrev" type="button" title="上一首">' + ICON_PREV + '</button>' +
          '<button class="wmp-btn" id="wmpPlay" type="button" title="播放/暂停">' + ICON_PLAY + '</button>' +
          '<button class="wmp-btn" id="wmpStop" type="button" title="停止">' + ICON_STOP + '</button>' +
          '<button class="wmp-btn" id="wmpNext" type="button" title="下一首">' + ICON_NEXT + '</button>' +
        '</div>' +
        '<div class="wmp-vol-wrap">' +
          '<button class="wmp-btn wmp-ico-btn" id="wmpMute" type="button" title="静音" aria-label="静音">' + (state.muted ? ICON_VOL_OFF : ICON_VOL_ON) + '</button>' +
          '<input class="wmp-vol-slider" id="wmpVol" type="range" min="0" max="100" value="' + Math.round(DEFAULT_VOL * 100) + '" title="调节音量">' +
          '<span class="wmp-vol-pct" id="wmpVolPct">' + Math.round(DEFAULT_VOL * 100) + '%</span>' +
        '</div>' +
      '</div>' +
      '<div class="wmp-note" id="wmpNote">就绪 · 点击 ▶ 播放</div>' +
      '<div class="wmp-playlist" id="wmpPlaylist" role="listbox" aria-label="千禧金曲播放列表"></div>' +
    '</div>';

  var trackEl = box.querySelector('#wmpTrack');
  var coverEl = box.querySelector('#wmpCover');
  var timeEl = box.querySelector('#wmpTime');
  var fillEl = box.querySelector('#wmpFill');
  var playBtn = box.querySelector('#wmpPlay');
  var noteEl = box.querySelector('#wmpNote');
  var listBtn = box.querySelector('#wmpListBtn');
  var listEl = box.querySelector('#wmpPlaylist');
  var minBtn = box.querySelector('#wmpMinBtn');
  var muteBtn = box.querySelector('#wmpMute');
  var volSlider = box.querySelector('#wmpVol');
  var volPct = box.querySelector('#wmpVolPct');
  function setMuteIcon(isMuted) {
    muteBtn.innerHTML = isMuted ? ICON_VOL_OFF : ICON_VOL_ON;
    muteBtn.title = isMuted ? '取消静音' : '静音';
    muteBtn.classList.toggle('active', !!isMuted);
  }
  setMuteIcon(state.muted);
  function setPlayIcon(isPlaying) {
    playBtn.innerHTML = isPlaying ? ICON_PAUSE : ICON_PLAY;
  }
  function setMinIcon(isCollapsed) {
    minBtn.innerHTML = isCollapsed ? ICON_RESTORE : ICON_MIN;
  }

  function renderPlaylist() {
    if (!listEl) return;
    listEl.innerHTML = '';
    PLAYLIST.forEach(function (it, i) {
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'wmp-pl-item' + (i === state.idx ? ' active' : '');
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', i === state.idx ? 'true' : 'false');
      row.dataset.wmpIdx = String(i);
      var num = (i + 1 < 10 ? '0' : '') + (i + 1);
      var idxSpan = document.createElement('span');
      idxSpan.className = 'wmp-pl-num';
      idxSpan.textContent = i === state.idx ? '▶' : num;
      var txtSpan = document.createElement('span');
      txtSpan.className = 'wmp-pl-txt';
      txtSpan.textContent = it.artist + ' - ' + it.title;
      row.appendChild(idxSpan);
      row.appendChild(txtSpan);
      row.addEventListener('click', function () {
        loadTrack(i, true, 0);
      });
      listEl.appendChild(row);
    });
  }
  function syncPlaylistActive() {
    if (!listEl) return;
    var rows = listEl.querySelectorAll('.wmp-pl-item');
    rows.forEach(function (row, i) {
      var isCur = i === state.idx;
      row.classList.toggle('active', isCur);
      row.setAttribute('aria-selected', isCur ? 'true' : 'false');
      var numEl = row.querySelector('.wmp-pl-num');
      if (numEl) numEl.textContent = isCur ? '▶' : ((i + 1 < 10 ? '0' : '') + (i + 1));
    });
  }
  renderPlaylist();

  function syncFloatingBodyClass() {
    if (box.classList.contains('wmp-docked')) {
      document.body.classList.remove('wmp-floating-open', 'wmp-floating-collapsed', 'wmp-playlist-open');
      return;
    }
    var isCollapsed = box.classList.contains('collapsed');
    var isListOpen = !isCollapsed && !!(listEl && listEl.classList.contains('open'));
    document.body.classList.toggle('wmp-floating-collapsed', isCollapsed);
    document.body.classList.toggle('wmp-floating-open', !isCollapsed);
    document.body.classList.toggle('wmp-playlist-open', isListOpen);
  }

  function mount() {
    var dock = document.getElementById('wmpHomeDock');
    if (dock) {
      box.classList.add('wmp-docked');
      box.classList.remove('collapsed');
      setMinIcon(false);
      if (!dock.contains(box)) dock.appendChild(box);
    } else {
      box.classList.remove('wmp-docked');
      var shouldCollapse = state.collapsed !== false;
      box.classList.toggle('collapsed', shouldCollapse);
      setMinIcon(shouldCollapse);
      if (!document.body.contains(box)) document.body.appendChild(box);
    }
    syncFloatingBodyClass();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();

  function renderMosaicCover(coverUrl) {
    if (!coverUrl) {
      coverEl.innerHTML = '<img class="wmp-cover-fallback" src="/img/win98/cd_audio_cd_a-4.png?v=2.3.0" alt="CD">';
      return;
    }
    // Pre-rendered local 48x48 covers: render directly to reuse browser disk cache across pages
    if (coverUrl.indexOf('/img/covers/') === 0) {
      var directImg = document.createElement('img');
      directImg.src = coverUrl;
      directImg.alt = 'Cover';
      directImg.width = 48;
      directImg.height = 48;
      directImg.onerror = function () {
        coverEl.innerHTML = '<img class="wmp-cover-fallback" src="/img/win98/cd_audio_cd_a-4.png?v=2.3.0" alt="CD">';
      };
      coverEl.innerHTML = '';
      coverEl.appendChild(directImg);
      return;
    }
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      try {
        var cv = document.createElement('canvas');
        cv.width = 48;
        cv.height = 48;
        var cx = cv.getContext('2d');
        cx.imageSmoothingEnabled = true;
        if (cx.imageSmoothingQuality) cx.imageSmoothingQuality = 'high';
        cx.drawImage(img, 0, 0, 48, 48);
        coverEl.innerHTML = '';
        coverEl.appendChild(cv);
      } catch (_) {
        coverEl.innerHTML = '<img src="' + coverUrl + '" alt="Cover">';
      }
    };
    img.onerror = function () {
      coverEl.innerHTML = '<img src="' + coverUrl + '" alt="Cover">';
    };
    img.src = coverUrl;
  }

  // Zero-dependency ID3v2 APIC embedded cover extractor (reads first 256KB via Range)
  function extractMp3Cover(url, cb) {
    fetch(url, { headers: { Range: 'bytes=0-262143' } })
      .then(function (r) { return r.arrayBuffer(); })
      .then(function (buf) {
        var b = new Uint8Array(buf);
        if (b.length < 10 || b[0] !== 0x49 || b[1] !== 0x44 || b[2] !== 0x33) { cb(null); return; }
        var ver = b[3];
        var tagSize = ((b[6] & 0x7f) << 21) | ((b[7] & 0x7f) << 14) | ((b[8] & 0x7f) << 7) | (b[9] & 0x7f);
        var end = Math.min(b.length, 10 + tagSize);
        var off = 10;
        if (b[5] & 0x40) {
          var ext = (b[off] << 24) | (b[off + 1] << 16) | (b[off + 2] << 8) | b[off + 3];
          off += ext + (ver === 4 ? 0 : 4);
        }
        while (off + 10 < end) {
          var id = String.fromCharCode(b[off], b[off + 1], b[off + 2], b[off + 3]);
          if (id === '\0\0\0\0') break;
          var fSize = ver === 4
            ? ((b[off + 4] & 0x7f) << 21) | ((b[off + 5] & 0x7f) << 14) | ((b[off + 6] & 0x7f) << 7) | (b[off + 7] & 0x7f)
            : (b[off + 4] << 24) | (b[off + 5] << 16) | (b[off + 6] << 8) | b[off + 7];
          if (fSize <= 0 || off + 10 + fSize > b.length) break;
          if (id === 'APIC') {
            var p = off + 10;
            var enc = b[p++];
            var mime = '';
            while (p < off + 10 + fSize && b[p] !== 0) mime += String.fromCharCode(b[p++]);
            p += 2; // skip null + picture type
            if (enc === 1 || enc === 2) {
              while (p + 1 < off + 10 + fSize && !(b[p] === 0 && b[p + 1] === 0)) p += 2;
              p += 2;
            } else {
              while (p < off + 10 + fSize && b[p] !== 0) p++;
              p++;
            }
            var imgBytes = b.slice(p, off + 10 + fSize);
            var blob = new Blob([imgBytes], { type: mime || 'image/jpeg' });
            cb(URL.createObjectURL(blob));
            return;
          }
          off += 10 + fSize;
        }
        cb(null);
      })
      .catch(function () { cb(null); });
  }

  function emitTrack() {
    var item = PLAYLIST[state.idx];
    window.dispatchEvent(new CustomEvent('wmp64:trackChange', {
      detail: {
        idx: state.idx,
        label: item.artist + ' - ' + item.title,
        playing: !audio.paused && !audio.ended,
        muted: !!audio.muted,
        volume: DEFAULT_VOL
      }
    }));
  }

  var gestureArmed = false;
  function armGestureResume(isRandom) {
    if (gestureArmed) return;
    gestureArmed = true;
    noteEl.textContent = isRandom ? '轻点页面任意处开始随机播放' : '轻点页面任意处自动续播';
    function onUnlock(e) {
      var t = e && e.target;
      if (t && t.closest && t.closest('#wmpPlay, #wmpStop, #wmpMute')) {
        cleanup();
        return;
      }
      if (window.__W98_STARTUP_PLAYING__) {
        cleanup();
        noteEl.textContent = '等待 Win98 开机音乐播完...';
        return;
      }
      cleanup();
      var item = PLAYLIST[state.idx];
      if (audio.paused && item && item.url) {
        if (!audio.getAttribute('src')) {
          audio.src = item.url;
          audio.load();
        }
        audio.volume = 0;
        audio.play().then(function () {
          fadeInAudio(DEFAULT_VOL, 1000);
          box.classList.add('playing');
          setPlayIcon(true);
          noteEl.textContent = '正在播放 · 切页自动续播';
          saveState();
        }).catch(function () {});
      }
    }
    function cleanup() {
      gestureArmed = false;
      document.removeEventListener('pointerdown', onUnlock, true);
      document.removeEventListener('keydown', onUnlock, true);
    }
    document.addEventListener('pointerdown', onUnlock, true);
    document.addEventListener('keydown', onUnlock, true);
  }

  var currentMetaHandler = null;
  var loadSeq = 0;
  var errStreak = 0;

  function loadTrack(idx, autoPlay, resumeSec) {
    loadSeq++;
    var seq = loadSeq;
    if (currentMetaHandler) {
      audio.removeEventListener('loadedmetadata', currentMetaHandler);
      currentMetaHandler = null;
    }
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    state.idx = (idx + PLAYLIST.length) % PLAYLIST.length;
    var item = PLAYLIST[state.idx];
    trackEl.textContent = item.artist + ' - ' + item.title;
    syncPlaylistActive();
    emitTrack();
    if (item.cover) {
      renderMosaicCover(item.cover);
    } else if (item._blobCover) {
      renderMosaicCover(item._blobCover);
    } else if (item.url) {
      renderMosaicCover('');
      var targetIdx = state.idx;
      extractMp3Cover(item.url, function (blobUrl) {
        if (blobUrl && state.idx === targetIdx) {
          item._blobCover = blobUrl;
          renderMosaicCover(blobUrl);
        }
      });
    } else {
      renderMosaicCover('');
    }
    fillEl.style.width = '0%';
    timeEl.textContent = '00:00 / 00:00';
    if (!item.url) {
      pendingResumeSec = 0;
      audio.removeAttribute('src');
      box.classList.remove('playing');
      setPlayIcon(false);
      noteEl.textContent = '待填入 R2 音频链接 (source/js/wmp64.js)';
      return;
    }
    if (!autoPlay) {
      pendingResumeSec = (resumeSec && resumeSec > 0) ? resumeSec : 0;
      if (audio.getAttribute('src')) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      }
      box.classList.remove('playing');
      setPlayIcon(false);
      noteEl.textContent = '就绪 · 点击 ▶ 播放';
      return;
    }
    pendingResumeSec = 0;
    audio.src = item.url;
    noteEl.textContent = '正在加载音频...';
    var playNow = !!(autoPlay && (!resumeSec || resumeSec <= 0));
    function startPlayForSeq() {
      audio.volume = 0;
      var p = audio.play();
      if (p && p.then) {
        p.then(function () {
          if (seq !== loadSeq) return;
          fadeInAudio(DEFAULT_VOL, 1200);
          box.classList.add('playing');
          setPlayIcon(true);
          noteEl.textContent = '正在播放 · 切页自动续播';
          saveState();
        }).catch(function (err) {
          if (seq !== loadSeq) return;
          if (err && err.name === 'AbortError') return;
          if (err && err.name === 'NotAllowedError') {
            armGestureResume(false);
          } else if (!audio.error) {
            noteEl.textContent = '音频加载失败 · 点击 ▶ 重试或切歌';
          }
        });
      }
    }
    currentMetaHandler = function onMeta() {
      audio.removeEventListener('loadedmetadata', onMeta);
      if (currentMetaHandler === onMeta) currentMetaHandler = null;
      if (seq !== loadSeq) return;
      errStreak = 0;
      if (resumeSec && resumeSec > 0 && resumeSec < audio.duration) {
        audio.currentTime = resumeSec;
      }
      timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
      if (autoPlay && !playNow) {
        startPlayForSeq();
      } else if (!autoPlay) {
        noteEl.textContent = '就绪 · 点击 ▶ 播放';
      }
    };
    audio.addEventListener('loadedmetadata', currentMetaHandler);
    if (playNow) {
      startPlayForSeq();
    }
  }

  playBtn.addEventListener('click', function () {
    var item = PLAYLIST[state.idx];
    if (!item.url) {
      noteEl.textContent = '请先在 source/js/wmp64.js 填入 R2 MP3 直链';
      return;
    }
    if (audio.paused) {
      if (audio.error || !audio.getAttribute('src') || audio.networkState === 3) {
        errStreak = 0;
        audio.src = item.url;
        audio.load();
        noteEl.textContent = '正在加载音频...';
        if (pendingResumeSec > 0) {
          var seekTarget = pendingResumeSec;
          pendingResumeSec = 0;
          var onMetaSeek = function () {
            audio.removeEventListener('loadedmetadata', onMetaSeek);
            if (isFinite(audio.duration) && seekTarget < audio.duration) {
              audio.currentTime = seekTarget;
            }
          };
          audio.addEventListener('loadedmetadata', onMetaSeek);
        }
      }
      audio.volume = 0;
      audio.play().then(function () {
        fadeInAudio(DEFAULT_VOL, 1200);
        box.classList.add('playing');
        setPlayIcon(true);
        noteEl.textContent = '正在播放 · 切页自动续播';
        saveState();
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        if (err && err.name === 'NotAllowedError') {
          armGestureResume(false);
        } else {
          noteEl.textContent = '音频加载失败 · 点击 ▶ 重试或切歌';
        }
      });
    } else {
      if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
      audio.pause();
      box.classList.remove('playing');
      setPlayIcon(false);
      noteEl.textContent = '已暂停';
      saveState();
    }
  });

  box.querySelector('#wmpStop').addEventListener('click', function () {
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    pendingResumeSec = 0;
    audio.pause();
    audio.currentTime = 0;
    box.classList.remove('playing');
    setPlayIcon(false);
    fillEl.style.width = '0%';
    noteEl.textContent = '已停止';
    saveState();
  });
  box.querySelector('#wmpPrev').addEventListener('click', function () { loadTrack(state.idx - 1, true, 0); });
  box.querySelector('#wmpNext').addEventListener('click', function () { loadTrack(state.idx + 1, true, 0); });
  muteBtn.addEventListener('click', function () {
    audio.muted = !audio.muted;
    setMuteIcon(audio.muted);
    emitTrack();
    saveState();
  });
  volSlider.addEventListener('input', function () {
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    var v = Math.max(0, Math.min(100, Number(volSlider.value))) / 100;
    DEFAULT_VOL = v;
    audio.volume = v;
    if (v > 0 && audio.muted) { audio.muted = false; setMuteIcon(false); }
    volPct.textContent = Math.round(v * 100) + '%';
    emitTrack();
    saveState();
  });
  if (listBtn && listEl) {
    listBtn.addEventListener('click', function () {
      if (box.classList.contains('collapsed')) {
        box.classList.remove('collapsed');
        setMinIcon(false);
        if (!box.classList.contains('wmp-docked')) state.collapsed = false;
        listEl.classList.add('open');
      } else {
        listEl.classList.toggle('open');
      }
      var isOpen = listEl.classList.contains('open');
      listBtn.classList.toggle('active', isOpen);
      listBtn.innerHTML = isOpen ? ICON_LIST_OPEN : ICON_LIST;
      syncFloatingBodyClass();
      if (isOpen) {
        var curRow = listEl.querySelector('.wmp-pl-item.active');
        if (curRow && curRow.scrollIntoView) curRow.scrollIntoView({ block: 'nearest' });
      }
      if (window.Win98SFX && window.Win98SFX.click) window.Win98SFX.click();
      saveState();
    });
  }
  var wmpBarEl = box.querySelector('.wmp-bar');
  var wmpAnimEl = null;
  var wmpAnimTimer = null;
  var wmpAnimDone = null;
  function animateWmpBar(fromRect, toRect, onDone) {
    if (wmpAnimTimer) { clearInterval(wmpAnimTimer); wmpAnimTimer = null; }
    if (wmpAnimDone) { var prev = wmpAnimDone; wmpAnimDone = null; prev(); }
    if (!fromRect || !toRect || fromRect.width <= 0 || toRect.width <= 0) { if (onDone) onDone(); return; }
    if (!wmpAnimEl) {
      wmpAnimEl = document.createElement('div');
      wmpAnimEl.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;background:#000;border:1px solid #808080;display:none';
      document.body.appendChild(wmpAnimEl);
    }
    wmpAnimDone = onDone || null;
    var steps = 9, step = 0;
    function paint(t) {
      wmpAnimEl.style.left = Math.round(fromRect.left + (toRect.left - fromRect.left) * t) + 'px';
      wmpAnimEl.style.top = Math.round(fromRect.top + (toRect.top - fromRect.top) * t) + 'px';
      wmpAnimEl.style.width = Math.max(24, Math.round(fromRect.width + (toRect.width - fromRect.width) * t)) + 'px';
      wmpAnimEl.style.height = Math.max(18, Math.round(fromRect.height + (toRect.height - fromRect.height) * t)) + 'px';
    }
    wmpAnimEl.style.display = 'block';
    paint(0);
    wmpAnimTimer = setInterval(function () {
      step++;
      if (step >= steps) {
        clearInterval(wmpAnimTimer);
        wmpAnimTimer = null;
        wmpAnimEl.style.display = 'none';
        var cb = wmpAnimDone;
        wmpAnimDone = null;
        if (cb) cb();
        return;
      }
      paint(step / steps);
    }, 24);
  }

  minBtn.addEventListener('click', function () {
    var willCollapse = !box.classList.contains('collapsed');
    var isFloating = !box.classList.contains('wmp-docked');
    var fromRect = (isFloating && wmpBarEl) ? wmpBarEl.getBoundingClientRect() : null;
    if (window.Win98SFX) {
      if (willCollapse) window.Win98SFX.minimize();
      else window.Win98SFX.restore();
    }
    function applyToggle() {
      box.classList.toggle('collapsed', willCollapse);
      setMinIcon(willCollapse);
      if (willCollapse && listEl && listBtn) {
        listEl.classList.remove('open');
        listBtn.classList.remove('active');
        listBtn.innerHTML = ICON_LIST;
      }
      if (isFloating) state.collapsed = willCollapse;
      syncFloatingBodyClass();
      saveState();
    }
    if (isFloating && fromRect && wmpBarEl) {
      applyToggle();
      var toRect = wmpBarEl.getBoundingClientRect();
      if (Math.abs(toRect.top - fromRect.top) > 4 || Math.abs(toRect.width - fromRect.width) > 4) {
        box.style.visibility = 'hidden';
        animateWmpBar(fromRect, toRect, function () {
          box.style.visibility = '';
        });
      }
    } else {
      applyToggle();
    }
  });
  box.querySelector('#wmpSeek').addEventListener('click', function (e) {
    if (!isFinite(audio.duration) || audio.duration <= 0) return;
    var rect = e.currentTarget.getBoundingClientRect();
    var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * audio.duration;
    saveState();
  });

  audio.addEventListener('timeupdate', function () {
    if (!isFinite(audio.duration) || audio.duration <= 0) return;
    fillEl.style.width = ((audio.currentTime / audio.duration) * 100).toFixed(1) + '%';
    timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
  });
  audio.addEventListener('ended', function () { loadTrack(state.idx + 1, true, 0); });
  audio.addEventListener('playing', function () { errStreak = 0; });
  audio.addEventListener('error', function () {
    if (!audio.getAttribute('src')) return;
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    var wasPlaying = box.classList.contains('playing');
    box.classList.remove('playing');
    setPlayIcon(false);
    errStreak++;
    if (errStreak < PLAYLIST.length && wasPlaying) {
      noteEl.textContent = '音频加载失败，正在切下一首...';
      var seqAtErr = loadSeq;
      setTimeout(function () {
        if (seqAtErr === loadSeq) loadTrack(state.idx + 1, true, 0);
      }, 900);
    } else {
      noteEl.textContent = '音频加载失败 · 点击 ▶ 重试或切歌';
    }
  });

  window.addEventListener('pagehide', saveState);
  setInterval(function () { if (!audio.paused) saveState(); }, 1500);

  function startRandomAfterStartup() {
    if (window.__W98_STARTUP_PLAYING__) {
      noteEl.textContent = '等待 Win98 开机音乐播完...';
      return;
    }
    var item = PLAYLIST[state.idx];
    if (audio.paused && item && item.url) {
      if (!audio.getAttribute('src')) {
        audio.src = item.url;
        audio.load();
      }
      audio.volume = 0;
      audio.play().then(function () {
        fadeInAudio(DEFAULT_VOL, 1500);
        box.classList.add('playing');
        setPlayIcon(true);
        noteEl.textContent = '正在随机播放 · 切页自动续播';
        saveState();
      }).catch(function (err) {
        if (err && err.name === 'NotAllowedError') {
          armGestureResume(true);
        }
      });
    }
  }

  audio.addEventListener('play', emitTrack);
  audio.addEventListener('pause', emitTrack);

  window.WMP64 = {
    getCurrentTrack: function () {
      var item = PLAYLIST[state.idx];
      return {
        idx: state.idx,
        label: item.artist + ' - ' + item.title,
        playing: !audio.paused && !audio.ended,
        muted: !!audio.muted,
        volume: DEFAULT_VOL
      };
    },
    togglePlay: function () {
      playBtn.click();
    },
    toggleMute: function () {
      muteBtn.click();
      return !!audio.muted;
    },
    isMuted: function () {
      return !!audio.muted;
    },
    getVolume: function () {
      return DEFAULT_VOL;
    },
    getPlaylist: function () {
      return PLAYLIST.map(function (it, i) {
        return { idx: i, artist: it.artist, title: it.title };
      });
    },
    playIndex: function (i) {
      loadTrack(Number(i) || 0, true, 0);
    },
    pause: function () {
      if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
      if (!audio.paused) {
        audio.pause();
        box.classList.remove('playing');
        setPlayIcon(false);
        noteEl.textContent = '已因系统异常暂停播放';
        saveState();
      }
    }
  };

  // Wait for Win98 startup sound to finish before starting random BGM
  window.addEventListener('w98:startupStarted', function () {
    if (!hasSaved && audio.paused) noteEl.textContent = '等待 Win98 开机音乐播完...';
  });
  window.addEventListener('w98:startupWaiting', function () {
    if (!hasSaved && audio.paused) noteEl.textContent = '轻点页面任意处开启 Win98 音效与歌单';
  });
  window.addEventListener('w98:startupEnded', function () {
    if (!hasSaved) startRandomAfterStartup();
  });

  if (hasSaved) {
    loadTrack(state.idx, !!state.playing, state.time || 0);
  } else {
    var alreadyBooted = false;
    try { alreadyBooted = sessionStorage.getItem('w98-booted') === '1'; } catch (_) {}
    if (alreadyBooted && !window.__W98_STARTUP_PLAYING__) {
      loadTrack(state.idx, true, 0);
    } else {
      loadTrack(state.idx, false, 0);
      if (window.__W98_STARTUP_PLAYING__) {
        noteEl.textContent = '等待 Win98 开机音乐播完...';
      }
    }
  }
})();
