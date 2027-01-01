// Box of Doom (Letter Boxed): 25 12-letter boxes, one per Dimension 20 / Dropout season.
// Every box has a verified two-word solution featuring an iconic word from THAT season, plus rich playable words.
'use strict';
const fs = require('fs'), path = require('path');
const { core, all } = require('./words');
const SEASONS = require('../data/seasons');

// Load all Wordle words too so players get rewarded for spelling D20/Dropout proper nouns on the box!
require('../data/wordle');
const D20_BONUS = new Set();
D20_DATA.wordle.forEach(c => c.words.trim().split(/\s+/).forEach(w => D20_BONUS.add(w.toLowerCase())));

const common = [...core()].filter(w => w.length >= 4);
const wide = [...new Set([...all(), ...D20_BONUS])];

let seed = 20270505;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

const ok = w => { if (!/^[a-z]+$/.test(w)) return false; for (let i = 1; i < w.length; i++) if (w[i] === w[i - 1]) return false; return true; };
const uniq = w => new Set(w).size;
function pairs(w) { const p = []; for (let i = 1; i < w.length; i++) p.push(w[i - 1] + w[i]); return p; }

function makeBox(letters, words) {
  const bad = new Set(); words.flatMap(pairs).forEach(p => { bad.add(p); bad.add(p[1] + p[0]); });
  for (let t = 0; t < 500; t++) {
    const order = shuffle([...letters]), sides = [[], [], [], []];
    let good = true;
    for (const c of order) {
      const opts = shuffle([0, 1, 2, 3]).filter(s => sides[s].length < 3 && sides[s].every(d => !bad.has(c + d)));
      if (!opts.length) { good = false; break; }
      sides[opts[0]].push(c);
    }
    if (good) return sides;
  }
  return null;
}
function playable(list, sides) {
  const at = {}; sides.forEach((s, i) => s.forEach(c => { at[c] = i; }));
  return list.filter(w => {
    if (w.length < 3) return false;
    let prev = -1;
    for (const c of w) { const s = at[c]; if (s === undefined || s === prev) return false; prev = s; }
    return true;
  });
}

// Season-specific candidate seed words (all must pass ok() — no doubled adjacent letters!)
const SEEDS = {
  fh:         ['aguefort', 'kalvaxus', 'jawbone', 'kristen', 'owlbears', 'nightyorb', 'sylvair', 'fabian', 'adaine', 'ankarna', 'gilear', 'spyre'],
  tuc:        ['kingston', 'kugrash', 'broadway', 'gramercy', 'sinclair', 'sanctum', 'bodegas', 'subway', 'matsui', 'conlan', 'esther', 'dreamer'],
  acoc:       ['calorum', 'amethar', 'preston', 'frosting', 'caramels', 'knightly', 'sucrosi', 'swifty', 'gumbar', 'calroy', 'candia', 'comida'],
  aso:        ['starstruck', 'margaret', 'takamori', 'starship', 'pleasure', 'baustin', 'android', 'credits', 'gunship', 'sidney', 'encino', 'galaxy'],
  neverafter: ['rosamund', 'alphonse', 'shoeburg', 'woodsman', 'timothy', 'spindle', 'kingdom', 'authors', 'gerard', 'gander', 'prince', 'wicked'],
  cloudward:  ['cloudward', 'comfrey', 'olethra', 'daisuke', 'chapman', 'junkova', 'airships', 'aviators', 'zephyr', 'straka', 'tabira', 'cipher'],
  ccod:       ['childers', 'toreador', 'vampiric', 'councils', 'lavonte', 'bondana', 'ventrue', 'coterie', 'vesper', 'worthy', 'brujah', 'zoning'],
  toylight:   ['toylight', 'adelaide', 'cutiepie', 'playtime', 'soldiers', 'calypso', 'tinsley', 'pimploe', 'nursery', 'rocking', 'horsey', 'aubrey'],
  bloodkeep:  ['krazthun', 'darklord', 'halfling', 'advisors', 'leiland', 'spiders', 'volcano', 'vorpahl', 'minions', 'markus', 'lilith', 'mercer'],
  tiny:       ['mcelroy', 'borrower', 'figurine', 'insects', 'heisted', 'garages', 'garden', 'toybox', 'plants'],
  leviathan:  ['leviathan', 'floating', 'boarding', 'seafarer', 'captains', 'treasure', 'typhoon', 'marisha', 'corsair', 'unlucky', 'anchors', 'myrtle'],
  mice:       ['sylvester', 'buckster', 'sherlock', 'suspects', 'mansions', 'detected', 'raphael', 'mystery', 'windows', 'mansion', 'butlers', 'badger'],
  mismag:     ['sorcerer', 'warlock', 'cauldron', 'whitney', 'britain', 'misfits', 'academy', 'wizard', 'potion', 'kelmp', 'exchange'],
  seven:      ['antiope', 'baronies', 'ponytail', 'cleaver', 'maidens', 'crystal', 'bridles', 'horses', 'stable', 'quests', 'riding', 'graduate'],
  shriek:     ['werewolf', 'vampires', 'students', 'romantic', 'ghoulish', 'monsters', 'monster', 'romance', 'secrets', 'haunted', 'campus', 'mythic'],
  coffin:     ['dracula', 'roadtrip', 'sunlight', 'midnight', 'sanguine', 'jasmine', 'vampire', 'staking', 'squing', 'wetzel', 'carlos', 'hearse'],
  acofaf:     ['andhera', 'grabalba', 'airavis', 'courtier', 'feathers', 'scandals', 'feather', 'courtly', 'suntar', 'goblin', 'pixies'],
  ravening:   ['charlock', 'banquets', 'nobility', 'poisoned', 'concords', 'prequel', 'warfare', 'emperor', 'bishops', 'traitor', 'solara', 'katzon'],
  dadq:       ['gertrude', 'mermaids', 'questing', 'fabulous', 'undersea', 'paladins', 'dragons', 'scepter', 'mermaid', 'alaska', 'glamor', 'runway'],
  mentopolis: ['mentopolis', 'fakename', 'thalamus', 'loathing', 'gangster', 'memories', 'schintz', 'tension', 'synapse', 'neurons', 'noirish', 'conrad'],
  burrow:     ['mustelid', 'radiated', 'woodland', 'reactors', 'survival', 'denizens', 'jaysohn', 'rashawn', 'reactor', 'survive', 'phoebe', 'forest'],
  nsbu:       ['kingskin', 'exploded', 'dynamite', 'stuntman', 'ethanol', 'wysocki', 'nwadiwe', 'shankar', 'skyler', 'stocks', 'action', 'rewind'],
  titan:      ['minotaur', 'takedown', 'coliseum', 'wrestler', 'champion', 'tabatha', 'chelsea', 'olympus', 'wrestle', 'athlete', 'bayley', 'xavier'],
  gladlands:  ['gladlands', 'kawasaki', 'dogooder', 'carervan', 'delivery', 'cheerful', 'wedbush', 'persona', 'harmony', 'gladmax', 'kindest', 'herbie'],
  dropout:    ['gamechanger', 'quangle', 'tabletop', 'comedian', 'laughter', 'thompson', 'changers', 'siobhan', 'dropout', 'almond', 'prompt', 'podium']
};
const SKIP_PARTNER = new Set(['northpole','yuletide','crimesmas','kriskringle','tinytim','yulelog','mincepie','plumcake']);

