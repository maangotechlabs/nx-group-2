/* The Group NX — retail catalogue (shop.html)
   URL filters: ?brand=0..6  ?cat=Shirts  ?trend=denim  ?sort=new|low|high  ?style=CODE (opens quick view) */
(() => {
  const { brands, u, catalogue, trends } = window.NX;
  const S = window.NXStore;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);

  const hero = $('#hero');
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('is-ready'), 120));

  const cats = [...new Set(catalogue.map((p) => p.cat))];
  const state = {
    cat: cats.includes(params.get('cat')) ? params.get('cat') : 'all',
    brand: brands[+params.get('brand')] && params.get('brand') !== null ? params.get('brand') : 'all',
    trend: trends.find((t) => t.key === params.get('trend')) ? params.get('trend') : null,
    sort: ['new', 'low', 'high'].includes(params.get('sort')) ? params.get('sort') : 'featured',
  };

  /* Controls */
  const catFilter = $('#catFilter');
  catFilter.innerHTML = `<button data-f="all">All</button>` + cats.map((c) => `<button data-f="${c}">${c}</button>`).join('');
  const brandSelect = $('#brandSelect');
  brandSelect.innerHTML = `<option value="all">All brands</option>` + brands.map((b, i) => `<option value="${i}">${b.name}</option>`).join('');
  const sortSelect = $('#sortSelect');

  /* Grid (rendered once, then filtered and re-ordered) */
  const grid = $('#shopGrid');
  grid.innerHTML = catalogue.map((p) => S.card(p)).join('');
  const cardOf = Object.fromEntries($$('.rcard', grid).map((c) => [c.dataset.code, c]));

  /* Hero copy follows the active brand or trend */
  const carousel = window.NXCarousel && window.NXCarousel.get(hero);
  const setHero = () => {
    // A filtered view shows one static hero that describes it; the unfiltered store keeps the carousel.
    const filtered = state.trend || state.brand !== 'all' || state.cat !== 'all' || state.sort === 'new';
    if (carousel) { if (filtered) carousel.stop(); else carousel.start(); }
    const t = trends.find((x) => x.key === state.trend);
    const b = state.brand !== 'all' ? brands[+state.brand] : null;
    if (t) {
      $('#shopKicker').textContent = 'Trend edit';
      $('#shopTitle').innerHTML = `<span>${t.name}</span>`;
      $('#shopText').textContent = t.line;
      $('#shopHeroImg').src = u(t.img, 2000);
    } else if (b) {
      $('#shopKicker').textContent = b.cat;
      $('#shopTitle').innerHTML = `<span>${b.name}</span>`;
      $('#shopText').textContent = `${b.line} Every ${b.name} style in the store, in one place.`;
      $('#shopHeroImg').src = u(b.img, 2000);
    } else {
      $('#shopKicker').textContent = state.sort === 'new' ? 'Just landed' : 'The store';
      $('#shopTitle').innerHTML = state.sort === 'new' ? '<span>New</span><span>this season</span>' : '<span>Shop</span><span>every label</span>';
      $('#shopText').textContent = 'Shirting, tailoring, denim, knitwear and graphic tees, all in one place. Filter by brand or category to find your fit.';
      $('#shopHeroImg').src = u('1441986300917-64674bd600d8', 2000);
    }
  };

  const apply = (pushUrl) => {
    const t = trends.find((x) => x.key === state.trend);
    let list = catalogue.filter((p) =>
      (state.cat === 'all' || p.cat === state.cat) &&
      (state.brand === 'all' || String(p.b) === state.brand) &&
      (!t || t.codes.includes(p.code)));
    const sorters = {
      featured: (a, b) => catalogue.indexOf(a) - catalogue.indexOf(b),
      new: (a, b) => a.order - b.order,
      low: (a, b) => a.mrp - b.mrp,
      high: (a, b) => b.mrp - a.mrp,
    };
    list = list.sort(sorters[state.sort]);
    const show = new Set(list.map((p) => p.code));
    $$('.rcard', grid).forEach((c) => { c.hidden = !show.has(c.dataset.code); });
    list.forEach((p) => grid.appendChild(cardOf[p.code])); // re-order
    $('#resultCount').textContent = S.plural(list.length, 'style');
    $('#shopEmpty').hidden = list.length > 0;

    $$('button', catFilter).forEach((x) => x.classList.toggle('is-on', x.dataset.f === state.cat));
    brandSelect.value = state.brand;
    sortSelect.value = state.sort;

    // active filter chips
    const chips = [];
    if (t) chips.push(`<span class="chip">Edit: ${t.name}<button type="button" data-clear="trend" aria-label="Remove ${t.name} filter">×</button></span>`);
    if (state.brand !== 'all') chips.push(`<span class="chip">${brands[+state.brand].name}<button type="button" data-clear="brand" aria-label="Remove brand filter">×</button></span>`);
    if (state.cat !== 'all') chips.push(`<span class="chip">${state.cat}<button type="button" data-clear="cat" aria-label="Remove category filter">×</button></span>`);
    const act = $('#shopActive');
    act.hidden = chips.length === 0;
    act.innerHTML = chips.length ? `<span>Showing</span>${chips.join('')}` : '';

    setHero();
    if (pushUrl) {
      const q = new URLSearchParams();
      if (state.brand !== 'all') q.set('brand', state.brand);
      if (state.cat !== 'all') q.set('cat', state.cat);
      if (state.trend) q.set('trend', state.trend);
      if (state.sort !== 'featured') q.set('sort', state.sort);
      history.replaceState(null, '', `${location.pathname}${q.toString() ? '?' + q : ''}`);
    }
  };

  catFilter.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { state.cat = b.dataset.f; apply(true); } });
  brandSelect.addEventListener('change', () => { state.brand = brandSelect.value; apply(true); });
  sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; apply(true); });
  $('#shopActive').addEventListener('click', (e) => {
    const b = e.target.closest('[data-clear]'); if (!b) return;
    if (b.dataset.clear === 'trend') state.trend = null; else state[b.dataset.clear] = 'all';
    apply(true);
  });
  // hero slide links filter in place instead of reloading the page
  hero.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="shop.html?"]');
    if (!a) return;
    e.preventDefault();
    const q = new URL(a.href).searchParams;
    Object.assign(state, { cat: 'all', brand: 'all', trend: q.get('trend'), sort: q.get('sort') || 'featured' });
    apply(true);
    $('#shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#resetFilters').addEventListener('click', () => { Object.assign(state, { cat: 'all', brand: 'all', trend: null }); apply(true); });

  apply(false);
  if (params.get('style')) S.openQV(params.get('style'));
})();
