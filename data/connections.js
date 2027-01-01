/* Party Bonds (Connections): 25 boards, one per Dimension 20 season/world + Dropout Universe.
   Groups run easiest (Gold) to trickiest (Purple). */
(function (root) {
  'use strict';
  root.D20_DATA = root.D20_DATA || {};
  root.D20_DATA.connections = [
    { id: 'fh', g: [
      { n: 'The Bad Kids', w: ['FIG', 'GORGUG', 'ADAINE', 'FABIAN'] },
      { n: 'Aguefort Faculty & Staff', w: ['ARTHUR', 'JAWBONE', 'PORTER', 'GILEAR'] },
      { n: 'Members of the Rat Grinders', w: ['KIPPERLILLY', 'RUBEN', 'MARY ANN', 'OISIN'] },
      { n: '___ Year / Things Fig Pretends to Be', w: ['FRESHMAN', 'DOCTOR', 'SOPHOMORE', 'JUNIOR'] }
    ] },
    { id: 'tuc', g: [
      { n: 'The Dream Team (Chapter I)', w: ['KINGSTON', 'KUGRASH', 'RICKY', 'SOFIA'] },
      { n: 'Chapter II Additions & Allies', w: ['CODY', 'IGA', 'ROWAN', 'ESTHER'] },
      { n: 'Unsleeping City Antagonists', w: ['ROBERT MOSES', 'TONY SIMOS', 'NULL', 'GLADIATOR'] },
      { n: 'Associated with Kugrash', w: ['HAIRY BABY', 'BAGEL', 'JUICY COCKROACH', 'RAT JESUS'] }
    ] },
    { id: 'acoc', g: [
      { n: 'House Rocks & Retainers', w: ['AMETHAR', 'RUBY', 'JET', 'THEOBALD'] },
      { n: 'Kingdoms of Calorum', w: ['CANDIA', 'CERESIA', 'VEGETANIA', 'FRUCTERA'] },
      { n: 'Beloved Animals & Marauders', w: ['PRESTON', 'SWIFTY', 'GOOEY', 'CINNAMON'] },
      { n: 'Villains Behind the Coup', w: ['CALROY', 'BRASSICA', 'CIABATTA', 'KERADIN'] }
    ] },
    { id: 'aso', g: [
      { n: 'Crew of The Wurst', w: ['MARGARET', 'SIDNEY', 'GUNNIE', 'RIVA'] },
      { n: 'Memorable Starstruck NPCs', w: ['PLUG', 'LOOSE DUKE', 'AURORA NEBBINS', 'JAN DE LA VEGA'] },
      { n: 'Spaceship & Galaxy Staples', w: ['BARRY SYX', 'CEREBRO-SLUG', 'PLEASURE PUTTY', 'BAUSTIN'] },
      { n: '“The Ball Is Rolling ___” & Casino Vibes', w: ['UP', 'MAS VEGAS', 'REC 97', 'HOT EXIT'] }
    ] },
    { id: 'neverafter', g: [
      { n: 'Twisted Fairy-Tale Heroes', w: ['ROSAMUND', 'PINOCCHIO', 'GERARD', 'YLFA'] },
      { n: 'Iconic Neverafter Threats', w: ['THE GANDER', 'STEPMOTHER', 'BABA YAGA', 'BIG BAD WOLF'] },
      { n: 'Allies & Relatives', w: ['TIMOTHY GOOSE', 'PUSS IN BOOTS', 'ELODY', 'ALPHONSE'] },
      { n: 'Classic Objects Turned Sinister', w: ['RED HOOD', 'SPINDLE', 'GLASS SLIPPER', 'STORYBOOK'] }
    ] },
    { id: 'cloudward', g: [
      { n: 'Crew of the Zephyr', w: ['OLETHRA', 'MAXWELL', 'MARYA', 'DAISUKE'] },
      { n: 'Fellow Wind Riders & Allies', w: ['MONTY', 'VANELLOPE', 'COMFREY', 'TORSE'] },
      { n: 'Places & Forces in the Skies', w: ['ZOOD', 'ZERN', 'GATH', 'TABIRA CITY'] },
      { n: 'Gotch Drama & Villains', w: ['WEALWELL', 'MORDECESTERSHIRE', 'LUDMILLA', 'STRAKA'] }
    ] },
    { id: 'ccod', g: [
      { n: 'Members of the Red Iron Coterie', w: ['VESPER', 'MITCH', 'ZAETH', 'LAVONTE'] },
      { n: 'Vampire: The Masquerade Clans Here', w: ['NOSFERATU', 'VENTRUE', 'BRUJAH', 'TOREADOR'] },
      { n: 'Purpee, Oregon Essentials', w: ['DOG MAYOR', 'ZONING', 'BAKE SALES', 'CAMARILLA'] },
      { n: 'Other Coterie Aliases & Titles', w: ['BAT CHILD', 'DARKNESS MAN', 'HJ WINGSTREET', 'LA CONTESSE'] }
    ] },
    { id: 'toylight', g: [
      { n: 'Defenders of Adelaide’s Nursery', w: ['CALYPSO', 'WYON', 'TINSLEY', 'CONSTANCE'] },
      { n: 'Toy Forms in the Party', w: ['KEWPIE DOLL', 'ROCKING HORSE', 'TIN SOLDIER', 'PLUSH LION'] },
      { n: 'Backup Characters in Toylight', w: ['BABA THE BEAR', 'PIMPLOE', 'GLUMPH', 'RAGGEDY RU'] },
      { n: 'Nursery War Essentials', w: ['TEA CANDLE', 'UNDERLORD', 'CUTIE PIE', 'CLYDE HORSEY'] }
    ] },
    { id: 'bloodkeep', g: [
      { n: 'The Vile Villains', w: ['LEILAND', 'MAGGIE', 'LILITH', 'SOKHBARR'] },
      { n: 'Cast Members of Bloodkeep', w: ['MATT MERCER', 'MIKE TRAPP', 'ERIKA ISHII', 'IFY NWADIWE'] },
      { n: 'More Names in the Bloodkeep', w: ['EFINK', 'MARKUS', 'ZAUL’NAZH', 'JOHN FEATHERS'] },
      { n: 'Lord of the Rings Parody Tropes', w: ['VOLCANO', 'DARK LORD', 'HALFLINGS', 'BONES'] }
    ] },
    { id: 'tiny', g: [
      { n: 'The Tiny Heist Crew', w: ['RICK DIGGINS', 'BOOMER', 'AGNES', 'BEAN'] },
      { n: 'The McElroy Family Players', w: ['JUSTIN', 'TRAVIS', 'GRIFFIN', 'CLINT'] },
      { n: 'Other Crew & Personas', w: ['TI-83', 'CAR-GO JONES', 'DIGGINSAURUS', 'LILY DU'] },
      { n: 'Suburban Heist Locations', w: ['WALLS', 'GARDEN', 'TOY BOX', 'SAFE'] }
    ] },
    { id: 'leviathan', g: [
      { n: 'Pirates of Leviathan PCs', w: ['SUNNY', 'CHEESE', 'MYRTLE', 'MARCID'] },
      { n: 'Guest Players on Leviathan', w: ['MARISHA RAY', 'CARLOS LUNA', 'AABRIA IYENGAR', 'KRYSTINA ARIELLE'] },
      { n: 'More Pirate Crew & Titles', w: ['JACK BRAKKOW', 'BOB GAINGLYNN', 'TYPHOON', 'STORMCRANK'] },
      { n: 'World & Dangers of Leviathan', w: ['INSURANCE', 'SHARKS', 'PLANK', 'SPYRE'] }
    ] },
    { id: 'mice', g: [
      { n: 'Loam Hall Investigators', w: ['SYLVESTER', 'DAISY', 'LARS', 'GANGIE'] },
      { n: 'CollegeHumor / Dropout Cast Here', w: ['GRANT O’BRIEN', 'SAM REICH', 'KATIE MAROVITCH', 'REKHA SHANKAR'] },
      { n: 'Other Suspects & PCs', w: ['BUCKSTER $ BOYD', 'VICAR PRESCOTT', 'SQUIRE BADGER', 'COTTONBOTTOM'] },
      { n: 'Animal Species at the Table', w: ['FOX', 'RACCOON', 'WEASEL', 'PECCARY'] }
    ] },
    { id: 'mismag', g: [
      { n: 'The Pilot Program Four', w: ['EVAN KELMP', 'WHITNEY JAMMER', 'DREAM', 'SAM BLACK'] },
      { n: 'Gowpenny Academy Staples', w: ['GOAT HOUSE', 'BROOMSTICKS', 'PHILTRUM', 'WANDS'] },
      { n: 'Misfits & Magic Cast & GM', w: ['AABRIA', 'BRENNAN', 'LOU WILSON', 'DANIELLE RADFORD'] },
      { n: 'Iconic Season 1 & 2 Bits', w: ['EAT TRASH', 'KIDS ON BROOMS', 'CODE CRIMSON', 'BIRD FACTS'] }
    ] },
    { id: 'seven', g: [
      { n: 'Members of the Seven Maidens', w: ['ANTIOPE', 'KATJA', 'PENNY', 'DANIELLE'] },
      { n: 'More Maidens (& Their Vibe)', w: ['OSTENTATIA', 'SAM NIGHTINGALE', 'ZELDA', 'HORSE GIRLS'] },
      { n: 'Cast of The Seven', w: ['IZZY ROLAND', 'BECCA SCOTT', 'PERSEPHONE', 'REKHA SHANKAR'] },
      { n: 'Spyre & Senior Year Elements', w: ['AGUEFORT', 'TALESPIRE', 'BELLES', 'GRADUATION'] }
    ] },
    { id: 'shriek', g: [
      { n: 'Bram University Seniors', w: ['TERRY TALBO', 'MEGAN MIRROR', 'TUTI IV', 'SEVEN'] },
      { n: 'What the Seniors Are', w: ['WEREWOLF', 'GHOST', 'MUMMY', 'VAMPIRE'] },
      { n: 'Cast of Shriek Week', w: ['IFY NWADIWE', 'ALLY BEARDSLEY', 'LILY DU', 'DANI FERNANDEZ'] },
      { n: 'Monster College Life', w: ['DATING SIM', 'MYTHIC SYSTEM', 'BRAM U', 'CLUB FAIR'] }
    ] },
    { id: 'coffin', g: [
      { n: 'Dracula’s Road-Trip Entourage', w: ['SQUING', 'WETZEL', 'MAY WONG', 'ALEKSANDR'] },
      { n: 'Cast & GM of Coffin Run', w: ['JASMINE BHULLAR', 'ZAC OYAMA', 'IZZY ROLAND', 'ERIKA ISHII'] },
      { n: 'Running Gags & Traits', w: ['EATS LETTERS', 'CAN’T READ', 'CAT SCAN', 'MIRROR TALKS'] },
      { n: 'Vampire Road-Trip Essentials', w: ['COFFIN', 'CARRIAGE', 'SUNLIGHT', 'STAKE'] }
    ] },
    { id: 'acofaf', g: [
      { n: 'Attendees of the Bloom', w: ['K.P. HOB', 'ANDHERA', 'CHIRP', 'SQUAK'] },
      { n: 'More Beloved Fey & Companions', w: ['RUE', 'BINX', 'WUVVY', 'GRANDFATHER'] },
      { n: 'Lords of the Wing Lore', w: ['GREEN HUNTER', 'AIRRY PEARRY', 'JEREMY RENNER', 'SECRETARY BIRD'] },
      { n: 'Fey Courts & Game Mechanics', w: ['GOBLIN COURT', 'GOOD SOCIETY', 'LETTERS', 'HART HUNT'] }
    ] },
    { id: 'ravening', g: [
      { n: 'The Ravening War Party', w: ['DELISSANDRO', 'RAPHANIEL', 'KARNA', 'COLIN'] },
      { n: 'Cast & Guest DM', w: ['MATT MERCER', 'ANJALI BHIMANI', 'LOU WILSON', 'ZAC OYAMA'] },
      { n: 'Food Identities of the PCs', w: ['PROVOLONE', 'RADISH', 'MEAT LANDS', 'MANGO'] },
      { n: 'Calorum Prequel Staples', w: ['LADY AMANGEAUX', 'TWENTY YEARS', 'COMIDA', 'BULB'] }
    ] },
    { id: 'dadq', g: [
      { n: 'The Questing Queens', w: ['GERTRUDE', 'TWYLA', 'PRINCESS', 'TROYÁNN'] },
      { n: 'RuPaul’s Drag Race Cast', w: ['BOB', 'JUJUBEE', 'ALASKA', 'MONÉT'] },
      { n: 'Character Ancestries & Classes', w: ['ORC BARBARIAN', 'FAIRY RANGER', 'TIEFLING SORCERER', 'MERFOLK ARCHER'] },
      { n: 'Iconic Queens Lore', w: ['PINK SKIRT', 'UNDERWORLD', 'VENOMLANDS', 'FOEHAMMER'] }
    ] },
    { id: 'mentopolis', g: [
      { n: 'PIs Whose Concepts Are on the Board', w: ['HUNCH CURIO', 'IMELDA PULSE', 'CONRAD SCHINTZ', 'THE FIX'] },
      { n: 'More Brain Citizens', w: ['ANASTASIA', 'DAN FUCKS', 'STACY FAKENAME', 'DON AVARICCI'] },
      { n: 'Cast of Mentopolis', w: ['HANK GREEN', 'FREDDIE WONG', 'MIKE TRAPP', 'ALEX SONG-XIA'] },
      { n: 'What Those PIs Personify', w: ['CURIOSITY', 'HYPERFIXATION', 'CONSCIENCE', 'IMPULSE'] }
    ] },
    { id: 'burrow', g: [
      { n: 'The Stoat Family (Part 1)', w: ['TULA', 'VIOLA', 'THORN VALE', 'AVA'] },
      { n: 'The Stoat Kids & Friends', w: ['JAYSOHN', 'LILA', 'LUKAS', 'GOODEST BOY'] },
      { n: 'Cast & GM of Burrow’s End', w: ['AABRIA IYENGAR', 'RASHAWN SCOTT', 'JASPER CARTWRIGHT', 'SIOBHAN THOMPSON'] },
      { n: 'Blue Forest Secrets', w: ['LAST BAST', 'FIRST STOATS', 'PHOEBE', 'REACTOR CHARLIE'] }
    ] },
    { id: 'nsbu', g: [
      { n: 'Action-Movie Filmsonas', w: ['JACK MANHATTAN', 'KINGSKIN', 'GREG STOCKS', 'VIC ETHANOL'] },
      { n: 'Real-World Strip-Mall Folks', w: ['PAULA', 'LIV SKYLER', 'DANG', 'WENDELL'] },
      { n: 'The Other Two Pairs', w: ['JENNIFER DRIPS', 'RUSSELL FEELD', 'G13', 'USHA RAO'] },
      { n: 'Cast of Never Stop Blowing Up', w: ['JACOB WYSOCKI', 'IZZY ROLAND', 'IFY NWADIWE', 'ALEX SONG-XIA'] }
    ] },
    { id: 'titan', g: [
      { n: 'The Righteous Wrestlers', w: ['JULIUS MORTEM', 'THEA KITTERLOO', 'ADONIS', 'TABATHA'] },
      { n: 'WWE Superstars in the Dome', w: ['XAVIER WOODS', 'BAYLEY', 'KOFI KINGSTON', 'CHELSEA GREEN'] },
      { n: 'Character Builds & Quirks', w: ['HUMAN MONK', 'MINOTAUR', 'TABAXI ROGUE', 'A KING'] },
      { n: 'Arena & Commentary Extras', w: ['ANCIENT GREECE', 'MURPH & IFY', 'SPARKLY JACKET', 'TOURNAMENT'] }
    ] },
    { id: 'gladlands', g: [
      { n: 'The Dusty Do-Gooders', w: ['HUGI', 'POPPY PERSONA', 'QUINN WEDBUSH', 'TESS TUBE5'] },
      { n: 'More Do-Gooders & Alter Egos', w: ['CONNOR KAWASAKI', 'KOKOMO', 'HERBIE MIGGS', 'HISTORY HEAP'] },
      { n: 'Cast of Gladlands', w: ['VIC MICHAELIS', 'OSCAR MONTOYA', 'KIMIA BEHPOORNIA', 'JACOB WYSOCKI'] },
      { n: 'Post-Apocalyptic Kindness Tech', w: ['CARER VAN', 'GOOD GOO', 'BUMMEROMETER', 'GLAD MAX'] }
    ] },
    { id: 'dropout', g: [
      { n: 'Dimension 20: On a Bus! Cast', w: ['HAT', 'LINT', 'BLUE M&M', 'ARMY MAN'] },
      { n: 'Classic Game Changer Episodes', w: ['YES OR NO', 'SAM SAYS', 'ONE YEAR LATER', 'SAMALAMADINGDONG'] },
      { n: 'The Noise Boys & Host', w: ['JOSH RUBEN', 'ZAC OYAMA', 'BRENNAN', 'SAM REICH'] },
      { n: 'Dropout Running Gags', w: ['SPOONBILL', 'ALMONDS', 'DRAGON MASTER', 'TIME QUANGLE'] }
    ] }
  ];
})(typeof window !== 'undefined' ? window : global);
