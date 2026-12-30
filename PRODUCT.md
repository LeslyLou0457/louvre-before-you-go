# Louvre Before You Go · Product Spec

> Product spec · version 0.6 (Museum framework), with the five-museum plan for 0.7 · last revised 29 Dec 2026
> Taopai Studio · live at https://leslylou0457.github.io/louvre-before-you-go/
>
> This file is the source of truth for what the product is and how it is built. It describes the product as it is now and the road ahead; how each rule was reached is in git and, in short, in "Decision log" at the end. When a requirement changes, this file changes first, then the code.

**Duolingo for art history. See it before you go; recognise it when you're there.**
One level, one small story about one artwork, a few minutes a day.

## At a glance

| | Item | Content |
|---|---|---|
| 01 | Mission | An educational product: players learn real, sourced art history while they play. Accuracy and depth come before charm, and every fact has two independent sources |
| 02 | Version | 0.6, "Museum framework": a cover, a contents page, 15 chapters and an appendix holding 100 Louvre works, a schematic map, and the 0.5 "Start here" trail |
| 03 | Content today | 93 playable works, each with one level and one close-up round (see "Content status"); the other 7 works show as "Coming soon" or "Not on view" |
| 04 | How it grows | In research batches, one work at a time: reviewed research, a rights-checked photo, a level and a close-up round (see "Content pipeline") |
| 05 | Limits | No AI calls at runtime, no database, no audio, no sign-up; progress lives in the browser |
| 06 | What's next | Five museums on a world map: the Louvre, the Uffizi, the National Gallery of Art, MoMA and the Palace Museum, 100 works each, the same product everywhere except the progress bar's food. Go given 22 Dec 2026, starting with the NGA (see "05 · Five museums") |
| 07 | Done when | The acceptance lists under "Done and scope" are ticked |

---

## 01 · THE PRODUCT — a small art history course that gets you ready to go

Louvre Before You Go is "Duolingo for art history". When you are planning to visit a museum or see an exhibition, it spends a few minutes a day with you before you leave: one level, one small story about one artwork.

> **See it before you go; recognise it when you're there.**
> When you stand in front of the work, you know it, and you know what happened behind it, like meeting an old friend.

How it differs from what exists: a full video lecture is too long and your mind wanders; an encyclopedia is too dry and nothing sticks. Here, knowledge is cut into short stories, and questions pull you back in. Storytelling comes first, but the knowledge is real: every level carries professional art-history analysis (context, form, technique, sources, reception, open debates), told the way a friend who is an art historian would tell it. It is a learning product: a player who finishes a level should be able to say something true and specific about the work that they did not know before.

### Product logic: the whole product does one thing, before the trip

From deciding to visit a museum to the day you leave.

Pick a destination (a museum or an exhibition) → set a departure date (countdown route, up to 100 days) → one level a day (story · question · branch, about 5 minutes) → clear it, move on → go (you've already "met" the masterpieces)

Today the product covers one museum, the Louvre, as a book of chapters you can open freely. Choosing a museum, a departure date and a countdown come later (see "Next").

Content is organised in three layers: museum → artwork → level. Adding a museum means adding a set of content, not changing the product.

### Target users and scenario

People planning to visit a museum or gallery who are curious about art history but have no background. They don't lack motivation; they lack an effortless way to start.

| Who | What they do now | Where they get stuck |
|---|---|---|
| Visitors in a learning mood<br>e.g. a CS student who couldn't name the three Renaissance masters | Follow the crowd and search Wikipedia on the spot | Rush through and can't even recognise the masterpieces |
| People interested in art history | Watch a long YouTube or Bilibili lecture beforehand | Videos are too long; attention drifts; nothing sticks |
| People who want a guide | Hire a guide or rent an audio guide | Guides in their language are scarce, and expensive |

**One scenario only: before the trip**
From a few days to a few months before leaving, one level a day on the subway or before bed, on a phone (from 1.0, with headphones too). Guiding visitors once they're at the museum is not part of this product.

**Who it doesn't serve**
People with no interest in art history, who won't do homework before a trip; scholars and art students, who want a system, not 5 minutes.

---

## 02 · VERSIONS — what is live and what comes next

| Version | What it is | State |
|---|---|---|
| 0.5 | 5 Louvre masterpieces, 1 level each, 25 questions, on one route; the Close-Up Challenge after all five; restrained motion | Built and live. It lives on as the "Start here" trail |
| 0.6 | The Louvre as a book: cover, contents, 15 chapters and an appendix (100 works), a schematic map, close-up rounds per work, and new levels added in batches | Live since 14 Oct 2026; content (build step 8) in progress, 28 of 100 works playable |
| 0.7 | Five museums on a world map, 100 works each (see "05 · Five museums") | Go given 22 Dec 2026; the NGA is next. Not built yet |
| 1.0 | Audio, login and progress across devices, Vercel and Supabase | Not started (see "Next") |

### The "Start here" trail: the five 0.5 levels

The trail is the five 0.5 levels in a fixed route order, with the Close-Up Challenge unlocked after all five. Its five lesson ids are fixed in code (`src/lib/trail.ts`, one list per museum); levels added later never join it.

**Lulu, the tour guide** (product owner, 23 Dec 2026: "start here可以增加一个露露导游"). On the cover's "Start here" card and at the top of the trail page, Lulu sits with one paw up holding a guide's pennant, in the museum's own look (Louvre: red beret and a blue, white and red pennant; NGA: red cap and a striped pennant with a star), and says one line in a speech bubble that follows the trail: a welcome before the first level, then "Next stop: <work>, <room>", then a cheer once all five are met. Her lines are warm and fact-free, in the museum's local way (`src/lib/guide-lines.ts`); the only fact is the room, read from the museum's record of the work. Each stop on the trail page also shows its room.

**The NGA's five** (product owner's pick, 23 Dec 2026): five works on nga.gov's own "Must-sees" list, all on the West Building's Main Floor, in gallery order: Ginevra de' Benci (Gallery 6), The Feast of the Gods (17), van Eyck's Annunciation (39), Watson and the Shark (60B) and Woman with a Sunflower (86).

| | Artwork | Artist | What the level is about | A sample question |
|---|---|---|---|---|
| 1 | Mona Lisa | Leonardo da Vinci | How sfumato, chiaroscuro and atmospheric perspective make a face seem to think; who she was, who kept her, and what time has done to her | You can't find the edge of the shadow at her mouth. What is that trick called? |
| 2 | Venus de Milo | Greek, Hellenistic period | A Hellenistic remake of a Classical ideal: contrapposto and spiral pose, the lost signature and the dating fight, what her arms held, where she stood | Are the lines across her shoulders and hips parallel? |
| 3 | Winged Victory of Samothrace | Greek, Hellenistic period | Look down first: the ship, the wind in the drapery, the hilltop setting (and the disproved fountain), who dedicated her and why nobody can say, how much is restored | No wind was carved. So how do you know it's blowing? |
| 4 | Liberty Leading the People | Eugène Delacroix | July 1830, allegory meets street fight: pyramid and colour, the crowd's classes, the repentir, the 2024 restoration, and a painting the state kept hiding | Is she a real woman who fought that day? |
| 5 | The Raft of the Medusa | Théodore Géricault | A real political scandal, the moment the painter chose, two pyramids, heroic bodies from Michelangelo, the darkening, and how readings still divide | You're Géricault. Which moment do you paint? |

### Content status (19 Oct 2026)

Update, 22 Dec 2026: 93 of the 100 works have a level and a close-up round (`content/modules.json`); the table below is the 19 Oct snapshot.

28 works have a level and a close-up round. `content/modules.json` is the live list (a work with a `levelId` is playable), and `npm run check-content` prints the counts and every level's timing. Twenty-six levels have 5 or 6 questions and two (La Belle Ferronnière, Pastoral Concert) have 4; built levels are not re-cut for their question count ("Rules for one level").

| Chapter | Works with a level |
|---|---|
| 02 · Ancient Persia & the Levant | Frieze of Archers; Capital from the Apadana |
| 04 · Ancient Greece: Gods & Mythology | Head from Keros; Lady of Auxerre; Rampin Head; Kore of Samos; Venus de Milo; Plaque of the Ergastines; Winged Victory of Samothrace |
| 05 · Ancient Rome & Etruscan Civilizations | Borghese Gladiator; Sleeping Hermaphroditus; Sarcophagus of the Spouses |
| 09 · Italian High Renaissance & Venetian Masters | Mona Lisa; The Virgin of the Rocks; The Virgin and Child with Saint Anne; The Wedding Feast at Cana; Portrait of Baldassare Castiglione; The Death of the Virgin; Woman with a Mirror; La Belle Ferronnière (not on view); Pastoral Concert (not on view) |
| 10 · French Neoclassicism & Romanticism | Liberty Leading the People; The Raft of the Medusa; The Coronation of Napoleon; The Oath of the Horatii; The Intervention of the Sabine Women; The Death of Sardanapalus; La Grande Odalisque |

Chapters 09 and 10 have a level for every work, and Chapter 04 for every work except the off-view Antaios Krater. Next in line: Diana of Versailles (Chapter 05) and the Mesha Stele (Chapter 02), with the Seated Scribe (Chapter 03) as an alternative (see "Next").

---

## 02 · How a level plays — tell a story, ask, branch, return

**Flow of one level · a loop of questions (the count follows the content)**

```
Main line: tell a story → ask a question ─┬─ pick A → branch A ─┬→ back to main line
                                          └─ pick B → branch B ─┘     │
                                             (a wrong answer never blocks you)
        ↑──────────── next question (as many as the content holds) ────┤
                                                                       └─ all answered → level cleared
```

### Rules for one level

1. The main line tells a short story: one to three screens between questions, each 2–4 sentences.
2. A question appears, with 2–3 options.
3. The choice leads to a short branch (1–3 sentences), then back to the main line.
4. Repeat for every question, then clear the level. **The number of questions follows the sourced content**: 7 or 8 for a rich work, fewer when the sources hold less, never padded and never fewer than 3. The hard limit is time: one work, its level plus its close-up round, stays within 10 minutes (below). Built levels are never re-cut or re-edited for their question count. `npm run check-content` fails a level with fewer than 3 questions; it sets no maximum. New questions follow the same rules as any other ("Facts and sources"): no question ships without its two sources.

### Three details

- **A wrong answer never blocks you, and it is always corrected.** A wrong pick opens its own branch. The branch says plainly that the answer isn't right, then a correction card explains why the idea is tempting, what is actually true, and the evidence (a detail in the work or a documented fact) that settles it. Never shown in red. A wrong answer is another chance to tell a story.
- **Some questions have no right answer.** For example, "Where did your eye land first?": each option leads to a different branch.
- **A level takes about 5 to 8 minutes; one work, level plus close-up round, never more than 10.** One screen shows one passage or one question; tap to move on. `npm run check-content` times every level with the challenge's reading model (0.3 s a word, counting each screen's text, voice line, options and, on a wrong branch, its correction card; plus a 1 s tap per screen and 5 s per question to choose): it fails a work whose level slowest path (every answer wrong, every card read) plus its heaviest close-up play is over 10 minutes, and warns when a level's slowest path alone is over 7 minutes, as a hint that its screens could be lighter. The deploy runs the same check before it builds, so a work over budget can't ship. A long level keeps its screens well under the word caps so that the work fits 10 minutes.

> **Audio waits for 1.0:** the product is text only for now; get the story and pacing right first. Write it the way people speak, so the 1.0 voice-over needs no rewrite.

### Pages and interaction

| Page | Route | What it does |
|---|---|---|
| Cover (home) | `/` | See "0.6 · Museum framework" |
| Start here | `/start/` | The trail: a vertical route of the 5 level nodes in three states (done, current, locked); the current level has "Start", a level left mid-way has "Continue". Below it, the Close-Up Challenge, locked until all 5 levels are done |
| Lesson page | `/lesson/<id>/` | Top half: the artwork (tap to zoom). Bottom half: one passage or one question, with the narrator on the stage. The baguette progress bar pinned to the bottom (the only progress indicator) and an exit button at the top |
| Level cleared page | `/lesson/<id>/done/` | The level's narrator above the stars, Lulu, full-bellied, with her thank-you line, then "One thing to remember today": a one-sentence summary of the level; then where to go next (see "Progress, 'Next up' and seals") |
| Close-up round | `/challenge/<id>/`, `/challenge/<id>/done/` | See "Close-up rounds" |
| About and sources | `/about/` | Image sources and references, the voice tags, one line about Lesly |

