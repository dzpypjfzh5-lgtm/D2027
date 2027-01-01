/* Box of Doom (Letter Boxed): chain all 12 letters around the Box across 25 Dimension 20 seasons. */
(function () {
  'use strict';
  const { el } = D20; let list = null;
  const levels = () => list || (list = D20_DATA.boxofdoom.map((b, i) => {
    const m = D20.seasonMeta(b.id);
    return { id: b.id, seasonId: b.id, n: i + 1, name: m.name, icon: m.icon, sub: m.hint, group: m.group, b };
  }));

  D20.register({
    id: 'boxofdoom', day: 5, name: 'Box of Doom', nyt: 'in the manner of Letter Boxed',
    tag: 'Chain all twelve letters around the Box', color: '#991b1b', print: ['skull', 'bus'],
    unit: 'Box', files: ['data/boxofdoom.js'], total: D20_DATA.counts.boxofdoom, levels,
    help: '<p>Link the twelve letters around the Box of Doom to spell words until every letter has been used.</p><ul><li>Words must be <b>three letters or longer</b> (and Dimension 20 canon words count too!).</li><li>Consecutive letters must come from <b>different sides</b> of the box.</li><li>Each new word begins with the <b>last letter</b> of the previous word.</li><li>Letters may be reused as often as you like.</li></ul><p>Tap letters, drag between them, or type on a keyboard, then press <b>Enter</b>. Every season’s Box of Doom has a hidden <b>two-word solution</b> featuring an iconic word from that season — or take as many words as you like!</p>',
    mount(ctx) {
      const B = ctx.level.b, dict = new Set(B.words.split(' ')), side = {}, pos = {}, C = [];
      B.sides.forEach((s, k) => [...s].forEach((c, i) => {
        side[c] = k; const t = 90 + i * 90;
        pos[c] = [[t, 40], [320, t], [t, 320], [40, t]][k]; C.push(c);
      }));
      let S = ctx.saved && Array.isArray(ctx.saved.w) ? ctx.saved : { w: [], over: '' };
      let cur = S.w.length ? S.w[S.w.length - 1].slice(-1) : '', drag = false, dragged = false;
      const chain = el('div.bx-chain'), word = el('div.bx-word', { 'aria-live': 'polite' }), box = el('div.bx-box');
      const NS = 'http://www.w3.org/2000/svg', art = document.createElementNS(NS, 'svg');
      art.setAttribute('viewBox', '0 0 360 360'); art.setAttribute('class', 'bx-art'); art.setAttribute('aria-hidden', 'true');
      box.append(art);
      const btn = {};
      C.forEach(c => {
        const b = el('button.bx-l', { 'data-c': c, 'aria-label': c, style: 'left:' + pos[c][0] / 3.6 + '%;top:' + pos[c][1] / 3.6 + '%' }, el('span', { text: c }));
        btn[c] = b; box.append(b);
      });
      ctx.root.append(
        word, chain, el('div.stage', {}, box),
        el('div.row-btns.hide-done.bx-btns', {},
          el('button.btn.ghost', { text: 'Delete', onclick: () => key('BACK') }),
          el('button.btn.ghost', { text: 'Reset', onclick: over }),
          el('button.btn', { text: 'Enter', onclick: () => key('ENTER') }))
      );
      const tools = ctx.tools([{ icon: D20I.bulb, label: 'Hint', fn: hint }]);
      const seg = (w, cls) => { const p = [...w].map(c => pos[c].join(' ')); return p.length > 1 ? '<path class="' + cls + '" d="M' + p.join('L') + '"/>' : ''; };

      function draw() {
        const used = new Set((S.w.join('') + cur).split(''));
        art.innerHTML = '<rect x="58" y="58" width="244" height="244" rx="10" class="bx-paper"/>' + S.w.map(w => seg(w, 'tied')).join('') + seg(cur, 'live');
        C.forEach(c => {
          const b = btn[c];
          b.classList.toggle('used', used.has(c));
          b.classList.toggle('last', cur.slice(-1) === c && !S.over);
          b.classList.toggle('off', !!cur && !S.over && side[cur.slice(-1)] === side[c] && cur.slice(-1) !== c);
        });
        word.textContent = S.over ? '' : cur || ' ';
        chain.textContent = S.w.length ? S.w.join(' – ') : S.over ? '' : ctx.level.icon + ' Use all 12 letters — 2 words will conquer the Box!';
      }
      function add(c) {
        const last = cur.slice(-1);
        if (last && side[last] === side[c]) { if (last !== c) D20.toast('Same side of the Box!'); return false; }
        if (cur.length > 20) return false;
        cur += c; draw(); return true;
      }
      function enter() {
        const w = cur;
        if (w.length < 3) return D20.toast('Three letters or more');
        const no = m => { D20.toast(m); word.classList.remove('shake'); void word.offsetWidth; word.classList.add('shake'); };
        if (S.w.includes(w)) return no('Already used');
        if (!dict.has(w)) return no('Not in the Box word list');
        S.w.push(w); cur = w.slice(-1);
        if (new Set(S.w.join('')).size === 12) S.over = 'won';
        ctx.save(S); draw(); if (S.over) end();
      }
      function key(k) {
        if (S.over) return false;
        if (k === 'ENTER') return enter();
        if (k === 'BACK') {
          if (cur.length > 1 || (cur && !S.w.length)) cur = cur.slice(0, -1);
          else if (S.w.length) { cur = S.w.pop(); ctx.save(S); }
          return draw();
        }
        if (/^[A-Z]$/.test(k)) { if (btn[k]) add(k); return; }
        return false;
      }
      function over() {
        if (S.over) return;
        const go = () => { S.w = []; cur = ''; ctx.save(S); draw(); };
        S.w.length > 1 ? D20.confirm('Clear the Box?', 'This removes every word you’ve chained so far.', 'Clear it', go) : go();
      }
      function hint() {
        if (S.over) return;
        const [a, b] = B.sol, h = S.h || 0;
        const L = [
          'A two-word solution starts with ' + a[0] + ' (' + a.length + ' letters), then a ' + b.length + '-letter word.',
          'The first word starts ' + a.slice(0, Math.ceil(a.length / 2)) + '…',
          'Brennan’s Box of Doom pair: ' + a + ' – ' + b + '.'
        ];
        const body = el('div'), show = () => {
          body.innerHTML = '';
          L.slice(0, S.h).forEach(t => body.append(el('p', { text: t, style: 'margin:.45rem 0' })));
          if (S.h < 3) body.append(el('div.row-btns', {}, el('button.btn.ghost', { text: S.h === 2 ? 'Reveal the pair' : 'Give me a bit more', onclick: () => { S.h++; ctx.save(S); show(); } })));
        };
        S.h = Math.max(1, h); ctx.save(S); show(); D20.sheet('Box of Doom Hint', body);
      }

      const near = e => {
        const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 360, y = (e.clientY - r.top) / r.height * 360;
        let best = null, d = drag && dragged ? 27 : 34;
        C.forEach(c => { const q = Math.hypot(pos[c][0] - x, pos[c][1] - y); if (q < d) { d = q; best = c; } });
        return best;
      };
      box.addEventListener('pointerdown', e => {
        if (S.over || e.button) return; const c = near(e); if (!c) return;
        e.preventDefault(); try { box.setPointerCapture(e.pointerId); } catch (_) {}
        drag = true; dragged = false; if (cur.slice(-1) !== c) add(c);
      });
      box.addEventListener('pointermove', e => {
        if (!drag) return; dragged = true; const c = near(e);
        if (!c || c === cur.slice(-1)) return;
        if (side[c] !== side[cur.slice(-1)]) add(c);
      });
      ['pointerup', 'pointercancel'].forEach(t => box.addEventListener(t, () => { drag = false; }));
      box.addEventListener('click', e => { if (e.detail === 0) { const b = e.target.closest('.bx-l'); if (b && !S.over) add(b.dataset.c); } });

      function end() {
        tools[0].el.disabled = true;
        const n = S.w.length, sol = B.sol.join(' – '), same = S.w.join(' – ') === sol;
        const best = (ctx.done || {}).n;
        ctx.finish({
          record: { n: best ? Math.min(best, n) : n },
          title: n === 1 ? 'ONE WORD?! Nat 20!' : n === 2 ? 'Box of Doom conquered in 2!' : 'Box of Doom cleared!',
          body: el('div', {},
            el('p.big', { text: S.w.join(' – ') }),
            el('p.muted', { text: n + (n === 1 ? ' word' : ' words') + '. ' + (same ? 'You found the exact signature season pair!' : 'Our signature two-word solution was ' + sol + '.') })),
          share: 'D2027 Box of Doom · ' + ctx.level.name + '\n🎲 Conquered in ' + n + (n === 1 ? ' word' : ' words'),
          retry: n > 2 ? 'Try for fewer' : null, next: 'Next season'
        });
      }
      draw(); if (S.over) { tools[0].el.disabled = true; ctx.doneBar(null, { next: 'Next season' }); }
      return { onKey: key };
    }
  });
})();
