// Generates and validates data/wordle.js:
// 25 season categories x 30 unique real/canon words (6 each of lengths 4, 5, 6, 7, 8) = 750 words.
'use strict';
const fs = require('fs'), path = require('path');
const SEASONS = require('../data/seasons');

const RAW = {
  fh: {
    w4: ['BALL','AYDA','PROM','BARD','HORN','YORB'],
    w5: ['SPYRE','FAETH','BOGGY','HELIO','BARON','CUBBY'],
    w6: ['GORGUG','FABIAN','ADAINE','GUKGAK','SQUEEM','GILEAR'],
    w7: ['KRISTEN','ANKARNA','SYLVAIR','JAWBONE','BADKIDS','YOGHURT'],
    w8: ['ELMVILLE','AGUEFORT','KALVAXUS','ABERNANT','OWLBEARS','FALLINEL'],
    notes: {
      BALL: 'Riz “The Ball” Gukgak — yes, he rolls into a literal ball.',
      AYDA: 'Ayda Aguefort, half-phoenix wizard and Fig’s girlfriend.',
      PROM: 'Site of the Prompocalypse — and Kalvaxus’s very bad night.',
      BARD: 'Fig’s starting class before collecting paladin, warlock, and fake-doctor levels.',
      HORN: 'Fig sprouted hers in Freshman Year and discovered her biological father was a devil.',
      YORB: 'SPEAK NOT OF THE NIGHT YORB.',
      SPYRE: 'The high-fantasy world of Fantasy High, The Seven, and Pirates of Leviathan.',
      FAETH: 'Figueroth’s surname — and Gilear’s, mostly covered in lemon yoghurt.',
      BOGGY: 'Boggy the Froggy, Adaine’s round, round familiar.',
      HELIO: 'The corn-cutie sun god Kristen politely walked away from.',
      BARON: 'Baron from the Baronies — Riz’s deeply unsettling “romænce partner”.',
      CUBBY: 'Bud Cubby, halfling postman and cheerful crafter of anarchic Molotovs.',
      GORGUG: '“Are you my dad?” — Gorgug Thistlespring, barbarian-artificer.',
      FABIAN: 'Fabian Aramais Seacaster — papa’s proud, dancing boy.',
      ADAINE: 'Adaine Abernant, Elven Oracle and puncher of her own terrible father.',
      GUKGAK: 'Riz and Detective Sklonda’s goblin surname.',
      SQUEEM: 'Everyone’s beloved crystal friend from the totally-seen summer break.',
      GILEAR: 'The Chosen One (briefly). Mostly a sad lunch lad covered in yoghurt.',
      KRISTEN: 'Kristen Applebees, chaotic cleric and serial ribbon-dancer.',
      ANKARNA: 'The corrupted giant deity of justice turned rage in Junior Year.',
      SYLVAIR: 'The Nightmare Forest realm tied to the Nightmare King.',
      JAWBONE: 'Jawbone O’Shaughnessey, reformed werewolf and Aguefort guidance counsellor.',
      BADKIDS: 'Aguefort Adventuring Academy’s most chaotic adventuring party.',
      YOGHURT: 'Gilear Faeth’s primary food group and wardrobe stain.',
      ELMVILLE: 'Home of Basrar’s Soda Fountain and an alarming number of corn cuties.',
      AGUEFORT: 'Arthur Aguefort, whose greatest magic is chronomancy (definitely not friendship).',
      KALVAXUS: 'Vice Principal Goldenhoard’s true red-dragon name.',
      ABERNANT: 'Adaine and Aelwyn’s terribly posh, terribly awful elven house.',
      OWLBEARS: 'Hoot! Growl! Aguefort’s unstoppable bloodrush squad.',
      FALLINEL: 'The stuck-up elven homeland Adaine couldn’t wait to leave.'
    }
  },
  tuc: {
    w4: ['PETE','CODY','DALE','NULL','RATS','SODA'],
    w5: ['RICKY','SOFIA','BROWN','DREAM','MOSES','WALLY'],
    w6: ['MATSUI','CONLAN','ESTHER','SUBWAY','STATEN','BAGELS'],
    w7: ['KUGRASH','SANCTUM','BODEGAS','THEATRE','PHANTOM','NEWYORK'],
    w8: ['KINGSTON','BROADWAY','BROOKLYN','GRAMERCY','SINCLAIR','DREAMERS'],
    notes: {
      PETE: 'Pete “the Plug” Conlan, Vox Phantasma of New York.',
      CODY: 'Cody “Night Angel” Walsh, Hot Topic mall-goth paladin-warlock.',
      DALE: 'Sofia Lee’s loving, very dead (then back!) husband.',
      NULL: 'The entropic void threatening the Dreaming in Chapter II.',
      RATS: 'Kugrash’s furry New York constituency — all hail Rat Jesus.',
      RICKY: 'Ricky Matsui, the world’s purest himbo firefighter.',
      SOFIA: 'Sofia Bicicleta Lee, Staten Island monk and Chosen One.',
      BROWN: 'Kingston Brown from uptown, the Vox Populi.',
      DREAM: 'The realm of Nod that mirrors waking New York.',
      MOSES: 'Robert Moses, the lich urban-planner villain of Chapter I.',
      WALLY: 'Wally Claus, the jolly, gigantic, endlessly earnest Santa of NYC.',
      MATSUI: 'Ricky’s surname — keeper of the Questing Blade until Cody showed up.',
      CONLAN: 'Pete’s surname — wild-magic sorcerer.',
      ESTHER: 'Esther Sinclair, librarian of the Sanctum of the Unsleeping City.',
      STATEN: 'Sofia Bicicleta Lee’s proud home borough.',
      BAGELS: 'Kugrash ate the Everything Bagel to save the city.',
      KUGRASH: 'Murph’s hairy-baby rat druid.',
      SANCTUM: 'The Gramercy Occult Society’s magical headquarters.',
      KINGSTON: 'Kingston Brown, cleric of New York City itself.',
      BROADWAY: 'Where Misty Moore starred before becoming Rowan Berry.',
      BROOKLYN: 'Home to half the Dream Team and a magical bridge.',
      GRAMERCY: 'Private park hiding the Unsleeping City’s occult society.',
      SINCLAIR: 'Esther Sinclair’s surname.'
    }
  },
  acoc: {
    w4: ['LIAM','RUBY','THEO','BULB','CAKE','MINT'],
    w5: ['ROCKS','SWEET','DAIRY','FUNGI','CANDY','GOOEY'],
    w6: ['CANDIA','COMIDA','CALROY','SWIFTY','GUMBAR','TOFFEE'],
    w7: ['AMETHAR','CALORUM','PRESTON','CRULLER','SUCROSI','SUGARED'],
    w8: ['BRASSICA','CIABATTA','CUMULOUS','FROSTING','CARAMELS','KNIGHTLY'],
    notes: {
      LIAM: 'Liam Wilhelmina of House Jawbreaker — started a seed guy, became a war guy.',
      RUBY: 'Princess Ruby Rocks, twin sister of Jet and acrobat rogue.',
      THEO: 'Sir Theobald Gumbar, loyal gummy-bear knight of Candia.',
      BULB: 'The refrigerator light worshipped across Calorum as the divine Bulb.',
      CAKE: 'Never trust a slice of cake — especially Lord Calroy Cruller.',
      MINT: 'Peppermint Preston’s signature flavour and Liam’s family heritage.',
      ROCKS: 'The royal house of Candia, descended from rock candy.',
      GOOEY: 'Queen Saccharina’s fiercely loyal chocolate-chip marauder.',
      CANDIA: 'The sweet, persecuted candy kingdom of Calorum.',
      COMIDA: 'The imperial capital where the Grand Tournament turned deadly.',
      CALROY: 'Lord Calroy Cruller — “You’re a piece of cake, Amethar!”',
      SWIFTY: 'A tiny, 43-year-old, twice-married, deeply unhinged gingerbread man.',
      GUMBAR: 'Sir Theobald’s surname — master of Knock and heavy armour.',
      AMETHAR: 'King Amethar Rocks, the Unfallen, who refused to die no matter what.',
      CALORUM: 'The food-pyramid continent where Candy Land meets Game of Thrones.',
      PRESTON: 'Peppermint Preston, Liam’s beloved candy piglet. Never forgotten.',
      CRULLER: 'Calroy’s traitorous surname — sliced in half by Payment Day.',
      SUCROSI: 'The Sucrosi Road — site of the deadly episode 2 ambush.',
      BRASSICA: 'Pontifex Belizabeth Brassica, ruthless head of the Bulbian Church.',
      CIABATTA: 'Imperator Ciabatta of Ceresia, who allied with Calroy.',
      CUMULOUS: 'Cumulous Rocks, Zac’s Way of the Long Death monk.'
    }
  },
  aso: {
    w4: ['SKIP','RIVA','PLUG','DUKE','SHIP','CREW'],
    w5: ['WURST','BARRY','SLUGS','SWARM','CLONE','LASER'],
    w6: ['SIDNEY','ENCINO','GUNNIE','AURORA','CASINO','GALAXY'],
    w7: ['NEBBINS','BAUSTIN','ANDROID','CREDITS','VENTING','GUNSHIP'],
    w8: ['MARGARET','STARSHIP','TAKAMORI','RECRUITS','PLEASURE','OVERLORD'],
    notes: {
      SKIP: 'Norman “Skipper” Takamori — or rather, the brain slug piloting his skull.',
      RIVA: 'Siobhan’s telepathic aquatic alien who fell headlong into Pleasure Putty MLM.',
      PLUG: 'Plug of Plug’s Butt-Ugly Stuff Hut — tomorrow he’s gonna die (probably).',
      DUKE: 'Loose Duke, the courier holed up in Jackalope Ridge with a package.',
      WURST: 'The Red Hot — later renamed The Wurst, the crew’s beloved junker ship.',
      BARRY: 'Big Barry Syx! “THE BALL IS ROLLING UP!”',
      SLUGS: 'Cerebro-slugs like Skip who hijack unsuspecting starship captains.',
      SIDNEY: 'Sundry Sidney, Emily’s Swiss-army-knife android with a grenade launcher.',
      ENCINO: 'Margaret Encino, Ally’s corporate-girlboss mastermind on a tablet.',
      GUNNIE: 'Gunthrie “Gunnie” Miggles-Rashbax, heavily indebted cyborg gambler.',
      AURORA: 'Aurora Nebbins, the terrifyingly adorable giant space-hound.',
      CASINO: 'Rec 97 / Mas Vegas — where Gunnie and Barry had a legendary hot exit.',
      NEBBINS: 'Aurora Nebbins’s surname.',
      BAUSTIN: 'Space-Texas planet of Baustin, home of Plug’s Butt-Ugly Stuff Hut.',
      MARGARET: 'Margaret Encino — funding a galactic rebellion through timely emails.',
      TAKAMORI: 'Norman “Skipper” Takamori, the deeply unpleasant human host of Skip.',
      PLEASURE: 'Pleasure Putty — totally not a pyramid scheme, says Riva.'
    }
  },
  neverafter: {
    w4: ['PUSS','YLFA','WOLF','BOOK','FROG','TALE'],
    w5: ['GOOSE','ELODY','FAIRY','THORN','TOWER','WOODS'],
    w6: ['GERARD','MOTHER','GANDER','PRINCE','WICKED','CURSED'],
    w7: ['TIMOTHY','AUTHORS','GLASSES','PUPPETS','SPINDLE','KINGDOM'],
    w8: ['ROSAMUND','ALPHONSE','PRINCESS','SHOEBURG','SLIPPERS','WOODSMAN'],
    notes: {
      PUSS: 'Puss in Boots, Zac’s razor-sharp feline trickster.',
      YLFA: 'Ylfa Snorgelsson, Emily’s Red Riding Hood barbarian.',
      GOOSE: 'Mother Timothy Goose, keeper of the Book of Stories.',
      ELODY: 'Princess Elody, Prince Gerard’s exasperated estranged wife.',
      GERARD: 'Prince Gerard of Greenleigh, Murph’s frog-cursed royal.',
      GANDER: 'The terrifying cosmic Gander stalking the Neverafter.',
      TIMOTHY: 'Mother Timothy Goose, Ally’s storybook shepherd.',
      AUTHORS: 'The cosmic forces rewriting the Neverafter’s darkest drafts.',
      ROSAMUND: 'Princess Rosamund du Prix, Siobhan’s briar-pierced Sleeping Beauty.',
      ALPHONSE: 'Alphonse the mule — a very tired steed in a very scary world.',
      SHOEBURG: 'Home of the Old Woman Who Lived in a Shoe.'
    }
  },
  cloudward: {
    w4: ['ZOOD','ZERN','GATH','WIND','GEAR','BARK'],
    w5: ['GOTCH','MARYA','MONTY','TORSE','RADIO','GULCH'],
    w6: ['ZEPHYR','STRAKA','TABIRA','AIRMAN','CIPHER','CLOUDS'],
    w7: ['MAXWELL','OLETHRA','COMFREY','DAISUKE','JUNKOVA','CHAPMAN'],
    w8: ['WEALWELL','MECHLEOD','AERONAUT','AIRSHIPS','AVIATORS','SKYSHIPS'],
    notes: {
      ZOOD: 'The fabled 28th lost continent of Gath that Professor Comfrey vanished seeking.',
      ZERN: 'The scarred twin realm entangled with Zood across the Biangle.',
      GATH: 'The home world of the Windrider Society and Gotch Industries.',
      GOTCH: 'Maxwell Gotch — and his six brothers, including fan-favourite Wealwell.',
      MARYA: 'Marya Junková, Emily’s sharp-tongued veteran Wind Rider.',
      MONTY: 'Montgomery LaMontgommery, Lou’s famous author-adventurer.',
      TORSE: 'The clockwork companion given a new heart by Comfrey.',
      ZEPHYR: 'Professor Comfrey MacLeod’s legendary skyship.',
      STRAKA: 'The terrifying force linked to Zern and Zood’s ancient war.',
      TABIRA: 'Tabira City, where long-lost twins cross paths in Zood.',
      MAXWELL: 'Maxwell Gotch, Murph’s youngest Gotch son turned sky-brawler.',
      OLETHRA: 'Olethra MacLeod, Ally’s 20-year-old pilot of the MechLeod.',
      COMFREY: 'Professor Comfrey MacLeod, missing explorer and serial spender of Gotch funds.',
      DAISUKE: 'Daisuke Bucklesby, Zac’s 80-year-old sharpshooting Wind Rider.',
      JUNKOVA: 'Marya’s surname aboard the Zephyr.',
      CHAPMAN: 'Vanellope Chapman, Siobhan’s powerhouse Wind Rider.',
      WEALWELL: 'Wealwell Gotch — instantly adopted by the entire table in Episode 1.',
      MECHLEOD: 'Olethra’s trusty mechanical brawler suit.',
      AERONAUT: 'Anyone who travels by airship, like the crew of the Zephyr.'
    }
  },
  ccod: {
    w4: ['GOTH','FANG','BITE','CLAN','TOWN','MIST'],
    w5: ['MITCH','ZAETH','MAYOR','BLOOD','VOTES','COVEN'],
    w6: ['VESPER','PURPEE','WORTHY','BRUJAH','OREGON','ZONING'],
    w7: ['LAVONTE','BONDANA','VENTRUE','COTERIE','COUNCIL','HUNTERS'],
    w8: ['CHILDERS','TOREADOR','DARKNESS','VAMPIRIC','COUNCILS','IMMORTAL'],
    notes: {
      MITCH: 'Mitch “Darkness Man” Frederick, Murph’s Nosferatu superhero-vampire.',
      ZAETH: 'Zaeth Bondana, Zac’s Brujah vampire in the Red Iron Coterie.',
      MAYOR: 'In Purpee, Oregon, the town’s mayor is literally a dog.',
      VESPER: 'Vesper “Bat Child” Childers, Emily’s Nosferatu sidekick with a passion for zoology.',
      PURPEE: 'Purpee, Oregon (Pop. 18,006) — where exiled vampires run city council.',
      WORTHY: 'LaVonte Worthy, Lou’s suave Ventrue vampire.',
      BRUJAH: 'Zaeth Bondana’s rebellious Vampire: The Masquerade clan.',
      ZONING: 'The true horror facing Purpee’s undead city council (besides bake sales).',
      LAVONTE: 'LaVonte Worthy, Lou Wilson’s Ventrue vampire.',
      BONDANA: 'Zaeth’s surname in City Council of Darkness.',
      VENTRUE: 'The blue-blood clan of both HJ Wingstreet and LaVonte Worthy.',
      COTERIE: 'The Red Iron Coterie — exiled from San Francisco to Purpee.',
      CHILDERS: 'Vesper Childers’s surname.',
      TOREADOR: 'La Contesse Madelaine d’Artois’s artistic vampire clan.'
    }
  },
  toylight: {
    w4: ['WYON','BABA','JACK','DOLL','BEAR','TOYS'],
    w5: ['CLYDE','PLUSH','FLAME','LIGHT','LIONS','BLOCK'],
    w6: ['HORSEY','AUBREY','KEWPIE','SHADOW','CRADLE','BATTLE'],
    w7: ['CALYPSO','TINSLEY','PIMPLOE','SOLDIER','NURSERY','ROCKING'],
    w8: ['ADELAIDE','TOYLIGHT','STUFFING','CUTIEPIE','PLAYTIME','SOLDIERS'],
    notes: {
      WYON: 'Wyon, Lou’s battle-axe-wielding plush lion barbarian.',
      BABA: 'Baba the Bear, Siobhan’s teddy bear rogue backup.',
      CLYDE: 'Ol’ Clyde Horsey, Murph’s rocking-horse ranger who fires arrows with his rails.',
      HORSEY: 'Ol’ Clyde Horsey — rocking horse, grizzled veteran of the nursery.',
      AUBREY: 'The older brother who lights the tea candle to guard his sister’s nursery.',
      KEWPIE: 'Tiddlywinks “Cutie Pie” is a Brooklyn-accented Kewpie doll fighter.',
      CALYPSO: 'Calypso, Ally’s fluffy plush rabbit warlock.',
      TINSLEY: 'Avery Augustus Archibald Tinsley, Zac’s stalwart tin soldier.',
      PIMPLOE: 'Pimploe the pincushion clown rogue, Lou’s second character.',
      ADELAIDE: 'The little girl whose nursery and imagination the toys fight to protect.',
      TOYLIGHT: 'The enchanted tea-candle beacon holding back the encroaching dark.',
      CUTIEPIE: 'Emily Axford’s Kewpie-doll fighter Tiddlywinks’s nickname.'
    }
  },
  bloodkeep: {
    w4: ['LAVA','RING','ORCS','EVIL','DOOM','BONE'],
    w5: ['EFINK','TRAPP','CROWN','GHOUL','HORDE','SKULL'],
    w6: ['MAGGIE','LILITH','MARKUS','MERCER','TOWERS','LAVAED'],
    w7: ['LEILAND','SPIDERS','VILLAIN','MINIONS','VOLCANO','VORPAHL'],
    w8: ['SOKHBARR','KRAZTHUN','DARKLORD','FORTRESS','HALFLING','ADVISORS'],
    notes: {
      EFINK: 'Efink Murderdeath, Amy Vorpahl’s chaotic evil cleric.',
      TRAPP: 'Mike Trapp, who played Sokhbarr (and created Um, Actually!).',
      MAGGIE: 'Rekha Shankar’s formidable barbarian warlord Maggie.',
      LILITH: 'Erika Ishii’s terrifyingly sweet spider-lady Lilith.',
      MARKUS: 'Ify Nwadiwe’s rogue Markus St. Vincent, Captain of the Forgotten Fleet.',
      MERCER: 'Matthew Mercer’s Dimension 20 debut as the hapless Kraz-Thun / Leiland.',
      LEILAND: 'Matt Mercer’s dread knight who could not roll above a 5 to save his life.',
      VORPAHL: 'Amy Vorpahl, who played Efink Murderdeath.',
      SOKHBARR: 'Mike Trapp’s beast-master ranger with his beloved scream beast, J’er’em’ih.',
      KRAZTHUN: 'Leiland’s grand, ominous dark-lord alias.'
    }
  },
  tiny: {
    w4: ['BEAN','BUGS','SAFE','WALL','LOOT','MINI'],
    w5: ['AGNES','CARGO','MICRO','VAULT','HOUSE','HEIST'],
    w6: ['BOOMER','BEETLE','GARDEN','TOYBOX','PLANTS','CREEPS'],
    w7: ['DIGGINS','MCELROY','ROBBERY','INSECTS','HEISTED','GARAGES'],
    w8: ['BORROWER','BACKYARD','CRIMINAL','SUBURBAN','FIGURINE','PLANNING'],
    notes: {
      BEAN: 'Griffin McElroy’s tiny Bittyfolk monk.',
      AGNES: 'Jessica Ross’s fairy bard, who runs Shoeby’s Casino.',
      CARGO: 'Car-Go Jones, Travis McElroy’s transforming toy car.',
      BOOMER: 'Clint McElroy’s Hercules-beetle fighter Boomer Coleoptera.',
      DIGGINS: 'Rick Diggins — Justin McElroy’s multi-persona action figure (Digginsaurus Rick!).',
      MCELROY: 'Justin, Travis, Griffin, and Clint of The Adventure Zone & MBMBaM.'
    }
  },
  leviathan: {
    w4: ['GOLD','SAIL','TIDE','BOAT','REEF','HULL'],
    w5: ['SUNNY','SHARK','PLANK','STORM','SWORD','BRINE'],
    w6: ['CHEESE','MYRTLE','MARCID','PIRATE','CANNON','ISLAND'],
    w7: ['TYPHOON','BRAKKOW','MARISHA','CORSAIR','UNLUCKY','ANCHORS'],
    w8: ['BISCOTTO','TREASURE','FLOATING','BOARDING','SEAFARER','CAPTAINS'],
    notes: {
      SUNNY: 'Sunny Biscotto, Marisha Ray’s aarakocra paladin.',
      CHEESE: 'Cheese Stormcrank, Carlos Luna’s beloved gnome wizard.',
      MYRTLE: 'Aabria Iyengar’s Dimension 20 debut as the sharp-witted Myrtle!',
      MARCID: 'B. Dave Walters’s swashbuckling Marcid the Typhoon.',
      TYPHOON: 'Marcid’s fearsome pirate moniker.',
      BRAKKOW: '“Unlucky” Jack Brakkow, Matthew Mercer’s cursed pirate.',
      MARISHA: 'Marisha Ray, sailing into Spyre from Critical Role.',
      BISCOTTO: 'Sunny’s piratical surname.'
    }
  },
  mice: {
    w4: ['LARS','LOAM','CLUE','HALL','MICE','MOLE'],
    w5: ['DAISY','VICAR','GRANT','REKHA','KATIE','SKUNK'],
    w6: ['GANGIE','MANORS','MURDER','BADGER','BUTLER','ESTATE'],
    w7: ['RAPHAEL','MYSTERY','WINDOWS','MANSION','BUTLERS','SUSPECT'],
    w8: ['BUCKSTER','PRESCOTT','SHERLOCK','SUSPECTS','MANSIONS','DETECTED'],
    notes: {
      SKUNK: 'Buckster $ Boyd is a javelina, “otherwise known as a skunk pig”.',
      LARS: 'Lars Vandenchomp, Ally Beardsley’s fiercely loyal hound.',
      LOAM: 'Loam Hall — the lavish country estate where Squire Badger meets his end.',
      DAISY: 'Daisy D’umpstaire, Rekha Shankar’s raccoon rogue.',
      VICAR: 'Vicar Ian Prescott, Raphael Chestang’s owl clergyman.',
      GRANT: 'Grant O’Brien — star detective Sylvester Cross (and Breaking News legend).',
      REKHA: 'Rekha Shankar, returning as Daisy D’umpstaire.',
      KATIE: 'Katie Marovitch — played Gangie Green (and later Dragon Master of On a Bus!).',
      GANGIE: 'Gangie Green, Katie’s delightfully shady weasel.',
      BUCKSTER: 'Buckster $ Boyd, Sam Reich’s oil-baron peccary with a dollar sign for a middle name.',
      PRESCOTT: 'Vicar Ian Prescott’s surname.'
    }
  },
  mismag: {
    w4: ['EVAN','WAND','DUEL','OWLS','GOAT','MAGE'],
    w5: ['KELMP','BROOM','MAGIC','PILOT','SPELL','TRASH'],
    w6: ['JAMMER','TANAKA','AABRIA','WIZARD','SPELLS','POTION'],
    w7: ['WHITNEY','BRITAIN','MUGGLES','MISFITS','WARLOCK','ACADEMY'],
    w8: ['GOWPENNY','EXCHANGE','SORCERER','CAULDRON','SPELLING','CHARMING'],
    notes: {
      EVAN: 'Evan Kelmp, Brennan Lee Mulligan’s delightfully cursed shadow-boy.',
      GOAT: '“EAT TRASH, BEAT TRASH!” — Gowpenny’s proud Goat House motto.',
      KELMP: '“What do you want me to tell your family?” — Evan Kelmp’s terrifying duel line.',
      JAMMER: 'Whitney Jammer, Lou Wilson’s supportive basketball-captain wizard.',
      TANAKA: 'K (Karen Keiko Tanaka), Erika Ishii’s character.',
      AABRIA: 'Aabria Iyengar, Dimension 20’s first guest Game Master.',
      WHITNEY: 'Whitney Jammer’s given name.',
      GOWPENNY: 'Gowpenny Academy of Arcane Arts — the British wizarding school.'
    }
  },
  seven: {
    w4: ['PONY','RIDE','GIRL','OATH','MARE','COLT'],
    w5: ['PENNY','KATJA','ZELDA','BECCA','HORSE','MAIDS'],
    w6: ['SENIOR','HORSES','STABLE','QUESTS','SADDLE','RIDING'],
    w7: ['ANTIOPE','CLEAVER','WALLACE','MAIDENS','CRYSTAL','BRIDLES'],
    w8: ['DANIELLE','GRADUATE','PONYTAIL','STALLION','GALLOPED','BARONIES'],
    notes: {
      PENNY: 'Penny Luckstone, Becca Scott’s halfling rogue.',
      KATJA: 'Katja Cleaver, Rekha Shankar’s horse-girl fighter.',
      ZELDA: 'Zelda Donovan, Brennan’s sweet satyr barbarian and Gorgug’s girlfriend.',
      BECCA: 'Becca Scott, who brought Penny Luckstone to life.',
      ANTIOPE: 'Antiope Jones, Aabria Iyengar’s natural leader of The Seven.',
      CLEAVER: 'Katja’s surname.',
      WALLACE: 'Ostentatia Wallace, Izzy Roland’s glorious dwarf cleric.',
      MAIDENS: 'The Seven Maidens rescued from Kalvaxus’s crystal cages.',
      DANIELLE: 'Danielle Barkstock, Erika Ishii’s half-elf druid.',
      BARONIES: 'Belles of the Baronies — one of The Seven’s all-time fan-favourite episodes.'
    }
  },
  shriek: {
    w4: ['BRAM','TUTI','DATE','DORM','HOWL','KISS'],
    w5: ['TERRY','MEGAN','SEVEN','CRUSH','MUMMY','GHOST'],
    w6: ['MIRROR','CAMPUS','MYTHIC','FRIGHT','SHRIEK','DATING'],
    w7: ['MONSTER','ROMANCE','HORRORS','SECRETS','COLLEGE','HAUNTED'],
    w8: ['WEREWOLF','VAMPIRES','STUDENTS','ROMANTIC','GHOULISH','MONSTERS'],
    notes: {
      BRAM: 'Bram University, the prestigious monster/human college of Shriek Week.',
      TUTI: 'Tuti IV, Lily Du’s mummy royalty.',
      TERRY: 'Terry Talbo, Ify Nwadiwe’s werewolf heartthrob.',
      MEGAN: 'Megan Mirror, Ally Beardsley’s ghostly psychology major.',
      SEVEN: 'Dani Fernandez’s vampire, an accounting major whose dad is The Count.',
      MIRROR: 'Megan Mirror’s surname.'
    }
  },
  coffin: {
    w4: ['ROAD','VAMP','BATS','TOMB','CAPE','MOON'],
    w5: ['STAKE','NIGHT','CRYPT','CLOAK','ASHES','DRIVE'],
    w6: ['SQUING','WETZEL','COFFIN','CARLOS','UNDEAD','HEARSE'],
    w7: ['JASMINE','BHULLAR','DRACULA','VAMPIRE','STAKING','COFFINS'],
    w8: ['ROADTRIP','SUNLIGHT','MIDNIGHT','CARRIAGE','SANGUINE','BLOODRED'],
    notes: {
      SQUING: 'Squing, Zac Oyama’s letter-eating vampire, the first Dracula ever sired.',
      WETZEL: 'Carlos Luna’s human vampire-to-be, never far from a pocket mirror.',
      COFFIN: 'The cramped transport carrying a nearly-dead Dracula home.',
      CARLOS: 'Carlos Luna, Wetzel’s player (and Cheese Stormcrank!).',
      JASMINE: 'Jasmine Bhullar, GM of Coffin Run (and Army Man in On a Bus!).',
      BHULLAR: 'Jasmine Bhullar’s surname.',
      DRACULA: 'The famously dramatic boss the crew must haul back to Transylvania.'
    }
  },
  acofaf: {
    w4: ['WING','BINX','FEYS','TEAS','NEST','ROSE'],
    w5: ['CHIRP','SQUAK','WUVVY','BLOOM','COURT','HEDGE'],
    w6: ['APOLLO','SUNTAR','GOBLIN','PIXIES','REGENT','RUMOUR'],
    w7: ['ANDHERA','DELLOSO','FEATHER','AIRAVIS','LETTERS','COURTLY'],
    w8: ['CHOPPLEY','GRABALBA','COURTIER','BLOSSOMS','FEATHERS','SCANDALS'],
    notes: {
      BINX: 'BINX Choppley, Surena Marie’s Arcane Trickster rogue.',
      CHIRP: 'Lady Chirp Featherfowl, Emily Axford’s scheming bird-cousin.',
      SQUAK: 'Lord Squak Airavis, Lou Wilson’s cousin-in-crime and author of The Green Hunter.',
      WUVVY: 'Rue’s devoted, deeply smitten satyr attendant.',
      BLOOM: 'The once-a-century Fey social season at the heart of the campaign.',
      APOLLO: 'Prince Apollo — memorably defeated by Hob’s double Nat 20s.',
      GOBLIN: 'Major K.P. Hob’s deeply honourable (and chaotic) Court.',
      PIXIES: 'The Pack of Pixies, BINX’s found family.',
      ANDHERA: 'Prince Andhera, Omar Najam’s brooding prince of the Unseelie Court.',
      DELLOSO: 'Delloso de la Rue, Oscar Montoya’s beloved Master of Ceremonies.',
      AIRAVIS: 'Lord Squak’s aristocratic surname — Earl of Peckersburg!',
      CHOPPLEY: 'BINX Choppley’s surname.',
      GRABALBA: 'Viscountess Grabalba of the Goblin Court.'
    }
  },
  ravening: {
    w4: ['MEAT','PLUM','SEED','PEAR','SALT','CHOP'],
    w5: ['KARNA','COLIN','THANE','FRUIT','SPICE','FEAST'],
    w6: ['SOLARA','KATZON','BISHOP','ANJALI','TOMATO','RADISH'],
    w7: ['PREQUEL','WARFARE','EMPEROR','BISHOPS','CHEDDAR','TRAITOR'],
    w8: ['CHARLOCK','BANQUETS','PLOTTING','NOBILITY','POISONED','CONCORDS'],
    notes: {
      KARNA: 'Karna Solara, Aabria Iyengar’s shadowed rogue.',
      COLIN: 'Colin Provolone, Zac Oyama’s deceptively mild cheese rogue.',
      THANE: 'Thane Delissandro Katzon, Lou Wilson’s towering Meat Lands warrior.',
      SOLARA: 'Karna’s surname.',
      KATZON: 'Delissandro’s surname.',
      BISHOP: 'Bishop Raphaniel Charlock, Brennan’s utterly unhinged radish clergyman.',
      ANJALI: 'Anjali Bhimani, who played Lady Amangeaux Epicée du Peche.',
      RADISH: 'Bishop Raphaniel Charlock’s unassuming vegetable heritage.',
      CHARLOCK: 'Bishop Raphaniel Charlock — “We’re ALL going to die!”'
    }
  },
  dadq: {
    w4: ['DRAG','WIGS','SLAY','HEEL','DIVA','GOWN'],
    w5: ['TWYLA','MONET','QUEEN','WITCH','QUEST','TIARA'],
    w6: ['ALASKA','SEQUIN','RUNWAY','QUEENS','CORSET','VELVET'],
    w7: ['JUJUBEE','TROYANN','DRAGONS','SCEPTRE','GLITTER','MERMAID'],
    w8: ['GERTRUDE','MERMAIDS','QUESTING','FABULOUS','UNDERSEA','PALADINS'],
    notes: {
      TWYLA: 'Jujubee’s flirty, chaotic fairy ranger.',
      MONET: 'Monét X Change, who plays merfolk archer Troyánn.',
      ALASKA: 'Alaska Thunderfuck, playing soft-spoken orc barbarian Princess Foehammer.',
      JUJUBEE: 'RuPaul’s Drag Race icon playing Twyla.',
      TROYANN: 'Monét X Change’s estranged underwater princess.',
      GERTRUDE: 'Bob the Drag Queen’s immortal witch with anxiety and natural leadership.'
    }
  },
  mentopolis: {
    w4: ['NOIR','MIND','COPS','HANK','WONG','CASE'],
    w5: ['HUNCH','CURIO','ELIAS','HODGE','PULSE','BRAIN'],
    w6: ['CONRAD','IMELDA','MEMORY','BRAINS','NERVES','OFFICE'],
    w7: ['SCHINTZ','TENSION','FREDDIE','SYNAPSE','NEURONS','NOIRISH'],
    w8: ['FAKENAME','THALAMUS','AVARICCI','LOATHING','GANGSTER','MEMORIES'],
    notes: {
      NOIR: '1920s/30s hard-boiled detective vibes inside a human brain.',
      HANK: 'Hank Green, delivering gloriously real science facts as The Fix.',
      WONG: 'Freddie Wong, playing Daniel “Dan” Fucks (Pleasure).',
      HUNCH: 'Detective Hunch Curio, Mike Trapp’s curiosity incarnate.',
      CURIO: 'Hunch Curio’s surname.',
      ELIAS: 'Elias Hodge — the human whose mind houses all of Mentopolis.',
      HODGE: 'Elias Hodge’s surname.',
      PULSE: 'Imelda Pulse (Im. Pulse!), Siobhan’s chaotic dame.',
      CONRAD: 'Conrad Schintz (Con. Schintz!), Alex Song-Xia’s sweet conscience.',
      IMELDA: 'Imelda Pulse’s first name.',
      SCHINTZ: 'Conrad’s punny surname.',
      TENSION: 'Anastasia Tension (A. Tension!), Danielle Radford’s dogged reporter.',
      FREDDIE: 'Freddie Wong.',
      FAKENAME: 'Stacy Fakename, the least convincing name in Mentopolis.',
      THALAMUS: 'Mr. Thalamus, a key Mentopolis brain landmark.',
      AVARICCI: 'Don Avaricci, the greedy mob boss of Mentopolis.',
      LOATHING: 'Madame Loathing — turned from foe to understood ally by Conrad.'
    }
  },
  burrow: {
    w4: ['TULA','LILA','BLUE','BAST','PAWS','DENS'],
    w5: ['SHREW','VIOLA','STOAT','LUKAS','CLAWS','FERNS'],
    w6: ['PHOEBE','FOREST','FAMILY','BURROW','MUTANT','WEASEL'],
    w7: ['JAYSOHN','RASHAWN','REACTOR','SURVIVE','WARRENS','TUNNELS'],
    w8: ['DENIZENS','MUSTELID','RADIATED','WOODLAND','REACTORS','SURVIVAL'],
    notes: {
      TULA: 'Brennan Lee Mulligan’s fierce, devoted mama stoat.',
      LILA: 'Izzy Roland’s fearless, terrifyingly observant youngest stoat.',
      BLUE: 'The mysterious radioactive energy shaping the Blue Forest.',
      BAST: 'Last Bast — the hidden stoat fortress.',
      VIOLA: 'Rashawn Nadine Scott’s stoat paladin, Thorn’s wife and Tula’s sister.',
      STOAT: 'The heroic mustelid family at the centre of Burrow’s End.',
      LUKAS: 'The congested stoat Eloquence Bard who instantly pledged fealty to Jaysohn.',
      PHOEBE: 'The terrifying fifth First Stoat behind the Reactor Charlie meltdown.',
      JAYSOHN: 'Siobhan Thompson’s gloriously chaotic stoat boy.',
      RASHAWN: 'Rashawn Nadine Scott, who played Viola.',
      REACTOR: 'Reactor Charlie — the human nuclear facility beneath the forest.'
    }
  },
  nsbu: {
    w4: ['DANG','TAPE','BANG','BOOM','CARS','FIST'],
    w5: ['PAULA','JACOB','DRIPS','VIDEO','STUNT','BLAST'],
    w6: ['STOCKS','SKYLER','MORRIS','ACTION','STUNTS','REWIND'],
    w7: ['ETHANOL','WENDELL','RUSSELL','WYSOCKI','NWADIWE','SHANKAR'],
    w8: ['KINGSKIN','JENNIFER','EXPLODED','DYNAMITE','CASSETTE','STUNTMAN'],
    notes: {
      DANG: 'Andy “Dang” Litefoot — Jacob Wysocki’s lovable stoner turned super-spy Greg Stocks.',
      TAPE: 'The cursed VHS tape at Dave’s Video World that sucked everyone in.',
      PAULA: 'Paula Donvalson, Izzy Roland’s Midwestern divorcee turned loose-cannon cop Jack Manhattan.',
      JACOB: 'Jacob Wysocki — bringing loud, fearless chaos to the Dome.',
      DRIPS: 'Jennifer Drips, Ally Beardsley’s cat-burglar action persona.',
      STOCKS: '“Stocks. Greg Stocks.” — Dang’s James Bond filmsona.',
      SKYLER: 'Liv Skyler, Alex Song-Xia’s preppy valedictorian trapped inside Kingskin.',
      MORRIS: 'Wendell Morris, Ify Nwadiwe’s regular guy turned Vin Diesel homage Vic Ethanol.',
      ETHANOL: 'Vic Ethanol — live fast, drive furious.',
      WENDELL: 'Wendell Morris’s first name.',
      RUSSELL: 'Russell Feeld, Ally’s real-world persona.',
      WYSOCKI: 'Jacob Wysocki’s surname.',
      NWADIWE: 'Ify Nwadiwe’s surname (and host of Um, Actually!).',
      SHANKAR: 'Rekha Shankar, playing grandmother Usha Rao / lanky hacker G13.',
      KINGSKIN: 'Alex Song-Xia’s massive crime-lord filmsona.',
      JENNIFER: 'Jennifer Drips’s first name.'
    }
  },
  titan: {
    w4: ['BELT','GODS','ZEUS','SLAM','MATS','BOUT'],
    w5: ['TABBY','GREEK','TITAN','ARENA','BOUTS','HEELS'],
    w6: ['BAYLEY','XAVIER','JULIUS','ADONIS','ATHENS','TITANS'],
    w7: ['TABATHA','CHELSEA','OLYMPUS','WRESTLE','ATHLETE','GRAPPLE'],
    w8: ['MINOTAUR','TAKEDOWN','GRAPPLER','COLISEUM','WRESTLER','CHAMPION'],
    notes: {
      TABBY: 'Chelsea Green’s cat-pun-loving tabaxi rogue Tabatha.',
      BAYLEY: 'WWE Superstar playing minotaur barbarian Thea Kitterloo.',
      XAVIER: 'Xavier Woods, playing human monk Julius Mortem.',
      JULIUS: 'Julius Mortem, Xavier Woods’s righteous wrestler.',
      ADONIS: 'King Adonis Thanaformus (“Spoiler alert, he’s a king!”) played by Kofi Kingston.',
      ATHENS: 'Ancient Greek setting for the Tournament of the Gods.',
      TABATHA: 'Chelsea Green’s tabaxi rogue.',
      CHELSEA: 'Chelsea Green, WWE Superstar in the Dome.',
      MINOTAUR: 'Thea Kitterloo’s ferocious ancestry.',
      TAKEDOWN: 'Titan Takedown — with Murph and Ify on post-match commentary!'
    }
  },
  gladlands: {
    w4: ['HUGI','GLAD','VANS','MAIL','KIND','CARE'],
    w5: ['QUINN','POPPY','KIMIA','OSCAR','WASTE','HAPPY'],
    w6: ['KOKOMO','CONNOR','HERBIE','DESERT','MANNER','CARERS'],
    w7: ['WEDBUSH','PERSONA','HARMONY','MANNERS','GLADMAX','KINDEST'],
    w8: ['KAWASAKI','GOODNESS','DOGOODER','CARERVAN','DELIVERY','CHEERFUL'],
    notes: {
      HUGI: 'Vic Michaelis’s Dimension 20 debut character in Gladlands!',
      GLAD: 'A “world gone glad” — Mad Max meets Mr. Rogers.',
      MAIL: 'The Dusty Do-Gooders deliver mail and perform acts of service in their Carer Van.',
      QUINN: 'Quinn Wedbush, Ally Beardsley’s Dusty Do-Gooder.',
      POPPY: 'Poppy Persona, Oscar Montoya’s fabulous wasteland performer.',
      KIMIA: 'Kimia Behpoornia, making her Dome debut as Tess Tube5.',
      OSCAR: 'Oscar Montoya, returning to the Dome after A Court of Fey & Flowers.',
      KOKOMO: 'Jacob Wysocki’s Gladlands character.',
      CONNOR: 'Connor Kawasaki, Zac Oyama’s character.',
      HERBIE: 'Herbie Miggs — Poppy Persona’s austere History Heap alter ego.',
      WEDBUSH: 'Quinn Wedbush’s surname.',
      PERSONA: 'Poppy Persona’s stage surname.',
      KAWASAKI: 'Connor Kawasaki’s surname.',
      GLADMAX: 'The fandom’s affectionate pitch for Gladlands.',
      DOGOODER: 'The party of “Dusty Do-Gooders” spreading Good Goo across the wastes.',
      CARERVAN: 'The crew’s tricked-out community-care vehicle.'
    }
  },
  dropout: {
    w4: ['LINT','HATS','BIRD','DOME','DICE','BOSS'],
    w5: ['NOISE','REICH','BIRDS','EMILY','MURPH','OYAMA'],
    w6: ['ALMOND','PROMPT','BUZZER','POINTS','PODIUM','WILSON'],
    w7: ['BRENNAN','SIOBHAN','DROPOUT','QUANGLE','RULETTE','AXFORDS'],
    w8: ['MULLIGAN','THOMPSON','CHANGERS','TABLETOP','COMEDIAN','LAUGHTER'],
    notes: {
      LINT: 'Matthew (“Mark”) Mercer’s legendary character in Dimension 20: On a Bus!',
      HATS: 'Hat — Brennan Lee Mulligan’s character in Katie Marovitch’s Dimension 20: On a Bus!',
      DOME: 'The iconic neon-lit studio set where Dimension 20 is filmed.',
      NOISE: 'Make Some Noise — spun off from Game Changer’s Noise Boys.',
      REICH: 'Sam Reich — “I’ve been here the whole time!”',
      BIRDS: 'Brennan’s notorious kryptonite on Game Changer (roseate spoonbill!).',
      EMILY: 'Emily Axford — Chaos Queen of Dimension 20 and NADDPOD.',
      MURPH: 'Brian Murphy — Riz, Kugrash, Theo, Barry, Gerard, Maxwell, Mitch & Ol’ Clyde.',
      OYAMA: 'Zac Oyama — king of the devastating three-word deadpan punchline.',
      ALMOND: 'Brennan’s emergency snack fuel behind the DM screen.',
      PODIUM: 'The Game Changer podium Vic Michaelis cheerfully smashed to bits in One Year Later.',
      WILSON: 'Lou Wilson — Fabian, Kingston, Amethar, Gunnie, Pinocchio, Monty & more.',
      BRENNAN: 'Brennan Lee Mulligan — creator, DM, and perpetual Game Changer torture victim.',
      SIOBHAN: 'Siobhan Thompson — Adaine, Misty, Ruby, Riva, Rosamund, Vanellope & more.',
      DROPOUT: 'The beloved independent comedy streaming service formerly CollegeHumor.',
      QUANGLE: 'Time Quangle — the wild live-tour crossover bingo-machine specials!',
      RULETTE: 'Iconic Season 7 Game Changer episode of spinning absurd behavioural rules.',
      MULLIGAN: 'Brennan’s surname — “In-credible.”',
      THOMPSON: 'Siobhan Thompson’s surname.'
    }
  }
};

