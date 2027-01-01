/* Roll for Word (Wordle): guess the hidden Dimension 20 / Dropout word, 4–8 letters, 25 season categories. */
(function () {
  'use strict';
  const { el } = D20, LENS = [4, 5, 6, 7, 8], tries = n => n <= 5 ? 6 : n <= 7 ? 7 : 8;
  const cats = () => D20_DATA.wordle;
  let list = null;
  function levels() {
    if (!list) {
      list = [];
      cats().forEach(c => c.words.trim().split(/\s+/).forEach((w, i) => list.push({
        id: c.id + '-' + i, cat: c, w, n: i + 1, name: c.short + ' · ' + w.length + ' letters'
      })));
    }
    return list;
  }
  const len = () => { const v = +D20.store.get('wordleLen', 5); return LENS.includes(v) ? v : 0; };

  function next(after, catId) {
    const L = levels(), s = D20.gameSave('wordle'), cur = L.find(l => l.id === after);
    const cat = catId || (cur ? cur.cat.id : 'fh'), n = len();
    const open = L.filter(l => l.id !== after && !s.done[l.id]);
    const fits = l => !n || l.w.length === n, here = l => l.cat.id === cat, fresh = l => !s.state[l.id];
    const begun = l => s.state[l.id] && !s.state[l.id].over;
    const tiers = [
      l => catId && here(l) && fits(l) && begun(l),
      l => here(l) && fits(l) && fresh(l),
      l => here(l) && fits(l),
      l => n && !catId && fits(l) && fresh(l),
      l => n && !catId && fits(l),
      l => here(l) && fresh(l),
      here,
      () => true
    ];
    let pool = [];
    for (const t of tiers) { pool = open.filter(t); if (pool.length) break; }
    if (!pool.length) pool = L.filter(l => l.id !== after && fits(l) && (!catId || l.cat.id === catId));
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!fits(pick)) D20.toast('No other unsolved ' + n + '-letter words' + (catId ? ' in this season' : ''));
    if (s.state[pick.id] && s.state[pick.id].over) D20.putSave('wordle', x => { delete x.state[pick.id]; });
    return pick;
  }

  function score(guess, target) {
    const out = Array(target.length).fill('miss'), left = {};
    for (let i = 0; i < target.length; i++) if (guess[i] === target[i]) out[i] = 'hit'; else left[target[i]] = (left[target[i]] || 0) + 1;
    for (let i = 0; i < target.length; i++) if (out[i] !== 'hit' && left[guess[i]] > 0) { out[i] = 'near'; left[guess[i]]--; }
    return out;
  }

  D20.register({
    id: 'wordle', day: 1, name: 'Roll for Word', nyt: 'in the manner of Wordle',
    tag: 'One Dimension 20 word, a handful of guesses', color: '#6d28d9', print: ['d20', 'buzzer'],
    unit: 'Word', plural: 'words', files: ['data/wordle.js'], total: D20_DATA.counts.wordle, levels, next,
    skip: (l, s) => !s.state[l.id] && !!len() && l.w.length !== len(),
    get help() {
      const hc = D20.settings.contrast;
      return '<p>Guess the hidden Dimension 20 or Dropout word. After each guess the tiles change colour.</p>'
        + '<ul><li><b>' + (hc ? 'Orange' : 'Green') + '</b>: right letter, right place.</li>'
        + '<li><b>' + (hc ? 'Blue' : 'Gold') + '</b>: in the word, but somewhere else.</li>'
        + '<li><b>Grey</b>: not in the word.</li></ul>'
        + '<p>Words default to five letters, or pick any length from <b>4 to 8 letters</b> across all 25 seasons (750 unique words!). You get 6 guesses at 4–5 letters, 7 at 6–7, and 8 at 8.</p>'
        + '<p>Tap the season bar at the top to switch seasons or word lengths. Any guess of the right length is accepted — no dictionary arguments with Brennan required! Tap the bulb for one free letter per word.</p>';
    },
    openLevels(level) {
      const s = D20.gameSave('wordle'), body = el('div'), was = len(), mine = s.state[level.id]; let going = false;
      const draw = () => {
        const n = len(); body.innerHTML = '';
        body.append(
          el('h3', { text: 'Word length' }),
          el('div.seg.wide', {}, [0].concat(LENS).map(v => el('button', {
            text: v || 'Any', 'aria-pressed': String(v === n),
            onclick: () => { D20.store.set('wordleLen', v); draw(); }
          })))
        );
        const groups = [];
        cats().forEach(c => {
          let g = groups.find(x => x.n === c.group);
          if (!g) groups.push(g = { n: c.group, c: [] });
          g.c.push(c);
        });
        groups.forEach(g => {
          body.append(
            el('h3', { text: g.n }),
            el('div.cat-list', {}, g.c.map(c => {
              const W = levels().filter(l => l.cat === c && (!n || l.w.length === n));
              const d = W.filter(l => s.done[l.id]).length;
              return el('button.cat', {
                cls: c === level.cat ? 'here' : '',
                onclick: () => {
                  going = true; sheet.close();
                  const cur = level.cat === c && !s.done[level.id] && !(mine && mine.over) && (!n || level.w.length === n)
                    ? level : next(level.id, c.id);
                  D20.go('wordle', cur.id);
                }
              },
              el('span.em', { text: c.icon, 'aria-hidden': 'true' }),
              el('span', {}, el('b', { text: c.name }), el('small', { text: c.hint })),
              el('em', { text: d + '/' + W.length }));
            }))
          );
        });
      };
      const sheet = D20.sheet('Choose a season & length', body, {
        onclose() {
          const n = len();
          if (going || n === was || !n || level.w.length === n || location.hash !== '#/wordle/' + level.id) return;
          if (mine) D20.toast('Your next word will have ' + n + ' letters');
          else D20.go('wordle', next(level.id, level.cat.id).id);
        }
      });
      draw();
    },
    mount(ctx) {
      const { level } = ctx, target = level.w, N = target.length, MAX = tries(N);
      let S = ctx.saved && Array.isArray(ctx.saved.g) ? ctx.saved : { g: [], hint: -1, over: '' }, cur = '', busy = false, dead = false;
      const rows = [], board = el('div.yl-board', { style: '--n:' + N + ';--rows:' + MAX });
      for (let r = 0; r < MAX; r++) {
        const t = [];
        for (let i = 0; i < N; i++) t.push(el('span.yl-t'));
        rows.push({ el: el('div.yl-row', {}, t), t });
        board.append(rows[r].el);
      }
      const kb = D20.keyboard(key);
      const answer = el('div.yl-answer', { hidden: true });
      ctx.root.append(el('p.clue-line', { text: level.cat.icon + ' ' + level.cat.hint }), el('div.stage', {}, board, answer), el('div.kb-wrap.hide-done', {}, kb.el));
      const tools = ctx.tools([
        { icon: D20I.bulb, label: 'Reveal one letter', fn: hint },
        { icon: D20I.chart, label: 'Your statistics', fn: () => D20.sheet('Your Roll for Word record', statsView()) }
      ]);

      function paintRow(r, g, sc) {
        rows[r].t.forEach((t, i) => { t.textContent = g[i]; t.dataset.s = sc[i]; });
        rows[r].el.setAttribute('aria-label', [...g].map((c, i) => c + ' ' + ({ hit: 'correct', near: 'elsewhere', miss: 'absent' })[sc[i]]).join(', '));
        rows[r].el.setAttribute('role', 'img');
      }
      function paintKeys() {
        const best = {};
        S.g.forEach(g => score(g, target).forEach((s, i) => {
          const rank = { miss: 1, near: 2, hit: 3 };
          if (!best[g[i]] || rank[s] > rank[best[g[i]]]) best[g[i]] = s;
        }));
        for (const k in best) kb.mark(k, best[k]);
      }
      function paintCur() {
        const r = S.g.length; if (r >= MAX || S.over) return;
        rows[r].t.forEach((t, i) => {
          const ghost = !cur[i] && S.hint === i;
          t.textContent = cur[i] || (ghost ? target[i] : '');
          t.classList.toggle('full', !!cur[i]);
          t.classList.toggle('ghost', ghost);
        });
      }
      S.g.forEach((g, r) => paintRow(r, g, score(g, target))); paintKeys(); paintCur();
      if (S.over === 'won' && !ctx.done) ctx.credit();
      if (S.over) { showAnswer(); ctx.doneBar(null, { next: 'Next word' }); }
      tools[0].el.disabled = S.hint >= 0 || !!S.over;

      function showAnswer() {
        const note = (level.cat.notes || {})[target];
        answer.hidden = false; answer.innerHTML = '';
        answer.append(el('b', { text: target }), note ? el('span', { text: D20.typo(note) }) : '');
      }
      function hint() {
        if (S.hint >= 0 || S.over || busy) return;
        const known = new Set(); S.g.forEach(g => score(g, target).forEach((s, i) => s === 'hit' && known.add(i)));
        const open = [...target].map((_, i) => i).filter(i => !known.has(i));
        if (!open.length) return D20.toast('You already have every letter!');
        S.hint = open[Math.floor(Math.random() * open.length)];
        ctx.save(S); tools[0].el.disabled = true; paintCur();
        D20.toast('Letter ' + (S.hint + 1) + ' is ' + target[S.hint]);
      }
      function key(k) {
        if (S.over) return false;
        if (busy) return;
        const r = rows[S.g.length].el;
        if (k === 'BACK') cur = cur.slice(0, -1);
        else if (k === 'ENTER') {
          if (cur.length < N) { D20.toast(N + ' letters needed'); r.classList.remove('shake'); void r.offsetWidth; r.classList.add('shake'); return; }
          if (S.g.includes(cur)) return D20.toast('You’ve already tried that one');
          return submit();
        } else if (/^[A-Z]$/.test(k) && cur.length < N) cur += k;
        else return false;
        paintCur();
      }
      function submit() {
        const g = cur, r = S.g.length, sc = score(g, target), won = g === target; cur = ''; busy = true; S.g.push(g);
        if (won || S.g.length >= MAX) { S.over = won ? 'won' : 'lost'; tally(won); }
        ctx.save(S); if (won) ctx.credit();
        const step = D20.reduced() ? 0 : N > 6 ? 160 : 200;
        rows[r].t.forEach((t, i) => {
          t.classList.remove('full', 'ghost'); t.textContent = g[i];
          setTimeout(() => { if (dead) return; t.classList.add('flip'); setTimeout(() => { t.dataset.s = sc[i]; }, step ? 120 : 0); }, i * step);
        });
        setTimeout(() => { if (dead) return; paintRow(r, g, sc); paintKeys(); busy = false; if (S.over) end(); else paintCur(); }, N * step + 160);
      }
      function tally(won) {
        ctx.stats(s => {
          s.seen = s.seen || {}; if (s.seen[level.id]) return;
          s.seen[level.id] = 1; s.played = (s.played || 0) + 1; s.dist = s.dist || {};
          if (won) { s.won = (s.won || 0) + 1; s.streak = (s.streak || 0) + 1; s.best = Math.max(s.best || 0, s.streak); s.dist[S.g.length] = (s.dist[S.g.length] || 0) + 1; }
          else s.streak = 0;
        });
      }
      function statsView() {
        const s = D20.gameSave('wordle').stats, d = s.dist || {}, top = Math.max(1, ...Object.values(d));
        const pc = s.played ? Math.round((s.won || 0) / s.played * 100) : 0;
        return [
          el('div.stat-row', {}, [[s.played || 0, 'Played'], [pc + '%', 'Solved'], [s.streak || 0, 'Streak'], [s.best || 0, 'Best streak']].map(x => el('div', {}, el('b', { text: x[0] }), el('small', { text: x[1] })))),
          el('div.dist', {}, [1, 2, 3, 4, 5, 6, 7, 8].map(i => el('div', {}, el('span', { text: i }), el('i', { cls: S.over === 'won' && S.g.length === i ? 'now' : '', style: 'width:' + Math.max(7, (d[i] || 0) / top * 100) + '%', text: d[i] || 0 }))))
        ];
      }
      function share() {
        const hc = D20.settings.contrast, M = { hit: hc ? '🟧' : '🟩', near: hc ? '🟦' : '🟨', miss: '⬜' };
        return 'D2027 Roll for Word: ' + level.cat.name + ' (' + N + ' letters)\n'
          + (S.over === 'won' ? S.g.length : 'X') + '/' + MAX + (S.hint >= 0 ? ' 💡' : '') + '\n'
          + S.g.map(g => score(g, target).map(s => M[s]).join('')).join('\n');
      }
      function end() {
        const won = S.over === 'won', note = (level.cat.notes || {})[target]; showAnswer();
        const left = MAX - S.g.length;
        ctx.finish({
          won,
          title: won ? (S.g.length === 1 ? 'Natural 20!' : S.g.length === 2 ? 'In-credible!' : left === 0 ? 'Clutch death save!' : 'Success!') : 'Natural 1',
          body: el('div', {}, el('p.big', { text: target }), note ? el('p.muted', { text: D20.typo(note) }) : null, statsView()),
          share, next: 'Next word', delay: won ? 700 : 500
        });
      }
      return { onKey: key, destroy() { dead = true; } };
    }
  });
})();
