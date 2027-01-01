// Generates 25 Mini Crosswords (5x5, data/mini.js) and 25 Large Crosswords (11x11, data/dome.js),
// one per Dimension 20 / Dropout season, using ONLY handcrafted clues from tools/d20-lexicon.js & tools/general-clues.js.
'use strict';
const fs = require('fs');
const path = require('path');
const SEASONS = require('../data/seasons');
const SEASON_LEX = require('./d20-lexicon');
const GEN = require('./general-clues');

let seed = 2027;
const rnd = () => {
  seed |= 0; seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const ri = n => Math.floor(rnd() * n);
const shuffle = a => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = ri(i + 1); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
};

// Build global lookup maps for clues & enumerations
const ALL_D20 = new Map(); // word -> { clue, enumStr, seasons: Set }
const SEASON_WORDS = {};   // sid -> Map(word -> { clue, enumStr })
for (const [sid, entries] of Object.entries(SEASON_LEX)) {
  SEASON_WORDS[sid] = new Map();
  for (const [rawW, clue, enumStr] of entries) {
    const w = rawW.toUpperCase().replace(/[^A-Z]/g, '');
    if (w.length < 3 || w.length > 11) continue;
    SEASON_WORDS[sid].set(w, { clue, enumStr });
    if (!ALL_D20.has(w)) ALL_D20.set(w, { clue, enumStr, seasons: new Set([sid]) });
    else ALL_D20.get(w).seasons.add(sid);
  }
}

const ENUM_GEN = {
  HALFBAKED: '4-5',
  ROLLINGDICE: '7,4',
  SKELETONKEY: '8,3',
  WELLMEANING: '4-7',
  DREAMTEAM: '5,4',
  FIREBREATH: '4,6',
  GHOSTSTORY: '5,5',
  HOCUSPOCUS: '5,5',
  LAUGHTRACK: '5,5'
};

function clueFor(word, sid, clueUseCount) {
  const sw = SEASON_WORDS[sid] && SEASON_WORDS[sid].get(word);
  if (sw) return { clue: sw.clue, e: sw.enumStr || String(word.length), tier: 2 };
  const d20 = ALL_D20.get(word);
  if (d20) return { clue: d20.clue, e: d20.enumStr || String(word.length), tier: 1 };
  const g = GEN[word];
  if (g && g.length) {
    const idx = (clueUseCount[word] || 0) % g.length;
    clueUseCount[word] = (clueUseCount[word] || 0) + 1;
    return { clue: g[idx], e: ENUM_GEN[word] || String(word.length), tier: 0 };
  }
  return null;
}

class Index {
  constructor(by) {
    this.by = {};
    for (const n in by) {
      const words = [...by[n].entries()];
      const pos = Array.from({ length: +n }, () => ({}));
      words.forEach(([w], i) => {
        for (let p = 0; p < +n; p++) (pos[p][w[p]] || (pos[p][w[p]] = new Set())).add(i);
      });
      this.by[n] = { words, pos };
    }
  }
  match(pat) {
    const L = this.by[pat.length];
    if (!L) return [];
    const sets = [];
    for (let i = 0; i < pat.length; i++) {
      if (pat[i] !== '.') {
        const s = L.pos[i][pat[i]];
        if (!s) return [];
        sets.push(s);
      }
    }
    if (!sets.length) return L.words;
    sets.sort((a, b) => a.size - b.size);
    const out = [];
    for (const i of sets[0]) if (sets.every(s => s.has(i))) out.push(L.words[i]);
    return out;
  }
}

function slots(mask, w, h) {
  const out = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (mask[y * w + x]) continue;
    if ((x === 0 || mask[y * w + x - 1]) && x + 1 < w && !mask[y * w + x + 1]) {
      const c = []; for (let i = x; i < w && !mask[y * w + i]; i++) c.push(y * w + i);
      out.push({ d: 'A', c });
    }
    if ((y === 0 || mask[(y - 1) * w + x]) && y + 1 < h && !mask[(y + 1) * w + x]) {
      const c = []; for (let i = y; i < h && !mask[i * w + x]; i++) c.push(i * w + x);
      out.push({ d: 'D', c });
    }
  }
  return out;
}

