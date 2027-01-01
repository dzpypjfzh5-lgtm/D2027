#!/usr/bin/env node
/* Static validation suite for D2027: verifies all 8 puzzle datasets, 25 season IDs,
   crossword connectivity/clues/enumerations, Strands grids, Box of Doom solutions,
   Um Actually answer bounds, SW file list, and zero nycrimesmas storage/cache leakage. */
'use strict';
const fs = require('fs');
const path = require('path');

global.window = global;
const ROOT = path.join(__dirname, '..');
const SEASONS = require(path.join(ROOT, 'data/seasons'));
require(path.join(ROOT, 'data/index'));
require(path.join(ROOT, 'data/wordle'));
require(path.join(ROOT, 'data/connections'));
require(path.join(ROOT, 'data/mini'));
require(path.join(ROOT, 'data/dome'));
require(path.join(ROOT, 'data/strands'));
require(path.join(ROOT, 'data/boxofdoom'));
require(path.join(ROOT, 'data/umactually'));
require(path.join(ROOT, 'data/quotes'));

const D = global.D20_DATA;
const seasonIds = SEASONS.map(s => s.id);
let errors = 0;
const fail = msg => { errors++; console.error('FAIL:', msg); };
const ok = msg => console.log('PASS:', msg);

// 1. Seasons roster
if (SEASONS.length !== 25) fail(`Expected 25 seasons, got ${SEASONS.length}`);
if (new Set(seasonIds).size !== 25) fail('Duplicate season IDs');
ok(`25 canonical seasons (${SEASONS.filter(s => s.group === 'Intrepid Heroes').length} Intrepid Heroes, ${SEASONS.filter(s => s.group === 'Side Quests').length} Side Quests, ${SEASONS.filter(s => s.group === 'Dropout & Bonus').length} Dropout & Bonus)`);

function checkSeasonAlign(label, arr) {
  if (!Array.isArray(arr) || arr.length !== 25) { fail(`${label}: expected 25 items, got ${arr && arr.length}`); return; }
  const ids = arr.map(x => x.id);
  seasonIds.forEach((id, i) => { if (ids[i] !== id) fail(`${label}[${i}]: expected id ${id}, got ${ids[i]}`); });
}

// 2. Roll for Word (Wordle)
checkSeasonAlign('wordle', D.wordle);
const seenWords = new Set();
let totalW = 0;
D.wordle.forEach(c => {
  const words = c.words.trim().split(/\s+/);
  if (words.length !== 30) fail(`wordle ${c.id}: expected 30 words, got ${words.length}`);
  const lenCounts = {};
  let noted = 0;
  words.forEach(w => {
    if (!/^[A-Z]{4,8}$/.test(w)) fail(`wordle ${c.id}: invalid word "${w}"`);
    if (seenWords.has(w)) fail(`wordle ${c.id}: duplicate word "${w}"`);
    seenWords.add(w);
    lenCounts[w.length] = (lenCounts[w.length] || 0) + 1;
    if (c.notes && c.notes[w]) noted++;
    totalW++;
  });
  if (noted < 6) fail(`wordle ${c.id}: expected at least 6 lore notes, got ${noted}`);
  [4, 5, 6, 7, 8].forEach(l => { if (lenCounts[l] !== 6) fail(`wordle ${c.id}: expected 6 words of length ${l}, got ${lenCounts[l] || 0}`); });
});
ok(`Roll for Word: ${totalW} unique words with lore notes across 25 seasons`);

// 3. Party Bonds (Connections)
checkSeasonAlign('connections', D.connections);
let totalTiles = 0;
D.connections.forEach(b => {
  if (!Array.isArray(b.g) || b.g.length !== 4) { fail(`connections ${b.id}: must have 4 groups`); return; }
  const seen = new Set();
  b.g.forEach((g, gi) => {
    if (!g.n || !Array.isArray(g.w) || g.w.length !== 4) fail(`connections ${b.id} g${gi}: invalid group`);
    g.w.forEach(w => {
      const k = w.trim().toUpperCase();
      if (!k) fail(`connections ${b.id} g${gi}: empty tile`);
      if (seen.has(k)) fail(`connections ${b.id}: duplicate tile "${w}"`);
      seen.add(k); totalTiles++;
    });
  });
});
ok(`Party Bonds: ${D.connections.length} boards, ${totalTiles} tiles`);

