/* Strands of Fate: trace every themed word in a 6x8 tangle + the golden Spangram across 25 seasons. */
(function () {
  'use strict';
  const { el } = D20, W = 6, H = 8; let list = null;
  const levels = () => list || (list = D20_DATA.strands.map((t, i) => {
    const m = D20.seasonMeta(t.id);
    return {
      id: t.id, seasonId: t.id, n: i + 1, name: m.name, icon: m.icon, sub: D20.typo(t.clue), group: m.group,
      t: Object.assign(t, { clue: D20.typo(t.clue), name: D20.typo(t.name) })
    };
  }));
  const near = (a, b) => a !== b && Math.abs(a % W - b % W) <= 1 && Math.abs((a / W | 0) - (b / W | 0)) <= 1;

  D20.register({
    id: 'strands', day: 4, name: 'Strands of Fate', nyt: 'in the manner of Strands',
    tag: 'Trace season lore through the letter tangle', color: '#0e7490', print: ['owl', 'wand'],
    unit: 'Season', files: ['data/strands.js'], total: D20_DATA.counts.strands, levels,
    help: '<p>Every single letter in the 6×8 grid belongs to a Dimension 20 word from this season. Untangle them all!</p><ul><li>Drag through adjacent letters in any direction (diagonals included) — or tap letter by letter and tap the last letter again to submit.</li><li>Season theme words turn <b>blue</b>.</li><li>One word is the <b>Spangram</b>, which names the season or heart of the theme and spans from one edge of the grid to the opposite edge. It turns <b>gold</b>!</li><li>Theme words never overlap and together use all 48 letters.</li></ul><p>Find any three regular 4+ letter words to charge a <b>Hint</b>. The first hint highlights a theme word’s letters; a second on the same word reveals the exact order.</p>',
    mount(ctx) {
      const T = ctx.level.t;
      const words = [T.s].concat(T.w).map((w, i) => ({ w: w.w, p: w.p, gold: i === 0, key: w.p.slice().sort((a, b) => a - b).join() }));
      const extra = new Set(T.hints ? T.hints.split(' ') : []);
      let S = ctx.saved && Array.isArray(ctx.saved.f) ? ctx.saved : { f: [], x: [], used: 0, h: -1, hs: 0, log: [], over: '' }, path = [], drag = false, moved = false;
      const cells = [], NS = 'http://www.w3.org/2000/svg';
      const lines = document.createElementNS(NS, 'svg');
      lines.setAttribute('viewBox', '0 0 600 800'); lines.setAttribute('class', 'tn-lines'); lines.setAttribute('aria-hidden', 'true');
      const grid = el('div.tn-grid', { 'aria-label': 'Letter grid' }); grid.append(lines);
      [...T.grid].forEach((c, i) => {
        const b = el('button.tn-c', { 'data-i': i, 'aria-label': c + ', row ' + ((i / W | 0) + 1) + ' column ' + (i % W + 1) }, el('span', { text: c }));
        cells.push(b); grid.append(b);
      });
      const word = el('div.tn-word', { 'aria-live': 'polite' }), count = el('p.tn-count');
      const hintBtn = el('button.btn.ghost.small.tn-hint', { onclick: hint }, el('i'), el('span'));
      ctx.root.append(
        el('div.tn-theme', {}, el('small', { text: ctx.level.icon + ' ' + ctx.level.name }), el('b', { text: T.clue })),
        word, el('div.stage', {}, grid), el('div.tn-foot.hide-done', {}, hintBtn, count)
      );
      const pt = i => [(i % W + .5) * 100, ((i / W | 0) + .5) * 100];
      const poly = (p, cls) => '<polyline class="' + cls + '" points="' + p.map(i => pt(i).join()).join(' ') + '"/>';

      function draw() {
        let h = ''; const owner = {};
        S.f.forEach(k => { const w = words[k]; h += poly(w.p, w.gold ? 'gold' : 'blue'); w.p.forEach(c => { owner[c] = w.gold ? 'gold' : 'blue'; }); });
        if (S.h >= 0 && S.hs > 1) h += poly(words[S.h].p, 'hinted');
        if (path.length) h += poly(path, 'live');
        lines.innerHTML = h;
        const hs = S.h >= 0 ? new Set(words[S.h].p) : new Set();
        cells.forEach((b, i) => {
          b.dataset.o = path.includes(i) ? 'live' : owner[i] || '';
          b.classList.toggle('hinted', hs.has(i) && !owner[i]);
          b.dataset.k = S.h >= 0 && S.hs > 1 && hs.has(i) && !owner[i] ? words[S.h].p.indexOf(i) + 1 : '';
        });
        const have = Math.floor(S.x.length / 3) - S.used, part = have > 0 ? 3 : S.x.length % 3;
        hintBtn.disabled = have < 1 || !!S.over || !canHint();
        hintBtn.querySelector('i').style.width = part / 3 * 100 + '%';
        hintBtn.querySelector('span').textContent = have > 1 ? 'Hint ×' + have : 'Hint';
        count.innerHTML = '<b>' + S.f.length + '</b> of <b>' + words.length + '</b> found' + (S.f.includes(0) ? '' : ', Spangram hidden');
        if (path.length) { word.textContent = path.map(i => T.grid[i]).join(''); word.dataset.s = ''; }
      }
      const say = (t, s) => { word.textContent = t; word.dataset.s = s || ''; };
      const free = i => !S.f.some(k => words[k].p.includes(i));
      function add(i) {
        if (!free(i)) return;
        const at = path.indexOf(i), last = path[path.length - 1];
        if (at >= 0) { if (at === path.length - 2 || !drag) path = path.slice(0, at + 1); }
        else if (!path.length || near(last, i)) path.push(i);
        else if (!drag) path = [i];
        draw();
      }
      function submit() {
        const w = path.map(i => T.grid[i]).join(''), key = path.slice().sort((a, b) => a - b).join();
        const k = words.findIndex(x => x.w === w && x.key === key); path = [];
        if (k >= 0 && !S.f.includes(k)) {
          S.f.push(k); S.log.push(words[k].gold ? 'g' : S.h === k ? 'h' : 'b');
          if (S.h === k) { S.h = -1; S.hs = 0; }
          if (S.f.length === words.length) S.over = 'won';
          ctx.save(S);
          say(words[k].gold ? T.name : w, words[k].gold ? 'gold' : 'blue');
          if (words[k].gold && !S.over) D20.toast('Spangram found!');
          draw();
          words[k].p.forEach((c, i) => setTimeout(() => cells[c].classList.add('hop'), D20.reduced() ? 0 : i * 35));
          if (S.over) end();
          return;
        }
        if (w.length < 4) say(w.length > 1 ? 'Too short' : '', 'no');
        else if (S.x.includes(w)) say('Already counted', 'no');
        else if (extra.has(w)) { S.x.push(w); ctx.save(S); say(w + ' — bonus hint word!', 'ok'); if (S.x.length % 3 === 0) D20.toast('Hint ready!'); }
        else { say('Not in the word list', 'no'); grid.classList.remove('shake'); void grid.offsetWidth; grid.classList.add('shake'); }
        draw();
      }
      // Words a fresh hint could go to: never one already fully revealed, and the Spangram only once no theme word is left.
      function hintable() {
        const open = words.map((_, i) => i).filter(i => !S.f.includes(i) && !(i === S.h && S.hs > 1)), theme = open.filter(i => i);
        return theme.length ? theme : open;
      }
      function canHint() { return (S.h >= 0 && S.hs === 1) || hintable().length > 0; }
      function hint() {
        if (Math.floor(S.x.length / 3) - S.used < 1 || S.over || !canHint()) return;
        S.used++;
        if (S.h >= 0 && S.hs === 1) { S.hs = 2; S.log.push('i'); }
        else {
          const open = hintable();
          S.h = open[Math.floor(Math.random() * open.length)]; S.hs = 1; S.log.push('i');
        }
        ctx.save(S); path = []; draw();
      }

      const at = e => {
        const r = grid.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
        const cx = Math.floor(x), cy = Math.floor(y);
        if (cx < 0 || cy < 0 || cx >= W || cy >= H) return -1;
        return Math.hypot(x - cx - .5, y - cy - .5) < (drag && moved ? .43 : .72) ? cy * W + cx : -1;
      };
      let endTap = false;
      grid.addEventListener('pointerdown', e => {
        if (S.over || drag || e.button) return; e.preventDefault();
        const i = at(e); if (i < 0 || !free(i)) return;
        try { grid.setPointerCapture(e.pointerId); } catch (_) {}
        endTap = path.length > 1 && path[path.length - 1] === i; moved = false;
        if (!endTap) add(i); drag = true;
      });
      grid.addEventListener('pointermove', e => {
        if (!drag) return;
        const seen = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
        (seen.length ? seen : [e]).forEach(ev => {
          const was = moved; moved = true; const i = at(ev); moved = was;
          if (i >= 0 && i !== path[path.length - 1]) {
            const n = path.length; if (!moved && n > 1 && !near(path[n - 1], i)) return;
            add(i); if (path.length !== n) { moved = true; endTap = false; }
          }
        });
      });
      const up = () => { if (!drag) return; drag = false; if (moved || endTap) submit(); moved = endTap = false; };
      grid.addEventListener('pointerup', up);
      grid.addEventListener('pointercancel', () => { drag = moved = endTap = false; path = []; draw(); });
      grid.addEventListener('click', e => {
        if (e.detail === 0 && !S.over) {
          const b = e.target.closest('.tn-c'); if (!b) return;
          const i = +b.dataset.i; if (path.length > 1 && path[path.length - 1] === i) submit(); else add(i);
        }
      });

      const LOG = { g: '🟡', b: '🔵', h: '🔵', i: '💡' };
      function end() {
        const hints = S.log.filter(x => x === 'i').length;
        const emo = S.log.map(x => LOG[x]).join('').replace(/((?:..){4})/g, '$1\n').trim();
        ctx.finish({
          title: hints ? 'Fate untangled!' : 'Pure Divination!',
          body: el('div', {}, el('p.big', { text: T.name }), el('p.emoji', { text: emo }), el('p.muted', { text: '“' + T.clue + '”' + (hints ? ' · ' + hints + (hints === 1 ? ' hint used.' : ' hints used.') : ' · No hints needed!') })),
          share: () => 'D2027 Strands of Fate · ' + ctx.level.name + '\n“' + T.clue + '”\n' + emo,
          next: 'Next season', delay: 900
        });
      }
      draw(); if (S.over) { say(T.name, 'gold'); ctx.doneBar(null, { next: 'Next season' }); }
      return {
        onKey(k) {
          if (k === 'ENTER' && path.length > 1) submit();
          else if (k === 'BACK') { path.pop(); draw(); if (!path.length) say(''); }
          else if (k === 'Escape') { path = []; say(''); draw(); }
          else return false;
        }
      };
    }
  });
})();
