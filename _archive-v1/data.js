/* The Group NX — shared brand data (descriptors are placeholders until confirmed) */
window.NX = (() => {
  const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

  /* Brand portfolio. Descriptors are placeholders until the brand team confirms positioning. */
  const brands = [
    { name: 'Lee Morgan',     logo: 'Lee-Morgan.png',     line: 'Refine your image.',      cat: 'Formal shirting and trousers', img: '1507679799987-c73779587ccf' },
    { name: 'Jeff Collins',   logo: 'Jeff-Collins.png',   line: 'Cut close, worn easy.',   cat: 'Tailored menswear',           img: '1617137968427-85924c800a22' },
    { name: 'Elitov',         logo: 'elitov.png',         line: 'Style in every thread.',  cat: 'Smart casual',                img: '1617114919297-3c8ddb01f599' },
    { name: 'Country Morgan', logo: 'Country-morgan.png', line: 'The trendsetter.',        cat: 'Denim and streetwear',        img: '1520975954732-35dd22299614', tall: true },
    { name: 'Zacoor',         logo: 'zaqoor.png',         line: 'Made for the occasion.',  cat: 'Premium occasionwear',        img: '1519085360753-af0119f7cbe7' },
    { name: 'Graphcore',      logo: 'Graphcore.png',      line: 'Print loud.',             cat: 'Graphic tees',                img: '1622519407650-3df9883f76a5', tall: true },
    { name: 'NX Oryx',        logo: 'Oryx.png',           line: 'Built to move.',          cat: 'Active and outdoor',          img: '1529139574466-a303027c1d8b', tall: true },
  ];
  const logo = (b) => `assets/logos/${b.logo}`;

  /* WhatsApp trade desk.
     number: the trade desk's WhatsApp number in international format, digits only (e.g. 91XXXXXXXXXX).
     Left empty for the prototype: WhatsApp then opens with the message ready and asks which chat to send it to. */
  const whatsapp = { number: '', desk: 'The Group NX trade desk' };

  /* Wholesale is sold only in complete size sets: one set = every size in the run, in a fixed ratio.
     Buyers choose colour shades and how many sets of each shade. (Placeholder data for the prototype.) */
  const sets = {
    top:      { label: 'S to XXL', sizes: ['S', 'M', 'L', 'XL', 'XXL'], ratio: [1, 2, 2, 2, 1] },
    tee:      { label: 'S to XXL', sizes: ['S', 'M', 'L', 'XL', 'XXL'], ratio: [2, 3, 3, 2, 2] },
    waist:    { label: '28 to 36', sizes: ['28', '30', '32', '34', '36'], ratio: [1, 2, 2, 2, 1] },
    tailored: { label: '38 to 44', sizes: ['38', '40', '42', '44'], ratio: [1, 2, 2, 1] },
  };
  Object.values(sets).forEach((st) => { st.pcs = st.ratio.reduce((a, n) => a + n, 0); });

  const C = {
    white: { n: 'White', h: '#F4F3EE' }, sky: { n: 'Sky blue', h: '#A9C4DE' }, navy: { n: 'Navy', h: '#24324A' },
    pink: { n: 'Pale pink', h: '#E9C9C6' }, ivory: { n: 'Ivory', h: '#EFE8D8' }, wine: { n: 'Wine', h: '#5C1F2C' },
    black: { n: 'Black', h: '#151515' }, charcoal: { n: 'Charcoal', h: '#3A3D40' }, powder: { n: 'Powder blue', h: '#BFD3EA' },
    lilac: { n: 'Lilac', h: '#CFC6E3' }, ecru: { n: 'Ecru', h: '#E8E0CF' }, mocha: { n: 'Mocha', h: '#6B4E3D' },
    khaki: { n: 'Khaki', h: '#B8A27A' }, stone: { n: 'Stone', h: '#CFC6B4' }, olive: { n: 'Olive', h: '#5E6340' },
    rust: { n: 'Rust', h: '#A55A3A' }, mid: { n: 'Mid blue', h: '#4C6E91' }, indigo: { n: 'Dark indigo', h: '#1E2C45' },
    light: { n: 'Light wash', h: '#8FA9C4' }, raw: { n: 'Raw black', h: '#1A1C20' }, rinse: { n: 'Rinse', h: '#2A3550' },
    oat: { n: 'Oatmeal', h: '#D9CFBF' }, grey: { n: 'Grey melange', h: '#9A9DA0' }, teal: { n: 'Teal', h: '#1F6E6E' },
    check: { n: 'Blue check', h: '#3D5A80' }, ochk: { n: 'Olive check', h: '#5B5A3A' }, nchk: { n: 'Navy check', h: '#2C3550' },
  };
  const shades = (...k) => k.map((x) => C[x]);

  const catalogue = [
    { code: 'LM-SH-101', b: 0, cat: 'Shirts',   name: 'Oxford slim shirt',         mrp: 1899, img: '1598033129183-c4f50c736f10', set: 'top',      shades: shades('white', 'sky', 'navy', 'pink') },
    { code: 'LM-SH-114', b: 0, cat: 'Shirts',   name: 'Dobby formal shirt',        mrp: 2099, img: '1602810318383-e386cc2a3ccf', set: 'top',      shades: shades('navy', 'ivory', 'wine') },
    { code: 'LM-TR-130', b: 0, cat: 'Trousers', name: 'Slim formal trousers',      mrp: 2299, img: '1584865288642-42078afe6942', set: 'waist',    shades: shades('black', 'charcoal', 'navy') },
    { code: 'JC-SH-205', b: 1, cat: 'Shirts',   name: 'Easy-iron poplin shirt',    mrp: 1999, img: '1588359348347-9bc6cbbb689e', set: 'top',      shades: shades('powder', 'white', 'lilac') },
    { code: 'JC-BZ-210', b: 1, cat: 'Jackets',  name: 'Tailored travel blazer',    mrp: 6499, img: '1593030761757-71fae45fa0e7', set: 'tailored', shades: shades('navy', 'charcoal') },
    { code: 'JC-ST-220', b: 1, cat: 'Jackets',  name: 'Windowpane two-piece suit', mrp: 9999, img: '1594938298603-c8148c4dae35', set: 'tailored', shades: shades('check') },
    { code: 'EL-KN-301', b: 2, cat: 'Knitwear', name: 'Brushed knit polo',         mrp: 1999, img: '1434389677669-e08b4cac3105', set: 'top',      shades: shades('ecru', 'mocha') },
    { code: 'EL-CH-310', b: 2, cat: 'Trousers', name: 'Stretch chinos',            mrp: 2199, img: '1473966968600-fa801b869a1a', set: 'waist',    shades: shades('khaki', 'stone', 'olive', 'navy') },
    { code: 'EL-JK-320', b: 2, cat: 'Jackets',  name: 'Satin bomber jacket',       mrp: 3299, img: '1591047139829-d91aecb6caea', set: 'top',      shades: shades('rust', 'black', 'olive') },
    { code: 'CM-DN-401', b: 3, cat: 'Denim',    name: 'Washed straight jeans',     mrp: 2199, img: '1542272604-787c3835535d',    set: 'waist',    shades: shades('mid', 'indigo') },
    { code: 'CM-DN-415', b: 3, cat: 'Denim',    name: 'Raw slim jeans',            mrp: 2399, img: '1624378439575-d8705ad7ae80', set: 'waist',    shades: shades('raw', 'rinse') },
    { code: 'CM-DN-430', b: 3, cat: 'Denim',    name: 'Everyday regular jeans',    mrp: 1999, img: '1604176354204-9268737828e4', set: 'waist',    shades: shades('light', 'mid', 'indigo') },
    { code: 'CM-SH-440', b: 3, cat: 'Shirts',   name: 'Twill check overshirt',     mrp: 2299, img: '1607345366928-199ea26cfe3e', set: 'top',      shades: shades('ochk', 'nchk') },
    { code: 'EL-SW-330', b: 2, cat: 'Knitwear', name: 'Heavyweight crew sweatshirt', mrp: 1699, img: '1620799140408-edc6dcb6d633', set: 'top',    shades: shades('white', 'oat', 'charcoal') },
    { code: 'ZC-TS-610', b: 4, cat: 'T-shirts', name: 'Supima crew tee',           mrp: 999,  img: '1521572163474-6864f9cf17ab', set: 'tee',      shades: shades('white', 'black', 'grey', 'navy') },
    { code: 'ZC-TS-601', b: 4, cat: 'T-shirts', name: 'Heavyweight knit tee',      mrp: 1499, img: '1622519407650-3df9883f76a5', set: 'tee',      shades: shades('black', 'stone') },
    { code: 'GC-TS-701', b: 5, cat: 'T-shirts', name: 'Relaxed graphic tee',       mrp: 799,  img: '1618354691373-d851c5c3a990', set: 'tee',      shades: shades('black', 'ivory') },
    { code: 'GC-TS-708', b: 5, cat: 'T-shirts', name: 'Bone print tee',            mrp: 849,  img: '1503341504253-dff4815485f1', set: 'tee',      shades: shades('black') },
    { code: 'OR-JS-801', b: 6, cat: 'Activewear', name: 'Utility jumpsuit',        mrp: 2799, img: '1495385794356-15371f348c31', set: 'top',      shades: shades('teal', 'olive') },
  ];
  catalogue.forEach((p) => { p.size = sets[p.set]; });

  /* Retail store: the same styles, sold by the piece. Placeholder "new in" flags and trend edits. */
  const newIn = ['LM-SH-101', 'EL-JK-320', 'CM-DN-415', 'GC-TS-708', 'JC-SH-205', 'EL-CH-310', 'ZC-TS-610', 'OR-JS-801'];
  catalogue.forEach((p, i) => { p.isNew = newIn.includes(p.code); p.order = newIn.includes(p.code) ? newIn.indexOf(p.code) : 100 + i; });

  const trends = [
    { key: 'denim',     name: 'The washed denim edit', line: 'Light to dark washes, straight and relaxed cuts.', img: '1604176354204-9268737828e4', codes: ['CM-DN-401', 'CM-DN-415', 'CM-DN-430', 'CM-SH-440'] },
    { key: 'tailoring', name: 'Soft tailoring',        line: 'Blazers and trousers that work without a tie.',    img: '1594938298603-c8148c4dae35', codes: ['JC-BZ-210', 'JC-ST-220', 'LM-TR-130', 'EL-CH-310', 'LM-SH-114'] },
    { key: 'graphic',   name: 'Statement graphics',    line: 'Heavy cotton tees with prints that do the talking.', img: '1618354691373-d851c5c3a990', codes: ['GC-TS-701', 'GC-TS-708', 'ZC-TS-601', 'ZC-TS-610'] },
    { key: 'earth',     name: 'Earth tones',           line: 'Rust, olive, khaki and mocha for the cooler months.', img: '1591047139829-d91aecb6caea', codes: ['EL-JK-320', 'EL-KN-301', 'EL-CH-310', 'CM-SH-440', 'OR-JS-801'] },
  ];

  return { brands, u, logo, whatsapp, catalogue, sets, trends };
})();
