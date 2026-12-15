# Shared engine for the Starters game demos (window.E)

Each game is one page `games/gNN.html`, copied from `games/_template.html`. The page loads
`../shared/engine.css` and `../shared/engine.js`, then its own inline script inside `{ }`.
`games/_sample.html` is a tiny working example. `../../demos/index.html` (v2 demos) shows the
art and animation standard to match or beat: read it for style.

The page is opened inside an iframe of the menu page (`../index.html`). The back button and
"Về menu" button are wired by the engine.

## Page structure (keep these ids)
- `#game` section with `.hud` (`.avatar`, `.bubble .txt`, `.ear`), `.meter`, `#stage.stage`
  (set `--ar` to the aspect ratio; default holds `<svg id="scene" viewBox="0 0 520 300">`,
  `#layer` overlay div, `.flash`, `.start` overlay), and `#ctl.tray` under the stage.
- `#end` overlay, `#fx` canvas, `#skybg`. You may add more elements inside the stage or tray,
  or remove `#scene`/`#layer` if you draw differently (canvas inside the stage is fine).
- The `.start .who` div's `data-k` picks the critter shown on the start card.

## Life cycle
`E.init({start, reset})` — call once at the end of your script. `reset()` must put the game in
its idle state (called at load and on "Chơi lại"); `start()` runs after the player presses the
play button (audio is unlocked by that tap). Use screen id `'game'` in the helpers below.

## Speech and HUD
- `E.say('game', text, critterKey, extraEls=[])` — show `text` in the bubble, read it aloud
  (en-GB, slow), set the HUD avatar to `critterKey`, animate the talking mouth on the avatar and
  on any `extraEls` (elements that contain a `.critter` svg). The ear button replays the last line.
- `E.say0('game', critterKey)` — idle avatar, bubble "…".
- `E.speak(text, els)` — just speak.
- `E.react(el, 'happy'|'hmm'|'wave', ms)` — el contains a `.critter` svg.

## Feedback
- `E.meter('game', n)` — n empty stars. `E.award('game', x, y)` flies one star from screen x,y.
- `E.cheer('game', x, y, word?)` — success sound + confetti + big word + one star.
- `E.oops('game', el?)` — gentle "Try again" + avatar tilt + shake el. Follow it with a hint line.
- `E.flash('game', text, ok=true)`, `E.burst(x, y, n, {colors, shape:'rect'|'circle'|'star'|'heart', speed, size, up, g, life})`, `E.rain(n)`.
- `E.ending('game', artKey, titleVi, textVi, ribbonColor)` — end card with medal, 3 stars,
  confetti, fanfare, "Chơi lại" and "Về menu".

## Art
- `E.art(key, cls)` → `<svg viewBox="0 0 100 100">` of: apple banana orange egg cake bread lemon
  cat ball duck teddy book kite. `E.ART[key]` is the inner SVG string (to nest in your own svg).
- `E.critter(key, cls)` → animated character svg (viewBox 120×152, feet at y≈148): rabbit
  monkey bear keeper mouse giraffe owl detective. Classes: `in` (pop in), `wave`, `happy`,
  `hmm`, `talk`. Parts: `.bob .eyes .mouth .armL .armR`.
- `E.kid(p, i)` → `<g>` of a child for a 520×300 svg: p = {n, x, y (feet), top:'dress'|'tshirt',
  col, hair:'long'|'short', hc, pants, prop:'book'|'ice'|'kite'|'bike'|'ball'|''}.
- `E.bird(x,y,color,delay)`, `E.sunG(cx,cy,r,rayLen,n)`, `E.cloud(x,y,scale)` → svg strings.
- `E.OL` outline colour `#3a2e4f`, `E.st(w)` stroke attrs string, `E.shine(x,y,rx,ry,angle)`.
- `E.STAR`, `E.CHECK`, `E.CROSS`, `E.SPEAKER` icon svgs.

## Sound (Web Audio, synthesized)
`E.SFX.tap pick drop good bad boing whoosh pop star coin splash water bloom fanfare step bell`
and `E.note(freq, at, dur, type, vol, toFreq)`, `E.noise(at, dur, f1, f2, vol)`. `E.A()` returns
the AudioContext (or null). `E.muted` tells if the player muted sound.

## Input
- `E.draggable(node, ghostHTML, onDrop(x, y) → true (accepted) | false (rejected, flies back) | null (missed), stageEl)`
- `E.stagePt(stageEl, clientX, clientY, W, H)` → [vx, vy] in your viewBox or null;
  `E.toScreen(stageEl, vx, vy, W, H)` → [clientX, clientY]. `E.center(el)` → [x, y].
- The stage has `touch-action:none`. Use pointer events.

## Utilities
`E.wait(ms)`, `E.pick(arr)`, `E.shuffle(arr)`, `E.NUM[0..20]` number words, `E.RM` reduced motion.

## Ready-made CSS classes
Buttons `.btn` (+ `.green .blue .grape .ghosty`), `.opt` (110px picture button), `.tok`,
`.num`, `.paint`, `.yn` (+`.y .n`), `.tile` (letter tile), `.press` (press squash), `.hint`.
Motion: `.float .sway .drift .drift2 .bounce .spin .flutter .bird .kid .shake`. Keyframes you
can reuse: `land tokIn starPop wobble pulse ring fall flashIn bob blink talk hop tilt sway`.
Colour variables: `--ink --soft --card --card2 --line --sun --coral --leaf --sea --grape`
(each with a darker `--…D`).

## Testing (no installs needed)
`node --check` on your script, then
`node /tmp/jt/boot.js games/gNN.html 3000 /tmp/jt/play-gNN.js` from the demos3 folder.
The optional play script is the body of an async function `(d, w, wait)` where `d` is the
document: click through the whole game to the end card. It prints the bubble text, whether the
end card shows, and every JS error. jsdom has no layout (sizes are 0) and no real canvas, so
make your code survive zero sizes (no division by zero → NaN loops, no infinite loops).
