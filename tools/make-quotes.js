// Generates data/quotes.js for Quote the Dome (Who Said It?):
// 25 season decks x 5 iconic Dimension 20 & Dropout quotes = 125 quotes, deterministically shuffled options.
'use strict';
const fs = require('fs');
const path = require('path');
const SEASONS = require('../data/seasons');

// Format per item: { q, opts: [correct, d1, d2, d3], ctx } (add clue: true when q is a question, not a spoken line) — options get deterministically shuffled on build!
const RAW = {
  fh: [
    {
      q: 'Laws are threats made by the dominant socioeconomic-ethnic group in a given nation. It’s just the promise of violence that’s enacted, and the police are basically an occupying army. You guys wanna make some bacon?',
      opts: ['Bud Cubby (Brennan Lee Mulligan)', 'Arthur Aguefort (Brennan Lee Mulligan)', 'Jawbone O’Shaughnessey (Brennan Lee Mulligan)', 'Gilear Faeth (Brennan Lee Mulligan)'],
      ctx: 'Freshman Year’s most beloved halfling postman casually handing teenagers a lit Molotov cocktail while delivering an anarchist manifesto.'
    },
    {
      q: 'Toxic masculinity is dead! I dance now!',
      opts: ['Fabian Aramais Seacaster (Lou Wilson)', 'Gorgug Thistlespring (Zac Oyama)', 'Figueroth Faeth (Emily Axford)', 'Kristen Applebees (Ally Beardsley)'],
      ctx: 'Fabian’s triumphant Sophomore Year character breakthrough after surviving Leviathan and embracing his bardic dance moves.'
    },
    {
      q: 'Are you my dad?',
      opts: ['Gorgug Thistlespring (Zac Oyama)', 'Riz Gukgak (Brian Murphy)', 'Fabian Seacaster (Lou Wilson)', 'Gilear Faeth (Brennan Lee Mulligan)'],
      ctx: 'Gorgug’s immortal Freshman Year refrain, asked earnestly of almost every older man (and orc) he meets in Elmville.'
    },
    {
      q: 'You’re not a coward, Adaine. You have a medical condition!',
      opts: ['Jawbone O’Shaughnessey (Brennan Lee Mulligan)', 'Arthur Aguefort (Brennan Lee Mulligan)', 'Gilear Faeth (Brennan Lee Mulligan)', 'Sandra Lynn Faeth (Brennan Lee Mulligan)'],
      ctx: 'Reformed werewolf and Aguefort guidance counsellor Jawbone comforting Adaine through a panic attack — one of Dimension 20’s warmest moments.'
    },
    {
      q: 'Being mistaken about something and discovering its true nature is my favourite thing in the world to do.',
      opts: ['Ayda Aguefort (Brennan Lee Mulligan)', 'Adaine Abernant (Siobhan Thompson)', 'Riz Gukgak (Brian Murphy)', 'Kristen Applebees (Ally Beardsley)'],
      ctx: 'Half-phoenix wizard Ayda Aguefort’s disarmingly pure outlook on learning — and why the entire fandom immediately adored her.'
    }
  ],
  tuc: [
    {
      q: 'Oh, I don’t know. I’ve already been rejected by pigeons. If somebody showed me a little bit of love, I might go for it.',
      opts: ['Sofia Lee (Emily Axford)', 'Misty Moore (Siobhan Thompson)', 'Esther Sinclair (Brennan Lee Mulligan)', 'Iga Lisowski (Siobhan Thompson)'],
      ctx: 'Sofia Lee’s razor-sharp response when Ally warns her not to become the Rat King’s new bride during the sewer battle.'
    },
    {
      q: '“It is what it is” is a terrible motto — it is what it could be!',
      opts: ['Sofia Lee (Emily Axford)', 'Kingston Brown (Lou Wilson)', 'Pete Conlan (Ally Beardsley)', 'Ricky Matsui (Zac Oyama)'],
      ctx: 'Sofia’s heartfelt Chapter II rallying cry, turning Staten Island grit into genuine New York optimism.'
    },
    {
      q: 'If we’re all admitting secrets, I wasn’t always a firefighter.',
      opts: ['Ricky Matsui (Zac Oyama)', 'Cody Walsh (Brian Murphy)', 'Kingston Brown (Lou Wilson)', 'Kugrash (Brian Murphy)'],
      ctx: 'Sweet, impossibly wholesome Ricky Matsui dropping what he treats as a shocking confession — he used to be a regular guy before becoming a firefighter.'
    },
    {
      q: 'I don’t think I’m getting back up from this one, Soph…',
      opts: ['Kugrash (Brian Murphy)', 'Kingston Brown (Lou Wilson)', 'Pete Conlan (Ally Beardsley)', 'Wally Claus (Brennan Lee Mulligan)'],
      ctx: 'The heartbreakingly heroic moment before Kugrash consumes the Everything Bagel to save New York City at the climax of Chapter I.'
    },
    {
      q: 'Why is it so crazy to want to know where my bones are?',
      opts: ['Pete Conlan (Ally Beardsley)', 'Cody Walsh (Brian Murphy)', 'Kugrash (Brian Murphy)', 'Rowan Berry (Siobhan Thompson)'],
      ctx: 'Pete’s gloriously unhinged Chapter II spiral in the Dreaming Realm, leaving the entire table howling.'
    }
  ],
  acoc: [
    {
      q: 'Where is your Bulb now?!',
      opts: ['Lapin Cadbury (Zac Oyama)', 'Amethar Rocks (Lou Wilson)', 'Liam Wilhelmina (Ally Beardsley)', 'Theobald Gumbar (Brian Murphy)'],
      ctx: 'Chocolate-bunny warlock Lapin Cadbury’s spine-chilling retort to the Bulbian clergy — instantly etched into Dimension 20 legend.'
    },
    {
      q: 'I am a war guy now.',
      opts: ['Liam Wilhelmina (Ally Beardsley)', 'Cumulous Rocks (Zac Oyama)', 'Amethar Rocks (Lou Wilson)', 'Ruby Rocks (Siobhan Thompson)'],
      ctx: 'Sweet peppermint seed-guy Liam Wilhelmina announcing his dark, vengeful pivot after the devastating losses of Candia’s civil war.'
    },
    {
      q: 'In sweetness, there is strength.',
      opts: ['House Rocks & Candia (Amethar / Caramelinda)', 'Calroy Cruller (Brennan Lee Mulligan)', 'Pontifex Belizabeth Brassica (Brennan Lee Mulligan)', 'Lord Primsy Coldbottle (Brennan Lee Mulligan)'],
      ctx: 'The proud ancestral motto of House Rocks and the Kingdom of Candia — tested to the breaking point throughout Calorum’s Game-of-Thrones bloodbath.'
    },
    {
      q: 'You lied!!',
      opts: ['Amethar Rocks (Lou Wilson)', 'Jet Rocks (Emily Axford)', 'Ruby Rocks (Siobhan Thompson)', 'Saccharina Frostwhip (Emily Axford)'],
      ctx: 'Lou Wilson’s thunderous, iconic reaction as King Amethar after Calroy Cruller’s jaw-dropping betrayal.'
    },
    {
      q: 'Slam me down, big style!',
      opts: ['Liam Wilhelmina (Ally Beardsley)', 'Theobald Gumbar (Brian Murphy)', 'Amethar Rocks (Lou Wilson)', 'Swifty (Brennan Lee Mulligan)'],
      ctx: 'One of Liam’s peak chaotic-goblin exclamations during Calorum’s otherwise deadly political intrigue.'
    }
  ],
  aso: [
    {
      q: 'THE BALL IS ROLLING UP!',
      opts: ['Big Barry Syx (Brian Murphy)', 'Gunthrie Miggles-Rashbax (Lou Wilson)', 'Margaret Encino (Ally Beardsley)', 'Sundry Sidney (Emily Axford)'],
      ctx: 'Big Barry Syx’s immortal casino rallying cry in Mas Vegas as the Wurst crew’s impossible luck streak defies gravity itself.'
    },
    {
      q: 'Who do you know in this room right now?!',
      opts: ['Margaret Encino (Ally Beardsley)', 'Riva (Siobhan Thompson)', 'Sundry Sidney (Emily Axford)', 'Norman “Skip” Takamori (Zac Oyama)'],
      ctx: 'Corporate powerhouse Margaret Encino ruthlessly grilling a rival mid-combat while banking on her phone — peak Starstruck energy.'
    },
    {
      q: 'You give me a bag of drugs, you’ll never see me again.',
      opts: ['Plug (Brennan Lee Mulligan)', 'Loose Duke (Brennan Lee Mulligan)', 'Big Barry Syx (Brian Murphy)', 'Gunnie (Lou Wilson)'],
      ctx: 'Baustin’s delightfully sketchy proprietor of Plug’s Butt-Ugly Stuff Hut keeping his business model refreshingly transparent.'
    },
    {
      q: 'Right on.',
      opts: ['Skip / Norman Takamori (Zac Oyama)', 'Big Barry Syx (Brian Murphy)', 'Riva (Siobhan Thompson)', 'Plug (Brennan Lee Mulligan)'],
      ctx: 'Brain-slug Skip piloting Norman Takamori’s body and bluffing his way through human conversation with the same deadpan two-word catchphrase.'
    },
    {
      q: 'I got your proldier’s licence right here!',
      opts: ['Gunthrie “Gunnie” Miggles-Rashbax (Lou Wilson)', 'Big Barry Syx (Brian Murphy)', 'Margaret Encino (Ally Beardsley)', 'Sundry Sidney (Emily Axford)'],
      ctx: 'Gunnie firing back in true space-trucker fashion when galactic bureaucracy gets in the way of the Wurst crew.'
    }
  ],
  neverafter: [
    {
      q: 'Sometimes it feels like in my social interactions I set up hurdles that other people aren’t willing to jump.',
      opts: ['Ylfa Snorgelsson (Emily Axford)', 'Pinocchio (Lou Wilson)', 'Rosamund du Prix (Siobhan Thompson)', 'Gerard of Greenleigh (Brian Murphy)'],
      ctx: 'Little Red Riding Hood (Ylfa) reflecting with devastating honesty while chatting with the Baba Yaga.'
    },
    {
      q: 'Wait — the caterpillar is chasing the butterfly?!',
      opts: ['Brennan Lee Mulligan (DM)', 'Brian Murphy (Gerard)', 'Zac Oyama (Puss in Boots)', 'Ally Beardsley (Timothy Goose)'],
      ctx: 'Brennan completely short-circuiting after Emily casually announces Ylfa wandered off the path to watch a caterpillar chase a butterfly.'
    },
    {
      q: 'The real friends — the ones that make miracles happen — they see the wolf in you and love it too.',
      opts: ['Mother Timothy Goose (Ally Beardsley)', 'Pinocchio (Lou Wilson)', 'Puss in Boots (Zac Oyama)', 'Rosamund du Prix (Siobhan Thompson)'],
      ctx: 'One of Neverafter’s most beloved, tear-jerking lines from Episode 4 as the fairy-tale party binds together against the dark.'
    },
    {
      q: 'I’m the Prince of Shoeburg!',
      opts: ['Gerard of Greenleigh (Brian Murphy)', 'Pinocchio (Lou Wilson)', 'Puss in Boots (Zac Oyama)', 'Alphonse the Mule (Brennan Lee Mulligan)'],
      ctx: 'Murph’s pompous-yet-pathetic frog prince desperately clinging to royal dignity while covered in swamp muck.'
    },
    {
      q: 'It is never wrong to tell the truth about who you are.',
      opts: ['Rosamund du Prix (Siobhan Thompson)', 'Ylfa Snorgelsson (Emily Axford)', 'Gerard of Greenleigh (Brian Murphy)', 'The Fairy Godmother (Brennan Lee Mulligan)'],
      ctx: 'A resonant truth-reclaiming moment from Neverafter’s fairy-tale heroes as they fight to rewrite their own stories.'
    }
  ],
  cloudward: [
    {
      q: 'Whatever moment you wake up, that’s the time to fight for the future.',
      opts: ['Montgomery LaMontgommery (Lou Wilson)', 'Maxwell Gotch (Brian Murphy)', 'Olethra MacLeod (Ally Beardsley)', 'Marya Junková (Emily Axford)'],
      ctx: 'An inspiring Cloudward, Ho! rally cry that fans immediately started cross-stitching onto pillows across the internet.'
    },
    {
      q: 'Off with you, then!',
      opts: ['Maxwell Gotch (Brian Murphy)', 'Wealwell Gotch (Brennan Lee Mulligan)', 'Daisuke Bucklesby (Zac Oyama)', 'Vanellope Chapman (Siobhan Thompson)'],
      ctx: 'Maxwell Gotch’s gloriously posh, utterly fearless exclamation while leaping straight onto a speeding biplane mid-air!'
    },
    {
      q: 'So solid, so hot.',
      opts: ['Wealwell Gotch (Brennan Lee Mulligan)', 'Maxwell Gotch (Brian Murphy)', 'Comfrey MacLeod (Brennan Lee Mulligan)', 'Ludmilla (Brennan Lee Mulligan)'],
      ctx: 'Peak Wealwell Gotch delusion — Maxwell’s insufferably “solid” brother who somehow stole the entire fandom’s heart in Cloudward, Ho!'
    },
    {
      q: '“Where did you get katanas?” — “I found them on the ground!”',
      opts: ['Olethra MacLeod (Ally Beardsley)', 'Marya Junková (Emily Axford)', 'Montgomery LaMontgommery (Lou Wilson)', 'Daisuke Bucklesby (Zac Oyama)'],
      ctx: 'Classic chaotic Wind Rider energy aboard the Zephyr — never question how Olethra acquired an arsenal.'
    },
    {
      q: 'Hey, I don’t kiss and tell…',
      opts: ['Daisuke Bucklesby (Zac Oyama)', 'Maxwell Gotch (Brian Murphy)', 'Montgomery LaMontgommery (Lou Wilson)', 'Wealwell Gotch (Brennan Lee Mulligan)'],
      ctx: 'Zac Oyama’s effortlessly smooth, deadpan gunslinger Daisuke Bucklesby in the Cloudward, Ho! premiere, “On High We Go”.'
    }
  ],
  ccod: [
    {
      q: 'Look, Koschei: This is Purpee… When you step in shit in Purpee, you’re gonna drag that shit all the way to your goddamn grave. I’m the motherfucking Prince of Purpee!',
      opts: ['Zaeth (Zac Oyama)', 'Vesper (Emily Axford)', 'Mitch (Brian Murphy)', 'Lavonte (Lou Wilson)'],
      ctx: 'Zac Oyama delivering an ice-cold, instant-classic Vampire: The Masquerade monologue as Purpee’s undead Prince.'
    },
    {
      q: 'Here I am in the full light of my Elysium… Bring a cobbler, idiots!',
      opts: ['Zaeth (Zac Oyama)', 'Vesper (Emily Axford)', 'Lavonte (Lou Wilson)', 'Brennan Lee Mulligan (Storyteller)'],
      ctx: 'Zaeth’s outrageously dramatic Elysium demands during City Council of Darkness’s chaotic municipal vampire drama.'
    },
    {
      q: 'My pupil has marked you for death.',
      opts: ['Vesper (Emily Axford)', 'Zaeth (Zac Oyama)', 'Mitch (Brian Murphy)', 'Lavonte (Lou Wilson)'],
      ctx: 'One of City Council of Darkness’s most quotable deadpan-ominous lines that fans couldn’t stop repeating all summer 2026.'
    },
    {
      q: 'DON’T BE MEAN TO BETH!!',
      opts: ['Mitch (Brian Murphy)', 'Zaeth (Zac Oyama)', 'Lavonte (Lou Wilson)', 'Vesper (Emily Axford)'],
      ctx: 'The Red Iron Coterie’s fiercely protective rallying yell that instantly became a fan-favourite CCoD soundbite.'
    },
    {
      q: 'You’re fired.',
      opts: ['City Council of Darkness Finale (E14)', 'Mitch during Zoning Debate (E1)', 'The Dog Mayor of Purpee (E2)', 'The Camarilla Sheriff (E4)'],
      ctx: 'Voted “quote of the episode” by fans in the Season 14 finale “An Undead Denouement”!'
    }
  ],
  toylight: [
    {
      q: 'Well, no, that depends on a number of factors — yeah, a lot of you will die. I’m going to be honest, you’re going to all have to fight.',
      opts: ['The Intrepid Heroes briefing the nursery toys', 'Miss Adelaide (Brennan Lee Mulligan)', 'The Underlord (Brennan Lee Mulligan)', 'Baba the Bear (Siobhan Thompson)'],
      ctx: 'Zero sugar-coating in Toylight’s premiere “Sing A Song of Six” when the tiny nursery toys nervously ask if they’ll all be okay!'
    },
    {
      q: 'No she won’t! If I see she’s about to die, I’ll kill myself!',
      opts: ['Tom the nursery healer (Brennan Lee Mulligan)', 'Clyde Horsey (Brian Murphy)', 'Wyon the Plush Lion (Lou Wilson)', 'Tinsley the Tin Soldier (Zac Oyama)'],
      ctx: 'An absurdly dark, split-your-sides Episode 1 beat when Molly says she isn’t afraid and fellow healer Tom vows the least helpful plan imaginable.'
    },
    {
      q: 'I think if you’re the healers, though, don’t run into battle! — “Well, we drew lots to see who would work where.”',
      opts: ['The nursery toy militia (Brennan Lee Mulligan)', 'Cutie Pie the Kewpie Doll (Emily Axford)', 'Constance (Siobhan Thompson)', 'Calypso (Ally Beardsley)'],
      ctx: 'Toylight’s hilarious Episode 1 logistics crisis: Adelaide’s nursery toys assigned battlefield medics completely at random.'
    },
    {
      q: 'We’re all going to be all right until Miss Adelaide gets back, aren’t we?',
      opts: ['The nervous nursery toys (Brennan Lee Mulligan)', 'Wyon (Lou Wilson)', 'Clyde Horsey (Brian Murphy)', 'Tinsley (Zac Oyama)'],
      ctx: 'The innocent setup right before the party brutally reminds them this is a lethal Crown-of-Candy-style toy war!'
    },
    {
      q: 'We’ll go talk to Blue Henry instead of asking everybody else — thank you so much.',
      opts: ['The Toylight Party (Episode 1)', 'Baba the Bear (Siobhan Thompson)', 'Pimploe (Lou Wilson)', 'The Tea Candle Knight (Brennan Lee Mulligan)'],
      ctx: 'Trying to keep nursery morale intact while tracking down Blue Henry from Miss Adelaide’s bedside table.'
    }
  ],
  bloodkeep: [
    {
      q: 'There goes the dumbest orc in the world.',
      opts: ['Sokhbarr (Mike Trapp)', 'Leiland (Matthew Mercer)', 'Markus St. Vincent (Ify Nwadiwe)', 'Maggie (Rekha Shankar)'],
      ctx: 'Sokhbarr deadpanning out an 800-foot tower window after the villains trick Olag into leaping straight down to duel the heroes of Light.'
    },
    {
      q: 'Tiny one — your friend is safe for now, and you will fall here today… wait, what?! Where did everyone go?!',
      opts: ['Leiland (Matthew Mercer)', 'Sokhbarr (Mike Trapp)', 'Efink Murderdeath (Amy Vorpahl)', 'Lilith (Erika Ishii)'],
      ctx: 'Poor Leiland spent the whole volcano battle blinded by his spun helmet fighting one halfling, only to turn around and find everyone else already gone.'
    },
    {
      q: 'You sided with a guy called the Lord of Shadows! — “Yes!” — “Yaaaay!” — “STOP APPLAUDING!”',
      opts: ['Tavian confronting Markus (Brennan & Ify)', 'Leiland confronting Hamhead (Matt & Brennan)', 'Zaul’nazh addressing the council (Brennan)', 'Sokhbarr scolding John Feathers (Mike Trapp)'],
      ctx: 'Every villain at the table immediately cheering Markus for joining the obviously evil Lord of Shadows, with Lilith defiantly clapping afterward.'
    },
    {
      q: 'Wait… do I happen to see a parachuting halfling? — “One last chance at vengeance!”',
      opts: ['Leiland & Maggie (Matt Mercer & Rekha Shankar)', 'Sokhbarr & Efink (Mike Trapp & Amy Vorpahl)', 'Markus & Lilith (Ify Nwadiwe & Erika Ishii)', 'Brennan & Hamhead (Brennan Lee Mulligan)'],
      ctx: 'Matt Mercer’s dramatic spark of renewed villainous purpose mid-plummet when he spots a tiny halfling floating by.'
    },
    {
      q: '…Okay, well. Looks like I made the right move.',
      opts: ['John Feathers the bribed Eagle (Brennan Lee Mulligan)', 'Olag the Orc (Brennan Lee Mulligan)', 'Zaul’nazh (Brennan Lee Mulligan)', 'Hamhead (Brennan Lee Mulligan)'],
      ctx: 'After Markus bribes a noble Tolkien-style eagle into switching to the evil side and it witnesses the villains’ volcanic carnage.'
    }
  ],
  tiny: [
    {
      q: 'There is unrest in the house. I do not trust what is happening there.',
      opts: ['Car-Go Jones (Travis McElroy)', 'Rick Diggins (Justin McElroy)', 'Boomer Coleoptera (Clint McElroy)', 'Bean (Griffin McElroy)'],
      ctx: 'Transforming toy-truck Team Dad Car-Go Jones speaking with grave Optimus-Prime solemnity about suburban house politics.'
    },
    {
      q: 'I need no love from that kid Dylan.',
      opts: ['Rick Diggins Prime (Justin McElroy)', 'Agnes (Jessica Ross)', 'ti-83 (Lily Du)', 'Car-Go Jones (Travis McElroy)'],
      ctx: 'Jaded action-figure master of disguise Rick Diggins Prime taking a massive cigar puff after being lost between car seats by his previous family.'
    },
    {
      q: 'What do I see? A peanut on a tray… A PEANUT! Dylan is allergic to peanuts!',
      opts: ['Car-Go Jones (Travis McElroy)', 'Bean (Griffin McElroy)', 'Rick Diggins (Justin McElroy)', 'ti-83 (Lily Du)'],
      ctx: 'The jaw-dropping wham moment when Travis realizes Felix Flick is blackmailing the animated toys with a single peanut.'
    },
    {
      q: 'I love that this guy’s main persona is a bald, French lunatic!',
      opts: ['Brennan Lee Mulligan (DM)', 'Griffin McElroy (Bean)', 'Clint McElroy (Boomer)', 'Lily Du (ti-83)'],
      ctx: 'Brennan losing it behind the screen as Justin McElroy unveils yet another absurd persona under Rick Diggins’s interchangeable outfits.'
    },
    {
      q: 'Wait — I’m a dinosaur right now, so technically I don’t owe Garbanzo Buglass a single cent!',
      opts: ['Rick Diggins (Justin McElroy)', 'Boomer Coleoptera (Clint McElroy)', 'Bean (Griffin McElroy)', 'Agnes (Jessica Ross)'],
      ctx: 'The running gag that every single Rick Diggins identity owes mob debt EXCEPT Digginsaurus Rick, and somehow nobody connects the dots.'
    }
  ],
  leviathan: [
    {
      q: 'I cry all the time.',
      opts: ['Cheese Stormcrank (Carlos Luna)', 'Sunny Biscotto (Marisha Ray)', 'Myrtle (Aabria Iyengar)', 'Marcid the Typhoon (B. Dave Walters)'],
      ctx: '14-year-old hedge-wizard Cheese Stormcrank being refreshingly candid while scavenging Leviathan in his brother’s oversized tricorn hat.'
    },
    {
      q: 'I hope this doesn’t awaken anything in me.',
      opts: ['Cheese Stormcrank (Carlos Luna)', 'Bob Gainglynn (Krystina Arielle)', 'Sunny Biscotto (Marisha Ray)', 'Jack Brakkow (Matthew Mercer)'],
      ctx: 'Cheese’s hilarious Episode 4 reaction upon seeing “Unlucky” Jack Brakkow cleaned up for the first time.'
    },
    {
      q: 'I’m casting Sparkle Darts!',
      opts: ['Cheese Stormcrank (Carlos Luna)', 'Myrtle (Aabria Iyengar)', 'Bob Gainglynn (Krystina Arielle)', 'Sunny Biscotto (Marisha Ray)'],
      ctx: 'Self-taught scrap-wizard Cheese never learned the official names of his spells — so Magic Missile became “Sparkle Darts”!'
    },
    {
      q: 'There’s no pirate who can see the horizon in a squall.',
      opts: ['Brennan Lee Mulligan (DM / Leviathan lore)', 'Marcid the Typhoon (B. Dave Walters)', 'Jack Brakkow (Matthew Mercer)', 'Myrtle (Aabria Iyengar)'],
      ctx: 'One of Pirates of Leviathan’s most poetic nautical lines, inspiring the finale title “The Horizon Beyond the Squall”.'
    },
    {
      q: 'Pirate insurance is no joke on Leviathan.',
      opts: ['Brennan Lee Mulligan (DM)', 'Sunny Biscotto (Marisha Ray)', 'Cheese Stormcrank (Carlos Luna)', 'Bob Gainglynn (Krystina Arielle)'],
      ctx: 'The gloriously mundane bureaucracy of Spyre’s floating city of pirate ships — where liability policies are deadlier than sea monsters.'
    }
  ],
  mice: [
    {
      q: 'Ass, ass — two donkeys.',
      opts: ['Daisy D’umpstaire (Rekha Shankar)', 'Sylvester Cross (Grant O’Brien)', 'Lars Vandenchomp (Ally Beardsley)', 'Gangie Green (Katie Marovitch)'],
      ctx: 'Rekha texting Sam Reich her “really smart” mnemonic during a deadly discussion of character assassination at Loam Hall.'
    },
    {
      q: 'Both equally lucid, cogent, and prescient observations.',
      opts: ['Brennan Lee Mulligan (DM)', 'Sylvester Cross (Grant O’Brien)', 'Vicar Ian Prescott (Raphael Chestang)', 'Buckster $ Boyd (Sam Reich)'],
      ctx: 'Brennan’s razor-sharp deadpan praise immediately after reading Sam and Rekha’s absurd secret text exchange.'
    },
    {
      q: 'We are free from the police, free from the bad guys, and this little piggy’s going wee-wee-wee all the way home… Two thoughts occurred to me and I’m sticking this out because justice is at hand!',
      opts: ['Buckster $ Boyd (Sam Reich)', 'Sylvester Cross (Grant O’Brien)', 'Lars Vandenchomp (Ally Beardsley)', 'Gangie Green (Katie Marovitch)'],
      ctx: 'Sam Reich’s oil-baron peccary instantly reversing course the second Brennan reminds him of the murder contract still hanging over his head.'
    },
    {
      q: 'I am a very modern, spirited, progressive woman — and I’m also 6’8”, so let’s just break their skulls.',
      opts: ['Mice & Murder Finale Energy (Katie / Gangie)', 'Daisy D’umpstaire (Rekha Shankar)', 'Vicar Ian Prescott (Raphael Chestang)', 'Sylvester Cross (Grant O’Brien)'],
      ctx: 'Peak Loam Hall chaos when polite Agatha-Christie parlour manners collide head-on with CollegeHumor comedy.'
    },
    {
      q: 'I’m going to roll to… poop out the window onto him.',
      opts: ['Daisy D’umpstaire (Rekha Shankar)', 'Buckster $ Boyd (Sam Reich)', 'Lars Vandenchomp (Ally Beardsley)', 'Sylvester Cross (Grant O’Brien)'],
      ctx: 'The infamous Mice & Murder Natural 20 moment that permanently altered Brennan Lee Mulligan’s brain chemistry.'
    }
  ],
  mismag: [
    {
      q: 'Eat trash, beat trash! Goat House!',
      opts: ['Whitney Jammer (Lou Wilson)', 'Evan Kelmp (Brennan Lee Mulligan)', 'Dream / K (Erika Ishii)', 'Sam Black (Danielle Radford)'],
      ctx: 'Jammer’s iconic pep-talk anthem for Gowpenny Academy’s most gloriously chaotic dorm house.'
    },
    {
      q: 'If you’re not gonna concede, what do you want me to tell your family?',
      opts: ['Evan Kelmp (Brennan Lee Mulligan)', 'Whitney Jammer (Lou Wilson)', 'Sam Black (Danielle Radford)', 'Headmistress Philtrum (Aabria Iyengar)'],
      ctx: 'Socially awkward, terrifyingly intense Evan Kelmp turning a teenage wizard duel into an absolute horror movie for his opponent.'
    },
    {
      q: 'GOAT HOUSE ON THREE, FAMILY ON SIX!',
      opts: ['Whitney Jammer (Lou Wilson)', 'Evan Kelmp (Brennan Lee Mulligan)', 'Sam Black (Danielle Radford)', 'Dream / K (Erika Ishii)'],
      ctx: 'Lou Wilson bringing elite high-school-basketball captain energy straight into a magical British boarding school.'
    },
    {
      q: 'Any deal he made is legally invalid because he’s a minor — and we don’t know you!',
      opts: ['Sam Black (Danielle Radford)', 'Dream / K (Erika Ishii)', 'Whitney Jammer (Lou Wilson)', 'Evan Kelmp (Brennan Lee Mulligan)'],
      ctx: 'Sam Black literally talking an eldritch demonic entity to death in Episode 3 using contract law and sheer exasperation.'
    },
    {
      q: 'No, you don’t get to talk out of character! If you’re talking out of character, you have to admit you’re Carlos Luna — I will jump outta this Dome, Carlos!',
      opts: ['Brennan Lee Mulligan (Evan Kelmp)', 'Lou Wilson (Whitney Jammer)', 'Erika Ishii (K)', 'Aabria Iyengar (GM)'],
      ctx: 'Season 2’s legendary fourth-wall meltdown when K’s talking tablet Tabby (voiced by Carlos Luna) starts roasting Evan out of character.'
    }
  ],
  seven: [
    {
      q: 'My dad doesn’t have any issues!',
      opts: ['Ostentatia Wallace (Izzy Roland)', 'Katja Cleaver (Rekha Shankar)', 'Penny Luckstone (Becca Scott)', 'Antiope Jones (Aabria Iyengar)'],
      ctx: 'Ostentatia Wallace defending her aggressively supportive mobster-vibe dad with unshakable confidence — a fan-favourite line from The Seven.'
    },
    {
      q: 'Hi, I’m ___! Wanna play?!',
      opts: ['Penny Luckstone (Becca Scott)', 'Sam Nightingale (Persephone Valentine)', 'Zelda Donovan (Brennan Lee Mulligan)', 'Danielle Barkstock (Erika Ishii)'],
      ctx: 'Becca Scott’s unhinged, terrifyingly cheerful delivery as Agent-88-in-training Penny Luckstone.'
    },
    {
      q: 'Maybe for you, it’s not about stepping out of line or stepping into line. Maybe you’re supposed to be the one calling the line to attention.',
      opts: ['Corsica Jones (Brennan Lee Mulligan)', 'Antiope Jones (Aabria Iyengar)', 'Katja Cleaver (Rekha Shankar)', 'Ostentatia Wallace (Izzy Roland)'],
      ctx: 'Antiope’s sister Corsica delivering one of Dimension 20’s most heartwarming speeches about leadership and disappointing your parents.'
    },
    {
      q: 'Wait — you’re telling me we get to ride magical horses for our entire senior-year adventuring test?!',
      opts: ['Katja Cleaver (Rekha Shankar)', 'Penny Luckstone (Becca Scott)', 'Sam Nightingale (Persephone Valentine)', 'Danielle Barkstock (Erika Ishii)'],
      ctx: 'Horse-girl energy cranked to eleven as Katja and the Seven Maidens storm across Spyre.'
    },
    {
      q: 'In the same way that your heart feels and your mind thinks, you, mortal beings, are the instrument by which the universe cares.',
      opts: ['Brennan Lee Mulligan (DM)', 'Aabria Iyengar (Antiope)', 'Erika Ishii (Danielle)', 'Izzy Roland (Ostentatia)'],
      ctx: 'One of Brennan’s most quoted philosophical speeches in Spyre — proving tabletop comedy can pivot to pure poetry in seconds.'
    }
  ],
  shriek: [
    {
      q: 'The rocks can’t hurt my body — I’m a werewolf!',
      opts: ['Terry Talbo (Ify Nwadiwe)', 'Megan Mirror (Ally Beardsley)', 'Tuti IV (Lily Du)', 'Seven (Dani Fernandez)'],
      ctx: 'Classic monster-college bravado at Bram University where dating-sim charisma matters as much as monster parentage.'
    },
    {
      clue: true,
      q: 'Which Bram University senior is a ghost, a psychology major, and the Ring Ghost’s sister?',
      opts: ['Megan Mirror (Ally Beardsley)', 'Seven (Dani Fernandez)', 'Tuti IV (Lily Du)', 'Terry Talbo (Ify Nwadiwe)'],
      ctx: 'Megan Mirror, Ally Beardsley’s ghost student at Bram University.'
    },
    {
      q: 'I’m an ancient mummy princess trying to survive senior year and a campus mystery.',
      opts: ['Tuti IV (Lily Du)', 'Megan Mirror (Ally Beardsley)', 'Seven (Dani Fernandez)', 'Terry Talbo (Ify Nwadiwe)'],
      ctx: 'Lily Du bringing royal undead glamour to Gabe Hicks’s Mythic-system monster dating sim.'
    },
    {
      clue: true,
      q: 'Which Bram University senior is a vampire, an accounting major, and the daughter of The Count?',
      opts: ['Seven (Dani Fernandez)', 'Megan Mirror (Ally Beardsley)', 'Terry Talbo (Ify Nwadiwe)', 'Tuti IV (Lily Du)'],
      ctx: 'Seven, Dani Fernandez’s vampire. The Count loves to count, so of course his daughter studies accounting.'
    },
    {
      q: 'Roll for… flirting? Yes, in this system, flirting is a core combat stat.',
      opts: ['Gabe Hicks (GM)', 'Ify Nwadiwe (Terry)', 'Dani Fernandez (Seven)', 'Ally Beardsley (Megan)'],
      ctx: 'Shriek Week’s signature twist on Dimension 20: using the Mythic system to turn senior-year monster romance into high-stakes mechanics.'
    }
  ],
  coffin: [
    {
      q: 'I’ve heard of a CAT scan, but…',
      opts: ['Squing (Zac Oyama)', 'Wetzel (Carlos Luna)', 'May Wong (Erika Ishii)', 'Aleksandr (Izzy Roland)'],
      ctx: 'Squing repeatedly shouting this setup mid-battle while attacking werewolves because he doesn’t actually know what a CAT scan is and hopes someone else supplies a punchline!'
    },
    {
      q: 'Hey, buddy. You’re doing good. No need to cry in the bathtub.',
      opts: ['Wetzel (Carlos Luna)', 'Squing (Zac Oyama)', 'May Wong (Erika Ishii)', 'Dracula (Jasmine Bhullar)'],
      ctx: 'Wetzel giving himself an encouraging pep talk in his pocket mirror — before accidentally upsetting vampire May Wong, who has no reflection.'
    },
    {
      q: 'Welcome to the streets, fool!',
      opts: ['Wetzel (Carlos Luna)', 'Squing (Zac Oyama)', 'Aleksandr (Izzy Roland)', 'May Wong (Erika Ishii)'],
      ctx: 'Carlos Luna’s beloved, endlessly quotable Coffin Run battle cry.'
    },
    {
      q: 'A run to the coffin. A coffin run!',
      opts: ['The Fang Gang', 'Dracula (Jasmine Bhullar)', 'The Monster Hunters (Jasmine Bhullar)', 'Zarb (Jasmine Bhullar)'],
      ctx: 'The gloriously self-aware title-drop as Dracula’s chaotic entourage tries to haul their boss back to Transylvania.'
    },
    {
      q: 'Look, I can’t read — so obviously I’m just going to eat this letter.',
      opts: ['Squing (Zac Oyama)', 'Wetzel (Carlos Luna)', 'May Wong (Erika Ishii)', 'Dimitri the Bat (Jasmine Bhullar)'],
      ctx: 'Squing’s all-time greatest running gag across Coffin Run: whenever handed crucial written clues, he simply devours the parchment.'
    }
  ],
  acofaf: [
    {
      q: 'COUSIN!!',
      opts: ['Lord Squak Airavis & Lady Chirp Featherfowl (Lou & Emily)', 'Captain K.P. Hob (Brennan Lee Mulligan)', 'Prince Andhera (Omar Najam)', 'BINX Choppley (Surena Marie)'],
      ctx: 'Lou Wilson and Emily Axford’s immortal, screeching Lords of the Wing greeting — instantly recognizable in a single word!'
    },
    {
      q: 'To new friendships, and getting better at a double-bladed scimitar over time!',
      opts: ['Prince Andhera (Omar Najam)', 'Captain K.P. Hob (Brennan Lee Mulligan)', 'Lord Squak Airavis (Lou Wilson)', 'Rue (Oscar Montoya)'],
      ctx: 'Sweet, earnest Prince Andhera raising an adorably specific toast at the Regency-era Bloom.'
    },
    {
      q: 'There is one injury of yours that must be amended. You said that you felt alone. Never here. Not while I draw breath.',
      opts: ['Captain K.P. Hob (Brennan Lee Mulligan)', 'Rue (Oscar Montoya)', 'Prince Andhera (Omar Najam)', 'Lady Chirp Featherfowl (Emily Axford)'],
      ctx: 'Goblin Court Captain K.P. Hob turning Regency courtly romance into pure swoon-worthy poetry — fans still cite this as top-tier D20 romance.'
    },
    {
      q: 'The screams come from when I now fight! Or… make love…',
      opts: ['Prince Andhera (Omar Najam)', 'Lord Squak Airavis (Lou Wilson)', 'Captain K.P. Hob (Brennan Lee Mulligan)', 'BINX Choppley (Surena Marie)'],
      ctx: 'Prince Andhera desperately trying (and failing hilariously) to project dangerous, mysterious bad-boy vibes at the Bloom.'
    },
    {
      q: 'Have you read the scandalous new novel “The Green Hunter”?',
      opts: ['Lords of the Wing (Lou Wilson & Emily Axford)', 'Wuvvy (Aabria Iyengar)', 'Grandfather (Aabria Iyengar)', 'BINX Choppley (Surena Marie)'],
      ctx: 'Squak and Chirp’s unhinged, totally-real Regency gossip obsession that somehow derailed the entire Fey Court.'
    }
  ],
  ravening: [
    {
      q: 'Come on, Provolone!',
      opts: ['Delissandro Katzon (Lou Wilson)', 'Bishop Raphaniel Charlock (Brennan Lee Mulligan)', 'Colin Provolone (Zac Oyama)', 'Karna Solara (Aabria Iyengar)'],
      ctx: 'A fan-favourite motivational refrain from The Ravening War — people still shout it to themselves when they need to buckle down!'
    },
    {
      q: 'That’s war, baby!',
      opts: ['The Ravening War Table (Episode 1)', 'Matt Mercer (DM)', 'Anjali Bhimani (Lady Amangeaux)', 'Brennan Lee Mulligan (Raphaniel)'],
      ctx: 'The darkly hilarious Episode 1 title-drop as Matt Mercer drops the cast straight into Calorum’s brutal prequel conflict.'
    },
    {
      q: 'I am merely a humble radish bishop with absolutely nothing suspicious in my vestments.',
      opts: ['Bishop Raphaniel Charlock (Brennan Lee Mulligan)', 'Delissandro Katzon (Lou Wilson)', 'Colin Provolone (Zac Oyama)', 'Lady Amangeaux (Anjali Bhimani)'],
      ctx: 'Brennan playing a wildly unhinged, scheming Bulbian cleric — proving he is somehow even more terrifying as a player than as a DM.'
    },
    {
      q: 'Twenty years before Candia’s fall, every slice of cheese and drop of gravy had a secret.',
      opts: ['Matthew Mercer (Guest DM)', 'Brennan Lee Mulligan (Raphaniel)', 'Aabria Iyengar (Karna)', 'Lou Wilson (Delissandro)'],
      ctx: 'Matt Mercer stepping into the Dome to helm a richly gothic, cutthroat prequel to Brennan’s beloved Calorum.'
    },
    {
      q: 'Never trust a salad politician smiling at a royal banquet.',
      opts: ['Lady Amangeaux Epicée du Peche (Anjali Bhimani)', 'Colin Provolone (Zac Oyama)', 'Delissandro Katzon (Lou Wilson)', 'Karna Solara (Aabria Iyengar)'],
      ctx: 'Anjali Bhimani commanding every political room in Comida with effortless Regency-meets-Calorum poise.'
    }
  ],
  dadq: [
    {
      q: 'Wait — I can just charm the guard AND steal his boots? Oh, I love this game!',
      opts: ['Twyla (Jujubee)', 'Gertrude (Bob the Drag Queen)', 'Princess (Alaska Thunderfuck)', 'Troyánn (Monét X Change)'],
      ctx: 'Jujubee’s absurdly high-Wisdom fairy ranger Twyla discovering the joy of tabletop chaos in real time.'
    },
    {
      q: 'Let me be clear: I am an orc barbarian in a pink skirt, and I am NOT running away.',
      opts: ['Princess (Alaska Thunderfuck)', 'Gertrude (Bob the Drag Queen)', 'Troyánn (Monét X Change)', 'Twyla (Jujubee)'],
      ctx: 'Alaska’s Princess Foehammer, the axe-wielding orc barbarian in the pink skirt.'
    },
    {
      q: 'Have you tried jumping in a pencil skirt?!',
      opts: ['The Questing Queens (Dungeons & Drag Queens)', 'Brennan Lee Mulligan (DM)', 'Kerwyn Foehammer (Brennan Lee Mulligan)', 'Queen Inira (Brennan Lee Mulligan)'],
      ctx: 'Peak Dungeons and Drag Queens combat logic — because tactical grid movement must always account for couture.'
    },
    {
      clue: true,
      q: 'Which of the Questing Queens is a merfolk fighter and an Arcane Archer?',
      opts: ['Troyánn (Monét X Change)', 'Princess (Alaska Thunderfuck)', 'Twyla (Jujubee)', 'Gertrude (Bob the Drag Queen)'],
      ctx: 'Monét X Change’s Troyánn, the Questing Queens’ archer from under the sea.'
    },
    {
      q: 'My immortal witch did not leave her tower for mediocre drama — roll the dice, darling.',
      opts: ['Gertrude (Bob the Drag Queen)', 'Princess (Alaska Thunderfuck)', 'Twyla (Jujubee)', 'Troyánn (Monét X Change)'],
      ctx: 'Bob the Drag Queen’s Gertrude, the tiefling sorcerer known as the Witch of the Frostmoon.'
    }
  ],
  mentopolis: [
    {
      q: 'You think people make choices? No, people think they make choices. They think they’re going to steer right or steer left, but they didn’t build the roads. The big choices already got made for them a long time ago.',
      opts: ['The Fix (Hank Green)', 'Hunch Curio (Mike Trapp)', 'Conrad Schintz (Alex Song-Xia)', 'Imelda Pulse (Siobhan Thompson)'],
      ctx: 'Hank Green dropping an unexpectedly bone-chilling noir monologue as Elias Hodge’s personification of Hyperfixation.'
    },
    {
      q: 'What are you, four separate dogs?!',
      opts: ['Hunch Curio (Mike Trapp)', 'The Fix (Hank Green)', 'Dan Fucks (Freddie Wong)', 'Anastasia Tension (Danielle Radford)'],
      ctx: 'Mike Trapp’s hardboiled detective Curiosity losing all noir composure in one of Mentopolis’s funniest outbursts.'
    },
    {
      q: 'Here’s a fun fact about octopuses — and why you’re about to have a very bad night.',
      opts: ['The Fix (Hank Green)', 'Conrad Schintz (Alex Song-Xia)', 'Hunch Curio (Mike Trapp)', 'Imelda Pulse (Siobhan Thompson)'],
      ctx: 'Hank Green’s signature Mentopolis bit: weaponizing genuine, weirdly specific science trivia as noir mobster intimidation.'
    },
    {
      q: 'Completely normal citizen of Mentopolis here — definitely not an obvious alias!',
      opts: ['Stacy Fakename (Brennan Lee Mulligan)', 'Dan Fucks (Freddie Wong)', 'Hunch Curio (Mike Trapp)', 'Conrad Schintz (Alex Song-Xia)'],
      ctx: 'Brennan leaning gleefully into brain-noir absurdity with Elias Hodge’s least convincing alias.'
    },
    {
      q: 'I’m literally Elias’s Conscience — somebody has to keep this skull from catching fire!',
      opts: ['Conrad Schintz (Alex Song-Xia)', 'Anastasia Tension (Danielle Radford)', 'Imelda Pulse (Siobhan Thompson)', 'Hunch Curio (Mike Trapp)'],
      ctx: 'Alex Song-Xia’s plucky newsboy-cap Conscience trying heroically to steer the Prefrontal PIs toward doing the right thing.'
    }
  ],
  burrow: [
    {
      q: 'Stay together. Stay alert. And everything will surely work out… in the end.',
      opts: ['Aabria Iyengar (DM)', 'Tula (Brennan Lee Mulligan)', 'Ava (Erika Ishii)', 'Thorn Vale (Jasper William Cartwright)'],
      ctx: 'Aabria Iyengar’s deceptively cosy opening narration before Burrow’s End plunges the stoat family straight into Watership-Down-meets-nuclear-horror.'
    },
    {
      q: 'Hey girl, hey!',
      opts: ['Viola (Rashawn Nadine Scott)', 'Lila (Izzy Roland)', 'Jaysohn (Siobhan Thompson)', 'Ava (Erika Ishii)'],
      ctx: 'Rashawn Scott’s effortlessly warm, endlessly quoted catchphrase as Viola, lighting up the Blue Forest even in its darkest moments.'
    },
    {
      q: 'I am a mother of two tiny stoats, and if anything touches my kids I will become everybody’s problem!',
      opts: ['Tula (Brennan Lee Mulligan)', 'Viola (Rashawn Nadine Scott)', 'Ava (Erika Ishii)', 'Thorn Vale (Jasper William Cartwright)'],
      ctx: 'Brennan’s legendary exasperated mom-rage energy as protective paladin-mum Tula.'
    },
    {
      q: 'Listen, Grandma’s knees might creak, but my battleaxe still works just fine.',
      opts: ['Ava (Erika Ishii)', 'Tula (Brennan Lee Mulligan)', 'Thorn Vale (Jasper William Cartwright)', 'Phoebe (Aabria Iyengar)'],
      ctx: 'Erika Ishii’s fiercely unhinged barbarian grandmother stoat, ready to bite a bear’s ankles at a moment’s notice.'
    },
    {
      q: 'Wait — that glowing “Blue” isn’t magic at all… it’s a nuclear reactor?!',
      opts: ['The Stoat Family discovering Last Bast', 'Dr. Wenabocker (Carlos Luna)', 'Lukas (Aabria Iyengar)', 'The First Stoats (Aabria Iyengar)'],
      ctx: 'Burrow’s End’s jaw-dropping genre twist revealing the chilling scientific origin of the Blue Forest.'
    }
  ],
  nsbu: [
    {
      q: 'Hiding your feelings is a form of dishonesty, and I do NOT tolerate my henchmen being dishonest with me.',
      opts: ['Liv Skyler / Kingskin (Alex Song-Xia)', 'Paula Donvalson / Jack Manhattan (Izzy Roland)', 'Andy “Dang” Litefoot / Greg Stocks (Jacob Wysocki)', 'Wendell Morris / Vic Ethanol (Ify Nwadiwe)'],
      ctx: 'Alex Song-Xia playing an imposing mob kingpin who enforces aggressive emotional vulnerability among his goons.'
    },
    {
      q: '“Wait a minute… are you the rogue cop from the tape?” — “No.” — “…Then I don’t know!”',
      opts: ['Brennan Lee Mulligan & Izzy Roland', 'Jacob Wysocki & Ify Nwadiwe', 'Rekha Shankar & Alex Song-Xia', 'Ally Beardsley & Brennan Lee Mulligan'],
      ctx: 'One of Brennan’s funniest instant brain-breaks when Izzy’s Jack Manhattan casually flat-out denies his own action-hero identity.'
    },
    {
      q: 'I’d like to use my wish to reset our kill counts back to zero.',
      opts: ['Greg Stocks / Dang (Jacob Wysocki)', 'Vic Ethanol / Wendell (Ify Nwadiwe)', 'Jennifer Drips / Russell (Ally Beardsley)', 'G13 / Usha Rao (Rekha Shankar)'],
      ctx: 'Jacob Wysocki hilariously wiping away Vic Ethanol’s staggering ~250-million-person action-movie collateral-damage record.'
    },
    {
      q: 'It’s time for a full-blown arcade-dance revolution!',
      opts: ['Andy “Dang” Litefoot (Jacob Wysocki)', 'Paula Donvalson (Izzy Roland)', 'Usha Rao (Rekha Shankar)', 'Liv Skyler (Alex Song-Xia)'],
      ctx: 'Jacob Wysocki turning Dave’s Video’s sweet strip-mall regular into an exploding-dice ’80s action legend (“Dang Dang Revolution”).'
    },
    {
      q: 'I’m a 100-year-old grandmother trapped inside a sleek hacker spy’s body — let’s blow up a helicopter!',
      opts: ['Usha Rao / G13 (Rekha Shankar)', 'Paula Donvalson / Jack Manhattan (Izzy Roland)', 'Russell Feeld / Jennifer Drips (Ally Beardsley)', 'Liv Skyler / Kingskin (Alex Song-Xia)'],
      ctx: 'Rekha Shankar stealing every single scene as fearless centenarian Usha Rao piloting top secret agent G13.'
    }
  ],
  titan: [
    {
      q: 'You can do anything, not everything.',
      opts: ['Brennan Lee Mulligan (DM)', 'Xavier Woods (Julius Mortem)', 'Kofi Kingston (Adonis)', 'Bayley (Thea Kitterloo)'],
      ctx: 'Brennan’s genuinely inspiring piece of tabletop advice to the WWE Superstars playing D&D for the first time — fans loved it so much they framed it.'
    },
    {
      q: 'I try to clock a hot guy to steal from.',
      opts: ['Tabatha (Chelsea Green)', 'Thea Kitterloo (Bayley)', 'Julius Mortem (Xavier Woods)', 'Adonis (Kofi Kingston)'],
      ctx: 'WWE heel icon Chelsea Green immediately embracing chaotic Tabaxi rogue energy on Episode 1 — and instantly winning over the entire D20 fandom.'
    },
    {
      q: 'Hold on, I know a guy in my kingdom — let me call my chiropractor for the Fate!',
      opts: ['Adonis (Kofi Kingston)', 'Julius Mortem (Xavier Woods)', 'Thea Kitterloo (Bayley)', 'Tabatha (Chelsea Green)'],
      ctx: 'Kofi’s legendary running bit in Titan Takedown where King Adonis personally knows every blue-collar tradesperson in Ancient Greece, from plumbers to chiropractors.'
    },
    {
      q: 'CAT 20!!',
      opts: ['Tabatha (Chelsea Green)', 'Thea Kitterloo (Bayley)', 'Julius Mortem (Xavier Woods)', 'Adonis (Kofi Kingston)'],
      ctx: 'Fans still demand “Cat 20” merch after Chelsea Green’s Tabaxi rogue brought purr-fect pro-wrestling trash talk to the Box of Doom.'
    },
    {
      q: 'Welcome back to the arena — and that Minotaur just took a top-rope suplex straight through an Ancient Greek column!',
      opts: ['Murph & Ify (Commentary Booth)', 'Brennan Lee Mulligan (DM)', 'Xavier Woods (Julius Mortem)', 'Kofi Kingston (Adonis)'],
      ctx: 'Titan Takedown’s brilliant twist: Brian Murphy and Ify Nwadiwe calling D&D combat like a live WWE pay-per-view broadcast.'
    }
  ],
  gladlands: [
    {
      q: 'I don’t know how to learn my way out of this, and I don’t have anything else that I know how to do.',
      opts: ['Hugi (Vic Michaelis)', 'Poppy Persona (Oscar Montoya)', 'Kokomo (Jacob Wysocki)', 'Quinn Wedbush (Ally Beardsley)'],
      ctx: 'Vic Michaelis delivering an absolute acting masterclass in Episode 5 (“A Hugi Minute”) that left Brennan weeping at the table.'
    },
    {
      q: 'You just gotta let me do me.',
      opts: ['Connor’s Dad (Gladlands Ep. 5)', 'Kokomo (Jacob Wysocki)', 'Quinn Wedbush (Ally Beardsley)', 'Poppy Persona (Oscar Montoya)'],
      ctx: 'The simultaneously hilarious and devastating Gladlands Episode 5 moment right before Connor’s dad rolls down a hill knowing he can’t get back up.'
    },
    {
      q: 'But you never really stop being the Spinch, now do you?',
      opts: ['Ally Beardsley (Gladlands)', 'Jacob Wysocki (Kokomo)', 'Vic Michaelis (Hugi)', 'Oscar Montoya (Poppy Persona)'],
      ctx: 'Ally Beardsley completely destroying the entire table (and Zac) with unhinged Spinch lore during Gladlands.'
    },
    {
      q: 'Hold everything — I’m busting out my flute-dagger to lift the Wasteland’s spirits!',
      opts: ['Kokomo (Jacob Wysocki)', 'Poppy Persona (Oscar Montoya)', 'Hugi (Vic Michaelis)', 'Quinn Wedbush (Ally Beardsley)'],
      ctx: 'Jacob Wysocki’s joyful drifter Kokomo bringing beach-loving Good Vibes to the parched post-apocalyptic Gladlands.'
    },
    {
      q: 'Check the Bummerometer — we need a full Carer Van deployment of Good Goo, stat!',
      opts: ['The Dusty Do-Gooders', 'Brennan Lee Mulligan (DM)', 'Aunt Freaky (Brennan Lee Mulligan)', 'History Heap (Gladlands)'],
      ctx: 'Gladlands’s signature “Mad Max meets Mr. Rogers” premise: battling despair across the Wasteland with aggressive radical kindness.'
    }
  ],
  dropout: [
    {
      q: 'I’ve been here the whole time!',
      opts: ['Sam Reich (Game Changer)', 'Brennan Lee Mulligan (Make Some Noise)', 'Zac Oyama (Make Some Noise)', 'Josh Ruben (Make Some Noise)'],
      ctx: 'Sam Reich’s immortal Game Changer catchphrase — usually delivered with a mischievous grin right before pulling the rug out from under Brennan.'
    },
    {
      q: 'I don’t NEED to walk to the front, because I know what my point total is. It’s a big ol’ GOOSE EGG, gang!',
      opts: ['Brennan Lee Mulligan (Game Changer: Yes or No)', 'Zac Oyama (Game Changer: Sam Says)', 'Lou Wilson (Game Changer: Survivor)', 'Ally Beardsley (Game Changer: Yes or No)'],
      ctx: 'Brennan’s legendary, operatic rage-monologue upon realizing the entire “Yes or No” episode was rigged specifically so he could never win.'
    },
    {
      q: 'Give me your teeth!',
      opts: ['Zac Oyama (Make Some Noise)', 'Josh Ruben (Make Some Noise)', 'Brennan Lee Mulligan (Make Some Noise)', 'Jacob Wysocki (Make Some Noise)'],
      ctx: 'Zac Oyama’s unhinged, zero-context Make Some Noise one-liner that fans still want printed on T-shirts.'
    },
    {
      q: '“Order eggs the wrong way.” — “Extra aged.” — “Meaning?” — “Chicken.”',
      opts: ['Brennan Lee Mulligan (Make Some Noise)', 'Josh Ruben (Make Some Noise)', 'Zac Oyama (Make Some Noise)', 'Ross Bryant (Make Some Noise)'],
      ctx: 'Three words of peak deadpan Noise Boys brilliance — and still one of the fastest laughs in Make Some Noise history.'
    },
    {
      q: 'I’m playing a piece of pocket lint on a bus — and somehow I’m emotionally invested!',
      opts: ['Dimension 20: On a Bus! Cast (Game Changer)', 'The Noise Boys (Make Some Noise)', 'Sam Reich (Game Changer)', 'Katie Marovitch (GM of On a Bus!)'],
      ctx: 'Katie Marovitch’s legendary Game Changer pitch turned actual mini-campaign, starring Hat, Lint, Blue M&M, and Army Man.'
    }
  ]
};

