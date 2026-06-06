/* ReloShare site — nav, dropdowns, mobile drawer, scroll reveal */
(function () {
  function init() {
    if (window.lucide) lucide.createIcons();

    // --- Dropdown menus (click to toggle, hover to open on desktop) ---
    var items = document.querySelectorAll('.nav-item[data-dropdown]');
    function closeAll(except) {
      items.forEach(function (it) {
        if (it !== except) {
          it.classList.remove('open');
          var t = it.querySelector('.nav-trigger, .nav-login-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
    }
    items.forEach(function (it) {
      var trigger = it.querySelector('.nav-trigger, .nav-login-trigger');
      if (!trigger) return;
      var closeTimer;
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var willOpen = !it.classList.contains('open');
        closeAll(it);
        it.classList.toggle('open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
      it.addEventListener('mouseenter', function () {
        if (window.innerWidth < 1081) return;
        clearTimeout(closeTimer);
        closeAll(it);
        it.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      });
      it.addEventListener('mouseleave', function () {
        if (window.innerWidth < 1081) return;
        closeTimer = setTimeout(function () {
          it.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        }, 120);
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-item[data-dropdown]')) closeAll(null);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAll(null);
    });

    // Close dropdown when a menu link is clicked (anchor nav)
    document.querySelectorAll('.nav-menu a').forEach(function (a) {
      a.addEventListener('click', function () { closeAll(null); });
    });

    // --- Mobile drawer ---
    var toggle = document.getElementById('navToggle');
    var drawer = document.getElementById('mobileDrawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        var open = drawer.classList.toggle('open');
        document.body.style.overflow = open ? 'hidden' : '';
        toggle.innerHTML = open ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
        if (window.lucide) lucide.createIcons();
      });
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          drawer.classList.remove('open');
          document.body.style.overflow = '';
          toggle.innerHTML = '<i data-lucide="menu"></i>';
          if (window.lucide) lucide.createIcons();
        });
      });
    }

    // --- Scroll reveal (rect-based; robust inside preview iframes) ---
    // First pass reveals above-the-fold content instantly (no entrance, so
    // early screenshots are never blank); later passes animate on scroll.
    var reveals = [].slice.call(document.querySelectorAll('.reveal'));
    var firstRun = true;
    function revealCheck() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      for (var i = 0; i < reveals.length; i++) {
        var el = reveals[i];
        if (el.classList.contains('in')) continue;
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          if (firstRun) el.classList.add('in', 'instant');
          else el.classList.add('in');
        }
      }
      firstRun = false;
    }
    revealCheck();
    window.addEventListener('scroll', revealCheck, { passive: true });
    window.addEventListener('resize', revealCheck);
    setTimeout(revealCheck, 400);
    window.addEventListener('load', revealCheck);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
