/* Zebda UI — Charts, Feedback, Motion and Wallpapers. Apple-style, original. */
(function () {
  'use strict';
  const { E, dv, items, svg, svgStatic, html, comp, q } = ZB;
  const { cnt, txt, btn, gal, img, htm } = E;
  const TW = (d) => dv((c) => c.tw - (d || 0), d ? 'Parent.TemplateWidth - ' + d : 'Parent.TemplateWidth');
  const F = (k) => dv((c) => c.d[k], 'ThisItem.' + k);
  const SF = "font-family='-apple-system, Segoe UI, sans-serif'";
  const open = (w, h, extra) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + ' ' + h + "' " + SF + (extra || '') + '>';
  const card = (t, w, h, fill) => "<rect width='" + w + "' height='" + h + "' rx='" + t.R + "' fill='" + (fill || t.S) + "'/>";
  const chart = (o) => comp({ id: o.id, name: o.name, cat: 'Charts', w: o.w, h: o.h, desc: o.desc, ui: (t) => img(o.ctl, 0, 0, o.w, o.h, o.svg(t)) });

  /* ================= CHARTS ================= */

  const WEEK = [52, 61, 48, 72, 80, 44, 69], DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  chart({
    id: 'health-bars', name: 'Weekly bars', ctl: 'imgWeekBars', w: 380, h: 270,
    desc: 'Health-app style: daily average up top, slim rounded bars, a dashed average line and today in the accent.',
    svg: (t) => svg((m) => {
      const avg = Math.round(WEEK.reduce((a, b) => a + b, 0) / 7), y = (v) => Math.round(226 - v * 1.6);
      return open(380, 270) + card(t, 380, 270) +
        "<text x='20' y='30' font-size='12' font-weight='600' fill='" + t.M + "'>DAILY AVERAGE</text><text x='20' y='62' font-size='30' font-weight='700' fill='" + t.T + "'>" + m.v(() => avg, 'Round(Average(d, Value), 0)') +
        "<tspan font-size='16' font-weight='600' fill='" + t.M + "'> jobs</tspan></text><text x='20' y='84' font-size='13' fill='" + t.M + "'>This week</text>" +
        [226, 146, 66].map((gy, i) => "<line x1='20' x2='320' y1='" + (gy + 0.5) + "' y2='" + (gy + 0.5) + "' stroke='" + t.B + "'/><text x='334' y='" + (gy + 4) + "' font-size='11' fill='" + t.M + "'>" + [0, 50, 100][i] + '</text>').join('') +
        m.loop(WEEK, 'Sequence(7)', (v, i) => "<rect x='" + m.v(() => 30 + i * 42, '30 + (Value - 1) * 42') + "' y='" + m.v(() => y(v), 'Round(226 - Index(d, Value).Value * 1.6, 0)') + "' width='22' height='" +
          m.v(() => 226 - y(v), 'Round(Index(d, Value).Value * 1.6, 0)') + "' rx='6' fill='" + m.v(() => (i === 6 ? t.A : t.G), 'If(Value = 7, "' + t.A + '", "' + t.G + '")') + "'/><text x='" + m.v(() => 41 + i * 42, '41 + (Value - 1) * 42') +
          "' y='250' font-size='11' text-anchor='middle' fill='" + t.M + "'>" + m.v(() => DAYS[i], 'Mid("MTWTFSS", Value, 1)') + '</text>') +
        "<line x1='20' x2='320' y1='" + m.v(() => y(avg), 'Round(226 - Average(d, Value) * 1.6, 0)') + "' y2='" + m.v(() => y(avg), 'Round(226 - Average(d, Value) * 1.6, 0)') + "' stroke='" + t.AS + "' stroke-width='1.5' stroke-dasharray='4 4'/></svg>";
    }, 'd: [' + WEEK.join(', ') + ']')
  });

  const PTS = [30, 32, 31, 35, 34, 38, 37, 36, 40, 42, 41, 45, 44, 47, 46, 50, 52, 51, 55, 58];
  chart({
    id: 'stocks-line', name: 'Trend line', ctl: 'imgTrend', w: 380, h: 270,
    desc: 'Stocks-style trend: big figure with change, range chips, a green line with soft fill and a dotted start line.',
    svg: (t) => svg((m) => {
      const pts = () => PTS.map((v, i) => Math.round(20 + i * 17.7) + ',' + Math.round(236 - (v - 28) * 4)).join(' ');
      const fxPts = 'Concat(Sequence(CountRows(d)), Round(20 + (Value - 1) * 17.7, 0) & "," & Round(236 - (Index(d, Value).Value - 28) * 4, 0), " ")';
      return open(380, 270) + "<defs><linearGradient id='tg' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + t.P + "' stop-opacity='.28'/><stop offset='1' stop-color='" + t.P + "' stop-opacity='0'/></linearGradient></defs>" + card(t, 380, 270) +
        "<text x='20' y='30' font-size='13' font-weight='600' fill='" + t.M + "'>Spend to date</text><text x='20' y='60' font-size='28' font-weight='700' fill='" + t.T + "'>£42,180</text><text x='20' y='82' font-size='13' font-weight='600' fill='" + t.P + "'>▲ £3,240 (8.3%) this month</text>" +
        ['1W', '1M', '3M', '1Y'].map((r, i) => (i === 1 ? "<rect x='" + (236 + i * 34) + "' y='18' width='32' height='22' rx='11' fill='" + t.U + "'/>" : '') + "<text x='" + (252 + i * 34) + "' y='33' font-size='11' font-weight='600' text-anchor='middle' fill='" + (i === 1 ? t.T : t.M) + "'>" + r + '</text>').join('') +
        "<line x1='20' x2='360' y1='228' y2='228' stroke='" + t.M + "' stroke-opacity='.5' stroke-dasharray='1 4' stroke-linecap='round'/>" +
        "<polygon fill='url(#tg)' points='20,252 " + m.v(pts, fxPts) + " 356,252'/><polyline fill='none' stroke='" + t.P + "' stroke-width='2.5' stroke-linejoin='round' stroke-linecap='round' points='" + m.v(pts, fxPts) + "'/>" +
        "<circle cx='356' cy='" + m.v(() => Math.round(236 - (58 - 28) * 4), 'Round(236 - (Last(d).Value - 28) * 4, 0)') + "' r='5' fill='" + t.P + "' stroke='" + t.S + "' stroke-width='2.5'/></svg>";
    }, 'd: [' + PTS.join(', ') + ']')
  });

  const RINGS = [['Safety', 92, 74, 0], ['Quality', 76, 54, 1], ['Programme', 58, 34, 2]];
  chart({
    id: 'activity-rings', name: 'Activity rings', ctl: 'imgRings', w: 380, h: 220,
    desc: 'Watch-style rings on a dark card. Three scores from 0 to 100 set in the With() block.',
    svg: (t) => { const cols = [t.A, '#6FD39A', '#62B5E5'], vn = ['safety', 'quality', 'programme'];
      return svg((m) => open(380, 220) + card(t, 380, 220, '#0B0F0D') + RINGS.map((r) => "<circle cx='110' cy='110' r='" + r[2] + "' fill='none' stroke='" + cols[r[3]] + "' stroke-opacity='.2' stroke-width='18'/>" +
        "<circle cx='110' cy='110' r='" + r[2] + "' fill='none' stroke='" + cols[r[3]] + "' stroke-width='18' stroke-linecap='round' pathLength='100' stroke-dasharray='" + m.v(() => r[1], vn[r[3]]) + " 100' transform='rotate(-90 110 110)'/>").join('') +
        RINGS.map((r) => "<text x='218' y='" + (74 + r[3] * 44) + "' font-size='13' fill='#C9CFCB'>" + r[0] + "</text><text x='218' y='" + (96 + r[3] * 44) + "' font-size='20' font-weight='700' fill='" + cols[r[3]] + "'>" + m.v(() => r[1], vn[r[3]]) + "<tspan font-size='13'>%</tspan></text>").join('') + '</svg>',
      'safety: 92, quality: 76, programme: 58'); }
  });

  const SPLIT = [['Labour', 18.4], ['Materials', 12.6], ['Plant', 6.3], ['Fees', 4.8]];
  chart({
    id: 'storage-bar', name: 'Budget bar', ctl: 'imgBudgetBar', w: 380, h: 150,
    desc: 'Storage-style segmented capsule showing where a budget went, with a legend and the remaining amount.',
    svg: (t) => { const cols = [t.A, t.G, '#62B5E5', '#E8A33D'], total = 60, used = SPLIT.reduce((s, x) => s + x[1], 0);
      let x = 20; const segs = SPLIT.map((s, i) => { const w = s[1] / total * 340; const r = "<rect x='" + x.toFixed(1) + "' y='70' width='" + (w - 2).toFixed(1) + "' height='22' fill='" + cols[i] + "'/>"; x += w; return r; }).join('');
      let lx = 20; const legend = SPLIT.map((s, i) => { const r = "<circle cx='" + (lx + 5) + "' cy='118' r='5' fill='" + cols[i] + "'/><text x='" + (lx + 15) + "' y='122' font-size='12' fill='" + t.M + "'>" + s[0] + '</text>'; lx += 26 + s[0].length * 7; return r; }).join('') +
        "<circle cx='" + (lx + 5) + "' cy='118' r='5' fill='" + t.U + "'/><text x='" + (lx + 15) + "' y='122' font-size='12' fill='" + t.M + "'>Left</text>";
      return svgStatic(open(380, 150) + "<defs><clipPath id='cap'><rect x='20' y='70' width='340' height='22' rx='11'/></clipPath></defs>" + card(t, 380, 150) +
        "<text x='20' y='34' font-size='17' font-weight='700' fill='" + t.T + "'>Project budget</text><text x='360' y='34' font-size='13' text-anchor='end' fill='" + t.M + "'>£" + used.toFixed(1) + 'k of £' + total + "k</text>" +
        "<g clip-path='url(#cap)'><rect x='20' y='70' width='340' height='22' fill='" + t.U + "'/>" + segs + '</g>' + legend + '</svg>'); }
  });

  const CAP = [['Electrical', 82], ['Mechanical', 64], ['Fabric', 45], ['Fire', 93]];
  chart({
    id: 'capacity-rings', name: 'Capacity gauges', ctl: 'imgCapacity', w: 380, h: 160,
    desc: 'Batteries-widget layout: four small ring gauges for team capacity. Anything over 90% turns red.',
    svg: (t) => svg((m) => open(380, 160) + card(t, 380, 160) + m.loop(CAP, 'Sequence(CountRows(d))', (c, i) => {
      const cx = () => 56 + i * 89, f = 'Index(d, Value)';
      return "<circle cx='" + m.v(cx, '56 + (Value - 1) * 89') + "' cy='66' r='30' fill='none' stroke='" + t.U + "' stroke-width='7'/><circle cx='" + m.v(cx, '56 + (Value - 1) * 89') + "' cy='66' r='30' fill='none' stroke='" +
        m.v(() => (c[1] > 90 ? t.N : t.P), 'If(' + f + '.V > 90, "' + t.N + '", "' + t.P + '")') + "' stroke-width='7' stroke-linecap='round' pathLength='100' stroke-dasharray='" + m.v(() => c[1], f + '.V') + " 100' transform='rotate(-90 " +
        m.v(cx, '56 + (Value - 1) * 89') + " 66)'/><text x='" + m.v(cx, '56 + (Value - 1) * 89') + "' y='71' font-size='14' font-weight='700' text-anchor='middle' fill='" + t.T + "'>" + m.v(() => c[1], f + '.V') +
        "</text><text x='" + m.v(cx, '56 + (Value - 1) * 89') + "' y='124' font-size='12' text-anchor='middle' fill='" + t.M + "'>" + m.v(() => c[0], f + '.Team') + '</text>';
    }) + '</svg>', 'd: ' + items(CAP.map((c) => ({ Team: c[0], V: c[1] }))).fx.replace(/\n/g, '\n    '))
  });

  const lvl = (i) => Math.floor(((i * i * 31 + i * 17) % 97) / 20);
  chart({
    id: 'heatmap', name: 'Activity heatmap', ctl: 'imgHeatmap', w: 400, h: 220,
    desc: 'Sixteen weeks of daily activity in soft rounded squares, from fill grey through accent to forest.',
    svg: (t) => { const sc = [t.U, t.AL, t.A, t.mix(t.A, t.G, 0.5), t.G];
      return svg((m) => open(400, 220) + card(t, 400, 220) + "<text x='20' y='32' font-size='17' font-weight='700' fill='" + t.T + "'>Call-outs</text><text x='380' y='32' font-size='12' text-anchor='end' fill='" + t.M + "'>Last 16 weeks</text>" +
        ['Mon', 'Wed', 'Fri'].map((d, i) => "<text x='20' y='" + (61 + i * 40) + "' font-size='10' fill='" + t.M + "'>" + d + '</text>').join('') +
        m.loop(Array.from({ length: 112 }, (_, i) => i), 'Sequence(112, 0)', (v, i) => "<rect x='" + m.v(() => 52 + Math.floor(i / 7) * 20, '52 + RoundDown(Value / 7, 0) * 20') + "' y='" + m.v(() => 48 + (i % 7) * 20, '48 + Mod(Value, 7) * 20') +
          "' width='16' height='16' rx='4.5' fill='" + m.v(() => sc[lvl(i)], 'Switch(RoundDown(Mod(Value * Value * 31 + Value * 17, 97) / 20, 0), 0, "' + sc[0] + '", 1, "' + sc[1] + '", 2, "' + sc[2] + '", 3, "' + sc[3] + '", "' + sc[4] + '")') + "'/>") +
        "<text x='20' y='205' font-size='10' fill='" + t.M + "'>Less</text>" + sc.map((c, i) => "<rect x='" + (48 + i * 15) + "' y='195' width='12' height='12' rx='3.5' fill='" + c + "'/>").join('') + "<text x='126' y='205' font-size='10' fill='" + t.M + "'>More</text></svg>"); }
  });

  const SITES = [['Riverside Depot', 'Leeds', 4.2, [22, 20, 21, 16, 17, 12, 10, 6]], ['Unit 4', 'Wakefield', -1.8, [8, 10, 9, 14, 13, 17, 19, 22]], ['Harbour Court', 'Hull', 2.6, [18, 19, 15, 16, 12, 13, 10, 9]], ['Mill Lane', 'Bradford', 0.9, [15, 14, 16, 13, 14, 12, 13, 11]]];
  comp({
    id: 'watchlist', name: 'Site watchlist', cat: 'Charts', w: 380, h: 300,
    desc: 'Stocks-style rows: name, place, a sparkline per row and a green or red change pill.',
    ui: (t) => {
      const rows = SITES.map((s) => ({ Site: s[0], Place: s[1], Change: s[2], Pts: s[3].map((y, i) => i * 13 + ',' + y).join(' ') }));
      const sp = (pts, up) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 28'><polyline points='" + pts + "' fill='none' stroke='" + (up ? t.P : t.N) + "' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'/></svg>";
      return cnt('cntWatch', 0, 0, 380, 300, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtWatchTitle', 18, 14, 240, 30, 'Site scores', { size: 24, weight: 'Bold' }),
        txt('txtWatchSub', 18, 44, 300, 18, 'Change this month', { size: 13, color: '{M}' }),
        gal('galWatch', 0, 70, 380, 224, items(rows), { size: 56 }, [
          txt('txtWatchSite', 18, 8, 160, 22, F('Site'), { weight: 'Semibold', wrap: false }),
          txt('txtWatchPlace', 18, 29, 160, 18, F('Place'), { size: 13, color: '{M}' }),
          img('imgWatchSpark', 178, 13, 92, 28, dv((c) => 'data:image/svg+xml;utf8,' + encodeURIComponent(sp(c.d.Pts, c.d.Change >= 0)),
            '"data:image/svg+xml;utf8," & EncodeUrl("<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 92 28\'><polyline points=\'" & ThisItem.Pts & "\' fill=\'none\' stroke=\'" & If(ThisItem.Change >= 0, "' + t.P + '", "' + t.N + '") & "\' stroke-width=\'2\' stroke-linejoin=\'round\' stroke-linecap=\'round\'/></svg>")'), { fit: 'Stretch' }),
          txt('txtWatchPill', 284, 13, 78, 30, dv((c) => (c.d.Change >= 0 ? '+' : '') + c.d.Change.toFixed(1), 'If(ThisItem.Change >= 0, "+", "") & Text(ThisItem.Change, "0.0")'), { size: 14, weight: 'Semibold', align: 'Center', mid: 1, r: 7, color: '#FFFFFF',
            fill: dv((c) => (c.d.Change >= 0 ? '{P}' : '{N}'), 'If(ThisItem.Change >= 0, {P}, {N})') }),
          txt('txtWatchLine', 18, 55, 362, 1, '', { fill: '{B}' })
        ])
      ]);
    }
  });

  /* ================= FEEDBACK ================= */

  comp({
    id: 'island-toast', name: 'Island toast', cat: 'Feedback', w: 360, h: 72,
    desc: 'Dynamic Island-style black capsule confirming an action, with a tick, two lines of text and Undo.',
    ui: () => cnt('cntIsland', 0, 0, 360, 72, { fill: '#000000', r: 36, shadow: 'Regular', vis: dv(true, '!@locIslandHidden') }, [
      txt('txtIslandIcon', 12, 12, 48, 48, '✓', { size: 20, weight: 'Bold', fill: '{A}', color: '{Ai}', r: 24, align: 'Center', mid: 1 }),
      txt('txtIslandTitle', 72, 14, 190, 22, 'Inspection saved', { weight: 'Semibold', color: '#FFFFFF' }),
      txt('txtIslandSub', 72, 36, 190, 18, 'Synced just now', { size: 13, color: dv('rgba(255,255,255,.6)', 'RGBA(255, 255, 255, 0.6)') }),
      btn('btnIslandUndo', 266, 18, 80, 36, 'Undo', { base: '#2C2C2E', color: '{A}', r: 18, onSelect: 'Notify("Change undone", NotificationType.Information);\nUpdateContext({@locIslandHidden: true})' })
    ])
  });

  const overlay = (id, name, desc, w, h, kids) => comp({ id, name, cat: 'Feedback', w, h, desc, ui: (t) => { const v = '@loc' + name.replace(/\W/g, '') + 'Closed';
    return cnt('cnt' + name.replace(/\W/g, '') + 'Scrim', 0, 0, w, h, { full: true, fill: dv('rgba(0,0,0,.32)', 'RGBA(0, 0, 0, 0.32)'), r: dv(t.R, '0'), vis: dv(true, '!' + v) }, kids(t, v)); } });
  const centre = (w, pw) => dv(Math.round((pw - w) / 2), '(Parent.Width - Self.Width) / 2');
  overlay('alert', 'Alert', 'Centred alert with title, message and two side-by-side buttons split by hairlines. Paste at screen level.', 420, 300, (t, v) => [
    cnt('cntAlertCard', centre(270, 420), dv(75, '(Parent.Height - Self.Height) / 2'), 270, 150, { fill: '{S}', r: 14, shadow: 'Bold' }, [
      txt('txtAlertTitle', 16, 20, 238, 22, 'Archive this job?', { size: 17, weight: 'Semibold', align: 'Center' }),
      txt('txtAlertBody', 16, 44, 238, 40, 'You can restore it from the archive within 30 days.', { size: 13, align: 'Center' }),
      txt('txtAlertRuleH', 0, 101, 270, 1, '', { fill: '{B}' }),
      txt('txtAlertRuleV', 135, 102, 1, 48, '', { fill: '{B}' }),
      btn('btnAlertCancel', 0, 102, 135, 48, 'Cancel', { app: 'Transparent', color: '{AS}', r: 0, onSelect: 'UpdateContext({' + v + ': true})' }),
      btn('btnAlertArchive', 136, 102, 134, 48, 'Archive', { app: 'Transparent', color: '{N}', r: 0, onSelect: 'Notify("Job archived", NotificationType.Success);\nUpdateContext({' + v + ': true})' })
    ])
  ]);

  const SHEET = [['Share report', '{AS}'], ['Duplicate job', '{AS}'], ['Delete job', '{N}']];
  overlay('action-sheet', 'Action sheet', 'Bottom action sheet: a header, stacked options with a red destructive one, and a separate Cancel.', 420, 340, (t, v) => [
    cnt('cntSheetOptions', centre(388, 420), dv(340 - 8 - 56 - 8 - 216, 'Parent.Height - Self.Height - 72'), 388, 216, { fill: '{S}', r: 14 }, [
      txt('txtSheetHeader', 0, 0, 388, 44, 'Job #4821 · Roof survey', { size: 13, color: '{M}', align: 'Center', mid: 1 }),
      ...SHEET.flatMap((s, i) => [txt('txtSheetRule' + (i + 1), 0, 44 + i * 57, 388, 1, '', { fill: '{B}' }),
        btn('btnSheetOption' + (i + 1), 0, 45 + i * 57, 388, 56, s[0], { app: 'Transparent', color: s[1], r: 0, size: 18, weight: 'Regular', onSelect: 'Notify("' + s[0] + '", NotificationType.Information);\nUpdateContext({' + v + ': true})' })])
    ]),
    cnt('cntSheetCancel', centre(388, 420), dv(340 - 8 - 56, 'Parent.Height - Self.Height - 8'), 388, 56, { fill: '{S}', r: 14 }, [
      btn('btnSheetCancel', 0, 0, 388, 56, 'Cancel', { app: 'Transparent', color: '{AS}', r: 14, size: 18, onSelect: 'UpdateContext({' + v + ': true})' })
    ])
  ]);

  comp({
    id: 'banner-notification', name: 'Banner notification', cat: 'Feedback', w: 380, h: 88,
    desc: 'Top-of-screen banner like an incoming notification: app tile, title, time and message. Tap to dismiss.',
    ui: () => cnt('cntBanner', 0, 0, 380, 88, { fill: '{S}', r: 24, shadow: 'Regular', vis: dv(true, '!@locBannerHidden') }, [
      txt('txtBannerIcon', 14, 16, 40, 40, 'Z', { size: 18, weight: 'Bold', fill: '{D}', color: '{A}', r: 10, align: 'Center', mid: 1 }),
      txt('txtBannerTitle', 66, 14, 230, 20, 'Planned maintenance tonight', { weight: 'Semibold', wrap: false }),
      txt('txtBannerTime', 296, 14, 68, 18, 'now', { size: 12, color: '{M}', align: 'End' }),
      txt('txtBannerBody', 66, 36, 298, 40, 'Read-only from 22:00 to 23:30 while we upgrade.', { size: 14 }),
      btn('btnBannerHit', 0, 0, 380, 88, '', { app: 'Transparent', r: 24, label: q('Dismiss'), onSelect: 'UpdateContext({@locBannerHidden: true})' })
    ])
  });

  comp({
    id: 'empty-state', name: 'Empty state', cat: 'Feedback', w: 360, h: 280,
    desc: 'Content-unavailable view: a large line icon, a short title, one helpful sentence and a tinted text action.',
    ui: (t) => cnt('cntEmpty', 0, 0, 360, 280, { fill: '{BG}', r: '{R}' }, [
      img('imgEmptyIcon', 148, 36, 64, 64, svgStatic("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' fill='none' stroke='" + t.M + "' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><rect x='12' y='10' width='40' height='46' rx='9'/><path d='M24 8h16v8H24zM22 30l4 4 8-8M22 44h20'/></svg>")),
      txt('txtEmptyTitle', 20, 116, 320, 30, 'No snags yet', { size: 24, weight: 'Bold', align: 'Center' }),
      txt('txtEmptyBody', 40, 150, 280, 44, 'Snags raised on site will show here, newest first.', { color: '{M}', align: 'Center' }),
      btn('btnEmptyAction', 110, 206, 140, 40, 'Log a snag', { app: 'Transparent', color: '{AS}', onSelect: 'Notify("Open the snag form", NotificationType.Information)' })
    ])
  });

  comp({
    id: 'hud', name: 'Success HUD', cat: 'Feedback', w: 160, h: 160,
    desc: 'Square heads-up confirmation in dark glass with a large tick, the classic Apple saved overlay.',
    ui: () => cnt('cntHud', 0, 0, 160, 160, { fill: dv('rgba(14,26,20,.88)', 'RGBA(14, 26, 20, 0.88)'), r: 28, shadow: 'Bold', vis: dv(true, '!@locHudHidden') }, [
      img('imgHudTick', 46, 28, 68, 68, svgStatic("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 68 68'><path d='M16 35l12 12 24-26' fill='none' stroke='#FFFFFF' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/></svg>")),
      txt('txtHudLabel', 0, 106, 160, 24, 'Saved', { size: 17, weight: 'Semibold', color: '#FFFFFF', align: 'Center' }),
      btn('btnHudHit', 0, 0, 160, 160, '', { app: 'Transparent', r: 28, label: q('Dismiss'), onSelect: 'UpdateContext({@locHudHidden: true})' })
    ])
  });

  /* ================= MOTION ================= */
  const motion = (o) => comp({ id: o.id, name: o.name, cat: 'Animations', w: o.w, h: o.h, desc: o.desc, ui: (t) => img(o.ctl, 0, 0, o.w, o.h, svgStatic(o.svg(t))) });

  motion({
    id: 'activity-indicator', name: 'Spoke spinner', ctl: 'imgSpokes', w: 100, h: 100,
    desc: 'The classic twelve-spoke activity indicator, stepping round with fading tails.',
    svg: (t) => open(100, 100) + "<g stroke='" + t.M + "' stroke-width='6' stroke-linecap='round'>" + Array.from({ length: 12 }, (_, i) => "<line x1='50' y1='18' x2='50' y2='32' stroke-opacity='" + (0.16 + i / 13).toFixed(2) + "' transform='rotate(" + i * 30 + " 50 50)'/>").join('') +
      "<animateTransform attributeName='transform' type='rotate' values='" + Array.from({ length: 12 }, (_, i) => i * 30 + ' 50 50').join(';') + "' dur='" + t.dur(0.85) + "' calcMode='discrete' repeatCount='indefinite'/></g></svg>"
  });

  motion({
    id: 'download-ring', name: 'Download ring', ctl: 'imgDownload', w: 100, h: 100,
    desc: 'App Store-style progress: a thin ring filling round with a stop square in the middle.',
    svg: (t) => open(100, 100) + "<circle cx='50' cy='50' r='30' fill='none' stroke='" + t.U + "' stroke-width='5'/><circle cx='50' cy='50' r='30' fill='none' stroke='" + t.AS + "' stroke-width='5' stroke-linecap='round' pathLength='100' stroke-dasharray='100' transform='rotate(-90 50 50)'>" +
      "<animate attributeName='stroke-dashoffset' values='100;0' dur='" + t.dur(2.6) + "' repeatCount='indefinite'/></circle><rect x='43' y='43' width='14' height='14' rx='3' fill='" + t.AS + "'/></svg>"
  });

  motion({
    id: 'typing-bubble', name: 'Typing bubble', ctl: 'imgTyping', w: 120, h: 72,
    desc: 'Chat bubble with three dots pulsing in turn. Show it while a reply or a flow is running.',
    svg: (t) => open(120, 72) + "<circle cx='22' cy='56' r='7' fill='" + t.U + "'/><circle cx='14' cy='66' r='3.5' fill='" + t.U + "'/><rect x='24' y='12' width='84' height='44' rx='22' fill='" + t.U + "'/>" +
      [0, 1, 2].map((i) => "<circle cx='" + (48 + i * 18) + "' cy='34' r='6' fill='" + t.M + "'><animate attributeName='fill-opacity' values='.3;1;.3' dur='" + t.dur(1.1) + "' begin='" + (i * 0.18 * t.sp).toFixed(2) + "s' repeatCount='indefinite'/></circle>").join('') + '</svg>'
  });

  motion({
    id: 'success-check', name: 'Success check', ctl: 'imgSuccess', w: 120, h: 120,
    desc: 'A filled circle pops in, then the tick draws itself. Loops so it reads in a still preview too.',
    svg: (t) => { const d = t.dur(2.2);
      return open(120, 120) + "<circle cx='60' cy='60' r='0' fill='" + t.G + "'><animate attributeName='r' values='0;46;42;42;0' keyTimes='0;0.22;0.32;0.9;1' dur='" + d + "' begin='-0.6s' repeatCount='indefinite'/></circle>" +
        "<path d='M40 61l13 13 28-29' fill='none' stroke='" + t.C + "' stroke-width='7' stroke-linecap='round' stroke-linejoin='round' pathLength='100' stroke-dasharray='100'><animate attributeName='stroke-dashoffset' values='100;100;0;0;100' keyTimes='0;0.3;0.5;0.9;1' dur='" + d + "' begin='-0.6s' repeatCount='indefinite'/></path></svg>"; }
  });

  motion({
    id: 'glow-orb', name: 'Glow orb', ctl: 'imgOrb', w: 140, h: 140,
    desc: 'Soft, slowly turning orb of light for assistant or “listening” moments. Blurred layers in your accent.',
    svg: (t) => open(140, 140) + "<defs><filter id='ob' x='-50%' y='-50%' width='200%' height='200%'><feGaussianBlur stdDeviation='9'/></filter><clipPath id='oc'><circle cx='70' cy='70' r='44'/></clipPath></defs>" +
      "<circle cx='70' cy='70' r='50' fill='" + t.A + "' fill-opacity='.25' filter='url(#ob)'><animate attributeName='r' values='46;54;46' dur='" + t.dur(2.4) + "' repeatCount='indefinite'/></circle>" +
      "<g clip-path='url(#oc)'><rect width='140' height='140' fill='" + t.G + "'/><g filter='url(#ob)'><circle cx='52' cy='56' r='30' fill='" + t.A + "'/><circle cx='92' cy='86' r='26' fill='#62B5E5'/><circle cx='86' cy='46' r='18' fill='#F7F4EA' fill-opacity='.8'/>" +
      "<animateTransform attributeName='transform' type='rotate' from='0 70 70' to='360 70 70' dur='" + t.dur(5) + "' repeatCount='indefinite'/></g></g></svg>"
  });

})();
