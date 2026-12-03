// Cover plates: a full-bleed printed illustration over a title band, in the
// manner of a Victorian publisher's pictorial wrapper. Flat inks, halftone
// dots, and hatching. Each entry gives the plate (SVG, 100 x 112 units) and
// the paper and ink colours of the title band.
window.OMCOVERS = (function () {
  const f = n => (Math.round(n * 100) / 100).toString();
  const svg = (id, body) => '<svg viewBox="0 0 100 112" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<pattern id="dt-' + id + '" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r=".62" fill="currentColor"/></pattern>' +
    '<pattern id="hx-' + id + '" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0H2.2" stroke-width=".55" stroke="currentColor"/></pattern>' +
    '<linearGradient id="fa-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
    '<linearGradient id="fb-' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
    '<mask id="ma-' + id + '"><rect width="100" height="112" fill="url(#fa-' + id + ')"/></mask>' +
    '<mask id="mb-' + id + '"><rect width="100" height="112" fill="url(#fb-' + id + ')"/></mask>' +
    '</defs>' + body + '</svg>';
  const R = (x, y, w, h, fill, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (extra || '') + '/>';
  const C = (x, y, r, fill, extra) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>';
  const P = (d, fill, extra) => '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>';
  const L = (d, stroke, w, extra) => '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  // Halftone shading: dots of one colour over a region, fading with a gradient mask.
  const dots = (id, color, shape, mask) => '<g fill="' + color + '" mask="url(#' + (mask || 'ma') + '-' + id + ')">' + '<g style="fill:' + color + '">' + shape.replace('{fill}', 'url(#dt-' + id + ')') + '</g></g>';
  const star = (x, y, r, fill) => P('M' + x + ' ' + (y - r) + ' L' + f(x + r * .24) + ' ' + f(y - r * .24) + ' L' + (x + r) + ' ' + y + ' L' + f(x + r * .24) + ' ' + f(y + r * .24) + ' L' + x + ' ' + (y + r) + ' L' + f(x - r * .24) + ' ' + f(y + r * .24) + ' L' + (x - r) + ' ' + y + ' L' + f(x - r * .24) + ' ' + f(y - r * .24) + ' Z', fill);
  // A scalloped band of sea from y down to the bottom.
  const sea = (y, amp, len, phase, fill, crest) => {
    let d = 'M-10 ' + y;
    for (let x = -10 + phase; x < 115; x += len) d += ' q' + f(len / 2) + ' ' + (-amp * 2) + ' ' + len + ' 0';
    d += ' V120 H-10 Z';
    return P(d, fill) + (crest ? L(d.split(' V120')[0].replace('M-10 ' + y, 'M-10 ' + y), crest, .7) : '');
  };

  const out = {};

  // LORD JIM: a leap beneath a great moon and the Southern Cross.
  out['lord-jim'] = { paper: '#efe3c3', ink: '#17413f', svg: svg('lj',
    R(0, 0, 100, 112, '#17413f') +
    C(68, 36, 25, '#12302f') + C(68, 36, 21, '#efe3c3') +
    '<g fill="#17413f" fill-opacity=".16"><circle cx="60" cy="30" r="4.5"/><circle cx="76" cy="44" r="3.4"/><circle cx="72" cy="26" r="2.2"/><circle cx="58" cy="46" r="2.6"/></g>' +
    '<g mask="url(#mb-lj)"><rect x="47" y="15" width="42" height="42" fill="url(#dt-lj)" style="color:#17413f" opacity=".55"/></g>' +
    star(14, 14, 4.6, '#efe3c3') + star(24, 30, 4.2, '#efe3c3') + star(12, 44, 4.6, '#efe3c3') + star(3.5, 28, 3.6, '#efe3c3') + star(30, 52, 2, '#efe3c3') + star(40, 10, 1.6, '#efe3c3') + star(92, 70, 1.6, '#efe3c3') +
    L('M44 6 C32 12 26 28 30 40', '#efe3c3', .9, ' stroke-dasharray="1.2 3.4"') +
    sea(66, 2.2, 14, 3, '#1f5a55', '#efe3c3') + sea(74, 2.4, 16, -2, '#2b6f68', '#efe3c3') + sea(83, 2.6, 18, 6, '#123a38', '#efe3c3') + sea(93, 2.8, 20, -4, '#1f5a55', '#efe3c3') + sea(103, 3, 22, 4, '#0f2f2d', '#efe3c3') +
    '<g stroke="#e0662b" stroke-width="4" stroke-linecap="round" fill="none">' +
    '<path d="M37 52 C38 59 38 65 35 71"/><path d="M37 55 L27 44" stroke-width="3"/><path d="M37 55 L47 47" stroke-width="3"/><path d="M35 71 L28 82" stroke-width="3.4"/><path d="M35 71 L38 82" stroke-width="3.4"/></g>' +
    C(37, 46, 4.6, '#e0662b') +
    '<g stroke="#efe3c3" stroke-width="1" fill="none"><path d="M24 84 q-3 -5 -1 -8 M31 85 q0 -7 2 -9 M40 85 q3 -5 5 -7"/></g>') };

  // HEART OF DARKNESS: a black sun, widening rings, a river, and the palms.
  (function () {
    const frond = (x, y, a, s, fill) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')">' + P('M0 0 C8 -9 22 -10 34 1 C24 -4 10 -4 0 0 Z', fill) + '</g>';
    const palm = (x, y, top, fills, dir) => {
      let g = L('M' + x + ' ' + y + ' C' + (x + dir * 3) + ' ' + (y - 24) + ' ' + (x - dir * 2) + ' ' + (top + 22) + ' ' + (x + dir * 4) + ' ' + top, fills, 2.6);
      [[-170, 1], [-135, 1.05], [-100, .85], [-60, 1], [-20, 1.05], [15, .95], [160, .9], [125, .8]].forEach(a => { g += frond(x + dir * 4, top, a[0], a[1] * .9, fills); });
      return g;
    };
    let rings = '';
    for (let i = 0; i < 9; i++) rings += C(50, 44, 24 + i * 5 + i * i * .3, 'none', ' stroke="#14100c" stroke-width="' + f(.5 + i * .12) + '" opacity="' + f(.9 - i * .08) + '"');
    out['heart-of-darkness'] = { paper: '#e8d3a1', ink: '#2b1a10', svg: svg('hd',
      R(0, 0, 100, 112, '#d49a37') + R(0, 0, 100, 30, '#c58a2b') +
      '<g mask="url(#ma-hd)"><rect width="100" height="70" fill="url(#dt-hd)" style="color:#7a4a14" opacity=".5"/></g>' +
      rings + C(50, 44, 21, '#14100c') + C(50, 44, 14, 'none', ' stroke="#d49a37" stroke-width=".8" opacity=".7"') +
      R(0, 66, 100, 46, '#e0b862') +
      P('M0 62 H100 V112 H0 Z', '#2c4a2c') +
      P('M40 112 C48 100 36 92 46 82 C51 77 49 70 50 64 C51 70 52 77 55 82 C64 92 52 100 60 112 Z', '#e9cf8a') +
      P('M0 70 C12 76 24 82 38 112 H0 Z', '#1c3320') + P('M100 70 C88 76 76 82 62 112 H100 Z', '#1c3320') +
      palm(12, 112, 52, '#14100c', 1) + palm(90, 112, 48, '#14100c', -1)) };
  })();

  // THE DEATH OF IVAN ILYICH: a candle and its widening halo of rings.
  (function () {
    let halo = '';
    for (let i = 0; i < 9; i++) halo += C(50, 40, 10 + i * 6, 'none', ' stroke="#3b5287" stroke-width="' + f(.7 + (i % 2) * .5) + '"');
    let st = '';
    [[12, 12], [86, 18], [20, 60], [90, 54], [8, 36], [76, 8], [30, 22]].forEach(p => { st += C(p[0], p[1], .8, '#efe3c3'); });
    out['ivan-ilyich'] = { paper: '#e9dec0', ink: '#1d2a49', svg: svg('ii',
      R(0, 0, 100, 112, '#1d2a49') + halo + st +
      '<g mask="url(#ma-ii)"><rect y="30" width="100" height="82" fill="url(#dt-ii)" style="color:#3b5287" opacity=".7"/></g>' +
      C(50, 40, 8, '#f2b632', ' opacity=".28"') + C(50, 40, 5, '#f2b632', ' opacity=".4"') +
      P('M50 18 C58 30 60 40 50 47 C40 40 42 30 50 18 Z', '#f2b632') + P('M50 30 C54 36 54 41 50 45 C46 41 46 36 50 30 Z', '#fff4cf') +
      L('M50 47 V56', '#14100c', 1.4) +
      R(41, 56, 18, 38, '#efe3c3') + R(52, 56, 7, 38, '#cdbd8c') + P('M41 56 q9 -3 18 0 q-9 3 -18 0 Z', '#d9c996') +
      P('M41 62 c-3 3 0 8 -2 12 c3 2 4 -4 2 -7 Z M59 66 c3 3 1 7 3 11 c-4 1 -4 -6 -3 -11 Z', '#efe3c3') +
      P('M30 94 H70 Q66 104 50 104 Q34 104 30 94 Z', '#b8862e') + R(28, 92, 44, 3.6, '#d9a640') + R(0, 104, 100, 8, '#12192e') +
      L('M12 104 H88', '#3b5287', .6)) };
  })();

  // BARTLEBY: a wall of brick, one barred window, and a quill.
  (function () {
    let bricks = '';
    const tones = ['#b04a30', '#9c3c27', '#a8432d', '#b85537'];
    for (let r = 0; r < 14; r++) {
      const off = r % 2 ? -7 : 0;
      for (let c = 0; c < 8; c++) bricks += R(f(c * 14 + off), f(r * 8), 13, 7, tones[(r * 3 + c * 5) % 4]);
    }
    out['bartleby'] = { paper: '#ecdfc0', ink: '#5a1d10', svg: svg('bb',
      R(0, 0, 100, 112, '#6e2517') + bricks +
      '<g mask="url(#ma-bb)"><rect width="100" height="112" fill="url(#dt-bb)" style="color:#3a110a" opacity=".75" transform="scale(1 1)"/></g>' +
      R(38, 20, 24, 40, '#2a0f08') + P('M38 60 V34 a12 12 0 0 1 24 0 V60 Z', '#17100d', ' stroke="#efe3c3" stroke-width="2"') +
      L('M50 22 V60 M38 40 H62 M38 50 H62', '#efe3c3', 1.4) +
      P('M38 60 H62 L66 66 H34 Z', '#d8c9a2') +
      P('M8 106 L12 96 L18 102 Z', '#17100d') +
      L('M12 100 L84 48', '#efe3c3', 2.4) +
      P('M30 88 C40 70 62 52 94 40 C90 56 78 74 56 82 C50 84 38 88 30 88 Z', '#efe3c3') +
      L('M30 88 L94 40', '#5a1d10', 1) +
      L('M40 82 L44 74 M48 78 L54 68 M56 74 L64 62 M64 68 L74 56 M72 62 L84 50 M44 84 L52 82 M54 80 L64 76 M64 74 L76 68 M74 66 L86 56', '#5a1d10', .7)) };
  })();

  // SIDDHARTHA: a sun of many rings over the river, a ferry, a lotus.
  (function () {
    let rings = '';
    for (let i = 0; i < 7; i++) rings += C(50, 46, 27 + i * 5.5, 'none', ' stroke="' + (i % 2 ? '#f2b33c' : '#e9843a') + '" stroke-width="' + f(1.6 - i * .15) + '"');
    let rays = '';
    for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; rays += '<path d="M' + f(50 + Math.cos(a) * 20) + ' ' + f(46 + Math.sin(a) * 20) + ' L' + f(50 + Math.cos(a) * 26) + ' ' + f(46 + Math.sin(a) * 26) + '" stroke="#c9692a" stroke-width="1.2" stroke-linecap="round"/>'; }
    out['siddhartha'] = { paper: '#f0e0b8', ink: '#6a2f0d', svg: svg('sd',
      R(0, 0, 100, 112, '#c9692a') + rings +
      C(50, 46, 26, '#f2b33c') + C(50, 46, 20, '#f7c75a') + rays + C(50, 46, 12, '#fbe4a0') +
      '<g mask="url(#ma-sd)"><rect width="100" height="70" fill="url(#dt-sd)" style="color:#a8481b" opacity=".55"/></g>' +
      sea(70, 2.2, 14, 2, '#1e5a5a', '#f0e0b8') + sea(79, 2.4, 16, -3, '#12403f', '#f0e0b8') + sea(89, 2.6, 18, 5, '#1e5a5a', '#f0e0b8') + sea(100, 2.8, 20, -2, '#0f3534', '#f0e0b8') +
      P('M26 70 H72 L66 79 H33 Z', '#1a1410') + L('M64 72 L80 44', '#1a1410', 1.6) + P('M80 44 L86 52 L78 50 Z', '#1a1410') +
      C(44, 56, 2.4, '#1a1410') + L('M44 58 V70', '#1a1410', 3) +
      P('M18 100 C8 96 8 84 18 78 C28 84 28 96 18 100 Z', '#f0dcc4', ' stroke="#6a2f0d" stroke-width=".8"') +
      P('M18 100 C6 100 2 90 6 82 C14 84 18 92 18 100 Z M18 100 C30 100 34 90 30 82 C22 84 18 92 18 100 Z', '#e6c4ae', ' stroke="#6a2f0d" stroke-width=".8"') +
      L('M18 100 V84', '#6a2f0d', .6, ' opacity=".6"')) };
  })();

  // THE ROMANTIC POETS: a nightingale under a crescent moon.
  (function () {
    let hills = '';
    hills += P('M0 82 C20 70 36 84 54 74 C72 64 88 78 100 70 V112 H0 Z', '#1d3a29');
    hills += P('M0 94 C24 84 40 96 60 88 C80 80 90 92 100 86 V112 H0 Z', '#14291c');
    out['romantic-poets'] = { paper: '#ecdfbf', ink: '#1d3a29', svg: svg('rp',
      R(0, 0, 100, 112, '#2a4a35') +
      '<g mask="url(#ma-rp)"><rect width="100" height="90" fill="url(#dt-rp)" style="color:#3f6b4c" opacity=".8"/></g>' +
      P('M72 8 a28 28 0 1 0 8 52 a22 22 0 1 1 -8 -52 Z', '#efe3c3') +
      '<g mask="url(#mb-rp)"><path d="M72 8 a28 28 0 1 0 8 52 a22 22 0 1 1 -8 -52 Z" fill="url(#dt-rp)" style="color:#2a4a35" opacity=".45"/></g>' +
      star(14, 14, 3.4, '#efe3c3') + star(34, 8, 2, '#efe3c3') + star(90, 62, 2.2, '#efe3c3') + star(8, 40, 2.2, '#efe3c3') + star(44, 26, 1.6, '#efe3c3') +
      hills +
      L('M-4 72 C20 66 40 78 66 66 S92 60 104 54', '#14100c', 3.2) +
      '<g fill="#5a8a4a">' + P('M14 70 q2 -12 14 -12 q0 11 -14 12 Z', '#5a8a4a') + P('M78 62 q4 -11 16 -9 q-2 10 -16 9 Z', '#5a8a4a') + P('M52 72 q6 8 16 4 q-6 -9 -16 -4 Z', '#4a7a3c') + '</g>' +
      C(88, 58, 2.2, '#e8a0a0') + C(92, 56, 2, '#f0b8b0') + C(84, 55, 2, '#e8a0a0') + C(22, 60, 2, '#e8a0a0') + C(26, 58, 1.8, '#f0b8b0') +
      P('M30 54 C32 40 48 36 58 46 C62 52 60 62 52 66 L38 66 C32 64 30 60 30 54 Z', '#d9b57a') +
      P('M34 56 C36 48 46 46 52 52 C48 58 40 62 34 56 Z', '#8c5b2e') + P('M30 54 C31 58 34 63 38 66 L48 66 C40 64 34 60 31 54 Z', '#f1dfb4') +
      P('M58 56 L86 66 L84 70 L56 64 Z', '#8c5b2e') +
      C(38, 42, 7, '#d9b57a') + C(36, 40.5, 1.5, '#17100d') + P('M32 42 L22 44 L32 46 Z', '#17100d') +
      L('M22 26 a10 10 0 0 0 0 14 M14 20 a18 18 0 0 0 0 26', '#efe3c3', 1, ' stroke-dasharray="1 2.4"') +
      C(10, 10, 2.2, '#efe3c3') + L('M12 10 V1 q5 1 6 5', '#efe3c3', 1.3) +
      C(28, 12, 2.2, '#efe3c3') + L('M30 12 V3 q5 1 6 5', '#efe3c3', 1.3)) };
  })();

  // BILLY BUDD, SAILOR: a seventy-four under all sail.
  (function () {
    let hatch = '';
    for (let y = 8; y < 60; y += 4) hatch += '<path d="M0 ' + y + ' H100" stroke="#41687f" stroke-width="' + f(.35 + (y / 60) * .9) + '"/>';
    const sail = (x, y, w, h) => P('M' + x + ' ' + y + ' H' + (x + w) + ' V' + (y + h) + ' Q' + f(x + w / 2) + ' ' + (y + h + 5) + ' ' + x + ' ' + (y + h) + ' Z', '#efe3c3') +
      '<path d="M' + x + ' ' + y + ' H' + (x + w) + ' V' + (y + h) + ' Q' + f(x + w / 2) + ' ' + (y + h + 5) + ' ' + x + ' ' + (y + h) + ' Z" fill="none" stroke="#17100d" stroke-width=".8"/>' +
      '<path d="M' + f(x + w / 2) + ' ' + y + ' V' + f(y + h + 2.5) + '" stroke="#b9a874" stroke-width=".6"/>';
    let ports = '';
    for (let x = 22; x < 80; x += 6) ports += R(x, 74, 3, 2.2, '#efe3c3') + R(x, 80, 3, 2.2, '#efe3c3');
    out['billy-budd'] = { paper: '#e6dcc0', ink: '#1f3a4b', svg: svg('bd',
      R(0, 0, 100, 112, '#2f4f63') + hatch +
      C(14, 14, 7, '#f0c26a', ' opacity=".9"') +
      L('M33 72 V16 M52 72 V6 M71 72 V20', '#17100d', 1.8) +
      sail(42, 14, 20, 22) + sail(40, 40, 24, 24) + sail(62, 22, 18, 18) + sail(60, 44, 22, 20) + sail(24, 28, 18, 18) + sail(22, 48, 22, 18) +
      P('M52 6 L66 10 L52 14 Z', '#c8362c') +
      P('M14 72 H88 L80 92 H24 Z', '#17100d') + R(16, 72, 70, 3, '#e7b83c') + ports + P('M88 72 L99 66 L97 70 L90 76 Z', '#17100d') +
      sea(88, 2.4, 14, 3, '#1f3a4b', '#efe3c3') + sea(96, 2.6, 16, -2, '#162c3a', '#efe3c3') + sea(105, 2.8, 18, 5, '#0f2230', '#efe3c3')) };
  })();

  // THE GREAT GATSBY: the green light at the end of the dock across the bay.
  (function () {
    let halo = '';
    for (let i = 0; i < 6; i++) halo += C(74, 58, 7 + i * 5.2, 'none', ' stroke="#5be095" stroke-width="' + f(.85 - i * .1) + '" opacity="' + f(.78 - i * .11) + '"');
    let stars = '';
    [[14, 14, 2.2], [32, 22, 1.4], [52, 12, 1.8], [86, 18, 1.6], [22, 38, 1.2], [62, 28, 1.1], [92, 34, 1.3]].forEach(s => {
      stars += s[2] > 1.7 ? star(s[0], s[1], s[2], '#efe3c3') : C(s[0], s[1], s[2], '#efe3c3');
    });
    let refl = '';
    for (let y = 78; y <= 106; y += 5) {
      const w = 4 + (y - 78) * .35;
      refl += R(f(74 - w / 2), y, f(w), 1.6, '#5be095', ' opacity="' + f(.75 - (y - 78) * .018) + '"');
    }
    out['great-gatsby'] = { paper: '#efe3c3', ink: '#17233b', svg: svg('gg',
      R(0, 0, 100, 112, '#17233b') +
      '<g mask="url(#ma-gg)"><rect width="100" height="72" fill="url(#dt-gg)" style="color:#2b426b" opacity=".7"/></g>' +
      stars +
      P('M0 68 C16 62 34 66 56 64 C74 62 88 64 100 60 V76 H0 Z', '#0e1729') +
      P('M8 65 V52 L14 46 L20 52 V65 Z M18 65 V55 H34 V65 Z M32 65 V50 L36 45 L40 50 V65 Z', '#0e1729') +
      R(21, 58, 2.5, 3.5, '#f2c25b') + R(25.5, 58, 2.5, 3.5, '#f2c25b') + R(30, 58, 2.5, 3.5, '#f2c25b') + R(12.5, 55, 3, 4, '#f2c25b') +
      sea(71, 2.1, 14, 2, '#1d3759', '#efe3c3') + sea(79, 2.3, 16, -3, '#152944', '#efe3c3') + sea(88, 2.5, 18, 4, '#1b3150', '#efe3c3') + sea(98, 2.8, 20, -2, '#0e1b30', '#efe3c3') +
      refl +
      R(56, 67, 22, 3, '#14100c') + L('M60 70 V78 M68 70 V78 M74 67 V78', '#14100c', 1.8) +
      L('M74 67 V60', '#14100c', 1.6) +
      halo + C(74, 58, 4.6, '#2eb872') + C(74, 58, 2.4, '#b8ffd6')) };
  })();

  // THE AWAKENING: warm Gulf morning through a Creole gallery arch, the caged parrot, and Grand Isle bathhouses.
  (function () {
    let spindles = '';
    for (let x = 6; x <= 96; x += 8) spindles += L('M' + x + ' 92 V112', '#13282d', 1.2);
    out['awakening'] = { paper: '#f3e7cb', ink: '#1f4f58', svg: svg('aw',
      R(0, 0, 100, 112, '#e3a857') +
      '<g mask="url(#ma-aw)"><rect width="100" height="68" fill="url(#hx-aw)" style="color:#c96e3b" opacity=".28"/></g>' +
      C(68, 35, 17, '#e57644', ' opacity=".85"') +
      C(68, 35, 11.5, '#f4c76c') +
      R(0, 66, 100, 22, '#1f5e66') +
      L('M0 66 H100', '#f3e7cb', .9) +
      P('M80 66 L85 50 L88 66 Z', '#f3e7cb', ' opacity=".9"') +
      P('M89 66 L93 55 L95 66 Z', '#d9c9a6', ' opacity=".85"') +
      P('M0 84 Q45 79 100 86 V112 H0 Z', '#e2c996') +
      P('M0 84 Q45 79 100 86', 'none', ' stroke="#f3e7cb" stroke-width="1.2" opacity=".8"') +
      P('M56 85 L69 71 L82 85 Z', '#f3e7cb') +
      R(59, 85, 20, 10, '#c8603c') +
      R(65, 87, 3.5, 6, '#13282d') + R(71, 87, 3.5, 6, '#13282d') +
      P('M0 0 H45 V112 H37 V32 a15 15 0 0 0 -30 0 V112 H0 Z', '#1a383f') +
      L('M22 17 V34', '#d9a45b', 1.1) +
      C(22, 48, 10, '#f3e7cb', ' opacity=".18"') +
      P('M12 60 V43 a10 10 0 0 1 20 0 V60 Z', 'none', ' stroke="#d9a45b" stroke-width="1.2"') +
      L('M17 34 V60 M22 33 V60 M27 34 V60 M12 49 H32', '#d9a45b', .65, ' opacity=".75"') +
      R(10, 59, 24, 3.5, '#d9a45b', ' rx="1"') +
      P('M18 54 C18 46 23.5 44 26.5 48 C25.5 53.5 22 57 18 59 Z', '#4ea854') +
      P('M19.5 53 C21 49 23.5 49 24 52 C22.5 55 20.5 56 19.5 53 Z', '#38853e') +
      C(24.2, 47.2, 1.9, '#f2c14e') +
      C(24.9, 46.9, .65, '#13282d') +
      P('M26.2 46.8 L29.4 47.8 L26.2 49 Z', '#c8603c') +
      R(0, 91, 100, 2.5, '#13282d') + R(0, 109, 100, 3, '#13282d') + spindles) };
  })();

  // DR. JEKYLL AND MR. HYDE: a smoking elixir phial, wax-sealed document, key, and Hyde’s looming shadow.
  (function () {
    out['jekyll-hyde'] = { paper: '#efe3c3', ink: '#3a141c', svg: svg('jh',
      R(0, 0, 100, 112, '#3d1720') +
      R(6, 7, 38, 54, '#301017', ' stroke="#5c2633" stroke-width=".9"') +
      R(52, 7, 42, 54, '#301017', ' stroke="#5c2633" stroke-width=".9"') +
      R(0, 64, 100, 18, '#280d13') +
      L('M0 64 H100', '#5c2633', .9) +
      '<g mask="url(#mb-jh)"><rect width="100" height="82" fill="url(#hx-jh)" style="color:#160609" opacity=".68"/></g>' +
      P('M46 82 L53 48 C52 38 60 32 66 34 C64 28 67 21 73 22 C79 23 80 29 78 35 C85 40 90 50 88 64 L93 82 Z', '#130508', ' opacity=".86"') +
      L('M88 82 L95 48', '#130508', 2.1) +
      R(0, 82, 100, 20, '#5a3122') + R(0, 102, 100, 10, '#240b10') +
      L('M0 82 H100 M0 102 H100', '#c9a66b', 1) +
      '<ellipse cx="32" cy="88" rx="10" ry="2" fill="#240b10" opacity=".55"/>' +
      P('M32 54 C25 44 39 36 29 24 C22 15 32 9 26 2', 'none', ' stroke="#efe3c3" stroke-width="2.4" opacity=".68" stroke-linecap="round"') +
      P('M32 54 C38 45 27 37 36 27 C42 20 35 12 40 6', 'none', ' stroke="#78c96e" stroke-width="1.2" opacity=".6" stroke-linecap="round"') +
      C(32, 76, 11.5, '#efe3c3', ' opacity=".22"') +
      P('M22 77 Q32 72 42 77 A11 11 0 0 1 22 77 Z', '#6bbd62') +
      P('M25 78 Q31 74.5 37 77', 'none', ' stroke="#d4ff9e" stroke-width="1.2"') +
      C(32, 76, 11.5, 'none', ' stroke="#efe3c3" stroke-width="1.3"') +
      R(28.5, 55, 7, 11, '#efe3c3', ' opacity=".28"') +
      L('M28.5 55 V66 M35.5 55 V66', '#efe3c3', 1.2) +
      R(26.5, 53.5, 11, 2.5, '#efe3c3', ' rx=".8"') +
      P('M50 96 L83 86 L94 96 L61 106 Z', '#efe3c3') +
      L('M58 96 L76 91 M61 99 L79 94', '#5c2633', .7, ' opacity=".7"') +
      C(73, 96, 3.4, '#b8292f') +
      C(14, 95, 4, 'none', ' stroke="#eab54d" stroke-width="1.8"') +
      L('M18 95 H34 M29 95 V100 M33 95 V99', '#eab54d', 1.5)) };
  })();

  // FREDERICK DOUGLASS: snapped iron shackle links bursting open beneath a radiant North Star and an open book.
  (function () {
    let rays = '';
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8, r1 = 5.5, r2 = i % 2 ? 12.5 : 18;
      rays += L('M' + f(50 + Math.cos(a) * r1) + ' ' + f(24 + Math.sin(a) * r1) + ' L' + f(50 + Math.cos(a) * r2) + ' ' + f(24 + Math.sin(a) * r2), '#f2ca66', i % 2 ? .7 : 1.1, ' opacity=".85"');
    }
    const spark = [[44, 57, 38, 51], [56, 57, 62, 51], [43, 66, 36, 67], [57, 66, 64, 67], [46, 73, 41, 79], [54, 73, 59, 79]];
    let sparks = '';
    for (const [x1, y1, x2, y2] of spark) sparks += L('M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, '#fff2c9', 1.1);
    out['frederick-douglass'] = { paper: '#efe3c3', ink: '#221c2e', svg: svg('fd',
      R(0, 0, 100, 112, '#261f33') +
      '<g mask="url(#ma-fd)"><rect width="100" height="84" fill="url(#hx-fd)" style="color:#45385c" opacity=".68"/></g>' +
      rays +
      star(50, 24, 8.2, '#f2ca66') +
      star(50, 24, 4.4, '#fff2c9') +
      C(18, 18, 1.1, '#efe3c3') + C(28, 28, 1, '#efe3c3') + C(82, 16, 1.2, '#efe3c3') + C(74, 34, .9, '#efe3c3') +
      P('M0 84 Q24 79 50 83 Q76 86 100 81 V112 H0 Z', '#161121') +
      R(0, 88, 100, 24, '#120d1b') +
      P('M-2 72 L16 66 L19 74 L-2 80 Z', '#8f99a8') +
      '<g fill="none" stroke="#b5bfd1" stroke-width="3" stroke-linecap="round">' +
      '<ellipse cx="22" cy="68" rx="8" ry="4.6" transform="rotate(-14 22 68)"/>' +
      '<ellipse cx="36" cy="64" rx="7.5" ry="4.4" transform="rotate(-20 36 64)"/>' +
      '<path d="M40 60 C46 58 47 64 44 67" stroke="#f2ca66" stroke-width="2.6"/>' +
      '</g>' +
      P('M102 72 L84 66 L81 74 L102 80 Z', '#8f99a8') +
      '<g fill="none" stroke="#b5bfd1" stroke-width="3" stroke-linecap="round">' +
      '<ellipse cx="78" cy="68" rx="8" ry="4.6" transform="rotate(14 78 68)"/>' +
      '<ellipse cx="64" cy="64" rx="7.5" ry="4.4" transform="rotate(20 64 64)"/>' +
      '<path d="M60 60 C54 58 53 64 56 67" stroke="#f2ca66" stroke-width="2.6"/>' +
      '</g>' +
      sparks +
      P('M29 92 Q40 87 50 92 Q60 87 71 92 V104 Q60 99 50 104 Q40 99 29 104 Z', '#efe3c3') +
      L('M50 92 V104 M34 95 H46 M34 98.5 H46 M54 95 H66 M54 98.5 H66', '#221c2e', .9, ' opacity=".75"')) };
  })();

  // FRANKENSTEIN: forked lightning cleaving an ancient oak tree before snow-faced Alpine spires.
  (function () {
    let sky = '';
    for (let y = 5; y < 74; y += 4) sky += '<path d="M0 ' + y + ' H100" stroke="#426163" stroke-width="' + f(.4 + (y / 74) * .85) + '"/>';
    out['frankenstein'] = { paper: '#ece4d0', ink: '#1a2627', svg: svg('fr',
      R(0, 0, 100, 112, '#243738') + sky +
      P('M0 14 Q20 5 42 12 Q64 3 84 11 Q93 8 100 12 V0 H0 Z', '#142021') +
      P('M0 78 L16 50 L25 56 L35 28 L49 54 L61 42 L75 62 L89 48 L100 62 V84 H0 Z', '#192829') +
      P('M35 28 L39 42 L36 52 L49 54 Z', '#ece4d0', ' opacity=".88"') +
      P('M16 50 L20 58 L25 56 Z M61 42 L67 54 L75 62 Z M89 48 L94 58 L100 62 Z', '#c4cfcb', ' opacity=".7"') +
      P('M0 78 Q28 70 54 74 Q78 78 100 71 V90 H0 Z', '#557070', ' opacity=".78"') +
      P('M0 86 Q45 78 100 88 V112 H0 Z', '#0e1718') +
      P('M55 92 Q59 76 59 54 L41 34 L59 47 L62 56 L63 92 Z', '#10191a') +
      P('M67 92 L67.5 56 L70 47 L88 33 L72 54 Q71 75 75 92 Z', '#10191a') +
      L('M47 40 L33 38 M54 45 L46 31 M78 45 L92 42 M81 40 L89 27', '#10191a', 1.35) +
      P('M61.5 53 L65 89 L68.5 53 L65 56 Z', '#d9622b') +
      P('M63 54 L65 81 L67 54 L65 56 Z', '#f5cc58') +
      P('M41 0 L52 19 L45 21 L61 40 L55 42 L65 59 L63 42 L69 40 L53 20 L59 18 L48 0 Z', '#f2cf66') +
      L('M43 1 L55 19 L49 21 L64 40 L60 42 L65 57', '#fff6d8', 1.05) +
      L('M55 24 L72 30 M58 41 L42 48', '#f2cf66', 1.05)) };
  })();

  // THE TIME MACHINE: brass chrono-ring framing a crimson dying sun, twin quartz pillars & levers above the winged White Sphinx.
  out['time-machine'] = { paper: '#ebe3cf', ink: '#18202b', svg: svg('tm',
    R(0, 0, 100, 112, '#151c25') +
    P('M0 0 L100 0 L100 88 L0 88 Z', 'url(#hx-tm)', ' opacity=".22"') +
    C(50, 46, 34, 'none', ' stroke="#c9974c" stroke-width="1.65"') +
    C(50, 46, 30.8, 'none', ' stroke="#e5c07b" stroke-width="1.35" stroke-dasharray="1.3 4.07"') +
    C(50, 46, 28, '#982f24') +
    C(50, 46, 19.5, '#bf4932') +
    L('M50 46 L67 34 M50 46 L35 37', '#661e17', 1.35, ' opacity=".6"') +
    C(50, 46, 1.9, '#661e17', ' opacity=".6"') +
    R(46.2, 22, 2.4, 29.5, '#cfe1e6') +
    R(51.4, 22, 2.4, 29.5, '#f6f8f1') +
    L('M42 24.5 H58 M37 51 H63', '#e5c07b', 1.65) +
    L('M42 51 L33 34 M58 51 L68 30', '#e5c07b', 1.55) +
    C(33, 34, 2.1, '#ebe3cf') +
    C(68, 30, 2.1, '#ebe3cf') +
    R(43, 50, 14, 3.2, '#221814') +
    P('M0 84 Q24 79 50 82 Q76 85 100 80 V112 H0 Z', '#0e151c') +
    P('M0 93 Q30 89 60 93 T100 91 V112 H0 Z', '#1a2c26') +
    R(33, 80, 34, 18, '#5a412c') +
    R(29, 98, 42, 4.5, '#2b231d') +
    R(31.5, 78, 37, 2.2, '#698a7c') +
    R(44, 83.5, 5.5, 14.5, '#171313') +
    R(50.5, 83.5, 5.5, 14.5, '#171313') +
    L('M44 83.5 H56 M50 83.5 V98', '#c9974c', 0.85) +
    P('M34 78 L34 75.5 L42 75 L43 70 L39.5 67 L40 65 L39 63.2 L41 60.5 L44.5 60 L46.8 62 L46 66 L50 68 Q56 61.5 64 59.5 L61.5 69 L65 78 Z', '#ebe3cf') +
    P('M46 66 L50 68 Q56 61.5 64 59.5 L61.5 69 L65 78 H45 L46 71 Z', '#c3b89e') +
    L('M52 70 L61 65 M53.5 73 L60 70', '#a99e85', 0.9)) };

  // THE PICTURE OF DORIAN GRAY: a hanging gilt portrait frame with a cracked dual profile on striped oxblood walls.
  (function () {
    let stripes = '';
    for (let x = 6; x < 100; x += 6) stripes += '<path d="M' + x + ' 0 V93" stroke="#3b1620" stroke-width="1.15"/>';
    out['dorian-gray'] = { paper: '#ede3cf', ink: '#261117', svg: svg('dg',
      R(0, 0, 100, 112, '#240f15') + stripes +
      R(0, 93, 100, 19, '#16080c') +
      L('M0 93 H100', '#704929', 1.2) +
      L('M50 5 L27 16 M50 5 L73 16', '#b88b3d', 0.9) +
      C(50, 5, 1.7, '#e8c474') +
      R(21, 16, 58, 70, '#c89a45') +
      R(23.5, 18.5, 53, 65, '#6e4a1c') +
      R(26, 21, 48, 60, '#25443c') +
      P('M52 21 H74 V81 H49 L52 63 L48 48 L53 33 Z', '#152522') +
      R(20, 15, 4.5, 4.5, '#e8c474') + R(75.5, 15, 4.5, 4.5, '#e8c474') +
      R(20, 82.5, 4.5, 4.5, '#e8c474') + R(75.5, 82.5, 4.5, 4.5, '#e8c474') +
      P('M39 81 L42 66 Q45.5 64.5 47.5 61.5 L48.5 58 L44.5 58 L43.2 55.8 L43.8 54 L41.2 52.2 L43.8 47.5 Q42.5 40 48.5 34.5 Q55.5 32.5 60.5 37.5 Q63 41.5 62 47.5 Q60.5 54.5 56 59 L57.5 64 L64.5 81 Z', '#ede3cf') +
      P('M52.8 34 Q57.5 34.5 60.5 37.5 Q62.8 41.5 62 47.5 Q60.5 54.5 56 59 L57.5 64 L49.5 64 L52 63 L48 48 L52.8 34 Z', '#6b3b44') +
      P('M43 47 Q42 39 48.5 34.5 Q55.5 32.5 60.5 37.5 Q63 41.5 62 47.5 Q59 42.5 54 41.5 Q48.5 41.5 45.5 45.5 Z', '#d6a44e') +
      P('M52.8 34 Q57 34 60.5 37.5 Q63 41.5 62 47.5 Q59 42.5 54 41.5 L48.5 43 L52.8 34 Z', '#7d562d') +
      P('M39 81 L42 66 Q46 64 51 64 L52 63 L57.5 64 L64.5 81 Z', '#1a1216') +
      P('M46 64.5 L50 70.5 L53 64.5 Z', '#ede3cf', ' opacity=".85"') +
      C(45, 72.5, 2.0, '#b3322c') +
      L('M52 21 L53 33 L48 48 L52 63 L49 81', '#140b0e', 1.1)) };
  })();

  return out;
})();
