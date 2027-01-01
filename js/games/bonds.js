/* Party Bonds (Connections): 16 Dimension 20 / Dropout clues, 4 hidden groups of 4, across 25 seasons. */
(function () {
  'use strict';
  const { el } = D20, EMO = ['🟨', '🟩', '🟦', '🟪'];
  let list = null;
  const levels = () => list || (list = D20_DATA.connections.map((b, i) => {
    const m = D20.seasonMeta(b.id);
    return { id: b.id, seasonId: b.id, n: i + 1, name: m.name, icon: m.icon, sub: m.hint, group: m.group, b };
  }));
  const d20Life = '<svg viewBox="0 0 28 28" aria-hidden="true"><polygon points="14,2 25,8.5 25,19.5 14,26 3,19.5 3,8.5" fill="currentColor"/><polygon points="14,6 21,18 7,18" fill="var(--paper)" opacity=".35"/><text x="14" y="17" text-anchor="middle" font-size="8.5" font-family="Zilla Slab,Georgia,serif" font-weight="700" fill="var(--paper)">20</text></svg>';

  D20.register({
    id: 'bonds', day: 2, name: 'Party Bonds', nyt: 'in the manner of Connections',
    tag: 'Sort sixteen Dropout clues into four groups', color: '#be185d', print: ['heart', 'star'],
    unit: 'Season', files: ['data/connections.js'], total: D20_DATA.counts.bonds, levels,
    help: '<p>Find four groups of four characters, cast members, or lore staples from the selected season.</p><ul><li>Tap four tiles, then hit <b>Submit</b>.</li><li>Each wrong guess costs one of your four D20 dice. Lose all four and the round ends.</li><li>Every tile belongs to exactly one group — watch out for sneaky crossover red herrings!</li></ul><p>Groups run from gentlest to trickiest: <b>Gold</b>, <b>Green</b>, <b>Blue</b>, and <b>Purple</b>.</p>',
    mount(ctx) {
      const G = ctx.level.b.g, word = i => G[i >> 2].w[i & 3], all = [...Array(16).keys()];
      const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      let S = ctx.saved && Array.isArray(ctx.saved.order) ? ctx.saved : { order: shuffle(all.slice()), solved: [], tries: [], over: '' }, sel = [], busy = false, dead = false;
      const wrongs = () => S.tries.filter(t => new Set(t.map(i => i >> 2)).size > 1).length;
      const solvedBox = el('div.bd-solved'), grid = el('div.bd-grid'), lives = el('div.bd-lives', { role: 'img' });
      const bShuffle = el('button.btn.ghost.small', { text: 'Shuffle', onclick: () => { shuffle(S.order); ctx.save(S); draw(); } });
      const bClear = el('button.btn.ghost.small', { text: 'Clear', onclick: () => { sel = []; draw(); } });
      const bGo = el('button.btn.small', { text: 'Submit', onclick: submit });
      ctx.root.append(el('p.clue-line', { text: ctx.level.icon + ' Find four groups of four' }), el('div.stage.bd-stage', {}, solvedBox, grid), lives, el('div.row-btns.hide-done.bd-btns', {}, bShuffle, bClear, bGo));
      // Scale each tile so its longest word fits on one line: a phone tile has room for about 4.7em, less a little for font rounding.
      const pen = document.createElement('canvas').getContext('2d'), ROOM = 4.5, SMALLEST = .5;
      const ems = w => { pen.font = '700 100px ' + getComputedStyle(document.body).fontFamily; return Math.max(...w.replace(/-/g, '- ').split(/[ \u00AD]/).map(x => pen.measureText(x).width)) / 100; };
      const size = w => Math.max(SMALLEST, Math.min(1.02, ROOM / ems(w))).toFixed(2);
      // A word still too wide at the smallest size gets a soft hyphen in the middle instead of breaking anywhere.
      const label = w => w.split(' ').map(x => ems(x) * SMALLEST > ROOM ? x.slice(0, x.length >> 1) + '\u00AD' + x.slice(x.length >> 1) : x).join(' ');

      function draw() {
        solvedBox.innerHTML = '';
        S.solved.forEach(g => solvedBox.append(el('div.bd-group', { 'data-g': g }, el('b', { text: D20.typo(G[g].n) }), el('span', { text: G[g].w.join(', ') }))));
        grid.innerHTML = '';
        S.order.filter(i => !S.solved.includes(i >> 2)).forEach(i => grid.append(el('button.bd-t', {
          'data-i': i, 'aria-pressed': String(sel.includes(i)), style: '--fs:' + size(label(word(i))), text: label(word(i)), onclick: () => tap(i)
        })));
        grid.hidden = S.solved.length === 4; paint();
      }
      function paint() {
        [...grid.children].forEach(b => b.setAttribute('aria-pressed', String(sel.includes(+b.dataset.i))));
        bGo.disabled = sel.length !== 4 || busy; bClear.disabled = !sel.length;
        const left = 4 - wrongs();
        lives.innerHTML = [0, 1, 2, 3].map(i => '<i class="' + (i < left ? '' : 'gone') + '">' + d20Life + '</i>').join('');
        lives.setAttribute('aria-label', left + (left === 1 ? ' die' : ' dice') + ' left');
      }
      function tap(i) {
        if (S.over || busy) return;
        if (sel.includes(i)) sel = sel.filter(x => x !== i);
        else if (sel.length < 4) sel.push(i);
        else return D20.toast('Four at a time');
        paint();
      }
      function submit() {
        if (sel.length !== 4 || busy || S.over) return;
        const t = sel.slice().sort((a, b) => a - b), counts = [0, 0, 0, 0]; t.forEach(i => counts[i >> 2]++); const best = Math.max(...counts);
        if (S.tries.some(x => x.join() === t.join())) return D20.toast('Already tried that four');
        S.tries.push(t);
        if (best === 4) {
          const g = t[0] >> 2; busy = true;
          [...grid.children].forEach(b => sel.includes(+b.dataset.i) && b.classList.add('hop'));
          ctx.save(S);
          setTimeout(() => {
            if (dead) return;
            busy = false; sel = []; S.solved.push(g);
            if (S.solved.length === 4) S.over = 'won';
            ctx.save(S); draw(); if (S.over) end();
          }, D20.reduced() ? 0 : 420);
        } else {
          D20.toast(best === 3 ? 'One away!' : 'Not a party bond');
          [...grid.children].forEach(b => { if (sel.includes(+b.dataset.i)) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } });
          if (wrongs() >= 4) { S.over = 'lost'; sel = []; ctx.save(S); paint(); reveal(); }
          else { ctx.save(S); paint(); }
        }
      }
      function reveal() {
        const rest = [0, 1, 2, 3].filter(g => !S.solved.includes(g)); S.found = S.solved.length; busy = true;
        rest.forEach((g, k) => setTimeout(() => {
          if (dead) return; S.solved.push(g); ctx.save(S); draw();
          if (k === rest.length - 1) { busy = false; end(); }
        }, D20.reduced() ? 0 : 700 + k * 550));
      }
      function share() {
        return 'D2027 Party Bonds · ' + ctx.level.name + '\n' + S.tries.map(t => t.map(i => EMO[i >> 2]).join('')).join('\n');
      }
      function end() {
        const w = wrongs(), won = S.over === 'won';
        ctx.finish({
          won, record: { m: w },
          title: won ? (w === 0 ? 'Flawless Party Bond!' : w === 3 ? 'Survived on 1 HP!' : 'All four bonds found') : 'Total Party Kill',
          body: el('div', {},
            el('p.emoji', { text: S.tries.map(t => t.map(i => EMO[i >> 2]).join('')).join('\n') }),
            el('p.muted', { text: won ? (w ? w + (w === 1 ? ' mistake' : ' mistakes') : 'Zero mistakes — Natural 20!') : 'You found ' + (S.found || 0) + ' of 4. Close this to inspect the full board.' })),
          share, retry: won ? null : 'Roll again', next: 'Next season'
        });
      }
      if (S.over === 'lost') S.solved = S.solved.concat([0, 1, 2, 3].filter(g => !S.solved.includes(g)));
      S.tries.forEach(t => { const g = t[0] >> 2; if (t.every(i => i >> 2 === g) && !S.solved.includes(g)) S.solved.push(g); });
      if (S.solved.length === 4 && !S.over) {
        S.over = 'won';
        D20.putSave('bonds', s => { s.done[ctx.level.id] = s.done[ctx.level.id] || { m: wrongs(), at: Date.now() }; });
      }
      draw(); if (S.over) ctx.doneBar(null, { next: 'Next season' });
      if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if (!dead && !busy) draw(); });
      return {
        onKey(k) { if (S.over) return false; if (k === 'ENTER') submit(); else if (k === 'BACK') { sel.pop(); paint(); } else return false; },
        destroy() { dead = true; }
      };
    }
  });
})();
