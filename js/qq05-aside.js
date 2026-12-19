/* ============================================================
   QQ 2005 Sidebar Profile Card for Butterfly Subpages
   Externalized from _config.butterfly.yml inject.bottom to avoid
   Butterfly's native lazyload HTML regex injecting loading='lazy'
   into inline <script> string literals.
   ============================================================ */
(function () {
  function renderQQ2005Aside() {
    var card = document.querySelector('#aside-content .card-widget.card-info');
    if (!card || card.dataset.qq05) return;
    card.dataset.qq05 = '1';
    card.innerHTML =
      '<div class="qq05-bar"><span>QQ 2005 · 个人资料</span><span class="qq05-online" title="点击切换 QQ 在线状态"><i></i><span>在线</span></span></div>' +
      '<div class="qq05-main">' +
        '<div class="qq05-ava" title="2005 像素版 · 悬停穿越回 2026 高清原图"><img class="qq-ava-retro" src="/img/mayadajie-2005.png" alt="泠潇"><img class="qq-ava-hd" data-src="/img/mayadajie.jpg" alt="" style="visibility:hidden"></div>' +
        '<div style="min-width:0">' +
          '<div class="qq05-name-row">' +
            '<span class="qq05-name">泠潇</span>' +
            '<span class="qq05-lvl" title="QQ等级：1皇冠 2月亮 3星星 (Lv.75)">' +
              '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b45309" d="M1 3h1v1h1v1h1V3h1V2h2v1h1v2h1V4h1V3h1v7H1V3z"/><path fill="#facc15" d="M2 5h1v1h2V4h2v2h2V5h1v4H2V5z"/><rect x="5" y="6" width="2" height="2" fill="#dc2626"/></svg>' +
              '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b45309" d="M5 1h4v1H8v1H7v2h1v2h1v1h1v1H9v1H5V9H4V8H3V4h1V2h1V1z"/><path fill="#fde047" d="M5 2h2v1H6v2H5v2h1v1h2v1H5V8H4V4h1V2z"/></svg>' +
              '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b45309" d="M5 1h4v1H8v1H7v2h1v2h1v1h1v1H9v1H5V9H4V8H3V4h1V2h1V1z"/><path fill="#fde047" d="M5 2h2v1H6v2H5v2h1v1h2v1H5V8H4V4h1V2z"/></svg>' +
              '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b45309" d="M5 1h2v3h3v2H8v2h1v2H7V9H5v1H3V8h1V6H2V4h3V1z"/><path fill="#fde047" d="M5 2h2v3h2v1H7v2h1v1H6V8H4v1h1V7H3V5h2V2z"/></svg>' +
              '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b45309" d="M5 1h2v3h3v2H8v2h1v2H7V9H5v1H3V8h1V6H2V4h3V1z"/><path fill="#fde047" d="M5 2h2v3h2v1H7v2h1v1H6V8H4v1h1V7H3V5h2V2z"/></svg>' +
              '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b45309" d="M5 1h2v3h3v2H8v2h1v2H7V9H5v1H3V8h1V6H2V4h3V1z"/><path fill="#fde047" d="M5 2h2v3h2v1H7v2h1v1H6V8H4v1h1V7H3V5h2V2z"/></svg>' +
            '</span>' +
          '</div>' +
          '<div class="qq05-sign">被困在十七岁的夏天永远长不大的某人，<br>爱好是数码、音乐和写作</div>' +
        '</div>' +
      '</div>' +
      '<div class="qq05-meta">' +
        '<div class="qq05-field"><img src="/img/win98/users-2.png?v=2.1.4" alt=""><b>性别</b>男</div>' +
        '<div class="qq05-field"><img src="/img/win98/clock.png" alt=""><b>时区</b>UTC+8</div>' +
        '<div class="qq05-field"><img src="/img/win98/world.png" alt=""><b>所在地</b>海南海口</div>' +
        '<div class="qq05-field"><img src="/img/win98/badge.png" alt=""><b>MBTI</b>ENFP-T</div>' +
        '<div class="qq05-field"><img src="/img/win98/book.png" alt=""><b>学校</b>海南大学 · 传播学（在读）</div>' +
      '</div>' +
      '<div class="qq05-foot">' +
        '<a href="mailto:linsovo@qq.com"><img src="/img/win98/mail-w98.png" alt="">邮箱</a>' +
        '<a href="https://github.com/linsovo" target="_blank" rel="noopener"><img src="/img/win98/console_prompt-0.png?v=2.1.4" alt="">GitHub</a>' +
        '<a href="https://space.bilibili.com/114187952" target="_blank" rel="noopener"><img src="/img/win98/network_televisons-0.png" alt="">B站</a>' +
      '</div>';

    var stWrap = card.querySelector('.qq05-online');
    var stDot = stWrap ? stWrap.querySelector('i') : null;
    var stTxt = stWrap ? stWrap.querySelector('span') : null;
    if (stWrap && stDot && stTxt) {
      var STATES = [
        { t: '在线', c: '#4ade80' },
        { t: '忙碌', c: '#ef4444' },
        { t: '离开', c: '#facc15' },
        { t: '隐身', c: '#9ca3af' }
      ];
      var stIdx = 0;
      stWrap.style.cursor = 'var(--w98-cur-hand, pointer)';
      stWrap.addEventListener('click', function (e) {
        e.stopPropagation();
        stIdx = (stIdx + 1) % STATES.length;
        stTxt.textContent = STATES[stIdx].t;
        stDot.style.background = STATES[stIdx].c;
        if (window.Win98SFX && window.Win98SFX.ding) window.Win98SFX.ding();
      });
    }

    var avaWrap = card.querySelector('.qq05-ava');
    var hdImg = card.querySelector('.qq-ava-hd');
    if (avaWrap && hdImg) {
      var loadHd = function () {
        if (hdImg.getAttribute('src') || !hdImg.dataset.src) return;
        hdImg.onload = function () { hdImg.style.visibility = ''; };
        hdImg.src = hdImg.dataset.src;
        if (hdImg.complete && hdImg.naturalWidth > 0) hdImg.style.visibility = '';
      };
      avaWrap.addEventListener('pointerenter', loadHd, { once: true });
      avaWrap.addEventListener('focusin', loadHd, { once: true });
      avaWrap.addEventListener('touchstart', loadHd, { once: true, passive: true });
    }
  }

  function guardBusuanziSpinners() {
    setTimeout(function () {
      ['busuanzi_value_page_pv', 'busuanzi_value_site_pv', 'busuanzi_value_site_uv'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.querySelector('.fa-spinner')) {
          el.textContent = '--';
        }
      });
    }, 4000);
  }

  function initSubpageEnhancements() {
    renderQQ2005Aside();
    guardBusuanziSpinners();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSubpageEnhancements);
  } else {
    initSubpageEnhancements();
  }
  if (window.btf && btf.addGlobalFn) {
    btf.addGlobalFn('pjaxComplete', initSubpageEnhancements, 'qq05Aside');
  }
})();
