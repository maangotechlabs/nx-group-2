/* NX — retail catalogue: filters, URL state and a hero that describes the current view */
(() => {
  const { u, brands, catalogue, cats, trends, plural } = window.NX;
  const { I, carousel } = window.NXSite;
  const { card, openQV } = window.NXStore;
  const $ = (s) => document.querySelector(s);

  const q = new URLSearchParams(location.search);
  const state = {
    g: ['men', 'women'].includes(q.get('g')) ? q.get('g') : 'all',
    cat: cats.includes(q.get('cat')) ? q.get('cat') : 'all',
    brand: q.get('brand') !== null && brands[+q.get('brand')] ? String(+q.get('brand')) : 'all',
    trend: trends.find((t) => t.key === q.get('trend')) ? q.get('trend') : '',
    sort: ['new', 'low', 'high'].includes(q.get('sort')) ? q.get('sort') : 'featured',
  };

  const gSeg = $('[data-g]'), catEl = $('[data-cat]'), brandEl = $('[data-brand]'), sortEl = $('[data-sort]');
  catEl.innerHTML = ['all', ...cats].map((c) => `<button class="chip" type="button" data-v="${c}" aria-pressed="false">${c === 'all' ? 'All categories' : c}</button>`).join('');
  brandEl.innerHTML = `<option value="all">All labels</option>${brands.map((b, i) => `<option value="${i}">${b.name}</option>`).join('')}`;

  const hero = document.getElementById('hero');
  const slider = carousel(hero);
  const heroImg = $('[data-hero-img]'), heroDefault = heroImg.src;

  const setHero = () => {
    const t = trends.find((x) => x.key === state.trend);
    const b = state.brand !== 'all' ? brands[+state.brand] : null;
    const who = state.g === 'all' ? '' : state.g === 'men' ? 'Men' : 'Women';
    const filtered = t || b || who || state.cat !== 'all' || state.sort === 'new';
    if (!filtered) { slider && slider.start(); heroImg.src = heroDefault;
      $('[data-hero-kicker]').textContent = 'The catalogue';
      $('[data-hero-title]').innerHTML = '<span class="thin">Every label.</span><span class="hl">One rail.</span>';
      $('[data-hero-text]').textContent = 'Filter by men or women, by category or by label. Tap Quick add to pick your size and colour.';
      return; }
    slider && slider.stop();
    let kicker = 'The catalogue', l1 = who || 'Shop', l2 = state.cat !== 'all' ? state.cat : 'Everything', text = '', img = heroDefault;
    if (state.sort === 'new' && !t && !b) { kicker = 'New in'; l1 = who ? `New for ${who.toLowerCase()}` : "This week's"; l2 = state.cat !== 'all' ? state.cat : 'delivery.'; text = 'The newest pieces first, straight from this week\'s delivery.'; }
    if (state.cat !== 'all') text = `${state.cat} from every label${who ? ` for ${who.toLowerCase()}` : ''}.`;
    if (b) { kicker = b.cat; l1 = b.name; l2 = b.line; text = `Every ${b.name} style in the store${state.cat !== 'all' ? `, filtered to ${state.cat.toLowerCase()}` : ''}.`; img = u(b.img, 2000); }
    if (t) { kicker = 'Trend edit'; l1 = 'The edit:'; l2 = t.name; text = t.line; img = u(t.img, 2000); }
    if (!text) text = `The full ${who.toLowerCase()} catalogue, every label in one place.`;
    heroImg.src = img;
    $('[data-hero-kicker]').textContent = kicker;
    $('[data-hero-title]').innerHTML = `<span class="thin">${l1}</span><span class="hl">${l2}</span>`;
    $('[data-hero-text]').textContent = text;
  };

  const apply = (push) => {
    let list = catalogue.slice();
    const t = trends.find((x) => x.key === state.trend);
    if (t) list = list.filter((p) => t.codes.includes(p.code));
    if (state.g !== 'all') list = list.filter((p) => p.g === state.g);
    if (state.cat !== 'all') list = list.filter((p) => p.cat === state.cat);
    if (state.brand !== 'all') list = list.filter((p) => p.b === +state.brand);
    if (state.sort === 'new') list.sort((a, b) => a.order - b.order);
    if (state.sort === 'low') list.sort((a, b) => a.mrp - b.mrp);
    if (state.sort === 'high') list.sort((a, b) => b.mrp - a.mrp);

    gSeg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === state.g));
    catEl.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === state.cat));
    brandEl.value = state.brand; sortEl.value = state.sort;

    $('[data-count]').textContent = plural(list.length, 'style');
    const pills = [];
    if (t) pills.push(['trend', `Edit: ${t.name}`]);
    if (state.g !== 'all') pills.push(['g', state.g === 'men' ? 'Men' : 'Women']);
    if (state.cat !== 'all') pills.push(['cat', state.cat]);
    if (state.brand !== 'all') pills.push(['brand', brands[+state.brand].name]);
    $('[data-pills]').innerHTML = pills.map(([k, l]) => `<button class="pill" type="button" data-clear="${k}" aria-label="Remove filter ${l}">${l} ${I.close}</button>`).join('') + (pills.length > 1 ? '<button class="pill pill--clear" type="button" data-clear="all">Clear all</button>' : '');

    $('[data-grid]').innerHTML = list.length ? list.map(card).join('') : `<div class="empty"><h3>Nothing here yet.</h3><p>No styles match these filters. Try another label or category.</p><button class="btn btn--teal" type="button" data-clear="all">Clear filters</button></div>`;
    $('[data-grid]').animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22,.9,.25,1)' });

    setHero();
    const p = new URLSearchParams();
    if (state.g !== 'all') p.set('g', state.g);
    if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.brand !== 'all') p.set('brand', state.brand);
    if (state.trend) p.set('trend', state.trend);
    if (state.sort !== 'featured') p.set('sort', state.sort);
    history.replaceState(null, '', `shop.html${p.toString() ? `?${p}` : ''}`);
    if (push) $('#shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  gSeg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { state.g = b.dataset.v; apply(); } });
  catEl.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { state.cat = b.dataset.v; apply(); } });
  brandEl.addEventListener('change', () => { state.brand = brandEl.value; apply(); });
  sortEl.addEventListener('change', () => { state.sort = sortEl.value; apply(); });
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-clear]');
    if (c) { const k = c.dataset.clear; if (k === 'all') Object.assign(state, { g: 'all', cat: 'all', brand: 'all', trend: '' }); else state[k] = k === 'trend' ? '' : 'all'; apply(); }
    // shop.html links (header menus, hero buttons) filter in place instead of reloading
    const a = e.target.closest('a[href^="shop.html"]');
    if (a && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      const s = new URL(a.href).searchParams;
      Object.assign(state, {
        g: ['men', 'women'].includes(s.get('g')) ? s.get('g') : 'all',
        cat: cats.includes(s.get('cat')) ? s.get('cat') : 'all',
        brand: s.get('brand') !== null && brands[+s.get('brand')] ? String(+s.get('brand')) : 'all',
        trend: trends.find((x) => x.key === s.get('trend')) ? s.get('trend') : '',
        sort: ['new', 'low', 'high'].includes(s.get('sort')) ? s.get('sort') : 'featured',
      });
      apply(true);
    }
  });

  apply();
  if (q.get('style')) openQV(q.get('style'));
})();
