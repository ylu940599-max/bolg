/* 站内无刷新跳转（PJAX）：保持右下角音乐播放器与 <audio> 不中断 */
(function () {
  var loadedSrc = {};
  var busy = false;

  // 记录首屏已加载的外链脚本，避免跳转时重复执行
  document.querySelectorAll('script[src]').forEach(function (s) {
    loadedSrc[s.getAttribute('src')] = true;
  });

  var LINK_SELECTOR = 'a[href], mdui-list-item[href], mdui-button[href], mdui-fab[href], mdui-chip[href]';
  var SKIP_EXT = /\.(mp3|flac|wav|ogg|m4a|jpg|jpeg|png|gif|webp|svg|ico|pdf|zip|rar|7z|doc|docx|xls|xlsx|ppt|pptx)(\?|$)/i;

  function shouldIntercept(el, e) {
    if (!el || e.defaultPrevented || e.button !== 0 ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
    if (el.hasAttribute('download') || el.getAttribute('target') === '_blank' ||
        el.classList.contains('no-transition')) return false;

    var href = el.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(href)) return false;
    if (SKIP_EXT.test(href)) return false;

    var u;
    try { u = new URL(href, location.href); } catch (err) { return false; }
    if (u.origin !== location.origin) return false;
    if (u.pathname === location.pathname && u.search === location.search) return false;
    return true;
  }

  function syncActiveNav(doc) {
    var newNav = doc.querySelector('.nav-list');
    var curNav = document.querySelector('.nav-list');
    if (!newNav || !curNav) return;
    var map = {};
    newNav.querySelectorAll('mdui-list-item[href]').forEach(function (it) {
      map[it.getAttribute('href')] = it.hasAttribute('active');
    });
    curNav.querySelectorAll('mdui-list-item[href]').forEach(function (it) {
      var on = !!map[it.getAttribute('href')];
      if (on) { it.setAttribute('active', ''); it.removeAttribute('variant'); }
      else { it.removeAttribute('active'); it.setAttribute('variant', 'filled'); }
    });
  }

  function execScripts(root) {
    var scripts = root.querySelectorAll('script');
    scripts.forEach(function (old) {
      if (old.closest && old.closest('template')) return;
      var src = old.getAttribute('src');
      var s = document.createElement('script');
      if (src) {
        if (loadedSrc[src]) return;
        loadedSrc[src] = true;
        s.src = src;
        s.async = false; // 保持外链与后续内联脚本的执行顺序
      } else {
        s.textContent = old.textContent;
      }
      document.body.appendChild(s);
    });
  }

  function navigate(url, push) {
    if (busy) return;
    busy = true;
    var container = document.querySelector('.page-transition-container');
    if (container) container.style.opacity = '0.6';

    // 绕过浏览器/CDN 的 max-age=600 HTML 缓存，避免删改内容后站内跳转仍显示旧页面
    var fetchUrl = url + (url.indexOf('?') === -1 ? '?' : '&') + '_spa=' + Date.now();
    fetch(fetchUrl, { credentials: 'same-origin', cache: 'no-store', headers: { 'X-Requested-With': 'custom-spa' } })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var newContainer = doc.querySelector('.page-transition-container');
        if (!newContainer || !container) throw new Error('container not found');

        if (doc.title) document.title = doc.title;
        container.innerHTML = newContainer.innerHTML;
        container.style.opacity = '';
        syncActiveNav(doc);

        if (push) history.pushState({ spa: true }, '', url);
        window.scrollTo(0, 0);

        // 关闭可能打开着的弹窗与移动端抽屉，避免遮住新页面
        document.querySelectorAll('mdui-dialog[open]').forEach(function (d) { d.open = false; });
        var drawer = document.querySelector('.sidebar-content');
        if (drawer && drawer.open && window.innerWidth < 840) drawer.open = false;

        // 回到首页时重建卡片区（时钟、主题高亮等）
        if (typeof window.IVO_HOME_RERENDER === 'function') window.IVO_HOME_RERENDER();

        // 执行新页面自带的脚本（评论、代码块等）
        execScripts(newContainer);

        container.classList.add('page-transition-enter', 'page-transition-enter-active');
        setTimeout(function () {
          container.classList.remove('page-transition-enter', 'page-transition-enter-active');
        }, 400);
      })
      .catch(function () {
        window.location.href = url;
      })
      .finally(function () { busy = false; });
  }

  // capture 阶段抢在主题 page-transition.js 之前，阻止其 400ms 后整页刷新
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest(LINK_SELECTOR) : null;
    if (!shouldIntercept(link, e)) return;
    e.preventDefault();
    e.stopPropagation();
    navigate(link.href, true);
  }, true);

  window.addEventListener('popstate', function () {
    navigate(location.href, false);
  });

  // 兜底：若浏览器/CDN 命中过期缓存的归档页（已删除的旧文章仍留在列表里），
  // 后台核对最新页面并自动替换，避免用户继续看到已删内容
  function initStaleGuard() {
    if (!document.querySelector('.archives-page')) return;
    var container = document.querySelector('.page-transition-container');
    if (!container) return;
    var currentCount = container.querySelectorAll('.archives-post-item').length;
    var fetchUrl = location.pathname + '?_guard=' + Date.now();
    fetch(fetchUrl, { credentials: 'same-origin', cache: 'no-store', headers: { 'X-Requested-With': 'custom-spa' } })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (html) {
        if (!html) return;
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var fresh = doc.querySelector('.page-transition-container');
        if (!fresh) return;
        if (fresh.querySelectorAll('.archives-post-item').length === currentCount) return;
        container.innerHTML = fresh.innerHTML;
        history.replaceState(null, '', location.pathname + '?_fresh=' + Date.now());
        if (typeof window.IVO_HOME_RERENDER === 'function') window.IVO_HOME_RERENDER();
        execScripts(fresh);
      })
      .catch(function () {});
  }
  initStaleGuard();
})();