// 4. Crosswords (The Mini & The Dome)
function checkCrosswords(name, expectedSize) {
  const arr = D[name];
  checkSeasonAlign(name, arr);
  let totalClues = 0;
  const wordSets = [];
  arr.forEach(p => {
    if (p.w !== expectedSize || p.h !== expectedSize) fail(`${name} ${p.id}: expected ${expectedSize}x${expectedSize}`);
    if (p.g.length !== p.w * p.h) fail(`${name} ${p.id}: grid length mismatch`);
    const W = p.w, H = p.h, g = p.g;
    const block = i => g[i] === '#';
    const at = (x, y) => x < 0 || y < 0 || x >= W || y >= H || block(y * W + x) ? -1 : y * W + x;
    // Connectivity
    const start = [...g].findIndex(c => c !== '#');
    const vis = new Set([start]), q = [start];
    while (q.length) {
      const c = q.pop(), x = c % W, y = (c / W) | 0;
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const k = at(x + dx, y + dy);
        if (k >= 0 && !vis.has(k)) { vis.add(k); q.push(k); }
      }
    }
    const openCount = [...g].filter(c => c !== '#').length;
    if (vis.size !== openCount) fail(`${name} ${p.id}: disconnected grid (${vis.size}/${openCount})`);
    // Slots & clues
    let n = 0; const seen = new Set();
    const mapA = new Map(p.a.map(x => [x[0], x])), mapD = new Map(p.d.map(x => [x[0], x]));
    let slotA = 0, slotD = 0;
    for (let i = 0; i < W * H; i++) {
      if (block(i)) continue;
      const x = i % W, y = (i / W) | 0;
      const sa = at(x - 1, y) < 0 && at(x + 1, y) >= 0;
      const sd = at(x, y - 1) < 0 && at(x, y + 1) >= 0;
      if (sa || sd) n++;
      const verifySlot = (dir, cells, map) => {
        const word = cells.map(c => g[c]).join('');
        if (word.length < 3) fail(`${name} ${p.id} ${n}${dir}: word too short (${word})`);
        if (seen.has(word)) fail(`${name} ${p.id}: duplicate word ${word}`);
        seen.add(word);
        const cl = map.get(n);
        if (!cl) { fail(`${name} ${p.id}: missing clue for ${n}${dir} (${word})`); return; }
        const [, text, en] = cl;
        if (!text || text.length < 3) fail(`${name} ${p.id} ${n}${dir}: empty/tiny clue`);
        if (text.toUpperCase().split(/[^A-Z]+/).includes(word)) fail(`${name} ${p.id} ${n}${dir}: clue contains answer "${word}"`);
        const sum = String(en).split(/[^0-9]+/).reduce((a, b) => a + (+b || 0), 0);
        if (sum !== word.length) fail(`${name} ${p.id} ${n}${dir}: enumeration "${en}" != ${word.length} (${word})`);
        totalClues++;
      };
      if (sa) { slotA++; const c = []; for (let k = x; at(k, y) >= 0; k++) c.push(y * W + k); verifySlot('A', c, mapA); }
      if (sd) { slotD++; const c = []; for (let k = y; at(x, k) >= 0; k++) c.push(k * W + x); verifySlot('D', c, mapD); }
    }
    if (slotA !== p.a.length) fail(`${name} ${p.id}: across clue count ${p.a.length} != ${slotA}`);
    if (slotD !== p.d.length) fail(`${name} ${p.id}: down clue count ${p.d.length} != ${slotD}`);
    wordSets.forEach(o => {
      const shared = [...seen].filter(w => o.words.has(w));
      if (shared.length * 2 >= seen.size) fail(`${name} ${p.id}: near-duplicate of ${o.id} (shares ${shared.length}/${seen.size} words)`);
    });
    wordSets.push({ id: p.id, words: seen });
  });
  ok(`${name}: ${arr.length} ${expectedSize}x${expectedSize} grids, ${totalClues} verified clues`);
}
checkCrosswords('mini', 5);
checkCrosswords('dome', 11);

