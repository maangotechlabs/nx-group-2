/* The Group NX — hero carousel
   Markup: a root with [data-carousel], slides marked [data-slide], and an empty
   [data-carousel-controls] where the arrows, progress dots and counter are built.
   Autoplays (data-interval, ms), pauses on hover / focus / hidden tab, swipes on touch,
   respects reduced motion. Fires a "slidechange" event ({ detail: { index } }) on the root. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  const instances = new Map();
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

  const create = (root) => {
    const slides = [...root.querySelectorAll('[data-slide]')];
    const ctrl = root.querySelector('[data-carousel-controls]');
    const interval = +root.dataset.interval || 6500;
    let index = 0, timer = null, paused = false, stopped = slides.length < 2;

    root.setAttribute('role', 'region');
    root.setAttribute('aria-roledescription', 'carousel');
    slides.forEach((s, i) => {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', `${i + 1} of ${slides.length}`);
    });

    if (ctrl && slides.length > 1) {
      ctrl.classList.add('hc');
      ctrl.innerHTML = `
        <button type="button" class="hc__btn" data-dir="-1" aria-label="Previous slide">${icon('M15 5l-7 7 7 7')}</button>
        <div class="hc__dots">${slides.map((_, i) => `<button type="button" class="hc__dot" data-to="${i}" aria-label="Go to slide ${i + 1}"><i></i></button>`).join('')}</div>
        <button type="button" class="hc__btn" data-dir="1" aria-label="Next slide">${icon('M9 5l7 7-7 7')}</button>
        <span class="hc__count" aria-hidden="true"><b>01</b> / ${pad(slides.length)}</span>`;
      ctrl.style.setProperty('--hc-dur', `${interval}ms`);
      ctrl.addEventListener('click', (e) => {
        const d = e.target.closest('[data-dir]'), t = e.target.closest('[data-to]');
        if (d) go(index + +d.dataset.dir, true);
        if (t) go(+t.dataset.to, true);
      });
      ctrl.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { go(index + 1, true); e.preventDefault(); }
        if (e.key === 'ArrowLeft') { go(index - 1, true); e.preventDefault(); }
      });
    }

    function render() {
      slides.forEach((s, i) => {
        const on = i === index;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', !on);
        s.inert = !on;
      });
      if (ctrl) {
        ctrl.querySelectorAll('.hc__dot').forEach((d, i) => {
          d.classList.toggle('is-on', i === index);
          d.setAttribute('aria-current', i === index ? 'true' : 'false');
          // restart the progress fill
          const bar = d.querySelector('i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
        });
        const c = ctrl.querySelector('.hc__count b'); if (c) c.textContent = pad(index + 1);
        ctrl.classList.toggle('is-paused', paused || stopped || reduce);
      }
      root.dispatchEvent(new CustomEvent('slidechange', { detail: { index } }));
    }
    function go(i, user) {
      index = (i + slides.length) % slides.length;
      render();
      if (user) restart();
    }
    function restart() {
      clearInterval(timer);
      if (stopped || reduce || paused) return;
      timer = setInterval(() => { if (!document.hidden) go(index + 1); }, interval);
    }
    const setPaused = (p) => { paused = p; ctrl && ctrl.classList.toggle('is-paused', paused || stopped || reduce); restart(); };

    root.addEventListener('mouseenter', () => setPaused(true));
    root.addEventListener('mouseleave', () => setPaused(false));
    root.addEventListener('focusin', () => setPaused(true));
    root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) setPaused(false); });

    // swipe
    let x0 = null;
    root.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    root.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1), true);
    });

    render(); restart();
    const api = {
      go: (i) => go(i, true),
      get index() { return index; },
      stop() { stopped = true; go(0); root.classList.add('is-static'); clearInterval(timer); },
      start() { if (slides.length < 2) return; stopped = false; root.classList.remove('is-static'); restart(); render(); },
    };
    instances.set(root, api);
    return api;
  };

  document.querySelectorAll('[data-carousel]').forEach(create);
  window.NXCarousel = { get: (el) => instances.get(el) };
})();
