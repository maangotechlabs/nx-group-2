/* The Group NX — company home page */
(() => {
  const { brands, u, logo } = window.NX;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (min-width: 861px)');

  /* ---------- Hero strips: each slide has its own three photos ---------- */
  const slideSets = [
    ['1552374196-1ab2a1c593e8', '1617137968427-85924c800a22', '1594938298603-c8148c4dae35'], // the house
    ['1591047139829-d91aecb6caea', '1588359348347-9bc6cbbb689e', '1473966968600-fa801b869a1a'], // new season
    ['1604176354204-9268737828e4', '1489987707025-afc232f7ea0f', '1553413077-190dd305871c'],   // wholesale
    ['1542272604-787c3835535d', '1624378439575-d8705ad7ae80', '1576995853123-5a10305d93c0'],   // denim
  ];
  const stacks = [...document.querySelectorAll('.strip__stack')];
  stacks.forEach((st, s) => {
    st.innerHTML = slideSets.map((set, i) => `<img src="${u(set[s], 700)}" alt="" ${i ? 'loading="lazy"' : 'class="is-on"'}>`).join('');
  });
  const hero = document.querySelector('.ghero');
  const bgIds = [
    '1441986300917-64674bd600d8', // the house: store interior
    '1567401893414-76b7b1e5a7a5', // new season: rail of shirts
    '1512436991641-6745cdb1723f', // wholesale: showroom rail
    '1506629082955-511b1aa562c8', // denim: close-up
  ];
  const bg = document.querySelector('.ghero__bg');
  bg.innerHTML = bgIds.map((id, i) => `<img src="${u(id, 2000)}" alt="" ${i ? 'loading="lazy"' : 'class="is-on"'}>`).join('');
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('is-ready'), 100));
  hero.addEventListener('slidechange', (e) => {
    const i = e.detail.index;
    [...bg.children].forEach((img, k) => img.classList.toggle('is-on', k === i));
    // stagger the three strips so the change ripples across the X
    stacks.forEach((st, s) => setTimeout(() => {
      [...st.children].forEach((img, k) => img.classList.toggle('is-on', k === i));
    }, reduce ? 0 : s * 140));
  });

  /* ---------- Endless brand marquee: two identical sets, the second hidden from screen readers ---------- */
  const cell = (b, i, hidden) => `<a class="bmarq__item" href="shop.html?brand=${i}"${hidden ? ' aria-hidden="true" tabindex="-1"' : ''}>
      <img src="${logo(b)}" alt="${hidden ? '' : b.name}"${b.tall ? ' class="tall"' : ''}><span>Shop ${b.name}</span></a>`;
  const set = (hidden) => brands.map((b, i) => cell(b, i, hidden)).join('');
  document.getElementById('brandMarquee').innerHTML = set(false) + set(true) + set(true) + set(true);

  /* ---------- Brand wall (last cell is a link to the store) ---------- */
  document.getElementById('brandWall').innerHTML = brands.map((b) => `
    <a class="wall__cell" href="shop.html?brand=${brands.indexOf(b)}">
      <img src="${u(b.img, 800)}" alt="" loading="lazy">
      <img class="wall__logo${b.tall ? ' tall' : ''}" src="${logo(b)}" alt="${b.name}">
      <span class="wall__name">${b.cat}</span>
    </a>`).join('') + `
    <a class="wall__cell wall__cell--cta" href="shop.html"><span>Shop every label</span><small>Open the store catalogue</small></a>`;

  /* ---------- Retail / wholesale split: draws in when reached, leans on hover ---------- */
  const split = document.querySelector('.split');
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) { split.classList.add('is-ready'); obs.disconnect(); }
  }, { threshold: 0.3 }).observe(split);
  split.querySelectorAll('.hero__panel').forEach((panel) => {
    const lean = () => { if (finePointer.matches) split.dataset.lean = panel.dataset.side; };
    panel.addEventListener('mouseenter', lean);
    panel.addEventListener('focusin', lean);
    panel.addEventListener('click', (e) => { if (!e.target.closest('a')) panel.querySelector('.btn').click(); });
  });
  split.addEventListener('mouseleave', () => delete split.dataset.lean);
})();
