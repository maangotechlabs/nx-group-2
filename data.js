/* NX — Always Further · shared prototype data.
   Everything here is placeholder content for layout: names, prices, ratios and photos get replaced later. */
window.NX = (() => {
  const u = (id, w = 1200, h) => `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}` : ''}&q=80&auto=format&fit=crop`;

  const brands = [
    { key: 'lee-morgan',     name: 'Lee Morgan',     logo: 'Lee-Morgan.png',     line: 'Refine your image.',     cat: 'Formal shirting and trousers', img: '1507679799987-c73779587ccf' },
    { key: 'jeff-collins',   name: 'Jeff Collins',   logo: 'Jeff-Collins.png',   line: 'Cut close, worn easy.',  cat: 'Tailoring and outerwear',      img: '1617137968427-85924c800a22' },
    { key: 'elitov',         name: 'Elitov',         logo: 'elitov.png',         line: 'Style in every thread.', cat: 'Smart casual',                 img: '1434389677669-e08b4cac3105' },
    { key: 'country-morgan', name: 'Country Morgan', logo: 'Country-morgan.png', line: 'The trendsetter.',       cat: 'Denim and streetwear',         img: '1542272604-787c3835535d' },
    { key: 'zacoor',         name: 'Zacoor',         logo: 'zaqoor.png',         line: 'Made for the occasion.', cat: 'Occasion and essentials',      img: '1515372039744-b8f02a3ae446' },
    { key: 'graphcore',      name: 'Graphcore',      logo: 'Graphcore.png',      line: 'Print loud.',            cat: 'Graphic tees',                 img: '1503341504253-dff4815485f1' },
    { key: 'oryx',           name: 'NX Oryx',        logo: 'Oryx.png',           line: 'Built to move.',         cat: 'Active and outdoor',           img: '1529139574466-a303027c1d8b' },
  ];
  const logo = (b) => `assets/logos/${b.logo}`;

  /* WhatsApp trade desk: international format, digits only (e.g. 91XXXXXXXXXX).
     Empty for the prototype, so WhatsApp opens with the request ready and asks which chat to use. */
  const whatsapp = { number: '' };

  /* Wholesale sells complete size sets only: every size in the run, in a fixed ratio. */
  const sets = {
    top:      { label: 'S to XXL', sizes: ['S', 'M', 'L', 'XL', 'XXL'], ratio: [1, 2, 2, 2, 1] },
    tee:      { label: 'S to XXL', sizes: ['S', 'M', 'L', 'XL', 'XXL'], ratio: [2, 3, 3, 2, 2] },
    women:    { label: 'XS to XL', sizes: ['XS', 'S', 'M', 'L', 'XL'],  ratio: [1, 2, 2, 2, 1] },
    waist:    { label: '28 to 36', sizes: ['28', '30', '32', '34', '36'], ratio: [1, 2, 2, 2, 1] },
    tailored: { label: '38 to 44', sizes: ['38', '40', '42', '44'], ratio: [1, 2, 2, 1] },
  };
  Object.values(sets).forEach((s) => { s.pcs = s.ratio.reduce((a, n) => a + n, 0); });

  const C = {
    white: ['White', '#F4F3EE'], sky: ['Sky blue', '#A9C4DE'], navy: ['Navy', '#24324A'], pink: ['Pale pink', '#E9C9C6'],
    ivory: ['Ivory', '#EFE8D8'], wine: ['Wine', '#5C1F2C'], black: ['Black', '#151515'], charcoal: ['Charcoal', '#3A3D40'],
    powder: ['Powder blue', '#BFD3EA'], lilac: ['Lilac', '#CFC6E3'], ecru: ['Ecru', '#E8E0CF'], mocha: ['Mocha', '#6B4E3D'],
    khaki: ['Khaki', '#B8A27A'], stone: ['Stone', '#CFC6B4'], olive: ['Olive', '#5E6340'], rust: ['Rust', '#A55A3A'],
    mid: ['Mid blue', '#4C6E91'], indigo: ['Dark indigo', '#1E2C45'], light: ['Light wash', '#8FA9C4'], raw: ['Raw black', '#1A1C20'],
    rinse: ['Rinse', '#2A3550'], oat: ['Oatmeal', '#D9CFBF'], grey: ['Grey melange', '#9A9DA0'], teal: ['Teal', '#1F6E6E'],
    check: ['Blue check', '#3D5A80'], ochk: ['Olive check', '#5B5A3A'], nchk: ['Navy check', '#2C3550'], blush: ['Blush', '#EBC3C3'],
    floral: ['Cream floral', '#EADFCB'], stripe: ['Black stripe', '#2B2B2B'], forest: ['Forest', '#1E4A3A'], tartan: ['Green tartan', '#2F4A3E'],
  };
  const sh = (...k) => k.map((x) => ({ n: C[x][0], h: C[x][1] }));

  const catalogue = [
    { code: 'LM-SH-101', b: 0, g: 'men',   cat: 'Shirts',     name: 'Oxford slim shirt',           mrp: 1899, img: '1598033129183-c4f50c736f10', set: 'top',      shades: sh('white', 'sky', 'navy', 'pink') },
    { code: 'LM-SH-114', b: 0, g: 'men',   cat: 'Shirts',     name: 'Dobby formal shirt',          mrp: 2099, img: '1602810318383-e386cc2a3ccf', set: 'top',      shades: sh('navy', 'ivory', 'wine') },
    { code: 'LM-TR-130', b: 0, g: 'men',   cat: 'Trousers',   name: 'Slim formal trousers',        mrp: 2299, img: '1584865288642-42078afe6942', set: 'waist',    shades: sh('black', 'charcoal', 'navy') },
    { code: 'JC-SH-205', b: 1, g: 'men',   cat: 'Shirts',     name: 'Easy-iron poplin shirt',      mrp: 1999, img: '1588359348347-9bc6cbbb689e', set: 'top',      shades: sh('powder', 'white', 'lilac') },
    { code: 'JC-BZ-210', b: 1, g: 'men',   cat: 'Jackets',    name: 'Tailored travel blazer',      mrp: 6499, img: '1593030761757-71fae45fa0e7', set: 'tailored', shades: sh('navy', 'charcoal') },
    { code: 'JC-ST-220', b: 1, g: 'men',   cat: 'Jackets',    name: 'Windowpane two-piece suit',   mrp: 9999, img: '1594938298603-c8148c4dae35', set: 'tailored', shades: sh('check') },
    { code: 'JC-CT-240', b: 1, g: 'women', cat: 'Jackets',    name: 'Long check wool coat',        mrp: 7499, img: '1485968579580-b6d095142e6e', set: 'women',    shades: sh('tartan', 'navy') },
    { code: 'EL-KN-301', b: 2, g: 'men',   cat: 'Knitwear',   name: 'Brushed knit polo',           mrp: 1999, img: '1434389677669-e08b4cac3105', set: 'top',      shades: sh('ecru', 'mocha') },
    { code: 'EL-CH-310', b: 2, g: 'men',   cat: 'Trousers',   name: 'Stretch chinos',              mrp: 2199, img: '1473966968600-fa801b869a1a', set: 'waist',    shades: sh('khaki', 'stone', 'olive', 'navy') },
    { code: 'EL-JK-320', b: 2, g: 'men',   cat: 'Jackets',    name: 'Satin bomber jacket',         mrp: 3299, img: '1591047139829-d91aecb6caea', set: 'top',      shades: sh('rust', 'black', 'olive') },
    { code: 'EL-SW-330', b: 2, g: 'men',   cat: 'Knitwear',   name: 'Heavyweight crew sweatshirt', mrp: 1699, img: '1620799140408-edc6dcb6d633', set: 'top',      shades: sh('white', 'oat', 'charcoal') },
    { code: 'EL-TR-340', b: 2, g: 'women', cat: 'Trousers',   name: 'Wide-leg stripe trousers',    mrp: 2499, img: '1509631179647-0177331693ae', set: 'women',    shades: sh('stripe', 'black') },
    { code: 'EL-SK-350', b: 2, g: 'women', cat: 'Dresses',    name: 'Pleated tennis skirt',        mrp: 1799, img: '1582142306909-195724d33ffc', set: 'women',    shades: sh('white', 'navy') },
    { code: 'CM-DN-401', b: 3, g: 'men',   cat: 'Denim',      name: 'Washed straight jeans',       mrp: 2199, img: '1542272604-787c3835535d',    set: 'waist',    shades: sh('mid', 'indigo') },
    { code: 'CM-DN-415', b: 3, g: 'men',   cat: 'Denim',      name: 'Raw slim jeans',              mrp: 2399, img: '1624378439575-d8705ad7ae80', set: 'waist',    shades: sh('raw', 'rinse') },
    { code: 'CM-DN-430', b: 3, g: 'men',   cat: 'Denim',      name: 'Everyday regular jeans',      mrp: 1999, img: '1604176354204-9268737828e4', set: 'waist',    shades: sh('light', 'mid', 'indigo') },
    { code: 'CM-SH-440', b: 3, g: 'men',   cat: 'Shirts',     name: 'Twill check overshirt',       mrp: 2299, img: '1607345366928-199ea26cfe3e', set: 'top',      shades: sh('ochk', 'nchk') },
    { code: 'CM-DN-450', b: 3, g: 'women', cat: 'Denim',      name: 'Distressed boyfriend jeans',  mrp: 2299, img: '1541099649105-f69ad21f3246', set: 'women',    shades: sh('mid', 'light') },
    { code: 'ZC-TS-610', b: 4, g: 'men',   cat: 'T-shirts',   name: 'Supima crew tee',             mrp: 999,  img: '1521572163474-6864f9cf17ab', set: 'tee',      shades: sh('white', 'black', 'grey', 'navy') },
    { code: 'ZC-TS-601', b: 4, g: 'men',   cat: 'T-shirts',   name: 'Heavyweight knit tee',        mrp: 1499, img: '1622519407650-3df9883f76a5', set: 'tee',      shades: sh('black', 'stone') },
    { code: 'ZC-DR-620', b: 4, g: 'women', cat: 'Dresses',    name: 'Off-shoulder ruffle dress',   mrp: 3499, img: '1515372039744-b8f02a3ae446', set: 'women',    shades: sh('white', 'blush') },
    { code: 'ZC-DR-625', b: 4, g: 'women', cat: 'Dresses',    name: 'Floral wrap midi dress',      mrp: 3299, img: '1496747611176-843222e1e57c', set: 'women',    shades: sh('floral') },
    { code: 'ZC-TP-630', b: 4, g: 'women', cat: 'Tops',       name: 'Puff-sleeve blouse',          mrp: 2199, img: '1581044777550-4cfa60707c03', set: 'women',    shades: sh('blush', 'white') },
    { code: 'GC-TS-701', b: 5, g: 'men',   cat: 'T-shirts',   name: 'Relaxed graphic tee',         mrp: 799,  img: '1618354691373-d851c5c3a990', set: 'tee',      shades: sh('black', 'ivory') },
    { code: 'GC-TS-708', b: 5, g: 'men',   cat: 'T-shirts',   name: 'Bone print tee',              mrp: 849,  img: '1503341504253-dff4815485f1', set: 'tee',      shades: sh('black') },
    { code: 'GC-TS-715', b: 5, g: 'women', cat: 'Tops',       name: 'Hand-sign cropped tee',       mrp: 899,  img: '1503342217505-b0a15ec3261c', set: 'women',    shades: sh('black', 'white') },
    { code: 'OR-JS-801', b: 6, g: 'women', cat: 'Activewear', name: 'Utility jumpsuit',            mrp: 2799, img: '1495385794356-15371f348c31', set: 'women',    shades: sh('teal', 'olive') },
    { code: 'OR-JG-810', b: 6, g: 'women', cat: 'Activewear', name: 'Cuffed travel joggers',       mrp: 1899, img: '1594633312681-425c7b97ccd1', set: 'women',    shades: sh('blush', 'forest', 'black') },
  ];
  const newIn = ['EL-JK-320', 'ZC-DR-625', 'CM-DN-415', 'JC-CT-240', 'GC-TS-708', 'LM-SH-101', 'EL-TR-340', 'OR-JS-801', 'JC-SH-205', 'ZC-TS-610'];
  catalogue.forEach((p, i) => {
    p.size = sets[p.set];
    p.isNew = newIn.includes(p.code);
    p.order = p.isNew ? newIn.indexOf(p.code) : 100 + i;
  });
  const cats = [...new Set(catalogue.map((p) => p.cat))];

  const trends = [
    { key: 'denim',     name: 'Washed denim',     line: 'Light to raw, straight to boyfriend.',            img: '1604176354204-9268737828e4', codes: ['CM-DN-401', 'CM-DN-415', 'CM-DN-430', 'CM-DN-450', 'CM-SH-440'] },
    { key: 'tailoring', name: 'Soft tailoring',   line: 'Blazers and coats that work without a tie.',      img: '1594938298603-c8148c4dae35', codes: ['JC-BZ-210', 'JC-ST-220', 'JC-CT-240', 'LM-TR-130', 'LM-SH-114', 'EL-TR-340'] },
    { key: 'graphic',   name: 'Statement prints', line: 'Heavy cotton with something to say.',              img: '1503342217505-b0a15ec3261c', codes: ['GC-TS-701', 'GC-TS-708', 'GC-TS-715', 'ZC-TS-601'] },
    { key: 'occasion',  name: 'Occasion edit',    line: 'Ruffles, florals and wrap dresses for the season.', img: '1496747611176-843222e1e57c', codes: ['ZC-DR-620', 'ZC-DR-625', 'ZC-TP-630', 'EL-SK-350'] },
  ];

  const inr = (n) => '₹' + n.toLocaleString('en-IN');
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const byCode = (c) => catalogue.find((p) => p.code === c);

  return { u, brands, logo, whatsapp, sets, catalogue, cats, trends, inr, plural, byCode };
})();