const out = [];
const usedPartners = new Set();
let failed = 0;

for (const s of SEASONS) {
  const seeds = (SEEDS[s.id] || []).filter(w => ok(w) && uniq(w) >= 5);
  let best = null;
  for (const f of seeds) {
    const cands = [];
    for (const w of common) {
      if (!ok(w) || w === f || usedPartners.has(w) || SKIP_PARTNER.has(w)) continue;
      if (new Set(f + w).size !== 12) continue;
      if (f[f.length - 1] === w[0]) cands.push([f, w]);
      if (w[w.length - 1] === f[0]) cands.push([w, f]);
    }
    if (!cands.length) continue;
    cands.sort((a, b) => {
      const sa = (a[0] === f ? a[1] : a[0]), sb = (b[0] === f ? b[1] : b[0]);
      const sc = x => x.length + (x.endsWith('s') ? 2 : 0) + (/(ed|ing|ly)$/.test(x) ? 2 : 0) - (D20_BONUS.has(x) ? 10 : 0);
      return sc(sa) - sc(sb);
    });
    for (const pr of cands.slice(0, 15)) {
      const letters = [...new Set(pr.join(''))];
      for (let k = 0; k < 6; k++) {
        const sides = makeBox(letters, pr);
        if (!sides) break;
        const easy = playable([...core()], sides);
        if (easy.length < 55) continue;
        const words = [...new Set(playable(wide, sides).concat(pr))].sort();
        best = {
          id: s.id,
          season: s.name,
          sides: sides.map(x => x.join('').toUpperCase()),
          sol: pr.map(w => w.toUpperCase()),
          words: words.join(' ').toUpperCase(),
          easy: easy.length
        };
        break;
      }
      if (best) break;
    }
    if (best) break;
  }
  if (!best) { console.error('FAILED box for', s.id); failed++; continue; }
  best.sol.forEach(w => usedPartners.add(w.toLowerCase()));
  console.log(best.id.padEnd(11), best.sol.join(' + ').padEnd(24), best.sides.join(' '), 'words:', best.words.split(' ').length, 'core:', best.easy);
  out.push({ id: best.id, season: best.season, sides: best.sides, sol: best.sol, words: best.words });
}

if (failed) { console.error(failed, 'failed'); process.exit(1); }
fs.writeFileSync(path.join(__dirname, '../data/boxofdoom.js'),
  '/* Generated by tools/make-boxofdoom.js. 25 season Letter Boxed puzzles (Box of Doom). */\n' +
  '(function(r){r.D20_DATA=r.D20_DATA||{};r.D20_DATA.boxofdoom=[\n' + out.map(o => '  ' + JSON.stringify(o)).join(',\n') + '\n];})(typeof window!=="undefined"?window:global);\n');
console.log('Wrote data/boxofdoom.js:', out.length, 'boxes!');
