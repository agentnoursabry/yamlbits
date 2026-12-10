/* YAMLbits — site: routing, landing, docs pages, customise, Background Studio, search palette. */
{
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const LIST = ZB.list, esc = ZB.esc;
  const GROUPS = [['Text Animations'], ['Animations'], ['Micro Interactions'], ['Components', ['Galleries', 'Navigation', 'Controls', 'Lists', 'Widgets', 'Charts', 'Feedback']], ['Backgrounds']];
  const CATS = ['Text Animations', 'Animations', 'Micro Interactions', 'Galleries', 'Navigation', 'Controls', 'Lists', 'Widgets', 'Charts', 'Feedback', 'Backgrounds'];
  const UI_CATS = ['Galleries', 'Navigation', 'Controls', 'Lists', 'Widgets', 'Charts', 'Feedback', 'Micro Interactions'];
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const ordered = CATS.flatMap((k) => LIST.filter((c) => c.cat === k).sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)));
  const byId = (id) => LIST.find((c) => c.id === id);
  const SW = [['#F5D66B', 'Butter'], ['#6FD39A', 'Mint'], ['#62B5E5', 'Sky'], ['#0A84FF', 'Blue'], ['#D9825B', 'Clay'], ['#FF8FB1', 'Rose'], ['#2F7A55', 'Fern']];
  const DEF = { accent: '#F5D66B', dark: true, radius: 20, speed: 1.2, sfx: '', useFx: false };
  const KEY = 'yamlbits-v1';
  let st = Object.assign({}, DEF), props = {}, ui = { tab: 'preview', tone: {}, studio: 'bg-aurora', preset: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); Object.assign(st, s.st || {}); props = s.props || {}; Object.assign(ui, s.ui || {}); } catch (e) { /* storage blocked */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ st, props, ui })); } catch (e) { /* ignore */ } };
  const T = () => ZB.theme(st);
  const P = (c) => Object.assign({}, c.defaults, props[c.id] || {});
  const presetCount = LIST.reduce((n, c) => n + (c.presets ? c.presets.length : 0), 0);

  /* ---------- helpers ---------- */
  const hlRest = (x) => x.split(/("(?:[^"\n]|"")*")/g).map((part, i) => (i % 2 ? '<span class="hs">' + esc(part) + '</span>'
    : esc(part).replace(/(^|[^\w#.])(\d+(?:\.\d+)?)(?![\w])/g, '$1<span class="hn">$2</span>'))).join('');
  const hl = (src) => src.split('\n').map((l) => { if (/^\s*\/\//.test(l)) return '<span class="hc">' + esc(l) + '</span>';
    const m = l.match(/^(\s*-?\s*)([A-Za-z_]\w*)(:)(.*)$/); return m ? esc(m[1]) + '<span class="hk">' + m[2] + '</span>:' + hlRest(m[4]) : hlRest(l); }).join('\n');
  let tt; const toast = (h) => { const el = $('#toast'); el.innerHTML = h; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2400); };
  async function copy(text, msg) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } ta.remove();
    }
    toast(ok ? msg : 'Copy was blocked. Select the YAML and copy it by hand.');
  }
  const yamlOf = (c) => ZB.yaml(c.fx(T(), P(c)));
  const copyBit = (c) => copy(yamlOf(c), esc(c.name) + ' copied. Paste it in Tree view.');
  const isBg = (c) => c.cat === 'Backgrounds';
  const bgUri = (c, p) => c.ui(T(), p || P(c)).src.uri;
  const toneOf = (c) => ui.tone[c.id] || (UI_CATS.includes(c.cat) ? (st.dark ? 'dark' : 'light') : 'dark');
  const stageCss = (c) => { const t = T(), tone = toneOf(c); return tone === 'light' ? 'background-color:' + (UI_CATS.includes(c.cat) ? t.BG : '#F3F1EA') : 'background-color:' + (UI_CATS.includes(c.cat) && st.dark ? t.BG : '#0A0D0B'); };
  const preview = (c, p) => (isBg(c) ? '<img class="cover" alt="" src="' + bgUri(c, p) + '">'
    : '<div class="fit" data-w="' + c.w + '" data-h="' + c.h + '" style="width:' + c.w + 'px;height:' + c.h + 'px">' + c.pv(T(), p || P(c)) + '</div>');
  function fit(box) { const f = box.querySelector(':scope > .fit'); if (!f) return; const big = box.classList.contains('stage');
    const s = Math.min(big ? 2 : 1.25, (box.clientWidth - (big ? 64 : 28)) / +f.dataset.w, (box.clientHeight - (big ? 64 : 28)) / +f.dataset.h);
    f.style.transform = 'translate(-50%,-50%) scale(' + Math.max(0.05, s) + ')'; }
  const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target)));
  const replay = (root) => $$('img', root).forEach((im) => { if (im.src.startsWith('data:image/svg')) im.src = im.src.replace(/(%3C!--r\d+--%3E)?(%3C%2Fsvg%3E)$/, '%3C!--r' + Date.now() + '--%3E$2'); });
  const tag = (c) => (c.isNew ? '<span class="tag">New</span>' : '');
  const glowify = (root) => $$('.glow', root).forEach((el) => el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); }));
  const swatchDots = (c) => { const v = Object.assign({}, c.defaults); return '<i>' + ['c1', 'c2', 'c3', 'bg'].filter((k) => v[k]).slice(0, 3).map((k) => '<b style="background:' + v[k] + '"></b>').join('') + '</i>'; };

  /* ---------- sidebar ---------- */
  function sidebar(active) {
    const link = (c) => '<a href="#' + c.id + '"' + (c.id === active ? ' aria-current="page"' : '') + ' data-n="' + esc((c.name + ' ' + c.cat).toLowerCase()) + '">' + esc(c.name) + tag(c) + '</a>';
    return '<aside class="side" id="side"><label class="flt"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5E665F" stroke-width="2.4" stroke-linecap="round"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.5 20.5 16 16"/></svg><span class="sr">Filter bits</span><input id="sideQ" placeholder="Filter bits" autocomplete="off"></label>' +
      '<div class="sg"><h4>Get started</h4><a href="#bits"' + (active === 'bits' ? ' aria-current="page"' : '') + '>All bits<span class="tag p">' + LIST.length + '</span></a><a href="#install"' + (active === 'install' ? ' aria-current="page"' : '') + '>Installation</a><a href="#studio">Background Studio<span class="tag p">Presets</span></a></div>' +
      GROUPS.map((g) => '<div class="sg"><h4>' + g[0] + '</h4>' + (g[1] ? g[1].map((s) => '<h5>' + s + '</h5>' + LIST.filter((c) => c.cat === s).map(link).join('')).join('') : LIST.filter((c) => c.cat === g[0]).map(link).join('')) + '</div>').join('') + '</aside>';
  }
  function wireSidebar() {
    const q = $('#sideQ'); if (!q) return;
    q.addEventListener('input', () => { const v = q.value.trim().toLowerCase(); $$('#side a[data-n]').forEach((a) => { a.hidden = v && !a.dataset.n.includes(v); }); $$('#side .sg').forEach((g) => { g.hidden = v && !$$('a[data-n]', g).some((a) => !a.hidden); }); });
    const a = $('#side a[aria-current=page]'); if (a) a.scrollIntoView({ block: 'center' });
  }

  /* ---------- landing ---------- */
  function home() {
    const aur = byId('bg-aurora'), rays = byId('bg-light-rays'), names = ordered.filter((c) => c.isNew);
    const row = (arr) => { const h = arr.map((c) => '<a href="#' + c.id + '">' + esc(c.name) + '</a>').join(''); return h + h; };
    const fresh = ['shiny-text', 'star-border', 'like-heart', 'odometer', 'rotating-text', 'electric-border'].map(byId);
    return '<div class="page"><section class="hero"><img class="bgimg" alt="" src="' + bgUri(aur, Object.assign({}, aur.defaults, { amount: 0.95 })) + '"><div class="c">' +
      '<a class="ann" href="#studio"><b>New</b>Background Studio with ' + presetCount + ' presets →</a>' +
      '<h1>Animated bits for <span class="shine">Power Apps</span>, as YAML.</h1><p>Text effects, backgrounds, micro interactions and full components. Tune every value, copy the YAML, paste it into your app.</p>' +
      '<div class="cta"><a class="btn pri" href="#bits">Browse bits</a><a class="btn gho" href="#studio">Open Studio</a></div>' +
      '<div class="meta"><span>' + LIST.length + ' bits</span><span>' + presetCount + ' presets</span><span>Free and open source</span></div>' +
      '<a class="mkchip" href="' + LI + '" target="_blank" rel="noopener"><i>NA</i>Made by <b>Nour Abdelmoaty</b>' + LI_SVG(14) + '</a></div></section>' +
      '<div class="marq" aria-label="Some of the bits"><div class="mrow">' + row(names.slice(0, 22)) + '</div><div class="mrow rev">' + row(ordered.filter((c) => !c.isNew).slice(0, 22)) + '</div></div>' +
      '<section class="sec"><h2>Pick it. Tune it. Paste it.</h2><p class="lead">Every bit is plain Power Apps YAML built from standard controls. No add-ins, no code components, nothing to install.</p><div class="feat">' +
      '<article class="fcard glow"><div class="vis"><div class="codepeek">' + hl(yamlOf(byId('shiny-text')).split('\n').slice(0, 12).join('\n')) + '</div></div><div class="txt"><h3>Copy as YAML</h3><p>One button copies the whole control tree. Right-click your screen in Tree view and paste.</p></div></article>' +
      '<article class="fcard glow"><div class="vis stage-lite" id="featCount" style="background:#0A0D0B">' + preview(byId('count-up')) + '</div><div class="txt"><h3>Tune every value</h3><p>Change the text, colours, timing and size in a customise panel and watch the preview update.</p></div></article>' +
      '<article class="fcard glow"><div class="vis"><img class="cover" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" alt="" src="' + bgUri(byId('bg-galaxy')) + '"></div><div class="txt"><h3>Start from a preset</h3><p>Background Studio has ' + presetCount + ' presets across ' + LIST.filter(isBg).length + ' backgrounds. Pick one, adjust it, copy it.</p></div></article></div></section>' +
      '<section class="sec" style="padding-top:0"><h2>Fresh bits</h2><p class="lead">New this release, all of them animated and paste-ready.</p><div class="grid" id="fresh">' + fresh.map(card).join('') + '</div></section>' +
      '<section class="sec" style="padding-top:0"><div class="maker glow"><div class="av" aria-hidden="true">NA</div><div class="mtx"><small>Made by</small><h2>Nour Abdelmoaty</h2><p>Senior Developer building Power Apps, Power Automate and Dataverse solutions. YAMLbits is free and open source. Questions, ideas or a bit you want built? Say hi on LinkedIn.</p></div>' +
      '<div class="mact"><a class="btn pri" href="' + LI + '" target="_blank" rel="noopener">' + LI_SVG(16) + 'Connect on LinkedIn</a><a class="btn gho" href="https://github.com/NourAbdelmoaty/yamlbits" target="_blank" rel="noopener">Star on GitHub</a></div></div></section>' +
      '<section class="ctaband"><img alt="" src="' + bgUri(rays) + '"><div class="c"><h2>Your next screen is one paste away.</h2><a class="btn pri" href="#bits">Start browsing</a></div></section>' + foot() + '</div>';
  }
  const LI = 'https://www.linkedin.com/in/nour-abdelmoaty/';
  const LI_SVG = (n) => '<svg width="' + n + '" height="' + n + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>';
  const foot = () => '<footer class="foot"><span>YAMLbits · MIT licence · Made by <a class="by" href="https://www.linkedin.com/in/nour-abdelmoaty/" target="_blank" rel="noopener"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>Nour Abdelmoaty</a></span><span>Inspired by <a href="https://reactbits.dev/">React Bits</a> and <a href="https://luandeoliveiraassis.github.io/encaixe-ui/">Encaixe UI</a>. Not affiliated with Microsoft.</span></footer>';

  /* ---------- overview ---------- */
  const card = (c) => '<a class="card' + (c.wide ? ' wide' : '') + '" href="#' + c.id + '"><div class="pv" data-lazy="' + c.id + '" style="' + stageCss(c) + '"></div><div class="cm"><b>' + esc(c.name) + '</b>' + tag(c) + '<small>' + c.cat + '</small></div></a>';
  let lazyIO;
  function lazy(root) {
    if (lazyIO) lazyIO.disconnect();
    lazyIO = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const el = e.target, c = byId(el.dataset.lazy); el.innerHTML = preview(c); ro.observe(el); fit(el); lazyIO.unobserve(el); }), { rootMargin: '300px' });
    $$('[data-lazy]', root).forEach((el) => lazyIO.observe(el));
  }
  const lrow = (c) => '<article class="lrow"><a class="pv" href="#' + c.id + '" data-lazy="' + c.id + '" style="' + stageCss(c) + '" aria-label="Open ' + esc(c.name) + '"></a><div class="lm"><div class="lt"><a href="#' + c.id + '">' + esc(c.name) + '</a>' + tag(c) + '<small>' + c.cat + ' · ' + (isBg(c) ? 'fills the screen' : c.w + ' × ' + c.h) + '</small></div><p>' + esc(c.desc) + '</p>' +
    '<div class="la"><button class="mini pri" type="button" data-copy="' + c.id + '">Copy YAML</button><button class="mini" type="button" data-peek="' + c.id + '" aria-expanded="false">Show YAML</button><a class="mini" href="#' + c.id + '">Customise</a></div></div></article>';
  const IC_GRID = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/></svg>';
  const IC_LIST = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="17" height="7" rx="1.8"/></svg>';
  const viewToggle = () => '<div class="vt" role="group" aria-label="Layout"><button type="button" data-view="grid" aria-pressed="' + (ui.view !== 'list') + '" title="Grid: several bits per row">' + IC_GRID + '<span>Grid</span></button><button type="button" data-view="list" aria-pressed="' + (ui.view === 'list') + '" title="List: one bit per row">' + IC_LIST + '<span>List</span></button></div>';
  const bitList = (cat) => { const list = cat ? ordered.filter((c) => c.cat === cat) : ordered;
    return ui.view === 'list' ? '<div class="rows" id="bitList">' + list.map(lrow).join('') + '</div>' : '<div class="grid" id="bitList">' + list.map(card).join('') + '</div>'; };
  function overview(cat) {
    const list = cat ? ordered.filter((c) => c.cat === cat) : ordered;
    return '<div class="docs">' + sidebar(cat ? '' : 'bits') + '<section class="content page"><div class="ovh"><div><h1>' + (cat || 'All bits') + '</h1><p>' + (cat ? list.length + ' bits in ' + cat + '.' : LIST.length + ' animated and interactive bits for Power Apps canvas apps. Open one to tune it and copy its YAML.') + '</p></div>' + viewToggle() + '</div>' +
      '<div class="chips" role="group" aria-label="Category"><button type="button" data-go="bits" aria-pressed="' + !cat + '">All</button>' + CATS.map((k) => '<button type="button" data-go="cat-' + slug(k) + '" aria-pressed="' + (k === cat) + '">' + k + '</button>').join('') + '</div>' +
      bitList(cat) + '</section></div>';
  }

  /* ---------- bit page ---------- */
  function bitPage(c) {
    const i = ordered.indexOf(c), prev = ordered[(i - 1 + ordered.length) % ordered.length], next = ordered[(i + 1) % ordered.length];
    return '<div class="docs">' + sidebar(c.id) + '<section class="content page"><div class="crumb"><a href="#cat-' + slug(c.cat) + '">' + c.cat + '</a> / ' + esc(c.name) + '</div>' +
      '<div class="ttl"><h1>' + esc(c.name) + '</h1>' + tag(c) + '</div><p class="desc">' + esc(c.desc) + '</p>' +
      '<div class="tabs"><div class="tabset" role="tablist"><span class="ind"></span><button type="button" role="tab" data-tab="preview">Preview</button><button type="button" role="tab" data-tab="yaml">YAML</button></div><span class="sp"></span>' +
      (isBg(c) ? '<a class="mini" href="#studio" data-studio="' + c.id + '">Open in Studio</a>' : '') + '<button class="mini pri" type="button" id="copyBit">Copy YAML</button></div>' +
      '<div id="pane"></div>' + custom(c) + details(c) +
      '<nav class="pn" aria-label="More bits"><a href="#' + prev.id + '"><small>Previous</small><b>← ' + esc(prev.name) + '</b></a><a class="nx" href="#' + next.id + '"><small>Next</small><b>' + esc(next.name) + ' →</b></a></nav></section></div>';
  }
  function ctl(c, d, v, scope) {
    const id = scope + '-' + d.k;
    if (d.type === 'color') return '<div class="ctl"><label for="' + id + '">' + d.label + '</label><div class="colr"><span class="sw" style="background:' + v + '"><input type="color" data-k="' + d.k + '" data-s="' + scope + '" value="' + v + '" aria-label="' + d.label + ' picker"></span><input type="text" id="' + id + '" data-k="' + d.k + '" data-s="' + scope + '" data-t="hex" value="' + v + '" maxlength="7" spellcheck="false"></div></div>';
    if (d.type === 'range') return '<div class="ctl"><label for="' + id + '">' + d.label + '<output>' + v + '</output></label><input type="range" id="' + id + '" data-k="' + d.k + '" data-s="' + scope + '" data-t="num" min="' + d.min + '" max="' + d.max + '" step="' + d.step + '" value="' + v + '"></div>';
    if (d.type === 'select') return '<div class="ctl' + (d.options.length > 3 ? ' w2' : '') + '"><div class="lab">' + d.label + '</div><div class="segs" role="group" aria-label="' + d.label + '">' + d.options.map((o) => '<button type="button" data-k="' + d.k + '" data-s="' + scope + '" data-v="' + o + '" aria-pressed="' + (o === v) + '">' + o + '</button>').join('') + '</div>' + (d.hint ? '<p class="hint">' + d.hint + '</p>' : '') + '</div>';
    return '<div class="ctl"><label for="' + id + '">' + d.label + '</label><input type="text" id="' + id + '" data-k="' + d.k + '" data-s="' + scope + '" value="' + esc(v).replace(/"/g, '&quot;') + '" spellcheck="false"></div>';
  }
  const presetChips = (c) => { const p = P(c); return c.presets.map((pr, i) => { const v = Object.assign({}, c.defaults, pr.values); const on = ['c1', 'c2', 'c3', 'bg', 'speed', 'amount'].every((k) => v[k] === undefined || String(v[k]) === String(p[k]));
    return '<button type="button" class="pchip" data-preset="' + i + '" aria-pressed="' + on + '"><i>' + ['c1', 'c2', 'bg'].filter((k) => v[k]).map((k) => '<b style="background:' + v[k] + '"></b>').join('') + '</i>' + esc(pr.name) + '</button>'; }).join(''); };
  const accDots = () => SW.map((s) => '<button type="button" data-acc="' + s[0] + '" aria-pressed="' + (st.accent.toUpperCase() === s[0]) + '" aria-label="' + s[1] + '" title="' + s[1] + '" style="background:' + s[0] + '"></button>').join('');
  const darkSegs = () => '<div class="segs"><button type="button" data-k="dark" data-s="th" data-v="Light" aria-pressed="' + !st.dark + '">Light</button><button type="button" data-k="dark" data-s="th" data-v="Dark" aria-pressed="' + st.dark + '">Dark</button></div>';
  const themePop = () => { const hp = (h) => h.replace(/(id|for)="th-/g, '$1="hp-');
    return '<div class="tph"><b>Theme for every bit</b><span>Pick a primary colour once. Every component preview and every YAML you copy uses it.</span></div>' +
      '<div class="ctl"><div class="lab">Primary colour</div><div class="dots">' + accDots() + '</div></div>' +
      hp(ctl(null, { k: 'accent', label: 'Custom colour', type: 'color' }, st.accent, 'th')) +
      '<div class="ctl"><div class="lab">Appearance</div>' + darkSegs() + '</div>' +
      hp(ctl(null, { k: 'radius', label: 'Corner radius', type: 'range', min: 6, max: 32, step: 1 }, st.radius, 'th')) +
      '<div class="tpf"><span>Saved in this browser</span><button class="mini" type="button" id="thReset">Reset</button></div>'; };
  const themeCtls = () => '<div class="ctls"><div class="ctl"><div class="lab">Accent</div><div class="dots" id="accDots">' + accDots() + '</div></div>' +
    ctl(null, { k: 'accent', label: 'Custom accent', type: 'color' }, st.accent, 'th') + '<div class="ctl"><div class="lab">Appearance</div>' + darkSegs() + '</div>' +
    ctl(null, { k: 'radius', label: 'Corner radius', type: 'range', min: 6, max: 32, step: 1 }, st.radius, 'th') + ctl(null, { k: 'speed', label: 'Animation pace', type: 'range', min: 0.6, max: 2.4, step: 0.1 }, st.speed, 'th') + '</div>';
  function custom(c) {
    const p = P(c), useTheme = !['Text Animations', 'Backgrounds'].includes(c.cat);
    return '<section class="cust" id="cust"><h3>Customise</h3><p class="sub">Changes show in the preview and in the copied YAML.' + (c.cat === 'Text Animations' ? ' Each value also sits in the With() block at the top of the formula, so you can edit it in Power Apps.' : '') + '</p>' +
      (c.presets ? '<div class="ctl"><div class="lab">Presets</div><div class="prow" id="presets">' + presetChips(c) + '</div></div><div class="divh"></div>' : '') +
      (c.props.length ? '<div class="ctls" id="propCtls">' + c.props.map((d) => ctl(c, d, p[d.k], 'p')).join('') + '</div>' : '') +
      (useTheme ? (c.props.length ? '<div class="divh"></div>' : '') + '<h3 style="font-size:15px;margin-bottom:12px">Theme</h3>' + themeCtls() : '') +
      '<div class="sbtns"><button class="mini" type="button" id="resetBit">Reset</button></div></section>';
  }
  function details(c) {
    const y = yamlOf(c), vars = [...new Set((y.match(/\b(loc|col)[A-Z]\w*/g) || []))];
    const uses = [...ZB.controlsUsed(c.fx(T(), P(c)))].map((u) => '<span>' + u + '</span>').join('');
    const withRows = c.cat === 'Text Animations' ? c.props.map((d) => '<tr><td>' + d.k + '</td><td>' + d.label + '</td><td>' + ({ range: 'Number', color: 'Hex colour', select: 'Text: ' + (d.options || []).join(' or '), text: 'Text' }[d.type]) + '</td></tr>').join('') : '';
    return '<section class="cust"><h3>In your app</h3><p class="sub">What the pasted YAML uses.</p><div class="uses">' + uses + '</div>' +
      (withRows ? '<table class="vars"><thead><tr><th>With() field</th><th>What it is</th><th>Type</th></tr></thead><tbody>' + withRows + '</tbody></table>' : '') +
      (vars.length ? '<table class="vars"><thead><tr><th>Variable</th><th>Kind</th><th>Notes</th></tr></thead><tbody>' + vars.map((v) => '<tr><td>' + v + '</td><td>' + (v.startsWith('col') ? 'Collection' : 'Context variable') + '</td><td>' + (v.startsWith('col') ? 'App-wide; clear it with Clear().' : 'Belongs to the screen; set with UpdateContext().') + '</td></tr>').join('') + '</tbody></table>' : '') + '</section>';
  }
  function renderPane(c) {
    const pane = $('#pane'); if (!pane) return; ro.disconnect();
    if (ui.tab === 'yaml') {
      const y = yamlOf(c);
      pane.innerHTML = '<div class="code"><div class="bar"><span>' + (y.split('\n').length - 1) + ' lines</span><label>Name suffix <input type="text" id="sfx" value="' + esc(st.sfx) + '" placeholder="_Home" maxlength="12" spellcheck="false"></label><label><input type="checkbox" id="useFx"' + (st.useFx ? ' checked' : '') + '> Theme formulas</label><span style="flex:1"></span><button class="mini" type="button" id="copyBit2">Copy</button></div><pre>' + hl(y) + '</pre></div>';
    } else {
      pane.innerHTML = '<div class="stage dots" id="stage" style="' + stageCss(c) + '"><div class="stool"><button class="ib" type="button" id="replay" title="Replay" aria-label="Replay animation"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1M3.5 4v5h5"/></svg></button>' +
        (isBg(c) ? '' : '<button class="ib" type="button" id="tone" title="Stage: ' + toneOf(c) + '" aria-label="Switch stage between light and dark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>') +
        '</div>' + preview(c) + '<span class="dims">' + c.w + ' × ' + c.h + (isBg(c) ? ' · fills the screen' : '') + '</span></div>';
      const sgEl = $('#stage'); ro.observe(sgEl); fit(sgEl);
    }
    $$('.tabset button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === ui.tab)));
    const sel = $('.tabset [aria-selected=true]'), ind = $('.tabset .ind'); if (sel && ind) { ind.style.left = sel.offsetLeft + 'px'; ind.style.width = sel.offsetWidth + 'px'; }
  }

  /* ---------- install ---------- */
  function install() {
    return '<div class="docs">' + sidebar('install') + '<section class="content page"><div class="crumb">Get started</div><div class="ttl"><h1>Installation</h1></div><p class="desc">There is nothing to install. Every bit is YAML that Power Apps Studio understands when you paste it onto a screen.</p>' +
      '<section class="cust"><h3>1 · Turn on modern controls</h3><p class="sub" style="margin:0">In Power Apps Studio open Settings › Updates and switch on modern controls and themes. Components use the modern Button, Text and Text input.</p></section>' +
      '<section class="cust"><h3>2 · Copy a bit</h3><p class="sub" style="margin:0">Open any bit, adjust it in Customise, then press Copy YAML.</p></section>' +
      '<section class="cust"><h3>3 · Paste into Tree view</h3><p class="sub" style="margin:0">Right-click the screen in Tree view and choose Paste, or select the screen and press Ctrl+V. Backgrounds, Alert and Action sheet size themselves to the screen.</p></section>' +
      '<section class="cust"><h3>Optional · One theme for the whole app</h3><p class="sub">Paste this named formula into App › Formulas, then tick Theme formulas in any YAML tab. Pasted components will then read Zebda.Accent, Zebda.Surface and so on.</p>' + themeCtls() +
      '<div class="code" style="margin-top:16px"><div class="bar"><span>App › Formulas</span><span style="flex:1"></span><button class="mini" type="button" id="copyFx">Copy</button></div><pre>' + hl(ZB.formulas(T())) + '</pre></div></section>' +
      '<section class="cust"><h3>Tips</h3><p class="sub" style="margin:0">Pasting the same bit twice? Add a name suffix in the YAML tab so control names stay unique. Text animations keep their values in a With() block at the top of the Image formula, so you can bind them to your data later.</p></section>' + foot() + '</section></div>';
  }

  /* ---------- studio ---------- */
  function studio() {
    const bgs = LIST.filter(isBg), c = byId(ui.studio) || bgs[0], p = P(c);
    return '<div class="studio page"><nav class="slist" aria-label="Backgrounds"><h2>Backgrounds</h2>' + bgs.map((b) => '<button type="button" data-bg="' + b.id + '" aria-current="' + (b === c) + '">' + swatchDots(b) + esc(b.name) + '</button>').join('') + '</nav>' +
      '<section class="smain"><div class="shead"><h1>' + esc(c.name) + '</h1>' + tag(c) + '<span style="flex:1"></span><button class="mini" type="button" id="shuffle">Shuffle colours</button><button class="mini" type="button" id="sReplay">Replay</button><button class="mini" type="button" id="full">Full screen</button><p>' + esc(c.desc) + '</p></div>' +
      '<div class="sstage" id="sstage"><img alt="' + esc(c.name) + ' preview" src="' + bgUri(c, p) + '"></div>' +
      '<div class="code"><div class="bar"><span>YAML for an Image control that fills the screen</span><span style="flex:1"></span><a class="mini" href="#' + c.id + '">Open bit page</a><button class="mini pri" type="button" id="sCopy">Copy YAML</button></div><pre id="sCode" style="max-height:34vh">' + hl(yamlOf(c)) + '</pre></div></section>' +
      '<aside class="spanel"><h2>Start from a preset</h2><div class="ptiles" id="ptiles">' + c.presets.map((pr, i) => '<button type="button" class="ptile" data-preset="' + i + '" aria-pressed="false"><img alt="" src="' + bgUri(c, Object.assign({}, c.defaults, pr.values)) + '"><span>' + esc(pr.name) + '</span></button>').join('') + '</div>' +
      '<h2>Tune it</h2><div class="ctls" id="propCtls">' + c.props.map((d) => ctl(c, d, p[d.k], 'p')).join('') + '</div><div class="sbtns"><button class="mini" type="button" id="resetBit">Reset</button></div></aside></div>';
  }
  function markPresets(c) {
    const p = P(c);
    $$('[data-preset]').forEach((b) => { const v = Object.assign({}, c.defaults, c.presets[+b.dataset.preset].values); b.setAttribute('aria-pressed', String(Object.keys(v).every((k) => String(v[k]) === String(p[k])))); });
  }

  /* ---------- live updates ---------- */
  let upd;
  function refresh(c, full) {
    clearTimeout(upd);
    upd = setTimeout(() => {
      if (route.kind === 'studio') { $('#sstage img').src = bgUri(c); $('#sCode').innerHTML = hl(yamlOf(c)); markPresets(c); syncCtls(c); return; }
      renderPane(c); if (c.presets) markPresets(c);
      if (full) { const cu = $('#cust'); if (cu) { cu.outerHTML = custom(c); } }
    }, 70);
  }
  function syncCtls(c) { const p = P(c); $$('#propCtls [data-k]').forEach((el) => { const v = p[el.dataset.k]; if (el.dataset.v !== undefined) el.setAttribute('aria-pressed', String(el.dataset.v === v)); else if (document.activeElement !== el) { el.value = v; } }); $$('#propCtls .sw').forEach((sw) => { sw.style.background = sw.querySelector('input').value; }); $$('#propCtls output').forEach((o) => { o.textContent = o.closest('.ctl').querySelector('input').value; }); }
  function onCtl(e) {
    const el = e.target.closest('[data-k]'); if (!el) return;
    const c = route.bit, k = el.dataset.k, s = el.dataset.s;
    let v = el.dataset.v !== undefined ? el.dataset.v : el.value;
    if (el.dataset.t === 'num') { v = +v; const o = el.closest('.ctl').querySelector('output'); if (o) o.textContent = v; }
    if (el.type === 'color' || el.dataset.t === 'hex') { if (!/^#[0-9a-f]{6}$/i.test(v)) return; v = v.toUpperCase(); const box = el.closest('.colr'); box.querySelector('.sw').style.background = v; box.querySelectorAll('input').forEach((x) => { if (x !== el) x.value = v; }); }
    if (el.dataset.v !== undefined) $$('[data-k="' + k + '"][data-s="' + s + '"]').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
    if (s === 'th') { if (k === 'dark') v = v === 'Dark'; st[k] = v; themeChanged(); return; }
    if (!c) return;
    props[c.id] = Object.assign({}, props[c.id] || {}, { [k]: v }); save(); refresh(c);
  }

  /* ---------- global theme ---------- */
  function syncTheme() {
    const A = String(st.accent).toUpperCase();
    $$('[data-acc]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.acc === A)));
    $$('input[data-s="th"][data-k="accent"]').forEach((x) => { if (document.activeElement !== x) x.value = x.type === 'color' ? A.toLowerCase() : A; const sw = x.closest('.colr').querySelector('.sw'); if (sw) sw.style.background = A; });
    $$('[data-s="th"][data-k="dark"]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.v === 'Dark') === !!st.dark)));
    $$('input[data-s="th"][data-k="radius"], input[data-s="th"][data-k="speed"]').forEach((x) => { if (document.activeElement !== x) x.value = st[x.dataset.k]; const o = x.closest('.ctl').querySelector('output'); if (o) o.textContent = st[x.dataset.k]; });
    $('#thDot').style.background = A;
  }
  let thT;
  function themeChanged() {
    save(); syncTheme(); clearTimeout(thT);
    thT = setTimeout(() => {
      if (route.bit) { refresh(route.bit); return; }
      if (route.kind === 'install') { const pre = $('#view .code pre'); if (pre) pre.innerHTML = hl(ZB.formulas(T())); }
      $$('#view [data-lazy]').forEach((el) => { const c = byId(el.dataset.lazy); el.style.cssText = stageCss(c); if (el.firstChild) { el.innerHTML = preview(c); fit(el); } });
      $$('#view [data-ycode]').forEach((el) => { el.querySelector('pre').innerHTML = hl(yamlOf(byId(el.dataset.ycode))); });
    }, 60);
  }
  const thBtn = $('#thBtn'), thPop = $('#thPop');
  function thOpen(o) { if (o) thPop.innerHTML = themePop(); thPop.hidden = !o; thBtn.setAttribute('aria-expanded', String(o)); if (o) { const f = $('[data-acc][aria-pressed=true]', thPop) || $('[data-acc]', thPop); f.focus(); } }
  thBtn.addEventListener('click', (e) => { e.stopPropagation(); thOpen(thPop.hidden); });
  thPop.addEventListener('input', onCtl);
  thPop.addEventListener('click', (e) => {
    const t = e.target, acc = t.closest('[data-acc]');
    if (acc) { st.accent = acc.dataset.acc; themeChanged(); return; }
    if (t.closest('[data-v][data-k]')) { onCtl(e); return; }
    if (t.closest('#thReset')) { st.accent = DEF.accent; st.dark = DEF.dark; st.radius = DEF.radius; themeChanged(); toast('Theme reset.'); }
  });
  document.addEventListener('click', (e) => { if (!thPop.hidden && !thPop.contains(e.target) && !thBtn.contains(e.target)) thOpen(false); });

  /* ---------- router ---------- */
  const route = {};
  function render() {
    const h = location.hash.slice(1) || 'home', v = $('#view');
    ro.disconnect(); closeSide();
    route.bit = null; route.kind = h; route.cat = null;
    let html;
    if (h === 'home') html = home();
    else if (h === 'bits') html = overview();
    else if (h.startsWith('cat-')) { const cat = CATS.find((k) => 'cat-' + slug(k) === h); route.kind = 'cat'; route.cat = cat; html = overview(cat); }
    else if (h === 'install') html = install();
    else if (h === 'studio') { route.bit = byId(ui.studio) || LIST.find(isBg); html = studio(); }
    else if (byId(h)) { route.bit = byId(h); route.kind = 'bit'; html = bitPage(route.bit); }
    else { location.hash = 'home'; return; }
    v.innerHTML = html;
    $$('.hnav a').forEach((a) => a.setAttribute('aria-current', String(a.dataset.nav === (route.kind === 'bit' || route.kind === 'cat' ? 'bits' : route.kind)) === 'true' ? 'page' : 'false'));
    if (route.kind === 'bit') { renderPane(route.bit); }
    if (route.kind === 'studio') markPresets(route.bit);
    if (h === 'home') { const fc = $('#featCount'); ro.observe(fc); fit(fc); }
    lazy(v); wireSidebar(); glowify(v);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
  window.addEventListener('hashchange', render);

  /* ---------- events (delegated) ---------- */
  const view = $('#view');
  view.addEventListener('input', onCtl);
  view.addEventListener('change', (e) => { if (e.target.id === 'useFx') { st.useFx = e.target.checked; save(); if (route.bit) renderPane(route.bit); } });
  view.addEventListener('click', (e) => {
    const t = e.target;
    const tab = t.closest('[data-tab]'); if (tab) { ui.tab = tab.dataset.tab; save(); renderPane(route.bit); return; }
    if (t.closest('[data-v][data-k]')) { onCtl(e); return; }
    const acc = t.closest('[data-acc]'); if (acc) { st.accent = acc.dataset.acc; themeChanged(); return; }
    const vw = t.closest('[data-view]'); if (vw) { ui.view = vw.dataset.view; save(); $$('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b === vw))); const bl = $('#bitList'); if (bl) { bl.outerHTML = bitList(route.cat); lazy(view); } return; }
    const cp = t.closest('[data-copy]'); if (cp) { copyBit(byId(cp.dataset.copy)); return; }
    const pk = t.closest('[data-peek]'); if (pk) { const row = pk.closest('.lrow'), open = row.querySelector('.lcode');
      if (open) { open.remove(); pk.textContent = 'Show YAML'; pk.setAttribute('aria-expanded', 'false'); }
      else { const c = byId(pk.dataset.peek); row.insertAdjacentHTML('beforeend', '<div class="code lcode" data-ycode="' + c.id + '"><pre>' + hl(yamlOf(c)) + '</pre></div>'); pk.textContent = 'Hide YAML'; pk.setAttribute('aria-expanded', 'true'); }
      return; }
    const go = t.closest('[data-go]'); if (go) { location.hash = go.dataset.go; return; }
    const pre = t.closest('[data-preset]'); if (pre && route.bit) { const c = route.bit; props[c.id] = Object.assign({}, c.presets[+pre.dataset.preset].values); save(); if (route.kind === 'studio') { syncCtls(c); refresh(c); } else { refresh(c, true); } return; }
    const bgb = t.closest('[data-bg]'); if (bgb) { ui.studio = bgb.dataset.bg; save(); render(); return; }
    const so = t.closest('[data-studio]'); if (so) { ui.studio = so.dataset.studio; save(); return; }
    if (t.closest('#copyBit') || t.closest('#copyBit2') || t.closest('#sCopy')) { copyBit(route.bit); return; }
    if (t.closest('#copyFx')) { copy(ZB.formulas(T()), 'Theme formula copied. Paste it into App › Formulas.'); return; }
    if (t.closest('#replay')) { replay($('#stage')); return; }
    if (t.closest('#sReplay')) { replay($('#sstage')); return; }
    if (t.closest('#tone')) { const c = route.bit; ui.tone[c.id] = toneOf(c) === 'dark' ? 'light' : 'dark'; save(); renderPane(c); return; }
    if (t.closest('#resetBit')) { const c = route.bit; delete props[c.id]; save(); if (route.kind === 'studio') { syncCtls(c); refresh(c); } else refresh(c, true); toast('Reset to defaults.'); return; }
    if (t.closest('#shuffle')) { const c = route.bit, all = LIST.filter(isBg).flatMap((b) => b.presets.map((x) => x.values)).filter((v) => v.c1), pick = all[Math.floor(Math.random() * all.length)];
      props[c.id] = Object.assign({}, props[c.id] || {}, { c1: pick.c1 || c.defaults.c1, c2: pick.c2 || c.defaults.c2, bg: pick.bg || c.defaults.bg }, c.defaults.c3 ? { c3: pick.c3 || c.defaults.c3 } : {}); save(); syncCtls(c); refresh(c); return; }
    if (t.closest('#full')) { const s = $('#sstage'); try { (s.requestFullscreen || s.webkitRequestFullscreen).call(s); } catch (er) { toast('Full screen is not available here.'); } return; }
  });
  view.addEventListener('keyup', (e) => { if (e.target.id === 'sfx') { st.sfx = e.target.value.replace(/[^\w]/g, ''); save(); const c = route.bit; const pre = $('#pane pre'); if (pre) pre.innerHTML = hl(yamlOf(c)); } });

  /* ---------- mobile sidebar ---------- */
  const menuBtn = $('#menuBtn'), scrim = $('#scrim');
  function closeSide() { const s = $('#side'); if (s) s.classList.remove('open'); scrim.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', () => { let s = $('#side'); if (!s) { location.hash = 'bits'; return; } const o = !s.classList.contains('open'); s.classList.toggle('open', o); scrim.hidden = !o; menuBtn.setAttribute('aria-expanded', String(o)); });
  scrim.addEventListener('click', closeSide);

  /* ---------- search palette ---------- */
  const pal = $('#pal'), palIn = $('#palIn'), palRes = $('#palRes');
  const ITEMS = [{ id: 'studio', name: 'Background Studio', cat: 'Tool' }, { id: 'install', name: 'Installation', cat: 'Guide' }, { id: 'bits', name: 'All bits', cat: 'Page' }].concat(ordered.map((c) => ({ id: c.id, name: c.name, cat: c.cat, isNew: c.isNew, desc: c.desc })))
    .concat(LIST.filter(isBg).flatMap((c) => c.presets.map((p, i) => ({ id: c.id, name: p.name, cat: c.name + ' preset', preset: i }))));
  let sel = 0, hits = [];
  function palRender() {
    const q = palIn.value.trim().toLowerCase();
    hits = ITEMS.filter((it) => !q || (it.name + ' ' + it.cat + ' ' + (it.desc || '')).toLowerCase().includes(q)).slice(0, 40); sel = Math.min(sel, Math.max(0, hits.length - 1));
    palRes.innerHTML = hits.length ? hits.map((it, i) => '<a href="#' + it.id + '" role="option" data-i="' + i + '" aria-selected="' + (i === sel) + '">' + esc(it.name) + (it.isNew ? '<span class="tag">New</span>' : '') + '<small>' + esc(it.cat) + '</small></a>').join('') : '<div class="none">No bits match that.</div>';
  }
  function palOpen() { pal.hidden = false; palIn.value = ''; sel = 0; palRender(); palIn.focus(); }
  function palClose() { pal.hidden = true; }
  function palGo(it) { palClose(); if (it.preset !== undefined) { const c = byId(it.id); props[c.id] = Object.assign({}, c.presets[it.preset].values); ui.studio = c.id; save(); if (location.hash === '#studio') render(); else location.hash = 'studio'; } else if (location.hash === '#' + it.id) render(); else location.hash = it.id; }
  $('#searchBtn').addEventListener('click', palOpen);
  pal.addEventListener('click', (e) => { if (e.target === pal) palClose(); const a = e.target.closest('[data-i]'); if (a) { e.preventDefault(); palGo(hits[+a.dataset.i]); } });
  palIn.addEventListener('input', () => { sel = 0; palRender(); });
  palIn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { sel = Math.min(hits.length - 1, sel + 1); palRender(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); palRender(); e.preventDefault(); }
    else if (e.key === 'Enter' && hits[sel]) { palGo(hits[sel]); e.preventDefault(); }
    const a = $('[aria-selected=true]', palRes); if (a) a.scrollIntoView({ block: 'nearest' });
  });
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); pal.hidden ? palOpen() : palClose(); return; }
    if (e.key === 'Escape') { if (!thPop.hidden) { thOpen(false); thBtn.focus(); } if (!pal.hidden) palClose(); closeSide(); return; }
    const typing = /input|textarea|select/i.test(document.activeElement.tagName);
    if (e.key === '/' && !typing && pal.hidden) { e.preventDefault(); palOpen(); return; }
    if (route.kind === 'bit' && !typing && pal.hidden) { const i = ordered.indexOf(route.bit); if (e.key === 'ArrowRight') location.hash = ordered[(i + 1) % ordered.length].id; if (e.key === 'ArrowLeft') location.hash = ordered[(i - 1 + ordered.length) % ordered.length].id; }
  });

  syncTheme();
  render();
}
