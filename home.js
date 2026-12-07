/* NX — index page behaviour */
(() => {
  const { brands, logo } = window.NX;
  const { I, reduce, toast } = window.NXSite;

  /* Hero: split the title into letters, then play the entrance once the showroom image is ready */
  const hero = document.querySelector('.hero');
  let n = 0;
  hero.querySelectorAll('[data-split]').forEach((w) => {
    w.innerHTML = [...w.textContent].map((c) => `<i style="--i:${n++}">${c}</i>`).join('');
  });
  const bg = hero.querySelector('.hero__bg img');
  const ready = () => requestAnimationFrame(() => hero.classList.add('is-ready'));
  if (bg.complete) ready(); else { bg.addEventListener('load', ready, { once: true }); setTimeout(ready, 1200); }

  /* Hero: the counters lean toward the pointer */
  if (!reduce && window.matchMedia('(hover: hover) and (min-width: 861px)').matches) {
    hero.querySelectorAll('.stand').forEach((st) => {
      const c = st.querySelector('.counter');
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        st.style.setProperty('--py', `${(x * 4).toFixed(2)}deg`); st.style.setProperty('--px', `${(-y * 3).toFixed(2)}deg`);
        c.style.setProperty('--gx', `${((x + .5) * 100).toFixed(1)}%`); c.style.setProperty('--gy', `${((y + .5) * 100).toFixed(1)}%`);
      });
      c.addEventListener('pointerleave', () => { ['--py', '--px'].forEach((v) => st.style.removeProperty(v)); ['--gx', '--gy'].forEach((v) => c.style.removeProperty(v)); });
    });
  }

  /* Labels accordion */
  const wrap = document.querySelector('[data-labels]');
  const tall = ['Country Morgan', 'Graphcore', 'NX Oryx'];
  wrap.innerHTML = brands.map((b, i) => `
    <article class="label${i === 0 ? ' is-open' : ''}" data-i="${i}">
      <div class="label__img"><img src="${window.NX.u(b.img, 1000)}" alt="" loading="lazy"></div>
      <span class="label__tab" aria-hidden="true">${b.name}</span>
      <button class="label__btn" type="button" aria-label="Open ${b.name}" aria-expanded="${i === 0}"></button>
      <div class="label__body">
        <span class="label__logo"><img class="${tall.includes(b.name) ? '' : 'is-wide'}" src="${logo(b)}" alt="${b.name}"></span>
        <span class="label__cat">${b.cat}</span>
        <p class="label__line">${b.line}</p>
        <div class="label__links">
          <a class="btn btn--sm" href="shop.html?brand=${i}">Shop ${b.name} ${I.arrow}</a>
          <a class="btn btn--sm btn--ghost" href="catalogue.html?brand=${i}">Stock it</a>
        </div>
      </div>
    </article>`).join('');
  const items = [...wrap.children];
  const open = (el) => items.forEach((x) => { const on = x === el; x.classList.toggle('is-open', on); x.querySelector('.label__btn').setAttribute('aria-expanded', on); });
  items.forEach((el) => {
    el.querySelector('.label__btn').addEventListener('click', () => open(el));
    if (window.matchMedia('(hover: hover) and (min-width: 1101px)').matches) el.addEventListener('mouseenter', () => open(el));
  });

  /* Parallax on large photos */
  const px = [...document.querySelectorAll('[data-parallax]')];
  if (!reduce && px.length) {
    const tick = () => {
      px.forEach((img) => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        img.style.transform = `translateY(${(-8 + p * 10).toFixed(2)}%)`;
      });
    };
    tick(); window.addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true });
  }

  document.querySelectorAll('[data-soon]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); toast(a.dataset.soon); }));
})();