function connected(mask, w, h) {
  const s = mask.findIndex(v => !v);
  if (s < 0) return false;
  const seen = new Set([s]), q = [s];
  while (q.length) {
    const c = q.pop(), x = c % w, y = (c / w) | 0;
    for (const [a, b] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
      if (a >= 0 && b >= 0 && a < w && b < h) {
        const k = b * w + a;
        if (!mask[k] && !seen.has(k)) { seen.add(k); q.push(k); }
      }
    }
  }
  return seen.size === mask.filter(v => !v).length;
}

const MINI_MASKS = [
  '#....|.....|.....|.....|....#',
  '#...#|.....|.....|.....|#...#',
  '##...|#....|.....|....#|...##',
  '#....|#....|.....|....#|....#',
  '....#|.....|.....|.....|#....',
  '...##|....#|.....|#....|##...',
  '##...|.....|.....|.....|...##',
  '..#..|.....|.....|.....|..#..',
  '#....|.....|..#..|.....|....#',
  '....#|.....|..#..|.....|#....'
].map(s => [...s.replace(/\|/g, '')].map(c => c === '#' ? 1 : 0));

function domeMask() {
  const n = 11;
  for (;;) {
    const m = Array(n * n).fill(0), off = ri(2);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (y % 2 !== off && x % 2 !== off) m[y * n + x] = 1;
    const extra = 3 + ri(4);
    for (let k = 0; k < extra; k++) { const c = ri(n * n); m[c] = 1; m[n * n - 1 - c] = 1; }
    const sl = slots(m, n, n);
    if (!connected(m, n, n)) continue;
    const lens = sl.map(s => s.c.length);
    if (Math.min(...lens) < 3) continue;
    const cover = new Map();
    sl.forEach(s => s.c.forEach(c => cover.set(c, (cover.get(c) || 0) + 1)));
    if (cover.size !== m.filter(v => !v).length) continue;
    if (sl.some(s => s.c.filter(c => cover.get(c) === 2).length < Math.floor(s.c.length / 2))) continue;
    if (sl.length < 18 || sl.length > 24) continue;
    if (lens.filter(l => l === 3).length > 3) continue;
    if (Math.max(...lens) < 8) continue;
    return m;
  }
}

function buildIndexForSeason(sid, maxLen, globalUseCount) {
  const by = {};
  const add = (w, s) => {
    if (w.length < 3 || w.length > maxLen) return;
    const l = by[w.length] || (by[w.length] = new Map());
    if (!l.has(w) || l.get(w) < s) l.set(w, s);
  };
  for (const w of Object.keys(GEN)) {
    const u = globalUseCount[w] || 0;
    let s = 1 / (1 + u * 1.4);
    if (/S$/.test(w) && !/SS$/.test(w)) s *= 0.45;
    add(w, s);
  }
  for (const w of ALL_D20.keys()) {
    const u = globalUseCount[w] || 0;
    add(w, 6 / (1 + u * 1.5));
  }
  const sw = SEASON_WORDS[sid];
  if (sw) {
    for (const w of sw.keys()) add(w, 55);
  }
  return new Index(by);
}

