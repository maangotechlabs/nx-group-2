/* NX — wholesale: trade cards, the set configurator, the order list and the WhatsApp request.
   The list is saved in this browser. Sending opens WhatsApp with the request already written. */
(() => {
  const { u, brands, byCode, whatsapp, plural, inr } = window.NX;
  const { I, toast } = window.NXSite;
  const KEY = 'nx-bulk-list', DKEY = 'nx-order-details';
  let list = {};      // { code: { shadeName: sets } }
  let details = {};
  try { list = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { list = {}; }
  try { details = JSON.parse(localStorage.getItem(DKEY)) || {}; } catch (e) { details = {}; }
  const listeners = [];
  const save = () => { localStorage.setItem(KEY, JSON.stringify(list)); render(); listeners.forEach((f) => f()); };

  const totals = () => {
    let styles = 0, sets = 0, pcs = 0;
    Object.entries(list).forEach(([code, sh]) => {
      const p = byCode(code); if (!p) return;
      const s = Object.values(sh).reduce((a, n) => a + n, 0);
      if (s) { styles++; sets += s; pcs += s * p.size.pcs; }
    });
    return { styles, sets, pcs };
  };

  /* ---------- Trade card ---------- */
  const card = (p) => `
    <article class="tc${list[p.code] ? ' is-listed' : ''}" data-code="${p.code}">
      <div class="tc__media"><img src="${u(p.img, 700)}" alt="" loading="lazy"><span class="tc__set">${p.size.label} · ${p.size.pcs} pcs/set</span><span class="tc__in">In your list</span></div>
      <div class="tc__body">
        <div class="tc__top"><span>${brands[p.b].name}</span><span>${p.code}</span></div>
        <h3 class="tc__name">${p.name}</h3>
        <div class="tc__meta"><span>MRP ${inr(p.mrp)} · trade price on request</span><span class="pc__dots">${p.shades.map((s) => `<i style="--c:${s.h}" title="${s.n}"></i>`).join('')}</span></div>
        <button class="btn btn--teal btn--sm" type="button" data-cfg="${p.code}">${list[p.code] ? 'Edit sets' : 'Choose shades and sets'}</button>
      </div>
    </article>`;
  const refreshCards = () => document.querySelectorAll('.tc[data-code]').forEach((c) => {
    const on = !!list[c.dataset.code];
    c.classList.toggle('is-listed', on);
    const b = c.querySelector('[data-cfg]'); if (b) b.textContent = on ? 'Edit sets' : 'Choose shades and sets';
  });
  listeners.push(refreshCards);

  /* ---------- Configurator ---------- */
  const cfg = document.createElement('div');
  cfg.className = 'dlg'; cfg.id = 'cfg';
  cfg.innerHTML = `<div class="dlg__scrim" data-close></div>
    <div class="dlg__box" role="dialog" aria-modal="true" aria-labelledby="cfgName">
      <button class="dlg__close" type="button" data-close aria-label="Close">${I.close}</button>
      <div class="cfg__img"><img alt=""></div>
      <div class="cfg__body">
        <div><span class="qv__brand" data-c-brand></span><h2 class="qv__name" id="cfgName"></h2><p class="qv__price" style="font-size:15px;font-weight:600;color:#4A5F62" data-c-code></p></div>
        <div class="cfg__set"><b style="font-size:13px;letter-spacing:.1em;text-transform:uppercase">One set of this style</b><div class="sizes" data-c-sizes></div><p data-c-setnote></p></div>
        <fieldset class="fieldset"><legend>Shades <span>Choose how many sets of each</span></legend><div class="cfg__shades" data-c-shades></div></fieldset>
        <div class="cfg__sum"><div><span>Your selection</span><b data-c-sum>0 sets</b></div><button class="btn btn--teal" type="button" data-c-save>Add to order list ${I.arrow}</button></div>
      </div>
    </div>`;
  document.body.appendChild(cfg);
  let cur = null, draft = {}, lastFocus = null;
  const drawCfg = () => {
    const sets = Object.values(draft).reduce((a, n) => a + n, 0);
    cfg.querySelector('[data-c-sum]').textContent = sets ? `${plural(sets, 'set')} · ${sets * cur.size.pcs} pcs` : 'No sets yet';
    cfg.querySelectorAll('.cshade').forEach((r) => {
      const n = draft[r.dataset.shade] || 0;
      r.classList.toggle('is-on', n > 0);
      r.querySelector('output').textContent = n;
      r.querySelector('small').textContent = n ? `${n * cur.size.pcs} pieces` : 'Not added';
    });
    const had = !!list[cur.code];
    const btn = cfg.querySelector('[data-c-save]');
    btn.innerHTML = sets ? `${had ? 'Update order list' : 'Add to order list'} ${I.arrow}` : had ? 'Remove from list' : `Add to order list ${I.arrow}`;
    btn.disabled = !sets && !had; btn.style.opacity = btn.disabled ? .45 : 1;
  };
  const openCfg = (code) => {
    const p = byCode(code); if (!p) return;
    cur = p; draft = { ...(list[code] || {}) }; lastFocus = document.activeElement;
    if (!list[code]) draft[p.shades[0].n] = 1;
    cfg.querySelector('.cfg__img img').src = u(p.img, 1000);
    cfg.querySelector('.cfg__img img').alt = p.name;
    cfg.querySelector('[data-c-brand]').textContent = brands[p.b].name;
    cfg.querySelector('#cfgName').textContent = p.name;
    cfg.querySelector('[data-c-code]').textContent = `${p.code} · MRP ${inr(p.mrp)}`;
    cfg.querySelector('[data-c-sizes]').innerHTML = p.size.sizes.map((s, i) => `<span class="sz">${s}<em>×${p.size.ratio[i]}</em></span>`).join('');
    cfg.querySelector('[data-c-setnote]').textContent = `${p.size.pcs} pieces per set, every size in one shade. Sets are never split.`;
    cfg.querySelector('[data-c-shades]').innerHTML = p.shades.map((s) => `
      <div class="cshade" data-shade="${s.n}"><i style="--c:${s.h}"></i><div><b>${s.n}</b><small></small></div>
        <div class="qty"><button type="button" data-d="-1" aria-label="One set fewer of ${s.n}">−</button><output>0</output><button type="button" data-d="1" aria-label="One set more of ${s.n}">+</button></div></div>`).join('');
    drawCfg();
    cfg.classList.add('is-open'); document.documentElement.style.overflow = 'hidden';
    setTimeout(() => cfg.querySelector('[data-d="1"]').focus(), 60);
  };
  const closeCfg = () => { cfg.classList.remove('is-open'); document.documentElement.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus(); };
  cfg.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeCfg();
    const d = e.target.closest('[data-d]');
    if (d) { const s = d.closest('.cshade').dataset.shade; draft[s] = Math.max(0, Math.min(50, (draft[s] || 0) + +d.dataset.d)); if (!draft[s]) delete draft[s]; drawCfg(); }
    if (e.target.closest('[data-c-save]')) {
      const sets = Object.values(draft).reduce((a, n) => a + n, 0);
      if (sets) { list[cur.code] = draft; toast(`${cur.name}: ${plural(sets, 'set')} in your order list.`); }
      else { delete list[cur.code]; toast(`${cur.name} removed from your order list.`); }
      save(); closeCfg();
    }
  });
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-cfg]'); if (t) { e.preventDefault(); openCfg(t.dataset.cfg); } });

  /* ---------- Order list drawer ---------- */
  const side = document.createElement('div');
  side.className = 'side'; side.id = 'olist';
  side.innerHTML = `<div class="side__scrim" data-l-close></div>
    <aside class="side__panel" role="dialog" aria-modal="true" aria-labelledby="olTitle">
      <div class="side__head"><h2 id="olTitle">Order list <small data-l-n></small></h2><button class="tool" type="button" data-l-close aria-label="Close order list">${I.close}</button></div>
      <div class="side__body" data-l-body></div>
      <form class="side__foot" data-l-foot novalidate>
        <div class="olist__tot" data-l-tot></div>
        <div class="ofields">
          <div class="ofield"><label for="oName">Your name</label><input id="oName" name="name" autocomplete="name" required></div>
          <div class="ofield"><label for="oShop">Store or business</label><input id="oShop" name="shop" autocomplete="organization" required></div>
          <div class="ofield"><label for="oCity">City</label><input id="oCity" name="city" autocomplete="address-level2" required></div>
          <div class="ofield"><label for="oGst">GSTIN <span style="font-weight:500;color:#5C7377">(optional)</span></label><input id="oGst" name="gst"></div>
          <div class="ofield ofield--full"><label for="oNote">Anything else <span style="font-weight:500;color:#5C7377">(optional)</span></label><textarea id="oNote" name="note" placeholder="Delivery date, label tags, mixed cartons"></textarea></div>
        </div>
        <button class="btn btn--block" type="submit">${I.wa} Send request on WhatsApp</button>
        <p class="side__note">Our trade desk replies on WhatsApp with prices, stock and dispatch dates. Nothing is charged here.</p>
      </form>
    </aside>`;
  document.body.appendChild(side);
  const foot = side.querySelector('[data-l-foot]');
  ['name', 'shop', 'city', 'gst', 'note'].forEach((k) => { if (details[k]) foot.elements[k].value = details[k]; });
  foot.addEventListener('input', (e) => { details[e.target.name] = e.target.value; localStorage.setItem(DKEY, JSON.stringify(details)); e.target.removeAttribute('aria-invalid'); });

  const setList = (on) => { side.classList.toggle('is-open', on); document.documentElement.style.overflow = on ? 'hidden' : ''; if (on) side.querySelector('[data-l-close].tool').focus(); };
  side.addEventListener('click', (e) => {
    if (e.target.closest('[data-l-close]')) setList(false);
    const ed = e.target.closest('[data-edit]'); if (ed) { setList(false); openCfg(ed.dataset.edit); }
  });
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-list-open]');
    if (o && document.body.dataset.page === 'catalogue') { e.preventDefault(); setList(true); }
    else if (o && !totals().styles) { e.preventDefault(); location.href = 'catalogue.html'; }
    else if (o) { e.preventDefault(); setList(true); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (cfg.classList.contains('is-open')) closeCfg(); else if (side.classList.contains('is-open')) setList(false);
  });

  const message = () => {
    const t = totals();
    const lines = ['Hello NX trade desk, I would like to place a wholesale request.', ''];
    lines.push(`Name: ${details.name || ''}`, `Store: ${details.shop || ''}`, `City: ${details.city || ''}`);
    if (details.gst) lines.push(`GSTIN: ${details.gst}`);
    lines.push('');
    let n = 0;
    Object.entries(list).forEach(([code, sh]) => {
      const p = byCode(code); if (!p) return;
      n++;
      lines.push(`${n}. ${p.name} (${p.code}), ${brands[p.b].name}`);
      lines.push(`   One set: ${p.size.sizes.map((s, i) => `${s}×${p.size.ratio[i]}`).join(', ')} = ${p.size.pcs} pcs`);
      Object.entries(sh).forEach(([shade, sets]) => lines.push(`   - ${shade}: ${plural(sets, 'set')} (${sets * p.size.pcs} pcs)`));
    });
    lines.push('', `Total: ${plural(t.styles, 'style')}, ${plural(t.sets, 'set')}, ${t.pcs} pieces.`);
    if (details.note) lines.push(`Note: ${details.note}`);
    lines.push('', 'Please confirm trade prices, stock and dispatch.');
    return lines.join('\n');
  };
  foot.addEventListener('submit', (e) => {
    e.preventDefault();
    const missing = ['name', 'shop', 'city'].filter((k) => !foot.elements[k].value.trim());
    missing.forEach((k) => foot.elements[k].setAttribute('aria-invalid', 'true'));
    if (missing.length) { foot.elements[missing[0]].focus(); toast('Add your name, store and city so the trade desk knows who is asking.'); return; }
    window.open(`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
  });

  function render() {
    const t = totals();
    document.querySelectorAll('[data-list-count]').forEach((c) => { c.textContent = t.styles; c.classList.toggle('is-on', t.styles > 0); });
    side.querySelector('[data-l-n]').textContent = t.styles ? `(${plural(t.styles, 'style')})` : '';
    foot.hidden = !t.styles;
    side.querySelector('[data-l-tot]').innerHTML = `<div><b>${t.styles}</b><small>styles</small></div><div><b>${t.sets}</b><small>sets</small></div><div><b>${t.pcs}</b><small>pieces</small></div>`;
    side.querySelector('[data-l-body]').innerHTML = t.styles ? Object.entries(list).map(([code, sh]) => {
      const p = byCode(code); if (!p) return '';
      return `<div class="olist__group">
        <div class="olist__head"><img src="${u(p.img, 200)}" alt=""><div><b>${p.name}</b><small>${brands[p.b].name} · ${p.code} · ${p.size.pcs} pcs/set</small></div><button class="olist__edit" type="button" data-edit="${code}">Edit</button></div>
        ${Object.entries(sh).map(([s, n]) => { const c = p.shades.find((x) => x.n === s); return `<div class="olist__line"><span><i style="--c:${c ? c.h : '#999'}"></i>${s}</span><span>${plural(n, 'set')} · ${n * p.size.pcs} pcs</span></div>`; }).join('')}
      </div>`;
    }).join('') : `<div class="side__empty">${I.list}<p>Your order list is empty. Open a style, pick shades and add sets.</p><a class="btn btn--teal btn--sm" href="catalogue.html">Open the bulk catalogue</a></div>`;
  }
  render();

  window.NXTrade = { card, openCfg, setList, totals, onChange: (f) => listeners.push(f) };
})();
