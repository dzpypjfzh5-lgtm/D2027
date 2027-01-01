// Strands of Fate: 25 6x8 grids (one per Dimension 20 / Dropout season).
// Random king's-move Hamiltonian path (backbite, no crossing diagonals), cut into words + edge-to-edge Spangram.
'use strict';
const fs = require('fs'), path = require('path');
const { upTo } = require('./words');
const SEASONS = require('../data/seasons');
const W = 6, H = 8, N = 48;

let seed = 2027;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = n => Math.floor(rnd() * n);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const NB = [...Array(N).keys()].map(i => { const x = i % W, y = (i / W) | 0, r = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && x + dx >= 0 && x + dx < W && y + dy >= 0 && y + dy < H) r.push((y + dy) * W + x + dx); return r; });

// id | witty clue | SPANGRAM | space-separated theme words (4..10 letters)
const THEMES = `
fh|Hoot! Growl!|AGUEFORT|GORGUG FABIAN ADAINE KRISTEN GILEAR BOGGY SQUEEM SPYRE AYDA BALL FAETH
tuc|Concrete jungle of dreams|UNSLEEPING|KINGSTON KUGRASH RICKY SOFIA PETE CODY WALLY MOSES BAGEL DREAM ESTHER
acoc|Candy Land meets Thrones|CALORUM|AMETHAR RUBY LIAM THEO CALROY PRESTON SWIFTY CANDIA COMIDA BULB GOOEY
aso|The ball is rolling up!|STARSTRUCK|MARGARET SIDNEY GUNNIE BARRY RIVA SKIP WURST PLUG DUKE SLUG AURORA
neverafter|Once upon a nightmare|NEVERAFTER|ROSAMUND GERARD TIMOTHY YLFA PUSS GANDER ELODY ALPHONSE WOLF FROG BOOK
cloudward|The 28th lost continent|CLOUDWARD|MAXWELL OLETHRA MARYA MONTY DAISUKE COMFREY ZEPHYR WEALWELL ZOOD ZERN TORSE
ccod|Purpee’s undead local council|DARKNESS|VESPER MITCH ZAETH LAVONTE PURPEE VENTRUE BRUJAH COTERIE MAYOR GOTH FANG
toylight|Defend Adelaide’s nursery|TOYLIGHT|CALYPSO WYON CLYDE TINSLEY PIMPLOE BABA KEWPIE PLUSH CANDLE DOLL BEAR
bloodkeep|Weekend at Sauron’s|BLOODKEEP|LEILAND MAGGIE LILITH EFINK MARKUS SOKHBARR MERCER TRAPP LAVA ORCS EVIL
tiny|Borrowers pull a job|TINY HEIST|DIGGINS BOOMER AGNES BEAN CARGO MCELROY VAULT BUGS WALL TOYS MINI SAFE
leviathan|Trouble on the floating city|LEVIATHAN|SUNNY CHEESE MYRTLE MARCID BRAKKOW TYPHOON PIRATE SHARK SAIL GOLD REEF
mice|Whodunnit at Loam Hall|LOAM HALL|SYLVESTER DAISY LARS GANGIE BUCKSTER VICAR GRANT REKHA KATIE CLUE FOXY
mismag|Eat trash, beat trash!|GOWPENNY|KELMP JAMMER DREAM AABRIA WAND BROOM GOAT MAGIC DUEL EVAN OWLS SPELL
seven|Senior year in Spyre|THE SEVEN|ANTIOPE KATJA PENNY ZELDA WALLACE MAIDENS HORSE PONY OATH RIDE BECCA
shriek|Monster college dating sim|SHRIEK WEEK|TERRY MEGAN TUTI SEVEN BRAM MIRROR CRUSH MUMMY GHOST HOWL DATE DORM
coffin|Haul the boss home|COFFIN RUN|SQUING WETZEL DRACULA JASMINE CARLOS HEARSE STAKE CRYPT CAPE ROAD VAMP
acofaf|Scandal at the Bloom|THE BLOOM|CHIRP SQUAK ANDHERA DELLOSO BINX WUVVY GOBLIN PIXIES WING LETTER DUEL
ravening|Twenty years before Candia|RAVENING|RAPHANIEL KARNA COLIN KATZON AMANGEAUX RADISH CHEESE MEAT PLUM THANE
dadq|Glamour in the Underworld|DRAG QUEENS|GERTRUDE TWYLA TROYANN ALASKA MONET JUJUBEE PRINCESS WIGS SLAY DIVA
mentopolis|Noir inside Elias’s mind|MENTOPOLIS|HUNCH CURIO IMELDA CONRAD ELIAS HODGE FIXER TENSION PULSE NOIR BRAIN
burrow|Blue Forest survival|BURROW’S END|TULA VIOLA THORN JAYSOHN LILA PHOEBE LUKAS STOAT BLUE BAST REACTOR
nsbu|Be kind, rewind, explode|BLOWING UP|KINGSKIN STOCKS ETHANOL DRIPS PAULA DANG SKYLER WENDELL TAPE BOOM CARS
titan|Suplexes of Olympus|TAKEDOWN|JULIUS ADONIS TABATHA BAYLEY XAVIER CHELSEA MINOTAUR GREEK RING BELT
gladlands|Mad Max meets Mr. Rogers|GLADLANDS|HUGI POPPY QUINN CONNOR KOKOMO HERBIE KIMIA OSCAR CARER MAIL KIND VANS
dropout|I’ve been here the whole time|GAME CHANGER|BRENNAN REICH NOISE ALMOND BUZZER PODIUM QUANGLE LINT DOME DICE BIRD
`.trim().split('\n').map(l => { const [id, clue, span, pool] = l.split('|'); return { id, clue, span, pool: pool.split(' ') }; });