function fillGrid(mask, n, idx, budget, force) {
  const sl = slots(mask, n, n);
  const cellSlots = {};
  sl.forEach((s, i) => s.c.forEach(c => (cellSlots[c] || (cellSlots[c] = [])).push(i)));
  const grid = Array(n * n).fill('.');
  const val = Array(sl.length).fill(null);
  let steps = 0;
  const pat = s => s.c.map(c => grid[c]).join('');

  for (const w of force || []) {
    const i = shuffle([...sl.keys()]).find(
      idxSlot => !val[idxSlot] && sl[idxSlot].c.length === w.length &&
      sl[idxSlot].c.every((c, k) => grid[c] === '.' || grid[c] === w[k])
    );
    if (i === undefined) return null;
    sl[i].c.forEach((c, k) => { grid[c] = w[k]; });
    val[i] = w;
  }

  // Quick check after forcing
  for (let i = 0; i < sl.length; i++) if (!val[i] && !idx.match(pat(sl[i])).length) return null;

  function rec(left) {
    if (!left) return true;
    if (++steps > budget) return false;
    let bi = -1, bm = null;
    for (let i = 0; i < sl.length; i++) {
      if (!val[i]) {
        const m = idx.match(pat(sl[i]));
        if (!m.length) return false;
        if (!bm || m.length < bm.length || (m.length === bm.length && sl[i].c.length > sl[bi].c.length)) {
          bi = i; bm = m;
        }
      }
    }
    const inUse = new Set(val.filter(Boolean));
    const cands = bm
      .filter(([w]) => !inUse.has(w))
      .map(([w, s]) => [w, s * (0.4 + rnd())])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 16);
    for (const [w] of cands) {
      const old = sl[bi].c.map(c => grid[c]);
      sl[bi].c.forEach((c, k) => { grid[c] = w[k]; });
      val[bi] = w;
      let ok = true;
      for (const c of sl[bi].c) {
        for (const j of cellSlots[c]) {
          if (j !== bi && !val[j] && !idx.match(pat(sl[j])).length) { ok = false; break; }
        }
        if (!ok) break;
      }
      if (ok && rec(left - 1)) return true;
      sl[bi].c.forEach((c, k) => { grid[c] = old[k]; });
      val[bi] = null;
      if (steps > budget) return false;
    }
    return false;
  }
  return rec(sl.length - (force || []).length) ? { grid, words: val, sl } : null;
}

function serializePuzzle(s, n, mask, f, clueUseCount) {
  const g = f.grid.map((c, i) => mask[i] ? '#' : c).join('');
  const sl = slots(mask, n, n);
  const num = {};
  let numSeq = 0;
  [...new Set(sl.map(x => x.c[0]))].sort((a, b) => a - b).forEach(c => { num[c] = ++numSeq; });
  const A = [], D = [];
  sl.sort((a, b) => a.c[0] - b.c[0]).forEach(slot => {
    const word = slot.c.map(c => g[c]).join('');
    const info = clueFor(word, s.id, clueUseCount);
    if (!info) throw new Error(`Missing clue for ${word} in ${s.id}`);
    const entry = [num[slot.c[0]], info.clue, info.e];
    (slot.d === 'A' ? A : D).push(entry);
  });
  return { id: s.id, t: s.name, w: n, h: n, g, a: A, d: D };
}

