# Pair of Postcards — Spot the Difference

Two near-identical illustrated "postcards" sit side by side; the right one hides
exactly 7 differences. Click a difference on either picture to mark it on both.
Three scenes, hand-drawn with canvas code only (no images, no network).

## Files
- `game/index.html` — page, two 615×532 canvases, HUD DOM, overlay panel.
- `game/style.css` — warm postcard palette, system fonts only.
- `game/src/scene-alpine.js` / `scene-oasis.js` / `scene-reef.js` — each exports
  `{name, paint(ctx,w,h,flags), diffs}` with 7 diffs {x,y,r}; `flags[i]=true`
  draws the altered variant (missing/added/recolored/moved objects, counts).
- `game/src/scenes.js` — imports the three, sets `window.Scenes`.
- `game/src/audio.js` — WebAudio SFX: found arpeggio chime, wrong buzz, hint
  sparkle, level-complete fanfare, click. Audio starts after first gesture.
- `game/src/game.js` — state, input, HUD, scoring, localStorage, shot modes.
- `main.ts` — copies `game/` + `screenshots/` to the output dir and writes
  `dossier.json` via vendor `buildDossier`.

## Scenes & differences (data-driven, right picture altered)
1. **Alpine Village** — chalets, clock tower, skiers, frozen pond, pines,
   snowman, falling snow. Diffs: lit windows, missing door, clock color,
   pennant, missing skier, shrunk pine, missing bird.
2. **Desert Oasis** — palms, camel train, tents, well, rug stall, dunes,
   golden-hour sky. Diffs: missing coconut, tent recolor, missing camel,
   missing bucket, rug recolor, missing birds.
3. **Coral Reef** — coral, tropical fish, turtle, treasure chest, bubbles,
   seaweed, sunken anchor. Diffs: missing fish, shell spots recolor, chest
   open w/ gold, missing bubble, seaweed length, coral recolor, starfish.

## Play
- **Click/tap** either canvas on a difference → ring + check marker on both
  pictures, chime, counter updates ("3 of 7 found", 7 dots in HUD).
- **Wrong click** → postcard shake, red X flash, mistake counter, +5s penalty
  factored into scoring.
- **Hint** (3 per level) pulses a dashed circle around a random unfound diff.
- **Timer** counts up; **score** from speed, accuracy, hints unused.
- Level-complete panel with 1–3 stars; finale panel after level 3 with total
  score and play-again. Best stars/score per level saved in `localStorage`.

## Controls & HUD
HUD: title, level name, found counter with 7 dots, timer, mistakes, score,
hint button, level select pills (1–3), mute, restart. Help line below board.
Keyboard: **H** hint · **R** restart level · **1/2/3** select level · **M** mute.

## Screenshot modes (deterministic, no input)
- `?shot=play` — level 1 Alpine, 3 of 7 marked, HUD live, no overlay.
- `?shot=oasis` — level 2 Oasis, 4 of 7 marked.
- `?shot=win` — level-complete panel over the reef scene, 3 stars, score shown.

Open `game/index.html` directly in desktop Chrome; everything is offline and
self-contained.
