/* The Group NX — wholesale catalogue: bulk sets only (shades × complete size sets) */
(() => {
  const { brands, u, logo, whatsapp, catalogue } = window.NX;
  const O = window.NXOrder;
  const { bySku, esc, plural } = O;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Hero load */
  const hero = document.getElementById('hero');
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('is-ready'), 120));

  /* ---------- Grid + filters ---------- */
  const grid = $('#catGrid');
  grid.innerHTML = catalogue.map((p) => O.card(p, 'cfg')).join('');

  const cats = [...new Set(catalogue.map((p) => p.cat))];
  const catFilter = $('#catFilter');
  catFilter.innerHTML = `<button class="is-on" data-f="all">All</button>` + cats.map((c) => `<button data-f="${c}">${c}</button>`).join('');
  const brandSelect = $('#brandSelect');
  brandSelect.innerHTML = `<option value="all">All brands</option>` + brands.map((b, i) => `<option value="${i}">${b.name}</option>`).join('');

  let fCat = cats.includes(params.get('cat')) ? params.get('cat') : 'all';
  let fBrand = params.has('brand') && brands[+params.get('brand')] ? params.get('brand') : 'all';
  brandSelect.value = fBrand;

  const applyFilters = () => {
    let n = 0;
    $$('.pcard', grid).forEach((c) => {
      const show = (fCat === 'all' || c.dataset.cat === fCat) && (fBrand === 'all' || c.dataset.b === fBrand);
      c.hidden = !show; if (show) n++;
    });
    $$('button', catFilter).forEach((x) => x.classList.toggle('is-on', x.dataset.f === fCat));
    $('#resultCount').textContent = plural(n, 'style');
    $('#catEmpty').hidden = n > 0;
  };
  catFilter.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', catFilter).forEach((x) => x.classList.toggle('is-on', x === b));
    fCat = b.dataset.f; applyFilters();
  });
  brandSelect.addEventListener('change', () => { fBrand = brandSelect.value; applyFilters(); });
  // hero slide links ("View shirts" etc.) filter in place instead of reloading
  document.getElementById('hero').addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="catalogue.html?cat="]');
    if (!a) return;
    e.preventDefault();
    fCat = new URL(a.href).searchParams.get('cat'); applyFilters();
    $('#catalogue').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
  applyFilters();

  const markCards = () => {
    $$('.pcard', grid).forEach((c) => {
      const sets = Object.values(O.forStyle(c.dataset.code)).reduce((a, n) => a + n, 0);
      c.classList.toggle('has-qty', sets > 0);
      $('.pcard__in', c).textContent = sets ? `In list: ${plural(sets, 'set')}` : '';
      $('.pcard__btn', c).textContent = sets ? 'Edit shades and sets' : 'Choose shades and sets';
    });
  };

  /* ---------- Configurator ---------- */
  const dlg = $('#cfg');
  let cur = null, qty = {};
  const clamp = (v) => Math.max(0, Math.min(999, parseInt(v, 10) || 0));

  const renderCfgTotals = () => {
    const sets = Object.values(qty).reduce((a, n) => a + n, 0);
    const pcs = sets * cur.size.pcs;
    const had = Object.keys(O.forStyle(cur.code)).length > 0;
    $('#cfgTotal').innerHTML = sets
      ? `<b>${plural(sets, 'set')}</b> = ${plural(pcs, 'piece')}`
      : (had ? 'All shades removed' : 'Choose at least one set');
    const add = $('#cfgAdd');
    add.disabled = !sets && !had;
    add.textContent = had ? (sets ? 'Update order list' : 'Remove from order list') : 'Add to order list';
    $$('.shade', dlg).forEach((li) => {
      const n = qty[li.dataset.shade] || 0;
      li.classList.toggle('is-on', n > 0);
      $('input', li).value = n;
      $('.shade__pcs', li).textContent = n ? plural(n * cur.size.pcs, 'pc') : '';
    });
  };

  const openCfg = (code) => {
    cur = bySku[code];
    if (!cur) return;
    const b = brands[cur.b];
    qty = O.forStyle(code);
    $('#cfgImg').src = u(cur.img, 900);
    $('#cfgImg').alt = `${cur.name} by ${b.name}`;
    $('#cfgBrand').src = logo(b); $('#cfgBrand').alt = b.name;
    $('#cfgBrand').classList.toggle('tall', !!b.tall);
    $('#cfgName').textContent = cur.name;
    $('#cfgMeta').textContent = `${cur.code}, ${cur.cat}, MRP ₹${cur.mrp.toLocaleString('en-IN')} per piece`;
    $('#cfgSizes').innerHTML = cur.size.sizes.map((sz, i) =>
      `<span class="size"><b>${sz}</b><small>${plural(cur.size.ratio[i], 'pc')}</small></span>`).join('') +
      `<span class="size size--total"><b>${cur.size.pcs}</b><small>pcs per set</small></span>`;
    $('#cfgShades').innerHTML = cur.shades.map((s) => `
      <li class="shade" data-shade="${esc(s.n)}">
        <i class="shade__sw" style="background:${s.h}"></i>
        <span class="shade__name">${esc(s.n)}</span>
        <span class="shade__pcs"></span>
        <div class="stepper stepper--light" role="group" aria-label="Sets of ${esc(s.n)}">
          <button type="button" data-d="-1" aria-label="One set fewer of ${esc(s.n)}">−</button>
          <input type="number" min="0" max="999" value="0" inputmode="numeric" aria-label="Sets of ${esc(s.n)}">
          <button type="button" data-d="1" aria-label="One set more of ${esc(s.n)}">+</button>
        </div>
      </li>`).join('');
    renderCfgTotals();
    dlg.showModal();
  };
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-close-cfg]')) { dlg.close(); return; }
    const d = e.target.closest('[data-d]');
    if (d) {
      const name = d.closest('.shade').dataset.shade;
      qty[name] = clamp((qty[name] || 0) + +d.dataset.d);
      renderCfgTotals();
    }
  });
  dlg.addEventListener('change', (e) => {
    if (!e.target.matches('.shade input')) return;
    qty[e.target.closest('.shade').dataset.shade] = clamp(e.target.value);
    renderCfgTotals();
  });
  $('#cfgAll').addEventListener('click', () => {
    cur.shades.forEach((s) => { if (!qty[s.n]) qty[s.n] = 1; });
    renderCfgTotals();
  });
  $('#cfgAdd').addEventListener('click', () => {
    const had = Object.keys(O.forStyle(cur.code)).length > 0;
    const sets = Object.values(qty).reduce((a, n) => a + n, 0);
    O.setStyle(cur.code, qty);
    dlg.close();
    toast(sets ? `${had ? 'Updated' : 'Added'}: ${cur.name}, ${plural(sets, 'set')}` : `Removed ${cur.name} from your list`);
    $$('.list-btn').forEach((b) => { b.classList.remove('is-bump'); void b.offsetWidth; b.classList.add('is-bump'); });
  });
  grid.addEventListener('click', (e) => {
    const t = e.target.closest('[data-cfg]');
    if (t) openCfg(t.dataset.cfg);
  });

  /* ---------- Order list drawer ---------- */
  const itemsEl = $('#listItems');
  const form = $('#listForm');
  const fields = { biz: $('#f-biz'), name: $('#f-name'), city: $('#f-city'), gst: $('#f-gst'), note: $('#f-note') };
  const DETAILS_KEY = 'nx-order-details';
  try { const d = JSON.parse(localStorage.getItem(DETAILS_KEY)) || {}; Object.entries(fields).forEach(([k, el]) => { if (d[k]) el.value = d[k]; }); } catch {}
  const details = () => Object.fromEntries(Object.entries(fields).map(([k, el]) => [k, el.value]));

  const groups = () => {
    const g = new Map();
    O.list.forEach((l) => { if (!g.has(l.code)) g.set(l.code, []); g.get(l.code).push(l); });
    return [...g.entries()];
  };

  let drawerOpen = false, lastFocus = null;
  const render = () => {
    itemsEl.innerHTML = groups().map(([code, lines]) => {
      const p = bySku[code], b = brands[p.b];
      const sets = lines.reduce((a, l) => a + l.sets, 0);
      return `
      <section class="lgroup" data-code="${code}">
        <header class="lgroup__head">
          <img src="${u(p.img, 200)}" alt="">
          <div>
            <h4>${b.name} ${esc(p.name)}</h4>
            <p>${p.code}, size set ${p.size.label} (${p.size.ratio.join('-')}), ${p.size.pcs} pcs</p>
          </div>
          <button class="lgroup__edit" type="button" data-edit="${code}">Edit</button>
        </header>
        <ul>
          ${lines.map((l) => {
            const s = p.shades.find((x) => x.n === l.shade);
            return `
            <li data-shade="${esc(l.shade)}">
              <i style="background:${s ? s.h : '#999'}"></i>
              <span class="nm">${esc(l.shade)}</span>
              <div class="stepper stepper--light stepper--sm" role="group" aria-label="Sets of ${esc(l.shade)}">
                <button type="button" data-d="-1" aria-label="One set fewer">−</button>
                <input type="number" min="0" max="999" value="${l.sets}" inputmode="numeric" aria-label="Sets">
                <button type="button" data-d="1" aria-label="One set more">+</button>
              </div>
              <span class="pc">${plural(l.sets * p.size.pcs, 'pc')}</span>
            </li>`;
          }).join('')}
        </ul>
        <p class="lgroup__total">${plural(sets, 'set')}, ${plural(sets * p.size.pcs, 'piece')}</p>
      </section>`;
    }).join('');
    const has = O.list.length > 0;
    $('#listEmpty').hidden = has;
    form.hidden = !has;
    $('#sendBtn').disabled = !has;
    $('#clearBtn').hidden = !has;
    $$('[data-summary]').forEach((el) => { el.textContent = O.summary(); });
    $('#listbar').hidden = !has || drawerOpen;
    markCards();
  };
  O.onChange(render);

  itemsEl.addEventListener('click', (e) => {
    const ed = e.target.closest('[data-edit]');
    if (ed) { closeList(); openCfg(ed.dataset.edit); return; }
    const d = e.target.closest('[data-d]');
    if (!d) return;
    const code = d.closest('.lgroup').dataset.code, shade = d.closest('li').dataset.shade;
    const l = O.list.find((x) => x.code === code && x.shade === shade);
    O.update(code, shade, l.sets + +d.dataset.d);
  });
  itemsEl.addEventListener('change', (e) => {
    if (!e.target.matches('input')) return;
    O.update(e.target.closest('.lgroup').dataset.code, e.target.closest('li').dataset.shade, clamp(e.target.value));
  });
  Object.values(fields).forEach((el) => el.addEventListener('input', () => {
    el.parentElement.classList.remove('is-bad');
    localStorage.setItem(DETAILS_KEY, JSON.stringify(details()));
  }));

  const drawerEl = $('#listDrawer'), scrim = $('#scrim');
  const openList = () => {
    drawerOpen = true; lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    drawerEl.inert = false; drawerEl.setAttribute('aria-hidden', 'false'); drawerEl.classList.add('is-open');
    document.body.style.overflow = 'hidden'; $('#listbar').hidden = true;
    setTimeout(() => $('.list__close', drawerEl).focus(), 50);
  };
  const closeList = () => {
    if (!drawerOpen) return;
    drawerOpen = false;
    scrim.classList.remove('is-on'); setTimeout(() => { scrim.hidden = true; }, 350);
    drawerEl.classList.remove('is-open'); drawerEl.inert = true; drawerEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; $('#listbar').hidden = O.list.length === 0;
    lastFocus?.focus?.();
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-list]')) { e.preventDefault(); openList(); }
    else if (e.target.closest('[data-close-list]')) closeList();
  });
  scrim.addEventListener('click', closeList);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawerOpen) closeList(); });
  $('#clearBtn').addEventListener('click', () => { if (confirm('Remove every style from your order list?')) { O.clear(); say(''); } });

  /* ---------- Send the request ---------- */
  const buildMessage = (d) => {
    const t = O.totals();
    const L = ['*Wholesale order request*', 'The Group NX', '',
      `*Business:* ${d.biz.trim()}`, `*Name:* ${d.name.trim()}`, `*City:* ${d.city.trim()}`];
    if (d.gst.trim()) L.push(`*GSTIN:* ${d.gst.trim().toUpperCase()}`);
    L.push('', `*Order list* (${plural(t.styles, 'style')}, ${plural(t.sets, 'set')}, ${plural(t.pcs, 'piece')})`);
    groups().forEach(([code, lines], i) => {
      const p = bySku[code];
      L.push('', `${i + 1}. *${brands[p.b].name}* ${p.name} (${p.code})`,
        `   Size set: ${p.size.sizes.map((s, k) => `${s}x${p.size.ratio[k]}`).join(' ')} = ${p.size.pcs} pcs`);
      lines.forEach((l) => L.push(`   ${l.shade}: ${plural(l.sets, 'set')} (${l.sets * p.size.pcs} pcs)`));
    });
    if (d.note.trim()) L.push('', `*Note:* ${d.note.trim()}`);
    L.push('', 'Please share pricing and availability. Thank you.');
    return L.join('\n');
  };
  const gstRe = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
  const say = (text, kind) => { const m = $('#listMsg'); m.textContent = text; m.className = 'list__msg' + (kind ? ' is-' + kind : ''); };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!O.list.length) return;
    let bad = null;
    ['biz', 'name', 'city'].forEach((k) => {
      const ok = fields[k].value.trim() !== '';
      fields[k].parentElement.classList.toggle('is-bad', !ok);
      if (!ok && !bad) bad = fields[k];
    });
    const gst = fields.gst.value.trim().toUpperCase();
    if (gst && !gstRe.test(gst)) { fields.gst.parentElement.classList.add('is-bad'); bad = bad || fields.gst; }
    if (bad) {
      say(bad === fields.gst ? 'Check the GSTIN. It should be 15 characters, like 32ABCDE1234F1Z5, or leave it empty.' : 'Add your business name, your name and city so our team knows who is ordering.', 'bad');
      bad.focus(); return;
    }
    window.open(`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(buildMessage(details()))}`, '_blank', 'noopener');
    say('Your order request is ready in WhatsApp. Send it there to reach our trade desk.', 'ok');
  });

  /* ---------- Toast ---------- */
  let toastT;
  const toast = (text) => {
    const t = $('#toast'); t.textContent = text; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2400);
  };

  render();
  if (params.get('style')) openCfg(params.get('style'));
  else if (params.get('list') === 'open') openList();
  else if (params.has('brand') || params.has('cat')) setTimeout(() => $('#catalogue').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 300);
})();
