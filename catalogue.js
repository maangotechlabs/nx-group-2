/* NX — bulk catalogue: filters, the list bar and URL state */
(() => {
  const { u, brands, catalogue, plural } = window.NX;
  const { I, carousel } = window.NXSite;
  const { card, openCfg, setList, totals, onChange } = window.NXTrade;
  const $ = (s) => document.querySelector(s);
  const cats = [...new Set(catalogue.map((p) => p.cat))];

  const q = new URLSearchParams(location.search);
  const state = {
    cat: cats.includes(q.get('cat')) ? q.get('cat') : 'all',
    brand: q.get('brand') !== null && brands[+q.get('brand')] ? String(+q.get('brand')) : 'all',
  };
  const catEl = $('[data-cat]'), brandEl = $('[data-brand]');
  catEl.innerHTML = ['all', ...cats].map((c) => `<button class="chip" type="button" data-v="${c}" aria-pressed="false">${c === 'all' ? 'All categories' : c}</button>`).join('');
  brandEl.innerHTML = `<option value="all">All labels</option>${brands.map((b, i) => `<option value="${i}">${b.name}</option>`).join('')}`;

  const hero = document.getElementById('hero');
  const slider = carousel(hero);
  const heroImg = $('[data-hero-img]'), heroDefault = heroImg.src;
  const setHero = () => {
    const b = state.brand !== 'all' ? brands[+state.brand] : null;
    if (!b && state.cat === 'all') {
      slider && slider.start(); heroImg.src = heroDefault;
      $('[data-hero-kicker]').textContent = 'Bulk catalogue';
      $('[data-hero-title]').innerHTML = '<span class="thin">Sold by the set.</span><span class="hl">Never by the piece.</span>';
      $('[data-hero-text]').textContent = 'Open any style, choose its shades and how many sets of each. Your order list goes to the trade desk on WhatsApp.';
      return;
    }
    slider && slider.stop();
    $('[data-hero-kicker]').textContent = b ? `Bulk catalogue · ${b.cat}` : 'Bulk catalogue';
    $('[data-hero-title]').innerHTML = b
      ? `<span class="thin">${b.name}</span><span class="hl">${state.cat !== 'all' ? state.cat : 'by the set.'}</span>`
      : `<span class="thin">${state.cat}</span><span class="hl">by the set.</span>`;
    $('[data-hero-text]').textContent = b
      ? `Every ${b.name} style available to stock, each in complete size sets.`
      : `${state.cat} from every label, each in complete size sets.`;
    heroImg.src = b ? u(b.img, 2000) : heroDefault;
  };

  const apply = (scroll) => {
    let list = catalogue.slice();
    if (state.cat !== 'all') list = list.filter((p) => p.cat === state.cat);
    if (state.brand !== 'all') list = list.filter((p) => p.b === +state.brand);
    catEl.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === state.cat));
    brandEl.value = state.brand;
    $('[data-count]').textContent = plural(list.length, 'style');
    const pills = [];
    if (state.cat !== 'all') pills.push(['cat', state.cat]);
    if (state.brand !== 'all') pills.push(['brand', brands[+state.brand].name]);
    $('[data-pills]').innerHTML = pills.map(([k, l]) => `<button class="pill" type="button" data-clear="${k}" aria-label="Remove filter ${l}">${l} ${I.close}</button>`).join('');
    $('[data-grid]').innerHTML = list.length ? list.map(card).join('') : `<div class="empty"><h3>No styles here yet.</h3><button class="btn btn--teal" type="button" data-clear="all">Clear filters</button></div>`;
    $('[data-grid]').animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22,.9,.25,1)' });
    setHero();
    const p = new URLSearchParams();
    if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.brand !== 'all') p.set('brand', state.brand);
    history.replaceState(null, '', `catalogue.html${p.toString() ? `?${p}` : ''}`);
    if (scroll) $('#catalogue').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  catEl.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { state.cat = b.dataset.v; apply(); } });
  brandEl.addEventListener('change', () => { state.brand = brandEl.value; apply(); });
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-clear]');
    if (c) { if (c.dataset.clear === 'all') { state.cat = 'all'; state.brand = 'all'; } else state[c.dataset.clear] = 'all'; apply(); }
    const a = e.target.closest('a[href^="catalogue.html?"]');
    if (a && !a.hasAttribute('data-list-open') && !e.metaKey && !e.ctrlKey) {
      const s = new URL(a.href).searchParams;
      if (s.has('list')) return;
      e.preventDefault();
      state.cat = cats.includes(s.get('cat')) ? s.get('cat') : 'all';
      state.brand = s.get('brand') !== null && brands[+s.get('brand')] ? String(+s.get('brand')) : 'all';
      apply(true);
    }
  });

  /* Floating list bar */
  const bar = $('[data-listbar]');
  const drawBar = () => {
    const t = totals();
    bar.classList.toggle('is-on', t.styles > 0);
    $('[data-listbar-txt]').innerHTML = `<b>${plural(t.styles, 'style')}</b> · ${plural(t.sets, 'set')} · ${t.pcs} pcs`;
  };
  onChange(drawBar); drawBar();

  apply();
  if (q.get('style')) openCfg(q.get('style'));
  if (q.get('list') === 'open') setList(true);
})();