// Fix the last two tiny slips cleanly: bloodkeep LAVAED -> GORGON / SHADOW, dropout AXFORDS -> PROMPTS!
RAW.bloodkeep.w6[5] = 'SHADOW';
// Wait SHADOW is in toylight.w6! Use LAVA -> ASHES? ASHES in coffin. Use DOOMED!
RAW.bloodkeep.w6[5] = 'DOOMED';
RAW.dropout.w7[5] = 'PROMPTS';

const seen = {};
let errors = 0;
const err = m => { errors++; console.error('ERR:', m); };
for (const s of SEASONS) {
  const c = RAW[s.id];
  if (!c) { err('missing ' + s.id); continue; }
  for (const n of [4, 5, 6, 7, 8]) {
    const arr = c['w' + n];
    if (arr.length !== 6) err(`${s.id} w${n}: got ${arr.length}`);
    arr.forEach(w => {
      if (w.length !== n) err(`${s.id} w${n}: "${w}" has length ${w.length}`);
      if (!/^[A-Z]+$/.test(w)) err(`${s.id}: invalid chars "${w}"`);
      if (seen[w]) err(`DUPLICATE "${w}" in ${seen[w]} and ${s.id}`);
      else seen[w] = s.id;
    });
  }
  const allW = [...c.w4, ...c.w5, ...c.w6, ...c.w7, ...c.w8];
  Object.keys(c.notes || {}).forEach(k => {
    if (!allW.includes(k)) err(`${s.id}: note for unknown word "${k}"`);
  });
}
console.log('Total unique words:', Object.keys(seen).length, 'Errors:', errors);
if (!errors) {
  const out = SEASONS.map(s => {
    const c = RAW[s.id];
    const words = [c.w4, c.w5, c.w6, c.w7, c.w8].map(a => a.join(' ')).join('\n    ');
    return { id: s.id, name: s.name, short: s.short, group: s.group, hint: s.hint, icon: s.icon, words, notes: c.notes || {} };
  });
  fs.writeFileSync(path.join(__dirname, '../data/wordle.js'),
    '/* Generated by tools/make-wordle.js. 25 season categories x 30 unique words (4–8 letters) = 750 words. */\n' +
    '(function(r){r.D20_DATA=r.D20_DATA||{};r.D20_DATA.wordle=' + JSON.stringify(out, null, 2) + ';})(typeof window!=="undefined"?window:global);\n');
  console.log('Wrote data/wordle.js successfully!');
} else {
  process.exitCode = 1;
}
