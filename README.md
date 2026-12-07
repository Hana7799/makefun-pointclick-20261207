# THE LAST LANTERN OF BRINEWICK

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Hana7799/makefun-pointclick-20261207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Hana7799/makefun-pointclick-20261207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The great lantern is out, the clocks stopped at 11:47, and the tide has forgotten the way home.**
You are Wren, the keeper's apprentice, in a complete point-and-click mystery that fits in one harbour night:
light the lantern, ring the tide bell, bring the sea back.

## The game in numbers

- **5 painted rooms** — harbour dock, keeper's cottage, Clock Square, tide cave, lantern room
- **62 hotspots**, every one with Look/Talk/Use answers; hold **Tab** to reveal them all
- **14 inventory items** with examine lines and one honest combination (magnet + rope)
- **3 NPCs who remember** — Bram the ferryman, Noor the oil-seller, Miso the cat; help them and their dialogue, gifts and prices change
- **7 story puzzles**, solved from clues, never by combining everything with everything:
  fish → cat → brass key → three lantern faults → rope mends a sign → magnet fishes a cog ·
  moonpetal feeds the gatekeeper crab → prism · oil, cog, prism, matches → flame → bell
- **Branching dialogue** — 5 topics each for Bram and Noor, named speakers, choices that open new lines and read NPC memory
- **Wren's journal** (J) that writes down every clue, a 9-tier **hint** ladder (H), a **map** (M)
- **18 keepsake shells** hidden for players who re-read a scene, plus **8 Keeper's Marks** (gull-friend, cat-negotiator, sign-mender, pigeon-patron, crab-diplomat, fault-fixer, lantern-lighter, tide-caller) tracked in the journal and on the ending card
- **1 optional puzzle** — crumbs from the breadbox feed the Clock Square pigeons, who sit on a seaglass charm every NPC reacts to
- **Synthesized audio** — harbour ambience, a music-box waltz, gulls, purrs, bells; no audio files
- Walking with depth scale, a sentence line that says what will happen, verb bar, autosave

## Evidence

| system | count | verified by |
|---|---|---|
| painted rooms | 5 | screenshots 1-4 (dock, square, cave, lantern) |
| hotspots | 62 | `playtest.mjs` asserts count + unique ids, drives 19 lore hotspots |
| items / combinations | 14 / 1 | full-chain playthrough in `playtest.mjs` |
| story puzzles | 7 + 1 optional | fish→cat→key, sign→magnet→cog, moonpetal→crab→prism, oil, light, bell; crumbs→pigeons→seaglass |
| NPC memory | 3 NPCs, 5+5 topics | dialogue topics driven headlessly, memory flags asserted |
| shells / Keeper's Marks | 18 / 8 | playthrough ends 8/8 marks, 23 journal clues |
| play-test | **32 passed, 0 failed** | `node playtest.mjs` · browser boot + 4 shots, **0 console errors** |

## Run it

```sh
node serve.ts        # then open http://localhost:8080
# hand in / grade locally:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Static files under `game/`, no build step, no network requests, no libraries.
`main.ts` copies `game/` and `screenshots/` to the output and writes `dossier.json`
with the kit's `buildDossier`.

## Controls

Click to walk and use · **L**ook / **T**alk / **U**se / Ta**k**e verbs · click an inventory
item to hold it, click another to combine, click it again to examine · **Tab** hotspots ·
**J** journal · **M** map · **H** hint · **Esc** put down · right-click toggles Look.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
