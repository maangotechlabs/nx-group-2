/* The Group NX — header, drawer and footer behaviour shared by every page */
(() => {
  /* ---------- Header tightens on scroll ---------- */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('is-tight', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile drawer ---------- */
  const menuBtn = document.querySelector('.menu-btn');
  const drawer = document.getElementById('drawer');
  const toggleDrawer = (open) => {
    drawer.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => toggleDrawer(drawer.hidden));
  drawer.addEventListener('click', (e) => { if (e.target.closest('a')) toggleDrawer(false); });

  /* ---------- Footer wordmark: fit to width, rise in when reached ---------- */
  const word = document.querySelector('.footer__word');
  const fit = () => {
    word.style.fontSize = '100px';
    const avail = word.clientWidth - parseFloat(getComputedStyle(word).paddingLeft) * 2;
    const used = [...word.children].reduce((w, s) => w + s.getBoundingClientRect().width, 0);
    word.style.fontSize = Math.floor(100 * avail / used) + 'px';
  };
  document.fonts.ready.then(fit);
  window.addEventListener('resize', fit);
  [...word.children].forEach((s, i) => { s.style.transitionDelay = `${i * 45}ms, ${i * 45}ms, 0s`; });
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) { word.classList.add('is-in'); obs.disconnect(); }
  }, { threshold: 0.35 }).observe(word);
})();
