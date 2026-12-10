/* Zebda UI — Navigation and Controls. Apple-style, original. */
(function () {
  'use strict';
  const { E, dv, items, svg, comp, q, fxInitials } = ZB;
  const { cnt, txt, btn, gal, img, inp } = E;
  const TW = (d) => dv((c) => c.tw - (d || 0), d ? 'Parent.TemplateWidth - ' + d : 'Parent.TemplateWidth');
  const CX = (w) => dv((c) => (c.tw - w) / 2, '(Parent.TemplateWidth - ' + w + ') / 2');
  const cf = (v) => (v === 'transparent' ? 'Color.Transparent' : /^#[0-9A-F]{6}$/i.test(v) ? 'ColorValue("' + v + '")' : v);
  const ifc = (cond, fxc, a, b) => dv((c) => (cond(c) ? a : b), 'If(' + fxc + ', ' + cf(a) + ', ' + cf(b) + ')');
  const ifa = (cond, fxc, a, b) => dv((c) => (cond(c) ? a : b), 'If(' + fxc + ", 'ButtonCanvas.Appearance'." + a + ", 'ButtonCanvas.Appearance'." + b + ')');
  const ifw = (cond, fxc, a, b) => dv((c) => (cond(c) ? a : b), 'If(' + fxc + ", 'TextCanvas.Weight'." + a + ", 'TextCanvas.Weight'." + b + ')');
  const hit = (n, w, h, onSelect, label) => btn(n, 0, 0, w, h, '', { app: 'Transparent', onSelect, label });
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const fmt = (d, o) => d.toLocaleDateString('en-GB', o);

  /* ================= NAVIGATION ================= */

  comp({
    id: 'large-title', name: 'Large title header', cat: 'Navigation', w: 390, h: 140,
    desc: 'iOS-style page top: today’s date in small type, a large bold title, the user’s initials and a search field.',
    ui: () => cnt('cntLargeTitle', 0, 0, 390, 140, { fill: '{BG}', r: '{R}' }, [
      txt('txtLargeDate', 16, 16, 300, 18, dv(() => fmt(today(), { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase(), 'Upper(Text(Today(), "dddd d mmmm"))'), { size: 12, weight: 'Semibold', color: '{M}' }),
      txt('txtLargeTitle', 16, 34, 300, 42, 'Inspections', { size: 32, weight: 'Bold' }),
      txt('txtLargeAvatar', 334, 30, 40, 40, dv('NA', fxInitials('User().FullName')), { size: 14, weight: 'Semibold', fill: '{AL}', r: 20, align: 'Center', mid: 1 }),
      inp('inpLargeSearch', 16, 88, 358, 38, 'Search jobs, sites or people', { r: 10 })
    ])
  });

  const SIDE = [['MailInbox', 'Inbox', 12], ['CalendarLtr', 'Today', 5], ['Location', 'Sites', 0], ['DataBarVertical', 'Reports', 0], ['People', 'Team', 0]];
  comp({
    id: 'side-nav', name: 'Sidebar', cat: 'Navigation', w: 280, h: 430,
    desc: 'iPad-style sidebar with a large title, icon rows, counts, a soft selected highlight and a pinned section.',
    ui: () => {
      const s = (c) => c.i === 0, sf = 'Coalesce(@locSide, 1) = ThisItem.Id';
      return cnt('cntSidebar', 0, 0, 280, 430, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtSideTitle', 20, 20, 240, 32, 'Workspace', { size: 24, weight: 'Bold' }),
        gal('galSide', 10, 64, 260, 250, items(SIDE.map((r, i) => ({ Id: i + 1, Icon: r[0], Label: r[1], Count: r[2] }))), { size: 50 }, [
          txt('txtSideSel', 0, 5, TW(), 40, '', { fill: ifc(s, sf, '{AL}', 'transparent'), r: '{Ri}' }),
          btn('btnSideIcon', 6, 9, 32, 32, '', { app: 'Transparent', icon: dv((c) => c.d.Icon, 'ThisItem.Icon'), color: '{AS}', isz: 20 }),
          txt('txtSideLabel', 46, 5, 150, 40, dv((c) => c.d.Label, 'ThisItem.Label'), { mid: 1, weight: ifw(s, sf, 'Semibold', 'Regular') }),
          txt('txtSideCount', 196, 5, 50, 40, dv((c) => c.d.Count, 'ThisItem.Count'), { mid: 1, align: 'End', color: '{M}', size: 14, vis: dv((c) => c.d.Count > 0, 'ThisItem.Count > 0') }),
          hit('btnSideRow', TW(), 50, 'UpdateContext({@locSide: ThisItem.Id})', 'ThisItem.Label')
        ]),
        txt('txtSidePinned', 20, 330, 200, 18, 'Pinned', { size: 13, weight: 'Semibold', color: '{M}' }),
        txt('txtSidePin1Dot', 22, 364, 10, 10, '', { fill: '{A}', r: 5 }),
        txt('txtSidePin1', 42, 356, 220, 26, 'Riverside Depot', { mid: 1 }),
        txt('txtSidePin2Dot', 22, 396, 10, 10, '', { fill: '{G}', r: 5 }),
        txt('txtSidePin2', 42, 388, 220, 26, 'Harbour Court', { mid: 1 })
      ]);
    }
  });

  const TABS = [['Home', 'Home'], ['ClipboardTask', 'Jobs'], ['Map', 'Map'], ['Person', 'Profile']];
  comp({
    id: 'tab-bar', name: 'Floating tab bar', cat: 'Navigation', w: 440, h: 72,
    desc: 'Floating capsule tab bar with a pill behind the active tab and a separate round search button beside it.',
    ui: () => {
      const s = (c) => c.i === 0, sf = 'Coalesce(@locTab, 1) = ThisItem.Id';
      return cnt('cntTabBar', 0, 0, 440, 72, {}, [
        cnt('cntTabCapsule', 4, 4, 356, 64, { fill: '{S}', r: 32, shadow: 'Regular' }, [
          gal('galTabs', 4, 0, 348, 64, items(TABS.map((r, i) => ({ Id: i + 1, Icon: r[0], Label: r[1] }))), { size: 64, wrap: 4 }, [
            txt('txtTabPill', 2, 6, TW(4), 52, '', { fill: ifc(s, sf, '{U}', 'transparent'), r: 26 }),
            btn('btnTabIcon', CX(36), 9, 36, 28, '', { app: 'Transparent', icon: dv((c) => c.d.Icon, 'ThisItem.Icon'), color: ifc(s, sf, '{AS}', '{T}'), isz: 22 }),
            txt('txtTabLabel', 0, 37, TW(), 16, dv((c) => c.d.Label, 'ThisItem.Label'), { size: 10, weight: 'Semibold', align: 'Center', color: ifc(s, sf, '{AS}', '{T}') }),
            hit('btnTabHit', TW(), 64, 'UpdateContext({@locTab: ThisItem.Id})', 'ThisItem.Label')
          ])
        ]),
        cnt('cntTabSearch', 372, 4, 64, 64, { fill: '{S}', r: 32, shadow: 'Regular' }, [
          btn('btnTabSearch', 0, 0, 64, 64, '', { app: 'Transparent', icon: 'Search', isz: 24, r: 32, label: q('Search'), onSelect: 'Notify("Open search", NotificationType.Information)' })
        ])
      ]);
    }
  });

  comp({
    id: 'floating-toolbar', name: 'Selection toolbar', cat: 'Navigation', w: 360, h: 56,
    desc: 'Dark floating capsule for when items are selected: a live count (locSelectedCount) and share, delete and more actions.',
    ui: () => cnt('cntToolbar', 0, 0, 360, 56, { fill: '{D}', r: 28, shadow: 'Bold' }, [
      txt('txtToolbarCount', 22, 0, 120, 56, dv('3 selected', 'Coalesce(@locSelectedCount, 3) & " selected"'), { mid: 1, weight: 'Semibold', color: '{C}' }),
      btn('btnToolbarShare', 168, 6, 56, 44, '', { app: 'Transparent', icon: 'Share', color: '{C}', r: 22, label: q('Share'), onSelect: 'Notify("Share selected", NotificationType.Information)' }),
      btn('btnToolbarDelete', 228, 6, 56, 44, '', { app: 'Transparent', icon: 'Delete', color: '{N}', r: 22, label: q('Delete'), onSelect: 'Notify("Deleted " & Coalesce(@locSelectedCount, 3) & " items", NotificationType.Success);\nUpdateContext({@locSelectedCount: 0})' }),
      btn('btnToolbarMore', 288, 6, 56, 44, '', { app: 'Transparent', icon: 'MoreHorizontal', color: '{C}', r: 22, label: q('More'), onSelect: 'UpdateContext({@locSelectedCount: 3})' })
    ])
  });

  const PREFS = [['Alert', 'Notifications', 'On', '#E5484D'], ['WeatherMoon', 'Quiet hours', '22:00–07:00', '#5E5CE6'], ['Globe', 'Language', 'English (UK)', '#0A84FF'], ['LockClosed', 'Privacy', '', '#2F9E5B'], ['Folder', 'Offline files', '1.2 GB', '#8E8E93']];
  comp({
    id: 'settings-list', name: 'Settings list', cat: 'Navigation', w: 380, h: 292,
    desc: 'Inset grouped list like iOS Settings: coloured rounded-square icons, values on the right, hairline separators.',
    ui: () => cnt('cntSettings', 0, 0, 380, 292, { fill: '{BG}', r: '{R}' }, [
      cnt('cntSettingsGroup', 16, 16, 348, 260, { fill: '{S}', r: '{Ri}' }, [
        gal('galSettings', 0, 0, 348, 260, items(PREFS.map((r, i) => ({ Id: i + 1, Icon: r[0], Label: r[1], Detail: r[2], Tile: r[3] }))), { size: 52 }, [
          btn('btnSettingTile', 14, 11, 30, 30, '', { base: dv((c) => c.d.Tile, 'ColorValue(ThisItem.Tile)'), color: '#FFFFFF', icon: dv((c) => c.d.Icon, 'ThisItem.Icon'), r: 8, isz: 17 }),
          txt('txtSettingLabel', 56, 0, 170, 52, dv((c) => c.d.Label, 'ThisItem.Label'), { mid: 1 }),
          txt('txtSettingDetail', 196, 0, 116, 52, dv((c) => c.d.Detail, 'ThisItem.Detail'), { mid: 1, align: 'End', color: '{M}' }),
          txt('txtSettingChevron', 316, 0, 20, 52, '›', { mid: 1, size: 22, color: '{M}' }),
          txt('txtSettingLine', 56, 51, 292, 1, '', { fill: '{B}', vis: dv((c) => c.i < c.n - 1, 'ThisItem.Id < 5') }),
          hit('btnSettingRow', TW(), 52, 'Notify("Open " & ThisItem.Label, NotificationType.Information)', 'ThisItem.Label')
        ])
      ])
    ])
  });

  const SHARE = [['Mail', 'Email as PDF', 'Sends to the job contacts'], ['Chat', 'Post to Teams', 'Pick a channel'], ['Link', 'Copy link', 'Anyone in your organisation']];
  comp({
    id: 'bottom-sheet', name: 'Bottom sheet', cat: 'Navigation', w: 390, h: 340,
    desc: 'Half-height sheet with a grabber, title, round close button, grouped options and a full-width capsule button.',
    ui: () => cnt('cntSheet', 0, 0, 390, 340, { fill: '{BG}', rTop: 28, rBottom: 0, shadow: 'Bold', vis: dv(true, '!@locSheetClosed') }, [
      txt('txtSheetGrabber', 177, 8, 36, 5, '', { fill: '{B}', r: 3 }),
      txt('txtSheetTitle', 20, 28, 280, 28, 'Share report', { size: 20, weight: 'Bold' }),
      btn('btnSheetClose', 342, 26, 30, 30, '', { base: '{U}', color: '{M}', icon: 'Dismiss', r: 15, isz: 16, label: q('Close'), onSelect: 'UpdateContext({@locSheetClosed: true})' }),
      cnt('cntSheetGroup', 16, 72, 358, 180, { fill: '{S}', r: '{Ri}' }, [
        gal('galSheet', 0, 0, 358, 180, items(SHARE.map((r) => ({ Icon: r[0], Label: r[1], Hint: r[2] }))), { size: 60 }, [
          btn('btnSheetIcon', 14, 14, 32, 32, '', { base: '{AL}', color: '{AS}', icon: dv((c) => c.d.Icon, 'ThisItem.Icon'), r: 8, isz: 18 }),
          txt('txtSheetLabel', 58, 10, 260, 22, dv((c) => c.d.Label, 'ThisItem.Label'), { weight: 'Semibold' }),
          txt('txtSheetHint', 58, 31, 260, 18, dv((c) => c.d.Hint, 'ThisItem.Hint'), { size: 13, color: '{M}' }),
          txt('txtSheetLine', 58, 59, 300, 1, '', { fill: '{B}', vis: dv((c) => c.i < 2, 'ThisItem.Label <> "Copy link"') }),
          hit('btnSheetRow', TW(), 60, 'Notify(ThisItem.Label, NotificationType.Information)', 'ThisItem.Label')
        ])
      ]),
      btn('btnSheetDone', 16, 268, 358, 50, 'Done', { r: 25, onSelect: 'UpdateContext({@locSheetClosed: true})' })
    ])
  });

  /* ================= CONTROLS ================= */

  comp({
    id: 'segmented', name: 'Segmented control', cat: 'Controls', w: 340, h: 36,
    desc: 'Grey track with a raised thumb on the chosen segment, the way iOS does it. Read the choice from locSeg.',
    ui: () => {
      const s = (c) => c.i === 1, sf = 'ThisItem.Value = Coalesce(@locSeg, "Week")';
      return cnt('cntSegmented', 0, 0, 340, 36, { fill: '{U}', r: 9 }, [
        gal('galSegmented', 2, 2, 336, 32, items(['Day', 'Week', 'Month']), { size: 32, wrap: 3 }, [
          txt('txtSegment', 1, 0, TW(2), 32, dv((c) => c.d, 'ThisItem.Value'), { size: 13, align: 'Center', mid: 1, r: 7, fill: ifc(s, sf, '{K}', 'transparent'), weight: ifw(s, sf, 'Semibold', 'Medium')}),
          hit('btnSegment', TW(), 32, 'UpdateContext({@locSeg: ThisItem.Value})', 'ThisItem.Value')
        ])
      ]);
    }
  });

  const toggleRow = (n, y, label, v, startsOn) => {
    const on = startsOn ? '!' + v : v;
    return [
      txt('txt' + n + 'Label', 16, y, 240, 52, label, { mid: 1 }),
      cnt('cnt' + n + 'Track', 281, y + 10, 51, 31, { fill: dv(startsOn ? '{A}' : '{U}', 'If(' + on + ', {A}, {U})'), r: 15.5 }, [
        cnt('cnt' + n + 'Knob', dv(startsOn ? 22 : 2, 'If(' + on + ', 22, 2)'), 2, 27, 27, { fill: '#FFFFFF', r: 13.5, shadow: 'Light' })
      ]),
      btn('btn' + n + 'Hit', 281, y + 10, 51, 31, '', { app: 'Transparent', label: q(label), onSelect: 'UpdateContext({' + v + ': !' + v + '})' })
    ];
  };
  comp({
    id: 'toggle-group', name: 'Switch rows', cat: 'Controls', w: 348, h: 104,
    desc: 'Two iOS-sized switches in a grouped card. The knob slides and the track fills with your accent.',
    ui: () => cnt('cntSwitches', 0, 0, 348, 104, { fill: '{S}', r: '{Ri}', shadow: 'Light' }, [].concat(
      toggleRow('Offline', 0, 'Offline mode', '@locOfflineOff', true),
      [txt('txtSwitchLine', 16, 52, 332, 1, '', { fill: '{B}' })],
      toggleRow('Location', 52, 'Share location', '@locLocation', false)))
  });

  comp({
    id: 'stepper', name: 'Stepper row', cat: 'Controls', w: 348, h: 52,
    desc: 'Label, live value and a split minus/plus capsule. Never drops below zero. Value lives in locQty.',
    ui: () => {
      const v = 'Coalesce(@locQty, 2)';
      return cnt('cntStepper', 0, 0, 348, 52, { fill: '{S}', r: '{Ri}', shadow: 'Light' }, [
        txt('txtStepperLabel', 16, 0, 120, 52, 'Quantity', { mid: 1 }),
        txt('txtStepperValue', 130, 0, 88, 52, dv('2 units', v + ' & " units"'), { mid: 1, align: 'End', color: '{M}' }),
        cnt('cntStepperPill', 238, 10, 94, 32, { fill: '{U}', r: 8 }, [
          btn('btnStepDown', 0, 0, 47, 32, '', { app: 'Transparent', icon: 'Subtract', r: 8, isz: 18, label: q('Decrease'), onSelect: 'UpdateContext({@locQty: Max(0, ' + v + ' - 1)})' }),
          txt('txtStepDivider', 46.5, 8, 1, 16, '', { fill: '{B}' }),
          btn('btnStepUp', 47, 0, 47, 32, '', { app: 'Transparent', icon: 'Add', r: 8, isz: 18, label: q('Increase'), onSelect: 'UpdateContext({@locQty: ' + v + ' + 1})' })
        ])
      ]);
    }
  });

  comp({
    id: 'search-scopes', name: 'Search with scopes', cat: 'Controls', w: 380, h: 88,
    desc: 'Search field with a Cancel button that appears while typing, plus scope pills to narrow the results.',
    ui: () => {
      const s = (c) => c.i === 0, sf = 'ThisItem.Value = Coalesce(@locScope, "All")';
      return cnt('cntSearch', 0, 0, 380, 88, {}, [
        inp('inpSearch', 0, 0, dv(296, 'If(IsBlank(@inpSearch.Value), 380, 296)'), 40, 'Search', { r: 10 }),
        btn('btnSearchCancel', 300, 0, 80, 40, 'Cancel', { app: 'Transparent', color: '{AS}', vis: dv(true, '!IsBlank(@inpSearch.Value)'), onSelect: 'Reset(@inpSearch)' }),
        gal('galScopes', 0, 52, 300, 32, items(['All', 'Sites', 'People', 'Files']), { size: 32, wrap: 4 }, [
          txt('txtScope', 0, 0, TW(6), 32, dv((c) => c.d, 'ThisItem.Value'), { size: 13, weight: 'Semibold', align: 'Center', mid: 1, r: 16, fill: ifc(s, sf, '{T}', '{U}'), color: ifc(s, sf, '{S}', '{T}') }),
          hit('btnScope', TW(6), 32, 'UpdateContext({@locScope: ThisItem.Value})', 'ThisItem.Value')
        ])
      ]);
    }
  });

  const TRADES = ['Electrical', 'Plumbing', 'HVAC', 'Fire', 'Roofing', 'Joinery', 'Lifts', 'Glazing'];
  comp({
    id: 'filter-pills', name: 'Filter pills', cat: 'Controls', w: 380, h: 84,
    desc: 'Multi-select capsules. Picked ones turn solid with a tick. Choices are kept in the colTrades collection.',
    ui: () => {
      const on = (c) => ['Electrical', 'Fire'].includes(c.d), of = 'ThisItem.Value in @colTrades.Value';
      return cnt('cntPills', 0, 0, 380, 84, {}, [
        gal('galPills', 0, 0, 380, 84, items(TRADES), { size: 42, wrap: 4 }, [
          txt('txtPill', 3, 4, TW(6), 34, dv((c) => (on(c) ? '✓ ' : '') + c.d, 'If(' + of + ', "✓ " & ThisItem.Value, ThisItem.Value)'), { size: 13, weight: 'Semibold', align: 'Center', mid: 1, r: 17, fill: ifc(on, of, '{T}', '{U}'), color: ifc(on, of, '{S}', '{T}') }),
          btn('btnPill', 3, 4, TW(6), 34, '', { app: 'Transparent', r: 17, label: 'ThisItem.Value',
            onSelect: 'If(\n    ' + of + ',\n    Remove(@colTrades, LookUp(@colTrades, Value = ThisItem.Value)),\n    Collect(@colTrades, {Value: ThisItem.Value})\n)' })
        ])
      ]);
    }
  });

  comp({
    id: 'form-section', name: 'Event form', cat: 'Controls', w: 380, h: 292,
    desc: 'Grouped form in the style of Calendar: title and location fields, an all-day switch and date/time chips.',
    ui: () => {
      const ad = '@locAllDay', d = fmt(today(), { day: 'numeric', month: 'short', year: 'numeric' });
      const row = (n, y, label, chip1, chip1fx, chip2) => [
        txt('txt' + n + 'Label', 16, y, 120, 48, label, { mid: 1 }),
        txt('txt' + n + 'Date', chip2 ? 166 : 236, y + 9, 96, 30, dv(chip1, chip1fx), { size: 14, align: 'Center', mid: 1, fill: '{U}', r: 8 }),
        ...(chip2 ? [txt('txt' + n + 'Time', 268, y + 9, 64, 30, chip2, { size: 14, align: 'Center', mid: 1, fill: '{U}', r: 8, vis: dv(true, '!' + ad) })] : [])
      ];
      return cnt('cntEventForm', 0, 0, 380, 292, { fill: '{BG}', r: '{R}' }, [
        cnt('cntEventGroup1', 16, 16, 348, 104, { fill: '{S}', r: '{Ri}' }, [
          inp('inpEventTitle', 8, 6, 332, 40, 'Title', { r: 8 }),
          txt('txtEventLine1', 16, 52, 332, 1, '', { fill: '{B}' }),
          inp('inpEventPlace', 8, 58, 332, 40, 'Location', { r: 8 })
        ]),
        cnt('cntEventGroup2', 16, 136, 348, 144, { fill: '{S}', r: '{Ri}' }, [].concat(
          [txt('txtAllDayLabel', 16, 0, 200, 48, 'All-day', { mid: 1 }),
            cnt('cntAllDayTrack', 281, 9, 51, 31, { fill: dv('{U}', 'If(' + ad + ', {A}, {U})'), r: 15.5 }, [
              cnt('cntAllDayKnob', dv(2, 'If(' + ad + ', 22, 2)'), 2, 27, 27, { fill: '#FFFFFF', r: 13.5, shadow: 'Light' })]),
            btn('btnAllDayHit', 281, 9, 51, 31, '', { app: 'Transparent', label: q('All-day'), onSelect: 'UpdateContext({' + ad + ': !' + ad + '})' }),
            txt('txtEventLine2', 16, 48, 332, 1, '', { fill: '{B}' })],
          row('Starts', 48, 'Starts', d, 'Text(Today(), "d mmm yyyy")', '09:30'),
          [txt('txtEventLine3', 16, 96, 332, 1, '', { fill: '{B}' })],
          row('Ends', 96, 'Ends', d, 'Text(Today(), "d mmm yyyy")', '10:30')))
      ]);
    }
  });

  comp({
    id: 'choice-list', name: 'Checkmark list', cat: 'Controls', w: 360, h: 236,
    desc: 'Single choice the iOS way: a section label, plain rows and a tinted tick on the selected one.',
    ui: () => {
      const s = (c) => c.d === 'Medium', sf = 'ThisItem.Value = Coalesce(@locPriority, "Medium")';
      return cnt('cntChoice', 0, 0, 360, 236, { fill: '{BG}', r: '{R}' }, [
        txt('txtChoiceHeader', 32, 14, 200, 18, 'PRIORITY', { size: 12, weight: 'Semibold', color: '{M}' }),
        cnt('cntChoiceGroup', 16, 40, 328, 176, { fill: '{S}', r: '{Ri}' }, [
          gal('galChoice', 0, 0, 328, 176, items(['Low', 'Medium', 'High', 'Urgent']), { size: 44 }, [
            txt('txtChoiceLabel', 16, 0, 240, 44, dv((c) => c.d, 'ThisItem.Value'), { mid: 1, color: dv((c) => c.d === 'Urgent' ? '{N}' : '{T}', 'If(ThisItem.Value = "Urgent", {N}, {T})') }),
            txt('txtChoiceTick', 284, 0, 28, 44, '✓', { mid: 1, align: 'Center', size: 18, weight: 'Bold', color: '{AS}', vis: dv(s, sf) }),
            txt('txtChoiceLine', 16, 43, 312, 1, '', { fill: '{B}', vis: dv((c) => c.i < 3, 'ThisItem.Value <> "Urgent"') }),
            hit('btnChoice', TW(), 44, 'UpdateContext({@locPriority: ThisItem.Value})', 'ThisItem.Value')
          ])
        ])
      ]);
    }
  });

  comp({
    id: 'message-bar', name: 'Message bar', cat: 'Controls', w: 390, h: 64,
    desc: 'Chat-style composer: round add button, rounded field and an arrow send button that wakes up when you type.',
    ui: () => cnt('cntMessageBar', 0, 0, 390, 64, { fill: '{BG}', r: '{R}' }, [
      btn('btnMessageAdd', 12, 14, 36, 36, '', { base: '{U}', color: '{M}', icon: 'Add', r: 18, label: q('Attach') }),
      inp('inpMessage', 56, 12, 272, 40, 'Message', { r: 20 }),
      btn('btnMessageSend', 338, 14, 36, 36, '', { icon: 'ArrowUp', r: 18, label: q('Send'), mode: 'If(IsBlank(@inpMessage.Value), DisplayMode.Disabled, DisplayMode.Edit)',
        onSelect: 'Notify("Sent", NotificationType.Success);\nReset(@inpMessage)' })
    ])
  });

  const KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['', ''], ['0', ''], ['⌫', '']];
  comp({
    id: 'passcode', name: 'PIN keypad', cat: 'Controls', w: 300, h: 440,
    desc: 'Lock-screen keypad for kiosk or site sign-in apps. Dots fill as digits go in; ⌫ removes the last one.',
    ui: (t) => {
      const key = t.mix(t.D, t.C, 0.16), pin = '@locPin';
      return cnt('cntPin', 0, 0, 300, 440, { fill: '{D}', r: '{R}' }, [
        txt('txtPinTitle', 0, 28, 300, 24, 'Enter site PIN', { size: 17, weight: 'Semibold', align: 'Center', color: '{C}' }),
        ...[0, 1, 2, 3].map((i) => txt('txtPinDot' + (i + 1), 104 + i * 24, 66, 14, 14, '', { r: 7, fill: dv(i < 2 ? '{C}' : '{C/0.22}', 'If(Len(' + pin + ') >= ' + (i + 1) + ', {C}, {C/0.22})') })),
        gal('galPin', 24, 104, 252, 320, items(KEYS.map((k) => ({ K: k[0], L: k[1] }))), { size: 80, wrap: 3 }, [
          txt('txtPinKey', CX(70), 5, 70, 70, '', { r: 35, fill: dv((c) => (c.d.K && c.d.K !== '⌫' ? key : 'transparent'), 'If(ThisItem.K in ["", "⌫"], Color.Transparent, ColorValue("' + key + '"))') }),
          txt('txtPinDigit', 0, dv((c) => (c.d.L ? 13 : 22), 'If(IsBlank(ThisItem.L), 22, 13)'), TW(), 34, dv((c) => c.d.K, 'ThisItem.K'), { size: 28, align: 'Center', mid: 1, color: '{C}' }),
          txt('txtPinLetters', 0, 46, TW(), 14, dv((c) => c.d.L, 'ThisItem.L'), { size: 9, weight: 'Bold', align: 'Center', color: '{C}' }),
          btn('btnPinKey', CX(70), 5, 70, 70, '', { app: 'Transparent', r: 35, label: 'ThisItem.K', vis: dv((c) => c.d.K !== '', 'ThisItem.K <> ""'),
            onSelect: 'If(\n    ThisItem.K = "⌫",\n    UpdateContext({' + pin + ': Left(' + pin + ', Len(' + pin + ') - 1)}),\n    Len(' + pin + ') < 4,\n    UpdateContext({' + pin + ': ' + pin + ' & ThisItem.K})\n)' })
        ])
      ]);
    }
  });

  const week = () => { const d = today(), wd = (d.getDay() + 6) % 7; return Array.from({ length: 7 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() - wd + i); return x; }); };
  comp({
    id: 'day-picker', name: 'Week day picker', cat: 'Controls', w: 380, h: 104,
    desc: 'Calendar-style week row from Today(): today in tint, the chosen day in a solid circle, plus a Today shortcut.',
    ui: () => {
      const days = week(), td = +today();
      const s = (c) => +c.d === td, sf = 'ThisItem.Value = Coalesce(@locDay, Today())', tf = 'ThisItem.Value = Today()';
      return cnt('cntDayPicker', 0, 0, 380, 104, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtDayMonth', 16, 12, 240, 24, dv(fmt(today(), { month: 'long', year: 'numeric' }), 'Text(Coalesce(@locDay, Today()), "mmmm yyyy")'), { size: 17, weight: 'Bold' }),
        btn('btnDayToday', 296, 8, 72, 32, 'Today', { app: 'Transparent', color: '{AS}', onSelect: 'UpdateContext({@locDay: Today()})' }),
        gal('galDays', 6, 44, 368, 56, items(days, 'ForAll(\n    Sequence(7, 0),\n    DateAdd(Today(), Value - Weekday(Today(), StartOfWeek.Monday) + 1, TimeUnit.Days)\n)'), { size: 56, wrap: 7 }, [
          txt('txtDayLetter', 0, 0, TW(), 14, dv((c) => fmt(c.d, { weekday: 'short' }).slice(0, 1), 'Left(Text(ThisItem.Value, "ddd"), 1)'), { size: 10, weight: 'Semibold', align: 'Center', color: '{M}' }),
          txt('txtDayNumber', CX(34), 18, 34, 34, dv((c) => c.d.getDate(), 'Day(ThisItem.Value)'), { size: 17, align: 'Center', mid: 1, r: 17,
            fill: ifc(s, sf, '{T}', 'transparent'), color: dv((c) => (s(c) ? '{S}' : '{T}'), 'If(' + sf + ', {S}, ' + tf + ', {AS}, {T})'), weight: ifw(s, sf + ' || ' + tf, 'Semibold', 'Regular') }),
          hit('btnDay', TW(), 56, 'UpdateContext({@locDay: ThisItem.Value})', 'Text(ThisItem.Value, "dddd d mmmm")')
        ])
      ]);
    }
  });
})();
