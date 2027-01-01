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
      q: 'You are not a coward. You have a goddamn medical condition, alright?',
      opts: ['Jawbone O’Shaughnessey (Brennan Lee Mulligan)', 'Arthur Aguefort (Brennan Lee Mulligan)', 'Gilear Faeth (Brennan Lee Mulligan)', 'Sandra Lynn Faeth (Brennan Lee Mulligan)'],
      ctx: 'Reformed werewolf and Aguefort guidance counsellor Jawbone comforting Adaine through a panic attack — one of Dimension 20’s warmest moments.'
    },
    {
      q: 'Being mistaken about the nature of something and discovering its true nature is my favorite thing in the world to do.',
      opts: ['Ayda Aguefort (Brennan Lee Mulligan)', 'Adaine Abernant (Siobhan Thompson)', 'Riz Gukgak (Brian Murphy)', 'Kristen Applebees (Ally Beardsley)'],
      ctx: 'Half-phoenix wizard Ayda Aguefort’s disarmingly pure outlook on learning — and why the entire fandom immediately adored her.'
    }
  ],
  tuc: [
    {
      q: 'Oh, I don’t know, I’ve been rejected by pigeons. If someone showed me a little bit of love, I might go for it.',
      opts: ['Sofia Lee (Emily Axford)', 'Misty Moore (Siobhan Thompson)', 'Esther Sinclair (Brennan Lee Mulligan)', 'Iga Lisowski (Siobhan Thompson)'],
      ctx: 'Sofia Lee’s razor-sharp response when Ally warns her not to become the Rat King’s new bride during the sewer battle.'
    },
    {
      q: 'Do you know how it feels to sit there in your room and say “it is what it is”? That never took someone from fucking nowhere to somewhere better.',
      opts: ['Sofia Lee (Emily Axford)', 'Kingston Brown (Lou Wilson)', 'Pete Conlan (Ally Beardsley)', 'Ricky Matsui (Zac Oyama)'],
      ctx: 'Sofia’s heartfelt Chapter II rallying cry, turning Staten Island grit into genuine New York optimism.'
    },
    {
      q: 'If we’re all admitting secrets, I wasn’t always a firefighter.',
      opts: ['Ricky Matsui (Zac Oyama)', 'Cody Walsh (Brian Murphy)', 'Kingston Brown (Lou Wilson)', 'Kugrash (Brian Murphy)'],
      ctx: 'Sweet, impossibly wholesome Ricky Matsui dropping what he treats as a shocking confession — he used to be a regular guy before becoming a firefighter.'
    },
    {
      q: 'I think I got into some bad trash. I don’t think I can come back from this one.',
      opts: ['Kugrash (Brian Murphy)', 'Kingston Brown (Lou Wilson)', 'Pete Conlan (Ally Beardsley)', 'Wally Claus (Brennan Lee Mulligan)'],
      ctx: 'The heartbreakingly heroic moment before Kugrash consumes the Everything Bagel to save New York City at the climax of Chapter I.'
    },
    {
      q: 'I found out, if you microwave cheese on a plate you can peel it off and then it’s like a crispy cracker.',
      opts: ['Pete Conlan (Ally Beardsley)', 'Cody Walsh (Brian Murphy)', 'Kugrash (Brian Murphy)', 'Rowan Berry (Siobhan Thompson)'],
      ctx: 'Pete tells a doctor what he has been living on. His vitamin levels are not great.'
    }
  ],
  acoc: [
    {
      q: 'Where is your Bulb now?',
      opts: ['Lapin Cadbury (Zac Oyama)', 'Amethar Rocks (Lou Wilson)', 'Liam Wilhelmina (Ally Beardsley)', 'Theobald Gumbar (Brian Murphy)'],
      ctx: 'Chocolate-bunny warlock Lapin Cadbury’s spine-chilling retort to the Bulbian clergy — instantly etched into Dimension 20 legend.'
    },
    {
      q: 'I’m a war guy now.',
      opts: ['Liam Wilhelmina (Ally Beardsley)', 'Cumulous Rocks (Zac Oyama)', 'Amethar Rocks (Lou Wilson)', 'Ruby Rocks (Siobhan Thompson)'],
      ctx: 'Sweet peppermint seed-guy Liam Wilhelmina announcing his dark, vengeful pivot after the devastating losses of Candia’s civil war.'
    },
    {
      q: 'In sweetness, there is strength.',
      opts: ['House Rocks & Candia (Amethar / Caramelinda)', 'Calroy Cruller (Brennan Lee Mulligan)', 'Pontifex Belizabeth Brassica (Brennan Lee Mulligan)', 'Lord Primsy Coldbottle (Brennan Lee Mulligan)'],
      ctx: 'The proud ancestral motto of House Rocks and the Kingdom of Candia — tested to the breaking point throughout Calorum’s Game-of-Thrones bloodbath.'
    },
    {
      q: 'I would hit you so hard, if I didn’t think it would kill you.',
      opts: ['Amethar Rocks (Lou Wilson)', 'Jet Rocks (Emily Axford)', 'Ruby Rocks (Siobhan Thompson)', 'Saccharina Frostwhip (Emily Axford)'],
      ctx: 'Amethar’s affectionate reply when his old friend Gustavo Uvano threatens revenge for a prank.'
    },
    {
      q: 'You’re ready to get slammed down, big style!',
      opts: ['Liam Wilhelmina (Ally Beardsley)', 'Theobald Gumbar (Brian Murphy)', 'Amethar Rocks (Lou Wilson)', 'Swifty (Brennan Lee Mulligan)'],
      ctx: 'One of Liam’s peak chaotic-goblin exclamations during Calorum’s otherwise deadly political intrigue.'
    }
  ],
  aso: [
    {
      q: 'We’re gonna get the 500 back. The ball is rolling up. Never forget that.',
      opts: ['Gunthrie “Gunnie” Miggles-Rashbax (Lou Wilson)', 'Skip / Norman Takamori (Zac Oyama)', 'Sundry Sidney (Emily Axford)', 'Margaret Encino (Ally Beardsley)'],
      ctx: 'Gunnie’s unshakeable casino optimism, seconds before security taps the crew on the shoulder.'
    },
    {
      q: 'I’m absolutely loaded with a maxed out 401k. I think I’ll stick with what I’m doing, but it’s so great to talk to you.',
      opts: ['Margaret Encino (Ally Beardsley)', 'Riva (Siobhan Thompson)', 'Sundry Sidney (Emily Axford)', 'Norman “Skip” Takamori (Zac Oyama)'],
      ctx: 'Margaret politely turns down Norman’s job offer in the premiere.'
    },
    {
      q: 'If you give me a bag of drugs, you’ll never see me again.',
      opts: ['Plug (Brennan Lee Mulligan)', 'Loose Duke (Brennan Lee Mulligan)', 'Big Barry Syx (Brian Murphy)', 'Gunnie (Lou Wilson)'],
      ctx: 'Baustin’s delightfully sketchy proprietor of Plug’s Butt-Ugly Stuff Hut keeping his business model refreshingly transparent.'
    },
    {
      q: 'Right on.',
      opts: ['Skip / Norman Takamori (Zac Oyama)', 'Big Barry Syx (Brian Murphy)', 'Riva (Siobhan Thompson)', 'Plug (Brennan Lee Mulligan)'],
      ctx: 'Brain-slug Skip piloting Norman Takamori’s body and bluffing his way through human conversation with the same deadpan two-word catchphrase.'
    },
    {
      q: 'I got my proldier’s licence right here.',
      opts: ['Skip / Norman Takamori (Zac Oyama)', 'Gunthrie “Gunnie” Miggles-Rashbax (Lou Wilson)', 'Big Barry Syx (Brian Murphy)', 'Margaret Encino (Ally Beardsley)'],
      ctx: 'Asked to show an operating licence that doesn’t exist, mild-mannered Skip produces a gun instead, and everybody rolls initiative.'
    }
  ],
  neverafter: [
    {
      q: 'Sometimes it feels like in my social interactions I set up hurdles that other people aren’t willing to jump.',
      opts: ['Ylfa Snorgelsson (Emily Axford)', 'Pinocchio (Lou Wilson)', 'Rosamund du Prix (Siobhan Thompson)', 'Gerard of Greenleigh (Brian Murphy)'],
      ctx: 'Little Red Riding Hood (Ylfa) reflecting with devastating honesty while chatting with the Baba Yaga.'
    },
    {
      q: 'I want to watch the caterpillar chase the butterfly.',
      opts: ['Lou Wilson (Pinocchio)', 'Ally Beardsley (Timothy Goose)', 'Brennan Lee Mulligan (DM)', 'Zac Oyama (Puss in Boots)'],
      ctx: 'Ylfa says she left the path to follow a caterpillar that was chasing a butterfly, and the table can’t let it go.'
    },
    {
      q: 'The real friends, the ones that make miracles happen, the ones greater than any treasure you could find on any adventure, they see the wolf in you and love it too.',
      opts: ['Ylfa’s grandmother (Brennan Lee Mulligan)', 'Mother Timothy Goose (Ally Beardsley)', 'Rosamund du Prix (Siobhan Thompson)', 'Puss in Boots (Zac Oyama)'],
      ctx: 'Ylfa’s grandmother comforts her after the wolf: “You’re not a monster.”'
    },
    {
      q: 'I’m the Prince of Shoeberg, motherfucker!',
      opts: ['Pinocchio (Lou Wilson)', 'Gerard of Greenleigh (Brian Murphy)', 'Puss in Boots (Zac Oyama)', 'Alphonse the Mule (Brennan Lee Mulligan)'],
      ctx: 'Pinocchio’s fake royal title snowballs once real royals Gerard and Rosamund believe him.'
    },
    {
      q: 'Live your life without apology, little girl. It is never wrong to tell the truth about what you are.',
      opts: ['La Bête (Brennan Lee Mulligan)', 'Rosamund du Prix (Siobhan Thompson)', 'Mother Timothy Goose (Ally Beardsley)', 'Gerard of Greenleigh (Brian Murphy)'],
      ctx: 'La Bête’s advice to Ylfa.'
    }
  ],
  cloudward: [
    {
      q: 'Whatever moment you wake up, that’s the time to fight for the future.',
      opts: ['Comfrey MacLeod (Brennan Lee Mulligan)', 'Montgomery LaMontgommery (Lou Wilson)', 'Maxwell Gotch (Brian Murphy)', 'Olethra MacLeod (Ally Beardsley)'],
      ctx: 'The long-lost professor whose expedition cry gives Cloudward, Ho! its name.'
    },
    {
      q: 'Off with you, then!',
      opts: ['Maxwell Gotch (Brian Murphy)', 'Wealwell Gotch (Brennan Lee Mulligan)', 'Daisuke Bucklesby (Zac Oyama)', 'Vanellope Chapman (Siobhan Thompson)'],
      ctx: 'Maxwell Gotch’s gloriously posh, utterly fearless exclamation while leaping straight onto a speeding biplane mid-air!'
    },
    {
      clue: true,
      q: 'Which Cloudward, Ho! character does the crew of the Zephyr keep calling “so solid” and “so hot”?',
      opts: ['Wealwell Gotch (Brennan Lee Mulligan)', 'Maxwell Gotch (Brian Murphy)', 'Comfrey MacLeod (Brennan Lee Mulligan)', 'Ludmilla (Brennan Lee Mulligan)'],
      ctx: 'Maxwell starts calling his brother “so solid”, and the rest of the crew (and the cast) run with it.'
    },
    {
      q: '“How did you get those?” — “I found ’em on the ground.”',
      opts: ['Wealwell Gotch (Brennan Lee Mulligan)', 'Montgomery LaMontgommery (Lou Wilson)', 'Daisuke Bucklesby (Zac Oyama)', 'Olethra MacLeod (Ally Beardsley)'],
      ctx: 'Van asks Wealwell where his pair of katanas came from. Marya’s follow-up: “Ground katanas?”'
    },
    {
      q: 'Hey, I don’t kiss and tell, baby.',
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
      q: 'Bring a fucking cobbler, idiots.',
      opts: ['Zaeth (Zac Oyama)', 'Vesper (Emily Axford)', 'Lavonte (Lou Wilson)', 'Brennan Lee Mulligan (Storyteller)'],
      ctx: 'Zaeth’s outrageously dramatic Elysium demands during City Council of Darkness’s chaotic municipal vampire drama.'
    },
    {
      q: 'My pupil has marked you for death.',
      opts: ['Vesper (Emily Axford)', 'Zaeth (Zac Oyama)', 'Mitch (Brian Murphy)', 'Lavonte (Lou Wilson)'],
      ctx: 'One of City Council of Darkness’s most quotable deadpan-ominous lines that fans couldn’t stop repeating all summer 2026.'
    },
    {
      q: 'He’s being so rude to Beth. He’s being mean to Beth! He’s a bad husband!',
      opts: ['Mitch (Brian Murphy)', 'Zaeth (Zac Oyama)', 'Lavonte (Lou Wilson)', 'Vesper (Emily Axford)'],
      ctx: 'Mitch decides that Beth’s husband is the next injustice to feed on.'
    },
    {
      q: 'You’re fired.',
      opts: ['City Council of Darkness Finale (E14)', 'Mitch during Zoning Debate (E1)', 'The Dog Mayor of Purpee (E2)', 'The Camarilla Sheriff (E4)'],
      ctx: 'Voted “quote of the episode” by fans in the Season 14 finale “An Undead Denouement”!'
    }
  ],
  toylight: [
    {
      q: '“That depends on a number of factors.” — “A lot of you will die.” — “Yeah, I’m going to be honest. You’re going to all have to fight.”',
      opts: ['The Intrepid Heroes briefing the nursery toys', 'Miss Adelaide (Brennan Lee Mulligan)', 'The Underlord (Brennan Lee Mulligan)', 'Baba the Bear (Siobhan Thompson)'],
      ctx: 'Zero sugar-coating in Toylight’s premiere “Sing A Song of Six” when the tiny nursery toys nervously ask if they’ll all be okay!'
    },
    {
      q: 'No, she won’t. If I see she’s about to die, I’ll kill myself.',
      opts: ['Tom the nursery healer (Brennan Lee Mulligan)', 'Clyde Horsey (Brian Murphy)', 'Wyon the Plush Lion (Lou Wilson)', 'Tinsley the Tin Soldier (Zac Oyama)'],
      ctx: 'The party has just told a toy named Molly that she’ll die first. Fellow infirmary volunteer Tom offers the least helpful reassurance imaginable.'
    },
    {
      q: 'Well, we drew lots to see who would work where. But truth be told, we don’t know any medicine. You know what we do know how to do is roll.',
      opts: ['A nursery infirmary medic (Brennan Lee Mulligan)', 'Cutie Pie the Kewpie Doll (Emily Axford)', 'Constance (Siobhan Thompson)', 'Calypso (Ally Beardsley)'],
      ctx: 'The party has just advised the healers not to run into battle. It turns out Adelaide’s toys were assigned to the infirmary completely at random.'
    },
    {
      q: 'We’re all going to be all right until Miss Adelaide gets back, aren’t we?',
      opts: ['The nervous nursery toys (Brennan Lee Mulligan)', 'Wyon (Lou Wilson)', 'Clyde Horsey (Brian Murphy)', 'Tinsley (Zac Oyama)'],
      ctx: 'The innocent setup right before the party brutally reminds them this is a lethal Crown-of-Candy-style toy war!'
    },
    {
      q: 'We’ll go talk to Blue Henry instead of asking everybody else. Thank you so much.',
      opts: ['Ol’ Clyde Horsey (Brian Murphy)', 'Baba the Bear (Siobhan Thompson)', 'Pimploe (Lou Wilson)', 'The Tea Candle Knight (Brennan Lee Mulligan)'],
      ctx: 'Sing A Song of Six: the infirmary toys have no answers, but the jar from Miss Adelaide’s bedside table might.'
    }
  ],
  bloodkeep: [
    {
      q: 'There goes the dumbest orc in the world.',
      opts: ['Sokhbarr (Mike Trapp)', 'Leiland (Matthew Mercer)', 'Markus St. Vincent (Ify Nwadiwe)', 'Maggie (Rekha Shankar)'],
      ctx: 'Sokhbarr deadpanning out an 800-foot tower window after the villains trick Olag into leaping straight down to duel the heroes of Light.'
    },
    {
      q: 'Tiny one, your friend is safe for now. But we’ll hunt him down to the ends of this planet, and you will fall here today…',
      opts: ['Leiland (Matthew Mercer)', 'Sokhbarr (Mike Trapp)', 'Efink Murderdeath (Amy Vorpahl)', 'Lilith (Erika Ishii)'],
      ctx: 'Leiland turns mid-threat and finds that the rest of the party has already gone.'
    },
    {
      q: 'You sided with a guy called the Lord of Shadows! — “Yes!” — “Yaaaay!” — “STOP APPLAUDING!”',
      opts: ['Tavian confronting Markus (Brennan & Ify)', 'Leiland confronting Hamhead (Matt & Brennan)', 'Zaul’nazh addressing the council (Brennan)', 'Sokhbarr scolding John Feathers (Mike Trapp)'],
      ctx: 'Every villain at the table immediately cheering Markus for joining the obviously evil Lord of Shadows, with Lilith defiantly clapping afterward.'
    },
    {
      q: '“Do I happen to see a parachuting halfling?” — “One last chance at vengeance!”',
      opts: ['Leiland & Maggie (Matt Mercer & Rekha Shankar)', 'Sokhbarr & Efink (Mike Trapp & Amy Vorpahl)', 'Markus & Lilith (Ify Nwadiwe & Erika Ishii)', 'Brennan & Hamhead (Brennan Lee Mulligan)'],
      ctx: 'Matt Mercer’s dramatic spark of renewed villainous purpose mid-plummet when he spots a tiny halfling floating by.'
    },
    {
      q: 'Shit, okay, well. Looks like I made the right move.',
      opts: ['The bribed eagle (Brennan Lee Mulligan)', 'Zaul’nazh (Brennan Lee Mulligan)', 'Olag the Orc (Brennan Lee Mulligan)', 'Hamhead (Brennan Lee Mulligan)'],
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
      q: 'I need no love from that bitch, Dylan.',
      opts: ['Rick Diggins Prime (Justin McElroy)', 'Agnes (Jessica Ross)', 'ti-83 (Lily Du)', 'Car-Go Jones (Travis McElroy)'],
      ctx: 'Jaded action-figure master of disguise Rick Diggins Prime taking a massive cigar puff after being lost between car seats by his previous family.'
    },
    {
      q: 'A peanut on a tray. A peanut! Son of a bitch!',
      opts: ['Travis McElroy (Car-Go Jones)', 'Griffin McElroy (Bean)', 'Justin McElroy (Rick Diggins)', 'Lily Du (ti-83)'],
      ctx: 'Travis looks over Felix’s desk and remembers that Dylan is allergic to peanuts.'
    },
    {
      q: 'I love that Rick Diggins Prime is a bald, French lunatic! Incredible.',
      opts: ['Brennan Lee Mulligan (DM)', 'Griffin McElroy (Bean)', 'Clint McElroy (Boomer)', 'Lily Du (ti-83)'],
      ctx: 'Brennan losing it behind the screen as Justin McElroy unveils yet another absurd persona under Rick Diggins’s interchangeable outfits.'
    },
    {
      q: 'That seems a little bit extreme. Friend, have you considered some other alternatives to murder?',
      opts: ['Rick Diggins (Justin McElroy)', 'Boomer Coleoptera (Clint McElroy)', 'Bean (Griffin McElroy)', 'Agnes (Jessica Ross)'],
      ctx: 'Rick’s response when Car-Go asks to be cut free so he can go and kill someone.'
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
      q: 'I’ve been working on Sparkle Darts, check it out!',
      opts: ['Cheese Stormcrank (Carlos Luna)', 'Myrtle (Aabria Iyengar)', 'Bob Gainglynn (Krystina Arielle)', 'Sunny Biscotto (Marisha Ray)'],
      ctx: 'Self-taught scrap-wizard Cheese never learned the official names of his spells — so Magic Missile became “Sparkle Darts”!'
    },
    {
      q: 'Better safe than sol-rry. Am I right?',
      opts: ['Sunny Biscotto (Marisha Ray)', 'Marcid the Typhoon (B. Dave Walters)', 'Myrtle (Aabria Iyengar)', 'Jack Brakkow (Matthew Mercer)'],
      ctx: 'Sunny picks up a home-made staff and a barrel-lid shield, and makes a pun on her god, Sol.'
    },
    {
      q: 'You do know that the saying, “drink like a fish” was not instructional, right?',
      opts: ['Marcid the Typhoon (B. Dave Walters)', 'Sunny Biscotto (Marisha Ray)', 'Cheese Stormcrank (Carlos Luna)', 'Bob Gainglynn (Krystina Arielle)'],
      ctx: 'Marcid leans in very close to Myrtle to offer some advice.'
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
      q: 'We are free from the police, free from the bad guys, and this little piggy’s going wee, wee, wee, wee, wee, wee all the way home.',
      opts: ['Buckster $ Boyd (Sam Reich)', 'Sylvester Cross (Grant O’Brien)', 'Lars Vandenchomp (Ally Beardsley)', 'Gangie Green (Katie Marovitch)'],
      ctx: 'Sam Reich’s oil-baron peccary instantly reversing course the second Brennan reminds him of the murder contract still hanging over his head.'
    },
    {
      q: 'I’m a very modern-spirited, progressive woman and I’m also six foot eight, so let’s just break their fucking skulls.',
      opts: ['Constance Brockhollow (Brennan Lee Mulligan)', 'Gangie Green (Katie Marovitch)', 'Daisy D’umpstaire (Rekha Shankar)', 'Lucretia Brockhollow (Brennan Lee Mulligan)'],
      ctx: 'The late Squire’s towering badger daughter on how to deal with the police.'
    },
    {
      q: 'I think I can cushion his fall in a defenestration of Prague. I’m going to take a shit out of the window for him to land in softly.',
      opts: ['Daisy D’umpstaire (Rekha Shankar)', 'Buckster $ Boyd (Sam Reich)', 'Lars Vandenchomp (Ally Beardsley)', 'Sylvester Cross (Grant O’Brien)'],
      ctx: 'The infamous Mice & Murder Natural 20 moment that permanently altered Brennan Lee Mulligan’s brain chemistry.'
    }
  ],
  mismag: [
    {
      q: 'Not in this house! Eat trash, beat trash, go, goats!',
      opts: ['Dream / K (Erika Ishii)', 'Sam Black (Danielle Radford)', 'Whitney Jammer (Lou Wilson)', 'Evan Kelmp (Brennan Lee Mulligan)'],
      ctx: 'Trash talk mid-match, with the Goat House hand signal. “We didn’t practice,” admits Lou.'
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
      q: 'Okay, but he’s a minor, so that contract is invalid.',
      opts: ['Sam Black (Danielle Radford)', 'Dream / K (Erika Ishii)', 'Whitney Jammer (Lou Wilson)', 'Evan Kelmp (Brennan Lee Mulligan)'],
      ctx: 'Sam Black literally talking an eldritch demonic entity to death in Episode 3 using contract law and sheer exasperation.'
    },
    {
      q: 'No, you don’t get to talk out of character! If you’re talking out of character, you have to admit that you’re Carlos Luna, okay?',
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
      q: 'Hey, you guys, I made you friendship bracelets.',
      opts: ['Penny Luckstone (Becca Scott)', 'Sam Nightingale (Persephone Valentine)', 'Zelda Donovan (Brennan Lee Mulligan)', 'Danielle Barkstock (Erika Ishii)'],
      ctx: 'Penny’s gift to the Maidens in the first episode. Each bracelet has a little mirror in it.'
    },
    {
      q: 'Maybe for you, it’s not about stepping out of line or stepping into line. Maybe you’re supposed to be the one calling the line to attention.',
      opts: ['Corsica Jones (Brennan Lee Mulligan)', 'Antiope Jones (Aabria Iyengar)', 'Katja Cleaver (Rekha Shankar)', 'Ostentatia Wallace (Izzy Roland)'],
      ctx: 'Antiope’s sister Corsica delivering one of Dimension 20’s most heartwarming speeches about leadership and disappointing your parents.'
    },
    {
      q: 'And another thing, I fucking love my horse.',
      opts: ['Katja Cleaver (Rekha Shankar)', 'Penny Luckstone (Becca Scott)', 'Sam Nightingale (Persephone Valentine)', 'Danielle Barkstock (Erika Ishii)'],
      ctx: 'Katja, mid-battle with her own mother, works through a list of grievances.'
    },
    {
      q: 'Fuck dragons, let’s go!',
      opts: ['Antiope Jones (Aabria Iyengar)', 'Katja Cleaver (Rekha Shankar)', 'Danielle Barkstock (Erika Ishii)', 'Sam Nightingale (Persephone Valentine)'],
      ctx: 'Aabria Iyengar’s fighter sums up the Maidens’ whole approach to planning.'
    }
  ],
  shriek: [
    {
      q: 'I just imagine myself one day being the first werewolf on Broadway.',
      opts: ['Terry Talbo (Ify Nwadiwe)', 'Megan Mirror (Ally Beardsley)', 'Tuti IV (Lily Du)', 'Seven (Dani Fernandez)'],
      ctx: 'Terry on his dream. He is already getting ready for “As I Like It”, a remix of “As You Like It”.'
    },
    {
      clue: true,
      q: 'Which Bram University senior is a ghost, a psychology major, and the Ring Ghost’s sister?',
      opts: ['Megan Mirror (Ally Beardsley)', 'Seven (Dani Fernandez)', 'Tuti IV (Lily Du)', 'Terry Talbo (Ify Nwadiwe)'],
      ctx: 'Megan Mirror, Ally Beardsley’s ghost student at Bram University.'
    },
    {
      q: 'Guys want me and girls want to be me.',
      opts: ['Tuti IV (Lily Du)', 'Megan Mirror (Ally Beardsley)', 'Seven (Dani Fernandez)', 'Terry Talbo (Ify Nwadiwe)'],
      ctx: 'Megan asks Tuti what her dream is for the year.'
    },
    {
      clue: true,
      q: 'Which Bram University senior is a vampire, an accounting major, and the daughter of The Count?',
      opts: ['Seven (Dani Fernandez)', 'Megan Mirror (Ally Beardsley)', 'Terry Talbo (Ify Nwadiwe)', 'Tuti IV (Lily Du)'],
      ctx: 'Seven, Dani Fernandez’s vampire. The Count loves to count, so of course his daughter studies accounting.'
    },
    {
      q: 'If you’re convincing Mothman, that’s going to be a social roll.',
      opts: ['Gabe Hicks (GM)', 'Ify Nwadiwe (Terry)', 'Dani Fernandez (Seven)', 'Ally Beardsley (Megan)'],
      ctx: 'Gabe Hicks sets up the first roll of the season.'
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
      q: '“A run to the coffin.” — “A fucking coffin run!”',
      opts: ['Drago & Wetzel (Jasmine Bhullar & Carlos Luna)', 'Dracula & Squing (Jasmine Bhullar & Zac Oyama)', 'May Wong & Aleksandr (Erika Ishii & Izzy Roland)', 'Squing & Wetzel (Zac Oyama & Carlos Luna)'],
      ctx: 'Jasmine and Carlos stumble into the perfect title drop at the emotional climax of the finale.'
    },
    {
      q: 'I gotta be honest. I’m gonna eat that kid if we leave. Is that bad?',
      opts: ['Squing (Zac Oyama)', 'Wetzel (Carlos Luna)', 'May Wong (Erika Ishii)', 'Dimitri the Bat (Jasmine Bhullar)'],
      ctx: 'A little girl has just paid May a compliment. Squing is thinking about dinner.'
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
      q: 'Have you read “The Green Hunter”? Everyone is talking about it.',
      opts: ['Lords of the Wing (Lou Wilson & Emily Axford)', 'Wuvvy (Aabria Iyengar)', 'Grandfather (Aabria Iyengar)', 'BINX Choppley (Surena Marie)'],
      ctx: 'Squak and Chirp’s unhinged, totally-real Regency gossip obsession that somehow derailed the entire Fey Court.'
    }
  ],
  ravening: [
    {
      q: 'You’re telling me that guy thinks sex isn’t that great?',
      opts: ['Delissandro Katzon (Lou Wilson)', 'Bishop Raphaniel Charlock (Brennan Lee Mulligan)', 'Colin Provolone (Zac Oyama)', 'Karna Solara (Aabria Iyengar)'],
      ctx: 'Delissandro cannot believe what he is hearing.'
    },
    {
      q: 'Hey, it’s slippery on that pretzel. Just a thought. I did this on purpose, but I just want you to be careful.',
      opts: ['Karna Solara (Aabria Iyengar)', 'Bishop Raphaniel Charlock (Brennan Lee Mulligan)', 'Delissandro Katzon (Lou Wilson)', 'Lady Amangeaux (Anjali Bhimani)'],
      ctx: 'Karna warns her friends about a trap she laid herself.'
    },
    {
      q: 'I love little cream puff blueberries. Look, so the four of you are important and I’m some guy.',
      opts: ['Bishop Raphaniel Charlock (Brennan Lee Mulligan)', 'Delissandro Katzon (Lou Wilson)', 'Colin Provolone (Zac Oyama)', 'Lady Amangeaux (Anjali Bhimani)'],
      ctx: 'Raphaniel, caught with a weakness for Comida’s street food, explains himself badly.'
    },
    {
      q: 'Mouthfeel’s important. I mean, we’re in Calorum, it makes sense.',
      opts: ['Matthew Mercer (Guest DM)', 'Brennan Lee Mulligan (Raphaniel)', 'Aabria Iyengar (Karna)', 'Lou Wilson (Delissandro)'],
      ctx: 'Matt Mercer welcomes the table back to the world of food.'
    },
    {
      q: 'It’s time you were eaten. It’s time something was done by the Bulb. I can’t think of anything cool to say.',
      opts: ['Lady Amangeaux Epicée du Peche (Anjali Bhimani)', 'Colin Provolone (Zac Oyama)', 'Delissandro Katzon (Lou Wilson)', 'Karna Solara (Aabria Iyengar)'],
      ctx: 'Amangeaux speaks straight into an enemy’s mind, and the one-liner never arrives.'
    }
  ],
  dadq: [
    {
      q: 'I wanna disguise myself as the water.',
      opts: ['Jujubee (Twyla)', 'Monét X Change (Troyánn)', 'Alaska Thunderfuck (Princess)', 'Bob the Drag Queen (Gertrude)'],
      ctx: 'Jujubee’s answer to most problems is a disguise. She also offers to be a bed.'
    },
    {
      q: 'My character’s not elvish, but she is an Elvish impersonator sometimes.',
      opts: ['Alaska Thunderfuck (Princess)', 'Bob the Drag Queen (Gertrude)', 'Monét X Change (Troyánn)', 'Jujubee (Twyla)'],
      ctx: 'Alaska introduces her character in the first episode.'
    },
    {
      q: 'If we lose, it’s because y’all cursed these motherfuckin’ die.',
      opts: ['Monét X Change (Troyánn)', 'Bob the Drag Queen (Gertrude)', 'Alaska Thunderfuck (Princess)', 'Jujubee (Twyla)'],
      ctx: 'Monét gets the excuses in early, in the last episode of season one.'
    },
    {
      clue: true,
      q: 'Which of the Questing Queens is a merfolk fighter and an Arcane Archer?',
      opts: ['Troyánn (Monét X Change)', 'Princess (Alaska Thunderfuck)', 'Twyla (Jujubee)', 'Gertrude (Bob the Drag Queen)'],
      ctx: 'Monét X Change’s Troyánn, the Questing Queens’ archer from under the sea.'
    },
    {
      q: 'You were Mr. Bean three seconds ago. Now you’re Simone Biles, oh okay.',
      opts: ['Bob the Drag Queen (Gertrude)', 'Alaska Thunderfuck (Princess)', 'Jujubee (Twyla)', 'Monét X Change (Troyánn)'],
      ctx: 'Bob reacts to Troyánn suddenly landing flips.'
    }
  ],
  mentopolis: [
    {
      q: 'Did you know that more than half the bones in your body are in your hands and feet?',
      opts: ['The Fix (Hank Green)', 'Hunch Curio (Mike Trapp)', 'Conrad Schintz (Alex Song-Xia)', 'Imelda Pulse (Siobhan Thompson)'],
      ctx: 'Hank Green’s signature Mentopolis bit: a true anatomy fact that turns into a threat.'
    },
    {
      q: 'I think we all remember that case. The case of what did I come into this room for?',
      opts: ['Hunch Curio (Mike Trapp)', 'The Fix (Hank Green)', 'Dan Fucks (Freddie Wong)', 'Anastasia Tension (Danielle Radford)'],
      ctx: 'A cop asks Hunch when he last walked a perp into the station.'
    },
    {
      q: 'You know, the tails on a swallowtail butterfly don’t serve any aerodynamic purpose.',
      opts: ['The Fix (Hank Green)', 'Conrad Schintz (Alex Song-Xia)', 'Hunch Curio (Mike Trapp)', 'Imelda Pulse (Siobhan Thompson)'],
      ctx: 'Conrad asks The Fix whether he is going to hurt him. This is how the answer starts.'
    },
    {
      q: 'When I’m fighting, the name’s Stacy Fakename.',
      opts: ['Hunch Curio (Mike Trapp)', 'Dan Fucks (Freddie Wong)', 'Conrad Schintz (Alex Song-Xia)', 'Imelda Pulse (Siobhan Thompson)'],
      ctx: 'Hunch reaches for Mentopolis’s least convincing alias, which the whole party ends up borrowing.'
    },
    {
      q: 'Sorry, that’s the loudest I’ve ever talked.',
      opts: ['Conrad Schintz (Alex Song-Xia)', 'Anastasia Tension (Danielle Radford)', 'Imelda Pulse (Siobhan Thompson)', 'Hunch Curio (Mike Trapp)'],
      ctx: 'Conrad surprises himself.'
    }
  ],
  burrow: [
    {
      q: 'With me to tell this tale of the ties that bind and the light that blinds are my stupendous stoats. Say hi, stupendous stoats!',
      opts: ['Aabria Iyengar (DM)', 'Tula (Brennan Lee Mulligan)', 'Ava (Erika Ishii)', 'Thorn Vale (Jasper William Cartwright)'],
      ctx: 'The opening of the first episode of Burrow’s End.'
    },
    {
      q: 'Hey girl, hey!',
      opts: ['Viola (Rashawn Nadine Scott)', 'Lila (Izzy Roland)', 'Jaysohn (Siobhan Thompson)', 'Ava (Erika Ishii)'],
      ctx: 'Rashawn Scott’s effortlessly warm, endlessly quoted catchphrase as Viola, lighting up the Blue Forest even in its darkest moments.'
    },
    {
      q: 'Pick your one favorite organ and keep that ’cause we don’t have space for them all.',
      opts: ['Tula (Brennan Lee Mulligan)', 'Viola (Rashawn Nadine Scott)', 'Ava (Erika Ishii)', 'Thorn Vale (Jasper William Cartwright)'],
      ctx: 'Tula sets some limits on what Lila can bring along.'
    },
    {
      q: 'Yes, when she was younger, your mother went around to quite a lot of burrows, if you know what I mean.',
      opts: ['Ava (Erika Ishii)', 'Tula (Brennan Lee Mulligan)', 'Thorn Vale (Jasper William Cartwright)', 'Phoebe (Aabria Iyengar)'],
      ctx: 'Ava tells her grandchildren more about Tula than Tula would like.'
    },
    {
      q: 'I don’t know, it seems like there’s a new cult leader in town, and it’s probably me.',
      opts: ['Lila (Izzy Roland)', 'Jaysohn (Siobhan Thompson)', 'Ava (Erika Ishii)', 'Viola (Rashawn Nadine Scott)'],
      ctx: 'Lila, on the appeal of Light, the Blue and being in charge.'
    }
  ],
  nsbu: [
    {
      q: 'You guys tell me if this is a terrible idea. What if I try to crush G13’s skull the perfect amount?',
      opts: ['Liv Skyler / Kingskin (Alex Song-Xia)', 'Paula Donvalson / Jack Manhattan (Izzy Roland)', 'Andy “Dang” Litefoot / Greg Stocks (Jacob Wysocki)', 'Wendell Morris / Vic Ethanol (Ify Nwadiwe)'],
      ctx: 'Liv, piloting the huge Kingskin, offers to help.'
    },
    {
      q: '“Wait a minute. Are you Jack Manhattan?” — “No.” — “Then I don’t know.”',
      opts: ['Brennan Lee Mulligan & Izzy Roland', 'Jacob Wysocki & Ify Nwadiwe', 'Rekha Shankar & Alex Song-Xia', 'Ally Beardsley & Brennan Lee Mulligan'],
      ctx: 'One of Brennan’s funniest instant brain-breaks when Izzy’s Jack Manhattan casually flat-out denies his own action-hero identity.'
    },
    {
      q: 'How do we get back, you little fuck? I have a Hinge date on Thursday!',
      opts: ['Jennifer Drips / Russell Feeld (Ally Beardsley)', 'G13 / Usha Rao (Rekha Shankar)', 'Greg Stocks / Dang (Jacob Wysocki)', 'Vic Ethanol / Wendell Morris (Ify Nwadiwe)'],
      ctx: 'Russell’s plans do not include being stuck in an action movie.'
    },
    {
      q: 'Do people ever not believe that you’re a vampire?',
      opts: ['Andy “Dang” Litefoot (Jacob Wysocki)', 'Paula Donvalson (Izzy Roland)', 'Usha Rao (Rekha Shankar)', 'Liv Skyler (Alex Song-Xia)'],
      ctx: 'Dang makes conversation in a corner. The reply: “I’m from ‘Dracula’.”'
    },
    {
      q: 'During the prohibition, I made my own alcohol.',
      opts: ['Usha Rao / G13 (Rekha Shankar)', 'Paula Donvalson / Jack Manhattan (Izzy Roland)', 'Russell Feeld / Jennifer Drips (Ally Beardsley)', 'Liv Skyler / Kingskin (Alex Song-Xia)'],
      ctx: 'Usha reminds everyone how old she is.'
    }
  ],
  titan: [
    {
      q: 'Basically, you can do anything you want, but you can’t do everything you want.',
      opts: ['Brennan Lee Mulligan (DM)', 'Xavier Woods (Julius Mortem)', 'Kofi Kingston (Adonis)', 'Bayley (Thea Kitterloo)'],
      ctx: 'Brennan explains a turn to wrestlers who are new to D&D.'
    },
    {
      q: 'Classic male, talking himself in circles.',
      opts: ['Tabatha (Chelsea Green)', 'Thea Kitterloo (Bayley)', 'Julius Mortem (Xavier Woods)', 'Adonis (Kofi Kingston)'],
      ctx: 'Tabatha cuts into Julius’s very long point about everybody’s goals.'
    },
    {
      q: 'Those two handsome kids painted my ugly face on their faces.',
      opts: ['Adonis (Kofi Kingston)', 'Julius Mortem (Xavier Woods)', 'Thea Kitterloo (Bayley)', 'Tabatha (Chelsea Green)'],
      ctx: 'Adonis spots his first real fans in the crowd.'
    },
    {
      q: 'Someone behind this wall better be keeping track of this. Cat 20, baby!',
      opts: ['Tabatha (Chelsea Green)', 'Thea Kitterloo (Bayley)', 'Julius Mortem (Xavier Woods)', 'Adonis (Kofi Kingston)'],
      ctx: 'Brennan’s reply: “If we don’t sell cat 20 merch, I don’t know what we’re doing as a company.”'
    },
    {
      q: 'I want to just dap Zeus up one time. That’s all I want to do.',
      opts: ['Julius Mortem (Xavier Woods)', 'Adonis (Kofi Kingston)', 'Thea Kitterloo (Bayley)', 'Tabatha (Chelsea Green)'],
      ctx: 'Julius’s whole plan for meeting the king of the gods.'
    }
  ],
  gladlands: [
    {
      q: 'I don’t know how to learn my way out of this and I don’t have anything else that I know how to do.',
      opts: ['Aunt Freaky (Brennan Lee Mulligan)', 'Hugi (Vic Michaelis)', 'Quinn Wedbush (Ally Beardsley)', 'Poppy Persona (Oscar Montoya)'],
      ctx: 'Aunt Freaky’s apology to Hugi in episode 5.'
    },
    {
      q: '’Cause I had to let him do him and me do me.',
      opts: ['Connor Kawasaki (Zac Oyama)', 'Kokomo (Jacob Wysocki)', 'Poppy Persona (Oscar Montoya)', 'Quinn Wedbush (Ally Beardsley)'],
      ctx: 'Connor explains why he left his dad at the bottom of a hill.'
    },
    {
      q: 'I wasn’t always the Spinch.',
      opts: ['Quinn Wedbush (Ally Beardsley)', 'Kokomo (Jacob Wysocki)', 'Hugi (Vic Michaelis)', 'Poppy Persona (Oscar Montoya)'],
      ctx: 'Quinn hints at some history in the preview for the last episode.'
    },
    {
      q: 'Isn’t it funny we don’t keep gloves there?',
      opts: ['Kokomo (Jacob Wysocki)', 'Poppy Persona (Oscar Montoya)', 'Hugi (Vic Michaelis)', 'Quinn Wedbush (Ally Beardsley)'],
      ctx: 'Kokomo, on glove compartments.'
    },
    {
      q: 'I’m sorry to ask, and it really feels like I’m piling on and I’m not trying to at all, but start to finish, eating your husband, how much time passed?',
      opts: ['Connor Kawasaki (Zac Oyama)', 'Tess Tube5 (Kimia Behpoornia)', 'Hugi (Vic Michaelis)', 'Poppy Persona (Oscar Montoya)'],
      ctx: 'Connor’s very polite question for Quinn. Her answer: “One whole month!”'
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
      opts: ['Zac Oyama (Game Changer: Noise Boys)', 'Josh Ruben (Game Changer: Noise Boys)', 'Brennan Lee Mulligan (Game Changer: Noise Boys)', 'Sam Reich (Game Changer: Noise Boys)'],
      ctx: 'Zac’s vaguely Slavic Tooth Fairy, from the Game Changer episode “Noise Boys” (Season 4, Episode 3).'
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
