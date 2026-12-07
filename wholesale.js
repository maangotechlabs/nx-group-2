/* NX — wholesale home */
(() => {
  const { u, brands, logo, sets, catalogue, whatsapp, plural } = window.NX;
  const { I, watch } = window.NXSite;
  const { card } = window.NXTrade;
  const tall = ['Country Morgan', 'Graphcore', 'NX Oryx'];

  /* Size set table, straight from the data */
  const names = { top: 'Shirts and tops', tee: 'T-shirts', women: 'Women', waist: 'Jeans and trousers', tailored: 'Tailoring' };
  document.querySelector('[data-sets]').innerHTML = Object.entries(sets).map(([k, s], i) => `
    <div class="srow rv" style="--d:${i}">
      <div><h3>${names[k]}</h3><small>${s.label}</small></div>
      <div class="sizes">${s.sizes.map((z, j) => `<span class="sz">${z}<em>×${s.ratio[j]}</em></span>`).join('')}</div>
      <div class="srow__pcs">${s.pcs}<small> pcs</small></div>
    </div>`).join('');

  /* Label tiles */
  document.querySelector('[data-ltiles]').innerHTML = brands.map((b, i) => {
    const n = catalogue.filter((p) => p.b === i).length;
    return `<a class="ltile rv" style="--d:${i % 4}" href="catalogue.html?brand=${i}">
      <img class="bg" src="${u(b.img, 700)}" alt="" loading="lazy">
      <img class="lg${tall.includes(b.name) ? '' : ' is-wide'}" src="${logo(b)}" alt="${b.name}">
      <div class="ltile__f"><div><small>${b.cat}</small><b>${plural(n, 'style')} in sets</b></div>${I.arrow}</div></a>`;
  }).join('') + `<a class="ltile ltile--cta rv" style="--d:3" href="catalogue.html"><h3>Browse every label together</h3><div class="ltile__f"><div><b style="color:var(--teal-dark)">The bulk catalogue</b></div>${I.arrow}</div></a>`;

  /* Featured styles */
  const picks = ['LM-SH-101', 'CM-DN-401', 'ZC-TS-610', 'EL-CH-310', 'GC-TS-701', 'ZC-DR-625', 'JC-SH-205', 'OR-JG-810'];
  document.querySelector('[data-featured]').innerHTML = picks.map((c) => card(catalogue.find((p) => p.code === c))).join('');
  document.querySelectorAll('[data-rail-nav]').forEach((nav) => {
    const r = document.getElementById(nav.dataset.railNav);
    nav.addEventListener('click', (e) => { const b = e.target.closest('[data-dir]'); if (b) r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .8, behavior: 'smooth' }); });
  });

  /* Steps line draws when the row comes into view */
  const steps = document.querySelector('[data-steps]');
  new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { steps.classList.add('is-in'); o.disconnect(); } }), { threshold: .4 }).observe(steps);

  /* A plain hello to the trade desk */
  document.querySelector('[data-hello]').addEventListener('click', (e) => {
    e.preventDefault();
    const msg = 'Hello NX trade desk, I run a store and would like to know more about stocking your labels.';
    window.open(`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
  watch();
})();
