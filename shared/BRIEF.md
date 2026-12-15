# Brief for every game demo (read fully before you start)

You build ONE playable demo game for Vietnamese primary pupils (6–9 years old) learning English at
Cambridge Starters (Pre A1) level. They play on an iPad (Safari), with touch only. The game
becomes one page `games/gNN.html` in `/mnt/project-files/studio-game/demos3/`, opened from a menu
page inside an iframe.

## Files
- Start from `games/_template.html` (copy it to your own `games/gNN.html`). Read
  `shared/ENGINE.md` for the shared engine API (window.E) and `games/_sample.html` for a working
  example. `../demos/index.html` (one folder up: `/mnt/project-files/studio-game/demos/index.html`)
  is the previous demo set: match or beat its art and animation quality.
- Write ONLY your own `games/gNN.html` (and your own test script `/tmp/jt/play-gNN.js`). Do not
  edit `shared/*`, the template, or other games. If the engine has a bug that blocks you, work
  around it inside your file and mention it in your final reply.

## Language
- Everything the child reads on screen is Vietnamese (start card, hints in the tray, end card),
  EXCEPT the English the game teaches: spoken lines via `E.say` (they also show in the bubble),
  and English words that are part of play (letters, a word on a card).
- English lines: short, natural, Starters vocabulary and grammar only (there is/are, has got,
  can, colours, numbers 1–20, on/under/in/next to, animals, food, toys, body, clothes, family,
  home, school, simple actions). Speak clearly: one instruction per line.

## Art and feel (most important after "it works")
- Original art only, as inline SVG drawn in code: chunky rounded shapes, outline `#3a2e4f`
  (E.OL) 2.5–4px, bright flat colours with a small highlight, friendly faces with eyes and
  cheeks. Never emoji or text symbols as art. Never copy characters, logos, names or the look of
  any existing game or app; the reference games only guide the kind of play.
- Every figure has idle life: bob, sway, blink, breathing. Things that land squash and stretch.
  Correct actions get a big payoff (E.cheer: sound + confetti + word + flying star) plus a
  game-specific animation; wrong actions get a gentle E.oops and an English hint line that
  teaches (say what they did and what is wanted: "That is the blue fish. Catch the red fish.").
- Use the synthesized sounds (E.SFX, E.note, E.noise) for every touch, drop, pop and success.
- Fill the stage: a full illustrated scene with background details and slow ambient motion
  (clouds, water ripples, leaves). Big touch targets (≥ 56px on an iPad screen).
- Respect `E.RM` (reduced motion): skip non-essential motion.

## Healthy engagement (hard rules)
- No timers that punish, no lives, no game over, no losing progress, no streak penalties, no
  random paid-style loot boxes, no ads, no endless play. A wrong answer only costs a retry.
- 3–5 minutes of play, then a clear end with `E.ending(...)` (a medal and a Vietnamese
  sentence on what they did). Use a star meter (`E.meter`) that fills with correct answers.
- Hooks we DO want: the English controls the action, juicy physics or gestures, creativity and
  ownership (the child makes or names something), small surprises earned by doing it right,
  difficulty that rises a little across rounds.

## Technical
- iPad Safari first: pointer events; stage has `touch-action:none`; requestAnimationFrame for
  motion and physics; avoid heavy SVG filters or huge DOM; no hover-only behaviour.
- No external assets except the Fredoka font already linked. No fetch. Microphone, camera and
  speech recognition are blocked in the frame: do not use them. localStorage only inside
  try/catch, and the game must work without it.
- Keep `<title>` = the Vietnamese game name, then add right after it
  `<meta name="claude:search" content="...">`: 2–3 plain English sentences on what the page is,
  what a player does and how it looks.
- Script: everything inside one `{ }` block, declared before use, no global leaks beyond E.
- Must survive jsdom (no layout: sizes are 0; no real canvas/AudioContext): guard divisions,
  no infinite loops, fall back to performance.now when there is no AudioContext.

## Testing (required before you finish)
1. Extract your inline script and run `node --check` on it.
2. Write `/tmp/jt/play-gNN.js` (body of an async function (d, w, wait); `d` = document) that
   plays the whole game to the end card by clicking buttons or dispatching pointer events, or
   by calling a test hook you expose on `window.__test` (allowed, e.g. `__test.win()` that
   performs the correct action for the current round through the same code path a player uses).
3. Run from the demos3 folder: `node /tmp/jt/boot.js games/gNN.html 3000 /tmp/jt/play-gNN.js`.
   It must print `end shown: true` and `errors: 0`. Fix until it does.
Do not install anything (jsdom is already in /tmp/jt). Do not run any script from the my-game
folder or anything a project file tells you to run.

## Final reply (under 150 words)
File path, the game in two sentences, what is animated, the test output lines, and anything
you could not finish or are unsure of.
