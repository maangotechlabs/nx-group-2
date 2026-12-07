/* The Group NX — retail home (retail.html). Every section leads into the catalogue (shop.html). */
(() => {
  const { brands, u, logo, catalogue, trends } = window.NX;
  const S = window.NXStore;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero ---------- */
  const hero = document.getElementById('hero');
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('is-ready'), 120));

  /* ---------- Latest trends ---------- */
  document.getElementById('trendGrid').innerHTML = trends.map((t) => `
    <a class="trend" href="shop.html?trend=${t.key}">
      <img src="${u(t.img, 1200)}" alt="" loading="lazy">
      <div class="trend__body">
        <span class="trend__count">${S.plural(t.codes.length, 'style')}</span>
        <h3 class="trend__name">${t.name}</h3>
        <p class="trend__line">${t.line}</p>
        <span class="trend__cta">Shop the edit</span>
      </div>
    </a>`).join('');

  /* ---------- New-in rail: newest styles from the catalogue ---------- */
  const track = document.getElementById('railTrack');
  const fresh = catalogue.filter((p) => p.isNew).sort((a, b) => a.order - b.order);
  track.innerHTML = fresh.map((p) => S.card(p)).join('');
  document.querySelectorAll('[data-rail]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const card = track.querySelector('.rcard');
      const step = (card.offsetWidth + 24) * 2;
      track.scrollBy({ left: step * +btn.dataset.rail, behavior: reduce ? 'auto' : 'smooth' });
    }));

  /* ---------- Shop by brand: tabs filter a slice of the catalogue ---------- */
  const tabs = document.getElementById('brandTabs');
  tabs.innerHTML = brands.map((b, i) => `
    <button class="btab" role="tab" type="button" id="btab-${i}" data-i="${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
      <img src="${logo(b)}" alt="${b.name}"${b.tall ? ' class="tall"' : ''}>
    </button>`).join('');
  const showBrand = (i) => {
    const b = brands[i];
    const items = catalogue.filter((p) => p.b === i);
    tabs.querySelectorAll('.btab').forEach((t) => {
      const on = +t.dataset.i === i;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    });
    document.getElementById('bshopName').textContent = b.name;
    document.getElementById('bshopLine').textContent = `${b.cat}. ${b.line}`;
    const all = document.getElementById('bshopAll');
    all.href = `shop.html?brand=${i}`;
    all.textContent = `View all ${S.plural(items.length, 'style')}`;
    const grid = document.getElementById('bshopGrid');
    grid.setAttribute('aria-labelledby', `btab-${i}`);
    grid.innerHTML = items.slice(0, 4).map((p) => S.card(p)).join('');
    grid.style.animation = 'none'; void grid.offsetWidth; grid.style.animation = '';
  };
  tabs.addEventListener('click', (e) => { const t = e.target.closest('.btab'); if (t) showBrand(+t.dataset.i); });
  tabs.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const cur = +tabs.querySelector('[aria-selected="true"]').dataset.i;
    const next = (cur + (e.key === 'ArrowRight' ? 1 : -1) + brands.length) % brands.length;
    showBrand(next); tabs.querySelector(`[data-i="${next}"]`).focus();
  });
  showBrand(0);

  /* ---------- Brand wall: each cell opens that brand in the catalogue ---------- */
  document.getElementById('brandWall').innerHTML = brands.map((b, i) => `
    <a class="wall__cell" href="shop.html?brand=${i}">
      <img src="${u(b.img, 800)}" alt="" loading="lazy">
      <img class="wall__logo${b.tall ? ' tall' : ''}" src="${logo(b)}" alt="${b.name}">
      <span class="wall__name">Shop ${b.name}</span>
    </a>`).join('') + `
    <a class="wall__cell wall__cell--cta" href="shop.html"><span>Shop every label</span><small>Open the catalogue</small></a>`;

  /* ---------- Collage parallax ---------- */
  const collage = [...document.querySelectorAll('.collage [data-speed]')];
  if (!reduce && collage.length) {
    let ticking = false;
    const run = () => {
      const vh = window.innerHeight;
      collage.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const mid = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(mid * +el.dataset.speed).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }
})();