// 5. Strands of Fate
checkSeasonAlign('strands', D.strands);
D.strands.forEach(t => {
  if (t.grid.length !== 48) fail(`strands ${t.id}: grid length != 48`);
  const all = [t.s].concat(t.w);
  const used = new Set();
  all.forEach((entry, idx) => {
    const spelled = entry.p.map(c => t.grid[c]).join('');
    if (spelled !== entry.w) fail(`strands ${t.id}: path spells ${spelled} != ${entry.w}`);
    for (let i = 1; i < entry.p.length; i++) {
      const a = entry.p[i - 1], b = entry.p[i];
      if (Math.abs(a % 6 - b % 6) > 1 || Math.abs((a / 6 | 0) - (b / 6 | 0)) > 1) fail(`strands ${t.id}: non-adjacent step in ${entry.w}`);
    }
    entry.p.forEach(c => { if (used.has(c)) fail(`strands ${t.id}: overlapping cell ${c}`); used.add(c); });
    if (idx === 0) {
      const rows = entry.p.map(c => (c / 6) | 0), cols = entry.p.map(c => c % 6);
      const spans = (rows.includes(0) && rows.includes(7)) || (cols.includes(0) && cols.includes(5));
      if (!spans) fail(`strands ${t.id}: Spangram ${entry.w} does not span opposite edges`);
    }
  });
  if (used.size !== 48) fail(`strands ${t.id}: covers ${used.size}/48 cells`);
  if (!t.hints || t.hints.split(' ').length < 50) fail(`strands ${t.id}: too few hint words`);
});
ok(`Strands of Fate: ${D.strands.length} 6x8 Hamiltonian grids verified`);

// 6. Box of Doom (Letter Boxed)
checkSeasonAlign('boxofdoom', D.boxofdoom);
D.boxofdoom.forEach(b => {
  if (!Array.isArray(b.sides) || b.sides.length !== 4 || b.sides.some(s => s.length !== 3)) fail(`boxofdoom ${b.id}: invalid sides`);
  const letters = b.sides.join('');
  if (new Set(letters).size !== 12) fail(`boxofdoom ${b.id}: does not have 12 unique letters`);
  const side = {}; b.sides.forEach((s, k) => [...s].forEach(c => { side[c] = k; }));
  const dict = new Set(b.words.split(' '));
  if (!Array.isArray(b.sol) || b.sol.length !== 2) fail(`boxofdoom ${b.id}: invalid 2-word solution`);
  const [w1, w2] = b.sol;
  if (!dict.has(w1) || !dict.has(w2)) fail(`boxofdoom ${b.id}: solution words not in dict (${w1}, ${w2})`);
  if (w1.slice(-1) !== w2[0]) fail(`boxofdoom ${b.id}: solution chain broken (${w1} -> ${w2})`);
  if (new Set(w1 + w2).size !== 12) fail(`boxofdoom ${b.id}: solution covers ${new Set(w1 + w2).size}/12 letters`);
  [w1, w2].forEach(w => {
    for (let i = 1; i < w.length; i++) if (side[w[i - 1]] === side[w[i]]) fail(`boxofdoom ${b.id}: same-side jump in ${w}`);
  });
});
ok(`Box of Doom: ${D.boxofdoom.length} boxes with verified 2-word solutions`);

