/* YAMLbits — Galleries: editable, multi-column and multi-select data components.
   Each one keeps its rows in a collection that its own "Load sample rows" button creates, so it pastes without errors.
   To use real data, swap the collection for your Dataverse table or SharePoint list. */
(function () {
  'use strict';
  const { E, dv, items, svgStatic, comp, q, fxInitials, initials } = ZB;
  const { cnt, txt, btn, gal, img, inp } = E;
  const TW = (d) => dv((c) => c.tw - (d || 0), d ? 'Parent.TemplateWidth - ' + d : 'Parent.TemplateWidth');
  const F = (k) => dv((c) => c.d[k], 'ThisItem.' + k);
  const gbp = (n, dp) => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  const DEMO = (opts, def) => ({ k: 'demo', label: 'Preview shows', type: 'select', def: def || opts[0], options: opts, hint: 'Preview only. The YAML is the same for every state.' });
  const head = (w, h) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + ' ' + h + "'>";
  const box = (t, state) => svgStatic(head(20, 20) + (state === 'on'
    ? "<rect x='1' y='1' width='18' height='18' rx='5' fill='" + t.A + "'/><path d='M5.5 10.3l3 3 6-6.6' fill='none' stroke='" + t.Ai + "' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/>"
    : state === 'some' ? "<rect x='1' y='1' width='18' height='18' rx='5' fill='" + t.A + "'/><path d='M6 10h8' stroke='" + t.Ai + "' stroke-width='2.2' stroke-linecap='round'/>"
      : "<rect x='1.75' y='1.75' width='16.5' height='16.5' rx='4.5' fill='none' stroke='" + t.M + "' stroke-opacity='.7' stroke-width='1.5'/>") + '</svg>');
  const ring = (t, on) => svgStatic(head(24, 24) + (on ? "<circle cx='12' cy='12' r='11' fill='" + t.A + "' stroke='#FFFFFF' stroke-width='1.5'/><path d='M7 12.4l3.2 3.2L17 9' fill='none' stroke='" + t.Ai + "' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/>"
    : "<circle cx='12' cy='12' r='10.5' fill='#000000' fill-opacity='.25' stroke='#FFFFFF' stroke-width='1.8'/>") + '</svg>');
  const statusFill = 'Switch(ThisItem.Status, "Overdue", {N/0.14}, "Due soon", {W/0.18}, "Done", {P/0.14}, {U})';
  const statusInk = 'Switch(ThisItem.Status, "Overdue", {N}, "Due soon", {W}, "Done", {P}, {M})';
  const sFill = (s) => ({ Overdue: '{N/0.14}', 'Due soon': '{W/0.18}', Done: '{P/0.14}' }[s] || '{U}');
  const sInk = (s) => ({ Overdue: '{N}', 'Due soon': '{W}', Done: '{P}' }[s] || '{M}');
  const emptyState = (n, x, y, w, demo, coll, sample, extra) => [
    txt('txt' + n + 'Empty', x, y, w, 28, 'No rows yet', { size: 18, weight: 'Semibold', align: 'Center', vis: dv(demo === 'Empty', 'IsEmpty(' + coll + ')') }),
    txt('txt' + n + 'EmptyHint', x, y + 30, w, 20, 'Load the sample rows, or point the gallery at your own data.', { size: 13, color: '{M}', align: 'Center', vis: dv(demo === 'Empty', 'IsEmpty(' + coll + ')') }),
    btn('btn' + n + 'Load', x + w / 2 - 90, y + 64, 180, 42, 'Load sample rows', { r: 21, vis: dv(demo === 'Empty', 'IsEmpty(' + coll + ')'), onSelect: 'ClearCollect(' + coll + ', ' + sample + ')' + (extra || '') })
  ];

  /* 1 ─ Editable data grid */
  const ASSETS = [{ Id: 1, Asset: 'AHU-02', Location: 'Level 3 plant room', Qty: 2, Status: 'Overdue' }, { Id: 2, Asset: 'Fire panel', Location: 'Ground reception', Qty: 1, Status: 'Due soon' },
    { Id: 3, Asset: 'Lift 1', Location: 'Core A', Qty: 1, Status: 'Booked' }, { Id: 4, Asset: 'Boiler B', Location: 'Basement', Qty: 3, Status: 'Booked' }, { Id: 5, Asset: 'Sprinkler valve', Location: 'Car park', Qty: 6, Status: 'Done' }];
  comp({
    id: 'editable-grid', name: 'Editable Data Grid', cat: 'Galleries', isNew: true, w: 760, h: 452,
    desc: 'Multi-column grid with an Edit toggle: every cell becomes editable and one Save writes all the changes. Tick rows to delete them or mark them done, delete a single row with its bin, or add a new one.',
    props: [DEMO(['View', 'Editing', 'Selecting', 'Empty'])],
    ui: (t, p) => {
      const ed = p.demo === 'Editing', empty = p.demo === 'Empty', selIds = p.demo === 'Selecting' ? [2, 3] : [];
      const rows = empty ? [] : ASSETS, E_ = '@locGridEdit', SEL = 'ThisItem.Id in @colGridSel.Id';
      const on = box(t, 'on'), off = box(t, 'off'), some = box(t, 'some');
      const save = 'ForAll(\n    @galGrid.AllItems,\n    With(\n        {rid: Id, a: @inpGridAsset.Value, l: @inpGridLocation.Value, n: Coalesce(Value(@inpGridQty.Value), Qty)},\n        If(\n            a <> Asset || l <> Location || n <> Qty,\n            Patch(@colAssets, LookUp(@colAssets, Id = rid), {Asset: a, Location: l, Qty: n})\n        )\n    )\n);\nUpdateContext({' + E_ + ': false});\nNotify("Changes saved", NotificationType.Success)';
      const cols = [['Asset', 60], ['Location', 240], ['Qty', 462], ['Status', 532]];
      return cnt('cntGrid', 0, 0, 760, 452, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtGridTitle', 20, 14, 220, 28, 'Assets', { size: 20, weight: 'Bold' }),
        txt('txtGridCount', 20, 40, 300, 18, dv(rows.length + ' rows' + (selIds.length ? ' · ' + selIds.length + ' selected' : ''), 'CountRows(@colAssets) & " rows" & If(IsEmpty(@colGridSel), "", " · " & CountRows(@colGridSel) & " selected")'), { size: 13, color: '{M}' }),
        btn('btnGridDone', 330, 16, 104, 36, 'Mark done', { app: 'Outline', r: 18, size: 14, vis: dv(!!selIds.length && !ed, '!IsEmpty(@colGridSel) && !' + E_),
          onSelect: 'UpdateIf(@colAssets, Id in @colGridSel.Id, {Status: "Done"});\nClear(@colGridSel)' }),
        btn('btnGridDeleteSel', 440, 16, 104, 36, dv('Delete (' + selIds.length + ')', '"Delete (" & CountRows(@colGridSel) & ")"'), { base: '{N}', color: '#FFFFFF', r: 18, size: 14, vis: dv(!!selIds.length && !ed, '!IsEmpty(@colGridSel) && !' + E_),
          onSelect: 'RemoveIf(@colAssets, Id in @colGridSel.Id);\nClear(@colGridSel);\nNotify("Rows deleted", NotificationType.Success)' }),
        btn('btnGridAdd', 552, 16, 92, 36, 'Add row', { app: 'Outline', r: 18, size: 14, vis: dv(!ed, '!' + E_),
          onSelect: 'Collect(@colAssets, {Id: Coalesce(Max(@colAssets, Id), 0) + 1, Asset: "New asset", Location: "", Qty: 1, Status: "Booked"});\nUpdateContext({' + E_ + ': true})' }),
        btn('btnGridEdit', 652, 16, 92, 36, 'Edit', { r: 18, size: 14, vis: dv(!ed, '!' + E_), mode: 'If(IsEmpty(@colAssets), DisplayMode.Disabled, DisplayMode.Edit)', onSelect: 'UpdateContext({' + E_ + ': true});\nClear(@colGridSel)' }),
        btn('btnGridCancel', 552, 16, 92, 36, 'Cancel', { app: 'Outline', r: 18, size: 14, vis: dv(ed, E_),
          onSelect: 'UpdateContext({' + E_ + ': false});\nClearCollect(@colAssetsUndo, @colAssets);\nClearCollect(@colAssets, @colAssetsUndo)' }),
        btn('btnGridSave', 652, 16, 92, 36, 'Save', { r: 18, size: 14, vis: dv(ed, E_), onSelect: save }),
        txt('txtGridHead', 12, 64, 736, 36, '', { fill: '{U}', r: 8 }),
        img('imgGridAll', 28, 73, 18, 18, dv(p.demo === 'Selecting' ? some.uri : off.uri, 'If(IsEmpty(@colGridSel), ' + off.fx + ', CountRows(@colGridSel) = CountRows(@colAssets), ' + on.fx + ', ' + some.fx + ')'), { vis: dv(!ed, '!' + E_) }),
        btn('btnGridAll', 20, 66, 34, 32, '', { app: 'Transparent', label: q('Select all rows'), vis: dv(!ed, '!' + E_), onSelect: 'If(\n    CountRows(@colGridSel) = CountRows(@colAssets),\n    Clear(@colGridSel),\n    ClearCollect(@colGridSel, ForAll(@colAssets, {Id: Id}))\n)' }),
        ...cols.map(([c, x]) => txt('txtGridH' + c, x, 64, 160, 36, c, { size: 12, weight: 'Semibold', color: '{M}', mid: 1 })),
        gal('galGrid', 12, 104, 736, 300, items(rows, '@colAssets'), { size: 50 }, [
          txt('txtGridRowBg', 0, 2, 736, 46, '', { r: 8, fill: dv((c) => (selIds.includes(c.d.Id) ? '{AL}' : 'transparent'), 'If(' + SEL + ', {AL}, Color.Transparent)') }),
          img('imgGridCheck', 16, 16, 18, 18, dv((c) => (selIds.includes(c.d.Id) ? on.uri : off.uri), 'If(' + SEL + ', ' + on.fx + ', ' + off.fx + ')')),
          btn('btnGridCheck', 8, 6, 34, 38, '', { app: 'Transparent', label: '"Select " & ThisItem.Asset', vis: dv(!ed, '!' + E_), onSelect: 'If(\n    ' + SEL + ',\n    RemoveIf(@colGridSel, Id = ThisItem.Id),\n    Collect(@colGridSel, {Id: ThisItem.Id})\n)' }),
          txt('txtGridAsset', 48, 0, 170, 50, F('Asset'), { weight: 'Semibold', mid: 1, wrap: false, vis: dv(!ed, '!' + E_) }),
          inp('inpGridAsset', 44, 5, 176, 40, 'Asset', { value: F('Asset'), size: 14, r: 8, vis: dv(ed, E_) }),
          txt('txtGridLocation', 228, 0, 214, 50, F('Location'), { color: '{M}', mid: 1, wrap: false, vis: dv(!ed, '!' + E_) }),
          inp('inpGridLocation', 224, 5, 220, 40, 'Location', { value: F('Location'), size: 14, r: 8, vis: dv(ed, E_) }),
          txt('txtGridQty', 450, 0, 56, 50, F('Qty'), { mid: 1, vis: dv(!ed, '!' + E_) }),
          inp('inpGridQty', 446, 5, 66, 40, 'Qty', { value: F('Qty'), size: 14, r: 8, vis: dv(ed, E_) }),
          txt('txtGridStatus', 520, 13, 104, 24, F('Status'), { size: 12, weight: 'Semibold', align: 'Center', mid: 1, r: 12, fill: dv((c) => sFill(c.d.Status), statusFill), color: dv((c) => sInk(c.d.Status), statusInk) }),
          btn('btnGridRowDelete', 690, 7, 36, 36, '', { app: 'Subtle', icon: 'Delete', color: '{N}', r: 18, isz: 18, label: '"Delete " & ThisItem.Asset', vis: dv(!ed, '!' + E_),
            onSelect: 'RemoveIf(@colGridSel, Id = ThisItem.Id);\nRemove(@colAssets, ThisItem)' }),
          txt('txtGridLine', 8, 49, 720, 1, '', { fill: '{B}' })
        ]),
        ...emptyState('Grid', 0, 196, 760, p.demo, '@colAssets', items(ASSETS).fx, ';\nClear(@colGridSel)'),
        txt('txtGridHint', 20, 416, 600, 20, dv(ed ? 'Editing: change any cells, then Save. Cancel puts everything back.' : 'Tick rows to delete them or mark them done. Edit changes many rows at once.',
          'If(' + E_ + ', "Editing: change any cells, then Save. Cancel puts everything back.", "Tick rows to delete them or mark them done. Edit changes many rows at once.")'), { size: 12, color: '{M}' })
      ]);
    }
  });
  /* 2 ─ Tile gallery with multi-select */
  const SITES = [{ Id: 1, Site: 'Riverside Depot', City: 'Leeds', Jobs: 12, Score: 86, C1: '#1F5A41', C2: '#6FD39A' }, { Id: 2, Site: 'Harbour Court', City: 'Hull', Jobs: 7, Score: 91, C1: '#0A4D7A', C2: '#62B5E5' },
    { Id: 3, Site: 'Unit 4', City: 'Wakefield', Jobs: 18, Score: 72, C1: '#8A5A00', C2: '#F5D66B' }, { Id: 4, Site: 'Mill Lane', City: 'Bradford', Jobs: 4, Score: 95, C1: '#5B3FD9', C2: '#B9A6FF' },
    { Id: 5, Site: 'Kingsway Retail', City: 'York', Jobs: 9, Score: 81, C1: '#B5562E', C2: '#FFB38A' }, { Id: 6, Site: 'North Yard', City: 'Sheffield', Jobs: 15, Score: 68, C1: '#2A3A31', C2: '#8E978F' }];
  const tileSvg = (s) => head(200, 110) + "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + s.C1 + "'/><stop offset='1' stop-color='" + s.C2 + "'/></linearGradient></defs><rect width='200' height='110' fill='url(#g)'/>" +
    "<circle cx='170' cy='20' r='56' fill='#FFFFFF' fill-opacity='.12'/><text x='16' y='94' font-family='Segoe UI, sans-serif' font-size='46' font-weight='700' fill='#FFFFFF' fill-opacity='.92'>" + s.L + '</text></svg>';
  comp({
    id: 'tile-gallery', name: 'Tile Gallery', cat: 'Galleries', isNew: true, w: 680, h: 484,
    desc: 'Three-column card gallery. Press Select to switch into selection mode, tick any tiles, then delete them together or select all.',
    props: [DEMO(['View', 'Selecting', 'Empty'])],
    ui: (t, p) => {
      const S_ = '@locSiteSelect', SEL = 'ThisItem.Id in @colSiteSel.Id', selecting = p.demo === 'Selecting', selIds = selecting ? [1, 3] : [], rows = p.demo === 'Empty' ? [] : SITES;
      const on = ring(t, true), off = ring(t, false);
      return cnt('cntTiles', 0, 0, 680, 484, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtTilesTitle', 20, 14, 240, 28, 'Sites', { size: 20, weight: 'Bold' }),
        txt('txtTilesCount', 20, 40, 260, 18, dv(selecting ? selIds.length + ' selected' : rows.length + ' sites', 'If(' + S_ + ', CountRows(@colSiteSel) & " selected", CountRows(@colSites) & " sites")'), { size: 13, color: '{M}' }),
        btn('btnTilesAll', 322, 16, 110, 36, 'Select all', { app: 'Transparent', color: '{AS}', size: 14, vis: dv(selecting, S_), onSelect: 'ClearCollect(@colSiteSel, ForAll(@colSites, {Id: Id}))' }),
        btn('btnTilesDelete', 438, 16, 126, 36, dv('Delete (' + selIds.length + ')', '"Delete (" & CountRows(@colSiteSel) & ")"'), { base: '{N}', color: '#FFFFFF', r: 18, size: 14, vis: dv(selecting, S_),
          mode: 'If(IsEmpty(@colSiteSel), DisplayMode.Disabled, DisplayMode.Edit)', onSelect: 'RemoveIf(@colSites, Id in @colSiteSel.Id);\nClear(@colSiteSel);\nUpdateContext({' + S_ + ': false});\nNotify("Sites deleted", NotificationType.Success)' }),
        btn('btnTilesSelect', 572, 16, 92, 36, dv(selecting ? 'Cancel' : 'Select', 'If(' + S_ + ', "Cancel", "Select")'), { app: 'Outline', r: 18, size: 14, mode: 'If(IsEmpty(@colSites), DisplayMode.Disabled, DisplayMode.Edit)',
          onSelect: 'Clear(@colSiteSel);\nUpdateContext({' + S_ + ': !' + S_ + '})' }),
        gal('galTiles', 10, 64, 660, 410, items(rows.map((r) => Object.assign({}, r, { L: r.Site[0] })), '@colSites'), { size: 205, wrap: 3 }, [
          txt('txtTileRing', 4, 4, TW(8), 197, '', { r: '{R}', fill: dv((c) => (selIds.includes(c.d.Id) ? '{A}' : 'transparent'), 'If(' + S_ + ' && ' + SEL + ', {A}, Color.Transparent)') }),
          txt('txtTileBg', 7, 7, TW(14), 191, '', { r: '{R}', fill: '{BG}' }),
          img('imgTile', 7, 7, TW(14), 112, dv((c) => 'data:image/svg+xml;utf8,' + encodeURIComponent(tileSvg(c.d)),
            '"data:image/svg+xml;utf8," & EncodeUrl("' + tileSvg({ C1: '" & ThisItem.C1 & "', C2: '" & ThisItem.C2 & "', L: '" & ' + ZB.fxXesc('Left(ThisItem.Site, 1)') + ' & "' }) + '")'), { fit: 'Fill', r: '{Ri}' }),
          txt('txtTileName', 18, 128, dv((c) => c.tw - 84, 'Parent.TemplateWidth - 84'), 22, F('Site'), { weight: 'Semibold', wrap: false }),
          txt('txtTileMeta', 18, 150, dv((c) => c.tw - 36, 'Parent.TemplateWidth - 36'), 18, dv((c) => c.d.City + ' · ' + c.d.Jobs + ' open jobs', 'ThisItem.City & " · " & ThisItem.Jobs & " open jobs"'), { size: 12, color: '{M}' }),
          txt('txtTileScore', dv((c) => c.tw - 62, 'Parent.TemplateWidth - 62'), 128, 46, 22, F('Score'), { size: 12, weight: 'Bold', align: 'Center', mid: 1, r: 11, fill: '{AL}' }),
          img('imgTileCheck', dv((c) => c.tw - 42, 'Parent.TemplateWidth - 42'), 16, 24, 24, dv((c) => (selIds.includes(c.d.Id) ? on.uri : off.uri), 'If(' + SEL + ', ' + on.fx + ', ' + off.fx + ')'), { vis: dv(selecting, S_) }),
          btn('btnTile', 4, 4, TW(8), 197, '', { app: 'Transparent', r: '{R}', label: 'ThisItem.Site',
            onSelect: 'If(\n    ' + S_ + ',\n    If(' + SEL + ', RemoveIf(@colSiteSel, Id = ThisItem.Id), Collect(@colSiteSel, {Id: ThisItem.Id})),\n    Notify("Open " & ThisItem.Site, NotificationType.Information)\n)' })
        ]),
        ...emptyState('Tiles', 0, 200, 680, p.demo, '@colSites', items(SITES).fx, ';\nClear(@colSiteSel)')
      ]);
    }
  });

  /* 3 ─ Inline row editor */
  const TEAM = [{ Id: 1, Name: 'Amira Hassan', Role: 'Building surveyor', Phone: '07700 900123' }, { Id: 2, Name: 'Tom Reid', Role: 'Electrician', Phone: '07700 900456' },
    { Id: 3, Name: 'Priya Shah', Role: 'Project manager', Phone: '07700 900789' }, { Id: 4, Name: 'Kwame Mensah', Role: 'Plumber', Phone: '07700 900321' }, { Id: 5, Name: 'Ellie Carter', Role: 'H&S advisor', Phone: '07700 900654' }];
  comp({
    id: 'inline-editor', name: 'Inline Row Editor', cat: 'Galleries', isNew: true, w: 560, h: 424,
    desc: 'List where each row edits in place: tap the pencil, change the name or role, then tick to save or cross to cancel. Rows can also be deleted or added.',
    props: [DEMO(['View', 'Editing a row', 'Empty'])],
    ui: (t, p) => {
      const R_ = '@locRowEdit', ED = 'ThisItem.Id = ' + R_, editId = p.demo === 'Editing a row' ? 2 : -1, rows = p.demo === 'Empty' ? [] : TEAM;
      const isEd = (c) => c.d.Id === editId;
      return cnt('cntTeam', 0, 0, 560, 424, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtTeamTitle', 20, 14, 260, 28, 'Team contacts', { size: 20, weight: 'Bold' }),
        txt('txtTeamCount', 20, 40, 260, 18, dv(rows.length + ' people', 'CountRows(@colTeam) & " people"'), { size: 13, color: '{M}' }),
        btn('btnTeamAdd', 428, 16, 116, 36, 'Add person', { app: 'Outline', r: 18, size: 14,
          onSelect: 'Collect(@colTeam, {Id: Coalesce(Max(@colTeam, Id), 0) + 1, Name: "New person", Role: "Role", Phone: "07700 900000"});\nUpdateContext({' + R_ + ': Max(@colTeam, Id)})' }),
        gal('galTeam', 8, 66, 544, 344, items(rows, '@colTeam'), { size: 68 }, [
          txt('txtTeamRowBg', 0, 2, 544, 64, '', { r: 10, fill: dv((c) => (isEd(c) ? '{AL}' : 'transparent'), 'If(' + ED + ', {AL}, Color.Transparent)') }),
          txt('txtTeamAvatar', 14, 14, 40, 40, dv((c) => initials(c.d.Name), fxInitials('ThisItem.Name')), { size: 13, weight: 'Semibold', align: 'Center', mid: 1, r: 20, fill: '{U}' }),
          txt('txtTeamName', 66, 13, 340, 22, F('Name'), { weight: 'Semibold', wrap: false, vis: dv((c) => !isEd(c), '!(' + ED + ')') }),
          txt('txtTeamMeta', 66, 35, 340, 20, dv((c) => c.d.Role + ' · ' + c.d.Phone, 'ThisItem.Role & " · " & ThisItem.Phone'), { size: 13, color: '{M}', vis: dv((c) => !isEd(c), '!(' + ED + ')') }),
          inp('inpRowName', 64, 14, 186, 40, 'Name', { value: F('Name'), size: 14, r: 8, vis: dv(isEd, ED) }),
          inp('inpRowRole', 258, 14, 180, 40, 'Role', { value: F('Role'), size: 14, r: 8, vis: dv(isEd, ED) }),
          btn('btnRowEdit', 452, 16, 36, 36, '', { app: 'Subtle', icon: 'Compose', r: 18, isz: 18, label: '"Edit " & ThisItem.Name', vis: dv((c) => !isEd(c), '!(' + ED + ')'), onSelect: 'UpdateContext({' + R_ + ': ThisItem.Id})' }),
          btn('btnRowDelete', 494, 16, 36, 36, '', { app: 'Subtle', icon: 'Delete', color: '{N}', r: 18, isz: 18, label: '"Delete " & ThisItem.Name', vis: dv((c) => !isEd(c), '!(' + ED + ')'), onSelect: 'Remove(@colTeam, ThisItem)' }),
          btn('btnRowSave', 452, 16, 36, 36, '', { icon: 'Checkmark', r: 18, isz: 18, label: q('Save row'), vis: dv(isEd, ED),
            onSelect: 'Patch(@colTeam, ThisItem, {Name: @inpRowName.Value, Role: @inpRowRole.Value});\nUpdateContext({' + R_ + ': 0});\nNotify("Saved", NotificationType.Success)' }),
          btn('btnRowCancel', 494, 16, 36, 36, '', { app: 'Subtle', icon: 'Dismiss', r: 18, isz: 18, label: q('Cancel edit'), vis: dv(isEd, ED), onSelect: 'Reset(@inpRowName);\nReset(@inpRowRole);\nUpdateContext({' + R_ + ': 0})' }),
          txt('txtTeamLine', 66, 67, 478, 1, '', { fill: '{B}' })
        ]),
        ...emptyState('Team', 0, 180, 560, p.demo, '@colTeam', items(TEAM).fx)
      ]);
    }
  });

  /* 4 ─ Master–detail form */
  const JOBS = [{ Id: 1, Title: 'Replace fire door closers', Site: 'Riverside Depot', Who: 'Tom Reid', Due: '12 Dec', Priority: 'High', Notes: 'Doors 2.14 and 2.16 failing to latch.' },
    { Id: 2, Title: 'Service boiler B', Site: 'Harbour Court', Who: 'Kwame Mensah', Due: '15 Dec', Priority: 'Medium', Notes: 'Annual service and gas safety check.' },
    { Id: 3, Title: 'Roof survey follow-up', Site: 'Unit 4', Who: 'Amira Hassan', Due: '18 Dec', Priority: 'Low', Notes: 'Quote for the two cracked rooflights.' },
    { Id: 4, Title: 'PAT testing', Site: 'Mill Lane', Who: 'Tom Reid', Due: '9 Jan', Priority: 'Medium', Notes: 'Kitchen and office appliances.' }];
  comp({
    id: 'master-detail', name: 'Master–Detail Form', cat: 'Galleries', isNew: true, w: 780, h: 440,
    desc: 'List on the left, form on the right. Pick a row and edit any of its fields, then Save. New starts a blank record; Delete removes the current one.',
    props: [DEMO(['Editing a job', 'New job', 'Empty'])],
    ui: (t, p) => {
      const CUR = 'Coalesce(@locJobId, First(@colJobs).Id)', REC = 'LookUp(@colJobs, Id = ' + CUR + ')', rows = p.demo === 'Empty' ? [] : JOBS, isNew = p.demo === 'New job';
      const cur = rows.length && !isNew ? rows[0] : null, PRI = 'Coalesce(@locJobPri, ' + REC + '.Priority, "Medium")';
      const fld = (n, label, x, y, w, key, h) => [txt('txtJob' + n + 'Label', x, y, w, 18, label, { size: 12, weight: 'Semibold', color: '{M}' }),
        inp('inpJob' + n, x, y + 20, w, h || 40, label, { value: dv(cur ? cur[key] : '', REC + '.' + key), size: 14, r: 8 })];
      const priFill = (v) => (cur ? cur.Priority : 'Medium') === v;
      const vals = '{Title: @inpJobTitle.Value, Site: @inpJobSite.Value, Who: @inpJobWho.Value, Due: @inpJobDue.Value, Priority: ' + PRI + ', Notes: @inpJobNotes.Value}';
      return cnt('cntJobs', 0, 0, 780, 440, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtJobsTitle', 20, 14, 160, 28, 'Jobs', { size: 20, weight: 'Bold' }),
        btn('btnJobNew', 204, 12, 80, 36, 'New', { app: 'Outline', r: 18, size: 14, onSelect: 'UpdateContext({@locJobId: 0, @locJobPri: "Medium"})' }),
        gal('galJobs', 8, 60, 284, 372, items(rows, '@colJobs'), { size: 64 }, [
          txt('txtJobRowBg', 4, 3, 276, 58, '', { r: 10, fill: dv((c) => (cur && c.d.Id === cur.Id ? '{AL}' : 'transparent'), 'If(ThisItem.Id = ' + CUR + ', {AL}, Color.Transparent)') }),
          txt('txtJobDot', 16, 26, 10, 10, '', { r: 5, fill: dv((c) => ({ High: '{N}', Medium: '{W}' }[c.d.Priority] || '{P}'), 'Switch(ThisItem.Priority, "High", {N}, "Medium", {W}, {P})') }),
          txt('txtJobRowTitle', 36, 10, 236, 22, F('Title'), { size: 14, weight: 'Semibold', wrap: false }),
          txt('txtJobRowMeta', 36, 32, 236, 18, dv((c) => c.d.Site + ' · ' + c.d.Due, 'ThisItem.Site & " · " & ThisItem.Due'), { size: 12, color: '{M}' }),
          btn('btnJobRow', 4, 3, 276, 58, '', { app: 'Transparent', r: 10, label: 'ThisItem.Title', onSelect: 'UpdateContext({@locJobId: ThisItem.Id, @locJobPri: ThisItem.Priority})' })
        ]),
        ...emptyState('Jobs', 8, 170, 284, p.demo, '@colJobs', items(JOBS).fx, ';\nUpdateContext({@locJobId: 1, @locJobPri: "High"})').map((e) => (e.n === 'txtJobsEmptyHint' ? Object.assign(e, { h: 40 }) : e)),
        txt('txtJobsDivider', 300, 0, 1, 440, '', { fill: '{B}' }),
        txt('txtJobFormTitle', 320, 16, 300, 28, dv(isNew || !cur ? 'New job' : 'Edit job', 'If(' + CUR + ' = 0 || IsEmpty(@colJobs), "New job", "Edit job")'), { size: 18, weight: 'Bold' }),
        ...fld('Title', 'Title', 320, 54, 440, 'Title'),
        ...fld('Site', 'Site', 320, 122, 210, 'Site'), ...fld('Who', 'Assignee', 550, 122, 210, 'Who'),
        ...fld('Due', 'Due', 320, 190, 210, 'Due'),
        txt('txtJobPriLabel', 550, 190, 210, 18, 'Priority', { size: 12, weight: 'Semibold', color: '{M}' }),
        ...['Low', 'Medium', 'High'].map((v, i) => btn('btnJobPri' + v, 550 + i * 72, 210, 66, 40, v, { app: dv(priFill(v) ? 'Primary' : 'Outline', 'If(' + PRI + ' = "' + v + '", \'ButtonCanvas.Appearance\'.Primary, \'ButtonCanvas.Appearance\'.Outline)'),
          color: dv(priFill(v) ? '{Ai}' : '{T}', 'If(' + PRI + ' = "' + v + '", {Ai}, {T})'), r: 8, size: 13, onSelect: 'UpdateContext({@locJobPri: "' + v + '"})' })),
        ...fld('Notes', 'Notes', 320, 258, 440, 'Notes', 56),
        btn('btnJobDelete', 320, 376, 100, 42, 'Delete', { app: 'Outline', color: '{N}', r: 21, size: 14, vis: dv(!isNew && !!cur, CUR + ' <> 0 && !IsEmpty(@colJobs)'),
          onSelect: 'Remove(@colJobs, ' + REC + ');\nUpdateContext({@locJobId: First(@colJobs).Id, @locJobPri: First(@colJobs).Priority});\nNotify("Job deleted", NotificationType.Success)' }),
        btn('btnJobSave', 640, 376, 120, 42, 'Save', { r: 21, size: 14,
          onSelect: 'If(\n    ' + CUR + ' = 0 || IsEmpty(@colJobs),\n    Collect(@colJobs, {Id: Coalesce(Max(@colJobs, Id), 0) + 1, Title: @inpJobTitle.Value, Site: @inpJobSite.Value, Who: @inpJobWho.Value, Due: @inpJobDue.Value, Priority: ' + PRI + ', Notes: @inpJobNotes.Value});\n    UpdateContext({@locJobId: Max(@colJobs, Id)}),\n    Patch(@colJobs, ' + REC + ', ' + vals + ')\n);\nNotify("Job saved", NotificationType.Success)' })
      ]);
    }
  });

  /* 5 ─ Sortable, searchable, paged table */
  const STOCK = [['LED panel 600×600', 'Lighting', 48, 38.5, '2026-12-03'], ['Emergency bulkhead', 'Lighting', 16, 54, '2026-11-28'], ['PIR sensor', 'Controls', 30, 21.75, '2026-12-01'], ['Fire door closer', 'Doors', 12, 64, '2026-12-05'],
    ['Smoke detector', 'Fire', 40, 18.2, '2026-12-08'], ['Boiler pump', 'Mechanical', 3, 312, '2026-11-20'], ['Thermostat', 'Controls', 22, 46, '2026-12-02'], ['Ceiling tile', 'Fabric', 220, 3.4, '2026-11-25'],
    ['Exit sign', 'Fire', 14, 29.9, '2026-12-06'], ['Isolator switch', 'Electrical', 26, 12.5, '2026-11-30'], ['Water heater', 'Mechanical', 2, 489, '2026-12-04'], ['Door handle set', 'Doors', 35, 17, '2026-12-07']]
    .map((r, i) => ({ Id: i + 1, Item: r[0], Category: r[1], Qty: r[2], Price: r[3], Updated: r[4] }));
  comp({
    id: 'data-table-pro', name: 'Sortable Paged Table', cat: 'Galleries', isNew: true, w: 780, h: 470,
    desc: 'Six-column table: tap a heading to sort (tap again to flip), search across item and category, and page through six rows at a time.',
    props: [DEMO(['View', 'Empty'])],
    ui: (t, p) => {
      const rows = p.demo === 'Empty' ? [] : STOCK.slice().sort((a, b) => a.Item.localeCompare(b.Item)).slice(0, 6);
      const FILT = 'Filter(@colStock, IsBlank(@inpStockSearch.Value) || @inpStockSearch.Value in Item || @inpStockSearch.Value in Category)';
      const PG = 'Coalesce(@locPage, 1)', ORD = 'If(@locSortDesc, SortOrder.Descending, SortOrder.Ascending)';
      const itemsFx = 'With(\n    {rows: ' + FILT + '},\n    With(\n        {sorted: Switch(Coalesce(@locSort, "Item"), "Category", Sort(rows, Category, ' + ORD + '), "Qty", Sort(rows, Qty, ' + ORD + '), "Price", Sort(rows, Price, ' + ORD + '), "Value", Sort(rows, Qty * Price, ' + ORD + '), "Updated", Sort(rows, Updated, ' + ORD + '), Sort(rows, Item, ' + ORD + '))},\n        FirstN(LastN(sorted, CountRows(sorted) - (' + PG + ' - 1) * 6), 6)\n    )\n)';
      const COLS = [['Item', 28, 180], ['Category', 214, 126], ['Qty', 346, 60], ['Price', 412, 100], ['Value', 518, 110], ['Updated', 634, 120]];
      const label = { Price: 'Unit price' };
      const pages = 'Max(1, RoundUp(CountRows(' + FILT + ') / 6, 0))';
      return cnt('cntStock', 0, 0, 780, 470, { fill: '{S}', r: '{R}', shadow: 'Light' }, [
        txt('txtStockTitle', 20, 14, 260, 28, 'Inventory', { size: 20, weight: 'Bold' }),
        txt('txtStockCount', 20, 40, 300, 18, dv((p.demo === 'Empty' ? 0 : STOCK.length) + ' items', 'CountRows(' + FILT + ') & " items"'), { size: 13, color: '{M}' }),
        inp('inpStockSearch', 500, 14, 260, 40, 'Search items or categories', { r: 20, size: 14, onChange: 'UpdateContext({@locPage: 1})' }),
        txt('txtStockHead', 12, 66, 756, 36, '', { fill: '{U}', r: 8 }),
        ...COLS.flatMap(([c, x, w]) => [
          txt('txtStockH' + c, x, 66, w, 36, dv((c === 'Item' ? (label[c] || c) + ' ↑' : label[c] || c), '"' + (label[c] || c) + '" & If(Coalesce(@locSort, "Item") = "' + c + '", If(@locSortDesc, " ↓", " ↑"), "")'), { size: 12, weight: 'Semibold', color: dv(c === 'Item' ? '{T}' : '{M}', 'If(Coalesce(@locSort, "Item") = "' + c + '", {T}, {M})'), mid: 1 }),
          btn('btnStockSort' + c, x - 6, 66, w, 36, '', { app: 'Transparent', r: 8, label: '"Sort by ' + (label[c] || c) + '"', onSelect: 'UpdateContext({@locSortDesc: If(Coalesce(@locSort, "Item") = "' + c + '", !@locSortDesc, false), @locSort: "' + c + '", @locPage: 1})' })]),
        gal('galStock', 12, 106, 756, 300, items(rows, itemsFx), { size: 50 }, [
          txt('txtStockItem', 16, 0, 180, 50, F('Item'), { size: 14, weight: 'Semibold', mid: 1, wrap: false }),
          txt('txtStockCat', 202, 13, dv((c) => Math.round(c.d.Category.length * 7.4 + 22), 'Len(ThisItem.Category) * 7.4 + 22'), 24, F('Category'), { size: 12, weight: 'Semibold', align: 'Center', mid: 1, r: 12, fill: '{U}' }),
          txt('txtStockQty', 334, 0, 60, 50, F('Qty'), { size: 14, mid: 1 }),
          txt('txtStockPrice', 400, 0, 100, 50, dv((c) => gbp(c.d.Price, 2), 'Text(ThisItem.Price, "£#,##0.00", "en-GB")'), { size: 14, mid: 1 }),
          txt('txtStockValue', 506, 0, 110, 50, dv((c) => gbp(c.d.Qty * c.d.Price, 0), 'Text(ThisItem.Qty * ThisItem.Price, "£#,##0", "en-GB")'), { size: 14, weight: 'Semibold', mid: 1 }),
          txt('txtStockUpdated', 622, 0, 120, 50, dv((c) => new Date(c.d.Updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), 'Text(DateValue(ThisItem.Updated), "d mmm")'), { size: 14, color: '{M}', mid: 1 }),
          txt('txtStockLine', 8, 49, 740, 1, '', { fill: '{B}' })
        ]),
        ...emptyState('Stock', 0, 196, 780, p.demo, '@colStock', items(STOCK).fx),
        txt('txtStockPage', 20, 422, 300, 30, dv(p.demo === 'Empty' ? 'Page 1 of 1' : 'Page 1 of 2', '"Page " & ' + PG + ' & " of " & ' + pages), { size: 13, color: '{M}', mid: 1 }),
        btn('btnStockPrev', 676, 418, 40, 36, '', { app: 'Outline', icon: 'ChevronLeft', r: 18, isz: 18, label: q('Previous page'), mode: 'If(' + PG + ' <= 1, DisplayMode.Disabled, DisplayMode.Edit)', onSelect: 'UpdateContext({@locPage: Max(1, ' + PG + ' - 1)})' }),
        btn('btnStockNext', 724, 418, 40, 36, '', { app: 'Outline', icon: 'ChevronRight', r: 18, isz: 18, label: q('Next page'), mode: 'If(' + PG + ' >= ' + pages + ', DisplayMode.Disabled, DisplayMode.Edit)', onSelect: 'UpdateContext({@locPage: Min(' + pages + ', ' + PG + ' + 1)})' })
      ]);
    }
  });
})();
