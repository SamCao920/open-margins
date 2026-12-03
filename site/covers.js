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

  // THE AWAKENING: a full moon rising low over the Gulf, lateen sail and calm waves.
  (function () {
    let sh = '';
    for (let y = 66; y <= 102; y += 6) {
      const w = 22 - (y - 66) * .42;
      sh += R(f(50 - w / 2), y, f(w), 1.6, '#d9a45b', ' opacity="' + f(.68 - (y - 66) * .014) + '"');
    }
    out['awakening'] = { paper: '#ede3cf', ink: '#17323a', svg: svg('aw',
      R(0, 0, 100, 112, '#1f4f58') +
      '<g mask="url(#ma-aw)"><rect width="100" height="66" fill="url(#dt-aw)" style="color:#2e6f7a" opacity=".65"/></g>' +
      C(50, 42, 24, 'none', ' stroke="#d9a45b" stroke-width=".6" opacity=".32"') +
      C(50, 42, 16, 'none', ' stroke="#d9a45b" stroke-width=".8" opacity=".5"') +
      C(50, 42, 10.5, '#d9a45b') +
      C(50, 42, 8.2, '#f2d9aa', ' opacity=".7"') +
      P('M16 56 L26 24 L31 54 Z', '#ede3cf') +
      P('M28 54 L36 33 L39 53 Z', '#d9c8a9', ' opacity=".9"') +
      P('M12 58 Q26 63 42 57 L38 62 H16 Z', '#10252b') +
      sea(61, 2.1, 14, 1, '#26616c', '#ede3cf') +
      sea(70, 2.3, 16, -2, '#1d4d57', '#ede3cf') +
      sea(80, 2.6, 18, 3, '#173d46', '#ede3cf') +
      sea(91, 2.9, 20, -1, '#102c33', '#ede3cf') +
      sh +
      C(80, 72, 1.8, '#efe4cc') +
      P('M0 105 C28 96 72 96 100 105 V112 H0 Z', '#0e242a')) };
  })();

  // DR. JEKYLL AND MR. HYDE: a London gas lamp in Soho fog, the blistered door, and a double shadow.
  (function () {
    let halo = '';
    for (let i = 0; i < 6; i++) halo += C(30, 32, 6 + i * 5.2, 'none', ' stroke="#f2ba49" stroke-width="' + f(.9 - i * .1) + '" opacity="' + f(.78 - i * .11) + '"');
    let cobbles = '';
    for (let r = 0; r < 5; r++) {
      const y = 78 + r * 6.5;
      const off = r % 2 ? 5 : 0;
      for (let x = -4; x < 104; x += 12) cobbles += R(f(x + off), f(y), 10, 4.5, r % 2 ? '#291116' : '#230e13', ' rx="1"');
    }
    let fog = '';
    for (let y = 52; y <= 72; y += 5) {
      fog += P('M-4 ' + y + ' Q25 ' + (y - 3) + ' 50 ' + y + ' T104 ' + y, 'none', ' stroke="#d8c3a5" stroke-width="1.2" opacity="' + f(.18 + (y - 52) * .008) + '"');
    }
    out['jekyll-hyde'] = { paper: '#efe3c3', ink: '#3a141c', svg: svg('jh',
      R(0, 0, 100, 112, '#34151c') +
      '<g mask="url(#ma-jh)"><rect width="100" height="76" fill="url(#dt-jh)" style="color:#5c2531" opacity=".7"/></g>' +
      P('M0 76 V34 H16 V24 L26 20 L36 24 V38 H50 V28 H96 V76 Z', '#1b0b0f') +
      P('M52 76 V34 H96 V76 Z', '#261015') +
      P('M62 76 V50 a12 12 0 0 1 24 0 V76 Z', '#efe3c3') +
      P('M64.5 76 V51 a9.5 9.5 0 0 1 19 0 V76 Z', '#14080b') +
      L('M74 41.5 V76 M64.5 57 H83.5 M64.5 66 H83.5', '#2a1217', .7) +
      R(59, 75, 30, 3, '#c8b490') +
      fog +
      R(0, 76, 100, 36, '#1a0a0e') + cobbles +
      P('M45 82 L66 112 H44 Z', '#0e0507', ' opacity=".78"') +
      P('M45 82 L84 112 H66 Z', '#0e0507', ' opacity=".5"') +
      C(45, 67, 3.1, '#0e0507') + P('M41 71 C42 69 48 69 49 71 L51 82 H39 Z', '#0e0507') +
      L('M30 78 V36', '#110709', 2.2) + L('M25 38 H35', '#110709', 1.4) +
      halo +
      P('M26 36 L25 29 H35 L34 36 Z', '#f6c453') +
      P('M24 29 L30 24 L36 29 Z', '#110709') +
      C(30, 32.5, 2.4, '#fff1bd') +
      R(27, 84, 6, 1.5, '#f2ba49', ' opacity=".55"') + R(25, 92, 10, 1.5, '#f2ba49', ' opacity=".4"') + R(23, 100, 14, 1.5, '#f2ba49', ' opacity=".28"')) };
  })();

  // FREDERICK DOUGLASS: the North Star and Big Dipper above Maryland pines and white sails on the Chesapeake.
  (function () {
    let rings = '', shimmer = '';
    for (let i = 0; i < 4; i++) rings += C(50, 26, 9 + i * 5.5, 'none', ' stroke="#e8be5a" stroke-width="' + f(.75 - i * .12) + '" opacity="' + f(.55 - i * .11) + '"');
    const dipper = [[14, 48], [21, 52], [25, 45], [32, 43], [38, 39], [42, 33], [36, 34]];
    let stars = P('M14 48 L21 52 L25 45 L32 43 L38 39 L42 33 L36 34 L38 39', 'none', ' stroke="#f2dca1" stroke-width=".45" opacity=".32"') +
      L('M42 33 L49 26.8', '#f2ca66', .55, ' stroke-dasharray="1.4 1.6" opacity=".48"');
    for (const [x, y] of dipper) stars += C(x, y, 1.25, '#f4e3b8') + C(x, y, 2.5, '#e8be5a', ' opacity=".22"');
    stars += C(74, 18, .9, '#efe3c3', ' opacity=".75"') + C(84, 30, 1.1, '#efe3c3', ' opacity=".85"') + C(18, 22, .9, '#efe3c3', ' opacity=".7"') + C(64, 14, .8, '#efe3c3', ' opacity=".65"');
    for (let y = 74; y <= 104; y += 6) {
      const w = 18 - (y - 74) * .35;
      shimmer += R(f(50 - w / 2), y, f(w), 1.5, '#e8be5a', ' opacity="' + f(.64 - (y - 74) * .014) + '"');
    }
    const pine = (cx, topY, baseW) => P('M' + cx + ' ' + topY + ' L' + (cx - baseW * .45) + ' ' + (topY + 9) + ' H' + (cx - baseW * .2) + ' L' + (cx - baseW * .75) + ' ' + (topY + 18) + ' H' + (cx - baseW * .3) + ' L' + (cx - baseW) + ' 70 H' + (cx + baseW) + ' L' + (cx + baseW * .3) + ' ' + (topY + 18) + ' H' + (cx + baseW * .75) + ' L' + (cx + baseW * .2) + ' ' + (topY + 9) + ' H' + (cx + baseW * .45) + ' Z', '#130f1c');
    out['frederick-douglass'] = { paper: '#efe3c3', ink: '#221c2e', svg: svg('fd',
      R(0, 0, 100, 112, '#201a2e') +
      '<g mask="url(#ma-fd)"><rect width="100" height="70" fill="url(#dt-fd)" style="color:#3d3254" opacity=".68"/></g>' +
      rings +
      star(50, 26, 7.6, '#f2ca66') +
      star(50, 26, 4.2, '#fff2c9') +
      C(50, 26, 2.0, '#fff7dc') +
      stars +
      P('M0 70 V63 Q18 59 36 65 Q52 68 68 63 Q84 58 100 64 V70 Z', '#191424') +
      pine(8, 43, 8) + pine(20, 48, 7) + pine(90, 45, 8) +
      P('M71 68 L74 52 L77 68 Z', '#efe3c3', ' opacity=".9"') +
      P('M78 68 L80 56 L82 68 Z', '#d8cbb0', ' opacity=".82"') +
      sea(70, 2.1, 14, 0, '#29223b', '#efe3c3') +
      sea(79, 2.4, 16, 2, '#1f192f', '#efe3c3') +
      sea(89, 2.6, 18, -2, '#171224', '#efe3c3') +
      sea(99, 2.8, 20, 1, '#110d1b', '#efe3c3') +
      shimmer +
      P('M0 106 C28 98 72 98 100 106 V112 H0 Z', '#0e0b16')) };
  })();

  // FRANKENSTEIN: Alpine aiguilles above a sea of mist, crescent moon, and forked lightning.
  (function () {
    let halo = '';
    for (let i = 0; i < 4; i++) halo += C(24, 24, 8 + i * 5, 'none', ' stroke="#efe6cc" stroke-width="' + f(.65 - i * .12) + '" opacity="' + f(.32 - i * .07) + '"');
    out['frankenstein'] = { paper: '#ece4d0', ink: '#1a2627', svg: svg('fr',
      R(0, 0, 100, 112, '#1d2b2d') +
      '<g mask="url(#ma-fr)"><rect width="100" height="74" fill="url(#dt-fr)" style="color:#365052" opacity=".64"/></g>' +
      halo +
      C(24, 24, 5.2, '#efe6cc') +
      C(26.6, 22.8, 4.6, '#1d2b2d') +
      P('M73 5 L62 24 L69 25 L56 49 L61 50 L49 69 L65 48 L59 47 L73 23 L66 22 Z', '#f2cf66') +
      L('M72 7 L64 23 L69.5 24.5 L57.5 48.5', '#fff4cc', .85, ' opacity=".9"') +
      P('M0 78 L16 54 L27 61 L42 36 L55 56 L66 44 L80 58 L92 48 L100 56 V80 H0 Z', '#131e1f') +
      P('M42 36 L47 47 L43 56 L55 56 Z', '#c8d3cf', ' opacity=".75"') +
      P('M66 44 L71 53 L68 62 L80 58 Z', '#ece4d0', ' opacity=".65"') +
      P('M16 54 L20 63 L27 61 Z', '#91a4a2', ' opacity=".55"') +
      P('M-4 76 Q18 68 40 75 T80 73 T104 77 V112 H-4 Z', '#8ea19f', ' opacity=".85"') +
      P('M-4 83 Q22 76 48 82 T92 80 T104 84 V112 H-4 Z', '#d6d2c4', ' opacity=".78"') +
      P('M-4 91 Q28 84 56 90 T104 88 V112 H-4 Z', '#3e5354') +
      P('M-4 99 Q26 93 58 98 T104 96 V112 H-4 Z', '#213133') +
      P('M0 101 L15 80 L25 91 L35 84 L46 112 H0 Z', '#0e1617') +
      P('M76 112 L89 87 L100 94 V112 Z', '#0e1617')) };
  })();

  return out;
})();