// 7. Um, Actually...
checkSeasonAlign('umactually', D.umactually);
let totalUm = 0;
D.umactually.forEach(d => {
  if (!Array.isArray(d.q) || d.q.length !== 5) fail(`umactually ${d.id}: expected 5 questions`);
  d.q.forEach((q, qi) => {
    if (!q.s || q.s.length < 20) fail(`umactually ${d.id} q${qi}: statement too short`);
    if (!Array.isArray(q.opts) || q.opts.length !== 4) fail(`umactually ${d.id} q${qi}: expected 4 options`);
    if (typeof q.a !== 'number' || q.a < 0 || q.a > 3) fail(`umactually ${d.id} q${qi}: invalid answer index ${q.a}`);
    if (!q.why || q.why.length < 10) fail(`umactually ${d.id} q${qi}: missing explanation`);
    totalUm++;
  });
});
ok(`Um, Actually...: ${D.umactually.length} decks, ${totalUm} lore statements`);

// 8. Quote the Dome
checkSeasonAlign('quotes', D.quotes);
let totalQuotes = 0;
D.quotes.forEach(d => {
  if (!Array.isArray(d.q) || d.q.length !== 5) fail(`quotes ${d.id}: expected 5 quotes`);
  d.q.forEach((q, qi) => {
    if (!q.q || q.q.length < 6) fail(`quotes ${d.id} q${qi}: quote too short`);
    if (!Array.isArray(q.opts) || q.opts.length !== 4) fail(`quotes ${d.id} q${qi}: expected 4 options`);
    if (typeof q.a !== 'number' || q.a < 0 || q.a > 3) fail(`quotes ${d.id} q${qi}: invalid answer index ${q.a}`);
    if (!q.ctx || q.ctx.length < 10) fail(`quotes ${d.id} q${qi}: missing context`);
    totalQuotes++;
  });
});
ok(`Quote the Dome: ${D.quotes.length} decks, ${totalQuotes} iconic quotes`);

// Who plays whom, for the seasons where this deck once had it wrong. Checks both 'Character (Actor)' and 'Actor (Character)'.
const CAST = {
  shriek: { 'Megan': 'Ally Beardsley', 'Tuti': 'Lily Du', 'Seven': 'Dani Fernandez', 'Terry': 'Ify Nwadiwe' },
  coffin: { 'Wetzel': 'Carlos Luna', 'Aleksandr': 'Izzy Roland', 'Squing': 'Zac Oyama', 'May Wong': 'Erika Ishii' },
  mentopolis: { 'Imelda': 'Siobhan Thompson', 'Anastasia': 'Danielle Radford', 'The Fix': 'Hank Green', 'Hunch': 'Mike Trapp', 'Conrad': 'Alex Song-Xia', 'Dan Fucks': 'Freddie Wong' },
  gladlands: { 'Quinn': 'Ally Beardsley', 'Tess': 'Kimia Behpoornia', 'Poppy': 'Oscar Montoya', 'Herbie': 'Oscar Montoya', 'Kokomo': 'Jacob Wysocki', 'Connor Kawasaki': 'Zac Oyama', 'Hugi': 'Vic Michaelis' },
  toylight: { 'Cutie Pie': 'Emily Axford', 'Calypso': 'Ally Beardsley', 'Constance': 'Siobhan Thompson', 'Baba': 'Siobhan Thompson', 'Wyon': 'Lou Wilson', 'Pimploe': 'Lou Wilson', 'Tinsley': 'Zac Oyama', 'Clyde': 'Brian Murphy' },
  dadq: { 'Gertrude': 'Bob the Drag Queen', 'Princess': 'Alaska Thunderfuck', 'Twyla': 'Jujubee', 'Troyánn': 'Monét X Change' },
  acofaf: { 'Rue': 'Oscar Montoya', 'BINX': 'Surena Marie', 'Gwyndolin': 'Surena Marie', 'Prince Andhera': 'Omar Najam' }
};
let castChecked = 0;
// "Drago & Wetzel (Jasmine Bhullar & Carlos Luna)" is checked as two people.
const people = o => {
  const m = o.match(/^(.+?) \((.+)\)$/); if (!m) return [o];
  const a = m[1].split(' & '), b = m[2].split(' & ');
  return a.length > 1 && a.length === b.length ? a.map((x, i) => `${x} (${b[i]})`) : [o];
};
D.quotes.forEach(d => d.q.forEach((q, qi) => q.opts.flatMap(people).forEach(o => {
  const m = o.match(/^(.+?) \((.+)\)$/), cast = CAST[d.id]; if (!m || !cast) return;
  for (const c in cast) {
    const [who, as] = m[1].startsWith(c) ? [m[2], m[1]] : m[2].startsWith(c) ? [m[1], m[2]] : [];
    if (!who) continue;
    castChecked++; if (who !== cast[c]) fail(`quotes ${d.id} q${qi}: "${o}", but ${cast[c]} plays ${as}`);
  }
})));
ok(`Quote the Dome casting: ${castChecked} options agree with the cast list`);

