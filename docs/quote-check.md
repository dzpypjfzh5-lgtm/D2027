# Quote the Dome: source check

Every quote in the game, and what backs it up. Nothing here was checked by watching an episode. Transcripts are fan-made, so small wording slips are possible.

| Status | Meaning | Count |
|---|---|---|
| Transcript | Found in the episode transcript linked. The Dimension 20 wiki publishes these on Google Docs; I searched the full text | 110 |
| Captions | Found in the official YouTube captions, at the time linked | 6 |
| Text | On a fan wiki, TV Tropes or a quote list, mostly seen through search results | 9 |

Notes compare each line with the version before this check (commit 668168d).

## For the second check

1. **Start with the lines marked Text and Captions.** City Council of Darkness, Toylight and Dropout have no transcripts on the wiki, so YouTube or the episodes are the way to check them.
2. **Transcripts:** the wiki's [Episode Transcripts](https://dimension20.fandom.com/wiki/Episode_Transcripts) page links to one public Google Doc per episode. No sign-in is needed. Missing when checked: A Starstruck Odyssey Ep. 10 (dead link), Gladlands Eps. 2 and 6, and one of the four Titan Takedown episodes.
3. **For each line, record** the episode, the time, the exact words and who says them.
4. **Fix** the line in `tools/make-quotes.js`, run `node tools/make-quotes.js`, then `node tests/validate-data.js`. Never edit `data/quotes.js` by hand.

