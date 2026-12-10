/* YAMLbits — Animations, Micro Interactions and new Components. All original. */
(function () {
  'use strict';
  const { E, dv, items, svg, svgStatic, comp, q, xesc, fxXesc, num } = ZB;
  const { cnt, txt, btn, gal, img } = E;
  const SANS = 'Segoe UI, -apple-system, Inter, Helvetica, Arial, sans-serif';
  const TW = (d) => dv((c) => c.tw - (d || 0), d ? 'Parent.TemplateWidth - ' + d : 'Parent.TemplateWidth');
  const CX = (w) => dv((c) => (c.tw - w) / 2, '(Parent.TemplateWidth - ' + w + ') / 2');
  const F = (k) => dv((c) => c.d[k], 'ThisItem.' + k);
  const head = (w, h) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + ' ' + h + "'>";
  const C = (k, label, def) => ({ k, label, type: 'color', def });
  const R = (k, label, def, min, max, step) => ({ k, label, type: 'range', def, min, max, step: step || 0.1 });
  const S = (k, label, def, options) => ({ k, label, type: 'select', def, options });
  const T = (k, label, def) => ({ k, label, type: 'text', def });
  const uri = (m) => 'data:image/svg+xml;utf8,' + encodeURIComponent(m);
  // a Power Fx image that changes whenever `counter` changes, so a one-shot animation replays on each tap
  const keyed = (markup, counter) => '"data:image/svg+xml;utf8," & EncodeUrl("' + markup.replace('</svg>', '<!--" & ' + counter + ' & "--></svg>') + '")';

  /* ================= ANIMATIONS ================= */

  comp({
    id: 'star-border', name: 'Star Border', cat: 'Animations', isNew: true, w: 260, h: 90,
    desc: 'A dark button with two points of light chasing round its edge. Draws the eye to one main action.',
    props: [T('label', 'Label', 'Get started'), C('glow', 'Light colour', '#F5D66B'), C('fill', 'Button colour', '#0C0F0D'), C('ink', 'Text colour', '#F7F4EA'), R('speed', 'Seconds per lap', 3, 1, 8)],
    ui: (t, p) => {
      const ring = (extra) => "<rect x='10' y='10' width='240' height='70' rx='20' fill='none' stroke='" + p.glow + "' pathLength='100' stroke-dasharray='12 38' stroke-linecap='round'" + extra +
        "><animate attributeName='stroke-dashoffset' values='0;-100' dur='" + num(p.speed) + "s' repeatCount='indefinite'/></rect>";
      const s = svgStatic(head(260, 90) + "<defs><filter id='gl' x='-20%' y='-50%' width='140%' height='200%'><feGaussianBlur stdDeviation='4'/></filter></defs><rect x='10' y='10' width='240' height='70' rx='20' fill='" + p.fill +
        "' stroke='#FFFFFF' stroke-opacity='.1'/>" + ring(" stroke-width='6' filter='url(#gl)' opacity='.8'") + ring(" stroke-width='2'") + '</svg>');
      return cnt('cntStarBorder', 0, 0, 260, 90, {}, [img('imgStarBorder', 0, 0, 260, 90, s), btn('btnStarBorder', 10, 10, 240, 70, p.label, { app: 'Transparent', color: p.ink, r: 20, size: 17, onSelect: 'Notify("Let’s go", NotificationType.Information)' })]);
    }
  });

  comp({
    id: 'electric-border', name: 'Electric Border', cat: 'Animations', isNew: true, w: 320, h: 220,
    desc: 'A card outlined by a crackling, glowing line. Use it to mark one live or featured item.',
    props: [C('glow', 'Line colour', '#62B5E5'), R('speed', 'Crackle speed (s)', 1.2, 0.4, 4), R('amount', 'Intensity', 7, 2, 14, 1), T('title', 'Title', 'Live job'), T('body', 'Text', 'Engineer on site at Riverside Depot. Updates every minute.')],
    ui: (t, p) => {
      const s = svgStatic(head(320, 220) + "<defs><filter id='el' x='-10%' y='-10%' width='120%' height='120%'><feTurbulence type='turbulence' baseFrequency='0.025' numOctaves='2' seed='4' result='n'><animate attributeName='baseFrequency' values='0.02;0.04;0.025;0.02' dur='" + num(p.speed) +
        "s' repeatCount='indefinite'/></feTurbulence><feDisplacementMap in='SourceGraphic' in2='n' scale='" + p.amount + "' xChannelSelector='R' yChannelSelector='G'/></filter><filter id='bl' x='-20%' y='-20%' width='140%' height='140%'><feGaussianBlur stdDeviation='8'/></filter></defs>" +
        "<rect x='16' y='16' width='288' height='188' rx='22' fill='#0B0E0C'/><rect x='16' y='16' width='288' height='188' rx='22' fill='none' stroke='" + p.glow + "' stroke-width='5' opacity='.55' filter='url(#bl)'/>" +
        "<rect x='16' y='16' width='288' height='188' rx='22' fill='none' stroke='" + p.glow + "' stroke-width='2' filter='url(#el)'/></svg>");
      return cnt('cntElectric', 0, 0, 320, 220, {}, [
        img('imgElectric', 0, 0, 320, 220, s),
        txt('txtElectricChip', 36, 38, 54, 22, 'LIVE', { size: 11, weight: 'Bold', align: 'Center', mid: 1, r: 11, fill: p.glow, color: '#0B0E0C' }),
        txt('txtElectricTitle', 36, 72, 250, 30, p.title, { size: 22, weight: 'Bold', color: '#F7F4EA' }),
        txt('txtElectricBody', 36, 106, 250, 66, p.body, { size: 14, color: '#AAB3AC' })
      ]);
    }
  });

  comp({
    id: 'glare-card', name: 'Glare Card', cat: 'Animations', isNew: true, w: 320, h: 200,
    desc: 'A rich gradient card with a sheet of light gliding across it every few seconds, like glossy plastic.',
    props: [C('c1', 'Top colour', '#2F7A55'), C('c2', 'Bottom colour', '#0E1A14'), R('glare', 'Glare strength', 0.35, 0.1, 0.8, 0.05), R('speed', 'Cycle (s)', 4, 2, 10, 0.5), T('title', 'Title', 'Gold member'), T('body', 'Text', 'Priority call-outs · 2026')],
    ui: (t, p) => {
      const s = svgStatic(head(320, 200) + "<defs><linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + p.c1 + "'/><stop offset='1' stop-color='" + p.c2 + "'/></linearGradient>" +
        "<linearGradient id='gl' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#FFFFFF' stop-opacity='0'/><stop offset='.5' stop-color='#FFFFFF' stop-opacity='" + p.glare + "'/><stop offset='1' stop-color='#FFFFFF' stop-opacity='0'/></linearGradient>" +
        "<clipPath id='cp'><rect width='320' height='200' rx='" + t.R + "'/></clipPath></defs><g clip-path='url(#cp)'><rect width='320' height='200' fill='url(#bg)'/><circle cx='280' cy='30' r='90' fill='#FFFFFF' fill-opacity='.06'/>" +
        "<polygon points='0,-40 120,-40 40,240 -80,240' fill='url(#gl)'><animateTransform attributeName='transform' type='translate' values='-160 0;460 0;460 0' keyTimes='0;0.35;1' dur='" + num(p.speed) + "s' repeatCount='indefinite'/></polygon></g></svg>");
      return cnt('cntGlare', 0, 0, 320, 200, { r: '{R}', shadow: 'Regular' }, [
        img('imgGlare', 0, 0, 320, 200, s, { fit: 'Fill' }),
        txt('txtGlareMark', 24, 24, 36, 36, 'Z', { size: 18, weight: 'Bold', align: 'Center', mid: 1, r: 10, fill: '#F5D66B', color: '#101814' }),
        txt('txtGlareTitle', 24, 120, 272, 30, p.title, { size: 22, weight: 'Bold', color: '#FFFFFF' }),
        txt('txtGlareBody', 24, 152, 272, 22, p.body, { size: 14, color: '#FFFFFF', fx: {} })
      ]);
    }
  });

  comp({
    id: 'spotlight-card', name: 'Spotlight Card', cat: 'Animations', isNew: true, w: 320, h: 200,
    desc: 'A dark card with a soft pool of coloured light wandering slowly across it.',
    props: [C('glow', 'Light colour', '#F5D66B'), R('amount', 'Light strength', 0.35, 0.1, 0.8, 0.05), R('speed', 'Wander time (s)', 7, 3, 16, 0.5), T('title', 'Title', 'Weekly report'), T('body', 'Text', '23 sites visited, 4 snags closed and 1 overdue.')],
    ui: (t, p) => {
      const s = svgStatic(head(320, 200) + "<defs><radialGradient id='sp'><stop offset='0' stop-color='" + p.glow + "' stop-opacity='" + p.amount + "'/><stop offset='1' stop-color='" + p.glow + "' stop-opacity='0'/></radialGradient>" +
        "<clipPath id='cp'><rect x='1' y='1' width='318' height='198' rx='" + t.R + "'/></clipPath></defs><rect x='1' y='1' width='318' height='198' rx='" + t.R + "' fill='#0B0E0C' stroke='#FFFFFF' stroke-opacity='.1'/>" +
        "<g clip-path='url(#cp)'><circle r='150' fill='url(#sp)'><animate attributeName='cx' values='60;260;220;80;60' dur='" + num(p.speed) + "s' repeatCount='indefinite'/><animate attributeName='cy' values='40;60;170;150;40' dur='" + num(p.speed) + "s' repeatCount='indefinite'/></circle></g></svg>");
      return cnt('cntSpotlight', 0, 0, 320, 200, {}, [
        img('imgSpotlight', 0, 0, 320, 200, s),
        txt('txtSpotTitle', 26, 28, 268, 30, p.title, { size: 22, weight: 'Bold', color: '#F7F4EA' }),
        txt('txtSpotBody', 26, 64, 268, 60, p.body, { size: 14, color: '#AAB3AC' }),
        btn('btnSpotOpen', 26, 140, 120, 38, 'Open report', { base: '#F7F4EA', color: '#101814', r: 19, size: 14 })
      ]);
    }
  });

  comp({
    id: 'metaballs', name: 'Metaballs', cat: 'Animations', isNew: true, w: 320, h: 220,
    desc: 'Liquid blobs that merge and split as they drift. A playful loader or empty-state backdrop.',
    props: [C('c1', 'Colour 1', '#F5D66B'), C('c2', 'Colour 2', '#6FD39A'), R('speed', 'Speed', 1, 0.4, 3)],
    ui: (t, p) => {
      const d = (x) => num(x / p.speed);
      const balls = [[160, 110, 34, '160;210;160', '110;80;110', 6], [120, 100, 26, '120;90;150;120', '100;140;120;100', 7], [200, 120, 24, '200;230;180;200', '120;100;150;120', 5], [160, 80, 18, '160;130;190;160', '80;60;90;80', 4], [150, 140, 20, '150;180;120;150', '140;160;130;140', 8]];
      const s = svgStatic(head(320, 220) + "<defs><linearGradient id='mg' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + p.c1 + "'/><stop offset='1' stop-color='" + p.c2 + "'/></linearGradient>" +
        "<filter id='goo'><feGaussianBlur in='SourceGraphic' stdDeviation='9' result='b'/><feColorMatrix in='b' values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9' result='g'/><feComposite in='SourceGraphic' in2='g' operator='atop'/></filter></defs>" +
        "<g filter='url(#goo)' fill='url(#mg)'>" + balls.map((b) => "<circle cx='" + b[0] + "' cy='" + b[1] + "' r='" + b[2] + "'><animate attributeName='cx' values='" + b[3] + "' dur='" + d(b[5]) + "s' repeatCount='indefinite'/><animate attributeName='cy' values='" + b[4] + "' dur='" + d(b[5] * 0.8) + "s' repeatCount='indefinite'/></circle>").join('') + '</g></svg>');
      return img('imgMetaballs', 0, 0, 320, 220, s);
    }
  });

  comp({
    id: 'noise-overlay', name: 'Noise Overlay', cat: 'Animations', isNew: true, w: 640, h: 360, wide: true,
    desc: 'Fine film grain to lay over a whole screen. Sits on top, lets taps through via a transparent image, and makes flat colour feel printed.',
    props: [R('opacity', 'Strength', 0.14, 0.04, 0.4, 0.01), R('amount', 'Grain size', 0.85, 0.3, 1.6, 0.05), S('anim', 'Motion', 'Animated', ['Animated', 'Still'])],
    ui: (t, p) => {
      const s = svgStatic("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360' preserveAspectRatio='xMidYMid slice'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='" + p.amount + "' numOctaves='2' seed='1' stitchTiles='stitch'>" +
        (p.anim === 'Animated' ? "<animate attributeName='seed' values='1;2;3;4;5;6' dur='0.6s' calcMode='discrete' repeatCount='indefinite'/>" : '') +
        "</feTurbulence><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.2 -0.25'/></filter><rect width='640' height='360' filter='url(#n)' opacity='" + p.opacity + "'/></svg>");
      return img('imgNoise', 0, 0, 640, 360, s, { fit: 'Fill', full: true, pvR: 16 });
    }
  });

  comp({
    id: 'logo-loop', name: 'Logo Loop', cat: 'Animations', isNew: true, w: 640, h: 120,
    desc: 'An endless strip of client or partner names in soft pills, fading out at both edges.',
    props: [T('items', 'Names (comma separated)', 'Contoso,Fabrikam,Northwind,Tailspin,Woodgrove,Litware'), C('ink', 'Text colour', '#F7F4EA'), R('speed', 'Seconds per loop', 18, 6, 40, 1)],
    ui: (t, p) => {
      const names = p.items.split(',').map((x) => x.trim()).filter(Boolean);
      let x = 0; const pills = names.map((nm) => { const w = Math.round(nm.length * 9.2 + 44); const r = "<g transform='translate(" + x + " 0)'><rect y='38' width='" + w + "' height='44' rx='22' fill='" + p.ink + "' fill-opacity='.07' stroke='" + p.ink + "' stroke-opacity='.12'/>" +
        "<circle cx='22' cy='60' r='5' fill='" + p.ink + "' fill-opacity='.5'/><text x='34' y='66' font-family='" + SANS + "' font-size='16' font-weight='600' fill='" + p.ink + "'>" + xesc(nm) + '</text></g>'; x += w + 14; return r; }).join('');
      const L = Math.max(x, 1), reps = Math.ceil(640 / L) + 1;
      const s = svgStatic(head(640, 120) + "<defs><linearGradient id='fade' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#FFFFFF' stop-opacity='0'/><stop offset='.12' stop-color='#FFFFFF'/><stop offset='.88' stop-color='#FFFFFF'/><stop offset='1' stop-color='#FFFFFF' stop-opacity='0'/></linearGradient>" +
        "<mask id='m'><rect width='640' height='120' fill='url(#fade)'/></mask></defs><g mask='url(#m)'><g><animateTransform attributeName='transform' type='translate' values='0 0;-" + L + " 0' dur='" + num(p.speed) + "s' repeatCount='indefinite'/>" +
        Array.from({ length: reps }, (_, k) => "<g transform='translate(" + k * L + " 0)'>" + pills + '</g>').join('') + '</g></g></svg>');
      return img('imgLogoLoop', 0, 0, 640, 120, s);
    }
  });

  /* ================= MICRO INTERACTIONS ================= */

  const heartPath = 'M20 33s-12-7.4-12-16a7 7 0 0 1 12-4.8A7 7 0 0 1 32 17c0 8.6-12 16-12 16z';
  const heartSvg = (col, loop, outline) => {
    if (outline) return head(40, 40) + "<path d='" + heartPath + "' fill='none' stroke='" + outline + "' stroke-width='2.4' stroke-linejoin='round'/></svg>";
    const rep = loop ? " repeatCount='indefinite'" : " fill='freeze'", dur = loop ? '1.6s' : '0.7s';
    const kt = loop ? "keyTimes='0;0.25;1'" : "keyTimes='0;0.55;1'";
    return head(40, 40) + "<circle cx='20' cy='20' r='4' fill='none' stroke='" + col + "' stroke-width='3' opacity='0'><animate attributeName='r' values='4;19;19' " + kt + " dur='" + dur + "'" + rep + "/><animate attributeName='opacity' values='.8;0;0' " + kt + " dur='" + dur + "'" + rep + '/></circle>' +
      Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, x1 = 20 + Math.cos(a) * 10, y1 = 20 + Math.sin(a) * 10, x2 = 20 + Math.cos(a) * 19, y2 = 20 + Math.sin(a) * 19;
        return "<circle r='2' fill='" + (i % 2 ? '#F5D66B' : col) + "' opacity='0'><animate attributeName='cx' values='" + x1.toFixed(1) + ';' + x2.toFixed(1) + ';' + x2.toFixed(1) + "' " + kt + " dur='" + dur + "'" + rep + "/><animate attributeName='cy' values='" + y1.toFixed(1) + ';' + y2.toFixed(1) + ';' + y2.toFixed(1) + "' " + kt + " dur='" + dur + "'" + rep +
          "/><animate attributeName='opacity' values='1;0;0' " + kt + " dur='" + dur + "'" + rep + '/></circle>'; }).join('') +
      "<g transform='translate(20 21)'><g><animateTransform attributeName='transform' type='scale' values='0.3;1.25;1' keyTimes='0;0.3;1' dur='" + (loop ? '1.6s' : '0.45s') + "'" + rep + "/><path transform='translate(-20 -21)' d='" + heartPath + "' fill='" + col + "'/></g></g></svg>";
  };
  comp({
    id: 'like-heart', name: 'Like Heart', cat: 'Micro Interactions', isNew: true, w: 150, h: 64,
    desc: 'Tap to like: the heart pops, a ring and sparks burst out and the count goes up. Tap again to undo.',
    props: [C('heart', 'Heart colour', '#FF4D6D')],
    ui: (t, p) => cnt('cntLike', 0, 0, 150, 64, { fill: '{S}', r: 32, shadow: 'Light' }, [
      img('imgLikeHeart', 14, 12, 40, 40, { uri: uri(heartSvg(p.heart, true)), fx: 'If(@locLiked, ' + keyed(heartSvg(p.heart, false), '@locLikeTaps') + ', "data:image/svg+xml;utf8," & EncodeUrl("' + heartSvg(p.heart, false, t.M) + '"))' }),
      txt('txtLikeCount', 62, 0, 70, 64, dv('25', 'If(@locLiked, 25, 24)'), { size: 18, weight: 'Semibold', mid: 1 }),
      btn('btnLikeHit', 0, 0, 150, 64, '', { app: 'Transparent', r: 32, label: q('Like'), onSelect: 'UpdateContext({@locLiked: !@locLiked, @locLikeTaps: @locLikeTaps + 1})' })
    ])
  });

  const checkSvg = (t, on, loop) => {
    if (!on) return head(28, 28) + "<rect x='2' y='2' width='24' height='24' rx='8' fill='none' stroke='" + t.M + "' stroke-opacity='.6' stroke-width='2'/></svg>";
    const rep = loop ? " repeatCount='indefinite'" : " fill='freeze'", d = loop ? '1.8s' : '0.6s';
    return head(28, 28) + "<g transform='translate(14 14)'><g><animateTransform attributeName='transform' type='scale' values='0.6;1.15;0.95;1;1' keyTimes='0;0.3;0.5;0.65;1' dur='" + d + "'" + rep + "/><rect x='-12' y='-12' width='24' height='24' rx='8' fill='" + t.A + "'/></g></g>" +
      "<path d='M8 14.5l4 4 8-9' fill='none' stroke='" + t.Ai + "' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round' pathLength='100' stroke-dasharray='100' stroke-dashoffset='100'><animate attributeName='stroke-dashoffset' values='100;100;0;0' keyTimes='0;0.25;0.6;1' dur='" + d + "'" + rep + '/></path></svg>';
  };
  comp({
    id: 'spring-check', name: 'Spring Check', cat: 'Micro Interactions', isNew: true, w: 320, h: 64,
    desc: 'A checkbox row where the box springs and the tick draws itself in when you tick it.',
    ui: (t) => cnt('cntSpringCheck', 0, 0, 320, 64, { fill: '{S}', r: '{Ri}', shadow: 'Light' }, [
      img('imgSpringCheck', 18, 18, 28, 28, { uri: uri(checkSvg(t, true, true)), fx: 'If(@locChecked, ' + keyed(checkSvg(t, true, false), '@locCheckTaps') + ', "data:image/svg+xml;utf8," & EncodeUrl("' + checkSvg(t, false) + '"))' }),
      txt('txtSpringLabel', 60, 0, 240, 64, 'Lock-out tag applied', { mid: 1, color: dv('{M}', 'If(@locChecked, {M}, {T})') }),
      btn('btnSpringHit', 0, 0, 320, 64, '', { app: 'Transparent', r: '{Ri}', label: q('Lock-out tag applied'), onSelect: 'UpdateContext({@locChecked: !@locChecked, @locCheckTaps: @locCheckTaps + 1})' })
    ])
  });

  const bellPath = 'M20 7a8 8 0 0 0-8 8v6l-3 4h22l-3-4v-6a8 8 0 0 0-8-8z';
  const bellSvg = (t, on, loop) => {
    if (!on) return head(40, 40) + "<path d='" + bellPath + "' fill='none' stroke='" + t.M + "' stroke-width='2.2' stroke-linejoin='round'/><path d='M17 29a3 3 0 0 0 6 0' fill='none' stroke='" + t.M + "' stroke-width='2.2' stroke-linecap='round'/><path d='M8 8l24 24' stroke='" + t.M + "' stroke-width='2.4' stroke-linecap='round'/></svg>";
    const rep = loop ? " repeatCount='indefinite'" : " fill='freeze'";
    return head(40, 40) + "<g><animateTransform attributeName='transform' type='rotate' values='0 20 6;20 20 6;-16 20 6;12 20 6;-8 20 6;4 20 6;0 20 6;0 20 6' keyTimes='0;0.08;0.18;0.28;0.38;0.48;0.58;1' dur='" + (loop ? '2.2s' : '1.3s') + "'" + rep + "/>" +
      "<path d='" + bellPath + "' fill='" + t.A + "'/><path d='M17 29a3 3 0 0 0 6 0' fill='none' stroke='" + t.AS + "' stroke-width='2.4' stroke-linecap='round'/></g><circle cx='30' cy='9' r='4' fill='" + t.N + "'/></svg>";
  };
  comp({
    id: 'bell-toggle', name: 'Bell Toggle', cat: 'Micro Interactions', isNew: true, w: 340, h: 76,
    desc: 'Notification switch where the bell rings when turned on and gets a slash when muted.',
    ui: (t) => cnt('cntBell', 0, 0, 340, 76, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
      img('imgBell', 16, 18, 40, 40, { uri: uri(bellSvg(t, true, true)), fx: 'If(@locBellOn, ' + keyed(bellSvg(t, true, false), '@locBellTaps') + ', "data:image/svg+xml;utf8," & EncodeUrl("' + bellSvg(t, false) + '"))' }),
      txt('txtBellTitle', 70, 14, 180, 22, 'Job alerts', { weight: 'Semibold' }),
      txt('txtBellSub', 70, 38, 190, 20, dv('You’ll hear about new jobs', 'If(@locBellOn, "You’ll hear about new jobs", "Muted")'), { size: 13, color: '{M}' }),
      txt('txtBellState', 262, 22, 62, 32, dv('On', 'If(@locBellOn, "On", "Off")'), { size: 13, weight: 'Semibold', align: 'Center', mid: 1, r: 16, fill: dv('{A}', 'If(@locBellOn, {A}, {U})'), color: dv('{Ai}', 'If(@locBellOn, {Ai}, {M})') }),
      btn('btnBellHit', 0, 0, 340, 76, '', { app: 'Transparent', r: '{R}', label: q('Job alerts'), onSelect: 'UpdateContext({@locBellOn: !@locBellOn, @locBellTaps: @locBellTaps + 1})' })
    ])
  });

  const sparkSvg = (col, loop) => {
    const rep = loop ? " repeatCount='indefinite'" : " fill='freeze'", d = loop ? '1.4s' : '0.55s', kt = loop ? "keyTimes='0;0.4;1'" : "keyTimes='0;0.9;1'";
    return head(240, 140) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, r1 = 34, r2 = 64, cx = 120, cy = 70;
      const p = (r) => (cx + Math.cos(a) * r * 1.5).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1);
      return "<path d='M" + p(r1) + ' L' + p(r2) + "' stroke='" + col + "' stroke-width='3' stroke-linecap='round' pathLength='100' stroke-dasharray='30 100' stroke-dashoffset='30' opacity='0'>" +
        "<animate attributeName='stroke-dashoffset' values='30;-70;-70' " + kt + " dur='" + d + "'" + rep + "/><animate attributeName='opacity' values='1;1;0' " + kt + " dur='" + d + "'" + rep + '/></path>'; }).join('') + '</svg>';
  };
  comp({
    id: 'click-spark', name: 'Click Spark', cat: 'Micro Interactions', isNew: true, w: 240, h: 140,
    desc: 'A button that throws a ring of sparks every time it is tapped. The burst replays on each tap.',
    props: [C('spark', 'Spark colour', '#F5D66B'), T('label', 'Label', 'Tap me')],
    ui: (t, p) => cnt('cntClickSpark', 0, 0, 240, 140, {}, [
      img('imgClickSpark', 0, 0, 240, 140, { uri: uri(sparkSvg(p.spark, true)), fx: 'If(@locSparks > 0, ' + keyed(sparkSvg(p.spark, false), '@locSparks') + ', "")' }),
      btn('btnClickSpark', 64, 48, 112, 44, p.label, { r: 22, onSelect: 'UpdateContext({@locSparks: @locSparks + 1})' })
    ])
  });

  /* ================= NEW COMPONENTS ================= */

  const STEPS = ['Site', 'Hazards', 'Photos', 'Sign'];
  comp({
    id: 'stepper', name: 'Step Wizard', cat: 'Controls', isNew: true, w: 380, h: 300,
    desc: 'Four-step form header with ticked, current and upcoming steps, a title and body per step, and Back / Continue.',
    ui: () => {
      const st = 'Coalesce(@locStep, 1)', cur = 1;
      const fill = dv((c) => (c.d.Id < cur ? '{A}' : c.d.Id === cur ? '{T}' : '{U}'), 'If(ThisItem.Id < ' + st + ', {A}, ThisItem.Id = ' + st + ', {T}, {U})');
      return cnt('cntStepper', 0, 0, 380, 300, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        gal('galSteps', 20, 22, 340, 64, items(STEPS.map((s, i) => ({ Id: i + 1, Label: s }))), { size: 64, wrap: 4 }, [
          txt('txtStepLine', dv((c) => c.tw / 2 + 20, 'Parent.TemplateWidth / 2 + 20'), 17, TW(40), 2, '', { fill: dv((c) => (c.d.Id < cur ? '{A}' : '{B}'), 'If(ThisItem.Id < ' + st + ', {A}, {B})'), vis: dv((c) => c.d.Id < 4, 'ThisItem.Id < 4') }),
          txt('txtStepDot', CX(36), 0, 36, 36, dv((c) => (c.d.Id < cur ? '✓' : String(c.d.Id)), 'If(ThisItem.Id < ' + st + ', "✓", Text(ThisItem.Id))'), { size: 14, weight: 'Bold', align: 'Center', mid: 1, r: 18, fill,
            color: dv((c) => (c.d.Id < cur ? '{Ai}' : c.d.Id === cur ? '{S}' : '{M}'), 'If(ThisItem.Id < ' + st + ', {Ai}, ThisItem.Id = ' + st + ', {S}, {M})') }),
          txt('txtStepLabel', 0, 42, TW(), 18, F('Label'), { size: 11, weight: 'Semibold', align: 'Center', color: dv((c) => (c.d.Id <= cur ? '{T}' : '{M}'), 'If(ThisItem.Id <= ' + st + ', {T}, {M})') }),
          btn('btnStepJump', CX(36), 0, 36, 36, '', { app: 'Transparent', r: 18, label: '"Go to " & ThisItem.Label', onSelect: 'If(ThisItem.Id < ' + st + ', UpdateContext({@locStep: ThisItem.Id}))' })
        ]),
        txt('txtStepTitle', 20, 104, 340, 28, dv('Choose the site', 'Switch(' + st + ', 1, "Choose the site", 2, "Check the hazards", 3, "Add photos", "Sign and submit")'), { size: 20, weight: 'Bold' }),
        txt('txtStepBody', 20, 136, 340, 60, dv('Pick where you are working today so the right permits and contacts load.', 'Switch(' + st + ', 1, "Pick where you are working today so the right permits and contacts load.", 2, "Confirm each hazard has a control in place before work starts.", 3, "Take at least two photos of the work area.", "Review your answers, then sign to submit.")'), { color: '{M}' }),
        txt('txtStepCount', 20, 210, 200, 18, dv('Step 1 of 4', '"Step " & ' + st + ' & " of 4"'), { size: 12, weight: 'Semibold', color: '{M}' }),
        btn('btnStepBack', 20, 236, 110, 44, 'Back', { app: 'Outline', r: 22, mode: 'If(' + st + ' = 1, DisplayMode.Disabled, DisplayMode.Edit)', onSelect: 'UpdateContext({@locStep: Max(1, ' + st + ' - 1)})' }),
        btn('btnStepNext', 220, 236, 140, 44, dv('Continue', 'If(' + st + ' = 4, "Submit", "Continue")'), { r: 22, onSelect: 'If(' + st + ' = 4, Notify("Submitted", NotificationType.Success), UpdateContext({@locStep: ' + st + ' + 1}))' })
      ]);
    }
  });

  const DOCK = [['Mail', 'Mail', '#0A84FF'], ['CalendarLtr', 'Calendar', '#E5484D'], ['Map', 'Maps', '#2F9E5B'], ['Folder', 'Files', '#E8A33D'], ['Chat', 'Chat', '#5E5CE6'], ['Settings', 'Settings', '#8E8E93']];
  comp({
    id: 'dock', name: 'Dock', cat: 'Navigation', isNew: true, w: 440, h: 112,
    desc: 'Desktop-style dock of colourful app tiles. The chosen one grows, lifts and gets a dot, with its name above.',
    ui: () => {
      const s = (c) => c.i === 0, sf = 'ThisItem.Id = Coalesce(@locDock, 1)';
      return cnt('cntDock', 0, 0, 440, 112, {}, [
        txt('txtDockLabel', 180, 0, 80, 24, dv('Mail', 'LookUp(@galDock.AllItems, Id = Coalesce(@locDock, 1)).Label'), { size: 12, weight: 'Semibold', align: 'Center', mid: 1, r: 12, fill: '{D}', color: '{C}' }),
        cnt('cntDockBar', 16, 32, 408, 78, { fill: '{S/0.88}', border: '{B}', r: 24, shadow: 'Regular' }, [
          gal('galDock', 9, 0, 390, 78, items(DOCK.map((d, i) => ({ Id: i + 1, Icon: d[0], Label: d[1], Col: d[2] }))), { size: 78, wrap: 6 }, [
            txt('txtDockTile', dv((c) => (s(c) ? (c.tw - 58) / 2 : (c.tw - 50) / 2), 'If(' + sf + ', (Parent.TemplateWidth - 58) / 2, (Parent.TemplateWidth - 50) / 2)'), dv((c) => (s(c) ? 2 : 12), 'If(' + sf + ', 2, 12)'),
              dv((c) => (s(c) ? 58 : 50), 'If(' + sf + ', 58, 50)'), dv((c) => (s(c) ? 58 : 50), 'If(' + sf + ', 58, 50)'), '', { r: 14, fill: dv((c) => c.d.Col, 'ColorValue(ThisItem.Col)') }),
            btn('btnDockIcon', dv((c) => (s(c) ? (c.tw - 58) / 2 : (c.tw - 50) / 2), 'If(' + sf + ', (Parent.TemplateWidth - 58) / 2, (Parent.TemplateWidth - 50) / 2)'), dv((c) => (s(c) ? 2 : 12), 'If(' + sf + ', 2, 12)'),
              dv((c) => (s(c) ? 58 : 50), 'If(' + sf + ', 58, 50)'), dv((c) => (s(c) ? 58 : 50), 'If(' + sf + ', 58, 50)'), '', { app: 'Transparent', icon: F('Icon'), color: '#FFFFFF', isz: 26, r: 14, label: 'ThisItem.Label', onSelect: 'UpdateContext({@locDock: ThisItem.Id})' }),
            txt('txtDockDot', CX(5), 70, 5, 5, '', { r: 2.5, fill: '{T}', vis: dv(s, sf) })
          ])
        ])
      ]);
    }
  });

  const SLIDES = [{ Id: 1, Title: 'Roof survey', Caption: 'Block B · 12 photos · Priya', C1: '#1F5A41', C2: '#6FD39A' }, { Id: 2, Title: 'Fire doors', Caption: 'Level 2 · 3 snags open', C1: '#8A5A00', C2: '#F5D66B' }, { Id: 3, Title: 'Plant room', Caption: 'Level 3 · serviced today', C1: '#0A4D7A', C2: '#62B5E5' }];
  const slideSvg = (s) => head(348, 200) + "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + s.C1 + "'/><stop offset='1' stop-color='" + s.C2 + "'/></linearGradient></defs><rect width='348' height='200' fill='url(#g)'/>" +
    "<circle cx='290' cy='40' r='90' fill='#FFFFFF' fill-opacity='.12'/><circle cx='250' cy='180' r='50' fill='#FFFFFF' fill-opacity='.1'/><text x='22' y='178' font-family='" + SANS + "' font-size='26' font-weight='700' fill='#FFFFFF'>" + s.Title + '</text></svg>';
  comp({
    id: 'carousel', name: 'Carousel', cat: 'Lists', isNew: true, w: 380, h: 324,
    desc: 'Swipe-style card carousel with round previous/next buttons, a caption and pill dots. Slides live in one table.',
    ui: () => {
      const s = 'LookUp(@galSlideDots.AllItems, Id = Coalesce(@locSlide, 1))', n = 'CountRows(@galSlideDots.AllItems)', cur = 'Coalesce(@locSlide, 1)';
      const fxImg = 'With(\n    {s: ' + s + '},\n    "data:image/svg+xml;utf8," & EncodeUrl("' + slideSvg({ C1: '" & s.C1 & "', C2: '" & s.C2 & "', Title: '" & s.Title & "' }) + '")\n)';
      return cnt('cntCarousel', 0, 0, 380, 324, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        img('imgSlide', 16, 16, 348, 200, { uri: uri(slideSvg(SLIDES[0])), fx: fxImg }, { fit: 'Fill', r: '{Ri}' }),
        btn('btnSlidePrev', 28, 96, 40, 40, '', { base: '#FFFFFF', color: '#101814', icon: 'ChevronLeft', r: 20, label: q('Previous'), onSelect: 'UpdateContext({@locSlide: If(' + cur + ' = 1, ' + n + ', ' + cur + ' - 1)})' }),
        btn('btnSlideNext', 312, 96, 40, 40, '', { base: '#FFFFFF', color: '#101814', icon: 'ChevronRight', r: 20, label: q('Next'), onSelect: 'UpdateContext({@locSlide: If(' + cur + ' = ' + n + ', 1, ' + cur + ' + 1)})' }),
        txt('txtSlideCaption', 18, 228, 344, 22, dv(SLIDES[0].Caption, s + '.Caption'), { size: 14, color: '{M}' }),
        gal('galSlideDots', 151, 270, 78, 24, items(SLIDES), { size: 24, wrap: 3 }, [
          txt('txtSlideDot', dv((c) => (c.i === 0 ? 0 : 9), 'If(ThisItem.Id = ' + cur + ', 0, 9)'), 8, dv((c) => (c.i === 0 ? 26 : 8), 'If(ThisItem.Id = ' + cur + ', 26, 8)'), 8, '', { r: 4, fill: dv((c) => (c.i === 0 ? '{T}' : '{B}'), 'If(ThisItem.Id = ' + cur + ', {T}, {B})') }),
          btn('btnSlideDot', 0, 0, TW(), 24, '', { app: 'Transparent', label: '"Slide " & ThisItem.Id', onSelect: 'UpdateContext({@locSlide: ThisItem.Id})' })
        ])
      ]);
    }
  });

  comp({
    id: 'odometer', name: 'Odometer Counter', cat: 'Widgets', isNew: true, w: 440, h: 150,
    desc: 'Each digit rolls up into place like a mechanical counter. It rolls again whenever the number changes.',
    props: [{ k: 'target', label: 'Number', type: 'range', def: 48213, min: 0, max: 999999, step: 1 }, T('prefix', 'Prefix', '£'), T('label', 'Caption', 'Spent this year'), C('ink', 'Number colour', '#F7F4EA'), C('accent', 'Caption colour', '#F5D66B'),
      R('size', 'Size', 64, 36, 88, 1), R('speed', 'Roll time (s)', 1.6, 0.6, 3)],
    ui: (t, p) => {
      const withExpr = ['target: ' + p.target, 'prefix: ' + q(p.prefix), 'label: ' + q(p.label), 'ink: ' + q(p.ink), 'accent: ' + q(p.accent), 'size: ' + p.size, 'speed: ' + p.speed].join(',\n');
      const s = svg((m) => {
        const str = p.prefix + Number(p.target).toLocaleString('en-GB'), fxStr = '(prefix & Text(target, "#,##0"))';
        const wOf = (c) => (c === ',' ? p.size * 0.32 : p.size * 0.62), W = [...str].reduce((a, c) => a + wOf(c), 0);
        const base = 76, lh = () => Math.round(p.size * 1.1);
        const n3 = (e) => 'Text(' + e + ', "0.###", "en-US")';
        const cols = (() => { let x = (440 - W) / 2; return [...str].map((c, k) => { const cx = Math.round(x + wOf(c) / 2); x += wOf(c); return [c, k, cx]; }); })();
        const fxCx = 'Round((440 - Sum(Sequence(Len(' + fxStr + ')), If(Mid(' + fxStr + ', Value, 1) = ",", size * 0.32, size * 0.62))) / 2 + Sum(Sequence(k - 1), If(Mid(' + fxStr + ', Value, 1) = ",", size * 0.32, size * 0.62)) + If(c = ",", size * 0.16, size * 0.31), 0)';
        const digitCol = (cxJS, kJS, dJS) => "<g transform='translate(" + m.v(() => cxJS(), 'cx') + " 0)'><g><animateTransform attributeName='transform' type='translate' values='0 0;0 -" + m.v(() => dJS() * lh(), '(Find(c, "0123456789") - 1) * Round(size * 1.1, 0)') +
          "' keyTimes='0;1' calcMode='spline' keySplines='.16 1 .3 1' dur='" + m.v(() => num(p.speed), n3('speed')) + "s' begin='" + m.v(() => num(kJS() * 0.07), n3('(k - 1) * 0.07')) + "s' fill='freeze'/>" +
          m.loop(Array.from({ length: 10 }, (_, j) => j), 'Sequence(10, 0)', (j) => "<text x='0' y='" + m.v(() => base + j * lh(), base + ' + Value * Round(size * 1.1, 0)') + "' text-anchor='middle'>" + m.v(() => j, 'Value') + '</text>') + '</g></g>';
        return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 150' font-family='" + SANS + "' font-weight='700'><defs><clipPath id='cl'><rect x='0' y='" + m.v(() => Math.round(base - p.size * 0.9), 'Round(' + base + ' - size * 0.9, 0)') + "' width='440' height='" +
          m.v(() => Math.round(p.size * 1.12), 'Round(size * 1.12, 0)') + "'/></clipPath></defs><g clip-path='url(#cl)' font-size='" + m.v(() => p.size, 'size') + "' fill='" + m.v(() => p.ink, 'ink') + "'>" +
          (m.fx ? '" & Concat(Sequence(Len(' + fxStr + ')), With({k: Value, c: Mid(' + fxStr + ', Value, 1)}, With({cx: ' + fxCx + '}, If(IsBlank(Find(c, "0123456789")), "<text x=\'" & cx & "\' y=\'' + base + '\' text-anchor=\'middle\'>" & ' + fxXesc('c') + ' & "</text>", "' + digitCol() + '")))) & "'
            : cols.map(([c, k, cx]) => (/\d/.test(c) ? digitCol(() => cx, () => k, () => +c) : "<text x='" + cx + "' y='" + base + "' text-anchor='middle'>" + xesc(c) + '</text>')).join('')) +
          "</g><text x='220' y='128' text-anchor='middle' font-size='16' font-weight='600' fill='" + m.v(() => p.accent, 'accent') + "'>" + m.v(() => xesc(p.label), fxXesc('label')) + '</text></svg>';
      }, withExpr);
      return img('imgOdometer', 0, 0, 440, 150, s);
    }
  });

  comp({
    id: 'bento-grid', name: 'Bento Grid', cat: 'Widgets', isNew: true, w: 500, h: 330,
    desc: 'Dashboard bento: one hero stat, an accent tile, two small counts and a wide trend strip, all lined up on a grid.',
    ui: (t) => {
      const pts = [18, 26, 22, 34, 30, 42, 38, 52, 48, 60].map((v, i) => Math.round(i * 52) + ',' + (70 - v)).join(' ');
      const spark = svgStatic(head(468, 76) + "<defs><linearGradient id='f' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + t.A + "' stop-opacity='.45'/><stop offset='1' stop-color='" + t.A + "' stop-opacity='0'/></linearGradient></defs>" +
        "<polygon points='0,76 " + pts + " 468,76' fill='url(#f)'/><polyline points='" + pts + "' fill='none' stroke='" + t.AS + "' stroke-width='2.5' stroke-linejoin='round'/></svg>");
      const card = (n, x, y, w, h, fill, kids) => cnt('cntBento' + n, x, y, w, h, { fill, r: '{R}', shadow: 'Light' }, kids);
      return cnt('cntBento', 0, 0, 500, 330, {}, [
        card('Hero', 0, 0, 240, 212, '{D}', [txt('txtBentoHeroLabel', 20, 20, 200, 18, 'Compliance', { size: 13, weight: 'Semibold', color: '{C/0.6}' }), txt('txtBentoHeroValue', 20, 42, 200, 56, '98.2%', { size: 46, weight: 'Bold', color: '{A}' }),
          txt('txtBentoHeroSub', 20, 100, 200, 40, 'All sites, last 30 days', { size: 13, color: '{C/0.6}' }), txt('txtBentoHeroChip', 20, 166, 110, 28, '▲ 1.4 pts', { size: 12, weight: 'Semibold', align: 'Center', mid: 1, r: 14, fill: '{C/0.12}', color: '{C}' })]),
        card('Jobs', 252, 0, 248, 100, '{A}', [txt('txtBentoJobsLabel', 18, 16, 200, 18, 'Open jobs', { size: 13, weight: 'Semibold', color: '{Ai}' }), txt('txtBentoJobsValue', 18, 38, 200, 44, '128', { size: 36, weight: 'Bold', color: '{Ai}' })]),
        card('Snags', 252, 112, 118, 100, '{S}', [txt('txtBentoSnagsLabel', 16, 16, 90, 18, 'Snags', { size: 13, weight: 'Semibold', color: '{M}' }), txt('txtBentoSnagsValue', 16, 40, 90, 40, '14', { size: 32, weight: 'Bold' })]),
        card('Sites', 382, 112, 118, 100, '{S}', [txt('txtBentoSitesLabel', 16, 16, 90, 18, 'Sites', { size: 13, weight: 'Semibold', color: '{M}' }), txt('txtBentoSitesValue', 16, 40, 90, 40, '23', { size: 32, weight: 'Bold' })]),
        card('Trend', 0, 224, 500, 106, '{S}', [txt('txtBentoTrendLabel', 18, 14, 200, 18, 'Spend trend', { size: 13, weight: 'Semibold', color: '{M}' }), txt('txtBentoTrendValue', 300, 10, 182, 26, '£42.1k', { size: 20, weight: 'Bold', align: 'End' }),
          img('imgBentoTrend', 16, 30, 468, 76, spark, { fit: 'Stretch' })])
      ]);
    }
  });
})();
