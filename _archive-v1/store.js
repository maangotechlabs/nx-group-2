/* The Group NX — retail store: product cards, quick view (colour + size) and the bag.
   Shared by retail.html and shop.html. Injects its own dialog / drawer markup. */
(() => {
  const { brands, u, logo, catalogue } = window.NX;
  const bySku = Object.fromEntries(catalogue.map((p) => [p.code, p]));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inr = (n) => '₹' + n.toLocaleString('en-IN');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  /* ---------- Bag state ---------- */
  const KEY = 'nx-bag';
  let bag;
  try { bag = (JSON.parse(localStorage.getItem(KEY)) || []).filter((l) => bySku[l.code] && l.qty > 0); } catch { bag = []; }
  const save = () => { localStorage.setItem(KEY, JSON.stringify(bag)); renderBag(); };
  const count = () => bag.reduce((a, l) => a + l.qty, 0);
  const subtotal = () => bag.reduce((a, l) => a + l.qty * bySku[l.code].mrp, 0);
  const add = (code, shade, size, qty) => {
    const hit = bag.find((l) => l.code === code && l.shade === shade && l.size === size);
    if (hit) hit.qty = Math.min(20, hit.qty + qty); else bag.push({ code, shade, size, qty });
    save();
  };

  /* ---------- Card ---------- */
  const card = (p) => {
    const b = brands[p.b];
    return `
    <article class="rcard" data-code="${p.code}" data-b="${p.b}" data-cat="${p.cat}">
      <div class="rcard__img">
        <button type="button" class="rcard__open" data-qv="${p.code}" aria-label="View ${esc(p.name)}">
          <img src="${u(p.img, 640)}" alt="${esc(p.name)} by ${b.name}" loading="lazy">
        </button>
        ${p.isNew ? '<span class="rcard__tag">New</span>' : ''}
        <button type="button" class="rcard__add" data-qv="${p.code}">Quick add</button>
      </div>
      <div class="rcard__body">
        <img class="rcard__brand${b.tall ? ' tall' : ''}" src="${logo(b)}" alt="${b.name}">
        <h3 class="rcard__name"><button type="button" data-qv="${p.code}">${esc(p.name)}</button></h3>
        <p class="rcard__price">${inr(p.mrp)}</p>
        <div class="rcard__shades" aria-label="${plural(p.shades.length, 'colour')}">
          ${p.shades.map((s) => `<i style="background:${s.h}" title="${s.n}"></i>`).join('')}
        </div>
      </div>
    </article>`;
  };

  /* ---------- Injected markup: quick view, bag drawer, toast ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <dialog class="cfg qv" id="qv" aria-labelledby="qvName">
    <div class="cfg__wrap">
      <figure class="cfg__img"><img id="qvImg" src="" alt=""></figure>
      <div class="cfg__body">
        <button class="icon-btn cfg__close" type="button" aria-label="Close" data-close-qv><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        <img class="cfg__brand" id="qvBrand" src="" alt="">
        <h2 class="cfg__name" id="qvName"></h2>
        <p class="qv__price" id="qvPrice"></p>
        <fieldset class="qv__group"><legend>Colour: <b id="qvShadeName"></b></legend><div class="qv__shades" id="qvShades"></div></fieldset>
        <fieldset class="qv__group"><legend>Size</legend><div class="qv__sizes" id="qvSizes"></div></fieldset>
        <p class="qv__msg" id="qvMsg" role="status"></p>
        <div class="qv__buy">
          <div class="stepper" role="group" aria-label="Quantity">
            <button type="button" data-q="-1" aria-label="One fewer">−</button>
            <input type="number" id="qvQty" min="1" max="20" value="1" inputmode="numeric" aria-label="Quantity">
            <button type="button" data-q="1" aria-label="One more">+</button>
          </div>
          <button class="btn btn--slate" type="button" id="qvAdd">Add to bag</button>
        </div>
        <a class="link-line qv__more" id="qvMore" href="#"></a>
      </div>
    </div>
  </dialog>

  <div class="scrim" id="bagScrim" hidden></div>
  <aside class="list bag" id="bagDrawer" aria-labelledby="bagTitle" aria-hidden="true" inert>
    <header class="list__head">
      <div><h2 id="bagTitle">Your bag</h2><p class="list__sum" id="bagSum"></p></div>
      <button class="icon-btn list__close" type="button" aria-label="Close bag" data-close-bag><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </header>
    <div class="list__scroll">
      <ul class="bag__items" id="bagItems"></ul>
      <div class="list__empty" id="bagEmpty">
        <p>Your bag is empty. Find something you like in the store.</p>
        <a class="btn btn--slate" href="shop.html">Shop the catalogue</a>
      </div>
    </div>
    <footer class="list__foot" id="bagFoot">
      <p class="bag__total"><span>Subtotal</span><b id="bagTotal"></b></p>
      <button class="btn btn--slate btn--block" type="button" id="bagCheckout">Checkout</button>
      <p class="list__fine">Shipping calculated at checkout. Free above ₹1,499.</p>
    </footer>
  </aside>

  <div class="toast" id="storeToast" role="status" aria-live="polite"></div>`);

  /* ---------- Quick view ---------- */
  const qv = $('#qv');
  let cur = null, shade = null, size = null;
  const openQV = (code) => {
    cur = bySku[code]; if (!cur) return;
    const b = brands[cur.b];
    shade = cur.shades[0].n; size = null;
    $('#qvImg').src = u(cur.img, 900); $('#qvImg').alt = `${cur.name} by ${b.name}`;
    $('#qvBrand').src = logo(b); $('#qvBrand').alt = b.name; $('#qvBrand').classList.toggle('tall', !!b.tall);
    $('#qvName').textContent = cur.name;
    $('#qvPrice').textContent = inr(cur.mrp);
    $('#qvShades').innerHTML = cur.shades.map((s, i) => `
      <label class="qv__sw"><input type="radio" name="qvShade" value="${esc(s.n)}"${i ? '' : ' checked'}><i style="background:${s.h}"></i><span class="sr">${esc(s.n)}</span></label>`).join('');
    $('#qvShadeName').textContent = shade;
    $('#qvSizes').innerHTML = cur.size.sizes.map((s) => `
      <label class="qv__size"><input type="radio" name="qvSize" value="${s}"><span>${s}</span></label>`).join('');
    $('#qvQty').value = 1; $('#qvMsg').textContent = '';
    $('#qvMore').href = `shop.html?brand=${cur.b}`;
    $('#qvMore').textContent = `More from ${b.name}`;
    qv.showModal();
  };
  qv.addEventListener('change', (e) => {
    if (e.target.name === 'qvShade') { shade = e.target.value; $('#qvShadeName').textContent = shade; }
    if (e.target.name === 'qvSize') { size = e.target.value; $('#qvMsg').textContent = ''; }
  });
  qv.addEventListener('click', (e) => {
    if (e.target === qv || e.target.closest('[data-close-qv]')) { qv.close(); return; }
    const q = e.target.closest('[data-q]');
    if (q) $('#qvQty').value = Math.max(1, Math.min(20, (+$('#qvQty').value || 1) + +q.dataset.q));
  });
  $('#qvAdd').addEventListener('click', () => {
    if (!size) { $('#qvMsg').textContent = 'Choose a size to add this to your bag.'; $('#qvSizes input').focus(); return; }
    const qty = Math.max(1, Math.min(20, +$('#qvQty').value || 1));
    add(cur.code, shade, size, qty);
    qv.close();
    toast(`Added to bag: ${cur.name}, ${shade}, size ${size}`);
  });

  /* ---------- Bag drawer ---------- */
  const drawer = $('#bagDrawer'), scrim = $('#bagScrim');
  let open = false, lastFocus = null;
  const openBag = () => {
    open = true; lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    drawer.inert = false; drawer.setAttribute('aria-hidden', 'false'); drawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.list__close', drawer).focus(), 50);
  };
  const closeBag = () => {
    if (!open) return; open = false;
    scrim.classList.remove('is-on'); setTimeout(() => { scrim.hidden = true; }, 350);
    drawer.classList.remove('is-open'); drawer.inert = true; drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; lastFocus?.focus?.();
  };
  function renderBag() {
    $$('.bag__count').forEach((el) => { el.textContent = count(); });
    $$('.icon-btn.bag').forEach((el) => el.setAttribute('aria-label', `Bag, ${plural(count(), 'item')}`));
    $('#bagItems').innerHTML = bag.map((l, i) => {
      const p = bySku[l.code], b = brands[p.b];
      return `
      <li data-i="${i}">
        <img src="${u(p.img, 200)}" alt="">
        <div>
          <h4>${esc(p.name)}</h4>
          <p>${b.name}, ${esc(l.shade)}, size ${l.size}</p>
          <div class="stepper stepper--sm" role="group" aria-label="Quantity of ${esc(p.name)}">
            <button type="button" data-d="-1" aria-label="One fewer">−</button>
            <input type="number" min="0" max="20" value="${l.qty}" aria-label="Quantity">
            <button type="button" data-d="1" aria-label="One more">+</button>
          </div>
        </div>
        <div class="bag__right"><b>${inr(p.mrp * l.qty)}</b><button type="button" class="bag__rm">Remove</button></div>
      </li>`;
    }).join('');
    const has = bag.length > 0;
    $('#bagEmpty').hidden = has; $('#bagFoot').hidden = !has;
    $('#bagSum').textContent = has ? plural(count(), 'item') : 'Nothing here yet';
    $('#bagTotal').textContent = inr(subtotal());
  }
  $('#bagItems').addEventListener('click', (e) => {
    const li = e.target.closest('li'); if (!li) return;
    const l = bag[+li.dataset.i];
    if (e.target.closest('.bag__rm')) { bag.splice(+li.dataset.i, 1); save(); return; }
    const d = e.target.closest('[data-d]');
    if (d) { l.qty = Math.min(20, l.qty + +d.dataset.d); if (l.qty <= 0) bag.splice(+li.dataset.i, 1); save(); }
  });
  $('#bagItems').addEventListener('change', (e) => {
    const li = e.target.closest('li'); if (!li) return;
    const n = Math.max(0, Math.min(20, parseInt(e.target.value, 10) || 0));
    if (n === 0) bag.splice(+li.dataset.i, 1); else bag[+li.dataset.i].qty = n;
    save();
  });
  $('#bagCheckout').addEventListener('click', () => toast('Checkout is designed in the next phase of the prototype.'));
  scrim.addEventListener('click', closeBag);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) closeBag(); });

  /* Global clicks: quick view, bag open / close */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-qv]');
    if (t) { e.preventDefault(); openQV(t.dataset.qv); return; }
    if (e.target.closest('.icon-btn.bag, [data-bag-open]')) { e.preventDefault(); openBag(); return; }
    if (e.target.closest('[data-close-bag]')) closeBag();
  });

  /* ---------- Toast ---------- */
  let tt;
  const toast = (text) => {
    const t = $('#storeToast'); t.textContent = text; t.classList.add('is-on');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600);
  };

  renderBag();
  window.NXStore = { card, openQV, bySku, inr, plural };
})();
