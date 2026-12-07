/* NX — Always Further · shared chrome and behaviour
   Builds the header, mobile drawer, brand ribbon and footer for every page,
   then wires scroll state, reveals and the hero carousel. */
(() => {
  const { brands, logo } = window.NX;
  const page = document.body.dataset.page || 'home';      // home | retail | shop | wholesale | catalogue
  const side = ['wholesale', 'catalogue'].includes(page) ? 'trade' : page === 'home' ? 'home' : 'retail';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const I = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m20.5 20.5-5-5"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.8" r="4.3"/><path d="M3.8 21c.9-4.4 4.1-6.6 8.2-6.6s7.3 2.2 8.2 6.6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7.5h15l-1 13.5h-13z"/><path d="M8.5 10V6.2a3.5 3.5 0 0 1 7 0V10"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 8 12 3.5 20.5 8v8.5L12 21l-8.5-4.5z"/><path d="M3.5 8 12 12.5 20.5 8M12 12.5V21"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M9 17h12"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4l14 16M19 4 5 20"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.2a8.5 8.5 0 1 1 15.6-4.7z"/><path d="M8.8 8.6c.3 2.9 2.6 5.3 5.6 5.9l1.1-1.3 2 .9-.5 1.7c-4.5.4-8.4-3.4-8.2-7.9l1.6-.6 1 2z"/></svg>',
  };

  /* ---------- Header ---------- */
  const menus = {
    men: [['New in', 'shop.html?g=men&sort=new', 'Fresh'], ['Shirts', 'shop.html?g=men&cat=Shirts'], ['Denim', 'shop.html?g=men&cat=Denim'], ['T-shirts', 'shop.html?g=men&cat=T-shirts'], ['Jackets and tailoring', 'shop.html?g=men&cat=Jackets'], ['Trousers', 'shop.html?g=men&cat=Trousers']],
    women: [['New in', 'shop.html?g=women&sort=new', 'Fresh'], ['Dresses', 'shop.html?g=women&cat=Dresses'], ['Tops', 'shop.html?g=women&cat=Tops'], ['Denim', 'shop.html?g=women&cat=Denim'], ['Activewear', 'shop.html?g=women&cat=Activewear'], ['Coats and trousers', 'shop.html?g=women&cat=Jackets']],
  };
  const dd = (key, label) => `<div class="nav__item"><a class="nav__top" href="shop.html?g=${key}">${label} ${I.chev}</a>
    <div class="nav__menu">${menus[key].map(([t, h, s]) => `<a href="${h}">${t}${s ? `<small>${s}</small>` : ''}</a>`).join('')}</div></div>`;
  const brandMenu = `<div class="nav__item"><a class="nav__top" href="${side === 'trade' ? 'wholesale.html#brands' : 'retail.html#brands'}">Brands ${I.chev}</a>
    <div class="nav__menu">${brands.map((b, i) => `<a href="${side === 'trade' ? `catalogue.html?brand=${i}` : `shop.html?brand=${i}`}">${b.name}</a>`).join('')}</div></div>`;

  const navs = {
    home: `${dd('men', 'Men')}${dd('women', 'Women')}<a href="index.html#about">About</a><a href="index.html#contact">Contact</a>`,
    retail: `<a href="shop.html?sort=new">New in</a><a href="shop.html">Shop all</a>${brandMenu}<a href="retail.html#trends">Trends</a>`,
    trade: `<a href="wholesale.html#how"${page === 'wholesale' ? '' : ''}>How it works</a>${brandMenu}<a href="catalogue.html"${page === 'catalogue' ? ' aria-current="page"' : ''}>Catalogue</a><a href="wholesale.html#faq">FAQ</a>`,
  };
  const bagTool = side === 'trade'
    ? `<a class="tool" href="catalogue.html?list=open" data-list-open aria-label="Order list">${I.list}<span class="tool__count" data-list-count>0</span></a>`
    : `<button class="tool" type="button" data-bag-open aria-label="Bag">${I.bag}<span class="tool__count" data-bag-count>0</span></button>`;
  const switchLink = side === 'trade'
    ? `<a class="switch" href="retail.html">Shop retail ${I.arrow}</a>`
    : side === 'retail' ? `<a class="switch" href="wholesale.html">Wholesale ${I.arrow}</a>` : '';

  const header = document.querySelector('[data-header]');
  if (header) {
    header.className = `header${document.body.dataset.solid !== undefined ? ' header--solid' : ''}`;
    header.id = 'header';
    header.innerHTML = `<div class="wrap header__inner">
      <a class="logo" href="index.html" aria-label="NX Always Further, home">
        <img src="assets/img/nx-mark.png" alt="NX" width="600" height="334"><span class="logo__rule"></span><span class="logo__tag">ALWAYS FURTHER</span>
      </a>
      <nav class="nav" aria-label="Primary">${navs[side]}</nav>
      <div class="tools">
        ${switchLink}
        <a class="tool tool--hide-sm" href="${side === 'trade' ? 'catalogue.html' : 'shop.html'}" aria-label="Search">${I.search}</a>
        <a class="tool tool--hide-sm" href="#" data-account aria-label="Account">${I.user}</a>
        ${bagTool}
        <button class="tool tool--menu" type="button" aria-label="Open menu" aria-expanded="false" data-drawer-open>${I.menu}</button>
      </div></div>`;

    const drawerLinks = {
      home: [['Shop men', 'shop.html?g=men'], ['Shop women', 'shop.html?g=women'], ['About the house', 'index.html#about'], ['Our labels', 'index.html#brands'], ['Contact', 'index.html#contact']],
      retail: [['Shop all', 'shop.html'], ['New in', 'shop.html?sort=new'], ['Trends', 'retail.html#trends'], ['Shop by brand', 'retail.html#brands']],
      trade: [['How it works', 'wholesale.html#how'], ['Bulk catalogue', 'catalogue.html'], ['Labels', 'wholesale.html#brands'], ['FAQ', 'wholesale.html#faq'], ['Your order list', 'catalogue.html?list=open']],
    }[side];
    const drawer = document.createElement('div');
    drawer.className = 'drawer'; drawer.id = 'drawer';
    drawer.innerHTML = `<div class="drawer__scrim" data-drawer-close></div>
      <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
        <div class="drawer__head"><img src="assets/img/nx-mark.png" alt="NX"><button class="tool" type="button" data-drawer-close aria-label="Close menu">${I.close}</button></div>
        <nav>${drawerLinks.map(([t, h]) => `<a href="${h}">${t}${I.arrow}</a>`).join('')}</nav>
        <div class="drawer__ctas">
          <a class="btn" href="retail.html">Explore Store ${I.arrow}</a>
          <a class="btn btn--ghost" href="wholesale.html">Enquire Wholesale ${I.arrow}</a>
        </div>
      </div>`;
    document.body.appendChild(drawer);
    const openBtn = header.querySelector('[data-drawer-open]');
    const setDrawer = (on) => {
      drawer.classList.toggle('is-open', on); openBtn.setAttribute('aria-expanded', on);
      document.documentElement.style.overflow = on ? 'hidden' : '';
      if (on) drawer.querySelector('nav a').focus();
    };
    openBtn.addEventListener('click', () => setDrawer(true));
    drawer.addEventListener('click', (e) => { if (e.target.closest('[data-drawer-close]') || e.target.closest('a')) setDrawer(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setDrawer(false); });
    header.querySelector('[data-account]').addEventListener('click', (e) => { e.preventDefault(); toast('Accounts arrive with the full build.'); });

    const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Brand ribbon ---------- */
  document.querySelectorAll('[data-ribbon]').forEach((el) => {
    const to = el.dataset.ribbon === 'trade' ? (i) => `catalogue.html?brand=${i}` : (i) => `shop.html?brand=${i}`;
    const tall = ['Country Morgan', 'Graphcore', 'NX Oryx'];
    const set = `<div class="ribbon__item">${brands.map((b, i) => `<a href="${to(i)}" aria-label="${b.name}"><img class="${tall.includes(b.name) ? 'is-tall' : 'is-wide'}" src="${logo(b)}" alt="${b.name}" loading="lazy"></a><span class="ribbon__x">${I.x}</span>`).join('')}</div>`;
    el.innerHTML = `<div class="ribbon__track">${set}${set}${set}${set}</div>`;
    el.querySelectorAll('.ribbon__item').forEach((n, k) => { if (k) { n.setAttribute('aria-hidden', 'true'); n.querySelectorAll('a').forEach((a) => (a.tabIndex = -1)); } });
  });

  /* ---------- Footer ---------- */
  const footer = document.querySelector('[data-footer]');
  if (footer) {
    footer.className = 'footer'; footer.id = 'contact-footer';
    footer.innerHTML = `<div class="wrap">
      <div class="footer__cta">
        <h2 class="rv">Wear it, or stock it.<br><span>Either way, go further.</span></h2>
        <div class="footer__doors rv" style="--d:1">
          <a class="fdoor" href="retail.html"><span><small>For you</small><b>Explore the store</b></span>${I.arrow}</a>
          <a class="fdoor" href="wholesale.html"><span><small>For your business</small><b>Enquire about wholesale</b></span>${I.arrow}</a>
        </div>
      </div>
      <div class="footer__cols">
        <div class="footer__brand">
          <img src="assets/img/nx-mark.png" alt="NX">
          <p>The Group NX designs, makes and distributes menswear and womenswear labels from Kerala, for our own store and for retailers across India.</p>
        </div>
        <div><h4>Shop</h4><ul>${side === 'retail' ? '<li><a href="shop.html">Shop all</a></li>' : '<li><a href="shop.html?g=men">Men</a></li><li><a href="shop.html?g=women">Women</a></li>'}<li><a href="shop.html?sort=new">New in</a></li><li><a href="retail.html#trends">Trends</a></li></ul></div>
        <div><h4>Wholesale</h4><ul><li><a href="wholesale.html#how">How bulk orders work</a></li><li><a href="catalogue.html">Bulk catalogue</a></li><li><a href="wholesale.html#sets">Size sets</a></li><li><a href="wholesale.html#faq">Trade FAQ</a></li></ul></div>
        <div><h4>Labels</h4><ul>${brands.map((b, i) => `<li><a href="shop.html?brand=${i}">${b.name}</a></li>`).join('')}</ul></div>
      </div>
    </div>
    <div class="footer__mark" aria-hidden="true"><span>ALWAYS <b>FURTHER</b></span></div>
    <div class="wrap footer__base">
      <span>© ${new Date().getFullYear()} The Group NX. Prototype for review.</span>
      <nav aria-label="Legal"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Shipping and returns</a></nav>
    </div>`;
  }

  /* ---------- Reveals ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  const watch = (root = document) => root.querySelectorAll('.rv:not(.is-in)').forEach((el) => io.observe(el));
  watch();

  /* ---------- Hero carousel ---------- */
  const carousels = new Map();
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const slides = [...root.querySelectorAll('.chero__slide')];
    const interval = +root.dataset.interval || 6500;
    let index = 0, timer = null, paused = false, stopped = slides.length < 2;
    const cc = document.createElement('div');
    cc.className = 'cc';
    cc.style.setProperty('--cc-dur', `${interval}ms`);
    cc.innerHTML = `<div class="wrap">
      <span class="cc__num" aria-hidden="true"><b>01</b> / ${String(slides.length).padStart(2, '0')}</span>
      <div class="cc__bars">${slides.map((s, i) => `<button type="button" class="cc__bar" data-to="${i}" aria-label="Show slide ${i + 1}: ${s.dataset.label || ''}"><span>${s.dataset.label || ''}</span><i></i></button>`).join('')}</div>
      <div class="cc__arrows"><button type="button" data-dir="-1" aria-label="Previous slide">${I.left}</button><button type="button" data-dir="1" aria-label="Next slide">${I.arrow}</button></div>
    </div>`;
    if (slides.length > 1) root.appendChild(cc);
    root.setAttribute('aria-roledescription', 'carousel');

    const render = () => {
      slides.forEach((s, i) => { const on = i === index; s.classList.toggle('is-active', on); s.inert = !on; s.setAttribute('aria-hidden', !on); });
      cc.querySelectorAll('.cc__bar').forEach((b, i) => {
        b.classList.toggle('is-on', i === index); b.classList.toggle('is-done', i < index);
        const bar = b.querySelector('i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
      });
      cc.querySelector('.cc__num b').textContent = String(index + 1).padStart(2, '0');
      cc.classList.toggle('is-paused', paused || stopped || reduce);
      root.dispatchEvent(new CustomEvent('slidechange', { detail: { index } }));
    };
    const restart = () => { clearInterval(timer); if (!stopped && !paused && !reduce) timer = setInterval(() => { if (!document.hidden) go(index + 1); }, interval); };
    const go = (i, user) => { index = (i + slides.length) % slides.length; render(); if (user) restart(); };
    const setPaused = (p) => { paused = p; cc.classList.toggle('is-paused', paused || stopped || reduce); restart(); };
    cc.addEventListener('click', (e) => {
      const d = e.target.closest('[data-dir]'), t = e.target.closest('[data-to]');
      if (d) go(index + +d.dataset.dir, true); if (t) go(+t.dataset.to, true);
    });
    root.addEventListener('mouseenter', () => setPaused(true));
    root.addEventListener('mouseleave', () => setPaused(false));
    root.addEventListener('focusin', () => setPaused(true));
    root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) setPaused(false); });
    let x0 = null;
    root.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    root.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1), true); });
    render(); restart();
    carousels.set(root, {
      go: (i) => go(i, true),
      stop() { stopped = true; root.classList.add('is-static'); clearInterval(timer); go(0); },
      start() { if (slides.length < 2) return; stopped = false; root.classList.remove('is-static'); render(); restart(); },
    });
  });

  /* ---------- Toast ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.innerHTML = `${I.check}<span>${msg}</span>`;
    requestAnimationFrame(() => toastEl.classList.add('is-on'));
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2800);
  }

  window.NXSite = { I, toast, watch, reduce, carousel: (el) => carousels.get(el), page, side };
})();