function generateSuite(mode) {
  const n = mode === 'mini' ? 5 : 11;
  const out = [];
  const globalUseCount = {};
  const clueUseCount = {};
  const past = [];
  const startTime = Date.now();

  for (let si = 0; si < SEASONS.length; si++) {
    const s = SEASONS[si];
    seed = (mode === 'mini' ? 100000 : 500000) + si * 7919;
    const idx = buildIndexForSeason(s.id, n, globalUseCount);
    const sw = SEASON_WORDS[s.id];
    const seasonPool = [...sw.keys()].filter(w => w.length >= 3 && w.length <= n);
    const longPool = seasonPool.filter(w => w.length >= 7);
    const medPool = seasonPool.filter(w => w.length >= 4 && w.length <= 6);

    let best = null;
    const attempts = mode === 'mini' ? 420 : 280;
    const budget = mode === 'mini' ? 450 : 750;

    for (let t = 0; t < attempts; t++) {
      const m = mode === 'mini' ? MINI_MASKS[ri(MINI_MASKS.length)] : domeMask();
      const sl = slots(m, n, n);
      const slotLens = sl.map(x => x.c.length);

      // Pick 1–3 season anchor words that fit available slot lengths
      const force = [];
      if (mode === 'mini') {
        const cands = shuffle(seasonPool).filter(w => slotLens.includes(w.length));
        if (cands.length && t < attempts * 0.85) {
          force.push(cands[0]);
          if (t < attempts * 0.4 && cands.length > 1) {
            const c2 = cands.find(w => w !== cands[0] && slotLens.filter(l => l === w.length).length >= (w.length === cands[0].length ? 2 : 1));
            if (c2) force.push(c2);
          }
        }
      } else {
        // 11x11 Dome: force 1–2 long season anchors + 1 medium season anchor if available
        const remLens = slotLens.slice();
        const tryAdd = pool => {
          const w = shuffle(pool).find(x => !force.includes(x) && remLens.includes(x.length));
          if (w) { force.push(w); remLens.splice(remLens.indexOf(w.length), 1); }
        };
        if (t < attempts * 0.8) {
          tryAdd(longPool);
          if (t < attempts * 0.55) tryAdd(longPool);
          tryAdd(medPool);
        } else {
          tryAdd(seasonPool);
        }
      }

      const f = fillGrid(m, n, idx, budget, force);
      if (!f) continue;
      // Skip a fill that is mostly the same words as an earlier puzzle in this suite.
      if (past.some(ws => f.words.filter(w => ws.has(w)).length * 2 >= f.words.length)) continue;

      const sHits = f.words.filter(w => sw.has(w)).length;
      const dHits = f.words.filter(w => ALL_D20.has(w)).length;
      const repeats = f.words.reduce((acc, w) => acc + (globalUseCount[w] || 0), 0);
      const plurals = f.words.filter(w => /S$/.test(w) && !ALL_D20.has(w)).length;
      const score = sHits * 5 + dHits * 1.4 - repeats * 0.25 - plurals * 0.2;

      if (!best || score > best.score) best = { mask: m, f, score, sHits, dHits };
      // Early exit if already stellar
      if (mode === 'mini' && best.sHits >= 3 && best.dHits >= 5 && t > 120) break;
      if (mode === 'dome' && best.sHits >= 5 && best.dHits >= 10 && t > 100) break;
    }

    if (!best) throw new Error(`Failed to generate ${mode} for ${s.id}`);
    past.push(new Set(best.f.words));
    best.f.words.forEach(w => { globalUseCount[w] = (globalUseCount[w] || 0) + 1; });
    const puz = serializePuzzle(s, n, best.mask, best.f, clueUseCount);
    out.push(puz);
    console.log(
      `${mode.padEnd(4)} ${s.id.padEnd(11)} | words ${best.f.words.length.toString().padStart(2)} | season ${best.sHits} | D20 ${best.dHits.toString().padStart(2)} |`,
      best.f.words.filter(w => sw.has(w)).join(', ')
    );
  }

  const outFile = path.join(__dirname, '../data/' + mode + '.js');
  const label = mode === 'mini' ? 'The Mini (25 5x5 season crosswords)' : 'The Dome (25 11x11 season crosswords)';
  fs.writeFileSync(
    outFile,
    `/* Generated by tools/make-crosswords.js. ${label}. Clues are [number, text, enumeration]. */\n` +
    `(function(r){r.D20_DATA=r.D20_DATA||{};r.D20_DATA.${mode}=[\n` +
    out.map(o => '  ' + JSON.stringify(o)).join(',\n') +
    '\n];})(typeof window!=="undefined"?window:global);\n'
  );
  console.log(`Wrote data/${mode}.js: ${out.length} puzzles in ${((Date.now() - startTime) / 1000).toFixed(1)}s`);
}

generateSuite('mini');
generateSuite('dome');
