# Dimension 2027 (D2027)

An offline-ready Progressive Web App featuring **eight Dimension 20 & Dropout puzzle games** across **all 25 season worlds** — built with zero build tools and hosted on GitHub Pages.

Play online: **https://dzpypjfzh5-lgtm.github.io/D2027/**

## The Eight Games

Every game features all **25 categories** — covering every aired Dimension 20 campaign through late 2026 (grouped cleanly into **Intrepid Heroes**, **Side Quests**, and **Dropout & Bonus**, including *Game Changer*, *Make Some Noise*, *Time Quangle*, and *Dimension 20: On a Bus!*):

1. **Roll for Word** (*Wordle*) — **750 unique words** (30 per season across lengths 4–8), each with a Dimension 20 / Dropout lore note on reveal, letter hint bulb, streak & distribution stats, and emoji share.
2. **Party Bonds** (*Connections*) — **25 season boards** (100 groups, 400 tiles) with four D20-die lives, “One away!” alerts, colour-coded reveals, and shareable grids.
3. **The Mini** (*The Mini Crossword*) — **25 5×5 crosswords**, one named for each season.
4. **Strands of Fate** (*Strands*) — **25 6×8 letter tangles**, each with unique non-overlapping traces, an edge-to-edge golden **Spangram**, and 3-word bonus hint charging.
5. **Box of Doom** (*Letter Boxed*) — **25 12-letter season boxes**, each with a guaranteed two-word solution starring an iconic season word, full D20 bonus vocabulary, and 3-stage hints.
6. **The Dome** (*The Crossword*) — **25 11×11 full crosswords** packed with season deep cuts, cast gags, and British/Australian general fill.
7. **Um, Actually...** (*Dropout’s Um, Actually*) — **25 season decks × 5 handcrafted statements (125 lore challenges)** where you spot the sneaky factual error, buzz in, read the Host’s Note, and earn 1–3 stars.
8. **Quote the Dome** (*Who Said It?*) — **25 season decks × 5 iconic Dimension 20 & Dropout quotes (125 quotes)** where you guess who delivered the line, unlock scene context, and earn 1–3 stars.

## Features

- **Two Studio Themes**: Toggle right on the front page between **The Dome** (neon-purple & cyan tabletop studio) and **Dropout** (Sam Reich’s electric `#fee123` *Game Changer* stage), each with full **Light**, **Dark**, **Auto**, and **High Contrast** modes.
- **Interactive D20 Progress Hero**: Finishing at least one puzzle in each of the 8 games lights up its facet around the D20 in the title — light all 8 for a **NATURAL 20!**
- **Offline PWA**: Add to your phone or tablet home screen to play anywhere without internet. Progress saves locally under isolated `d20:` storage keys.
- **British & Australian Spelling**: General clues and answers use British/Australian spelling (`colour`, `yoghurt`, `centred`, `catalogue`), while official Dimension 20 and Dropout proper nouns stay true to canon.

## Running Locally & Testing

Everything is plain HTML, CSS, and JavaScript — no build step required:

```bash
python3 -m http.server 8000
```

Data validation & automated Playwright tests:

```bash
node tests/validate-data.js
python3 tests/play.py
python3 tests/regressions.py
```

## Licence & Attribution

- Fonts: *Oxanium*, *Zilla Slab*, and *Libre Franklin* (SIL Open Font License, see `fonts/`).
- Word list derived from SCOWL (`data/WORDLIST-COPYRIGHT.txt`).
- Fan-made tribute; not officially affiliated with Dropout or The New York Times.
