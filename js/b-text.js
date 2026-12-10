/* YAMLbits — Text Animations. Animated SVG drawn in a Power Apps Image control.
   Every value you can customise is also a field in the With() block at the top of the formula. */
(function () {
  'use strict';
  const { E, svg, comp, q, xesc, fxXesc, num } = ZB;
  const SANS = 'Segoe UI, -apple-system, Inter, Helvetica, Arial, sans-serif';
  const MONO = 'Consolas, Menlo, Courier New, monospace';
  const n3 = (e) => 'Text(' + e + ', "0.####", "en-US")';
  const lit = (v) => (typeof v === 'number' ? String(v) : q(v));
  const withOf = (props, p) => props.map((d) => d.k + ': ' + lit(p[d.k])).join(',\n');
  // V: splice helpers. s = raw string (colours), t = escaped text, n = number, x = any expression
  const mkV = (m, p) => ({
    s: (k) => m.v(() => p[k], k),
    t: (k) => m.v(() => xesc(p[k]), fxXesc(k)),
    n: (k) => m.v(() => num(p[k]), n3(k)),
    x: (f, e) => m.v(f, e)
  });
  // long lines are squeezed to the 600px safe width instead of being cut off at the edges
  const FIT = (V, p, f) => V.x(() => (p.txt.length * p.size * f > 600 ? " textLength='600' lengthAdjust='spacingAndGlyphs'" : ''), 'If(Len(txt) * size * ' + f + ' > 600, " textLength=\'600\' lengthAdjust=\'spacingAndGlyphs\'", "")');
  const ch = (c) => (c === ' ' ? '&#160;' : xesc(c));
  const fxCh = (e) => 'If(' + e + ' = " ", "&#160;", ' + fxXesc(e) + ')';
  const P = {
    text: (def, label) => ({ k: 'txt', label: label || 'Text', type: 'text', def }),
    size: (def, min, max) => ({ k: 'size', label: 'Font size', type: 'range', def, min: min || 20, max: max || 96, step: 1 }),
    color: (k, label, def) => ({ k, label, type: 'color', def }),
    speed: (k, label, def, min, max, step) => ({ k, label, type: 'range', def, min, max, step: step || 0.1 }),
    loop: (def) => ({ k: 'loop', label: 'Playback', type: 'select', def: def || 'Loop', options: ['Loop', 'Once'] })
  };
  function textBit(o) {
    comp({
      id: o.id, name: o.name, cat: 'Text Animations', isNew: true, replay: true, w: o.w, h: o.h, desc: o.desc, props: o.props,
      ui: (t, p) => E.img(o.ctl, 0, 0, o.w, o.h, svg((m) => o.svg(m, p, mkV(m, p)), withOf(o.props, p)))
    });
  }
  const head = (w, h, extra) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + ' ' + h + "'" + (extra || '') + '>';
  const fmtKT = (x) => String(Math.round(Math.min(1, Math.max(0, x)) * 10000) / 10000);
  const fxKT = (e) => 'Text(Min(1, Max(0, ' + e + ')), "0.0000", "en-US")';

  /* 1 ─ Shiny text */
  textBit({
    id: 'shiny-text', name: 'Shiny Text', ctl: 'imgShinyText', w: 640, h: 160,
    desc: 'Muted text with a bright band of light sweeping across it. Good for headings and “new” labels.',
    props: [P.text('Paste-ready and polished'), P.size(46), P.color('base', 'Base colour', '#7D867F'), P.color('shine', 'Shine colour', '#FFFFFF'),
      P.speed('speed', 'Sweep time (s)', 2.8, 1, 6)],
    svg: (m, p, V) => head(640, 160) + "<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='640' y2='0'><stop offset='0' stop-color='" + V.s('base') + "'/><stop offset='.4' stop-color='" + V.s('base') +
      "'/><stop offset='.5' stop-color='" + V.s('shine') + "'/><stop offset='.6' stop-color='" + V.s('base') + "'/><stop offset='1' stop-color='" + V.s('base') +
      "'/><animateTransform attributeName='gradientTransform' type='translate' values='-640 0;640 0' dur='" + V.n('speed') + "s' repeatCount='indefinite'/></linearGradient></defs>" +
      "<text x='320' y='" + V.x(() => Math.round(80 + p.size * 0.35), 'Round(80 + size * 0.35, 0)') + "' text-anchor='middle' font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='700'" + FIT(V, p, 0.56) + " fill='url(#g)'>" + V.t('txt') + '</text></svg>'
  });

  /* 2 ─ Gradient text */
  textBit({
    id: 'gradient-text', name: 'Gradient Text', ctl: 'imgGradientText', w: 640, h: 160,
    desc: 'Heavy type filled with three colours that flow slowly from side to side.',
    props: [P.text('Flowing colour'), P.size(64), P.color('c1', 'Colour 1', '#F5D66B'), P.color('c2', 'Colour 2', '#6FD39A'), P.color('c3', 'Colour 3', '#62B5E5'), P.speed('speed', 'Flow time (s)', 5, 2, 12, 0.5)],
    svg: (m, p, V) => head(640, 160) + "<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='320' y2='0' spreadMethod='reflect'><stop offset='0' stop-color='" + V.s('c1') + "'/><stop offset='.5' stop-color='" + V.s('c2') +
      "'/><stop offset='1' stop-color='" + V.s('c3') + "'/><animateTransform attributeName='gradientTransform' type='translate' values='0 0;640 0' dur='" + V.n('speed') + "s' repeatCount='indefinite'/></linearGradient></defs>" +
      "<text x='320' y='" + V.x(() => Math.round(80 + p.size * 0.35), 'Round(80 + size * 0.35, 0)') + "' text-anchor='middle' font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='800' letter-spacing='-1'" + FIT(V, p, 0.56) + " fill='url(#g)'>" + V.t('txt') + '</text></svg>'
  });

  /* 3 ─ Split text */
  textBit({
    id: 'split-text', name: 'Split Text', ctl: 'imgSplitText', w: 640, h: 160,
    desc: 'Letters fade in one after another while the line rises into place. Plays when the screen opens.',
    props: [P.text('Hello, Power Apps!'), P.size(52), P.color('tint', 'Colour', '#F7F4EA'), P.speed('stagger', 'Delay per letter (s)', 0.05, 0.02, 0.15, 0.01), P.loop('Loop')],
    svg: (m, p, V) => {
      const T = () => p.txt.length * p.stagger + 2.4, fxT = '(Len(txt) * stagger + 2.4)';
      const rep = V.x(() => (p.loop === 'Loop' ? 'indefinite' : '1'), 'If(loop = "Loop", "indefinite", "1")');
      return head(640, 160) + "<text x='320' y='" + V.x(() => Math.round(80 + p.size * 0.35), 'Round(80 + size * 0.35, 0)') + "' text-anchor='middle' font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='700'" + FIT(V, p, 0.56) + " fill='" + V.s('tint') + "'>" +
        "<animateTransform attributeName='transform' type='translate' values='0 26;0 0;0 0' keyTimes='0;" + V.x(() => fmtKT((p.txt.length * p.stagger + 0.5) / T()), fxKT('(Len(txt) * stagger + 0.5) / ' + fxT)) +
        ";1' calcMode='spline' keySplines='.2 .8 .2 1;0 0 1 1' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/>" +
        m.loop([...p.txt], 'Sequence(Len(txt))', (c, i) => "<tspan fill-opacity='0'><animate attributeName='fill-opacity' values='0;0;1;1' keyTimes='0;" +
          V.x(() => fmtKT(i * p.stagger / T()), fxKT('(Value - 1) * stagger / ' + fxT)) + ';' + V.x(() => fmtKT((i * p.stagger + 0.45) / T()), fxKT('((Value - 1) * stagger + 0.45) / ' + fxT)) +
          ";1' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/>" + V.x(() => ch(c), fxCh('Mid(txt, Value, 1)')) + '</tspan>') + '</text></svg>';
    }
  });

  /* 4 ─ Blur text */
  textBit({
    id: 'blur-text', name: 'Blur Text', ctl: 'imgBlurText', w: 640, h: 160,
    desc: 'Words come into focus one by one, out of a soft blur. Calm enough for a welcome screen.',
    props: [P.text('Isn’t this so cool?'), P.size(52), P.color('tint', 'Colour', '#F7F4EA'), P.speed('delay', 'Delay per word (s)', 0.22, 0.08, 0.6, 0.02), P.loop('Loop')],
    svg: (m, p, V) => {
      const words = p.txt.split(' '), N = () => words.length, fxN = 'CountRows(Split(txt, " "))';
      const T = () => N() * p.delay + 3, fxT = '(' + fxN + ' * delay + 3)';
      const rep = V.x(() => (p.loop === 'Loop' ? 'indefinite' : '1'), 'If(loop = "Loop", "indefinite", "1")');
      return head(640, 160) + "<defs><filter id='b' x='-20%' y='-50%' width='140%' height='200%'><feGaussianBlur stdDeviation='0'><animate attributeName='stdDeviation' values='10;0;0' keyTimes='0;" +
        V.x(() => fmtKT((N() * p.delay + 0.6) / T()), fxKT('(' + fxN + ' * delay + 0.6) / ' + fxT)) + ";1' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/></feGaussianBlur></filter></defs>" +
        "<text x='320' y='" + V.x(() => Math.round(80 + p.size * 0.35), 'Round(80 + size * 0.35, 0)') + "' text-anchor='middle' filter='url(#b)' font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='600'" + FIT(V, p, 0.54) + " fill='" + V.s('tint') + "'>" +
        "<animateTransform attributeName='transform' type='translate' values='0 -14;0 0;0 0' keyTimes='0;" + V.x(() => fmtKT((N() * p.delay + 0.6) / T()), fxKT('(' + fxN + ' * delay + 0.6) / ' + fxT)) + ";1' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/>" +
        m.loop(words, 'Sequence(' + fxN + ')', (w, i) => "<tspan fill-opacity='0'><animate attributeName='fill-opacity' values='0;0;1;1' keyTimes='0;" + V.x(() => fmtKT(i * p.delay / T()), fxKT('(Value - 1) * delay / ' + fxT)) + ';' +
          V.x(() => fmtKT((i * p.delay + 0.5) / T()), fxKT('((Value - 1) * delay + 0.5) / ' + fxT)) + ";1' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/>" +
          V.x(() => xesc(w) + (i < words.length - 1 ? '&#160;' : ''), fxXesc('Index(Split(txt, " "), Value).Value') + ' & If(Value < ' + fxN + ', "&#160;", "")') + '</tspan>') + '</text></svg>';
    }
  });

  /* 5 ─ Count up */
  textBit({
    id: 'count-up', name: 'Count Up', ctl: 'imgCountUp', w: 520, h: 200,
    desc: 'A number that counts up from zero with an ease-out. Bind target to your data and it counts again whenever the value changes.',
    props: [{ k: 'target', label: 'Target number', type: 'range', def: 1280, min: 10, max: 99999, step: 1 }, { k: 'prefix', label: 'Prefix', type: 'text', def: '' }, { k: 'suffix', label: 'Suffix', type: 'text', def: '+' },
      { k: 'label', label: 'Caption', type: 'text', def: 'sites inspected this year' }, P.color('tint', 'Number colour', '#F7F4EA'), P.color('accent', 'Caption colour', '#F5D66B'), P.speed('duration', 'Duration (s)', 2, 0.6, 5), P.loop('Once')],
    svg: (m, p, V) => {
      const NF = 36, T = () => p.duration + 2.5, fxT = '(duration + 2.5)';
      const rep = V.x(() => (p.loop === 'Loop' ? 'indefinite' : '1'), 'If(loop = "Loop", "indefinite", "1")');
      const val = (f) => Math.round(p.target * (1 - Math.pow(1 - f / NF, 3)));
      return head(520, 200) + m.loop(Array.from({ length: NF + 1 }, (_, i) => i), 'Sequence(' + (NF + 1) + ', 0)', (f) => "<text x='260' y='108' text-anchor='middle' font-family='" + SANS + "' font-size='80' font-weight='700' letter-spacing='-2' fill='" + V.s('tint') +
        "' opacity='0'><animate attributeName='opacity' calcMode='discrete' values='" + V.x(() => (f === NF ? '0;1' : '0;1;0'), 'If(Value = ' + NF + ', "0;1", "0;1;0")') + "' keyTimes='0;" +
        V.x(() => fmtKT(f / NF * p.duration / T()) + (f === NF ? '' : ';' + fmtKT((f + 1) / NF * p.duration / T())), fxKT('Value / ' + NF + ' * duration / ' + fxT) + ' & If(Value = ' + NF + ', "", ";" & ' + fxKT('(Value + 1) / ' + NF + ' * duration / ' + fxT) + ')') +
        "' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/>" + V.t('prefix') +
        V.x(() => val(f).toLocaleString('en-GB'), 'Text(Round(target * (1 - Power(1 - Value / ' + NF + ', 3)), 0), "#,##0")') + V.t('suffix') + '</text>') +
        "<text x='260' y='150' text-anchor='middle' font-family='" + SANS + "' font-size='18' font-weight='600' fill='" + V.s('accent') + "'>" + V.t('label') + '</text></svg>';
    }
  });

  /* 6 ─ Rotating text */
  textBit({
    id: 'rotating-text', name: 'Rotating Text', ctl: 'imgRotatingText', w: 640, h: 220,
    desc: 'A fixed line with a highlighted word underneath that slides through a list. Separate the words with commas.',
    props: [{ k: 'prefix', label: 'Fixed line', type: 'text', def: 'Build apps that feel' }, { k: 'words', label: 'Words (comma separated)', type: 'text', def: 'fast,friendly,polished,yours' },
      P.size(44, 24, 64), P.color('tint', 'Text colour', '#F7F4EA'), P.color('accent', 'Pill colour', '#F5D66B'), P.color('wordColor', 'Word colour', '#101814'), P.speed('interval', 'Seconds per word', 2, 1, 5)],
    svg: (m, p, V) => {
      const words = p.words.split(',').map((w) => w.trim()), N = words.length, fxN = 'CountRows(Split(words, ","))';
      const kt = (j) => [0, 0.14, 0.86, 1].map((x) => fmtKT(x / N)).concat(['1'])[j];
      const fxKt = (f) => fxKT(f + ' / ' + fxN);
      const keyT = V.x(() => '0;' + kt(1) + ';' + kt(2) + ';' + kt(3) + ';1', '"0;" & ' + fxKt('0.14') + ' & ";" & ' + fxKt('0.86') + ' & ";" & ' + fxKt('1') + ' & ";1"');
      const dur = V.x(() => num(N * p.interval), n3(fxN + ' * interval'));
      const w = (wd) => Math.round(wd.length * p.size * 0.56 + p.size * 0.9), fxW = 'Round(Len(wd) * size * 0.56 + size * 0.9, 0)';
      return head(640, 220) + "<text x='320' y='" + V.x(() => Math.round(66 + p.size * 0.35), 'Round(66 + size * 0.35, 0)') + "' text-anchor='middle' font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='700' fill='" + V.s('tint') + "'>" + V.t('prefix') + '</text>' +
        m.loop(words, 'Sequence(' + fxN + ')', (wd, i) => "<g opacity='0'><animate attributeName='opacity' values='0;1;1;0;0' keyTimes='" + keyT + "' dur='" + dur + "s' begin='" + V.x(() => num(i * p.interval), n3('(Value - 1) * interval')) + "s' repeatCount='indefinite'/>" +
          "<animateTransform attributeName='transform' type='translate' values='0 22;0 0;0 0;0 -22;0 -22' keyTimes='" + keyT + "' dur='" + dur + "s' begin='" + V.x(() => num(i * p.interval), n3('(Value - 1) * interval')) + "s' repeatCount='indefinite'/>" +
          "<rect x='" + V.x(() => Math.round(320 - w(wd) / 2), 'With({wd: Trim(Index(Split(words, ","), Value).Value)}, Round(320 - ' + fxW + ' / 2, 0))') + "' y='" + V.x(() => Math.round(150 - p.size * 0.72), 'Round(150 - size * 0.72, 0)') +
          "' width='" + V.x(() => w(wd), 'With({wd: Trim(Index(Split(words, ","), Value).Value)}, ' + fxW + ')') + "' height='" + V.x(() => Math.round(p.size * 1.44), 'Round(size * 1.44, 0)') + "' rx='" + V.x(() => Math.round(p.size * 0.34), 'Round(size * 0.34, 0)') + "' fill='" + V.s('accent') + "'/>" +
          "<text x='320' y='" + V.x(() => Math.round(150 + p.size * 0.35), 'Round(150 + size * 0.35, 0)') + "' text-anchor='middle' font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='700' fill='" + V.s('wordColor') + "'>" +
          V.x(() => xesc(wd), fxXesc('Trim(Index(Split(words, ","), Value).Value)')) + '</text></g>') + '</svg>';
    }
  });

  /* 7 ─ Decrypted text */
  const CS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%*+=?';
  textBit({
    id: 'decrypted-text', name: 'Decrypted Text', ctl: 'imgDecryptText', w: 640, h: 140,
    desc: 'Scrambled characters that resolve left to right into your message, terminal style.',
    props: [P.text('ACCESS GRANTED'), P.size(40, 20, 64), P.color('tint', 'Colour', '#6FD39A'), P.speed('step', 'Frame time (s)', 0.06, 0.03, 0.15, 0.01), P.loop('Loop')],
    svg: (m, p, V) => {
      const L = p.txt.length, NF = () => L + 6, T = () => (NF() + 1) * p.step + 2, fxNF = '(Len(txt) + 6)', fxT = '((' + fxNF + ' + 1) * step + 2)';
      const rep = V.x(() => (p.loop === 'Loop' ? 'indefinite' : '1'), 'If(loop = "Loop", "indefinite", "1")');
      const frame = (f) => [...p.txt].map((c, i) => (i < f - 6 || c === ' ' ? ch(c) : CS[(i * 7 + f * 13 + i * f) % CS.length])).join('');
      const cw = () => p.size * 0.6;
      return head(640, 140) + m.loop(Array.from({ length: NF() + 1 }, (_, i) => i), 'Sequence(' + fxNF + ' + 1, 0)', (f) => "<text x='" + V.x(() => Math.round(320 - L * cw() / 2), 'Round(320 - Len(txt) * size * 0.3, 0)') +
        "' y='" + V.x(() => Math.round(70 + p.size * 0.35), 'Round(70 + size * 0.35, 0)') + "' font-family='" + MONO + "' font-size='" + V.n('size') + "' font-weight='700' textLength='" + V.x(() => Math.round(L * cw()), 'Round(Len(txt) * size * 0.6, 0)') +
        "' lengthAdjust='spacingAndGlyphs' fill='" + V.s('tint') + "' opacity='0'><animate attributeName='opacity' calcMode='discrete' values='" + V.x(() => (f === NF() ? '0;1' : '0;1;0'), 'If(Value = ' + fxNF + ', "0;1", "0;1;0")') + "' keyTimes='0;" +
        V.x(() => fmtKT(f * p.step / T()) + (f === NF() ? '' : ';' + fmtKT((f + 1) * p.step / T())), fxKT('Value * step / ' + fxT) + ' & If(Value = ' + fxNF + ', "", ";" & ' + fxKT('(Value + 1) * step / ' + fxT) + ')') +
        "' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/>" +
        V.x(() => frame(f), 'With({f: Value}, Concat(Sequence(Len(txt)), If(Value - 1 < f - 6 || Mid(txt, Value, 1) = " ", ' + fxCh('Mid(txt, Value, 1)') + ', Mid("' + CS + '", Mod((Value - 1) * 7 + f * 13 + (Value - 1) * f, ' + CS.length + ') + 1, 1))))') + '</text>') + '</svg>';
    }
  });

  /* 8 ─ Glitch text */
  textBit({
    id: 'glitch-text', name: 'Glitch Text', ctl: 'imgGlitchText', w: 640, h: 180,
    desc: 'Bold text with red and cyan slices that jump out of line in short bursts, like a broken signal.',
    props: [P.text('SIGNAL LOST'), P.size(72, 32, 110), P.color('tint', 'Text colour', '#F7F4EA'), P.color('c1', 'Slice colour 1', '#FF3B6B'), P.color('c2', 'Slice colour 2', '#2EE6D6'), P.speed('speed', 'Cycle time (s)', 2.2, 0.8, 5)],
    svg: (m, p, V) => {
      const y = V.x(() => Math.round(90 + p.size * 0.35), 'Round(90 + size * 0.35, 0)');
      const tx = (fill, extra) => "<text x='320' y='" + y + "' text-anchor='middle' font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='900'" + FIT(V, p, 0.62) + " fill='" + fill + "'" + (extra || '') + '>' + V.t('txt') + '</text>';
      const kt = '0;0.55;0.6;0.66;0.72;0.78;0.84';
      const slice = (id, ys, hs, xs, col) => "<clipPath id='" + id + "'><rect x='0' width='640' y='0' height='0'><animate attributeName='y' calcMode='discrete' values='" + ys + "' keyTimes='" + kt + "' dur='" + V.n('speed') + "s' repeatCount='indefinite'/>" +
        "<animate attributeName='height' calcMode='discrete' values='" + hs + "' keyTimes='" + kt + "' dur='" + V.n('speed') + "s' repeatCount='indefinite'/></rect></clipPath>" +
        "<g clip-path='url(#" + id + ")'><animateTransform attributeName='transform' type='translate' calcMode='discrete' values='" + xs + "' keyTimes='" + kt + "' dur='" + V.n('speed') + "s' repeatCount='indefinite'/>" + tx(col) + '</g>';
      return head(640, 180) + tx(V.s('tint')) + slice('a', '0;62;90;48;104;70;0', '0;16;8;22;10;14;0', '0 0;-8 0;6 0;-4 0;9 0;-3 0;0 0', V.s('c1')) + slice('b', '0;96;54;112;66;84;0', '0;10;18;8;20;12;0', '0 0;7 0;-9 0;5 0;-6 0;4 0;0 0', V.s('c2')) + '</svg>';
    }
  });

  /* 9 ─ Circular text */
  textBit({
    id: 'circular-text', name: 'Circular Text', ctl: 'imgCircularText', w: 260, h: 260,
    desc: 'Text set round a circle and slowly turning, with an optional dot at the centre. A classic badge or loader.',
    props: [P.text('YAMLBITS • PASTE • TUNE • SHIP • '), { k: 'radius', label: 'Radius', type: 'range', def: 86, min: 50, max: 118, step: 1 }, P.size(17, 10, 28), P.color('tint', 'Text colour', '#F7F4EA'),
      P.color('accent', 'Centre colour', '#F5D66B'), P.speed('speed', 'Seconds per turn', 14, 4, 40, 1), { k: 'direction', label: 'Direction', type: 'select', def: 'Clockwise', options: ['Clockwise', 'Anticlockwise'] }],
    svg: (m, p, V) => head(260, 260) + "<defs><path id='c' d='M130 " + V.x(() => 130 - p.radius, '130 - radius') + " a" + V.n('radius') + ' ' + V.n('radius') + ' 0 1 1 0 ' + V.x(() => 2 * p.radius, '2 * radius') + ' a' + V.n('radius') + ' ' + V.n('radius') + " 0 1 1 0 -" + V.x(() => 2 * p.radius, '2 * radius') + "'/></defs>" +
      "<circle cx='130' cy='130' r='" + V.x(() => Math.round(p.radius * 0.28), 'Round(radius * 0.28, 0)') + "' fill='" + V.s('accent') + "'/><g><animateTransform attributeName='transform' type='rotate' values='" +
      V.x(() => (p.direction === 'Clockwise' ? '0 130 130;360 130 130' : '360 130 130;0 130 130'), 'If(direction = "Clockwise", "0 130 130;360 130 130", "360 130 130;0 130 130")') + "' dur='" + V.n('speed') + "s' repeatCount='indefinite'/>" +
      "<text font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='700' letter-spacing='2' fill='" + V.s('tint') + "'><textPath href='#c' textLength='" + V.x(() => Math.round(2 * Math.PI * p.radius - 4), 'Round(2 * Pi() * radius - 4, 0)') + "' lengthAdjust='spacing'>" + V.t('txt') + '</textPath></text></g></svg>'
  });

  /* 10 ─ Typewriter */
  textBit({
    id: 'text-type', name: 'Text Type', ctl: 'imgTextType', w: 640, h: 120,
    desc: 'Types your sentence one character at a time with a blinking caret, then deletes it and starts again.',
    props: [P.text('Inspection booked for Friday.'), P.size(30, 16, 44), P.color('tint', 'Text colour', '#F7F4EA'), P.color('caret', 'Caret colour', '#F5D66B'), P.speed('speed', 'Seconds per letter', 0.07, 0.03, 0.2, 0.01), P.loop('Loop')],
    svg: (m, p, V) => {
      const L = p.txt.length, cw = () => p.size * 0.6, x0 = () => Math.round(320 - L * cw() / 2);
      const T = () => L * p.speed * 1.5 + 2.6, fxT = '(Len(txt) * speed * 1.5 + 2.6)';
      const loopOn = () => p.loop === 'Loop';
      const rep = V.x(() => (loopOn() ? 'indefinite' : '1'), 'If(loop = "Loop", "indefinite", "1")');
      const sJS = (i) => i * p.speed / T(), eJS = (i) => (L * p.speed + 1.8 + (L - 1 - i) * p.speed * 0.5) / T();
      const y = V.x(() => Math.round(60 + p.size * 0.35), 'Round(60 + size * 0.35, 0)');
      const caretXs = () => { const a = [], k = []; for (let i = 0; i <= L; i++) { a.push(Math.round(x0() + i * cw())); k.push(fmtKT(i * p.speed / T())); }
        if (loopOn()) for (let i = L - 1; i >= 0; i--) { a.push(Math.round(x0() + i * cw())); k.push(fmtKT((L * p.speed + 1.8 + (L - 1 - i) * p.speed * 0.5) / T())); }
        return [a.join(';'), k.join(';')]; };
      const fxX0 = '(320 - Len(txt) * size * 0.3)';
      const fxCaretVals = 'Concat(Sequence(Len(txt) + 1, 0), Text(Round(' + fxX0 + ' + Value * size * 0.6, 0), "0"), ";") & If(loop = "Loop", ";" & Concat(Sequence(Len(txt), Len(txt) - 1, -1), Text(Round(' + fxX0 + ' + Value * size * 0.6, 0), "0"), ";"), "")';
      const fxCaretKT = 'Concat(Sequence(Len(txt) + 1, 0), ' + fxKT('Value * speed / ' + fxT) + ', ";") & If(loop = "Loop", ";" & Concat(Sequence(Len(txt), Len(txt) - 1, -1), ' + fxKT('(Len(txt) * speed + 1.8 + (Len(txt) - 1 - Value) * speed * 0.5) / ' + fxT) + ', ";"), "")';
      return head(640, 120) + "<text x='" + V.x(x0, 'Round(' + fxX0 + ', 0)') + "' y='" + y + "' font-family='" + MONO + "' font-size='" + V.n('size') + "' textLength='" + V.x(() => Math.round(L * cw()), 'Round(Len(txt) * size * 0.6, 0)') +
        "' lengthAdjust='spacingAndGlyphs' fill='" + V.s('tint') + "'>" +
        m.loop([...p.txt], 'Sequence(Len(txt))', (c, i) => "<tspan fill-opacity='0'><animate attributeName='fill-opacity' calcMode='discrete' values='" + V.x(() => (loopOn() ? '0;1;0' : '0;1'), 'If(loop = "Loop", "0;1;0", "0;1")') + "' keyTimes='0;" +
          V.x(() => fmtKT(sJS(i + 1)) + (loopOn() ? ';' + fmtKT(eJS(i)) : ''), fxKT('Value * speed / ' + fxT) + ' & If(loop = "Loop", ";" & ' + fxKT('(Len(txt) * speed + 1.8 + (Len(txt) - Value) * speed * 0.5) / ' + fxT) + ', "")') +
          "' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/>" + V.x(() => ch(c), fxCh('Mid(txt, Value, 1)')) + '</tspan>') + '</text>' +
        "<rect y='" + V.x(() => Math.round(60 - p.size * 0.45), 'Round(60 - size * 0.45, 0)') + "' width='3' height='" + V.x(() => Math.round(p.size * 1.05), 'Round(size * 1.05, 0)') + "' rx='1.5' fill='" + V.s('caret') + "' x='" + V.x(x0, 'Round(' + fxX0 + ', 0)') + "'>" +
        "<animate attributeName='x' calcMode='discrete' values='" + V.x(() => caretXs()[0], fxCaretVals) + "' keyTimes='" + V.x(() => caretXs()[1], fxCaretKT) + "' dur='" + V.x(() => num(T()), n3(fxT)) + "s' repeatCount='" + rep + "' fill='freeze'/>" +
        "<animate attributeName='opacity' values='1;1;0;0' keyTimes='0;0.5;0.5;1' dur='0.9s' repeatCount='indefinite'/></rect></svg>";
    }
  });

  /* 11 ─ Marquee text */
  textBit({
    id: 'scroll-marquee', name: 'Marquee Text', ctl: 'imgMarqueeText', w: 640, h: 220,
    desc: 'Huge repeating words gliding past in two bands, one solid and one outlined, moving in opposite directions.',
    props: [P.text('PASTE • TUNE • SHIP • '), P.size(64, 32, 96), P.color('tint', 'Solid colour', '#F7F4EA'), P.color('outline', 'Outline colour', '#F5D66B'), P.speed('speed', 'Seconds per loop', 10, 3, 30, 0.5),
      { k: 'bands', label: 'Bands', type: 'select', def: 'Two', options: ['Two', 'One'] }],
    svg: (m, p, V) => {
      const sw = () => Math.round(p.txt.length * p.size * 0.6), fxSw = 'Round(Len(txt) * size * 0.6, 0)';
      const copies = (fill, stroke) => [0, 1, 2, 3].map((k) => "<text x='" + V.x(() => k * sw(), k + ' * ' + fxSw) + "' y='0' font-family='" + SANS + "' font-size='" + V.n('size') + "' font-weight='900' textLength='" + V.x(sw, fxSw) +
        "' lengthAdjust='spacingAndGlyphs' fill='" + fill + "'" + (stroke ? " stroke='" + stroke + "' stroke-width='1.6'" : '') + '>' + V.t('txt') + '</text>').join('');
      return head(640, 220) + "<g transform='translate(0 " + V.x(() => Math.round(88 - (p.bands === 'One' ? -22 : 0) + p.size * 0.0), 'If(bands = "One", 110, 88)') + ")'><g><animateTransform attributeName='transform' type='translate' values='0 0;-" + V.x(sw, fxSw) + " 0' dur='" + V.n('speed') + "s' repeatCount='indefinite'/>" + copies(V.s('tint')) + '</g></g>' +
        "<g transform='translate(0 " + V.x(() => Math.round(96 + p.size), 'Round(96 + size, 0)') + ")' opacity='" + V.x(() => (p.bands === 'One' ? 0 : 1), 'If(bands = "One", 0, 1)') + "'><g><animateTransform attributeName='transform' type='translate' values='-" + V.x(sw, fxSw) + " 0;0 0' dur='" + V.n('speed') + "s' repeatCount='indefinite'/>" + copies('none', V.s('outline')) + '</g></g></svg>';
    }
  });
})();
