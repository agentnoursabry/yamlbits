/* Zebda UI — core: theme tokens, YAML writer, SVG/HTML builders, and a small layout spec
   that renders the same component two ways: an HTML preview and Power Apps paste YAML. */
(function () {
  'use strict';

  /* ---------- colour maths ---------- */
  const rgb = (h) => { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
  const hex = (a) => '#' + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
  const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v * (1 - t) + y[i] * t)); };
  const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

  /* ---------- theme ---------- */
  const LIGHT = { BG: '#F4F2EC', S: '#FFFFFF', T: '#101814', M: '#7A827C', B: '#E6E3DA', U: '#EFECE4', K: '#FFFFFF', D: '#0E1A14', G: '#1F5A41', P: '#2F9E5B', N: '#E5484D', W: '#E8A33D', C: '#F7F4EA' };
  const DARK = { BG: '#050907', S: '#151B17', T: '#F3F1EA', M: '#8E978F', B: '#29312C', U: '#232B26', K: '#48524B', D: '#000000', G: '#6FBF94', P: '#4CD07D', N: '#FF6961', W: '#FFB340', C: '#F3F1EA' };
  const NAMES = { A: 'Accent', Ai: 'OnAccent', AS: 'Tint', AL: 'AccentSoft', BG: 'Background', S: 'Surface', T: 'Label', M: 'SecondaryLabel', B: 'Separator', U: 'Fill', K: 'Thumb', D: 'Deep', G: 'Forest', P: 'Green', N: 'Red', W: 'Orange', C: 'Cream' };
  const KEYS = Object.keys(NAMES);

  function theme(o) {
    const t = Object.assign({}, o.dark ? DARK : LIGHT);
    t.A = String(o.accent).toUpperCase();
    t.Ai = lum(t.A) > 0.36 ? '#101814' : '#FFFFFF';
    t.AS = o.dark ? (lum(t.A) < 0.12 ? mix(t.A, '#FFFFFF', 0.35) : t.A) : (lum(t.A) > 0.3 ? mix(t.A, '#2A1E00', 0.45) : t.A);
    t.AL = mix(t.A, t.S, o.dark ? 0.8 : 0.76);
    t.R = +o.radius; t.Ri = Math.max(0, Math.round(o.radius * 0.55));
    t.sp = +o.speed; t.dark = !!o.dark; t.fxTheme = !!o.useFx; t.sfx = o.sfx || '';
    t.c = (k) => (t.fxTheme ? 'Zebda.' + NAMES[k] : 'ColorValue("' + t[k] + '")');
    t.a = (k, al) => { const [r, g, b] = rgb(t[k]); return 'RGBA(' + r + ', ' + g + ', ' + b + ', ' + al + ')'; };
    t.css = (k, al) => { const [r, g, b] = rgb(t[k]); return 'rgba(' + r + ',' + g + ',' + b + ',' + al + ')'; };
    t.r = t.fxTheme ? 'Zebda.Radius' : String(t.R);
    t.ri = t.fxTheme ? 'Zebda.RadiusInner' : String(t.Ri);
    t.dur = (m) => (t.sp * (m || 1)).toFixed(2) + 's';
    t.mix = mix;
    return t;
  }

  function formulas(t) {
    const w = Math.max(...KEYS.map((k) => NAMES[k].length));
    return 'Zebda = {\n' + KEYS.map((k) => '    ' + NAMES[k] + ':' + ' '.repeat(w - NAMES[k].length + 1) + 'ColorValue("' + t[k] + '"),').join('\n') +
      '\n    Radius:' + ' '.repeat(w - 5) + t.R + ',\n    RadiusInner:' + ' '.repeat(w - 10) + t.Ri + '\n};';
  }

  /* ---------- YAML writer (Power Apps paste format) ---------- */
  function yaml(nodes, ind) {
    ind = ind || 0;
    const pad = (n) => ' '.repeat(n);
    let out = '';
    for (const nd of nodes) {
      out += pad(ind) + '- ' + nd.name + ':\n' + pad(ind + 4) + 'Control: ' + nd.control + '\n';
      if (nd.variant) out += pad(ind + 4) + 'Variant: ' + nd.variant + '\n';
      const keys = Object.keys(nd.props).filter((k) => nd.props[k] !== undefined && nd.props[k] !== null && nd.props[k] !== '').sort();
      if (keys.length) {
        out += pad(ind + 4) + 'Properties:\n';
        for (const k of keys) {
          const v = '=' + String(nd.props[k]);
          if (/\n/.test(v) || /: | #/.test(v) || v.length > 96) out += pad(ind + 6) + k + ': |-\n' + v.split('\n').map((l) => pad(ind + 8) + l).join('\n') + '\n';
          else out += pad(ind + 6) + k + ': ' + v + '\n';
        }
      }
      if (nd.children && nd.children.length) out += pad(ind + 4) + 'Children:\n' + yaml(nd.children, ind + 6);
    }
    return out;
  }
  function controlsUsed(nodes, set) {
    set = set || new Set();
    for (const n of nodes) { set.add(n.control.split('@')[0]); controlsUsed(n.children || [], set); }
    return set;
  }
  const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';

  /* ---------- SVG / HTML strings in two modes ---------- */
  const wrapE = (e) => (/^[\w.]+$/.test(e) ? e : '(' + e + ')');
  const tidy = (x) => x.replace(/^"" & /, '').replace(/ & ""$/, '');
  const PM = { fx: false, v: (f) => f(), loop: (arr, s, fn) => arr.map((d, i) => fn(d, i)).join('') };
  const FM = { fx: true, v: (f, e) => '" & ' + wrapE(e) + ' & "', loop: (arr, s, fn) => '" & Concat(' + s + ', ' + tidy('"' + fn(null, null) + '"') + ') & "' };
  const withWrap = (w, fx) => 'With(\n    {\n        ' + w.replace(/\n/g, '\n        ') + '\n    },\n    ' + fx + '\n)';
  function svg(build, withExpr) {
    const plain = build(PM);
    let body = 'EncodeUrl("' + build(FM) + '")';
    body = body.replace(/ & ""\)$/, ')').replace(/^EncodeUrl\("" & /, 'EncodeUrl(');
    let fx = '"data:image/svg+xml;utf8," & ' + body;
    if (withExpr) fx = withWrap(withExpr, fx);
    return { uri: 'data:image/svg+xml;utf8,' + encodeURIComponent(plain), fx, plain };
  }
  const svgStatic = (markup) => ({ uri: 'data:image/svg+xml;utf8,' + encodeURIComponent(markup), fx: '"data:image/svg+xml;utf8," & EncodeUrl("' + markup + '")', plain: markup });
  function html(build, withExpr) {
    let fx = tidy('"' + build(FM) + '"');
    if (withExpr) fx = withWrap(withExpr, fx);
    return { plain: build(PM), fx };
  }

  /* ---------- icons for previews (Power Apps uses the Fluent icon of the same name) ---------- */
  const ICONS = {
    Home: 'M4 11.2 12 4.5l8 6.7V20a1 1 0 0 1-1 1h-4.5v-5.5h-5V21H5a1 1 0 0 1-1-1z',
    CalendarLtr: 'M5 5.5h14A1.5 1.5 0 0 1 20.5 7v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5zM3.5 10h17M8 3.5v4M16 3.5v4',
    Person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6',
    People: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.6M18.6 14.8c1.7.8 2.7 2.6 3 5.2',
    Settings: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM12 2.8l2 2.4 3-.6.8 3 2.6 1.6-1.3 2.8 1.3 2.8-2.6 1.6-.8 3-3-.6-2 2.4-2-2.4-3 .6-.8-3L3.6 14.8 4.9 12 3.6 9.2l2.6-1.6.8-3 3 .6z',
    Alert: 'M6 9a6 6 0 0 1 12 0c0 6.5 2.5 8 2.5 8h-17S6 15.5 6 9zM10.2 20.5a2 2 0 0 0 3.6 0',
    Search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.5 20.5 16 16',
    Add: 'M12 5v14M5 12h14', Subtract: 'M5 12h14', Dismiss: 'M7 7l10 10M17 7 7 17', Checkmark: 'M5 12.5l4.5 4.5L19 7.5',
    ChevronRight: 'M9.5 6l6 6-6 6', ChevronLeft: 'M14.5 6l-6 6 6 6',
    Chat: 'M12 4c4.7 0 8.5 3 8.5 6.8s-3.8 6.7-8.5 6.7c-1 0-2-.1-2.9-.4L5 19l1-3.3C4.5 14.4 3.5 12.7 3.5 10.8 3.5 7 7.3 4 12 4z',
    Call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z',
    Video: 'M3.5 7.5h11a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 2 15V9a1.5 1.5 0 0 1 1.5-1.5zM16 10.5l5-3v9l-5-3',
    Mail: 'M4 6h16a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5v-11A.5.5 0 0 1 4 6zM3.5 6.5 12 13l8.5-6.5',
    MailInbox: 'M3.5 13.5 6 5h12l2.5 8.5v5h-17zM3.5 13.5H9a3 3 0 0 0 6 0h5.5',
    DataBarVertical: 'M5 20v-8M10 20V7M15 20v-5M20 20V4', Location: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    ClipboardTask: 'M8 4.5H6v16h12v-16h-2M8.5 3h7v3h-7zM9 13l2 2 4-4', Map: 'M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6zM9 4v14M15 6v14',
    Share: 'M12 15V3.5M8 7.5l4-4 4 4M6 11H5v9.5h14V11h-1', Delete: 'M4.5 6.5h15M9.5 6.5V4.5h5v2M6.5 6.5l1 13.5h9l1-13.5',
    MoreHorizontal: 'M4.6 12a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0M10.6 12a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0M16.6 12a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0', Link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    ArrowUp: 'M12 19V5M6 11l6-6 6 6', Globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.6 5.6 3.6 9s-1.1 6.4-3.6 9c-2.5-2.6-3.6-5.6-3.6-9S9.5 5.6 12 3z',
    LockClosed: 'M6 11h12v9.5H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', WeatherMoon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
    Folder: 'M3.5 6.5A1.5 1.5 0 0 1 5 5h4.5l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z',
    Compose: 'M19 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7a1.5 1.5 0 0 1 1.5-1.5H11M17.5 3.5l3 3-8 8H9.5v-3z',
    VehicleTruck: 'M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3.5v2.5h-7zM6.5 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    Lightbulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
    Eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    Flash: 'M13 3 5 13.5h6L10 21l8-10.5h-6z'
  };
  const icon = (name, color, size, sw) => '<svg width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="' + (sw || 1.9) +
    '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (ICONS[name] || '') + '"/></svg>';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ---------- layout spec ---------- */
  // dv(pv, fx): a value that differs per renderer. pv may be a function of ctx {t, d, i, tw, th}.
  const dv = (pv, fx) => ({ __dv: 1, pv, fx });
  const isDv = (v) => v && typeof v === 'object' && v.__dv;
  const TOK = new RegExp('\\{(#?)(' + KEYS.concat(['Ri', 'R']).sort((a, b) => b.length - a.length).join('|') + ')(?:/([\\d.]+))?\\}', 'g');
  const tokPv = (s, t) => String(s).replace(TOK, (m, h, k, a) => k === 'R' ? t.R : k === 'Ri' ? t.Ri : (a ? t.css(k, +a) : t[k]));
  const tokFx = (s, t) => String(s).replace(TOK, (m, h, k, a) => k === 'R' ? t.r : k === 'Ri' ? t.ri : h ? t[k] : (a ? t.a(k, +a) : t.c(k)));
  const sfxFx = (s, t) => String(s).replace(/@(\w+)/g, (m, n) => n + t.sfx);
  const P = (v, ctx) => { if (isDv(v)) v = typeof v.pv === 'function' ? v.pv(ctx) : v.pv; return typeof v === 'string' ? tokPv(v, ctx.t) : v; };
  const X = (v, t) => sfxFx(tokFx(isDv(v) ? v.fx : v, t), t);
  const colPv = (v, ctx) => { const r = P(v, ctx); return r === undefined ? r : r; };
  const colFx = (v, t) => {
    if (isDv(v)) return X(v.fx, t);
    if (v === 'transparent') return 'Color.Transparent';
    if (typeof v === 'string' && /^#[0-9A-Fa-f]{6}$/.test(v)) return 'ColorValue("' + v.toUpperCase() + '")';
    return X(v, t);
  };
  const W = { Regular: 400, Medium: 500, Semibold: 600, Bold: 700 };

  const E = {
    cnt: (n, x, y, w, h, o, ch) => ({ k: 'cnt', n, x, y, w, h, o: o || {}, ch: ch || [] }),
    txt: (n, x, y, w, h, text, o) => ({ k: 'txt', n, x, y, w, h, text, o: o || {} }),
    btn: (n, x, y, w, h, text, o) => ({ k: 'btn', n, x, y, w, h, text, o: o || {} }),
    gal: (n, x, y, w, h, items, o, ch) => ({ k: 'gal', n, x, y, w, h, items, o: o || {}, ch: ch || [] }),
    img: (n, x, y, w, h, src, o) => ({ k: 'img', n, x, y, w, h, src, o: o || {} }),
    htm: (n, x, y, w, h, src, o) => ({ k: 'htm', n, x, y, w, h, src, o: o || {} }),
    inp: (n, x, y, w, h, ph, o) => ({ k: 'inp', n, x, y, w, h, ph, o: o || {} })
  };
  // gallery items from plain rows: fx becomes Table({...}) (or a one-column table for strings)
  const items = (rows, fx) => ({ data: rows, fx: fx || (typeof rows[0] !== 'object' ? JSON.stringify(rows).replace(/","/g, '", "')
    : 'Table(\n    ' + rows.map((r) => '{' + Object.keys(r).map((k) => k + ': ' + (typeof r[k] === 'number' ? r[k] : q(r[k]))).join(', ') + '}').join(',\n    ') + '\n)') });

  const SH = { Light: '0 1px 2px rgba(0,0,0,.05),0 6px 18px rgba(0,0,0,.07)', Regular: '0 2px 4px rgba(0,0,0,.06),0 12px 28px rgba(0,0,0,.12)', Bold: '0 4px 10px rgba(0,0,0,.1),0 24px 48px rgba(0,0,0,.22)' };

  function pv(el, ctx, top) {
    const o = el.o;
    if (o.vis !== undefined && !P(o.vis, ctx)) return '';
    const x = top ? 0 : P(el.x, ctx), y = top ? 0 : P(el.y, ctx), w = P(el.w, ctx), h = P(el.h, ctx);
    const pos = (top ? 'position:relative;' : 'position:absolute;left:' + x + 'px;top:' + y + 'px;') + 'width:' + w + 'px;height:' + h + 'px;box-sizing:border-box;';
    const rr = (r) => (r === undefined ? '' : 'border-radius:' + P(r, ctx) + 'px;');
    const t = ctx.t;
    if (el.k === 'cnt') {
      const rad = o.rTop !== undefined ? 'border-radius:' + P(o.rTop, ctx) + 'px ' + P(o.rTop, ctx) + 'px ' + P(o.rBottom || 0, ctx) + 'px ' + P(o.rBottom || 0, ctx) + 'px;' : rr(o.r);
      return '<div style="' + pos + 'overflow:hidden;' + (o.fill ? 'background:' + colPv(o.fill, ctx) + ';' : '') + rad + (o.border ? 'border:1px solid ' + colPv(o.border, ctx) + ';' : '') +
        (o.shadow ? 'box-shadow:' + SH[o.shadow] + ';' : '') + (top ? 'font-family:var(--zf);' : '') + '">' + el.ch.map((c) => pv(c, ctx)).join('') + '</div>';
    }
    if (el.k === 'txt') {
      const size = P(o.size, ctx) || 15, wt = W[P(o.weight, ctx)] || 400;
      const css = 'display:flex;align-items:' + (o.mid ? 'center' : 'flex-start') + ';justify-content:' + ({ Center: 'center', End: 'flex-end' }[o.align] || 'flex-start') + ';text-align:' + ({ Center: 'center', End: 'right' }[o.align] || 'left') +
        ';font-size:' + size + 'px;line-height:1.28;font-weight:' + wt + ';letter-spacing:' + (size >= 20 ? '-0.02em' : size >= 15 ? '-0.01em' : '0') + ';color:' + colPv(o.color || '{T}', ctx) + ';' +
        (o.fill ? 'background:' + colPv(o.fill, ctx) + ';' : '') + rr(o.r) + 'overflow:hidden;' + (o.wrap === false ? 'white-space:nowrap;' : '') + (o.css || '');
      return '<div style="' + pos + css + '">' + esc(P(el.text, ctx)) + '</div>';
    }
    if (el.k === 'btn') {
      const app = P(o.app, ctx) || 'Primary';
      const base = colPv(o.base || '{A}', ctx), fg = colPv(o.color || (app === 'Primary' ? '{Ai}' : '{T}'), ctx);
      const bg = app === 'Primary' ? base : 'transparent', bd = app === 'Outline' ? '1px solid ' + t.B : '1px solid transparent';
      const ic = P(o.icon, ctx), tx = P(el.text, ctx);
      const css = 'display:flex;align-items:center;justify-content:center;gap:6px;font-size:' + (o.size || 15) + 'px;font-weight:' + (W[o.weight] || 600) + ';letter-spacing:-0.01em;background:' + bg + ';color:' + fg + ';border:' + bd + ';' + rr(o.r !== undefined ? o.r : '{Ri}') + (o.css || '');
      return '<div style="' + pos + css + '">' + (ic ? icon(ic, fg, o.isz || 20) : '') + (tx ? esc(tx) : '') + '</div>';
    }
    if (el.k === 'gal') {
      const data = el.items.data, wc = o.wrap || 1, th = o.size, tw = w / wc;
      let inner = '';
      data.forEach((d, i) => {
        const c = Object.assign({}, ctx, { d, i, tw, th, n: data.length });
        inner += '<div style="position:absolute;left:' + (i % wc) * tw + 'px;top:' + Math.floor(i / wc) * th + 'px;width:' + tw + 'px;height:' + th + 'px">' + el.ch.map((ch) => pv(ch, c)).join('') + '</div>';
      });
      return '<div style="' + pos + 'overflow:hidden">' + inner + '</div>';
    }
    if (el.k === 'img') {
      const uri = isDv(el.src) ? P(el.src, ctx) : el.src.uri;
      return '<div style="' + pos + rr(o.r !== undefined ? o.r : o.pvR) + 'overflow:hidden' + '"><img alt="" src="' + uri + '" style="display:block;width:100%;height:100%;object-fit:' + ({ Fill: 'cover', Stretch: 'fill' }[o.fit] || 'contain') + '"></div>';
    }
    if (el.k === 'htm') return '<div style="' + pos + 'overflow:hidden">' + el.src.plain + '</div>';
    if (el.k === 'inp') {
      const val = o.value !== undefined ? P(o.value, ctx) : '';
      return '<div style="' + pos + 'display:flex;align-items:center;padding:0 10px;background:' + t.S + ';border:1px solid ' + t.B + ';border-bottom:2px solid ' + t.AS + ';' + rr(o.r !== undefined ? o.r : '{Ri}') + 'color:' + (val !== '' ? t.T : t.M) + ';font-size:' + (o.size || 15) + 'px;white-space:nowrap;overflow:hidden">' + esc(val !== '' ? val : el.ph) + '</div>';
    }
    return '';
  }

  const node = (name, control, props, children, variant) => ({ name, control, props, children: children || [], variant });
  function fx(el, t, top) {
    const o = el.o, n = el.n + t.sfx, p = {};
    const g = (v) => (v === undefined ? undefined : X(typeof v === 'number' ? String(v) : v, t));
    if (top && o.full) Object.assign(p, { X: 0, Y: 0, Width: 'Parent.Width', Height: 'Parent.Height' });
    else Object.assign(p, { X: top ? 40 : g(el.x), Y: top ? 40 : g(el.y), Width: g(el.w), Height: g(el.h) });
    if (o.vis !== undefined) p.Visible = X(isDv(o.vis) ? o.vis.fx : o.vis, t);
    if (o.fx) for (const k in o.fx) p[k] = X(o.fx[k], t);
    const radius = (r) => { const v = g(r); return { RadiusTopLeft: v, RadiusTopRight: v, RadiusBottomLeft: v, RadiusBottomRight: v }; };
    if (el.k === 'cnt') {
      p.Fill = o.fill ? colFx(o.fill, t) : 'Color.Transparent';
      if (o.rTop !== undefined) Object.assign(p, { RadiusTopLeft: g(o.rTop), RadiusTopRight: g(o.rTop), RadiusBottomLeft: g(o.rBottom || 0), RadiusBottomRight: g(o.rBottom || 0) });
      else if (o.r !== undefined) Object.assign(p, radius(o.r));
      if (o.border) { p.BorderColor = colFx(o.border, t); p.BorderThickness = 1; }
      p.DropShadow = 'DropShadow.' + (o.shadow || 'None');
      return node(n, 'GroupContainer@1.3.0', p, el.ch.flatMap((c) => [].concat(fx(c, t))), 'ManualLayout');
    }
    if (el.k === 'txt') {
      p.Text = isDv(el.text) ? X(el.text.fx, t) : q(el.text);
      p.Size = g(isDv(o.size) ? o.size : (o.size || 15));
      p.FontColor = colFx(o.color || '{T}', t);
      if (o.weight) p.Weight = isDv(o.weight) ? X(o.weight.fx, t) : "'TextCanvas.Weight'." + o.weight;
      if (o.align) p.Align = "'TextCanvas.Align'." + o.align;
      if (o.fill) p.Fill = colFx(o.fill, t);
      if (o.r !== undefined) p.BorderRadius = g(o.r);
      if (o.mid) p.VerticalAlign = 'VerticalAlign.Middle';
      if (o.wrap === false) p.Wrap = 'false';
      return node(n, 'Text@0.0.51', p);
    }
    if (el.k === 'btn') {
      const app = o.app === undefined ? 'Primary' : o.app;
      p.Text = isDv(el.text) ? X(el.text.fx, t) : q(el.text || '');
      p.Appearance = isDv(app) ? X(app.fx, t) : "'ButtonCanvas.Appearance'." + app;
      p.BasePaletteColor = colFx(o.base || '{A}', t);
      p.FontColor = colFx(o.color || (app === 'Primary' ? '{Ai}' : '{T}'), t);
      p.BorderRadius = g(o.r !== undefined ? o.r : '{Ri}');
      if (o.onSelect) p.OnSelect = X(o.onSelect, t);
      p.AccessibleLabel = o.label ? X(o.label, t) : (el.text && !isDv(el.text) ? undefined : (o.icon && !isDv(o.icon) ? q(o.icon) : undefined));
      if (o.mode) p.DisplayMode = X(o.mode, t);
      const b = node(n, 'Button@0.0.45', p);
      if (!o.icon) return b;
      // icon: SVG drawn in an Image laid over the button; a tap on it runs the button through Select()
      const isz = o.isz || 20;
      const mid = (a, len) => (typeof a === 'number' && typeof len === 'number' ? String(Math.round(a + (len - isz) / 2)) : '(' + g(a) + ') + ((' + g(len) + ') - ' + isz + ') / 2');
      const col = colFx(o.color || (app === 'Primary' ? '{Ai}' : '{T}'), t);
      const hexM = col.match(/^ColorValue\("(#[0-9A-Fa-f]{6})"\)$/);
      const hex = hexM ? hexM[1] : '" & Mid(JSON(' + col + '), 2, 7) & "';
      let path;
      if (isDv(o.icon)) {
        const names = (t._icons && t._icons.length ? t._icons : Object.keys(ICONS)).filter((k) => ICONS[k]);
        path = '" & Switch(' + X(o.icon.fx, t) + ', ' + names.map((k) => '"' + k + '", "' + ICONS[k] + '"').join(', ') + ', "") & "';
      } else path = ICONS[o.icon] || '';
      const ip = { X: mid(el.x, el.w), Y: mid(el.y, el.h), Width: isz, Height: isz, ImagePosition: 'ImagePosition.Fit',
        Image: '"data:image/svg+xml;utf8," & EncodeUrl("<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'' + hex + '\' stroke-width=\'1.9\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'' + path + '\'/></svg>")' };
      if (p.Visible) ip.Visible = p.Visible;
      if (o.onSelect) ip.OnSelect = 'Select(' + n + ')';
      return [b, node(n.replace(/^btn/, 'ico'), 'Image@2.2.3', ip)];
    }
    if (el.k === 'gal') {
      Object.assign(p, { Items: X(el.items.fx, t), TemplateSize: g(o.size), TemplatePadding: 0, ShowScrollbar: 'false' });
      if (o.wrap) p.WrapCount = o.wrap;
      const prev = t._icons; t._icons = [...new Set((el.items.data || []).map((r) => r && r.Icon).filter(Boolean))];
      const kids = el.ch.flatMap((c) => [].concat(fx(c, t))); t._icons = prev;
      return node(n, 'Gallery@2.15.0', p, kids, 'Vertical');
    }
    if (el.k === 'img') {
      p.Image = X(el.src.fx, t); p.ImagePosition = 'ImagePosition.' + (o.fit || 'Fit');
      if (o.r !== undefined) Object.assign(p, radius(o.r));
      return node(n, 'Image@2.2.3', p);
    }
    if (el.k === 'htm') { Object.assign(p, { HtmlText: el.src.fx, PaddingTop: 0, PaddingBottom: 0, PaddingLeft: 0, PaddingRight: 0 }); return node(n, 'HtmlViewer@2.1.0', p); }
    if (el.k === 'inp') {
      Object.assign(p, { Placeholder: q(el.ph), BasePaletteColor: colFx('{A}', t), BorderRadius: g(o.r !== undefined ? o.r : '{Ri}') });
      if (o.value !== undefined) p.Value = X(isDv(o.value) ? o.value.fx : o.value, t);
      if (o.onChange) p.OnChange = X(o.onChange, t);
      return node(n, 'TextInput@0.0.54', p);
    }
  }

  const list = [];
  // c.props: [{k, label, type: 'text'|'color'|'range'|'select'|'toggle', def, min, max, step, options, hint}]
  // c.presets: [{name, values}] (backgrounds), c.isNew: shows a New badge
  function comp(c) {
    c.props = c.props || [];
    c.defaults = {}; c.props.forEach((p) => { c.defaults[p.k] = p.def; });
    const val = (p) => Object.assign({}, c.defaults, p || {});
    c.pv = (t, p) => pv(c.ui(t, val(p)), { t }, true);
    c.fx = (t, p) => [].concat(fx(c.ui(t, val(p)), t, true));
    list.push(c);
  }
  // text helpers for animated SVG text
  const xesc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const fxXesc = (e) => 'Substitute(Substitute(Substitute(Substitute(' + e + ', "&", "&amp;"), "<", "&lt;"), ">", "&gt;"), "\'", "&#39;")';
  const num = (n) => Math.round(n * 1000) / 1000;
  const initials = (s) => { const w = s.trim().split(/\s+/); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };
  const fxInitials = (e) => 'Upper(Left(' + e + ', 1) & Left(Last(Split(' + e + ', " ")).Value, 1))';

  window.ZB = { theme, formulas, yaml, controlsUsed, svg, svgStatic, html, icon, esc, mix, initials, fxInitials, NAMES, E, dv, items, q, comp, list, xesc, fxXesc, num, rgb };
})();
