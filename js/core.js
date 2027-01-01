/* D2027: Dimension 20 & Dropout puzzle shell shared by all eight games. Zero build step, offline-first PWA. */
(function () {
  'use strict';
  const D20 = window.D20 = { games: [], byId: {} };
  const $ = (s, r) => (r || document).querySelector(s);

  // ---------- Small DOM helper ----------
  function el(sel, props) {
    const parts = sel.split('.'), n = document.createElement(parts[0] || 'div');
    if (parts.length > 1) n.className = parts.slice(1).join(' ');
    if (n.tagName === 'BUTTON') n.type = 'button';
    for (const k in props || {}) {
      const v = props[k]; if (v == null || v === false) continue;
      if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else if (k === 'style') n.style.cssText = v;
      else if (k === 'cls') { if (v) v.split(' ').filter(Boolean).forEach(c => n.classList.add(c)); }
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (let i = 2; i < arguments.length; i++) {
      const c = arguments[i]; if (c == null || c === false) continue;
      (Array.isArray(c) ? c : [c]).forEach(x => { if (x != null && x !== false) n.append(x); });
    }
    return n;
  }
  const iconBtn = (icon, label, fn, cls) => el('button.icon-btn', { 'aria-label': label, title: label, html: icon, onclick: fn, cls: cls });
  D20.typo = t => String(t).replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(“])'(?=[^']*[^\s']'(?:[\s.,!?)]|$))/g, '$1‘').replace(/'/g, '’');
  D20.el = el; D20.$ = $; D20.iconBtn = iconBtn;

  // ---------- Canonical 25-season lookup ----------
  D20.seasonMeta = id => (window.D20_DATA && D20_DATA.seasons || []).find(s => s.id === id) || { id, name: id, short: id, group: 'Side Quests', hint: '', icon: '🎲' };

  // ---------- Storage: isolated d20: prefix ----------
  const mem = {}; let full = false;
  const STORAGE_OK = (() => { try { localStorage.setItem('d20:probe', '1'); localStorage.removeItem('d20:probe'); return true; } catch (_) { return false; } })();
  const store = D20.store = {
    get(k, d) { try { const r = STORAGE_OK ? localStorage.getItem('d20:' + k) : mem[k]; return r == null ? d : JSON.parse(r); } catch (_) { return d; } },
    set(k, v) { const s = JSON.stringify(v); mem[k] = s; if (STORAGE_OK) try { localStorage.setItem('d20:' + k, s); } catch (_) { if (!full) { full = true; D20.toast('This browser’s storage is full, so progress has stopped saving', 5000); } } },
    del(k) { delete mem[k]; if (STORAGE_OK) try { localStorage.removeItem('d20:' + k); } catch (_) {} }
  };
  const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
  function gameSave(id) {
    const s = store.get('g:' + id, {}), o = isObj(s) ? s : {};
    ['done', 'state', 't', 'stats'].forEach(k => { if (!isObj(o[k])) o[k] = {}; });
    return o;
  }
  function putSave(id, fn) { const s = gameSave(id); fn(s); store.set('g:' + id, s); return s; }
  D20.gameSave = gameSave; D20.putSave = putSave;

  // ---------- Settings ----------
  const DEFAULTS = { look: 'auto', vibe: 'dome', timers: false, sparkles: true, contrast: false, seen: {} };
  const settings = D20.settings = Object.assign({}, DEFAULTS, isObj(store.get('settings', {})) ? store.get('settings', {}) : {});
  if (!isObj(settings.seen)) settings.seen = {};
  const vibe = () => settings.vibe === 'dropout' ? 'dropout' : 'dome';
  D20.vibe = vibe;
  function saveSettings() { store.set('settings', settings); applySettings(); }
  const darkQuery = matchMedia('(prefers-color-scheme: dark)');
  function applySettings() {
    const dark = settings.look === 'dark' || (settings.look === 'auto' && darkQuery.matches), r = document.documentElement;
    r.dataset.theme = dark ? 'dark' : 'light';
    r.dataset.vibe = vibe();
    r.dataset.contrast = settings.contrast ? 'high' : 'normal';
    dress();
    if (current && current.game && current.game.onTheme) current.game.onTheme();
    if (current && current.timer) current.timer.sync();
  }
  if (darkQuery.addEventListener) darkQuery.addEventListener('change', applySettings);

  // ---------- Per-game colour & print ----------
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v * k + y[i] * (1 - k)).toString(16).padStart(2, '0')).join(''); };
  const printed = {};
  function print(def) {
    const m = def.print[vibe() === 'dropout' ? 1 : 0];
    return printed[m] || (printed[m] = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="66" height="52" viewBox="0 0 66 52"><g transform="translate(5 2) rotate(-12 11 11) scale(.34)">' + D20I.raw[m] + '</g><g transform="translate(38 28) rotate(12 11 11) scale(.34)">' + D20I.raw[m] + '</g></svg>') + '")');
  }
  const LOOK = {
    light: { dome: '#f5f3fa', dropout: '#fdfaf0', wash: '#eae4f7', key: '#e1dbf0', k: [.05, .1, .15] },
    dark:  { dome: '#100c1e', dropout: '#151208', wash: '#231b3f', key: '#342a56', k: [.13, .17, .22] }
  };
  function dress() {
    const r = document.documentElement, b = document.body.style, def = current && current.def, L = LOOK[r.dataset.theme || 'light'];
    ['--accent', '--on-accent', '--print', '--paper', '--wash', '--key'].forEach(k => b.removeProperty(k));
    if (def) {
      const v = { accent: def.color, 'on-accent': '#fff', print: print(def), paper: mix(def.color, L[vibe()], L.k[0]), wash: mix(def.color, L.wash, L.k[1]), key: mix(def.color, L.key, L.k[2]) };
      for (const k in v) b.setProperty('--' + k, v[k]);
    }
    if (def && current.page) {
      const lv = levelsOf(def).find(l => l.id === current.level.id) || current.level;
      current.page.querySelector('.bar h1').textContent = def.name;
      current.page.querySelector('.level-btn span').textContent = lvName(def, lv);
      document.title = def.name + ' · D2027';
    }
    const m = $('meta[name=theme-color]');
    if (m) m.content = def ? def.color : getComputedStyle(r).getPropertyValue('--paper').trim();
  }
  const lvName = (def, l) => l.name || l.label || def.unit + ' ' + l.n;
  const STAR = n => '<span class="stars" role="img" aria-label="' + n + (n === 1 ? ' star' : ' stars') + ' of 3">' + [0, 1, 2].map(i => '<svg viewBox="0 0 64 64" aria-hidden="true"' + (i < n ? ' class="on"' : '') + '>' + D20I.raw.star + '</svg>').join('') + '</span>';
  D20.stars = STAR;
  D20.reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) { return false; } };

  // ---------- Toast ----------
  let toastT;
  D20.toast = (msg, ms) => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms || 1700); };

  // ---------- Sheets (modals) ----------
  const stack = [];
  D20.sheet = function (title, body, opts) {
    opts = opts || {};
    const back = document.activeElement;
    const card = el('div.sheet-card', { role: 'dialog', 'aria-modal': 'true', 'aria-label': title, tabindex: '-1', cls: opts.cls });
    const wrap = el('div.sheet', {}, el('div.sheet-shade', { onclick: () => api.close() }), card);
    const api = {
      el: card, enter: opts.enter,
      close() {
        const i = stack.indexOf(api); if (i < 0) return;
        stack.splice(i, 1); wrap.classList.remove('on');
        setTimeout(() => wrap.remove(), D20.reduced() ? 0 : 200);
        if (opts.onclose) opts.onclose();
        if (back && back.isConnected) back.focus({ preventScroll: true });
        if (current && current.timer) current.timer.sync();
      }
    };
    card.append(el('div.sheet-head', {}, el('h2', { text: title }), iconBtn(D20I.close, 'Close', () => api.close())));
    card.append(el('div.sheet-body', {}, body));
    document.body.append(wrap); stack.push(api);
    requestAnimationFrame(() => { if (stack.includes(api)) wrap.classList.add('on'); });
    card.focus({ preventScroll: true });
    if (current && current.timer) current.timer.sync();
    return api;
  };
  D20.closeSheets = () => { while (stack.length) stack[stack.length - 1].close(); };
  D20.confirm = (title, text, yes, fn) => {
    const s = D20.sheet(title, [el('p', { text }), el('div.row-btns', {}, el('button.btn.ghost', { text: 'Never mind', onclick: () => s.close() }), el('button.btn', { text: yes, onclick: () => { s.close(); fn(); } }))]);
  };

  // ---------- Optional timer ----------
  function makeTimer(id, lv, out) {
    let secs = Math.max(0, Math.floor(+gameSave(id).t[lv] || 0)), h = null, stopped = false;
    const fmt = D20.fmt;
    const show = () => { out.hidden = !settings.timers; out.textContent = fmt(secs); };
    const tick = () => { secs++; if (secs % 5 === 0) persist(); show(); };
    const persist = () => putSave(id, s => { s.t[lv] = secs; });
    const api = {
      sync() { const run = !stopped && !document.hidden && !stack.length; if (run && !h) h = setInterval(tick, 1000); if (!run && h) { clearInterval(h); h = null; persist(); } show(); },
      stop() { stopped = true; api.sync(); },
      get secs() { return secs; },
      reset() { secs = 0; stopped = false; persist(); api.sync(); }
    };
    api.sync(); return api;
  }
  D20.syncTimer = () => { if (current && current.timer) current.timer.sync(); };
  D20.fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  document.addEventListener('visibilitychange', () => { if (current && current.timer) current.timer.sync(); });

  // ---------- Sharing ----------
  D20.share = async function (text) {
    const url = location.href; const full = text + (/^https?:/.test(url) ? '\n' + url : '');
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ text: full }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(full); D20.toast('Copied to clipboard'); return; } catch (_) {}
    const ta = el('textarea', { readonly: true, style: 'position:fixed;left:-999px' }); ta.value = full; document.body.append(ta); ta.select();
    let copied = false; try { copied = document.execCommand('copy'); } catch (_) {}
    ta.remove(); D20.toast(copied ? 'Copied to clipboard' : 'Couldn’t copy that');
  };

  // ---------- Celebration burst ----------
  D20.burst = function () {
    if (D20.reduced()) return;
    const own = current && current.def.print[vibe() === 'dropout' ? 1 : 0];
    const set = vibe() === 'dropout'
      ? ['buzzer', 'bus', 'star', 'd20', 'crown', 'flame']
      : ['d20', 'owl', 'crown', 'rocket', 'wand', 'star'];
    if (own) set.push(own, own);
    const layer = el('div.burst', { 'aria-hidden': 'true' }); document.body.append(layer);
    for (let i = 0; i < 26; i++) {
      const p = el('i', { html: D20I.motif(set[i % set.length]) });
      const a = Math.random() * 2 - 1;
      p.style.cssText = 'left:' + (50 + a * 46) + '%;--x:' + (a * 60 + (Math.random() * 40 - 20)) + 'px;--r:' + (Math.random() * 720 - 360) + 'deg;--s:' + (22 + Math.random() * 22) + 'px;animation-delay:' + Math.random() * .5 + 's;animation-duration:' + (1.8 + Math.random()) + 's';
      layer.append(p);
    }
    setTimeout(() => layer.remove(), 3600);
  };

  // ---------- On-screen keyboard ----------
  D20.keyboard = function (onKey, opts) {
    opts = opts || {}; const map = {}, rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
    const node = el('div.kb', { role: 'group', 'aria-label': 'Keyboard' },
      rows.map((r, i) => el('div.kb-row', {},
        i === 2 && opts.enter !== false ? key('ENTER', opts.enter || 'Enter', 'wide') : null,
        [...r].map(c => key(c, c)),
        i === 2 ? key('BACK', '', 'wide', D20I.del, 'Delete') : null)));
    function key(k, label, cls, icon, aria) {
      const b = el('button.key', { cls, 'aria-label': aria || null, 'data-k': k, html: icon || null, text: icon ? null : label });
      b.addEventListener('click', () => { onKey(k); b.blur(); });
      map[k] = b; return b;
    }
    return { el: node, key: k => map[k], mark(k, state) { const b = map[k]; if (b) b.dataset.s = state || ''; } };
  };

  // ---------- Lazy-load puzzle data scripts (works on GitHub Pages AND file://) ----------
  const loaded = {};
  function load(src) {
    return loaded[src] || (loaded[src] = new Promise((ok, no) => {
      const s = el('script', { src });
      s.onload = ok;
      s.onerror = () => { delete loaded[src]; s.remove(); no(new Error(src)); };
      document.head.append(s);
    }));
  }

  // ---------- Registering and running games ----------
  D20.register = def => { D20.games.push(def); D20.byId[def.id] = def; };
  let current = null, routeToken = 0;
  const main = () => $('#app');
  function unmount() {
    D20.closeSheets();
    document.querySelectorAll('.burst').forEach(b => b.remove());
    if (current) { if (current.timer) current.timer.stop(); if (current.game && current.game.destroy) current.game.destroy(); }
    current = null; dress();
  }
  const levelsOf = def => def.levels();
  function nextLevel(def, after) {
    if (def.next) return def.next(after);
    const L = levelsOf(def), s = gameSave(def.id);
    const from = after ? L.findIndex(l => l.id === after) + 1 : 0;
    for (let i = 0; i < L.length; i++) { const l = L[(from + i) % L.length]; if (!s.done[l.id] && l.id !== after) return l; }
    return L[from % L.length] || L[0];
  }
  function pickLevel(def, want) {
    const L = levelsOf(def), s = gameSave(def.id), find = id => L.find(l => l.id === id);
    const last = !s.done[s.last] && find(s.last);
    return (want && find(want)) || (last && !(def.skip && def.skip(last, s)) && last) || nextLevel(def, s.last);
  }

  async function openGame(def, want) {
    const token = ++routeToken;
    if (document.body.dataset.view === 'hub') hubY = scrollY;
    unmount();
    main().innerHTML = ''; document.title = def.name + ' · D2027'; document.body.dataset.view = 'game'; stopSparkles();
    try { await Promise.all((def.files || []).map(load)); } catch (e) {
      if (token !== routeToken) return;
      main().append(el('div.oops', {}, el('h1', { text: 'Natural 1 on loading' }), el('p', { text: 'The puzzles for ' + def.name + ' wouldn’t load. Check your connection and try again.' }), el('button.btn', { text: 'Roll again', onclick: () => route() }), el('a.btn.ghost', { href: '#/', text: 'All games' })));
      return;
    }
    if (token !== routeToken) return;
    const level = pickLevel(def, want), sv = putSave(def.id, s => { s.last = level.id; });
    name('#/' + def.id + '/' + level.id);
    const page = el('div.game', { 'data-game': def.id });
    const time = el('span.timer', { hidden: true, 'aria-label': 'Time' }), tools = el('div.tools'), body = el('div.body');
    const levelBtn = el('button.level-btn', { onclick: () => openLevels(def, level) }, el('span', { text: lvName(def, level) }), el('i', { html: D20I.down }));
    page.append(
      el('header.bar', {}, el('a.icon-btn', { href: '#/', 'aria-label': 'All games', html: D20I.back }), el('h1', { text: def.name }), iconBtn(D20I.help, 'How to play', () => showHelp(def)), iconBtn(D20I.gear, 'Settings', () => showSettings())),
      el('div.subbar', {}, levelBtn, time, tools),
      body);
    main().append(page);
    const me = current = { def, level, page, game: null, timer: null }; dress();
    if (def.timed) me.timer = makeTimer(def.id, level.id, time);
    let bar = null;
    const allDone = () => { const d = gameSave(def.id).done; return levelsOf(def).every(l => d[l.id]); };
    const nextText = r => allDone() ? 'Pick another' : r.next || 'Next season';
    const ctx = {
      def, level, root: body, page, saved: sv.state[level.id] || null, done: sv.done[level.id] || null, toast: D20.toast, levelBtn,
      save(state) { putSave(def.id, s => { if (state == null) delete s.state[level.id]; else s.state[level.id] = state; }); },
      stats(fn) { return putSave(def.id, s => fn(s.stats)).stats; },
      tools(list) { tools.innerHTML = ''; list.filter(Boolean).forEach(t => { const b = iconBtn(t.icon, t.label, t.fn, 'tool'); if (t.pressed !== undefined) b.setAttribute('aria-pressed', t.pressed); tools.append(b); t.el = b; }); return list; },
      restart() { if (me.timer) me.timer.reset(); putSave(def.id, s => { delete s.state[level.id]; delete s.t[level.id]; }); openGame(def, level.id); },
      next() { if (allDone()) return openLevels(def, level); go(def.id, nextLevel(def, level.id).id); },
      credit(record) { putSave(def.id, s => { s.done[level.id] = Object.assign({ at: Date.now() }, s.done[level.id], record || {}); }); },
      finish(r) {
        if (me.timer) me.timer.stop();
        const secs = me.timer && settings.timers ? me.timer.secs : null; let note = '';
        if (r.won !== false) putSave(def.id, s => {
          const p = s.done[level.id] || {}, rec = Object.assign({}, p, r.record || {});
          if (secs && r.helped) note = 'with help, so it doesn’t count as a best';
          else if (secs) { note = p.t ? (secs < p.t ? 'New best time' : 'Best ' + D20.fmt(p.t)) : ''; rec.t = p.t ? Math.min(p.t, secs) : secs; }
          rec.at = rec.at || Date.now(); s.done[level.id] = rec;
        });
        let auto = 0;
        const show = () => {
          clearTimeout(auto);
          const sheet = D20.sheet(r.title, [
            r.stars ? el('div.star-line', { html: STAR(r.stars) }) : null,
            r.won !== false && allDone() ? el('p.time-line', { text: 'Natural 20! All ' + levelsOf(def).length + ' ' + (def.plural || 'seasons') + ' finished.' }) : null,
            r.body || null,
            secs ? el('p.time-line', { text: 'Time ' + D20.fmt(secs) + (note ? ' · ' + note : '') }) : null,
            el('div.row-btns', {},
              r.retry ? el('button.btn.ghost', { text: r.retry, onclick: () => { sheet.close(); ctx.restart(); } }) : null,
              r.share ? el('button.btn.ghost', { onclick: () => D20.share(typeof r.share === 'function' ? r.share(secs) : r.share), text: 'Share' }) : null,
              el('button.btn', { text: nextText(r), onclick: () => { sheet.close(); (r.onnext || ctx.next)(); } })),
            el('a.quiet', { href: '#/', text: 'All eight games', onclick: () => sheet.close() })
          ], { cls: 'result' });
          sheet.el.prepend(el('div.wrap', { cls: r.won === false ? 'lost' : '', 'aria-hidden': 'true', html: '<i>' + D20I.motif(def.print[vibe() === 'dropout' ? 1 : 0]) + '</i>' }));
        };
        ctx.doneBar(show, r);
        if (r.won !== false) D20.burst();
        auto = setTimeout(() => { if (current === me) show(); }, D20.reduced() ? 100 : r.delay == null ? 700 : r.delay);
      },
      doneBar(show, r) {
        if (me.timer) me.timer.stop();
        if (bar) bar.remove();
        r = r || {};
        bar = el('div.done-bar', {},
          show ? el('button.btn.ghost', { text: 'Result', onclick: show }) : el('button.btn.ghost', { text: 'Play again', onclick: () => ctx.restart() }),
          el('button.btn', { text: nextText(r), onclick: () => (r.onnext || ctx.next)() }));
        body.append(bar); page.classList.add('is-done');
      }
    };
    try { me.game = def.mount(ctx) || {}; } catch (e) {
      if (!ctx.saved) throw e;
      ctx.save(null); ctx.saved = null; body.innerHTML = tools.innerHTML = ''; body.className = 'body'; page.classList.remove('is-done'); bar = null; me.game = def.mount(ctx) || {};
    }
    if (!settings.seen[def.id]) { settings.seen[def.id] = 1; saveSettings(); showHelp(def, true); }
  }

  // ---------- Grouped 25-season picker ----------
  function openLevels(def, level) {
    if (def.openLevels) return def.openLevels(level);
    const L = levelsOf(def), s = gameSave(def.id), groups = [];
    L.forEach(l => {
      const m = D20.seasonMeta(l.seasonId || l.id);
      const grp = l.group || m.group || '';
      let g = groups.find(x => x.n === grp);
      if (!g) groups.push(g = { n: grp, l: [] });
      g.l.push({ l, m });
    });
    const doneN = L.filter(l => s.done[l.id]).length;
    const sheet = D20.sheet('Choose a season', [el('p.muted', { text: doneN + ' of ' + L.length + ' seasons finished' })].concat(
      groups.map(g => el('section', {},
        g.n ? el('h3', { text: g.n }) : null,
        el('div.level-list', {}, g.l.map(({ l, m }) => {
          const d = s.done[l.id], n = d && def.stars ? def.stars(d, l) : 0, st = d ? 'done' : s.state[l.id] ? 'going' : '';
          return el('button.lv', {
            cls: st + (l.id === level.id ? ' here' : ''),
            'aria-label': lvName(def, l) + (d ? ', finished' + (n ? ', ' + n + (n === 1 ? ' star' : ' stars') : '') : st ? ', in progress' : ''),
            onclick: () => { sheet.close(); go(def.id, l.id); }
          },
          el('span.lv-left', {},
            el('span.em', { text: l.icon || m.icon || '🎲', 'aria-hidden': 'true' }),
            el('span', {}, el('b', { text: l.name || m.name }), (l.sub || m.hint) ? el('small', { text: l.sub || m.hint }) : null)),
          n ? el('em', { html: STAR(n) }) : d ? el('i', { html: D20I.tick }) : null);
        }))))));
    const here = $('.lv.here', sheet.el); if (here) here.scrollIntoView({ block: 'center' });
  }

  // ---------- Help & Settings ----------
  function showHelp(def, first) {
    const s = D20.sheet('How to play', [
      el('p.kicker', { text: def.name + ' · ' + def.nyt }),
      el('div.prose', { html: def.help }),
      el('div.row-btns', {}, el('button.btn', { text: first ? 'Roll for initiative' : 'Got it', onclick: () => s.close() }))
    ], { enter: () => s.close() });
  }
  D20.showHelp = showHelp;

  function choice(label, note, key, opts) {
    const row = el('div.seg', { role: 'group', 'aria-label': label }, opts.map(o => el('button', {
      text: o[1], 'aria-pressed': String((key === 'vibe' ? vibe() : settings[key]) === o[0]),
      onclick: e => {
        settings[key] = o[0];
        [...row.children].forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
        saveSettings();
        if (document.body.dataset.view === 'hub') hub(true);
      }
    })));
    return el('div.setting', {}, el('div', {}, el('b', { text: label }), note ? el('small', { text: note }) : null), row);
  }
  function showSettings() {
    D20.sheet('Settings', [
      choice('Timers', 'For The Mini and The Dome crosswords. Off means no clock and no best times.', 'timers', [[false, 'Off'], [true, 'On']]),
      choice('Studio vibe', 'The Dome’s neon tabletop or Dropout Yellow’s Game Changer stage.', 'vibe', [['dome', 'The Dome'], ['dropout', 'Dropout']]),
      choice('Look', null, 'look', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]),
      choice('Dome sparkles', 'Ambient floating light motes on the front page.', 'sparkles', [[false, 'Off'], [true, 'On']]),
      choice('High contrast', 'Orange and blue instead of green and gold in Roll for Word.', 'contrast', [[false, 'Off'], [true, 'On']]),
      el('p.muted', { text: STORAGE_OK ? 'Progress is saved locally in this browser on this device. Add D2027 to your home screen to play offline.' : 'This browser is refusing to save anything, so progress will be lost when the page closes.' }),
      el('button.btn.ghost.danger', { text: 'Erase all progress', onclick: () => D20.confirm('Erase everything?', 'Every finished season and board in progress will be cleared. This can’t be undone.', 'Erase it', () => { unmount(); D20.games.forEach(g => store.del('g:' + g.id)); store.del('lastGame'); hubY = 0; if (location.hash === '#/' || !location.hash) hub(); else location.hash = '#/'; D20.toast('Fresh character sheet'); }) })
    ]);
  }

  // ---------- Front page ----------
  const totalOf = def => typeof def.total === 'function' ? def.total() : def.total;
  const doneOf = def => def.doneCount ? def.doneCount(gameSave(def.id)) : Object.keys(gameSave(def.id).done).length;
  const QUIPS = [
    '“I’ve been here the whole time!”',
    '“Hoot! Growl!”',
    '“The ball is rolling UP!”',
    '“Speak not of the Night Yorb.”',
    '“In-credible.” — Brennan Lee Mulligan',
    '“Eat trash, beat trash!”',
    '“Are you my dad?”',
    '“Time Quangle active.”'
  ];
  function datelineQuip() {
    const idx = Math.floor(Date.now() / 864e5) % QUIPS.length;
    return QUIPS[idx];
  }

  // 8 glowing runes/facets around the giant D20 — one per game!
  const RUNES = [[200, 22], [244, 40], [262, 84], [244, 128], [200, 146], [156, 128], [138, 84], [156, 40]];
  function scene() {
    const isDrop = vibe() === 'dropout';
    const played = D20.games.map(g => doneOf(g) > 0), litCount = played.filter(Boolean).length, all = played.length === 8 && played.every(Boolean);
    const domeBg = '<defs><radialGradient id="dg" cx="50%" cy="45%" r="60%"><stop offset="0%" stop-color="#4c1d95" stop-opacity=".9"/><stop offset="100%" stop-color="#0b0618" stop-opacity="1"/></radialGradient><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity=".28"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs>'
      + '<rect x="-400" y="0" width="1200" height="170" fill="url(#dg)"/>'
      + '<path d="M200 10 380 165H20z" fill="url(#beam)"/>'
      + '<g stroke="#6d28d9" stroke-width="1.2" opacity=".4" fill="none"><path d="M-20 165 60 20 200 2 340 20 420 165"/><path d="M40 165 110 42 200 22 290 42 360 165"/><path d="M60 20 200 165 340 20"/><path d="M-20 90h440"/></g>'
      + '<circle cx="80" cy="48" r="2.2" fill="#facc15" opacity=".8"/><circle cx="322" cy="42" r="2.5" fill="#38bdf8" opacity=".8"/><circle cx="352" cy="110" r="2" fill="#ec4899" opacity=".75"/><circle cx="48" cy="114" r="2" fill="#a78bfa" opacity=".75"/>';
    const dropBg = '<defs><radialGradient id="yg" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#4a3a08"/><stop offset="100%" stop-color="#141005"/></radialGradient></defs>'
      + '<rect x="-400" y="0" width="1200" height="170" fill="url(#yg)"/>'
      + '<g opacity=".18" fill="#fee123"><polygon points="200,82 -260,-30 -180,-30"/><polygon points="200,82 -80,-30 0,-30"/><polygon points="200,82 100,-30 160,-30"/><polygon points="200,82 240,-30 300,-30"/><polygon points="200,82 400,-30 480,-30"/><polygon points="200,82 580,-30 660,-30"/></g>'
      + '<path d="M-400 144h1200v24H-400z" fill="#fee123" opacity=".14"/>'
      + '<g transform="translate(68 118)"><rect x="-18" y="0" width="36" height="40" rx="4" fill="#2b2310" stroke="#fee123" stroke-width="2"/><ellipse cx="0" cy="0" rx="12" ry="5" fill="#ef4444"/></g>'
      + '<g transform="translate(332 118)"><rect x="-18" y="0" width="36" height="40" rx="4" fill="#2b2310" stroke="#fee123" stroke-width="2"/><ellipse cx="0" cy="0" rx="12" ry="5" fill="#38bdf8"/></g>';

    // Giant central D20 die
    const die = '<g transform="translate(200 84)">'
      + '<polygon points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27" fill="' + (isDrop ? '#2d2308' : '#2e1065') + '" stroke="' + (all ? '#fee123' : isDrop ? '#fee123' : '#c084fc') + '" stroke-width="3"/>'
      + '<polygon points="0,-38 34,20 -34,20" fill="' + (all ? '#ca8a04' : isDrop ? '#b45309' : '#6d28d9') + '" stroke="#fde047" stroke-width="2"/>'
      + '<path d="M0-54v16M47-27l-13 47M-47-27l13 47M0 54l34-34M0 54-34 20M47-27 0-38-47-27" fill="none" stroke="#fde047" stroke-width="1.3" opacity=".75"/>'
      + '<text x="0" y="12" text-anchor="middle" font-family="Zilla Slab,Georgia,serif" font-weight="700" font-size="26" fill="' + (all ? '#fffbeb' : '#fff') + '">20</text>'
      + '</g>';

    const runes = RUNES.map((p, i) => {
      const g = D20.games[i], on = played[i];
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (on ? '7.5' : '5.5') + '" fill="' + (on && g ? g.color : 'var(--die-off)') + '" stroke="' + (on ? '#fef08a' : '#8b5cf6') + '" stroke-opacity="' + (on ? '1' : '.45') + '" stroke-width="' + (on ? '2' : '1.2') + '"/>';
    }).join('');

    const badge = all ? '<text x="200" y="160" text-anchor="middle" font-family="Zilla Slab,Georgia,serif" font-weight="700" font-size="12.5" fill="#fee123" letter-spacing="2">★ NATURAL 20! ★</text>' : '';
    return '<svg viewBox="0 0 400 165" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + (all ? 'A glowing D20 with all 8 game runes lit' : 'A giant D20 inside the Dome with ' + litCount + ' of 8 game runes lit') + '">' + (isDrop ? dropBg : domeBg) + die + runes + badge + '</svg>';
  }

  function vibeSwitch() {
    return el('div.seg.vibe', { role: 'group', 'aria-label': 'Studio theme' }, [['dome', 'The Dome'], ['dropout', 'Dropout']].map(o => el('button', {
      text: o[1], 'aria-pressed': String(vibe() === o[0]),
      onclick: () => {
        settings.vibe = o[0]; saveSettings(); hub(true);
        const b = main().querySelector('.vibe [aria-pressed=true]'); if (b) b.focus({ preventScroll: true });
      }
    })));
  }

  let hubY = 0;
  function hub(quiet) {
    if (!quiet) { ++routeToken; unmount(); }
    document.title = 'D2027 · Dimension 20 Puzzle Games'; document.body.dataset.view = 'hub';
    const y = quiet ? scrollY : hubY;
    const done = D20.games.reduce((n, g) => n + doneOf(g), 0);
    const total = D20.games.reduce((n, g) => n + totalOf(g), 0);
    const last = store.get('lastGame', null), lastDef = last && D20.byId[last];
    const lit = D20.games.filter(g => doneOf(g) > 0).length;
    const date = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    main().innerHTML = '';
    main().append(el('div.hub', {},
      el('header.mast', {},
        el('div.ears', {}, el('span', { text: '25 seasons · 8 games · 0 nat 1s promised' }), iconBtn(D20I.gear, 'Settings', showSettings)),
        el('h1', { text: 'Dimension 2027' }),
        el('div.dateline', {}, el('span', { text: date }), el('b', { text: datelineQuip() }))),
      el('div.scene', {}, el('div.view', { html: scene() }), vibeSwitch()),
      el('div.lede', {},
        el('div', {},
          el('h2', { text: 'Eight games across the Dome' }),
          el('p', { text: lit === 8 ? 'Natural 20! Every rune is lit — ' + done + ' of ' + total + ' puzzles solved.' : lit ? 'Finish one puzzle in each game to light all eight D20 runes: ' + lit + ' of 8 lit, ' + done + ' of ' + total + ' solved.' : total + ' Dimension 20 & Dropout puzzles across all 25 season worlds.' })),
        el('div.row-btns', {},
          lastDef ? el('a.btn', { href: '#/' + lastDef.id, text: 'Back to ' + lastDef.name }) : null,
          el('button.btn.ghost', { onclick: surprise, text: 'Roll a random game' }))),
      el('nav.shelf', { 'aria-label': 'Games' }, D20.games.map(g => {
        const n = doneOf(g), t = totalOf(g);
        return el('a.card', {
          href: '#/' + g.id, style: '--accent:' + g.color + ';--print:' + print(g),
          'aria-label': g.name + ', ' + g.tag + ', ' + n + ' of ' + t + ' finished'
        },
        el('div.art', { html: D20I.game(g.id) }, el('span.day', {}, el('b', { text: String(g.day) }))),
        el('div.txt', {},
          el('h3', { text: g.name }),
          el('p', { text: g.tag }),
          el('div.prog', {}, el('i', { style: 'width:' + (t ? Math.min(100, Math.round(n / t * 100)) : 0) + '%' })),
          el('small', { text: n ? n + ' of ' + t + ' solved' : t + ' to play' })));
      })),
      el('footer.foot', { text: 'Not officially affiliated with Dropout or The New York Times — just made with love, dice, and almonds.' })));
    scrollTo(0, y);
    startSparkles();
  }
  function surprise() { const g = D20.games[Math.floor(Math.random() * D20.games.length)]; go(g.id); }

  // ---------- Ambient Dome sparkles ----------
  let sparkRaf = 0, sparkCv = null;
  function stopSparkles() { cancelAnimationFrame(sparkRaf); sparkRaf = 0; if (sparkCv) { sparkCv.remove(); sparkCv = null; } }
  function startSparkles() {
    stopSparkles();
    if (!settings.sparkles || D20.reduced()) return;
    const cv = sparkCv = el('canvas.sparkles', { 'aria-hidden': 'true' });
    document.body.append(cv); const c = cv.getContext('2d'); if (!c) return;
    let W, H; const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; size(); cv._size = size;
    const pts = Array.from({ length: Math.min(44, Math.round(innerWidth / 16)) }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2, v: .00018 + Math.random() * .00032, p: Math.random() * 6, c: Math.random() }));
    let t0 = 0;
    const frame = t => {
      const dt = Math.min(50, t - t0); t0 = t;
      c.clearRect(0, 0, W, H);
      const dark = document.documentElement.dataset.theme === 'dark', isDrop = vibe() === 'dropout';
      pts.forEach(f => {
        f.y -= f.v * dt / 10;
        if (f.y < -.02) { f.y = 1.02; f.x = Math.random(); }
        c.fillStyle = isDrop
          ? (dark ? 'rgba(254,225,35,.38)' : 'rgba(202,138,4,.22)')
          : (f.c > .5 ? (dark ? 'rgba(167,139,250,.45)' : 'rgba(109,40,217,.18)') : (dark ? 'rgba(56,189,248,.4)' : 'rgba(234,179,8,.22)'));
        c.beginPath();
        c.arc(f.x * W + Math.sin(t / 1600 + f.p) * 14, f.y * H, f.r, 0, 7);
        c.fill();
      });
      sparkRaf = requestAnimationFrame(frame);
    };
    sparkRaf = requestAnimationFrame(frame);
  }
  addEventListener('resize', () => { if (sparkCv) sparkCv._size(); if (current && current.game && current.game.onResize) current.game.onResize(); });

  // ---------- Routing ----------
  let shown = '';
  const name = h => { try { if (location.hash !== h) history.replaceState(null, '', h); } catch (_) {} shown = location.hash; };
  function go(id, lv) { const h = '#/' + id + (lv ? '/' + lv : ''); if (lv && current && current.def.id === id) name(h); if (location.hash === h) route(); else location.hash = h; }
  D20.go = go; D20.nextLevel = nextLevel;
  function route() {
    shown = location.hash;
    const m = location.hash.match(/^#\/([a-z0-9]+)(?:\/([\w-]+))?$/), def = m && D20.byId[m[1]];
    if (def) { store.set('lastGame', def.id); openGame(def, m[2]); } else hub();
  }
  addEventListener('hashchange', () => {
    if (stack.length && location.hash !== shown) try { history.pushState(null, '', shown || location.pathname + location.search); stack[stack.length - 1].close(); return; } catch (_) {}
    route();
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  // ---------- Physical keyboard ----------
  let tabbed = false;
  addEventListener('pointerdown', () => { tabbed = false; }, true);
  addEventListener('keydown', e => {
    if (e.key === 'Tab' || (e.key === 'Escape' && !stack.length)) tabbed = true; else if (e.key.length === 1 && e.key !== ' ') tabbed = false;
    if (stack.length) {
      const top = stack[stack.length - 1];
      if (e.key === 'Enter' && top.enter && document.activeElement === top.el) { e.preventDefault(); top.enter(); return; }
      if (e.key === 'Escape') { e.preventDefault(); top.close(); }
      if (e.key === 'Tab') {
        const f = [...top.el.querySelectorAll('button:not([disabled]),a[href],input')]; if (!f.length) return;
        const a = document.activeElement;
        if (e.shiftKey && (a === f[0] || a === top.el)) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!current || !current.game || !current.game.onKey) return;
    let k = e.key; const focus = document.activeElement, native = tabbed && focus && /^(BUTTON|A)$/.test(focus.tagName);
    if (/^[a-z]$/i.test(k)) k = k.toUpperCase();
    else if (k === 'Backspace' || k === 'Delete') k = 'BACK';
    else if (k === 'Enter') { if (native) return; k = 'ENTER'; }
    else if (k === ' ' && native) return;
    const handled = current.game.onKey(k, e) !== false;
    // A game that uses Tab itself (the crosswords) leaves focus where it was, so Enter and Space stay with the game.
    if (k === 'Tab' && handled && document.activeElement === focus) tabbed = false;
    if (handled && (k === ' ' || k.slice(0, 5) === 'Arrow' || k === 'BACK' || k === 'ENTER' || k === 'Tab')) e.preventDefault();
  });

  D20.start = function () {
    applySettings();
    D20.games.sort((a, b) => a.day - b.day);
    route();
    if (!STORAGE_OK) setTimeout(() => D20.toast('Heads up: this browser won’t save your progress', 5000), 600);
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  };
})();
