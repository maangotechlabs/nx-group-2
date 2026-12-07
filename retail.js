/* NX — store home */
(() => {
  const { u, brands, logo, catalogue, cats, trends, byCode, inr, plural } = window.NX;
  const { I, watch } = window.NXSite;
  const { card } = window.NXStore;
  const tall = ['Country Morgan', 'Graphcore', 'NX Oryx'];

  /* Hero spotlight cards */
  document.querySelectorAll('[data-spot]').forEach((el) => {
    const p = byCode(el.dataset.spot);
    el.innerHTML = `<span class="spot__tag">${p.isNew ? 'New in' : 'Featured'}</span>
      <div class="spot__img"><img src="${u(p.img, 800)}" alt="${p.name}"></div>
      <div class="spot__row"><div><b>${p.name}</b><small>${brands[p.b].name} · ${inr(p.mrp)}</small></div>
      <button class="btn btn--sm" type="button" data-qv="${p.code}">Quick add</button></div>`;
  });

  /* Categories */
  const catImg = { Shirts: '1598033129183-c4f50c736f10', Trousers: '1473966968600-fa801b869a1a', Jackets: '1591047139829-d91aecb6caea', Knitwear: '1434389677669-e08b4cac3105', Denim: '1542272604-787c3835535d', 'T-shirts': '1521572163474-6864f9cf17ab', Dresses: '1515372039744-b8f02a3ae446', Tops: '1581044777550-4cfa60707c03', Activewear: '1594633312681-425c7b97ccd1' };
  document.querySelector('[data-cats]').innerHTML = cats.map((c) => {
    const n = catalogue.filter((p) => p.cat === c).length;
    return `<a class="cat" href="shop.html?cat=${encodeURIComponent(c)}"><span class="cat__img"><img src="${u(catImg[c], 400, 400)}" alt="" loading="lazy"></span><span>${c}<small>${plural(n, 'style')}</small></span></a>`;
  }).join('');

  /* Trends */
  document.querySelector('[data-trends]').innerHTML = trends.map((t, i) => `
    <a class="trend rv" style="--d:${i}" href="shop.html?trend=${t.key}">
      <img src="${u(t.img, 1200)}" alt="" loading="lazy">
      <span class="trend__count">${plural(t.codes.length, 'piece')}</span>
      <span class="trend__k">Edit 0${i + 1}</span>
      <h3>${t.name}</h3><p>${t.line}</p>
      <span class="link">Shop the edit ${I.arrow}</span>
    </a>`).join('');

  /* New in rail */
  const fresh = catalogue.filter((p) => p.isNew).sort((a, b) => a.order - b.order);
  const rail = document.querySelector('[data-new]');
  rail.innerHTML = fresh.map(card).join('') + `
    <a class="pc" href="shop.html?sort=new" style="align-content:stretch"><span class="pc__media" style="display:grid;place-items:center;background:var(--teal-dark);color:var(--white);text-align:center;padding:24px">
      <span style="display:grid;gap:14px;justify-items:center"><b style="font-size:24px;line-height:1.2">See everything<br>new this week</b><span class="btn btn--sm">View all ${I.arrow}</span></span></span></a>`;
  document.querySelectorAll('[data-rail-nav]').forEach((nav) => {
    const r = document.getElementById(nav.dataset.railNav);
    nav.addEventListener('click', (e) => { const b = e.target.closest('[data-dir]'); if (b) r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .8, behavior: 'smooth' }); });
  });

  /* Shop by brand: tabs filter the catalogue to that label */
  const tabs = document.querySelector('[data-btabs]');
  const panel = document.querySelector('[data-bshop]');
  const all = document.querySelector('[data-brand-all]');
  tabs.innerHTML = brands.map((b, i) => `<button class="btab" type="button" role="tab" id="bt${i}" aria-selected="${i === 0}" aria-controls="bpanel" data-b="${i}"><img class="${tall.includes(b.name) ? 'is-tall' : ''}" src="${logo(b)}" alt="${b.name}"></button>`).join('');
  panel.id = 'bpanel';
  const show = (i) => {
    const b = brands[i];
    const items = catalogue.filter((p) => p.b === i);
    tabs.querySelectorAll('.btab').forEach((t) => t.setAttribute('aria-selected', +t.dataset.b === i));
    panel.setAttribute('aria-labelledby', `bt${i}`);
    all.href = `shop.html?brand=${i}`;
    all.innerHTML = `View all ${plural(items.length, 'style')} from ${b.name} ${I.arrow}`;
    panel.innerHTML = `<div class="bshop__intro"><img class="bg" src="${u(b.img, 900)}" alt="">
        <img class="lg${tall.includes(b.name) ? '' : ' is-wide'}" src="${logo(b)}" alt="${b.name}">
        <small>${b.cat}</small><p>${b.line}</p>
        <a class="btn btn--sm" href="shop.html?brand=${i}">Shop ${b.name} ${I.arrow}</a></div>
      <div class="bshop__grid">${items.map(card).join('')}</div>`;
    panel.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,.9,.25,1)' });
  };
  tabs.addEventListener('click', (e) => { const t = e.target.closest('.btab'); if (t) show(+t.dataset.b); });
  tabs.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const cur = +tabs.querySelector('[aria-selected="true"]').dataset.b;
    const nx = (cur + (e.key === 'ArrowRight' ? 1 : -1) + brands.length) % brands.length;
    show(nx); tabs.querySelector(`[data-b="${nx}"]`).focus();
  });
  show(0);
  watch();
})();
