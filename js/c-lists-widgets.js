/* Zebda UI — Lists and Widgets. Apple-style, original. */
(function () {
  'use strict';
  const { E, dv, items, svg, svgStatic, html, comp, q, fxInitials } = ZB;
  const { cnt, txt, btn, gal, img, htm } = E;
  const TW = (d) => dv((c) => c.tw - (d || 0), d ? 'Parent.TemplateWidth - ' + d : 'Parent.TemplateWidth');
  const CX = (w) => dv((c) => (c.tw - w) / 2, '(Parent.TemplateWidth - ' + w + ') / 2');
  const F = (k) => dv((c) => c.d[k], 'ThisItem.' + k);
  const hit = (n, w, h, onSelect, label) => btn(n, 0, 0, w, h, '', { app: 'Transparent', onSelect, label });
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const gbp = (n) => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const FONT = 'font-family:-apple-system,Segoe UI,sans-serif';

  /* ================= LISTS ================= */

  const ACTIONS = [['Chat', 'message'], ['Call', 'call'], ['Video', 'video'], ['Mail', 'mail']];
  comp({
    id: 'contact-card', name: 'Contact card', cat: 'Lists', w: 360, h: 308,
    desc: 'Contacts-style person card: big avatar, name, role, four quick actions and a tappable phone number.',
    ui: () => cnt('cntContact', 0, 0, 360, 308, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
      txt('txtContactAvatar', 140, 22, 80, 80, 'AH', { size: 30, weight: 'Semibold', fill: '{G}', color: '{C}', r: 40, align: 'Center', mid: 1 }),
      txt('txtContactName', 0, 112, 360, 30, 'Amira Hassan', { size: 24, weight: 'Bold', align: 'Center' }),
      txt('txtContactRole', 0, 144, 360, 20, 'Building surveyor · Leeds', { size: 14, color: '{M}', align: 'Center' }),
      gal('galContactActions', 16, 180, 328, 64, items(ACTIONS.map((a) => ({ Icon: a[0], Label: a[1] }))), { size: 64, wrap: 4 }, [
        txt('txtContactTile', 4, 0, TW(8), 64, '', { fill: '{U}', r: '{Ri}' }),
        btn('btnContactIcon', CX(32), 8, 32, 28, '', { app: 'Transparent', icon: F('Icon'), color: '{AS}', isz: 21 }),
        txt('txtContactAction', 0, 40, TW(), 16, F('Label'), { size: 11, weight: 'Semibold', align: 'Center', color: '{AS}' }),
        hit('btnContactAction', TW(), 64, 'Notify("Start " & ThisItem.Label, NotificationType.Information)', 'ThisItem.Label')
      ]),
      txt('txtContactPhoneLabel', 20, 258, 200, 16, 'mobile', { size: 12, color: '{M}' }),
      txt('txtContactPhone', 20, 274, 250, 22, '07700 900123', { color: '{AS}' })
    ])
  });

  const MAIL = [{ From: 'Jordan Blake', Time: '09:41', Subject: 'Materials order · £1,240', Preview: 'Fire doors and ironmongery for level 2. Supplier quote attached and it needs sign-off today.', Unread: 1 },
    { From: 'Sara Okafor', Time: 'Yesterday', Subject: 'Mileage claim · £386.50', Preview: 'Site visits to Leeds and Wakefield between 1 and 5 December.', Unread: 1 },
    { From: 'Dan Whitfield', Time: 'Mon', Subject: 'Variation · £2,980', Preview: 'Extra scaffold hire for two weeks after the weather delay.', Unread: 0 }];
  comp({
    id: 'inbox-list', name: 'Inbox list', cat: 'Lists', w: 380, h: 304,
    desc: 'Mail-style rows: sender in bold, time on the right, subject, two-line preview and an unread dot.',
    ui: () => cnt('cntInbox', 0, 0, 380, 304, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
      txt('txtInboxTitle', 20, 14, 240, 30, 'Approvals', { size: 24, weight: 'Bold' }),
      gal('galInbox', 0, 54, 380, 246, items(MAIL), { size: 82 }, [
        txt('txtInboxDot', 8, 14, 10, 10, '', { fill: '{A}', r: 5, vis: dv((c) => c.d.Unread === 1, 'ThisItem.Unread = 1') }),
        txt('txtInboxFrom', 24, 8, 240, 22, F('From'), { weight: 'Semibold', wrap: false }),
        txt('txtInboxTime', 264, 8, 100, 20, F('Time'), { size: 13, color: '{M}', align: 'End' }),
        txt('txtInboxSubject', 24, 29, 340, 18, F('Subject'), { size: 14, wrap: false }),
        txt('txtInboxPreview', 24, 47, 340, 34, F('Preview'), { size: 13, color: '{M}' }),
        txt('txtInboxLine', 24, 81, 356, 1, '', { fill: '{B}' }),
        hit('btnInboxRow', TW(), 82, 'Notify("Open: " & ThisItem.Subject, NotificationType.Information)', 'ThisItem.Subject')
      ])
    ])
  });

  const TASKS = [{ Id: 1, Task: 'Confirm scaffold delivery', Due: 'Today, 10:00', Late: 0 }, { Id: 2, Task: 'Upload fire door photos', Due: 'Yesterday', Late: 1 },
    { Id: 3, Task: 'Book asbestos re-test', Due: 'Fri 12 Dec', Late: 0 }, { Id: 4, Task: 'Send weekly report', Due: 'Fri 12 Dec', Late: 0 }, { Id: 5, Task: 'Order PPE refill', Due: 'Mon 15 Dec', Late: 0 }];
  comp({
    id: 'reminders', name: 'Reminders list', cat: 'Lists', w: 360, h: 304,
    desc: 'Reminders-style tasks with hollow rings that fill with a tick. Overdue dates turn red. Ticks live in colDone.',
    ui: (t) => {
      const ring = svgStatic("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><circle cx='12' cy='12' r='10' fill='none' stroke='" + t.M + "' stroke-opacity='.55' stroke-width='1.6'/></svg>");
      const done = svgStatic("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><circle cx='12' cy='12' r='11' fill='" + t.A + "'/><path d='M7 12.4l3.2 3.2L17 9' fill='none' stroke='" + t.Ai + "' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/></svg>");
      const on = 'ThisItem.Id in @colDone.Id';
      return cnt('cntReminders', 0, 0, 360, 304, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtRemindersTitle', 18, 14, 220, 32, 'Site tasks', { size: 26, weight: 'Bold', color: '{AS}' }),
        txt('txtRemindersCount', 240, 14, 102, 32, dv('5', 'CountRows(@galReminders.AllItems) - CountRows(@colDone)'), { size: 26, weight: 'Bold', color: '{AS}', align: 'End' }),
        gal('galReminders', 0, 56, 360, 240, items(TASKS), { size: 48 }, [
          img('imgReminderRing', 16, 12, 24, 24, { uri: ring.uri, fx: 'If(' + on + ', ' + done.fx + ', ' + ring.fx + ')' }),
          txt('txtReminderTask', 52, 5, 290, 22, F('Task'), { color: dv('{T}', 'If(' + on + ', {M}, {T})'), wrap: false }),
          txt('txtReminderDue', 52, 26, 290, 18, F('Due'), { size: 12, color: dv((c) => (c.d.Late ? '{N}' : '{M}'), 'If(ThisItem.Late = 1, {N}, {M})') }),
          txt('txtReminderLine', 52, 47, 308, 1, '', { fill: '{B}' }),
          hit('btnReminder', TW(), 48, 'If(\n    ' + on + ',\n    Remove(@colDone, LookUp(@colDone, Id = ThisItem.Id)),\n    Collect(@colDone, {Id: ThisItem.Id})\n)', 'ThisItem.Task')
        ])
      ]);
    }
  });

  comp({
    id: 'agenda', name: 'Day agenda', cat: 'Lists', w: 380, h: 304,
    desc: 'Calendar day list: start and end times, a coloured bar and soft block per event, title and place.',
    ui: (t) => {
      const ev = [['08:00', '08:30', 'Toolbox talk', 'Site cabin', t.G], ['09:30', '11:00', 'Roof survey', 'Block B', t.AS], ['13:00', '14:00', 'Client walk-round', 'Main entrance', '#0A84FF'], ['15:30', '16:00', 'Snag review', 'Teams call', '#E5484D']]
        .map((e) => ({ Start: e[0], End: e[1], Title: e[2], Place: e[3], Col: e[4], Soft: t.mix(e[4], t.S, t.dark ? 0.8 : 0.86) }));
      return cnt('cntAgenda', 0, 0, 380, 304, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtAgendaTitle', 18, 14, 340, 30, dv('Today · ' + today().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }), '"Today · " & Text(Today(), "ddd d mmm")'), { size: 22, weight: 'Bold' }),
        gal('galAgenda', 0, 54, 380, 244, items(ev), { size: 61 }, [
          txt('txtAgendaStart', 18, 8, 56, 18, F('Start'), { size: 13, weight: 'Semibold' }),
          txt('txtAgendaEnd', 18, 27, 56, 16, F('End'), { size: 12, color: '{M}' }),
          txt('txtAgendaBlock', 78, 4, 286, 52, '', { fill: dv((c) => c.d.Soft, 'ColorValue(ThisItem.Soft)'), r: 8 }),
          txt('txtAgendaBar', 78, 4, 4, 52, '', { fill: dv((c) => c.d.Col, 'ColorValue(ThisItem.Col)'), r: 2 }),
          txt('txtAgendaEvent', 92, 9, 266, 20, F('Title'), { size: 14, weight: 'Semibold', wrap: false }),
          txt('txtAgendaPlace', 92, 29, 266, 18, F('Place'), { size: 12, color: '{M}' })
        ])
      ]);
    }
  });

  const FILES = [['O&M manual', 'PDF', '4.2 MB'], ['Asset register', 'XLS', '860 KB'], ['Level 2 plan', 'DWG', '12.6 MB'], ['Snag photos', 'ZIP', '48 MB'], ['Fire strategy', 'PDF', '2.1 MB'], ['Test certificates', 'PDF', '6.8 MB']];
  comp({
    id: 'files-grid', name: 'Files grid', cat: 'Lists', w: 380, h: 316,
    desc: 'Files-app grid of document tiles tinted by type, with name and size under each. Three across.',
    ui: (t) => {
      const tint = { PDF: '#E5484D', XLS: '#2F9E5B', DWG: '#0A84FF', ZIP: '#8E8E93' };
      const rows = FILES.map((f) => ({ Name: f[0], Ext: f[1], Size: f[2], Col: tint[f[1]], Soft: t.mix(tint[f[1]], t.S, t.dark ? 0.78 : 0.86) }));
      return cnt('cntFiles', 0, 0, 380, 316, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtFilesTitle', 18, 14, 240, 30, 'Handover', { size: 24, weight: 'Bold' }),
        btn('btnFilesMore', 324, 12, 40, 36, '', { app: 'Transparent', icon: 'MoreHorizontal', color: '{AS}', label: q('More') }),
        gal('galFiles', 10, 56, 360, 252, items(rows), { size: 126, wrap: 3 }, [
          txt('txtFileThumb', CX(60), 4, 60, 74, F('Ext'), { size: 12, weight: 'Bold', align: 'Center', mid: 1, r: 10, fill: dv((c) => c.d.Soft, 'ColorValue(ThisItem.Soft)'), color: dv((c) => c.d.Col, 'ColorValue(ThisItem.Col)') }),
          txt('txtFileName', 4, 84, TW(8), 18, F('Name'), { size: 13, weight: 'Semibold', align: 'Center', wrap: false }),
          txt('txtFileSize', 4, 102, TW(8), 16, F('Size'), { size: 11, color: '{M}', align: 'Center' }),
          hit('btnFile', TW(), 126, 'Notify("Open " & ThisItem.Name, NotificationType.Information)', 'ThisItem.Name')
        ])
      ]);
    }
  });

  const DETAILS = [['Manufacturer', 'Daikin'], ['Installed', '2019'], ['Last service', '14 Jun 2026'], ['Status', 'Overdue']];
  comp({
    id: 'details-list', name: 'Details sheet', cat: 'Lists', w: 360, h: 276,
    desc: 'Asset header with a tile and subtitle, then key–value rows. Status values can switch to red.',
    ui: () => cnt('cntDetails', 0, 0, 360, 276, { fill: '{BG}', r: '{R}' }, [
      txt('txtDetailsTile', 16, 16, 48, 48, 'AHU', { size: 13, weight: 'Bold', fill: '{A}', color: '{Ai}', r: 12, align: 'Center', mid: 1 }),
      txt('txtDetailsTitle', 76, 16, 260, 26, 'AHU-02', { size: 20, weight: 'Bold' }),
      txt('txtDetailsSub', 76, 42, 260, 20, 'Air handling unit · Level 3', { size: 13, color: '{M}' }),
      cnt('cntDetailsGroup', 16, 80, 328, 176, { fill: '{S}', r: '{Ri}' }, [
        gal('galDetails', 0, 0, 328, 176, items(DETAILS.map((d) => ({ Key: d[0], Val: d[1] }))), { size: 44 }, [
          txt('txtDetailKey', 16, 0, 150, 44, F('Key'), { mid: 1 }),
          txt('txtDetailVal', 150, 0, 162, 44, F('Val'), { mid: 1, align: 'End', color: dv((c) => (c.d.Val === 'Overdue' ? '{N}' : '{M}'), 'If(ThisItem.Val = "Overdue", {N}, {M})'), weight: dv((c) => (c.d.Val === 'Overdue' ? 'Semibold' : 'Regular'), 'If(ThisItem.Val = "Overdue", \'TextCanvas.Weight\'.Semibold, \'TextCanvas.Weight\'.Regular)') }),
          txt('txtDetailLine', 16, 43, 312, 1, '', { fill: '{B}', vis: dv((c) => c.i < 3, 'ThisItem.Key <> "Status"') })
        ])
      ])
    ])
  });

  const NOTES = [{ Title: 'Job #4821 completed', Body: 'Priya closed the roof survey and added 6 photos.', Time: 'now' }, { Title: 'Approval needed', Body: 'Dan Whitfield sent a £2,980 variation for sign-off.', Time: '12m ago' }];
  comp({
    id: 'notification-stack', name: 'Notification stack', cat: 'Lists', w: 380, h: 214,
    desc: 'Lock-screen style notifications with an app tile, bold title, time and body, stacked over a peeking card.',
    ui: () => cnt('cntNotifs', 0, 0, 380, 214, {}, [
      txt('txtNotifPeek', 26, 188, 328, 20, '', { fill: '{S/0.6}', r: 14 }),
      gal('galNotifs', 8, 4, 364, 196, items(NOTES), { size: 96 }, [
        txt('txtNotifCard', 0, 0, 364, 88, '', { fill: '{S}', r: '{R}' }),
        txt('txtNotifIcon', 14, 16, 38, 38, 'Z', { size: 18, weight: 'Bold', fill: '{D}', color: '{A}', r: 9, align: 'Center', mid: 1 }),
        txt('txtNotifTitle', 64, 14, 220, 20, F('Title'), { weight: 'Semibold', wrap: false }),
        txt('txtNotifTime', 284, 14, 66, 18, F('Time'), { size: 12, color: '{M}', align: 'End' }),
        txt('txtNotifBody', 64, 35, 286, 40, F('Body'), { size: 14 })
      ])
    ])
  });

  const ROWS = [{ Asset: 'AHU-02', Location: 'Level 3 plant room', Due: '12 Dec', Status: 'Overdue' }, { Asset: 'Fire panel', Location: 'Ground reception', Due: '18 Dec', Status: 'Due soon' },
    { Asset: 'Lift 1', Location: 'Core A', Due: '07 Jan', Status: 'Booked' }, { Asset: 'Boiler B', Location: 'Basement', Due: '22 Jan', Status: 'Booked' }];
  const tableHtml = (t) => html((m) => {
    const th = "padding:10px 16px;text-align:left;font-size:12px;font-weight:600;color:" + t.M;
    const td = "padding:13px 16px;border-top:1px solid " + t.B;
    const dot = (s) => (s === 'Overdue' ? t.N : s === 'Due soon' ? t.W : t.P);
    return "<div style='" + FONT + ";background:" + t.S + ";border-radius:" + t.R + "px;overflow:hidden;color:" + t.T + ";font-size:14px;box-shadow:0 6px 18px rgba(0,0,0,.06)'><div style='padding:16px 16px 6px;font-size:20px;font-weight:700'>Planned maintenance</div><table style='width:100%;border-collapse:collapse'><tr>" +
      ['Asset', 'Location', 'Due', 'Status'].map((h) => "<th style='" + th + "'>" + h + '</th>').join('') + '</tr>' +
      m.loop(ROWS, 'rows', (d) => "<tr><td style='" + td + ";font-weight:600'>" + m.v(() => d.Asset, 'Asset') + "</td><td style='" + td + ";color:" + t.M + "'>" + m.v(() => d.Location, 'Location') + "</td><td style='" + td + "'>" + m.v(() => d.Due, 'Due') +
        "</td><td style='" + td + ";white-space:nowrap'><span style='display:inline-block;width:8px;height:8px;border-radius:4px;margin-right:7px;background:" + m.v(() => dot(d.Status), 'Switch(Status, "Overdue", "' + t.N + '", "Due soon", "' + t.W + '", "' + t.P + '")') + "'></span>" + m.v(() => d.Status, 'Status') + '</td></tr>') +
      '</table></div>';
  }, 'rows: ' + items(ROWS).fx.replace(/\n/g, '\n    '));
  comp({
    id: 'data-table', name: 'Clean table', cat: 'Lists', w: 560, h: 260,
    desc: 'Numbers-style table: no grid lines, just hairlines between rows and a coloured status dot.',
    ui: (t) => htm('htmTable', 0, 0, 560, 260, tableHtml(t))
  });

  /* ================= WIDGETS ================= */

  comp({
    id: 'widget-trio', name: 'Widget trio', cat: 'Widgets', w: 500, h: 158,
    desc: 'Three square home-screen widgets: a light count, a dark one with mini bars and an accent spend tile.',
    ui: (t) => {
      const bars = [40, 62, 48, 75, 58, 82, 66];
      const mini = svgStatic("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 126 44'>" + bars.map((v, i) => "<rect x='" + i * 18 + "' y='" + (44 - v * 0.5) + "' width='10' height='" + v * 0.5 + "' rx='3' fill='" + t.A + "' fill-opacity='" + (i === 6 ? 1 : 0.35) + "'/>").join('') + '</svg>');
      return cnt('cntWidgets', 0, 0, 500, 158, {}, [
        cnt('cntWidgetJobs', 0, 0, 156, 156, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
          btn('btnWidgetJobsIcon', 8, 8, 36, 36, '', { app: 'Transparent', icon: 'ClipboardTask', color: '{AS}', isz: 22 }),
          txt('txtWidgetJobsLabel', 16, 50, 130, 18, 'Open jobs', { size: 13, weight: 'Semibold', color: '{M}' }),
          txt('txtWidgetJobsValue', 16, 68, 130, 44, '128', { size: 38, weight: 'Bold' }),
          txt('txtWidgetJobsDelta', 16, 118, 130, 20, '+12 this week', { size: 13, weight: 'Semibold', color: '{P}' })
        ]),
        cnt('cntWidgetResp', 172, 0, 156, 156, { fill: '{D}', r: '{R}', shadow: 'Light' }, [
          txt('txtWidgetRespLabel', 16, 16, 130, 18, 'Avg. response', { size: 13, weight: 'Semibold', color: '{C/0.7}' }),
          txt('txtWidgetRespValue', 16, 34, 130, 44, '3.4h', { size: 38, weight: 'Bold', color: '{A}' }),
          img('imgWidgetRespBars', 16, 96, 124, 44, mini)
        ]),
        cnt('cntWidgetSpend', 344, 0, 156, 156, { fill: '{A}', r: '{R}', shadow: 'Light' }, [
          txt('txtWidgetSpendLabel', 16, 16, 130, 18, 'Spend · Dec', { size: 13, weight: 'Semibold', color: '{Ai}' }),
          txt('txtWidgetSpendValue', 16, 36, 130, 40, '£42.1k', { size: 32, weight: 'Bold', color: '{Ai}' }),
          txt('txtWidgetSpendOf', 16, 80, 130, 18, 'of £60k budget', { size: 13, color: '{Ai}' }),
          txt('txtWidgetSpendTrack', 16, 126, 124, 6, '', { fill: '{Ai/0.18}', r: 3 }),
          txt('txtWidgetSpendFill', 16, 126, 87, 6, '', { fill: '{Ai}', r: 3 })
        ])
      ]);
    }
  });

  const progress = () => { const s = new Date(2026, 5, 1), e = new Date(2027, 2, 31); return Math.round(100 * Math.min(1, Math.max(0, (today() - s) / (e - s)))); };
  comp({
    id: 'countdown-widget', name: 'Countdown widget', cat: 'Widgets', w: 340, h: 160,
    desc: 'Medium widget: days left to a target date in big type, plus a ring showing how far through the programme you are.',
    ui: (t) => {
      const tg = 'Date(2027, 3, 31)', st = 'Date(2026, 6, 1)';
      const ring = svg((m) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' font-family='-apple-system,Segoe UI,sans-serif'><circle cx='50' cy='50' r='40' fill='none' stroke='" + t.U + "' stroke-width='10'/>" +
        "<circle cx='50' cy='50' r='40' fill='none' stroke='" + t.A + "' stroke-width='10' stroke-linecap='round' pathLength='100' stroke-dasharray='" + m.v(progress, 'p') + " 100' transform='rotate(-90 50 50)'/>" +
        "<text x='50' y='56' font-size='18' font-weight='700' text-anchor='middle' fill='" + t.T + "'>" + m.v(progress, 'p') + "%</text></svg>",
      'p: Round(100 * Min(1, Max(0, DateDiff(' + st + ', Today(), TimeUnit.Days) / DateDiff(' + st + ', ' + tg + ', TimeUnit.Days))), 0)');
      const left = Math.max(0, Math.round((new Date(2027, 2, 31) - today()) / 864e5));
      return cnt('cntCountdown', 0, 0, 340, 160, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtCountdownLabel', 18, 18, 200, 18, 'Practical completion', { size: 13, weight: 'Semibold', color: '{M}' }),
        txt('txtCountdownDays', 18, 40, 190, 58, dv(String(left), 'Max(0, DateDiff(Today(), ' + tg + ', TimeUnit.Days))'), { size: 52, weight: 'Bold' }),
        txt('txtCountdownUnit', 18, 100, 190, 20, 'days to go', { size: 15, color: '{M}' }),
        txt('txtCountdownDate', 18, 124, 190, 18, dv('Due 31 Mar 2027', '"Due " & Text(' + tg + ', "d mmm yyyy")'), { size: 13, weight: 'Semibold', color: '{AS}' }),
        img('imgCountdownRing', 214, 24, 110, 110, ring)
      ]);
    }
  });

  comp({
    id: 'live-activity', name: 'Live activity', cat: 'Widgets', w: 380, h: 140,
    desc: 'Lock-screen live activity for a job in progress: who is coming, the ETA and a route bar with a marker.',
    ui: () => cnt('cntLive', 0, 0, 380, 140, { fill: '{D}', r: 26 }, [
      txt('txtLiveIconBg', 16, 16, 44, 44, '', { fill: '{A}', r: 22 }),
      btn('btnLiveIcon', 16, 16, 44, 44, '', { app: 'Transparent', icon: 'VehicleTruck', color: '{Ai}', isz: 22 }),
      txt('txtLiveTitle', 72, 16, 200, 22, 'Engineer on the way', { weight: 'Semibold', color: '{C}' }),
      txt('txtLiveSub', 72, 38, 200, 18, 'Priya · Van 14', { size: 13, color: '{C/0.6}' }),
      txt('txtLiveEta', 260, 14, 104, 32, '12 min', { size: 26, weight: 'Bold', color: '{A}', align: 'End' }),
      txt('txtLiveTrack', 16, 88, 348, 6, '', { fill: '{C/0.18}', r: 3 }),
      txt('txtLiveFill', 16, 88, 216, 6, '', { fill: '{A}', r: 3 }),
      txt('txtLiveMarker', 224, 83, 16, 16, '', { fill: '{A}', r: 8 }),
      txt('txtLiveFrom', 16, 106, 160, 18, 'Leeds depot', { size: 12, color: '{C/0.6}' }),
      txt('txtLiveTo', 204, 106, 160, 18, 'Riverside site', { size: 12, color: '{C/0.6}', align: 'End' })
    ])
  });

  const qr = (t) => {
    const N = 21, cell = 5, o = 8; let r = '';
    const finder = (x, y) => "<rect x='" + (o + x * cell) + "' y='" + (o + y * cell) + "' width='35' height='35' rx='6' fill='#0E1A14'/><rect x='" + (o + x * cell + 5) + "' y='" + (o + y * cell + 5) + "' width='25' height='25' rx='4' fill='#FFFFFF'/><rect x='" + (o + x * cell + 10) + "' y='" + (o + y * cell + 10) + "' width='15' height='15' rx='3' fill='#0E1A14'/>";
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const inF = (i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12);
      if (!inF && (i * 7 + j * 13 + i * j) % 5 < 2) r += "<rect x='" + (o + i * cell) + "' y='" + (o + j * cell) + "' width='5' height='5' rx='1' fill='#0E1A14'/>";
    }
    return svgStatic("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 121 121'><rect width='121' height='121' rx='14' fill='#FFFFFF'/>" + r + finder(0, 0) + finder(14, 0) + finder(0, 14) + '</svg>');
  };
  comp({
    id: 'wallet-pass', name: 'Site pass', cat: 'Widgets', w: 320, h: 420,
    desc: 'Wallet-style visitor pass with the signed-in user’s name, site, host and a code block. Swap the code for a real barcode image.',
    ui: (t) => {
      const f = (n, x, y, label, val, valFx) => [txt('txtPass' + n + 'Label', x, y, 140, 14, label, { size: 11, weight: 'Semibold', color: '{C/0.6}' }), txt('txtPass' + n, x, y + 16, 140, 22, valFx ? dv(val, valFx) : val, { size: 16, weight: 'Semibold', color: '{C}', wrap: false })];
      return cnt('cntPass', 0, 0, 320, 420, { fill: '{G}', r: '{R}', shadow: 'Regular' }, [
        txt('txtPassLogo', 20, 20, 36, 36, 'Z', { size: 18, weight: 'Bold', fill: '{A}', color: '{Ai}', r: 9, align: 'Center', mid: 1 }),
        txt('txtPassBrand', 66, 20, 140, 36, 'Site pass', { size: 17, weight: 'Semibold', color: '{C}', mid: 1 }),
        txt('txtPassTypeLabel', 180, 20, 120, 14, 'VISITOR', { size: 11, weight: 'Semibold', color: '{C/0.6}', align: 'End' }),
        txt('txtPassType', 180, 36, 120, 20, 'Level 2', { size: 15, weight: 'Semibold', color: '{C}', align: 'End' }),
        txt('txtPassNameLabel', 20, 78, 200, 14, 'NAME', { size: 11, weight: 'Semibold', color: '{C/0.6}' }),
        txt('txtPassName', 20, 94, 280, 32, dv('Amira Hassan', 'User().FullName'), { size: 26, weight: 'Bold', color: '{C}', wrap: false }),
        ...f('Site', 20, 142, 'SITE', 'Riverside Depot'),
        ...f('Valid', 180, 142, 'VALID', today().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), 'Text(Today(), "d mmm")'),
        ...f('Host', 20, 192, 'HOST', 'Tom Reid'),
        ...f('Induction', 180, 192, 'INDUCTION', '✓ Complete'),
        img('imgPassCode', 99, 250, 122, 122, qr(t)),
        txt('txtPassFoot', 0, 384, 320, 18, 'Show at the gate', { size: 12, color: '{C/0.6}', align: 'Center' })
      ]);
    }
  });

  const LINES = [{ Item: 'LED panel 600×600', Qty: 12, Price: 38.5, Icon: 'Lightbulb' }, { Item: 'Emergency bulkhead', Qty: 6, Price: 54, Icon: 'Flash' }, { Item: 'PIR sensor', Qty: 10, Price: 21.75, Icon: 'Eye' }];
  comp({
    id: 'order-bag', name: 'Order summary', cat: 'Widgets', w: 360, h: 330,
    desc: 'Bag-style summary: item tiles, quantities, line totals, then subtotal, 20% VAT and total from Sum().',
    ui: () => {
      const sub = LINES.reduce((s, l) => s + l.Qty * l.Price, 0), sum = 'Sum(@galBag.AllItems, Qty * Price)';
      const tot = (n, y, label, val, valFx, big) => [txt('txtBag' + n + 'Label', 18, y, 160, 24, label, { size: big ? 18 : 14, weight: big ? 'Bold' : 'Regular', color: big ? '{T}' : '{M}', mid: 1 }),
        txt('txtBag' + n, 180, y, 162, 24, dv(gbp(val), 'Text(' + valFx + ', "£#,##0.00")'), { size: big ? 18 : 14, weight: big ? 'Bold' : 'Regular', color: big ? '{T}' : '{M}', align: 'End', mid: 1 })];
      return cnt('cntBag', 0, 0, 360, 330, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtBagTitle', 18, 14, 220, 30, 'Purchase order', { size: 22, weight: 'Bold' }),
        txt('txtBagRef', 240, 18, 102, 24, 'PO-2291', { size: 14, weight: 'Semibold', color: '{AS}', align: 'End', mid: 1 }),
        gal('galBag', 0, 54, 360, 174, items(LINES), { size: 58 }, [
          txt('txtBagTile', 18, 8, 42, 42, '', { fill: '{U}', r: 10 }),
          btn('btnBagIcon', 18, 8, 42, 42, '', { app: 'Transparent', icon: F('Icon'), color: '{AS}', isz: 20 }),
          txt('txtBagItem', 72, 9, 170, 20, F('Item'), { size: 14, weight: 'Semibold', wrap: false }),
          txt('txtBagQty', 72, 29, 170, 18, dv((c) => c.d.Qty + ' × ' + gbp(c.d.Price), 'ThisItem.Qty & " × " & Text(ThisItem.Price, "£#,##0.00")'), { size: 12, color: '{M}' }),
          txt('txtBagLine', 242, 8, 100, 42, dv((c) => gbp(c.d.Qty * c.d.Price), 'Text(ThisItem.Qty * ThisItem.Price, "£#,##0.00")'), { size: 14, weight: 'Semibold', align: 'End', mid: 1 })
        ]),
        txt('txtBagRule', 18, 234, 324, 1, '', { fill: '{B}' }),
        ...tot('Sub', 240, 'Subtotal', sub, sum),
        ...tot('Vat', 264, 'VAT (20%)', sub * 0.2, sum + ' * 0.2'),
        ...tot('Total', 292, 'Total', sub * 1.2, sum + ' * 1.2', true)
      ]);
    }
  });
})();
