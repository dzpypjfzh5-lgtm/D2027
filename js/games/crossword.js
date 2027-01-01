/* One crossword engine powering both The Mini (25 5x5 season puzzles) and The Dome (25 11x11 season puzzles). */
(function () {
  'use strict';
  const { el } = D20;

  function mount(ctx, kind) {
    const P = ctx.level.p, W = P.w, H = P.h, N = W * H, g = P.g;
    const block = i => g[i] === '#', at = (x, y) => x < 0 || y < 0 || x >= W || y >= H || block(y * W + x) ? -1 : y * W + x;
    const slots = { a: [], d: [] }, inA = Array(N).fill(null), inD = Array(N).fill(null), num = {}; let n = 0;
    for (let i = 0; i < N; i++) {
      if (block(i)) continue;
      const x = i % W, y = i / W | 0;
      const sa = at(x - 1, y) < 0 && at(x + 1, y) >= 0, sd = at(x, y - 1) < 0 && at(x, y + 1) >= 0;
      if (sa || sd) num[i] = ++n;
      if (sa) { const c = []; for (let k = x; at(k, y) >= 0; k++) c.push(y * W + k); add('a', c, inA); }
      if (sd) { const c = []; for (let k = y; at(x, k) >= 0; k++) c.push(k * W + x); add('d', c, inD); }
    }
    function add(dir, c, map) {
      const cl = P[dir].find(q => q[0] === n) || [n, '', String(c.length)];
      const s = { dir, n, c, clue: cl[1], len: cl[2], word: c.map(i => g[i]).join('') };
      slots[dir].push(s); c.forEach(i => { map[i] = s; });
    }
    const all = slots.a.concat(slots.d);
    const blank = () => ({ v: [...g].map(c => c === '#' ? '#' : '.').join(''), rev: [], bad: [], help: 0, over: '' });
    // Ignore a save whose black squares don't match: it belongs to an older version of this grid.
    const fits = s => s && typeof s.v === 'string' && s.v.length === N && [...s.v].every((c, i) => (c === '#') === block(i)) && (!s.over || s.v === g);
    let S = fits(ctx.saved) ? Object.assign(blank(), ctx.saved) : blank(), cell = 0, dir = 'a', warned = false, away = false;
    const val = i => S.v[i] === '.' ? '' : S.v[i];
    const put = (i, c) => { S.v = S.v.slice(0, i) + (c || '.') + S.v.slice(i + 1); S.bad = S.bad.filter(x => x !== i); };
    const slotAt = (i, d) => (d === 'a' ? inA : inD)[i];
    const cur = () => slotAt(cell, dir) || slotAt(cell, dir === 'a' ? 'd' : 'a');
    const full = s => s.c.every(i => val(i));

    const cells = [], grid = el('div.cw-grid', { style: '--w:' + W + ';--h:' + H, role: 'group', 'aria-label': 'Crossword grid' });
    for (let i = 0; i < N; i++) {
      if (block(i)) { grid.append(el('i.cw-b')); cells.push(null); continue; }
      const b = el('button.cw-c', { tabindex: '-1', onclick: () => { if (S.over) return pick(i); if (i === cell) flip(); else pick(i); } }, num[i] ? el('small', { text: num[i] }) : null, el('b'));
      cells.push(b); grid.append(b);
    }
    const clueText = el('button.cw-clue', { onclick: flip, 'aria-live': 'polite' });
    const bar = el('div.cw-bar', {}, D20.iconBtn(D20I.left, 'Previous clue', () => step(-1)), clueText, D20.iconBtn(D20I.right, 'Next clue', () => step(1)));
    const kb = D20.keyboard(key, { enter: 'Next' }), lists = el('div.cw-lists');
    ctx.root.classList.add('cw');
    ctx.root.append(el('div.cw-main', {}, el('div.stage', {}, grid), bar, el('div.kb-wrap.hide-done', {}, kb.el)), lists);
    ctx.tools([
      { icon: D20I.bulb, label: 'Check and reveal', fn: helpMenu },
      { icon: D20I.list, label: 'All clues', fn: clueSheet },
      { icon: D20I.clock, label: 'Timer', pressed: String(D20.settings.timers), fn: e => toggleTimer(e) }
    ]);
    function toggleTimer(e) {
      D20.settings.timers = !D20.settings.timers; D20.store.set('settings', D20.settings);
      e.currentTarget.setAttribute('aria-pressed', String(D20.settings.timers));
      D20.syncTimer(); D20.toast(D20.settings.timers ? 'Timer on' : 'Timer off');
    }

    const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const clueHTML = s => esc(D20.typo(s.clue)) + ' <span class="cw-len">(' + s.len + ')</span>';
    function item(s, done) {
      return el('button.cw-item', {
        cls: (full(s) ? 'full ' : '') + (s === cur() ? 'here' : ''),
        'data-s': s.dir + s.n, onclick: () => { choose(s); if (done) done(); },
        html: '<b>' + s.n + '</b><span>' + clueHTML(s) + '</span>'
      });
    }
    function fillLists(box, done) {
      box.innerHTML = '';
      box.append(el('section', {}, el('h3', { text: 'Across' }), slots.a.map(s => item(s, done))), el('section', {}, el('h3', { text: 'Down' }), slots.d.map(s => item(s, done))));
    }
    function clueSheet() { const b = el('div.cw-sheet'), sh = D20.sheet('Clues', b); fillLists(b, () => sh.close()); }
    const wide = matchMedia('(min-width: 900px)');

    function draw() {
      const s = cur(), on = new Set(s ? s.c : []);
      for (let i = 0; i < N; i++) {
        const b = cells[i]; if (!b) continue;
        const v = val(i); b.lastChild.textContent = v;
        b.className = 'cw-c' + (i === cell && !S.over ? ' sel' : on.has(i) ? ' on' : '') + (S.bad.includes(i) ? ' bad' : '') + (S.rev.includes(i) ? ' rev' : '');
        b.setAttribute('aria-label', (v || 'blank') + ', row ' + ((i / W | 0) + 1) + ' column ' + (i % W + 1));
      }
      if (s) clueText.innerHTML = '<b>' + s.n + (s.dir === 'a' ? ' across' : ' down') + '</b><span>' + clueHTML(s) + '</span>';
      if (wide.matches) {
        fillLists(lists);
        const h = lists.querySelector('.here');
        if (h) {
          const sec = h.parentElement, t = h.offsetTop - sec.offsetTop;
          if (t < sec.scrollTop + 30 || t > sec.scrollTop + sec.clientHeight - 60) sec.scrollTop = t - 60;
        }
      }
    }
    function pick(i) { cell = i; if (!slotAt(i, dir)) dir = dir === 'a' ? 'd' : 'a'; draw(); }
    function flip() { const o = dir === 'a' ? 'd' : 'a'; if (slotAt(cell, o)) dir = o; draw(); }
    function choose(s) { dir = s.dir; cell = s.c.find(i => !val(i)); if (cell === undefined) cell = s.c[0]; draw(); }
    function step(by, open) { let i = all.indexOf(cur()); for (let k = 0; k < all.length; k++) { i = (i + by + all.length) % all.length; if (!open || !full(all[i])) break; } choose(all[i]); }
    function key(k, e) {
      const arrow = k.slice(0, 5) === 'Arrow';
      if (S.over) return arrow ? move(k) : false;
      if (away && /^([A-Z]|BACK|Arrow.*)$/.test(k)) { away = false; if (document.activeElement) document.activeElement.blur(); }
      if (away) return false;
      const i = all.indexOf(cur());
      if (k === 'Escape' || (k === 'Tab' && i === (e && e.shiftKey ? 0 : all.length - 1))) { away = true; ctx.page.querySelector('.bar a').focus(); if (e) e.preventDefault(); return; }
      if (/^[A-Z]$/.test(k)) {
        const s = cur(), had = val(cell), p = s.c.indexOf(cell); put(cell, k); ctx.save(S);
        if (had) { if (p < s.c.length - 1) cell = s.c[p + 1]; }
        else {
          const nx = s.c.slice(p + 1).find(i => !val(i));
          if (nx !== undefined) cell = nx;
          else if (full(s)) { if (!test()) { if (S.v.includes('.')) step(1, true); } return; }
          else { const any = s.c.find(i => !val(i)); if (any !== undefined) cell = any; }
        }
        if (!test()) draw();
      } else if (k === 'BACK') {
        if (val(cell)) put(cell, '');
        else { const s = cur(), p = s.c.indexOf(cell); if (p > 0) { cell = s.c[p - 1]; put(cell, ''); } }
        warned = false; ctx.save(S); draw();
      } else if (k === 'ENTER' || k === 'Tab') step(e && e.shiftKey ? -1 : 1, false);
      else if (k === ' ') flip();
      else if (arrow) move(k);
      else return false;
    }
    function move(k) {
      const dx = k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0, dy = k === 'ArrowUp' ? -1 : k === 'ArrowDown' ? 1 : 0, want = dx ? 'a' : 'd';
      if (dir !== want && slotAt(cell, want) && !S.over) { dir = want; return draw(); }
      let x = cell % W + dx, y = (cell / W | 0) + dy;
      while (x >= 0 && y >= 0 && x < W && y < H) {
        if (!block(y * W + x)) { cell = y * W + x; if (!slotAt(cell, dir)) dir = dir === 'a' ? 'd' : 'a'; return draw(); }
        x += dx; y += dy;
      }
    }
    function test() {
      if (S.over) return true;
      if (S.v === g) { S.over = 'won'; S.bad = []; ctx.save(S); draw(); end(); return true; }
      if (!S.v.includes('.')) { draw(); if (!warned) { warned = true; D20.toast('Grid full, but something’s off — try Check!', 2400); } return true; }
      return false;
    }
    function check(list) {
      const f = list.filter(i => val(i)), bad = f.filter(i => val(i) !== g[i]);
      S.bad = [...new Set(S.bad.filter(i => !list.includes(i)).concat(bad))];
      if (f.length) S.help++;
      ctx.save(S); draw();
      D20.toast(!f.length ? (list.length === 1 ? 'That square is empty' : 'Nothing to check yet') : bad.length ? bad.length + (bad.length === 1 ? ' letter is' : ' letters are') + ' wrong' : 'All correct so far!');
    }
    function reveal(list) {
      list.filter(i => val(i) !== g[i]).forEach(i => { put(i, g[i]); if (!S.rev.includes(i)) S.rev.push(i); });
      S.help++; ctx.save(S); if (!test()) draw();
    }
    function helpMenu() {
      const s = cur(), whole = [...g].map((_, i) => i).filter(i => !block(i)), nm = s.n + (s.dir === 'a' ? ' across' : ' down');
      const b = (t, fn, cls) => el('button.btn.ghost', { text: t, cls, onclick: () => { sh.close(); fn(); } });
      const parts = [el('p.cw-now', { html: '<b>' + nm + '</b> ' + clueHTML(s) })];
      if (!S.over) parts.push(
        el('h3', { text: 'Check' }), el('div.help-grid.three', {}, b('Letter', () => check([cell])), b('Word', () => check(s.c)), b('Grid', () => check(whole))),
        el('h3', { text: 'Reveal' }), el('div.help-grid.three', {}, b('Letter', () => reveal([cell])), b('Word', () => reveal(s.c)), b('Grid', () => D20.confirm('Reveal the whole grid?', 'Every remaining square will be filled in.', 'Reveal it', () => reveal(whole)))),
        el('div.row-btns', {}, b('Clear the grid', () => D20.confirm('Clear the grid?', 'Every letter you’ve entered will be wiped.', 'Clear it', ctx.restart)))
      );
      const sh = D20.sheet('Check and reveal', parts);
    }
    function end() {
      const allRev = S.rev.length >= [...g].filter(c => c !== '#').length * .6;
      const note = S.help ? (S.rev.length ? S.rev.length + (S.rev.length === 1 ? ' letter' : ' letters') + ' revealed.' : 'Checked along the way, nothing revealed.') : 'Zero help — pure Investigation check!';
      ctx.finish({
        helped: S.rev.length > 0,
        title: allRev ? 'Grid filled in' : S.help ? 'Season complete!' : 'Natural 20 solve!',
        body: el('div', {}, el('p.muted', { text: note })),
        share: secs => 'D2027 ' + ctx.def.name + ' · ' + ctx.level.name + '\n' + (S.help ? '✅ Finished' + (S.rev.length ? ' (' + S.rev.length + ' letters revealed)' : '') : '⭐ Solved without help') + (secs ? '\n⏱ ' + D20.fmt(secs) : ''),
        next: kind === 'mini' ? 'Next mini' : 'Next crossword'
      });
    }
    ctx.root.addEventListener('pointerdown', () => { away = false; });
    choose(slots.a[0] || slots.d[0]);
    if (S.over) ctx.doneBar(null, { next: kind === 'mini' ? 'Next mini' : 'Next crossword' });
    return { onKey: key, onResize: draw };
  }

  const reg = (kind, props) => {
    let list = null;
    D20.register(Object.assign({
      id: kind, files: ['data/' + kind + '.js'], total: D20_DATA.counts[kind], timed: true,
      levels: () => list || (list = D20_DATA[kind].map((p, i) => {
        const m = D20.seasonMeta(p.id);
        return { id: p.id, seasonId: p.id, n: i + 1, p, name: m.name, icon: m.icon, sub: p.w + ' × ' + p.h + ' · ' + m.hint, group: m.group };
      })),
      mount: ctx => mount(ctx, kind)
    }, props));
  };

  const basics = '<ul><li>Tap a square to start; tap it again to switch between Across and Down.</li><li>Use the arrows either side of the clue bar to jump clues.</li><li>The bulb checks or reveals a letter, word, or the entire grid.</li><li>On desktop, type right on your keyboard — Tab moves to the next clue, Space flips direction.</li></ul><p>No timer unless you switch it on with the clock icon. General spelling follows British/Australian English (e.g. <b>colour</b>, <b>yoghurt</b>), while official Dimension 20 & Dropout names stay as canonical.</p>';

  reg('mini', {
    day: 3, name: 'The Mini', nyt: 'in the manner of The Mini',
    tag: 'A bite-sized 5×5 season crossword', color: '#c2410c', print: ['flame', 'crown'], unit: 'Mini',
    help: '<p>Twenty-five snappy 5×5 crosswords — one named for every Dimension 20 & Dropout season.</p>' + basics
  });

  reg('dome', {
    day: 6, name: 'The Dome', nyt: 'in the manner of The Crossword',
    tag: 'A full 11×11 Dimension 20 crossword', color: '#1e3a8a', print: ['rocket', 'stoat'], unit: 'Crossword',
    help: '<p>Twenty-five full 11×11 crosswords packed with season deep cuts, cast gags, and tabletop lore. Numbers in brackets give word lengths — e.g. <b>(3,8)</b> is two words entered without a space.</p>' + basics
  });
})();