### Fantasy High

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Laws are threats made by the dominant socioeconomic-ethnic group in a given nation. It’s just the promise of violence that’s enacted, and the police are basically an occupying army. You guys wanna make some bacon? | Bud Cubby (Brennan Lee Mulligan) | Transcript | [Fantasy High “Family in Flames”](https://docs.google.com/document/d/e/2PACX-1vRN2YyKWcQcvjJESXtaETFtCaTulF7c3MB9BzGY6X7XkVt-jclityx_hz76i-uNCzkLvawxzxMb-2vm/pub) |  |
| 2 | Toxic masculinity is dead! I dance now! | Fabian Aramais Seacaster (Lou Wilson) | Transcript | [Fantasy High S2 “Blast from the Passed”](https://docs.google.com/document/d/e/2PACX-1vTPQSgE51UMIyIyKWYjjUxap7C2d5tDN7JiutgRlGX5JQ23IgeIsErxjH3ZLGPQ5vnCwAnfL87f_93u/pub) |  |
| 3 | Are you my dad? | Gorgug Thistlespring (Zac Oyama) | Transcript | [Fantasy High “After the Afterlife”](https://docs.google.com/document/d/e/2PACX-1vSl4QxicZf9h7JafBIRANGsEScLJLTbCYzbCCbrl-B6VMCySUUVcDCl4w43A57RLYEvssFlFZhj3ySA/pub) |  |
| 4 | You are not a coward. You have a goddamn medical condition, alright? | Jawbone O’Shaughnessey (Brennan Lee Mulligan) | Transcript | [Fantasy High “Prompocalypse”](https://docs.google.com/document/d/e/2PACX-1vSecgJBjvTcOupeFUWd2iZHxX9ZyVwRf2ch1KmmbA0Nw_OFvAEslgny9likcgoMoE1bKgbFHuPiFo54/pub) | Wording corrected. |
| 5 | Being mistaken about the nature of something and discovering its true nature is my favorite thing in the world to do. | Ayda Aguefort (Brennan Lee Mulligan) | Transcript | [Fantasy High S2 “Crustaceans & Crushes”](https://docs.google.com/document/d/e/2PACX-1vSt_Z0e9A1GlCDuhZ8RcdUc5XAAOBtBOJvqudzEQo8z5p3JOQXWt7CRL-xNPyA06uwyNPTiVxiKhpTg/pub) | Wording corrected. |

### The Unsleeping City

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Oh, I don’t know, I’ve been rejected by pigeons. If someone showed me a little bit of love, I might go for it. | Sofia Lee (Emily Axford) | Transcript | [The Unsleeping City “Scramble in the Sewers”](https://docs.google.com/document/d/e/2PACX-1vRGGv_2PEdZuHm4pWQhcKUTYgKaOSI4NFVaokUx7hjv6tbQ-QOpa1tYlaNEoitgSX9FIp84twLzua79/pub) | Wording corrected. |
| 2 | Do you know how it feels to sit there in your room and say “it is what it is”? That never took someone from fucking nowhere to somewhere better. | Sofia Lee (Emily Axford) | Transcript | [The Unsleeping City S2 “Collaborators”](https://docs.google.com/document/d/e/2PACX-1vR8y1RCQUPs7X1kuMMSR4YvOhasjFDCJbM0ktL8a3SyEjOsTuvjx97thiWp1CthVoaWLfAILqPf4pu1/pub) | Wording corrected. |
| 3 | If we’re all admitting secrets, I wasn’t always a firefighter. | Ricky Matsui (Zac Oyama) | Transcript | [The Unsleeping City “A New York Wedding”](https://docs.google.com/document/d/e/2PACX-1vTyqC88J4UvK2yNzBX0f2QP8SU-rr9JSB5jJlY9rL8S3RpdTcQE-bDSAWkSoExnL1325eJbKuHL1IdV/pub) |  |
| 4 | I think I got into some bad trash. I don’t think I can come back from this one. | Kugrash (Brian Murphy) | Transcript | [The Unsleeping City “Times Squaremageddon Pt. 2”](https://docs.google.com/document/d/e/2PACX-1vQqv3877Z80jtIVvZ4A60QXBD30qd2rLHRLt0U81w1aqawlXtMD9xMDQb3e0-ZElioJsC0icbsCPVIf/pub) | Wording corrected. |
| 5 | I found out, if you microwave cheese on a plate you can peel it off and then it’s like a crispy cracker. | Pete Conlan (Ally Beardsley) | Transcript | [The Unsleeping City “Start Spreading the News”](https://docs.google.com/document/d/e/2PACX-1vStHBl5AvoF6khAfkbltamX5fhBWLYoiw0hhguKaMQ7cjqXxsHb6NLnOE4MGw91rHB2cWJvJw_ycl3A/pub) | Replaced: no match for the old line. Pete stumbles over “crispy”; tidied. |

### A Crown of Candy

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Where is your Bulb now? | Lapin Cadbury (Zac Oyama) | Transcript | [A Crown of Candy “The Grand Tournament”](https://docs.google.com/document/d/e/2PACX-1vSrtL_l-2ZFNw-rwEkK-qsWlsopaZHsQPnAndx20Xeds-3FgWogpm4AFsPjwMsYqFef7c9WcJsdNn3t/pub) |  |
| 2 | I’m a war guy now. | Liam Wilhelmina (Ally Beardsley) | Transcript | [A Crown of Candy “At the Mountains of Sweetness”](https://docs.google.com/document/d/e/2PACX-1vTLb-7KMl2qRX4Q3w4U5WGyZry-QcDucFI-jjKripyjPWjZ8PyW57zqgqWxDdWkGwZeKuJj3RDWgU5k/pub) | Wording corrected. |
| 3 | In sweetness, there is strength. | House Rocks & Candia (Amethar / Caramelinda) | Transcript | [A Crown of Candy “For Candia! (Part 2)”](https://docs.google.com/document/d/e/2PACX-1vQpfZwJoBl3xhak74fbCsWawsLjHjFU-U3K0vbodMvDqbHnGllSdqnP0gf_vaQJtXNpA9x58TokkpxP/pub) |  |
| 4 | I would hit you so hard, if I didn’t think it would kill you. | Amethar Rocks (Lou Wilson) | Transcript | [A Crown of Candy “Keep Sharp”](https://docs.google.com/document/d/e/2PACX-1vQM4WxyUg0mCsoSdXDNHcOsylwVlrOThP7fS-PEspvA9kxbBtZT6FXiigTD9mjtqWoQ36NHaY4-_bsB/pub) | Replaced: no match for the old line. |
| 5 | You’re ready to get slammed down, big style! | Liam Wilhelmina (Ally Beardsley) | Transcript | [A Crown of Candy “Safe Harbor”](https://docs.google.com/document/d/e/2PACX-1vQI5Cg6t65A5EUDfZ9jYqMRrIcAcebCh-Mwwl3THhU4oRk4IJ2ChkktrTj5Amtp6JS0cbz6bXDpJG6-/pub) | Wording corrected. |

### A Starstruck Odyssey

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | We’re gonna get the 500 back. The ball is rolling up. Never forget that. | Gunthrie “Gunnie” Miggles-Rashbax (Lou Wilson) | Transcript | [A Starstruck Odyssey “Every Day is Our Wurst Day”](https://docs.google.com/document/d/e/2PACX-1vSXZ6yI17WzgWw4gQqwsIzPxHBVzfLQNJPOtu2JcAA5kUBep16Ja-YZA4d21aKu36BwTixcnnR5qAhU/pub) | Wording corrected. Answer was Big Barry Syx (Brian Murphy). |
| 2 | I’m absolutely loaded with a maxed out 401k. I think I’ll stick with what I’m doing, but it’s so great to talk to you. | Margaret Encino (Ally Beardsley) | Transcript | [A Starstruck Odyssey “Welcome to the Spacin' Life, Buddy”](https://docs.google.com/document/d/e/2PACX-1vR4EW6fyhFzVCLDBGy1V4KwdSQhgPKDBlAgpG1uyThpIgmNHf07hz1jZJZqiYeEtghFWozTb6hEHoHp/pub) | Replaced: the old line is real, but Skip says it (Ep. 14), not Margaret. |
| 3 | If you give me a bag of drugs, you’ll never see me again. | Plug (Brennan Lee Mulligan) | Transcript | [A Starstruck Odyssey “Wallops at Swallop's”](https://docs.google.com/document/d/e/2PACX-1vQiGk2KAQ1TLUUXK8Mp2O_ca2ggbfesRjEzY1nZ2dWKqj80f5qOhhOCFmUBvi6I_8A_Tm7gHLf_prvP/pub) | Wording corrected. |
| 4 | Right on. | Skip / Norman Takamori (Zac Oyama) | Transcript | [A Starstruck Odyssey “Dying Tomorrow, It's a Pleasure”](https://docs.google.com/document/d/e/2PACX-1vQwJB6fVrv4GntDxzOrWfL1jQC7PgKU41HieCrZFnLUJgSNM3ocRnilUjnHAbpAVUjL6KwWGu9uBEwx/pub) | The captain is Skip. |
| 5 | I got my proldier’s licence right here. | Skip / Norman Takamori (Zac Oyama) | Transcript | [A Starstruck Odyssey “Dying Tomorrow, It's a Pleasure”](https://docs.google.com/document/d/e/2PACX-1vQwJB6fVrv4GntDxzOrWfL1jQC7PgKU41HieCrZFnLUJgSNM3ocRnilUjnHAbpAVUjL6KwWGu9uBEwx/pub) | Wording corrected. Answer was Gunthrie “Gunnie” Miggles-Rashbax (Lou Wilson). |

### Neverafter

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Sometimes it feels like in my social interactions I set up hurdles that other people aren’t willing to jump. | Ylfa Snorgelsson (Emily Axford) | Transcript | [Neverafter “The Last Wish”](https://docs.google.com/document/d/e/2PACX-1vTJiiuXD8rEPv4FWj2NbO4sGuCko19WsCoa_kQ8iY9mFrf1gCWCwfA9mZXYK71LJanv64Pg7BMsL9pR/pub) |  |
| 2 | I want to watch the caterpillar chase the butterfly. | Lou Wilson (Pinocchio) | Transcript | [Neverafter “Origins”](https://docs.google.com/document/d/e/2PACX-1vS8Ao7qGjHS5MGobQHBJBIIKIk3j3Kupi0DPgzGiYcbEQ1zAL1mg94zbIqVvBs56jG4XjYypK1qHBA8/pub) | Wording corrected. Answer was Brennan Lee Mulligan (DM). |
| 3 | The real friends, the ones that make miracles happen, the ones greater than any treasure you could find on any adventure, they see the wolf in you and love it too. | Ylfa’s grandmother (Brennan Lee Mulligan) | Transcript | [Neverafter “Once Upon a Time”](https://docs.google.com/document/d/e/2PACX-1vQyTh05uBqU_hvIxPjD8uJTsB7vU0uanHU0-vy-T1u-GwTD4DOfv6uvKL4DcH5XSfvLnJ9u8JUfBXoU/pub) | Wording corrected. Answer was Mother Timothy Goose (Ally Beardsley). |
| 4 | I’m the Prince of Shoeberg, motherfucker! | Pinocchio (Lou Wilson) | Transcript | [Neverafter “The Times of Shadow”](https://docs.google.com/document/d/e/2PACX-1vRBjCpLRpRvdjjURR9c7URt36ug52q_AV-KUurB4hTih20z2ZRvRCrcUubLagObTQIxDysLArlmqHHW/pub) | Wording corrected. Answer was Gerard of Greenleigh (Brian Murphy). |
| 5 | Live your life without apology, little girl. It is never wrong to tell the truth about what you are. | La Bête (Brennan Lee Mulligan) | Transcript | [Neverafter “Leap of Faith”](https://docs.google.com/document/d/e/2PACX-1vTVsZa2WH1PgOO1qArU-FW3yFGfL4WBbBCbJJkjvs2qOXDTC0fFraBzczzY0RscSiVu4j_D0v8nw_Pd/pub) | Wording corrected. Answer was Rosamund du Prix (Siobhan Thompson). |

### Cloudward, Ho!

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Whatever moment you wake up, that’s the time to fight for the future. | Comfrey MacLeod (Brennan Lee Mulligan) | Transcript | [Cloudward, Ho! “Revelations in the Ruins”](https://docs.google.com/document/d/e/2PACX-1vRRzZ3t6_xSwxqyPF13xWd03PPZ3iHFO_Loqdu5U__NwNOvi0ovI-tMQ8WH9jNPWwFcFZiDCdDkxmIy/pub) | Answer was Montgomery LaMontgommery (Lou Wilson). |
| 2 | Off with you, then! | Maxwell Gotch (Brian Murphy) | Transcript | [Cloudward, Ho! “The Path out of Gath”](https://docs.google.com/document/d/e/2PACX-1vQkrnX3GxLIVLG6-fYi4eKLXZSU9U4nra2RkdHOZEkADpwiOmZScbo-uc9NE8WpiuY0cbqr-W5j99Jd/pub) |  |
| 3 | You’re supposed to tell us if you’re cursed. | Marya Junková (Emily Axford) | Transcript | [Cloudward, Ho! “Secrets at the South Pole Station”](https://docs.google.com/document/d/e/2PACX-1vTPoMz8Ime_R3dKU86oChe6nVN0WvpQB0wvdmPpQ6KRJVC58E30AfWTasgDPUyX-1ZLfNVJfzTKSdLk/pub) | Replaced: the old item described Wealwell; it was not a quote. Answer was Wealwell Gotch (Brennan Lee Mulligan). |
| 4 | “How did you get those?” — “I found ’em on the ground.” | Wealwell Gotch (Brennan Lee Mulligan) | Transcript | [Cloudward, Ho! “Mounting Mysteries at Mount Charuk”](https://docs.google.com/document/d/e/2PACX-1vSlM84_H-YzkCZrYq_vdh7W5EL92WRr07w_9DFZviPNjlrMrNdqmHzDZxGYNdWIl5o0KAY6jQr-3xcN/pub) | Wording corrected. Answer was Olethra MacLeod (Ally Beardsley). |
| 5 | Hey, I don’t kiss and tell, baby. | Daisuke Bucklesby (Zac Oyama) | Transcript | [Cloudward, Ho! “On High We Go”](https://docs.google.com/document/d/e/2PACX-1vTLJuZKpNH3dxLrUv1nOpo7R3oNGM7AEflpgqNDVjn0usT460FTVEJTDPjdpyi55883bQ5OCidko5qL/pub) | Wording corrected. |

### City Council of Darkness

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Look, Koschei: This is Purpee… When you step in shit in Purpee, you’re gonna drag that shit all the way to your goddamn grave. I’m the motherfucking Prince of Purpee! | Zaeth (Zac Oyama) | Text | [City Council characters](https://tvtropes.org/pmwiki/pmwiki.php/Characters/Dimension20CityCouncilOfDarkness) | The title claim and the “step in shit” line are both there. Small wording differences are possible. |
| 2 | Bring a fucking cobbler, idiots. | Zaeth (Zac Oyama) | Text | [City Council characters](https://tvtropes.org/pmwiki/pmwiki.php/Characters/Dimension20CityCouncilOfDarkness) | Wording corrected. Dropped an unsourced “Elysium” opening. |
| 3 | You have despoiled the Earth. You have destroyed something beautiful. Nuh uh. No way. Not on my watch. | Bigfoot (Brennan Lee Mulligan) | Text | [Bigfoot](https://dimension20.fandom.com/wiki/Bigfoot) | Replaced: no source for the old line. Answer was Vesper (Emily Axford). I read this wiki page directly. It gives no episode or time. |
| 4 | He’s being so rude to Beth. He’s being mean to Beth! He’s a bad husband! | Mitch (Brian Murphy) | Text | [Mitch quotes](https://dimension20.fandom.com/wiki/Mitch_Frederick/Quotes) | Wording corrected. Ep. 2 at 44:19. I read this wiki page directly. |
| 5 | It’s good that I’m hungry ’cause I’m trying to eat a missile! | Vesper (Emily Axford) | Text | [Vesper quotes](https://dimension20.fandom.com/wiki/Vesper_Childers/Quotes) | Replaced: the old answer was an episode, not a speaker. Answer was City Council of Darkness Finale (E14). Ep. 1 at 1:20:00. I read this wiki page directly. |

### Toylight

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | “That depends on a number of factors.” — “A lot of you will die.” — “Yeah, I’m going to be honest. You’re going to all have to fight.” | The Intrepid Heroes briefing the nursery toys | Captions | [Ep. 1 at 49:52](https://www.youtube.com/watch?v=aRwqsFWEO6c&t=2992) | Wording corrected. Corrected to the captions. Several players share the line. |
| 2 | No, she won’t. If I see she’s about to die, I’ll kill myself. | Tom the nursery healer (Brennan Lee Mulligan) | Captions | [Ep. 1 at 50:09](https://www.youtube.com/watch?v=aRwqsFWEO6c&t=3009) | Wording corrected. |
| 3 | Well, we drew lots to see who would work where. But truth be told, we don’t know any medicine. You know what we do know how to do is roll. | A nursery infirmary medic (Brennan Lee Mulligan) | Captions | [Ep. 1 at 50:27](https://www.youtube.com/watch?v=aRwqsFWEO6c&t=3027) | Wording corrected. A player’s line had been merged into the toy’s. |
| 4 | We’re all going to be all right until Miss Adelaide gets back, aren’t we? | The nervous nursery toys (Brennan Lee Mulligan) | Captions | [Ep. 1 at 49:46](https://www.youtube.com/watch?v=aRwqsFWEO6c&t=2986) |  |
| 5 | We’ll go talk to Blue Henry instead of asking everybody else. Thank you so much. | Ol’ Clyde Horsey (Brian Murphy) | Captions | [Ep. 1 at 49:40](https://www.youtube.com/watch?v=aRwqsFWEO6c&t=2980) | Answer was The Toylight Party (Episode 1). Captions credit Murph. |

### Escape from the Bloodkeep

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | There goes the dumbest orc in the world. | Sokhbarr (Mike Trapp) | Transcript | [Escape from the Bloodkeep “Welcome to the Dark Side”](https://docs.google.com/document/d/e/2PACX-1vQz4x7LX6alBgon3p1DW474WDwAnTc8oDrpQY2HS4J8wolIt33U-CWYklridIWBDtooZdBxG2fLGC1W/pub) |  |
| 2 | Tiny one, your friend is safe for now. But we’ll hunt him down to the ends of this planet, and you will fall here today… | Leiland (Matthew Mercer) | Transcript | [Escape from the Bloodkeep “Volcano of Violence”](https://docs.google.com/document/d/e/2PACX-1vTPaush4FGXNXPzsvLtYOHoQtuv_FWjUK76wpbvjrfrvxY6txf-KW-nuFlf2-A35MsGxfGGx5LglHGs/pub) | Wording corrected. |
| 3 | You sided with a guy called the Lord of Shadows! — “Yes!” — “Yaaaay!” — “STOP APPLAUDING!” | Tavian confronting Markus (Brennan & Ify) | Transcript | [Escape from the Bloodkeep “Airship Ambush”](https://docs.google.com/document/d/e/2PACX-1vSdx41LB7AdniXr7q8lEWJjcaHhzurnEFJwbTAX37brAXtlQuVVFzHC2E0AsEy8Q7zCi1gNn9dHiB4r/pub) |  |
| 4 | “Do I happen to see a parachuting halfling?” — “One last chance at vengeance!” | Leiland & Maggie (Matt Mercer & Rekha Shankar) | Transcript | [Escape from the Bloodkeep “Bloodlines and Lifelines”](https://docs.google.com/document/d/e/2PACX-1vTMH05_GHSppPOCresceAkiT1y5iAaGxOSVtxqaoq8Govy2-QGExh1kYVGJOslLbXoSox1zIIBTcQjd/pub) | Wording corrected. |
| 5 | Shit, okay, well. Looks like I made the right move. | The bribed eagle (Brennan Lee Mulligan) | Transcript | [Escape from the Bloodkeep “Volcano of Violence”](https://docs.google.com/document/d/e/2PACX-1vTPaush4FGXNXPzsvLtYOHoQtuv_FWjUK76wpbvjrfrvxY6txf-KW-nuFlf2-A35MsGxfGGx5LglHGs/pub) | Wording corrected. |

### Tiny Heist

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | There is unrest in the house. I do not trust what is happening there. | Car-Go Jones (Travis McElroy) | Transcript | [Tiny Heist “Big Little Crimes”](https://docs.google.com/document/d/e/2PACX-1vSluVSa79YKIHYtGA9_2TNPJqCu3K-AnMkVSiLghGTqcY9axWLSKJE2kLgHG0AmmzzUhKTxlMX5tPf3/pub) |  |
| 2 | I need no love from that bitch, Dylan. | Rick Diggins Prime (Justin McElroy) | Transcript | [Tiny Heist “Big Little Crimes”](https://docs.google.com/document/d/e/2PACX-1vSluVSa79YKIHYtGA9_2TNPJqCu3K-AnMkVSiLghGTqcY9axWLSKJE2kLgHG0AmmzzUhKTxlMX5tPf3/pub) | Wording corrected. |
| 3 | A peanut on a tray. A peanut! Son of a bitch! | Travis McElroy (Car-Go Jones) | Transcript | [Tiny Heist “Breaking and Entering”](https://docs.google.com/document/d/e/2PACX-1vSiF5Rh1q0N4NTO__rwv_-d7Rh6s5IiulDVGRnRvQzAB5DIKGOGZ7haZC0RZCSU4AOEK2kC-TK0ZyoB/pub) | Wording corrected. Said by Travis as himself. |
| 4 | I love that Rick Diggins Prime is a bald, French lunatic! Incredible. | Brennan Lee Mulligan (DM) | Transcript | [Tiny Heist “Big Little Crimes”](https://docs.google.com/document/d/e/2PACX-1vSluVSa79YKIHYtGA9_2TNPJqCu3K-AnMkVSiLghGTqcY9axWLSKJE2kLgHG0AmmzzUhKTxlMX5tPf3/pub) | Wording corrected. |
| 5 | That seems a little bit extreme. Friend, have you considered some other alternatives to murder? | Rick Diggins (Justin McElroy) | Transcript | [Tiny Heist “Big Little Crimes”](https://docs.google.com/document/d/e/2PACX-1vSluVSa79YKIHYtGA9_2TNPJqCu3K-AnMkVSiLghGTqcY9axWLSKJE2kLgHG0AmmzzUhKTxlMX5tPf3/pub) | Replaced: no match for the old line. |

### Pirates of Leviathan

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | I cry all the time. | Cheese Stormcrank (Carlos Luna) | Transcript | [Pirates of Leviathan “I'm Worth This”](https://docs.google.com/document/d/e/2PACX-1vQj2N2N1x6F9qL77oBdFAMGr-IW9qqm4zQROjF6yWwNIpAi9JWtv1nLP8MxIcgw9-4TpL8i6YVDoVc2/pub) |  |
| 2 | I hope this doesn’t awaken anything in me. | Cheese Stormcrank (Carlos Luna) | Transcript | [Pirates of Leviathan “I'm Worth This”](https://docs.google.com/document/d/e/2PACX-1vQj2N2N1x6F9qL77oBdFAMGr-IW9qqm4zQROjF6yWwNIpAi9JWtv1nLP8MxIcgw9-4TpL8i6YVDoVc2/pub) |  |
| 3 | I’ve been working on Sparkle Darts, check it out! | Cheese Stormcrank (Carlos Luna) | Transcript | [Pirates of Leviathan “A Heaping Helping of Trouble”](https://docs.google.com/document/d/e/2PACX-1vRbrCAqR4hUFDMR9qGJ85w53uBzZuOJzMlqwerRBt7Ag19vVv30npDR_sWVGwovHQ-QhR4aBwztZ3fa/pub) | Wording corrected. |
| 4 | Better safe than sol-rry. Am I right? | Sunny Biscotto (Marisha Ray) | Transcript | [Pirates of Leviathan “A Heaping Helping of Trouble”](https://docs.google.com/document/d/e/2PACX-1vRbrCAqR4hUFDMR9qGJ85w53uBzZuOJzMlqwerRBt7Ag19vVv30npDR_sWVGwovHQ-QhR4aBwztZ3fa/pub) | Replaced: the old line only matches an episode title. Answer was Brennan Lee Mulligan (DM / Leviathan lore). |
| 5 | You do know that the saying, “drink like a fish” was not instructional, right? | Marcid the Typhoon (B. Dave Walters) | Transcript | [Pirates of Leviathan “I'm Worth This”](https://docs.google.com/document/d/e/2PACX-1vQj2N2N1x6F9qL77oBdFAMGr-IW9qqm4zQROjF6yWwNIpAi9JWtv1nLP8MxIcgw9-4TpL8i6YVDoVc2/pub) | Replaced: no match for the old line. Answer was Brennan Lee Mulligan (DM). |

### Mice & Murder

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Ass, ass — two donkeys. | Daisy D’umpstaire (Rekha Shankar) | Transcript | [Mice & Murder “The Belly of the Beast”](https://docs.google.com/document/d/e/2PACX-1vTV8dzqlMFqSVMpZUmT_oSts5EzHV0XuSLHHM44H2mhwkHOPl1mONOuuN9A31FDfHaU1LDWvi8Neebc/pub) |  |
| 2 | Both equally lucid, cogent, and prescient observations. | Brennan Lee Mulligan (DM) | Transcript | [Mice & Murder “The Belly of the Beast”](https://docs.google.com/document/d/e/2PACX-1vTV8dzqlMFqSVMpZUmT_oSts5EzHV0XuSLHHM44H2mhwkHOPl1mONOuuN9A31FDfHaU1LDWvi8Neebc/pub) |  |
| 3 | We are free from the police, free from the bad guys, and this little piggy’s going wee, wee, wee, wee, wee, wee all the way home. | Buckster $ Boyd (Sam Reich) | Transcript | [Mice & Murder “The Belly of the Beast”](https://docs.google.com/document/d/e/2PACX-1vTV8dzqlMFqSVMpZUmT_oSts5EzHV0XuSLHHM44H2mhwkHOPl1mONOuuN9A31FDfHaU1LDWvi8Neebc/pub) | Wording corrected. |
| 4 | I’m a very modern-spirited, progressive woman and I’m also six foot eight, so let’s just break their fucking skulls. | Constance Brockhollow (Brennan Lee Mulligan) | Transcript | [Mice & Murder “Unfinished Business”](https://docs.google.com/document/d/e/2PACX-1vQVdasndUyOrypSijvXPrV2XM5qYQSAo85lt_w8zr3dYJrqafguI_vEnN4wRSPZ8dy916nhitcmhHiB/pub) | Wording corrected. Answer was Mice & Murder Finale Energy (Katie / Gangie). |
| 5 | I think I can cushion his fall in a defenestration of Prague. I’m going to take a shit out of the window for him to land in softly. | Daisy D’umpstaire (Rekha Shankar) | Transcript | [Mice & Murder “Unfinished Business”](https://docs.google.com/document/d/e/2PACX-1vQVdasndUyOrypSijvXPrV2XM5qYQSAo85lt_w8zr3dYJrqafguI_vEnN4wRSPZ8dy916nhitcmhHiB/pub) | Wording corrected. |

### Misfits and Magic

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Not in this house! Eat trash, beat trash, go, goats! | Dream / K (Erika Ishii) | Transcript | [Misfits and Magic “Family On Six”](https://docs.google.com/document/d/e/2PACX-1vTnJIaHEw7caWa27NePNe_93DN62qAUyQYij2IORvOC8IGZH568LQ5ti5QM5xOKkM6vgEtV-l7m-zLc/pub) | Wording corrected. Answer was Whitney Jammer (Lou Wilson). |
| 2 | If you’re not gonna concede, what do you want me to tell your family? | Evan Kelmp (Brennan Lee Mulligan) | Transcript | [Misfits and Magic “We're the Heroes”](https://docs.google.com/document/d/e/2PACX-1vRmZiOt5Fa5KLQCE4oGyuf63m3xeKIfrAo0TwnBXykcNk0W3kkFiUxfxOCs-KEr1Z1PkvnJUmAKj4CG/pub) |  |
| 3 | GOAT HOUSE ON THREE, FAMILY ON SIX! | Whitney Jammer (Lou Wilson) | Transcript | [Misfits and Magic “Family On Six”](https://docs.google.com/document/d/e/2PACX-1vTnJIaHEw7caWa27NePNe_93DN62qAUyQYij2IORvOC8IGZH568LQ5ti5QM5xOKkM6vgEtV-l7m-zLc/pub) |  |
| 4 | Okay, but he’s a minor, so that contract is invalid. | Sam Black (Danielle Radford) | Transcript | [Misfits and Magic “Family On Six”](https://docs.google.com/document/d/e/2PACX-1vTnJIaHEw7caWa27NePNe_93DN62qAUyQYij2IORvOC8IGZH568LQ5ti5QM5xOKkM6vgEtV-l7m-zLc/pub) | Wording corrected. |
| 5 | No, you don’t get to talk out of character! If you’re talking out of character, you have to admit that you’re Carlos Luna, okay? | Brennan Lee Mulligan (Evan Kelmp) | Transcript | [Misfits and Magic S2 “The Man We've Been Waiting For”](https://docs.google.com/document/d/e/2PACX-1vTAm2_xgHCU8Oka2_asxecCvE14Zlnykf8rLumSO4hgm4HUeLLDqsdN5sfSPOFkuWpy_bq4vb5WQby1/pub) | Wording corrected. |

### The Seven

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | My dad doesn’t have any issues! | Ostentatia Wallace (Izzy Roland) | Transcript | [The Seven “Belles of the Baronies”](https://docs.google.com/document/d/e/2PACX-1vR1c1o4M_daK7tsm4ZYU6q1kXxNGp2OgonW6is6fsh_Y0xf4OLcyDgMxxJxxJ3nehJ5M_36uBipx5Pz/pub) |  |
| 2 | Hey, you guys, I made you friendship bracelets. | Penny Luckstone (Becca Scott) | Transcript | [The Seven “Party of Seven”](https://docs.google.com/document/d/e/2PACX-1vSnHJmHfHwHl_no56gXYM1VsdJF3Y749ppWc5Oeo9I98mQGhOqRc8lMRHbvoxHIGXQVET32ownk48jN/pub) | Replaced: no match for the old line. |
| 3 | Maybe for you, it’s not about stepping out of line or stepping into line. Maybe you’re supposed to be the one calling the line to attention. | Corsica Jones (Brennan Lee Mulligan) | Transcript | [The Seven “In or Out”](https://docs.google.com/document/d/e/2PACX-1vSJXZz67q4cUXIIIX-szl9bceHjX3uU6bh-EugG8R0KbNSsleNXIajl6xTKYVsyKGbGT0XglR2hOWtp/pub) |  |
| 4 | And another thing, I fucking love my horse. | Katja Cleaver (Rekha Shankar) | Transcript | [The Seven “And Another Thing”](https://docs.google.com/document/d/e/2PACX-1vTZn8JJYi2h99HsjWDFaLCS4274JcuMs_1WY9VAumULHfKA6hdUShmDka9hPONmMCGVlgnJYjmcjgGE/pub) | Replaced: no match for the old line. |
| 5 | Fuck dragons, let’s go! | Antiope Jones (Aabria Iyengar) | Transcript | [The Seven “Party of Seven”](https://docs.google.com/document/d/e/2PACX-1vSnHJmHfHwHl_no56gXYM1VsdJF3Y749ppWc5Oeo9I98mQGhOqRc8lMRHbvoxHIGXQVET32ownk48jN/pub) | Replaced: the old line is from Fantasy High, not The Seven. Answer was Brennan Lee Mulligan (DM). |

### Shriek Week

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | I just imagine myself one day being the first werewolf on Broadway. | Terry Talbo (Ify Nwadiwe) | Transcript | [Shriek Week “The Club Fair”](https://docs.google.com/document/d/e/2PACX-1vTq8bnNYyu1WYJfP7AUdg45sIEnh53HniOZ7cKQkcuETA5QutR7uSsmlKF1K27Uv8tGEygIPsGAQmSl/pub) | Replaced: no match for the old line. |
| 2 | Look. You don’t have to make up men who are just shoulders. You don’t have to do that. Not here. | Megan Mirror (Ally Beardsley) | Transcript | [Shriek Week “The Club Fair”](https://docs.google.com/document/d/e/2PACX-1vTq8bnNYyu1WYJfP7AUdg45sIEnh53HniOZ7cKQkcuETA5QutR7uSsmlKF1K27Uv8tGEygIPsGAQmSl/pub) | Replaced: the old item was a clue question. |
| 3 | Guys want me and girls want to be me. | Tuti IV (Lily Du) | Transcript | [Shriek Week “The Club Fair”](https://docs.google.com/document/d/e/2PACX-1vTq8bnNYyu1WYJfP7AUdg45sIEnh53HniOZ7cKQkcuETA5QutR7uSsmlKF1K27Uv8tGEygIPsGAQmSl/pub) | Replaced: no match for the old line. |
| 4 | What was dating like, back in 12,000 BC? I’m so curious. | Seven (Dani Fernandez) | Transcript | [Shriek Week “The Club Fair”](https://docs.google.com/document/d/e/2PACX-1vTq8bnNYyu1WYJfP7AUdg45sIEnh53HniOZ7cKQkcuETA5QutR7uSsmlKF1K27Uv8tGEygIPsGAQmSl/pub) | Replaced: the old item was a clue question. |
| 5 | If you’re convincing Mothman, that’s going to be a social roll. | Gabe Hicks (GM) | Transcript | [Shriek Week “The Club Fair”](https://docs.google.com/document/d/e/2PACX-1vTq8bnNYyu1WYJfP7AUdg45sIEnh53HniOZ7cKQkcuETA5QutR7uSsmlKF1K27Uv8tGEygIPsGAQmSl/pub) | Replaced: no match for the old line. |

### Coffin Run

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | I’ve heard of a CAT scan, but… | Squing (Zac Oyama) | Transcript | [Coffin Run “Waylaid by Werewolves”](https://docs.google.com/document/d/e/2PACX-1vRc0TpmeYaVqIrIb3yMOIF01jLLG1z7-WBDWU_ho3ipqd8TmaJ_ihI9C-G5zOKVsU3XJPf__E3W4Kb-/pub) |  |
| 2 | Hey, buddy. You’re doing good. No need to cry in the bathtub. | Wetzel (Carlos Luna) | Transcript | [Coffin Run “Down for the Count”](https://docs.google.com/document/d/e/2PACX-1vTP5idd8K-WW3-ky8R-aD9K3y4fGXrX3iG9nblXaeDJ7VYQkRPb7QJ76ac7SZQDpF4SKQwDvoK2tPDg/pub) |  |
| 3 | Welcome to the streets, fool! | Wetzel (Carlos Luna) | Transcript | [Coffin Run “Drac's Moved-In Castle”](https://docs.google.com/document/d/e/2PACX-1vTejj867cU3cMm9L-nx1BDIeJPwNbsM3P84sPCB4vbY9WyKVsKCzvN5xP2dBksYSfET-uWOqq5y9G3A/pub) |  |
| 4 | “A run to the coffin.” — “A fucking coffin run!” | Drago & Wetzel (Jasmine Bhullar & Carlos Luna) | Transcript | [Coffin Run “Feed the Beast”](https://docs.google.com/document/d/e/2PACX-1vR-eH6SQbQLMjLg-8DpW28vnpk4BV5Jt9nRWvuvCt2-tzbFgZJbyQWCtKj9ArJezrt-OBWLG7rlgzqh/pub) | Wording corrected. Answer was The Fang Gang. |
| 5 | I gotta be honest. I’m gonna eat that kid if we leave. Is that bad? | Squing (Zac Oyama) | Transcript | [Coffin Run “Let's Kill Everybody”](https://docs.google.com/document/d/e/2PACX-1vQY8JzSVJjbaz5UDGzrGUR2nBDwz17sKfxmyzi62dGorMCKSmQc593fVQ2hBZOzgb0mt4a-2l8cbLFd/pub) | Replaced: no match for the old line. |

### A Court of Fey & Flowers

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | COUSIN!! | Lord Squak Airavis & Lady Chirp Featherfowl (Lou & Emily) | Transcript | [A Court of Fey & Flowers “A Bloom to Remember”](https://docs.google.com/document/d/e/2PACX-1vRAJhxg_5YumSJtQ4BuS4zh0nhclkv5-KfFgrmwtFSwDPD3ecow9b_ScLhOYEqJPdJVDXz5hMoHHlkP/pub) |  |
| 2 | To new friendships, and getting better at a double-bladed scimitar over time! | Prince Andhera (Omar Najam) | Transcript | [A Court of Fey & Flowers “A Bloom to Remember”](https://docs.google.com/document/d/e/2PACX-1vRAJhxg_5YumSJtQ4BuS4zh0nhclkv5-KfFgrmwtFSwDPD3ecow9b_ScLhOYEqJPdJVDXz5hMoHHlkP/pub) |  |
| 3 | There is one injury of yours that must be amended. You said that you felt alone. Never here. Not while I draw breath. | Captain K.P. Hob (Brennan Lee Mulligan) | Transcript | [A Court of Fey & Flowers “You Will Never Know a Lonely Day Again”](https://docs.google.com/document/d/e/2PACX-1vQPJiYEwsyaK62jgQj19MqaUW7ZvgTQx9yKGdlRk0h3UxKmO1vGMLwUaZdy1hi8b1jHnM6tGSuAHFPK/pub) | Said in two parts, with a pause between them. |
| 4 | The screams come from when I now fight! Or… make love… | Prince Andhera (Omar Najam) | Transcript | [A Court of Fey & Flowers “A Bloom to Remember”](https://docs.google.com/document/d/e/2PACX-1vRAJhxg_5YumSJtQ4BuS4zh0nhclkv5-KfFgrmwtFSwDPD3ecow9b_ScLhOYEqJPdJVDXz5hMoHHlkP/pub) |  |
| 5 | Have you read “The Green Hunter”? Everyone is talking about it. | Lords of the Wing (Lou Wilson & Emily Axford) | Transcript | [A Court of Fey & Flowers “Of One Mind”](https://docs.google.com/document/d/e/2PACX-1vSwfNRvixKewgBWYifw1qF-WehJM167cyBHbvry4vU1VAEMkn4ug0ZDrc3rEp-0k3E9fi7fEOpirnQu/pub) | Wording corrected. Squak says this; Chirp asks the same in Ep. 7. |

### The Ravening War

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | You’re telling me that guy thinks sex isn’t that great? | Delissandro Katzon (Lou Wilson) | Transcript | [The Ravening War “Bloody Harvest”](https://docs.google.com/document/d/e/2PACX-1vTk6e-U9gDOZxfdRZM60b0tRLr6xZpVP4ykqUI4C8qYCvqmjlNYoum6RChJr8eUI9VXMVtiy_btBtnz/pub) | Replaced: the old line is real, but the table shouts it, not Delissandro. |
| 2 | Hey, it’s slippery on that pretzel. Just a thought. I did this on purpose, but I just want you to be careful. | Karna Solara (Aabria Iyengar) | Transcript | [The Ravening War “The Seventh Kingdom”](https://docs.google.com/document/d/e/2PACX-1vTD29uEvMqqdzhbVMRdbBzr-nwCBCfwIaBZWI536g5M7ER27igEHHgdyR8ca-JR0FSGqmjK5_I1GyRz/pub) | Replaced: no match for the old line. Answer was The Ravening War Table (Episode 1). |
| 3 | I love little cream puff blueberries. Look, so the four of you are important and I’m some guy. | Bishop Raphaniel Charlock (Brennan Lee Mulligan) | Transcript | [The Ravening War “The Seeds of Conflict”](https://docs.google.com/document/d/e/2PACX-1vQYYPHRdjs51oHeJUVveM3bFDzQL8iy0lIE4z7XMUNmo6rcb-qMEKSIclteHgti8L8uLfjJ8W7oph2j/pub) | Replaced: no match for the old line. |
| 4 | Mouthfeel’s important. I mean, we’re in Calorum, it makes sense. | Matthew Mercer (Guest DM) | Transcript | [The Ravening War “The Seeds of Conflict”](https://docs.google.com/document/d/e/2PACX-1vQYYPHRdjs51oHeJUVveM3bFDzQL8iy0lIE4z7XMUNmo6rcb-qMEKSIclteHgti8L8uLfjJ8W7oph2j/pub) | Replaced: no match for the old line. |
| 5 | It’s time you were eaten. It’s time something was done by the Bulb. I can’t think of anything cool to say. | Lady Amangeaux Epicée du Peche (Anjali Bhimani) | Transcript | [The Ravening War “The Seventh Kingdom”](https://docs.google.com/document/d/e/2PACX-1vTD29uEvMqqdzhbVMRdbBzr-nwCBCfwIaBZWI536g5M7ER27igEHHgdyR8ca-JR0FSGqmjK5_I1GyRz/pub) | Replaced: no match for the old line. |

### Dungeons and Drag Queens

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | I wanna disguise myself as the water. | Jujubee (Twyla) | Transcript | [Dungeons and Drag Queens “Welcome to the Underworld”](https://docs.google.com/document/d/e/2PACX-1vTZAoK5rrawtJAzXDOIEZcpOIjWQBJHDeAw80ptge7ZiiN4u6IlZBNoonX0Wuv5sJWRz7v7VVFxHa4b/pub) | Replaced: no match for the old line. |
| 2 | My character’s not elvish, but she is an Elvish impersonator sometimes. | Alaska Thunderfuck (Princess) | Transcript | [Dungeons and Drag Queens “Queens on a Quest”](https://docs.google.com/document/d/e/2PACX-1vRvF-9Y-8MB2ZseCt6oBxy5Vz93qs--LsHi-UPvrNLM1u8YrdSX38evNILEYIdm55WZGx7jQ-8o0nhU/pub) | Replaced: no match for the old line. |
| 3 | If we lose, it’s because y’all cursed these motherfuckin’ die. | Monét X Change (Troyánn) | Transcript | [Dungeons and Drag Queens “In the Heart of Death”](https://docs.google.com/document/d/e/2PACX-1vQ3dCZQQcR8j4JAdMWNXr7fwhkweuVzf13L45KMyyIzSa41H4Npc_GvZ3slMXt3gsKMQq4YR7ni9V-0/pub) | Replaced: no match for the old line. Answer was The Questing Queens (Dungeons & Drag Queens). |
| 4 | I think that we should go to the tavern because I need one more kill to meet my quota for the month. | Troyánn (Monét X Change) | Transcript | [Dungeons and Drag Queens “Queens on a Quest”](https://docs.google.com/document/d/e/2PACX-1vRvF-9Y-8MB2ZseCt6oBxy5Vz93qs--LsHi-UPvrNLM1u8YrdSX38evNILEYIdm55WZGx7jQ-8o0nhU/pub) | Replaced: the old item was a clue question. |
| 5 | You were Mr. Bean three seconds ago. Now you’re Simone Biles, oh okay. | Bob the Drag Queen (Gertrude) | Transcript | [Dungeons and Drag Queens “In the Heart of Death”](https://docs.google.com/document/d/e/2PACX-1vQ3dCZQQcR8j4JAdMWNXr7fwhkweuVzf13L45KMyyIzSa41H4Npc_GvZ3slMXt3gsKMQq4YR7ni9V-0/pub) | Replaced: no match for the old line. |

### Mentopolis

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Did you know that more than half the bones in your body are in your hands and feet? | The Fix (Hank Green) | Transcript | [Mentopolis “The Scattered Mind”](https://docs.google.com/document/d/e/2PACX-1vT1afTeDht-9fj8v-br7gVu9ra4U7J1NDae33lTaCJP1QSX5AL-QOYKhkvk5vgr8gaBA4d3RI-_sUrh/pub) | Replaced: the old speech is Robert Moses in The Unsleeping City. |
| 2 | I think we all remember that case. The case of what did I come into this room for? | Hunch Curio (Mike Trapp) | Transcript | [Mentopolis “Grappling with Death”](https://docs.google.com/document/d/e/2PACX-1vQZ0-x3uPq8m53z5q4lp_FtCby_ddmPqGsN-GoHu34OSUJ66uubitBw3fvi5uHz0b4UIgHfuikT_2Jd/pub) | Replaced: no match for the old line. |
| 3 | You know, the tails on a swallowtail butterfly don’t serve any aerodynamic purpose. | The Fix (Hank Green) | Transcript | [Mentopolis “The Scattered Mind”](https://docs.google.com/document/d/e/2PACX-1vT1afTeDht-9fj8v-br7gVu9ra4U7J1NDae33lTaCJP1QSX5AL-QOYKhkvk5vgr8gaBA4d3RI-_sUrh/pub) | Replaced: no match for the old line. |
| 4 | When I’m fighting, the name’s Stacy Fakename. | Hunch Curio (Mike Trapp) | Transcript | [Mentopolis “Case Closed”](https://docs.google.com/document/d/e/2PACX-1vROYN8Fvt3f7_vFVZ4vl0QgarNuBhCpM3eHq3xVKNMUj2VFn1XuyJIwS_NRJGnV_FLzY6lf_qaZCBq4/pub) | Replaced: no match for the old line. Answer was Stacy Fakename (Brennan Lee Mulligan). |
| 5 | Sorry, that’s the loudest I’ve ever talked. | Conrad Schintz (Alex Song-Xia) | Transcript | [Mentopolis “F for Freezer”](https://docs.google.com/document/d/e/2PACX-1vRJqZNTm_eqGQibn5p41g2utxIh_6jYWVZMMOD_Q4H0HtOAULtBEqyBb-zjSwYdzTFH80OEVqQAigNW/pub) | Replaced: no match for the old line. |

### Burrow’s End

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | With me to tell this tale of the ties that bind and the light that blinds are my stupendous stoats. Say hi, stupendous stoats! | Aabria Iyengar (DM) | Transcript | [Burrow’s End “The Red Warren”](https://docs.google.com/document/d/e/2PACX-1vSi4cCz_9amHaDlNHmx453yd9bNtvL6Cfvl7JaI9MHoq4NlJOkrTxRE-C5V2w2iRVRgL7H_FNC2hxyN/pub) | Replaced: no match for the old line. |
| 2 | Hey girl, hey! | Viola (Rashawn Nadine Scott) | Transcript | [Burrow’s End “Human”](https://docs.google.com/document/d/e/2PACX-1vSPtFwLRPvsp-wpaRM9nTv3nz2yek9JRW-61Y0D72nrvYtGbvZQzjzRgL10Fco9rOd5VgHZBMXu_srD/pub) |  |
| 3 | Pick your one favorite organ and keep that ’cause we don’t have space for them all. | Tula (Brennan Lee Mulligan) | Transcript | [Burrow’s End “Bearing the Scars”](https://docs.google.com/document/d/e/2PACX-1vTwkfyL5E0XvVxSORnkxNfGITYFSP1XgFf0o8RLYgX5_9HSCOmZGnF6SEURVLVB-UEdONvZZ9lgysks/pub) | Replaced: no match for the old line. |
| 4 | Yes, when she was younger, your mother went around to quite a lot of burrows, if you know what I mean. | Ava (Erika Ishii) | Transcript | [Burrow’s End “A Second Sun”](https://docs.google.com/document/d/e/2PACX-1vSA9r5vrJWJdei4p1LPGE56JVVZijLfoWT_I2e52QPA0g3v3JCdeZu9LZ781dG2R50oq4MEw09Q8vKy/pub) | Replaced: no match for the old line. |
| 5 | I don’t know, it seems like there’s a new cult leader in town, and it’s probably me. | Lila (Izzy Roland) | Transcript | [Burrow’s End “A Second Sun”](https://docs.google.com/document/d/e/2PACX-1vSA9r5vrJWJdei4p1LPGE56JVVZijLfoWT_I2e52QPA0g3v3JCdeZu9LZ781dG2R50oq4MEw09Q8vKy/pub) | Replaced: no match for the old line. Answer was The Stoat Family discovering Last Bast. |

### Never Stop Blowing Up

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | You guys tell me if this is a terrible idea. What if I try to crush G13’s skull the perfect amount? | Liv Skyler / Kingskin (Alex Song-Xia) | Transcript | [Never Stop Blowing Up “Dang Dang Revolution”](https://docs.google.com/document/d/e/2PACX-1vTtflQ67z4Pddc88XbUbqokfA747fbxBdJNIIcBQhi6TaS62b-V1GN08mE-BT74qm2t5XoCMmV_gGqI/pub) | Replaced: no match for the old line. |
| 2 | “Wait a minute. Are you Jack Manhattan?” — “No.” — “Then I don’t know.” | Brennan Lee Mulligan & Izzy Roland | Transcript | [Never Stop Blowing Up “The Deluxe Royale”](https://docs.google.com/document/d/e/2PACX-1vTwnnb5coLTfajvg2xwWIFX8--Qb5nAJ-wTmBbUNfDaOP8LawALQ0pIiZasoLUlMgO9Pb4tr8o_Xwqx/pub) | Wording corrected. Brennan voices the stranger; Izzy plays Paula. |
| 3 | How do we get back, you little fuck? I have a Hinge date on Thursday! | Jennifer Drips / Russell Feeld (Ally Beardsley) | Transcript | [Never Stop Blowing Up “Double Death Doggy Style”](https://docs.google.com/document/d/e/2PACX-1vQ606PbayLDi4vZvfLKYB9sCIQmilNjvALKcjMrPvtn4imx9EEO8Q0mkjkW11Xsrnlz0cah75zYUjo5/pub) | Replaced: the scene is real (Ep. 10), but the old wording is not. Answer was Greg Stocks / Dang (Jacob Wysocki). |
| 4 | Do people ever not believe that you’re a vampire? | Andy “Dang” Litefoot (Jacob Wysocki) | Transcript | [Never Stop Blowing Up “The Wings that Flap in the Night”](https://docs.google.com/document/d/1FXU7Sa7JejKetOn7qKhaAEtv6uLk-jyVpw3kBJ2qIVc/pub) | Replaced: no match for the old line. |
| 5 | During the prohibition, I made my own alcohol. | Usha Rao / G13 (Rekha Shankar) | Transcript | [Never Stop Blowing Up “Dang Dang Revolution”](https://docs.google.com/document/d/e/2PACX-1vTtflQ67z4Pddc88XbUbqokfA747fbxBdJNIIcBQhi6TaS62b-V1GN08mE-BT74qm2t5XoCMmV_gGqI/pub) | Replaced: no match for the old line. |

### Titan Takedown

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | Basically, you can do anything you want, but you can’t do everything you want. | Brennan Lee Mulligan (DM) | Transcript | [Titan Takedown “Party Animals”](https://docs.google.com/document/d/e/2PACX-1vTYOsmnSKE-4D1RuPk8JYbbYuNyxuJFCxVjPWSROevjsKzdSiOT08Z_g0kua0UYv8atluQZ3XmdtjVN/pub) | Wording corrected. |
| 2 | Classic male, talking himself in circles. | Tabatha (Chelsea Green) | Transcript | [Titan Takedown “A Bird in the Hand”](https://docs.google.com/document/d/e/2PACX-1vSnzWa3Hm4JZrprbOBFs4YxVYTwznf-Co0bGp3iUBZLH8BhcxQiZnN7BVvouc9fQG69Q6st5E07P_JW/pub) | Replaced: no match for the old line, but one transcript is missing. |
| 3 | Those two handsome kids painted my ugly face on their faces. | Adonis (Kofi Kingston) | Transcript | [Titan Takedown “A Bird in the Hand”](https://docs.google.com/document/d/e/2PACX-1vSnzWa3Hm4JZrprbOBFs4YxVYTwznf-Co0bGp3iUBZLH8BhcxQiZnN7BVvouc9fQG69Q6st5E07P_JW/pub) | Replaced: no match for the old line. One of the four transcripts is missing, so the old line is unlikely but not ruled out. |
| 4 | Someone behind this wall better be keeping track of this. Cat 20, baby! | Tabatha (Chelsea Green) | Transcript | [Titan Takedown “Hope and Heroism”](https://docs.google.com/document/d/e/2PACX-1vR-wm6U62jwOy1gSyu3kqC9Z8XG-YST0EoVrXKMKK687Ew0e5J-4fH_ar_nBRMLB7D8ZmfRS--JrrQY/pub) | Wording corrected. |
| 5 | I want to just dap Zeus up one time. That’s all I want to do. | Julius Mortem (Xavier Woods) | Transcript | [Titan Takedown “Party Animals”](https://docs.google.com/document/d/e/2PACX-1vTYOsmnSKE-4D1RuPk8JYbbYuNyxuJFCxVjPWSROevjsKzdSiOT08Z_g0kua0UYv8atluQZ3XmdtjVN/pub) | Replaced: no match for the old line. Answer was Murph & Ify (Commentary Booth). One of the four transcripts is missing, so the old line is unlikely but not ruled out. |

### Gladlands

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | I don’t know how to learn my way out of this and I don’t have anything else that I know how to do. | Aunt Freaky (Brennan Lee Mulligan) | Transcript | [Gladlands “A Hugi Minute”](https://docs.google.com/document/d/e/2PACX-1vQ6qji0SXeq1Fp3GjHFLjVH53xwRNtpTjSCIO_VUeoMt2wcwKrvxhOiPfCGJHqbP4Qz-KSZW8REZmQW/pub) | Answer was Hugi (Vic Michaelis). |
| 2 | ’Cause I had to let him do him and me do me. | Connor Kawasaki (Zac Oyama) | Transcript | [Gladlands “A Hugi Minute”](https://docs.google.com/document/d/e/2PACX-1vQ6qji0SXeq1Fp3GjHFLjVH53xwRNtpTjSCIO_VUeoMt2wcwKrvxhOiPfCGJHqbP4Qz-KSZW8REZmQW/pub) | Wording corrected. |
| 3 | I wasn’t always the Spinch. | Quinn Wedbush (Ally Beardsley) | Transcript | [Gladlands “A Hugi Minute”](https://docs.google.com/document/d/e/2PACX-1vQ6qji0SXeq1Fp3GjHFLjVH53xwRNtpTjSCIO_VUeoMt2wcwKrvxhOiPfCGJHqbP4Qz-KSZW8REZmQW/pub) | Wording corrected. From the preview of the last episode, at the end of Ep. 5. |
| 4 | Isn’t it funny we don’t keep gloves there? | Kokomo (Jacob Wysocki) | Transcript | [Gladlands “Welcome to the Wastes”](https://docs.google.com/document/d/e/2PACX-1vTcUFd0H7NAlHg-z1EU9Sal7guautRUB0LKEV2MHLTr_LTRsDsHM-POUu28Wjny3M5zG27ky-KIyXKO/pub) | Replaced: no match for the old line. |
| 5 | I’m sorry to ask, and it really feels like I’m piling on and I’m not trying to at all, but start to finish, eating your husband, how much time passed? | Connor Kawasaki (Zac Oyama) | Transcript | [Gladlands “Welcome to the Wastes”](https://docs.google.com/document/d/e/2PACX-1vTcUFd0H7NAlHg-z1EU9Sal7guautRUB0LKEV2MHLTr_LTRsDsHM-POUu28Wjny3M5zG27ky-KIyXKO/pub) | Replaced: no match for the old line. Answer was The Dusty Do-Gooders. |

### Dropout Universe

| # | Line | Answer | Status | Evidence | Notes |
|---|---|---|---|---|---|
| 1 | I’ve been here the whole time! | Sam Reich (Game Changer) | Text | [Game Changer](https://en.wikiquote.org/wiki/Game_Changer_(game_show)) | Sam’s catchphrase. |
| 2 | I don’t NEED to walk to the front, because I know what my point total is. It’s a big ol’ GOOSE EGG, gang! | Brennan Lee Mulligan (Game Changer: Yes or No) | Text | [Game Changer quotes](https://tvtropes.org/pmwiki/pmwiki.php/Quotes/GameChangerDropout) | Game Changer S2 Ep. 6. |
| 3 | Give me your teeth! | Zac Oyama (Game Changer: Noise Boys) | Text | [Noise Boys recap](https://tvtropes.org/pmwiki/pmwiki.php/Recap/GameChangerS4E3NoiseBoys) | The show was wrong: it is Game Changer S4 Ep. 3, not Make Some Noise. |
| 4 | “Extra aged.” — “Meaning?” — “Chicken.” | Brennan Lee Mulligan (Make Some Noise) | Text | [Make Some Noise on TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/Funny/MakeSomeNoiseDropout) | Wording corrected. Wording and episode (S1 Ep. 1) as reported by AGY, which found the official clip (https://www.youtube.com/watch?v=va51Oe34IPY) but not the exact time. |
| 5 | You have an awesome responsibility. You are the horizontal and the vertical. | Brennan Lee Mulligan (Dimension 20: On a Bus) | Captions | [On a Bus (Extended Cut), 4:46](https://www.youtube.com/watch?v=plGNmsegcJc&t=286s) | Replaced: the old line was not a quote. Checked by AGY, not by me. TV Tropes has the same line. |
