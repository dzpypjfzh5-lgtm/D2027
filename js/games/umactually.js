/* Um, Actually...: 25 season decks x 5 lore statements (125 total). Spot the sneaky mistake & buzz in! */
(function () {
  'use strict';
  const { el } = D20, LETTERS = ['A', 'B', 'C', 'D'];
  let list = null;
  const levels = () => list || (list = D20_DATA.umactually.map((d, i) => {
    const m = D20.seasonMeta(d.id);
    return { id: d.id, seasonId: d.id, n: i + 1, name: m.name, icon: m.icon, sub: d.q.length + ' statements · ' + m.hint, group: m.group, d };
  }));
  const starsFor = rec => !rec ? 0 : rec.score >= 5 ? 3 : rec.score >= 4 ? 2 : rec.score >= 3 ? 1 : 0;

  D20.register({
    id: 'umactually', day: 7, name: 'Um, Actually...', nyt: 'inspired by Dropout’s Um, Actually',
    tag: 'Spot the sneaky lore mistake & buzz in', color: '#b45309', print: ['buzzer', 'd20'],
    unit: 'Episode', files: ['data/umactually.js'], total: D20_DATA.counts.umactually, levels,
    stars: starsFor,
    help: '<p>Every statement about a Dimension 20 or Dropout season has <b>one sneaky factual error</b> hidden inside it — just like the show!</p><ul><li>Read the statement carefully, then buzz in by picking the one true <b>“Um, actually...”</b> correction.</li><li>Five statements per season (125 statements in total!).</li><li>Score <b>3/5</b> for 1 star, <b>4/5</b> for 2 stars, and a spotless <b>5/5</b> for all 3 stars (and a pedantic point from Mike Trapp & Ify Nwadiwe!).</li><li>On a keyboard, press <b>1–4</b> (or <b>A–D</b>) to buzz in, and <b>Enter</b> to advance.</li></ul>',
    mount(ctx) {
      const Q = ctx.level.d.q;
      let S = ctx.saved && Array.isArray(ctx.saved.ans) ? ctx.saved : { i: 0, ans: [], over: '' };
      if (S.i >= Q.length && !S.over) S.i = Q.length - 1;
      const hud = el('div.um-hud'), wrap = el('div.um-wrap');
      ctx.root.classList.add('um');
      ctx.root.append(hud, wrap);
      ctx.tools([{ icon: D20I.restart, label: 'Replay season', fn: () => D20.confirm('Replay this episode?', 'Your answers for ' + ctx.level.name + ' will be reset.', 'Replay', ctx.restart) }]);

      const scoreOf = () => S.ans.filter((pick, idx) => pick === Q[idx].a).length;

      function draw() {
        const idx = Math.min(S.i, Q.length - 1), q = Q[idx], picked = S.ans[idx];
        const answered = picked !== undefined;
        hud.innerHTML = '';
        const pips = el('div.um-pips', { 'aria-label': 'Question ' + (idx + 1) + ' of ' + Q.length },
          Q.map((_, k) => {
            const cls = S.ans[k] !== undefined ? (S.ans[k] === Q[k].a ? 'ok' : 'no') : (k === idx ? 'cur' : '');
            return el('i', { cls });
          }));
        hud.append(pips, el('span.um-score', { html: 'Points: <b>' + scoreOf() + '</b>/' + Q.length }));

        wrap.innerHTML = '';
        wrap.append(el('div.um-card', {}, el('p.um-stmt', { text: D20.typo(q.s) })));

        const opts = el('div.um-opts', {}, q.opts.map((opt, oi) => {
          let cls = '';
          if (answered) {
            if (oi === q.a) cls = 'ok';
            else if (oi === picked) cls = 'no';
            else cls = 'dim';
          }
          return el('button.um-opt', {
            cls, disabled: answered,
            onclick: () => choose(oi)
          }, el('b', { text: LETTERS[oi] }), el('span', { text: D20.typo(opt) }));
        }));
        wrap.append(opts);

        if (answered) {
          const right = picked === q.a;
          wrap.append(
            el('div.um-why', {},
              el('strong', { text: right ? '🛎️ Point! You didn’t forget to say “Um, actually!”' : '❌ No point — here’s the real lore:' }),
              el('p', { text: D20.typo(q.why) })),
            !S.over ? el('div.um-nav', {}, el('button.btn', {
              text: idx + 1 < Q.length ? 'Next statement' : 'See final score',
              onclick: advance
            })) : null
          );
        }
      }

      function choose(oi) {
        const idx = S.i;
        if (S.over || S.ans[idx] !== undefined) return;
        S.ans[idx] = oi;
        ctx.save(S);
        draw();
      }

      function advance() {
        if (S.over || S.ans[S.i] === undefined) return;
        if (S.i + 1 < Q.length) {
          S.i++; ctx.save(S); draw();
          wrap.scrollTo({ top: 0, behavior: D20.reduced() ? 'auto' : 'smooth' });
        } else {
          S.over = 'done'; ctx.save(S); draw(); end();
        }
      }

      function emojiLine() {
        return S.ans.map((p, k) => p === Q[k].a ? '🟡' : '⬛').join('');
      }

      function end() {
        const sc = scoreOf(), st = starsFor({ score: sc }), prev = (ctx.done || {}).score || 0;
        const won = sc >= 3;
        const title = sc === 5 ? 'Shiny Question Master!' : sc === 4 ? 'Pedantic Excellence!' : sc === 3 ? 'Solid Points!' : 'No Point — Forgot “Um, Actually”!';
        ctx.finish({
          won, stars: st,
          record: { score: Math.max(prev, sc) },
          title,
          body: el('div', {},
            el('p.big', { text: sc + ' / ' + Q.length + ' points' }),
            el('p.emoji', { text: emojiLine() }),
            el('p.muted', { text: sc === 5 ? 'Every single sneaky error caught. Mike Trapp and Ify Nwadiwe salute you!' : won ? 'Nice buzzer reflexes! Replay anytime to chase 5/5.' : 'Score at least 3/5 to clear this episode — give it another spin!' })),
          share: 'D2027 Um, Actually... · ' + ctx.level.name + '\n' + emojiLine() + ' (' + sc + '/' + Q.length + ')',
          retry: sc < 5 ? 'Replay episode' : null,
          next: 'Next season',
          delay: 350
        });
      }

      draw();
      if (S.over) ctx.doneBar(null, { next: 'Next season' });
      return {
        onKey(k) {
          if (S.over) return false;
          const idx = S.i, answered = S.ans[idx] !== undefined;
          if (!answered) {
            const m = { '1': 0, '2': 1, '3': 2, '4': 3, A: 0, B: 1, C: 2, D: 3 };
            if (k in m) { choose(m[k]); return; }
          } else if (k === 'ENTER' || k === ' ') { advance(); return; }
          return false;
        }
      };
    }
  });
})();
