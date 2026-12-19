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
      '<div class="qq05-bar"><span class="qq05-bar-l"><img src="/img/favicon-16.png?v=2.2.0" alt=""><span>QQ 2005 · 个人资料</span></span><span class="qq05-online" title="点击切换 QQ 在线状态"><img class="qq05-st-ico" src="/img/qq/st-online.png?v=2.2.0" alt=""><span>在线</span></span></div>' +
      '<div class="qq05-main">' +
        '<div class="qq05-ava" title="2005 像素版 · 悬停穿越回 2026 高清原图"><img class="qq-ava-retro" src="/img/mayadajie-2005.png" alt="泠潇"><img class="qq-ava-hd" data-src="/img/mayadajie.jpg" alt="" style="visibility:hidden"></div>' +
        '<div style="min-width:0">' +
          '<div class="qq05-name-row">' +
            '<span class="qq05-name">泠潇</span>' +
            '<span class="qq05-lvl" title="QQ等级：1皇冠 2月亮 3星星 (Lv.75)">' +
              '<img src="/img/qq/lvl-crown.png?v=2.2.0" alt="皇冠" width="13" height="13">' +
              '<img src="/img/qq/lvl-moon.png?v=2.2.0" alt="月亮" width="13" height="13">' +
              '<img src="/img/qq/lvl-moon.png?v=2.2.0" alt="月亮" width="13" height="13">' +
              '<img src="/img/qq/lvl-star.png?v=2.2.0" alt="星星" width="13" height="13">' +
              '<img src="/img/qq/lvl-star.png?v=2.2.0" alt="星星" width="13" height="13">' +
              '<img src="/img/qq/lvl-star.png?v=2.2.0" alt="星星" width="13" height="13">' +
            '</span>' +
          '</div>' +
          '<div class="qq05-sign">被困在十七岁的夏天永远长不大的某人，<br>爱好是数码、音乐和写作</div>' +
        '</div>' +
      '</div>' +
      '<div class="qq05-meta">' +
        '<div class="qq05-field"><img src="/img/win98/users-2.png?v=2.2.0" alt=""><b>性别</b>男</div>' +
        '<div class="qq05-field"><img src="/img/win98/clock.png" alt=""><b>时区</b>UTC+8</div>' +
        '<div class="qq05-field"><img src="/img/win98/world.png" alt=""><b>所在地</b>海南海口</div>' +
        '<div class="qq05-field"><img src="/img/win98/badge.png" alt=""><b>MBTI</b>ENFP-T</div>' +
        '<div class="qq05-field"><img src="/img/win98/book.png" alt=""><b>学校</b>海南大学 · 传播学（在读）</div>' +
      '</div>' +
      '<div class="qq05-foot">' +
        '<a href="mailto:linsovo@qq.com"><img src="/img/win98/mail-w98.png" alt="">邮箱</a>' +
        '<a href="https://github.com/linsovo" target="_blank" rel="noopener"><img src="/img/win98/console_prompt-0.png?v=2.2.0" alt="">GitHub</a>' +
        '<a href="https://space.bilibili.com/114187952" target="_blank" rel="noopener"><img src="/img/win98/tvx_128-2.png?v=2.2.0" alt="">B站</a>' +
      '</div>';

    var stWrap = card.querySelector('.qq05-online');
    var stDot = stWrap ? stWrap.querySelector('.qq05-st-ico') : null;
    var stTxt = stWrap ? stWrap.querySelector('span') : null;
    if (stWrap && stDot && stTxt) {
      var STATES = [
        { t: '在线', ico: '/img/qq/st-online.png?v=2.2.0' },
        { t: '忙碌', ico: '/img/qq/st-busy.png?v=2.2.0' },
        { t: '离开', ico: '/img/qq/st-away.png?v=2.2.0' },
        { t: '隐身', ico: '/img/qq/st-invisible.png?v=2.2.0' }
      ];
      var stIdx = 0;
      stWrap.style.cursor = 'var(--w98-cur-hand, pointer)';
      stWrap.addEventListener('click', function (e) {
        e.stopPropagation();
        stIdx = (stIdx + 1) % STATES.length;
        stTxt.textContent = STATES[stIdx].t;
        stDot.src = STATES[stIdx].ico;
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

  function getAsideWinIcon(card) {
    if (card.classList.contains('card-announcement')) return '/img/win98/loudspeaker_rays-1.png?v=2.2.0';
    if (card.classList.contains('card-links') || card.id === 'card-links') return '/img/win98/network-neighborhood.png?v=2.2.0';
    if (card.id === 'card-toc' || card.classList.contains('card-toc')) return '/img/win98/help_book_cool-4.png?v=2.2.0';
    if (card.classList.contains('card-webinfo')) return '/img/win98/msinfo32-1.png?v=2.2.0';
    if (card.classList.contains('card-categories')) return '/img/win98/directory_open_file_mydocs-4.png?v=2.2.0';
    if (card.classList.contains('card-tags')) return '/img/win98/badge.png';
    return '/img/win98/notepad_file-0.png?v=2.2.0';
  }

  function renderWin98AsideWindows() {
    var cards = document.querySelectorAll('#aside-content .card-widget:not(.card-info)');
    cards.forEach(function (card) {
      if (card.dataset.w98Win) return;
      var head = card.querySelector(':scope > .item-headline');
      if (!head) return;
      card.dataset.w98Win = '1';
      card.classList.add('w98-aside-win');

      var oldIco = head.querySelector('i');
      var img = document.createElement('img');
      img.className = 'w98-card-ico';
      img.src = getAsideWinIcon(card);
      img.alt = '';
      img.width = 16;
      img.height = 16;
      if (oldIco) oldIco.replaceWith(img);
      else head.insertBefore(img, head.firstChild);

      var foldBtn = document.createElement('button');
      foldBtn.type = 'button';
      foldBtn.className = 'w98-card-min';
      foldBtn.setAttribute('data-sfx', 'custom');
      foldBtn.title = '折叠/展开窗口';
      foldBtn.textContent = '_';
      foldBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var collapsed = card.classList.toggle('w98-card-collapsed');
        foldBtn.textContent = collapsed ? '+' : '_';
        if (window.Win98SFX) {
          if (collapsed && window.Win98SFX.minimize) window.Win98SFX.minimize();
          else if (!collapsed && window.Win98SFX.restore) window.Win98SFX.restore();
        }
      });
      head.appendChild(foldBtn);

      var body = document.createElement('div');
      body.className = 'w98-card-body';
      var next = head.nextSibling;
      while (next) {
        var cur = next;
        next = next.nextSibling;
        body.appendChild(cur);
      }
      card.appendChild(body);
    });
  }

  function initSubpageEnhancements() {
    renderQQ2005Aside();
    renderWin98AsideWindows();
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
