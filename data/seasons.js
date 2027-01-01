/* Canonical roster of all 25 Dimension 20 & Dropout categories used across every game in D2027. */
(function (root) {
  'use strict';
  const SEASONS = [
    // Intrepid Heroes
    { id: 'fh',         name: 'Fantasy High',              short: 'Fantasy High',      group: 'Intrepid Heroes', hint: 'Spyre · Freshman, Sophomore & Junior Year', icon: '🦉' },
    { id: 'tuc',        name: 'The Unsleeping City',       short: 'Unsleeping City',   group: 'Intrepid Heroes', hint: 'Magical New York · Chapters I & II',         icon: '🗽' },
    { id: 'acoc',       name: 'A Crown of Candy',          short: 'Crown of Candy',    group: 'Intrepid Heroes', hint: 'Calorum · Candia & the Concord',             icon: '👑' },
    { id: 'aso',        name: 'A Starstruck Odyssey',      short: 'Starstruck',        group: 'Intrepid Heroes', hint: 'The Wurst Crew · Sci-Fi Space Chaos',        icon: '🚀' },
    { id: 'neverafter', name: 'Neverafter',                short: 'Neverafter',        group: 'Intrepid Heroes', hint: 'Twisted Fairy Tales · Horror Season',        icon: '📖' },
    { id: 'cloudward',  name: 'Cloudward, Ho!',            short: 'Cloudward, Ho!',    group: 'Intrepid Heroes', hint: 'The Zephyr, Zood & Zern · 2025',             icon: '🎈' },
    { id: 'ccod',       name: 'City Council of Darkness',  short: 'City Council',      group: 'Intrepid Heroes', hint: 'Purpee’s Vampire Council · 2026',            icon: '🧛' },
    { id: 'toylight',   name: 'Toylight',                  short: 'Toylight',          group: 'Intrepid Heroes', hint: 'Adelaide’s Nursery · 2026',                  icon: '🧸' },
    // Side Quests
    { id: 'bloodkeep',  name: 'Escape from the Bloodkeep', short: 'Bloodkeep',         group: 'Side Quests',     hint: 'The Vile Villains · 2019',                   icon: '🌋' },
    { id: 'tiny',       name: 'Tiny Heist',                short: 'Tiny Heist',        group: 'Side Quests',     hint: 'Toys, Bugs & the McElroys · 2020',           icon: '🪲' },
    { id: 'leviathan',  name: 'Pirates of Leviathan',      short: 'Leviathan',         group: 'Side Quests',     hint: 'The Floating Pirate City · 2020',            icon: '🏴‍☠️' },
    { id: 'mice',       name: 'Mice & Murder',             short: 'Mice & Murder',     group: 'Side Quests',     hint: 'Loam Hall Whodunnit · 2021',                 icon: '🔎' },
    { id: 'mismag',     name: 'Misfits and Magic',         short: 'Misfits & Magic',   group: 'Side Quests',     hint: 'Gowpenny Academy · Seasons 1 & 2',           icon: '🪄' },
    { id: 'seven',      name: 'The Seven',                 short: 'The Seven',         group: 'Side Quests',     hint: 'The Seven Maidens of Spyre · 2021',          icon: '🐴' },
    { id: 'shriek',     name: 'Shriek Week',               short: 'Shriek Week',       group: 'Side Quests',     hint: 'Bram University · 2021',                     icon: '🎃' },
    { id: 'coffin',     name: 'Coffin Run',                short: 'Coffin Run',        group: 'Side Quests',     hint: 'Dracula’s Road Trip · 2022',                 icon: '🦇' },
    { id: 'acofaf',     name: 'A Court of Fey & Flowers',  short: 'Fey & Flowers',     group: 'Side Quests',     hint: 'The Bloom · Regency Fey · 2022',             icon: '🦚' },
    { id: 'ravening',   name: 'The Ravening War',          short: 'Ravening War',      group: 'Side Quests',     hint: 'Calorum Prequel · Matt Mercer DM',           icon: '🥗' },
    { id: 'dadq',       name: 'Dungeons and Drag Queens',  short: 'Drag Queens',       group: 'Side Quests',     hint: 'The Questing Queens · Seasons 1 & 2',        icon: '👠' },
    { id: 'mentopolis', name: 'Mentopolis',                short: 'Mentopolis',        group: 'Side Quests',     hint: 'Inside Elias Hodge’s Mind · 2023',           icon: '🕵️' },
    { id: 'burrow',     name: 'Burrow’s End',              short: 'Burrow’s End',      group: 'Side Quests',     hint: 'The Stoat Family & Blue · 2023',             icon: '🐾' },
    { id: 'nsbu',       name: 'Never Stop Blowing Up',     short: 'NSBU',              group: 'Side Quests',     hint: '’80s Action VHS · 2024',                     icon: '💥' },
    { id: 'titan',      name: 'Titan Takedown',            short: 'Titan Takedown',    group: 'Side Quests',     hint: 'Ancient Greek Wrestling · 2025',             icon: '🤼' },
    { id: 'gladlands',  name: 'Gladlands',                 short: 'Gladlands',         group: 'Side Quests',     hint: 'Glad Max & Good Goo · 2026',                 icon: '🚐' },
    // Dropout & Bonus
    { id: 'dropout',    name: 'Dropout Universe',          short: 'Dropout Universe',  group: 'Dropout & Bonus', hint: 'Game Changer, Make Some Noise & On a Bus!',  icon: '🎙️' }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = SEASONS;
  else { root.D20_DATA = root.D20_DATA || {}; root.D20_DATA.seasons = SEASONS; }
})(typeof window !== 'undefined' ? window : global);
