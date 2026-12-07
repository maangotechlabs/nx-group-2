/* The Group NX — wholesale home */
(() => {
  const { brands, u, logo, catalogue, sets } = window.NX;
  const { plural, card } = window.NXOrder;

  /* Hero load (same behaviour as the retail hero) */
  const hero = document.getElementById('hero');
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('is-ready'), 120));

  /* Size-set table */
  const types = [
    ['Shirts, knits and jackets', sets.top],
    ['T-shirts', sets.tee],
    ['Trousers and denim', sets.waist],
    ['Blazers and suits', sets.tailored],
  ];
  document.getElementById('setTable').innerHTML = types.map(([name, s]) =>
    `<tr><th scope="row">${name}</th><td>${s.label}</td><td>${s.ratio.join('-')}</td><td>${s.pcs} pcs</td></tr>`).join('');

  /* Worked example: one set of the Oxford shirt */
  const ex = sets.top;
  document.getElementById('exSizes').innerHTML = ex.sizes.map((sz, i) =>
    `<span class="size"><b>${sz}</b><small>${plural(ex.ratio[i], 'pc')}</small></span>`).join('');

  /* Brand lines */
  document.getElementById('lineGrid').innerHTML = brands.map((b, bi) => {
    const styles = catalogue.filter((p) => p.b === bi);
    const shades = new Set(styles.flatMap((p) => p.shades.map((s) => s.n))).size;
    return `
    <article class="line">
      <img src="${u(b.img, 1200)}" alt="" loading="lazy">
      <div class="line__body">
        <span class="line__chip">${b.cat}</span>
        <img class="line__logo${b.tall ? ' tall' : ''}" src="${logo(b)}" alt="${b.name}">
        <p>${b.line} Packed in complete size sets for retail floors.</p>
        <div class="line__specs"><span><b>${plural(styles.length, 'style')}</b>in the catalogue</span><span><b>${plural(shades, 'shade')}</b>to choose from</span></div>
        <a class="btn btn--light" href="catalogue.html?brand=${bi}">View ${b.name} in the catalogue</a>
      </div>
    </article>`;
  }).join('');

  /* Featured styles: one from each of four different brands */
  const picks = ['LM-SH-101', 'EL-CH-310', 'CM-DN-401', 'ZC-TS-610'];
  document.getElementById('featuredGrid').innerHTML = picks.map((c) => card(catalogue.find((p) => p.code === c), 'link')).join('');
})();
