/* NX — retail store: product cards, quick view and the bag (saved in this browser) */
(() => {
  const { u, brands, byCode, inr, plural } = window.NX;
  const { I, toast } = window.NXSite;
  const KEY = 'nx-bag';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { bag = []; }
  const save = () => { localStorage.setItem(KEY, JSON.stringify(bag)); renderBag(); };

  /* ---------- Card ---------- */
  const card = (p) => `
    <article class="pc" data-code="${p.code}">
      <div class="pc__media" data-qv="${p.code}">
        ${p.isNew ? '<span class="pc__badge">New</span>' : ''}
        <img src="${u(p.img, 700)}" alt="" loading="lazy">
        <button class="pc__quick" type="button" data-qv="${p.code}" aria-label="Quick add ${p.name}">${I.bag} Quick add</button>
      </div>
      <div class="pc__info">
        <span class="pc__brand">${brands[p.b].name}</span>
        <a class="pc__name" href="#" data-qv="${p.code}">${p.name}</a>
        <div class="pc__row"><span class="pc__price">${inr(p.mrp)}</span><span class="pc__dots" aria-label="${plural(p.shades.length, 'colour')}">${p.shades.map((s) => `<i style="--c:${s.h}" title="${s.n}"></i>`).join('')}</span></div>
      </div>
    </article>`;

  /* ---------- Quick view ---------- */
  const qv = document.createElement('div');
  qv.className = 'dlg'; qv.id = 'qv';
  qv.innerHTML = `<div class="dlg__scrim" data-close></div>
    <div class="dlg__box" role="dialog" aria-modal="true" aria-labelledby="qvName">
      <button class="dlg__close" type="button" data-close aria-label="Close">${I.close}</button>
      <div class="qv__img"><img alt=""></div>
      <form class="qv__body" novalidate>
        <div><span class="qv__brand"></span><h2 class="qv__name" id="qvName"></h2><p class="qv__price"></p></div>
        <fieldset class="fieldset"><legend>Colour <span data-shade-name></span></legend><div class="opts" data-shades></div></fieldset>
        <fieldset class="fieldset"><legend>Size</legend><div class="opts" data-sizes></div><p class="qv__err" data-err hidden>Pick a size to add this to your bag.</p></fieldset>
        <div class="qv__row">
          <div class="qty"><button type="button" data-q="-1" aria-label="Fewer">−</button><output data-qty>1</output><button type="button" data-q="1" aria-label="More">+</button></div>
          <button class="btn btn--teal" type="submit">Add to bag ${I.arrow}</button>
        </div>
        <ul class="qv__notes">
          <li>${I.check}<span>Delivered across India. Shipping is worked out at checkout.</span></li>
          <li>${I.check}<span>Wrong size? Exchange it within 15 days.</span></li>
        </ul>
      </form>
    </div>`;
  document.body.appendChild(qv);
  const form = qv.querySelector('form');
  let current = null, qty = 1, lastFocus = null;

  const openQV = (code) => {
    const p = byCode(code); if (!p) return;
    current = p; qty = 1; lastFocus = document.activeElement;
    qv.querySelector('.qv__img img').src = u(p.img, 1000);
    qv.querySelector('.qv__img img').alt = p.name;
    qv.querySelector('.qv__brand').textContent = brands[p.b].name;
    qv.querySelector('.qv__name').textContent = p.name;
    qv.querySelector('.qv__price').innerHTML = `${inr(p.mrp)}<small>Inclusive of taxes</small>`;
    qv.querySelector('[data-shades]').innerHTML = p.shades.map((s, i) => `<label class="opt opt--sw"><input type="radio" name="shade" value="${s.n}"${i ? '' : ' checked'}><span style="--c:${s.h}" title="${s.n}"></span><span class="sr">${s.n}</span></label>`).join('');
    qv.querySelector('[data-shade-name]').textContent = p.shades[0].n;
    qv.querySelector('[data-sizes]').innerHTML = p.size.sizes.map((s) => `<label class="opt"><input type="radio" name="size" value="${s}"><span>${s}</span></label>`).join('');
    qv.querySelector('[data-qty]').textContent = qty;
    qv.querySelector('[data-err]').hidden = true;
    qv.classList.add('is-open');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => qv.querySelector('input[name="shade"]:checked').focus(), 60);
  };
  const closeQV = () => { qv.classList.remove('is-open'); document.documentElement.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus(); };
  qv.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeQV();
    const q = e.target.closest('[data-q]');
    if (q) { qty = Math.max(1, Math.min(9, qty + +q.dataset.q)); qv.querySelector('[data-qty]').textContent = qty; }
  });
  qv.addEventListener('change', (e) => {
    if (e.target.name === 'shade') qv.querySelector('[data-shade-name]').textContent = e.target.value;
    if (e.target.name === 'size') qv.querySelector('[data-err]').hidden = true;
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const size = form.querySelector('input[name="size"]:checked');
    if (!size) { qv.querySelector('[data-err]').hidden = false; form.querySelector('input[name="size"]').focus(); return; }
    const shade = form.querySelector('input[name="shade"]:checked').value;
    const hit = bag.find((x) => x.code === current.code && x.shade === shade && x.size === size.value);
    if (hit) hit.qty = Math.min(9, hit.qty + qty); else bag.push({ code: current.code, shade, size: size.value, qty });
    save(); closeQV();
    toast(`${current.name} (${shade}, ${size.value}) is in your bag.`);
    bump();
  });

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-qv]');
    if (t) { e.preventDefault(); openQV(t.dataset.qv); }
  });

  /* ---------- Bag ---------- */
  const side = document.createElement('div');
  side.className = 'side'; side.id = 'bag';
  side.innerHTML = `<div class="side__scrim" data-bag-close></div>
    <aside class="side__panel" role="dialog" aria-modal="true" aria-labelledby="bagTitle">
      <div class="side__head"><h2 id="bagTitle">Your bag <small data-bag-n></small></h2><button class="tool" type="button" data-bag-close aria-label="Close bag">${I.close}</button></div>
      <div class="side__body" data-bag-body></div>
      <div class="side__foot" data-bag-foot>
        <div class="side__total"><span>Subtotal</span><span data-bag-total></span></div>
        <p class="side__note">Shipping and any offers are worked out at checkout.</p>
        <button class="btn btn--teal btn--block" type="button" data-checkout>Checkout ${I.arrow}</button>
      </div>
    </aside>`;
  document.body.appendChild(side);
  const setBag = (on) => { side.classList.toggle('is-open', on); document.documentElement.style.overflow = on ? 'hidden' : ''; if (on) side.querySelector('[data-bag-close].tool').focus(); };
  side.addEventListener('click', (e) => {
    if (e.target.closest('[data-bag-close]')) setBag(false);
    const q = e.target.closest('[data-bq]'), rm = e.target.closest('[data-rm]');
    if (q) { const it = bag[+q.dataset.i]; it.qty = Math.max(1, Math.min(9, it.qty + +q.dataset.bq)); save(); }
    if (rm) { bag.splice(+rm.dataset.rm, 1); save(); }
    if (e.target.closest('[data-checkout]')) toast('Checkout and payment arrive with the full build.');
    if (e.target.closest('[data-bag-shop]')) setBag(false);
  });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-bag-open]')) { e.preventDefault(); setBag(true); } });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (qv.classList.contains('is-open')) closeQV(); else if (side.classList.contains('is-open')) setBag(false);
  });

  function renderBag() {
    const n = bag.reduce((a, x) => a + x.qty, 0);
    const total = bag.reduce((a, x) => a + byCode(x.code).mrp * x.qty, 0);
    document.querySelectorAll('[data-bag-count]').forEach((c) => { c.textContent = n; c.classList.toggle('is-on', n > 0); });
    side.querySelector('[data-bag-n]').textContent = n ? `(${plural(n, 'item')})` : '';
    side.querySelector('[data-bag-foot]').hidden = !bag.length;
    side.querySelector('[data-bag-total]').textContent = inr(total);
    side.querySelector('[data-bag-body]').innerHTML = bag.length ? bag.map((x, i) => {
      const p = byCode(x.code);
      return `<div class="bagi"><img src="${u(p.img, 300)}" alt="">
        <div><b>${p.name}</b><small>${brands[p.b].name} · ${x.shade} · ${x.size}</small>
          <div class="qty"><button type="button" data-bq="-1" data-i="${i}" aria-label="Fewer">−</button><output>${x.qty}</output><button type="button" data-bq="1" data-i="${i}" aria-label="More">+</button></div></div>
        <div class="bagi__end"><span>${inr(p.mrp * x.qty)}</span><button class="bagi__rm" type="button" data-rm="${i}">Remove</button></div></div>`;
    }).join('') : `<div class="side__empty">${I.bag}<p>Your bag is empty.</p><a class="btn btn--teal btn--sm" href="shop.html?sort=new" data-bag-shop>Shop new in</a></div>`;
  }
  const bump = () => document.querySelectorAll('[data-bag-count]').forEach((c) => c.animate([{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'cubic-bezier(.22,.9,.25,1)' }));
  renderBag();

  window.NXStore = { card, openQV };
})();
