// Offline SCOWL wordlists for D2027 generators. Zero external dependencies.
'use strict';
const fs = require('fs'), path = require('path');

const load = f => new Set(fs.readFileSync(path.join(__dirname, f), 'utf8').trim().split(/\s+/).filter(Boolean));
let _all = null, _core = null;
const all = () => _all || (_all = load('wordlist-all.txt'));
const core = () => _core || (_core = load('wordlist-core.txt'));

// American-only spellings avoided in general crossword fill (official D20/Dropout names stay as-is).
const US_ONLY = new Set((
  'armor armors armored armorers color colors colored coloring colorful colorless favor favors favored favorable favorite favorites ' +
  'flavor flavors flavored flavoring honor honors honored honorable humor humors humored humorous labor labors labored laborer ' +
  'neighbor neighbors neighboring odor odors parlor parlors rumor rumors rumored savor savors savored splendor tumor tumors ' +
  'valor vapor vapors vigor center centers centered fiber fibers liter liters luster meager meter meters miter saber somber ' +
  'specter theater theaters defense offense license pretense catalog dialog epilog monolog prolog analog travel traveled traveling ' +
  'traveler cancel canceled canceling marvel marveled marvelous label labeled labeling model modeled modeling jewel jeweled jeweler ' +
  'jewelry councilor counselor woolen gray grays plow plows tire tires curb curbs draft drafts pajama pajamas mustache check checks ' +
  'program programs maneuver maneuvers fetus medieval aesthetic aging analyze analyzes analyzed catalyse organize realize'
).split(/\s+/));

module.exports = {
  all,
  core,
  upTo(level) { return level <= 35 ? core() : all(); },
  americanOnly() { return US_ONLY; }
};
