// Back-to-top button, on every page (loaded from _Layout). Added 2 Dec 2026.
// Hidden in the top half of the page; fades in once the page is 50% scrolled. Sits in the bottom-right corner and moves up above the package
// inquiry trays (.inq, .pf-tray) when one is on the page. Styles: .to-top in css/_components.css.
(function () {
  var th = document.documentElement.lang === 'th';
  var label = th ? 'กลับด้านบน' : 'Back to top';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'to-top';
  btn.setAttribute('aria-label', label);
  btn.title = label;
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
  document.body.appendChild(btn);

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
    // Keyboard users land back on the page's first focusable control, not mid-page.
    var skip = document.querySelector('header a, header button');
    if (skip) skip.focus({ preventScroll: true });
  });

  var GAP = 12, BASE = parseFloat(getComputedStyle(btn).bottom) || 24;
  function update() {
    // Shown once the visitor is halfway down the page (Rupert, 2 Dec 2026).
    var room = document.documentElement.scrollHeight - window.innerHeight;
    btn.classList.toggle('on', room > 0 && window.scrollY >= room * 0.5);
    // Clear the inquiry trays in the same corner: the site-wide tab/card (.inq) and the
    // Package Finder's own list (.pf-tray). Lift above whichever reaches highest.
    var lift = 0;
    document.querySelectorAll('.inq, .pf-tray').forEach(function (t) {
      var r = t.getBoundingClientRect();
      if (r.height > 0 && r.right > window.innerWidth - 80) {
        lift = Math.max(lift, window.innerHeight - r.top + GAP - BASE);
      }
    });
    btn.style.transform = lift ? 'translateY(-' + lift + 'px)' : '';
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; update(); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  // The tray opens, closes and appears without scrolling.
  new MutationObserver(onScroll).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  update();
})();