const crosses = (a, b, has) => {
  const ax = a % W, bx = b % W, ay = (a / W) | 0, by = (b / W) | 0;
  if (ax === bx || ay === by) return false;
  return has(ay * W + bx, by * W + ax);
};
function hamiltonian() {
  let p = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) p.push(y * W + (y % 2 ? W - 1 - x : x));
  const edges = new Set(); const k = (a, b) => a < b ? a * 64 + b : b * 64 + a;
  for (let i = 1; i < N; i++) edges.add(k(p[i - 1], p[i]));
  for (let t = 0; t < 2500; t++) {
    if (rnd() < 0.5) p.reverse();
    const e = p[N - 1], c = NB[e][ri(NB[e].length)], i = p.indexOf(c);
    if (i === N - 2) continue;
    edges.delete(k(p[i], p[i + 1]));
    if (crosses(e, c, (a, b) => edges.has(k(a, b)))) { edges.add(k(p[i], p[i + 1])); continue; }
    edges.add(k(e, c));
    p = p.slice(0, i + 1).concat(p.slice(i + 1).reverse());
  }
  return p;
}
function subsets(pool, target) {
  const res = [];
  (function rec(i, left, acc) {
    if (!left) { if (acc.length >= 5 && acc.length <= 9) res.push(acc); return; }
    if (i === pool.length || left < 0) return;
    rec(i + 1, left - pool[i].length, acc.concat(pool[i]));
    rec(i + 1, left, acc);
  })(0, target, []);
  return res;
}
const spans = c => { const r = c.map(i => (i / W) | 0), k = c.map(i => i % W); return (r.includes(0) && r.includes(H - 1)) || (k.includes(0) && k.includes(W - 1)); };
function traces(grid, word) {
  const sets = new Set();
  (function go(cells) {
    if (cells.length === word.length) { sets.add(cells.slice().sort((a, b) => a - b).join()); return; }
    const opts = cells.length ? NB[cells[cells.length - 1]] : [...Array(N).keys()];
    for (const c of opts) if (grid[c] === word[cells.length] && !cells.includes(c)) go(cells.concat(c));
  })([]);
  return sets.size;
}

const dict = [...upTo(60)].filter(w => w.length >= 4 && w.length <= 9).map(w => w.toUpperCase());
const trie = {}; dict.forEach(w => { let n = trie; for (const c of w) n = n[c] || (n[c] = {}); n.$ = 1; });
function findable(grid) {
  const out = new Set();
  function go(c, node, used, s) {
    const n = node[grid[c]]; if (!n) return;
    s += grid[c]; used.add(c); if (n.$) out.add(s);
    for (const d of NB[c]) if (!used.has(d)) go(d, n, used, s);
    used.delete(c);
  }
  for (let i = 0; i < N; i++) go(i, trie, new Set(), '');
  return out;
}

const out = [];
let failed = 0;
THEMES.forEach((t, ti) => {
  seed = 202700 + ti * 7919;
  const span = t.span.replace(/[^A-Z]/g, '');
  const sets = shuffle(subsets(t.pool, N - span.length));
  if (!sets.length) { console.error('NO SUBSET', t.id, t.span); failed++; return; }
  sets.sort((a, b) => Math.abs(a.length - 7) - Math.abs(b.length - 7));
  let made = null;
  for (let tries = 0; tries < 8000 && !made; tries++) {
    const p = hamiltonian(), words = sets[ri(Math.min(sets.length, 15))];
    for (let k = 0; k < 40 && !made; k++) {
      const order = shuffle([span].concat(words)); let at = 0, ok = true; const grid = Array(N), placed = [];
      for (const w of order) {
        let cells = p.slice(at, at + w.length); at += w.length;
        if (rnd() < 0.5) cells.reverse();
        if (w === span && !spans(cells)) { ok = false; break; }
        cells.forEach((c, i) => { grid[c] = w[i]; });
        placed.push({ w, p: cells });
      }
      if (!ok) continue;
      const straight = placed.filter(e => new Set(e.p.slice(1).map((c, i) => c - e.p[i])).size === 1).length;
      if (straight > 1) continue;
      if (order.some(w => traces(grid, w) !== 1)) continue;
      const meta = SEASONS.find(s => s.id === t.id);
      made = { id: t.id, season: meta.name, clue: t.clue, name: t.span, grid: grid.join(''), s: placed.find(e => e.w === span), w: placed.filter(e => e.w !== span) };
    }
  }
  if (!made) { console.error('FAILED', t.id, t.clue); failed++; return; }
  const theme = new Set(made.w.map(e => e.w).concat(span));
  const hints = [...findable(made.grid)].filter(w => !theme.has(w)).sort();
  made.hints = hints.join(' ');
  out.push(made);
  console.log(made.id.padEnd(11), t.span.padEnd(12), '|', made.w.map(e => e.w).join(' '), '| hints', hints.length);
});

if (failed) { console.error(failed, 'failed'); process.exit(1); }
fs.writeFileSync(path.join(__dirname, '../data/strands.js'),
  '/* Generated by tools/make-strands.js. 25 season 6x8 grids (Strands of Fate). */\n' +
  '(function(r){r.D20_DATA=r.D20_DATA||{};r.D20_DATA.strands=[\n' + out.map(o => '  ' + JSON.stringify(o)).join(',\n') + '\n];})(typeof window!=="undefined"?window:global);\n');
console.log('Wrote data/strands.js:', out.length, 'grids!');