// The right answer must not stand out by its shape: chance is about 31 of 125, and it was 115 before the options were rewritten.
const longest = D.umactually.reduce((n, d) => n + d.q.filter(q => q.opts[q.a].length >= Math.max(...q.opts.map(o => o.length))).length, 0);
if (longest > totalUm * 0.36) fail(`Um, Actually: the correct option is the longest in ${longest} of ${totalUm} questions, which gives the answer away`);
D.umactually.forEach(d => d.q.forEach((q, qi) => q.opts.forEach(o => {
  if (/\(|!$/.test(o)) fail(`umactually ${d.id} q${qi}: "${o}" has brackets or a closing "!"; move the extra detail to why`);
})));
ok(`Um, Actually options: the correct one is longest in ${longest} of ${totalUm}, with no brackets or closing exclamation marks`);

// 9. Index counts match
const C = D.counts;
if (C.wordle !== totalW || C.mini !== 25 || C.dome !== 25 || C.boxofdoom !== 25 || C.bonds !== 25 || C.strands !== 25 || C.umactually !== 25 || C.umquestions !== totalUm || C.quotes !== 25 || C.quotecount !== totalQuotes) {
  fail(`data/index.js counts mismatch: ${JSON.stringify(C)}`);
} else ok(`data/index.js counts match (${JSON.stringify(C)})`);

// 10. Service worker file existence & namespace isolation
const swText = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const filesMatch = swText.match(/const FILES = \[([\s\S]*?)\];/);
if (!filesMatch) fail('sw.js: could not parse FILES');
else {
  const swFiles = [...filesMatch[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  swFiles.forEach(f => {
    if (f === './') return;
    if (!fs.existsSync(path.join(ROOT, f))) fail(`sw.js lists missing file: ${f}`);
  });
  const needed = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|png|svg|webmanifest|woff2))"/g)].map(m => m[1].replace(/^\.\//, ''))
    .concat(fs.readdirSync(path.join(ROOT, 'data')).filter(f => f.endsWith('.js')).map(f => 'data/' + f), fs.readdirSync(path.join(ROOT, 'js/games')).map(f => 'js/games/' + f));
  needed.forEach(f => { if (!swFiles.includes(f)) fail(`sw.js does not cache ${f}, so it will be missing offline`); });
  ok(`sw.js lists ${swFiles.length} valid cached assets, including everything the page loads`);
}
if (/cm:|crimesmas-/i.test(swText + fs.readFileSync(path.join(ROOT, 'js/core.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'))) {
  fail('Found nycrimesmas cm:/crimesmas- leakage in core/index/sw!');
} else ok('Storage (d20:) & Service Worker (d2027-) namespaces are cleanly isolated');

if (errors) { console.error(`\nFAILED with ${errors} error(s)`); process.exit(1); }
console.log('\nALL STATIC VALIDATION CHECKS PASSED!');
