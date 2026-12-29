/* ============================================================
 * 首页个人主页卡片区 —— 参考 Ivo's Homepage (ivoinkwell.xyz)
 * 纯新增脚本，不修改主题原有 JS
 * 所有可编辑数据集中在 IVO_HOME_CONFIG，改这里即可，无需动 HTML
 * ============================================================ */
(function () {
  'use strict';

  /* ---------------- 配置区（按需修改） ---------------- */
  var IVO_HOME_CONFIG = {
    // 是否只在首页显示（true = 仅在首页注入卡片区）
    onlyHome: true,

    // 资料卡
    profile: {
      avatar: '/img/avatar.jpg',
      name: '喻清洛',
      handle: '@luhaorantxm0906',
      // 逐字打字展示的介绍语
      bio: 'Don\'t let the noise of others\' opinions drown out your own inner voice.',
      location: 'China',
      tags: ['Open Source', 'Minimalist', 'Thinker']
    },

    // 开场 WELCOME 动画
    welcome: {
      enable: true,
      text: 'WELCOME',
      durationMs: 1100,   // 每个字符间隔
      perSessionOnly: true // 同一会话只显示一次
    },

    // 本地时钟
    clock: {
      label: 'Local Time',
      timeZone: 'Asia/Shanghai',
      zoneLabel: 'GMT+8',
      showSeconds: true
    },

    // 社交链接
    social: [
      { name: 'GitHub', icon: 'github', url: 'https://github.com/ylu940599-max' },
      { name: 'X', icon: 'x', url: 'https://x.com/Ivoinkwell' },
      { name: 'Telegram', icon: 'telegram', url: 'https://t.me/ivoinkwell' },
      { name: 'Mail', icon: 'mail', url: 'mailto:contact@ivoinkwell.xyz' }
    ],

    // 作品 / 常用入口磁贴
    crafts: [
      { name: 'Blog',      desc: 'Tech sharing & life notes', icon: 'book',     url: '/diary/' },
      { name: 'Docs',      desc: 'My knowledge base',        icon: 'file',     url: '/categories/' },
      // 以下两个磁贴暂无对应服务，注释保留（需要时取消注释即可）
      // { name: 'Cloud',     desc: 'A file storage',           icon: 'cloud',    url: '/' },
      // { name: 'Codec',     desc: 'CTF encoding / decoding',  icon: 'code',     url: '/' },
      { name: 'GitHub',    desc: 'Open source repos',        icon: 'github',   url: 'https://github.com/ylu940599-max' }
    ],

    // 友链（取自你已有的 source/_data/links.yml）
    friends: [
      { name: '饭啵啵的家', url: 'https://ivoinkwell.xyz', desc: '一个技术博客', color: '#f97316', avatar: '' },
      { name: '帅气多金的单身富少', url: 'https://xuan301.ccwu.cc', desc: '一个零基础入学的博主', color: '#6366f1', avatar: '' }
    ],

    // RSS
    rss: {
      url: '/rss.xml',
      title: 'RSS',
      desc: 'Subscribe via RSS'
    },

    // Console 密码门（示例：这里用的是演示密码与公开链接，绝不放真实内网地址/密码）
    console: {
      title: 'Console',
      subtitle: 'Internal · External',
      password: 'ivoinkwell',          // 演示密码，请改成你自己的
      hint: '前端密码仅作演示，不能真正保护私密入口。敏感服务请放到服务端鉴权之后。',
      groups: [
        {
          label: 'Internal', icon: 'monitor',
          items: [
            { name: 'Router',   desc: 'Main router panel', icon: 'wifi',   url: 'https://example.com' },
            { name: 'NAS',      desc: 'File storage',      icon: 'server', url: 'https://example.com' }
          ]
        },
        {
          label: 'External', icon: 'globe',
          items: [
            { name: 'GitHub',   desc: 'Open source repos',  icon: 'github', url: 'https://github.com/ivoinkwell' },
            { name: 'Blog',     desc: 'My homepage',        icon: 'book',   url: 'https://ivoinkwell.xyz' }
          ]
        }
      ]
    },

    // 视觉特效开关
    effects: {
      aurora: true,         // 极光流动背景
      noise: true,          // 噪点
      gradientBorder: true, // 卡片渐变描边
      glow: true,           // hover 光晕
      sheen: true,          // 扫光
      tilt: true,           // 鼠标倾斜
      customCursor: false   // 自定义光标（默认关，需要可改 true）
    }
  };

  /* ---------------- 图标（内联 SVG，避免额外依赖） ---------------- */
  var ICONS = {
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    x: '<path d="M4 4l11.5 11.5M20 4L8.5 15.5M4 20l6-6M20 20l-6-6"/>',
    telegram: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M22 6l-10 7L2 6"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    palette: '<circle cx="12" cy="12" r="10"/><circle cx="8" cy="9" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="9" r="1"/>',
    sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    auto: '<circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor" stroke="none"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    rss: '<path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1" fill="currentColor"/>',
    terminal: '<path d="M4 17l6-6-6-6M12 19h8"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14 0M8.5 16a6 6 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',
    server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'
  };

  function svg(name, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.link) + '</svg>';
  }

  /* ---------------- 工具 ---------------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function isHome() {
    var p = window.location.pathname;
    return p === '/' || p === '' || p === '/index.html' || /\/page\/\d+/.test(p);
  }

  /* ---------------- 1) 极光背景 ---------------- */
  function injectAurora() {
    if (!IVO_HOME_CONFIG.effects.aurora) return;
    var wrap = el('div', 'ivo-home-aurora');
    wrap.appendChild(el('div', 'ivo-home-aurora__blob ivo-home-aurora__blob--a'));
    wrap.appendChild(el('div', 'ivo-home-aurora__blob ivo-home-aurora__blob--b'));
    if (IVO_HOME_CONFIG.effects.noise) wrap.appendChild(el('div', 'ivo-home-noise'));
    document.body.insertBefore(wrap, document.body.firstChild);
  }

  /* ---------------- 2) 卡片 HTML ---------------- */
  function profileCard(cfg) {
    var tags = (cfg.tags || []).map(function (t) { return '<span class="ivo-chip">' + t + '</span>'; }).join('');
    return '<div class="ivo-home-card ivo-home-card--profile" data-tilt>' +
      '<div class="ivo-profile">' +
        '<div class="ivo-profile__top">' +
          '<img class="ivo-profile__avatar" src="' + cfg.avatar + '" alt="' + cfg.name + '">' +
          '<div>' +
            '<h2 class="ivo-profile__name">' + cfg.name + '</h2>' +
            '<p class="ivo-profile__handle">' + cfg.handle + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="ivo-profile__bio"><span class="ivo-type-target"></span><span class="ivo-type-cursor">|</span></p>' +
        '<div class="ivo-profile__tags">' + tags + '</div>' +
        '<div class="ivo-profile__meta">' + svg('pin') + '<span>' + cfg.location + '</span></div>' +
      '</div>' +
    '</div>';
  }

  function clockCard(cfg) {
    var sec = cfg.showSeconds
      ? '<span class="ivo-clock__sep">:</span><span class="ivo-clock__cell" data-clock="s">00</span>'
      : '';
    return '<div class="ivo-home-card ivo-clock" data-tilt>' +
      '<div class="ivo-card__title">' + svg('clock') + cfg.label + '</div>' +
      '<div class="ivo-clock__digits">' +
        '<span class="ivo-clock__cell" data-clock="h">00</span>' +
        '<span class="ivo-clock__sep">:</span>' +
        '<span class="ivo-clock__cell" data-clock="m">00</span>' + sec +
      '</div>' +
      '<div class="ivo-clock__zone">' + cfg.timeZone + ' · ' + cfg.zoneLabel + '</div>' +
    '</div>';
  }

  function themeCard() {
    function b(v, label, icon) {
      return '<button type="button" class="ivo-theme__btn" data-mode="' + v + '">' + svg(icon) + '<span>' + label + '</span></button>';
    }
    return '<div class="ivo-home-card" data-tilt>' +
      '<div class="ivo-card__title">' + svg('palette') + 'Theme</div>' +
      '<div class="ivo-theme__row">' +
        b('light', '浅色', 'sun') + b('dark', '深色', 'moon') + b('auto', '跟随系统', 'auto') +
      '</div>' +
    '</div>';
  }

  function socialCard(items) {
    var links = items.map(function (it) {
      return '<a class="ivo-social__link" href="' + it.url + '" target="_blank" rel="noopener">' +
        svg(it.icon) + '<span>' + it.name + '</span></a>';
    }).join('');
    return '<div class="ivo-home-card" data-tilt>' +
      '<div class="ivo-card__title">' + svg('link') + 'Social</div>' +
      '<div class="ivo-social__list">' + links + '</div>' +
    '</div>';
  }

  function craftsCard(items) {
    var tiles = items.map(function (it) {
      return '<a class="ivo-craft" href="' + it.url + '" target="_blank" rel="noopener">' +
        svg(it.icon) + '<span class="ivo-craft__name">' + it.name + '</span>' +
        '<span class="ivo-craft__desc">' + (it.desc || '') + '</span></a>';
    }).join('');
    return '<div class="ivo-home-card ivo-home-card--wide" data-tilt>' +
      '<div class="ivo-card__title">' + svg('code') + 'Crafts</div>' +
      '<div class="ivo-crafts">' + tiles + '</div>' +
    '</div>';
  }

  function friendsCard(items) {
    var list = items.map(function (f) {
      var avatar = f.avatar
        ? '<img class="ivo-friend__avatar" src="' + f.avatar + '" alt="">'
        : '<span class="ivo-friend__avatar" style="--ivo-friend-color:' + (f.color || '#6750a4') + '">' +
          (f.name || '?').charAt(0) + '</span>';
      return '<a class="ivo-friend" href="' + f.url + '" target="_blank" rel="noopener">' +
        avatar + '<div class="ivo-friend__info">' +
        '<div class="ivo-friend__name">' + f.name + '</div>' +
        '<div class="ivo-friend__desc">' + (f.desc || '') + '</div></div></a>';
    }).join('');
    return '<div class="ivo-home-card" data-tilt>' +
      '<div class="ivo-card__title">' + svg('link') + 'Friends</div>' +
      '<div class="ivo-friends">' + list + '</div>' +
    '</div>';
  }

  function rssCard(cfg) {
    return '<div class="ivo-home-card" data-tilt>' +
      '<div class="ivo-card__title">' + svg('rss') + 'Feed</div>' +
      '<a class="ivo-action" href="' + cfg.url + '" target="_blank" rel="noopener">' +
        svg('rss') + '<span class="ivo-action__text"><b>' + cfg.title + '</b><span>' + cfg.desc + '</span></span>' +
        '<span class="ivo-action__arrow">›</span></a>' +
    '</div>';
  }

  function consoleCard(cfg) {
    return '<div class="ivo-home-card" data-tilt>' +
      '<div class="ivo-card__title">' + svg('terminal') + 'Console</div>' +
      '<button type="button" class="ivo-action" data-console-open>' +
        svg('terminal') + '<span class="ivo-action__text"><b>' + cfg.title + '</b><span>' + cfg.subtitle + '</span></span>' +
        '<span class="ivo-action__arrow">›</span></button>' +
    '</div>';
  }

  function consoleModal(cfg) {
    var modal = el('div', 'ivo-modal');
    modal.setAttribute('data-console-modal', '');
    var groupsHtml = cfg.groups.map(function (g) {
      var items = g.items.map(function (it) {
        return '<a class="ivo-console-item" href="' + it.url + '" target="_blank" rel="noopener">' +
          svg(it.icon) + '<div><b>' + it.name + '</b><span>' + (it.desc || '') + '</span></div></a>';
      }).join('');
      return '<div class="ivo-console-group"><div class="ivo-console-group__label">' + g.label + '</div>' + items + '</div>';
    }).join('');

    modal.innerHTML =
      '<div class="ivo-modal__panel">' +
        '<div class="ivo-modal__head">' +
          '<div><div class="ivo-modal__title">' + cfg.title + '</div>' +
          '<div class="ivo-modal__subtitle">' + cfg.subtitle + '</div></div>' +
          '<button type="button" class="ivo-modal__close" data-console-close aria-label="关闭">×</button>' +
        '</div>' +
        '<div data-console-lock>' +
          '<label class="ivo-modal__label" for="ivo-console-pwd">请输入访问密码</label>' +
          '<input class="ivo-modal__input" id="ivo-console-pwd" type="password" placeholder="Password" autocomplete="off">' +
          '<button type="button" class="ivo-modal__unlock" data-console-unlock>解锁</button>' +
          '<p class="ivo-modal__err" data-console-err></p>' +
          '<p class="ivo-modal__hint">' + (cfg.hint || '') + '</p>' +
        '</div>' +
        '<div data-console-content style="display:none">' + groupsHtml + '</div>' +
      '</div>';
    document.body.appendChild(modal);
    return modal;
  }

  /* ---------------- 3) 交互 ---------------- */
  function initTypewriter() {
    var target = document.querySelector('.ivo-type-target');
    if (!target) return;
    var text = IVO_HOME_CONFIG.profile.bio || '';
    var i = 0;
    (function step() {
      if (i <= text.length) {
        target.textContent = text.slice(0, i++);
        setTimeout(step, i === 1 ? 300 : 55);
      }
    })();
  }

  function initClock() {
    var fmt = { timeZone: IVO_HOME_CONFIG.clock.timeZone, hour: '2-digit', minute: '2-digit', hour12: false };
    var secFmt = { timeZone: IVO_HOME_CONFIG.clock.timeZone, second: '2-digit' };
    function pad(n) { return String(n).padStart(2, '0'); }
    function tick() {
      var now = new Date();
      var hm = new Intl.DateTimeFormat('en-GB', fmt).format(now).split(':');
      var h = document.querySelector('[data-clock="h"]');
      var m = document.querySelector('[data-clock="m"]');
      var s = document.querySelector('[data-clock="s"]');
      if (h) h.textContent = pad(parseInt(hm[0], 10));
      if (m) m.textContent = pad(parseInt(hm[1], 10));
      if (s) s.textContent = pad(parseInt(new Intl.DateTimeFormat('en-GB', secFmt).format(now), 10));
    }
    tick();
    setInterval(tick, 1000);
  }

  var themeApply = null;

  function initTheme() {
    var current;
    try { current = localStorage.getItem('displayMode') || 'auto'; } catch (e) { current = 'auto'; }
    // 纠正旧版本可能写入的无效值（如 "undefined"）
    if (current !== 'light' && current !== 'dark' && current !== 'auto') current = 'auto';

    function isDark(mode) {
      return mode === 'dark' || (mode === 'auto' &&
        window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }

    // 统一应用：直接切换 body 的明暗 class，不依赖"隐藏菜单转发事件"的链路
    function apply(mode) {
      current = mode;
      var dark = isDark(mode);
      document.body.classList.toggle('mdui-theme-dark', dark);
      document.body.classList.toggle('mdui-theme-light', !dark);
      // html 也同步明暗类，保证页面不足一屏时底部背景与深色主题一致（不再露白）
      document.documentElement.classList.toggle('mdui-theme-dark', dark);
      document.documentElement.classList.toggle('mdui-theme-light', !dark);
      try { localStorage.setItem('displayMode', mode); } catch (e) {}
      // 仅同步桌面菜单的显示值，不派发 change（避免移动端隐藏组件异常）
      var menu = document.querySelector('.appbar-display-mode');
      if (menu) { try { if (menu.value !== mode) menu.value = mode; } catch (e) {} }
      var icon = document.querySelector('.appbar-display-mode-icon');
      if (icon) icon.name = mode + '_mode';
      // 同步卡片区按钮高亮
      document.querySelectorAll('.ivo-theme__btn').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-mode') === mode);
      });
    }
    // 供无刷新跳转后同步高亮：始终读取已保存的模式，绝不传 undefined 覆盖主题
    themeApply = function () {
      var saved;
      try { saved = localStorage.getItem('displayMode'); } catch (e) {}
      if (saved && saved !== 'undefined') apply(saved);
      else apply(current);
    };

    // 无刷新跳转后可能重复调用，监听器只绑定一次，仅同步高亮
    if (window.__ivoThemeListenersBound) {
      apply(current);
      return;
    }
    window.__ivoThemeListenersBound = true;

    // 1) 首页卡片区的三个按钮：事件委托，无论按钮何时插入 DOM 都能可靠触发
    document.addEventListener('click', function (e) {
      var t = e.target;
      var btn = t && t.closest ? t.closest('.ivo-theme__btn') : null;
      if (btn) apply(btn.getAttribute('data-mode'));
    });

    // 2) 手机端顶栏「显示模式」弹窗的三个选项：capture 阶段直接接管，
    //    确保触摸点击时立即切换，不依赖隐藏在桌面菜单里的 change 转发
    ['light', 'dark', 'auto'].forEach(function (mode) {
      var el = document.getElementById('mobile-mode-' + mode);
      if (el) el.addEventListener('click', function () { apply(mode); }, true);
    });

    // 3) 桌面端菜单变化时，同步卡片按钮高亮与图标
    var menu = document.querySelector('.appbar-display-mode');
    if (menu) {
      menu.addEventListener('change', function () {
        var m = menu.value || 'auto';
        document.querySelectorAll('.ivo-theme__btn').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-mode') === m);
        });
        var icon = document.querySelector('.appbar-display-mode-icon');
        if (icon) icon.name = m + '_mode';
      });
    }

    // 4) 跟随系统模式下，响应系统主题变化
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () { if (current === 'auto') apply('auto'); };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }

    apply(current);
  }

  function initTilt() {
    if (!IVO_HOME_CONFIG.effects.tilt) return;
    var cards = document.querySelectorAll('.ivo-home-grid [data-tilt]');
    cards.forEach(function (card) {
      // 入场动画用 fill-mode:both 会锁定 transform，结束后清除，避免压制 tilt
      card.addEventListener('animationend', function () { card.style.animation = 'none'; }, { once: true });
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - .5;
        var py = (e.clientY - r.top) / r.height - .5;
        card.style.transform = 'perspective(800px) rotateX(' + (-py * 6).toFixed(2) + 'deg) rotateY(' + (px * 6).toFixed(2) + 'deg) translateY(-2px)';
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });
  }

  function initConsole() {
    var cfg = IVO_HOME_CONFIG.console;
    var modal = consoleModal(cfg);
    var openBtn = document.querySelector('[data-console-open]');
    var closeBtn = modal.querySelector('[data-console-close]');
    var unlockBtn = modal.querySelector('[data-console-unlock]');
    var pwd = modal.querySelector('#ivo-console-pwd');
    var err = modal.querySelector('[data-console-err]');
    var lock = modal.querySelector('[data-console-lock]');
    var content = modal.querySelector('[data-console-content]');

    function open() {
      modal.classList.add('is-open');
      lock.style.display = '';
      content.style.display = 'none';
      err.textContent = '';
      pwd.value = '';
      setTimeout(function () { pwd.focus(); }, 50);
    }
    function close() { modal.classList.remove('is-open'); }

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    function tryUnlock() {
      if (pwd.value === cfg.password) {
        lock.style.display = 'none';
        content.style.display = '';
        err.textContent = '';
      } else {
        err.textContent = '密码错误，请重试';
        pwd.select();
      }
    }
    if (unlockBtn) unlockBtn.addEventListener('click', tryUnlock);
    if (pwd) pwd.addEventListener('keydown', function (e) { if (e.key === 'Enter') tryUnlock(); });
  }

  function initCustomCursor() {
    if (!IVO_HOME_CONFIG.effects.customCursor) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    var dot = el('div', 'ivo-cursor-dot');
    var ring = el('div', 'ivo-cursor-ring');
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    document.addEventListener('mousemove', function (e) {
      dot.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px) translate(-50%,-50%)';
      requestAnimationFrame(function () {
        ring.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px) translate(-50%,-50%)';
      });
    });
    document.addEventListener('mouseover', function (e) {
      ring.classList.toggle('is-hover', !!(e.target.closest && e.target.closest('a,button')));
    });
  }

  function initWelcome() {
    var cfg = IVO_HOME_CONFIG.welcome;
    if (!cfg.enable) return;
    var key = 'ivo-welcome-shown';
    if (cfg.perSessionOnly) {
      try {
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, '1');
      } catch (e) {}
    }
    var overlay = el('div', 'ivo-welcome');
    overlay.appendChild(el('div', 'ivo-welcome__text'));
    document.body.appendChild(overlay);
    var text = overlay.querySelector('.ivo-welcome__text');
    var i = 0;
    (function step() {
      if (i <= cfg.text.length) {
        text.textContent = cfg.text.slice(0, i++);
        setTimeout(step, cfg.durationMs / Math.max(cfg.text.length, 1));
      } else {
        setTimeout(function () {
          overlay.classList.add('is-hide');
          setTimeout(function () { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 650);
        }, 500);
      }
    })();
  }

  /* ---------------- 组装 ---------------- */
  function build() {
    if (IVO_HOME_CONFIG.onlyHome && !isHome()) return;

    injectAurora();

    var grid = el('div', 'ivo-home-grid');
    if (IVO_HOME_CONFIG.effects.gradientBorder) grid.classList.add('ivo-fx-border');
    if (IVO_HOME_CONFIG.effects.glow) grid.classList.add('ivo-fx-glow');
    if (IVO_HOME_CONFIG.effects.sheen) grid.classList.add('ivo-fx-sheen');
    if (IVO_HOME_CONFIG.effects.tilt) grid.classList.add('ivo-fx-tilt');

    grid.innerHTML =
      profileCard(IVO_HOME_CONFIG.profile) +
      clockCard(IVO_HOME_CONFIG.clock) +
      themeCard() +
      socialCard(IVO_HOME_CONFIG.social) +
      craftsCard(IVO_HOME_CONFIG.crafts) +
      friendsCard(IVO_HOME_CONFIG.friends) +
      rssCard(IVO_HOME_CONFIG.rss) +
      consoleCard(IVO_HOME_CONFIG.console);

    var wrap = el('div', 'ivo-home-wrap');
    wrap.appendChild(el('div', 'ivo-home-heading', 'HIGHLIGHTS'));
    wrap.appendChild(grid);

    // 插入到文章列表之前
    var anchor = document.querySelector('.articles-container') || document.querySelector('.banner-wrapper');
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(wrap, anchor);
    } else {
      var main = document.querySelector('.main') || document.querySelector('main');
      if (main) main.insertBefore(wrap, main.firstChild);
    }

    initTypewriter();
    initClock();
    initTilt();
    initConsole();
    initCustomCursor();
    initWelcome();
  }

  // 隐藏侧边栏已在 _config.yml 注释掉的菜单项
  // 作用：浏览器若缓存了旧版 HTML（max-age=600），仍不会把已隐藏的项显示出来
  // 若以后要恢复这些菜单，需同时从下面数组和 _config.yml 的注释中移除
  function hideNavItems() {
    var hiddenPaths = ['/tags/', '/about/', '/shuoshuo/'];
    document.querySelectorAll('.nav-list mdui-list-item[href]').forEach(function (item) {
      var href = item.getAttribute('href') || '';
      if (hiddenPaths.some(function (p) { return href === p || href.indexOf(p) === 0; })) {
        item.hidden = true;
        item.style.display = 'none';
      }
    });
  }

  // 点击音乐面板以外的任意位置收起播放面板（不改动主题自带 music.js）
  // 面板与音乐球内部的点击不处理，仍由主题自身逻辑控制
  function initMusicOutsideClick() {
    document.addEventListener('click', function (e) {
      var widget = document.getElementById('music-widget');
      if (!widget || !widget.classList.contains('expanded')) return;
      if (widget.contains(e.target)) return;
      widget.classList.remove('expanded');
    });
  }

  // 友链页：补「交换友链」卡片并让页脚贴底，消除列表下方大片空白
  function initFriendsPage() {
    var page = document.querySelector('.friends-page');
    document.body.classList.toggle('ivo-friends-page', !!page);
    // 「博客说一说」等短页面同样需要页脚贴底，避免深色模式下方露白
    var talkPage = document.querySelector('.talk-card, .no-talks');
    document.body.classList.toggle('ivo-tall-page', !!talkPage);
    if (!page || page.querySelector('.ivo-friends-join')) return;

    var join = el('div', 'ivo-friends-join',
      '<div class="ivo-friends-join__head">' +
        '<span class="ivo-friends-join__icon"><mdui-icon>link</mdui-icon></span>' +
        '<div>' +
          '<div class="ivo-friends-join__title">交换友链</div>' +
          '<div class="ivo-friends-join__sub">欢迎志同道合的站点互换友链</div>' +
        '</div>' +
      '</div>' +
      '<p class="ivo-friends-join__desc">站点内容原创、能够稳定访问即可。按下面的格式在留言板留个言，审核通过后就会出现在上方列表中。</p>' +
      '<div class="ivo-friends-join__format">' +
        '<span class="ivo-friends-join__label">申请格式</span>' +
        '<mdui-chip class="ivo-friends-join__chip">网站名称</mdui-chip>' +
        '<mdui-chip class="ivo-friends-join__chip">网站地址</mdui-chip>' +
        '<mdui-chip class="ivo-friends-join__chip">网站简介</mdui-chip>' +
        '<mdui-chip class="ivo-friends-join__chip">头像链接（可选）</mdui-chip>' +
      '</div>' +
      '<div class="ivo-friends-join__foot">' +
        '<span class="ivo-friends-join__note">留言后我会尽快处理，期待你的站点</span>' +
        '<mdui-button class="ivo-friends-join__btn" href="/message/" variant="tonal" end-icon="arrow_forward">去留言板申请</mdui-button>' +
      '</div>'
    );
    page.appendChild(join);
  }

  // 主题切换需在所有页面生效（手机端弹窗在文章页也存在），故独立于 build 调用
  // 注意：必须先 build() 注入 THEME 卡片按钮，再 initTheme() 绑定点击与高亮
  function boot() {
    hideNavItems();
    build();
    initTheme();
    initMusicOutsideClick();
    initFriendsPage();
    // 供无刷新跳转（custom-spa.js）在回到首页时重新渲染卡片区
    window.IVO_HOME_RERENDER = function () {
      var old = document.querySelector('.ivo-home-wrap');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      // 离开首页时移除极光背景，避免内页页脚下方露出彩色渐变
      if (!isHome()) {
        var aurora = document.querySelector('.ivo-home-aurora');
        if (aurora && aurora.parentNode) aurora.parentNode.removeChild(aurora);
      }
      build();
      initFriendsPage();
      if (themeApply) themeApply();
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