- Tapping a locked trail level shows a light hint, "Finish the previous level first", not a pop-up.
- Leaving mid-level saves your place in the browser: reopening the level (or reloading the page) picks up at the same passage or question, with a small "Start over" link to replay it from the beginning. The saved place is cleared when the level is finished. Finished levels can be replayed.
- Restrained motion (see "Motion"): the narrator rises into place, floats, talks and reacts to right and wrong answers; bubbles, options, correction cards, stars and the route move a little. Nothing ever waits for an animation, and the artwork never moves. No full-screen confetti.
- The first time a player meets Lesly (her first screen on the stage in any level), one extra line in her handwriting under her head introduces her, once: "Welcome, my friend! I'm Lesly, a student at UVA, and today I'll be your guide through the Louvre's world of art!" (the product owner's wording, 18 Oct 2026). The costume is our own drawing of our character, not a claim about any artwork. Remembered as `leslyMet` in `louvre-before-you-go:moments:v1`; losing it only shows the line again.

---

## 02 · Close-up rounds — zoom into the real work

From the approved design (project files, `challenge/DESIGN.md`) and the product owner's decisions on it.

Every work with a level has one **close-up round**: a few questions, each zooming into one region of the real artwork, a crop of a high-resolution photo, and asking a harder question built on something the level taught. "Challenge" means advanced; nothing is paid. On the "Start here" trail the five rounds form the **Close-Up Challenge**; in the chapters each round opens on its own (see "Close-ups per work").

### Rules for a round

1. **Unlock.** On the trail: all 5 trail levels finished; before that the challenge shows locked with one line saying why ("Finish all five levels to unlock the close-ups"), not a pop-up, and its rounds then open one at a time in route order (finished rounds can be replayed). In a chapter: as soon as that work's level is done.
2. **A few questions per round, flexible per work:** each round sets its `roundSize`, from 1 to 4 (every round so far uses 2), within the time budget below. Each artwork keeps an ordered **pool** of fully sourced questions, at least `roundSize` long. Play *k* (0, 1, 2, …) shows pool items *k*·size to *k*·size + size − 1, counted round the pool (indices modulo the pool size), so the first play is always the first ones and a replay shows the next. One play counter per artwork in localStorage; it moves on when a round is finished. A pool of 3 repeats a question on the third play; a pool of 2 shows the same pair every time.
3. **One question is 4 screens,** the usual loop: an intro with the zoomed crop, the question with 3 options, the branch (a wrong pick gets the usual correction card), and the merge line every player sees. The crop stays on screen for the whole question, with a small "see where" thumbnail of the whole work with the region outlined; tapping the crop opens it full screen, tapping the thumbnail opens the whole work with the outline. The round's cleared page repeats its merge lines.
4. **Sources on screen:** each question's merge screen lists its sources in small print, with links.
5. **Saved like a level:** leaving or reloading mid-round picks up at the same screen of the same questions, with "Start over"; the place is cleared when the round is finished.

### Options: one right answer, two near misses

- Exactly **3 options**: one right and **two near misses**. A near miss is a real alternative from the work's own world: a technique, device or reading genuinely used in the period, or a documented fact about this very object (a yellowed varnish, a documented retouching, a tear). Picked and corrected, it still teaches something true. Never silly, obviously wrong or irrelevant.
- Every wrong option leads to a branch with a `correction` card, and the source of what the card says.
- **"Nobody can tell"** counts as a near miss only where a source shows the evidence does exist.
- **Approved exception:** the Mona Lisa horizon question keeps the documented "uneven horizon" misreading as its second wrong option (role `myth`).
- Live debates are never right/wrong. If a fact is settled but its meaning is open, the right answer states the fact and the merge line says what's unknown.
- Every question extends the level: a new place in the work, the physical mechanism, the reason, or the correction of a common misreading. It never repeats a level question with a new picture. Where a source gives the reason a feature sits in that exact place, ask **why it is there**.
- The round title, the crop's alt text and the intro never give the answer away.

### Accuracy rule (non-negotiable)

- **A zoom region is used only if a source explicitly places that technique, feature or condition in that exact area of the work.** No source locating it, no question.
- Every quoted passage and fact is checked against the source text, and every crop is checked by eye against the region the source describes, before a question ships. A question whose crop can't show its feature clearly, or whose source is not yet strong enough, is kept out of the rotation in `held`, with the reason. Held today: Venus de Milo c2, Winged Victory c1 and c4, Raft of the Medusa c1, Saint Anne c3.
- Preferred sources: the museum (collections.louvre.fr, the Louvre's Focus guides and teaching files, curators' statements), the C2RMF and peer-reviewed technical studies, primary sources, then established scholarship and reference works. Page numbers or editions not yet checked stay "TBD" in the review notes and are never shown to players as claims.

### Time budget

Every work's level plus its close-up round stays within **10 minutes** (see "Three details"). The trail's whole challenge, all 5 rounds, takes at most **12 minutes** (720 s), even when every answer is wrong and every correction card is read; that is 144 s a round on average. These are the hard limits; a single round over 144 s only gets a warning.

Model (also used by the content check): reading at 200 words per minute (0.3 s a word, the low end of adult silent reading; Brysbaert 2019, *Journal of Memory and Language* 109, 104047); per question 6 s looking at the zoom, 5 s choosing and 4 taps of 1 s (15 s); per round, the title and the cleared page's merge lines plus 2 taps.

Word caps per question (tighter than a level's):

| Screen | Cap |
|---|---|
| Intro (with the zoom) | 30 |
| Question | 12 |
| Options | 15 in total, each at most 7 |
| Right branch | 30 |
| Wrong branch | 15 |
| Correction card | tempting 20 · truth 25 · evidence 25 |
| Merge line | 18 |
| Round title | 8 |

At the caps the worst path is 160 words (63 s) and the right path 105 words (46.5 s) per question, so 2 questions fit a 144 s share and a 3- or 4-question round needs a lighter level or lighter questions. The content check computes every set of questions the rotation can show, warns when one is over 144 s, and fails a work whose level plus its heaviest play is over 10 minutes and a trail whose five heaviest plays are over 12.

### Images

- Zooms come from a high-resolution reference image: for the Mona Lisa the uncropped C2RMF scan on Wikimedia Commons, for the other works the same Commons file the level photo comes from. Public domain or CC0 only; credits as for the level photos, and the About page links the reference file.
- Regions are normalized boxes `{ x, y, w, h }`: fractions 0–1 of the full reference image, top-left origin, measured on the full image.
- Crops are cut once, offline, at about 1200 px on the long side (never upscaled) into `public/images/challenge/<artwork id>/<question id>.jpg`, plus `overview.jpg`, a small copy of the whole reference image for the "see where" thumbnail. The multi-megabyte originals are not kept in the repo.
- Crops are never redrawn, filtered or drawn on. The only outline is drawn by the page over the overview thumbnail, around the region; the image file itself stays untouched.

---

## 02 · 0.6 · Museum framework — a cover, a contents page, 15 modules and a map

From the approved framework design (project files: `framework/DESIGN.html`, its clickable `framework/prototype.html`, and the mapping `catalogue/modules.csv` with `catalogue/top-100.csv` and `catalogue/module-candidates.csv`) and the product owner's decisions on it.

0.6 turns the five-level route into a book for the whole museum: a cover, a contents page, **15 modules** and an appendix, "Beyond the 15", and a map of the three wings. The book holds **100 Louvre works** (`catalogue/top-100.csv`), each in exactly one module or the appendix, whether or not its level exists yet. Levels arrive one work at a time, each with a record recheck, a rights-checked photo, its level and its close-up round (see "Content pipeline").

### Words used in this section

- **Module:** a group of neighbouring rooms of one region or period, in the product owner's own curatorial structure, not an official Louvre route. On screen it is called a chapter ("Chapter 09"), as in the design's book: the cover, the contents page and room numbers used as page numbers.
- **Floor:** one of the Louvre's floors, −1 to 2, keeping the Louvre's own numbering. On screen it is labelled "Floor 1", never "Level 1"; the screen, this spec and the data all say "floor" so it is never confused with a game level.
- **Level:** the game about one work (its question count follows the content).

### Structure and navigation

```
Cover → Map → Wing → Floor → Module → Work → Close-up round
Cover → Contents → Module
Map → Wing → Floor → Module → Gallery walk → Work sheet → Level
Module → Gallery walk → Work sheet → Level
Cover → Gallery hall → Gallery walk → Work sheet → Level
Cover → "Start here" trail → the 5 trail levels and the Close-Up Challenge
```

| Page | Route | What it does |
|---|---|---|
| Cover (home) | `/` | The title with a small flat drawing of the Louvre at its right (the palace and the glass pyramid against a pale-blue swash of sky, with "LOUVRE" on the ground and "PARIS" below in the handwriting font; our own drawing, never traced), the cover copy (below), "Open the map", "Contents", the "Start here" card (continue where you left off), a "Continue · <work>" button when a chapter level is left mid-way (the one most recently played, opened in its chapter), the gallery hall, "Walk the galleries" (see "Gallery walk"), and the sticker book: one mark per work, module by module |
| Start here | `/start/` | The trail and the Close-Up Challenge |
| Map | `/map/` | The three wings, tappable (see "The map") |
| Wing | `/map/denon/`, `/map/sully/`, `/map/richelieu/` | The map zoomed to one wing and its floors, top floor first, each with its module and work counts and room range. Picking a floor (page state, with a `#level-1` anchor) lists the modules with works on that floor, with "also on Sully, Floor 0"-style notes when a module continues elsewhere. Static pages, so they can be linked |
| Contents | `/contents/` | All 15 modules and the appendix: number, title, wings and floors, progress, and the room range on the right like page numbers in a book; a wing filter |
| Module | `/chapter/01/` … `/chapter/15/`, `/chapter/beyond/` | Number, title, wings and floors, room range, progress dots, the "not a walking route" line, then the works under room headings ("Room 711") in module order, works not on view last under "Not on view right now", and the module's close-up rounds at the bottom. A work with a level shows its narrator's head, small and still, at the end of its row; a work without one shows no head. Generated from `content/modules.json` |
| Gallery walk | `/gallery/01/` … `/gallery/15/`, `/gallery/beyond/` | The module's works hung in a painted corridor, room by room (see "Gallery walk"). Opened from the cover's gallery hall (`?from=cover`), from the module page's "Walk the gallery" (`?from=chapter`) and from each module row on a wing's floor list (`?from=map-denon&floor=1`, which starts the walk at that wing and floor). Its back arrow returns where the walk was entered, also after a level opened from it |
| Work | label sheet on the module page | The work's museum label: artist, title, date, where (wing, floor, room), display status with the date checked, and "View at the Louvre →". A work with a level opens its level |
| Lesson, challenge, about | | A level or round opened from a module (`?from=09`) returns to that module |

- A tab bar with **Cover, Map, Contents** reaches any module in two taps. Back always returns to where the module was opened from.
- Cover copy, exactly: "The Louvre is home to treasures from across the world and across thousands of years. Meet 100 of its masterpieces, and the stories behind them, before you go."
- Page numbers: module number plus room number ("Chapter 09, room 711"). Room numbers are the Louvre's own, so they stay stable when works are added; positions like "4 of 9" are computed, never stored.
- A missing page shows the static export's `404.html` (`app/not-found.tsx`, served by GitHub Pages under the base path) in the doodle chrome, with the same fonts and colours: one line saying the page isn't here, and links back to the cover and Contents.

### The map

- **Behaviour:** the three wings, Denon, Sully and Richelieu, are tappable buttons; the Cour Carrée, the Pyramid, rue de Rivoli and the Seine are drawn only to orient. Tapping a wing zooms the map to it, fades the other wings and shows its floors, top floor first, like a cross-section of the building. Picking a floor lists its modules; picking a module opens it.
- **Honest:** labelled "Schematic, not to scale". It draws no rooms, no routes, no walking times and no artworks, so it can never send anyone the wrong way. It is for finding modules before the trip, not for guiding on site.
- **Visual style:** Map A from the prototype: an illustrated bird's-eye doodle of the palace seen from above the Seine, with slate roofs, warm stone, crayon greens and a blue Seine, hand-lettered banners for the three wings, and labels as HTML laid over the drawing so the zoom never re-lays out text. The drawing lives in one swappable component (`src/doodles/map.ts`), like the other doodles, so a person's illustration drops in without code changes, and it follows the three-layer rule in "03 · DESIGN".
- **A list for every map:** the contents page and the wing's floor list hold everything the map does; the map is never the only way in. Each wing is a real button with a spoken name built from the data, like "Denon wing: 6 chapters, 29 works on view, floors −1 to 1", reachable by keyboard, with tap targets of at least 48 px.

### The 15 modules

From `catalogue/modules.csv` (records checked 13 Oct 2026). "On view" counts works whose record says on display; the restricted Crown of Louis XV and the closed Galerie Médicis are not counted.

| No. | Module | Wing · floors | Rooms | On view / all |
|---|---|---|---|---|
| 01 | Ancient Mesopotamia & Assyria | Richelieu 0 | 227–236 | 5 / 6 |
| 02 | Ancient Persia & the Levant | Sully 0 | 301–307 | 4 / 4 |
| 03 | Ancient Egypt: Life, Death & Afterlife | Sully −1, 0, 1 | 325–644 | 11 / 12 |
| 04 | Ancient Greece: Gods & Mythology | Denon −1, 0, 1; Sully 0 | 170–703 | 7 / 8 |
| 05 | Ancient Rome & Etruscan Civilizations | Sully 0, 1 | 348–663 | 4 / 5 |
| 06 | Islam, Byzantium & Cross-Cultural Exchange | Richelieu 1 | 501 | 2 / 8 |
| 07 | Medieval & Renaissance Sculpture | Denon −1, 0; Richelieu 0 | 169–403 | 6 / 6 |
| 08 | Italian Early Renaissance | Denon 1 | 706–708 | 4 / 4 |
| 09 | Italian High Renaissance & Venetian Masters | Denon 1 | 710–712 | 7 / 9 |
| 10 | French Neoclassicism & Romanticism | Denon 1 | 700–702 | 7 / 7 |
| 11 | Spanish Painting | — | rooms closed | 0 / 0 |
| 12 | Flemish & Dutch Masters | Richelieu 2 | 801–844 | 3 / 4 |
| 13 | French & Northern European Painting | Richelieu 2; Sully 2 | 824–917 | 5 / 7 |
| 14 | French Sculpture & Royal Patronage | Richelieu −1, 0 | 102–105 | 4 / 4 |
| 15 | Decorative Arts & Royal Collections | Richelieu 1; Denon 1 | 502–705 | 5 / 9 |
| + | Beyond the 15 (appendix) | Denon 0 | — | 0 / 7 |

- **93 works in modules, 7 in the appendix.** The appendix holds three Gallery of Five Continents works (room and display not confirmed) and four drawings seen by appointment only; they fit no module and stay in the book after module 15.
- **Module 11 keeps its number** and shows "rooms closed": the Spanish rooms 720–734 were listed closed on the louvre.fr open-rooms page when checked (13 Oct 2026), and no work on the list hangs there. Module numbers never change.
- **Only verified works.** A work enters the catalogue only from a verified row; the candidates in `catalogue/module-candidates.csv` stay out until each one's collections.louvre.fr record (room, display) has been checked. Short modules are filled later, one checked candidate at a time.
- **Placement calls:** room 348's three statues stay together in Rome (05); Canova's Psyche sits in 07 with Michelangelo's room 403; Caravaggio's Death of the Virgin sits in 09 because it hangs in room 712; the two Byzantine ivories of room 501 sit in 06.

### Order: by room number, not a walking route

Inside a module, works are ordered by the Louvre's room number, computed from the data, never typed by hand:

1. works on view (on display, restricted or not yet confirmed) with a room number, by room number;
2. then works on view whose place has no room number (e.g. "Escalier Mollien (upper)"), in catalogue order;
3. then works **not on view**, last, in catalogue order.

**Inside one room, oldest first** (product owner's brief, 22 Dec 2026: works in a sensible order). The records give the room, never the place on the wall, so the order inside a room is ours: by the work's date, oldest first, which shows how the room's art changed. The content check rejects a work that follows one whose whole date range is later (Liberty, 1830, before the Raft, 1818–1819). Works whose dates overlap (the Seated Scribe, Djedefre and Nefertiabet in room 635) or are not a plain year or range ("16th century", "before 1147") keep catalogue order: the check never claims an order the dates don't support.

Room order is not a walking route: stairs, passages and room closures change the way. Every module page carries one line saying so and telling people to check on the day.

### Status: what each work says it is

Every work is shown and says what it is. Two independent facts make up its status: whether its level exists, and whether you can see it in the museum.

**Level state** (derived from the existing progress, nothing new stored):

| State | When | Shown as | Tap |
|---|---|---|---|
| Coming soon | No level yet (`levelId` missing) | Dashed placeholder tile "Photo comes with the level"; dashed "Coming soon" chip | The museum label and "This level isn't written yet" |
| Ready | `levelId` names a level, not started | The real photo on a white mat; ultramarine "Play" | Opens the level |
| In progress | A saved place in the level | "Continue · 3 of 5" | Resumes the level |
| Met | The level is finished | Gold "Met" (ink on gold) | Opens the level to replay |
| Close-up done | Its close-up round is finished too | A second mark beside "Met" | Opens the round to replay |

**Display state** (from the work's collections.louvre.fr record, always with the date checked):

| `display` | Shown as |
|---|---|
| `on-display` | Room and place, no chip |
| `restricted` | "Coming soon, check first"-style note: access is restricted (the Crown of Louis XV's record adds "Accès réservé") |
| `tbd` | Note: room and display not confirmed (the Gallery of Five Continents works) |
| `not-on-display` | Grey chip "Not on display" |
| `on-loan` | Grey chip "On loan" |
| `room-closed` | Grey chip "Room closed" (the room is kept) |
| `appointment-only` | Grey chip "By appointment only" |

- The last four are **not on view**: the work keeps its place in its module, is listed last, its row shows the reason in plain words (`rowNote`) in one small line under its chip when it says more than the chip (e.g. La Belle Ferronnière: on loan to the National Art Center, Tokyo, 9 Sep – 13 Dec 2026), and its label gives the reason (the record's own words, `displayNote`) and the date checked. Off-view works are written last.
- Every status carries the date it was checked. Never red: these are facts, not errors. State is never colour alone: each chip has a word and a mark.
- No fake levels and no drawn stand-ins: a work gets its photo only when its level ships, after a rights check.
- Room data is soft: the Louvre's own records warn room data may be out of date. Every work's record is rechecked before its level ships, and the content check warns about a work checked more than 90 days ago.
- **Record recheck tool:** `npm run recheck-records` fetches every work's collections.louvre.fr record as JSON (`<record url>.json`, one request per second, a User-Agent naming this repo) and prints a Markdown report, also saved under `scratch/` (not committed): per work, ours against the record for room, display status (the record has no on-display field, so it is read from `currentLocation`, `room` and `longTermLoanTo`), inventory number, date, and for works with a level the dimensions and image credit, plus the record's last-modified date against `checkedOn`, with a count of mismatches. Works with no Louvre record are skipped and listed. It is read-only: a person reads the report and edits `content/` by hand. Metadata is the Musée du Louvre's, under the Etalab Open Licence; the report says so and gives the records' update dates.

### Progress, "Next up" and seals

- **Modules are free to open,** none is locked: people prepare for the wing they will visit. Inside a module, the first work in module order that has a level and isn't met yet is marked **"Next up"**. Any ready level in a module can be played.
- **Module progress:** "2 met · 1 ready · 6 coming soon · 2 not on view", plus one dot per work. A module earns a gold seal when every ready level in it and each one's close-up round are done; a new level later adds a dot, and the seal waits for it. A module with no ready level has no seal to earn. (The seal is not built yet; see "Build steps".)
- **Museum progress:** the sticker book on the cover shows all 100 works with honest counts, e.g. "2 met · 1 in progress · 2 ready · 73 coming soon · 22 not on view"; it never pretends unwritten works are playable.
- **The "Start here" trail** keeps the five trail levels in their route order, with the Close-Up Challenge. Levels added later never join the trail: they live in their chapters, and their level-cleared page points to the chapter's "Next up" (its first level not met yet) instead of unlocking one; when every level in the chapter is met, it says so and offers the next chapter with a level to play. A trail level opened from a chapter (`?from=09`) gets the same chapter cleared page, with links that keep `?from`; opened from the trail or the cover, it unlocks the next trail level. The trail's 12-minute cap covers its five rounds only. The same level can also be opened from its module at any time; it is the same level with the same progress key, so finishing it in either place counts in both.
- **Storage:** no new progress key. Work and module states are derived from the existing `progress:v1` and `place:v1` keys and the challenge progress; progress keys are lesson ids, which don't change, so existing players keep every tick. The cover's "Continue" button reads the most recently played level from the order of `place:v1` (a saved place moves to the end each time it is saved). The `louvre-before-you-go:moments:v1` key holds the one-shot moments (`justCompleted`, `challengeUnlockSeen`, `leslyMet`); it gains `sealSeen` (modules whose seal has played) when the seal is built.

### Close-ups per work

Each work keeps one close-up round, in the format above. In a module, **a work's round opens as soon as that work's level is done**, not behind a gate for the whole module (a growing module would re-lock). The module page lists its rounds in module order. The "all five levels" gate applies only on the "Start here" trail. A round opened from a chapter (`?from=09`) returns there when it is left or finished; its cleared page shows no "next close-up", which belongs to the trail. The challenge file's `unlock` stays `"all-base-levels"`: it names the trail gate, and the chapter page applies the per-work rule.

### Visit countdown and baguette progress (helper cats)

Added 25 Oct 2026 (product owner): a daily level needs a reason to come back, and a level needs a visible sense of how far along you are. Two helper cats, **TT** (the kitten) and **Lulu** (the silver tabby), named by the product owner. Their Chinese names, 茶茶 (TT) and 露露 (Lulu), are reserved for a future Chinese version; the English product uses TT and Lulu only. Both are drawn in the approved cats v1 art (product owner, Dec 2026): flat gouache-textured shapes, bean eyes, a small red mouth, round chubby forms; TT wears a yellow bow tie and Lulu a red beret. Both are our own hand-coded SVG (`src/doodles/cats.tsx`, shapes in `src/doodles/art-data.ts`). They are product helpers, not narrators: they never speak an art fact, so nothing they say needs a source or can leak an answer.

- **Visit countdown (cover).** Under the cover copy, TT, a tabby kitten in a yellow bow tie, holds up a sign. With no day set, the sign asks "When's your Louvre day?" and a date picker that accepts only future dates (tomorrow or later) sits below; "Set my day" saves it. Then the sign reads "N days to the Louvre" ("1 day" singular), with the date and a "Change date" link that reopens the picker (with Cancel). On the day: "Louvre day is today!". Once the day has passed: "Hope the Louvre was lovely!" and a gentle line, "That visit day has passed. Planning another trip? Pick your next day.", with the picker. Under the sign TT says one short, encouraging line for the state (no day, counting down, today, passed), from a small fixed pool per state with no art facts (`src/lib/tt-lines.ts`); while counting down the line turns over with the day count. Days are counted in the player's own time zone. Stored as a plain date in one new localStorage key, `louvre-before-you-go:visit:v1`; losing it only asks for the day again. It does not touch progress.
- **Baguette progress (levels and close-up rounds).** The only progress indicator, kept low-key: a rough sense of how far along you are that never competes with the content. There is no segment bar and no "Question n / N" text; the baguette carries an accessible progress label ("n of N questions answered"). Pinned to the bottom edge of every level and close-up screen, a long baguette (the baguette v1 loaf) with Lulu, a silver tabby in a red beret, biting into its left end. It follows the answered count: each answered question eats one equal share, the scalloped bite edge and the cat move along and the eaten part is gone, so a resumed level shows the same amount eaten. The cat gives one small chomp when a question is answered on that screen (none under reduced motion). The Continue button sits just above it. In a close-up round it counts the round's questions the same way. Other museums swap the loaf for their country food from `content/museums.json` ("05 · Five museums"): long pasta (Italy) and the hot dog (USA) are eaten the same way, in equal shares; the tanghulu (China) has one hawthorn per question, and each answer eats a whole one.
- **Full cat (level-cleared and close-up-cleared pages).** Under "Level cleared!", Lulu sits with a round, full belly, eyes shut happily, beside a speech card headed "Lulu says" with one warm English line of thanks ("Thank you for learning something new today. That filled me right up!"). The line comes from a small fixed pool (`src/lib/cat-lines.ts`), picked by the level id (or the round id), so a level always says the same line and levels vary. Lines carry no art facts.

### Gallery walk

Added 15 Dec 2026 (product owner, from his 13 Dec brief: "from the map, walk an art corridor that simulates the inside of the Louvre, the works on the walls; tap a work for its page and basic information, and a button to its level"). The product owner chose a 2D side-scrolling corridor over a 3D walk-through (15 Dec 2026): it stays smooth on a phone, needs no new dependency, and never distorts a photo with perspective.

- **The way in, the gallery hall** (product owner, 22 Dec 2026: "a creative, natural place on the home page to enter the gallery walk"). On the cover, under the "Start here" card, "Walk the galleries" is a short stretch of the same painted corridor: the hall the galleries open off, with one arched doorway per walkable module (and the appendix), in book order. Over each door hangs a plaque with the chapter's number and title and a "Step in" tag; through the door you glimpse that module's first room in its own wall colour, with the real photo of the corridor's first work hanging on the far wall, whole, on a white mat (or an empty frame when it has no photo yet). You swipe along the hall the way you walk a corridor (native sideways scroll, plus "Previous door" and "Next door" buttons), and TT and Lulu trot along its floor to keep up and play when you stop, as in the corridors (the hall shares the corridor's approved exception to "one loop per screen"; product owner, 22 Dec 2026). The glimpsed photos get the same zoom as the corridor's works (below). Each door is one real link, named by its chapter, title, rooms and works, opening `/gallery/<id>/?from=cover`. The hall takes its doors as data (`src/components/GalleryHall.tsx`, `galleryDoors()` in `src/lib/gallery.ts`), so another museum's page can hang the same hall over its own modules.
- **What it is:** one corridor per module, swiped left and right (native horizontal scrolling with snap, so a finger, a trackpad, the arrow buttons and the keyboard all work). The works hang room by room in module order; each room starts with a doorway and a room plaque ("Room 711", the French room name, wing and floor). Paintings and drawings hang in painted frames on the wall; every other work stands on a plinth. Each work has a small museum wall label (title, artist, its "Met" or "Play" state) on a cream card with a thin brass frame.
- **Honest:** the Louvre's records give a work's room, not its place on the wall, so the corridor says once, at the top: "A schematic hang: every work is in its real room, but not in its real place on the wall." No room is drawn that the data doesn't name, and nothing in the corridor is a route.
- **The museum's own architecture** (product owner, 22 Dec 2026: "the walls need the Louvre's architectural character, varied, as this is art history; each museum gets its own architecture, MoMA modernist for example"). The corridor's architecture is a swappable style per museum (`src/doodles/gallery-style/`; the Louvre's is `louvre.tsx`), so another museum gets its own walls without touching the corridor. The Louvre style has two layers:
  - **Named rooms, drawn after published descriptions of them** (chiefly the Louvre's own "The palace" pages, checked 22 Dec 2026): the Red Rooms, Salles Mollien and Daru (700, 702: red walls with gold decoration); the Grande Galerie (710, 712: a long gallery lit by skylights, rhythmed by groups of columns); the Salon Carré (708: a gilded stucco ceiling under a glass roof); the Galerie d'Apollon (705: gilded stucco and painted compartments); the Salle des Caryatides (348: a stone barrel vault and Jean Goujon's four caryatids at the room's end); the Michelangelo Gallery (403: a wide vault, tall windows, a coloured marble floor); the Daru staircase (703: the top landing of a grand staircase); the Cour Marly and Cour Puget (102, 105: courtyards under a glass roof, stone walls); the Cour Khorsabad (229: Assyrian stone). These are simplified paintings that keep each room's recognisable character, not a survey.
  - **Every other room** gets the palace's shared vocabulary: a moulded cornice with an egg-and-dart band, wall panels with mouldings, pilasters between the bays and a parquet floor, in one of the four wall tones. It is decoration and says nothing about that room.
  - **Room plaques** are engraved stone with a gilt rule, like a palace cartouche. A plaque may add one line about the room's architecture, a fact for players, so it follows the two-source rule (the Louvre's pages count as one source) and its sources are listed in the style file: the Salle des Caryatides (Jean Goujon carved its four caryatids in 1550), the Grande Galerie (built from 1595 under Henri IV to join the Louvre to the Tuileries palace; lit through skylights so the paintings are evenly lit), the Salle des États (the Mona Lisa has hung here in a protective case since 2005, facing Veronese's Wedding Feast at Cana), the Salon Carré (its glass roof of 1789 made it one of the first art rooms lit from above), the Galerie d'Apollon (rebuilt after the fire of 1661, with decoration designed by Charles Le Brun), the Daru staircase (built by Hector Lefuel for Napoleon III's new Louvre) and the Cour Marly and Cour Puget (open courtyards roofed in glass for sculpture by I. M. Pei and Michel Macary, opened in 1993). A room with only one source gets no line.
- **Works without a level** hang as an empty painted frame or bare plinth with "Photo comes with the level", never a drawing of the work. **Works not on view** sit at the end of the corridor in "Not on view right now", each an empty frame or plinth with its chip ("On loan") and its `rowNote`, as on the module page.
- **Tap a work:** its work sheet slides up: the real photo on a white mat, the museum label (as on the module page) and the level's button, "Start the level", "Continue · 3 of 5" or "Play again", plus the close-up round once the level is met. A level or round opened here carries `?from=gallery-09` and returns to the corridor; its cleared page behaves as for the module. The corridor remembers the last work looked at for the browser session (sessionStorage, not a progress key), so coming back from a level lands in the same place.
- **Seeing the works:** the photos are as large as the wall allows. The work you are looking at comes forward: with a mouse, the work under the pointer; on a touch screen, the work nearest the middle of the corridor as you swipe. Its photo and mat grow to about 1.3 times their size with a soft shadow, as if lifted off the wall, in 250 ms; moving on settles it back and lifts the next. Only the photo with its white mat scales, whole and undistorted; the painted frame stays on the wall. Under reduced motion nothing scales.
- **Art:** the corridor (walls, cornice, ceilings, mouldings, columns, floors, doorways, frames, plinths, benches) is hand-coded SVG in the approved gouache style of the artist heads ("design/STYLE_GUIDE.md", gouache mode: no outlines, flat painted shapes, the shared gouache texture). The artwork photos sit on top as plain images: never textured, cropped, skewed or redrawn, shown whole at their own proportions.
- **TT and Lulu walk with you** (product owner, 15 Dec 2026: "add TT and Lulu, playing in the corridor; when you move forward they chase after you and keep up; lively, stretched-out, cute, natural, playful poses, same art style"). The two helper cats, drawn side-on in their approved style 3 art (Lulu the silver tabby with blue eyes and her red beret, TT the grey-brown tabby kitten in his necktie), live on the parquet at the bottom of the corridor. When you swipe or tap an arrow, they turn the way you go and run to keep up, Lulu ahead and TT chasing her; they drop behind a little and catch up, never leave the screen and never cover a photo or a wall label. When you stop, they play (product owner, 22 Dec 2026: "their moves are too uniform"): each stop starts one of four short scenes, taken in turn, and a long stop moves on to the next one: TT crouches, wiggles and pounces at Lulu's tail while Lulu stretches and swats back; both sit and look up at the art; Lulu washes her face with a paw while TT chases his own tail; Lulu settles into a loaf and TT sneaks up and bats at her. They are decoration, like the helper cats elsewhere: no words, no art facts, hidden from screen readers, and they never take a tap.
- **Motion:** the native scroll, the work sheet sliding up, the lifted work and the cats. Photos never move except with the scroll and the lift. The cats are the gallery's approved exception to "one loop per screen" (like the map's idle loops): they move only by `transform` on the cat and its parts (never on a textured shape), stop running as soon as they catch up, and their play loop pauses while the work sheet is open. Under reduced motion the cats sit still beside each other at the left of the corridor and the arrow buttons jump instead of glide.
- **Accessible:** the corridor is a labelled region; each room is a group named by its plaque; each work is one real button (at least 48 px) named by its title and state; "Previous work" and "Next work" buttons under the corridor; a polite live line says the current room ("Room 711 · 2 of 3 rooms").

### Motion and accessibility

- Motion follows "Motion": each museum's map draws its ink lines in once per browser session (about 1.3 s, tappable from the first frame; later visits to that museum's map in the same session show it drawn, and a visit to one museum's map never skips another's draw-in). Every museum's buildings draw in the way the Louvre's wings do: the black outlines trace themselves, then the colour fills in behind them, the map zooms to a tapped wing while the other wings fade, floors and rows rise in, the work's label sheet slides up. CSS `transform`, `opacity` and stroke drawing only; at most one loop per screen, except on the map (below); nothing waits for motion; artwork photos never move, scale or pan. Reduced motion follows the device setting.
- **Approved exception, the map only** (product owner, 14 Oct 2026: "keep everything; the mission is that the content stands out clearly"): Map A keeps all of its idle loops, the water shimmer, a passing boat, a few walking visitors, a glint on the Pyramid and the floating pin, so the map screen has more than one loop. They are small, pause while a wing is zoomed, and stop entirely under reduced motion, where the zoom is also instant. The chosen wing lifts only after the zoom has landed, so the two never move in the same frame. Every other screen keeps the one-loop rule.
- Real buttons, tap targets of at least 48 px (module and work rows 64 px or more, the whole row is the button), a visible ultramarine focus ring; rooms are headings; the label sheet is a dialog that takes focus and closes with Escape; the sticker book is one button with a spoken summary; French room names carry `lang="fr"`. "Met" chips use ink on gold, since white on gold is too faint.

### Build steps

Small PRs, each run and checked at phone width (390 and 320 px) before committing.

| Step | What | State |
|---|---|---|
| 0 | This spec, the "Boundaries" edit, the scope line in AGENTS.md and CLAUDE.md | Done |
| 1 | `content/modules.json` generated from `catalogue/modules.csv`, its types, and the content-check rules in "Catalogue file" | Done |
| 2 | Contents and module pages: status chips, placeholder tiles, the museum label sheet, "View at the Louvre" | Done |
| 3 | Cover as home: the route moves to `/start/`; the tab bar; the sticker book; a finished level returns to its module | Done |
| 4 | The map: one swappable map drawing, the wing pages and their floors; the Map tab and the cover's "Open the map" | Done |
| 5 | Motion for the new screens, with reduced motion | Done, except the seal stamp (no seal yet). The map's draw-once is remembered in memory for the browser session, not in `moments:v1` |
| 6 | Close-ups per work in modules; the trail keeps its all-five gate | Done |
| 7 | Recheck routine: `npm run recheck-records` and the 90-day warning; a person rechecks the records before a release | Done |
| 8 | Content in batches. Each work: record recheck, rights-checked photo, level, close-up round | In progress: 28 of 100 |
| — | Module gold seal, its one-shot stamp and `sealSeen` | Not built |
| 9 | Gallery walk: one painted corridor per module, entries from the module page and the wing's floor list | Done (15 Dec 2026) |

### Not in 0.6

- **A visit planner** waits: a "1-hour route" would promise walking times and open rooms we can't verify. Now that more than 20 levels exist, a "My visit list" sorted by wing, floor and room, with "check on the day", is the honest version; it needs the product owner's go.
- No turn-by-turn routes, no live open-room data, no in-app reduce-motion switch.

---

## 02 · CONTENT — content rules and data format

> All content is written in advance and checked by a person; the website only presents it.
> No AI is called at runtime.

### How to write

- Content is written in English.
- Talk like a friend telling you a story in front of the artwork: "you", short sentences, spoken style. A main-line passage is at most 45 words, a branch at most 40, a question at most 15.
- One level, one through-line. Each level follows one question about the work, and goes deep on it rather than listing facts.
- **Depth standard.** Conversational doesn't mean shallow. "Observe and describe" is the starting point, never the whole level. Across its questions, every level must cover, in plain spoken language:
  1. Context: the historical and political moment, and who commissioned, paid for or bought the work (or that nobody knows).
  2. Form, explained as why it matters: composition, space, light, colour, line, scale, viewpoint. Not "there is a triangle" but what the triangle does to you.
  3. Technique and materials: how it was physically made, and what that tells us.
  4. Iconography and sources: what the symbols mean and which earlier works or models it borrows from.
  5. Reception and afterlife: how it was received, displayed, restored, and how scholars' readings have changed.
  6. Real debates and open questions, presented as debates: name the positions (and a scholar or institution where possible), say what evidence each side has, and say what is still unknown.
  Shallow vs deep, for example: "Her hips tilt" (shallow) vs "Her weight sits on one leg so hips and shoulders tilt against each other: contrapposto, a Classical invention that makes stone look ready to step forward; her sculptor winds it into a spiral" (deep). The playbook has more examples and a depth check in its QA checklist.
- The first time a technical term appears, explain it in one plain sentence.

### Facts and sources

- **Two independent sources for every fact** a player sees: in a story line, a question, an option, a branch, a correction card, a takeaway, a voice line or a close-up. Two pages of one institution, or two texts repeating one author, are one source. All Louvre outlets count as one source group: the collection record, louvre.fr, Louvre publications and exhibitions the Louvre organises or co-organises.
- Only sources that were opened and read count, with the supporting passage logged in the work's research ledger. Wikipedia, blogs, tourist sites and AI output are leads, never sources.
- Anything that can't be sourced is written "TBD", never invented. Every fact is traceable to a source listed in the level's `sources`.
- **Contested points are taught only as "scholars disagree"**: name the positions and their evidence. They are never turned into right/wrong questions unless the evidence clearly favours one answer; otherwise the right answer is "nobody knows for sure" (or "scholars disagree") and the branches explain the positions. "Nobody can tell" is an option only where a source shows what evidence exists.
- Questions never ask about a value the sources disagree on (for example a statue's height when sources give different figures).

### Questions and options

- Each question's options play roles: the right answer, a near miss (a real neighbouring idea, e.g. chiaroscuro next to sfumato) and, where useful, a common myth. No filler or joke options.
- The right answer is not always in the same position: across a level, it moves.
- Nothing before the answer gives it away: story lines, narrator lines, crop alt text and close-up titles never contain or point to the answer of the question that follows.
- A wrong-answer branch first credits the instinct, then says plainly that it isn't right, and carries a `correction`: why the idea is tempting, what is actually true, and the evidence that settles it.
- After the branches, every path rejoins the same main-line passage (the merge line). Anything everyone must remember goes there, so every player sees it whatever they picked.

### Narrators and voices

- **Who narrates.** A known artist with a documented likeness narrates his own works, even when none of his words passes the quote rule. Today: Leonardo (Mona Lisa, The Virgin of the Rocks, Saint Anne, La Belle Ferronnière), Delacroix (Liberty, Sardanapalus), Géricault (the Raft), Veronese (the Wedding Feast at Cana, his quotes from his 1573 Inquisition testimony), Ingres (La Grande Odalisque), Jacques-Louis David (the Coronation, the Horatii, the Sabine Women), Caravaggio (the Death of the Virgin) and Titian (Woman with a Mirror). Another documented figure can narrate (speaker kind `person`): Baldassare Castiglione narrates his own portrait. Added with the December 2026 levels: Michelangelo (the Dying Slave, the Rebellious Slave), Canova (Psyche), Coustou (the Marly Horse), Barye (Lion with Serpent), Houdon (Diana), Puget (Milo of Croton), Botticelli (Venus and the Three Graces), Fra Angelico (the Coronation of the Virgin), Uccello (San Romano), Van Eyck (the Virgin of Chancellor Rolin), Rembrandt (Bathsheba), Rubens (the Disembarkation of Marie de' Medici), Poussin (the Arcadian Shepherds), Watteau (Pilgrimage to Cythera), Rigaud (Louis XIV) and Dürer (the Self-Portrait with a Thistle). **Lesly**, the museum guide, narrates every work whose maker is unknown, whose attribution is contested, or whose maker left no documented likeness: all the Greek, Cycladic, Etruscan, Roman and Persian works so far, the Pastoral Concert (Titian, long attributed to Giorgione) the Borghese Gladiator (signed by Agasias of Ephesus, of whom no likeness exists), and, among the December 2026 levels, every work without a maker's head, including those by Cellini, Cimabue, La Tour and Vermeer (no secure likeness). **From 24 Dec 2026 (product owner):** Lesly narrates only works whose maker is unknown or whose attribution is disputed. Every named artist gets a head, at least 80 to 90 of each museum's 100 levels: drawn from a self-portrait or a portrait made in the artist's lifetime where one exists, otherwise from a later portrait (such as the woodcuts in Vasari's 1568 Lives), and where no likeness survives at all, an **imagined portrait** in the dress of the artist's time and place, labelled "Imagined portrait" wherever the name shows (the list is `IMAGINED_PORTRAITS` in `src/lib/avatar-ids.ts`). When a question, a story line or a correction names another artist who has a head, that artist's small head and name show under the text (the name table is `src/lib/mentions.ts`; the level's own narrator is never repeated). The rule applies to every museum (the Louvre's named makers were switched on 24 Dec 2026). The artwork itself never speaks.
- **Lesly** (speaker kind `guide`, avatar `guide`) is our own character: a young museum guide, a calico cat dressed after Vermeer's Girl with a Pearl Earring, "a student at UVA". She talks about the work in the third person, limited to its documented history and the level's sourced facts; her lines are mostly looking prompts.
- **Voice lines** (optional, a few per level): a short line in a speaker's speech bubble, at most 25 words for an imagined line and 30 for a quote. Each voice matches the speaker's documented personality and never steps outside the sourced facts of the level. An artist only speaks about what he could have known in his lifetime (Leonardo can't comment on the 1911 theft). Wrong-answer branches can be voiced by another fitting person with a documented link to the work.
- **Imagined lines.** An artist's imagined line copies only his voice and tone: the first person, a confident maker talking to a visitor. Every fact in it meets the two-source rule and is one the level or its research ledger already sources; it puts no invented intention, opinion or feeling in his mouth on a contested point, and says nothing he could not have known. It carries the visible tag "Imagined voice · not his own words" (the same tag for every artist and person), has no quotation marks, and is never presented as a real quote. Lesly's lines carry "Imagined voice, built from sourced facts". The tag's pronoun follows the speaker: a woman speaker other than Lesly carries "not her own words", set by `"pronoun": "her"` on her entry in `speakers` (first used for Mary Cassatt at the NGA). `npm run check-content` fails an imagined line that contains quotation marks.
- **Real quotes.** Never invent things an artist said. A quote is used only when it is documented word for word in a published English translation, with an independent printing in the original language, at most 30 words, and its source cited on screen (`cite`) and in the level's `sources`.
- The voices are scripted and checked in advance; there is no live AI conversation.

### Content sample

The method for writing a level is in the [Branching Story Playbook](https://claude.ai/code/artifact/ff9f143f-3ac4-458a-8037-1c68ebbee5a8): how a level plays, writing rules, the production workflow and QA checklist, a script template, and the five trail levels. The [revised playbook with artist voices](https://claude.ai/artifact/HmaiNoKUVeHwC2YBZ8AZox) adds scripted artist voices, persona cards, the depth standard with shallow-vs-deep examples, the wrong-answer correction rules and a depth check in the QA checklist. Where the playbook and this spec differ, this spec wins.

### Data format

One JSON file per artwork in `content/`, numbered in the order the levels were built (`01-mona-lisa.json` … `28-capital-from-the-apadana.json`). A level is a set of nodes; each node is one passage or one question, linked by `next`. Below is the opening of the Mona Lisa level, which is also the model for tone:

```json
{
  "museum": { "id": "louvre", "name": "The Louvre", "city": "Paris" },
  "artwork": {
    "id": "mona-lisa", "title": "Mona Lisa", "artist": "Leonardo da Vinci", "year": "c. 1503–1519",
    "image": "/images/mona-lisa.jpg", "imageCredit": "Wikimedia Commons · Public Domain",
    "medium": "Oil on poplar panel", "dimensions": "79.4 × 53.4 cm",
    "museumUrl": "https://collections.louvre.fr/ark:/53355/cl010062370"
  },
  "speakers": {
    "leonardo": { "name": "Leonardo da Vinci", "kind": "artist", "avatar": "leonardo" }
  },
  "lessons": [{
    "id": "mona-lisa-1", "order": 1, "title": "A face that seems to think", "start": "n1", "narrator": "leonardo",
    "nodes": {
      "n1": { "type": "story", "text": "Forget she's famous for a moment. A woman sits close to you, nearly life-size, her body turned slightly away. No crown, no halo. Then her eyes come round to meet yours.", "next": "q1",
              "voice": { "speaker": "leonardo", "kind": "imagined", "text": "Before you judge her, look. Her body turns one way, and her eyes come round to you. Living people move like that." } },
      "q1": { "type": "question", "text": "Where did your eye land first?",
              "choices": [ { "label": "Her eyes", "next": "b1a" }, { "label": "Her mouth", "next": "b1b" }, { "label": "Her hands", "next": "b1c" } ] },
      "b1a": { "type": "branch", "text": "Most people start there. Her eyes are on you, but her body hasn't finished turning. It's as if she sat down, then turned to hear what you were saying.", "next": "n2" },
      "b1b": { "type": "branch", "text": "The famous smile. Keep it in mind: in a minute you'll try to find exactly where it starts, and you won't be able to.", "next": "n2" },
      "b1c": { "type": "branch", "text": "Good eye; few people start there. Her hands rest one on the other, calm and heavy. They'll come back later, because they hide one of Leonardo's techniques.", "next": "n2" },
      "n2": { "type": "story", "text": "Here's why she feels alive: her face and body don't turn quite the same way. Now try something. Point to the exact spot where the shadow at the corner of her mouth ends.", "next": "q2" }
    },
    "takeaway": "Chiaroscuro makes her solid; sfumato keeps her edges soft. Together they make a face that seems to be thinking.",
    "sources": ["https://collections.louvre.fr/ark:/53355/cl010062370"]
  }]
}
```

There are only three node types: `story` (main line), `question` and `branch`. A `story` may lead to another `story` (up to three screens of main line between questions); the merge line is the first story after the branches. An option can carry `"correct": true`; questions with no right answer leave it out.

Optional fields (a file without them still works, and the app must not require them):

| Where | Field | What it holds |
|---|---|---|
| `artwork` | `medium`, `dimensions`, `museumUrl` | The museum label next to the photo: medium, size as the Louvre records it, and the work's page on collections.louvre.fr ("View at the Louvre →") |
| top level | `speakers` | Who can speak in this file, by id: `name` (shown under the head), `kind` (`artist`, `person` for another documented figure, or `guide` for Lesly), `avatar` (id of the hand-drawn SVG: a painted head, or a doodled object for living artists; the ids are listed in `src/lib/avatar-ids.ts`, and the content check fails a speaker whose avatar has no drawing), optional `pronoun` (`his` by default, `her` for a woman speaker, used in the imagined-voice tag) |
| `lessons[]` | `narrator` | Speaker id of the level's main narrator, shown on the trail, the chapter row and the level page. Missing means no head |
| `branch` node | `correction` | For wrong-answer branches: `tempting` (why the idea is tempting, at most 30 words), `truth` (what is actually true, at most 35), `evidence` (the detail in the work or the documented fact that settles it, at most 35), optional `kind` (`near-miss` or `myth`, which sets the default heading "Close, but not quite" or "Not quite: a popular idea, but wrong") and optional `verdict` (a custom heading, at most 6 words). Shown as an ink-lined paper card under the branch text, with handwriting labels "Why it's tempting", "What's actually true", "How we know"; never red. The content check warns when a wrong choice (in a question that has a right answer) leads to a branch without one |
| `story` / `branch` node | `voice` | One line in a speech bubble beside the speaker's head: `speaker` (an id from `speakers`), `text` (at most 25 words; a quote at most 30), `kind` (`imagined` or `quote`). A `quote` also needs `cite` (short attribution shown under the bubble, e.g. "Letter to his brother, 28 Oct 1830") and `source` (URL, also listed in the level's `sources`) |
| `story` / `branch` / `question` node | `section` | For a long scroll (a handscroll metres long): `{ "image", "label" }`, the crop of the part of the scroll this screen talks about, under `public/`, and what it shows (also its alt text). The screen shows that crop full width, enlarged, with "Section: label" under it, in place of the level photo (the museum label shows on the level's first screen only); tapping opens it full screen like the photo. A question and its branches carry the same section. Screens without one show the level photo. The content check warns when a section's crop is missing from `public/` |
| `story` node | `letter` | "Open the letter" (Van Gogh Museum): `postmark` (lines, e.g. `["Arles", "16 Oct", "1888"]`), `to` (written on the envelope), `quote` (the excerpt, at most 30 words, under the quote rule), `cite` and `source` (also in the level's `sources`). The screen shows a closed envelope; its Continue appears once the letter is opened |
| `story` node | `spot` | "Find it in the painting": `say` (the words that name the thing), `box` (`x`, `y`, `w`, `h` as fractions of the level photo) and `found` (shown once found). The photo shows full width; a tap inside the box (with a small margin) finds it, and after three misses the place is shown. Continue appears once it is found |
| `story` node | `compare` | "Then and now": `then` and `now`, each `{ "label", "color" }` (a `#rrggbb` chip), only where two sources document the change; the screen says the chips are not a reconstruction |
| `story` node | `quiet` | `true` on a screen about his illness or death (Van Gogh Museum, "06"): the text alone on a calm grey panel, with no head, no voice, no task and no motion; it cannot carry `voice`, `letter`, `spot` or `compare` |
| `question` node | `ask` | `"predict"` heads the question "What happened next?"; the right answer is the documented outcome |
| question choice | `chip` | A `#rrggbb` colour chip shown beside the option's label |

The node's `text` stays the friendly narration shown in print; `voice.text` is the speaker's own line, shown in handwriting in the bubble. An `imagined` voice always shows its tag under the speaker's name (see "Narrators and voices"); a `quote` shows quotation marks and its `cite`. Nodes without `voice` show the narrator's head with no bubble. In 1.0, `story` and `branch` nodes gain an `audio` field pointing to that passage's audio. This structure maps one-to-one onto the 1.0 database tables, so upgrading is an import, not a rewrite.

Every level and close-up file also has an entry in `content/README.md`: what was built, from which research, and the checks run.

### Challenge files

One file per artwork in `content/challenge/`, named like the level files (`01-mona-lisa.json`). It uses the same lesson and node format as a level, with these differences:

| Where | Field | What it holds |
|---|---|---|
| top level | `artworkId` | The level file's `artwork.id`; title, museum label, credit and speakers come from that file |
| top level | `zoomImage` | The reference image: `file` (Commons file name, or the museum's image id), `commons` (its Commons file page) or, for a museum's own open-access image such as the NGA's CC0 images, `source` (the work's page on the museum's site), exactly one of the two; `width` and `height` in pixels, `licence`, `credit`, and `overview` (path of the "see where" image under `public/`) |
| `lessons[]` | `kind`, `unlock` | `"challenge"` and `"all-base-levels"` |
| `lessons[]` | `roundSize` | Questions per play, 1 to 4 |
| `lessons[]` | `pool` | Ordered intro-node ids of the questions in the rotation. Replaces `start` |
| `lessons[]` | `held` | `[{ "start", "why" }]`: sourced questions kept out of the rotation, with the reason |
| `lessons[]` | (no `takeaway`) | The cleared page shows the round's merge lines instead |
| `story` / `question` node | `zoom` | `{ x, y, w, h, label, image }`: the normalized box, a description that doubles as alt text, and the crop's path under `public/`. The same on a question's intro and question node |
| `question` node | `sources` | `[{ "title", "url" }]`: the question's sources as players see them under the merge line |
| `choices[]` | `role` | `"right"`, `"near-miss"`, or `"myth"` for an approved exception |
| merge node | (no `next`) | The player goes on to the round's next question, or the cleared page |
| top level | `review` | Per question node id (`c1q`, …): `extends` (`nodes` in the level file, `concept`), `framing`, `what_you_learn`, `regionSources` and `choiceSources` (title, URL, the exact quoted passage, a translation marked "our translation" if not English, what it supports; `choiceSources` keyed by wrong-branch id), `confidence`, `notes`, `quoteCheck` and `cropCheck` (when and how quotes and crop were checked), and `exception` where an approved exception (a `myth` option) applies. Ignored by the app: it is the audit trail |

Node ids per question: `cN` intro, `cNq` question, `cNa`/`cNb`/`cNc` branches in option order, `cNm` merge. `npm run check-content` also checks challenge files: 3 options with one `right` and two wrong (`near-miss`, or `myth` where approved); a `correction` and a `choiceSources` entry for every wrong option; at least one `regionSources` quote; a `zoom` inside 0–1 on intro and question, the same on both, and its crop file in `public/`; every branch leads to the question's merge line; the word caps; `roundSize` from 1 to 4 and a pool at least that long; every play the rotation can show timed (a warning over 144 s), with the work's level plus its heaviest play within 10 minutes; and every node named in `review.extends` exists in the level file.

### Catalogue file

One file, `content/modules.json`, holds the catalogue: the wings, the 15 modules, the appendix, and for every work its place, display status and the date checked. Level files don't change: a work is linked to its level by `levelId`, and the level file's `artwork.id` equals the work's `id`. It was generated once from `catalogue/modules.csv` (verified rows only; display notes from `catalogue/top-100.csv`) and is now edited by hand. A shortened example:

```json
{
  "museum": "louvre",
  "wings": [
    { "id": "denon", "name": "Denon", "floors": [-1, 0, 1] },
    { "id": "sully", "name": "Sully", "floors": [-1, 0, 1, 2] },
    { "id": "richelieu", "name": "Richelieu", "floors": [-1, 0, 1, 2] }
  ],
  "modules": [
    {
      "id": "09", "slug": "italian-high-renaissance-venetian-masters",
      "title": "Italian High Renaissance & Venetian Masters", "status": "open",
      "works": [
        {
          "id": "mona-lisa", "title": "Mona Lisa", "artist": "Leonardo da Vinci", "date": "1503–1519", "medium": "Oil on poplar panel",
          "department": "Paintings", "inventory": "INV 779",
          "location": { "wing": "denon", "floor": 1, "room": "711", "roomName": "Salle des États" },
          "display": "on-display", "checkedOn": "2026-10-13",
          "museumUrl": "https://collections.louvre.fr/en/ark:/53355/cl010062370",
          "levelId": "mona-lisa-1"
        },
        {
          "id": "la-belle-ferronniere", "title": "La Belle Ferronnière", "artist": "Leonardo da Vinci", "date": "c. 1490–1497", "medium": "Oil on walnut panel",
          "department": "Paintings", "inventory": "INV 778",
          "location": null, "display": "not-on-display",
          "displayNote": "Record: current location \"non exposé\".",
          "rowNote": "On loan to the National Art Center, Tokyo, 9 Sep – 13 Dec 2026.",
          "checkedOn": "2026-10-13",
          "museumUrl": "https://collections.louvre.fr/en/ark:/53355/cl010062372",
          "levelId": "la-belle-ferronniere-1"
        }
      ]
    }
  ],
  "appendix": { "id": "beyond", "slug": "beyond-the-15", "title": "Beyond the 15", "works": [] }
}
```

| Where | Field | What it holds |
|---|---|---|
| top level | `wings` | `id`, `name`, and the `floors` the catalogue uses in that wing |
| `modules[]` | `id`, `slug`, `title` | `"01"` … `"15"` (the module number, also its route), a URL-safe name and the title |
| `modules[]` | `status` | `"open"`, or `"rooms-closed"` with `closedNote` and `checkedOn` (module 11) |
| `modules[]` | `careNote` | Optional: one gentle line at the end of a chapter that touches on illness or death, pointing to support (Van Gogh Museum chapters 03–05, "His illness and death") |
| `modules[]`, `appendix` | `works` | The works, already in module order (see "Order") |
| work | `id` | Unique across the file; for a work with a level, the level file's `artwork.id` |
| work | `title`, `artist`, `date`, `medium`, `department`, `inventory` | The museum label, as the record gives it (`artist` holds the culture when the maker is unknown; `medium` is the record's materials and technique in English, or "TBD" when not confirmed) |
| work | `titleFr` | Optional: the record's own French title, when it differs from `title`; shown on the label sheet with `lang="fr"` |
| work | `location` | `{ wing, floor, room, roomName? }`; `room` is a string ("711"), or `null` with `place` for a spot with no room number ("Escalier Mollien (upper)"). `null` when the work is not on display, on loan or by appointment only; kept for `room-closed` |
| work | `display` | `on-display`, `restricted`, `tbd`, `room-closed`, `not-on-display`, `on-loan` or `appointment-only` |
| work | `displayNote` | For any `display` other than `on-display`: the reason, in the record's own words where it has them |
| work | `rowNote` | Optional, only for a work not on view: the reason in plain player-facing words, shown on the chapter row under the chip. Left out when it would only repeat the chip ("Not on display", "On loan"); every fact in it is sourced like any other |
| work | `checkedOn` | The date the record was checked, `YYYY-MM-DD` |
| work | `museumUrl` | The collections.louvre.fr record, or `null` for a work with no Louvre record (the Gallery of Five Continents works carry Musée du quai Branly inventory numbers) |
| work | `levelId` | Optional: the lesson id of the work's level (`"mona-lisa-1"`). Missing means "Coming soon" |
| work | `note` | Optional editorial note on the placement, for people; not shown to players |

Label format, the same in level files (`artwork.artist`, `artwork.year`) and the catalogue (`artist`, `date`): years as BC and AD, never BCE or CE; circa as "c. " with a space; a maker who is unknown is named by the culture the record gives ("Greek, Hellenistic period"), never "Unknown" or "Anonymous". Only the formatting is fixed; the values stay the record's.

`npm run check-content` also checks the catalogue: every work in exactly one module or the appendix (ids unique); every label field present (`medium` may be "TBD"), and `titleFr`, when given, different from `title`; every `levelId` names an existing lesson whose `artwork.id` equals the work's `id`, and every level file's artwork is in the catalogue; module ids `01`–`15` in order, each once; `location` well formed (a known wing, a floor that wing lists, a room of digits or `null` with a `place`; `null` only for off-view works); works in module order (on view by room number, then on view without a room number, then not on view); `display` from the list, with `displayNote` when not `on-display`; `rowNote`, when given, is text and only on a work not on view; `checkedOn` a real date, with a warning when it is more than 90 days old.

**Other museums' catalogues** (`content/<museum>/modules.json`, named by `catalogue` in `content/museums.json`) use the same format, with the museum's own place words. `wings` are the museum's buildings or wings (the NGA's West and East Buildings), and a wing may give `floorNames`, the museum's own name for each floor it lists (`{ "0": "Ground Floor", "1": "Main Floor" }`); without them a floor shows as "Floor 1", as at the Louvre. The top level may give `roomWord` (`{ "one": "Gallery", "many": "Galleries" }`, default "Room"/"Rooms"), and a room number may end in one capital letter ("50A", "103C"), ordered after the plain number. The modules are numbered `01` up to however many topics the museum's site gives (the Louvre keeps exactly 15), and the appendix is optional: a museum without one shows no "Beyond" page. `museumUrl` must start with the museum's `recordUrlPrefix` from the registry. A museum's book is built once its catalogue is set; it opens from the world map only when its `status` is `live`. The NGA's 100 works and 11 topics (catalogue v2, approved 22 Dec 2026, every work with a CC0 image) are in `content/nga/modules.json`, all on view when checked on 22 Dec 2026; the NGA's levels and close-up rounds live in `content/nga/` and `content/nga/challenge/`.

---

## 02 · CONTENT PIPELINE — how a work becomes a level

New levels arrive in research batches, in the order the product owner picks from `catalogue/top-100.csv` (finish a chapter, keep the route compact, mix materials and periods). The research and planning files live in the shared project folder, outside this repo; the repo receives only the finished level, close-up, photo and catalogue entry.

1. **Research in.** For each work the product owner sends a research file written to the research brief (`research/brief/RESEARCH_BRIEF.pdf`): bilingual memos, a source list and a claims ledger.
2. **Review.** Every claim is checked against two independent sources that were actually opened (the Louvre record first, via its ark URL plus `.json`); errors are fixed, what can't be verified becomes "TBD", and each work gets a change log (`research/works/<slug>/REVIEW.md`) and a checked ledger (`ledger.json`).
3. **Batch PDF.** The batch is compiled into one bilingual PDF with every edit highlighted, for the product owner to read (`research/batches/batch-NN/`).
4. **Question plan.** `content-plans/<slug>/QUESTIONS.md`: the label, the narrator, as many questions as the sourced content holds (at least 3), every screen with its ledger claim ids, what is kept out and why. If the ledger can't support 3 sourced questions, more research comes first; the level is never padded. It follows "Facts and sources" and "Questions and options"; it does not wait for approval.
5. **Narrator.** A named maker gets a painted head (traits sourced in `content-plans/artist-voices/<NAME>_HEAD.md`, or in `scripts/art/gen_art.py`), from a documented likeness, a later portrait, or, with none, an imagined portrait in period dress labelled as such; Lesly narrates only unknown or disputed makers.
6. **Photos first.** All the batch's photos are fetched and rights-checked before any level is built (`images/<slug>/` with `credit.json`, and a row in `images/INDEX.md`): public domain or CC0, never credited to the Louvre or the RMN. The one exception is in "Image rights" below.
7. **Build.** One pull request per work, stacked in order when they touch the same files: the level file, the challenge file and its crops, the photo, the work's `levelId`, a `content/README.md` entry. Each passes `npm run check-content`, `tsc --noEmit` and the build, and is played through at 390 and 320 px before it is opened.
8. **Merge and verify.** The product owner merges in order; the deploy runs; each new level is played on the live site and the research progress tracker is ticked.

---

## 03 · DESIGN — doodles and painted heads on a beige page, real art in the frames

Fresh, light and playful, like a child's sketchbook left open in a museum. Two references work together:

- **Doodles and handwriting** (the hand-drawn museum videos and HeyTea posters Steven shared): the interface is drawn with one black ink line, a little crayon colour and childlike handwriting.
- **After Hours** (a MoMA artists project by @llleahb, from the screen recording Steven shared): flat painted artist heads, a warm page, one ultramarine accent, and the real artwork photo beside a museum-style label.

They don't compete because each has its own job: **ink doodles and handwriting are the chrome, painted heads are the characters, photos and labels are the museum.** The artworks stay exactly as they are: always the official photograph, never drawn.

**Three layers, never mixed:**

- **Doodle layer (the chrome):** buttons, the level route, icons, small stickers, headlines, speech bubbles and frames. One black ink line, one stroke weight, slightly wobbly, plus a little crayon colour. Text that is "spoken" (headlines, questions, options, buttons, speech bubbles) is in handwriting.
- **Character layer (the narrators):** each speaker is a flat gouache-painted head in the approved style of the project files' `design/STYLE_GUIDE.md` (product owner, Dec 2026): no outlines, flat painted blocks roughened by one shared gouache texture filter, bean eyes, a small red mouth, and the person's documented traits exaggerated (hair, beard, hat, collar, hair colour, skin), each head drawn from that person's most widely known portrait with the source recorded in `src/doodles/avatars.tsx`. A head sits inside a hand-drawn ink circle on the beige "stage" under the artwork and talks in a hand-drawn ink speech bubble; the line belongs to the frame and the bubble, never to the head. Heads are hand-typed SVG (shapes generated by `scripts/art/gen_art.py` into `src/doodles/art-data.ts`). Lesly, the museum guide: a calico cat dressed after Vermeer's Girl with a Pearl Earring, in the same style (our own drawing): a blue headwrap with a yellow tail, orange and black patches, and a pearl earring, with eyes, nose and pearl enlarged to read at 32 px; never a drawing of the artwork or an object standing in for it. Living artists (from later museums) get a doodled object instead of a face.
- **Artwork layer (the museum):** the public-domain photo of the work on a plain white mat, straight edges, no filters, nothing drawn over it. Beside or under it, a small museum-style label in print type with straight edges: artist, title, year, medium, size, and "View at the Louvre →" linking to the work's page on collections.louvre.fr. Zoom-ins are crops of the same original photo, never redrawn.

> **Don't:** draw, trace or "cute-ify" an artwork; let a doodle, head or bubble overlap an artwork or its label; outline the painted heads; copy After Hours' own drawings (ours are drawn for this project); use AI-generated illustrations (doodles and heads are drawn by a person); glossy gradients, stacked shadows, screens full of emoji.

Style mockup: https://claude.ai/artifact/4bXH7X41KuFCAuQ1L4D49x

### Colours

| Use | Colour | Value |
|---|---|---|
| Page background | Warm beige off-white | `#F5F0E6` |
| Stage under the artwork, where heads sit | Deeper beige | `#ECE4D3` |
| Mat around the artwork, label card, speech bubbles | Paper white | `#FFFDF8` |
| Doodle line and body text | Ink | `#1F1F1F` |
| Secondary text | Warm grey | `#6E6A63` |
| The one accent: main button, current level, selection | Ultramarine | `#2A3F8F` |
| Done, streaks | Gold-brown | `#B08D57` |
| Dividers, card and label borders | Light warm grey | `#E2DACB` |
| Crayon touches inside doodles only (stickers, a scribble under a headline) | Crayon yellow, crayon coral | `#F2C14E`, `#E8836B` |

Ultramarine is the only accent, so it always means "this is the thing to tap" or "you are here". It has a story: in the Renaissance it was ground from lapis lazuli, cost more than gold, and was often used for the Virgin's robe. Crayon colours stay inside doodles and never mark a state. The painted heads may use their own playful colours. Wrong answers are never shown in red; plain text explains them.

### Type and layout

- Handwriting for voice: headlines, questions, answer options, buttons, route labels and speech bubbles use a childlike hand font (Gaegu, Google Fonts). Later it can be replaced by real children's handwriting, as HeyTea does.
- Print for reading: story and branch text, the museum label, the "imagined voice" tag and sources use a clean rounded sans-serif (Nunito, Google Fonts), so longer passages stay easy to read.
- Designed for a phone (checked at 390 and 320 px); on desktop, content is at most 640px wide, centred.
- Body text 17px, line height 1.7; buttons at least 48px tall for one-handed use.
- Buttons and answer options are hand-drawn ink pills with handwriting labels: the main action filled ultramarine with white text, others paper white with the ink line; the selected option gets an ultramarine line.
- The trail is a squiggly ink line; each level node is its narrator's painted head in an ink circle. Done gets a gold-brown tick, the current level an ultramarine ring and "Start" ("Continue" once it has been left mid-way), locked levels are faded.
- Artworks and their labels get no rounded corners and no filters. Doodle shapes, heads and bubbles may be wobbly and rounded; artworks never are.
- Doodles are simple SVG line drawings, hand-drawn, one stroke weight. Heads are flat SVG shapes drawn by a person, friendly rather than accurate portraits.

### Motion

From the approved plan (project files, `animation/PLAN.md`, and its demo) and the product owner's decisions on it. Built in plain CSS in `src/app/motion.css` (the map's own in `src/app/map.css`).

Motion copies the language of After Hours (heads that rise into place, a quiet idle float, the speaker lifting while it talks, a bubble that comes from the speaker), never its drawings and never its streamed text.

- **Only the doodle chrome and the narrator heads move.** The artwork photo, the close-up crops, the "see where" thumbnail and the museum label never move, scale, pan, re-render, change filter or get anything drawn over them.
- **Nothing waits for motion.** Text appears complete, the whole line at once (no typing effect, no "typing…" dots); buttons work from the first frame; screen changes happen on tap. Added waiting time per level: 0 s.
- **Right and wrong are told by the narrator, never by red:** a small hop and three ink strokes for a right answer, a thoughtful head tilt for a wrong one (then the correction card rises as one block), and Lulu takes a bite of the baguette either way. Questions with no right answer get no reaction.
- **Where it moves:** on a level or challenge screen, the narrator rises into place on the first screen of a visit (or when a new speaker takes over), floats 2 px while you read, and lifts and chatters while its bubble is new, its mouth opening and closing; on a question screen the question is the narrator's spoken line, so the narrator talks the same way while the question is new (no bubble, no extra words); options rise in quickly one after another. Close-up rounds use exactly the same head motion; the crops stay as still as the photos. On the level-cleared page the narrator hops once above the stars, which pop in, and the underline draws itself. On the trail, the level just finished gets its tick and the route to the next level draws itself once; only the current level's head floats; a tapped locked level wiggles its padlock. On the first visit after all five trail levels, the Close-Up Challenge unlocks once: the magnifier turns ultramarine, the padlock opens and the line reads "Close-ups unlocked."; on later visits that line is gone.
- **Small and calm:** 2 px idle float, moves of at most 7 px, 150–700 ms one-shots; at most one looping movement per screen (plus a blink; the map and the gallery walk's cats are the approved exceptions); no confetti, shake or flashing.
- **Reduced motion:** the app follows the device's "reduce motion" setting (no in-app switch). Then nothing moves; things that appear fade in 150 ms at most, and drawn lines are shown already drawn. Everything reads and works the same.
- **Built with CSS** (`transform`, `opacity` and the stroke drawing of ink lines), no animation library. Heads animate through named layers (`head`, optional `eyes`, `mouth-closed`/`mouth-open`), so a hand-drawn head drops in without code changes. The layer contract is in `animation/PLAN.md` §4 in the project files: every head (the artists and the guide) comes with eyes and closed and open mouths, and the mouth swaps while the head talks; doodled objects (later living artists) need no eyes or mouth.
- **Saved progress is untouched.** The one-shot moments are remembered in one extra localStorage key, `louvre-before-you-go:moments:v1`; losing it only replays or skips a moment.

### Reference products

| Reference | Learn from | Don't copy |
|---|---|---|
| Duolingo | Level route, a little every day, small celebration on clearing a level | Saturated colours, a single mascot |
| After Hours (@llleahb, MoMA artists project) | Flat painted artist heads, warm quiet page, one blue accent, label card beside the real artwork, artists talking in bubbles | Their drawings themselves, and the live AI chat mode (we don't use AI at runtime; our artist voices are scripted and sourced in advance) |
| HeyTea posters | Childlike handwriting and loose doodles; fresh and relaxed | Drawing over the product itself (for us: the artwork) |
| Google Arts & Culture | Large artwork images, zooming into details | Pages that are too dense |
| Louvre collections site<br>`collections.louvre.fr` | Restrained layout, how artwork information and labels are written | Archive-style stacks of fields |

---

## 03 · TECH — technical plan

One rule for every choice: common, free, and maintainable later by someone who doesn't code. Code lives on GitHub, and pushing code deploys it: GitHub Pages until 1.0, then Vercel once there is login and a database.

| Layer | Choice | Now (0.5–0.6) | 1.0 |
|---|---|---|---|
| Front end | Next.js (App Router) + TypeScript + Tailwind CSS | Yes | Yes |
| Code repository | GitHub | Yes | Yes |
| Hosting and deploy | GitHub Pages → Vercel, both deploy on push | GitHub Pages | Vercel |
| Content | JSON files under `content/` | Yes | Imported into Supabase by script |
| Audio | After the text is final, generate mp3s offline with an English TTS tool, one voice throughout | No | Stored in Supabase Storage |
| Progress | Browser localStorage | Yes | Supabase after login; localStorage when not logged in |
| Database, login, file storage | Supabase | No | Yes |
| Artwork images | Public-domain or CC0 images from Wikimedia Commons | In `public/images/` | In Supabase Storage |
| Analytics | Vercel Analytics | No | Yes |
| Domain | The free default address first | `leslylou0457.github.io/louvre-before-you-go` | `xxx.vercel.app`, custom domain optional |

> **No database until 1.0; publish on GitHub Pages.** One less service is one less thing to break. The site is fully static: Next.js static export (`output: 'export'`, with `basePath` set to the repo name), and GitHub Actions (`.github/workflows/deploy.yml`) runs `npm run check-content`, builds and publishes on every push to `main`. There is no pull-request CI, so every PR is checked by hand before it is opened (`npm run check-content`, `npx tsc --noEmit`, `npm run build`). Use `npm run dev` to preview locally.

### 1.0 Supabase tables

| Table | Stores | Key fields |
|---|---|---|
| museums | Museums | id, name |
| artworks | Artworks | museum_id, title, artist, year, image_url, image_credit |
| hotspots | Info points on an artwork | artwork_id, x, y, text |
| lessons | Levels | artwork_id, order, title, takeaway, sources |
| nodes | Story nodes | lesson_id, type, text, next_node_id |
| choices | Question options | node_id, label, correct, next_node_id |
| progress | User progress | user_id, lesson_id, completed_at |

- Content tables are readable by everyone; `progress` is readable and writable only by its owner (RLS on).
- Login by email magic link, no passwords.
- Streak days are computed from `progress` completion dates, not stored separately.
- Keys live in Vercel environment variables, never in the repository.

Cost: the site and database stay within free tiers. Only two things may cost money: generating 1.0 audio (one-off) and a custom domain.

---

## 03 · DONE & SCOPE — when these are done, it's done

Every item can be ticked, no gut feeling. When all are ticked, the version is done. The product owner ticks them.

### 0.5 acceptance

- [ ] All 5 artworks, 5 levels and 25 questions live; every fact checked and sourced
- [ ] On a phone, each level finishes in about 5 to 8 minutes; one work (level plus close-up round) within 10 minutes; the whole Close-Up Challenge (5 rounds) within 12 minutes
- [ ] Close the browser and reopen it: progress is still there
- [ ] Leave a level mid-way and reopen it: it continues from the same question
- [ ] 3 people who didn't help build it play it; at least 2 finish all 5 levels without prompting
- [ ] Published on GitHub Pages with a public link that opens on a phone, with page screenshots good enough to show
- [ ] Adding one new JSON file, without changing code, adds one more artwork

Status, 19 Oct 2026: everything except the playtest is built and live, and the content check passes the time budgets. The playtest (project files, `playtest/KIT.html`: three testers, a beginner, a casual visitor and an art fan) has not been run yet.

### 0.6 acceptance

- [ ] All 100 works in the catalogue appear, each in exactly one module or the appendix, and `npm run check-content` passes
- [ ] Every module opens from the contents page within two taps, and every module with works on view also from the map
- [ ] Every work not on view shows its reason and the date checked, and is listed last in its module
- [ ] A player with 0.5 progress keeps every tick and saved place
- [ ] The five trail levels play both from their modules and from the "Start here" trail
- [ ] On a phone every new page works without horizontal scrolling, and the map is never the only way in

Status, 19 Oct 2026: the framework is live and these items are built; still open from the 0.6 spec are the module seal and the content of build step 8 (28 of 100 works playable).

### 1.0 acceptance

- [ ] Each of the 5 trail artworks deepened to 5 levels, 25 levels live, all checked and voiced
- [ ] Deployed to Vercel with a public link
- [ ] Finishing an artwork's 5 levels unlocks its artwork card, and every info point on the card opens
- [ ] After login, progress carries over to another device
- [ ] Of 10 playtesters, at least half come back on their own and play on 3 or more days in the first week
- [ ] Monthly running cost is $0

> **The playtest item matters most: people come back on their own.**
> Duolingo works not because it has lots of content, but because you want to open it again tomorrow.

### Boundaries: none of these versions does these

One principle covers most boundaries: content is written in advance and checked by a person; the website only presents it.

| Not doing | Why |
|---|---|
| On-site guiding, identifying artworks from photos | The product is only for before the trip; general AI chat can already identify artworks from photos |
| Real-time AI-generated content or audio | Every use calls an API, which is costly, and the content can't be checked in advance |
| Talking with the artist (AI playing Leonardo) | Uses lots of tokens and easily invents things that never happened; to be tested separately later. Scripted artist voices, written and source-checked in advance, are fine (see "Narrators and voices") |
| 3D walk-throughs, turn-by-turn routes, live open-room data | The product is for before the trip. A schematic map for finding modules and a schematic 2D gallery walk for meeting the works room by room are in scope (see "The map" and "Gallery walk"); on-site guiding is not |
| Museums beyond the five in "05 · Five museums" | The Louvre was done thoroughly first; the four planned museums come one at a time |
| An in-depth academic edition | Target users are beginners, not scholars. Professional depth in plain language is in scope (see "Depth standard"); footnotes, jargon and exhaustive coverage are not |
| App, payments, comments and community | Not needed now |

> **Image rights:** use only public-domain or CC0 images of artworks (for a sculpture the photographer's own licence counts, so it must be CC0 or public domain), and credit the source on the "About and sources" page. No AI-generated "copies" of artworks.
>
> **Exception, the Louvre's own photo (product owner, 21 Dec 2026):** when no public-domain or CC0 photo of a work exists anywhere after a full search, the level may use the medium-format photo from the work's collections.louvre.fr record. Its terms of use (article 4.1.1.2 a) let anyone re-use those photos of public-domain works free of charge in digital educational publications, provided the photo credit is shown exactly as on the record, with a permalink to the record. So the level's `imageCredit` copies the record's credit, and the About page links the record instead of a Commons page. It only covers this free, non-commercial site: any commercial use would need a paid licence from GrandPalaisRmn. Used for: the Palissy basin (MR 2295).

---

## 04 · NEXT — 0.6 content, then 1.0

**Now (0.6, build step 8):** keep adding works in batches through the content pipeline until all 100 works in the catalogue have a level and a close-up round. Next in line: Diana of Versailles (the last work on view in Chapter 05) and the Mesha Stele (Chapter 02), or the Seated Scribe as the first Egyptian work. Then the last 0.6 items: the module seal, and the 0.5 playtest.

**1.0** only changes content and adds features. The plan below was written for the five trail artworks before the museum framework existed; how far it applies to the other works is an open question for the product owner.

| | Now (0.6) | 1.0 | Later |
|---|---|---|---|
| Museums | The Louvre | The Louvre | Five museums on a world map (see "05 · Five museums") |
| Artworks | 100 in the book, 28 playable, growing | The trail's 5, each deeper; the book keeps growing | More museums |
| Levels | 1 per playable work | 5 per trail artwork, 25 in all | — |
| Entry point | Cover, contents, map, chapters, the "Start here" trail | The same, with the trail in sections by artwork, 5 levels each | Choose a museum, set a departure date, countdown route |
| Hosting | GitHub Pages, public link | Move to Vercel (for login and database) | Custom domain |
| Audio | None, text only | Main line and branches read aloud, auto-play, with pause, replay and mute; questions and options not read | — |
| Artwork card | None | Unlocked after an artwork's 5 levels: large image + 2–3 tappable info points | — |
| Animation and effects | Narrator heads and doodle chrome, restrained (see "Motion") | Lip-sync to audio, artwork cards | — |
| Progress | Saved in the browser | Optional email login, progress across devices; daily streak | Daily reminders |
| Database | Not needed | Supabase | Supabase |

### 1.0 goes deeper: each trail artwork grows from 1 level to 5

Five levels are five angles on the same work. Mona Lisa as an example (sample only; the product owner's final version decides):

| | Angle | A sample question |
|---|---|---|
| 1 | Look first | Where did your eye land first? |
| 2 | Is she smiling? | Do you think she's smiling? Why can't you be sure? |
| 3 | The man who painted her | Why did Leonardo dissect human bodies? |
| 4 | The woman in the picture | Who do you think she is? |
| 5 | The painting's fate | It was stolen in 1911. Guess who took it? |

### Open questions: the default in brackets is what ships until the product owner decides

- What is the official name? (For now: Louvre Before You Go; with five museums, "Museum Before You Go" as the umbrella, see "05 · Five museums")
- How far does the 1.0 "five levels per work" plan reach beyond the five trail works? (Default: the trail works only, as written)
- Mona Lisa's date: the level label says "c. 1503–1519", the catalogue keeps the record's "1503–1519". (Default: both as they are)
- "BCE" still appears inside some Venus de Milo and Winged Victory story and option text, while labels use BC. (Default: unchanged until decided)
- Narrator for works with a known maker but no likeness or a contested attribution: the Borghese Gladiator (Agasias) and the Pastoral Concert. (Default: Lesly)
- La Belle Ferronnière: kept as `not-on-display` with the Tokyo loan in its `rowNote`, rather than `on-loan`. (Default: as is)
- Label wording for the batch 3 and 4 works, e.g. "Cycladic, Early Bronze Age" (Head from Keros) and "Achaemenid Persian, Susa" (Frieze of Archers, Capital from the Apadana). (Default: as shipped)
- Sleeping Hermaphroditus, question 1 names in plain words what the statue's far side shows. (Default: kept)
- Level photos from the later batches are 1920 px renderings because Wikimedia refused larger files. (Default: re-fetch larger ones later)
- Which voice for 1.0 audio? (Default: a warm English female voice; generate the first level as a test before deciding)
- Is login required in 1.0? (Default: no; login only syncs progress)

---

## 05 · FIVE MUSEUMS — the plan beyond the Louvre (0.7, go given 22 Dec 2026)

Added 22 Dec 2026 from the product owner's brief of the same day. **The product owner said go on 22 Dec 2026 and chose the NGA as the next museum.** Nothing is built yet; the mockups (world map, new foods) and the NGA catalogue come to him before they are built in. The decisions he has not made yet are listed at the end with the default that ships until he does.

### What the product owner asked for

- A **simple world map** with five museums marked where they are: the **Louvre** (Paris), the **Uffizi** (Florence), the **National Gallery of Art** (Washington, DC; "NGA" read as the Washington museum because the brief pairs the US with the hot dog), **MoMA** (New York) and the **Palace Museum** (Beijing).
- For each museum, **its 100 most outstanding works**, split into **topics that follow the museum's own official site** (its areas, themes, rooms and galleries), with a level and a close-up round per work, researched and written to exactly the same rules as the Louvre.
- **Everything else identical** across museums: the book (cover, contents, topics, map), the gallery walk, the painted artist heads, TT and Lulu, Lesly, the visit countdown, the art style.
- **Two things differ by museum.** The progress bar is a food from the museum's country: France a baguette, Italy a long strand of pasta, the US a hot dog, China a tanghulu (candied hawthorn skewer). And each museum's gallery walk carries **its own architecture**: walls, ornament and wall labels in the character of that building, the Louvre's palace rooms for the Louvre, modernist white rooms for MoMA (added 22 Dec 2026, product owner).

### The museums at a glance

What each museum's own site and terms mean for building it (checked 22 Dec 2026):

| | Museum | Bar | How its works are placed | Photos for levels and close-ups | What it means for 100 works |
|---|---|---|---|---|---|
| 1 | Louvre, Paris | Baguette | Wing, floor, room (collections.louvre.fr records) | Public domain or CC0 from Wikimedia Commons; the Louvre's own record photo as the approved last resort | Built: 93 of 100 works playable |
| 2 | Uffizi, Florence | Long pasta | Floor and room ("sala"), from uffizi.it work pages; the museum is in the middle of a rehang (the Botticelli rooms reopened in 2026), so every room is rechecked before its level ships | Paintings: faithful photos of public-domain paintings are on Commons. Italian law (Codice dei beni culturali, art. 106–108, and Ministerial Decree 108/2024) requires authorisation and fees for commercial reproduction but leaves non-profit use for the knowledge of cultural heritage free; this product is free, with no ads or payments. Sculpture photos need a CC0 or public-domain photographer's licence | 100 reachable. No letter to the rights office (product owner, 24 Dec 2026): works without a free photo are swapped or shown without one |
| 3 | National Gallery of Art, Washington | Hot dog | Building, floor, gallery and even wall: the NGA's CC0 open data on GitHub gives every object a location ("West Main Floor Gallery 6", wall "CENTER" for *Ginevra de' Benci*) | The NGA's own open-access images are **CC0, for any use**, over 50,000 of them, high resolution, so close-up crops come straight from the museum | 100 reachable with the cleanest rights and data of the five. Only 20th-century works still in copyright (East Building) are out |
| 4 | MoMA, New York | Hot dog | Floor and gallery (collection galleries on floors 5, 4 and 2 by period); MoMA rotates its galleries, so "on view" changes often | MoMA releases its collection data as CC0 but **not its images**: image licensing goes through Scala / Art Resource, plus the artists' rights societies for works in copyright. Public-domain photos exist only for works out of copyright (in the US, roughly works published before 1931, and artists who died long enough ago) | **100 is not reachable under the current image rule.** Most of MoMA's best-known works are in copyright. Needs a product owner decision before any work (see "Open decisions") |
| 5 | Palace Museum, Beijing | Tanghulu | Hall and gallery (permanent galleries in named halls, plus the palace's own buildings, which are works in their own right); paintings and calligraphy are shown only in short rotations, so most of the top paintings will usually read "Not on view" | The museum's own site and digital collection forbid download and reuse without written consent; non-commercial and educational use can be requested by email. Faithful photos of old paintings and calligraphy (public domain) are on Commons; photos of objects (ceramics, bronzes, jade) and buildings need a CC0 or public-domain photographer's licence, which many Commons photos don't have | 100 reachable with a mix: Commons for paintings and buildings, free-licence object photos (CC0, or CC BY / BY-SA with credit), and swaps for works with none. No request to the museum (product owner, 24 Dec 2026) |

Sources for the table: nga.gov open-access policy and the NationalGalleryOfArt/opendata repository (`data/objects.csv`, `data/locations.csv`, read 22 Dec 2026); uffizi.it "Rights & Reproductions"; MoMA's press FAQ and API pages; digicol.dpm.org.cn copyright statement and dpm.org.cn terms of use. Each is checked again, and quoted in the catalogue notes, at that museum's catalogue step.

### What stays the same in every museum

All of "02 · How a level plays", "Close-up rounds", "CONTENT", "CONTENT PIPELINE" and "03 · DESIGN" apply to every museum word for word. In short:

- **Same book.** Each museum gets a cover (with our own small drawing of its building), a contents page, its topics, an appendix if needed, a schematic map of its building, a sticker book and a "Start here" trail of five levels with its Close-Up Challenge.
- **Same gallery walk.** One painted corridor per topic, the works hung room by room, the same honest line about the schematic hang, TT and Lulu walking along. Where a museum's data gives the wall (the NGA does), works can hang on their real wall; the line then says so.
- **Same characters.** The painted gouache artist heads (reused when the artist already has one: Leonardo, Titian, Caravaggio, Veronese and the rest), Lesly for unknown makers, contested attributions and makers with no documented likeness, TT on the countdown, Lulu on the progress bar and the cleared page. Lesly's one-time welcome names the museum: "…your guide through the Uffizi's world of art!".
- **Same rules.** Two independent sources for every fact; all of one museum's own outlets count as one source group; "TBD" for what can't be sourced; contested points taught as "scholars disagree"; imagined voices tagged and sourced; no runtime AI; no database; progress in the browser.
- **Same art style.** Everything new (the world map, each museum's building drawing and map, the four foods) is drawn in the approved gouache style of `design/STYLE_GUIDE.md`, by the same generator as the heads and cats, and shown to the product owner as a mockup before it is built in.
- **English everywhere.** The Palace Museum's works get English titles as their labels; the original Chinese title sits beside them on the label sheet with `lang="zh"`, as French titles do today. The Chinese names of TT and Lulu wait for a future Chinese version.

### What differs: the progress bar and the building

**The progress bar.** 
Each museum uses its country's food, drawn in the baguette v1 style, with Lulu eating it from the left; everything else about the bar (pinned to the bottom, one equal share per answered question, the accessible "n of N questions answered" label, the bite on right and wrong alike) stays as in "Visit countdown and baguette progress".

| Country | Museums | Food | How Lulu eats it |
|---|---|---|---|
| France | Louvre | Baguette | As today |
| Italy | Uffizi | One long strand of pasta (spaghetti) | Slurps it in from the left end |
| USA | NGA, MoMA | Hot dog, a long one in its bun | Bites along it from the left end |
| China | Palace Museum | Tanghulu, a skewer of candied hawthorns | Eats the end piece; the skewer holds as many hawthorns as the level has questions, so each answer is one whole hawthorn |
| Netherlands | Rijksmuseum (and the Van Gogh Museum) | A row of stroopwafels, some dipped in chocolate or sprinkles, the last one warming on a coffee cup on a Delft saucer | Bites along the row from the left end; the one on the cup stays (approved mockup, 29 Dec 2026) |
| USA, New York | The Met | A row of New York bagels of mixed kinds (sesame, plain, poppy, everything, salt, cinnamon raisin), and at the end a halved bagel with cream cheese and lox on deli paper beside a blue-and-white paper coffee cup | Bites along the row from the left end; the lox bagel and the cup stay (approved mockup, 29 Dec 2026) |
| United Kingdom | British Museum | A cream tea: a row of split scones with strawberry jam and clotted cream, some jam first and some cream first, a few with a strawberry, and at the end a teapot with a blue band, a cup of tea on a saucer and a pot of jam | Bites along the row from the left end; the tea set stays (approved mockup, 29 Dec 2026) |

**The building in the gallery walk** (product owner, 22 Dec 2026: every museum keeps its own architectural character; the walk is about art history, so the rooms can't be generic). The corridor, its ornament and its wall labels are drawn per museum, in the same gouache style, from the building's documented architecture, never a copy of a photo: for the Louvre its palace rooms (painted and gilded ceilings, mouldings, the Grande Galerie's skylit vault); for MoMA a modernist white cube in the Bauhaus and International Style line; for the NGA, the Uffizi and the Palace Museum their own documented features, researched with each museum's catalogue step (no detail drawn without a source that the building has it). Each museum's corridor art is one swappable set of drawings, like the map (`src/doodles/gallery-style/`, keyed by the registry's `architecture` id; the Louvre's is `louvre-palace`, see "Gallery walk"), and is shown to the product owner as a mockup before it is built. The motion and accessibility rules of "Gallery walk" hold for every museum.

**The NGA, built 22 Dec 2026 from the approved mockup:** the map is the site plan seen from above, not to scale: the West and East Buildings are the two tappable buildings (floors named as the NGA names them: Main Floor and Ground Floor; Ground Level, Mezzanine and Upper Level), the Sculpture Garden, the streets and the National Mall orient, and the pin stands on the Rotunda, where every walk starts. Its gallery walk (`nga-classical`): the West Building's Main Floor rooms in pale tones under a long skylight with pilastered doorways and wood floors, its Ground Floor rooms without the skylight, the East Sculpture Hall with columns and a marble floor, the East Building in white walls under a ceiling of glass pyramids on a floor of marble triangles, and the cover's hall as the Rotunda. Two plaque lines, each with two sources: John Russell Pope and the West Building's pink Tennessee marble, 1941 (on Gallery 1), and I. M. Pei's East Building, 1 June 1978 (on Gallery 103A). **Passages** (23 Dec 2026, decided while the product owner was away, for his review): each West Building Main Floor corridor opens with a short walk through the Rotunda (odd chapters: a ring of columns, a fountain with a small bronze figure, green and grey marble floor) or a garden court (even chapters: columns, planting beds and a fountain under a glass roof), so the corridors don't all start alike. A passage has no works and doesn't count as a room; it is schematic, like the hang. Its plaque line has two sources (en.wikipedia; the NGA's Brief Guide, 1976): "At the heart of the West Building is a domed Rotunda, with long sculpture halls running east and west" and "Two bright garden courts, the East and the West, open off the West Building's long main axis". A style adds passages with `passage()` (`src/doodles/gallery-style/types.ts`).

### How the product changes to hold five museums

- **New home: the world map.** `/` becomes a simple flat world map in the gouache style with five pins: Paris, Florence, Washington, New York and Beijing (Washington and New York sit close together, so their labels fan out with short leader lines). Each pin is a real button with the museum's name, city and an honest count ("93 of 100 works ready"); a museum with no levels yet reads "Coming soon" and opens its cover anyway. Like the Louvre map, it has a list version underneath and is never the only way in. It is labelled "Schematic, not to scale"; it shows countries only roughly and draws no borders that could be argued over.
- **Each museum is its own book under its own path:** `/louvre/`, `/uffizi/`, `/nga/`, `/moma/`, `/palace-museum/`, each with the same pages as today's Louvre (`/<museum>/map/`, `/<museum>/contents/`, `/<museum>/chapter/<n>/`, `/<museum>/gallery/<n>/`, `/<museum>/start/`). Every Louvre link that exists today keeps working: the old paths become static redirect pages to the new ones. Built 22 Dec 2026: the Louvre now lives under `/louvre/`; `npm run build` writes a redirect page at every old path (query string and hash kept), and the site root is the world map home (mockup approved 22 Dec 2026): a schematic map with a pin per museum and the five museums listed below it, each with its country food; only a live museum opens, and the Louvre's cover links back to it ("All museums"). The registry is `content/museums.json`, checked by `npm run check-content`. One page tree, `src/app/[museum]/`, builds every museum's book: a museum gets its pages once its catalogue is set in the registry (until then it has none), its content is read from `content/<museum>/` (the Louvre keeps `content/` as it is), and its pages take the book title (`bookTitle`: "Louvre Before You Go", "National Gallery Before You Go" and so on) and the food bar from the registry.
- **Data:** one registry, `content/museums.json` (id, name, city, country, map pin, food, gallery architecture set, the words the museum uses for its places, and the link pattern of its online records), and one catalogue per museum, `content/<museum>/modules.json`, in today's format. Level and challenge files stay as they are; new lesson ids start with the museum id (`nga-ginevra-de-benci-1`) so they never clash. Progress keeps the existing localStorage keys, so every Louvre player keeps every tick; the only new keys are one visit day per museum (`visit:v1:<museum>`; the Louvre keeps `visit:v1`).
- **Places in each museum's own words:** the location fields generalise from the Louvre's wing, floor and room to what each museum uses (Uffizi: floor and room; NGA: building, floor, gallery; MoMA: floor and gallery; Palace Museum: hall and gallery; Rijksmuseum: building, floor and room, numbered floor-dot-room as the museum numbers them, "Room 2.30"; Van Gogh Museum: floor only, as hung in its 2022 gallery texts; The Met: building (The Met Fifth Avenue or The Met Cloisters), floor (G, 1 or 2, from The Met's visitor map data) and gallery; British Museum: floor (lower floor, ground floor, upper floors) and room, written as the museum writes it, "Room 10a"; a room not yet confirmed is left out and the work hangs with its department, saying so). The label always says it the museum's way, and the link reads "View at the <museum> →".
- **Visit countdown per museum:** TT's sign asks for that museum's day ("When's your Uffizi day?"); each museum keeps its own date. TT's panel is a backdrop of the museum's own city, in the cats' flat, paper-grain style (product owner, 28 Dec 2026, `src/doodles/countdown-backdrops.ts`): the Louvre a Paris night with the glass pyramid, the Eiffel Tower and zinc roofs; the Uffizi a Florence dusk with Brunelleschi's dome, the Palazzo Vecchio tower and terracotta roofs; the NGA a Washington dusk with the Capitol dome, the Washington Monument and cherry blossom; MoMA a New York night with lit skyscrapers, the Chrysler crown and a rooftop water tower; the Palace Museum a hall with a golden roof and red walls on a white marble terrace, with red lanterns. The small line under the yarn number sits on a cream tag so the yarn never runs through it. The registry gives each museum its `callName` for running text ("days to the Louvre", "View at the National Gallery") and its `cover` copy (the line above the title, the paragraph under it with every fact sourced, and the site its records come from).
- **Local flavour, not a copy (product owner, 22 Dec 2026):** every museum's pages carry its own place in their drawings and their words, in the same gouache style, never the Louvre's pages copied with a new name. The country food bar and the gallery-walk architecture are the first of these; the helper cats dress the local way (registry `cats`: "paris" = Lulu's beret and Lesly's turban; "usa" = baseball caps at the NGA: Lulu a red cap with a white star, TT a navy cap worn sideways with his tie, Lesly a baby-blue cap with her pearl), and the copy uses the country's own English or greetings (TT and Lulu's lines at the NGA are American English and talk about the hot dog and a trip to D.C.; Lesly introduces herself at the NGA as a student at UVA in Virginia). Local lines stay warm and fact-free, like the Louvre's, so they need no source. A new museum's local look and words are shown to the product owner with its mockups.
- **A hello in the museum's country:** each narrator's first line ("Bonjour! I'm Leonardo da Vinci.") opens with the registry's `greeting` for that museum: "Bonjour!" at the Louvre, "Hello!" at the NGA (product owner, 22 Dec 2026), "Ciao!" at the Uffizi, "你好！" at the Palace Museum (in characters, not pinyin: product owner, 28 Dec 2026); MoMA's is "Hello!" (approved mockup, 28 Dec 2026); the Rijksmuseum's and the Van Gogh Museum's are "Hallo!" (approved mockups, 29 Dec 2026); The Met's is "Hello!" (approved mockup, 29 Dec 2026); the British Museum's is "Hello!" (approved mockup, 29 Dec 2026).
- **Opening a museum:** a museum opens from the world map when its `status` is `live`. The NGA opened on 22 Dec 2026 with its first 5 levels (product owner: open it now rather than wait for more levels); its other works show on their topic pages without a level until they are built.
- **The content check** learns each museum's record links and place words, and keeps every existing rule.
- **The product's name:** the umbrella becomes "Museum Before You Go" (the name this project already uses), and each museum's cover keeps its own title ("Louvre Before You Go", "Uffizi Before You Go"…). The repository and its address stay as they are, since renaming them would break every shared link.

### Artist index

Added 24 Dec 2026 from the product owner's brief of the same day: every museum gets an index of its artists, so a player who likes one artist can find all of that artist's works in the museum's 100 and start learning from there.

- **The way in.** A "Meet the artists" card on each museum's cover, under the gallery hall: a row of the painted heads (most works first) and one link, "Open the artist index". The path is cover → artist index → artist → a work's thumbnail → its work sheet (photo, museum label) → its level.
- **The index page** (`/<museum>/artists/`) hangs every named artist in the museum's 100 as their painted head in its ink circle, with a small label: name and number of works, most works first. The wall behind the heads takes the museum's own hall colour from its gallery-walk style, so each museum's index looks like its own building. Artists whose head isn't painted yet follow as a plain list ("Heads still to paint") and move up as heads arrive. Lesly, the guide, isn't an artist and is never listed; one line at the bottom says works by unknown makers are hers.
- **The artist page** (`/<museum>/artists/<id>/`) shows the artist's **two faces**: the real portrait our head was drawn from (a photo of a public-domain work, in a gilt frame, captioned with its title, maker, date and collection, and linked to its Wikimedia Commons file with its licence) beside our painted head. A portrait made after the artist's lifetime (a Vasari woodcut, a traditional face) says so, and one whose sitter scholars aren't sure of (a figure taken for a self-portrait) says "possibly the artist". An artist with no reliable likeness gets a head painted in the dress of the time, labelled **"Imagined portrait"**, and no real portrait (product owner, 24 Dec 2026). Below: "N works in the <museum>'s 100", each a small framed photo (or the "photo comes with the level" placeholder) with its title, date and status chip; tapping one opens its work sheet with "Start the level" and, once met, its close-up round. A level opened here comes back to the artist (`?from=artist-<id>`). Artists who also speak in levels about other artists' works list those under "Also speaks in".
- **Data:** one file for every museum, `content/artists.json`: per artist an `id`, `name`, `match` (the name as the catalogues write it), `head` (avatar id, or null until drawn), `likeness` (`documented` or `imagined`) and `portrait` (title, by, date, collection, Commons file page, licence, credit for CC BY photos, the image file under `public/artists/`, `posthumous` and `uncertain`). A work belongs to an artist when one of the artist's `match` names appears as whole words in the work's catalogue `artist` line, text in brackets ignored ("Titian (long attributed to Giorgione)" is Titian's; "Giovanni Bellini and Titian" is both). The catalogues don't change, and a new museum's works join the index by themselves. The work's own artist line ("Studio of Johannes Vermeer", "Attributed to …") shows under its thumbnail whenever it says more than the name.
- **Rules:** a real portrait is shown only once its image is downloaded with a free licence (public domain or CC0; CC BY / BY-SA with its credit) and its record checked on Commons; until then the head stands alone, captioned with the portrait it follows. Every caption fact comes from the portrait's own record (its Commons file page and the holding collection). The content check fails an entry whose head has no drawing, an imagined head with a portrait, a CC BY portrait with no credit or a missing image file, and prints for each museum how many works reach a named artist and how many of those have a head.

### Bonus: a small museum next door

Added 29 Dec 2026 from the product owner's message of the same day: "if it's a relatively smaller scale museum, you can do less than 100 works, or merge it together, like the academia in Florence (the only significant thing is the David) so you can merge it in the levels of Uffizi like a bonus point".

- **The rule, for every museum.** A smaller museum may have fewer than 100 works, or, when it has only one or a few famous works, be merged into a bigger museum's book nearby as a bonus instead of getting a book of its own.
- **The first one: Michelangelo's *David* in the Uffizi's book.** The Galleria dell'Accademia in Florence is a separate museum, famous above all for the *David*, so the *David* is a bonus level in "Uffizi Before You Go".
- **Where it sits.** A starred page after the topics, "★ Next Door: Michelangelo's David" (`/uffizi/chapter/bonus/`), reached from the last row of the contents and from a card at the end of Chapter 08, "Michelangelo and Raphael", the chapter with the *Doni Tondo*. The page says plainly that the work is in the Galleria dell'Accademia, not the Uffizi, and not one of the Uffizi's 100. Its room heading is the Accademia's own name for the room (the Tribune), linked to the Accademia's site.
- **Outside the 100.** A bonus work is not counted in the museum's 100, its sticker book, its map, its gallery walk or its artist index (the artist page says "N works in the Uffizi's 100"). Its level plays like any other, with its narrator's head (Michelangelo, already drawn), the food bar and the cleared page; its label says "★ Bonus: at the Accademia, not the Uffizi" and links "View at the Accademia →". A level opened from the bonus page returns to it (`?from=bonus`).
- **Same rules.** Two independent sources for every fact (the venue's own site is one source group), "TBD" for the rest, a free-licence photo (a sculpture photo needs its photographer's free licence; CC BY / BY-SA with its credit). The image-rights rule of 24 Dec 2026 holds: the product is free and non-commercial.
- **Data:** an optional `bonus` object in the museum's `modules.json`: `id` "bonus", `slug`, `title`, `intro` (where the works really are), `venue` (`name`, `callName`, `city`, `place`, `url`, `urlPrefix`), `linkFrom` (module ids whose page ends with the card) and `works`. A bonus work has `location: null` and display `on-display`, and its `museumUrl` starts with the venue's `urlPrefix`. Its level file sets `artwork.venue` (`name`, `callName`). The content check enforces all of this.

### The workflow, restated for every museum

The same steps that built the Louvre, in order. Steps 1–3 happen once per museum; steps 4–12 once per work.

1. **Read the museum's official site and pick its 100.** From the museum's own signals (its highlights and masterpiece pages, visitor trails, its own publications), as `catalogue/top-100.csv` was built for the Louvre: every row with the record link, the reason it matters and the source of that reason. A work enters only from a verified row.
2. **Split the 100 into topics by the museum's own structure.** Topics follow the museum's areas, themes, rooms and galleries as its official site presents them, ordered by the museum's own room numbers, never a walking route. Each topic lists its works and its count; works that fit no topic go in an appendix. Short topics fill later, one checked candidate at a time. The museum's catalogue becomes `content/<museum>/modules.json`.
3. **Check rights for the whole list first.** For each of the 100: is there a public-domain or CC0 photo good enough for a level and close-ups? Works with no usable photo are flagged before any research is spent on them.
4. **Research in.** The product owner sends a research file per work, written to the research brief: bilingual memos, sources and a claims ledger.
5. **Review.** Every claim checked against two independent sources that were actually opened (the museum's own record first); errors fixed, the unverifiable marked "TBD"; a change log (`REVIEW.md`) and a checked ledger per work.
6. **Batch PDF.** The batch in one bilingual PDF with every edit highlighted, for the product owner.
7. **Question plan.** `content-plans/<slug>/QUESTIONS.md`: as many questions as the sourced content holds (7 or 8 for a rich work, fewer when the sources hold less, never padded, never fewer than 3), within the 10-minute limit for level plus close-up round, every screen tied to its ledger claims. It does not wait for approval.
8. **Narrator.** A known maker with a documented likeness gets a painted head (reused if it exists); otherwise Lesly.
9. **Photos.** Fetched and rights-checked for the whole batch before building, with a credit file per work.
10. **Build.** One pull request per work: level, close-up round and crops, photo, the work's `levelId`. It passes the content check, the type check and the build, and is played at 390 and 320 px; narrator lines, alt text and round titles never leak an answer, and the right answer's position varies.
11. **Merge and verify.** The product owner merges; each level is played on the live site.
12. **Recheck.** Room and display status are rechecked before each release; a work checked more than 90 days ago gets a warning.

### Build order

1. **Framework first, with the Louvre only** (one PR each, nothing visible changes for Louvre players except the new home): the museum registry and per-museum paths with redirects; the world map home; the food progress bar and the gallery walk's architecture as swappable parts; the per-museum countdown. The world map and the three new foods are shown to the product owner as mockups before they are built in.
2. **The next museum's catalogue:** its 100, its topics, its building drawing and map, its gallery architecture, its rights check, for the product owner to approve.
3. **Its content in batches**, as for the Louvre, then its "Start here" five.
4. Then the next museum, in the order below.

### Recommended order: NGA next, then the Uffizi, the Palace Museum, MoMA last

- **NGA next.** It is the cleanest test of "a museum is a set of content, not a change to the product": the museum itself gives CC0 high-resolution images (close-ups need no search on Commons), CC0 open data with every work's gallery and wall (the gallery walk can hang works on their real wall), and a large body of English scholarship. It also brings the hot dog, which MoMA reuses.
- **Then the Uffizi.** It reuses the most from the Louvre (Leonardo, Titian, Caravaggio and Veronese already have heads, and the Italian Renaissance research is close to Chapters 08 and 09), but its rooms are being rehung now and its rights position needs a letter first; both are easier to settle while the NGA is being built.
- **Then the Palace Museum,** after its image question is answered (permission from the museum, or enough CC0 object photos), and with research sources in Chinese that need their own source groups.
- **MoMA last,** because most of its top works can't be shown under the current image rule; it waits for the product owner's decision below.

### Open decisions: the default in brackets ships until the product owner decides

- ~~Go on this plan~~ and ~~which museum next~~: decided 22 Dec 2026, go, and the NGA next.
- ~~**MoMA's images**~~: decided 28 Dec 2026. The book keeps 100 works: 23 icons still in copyright keep MoMA's own photo, credited with the work's moma.org record (a personal, non-commercial project; the product owner's rule of 24 Dec 2026 for really important works), 14 other in-copyright works were swapped for out-of-copyright MoMA works, and works made before 1931 by artists who died after 1955 count as public domain in the US, where the site is hosted.
- **Writing to the Uffizi and the Palace Museum** about non-profit educational use. (Ask the product owner before sending anything.)
- **Name:** "Museum Before You Go" as the umbrella, each museum's cover keeping its own title. (As written.)
- **NGA scope:** the West and East Buildings and the Sculpture Garden all count. (As written.)
- **Uffizi scope:** the Uffizi Gallery building only, not the Pitti Palace or the Boboli Gardens, which belong to the same institution. (As written.)
- **Palace Museum scope:** objects in its galleries and the palace's own buildings both count as works. (As written.)

---

## 06 · THE VAN GOGH MUSEUM — one life, told in letters (approved 29 Dec 2026)

Added 29 Dec 2026. The product owner asked for the Van Gogh Museum in Amsterdam to be told differently from the other museums, with more first-person narrative, storytelling and intriguing interaction, and approved the concept and its playable sample level (*The Bedroom*, 1888) the same day. Concept, sample and the sample's fact-to-source table: `/mnt/project-files/museums/van-gogh/CONCEPT.md`.

### What is different here

- **One life, in order.** The other books are 100 works in topics. This one is Vincent van Gogh's life, told in order, in chapters that follow the museum's own chronological display (its gallery texts: "Rural Life", "Painter of Peasant Life", "New Perspectives", "Artistic Flourishing", "Dreaming of Japan"; rechecked against the galleries before the list ships). Draft road: the Netherlands (1880–85), Paris (1886–88), Arles (1888–89), Saint-Rémy (1889–90), Auvers (1890), and an epilogue, "After Vincent", for Theo, Jo van Gogh-Bonger and the museum.
- **About 45 works**, not 100, under the small-museum rule ("Bonus: a small museum next door"). Mostly Van Gogh's own, plus a few works by friends from his letters that the museum owns. The list goes to the product owner before levels are built.
- **Vincent narrates in the first person.** Short excerpts from his real letters carry most of the story, under the quote rule ("Narrators and voices"): a published English translation (Johanna van Gogh-Bonger's by default), an independent printing of the original Dutch or French, at most 30 words, with the letter's date and number in `cite`. His other lines are imagined, tagged and sourced as everywhere else, and he never speaks about anything after July 1890 (his fame, faded paint, the museum).
- **Theo and Jo narrate some parts**, each with a painted head drawn from photographs: Theo where the story is his (his support, the letters he answered), Jo in the epilogue (publishing the letters, keeping the collection together). Jo's imagined lines carry "not her own words".
- **Local look and words:** the progress bar is a stack of stroopwafels; narrators greet the player with "Hallo!".

### New ways to play (used in this museum first)

| Interaction | What the player does | Rule |
|---|---|---|
| Open the letter | Taps an envelope with a postmark (place, date) to read an excerpt from that day | Place and date from the letter's edition; the excerpt follows the quote rule |
| Find it in the painting | The letter names a thing; the player taps where it is on the real photo. After three misses the place is shown | Each target box is set on the level's photo; the thing must be visible, and two sources must name it |
| Then and now | Two colour chips: what he described, what we see today | Only where two sources document the change (faded pigments); labelled "Colour chips for comparison only, not a reconstruction"; the photo is never recoloured |
| What happened next? | A question about the next turn in his life | The right answer is the documented outcome; it never asks what he should have done |
| His road | The book's progress is his route on a map; each cleared level stamps a postmark | Places and dates from two sources |

Questions, branches, correction cards, close-up rounds, the two-source rule and the 10-minute cap stay exactly as in every other museum.

### His illness and death

- The museum's own wording: "psychiatric disorder"; the cause can no longer be determined. No diagnosis game and no "tortured genius": he painted despite his illness, not because of it.
- No methods. The ear is one plain sentence. His death is "he died by suicide in July 1890, aged 37"; the doubt raised by a 2011 biography and the museum's 2013 answer are shown as a debate ("Facts and sources").
- Vincent's imagined voice never narrates his crises or his death; those screens are plain text on a quieter stage (`quiet` on the story node: no head, a calm grey panel), and the player never chooses what he should do.
- Chapters that touch on this end with one gentle line pointing to support, as the museum's own website does: the module's `careNote`, shown quietly below the works (Arles, Saint-Rémy and Auvers). It names no country's number; it points to findahelpline.com, which lists free helplines by country.

### Build steps

1. This section (done 29 Dec 2026).
2. The ~45-work list in life order, with the museum's record links and photo rights, to the product owner. (Sent 29 Dec 2026: 47 works, Netherlands 9, Paris 11, Arles 13, Saint-Rémy 7, Auvers 6, After Vincent 1; kept by default.)
3. The new pieces in the app: node types `letter`, a `spot` question and a `compare` screen, a `predict` flag on questions, all checked by `npm run check-content`; the stroopwafel bar; Theo's and Jo's heads; the road map. Shown to the product owner before levels use them. (Interactions merged 29 Dec 2026, PR #319.)
   **The frame (mockup approved 29 Dec 2026, "可以"):** registry id `van-gogh-museum`, book "Van Gogh Museum Before You Go", status planned until it has levels; the stroopwafel bar shared with the Rijksmuseum; narrators say "Hallo!"; cats look `vgm`, kept apart from the Rijksmuseum's on purpose (Lulu a cobalt painter's cap with a sunflower, TT a chrome-yellow tie with blue brushstrokes, Lesly her turban and pearl with an almond-blossom sprig, Lulu the guide's flag blue-green with a blossom); TT's countdown under an almond-blossom sky with a sunflower and the museum's two buildings; Theo's and Jo's heads drawn from their Woodbury & Page photographs (about 1889). The catalogue keeps the six life chapters. Places: the museum's visitor map puts the permanent collection on floors 0 to 3 of the Rietveld building but names no rooms, so each work on view is placed on the floor where the museum's 2022 gallery texts hang its period (the Netherlands, Paris and Arles on floor 1; Gauguin's and Bernard's self-portraits with the drawing and technique rooms on floor 2; Saint-Rémy and Auvers on floor 3), said so on its label. The map is a cut through the Rietveld building, the walk is light and plain under a skylight, each chapter opening on a stair landing that names its floor.
4. Levels in batches, one PR per work, as in "The workflow, restated for every museum".

## Decision log

The decisions behind this spec, newest first. The details live in the sections named.

| Date | Decision |
|---|---|
| 30 Dec 2026 | The British Museum framework: a book of 100 works in 9 topics after the museum's departments (Egypt and Sudan; Middle East; Greece and Rome; Britain, Europe and Prehistory; Asia; and the Department of Africa, Oceania and the Americas split into Africa, the Americas and Oceania; Money), from the museum's own *A History of the World in 100 Objects* (66 works) plus 34 highlights. The museum's website is behind a bot check, so records come from open sources only (Wikipedia, Wikidata, Wikimedia Commons): 45 rooms from Wikipedia, the other 55 marked "room not confirmed" and hung with their department on the floor where Wikipedia's article on the museum puts it (Money's floor not confirmed either); rooms and records are rechecked before each work's level. All 100 photos are free Commons files (credit where the licence asks). The complaint tablet to Ea-nasir is on loan (Zayed National Museum, Abu Dhabi) and the Great Wave print is shown only in rotation. One building on the map, three floors under the portico and the Great Court's glass roof. The walk changes with each department (the Great Court's glass roof on the cover, a gilded library for Rooms 1 and 2, pale stone and skylights for Egypt and Greece and Rome, dressed stone for the Assyrian rooms, a plain modern Room 25 on the lower floor, coloured rooms upstairs); no plaque notes until each has two sources. The London cats: Lulu a black bowler with a teacup pin, TT a red tie with ivory chess kings (the Lewis Chessmen), Lesly an Egyptian-blue turban with little gold cats (the Gayer-Anderson Cat); the bar is a cream tea; narrators say "Hello!". The British Museum stays planned on the home page until it has levels. Product owner's go on 29 Dec 2026 ("Approve list, cream tea bar") and 30 Dec 2026 ("Approve, build it" to the mockups) |
| 29 Dec 2026 | The Met framework: a book of 100 works in 16 topics after The Met's curatorial departments (Egyptian; Ancient West Asian; Greek and Roman; Africa, Oceania, and the Americas; Asian; Islamic; Medieval; The Met Cloisters; Arms and Armor; European Paintings 1250–1800 and 1800–1920; European Sculpture and Decorative Arts; Musical Instruments; The American Wing; the Robert Lehman Collection; Modern and Contemporary), from The Met's Collection API (title, maker, date, accession number, medium, department, gallery); each gallery's floor from The Met's own visitor map data. Costume, photographs, drawings and prints are left out (they rotate). 95 photos are Met Open Access (CC0); Monet's Garden at Sainte-Adresse uses a Commons copy, three works are public domain in the US only, and Pollock's Autumn Rhythm is in copyright with The Met's photo credited (as at MoMA). The 10 works with no gallery hang with their topic, marked "Not on view". Two buildings on the map: The Met Fifth Avenue (floors G, 1 and 2 behind Hunt's front, Central Park behind) and The Met Cloisters uptown. The walk changes with each department (sandstone and the glass wall at the Temple of Dendur, columns for Greece and Rome, stone vaults for the medieval rooms and the Cloisters, coloured panelled rooms for the paintings, red and gold for the Lehman rooms, white for modern art); no plaque notes until each has two sources. The Met cats: Lulu a white paper deli cap with a sesame-bagel pin, TT a faience-blue tie with lotus flowers (for William the hippo), Lesly a millefleurs-green turban (for the Unicorn Tapestries); the bar is a row of bagels; narrators say "Hello!". The Met stays planned on the home page until it has levels. Product owner's go on 29 Dec 2026 ("Approve list, bagel bar"; "Approve, build it" to the mockups) |
| 29 Dec 2026 | The Rijksmuseum and the Van Gogh Museum open on the world map (status `live`). The Rijksmuseum has 84 of its 100 works playable; the other sixteen (the Militia cabinet, the Roemer with a poem to Constantijn Huygens, the box with nine bottles, the model of the William Rex, the layette cupboard, the wine fountain and cooler, the stadholder's chair, the Haarlem reception room, Falconet's Seated Cupid, Voogd's Italian Landscape, van der Kooi's Piano Practice Interrupted, the toilet mirror, the silver cabinet, Gabriël's windmill, the FK 23 Bantam and the Bodhisattva Manjushri) stay in the book without a level: no second independent source group was found for them. The Van Gogh Museum has 39 of its 47 works playable; the rest stay in the book without a level for now. Product owner, 29 Dec 2026 ("ok" to the morning list: open both museums, stop the Rijksmuseum at 84) |
| 29 Dec 2026 | The Van Gogh Museum's "Start here" five, picked by the coordinator while the product owner slept (his to change): *The Potato Eaters*, *Self-Portrait with Grey Felt Hat*, *The Bedroom*, *Sunflowers* and *Almond Blossom*, in the order of his life and of the walk (Floor 1, then Floor 3), with no close-up rounds for now ("06 · The Van Gogh Museum") |
| 29 Dec 2026 | The Van Gogh Museum is told as one life in order, mostly in Vincent’s own letters: about 45 works, Vincent narrating in the first person with Theo and Jo for some parts, four new interactions (open the letter, find it in the painting, then and now, what happened next) and his road as progress, a stroopwafel bar and "Hallo!"; his illness and death handled under the care rules ("06 · The Van Gogh Museum"). Approved by the product owner with the sample level *The Bedroom* |
| 29 Dec 2026 | A small museum can have fewer than 100 works, or be merged into a bigger museum's book as a bonus. First: Michelangelo's *David* (Galleria dell'Accademia) as a starred bonus page in the Uffizi's book, after the topics and linked from Chapter 08, outside the 100. Product owner, 29 Dec 2026 (the bonus page and its place were chosen for him and are easy to change) ("Bonus: a small museum next door") |
| 29 Dec 2026 | MoMA opens on the world map (status `live`) with 92 of its 100 works playable. The other eight (Cézanne's The Bather and Pines and Rocks, Braque's Man with a Guitar, Kandinsky's Panel for Edwin R. Campbell No. 1, Kirchner's Street, Dresden, Brancusi's Bird in Space, Schlemmer's Bauhaus Stairway and Steichen's The Flatiron) stay in the book without a level: no second independent source group, or no photo of MoMA's own example, was found for them. Product owner, 29 Dec 2026 ("Keep them without levels" on the decision card; "it's ready for MOMA") |
| 28 Dec 2026 | Palace Museum: the little Chinese in its lines is written in characters, not pinyin ("你好！", "走吧！", "谢谢！", "加油！"); the rest stays English. The handwriting font has no Chinese, so the characters use Long Cang (SIL OFL 1.1), a thin pen hand close to Gaegu, as a font subset to the characters the site uses. Product owner, 28 Dec 2026 |
| 28 Dec 2026 | Every museum's map draws itself in like the Louvre's: the buildings' black ink outlines trace themselves, then the colour fills in. The draw-in is remembered per museum, so seeing the Louvre map first no longer leaves the other maps still. Product owner, 28 Dec 2026 (the NGA and Uffizi maps had no unfolding animation like the Louvre map's) ("The map", "Motion") |
| 28 Dec 2026 | The Palace Museum opens on the world map (status `live`) with 91 of its 100 works playable. The other nine (the Kangxi Emperor's Southern Inspection Tour, Ten Fine Hounds, the Gold Shakyamuni, the coral peach box, the jadeite fish box, the painted-enamel teapot, the water clock and two Guanyin figures) stay in the book without a level: no second independent source group was found for them. Product owner, 28 Dec 2026 ("ok continue" to stopping at 91; asked why the museum was not live yet) |
| 29 Dec 2026 | Van Gogh Museum frame: registry entry (planned), a catalogue of 47 works in six life chapters from the museum's records, the floor of each work on view from the museum's 2022 gallery texts (no room numbers exist in its records or visitor map), the Rietveld-building map and plain skylit walk, the `vgm` cats look, TT's almond-blossom countdown, a cover drawing of the two buildings with sunflowers and blossom, Theo's and Jo's heads; the stroopwafel bar comes from the Rijksmuseum frame. Product owner, 29 Dec 2026 ("可以" to the mockup) |
| 29 Dec 2026 | Rijksmuseum framework: a book of 100 works in the museum's own 10 topics from its "One hundred masterpieces" page (Rembrandt, Vermeer, Gallery of Honour, Before 1600, 1600–1650, 1650–1700, 1700–1800, 1800–1900, 1900–2000, Asian Pavilion), from the museum's Linked Art records (title, maker, date, object number, materials, room); every photo public domain. Rooms keep the museum's floor-dot-room numbers ("Room 2.30 · Gallery of Honour"). The 10 works the records list as not on view hang schematically with their topic (Floor 2, or the Asian Pavilion), marked "Not on view" (registry `hangOffView`). The map is a cut through Cuypers' building, four floors by period under the two towers, with the Asian Pavilion beside it; the walk is warm and richly painted (the Gallery of Honour's red walls and painted vault, the Night Watch Gallery, dark stencilled rooms on Floor 2, lighter rooms on Floor 1, stone on Floor 0, white on Floor 3, pale stone and glass in the Pavilion), each chapter opening on a landing that names its floor; plaque notes only where two sources agree (the Night Watch Gallery, the Asian Pavilion). The Amsterdam cats: Lulu an orange knit beanie with a tulip pin, TT a Delft-blue tile tie, Lesly her own Vermeer turban and pearl with a tulip; the bar is a row of stroopwafels, shared with the Van Gogh Museum; narrators say "Hallo!". The Rijksmuseum stays planned on the home page until it has levels. Product owner's go on 29 Dec 2026 ("Approve as is" to the list, "可以" to the mockups after asking for more decoration and variety) |
| 28 Dec 2026 | MoMA framework: a book of 100 works in 12 topics after MoMA's own hang (one run through time: Floor 5 1880s–1940s, Floor 4 1940s–1970s, Floor 2 1970s to now, design across floors, the Sculpture Garden), from MoMA's CC0 collection data (title, date, medium, accession number, gallery). Works the data lists as not on view hang schematically on the floor of their years (the garden's in the garden), marked "Not on view", like the Palace Museum's (registry `hangOffView`). The map is a cut through the building from 53rd Street; the walk is a white cube (white walls, square openings, light panels, grey floor) with a stair landing naming each collection floor, and the garden under open sky; no plaque notes until each has two sources. The New York cats: Lulu a taxi-yellow beanie, TT a Mondrian grid tie, Lesly a Boogie Woogie headscarf; the hot dog gets sauerkraut; narrators say "Hello!". MoMA stays planned on the home page. Product owner's go on 28 Dec 2026 ("ok approved" to the list, "完美" to the mockups) |
| 24 Dec 2026 | Each museum gets an artist index, reached from a "Meet the artists" card on its cover: every named artist's painted head on the museum's own wall colour; each artist's page shows the real portrait the head is drawn from beside it (or "Imagined portrait" where no reliable likeness exists) and all of their works in the museum's 100, each opening its work sheet and level. One file, `content/artists.json`, matches artists to works by the catalogues' artist lines. Product owner, 24 Dec 2026 ("Artist index" in "05 · Five museums") |
| 24 Dec 2026 | The Uffizi's Galileo portrait by Sustermans leaves the book (its only usable photo carries a copyright mark, and too few facts have two independent sources). In its place comes Sustermans's family portrait of Cosimo II de' Medici with Maria Maddalena of Austria and Ferdinando II, from the same museum (room D35, "Galileo and the Medici"), with a public-domain photo; its level is the Uffizi's 100th. Product owner's "find the swap" rule of 24 Dec 2026, work chosen by the coordinator ("05 · Five museums") |
| 24 Dec 2026 | The Uffizi opens on the world map (status `live`) with 99 of its 100 works playable; only the Galileo portrait has no level yet (its only usable photo carries a copyright mark, and too few facts have two independent sources). No letter goes to the Uffizi rights office or any other museum: the product is a personal, non-commercial project. The rule for every museum: a work with no free-licence photo is swapped for a documented work or shown without a photo, and a restricted photo is used only for a really important work, with its source's terms noted in the catalogue first. Product owner's choice on 24 Dec 2026 ("05 · Five museums") |
| 24 Dec 2026 | Ten Uffizi works that could not be built to the content rules (no second independent source group for a question, or no usable free-licence photo) leave the book: the Boar, Niobe with Her Younger Daughter, the Dancing Satyr, the Madonna Enthroned attributed to Cimabue, Ghirlandaio's Madonna and Saints, Andrea del Sarto's Young Lady with a Book, Allori's Hercules Crowned by the Muses, Berruguete's Salome, Annibale Carracci's Man with a Monkey and Rembrandt's Old Rabbi. In their place come ten documented works, each with a uffizi.it record, a room and outside sources: Mantegna's triptych and his Portrait of a Prelate (D20), Signorelli's Madonna and Child (A32), the Pollaiolo brothers' Saints Vincent, James and Eustace and Piero's Prudence, Botticelli's Madonna of the Rose Garden, Madonna in Glory and Sant'Ambrogio altarpiece (the Botticelli rooms), Correggio's Rest on the Flight into Egypt (D8) and Parmigianino's Madonna with Saint Zachariah (D12). The ancient marbles topic keeps two works. Product owner's choice on 24 Dec 2026 ("05 · Five museums") |
| 24 Dec 2026 | The browser tab of every page without a title of its own (the museum covers among them) reads "Museum Before You Go", the umbrella name, instead of "Louvre Before You Go"; pages inside a museum keep their book title. Every museum's title follows the museum's official English name (so "Palace Museum Before You Go", not "Forbidden City"). Product owner's choice on 24 Dec 2026 ("05 · Five museums") |
| 24 Dec 2026 | Palace Museum framework: a book of 100 works in 11 topics from the museum's own records (dpm.org.cn), with its "wings" as the three parts of the palace (Outer Court, Inner Court, Palace of Tranquil Longevity) and places named by hall. Paintings, calligraphy and the bronze vessels read "Not on view" and the ceramics "room closed", because the museum lists those galleries as temporarily closed; gallery objects whose record doesn't say they are on show read "to confirm". Generic bronze and clock photos that couldn't be tied to a record were swapped for documented objects (the courtyard bronzes of the Hall of Supreme Harmony and four recorded clocks), Ten Fine Steeds for The Qianlong Emperor's New Year Pleasures, and one more hall joined. No close-up rounds for now. Product owner's go on 24 Dec 2026 ("ok" to the list and mockups) |
| 24 Dec 2026 | Palace Museum: importance decides, not opening hours. The book is learned online, so a closed gallery or a painting shown only in turns no longer keeps a work out of the walk, the map or its chapter's rooms. With the registry's `hangOffView`, every work with a gallery hangs there (paintings and calligraphy in the Painting and Calligraphy Gallery, Hall of Literary Glory; bronzes in the Bronze Gallery, Palace of Heavenly Grace; ceramics in the Hall of Martial Valour), works stay in topic order, and the status stays true but quiet: a grey chip on the row and the label. The four courtyard bronzes picked because they were on view gave way to the Bronze Gallery's Square Hu with Lotus and Crane, Hu with Scenes of Feasting, Hunting and Battle, Ding of Song and Square Zun of Ya Chou. Product owner, 24 Dec 2026 |
| 24 Dec 2026 | Palace Museum levels, batch 1: the "Start here" five are the Hall of Supreme Harmony, *Along the River During the Qingming Festival*, *A Thousand Li of Rivers and Mountains*, *The Night Revels of Han Xizai* and the Ru ware tripod censer, in walking order, with no close-up rounds for now. A handscroll runs for metres, so its level shows one section of the scroll, cut from a public-domain scan and credited "Section of the scroll"; the rest of the photo rules stand. Zhang Zeduan, Wang Ximeng and Gu Hongzhong narrate as imagined portraits in Song and Southern Tang court dress (no likeness survives); Lesly narrates the hall and the Ru censer, whose makers are unknown. Product owner's go ("continue", 24 Dec 2026) |
| 25 Dec 2026 | Palace Museum: the Tang sancai camel work changes from *Camel and Foreign Groom* (dpm 227513), which has no free photo, to the museum's *Sancai Camel with a Foreign Rider* (dpm 234681), a camel carrying a Central Asian merchant with a monkey on his shoulder. A free photo taken in the museum (Sailko, CC BY-SA 4.0) matches the museum's own picture of it. Product owner's choice on a decision card. |
| 28 Dec 2026 | Palace Museum: seven works with no matching free photo leave the book (the Hu with Scenes of Feasting, Hunting and Battle, the Ding of Song, the Square Zun of Ya Chou, and four clocks: on elephants with turning flowers, with a rising pagoda, the black lacquer pavilion clock and the elephant drawing a chariot). In come seven works that have a free photo checked against the museum record and two independent sources: the Stone Drums of Qin (Sculpture), the Song copy of *Admonitions of the Court Instructress* (Painting before the Song), *Ten Thousand Nations Coming to Pay Tribute* (Qing Court Painting), and a Tang sancai phoenix-head ewer, a Yaozhou carved celadon vase, a qingbai ewer and warming bowl and a Jin tiger-shaped pillow (Ceramics). The Dragon Throne now links to the Hall of Supreme Harmony, not the Fengxian Hall throne. Product owner's choice on a decision card (27 Dec 2026). |
| 28 Dec 2026 | Palace Museum: two ceramics with no second source leave the book (the Blue-Glazed Dish with a White Dragon and the Xuande Blue-and-White Jar with Sanskrit Letters). In come the Yuan openwork jar in underglaze blue and red found in 1964 in a Yuan hoard at Baoding (its twin is in the Hebei Museum) and the Tang Lushan ware waist drum, each with a free photo checked against the museum record and two source groups. Product owner's choice on a decision card. |
| 28 Dec 2026 | Palace Museum: five sculptures with no second source leave the book (the Buddhist Stele of 522, the Northern Qi Bodhisattva, the Heavenly King from a Tang tomb, the Eastern Han Stone Ram and the Holy Monk of 1100). In come five palace buildings, each with a free photo and two source groups: the Palace of Earthly Tranquility, the Gate of Divine Prowess, the Hall of Literary Glory, the Pavilion of Literary Profundity and the Qianlong Garden. "The Palace Itself" grows from 11 to 16 works and "Sculpture" shrinks from 9 to 4. Product owner's choice on a decision card. |
| 28 Dec 2026 | The visit countdown's plain blue panel becomes a backdrop of each museum's own city (Paris, Florence, Washington, New York, the Palace Museum's halls), with the small line on a cream tag (product owner, 28 Dec 2026; "Visit countdown per museum") |
| 24 Dec 2026 | Long scrolls are read in sections. A handscroll is far too long to read as one photo on a phone, so its level cuts the scroll into crops from the public-domain scan, and each screen shows, enlarged, the part it is talking about: the crop changes with the story and the questions (node field `section`, "Data format"). This applies to every long handscroll, painting or calligraphy, including the batch 1 scrolls. Product owner, 24 Dec 2026 ("分不同的 section … 讲到这一部分的时候，拿这一块的截图放大一点去讲") |
| 24 Dec 2026 | Artist heads for every named maker at the NGA and the Uffizi: 51 new heads (41 from a portrait, among them later portraits such as Vasari's 1568 woodcuts, and 10 imagined portraits in period dress, labelled "Imagined portrait" in the app). Lesly keeps only works whose maker is unknown or whose attribution is disputed: the Uffizi goes from 35 to 95 levels with an artist's head, the NGA from 76 to 93. Lesly's imagined lines in the switched levels are reworded in the artist's own voice, with no new facts. Product owner, 24 Dec 2026 ("Character layer") |
| 24 Dec 2026 | Artists named in a level who have a head are shown: a small still head with the name under the question, story line or correction that names them, in every museum (about 280 screens today, Vasari most often). Product owner, 24 Dec 2026 ("Character layer") |
| 24 Dec 2026 | The Louvre's named makers get heads too: 11 levels switch from Lesly to their maker (Agasias, Euphronios, Muhammad ibn al-Zayn, Gregor Erhart, Cellini, Cimabue, Vermeer, Georges de La Tour, Joseph Cope, Bernard van Orley, Augustin Duflos), with new heads for Cellini (Romanelli's 1901 bust), van Orley (self-portrait, 1521) and Palissy (plaque long taken as his self-portrait), and imagined portraits for the rest. Lesly keeps the works whose maker is only attributed or disputed: the Pastoral Concert, the Tomb of Philippe Pot, the Pietà of Villeneuve-lès-Avignon, the Sceptre of Charles V, the Canopy of Charles VII, the Palissy basin (his own hand not certain) and Louis XIV's jewel coffer (the records disagree on its origin). Product owner, 24 Dec 2026 ("Character layer") |
| 23 Dec 2026 | The Uffizi's "Start here" five, picked by the coordinator while the product owner slept (his to change): Botticelli's Birth of Venus, Leonardo's Annunciation, Michelangelo's Doni Tondo, Raphael's Madonna of the Goldfinch and Titian's Venus of Urbino, in walking order (the Botticelli rooms, A35, A38, D23), each narrated by its artist's existing head, with one close-up round each. Two questions teach a disagreement in the sources: what Doni paid (Condivi 70 ducats, Vasari 140) and when the landslide broke the Goldfinch (1547 or 1548). Photos are faithful public-domain reproductions from Wikimedia Commons ("05 · Five museums") |
| 23 Dec 2026 | The Uffizi's framework is built, still "planned" on the home page (opening it is the product owner's step), at the coordinator's call while the product owner slept, from the Uffizi mockup: its book of 100 works in 11 topics (content/uffizi/modules.json, rooms like "A16" with the letter first; the Botticelli rooms A9–A12, being rearranged, and the works moved from A40–A42 to C9–C10 are placed by name, not by room). Every work has a free-licence photo (public domain or CC0) or, for a few, a CC BY or CC BY-SA photo shown with its credit; seven ancient marbles with no such photo (the Apoxyomenos, Dionysus and Ampelos, the Farnese Hercules, the Spinario, the Prancing Horse, the Hermaphroditus, Sleeping Eros) and the Medusa (no uffizi.it record) were swapped for the Apollino, Pollaiolo's Hercules and Antaeus, Charity and Portrait of a Lady, Berruguete's and Luini's Salome, Allori's Hercules Crowned by the Muses and El Greco's Saints John and Francis, the map ("A U by the Arno": the Uffizi, the Tribune, Palazzo Vecchio, the Ponte Vecchio and the Vasari Corridor, drawn for the story), the cover drawing (the river front, "UFFIZI" and "FLORENCE"), the gallery walk's own architecture (`uffizi-corridor`: grotesque corridor ceilings, the Tribune's red dome and inlaid floor, the white and gold Niobe Room, pale plaster and grey stone rooms, a corridor or courtyard-loggia passage at the start of each chapter, plaque lines with two sources), the Florentine cats (Lulu's straw hat and lily pennant, TT's violet scarf, Lesly's headscarf), "Ciao!" lines and the spaghetti bar's thank-you lines ("05 · Five museums") |
| 23 Dec 2026 | The NGA's cover gets its own small building drawing, approved by the product owner: John Russell Pope's West Building in pink marble, its pillared portico and low dome, with "NGA" on the ground and "WASHINGTON" below ("05 · Five museums") |
| 23 Dec 2026 | "Start here" gets Lulu as tour guide, in each museum's look and wording; the trail becomes one list per museum, and the NGA's five are Ginevra de' Benci, The Feast of the Gods, van Eyck's Annunciation, Watson and the Shark and Woman with a Sunflower, picked by the product owner from nga.gov's Must-sees ("The 'Start here' trail") |
| 23 Dec 2026 | Eleven NGA levels that Lesly narrated now have their artist as narrator, because each artist has a reliable likeness: Canaletto (Visentini engraving after Piazzetta, 1735), Caspar Netscher (self-portrait, c. 1668, Rijksmuseum), François Boucher (pastel by Gustav Lundberg, 1741, Louvre), Jean-Baptiste Carpeaux (engraving after a photograph, 1875), Edouard Vuillard (Self-Portrait, Aged 21, 1889; two levels), Ernst Ludwig Kirchner (photographic self-portrait, 1913–15), Odilon Redon (photograph, c. 1880), Franz Marc (photograph, c. 1910), Gustav Klimt (photograph by Moriz Nähr, c. 1914), Orazio Gentileschi (Vorsterman engraving after Van Dyck) and Elizabeth Gilbert Jerome (Self Portrait at 35, 1859; speaker pronoun "her"). Lesly keeps unknown makers, contested attributions and artists with no reliable likeness; Ribera, Fragonard, Clouet, Bellini and Savage stay with Lesly until the product owner decides ("Character layer") |
| 23 Dec 2026 | Heads for Auguste Renoir (photograph, c. 1875, Musée d'Orsay), Amedeo Modigliani (photograph by Paul Guillaume, 1915) and Henri de Toulouse-Lautrec (photograph by Paul Sescau, 1894), drawn for NGA batch 16 and built straight into their levels at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 23 Dec 2026 | Heads for Pietro Perugino (self-portrait fresco, Collegio del Cambio, Perugia, c. 1500), Gian Lorenzo Bernini (self-portrait, c. 1623, Galleria Borghese) and Sir Joshua Reynolds (self-portrait, c. 1750, Yale Center for British Art), drawn for NGA batch 14 and built straight into their levels at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 23 Dec 2026 | Heads for Filippino Lippi (his self-portrait in the Brancacci Chapel fresco, Florence, c. 1482–85) and Diego Velázquez (self-portrait, c. 1650, Valencia), drawn for NGA batch 13 with the Florentine cap and the Spanish golilla collar as local touches, and built straight into their levels at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 23 Dec 2026 | Head for Paul Gauguin (photograph "Paul Gauguin Wearing a Breton Jacket", c. 1891, by Louis-Maurice Boutet de Monvel), drawn for NGA batch 11 with his Breton jacket band as the local touch, and built straight into his level at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 23 Dec 2026 | Head for Robert S. Duncanson (photograph, c. 1860s), drawn for NGA batch 10 and built straight into his level at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 23 Dec 2026 | Heads for George Inness (cabinet card by Napoleon Sarony, after 1875) and Hiram Powers (signed albumen photograph, c. 1860s), drawn for NGA batch 9 and built straight into their levels at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 22 Dec 2026 | Heads for Bartolomé Esteban Murillo (Self-Portrait, c. 1670-1673, National Gallery, London) and George Caleb Bingham (Self-Portrait, c. 1834-1835, Saint Louis Art Museum), drawn for NGA batch 8 and built straight into their levels at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 22 Dec 2026 | Heads for Francisco Goya (portrait by Vicente López, 1826, Prado) and Samuel F. B. Morse (Brady studio photograph), drawn for NGA batch 7 and built straight into their levels at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 22 Dec 2026 | A head for J. M. W. Turner (Self-Portrait, c. 1799, Tate), drawn for NGA batch 6 and built straight into his level at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 22 Dec 2026 | Heads for three more NGA artists, Edouard Manet (photograph by Nadar; his hair colour is a reading of a sepia print), Thomas Cole (Frederic Edwin Church, Portrait of Thomas Cole, c. 1845, NGA 2025.89.17; pencil, so his hair colour is a reading) and John Constable (Ramsay Richard Reinagle, c. 1799, National Portrait Gallery, London), drawn for NGA batch 5 and built straight into their levels at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 22 Dec 2026 | Heads for three more NGA artists, Vincent van Gogh (Self-Portrait, 1889, NGA 1998.74.5), Winslow Homer (photograph by Napoleon Sarony; his hair colour is not documented) and Thomas Gainsborough (Self-Portrait, c. 1759, National Portrait Gallery, London), drawn for NGA batch 4 and built straight into their levels at the coordinator's call; the sheet goes to the product owner with the batch report ("Character layer") |
| 22 Dec 2026 | Heads for three more NGA artists, Raphael (Self-Portrait, c. 1504–1506, Uffizi), Claude Monet (photograph by Nadar, 1899) and James McNeill Whistler (Gold and Brown: Self-Portrait, NGA 1959.3.2, with the white lock and eyeglass recorded by Pennell, 1908), drawn for NGA batch 3; sent to the product owner, and built in at the coordinator's call while the answer is pending (a head is easy to redraw) ("Character layer") |
| 23 Dec 2026 | Head for Parmigianino (Self-portrait in a Convex Mirror, c. 1524, Kunsthistorisches Museum, Vienna; Vasari records him painting it from a barber's convex mirror), drawn for Uffizi batch 3 and built straight into his level (Madonna with the Long Neck) at the coordinator's call, as with the NGA heads; the sheet goes to the product owner with the batch report. |
| 2026-12-22 | Heads for three more NGA artists, Gilbert Stuart (self-portrait, 1778, Redwood Library), Edgar Degas (Self-Portrait with White Collar, c. 1857, NGA) and Frederic Edwin Church (cabinet photograph by Napoleon Sarony; his hair colour is not documented), shown to the product owner, who said "continue"; their levels switch from Lesly to the artists ("Character layer") |
| 2026-12-22 | The NGA catalogue lists Degas's *Little Dancer Aged Fourteen* as the original wax (1999.80.28) instead of the plaster cast made from it about 1920 (1985.64.62): the original is the work the museum's own story is about, and both stand in the same gallery. Coordinator's call, for the product owner to confirm ("Content pipeline") |
| 2026-12-22 | Local flavour for every museum, in pictures and words: at the NGA the helper cats wear baseball caps and TT, Lulu and Lesly talk American English (registry `cats`, per-museum line pools). Product owner, 22 Dec 2026 ("05 · Five museums") |
| 2026-12-22 | The NGA opens on the world map (status `live`) with its first 5 levels, and its narrators say "Hello!" instead of "Bonjour!": a `greeting` per museum in the registry. Product owner's choice on 22 Dec 2026 ("05 · Five museums") |
| 2026-12-22 | The NGA's map (two buildings on the Mall, floors by their own names) and its gallery-walk architecture (neoclassical West Building, modern East Building), after the approved mockup; the map and the walk read each museum's drawing and style ("05 · Five museums") |
| 2026-12-22 | Other museums' catalogues: buildings as wings with their own floor names, a room word ("Gallery"), room numbers with a letter, any number of topics, an optional appendix; the NGA's catalogue (100 works, 11 topics) added, its book built but not yet opened from the world map ("Catalogue file") |
| 2026-12-22 | One page tree for every museum: `/<museum>/` pages are built for each museum whose catalogue is set in the registry, from `content/<museum>/`, with the book title and food from the registry; the Louvre's pages and content stay where they are ("05 · Five museums") |
| 2026-12-22 | Heads for the NGA's first artists, Mary Cassatt (her self-portrait, c. 1880, National Portrait Gallery, Washington) and John Singleton Copley (his 1769 pastel self-portrait, Winterthur), approved by the product owner; a speaker can be `"pronoun": "her"`, so a woman artist's imagined lines say "not her own words" ("Imagined lines", "Data format") |
| 2026-12-22 | Gallery walk polish (product owner's feedback): four play scenes for the cats, also in the cover's hall; bigger photos and a lift-to-zoom (hover with a mouse, the centred work on touch); the Louvre's architecture room by room, as a swappable style per museum, with sourced plaque lines ("Gallery walk") |
| 2026-12-22 | The progress bar becomes the museum's country food (baguette, long pasta, hot dog, tanghulu, mockups approved 22 Dec 2026), picked from the registry; the Louvre keeps the baguette ("Baguette progress", "05 · Five museums") |
| 2026-12-22 | First framework steps for five museums: the museum registry (`content/museums.json`), and the Louvre moved under `/louvre/` with redirect pages at every old path; the root is the world map home (mockup approved 22 Dec 2026), and the Louvre's cover links back to it ("05 · Five museums") |
| 2026-12-22 | Five museums planned on a world map (Louvre, Uffizi, National Gallery of Art in Washington, MoMA, Palace Museum), 100 works each, topics from each museum's own site, the same features and art everywhere, and a country food as the progress bar (baguette, long pasta, hot dog, tanghulu). Same day: each museum's gallery walk also gets its own architecture (Louvre palace ornament, MoMA modernist), drawn from documented features. The product owner said go the same day and chose the NGA next. Product owner, "05 · Five museums" |
| 2026-12-22 | The gallery walk gets a way in from the cover: the gallery hall, a painted hall with one door per module, glimpsing each module's first room; and inside one room works go oldest first, checked by the content check (product owner's brief, 22 Dec 2026; "Gallery walk", "Order") |
| 2026-12-21 | The Louvre's own record photo may be used, credited and linked as its terms require, when no public-domain or CC0 photo of a work exists; first used for the Palissy basin. Product owner's choice on 21 Dec 2026 ("Image rights") |
| 2026-12-15 | TT and Lulu in the gallery walk: they run to keep up as you move and play when you stop; the second approved exception to "one loop per screen" ("Gallery walk") |
| 2026-12-15 | Gallery walk: one 2D painted corridor per module, works hung room by room with a schematic-hang note, tap for the work sheet and its level; the product owner chose 2D over 3D. "Boundaries" now excludes only 3D walk-throughs ("Gallery walk") |
| 2026-12-14 | The question count follows the content (7 or 8 for a rich work, fewer when the sources hold less, at least 3, never padded); built levels are never re-cut for count. The only hard time limit is one work, level plus close-up round, within 10 minutes; the 7-minute level cap becomes a warning. Product owner, 19 Oct 2026, superseding the same day's "5 or 6"; written into the spec before the bundle levels are built |
| 2026-10-25 | Product owner's follow-ups: the baguette is the only progress indicator (segment bar and "Question n / N" removed), low-key, with an aria progress label; TT says a short encouraging line per countdown state; the baguette and full-bellied Lulu also in close-up rounds; the six thank-you lines approved ("Visit countdown and baguette progress") |
| 2026-10-25 | Visit countdown on the cover (TT the kitten, with "N days to the Louvre", future dates only, one new localStorage key `visit:v1`) and baguette progress in levels with Lulu the cat, full-bellied with a warm thank-you line on the level-cleared page ("Visit countdown and baguette progress") |
| 2026-10-19 | 5 or 6 questions per level, replacing the flexible "at least 3" of 15 Oct; the product owner: "I still want 5–6 questions per level, not 3–5-minute fast-food learning." Target length stays about 5 minutes and the time caps are unchanged; the seven 4-question levels only warn until they are expanded ("Rules for one level") |
| 2026-10-19 | `rowNote`: a plain-words reason on the chapter row for works not on view ("Status"). This spec rewritten to describe the live product |
| 2026-10-18 | Lesly's one-time introduction line ("Pages and interaction"); the standard batch pipeline for the 100 works ("Content pipeline") |
| 2026-10-17 | More artists' voices, not only Lesly; one tag for every imagined line ("Narrators and voices"). Floors are "Floor", never "Level". Navigation fixes: chapter cleared pages, `?from`, the cover's "Continue" |
| 2026-10-15 | Painted-head standard with Leonardo as benchmark; Lesly replaces the marble block; the cover's Louvre drawing ("03 · DESIGN"). Flexible question counts, with the time budgets as the only cap (replaced on 2026-10-19 by 5 or 6 per level) |
| 2026-10-14 | Map A with its idle loops as the one motion exception; close-ups per work in chapters; the trail stays the five 0.5 levels ("0.6 · Museum framework") |
| 2026-10-13 | Version 0.6, the museum framework: free chapters with "Next up", per-work close-ups, off-view works stay listed last. Restrained motion in the After Hours manner ("Motion") |
| 2026-10-09 | Depth standard and correction cards ("How to write"); the Close-Up Challenge; doodle chrome with painted heads, Gaegu and Nunito; CC0 sculpture photos (Venus de Milo by Shonagon, Winged Victory by Wilfredor) |
| 2026-10-07 | The five trail artworks; the product, its content and this spec are in English |

---

You build it yourself; we help you get there.
