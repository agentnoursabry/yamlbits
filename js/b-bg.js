/* YAMLbits — Backgrounds. Full-screen animated SVG for an Image control, each with presets for the Background Studio. */
(function () {
  'use strict';
  const { E, svgStatic, comp, mix, num } = ZB;
  const rnd = (i, s) => { const x = Math.sin(i * 12.9898 + (s || 1) * 78.233) * 43758.5453; return x - Math.floor(x); };
  const open = (extra) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360' preserveAspectRatio='xMidYMid slice'>" + (extra || '');
  const base = (c) => "<rect width='640' height='360' fill='" + c + "'/>";
  const d = (secs, p) => num(secs / p.speed) + 's';
  const COL = (k, label, def) => ({ k, label, type: 'color', def });
  const SPEED = { k: 'speed', label: 'Speed', type: 'range', def: 1, min: 0.25, max: 3, step: 0.05 };
  const AMT = (label, def, min, max, step) => ({ k: 'amount', label, type: 'range', def, min, max, step });
  const pr = (name, v) => ({ name, values: v });

  function bg(o) {
    comp({
      id: o.id, name: o.name, cat: 'Backgrounds', isNew: !o.old, w: 640, h: 360, wide: true, desc: o.desc, props: o.props, presets: o.presets,
      ui: (t, p) => E.img(o.ctl, 0, 0, 640, 360, svgStatic(o.build(p)), { fit: 'Fill', full: true, pvR: 16 })
    });
  }

  bg({
    id: 'bg-aurora', name: 'Aurora', ctl: 'imgBgAurora',
    desc: 'Soft curtains of light drifting across a dark sky. The go-to backdrop for a sign-in or welcome screen.',
    props: [COL('c1', 'Colour 1', '#F5D66B'), COL('c2', 'Colour 2', '#2F9E73'), COL('c3', 'Colour 3', '#62B5E5'), COL('bg', 'Sky', '#05100B'), SPEED, AMT('Brightness', 0.8, 0.3, 1, 0.05)],
    presets: [pr('Butter dusk', {}), pr('Northern', { c1: '#4FF0B5', c2: '#3A7BFF', c3: '#B46BFF', bg: '#04070F' }), pr('Rosé', { c1: '#FF8FB1', c2: '#FFC46B', c3: '#9B7BFF', bg: '#140A10', amount: 0.7 }), pr('Ember', { c1: '#FF6B3D', c2: '#FFB23E', c3: '#C2185B', bg: '#120805', speed: 0.7 })],
    build: (p) => open("<defs><filter id='b' x='-30%' y='-60%' width='160%' height='220%'><feGaussianBlur stdDeviation='34'/></filter><linearGradient id='v' x1='0' y1='0' x2='0' y2='1'><stop offset='.45' stop-color='" + p.bg + "' stop-opacity='0'/><stop offset='1' stop-color='" + p.bg + "'/></linearGradient></defs>") + base(p.bg) +
      "<g filter='url(#b)' opacity='" + p.amount + "' fill='none' stroke-linecap='round'>" + [[p.c1, 110, 80, 18, '0 0;-70 24;30 -10;0 0'], [p.c2, 150, 90, 22, '0 0;60 -20;-40 16;0 0'], [p.c3, 80, 60, 26, '0 0;-40 -16;50 10;0 0']].map((b) =>
        "<path d='M-120 " + b[1] + ' C 80 ' + (b[1] - 90) + ', 260 ' + (b[1] + 70) + ', 460 ' + (b[1] - 40) + ' S 720 ' + (b[1] + 30) + ', 780 ' + b[1] + "' stroke='" + b[0] + "' stroke-width='" + b[2] + "'><animateTransform attributeName='transform' type='translate' values='" + b[4] + "' dur='" + d(b[3], p) + "' repeatCount='indefinite'/></path>").join('') +
      "</g><rect width='640' height='360' fill='url(#v)'/></svg>"
  });

  bg({
    id: 'bg-light-rays', name: 'Light Rays', ctl: 'imgBgRays',
    desc: 'Shafts of light fanning down from the top edge, slowly swaying and breathing.',
    props: [COL('c1', 'Ray colour', '#F7E7A6'), COL('c2', 'Glow colour', '#F5D66B'), COL('bg', 'Base', '#070A08'), SPEED, AMT('Rays', 12, 5, 22, 1)],
    presets: [pr('Morning', {}), pr('Cathedral', { c1: '#FFFFFF', c2: '#B9C6FF', bg: '#07080F', amount: 16 }), pr('Emerald', { c1: '#A8F0C8', c2: '#2F9E73', bg: '#03100A' }), pr('Sunset', { c1: '#FFC9A0', c2: '#FF7A45', bg: '#140805', speed: 0.6 })],
    build: (p) => { const n = Math.round(p.amount);
      return open("<defs><radialGradient id='r' cx='320' cy='-40' r='460' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='" + p.c1 + "' stop-opacity='.75'/><stop offset='1' stop-color='" + p.c1 + "' stop-opacity='0'/></radialGradient><filter id='b'><feGaussianBlur stdDeviation='6'/></filter><filter id='g' x='-50%' y='-50%' width='200%' height='200%'><feGaussianBlur stdDeviation='40'/></filter></defs>") + base(p.bg) +
        "<ellipse cx='320' cy='-10' rx='260' ry='80' fill='" + p.c2 + "' opacity='.45' filter='url(#g)'><animate attributeName='opacity' values='.35;.55;.35' dur='" + d(6, p) + "' repeatCount='indefinite'/></ellipse>" +
        "<g filter='url(#b)'><animateTransform attributeName='transform' type='rotate' values='-5 320 -40;5 320 -40;-5 320 -40' dur='" + d(16, p) + "' repeatCount='indefinite'/>" +
        Array.from({ length: n }, (_, i) => { const a = (-55 + (110 / (n - 1)) * i + (rnd(i) - 0.5) * 6) * Math.PI / 180, w = (2 + rnd(i, 2) * 5) * Math.PI / 180, L = 520;
          const pt = (ang) => (320 + Math.sin(ang) * L).toFixed(0) + ',' + (-40 + Math.cos(ang) * L).toFixed(0);
          return "<polygon points='320,-40 " + pt(a - w / 2) + ' ' + pt(a + w / 2) + "' fill='url(#r)' opacity='" + (0.35 + rnd(i, 3) * 0.5).toFixed(2) + "'><animate attributeName='opacity' values='" + (0.25 + rnd(i, 4) * 0.3).toFixed(2) + ';' + (0.6 + rnd(i, 5) * 0.4).toFixed(2) + ';' + (0.25 + rnd(i, 4) * 0.3).toFixed(2) +
            "' dur='" + d(3 + rnd(i, 6) * 5, p) + "' repeatCount='indefinite'/></polygon>"; }).join('') + '</g></svg>'; }
  });

  bg({
    id: 'bg-particles', name: 'Particles', ctl: 'imgBgParticles',
    desc: 'Tiny motes of light rising slowly and twinkling, like dust in a sunbeam.',
    props: [COL('c1', 'Colour 1', '#F5D66B'), COL('c2', 'Colour 2', '#F7F4EA'), COL('bg', 'Base', '#060A08'), SPEED, AMT('Particles', 90, 20, 180, 5)],
    presets: [pr('Fireflies', {}), pr('Snow', { c1: '#FFFFFF', c2: '#BFD7FF', bg: '#0A1020', amount: 140 }), pr('Plankton', { c1: '#4FF0D0', c2: '#3A7BFF', bg: '#020A12' }), pr('Embers', { c1: '#FF8A3D', c2: '#FFD27A', bg: '#100604', speed: 1.4, amount: 70 })],
    build: (p) => open() + base(p.bg) + Array.from({ length: Math.round(p.amount) }, (_, i) => { const x = (rnd(i) * 640).toFixed(0), r = (0.8 + rnd(i, 2) * 2).toFixed(1), du = 10 + rnd(i, 3) * 16;
      return "<circle cx='" + x + "' cy='380' r='" + r + "' fill='" + (i % 3 ? p.c1 : p.c2) + "'><animate attributeName='cy' values='380;-20' dur='" + d(du, p) + "' begin='-" + num(rnd(i, 4) * du / p.speed) + "s' repeatCount='indefinite'/>" +
        "<animate attributeName='opacity' values='.2;1;.2' dur='" + d(2 + rnd(i, 5) * 3, p) + "' repeatCount='indefinite'/></circle>"; }).join('') + '</svg>'
  });

  bg({
    id: 'bg-squares', name: 'Squares', ctl: 'imgBgSquares',
    desc: 'A fine grid where random squares light up and fade, like a quiet control room.',
    props: [COL('c1', 'Grid colour', '#2A3A31'), COL('c2', 'Highlight', '#F5D66B'), COL('bg', 'Base', '#070A08'), SPEED, AMT('Cell size', 40, 24, 72, 2)],
    presets: [pr('Control room', {}), pr('Blueprint', { c1: '#2B4C7E', c2: '#7FB3FF', bg: '#061224' }), pr('Paper', { c1: '#DAD3BF', c2: '#1F5A41', bg: '#F4F1E8' }), pr('Neon', { c1: '#2A1E3A', c2: '#FF4FD8', bg: '#0A0612', speed: 1.6 })],
    build: (p) => { const s = Math.round(p.amount), cols = Math.ceil(640 / s), rows = Math.ceil(360 / s);
      return open("<defs><pattern id='p' width='" + s + "' height='" + s + "' patternUnits='userSpaceOnUse'><path d='M" + s + ' 0H0V' + s + "' fill='none' stroke='" + p.c1 + "' stroke-width='1'/></pattern><radialGradient id='f'><stop offset='.4' stop-color='" + p.bg + "' stop-opacity='0'/><stop offset='1' stop-color='" + p.bg + "'/></radialGradient></defs>") + base(p.bg) +
        Array.from({ length: 26 }, (_, i) => { const cx = Math.floor(rnd(i) * cols), cy = Math.floor(rnd(i, 2) * rows);
          return "<rect x='" + (cx * s + 1) + "' y='" + (cy * s + 1) + "' width='" + (s - 1) + "' height='" + (s - 1) + "' fill='" + p.c2 + "' opacity='0'><animate attributeName='opacity' values='0;.75;0;0' keyTimes='0;0.15;0.5;1' dur='" + d(4 + rnd(i, 3) * 4, p) + "' begin='-" + num(rnd(i, 4) * 8 / p.speed) + "s' repeatCount='indefinite'/></rect>"; }).join('') +
        "<rect width='640' height='360' fill='url(#p)'/><rect width='640' height='360' fill='url(#f)'/></svg>"; }
  });

  bg({
    id: 'bg-dot-grid', name: 'Dot Grid', ctl: 'imgBgDots',
    desc: 'An even field of dots with a wave of colour rippling out from the centre.',
    props: [COL('c1', 'Dot colour', '#33413A'), COL('c2', 'Wave colour', '#F5D66B'), COL('bg', 'Base', '#070A08'), SPEED, AMT('Spacing', 28, 22, 44, 1)],
    presets: [pr('Pulse', {}), pr('Sonar', { c1: '#1C3448', c2: '#4FE0FF', bg: '#03101A' }), pr('Ink', { c1: '#D5CFBF', c2: '#101814', bg: '#F4F1E8' }), pr('Candy', { c1: '#3A2340', c2: '#FF8FB1', bg: '#120914', speed: 1.4 })],
    build: (p) => { const s = Math.round(p.amount), cols = Math.floor(640 / s), rows = Math.floor(360 / s), ox = (640 - (cols - 1) * s) / 2, oy = (360 - (rows - 1) * s) / 2; let o = '';
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = ox + i * s, y = oy + j * s, dist = Math.hypot(x - 320, y - 180);
        o += "<circle cx='" + x.toFixed(0) + "' cy='" + y.toFixed(0) + "' r='2' fill='" + p.c1 + "'><animate attributeName='fill' values='" + p.c1 + ';' + p.c2 + ';' + p.c1 + ';' + p.c1 + "' keyTimes='0;0.12;0.3;1' dur='" + d(3.2, p) + "' begin='" + num(dist / 260 / p.speed) + "s' repeatCount='indefinite'/></circle>"; }
      return open() + base(p.bg) + o + '</svg>'; }
  });

  bg({
    id: 'bg-threads', name: 'Threads', ctl: 'imgBgThreads',
    desc: 'Fine flowing lines weaving across the screen in a gentle wave, shading from one colour to another.',
    props: [COL('c1', 'Start colour', '#F5D66B'), COL('c2', 'End colour', '#62B5E5'), COL('bg', 'Base', '#060908'), SPEED, AMT('Lines', 14, 6, 26, 1)],
    presets: [pr('Silk thread', {}), pr('Signal', { c1: '#4FF0B5', c2: '#3A7BFF', bg: '#03070D' }), pr('Pencil', { c1: '#3B403C', c2: '#8E978F', bg: '#F4F1E8' }), pr('Magma', { c1: '#FF6B3D', c2: '#FFD27A', bg: '#0F0604', speed: 1.5, amount: 20 })],
    build: (p) => { const n = Math.round(p.amount);
      const wave = (k, ph) => { let s = 'M-20 ' + (180).toFixed(0); for (let x = -20; x <= 660; x += 20) { const y = 180 + Math.sin(x / 110 + ph + k * 0.18) * (60 + k * 3) + Math.sin(x / 47 + ph * 1.7) * 12 + (k - n / 2) * 6; s += ' L' + x + ' ' + y.toFixed(1); } return s; };
      return open("<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='" + p.c1 + "'/><stop offset='1' stop-color='" + p.c2 + "'/></linearGradient></defs>") + base(p.bg) + "<g fill='none' stroke='url(#g)' stroke-width='1.3'>" +
        Array.from({ length: n }, (_, k) => "<path d='" + wave(k, 0) + "' opacity='" + (0.25 + 0.75 * (1 - Math.abs(k - n / 2) / (n / 2))).toFixed(2) + "'><animate attributeName='d' values='" + wave(k, 0) + ';' + wave(k, Math.PI) + ';' + wave(k, 0) + "' dur='" + d(14, p) + "' repeatCount='indefinite'/></path>").join('') + '</g></svg>'; }
  });

  bg({
    id: 'bg-galaxy', name: 'Galaxy', ctl: 'imgBgGalaxy',
    desc: 'A slow-turning nebula with twinkling stars and the odd shooting star.',
    props: [COL('c1', 'Stars', '#FFFFFF'), COL('c2', 'Nebula 1', '#5B3FD9'), COL('c3', 'Nebula 2', '#F5D66B'), COL('bg', 'Space', '#03040A'), SPEED, AMT('Stars', 160, 60, 320, 10)],
    presets: [pr('Deep field', {}), pr('Emerald nebula', { c2: '#1F8A5B', c3: '#6FD39A', bg: '#020806' }), pr('Andromeda', { c2: '#C2185B', c3: '#62B5E5', bg: '#05030A' }), pr('Quiet', { c2: '#22303A', c3: '#3A4A55', bg: '#05070A', amount: 90, speed: 0.6 })],
    build: (p) => open("<defs><filter id='n' x='-50%' y='-50%' width='200%' height='200%'><feGaussianBlur stdDeviation='42'/></filter><linearGradient id='s' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='" + p.c1 + "' stop-opacity='0'/><stop offset='1' stop-color='" + p.c1 + "'/></linearGradient></defs>") + base(p.bg) +
      "<g filter='url(#n)' opacity='.75'><animateTransform attributeName='transform' type='rotate' values='0 320 180;360 320 180' dur='" + d(120, p) + "' repeatCount='indefinite'/><ellipse cx='250' cy='170' rx='190' ry='70' fill='" + p.c2 + "'/><ellipse cx='400' cy='200' rx='140' ry='60' fill='" + p.c3 + "' opacity='.6'/></g>" +
      Array.from({ length: Math.round(p.amount) }, (_, i) => { const tw = i % 3 === 0;
        return "<circle cx='" + (rnd(i) * 640).toFixed(0) + "' cy='" + (rnd(i, 2) * 360).toFixed(0) + "' r='" + (0.4 + rnd(i, 3) * 1.3).toFixed(1) + "' fill='" + p.c1 + "' opacity='" + (0.3 + rnd(i, 4) * 0.7).toFixed(2) + "'>" +
          (tw ? "<animate attributeName='opacity' values='.2;1;.2' dur='" + d(1.5 + rnd(i, 5) * 3, p) + "' repeatCount='indefinite'/>" : '') + '</circle>'; }).join('') +
      "<line x1='0' y1='0' x2='90' y2='0' stroke='url(#s)' stroke-width='2' stroke-linecap='round' opacity='0'><animateTransform attributeName='transform' type='translate' values='60 40;520 190;520 190' keyTimes='0;0.2;1' dur='" + d(6, p) + "' repeatCount='indefinite'/><animate attributeName='opacity' values='0;1;0;0' keyTimes='0;0.15;0.2;1' dur='" + d(6, p) + "' repeatCount='indefinite'/></line></svg>"
  });

  const GLYPHS = '01ZYX7#$%+=*TQ9';
  bg({
    id: 'bg-code-rain', name: 'Code Rain', ctl: 'imgBgCodeRain',
    desc: 'Columns of characters streaming down the screen with bright heads and fading tails.',
    props: [COL('c1', 'Head colour', '#E9FFE9'), COL('c2', 'Trail colour', '#2FD26B'), COL('bg', 'Base', '#020604'), SPEED, AMT('Columns', 30, 14, 52, 1)],
    presets: [pr('Classic', {}), pr('Butter', { c1: '#FFF6D6', c2: '#F5D66B', bg: '#060503' }), pr('Ice', { c1: '#E8F6FF', c2: '#4FB8FF', bg: '#02060C' }), pr('Alarm', { c1: '#FFE3E3', c2: '#FF3B5C', bg: '#080203', speed: 1.6 })],
    build: (p) => { const n = Math.round(p.amount), w = 640 / n;
      return open("<defs><linearGradient id='t' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + p.c2 + "' stop-opacity='0'/><stop offset='.85' stop-color='" + p.c2 + "'/><stop offset='1' stop-color='" + p.c1 + "'/></linearGradient></defs>") + base(p.bg) +
        "<g font-family='Consolas, Menlo, monospace' font-size='" + Math.round(Math.min(18, w * 0.9)) + "' fill='url(#t)' text-anchor='middle'>" + Array.from({ length: n }, (_, i) => { const len = 10 + Math.floor(rnd(i) * 14), du = 4 + rnd(i, 2) * 6, x = (i + 0.5) * w;
          return "<g><animateTransform attributeName='transform' type='translate' values='0 -" + len * 18 + ';0 ' + (360 + 20) + "' dur='" + d(du, p) + "' begin='-" + num(rnd(i, 3) * du / p.speed) + "s' repeatCount='indefinite'/><text x='" + x.toFixed(0) + "' y='0'>" +
            Array.from({ length: len }, (_, k) => "<tspan x='" + x.toFixed(0) + "' dy='18'>" + GLYPHS[Math.floor(rnd(i * 31 + k, 7) * GLYPHS.length)] + '</tspan>').join('') + '</text></g>'; }).join('') + '</g></svg>'; }
  });

  bg({
    id: 'bg-silk', name: 'Silk', ctl: 'imgBgSilk',
    desc: 'Folds of glossy fabric slowly shifting, with soft highlights along each fold.',
    props: [COL('c1', 'Colour 1', '#F5D66B'), COL('c2', 'Colour 2', '#2F7A55'), COL('c3', 'Colour 3', '#0E2A1D'), COL('bg', 'Base', '#08110C'), SPEED, AMT('Softness', 10, 2, 30, 1)],
    presets: [pr('Butter silk', {}), pr('Midnight', { c1: '#7FA6FF', c2: '#2B3E8C', c3: '#0B1230', bg: '#05081A' }), pr('Champagne', { c1: '#FFF2D6', c2: '#E8C890', c3: '#B08A55', bg: '#F4ECDD', amount: 16 }), pr('Velvet', { c1: '#FF6B9A', c2: '#8C1F4A', c3: '#2A0716', bg: '#12040A' })],
    build: (p) => { const band = (y, a, ph) => { let s = 'M-40 360 L-40 ' + y; for (let x = -40; x <= 680; x += 40) s += ' L' + x + ' ' + (y + Math.sin(x / 140 + ph) * a + Math.sin(x / 63 + ph * 2) * a * 0.25).toFixed(1); return s + ' L680 360Z'; };
      const layers = [[110, 50, 0, 'a'], [170, 44, 1.6, 'b'], [240, 36, 3.1, 'c']];
      return open("<defs><linearGradient id='a' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + p.c1 + "'/><stop offset='1' stop-color='" + p.c2 + "'/></linearGradient><linearGradient id='b' x1='1' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + p.c2 + "'/><stop offset='1' stop-color='" + p.c3 + "'/></linearGradient>" +
        "<linearGradient id='c' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='" + p.c3 + "'/><stop offset='1' stop-color='" + p.c2 + "'/></linearGradient><filter id='f' x='-10%' y='-20%' width='120%' height='140%'><feGaussianBlur stdDeviation='" + p.amount + "'/></filter></defs>") + base(p.bg) +
        "<g filter='url(#f)'>" + layers.map((l) => "<path fill='url(#" + l[3] + ")' d='" + band(l[0], l[1], l[2]) + "'><animate attributeName='d' values='" + band(l[0], l[1], l[2]) + ';' + band(l[0] + 14, l[1] * 0.8, l[2] + 1.4) + ';' + band(l[0], l[1], l[2]) + "' dur='" + d(16 + l[2] * 2, p) + "' repeatCount='indefinite'/></path>").join('') + '</g>' +
        "<g fill='none' stroke='#FFFFFF' stroke-opacity='.14' stroke-width='1.2'>" + layers.map((l) => { const top = band(l[0] - 4, l[1], l[2]).replace(/ L680 360Z$/, '').replace(/^M-40 360 L/, 'M'); const top2 = band(l[0] + 10, l[1] * 0.8, l[2] + 1.4).replace(/ L680 360Z$/, '').replace(/^M-40 360 L/, 'M');
          return "<path d='" + top + "'><animate attributeName='d' values='" + top + ';' + top2 + ';' + top + "' dur='" + d(16 + l[2] * 2, p) + "' repeatCount='indefinite'/></path>"; }).join('') + '</g></svg>'; }
  });

  bg({
    id: 'bg-ripple-grid', name: 'Ripple Grid', ctl: 'imgBgRipple',
    desc: 'A perspective-free grid with rings of light rippling out from the centre and fading at the edges.',
    props: [COL('c1', 'Grid colour', '#24332B'), COL('c2', 'Ripple colour', '#F5D66B'), COL('bg', 'Base', '#060908'), SPEED, AMT('Grid size', 32, 18, 64, 2)],
    presets: [pr('Radar', {}), pr('Tron', { c1: '#123548', c2: '#35E0FF', bg: '#020A10' }), pr('Graph paper', { c1: '#D9D2BD', c2: '#1F5A41', bg: '#F5F2E9' }), pr('Pink noise', { c1: '#2E1730', c2: '#FF5FA2', bg: '#0C050D', speed: 1.4 })],
    build: (p) => { const s = Math.round(p.amount);
      return open("<defs><pattern id='p' width='" + s + "' height='" + s + "' patternUnits='userSpaceOnUse' x='" + (320 % s) + "' y='" + (180 % s) + "'><path d='M" + s + ' 0H0V' + s + "' fill='none' stroke='" + p.c1 + "'/></pattern><radialGradient id='m'><stop offset='0' stop-color='#FFFFFF'/><stop offset='1' stop-color='#FFFFFF' stop-opacity='0'/></radialGradient><mask id='k'><rect width='640' height='360' fill='url(#m)'/></mask></defs>") + base(p.bg) +
        "<g mask='url(#k)'><rect width='640' height='360' fill='url(#p)'/>" + [0, 1, 2].map((i) => "<circle cx='320' cy='180' r='10' fill='none' stroke='" + p.c2 + "' stroke-width='2'><animate attributeName='r' values='10;340' dur='" + d(5, p) + "' begin='" + num(i * 5 / 3 / p.speed) + "s' repeatCount='indefinite'/>" +
          "<animate attributeName='stroke-opacity' values='.9;0' dur='" + d(5, p) + "' begin='" + num(i * 5 / 3 / p.speed) + "s' repeatCount='indefinite'/></circle>").join('') + "<circle cx='320' cy='180' r='5' fill='" + p.c2 + "'/></g></svg>"; }
  });

  bg({
    id: 'bg-beams', name: 'Beams', ctl: 'imgBgBeams',
    desc: 'Tall soft beams of light leaning across the screen and drifting side to side.',
    props: [COL('c1', 'Beam colour 1', '#F5D66B'), COL('c2', 'Beam colour 2', '#6FD39A'), COL('bg', 'Base', '#050806'), SPEED, AMT('Beams', 8, 3, 14, 1)],
    presets: [pr('Stage', {}), pr('Club', { c1: '#FF4FD8', c2: '#4F7BFF', bg: '#06030C', speed: 1.5 }), pr('Studio white', { c1: '#FFFFFF', c2: '#D6DCE4', bg: '#0B0C0E' }), pr('Lagoon', { c1: '#3EC7E0', c2: '#1E6FD9', bg: '#020814' })],
    build: (p) => { const n = Math.round(p.amount);
      return open("<defs><linearGradient id='v' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#FFFFFF' stop-opacity='0'/><stop offset='.5' stop-color='#FFFFFF'/><stop offset='1' stop-color='#FFFFFF' stop-opacity='0'/></linearGradient><mask id='mk'><rect x='-200' y='-200' width='1040' height='760' fill='url(#v)'/></mask>" +
        "<filter id='b' x='-50%' y='-10%' width='200%' height='120%'><feGaussianBlur stdDeviation='16'/></filter></defs>") + base(p.bg) + "<g transform='rotate(-14 320 180)' filter='url(#b)'>" +
        Array.from({ length: n }, (_, i) => { const x = -60 + (760 / n) * i + rnd(i) * 30, w = 26 + rnd(i, 2) * 50, dx = 30 + rnd(i, 3) * 50;
          return "<rect x='" + x.toFixed(0) + "' y='-160' width='" + w.toFixed(0) + "' height='680' fill='" + (i % 2 ? p.c2 : p.c1) + "' opacity='" + (0.25 + rnd(i, 4) * 0.4).toFixed(2) + "' mask='url(#mk)'><animate attributeName='x' values='" + x.toFixed(0) + ';' + (x + dx).toFixed(0) + ';' + x.toFixed(0) + "' dur='" + d(8 + rnd(i, 5) * 8, p) + "' repeatCount='indefinite'/></rect>"; }).join('') + '</g></svg>'; }
  });

  /* the five original wallpapers, now tunable */
  const hill = (y, a, f, ph) => { let s = 'M0 ' + y; for (let x = 0; x <= 640; x += 32) s += ' L' + x + ' ' + (y + a * Math.sin(x / 640 * Math.PI * f + ph)).toFixed(0); return s + ' L640 360 L0 360Z'; };
  bg({
    id: 'bg-dunes', name: 'Dusk Dunes', ctl: 'imgBgDunes', old: true,
    desc: 'Layered hills under a low sun. Works in light or dark, depending on the sky colour you pick.',
    props: [COL('c1', 'Sun', '#F5D66B'), COL('c2', 'Hills', '#1F5A41'), COL('bg', 'Sky', '#FBF4DC'), SPEED, AMT('Layers', 4, 2, 6, 1)],
    presets: [pr('Golden hour', {}), pr('Night walk', { c1: '#F3E7B5', c2: '#0B2418', bg: '#0B1A13' }), pr('Lavender', { c1: '#FFE6A8', c2: '#5B4A8C', bg: '#F1E8FA' }), pr('Desert', { c1: '#FFF1C9', c2: '#B5562E', bg: '#FCD9A8' })],
    build: (p) => { const n = Math.round(p.amount), L = [[190, 26, 2.2, 0.4], [226, 22, 2.8, 2.1], [262, 18, 1.8, 4], [300, 14, 3.2, 1.2], [324, 10, 2.5, 3], [344, 8, 3.6, 0.7]].slice(6 - n);
      return open("<defs><linearGradient id='sk' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + p.bg + "'/><stop offset='1' stop-color='" + mix(p.bg, p.c1, 0.45) + "'/></linearGradient><filter id='g' x='-50%' y='-50%' width='200%' height='200%'><feGaussianBlur stdDeviation='18'/></filter></defs><rect width='640' height='360' fill='url(#sk)'/>") +
        "<circle cx='420' cy='170' r='70' fill='" + p.c1 + "' opacity='.5' filter='url(#g)'><animate attributeName='r' values='66;80;66' dur='" + d(6, p) + "' repeatCount='indefinite'/></circle><circle cx='420' cy='170' r='54' fill='" + p.c1 + "'/>" +
        L.map((h, i) => "<path d='" + hill(h[0], h[1], h[2], h[3]) + "' fill='" + mix(p.c2, p.bg, 0.6 * (1 - (i + 1) / L.length)) + "'/>").join('') + '</svg>'; }
  });

  bg({
    id: 'bg-ribbons', name: 'Glass Ribbons', ctl: 'imgBgRibbons', old: true,
    desc: 'Two broad translucent ribbons drifting across a deep background, like a modern desktop wallpaper.',
    props: [COL('c1', 'Ribbon 1', '#F5D66B'), COL('c2', 'Ribbon 2', '#2F7A55'), COL('bg', 'Base', '#06120D'), SPEED, AMT('Blur', 6, 0, 16, 1)],
    presets: [pr('Butter glass', {}), pr('Ocean glass', { c1: '#62B5E5', c2: '#1E3FD9', bg: '#030817' }), pr('Peach', { c1: '#FFB38A', c2: '#FF5F8F', bg: '#14070B' }), pr('Frost', { c1: '#FFFFFF', c2: '#8FA3B8', bg: '#0C1117', amount: 12 })],
    build: (p) => open("<defs><linearGradient id='r1' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + p.c1 + "'/><stop offset='1' stop-color='" + p.c1 + "' stop-opacity='0'/></linearGradient><linearGradient id='r2' x1='1' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + p.c2 + "'/><stop offset='1' stop-color='" + p.c2 + "' stop-opacity='.15'/></linearGradient><filter id='rb'><feGaussianBlur stdDeviation='" + p.amount + "'/></filter></defs>") + base(p.bg) +
      "<g filter='url(#rb)' fill-opacity='.85'><path d='M-40 260 C120 120 260 320 420 170 S640 60 700 120 L700 190 C600 140 520 260 400 250 S120 330 -40 330Z' fill='url(#r1)'><animateTransform attributeName='transform' type='translate' values='0 0;-30 14;0 0' dur='" + d(14, p) + "' repeatCount='indefinite'/></path>" +
      "<path d='M-40 120 C80 40 240 200 380 110 S600 10 700 40 L700 90 C580 70 500 200 360 180 S100 150 -40 200Z' fill='url(#r2)'><animateTransform attributeName='transform' type='translate' values='0 0;26 -10;0 0' dur='" + d(16, p) + "' repeatCount='indefinite'/></path></g></svg>"
  });

  bg({
    id: 'bg-grain', name: 'Grain Gradient', ctl: 'imgBgGrain', old: true,
    desc: 'Two warm pools of colour that slowly drift, with fine film grain on top. Calm behind dashboards.',
    props: [COL('c1', 'Colour 1', '#F5D66B'), COL('c2', 'Colour 2', '#6FA88A'), COL('bg', 'Base', '#F3EEDC'), SPEED, AMT('Grain', 0.22, 0, 0.5, 0.01)],
    presets: [pr('Oat milk', {}), pr('Forest floor', { c1: '#F5D66B', c2: '#2F7A55', bg: '#0B1A13', amount: 0.18 }), pr('Blush', { c1: '#FFB3C7', c2: '#B9A6FF', bg: '#FBF1F3' }), pr('Dusk', { c1: '#FF8A5B', c2: '#5B3FD9', bg: '#120B1A', amount: 0.3 })],
    build: (p) => open("<defs><radialGradient id='g1' cx='.2' cy='.2' r='.7'><stop offset='0' stop-color='" + p.c1 + "'/><stop offset='1' stop-color='" + p.c1 + "' stop-opacity='0'/><animate attributeName='cx' values='.2;.35;.2' dur='" + d(14, p) + "' repeatCount='indefinite'/></radialGradient>" +
      "<radialGradient id='g2' cx='.85' cy='.85' r='.7'><stop offset='0' stop-color='" + p.c2 + "'/><stop offset='1' stop-color='" + p.c2 + "' stop-opacity='0'/><animate attributeName='cy' values='.85;.65;.85' dur='" + d(12, p) + "' repeatCount='indefinite'/></radialGradient>" +
      "<filter id='gn'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0'/></filter></defs>") + base(p.bg) +
      "<rect width='640' height='360' fill='url(#g1)'/><rect width='640' height='360' fill='url(#g2)'/><rect width='640' height='360' filter='url(#gn)' opacity='" + p.amount + "'/></svg>"
  });

  bg({
    id: 'bg-contours', name: 'Contour Map', ctl: 'imgBgContours', old: true,
    desc: 'Fine contour rings like a survey map, turning very slowly. Reads as land and site work without a photo.',
    props: [COL('c1', 'Line colour', '#F5D66B'), COL('bg', 'Base', '#07130E'), SPEED, AMT('Rings', 11, 5, 18, 1)],
    presets: [pr('Survey', {}), pr('Ordnance', { c1: '#B8774A', bg: '#F6F1E4' }), pr('Seabed', { c1: '#4FE0FF', bg: '#031018' }), pr('Chalk', { c1: '#FFFFFF', bg: '#1B1D1C', amount: 15 })],
    build: (p) => { const n = Math.round(p.amount);
      const rings = Array.from({ length: n }, (_, k) => { const r = 24 + k * 30; let s = ''; for (let a = 0; a <= 360; a += 12) { const rad = a * Math.PI / 180, rr = r * (1 + 0.12 * Math.sin(rad * 3 + k * 0.6) + 0.06 * Math.cos(rad * 5 - k)); s += (a ? 'L' : 'M') + (440 + rr * Math.cos(rad)).toFixed(0) + ' ' + (150 + rr * 0.78 * Math.sin(rad)).toFixed(0); } return s + 'Z'; });
      return open() + base(p.bg) + "<g fill='none' stroke='" + p.c1 + "'><animateTransform attributeName='transform' type='rotate' values='0 440 150;360 440 150' dur='" + d(240, p) + "' repeatCount='indefinite'/>" +
        rings.map((s, i) => "<path d='" + s + "' stroke-opacity='" + Math.max(0.08, 0.6 - i * 0.035).toFixed(2) + "' stroke-width='" + (i % 4 === 0 ? 1.6 : 0.9) + "'/>").join('') + '</g></svg>'; }
  });

  bg({
    id: 'bg-halo', name: 'Halo Rings', ctl: 'imgBgHalo', old: true,
    desc: 'A warm glow with rings slowly radiating out from the centre, like a launch-event backdrop.',
    props: [COL('c1', 'Glow colour', '#F5D66B'), COL('bg', 'Base', '#0E1A14'), SPEED, AMT('Rings', 3, 1, 6, 1)],
    presets: [pr('Keynote', {}), pr('Arctic', { c1: '#9FE7FF', bg: '#04101A' }), pr('Rose gold', { c1: '#FFB7A0', bg: '#1A0D0B' }), pr('Lime', { c1: '#C6FF4F', bg: '#070A03', speed: 1.4, amount: 5 })],
    build: (p) => { const n = Math.round(p.amount);
      return open("<defs><radialGradient id='hg' cx='.5' cy='.5' r='.5'><stop offset='0' stop-color='" + p.c1 + "' stop-opacity='.75'/><stop offset='1' stop-color='" + p.c1 + "' stop-opacity='0'/></radialGradient></defs>") + base(p.bg) + "<circle cx='320' cy='180' r='150' fill='url(#hg)'/>" +
        Array.from({ length: n }, (_, i) => "<circle cx='320' cy='180' r='40' fill='none' stroke='" + p.c1 + "' stroke-width='1.5'><animate attributeName='r' values='40;260' dur='" + d(6, p) + "' begin='" + num(i * 6 / n / p.speed) + "s' repeatCount='indefinite'/><animate attributeName='stroke-opacity' values='.7;0' dur='" + d(6, p) + "' begin='" + num(i * 6 / n / p.speed) + "s' repeatCount='indefinite'/></circle>").join('') +
        "<circle cx='320' cy='180' r='22' fill='" + p.c1 + "'/></svg>"; }
  });
})();