// Deterministic shuffle so answer positions 0..3 are cleanly balanced
let seed = 202788;
const rnd = () => {
  seed |= 0; seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};

const out = [];
const dist = [0, 0, 0, 0];

for (const s of SEASONS) {
  const items = RAW[s.id];
  if (!items || items.length !== 5) throw new Error(`Season ${s.id} must have 5 quotes`);
  const qs = items.map(item => {
    const tagged = item.opts.map((text, idx) => ({ text, ok: idx === 0 }));
    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
    }
    const a = tagged.findIndex(x => x.ok);
    dist[a]++;
    return { ...(item.clue && { clue: true }), q: item.q, opts: tagged.map(x => x.text), a, ctx: item.ctx };
  });
  out.push({ id: s.id, q: qs });
}

fs.writeFileSync(
  path.join(__dirname, '../data/quotes.js'),
  '/* Generated by tools/make-quotes.js. Quote the Dome (Who Said It?): 25 seasons x 5 iconic quotes = 125 quotes. */\n' +
  '(function(r){r.D20_DATA=r.D20_DATA||{};r.D20_DATA.quotes=[\n' +
  out.map(o => '  ' + JSON.stringify(o)).join(',\n') +
  '\n];})(typeof window!=="undefined"?window:global);\n'
);
console.log('Wrote data/quotes.js:', out.length, 'seasons,', out.length * 5, 'quotes. Answer distribution:', dist);
