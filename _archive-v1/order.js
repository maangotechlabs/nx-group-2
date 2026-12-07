/* The Group NX — wholesale order list (kept in this browser) + shared product card */
(() => {
  const { brands, u, logo, catalogue } = window.NX;
  const KEY = 'nx-bulk-list';
  const bySku = Object.fromEntries(catalogue.map((p) => [p.code, p]));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plural = (n, w) => `${n.toLocaleString('en-IN')} ${w}${n === 1 ? '' : 's'}`;

  let list;
  try { list = (JSON.parse(localStorage.getItem(KEY)) || []).filter((l) => bySku[l.code] && l.sets > 0); } catch { list = []; }
  const listeners = [];
  const commit = () => {
    localStorage.setItem(KEY, JSON.stringify(list));
    document.querySelectorAll('[data-count]').forEach((el) => { el.textContent = styles(); });
    listeners.forEach((fn) => fn());
  };
  const styles = () => new Set(list.map((l) => l.code)).size;
  const totals = () => list.reduce((t, l) => { t.sets += l.sets; t.pcs += l.sets * bySku[l.code].size.pcs; return t; }, { styles: styles(), sets: 0, pcs: 0 });
  const summary = () => {
    const t = totals();
    return t.styles ? `${plural(t.styles, 'style')}, ${plural(t.sets, 'set')}, ${plural(t.pcs, 'piece')}` : 'No styles added yet';
  };

  /* Replace every shade line for one style with the given { shadeName: sets } map */
  const setStyle = (code, shadeSets) => {
    list = list.filter((l) => l.code !== code);
    bySku[code].shades.forEach((s) => { const n = shadeSets[s.n] || 0; if (n > 0) list.push({ code, shade: s.n, sets: n }); });
    commit();
  };
  const update = (code, shade, sets) => {
    const l = list.find((x) => x.code === code && x.shade === shade);
    if (!l) return;
    if (sets <= 0) list = list.filter((x) => x !== l); else l.sets = Math.min(999, sets);
    commit();
  };
  const forStyle = (code) => Object.fromEntries(list.filter((l) => l.code === code).map((l) => [l.shade, l.sets]));
  const clear = () => { list = []; commit(); };

  /* Product card. linkTo: 'cfg' opens the configurator on this page; otherwise links to the catalogue. */
  const card = (p, linkTo) => {
    const b = brands[p.b];
    const open = linkTo === 'cfg'
      ? (inner, cls) => `<button type="button" class="${cls}" data-cfg="${p.code}">${inner}</button>`
      : (inner, cls) => `<a class="${cls}" href="catalogue.html?style=${p.code}">${inner}</a>`;
    return `
    <article class="pcard" data-code="${p.code}" data-b="${p.b}" data-cat="${p.cat}">
      ${open(`<img src="${u(p.img, 640)}" alt="${esc(p.name)} by ${b.name}" loading="lazy"><span class="pcard__in"></span>`, 'pcard__img')}
      <div class="pcard__body">
        <img class="pcard__brand${b.tall ? ' tall' : ''}" src="${logo(b)}" alt="${b.name}">
        <h3 class="pcard__name">${esc(p.name)}</h3>
        <p class="pcard__meta">${p.code} <span aria-hidden="true">/</span> ${p.cat}</p>
        <p class="pcard__set">Size set ${p.size.label}, ${p.size.pcs} pcs</p>
        <div class="pcard__shades" aria-label="${plural(p.shades.length, 'shade')}: ${p.shades.map((s) => s.n).join(', ')}">
          ${p.shades.map((s) => `<i style="background:${s.h}" title="${s.n}"></i>`).join('')}
          <span>${plural(p.shades.length, 'shade')}</span>
        </div>
        <div class="pcard__foot">
          <span>MRP ₹${p.mrp.toLocaleString('en-IN')}</span>
          ${open('Choose shades and sets', 'pcard__btn')}
        </div>
      </div>
    </article>`;
  };

  window.NXOrder = {
    get list() { return list; }, bySku, esc, plural, totals, summary, setStyle, update, forStyle, clear, card,
    onChange: (fn) => listeners.push(fn),
  };
  document.querySelectorAll('[data-count]').forEach((el) => { el.textContent = styles(); });
})();
