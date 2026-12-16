---
name: deck
description: Work on the slides in this repo and keep them fast. Use when adding or editing a slide or deck, adding anything heavy to a slide (shaders, canvas, blur or glass, SVG masks, looping CSS, scripted timelines), changing or re-exporting baked art (`Baked`, `pnpm bake`, public/baked), running or screenshotting the deck in an orb, or chasing a slow or janky slide.
---

# Deck

Slides are React components on a fixed 1280×720 stage (`components/decks/slide-canvas.tsx`). Every slide renders several times at once: the filmstrip thumbnail, the library cover, the stage, the presenter's current and next panes. So whatever a slide costs, the page pays it a dozen times. An orb has no GPU, so there the cost is far higher: one streak shader takes about 30 seconds to draw.

The rule that keeps the deck fast: **heavy art is baked**. It is exported once to a still or a looping video and shown as an `<img>` or `<video>`, while the code that draws it stays in the repo as the source.

## Run it in an orb

- `amp orb services ensure` starts `pnpm dev` from `.amp/services.yaml` and prints the portal URL. Share that URL, never localhost.
- `/<deck>#<n>` is the viewer. `/bake/<deck>/<n>` is one slide alone at 1280×720 with all its art live. Use it for screenshots of a single slide, the cheapest page there is: `agent-browser set viewport 1280 720 2`, open it, and screenshot.
- Add `?live` to any page, such as `/raising-adam?live#2`, to render every `Baked` from its code. Presenter view keeps the flag.
- A live slide with a shader can take a minute to appear in an orb. That is the software GPU, not a hang. Prefer the baked view unless you are editing the art.

## Baked art

`Baked` (`components/decks/baked.tsx`) wraps the expensive part of a slide:

```tsx
<Baked id="raising-adam/fix-phone" loop={15_000} themed className="size-full">
  <AdamFix />
</Baked>
```

- `id`: `<deck>/<name>`, unique across the app. The files are `public/baked/<id>[.light|.dark].{webp,jpg,mp4}`, listed in `components/decks/baked.json`. The `.jpg` is a copy of the still for the PDF export, which would embed a WebP losslessly.
- `loop` (ms): the art moves and is back on its first frame after this long. It exports a video that plays only while the slide is shown large and motion is allowed, plus a still of the reduced-motion frame for thumbnails. Derive it from the code's own constants, as `figures.tsx` does with `loop(PARTY, PARTY_REST)` and `cover` with `ADAM_LOOP`. Never hard-code a copy of the number.
- `themed`: the art changes with light and dark, so both are exported. Art inside a `.dark` subtree, or art that is opaque artwork like the streaks, needs only one.
- `className` gives it its box. The export is that box's pixels: what sits under it (a panel, the slide background) is baked in, and everything beside or over it is hidden while exporting. A baked box is opaque, so put it behind the slide's live content. The cover does this with `isolate` on the slide and `-z-10` on the `Baked`.
- An id that is missing from `baked.json` renders live. A new `Baked` works before it is exported, just slowly.

What to bake: WebGL or canvas drawing, `backdrop-filter` and large `filter: blur()`, SVG masks, infinite CSS animations, and `useTimeline` phone figures. What to leave live: text, layout, borders, gradients and other plain CSS. It is cheap, it is sharp at any size, and it follows the theme for free.

## Change baked art

1. Edit the code and check it with `?live` or on `/bake/<deck>/<n>`.
2. Export it: `pnpm bake <id> --url <dev server>`. Pass the full id or a deck slug. Inside an orb, use the service's local URL from `amp orb service status deck`, or the portal URL.
3. Look at what came out, the `.webp` with view_media and a few frames of the `.mp4`, then check the slide without `?live` in both themes.
4. Commit the code, `public/baked/…` and `baked.json` together. Art that does not match its code is a bug.

`pnpm bake` with no id re-exports everything and drops files no `Baked` uses anymore. It is slow in an orb, so run it only when every piece of art changed.

How the export works (`scripts/bake.mjs`, Playwright on agent-browser's Chrome, then ffmpeg): it opens `/bake/<deck>/<n>` with `prefers-reduced-motion: reduce` for the still. For a loop it installs a fake clock, then for each frame it advances timers, `Date` and `requestAnimationFrame` by 1/30 s, seeks every CSS animation and transition to match, and takes a screenshot. The output is the same on a slow orb as on a fast Mac. Anything driven by something else won't come out right, such as a `<video>`, a worker, or a network response. Keep loop art on timers and CSS.

Times in an orb: a streak still takes about 2 minutes, and a phone loop takes several minutes per theme. Run one id at a time as a background command and poll it. On a Mac with a GPU the same bake takes seconds. It needs `ffmpeg` there (`brew install ffmpeg`), and it uses Chrome, or the browser at `CHROME_PATH`.

## Keeping slides fast

- Never put a live shader, glass blur, mask animation or timeline on a slide without wrapping it in `Baked`.
- Motion that stays live must stop in thumbnails: gate it on `useSlideMotion(ref)` (`components/decks/use-slide-motion.tsx`), as `Stage` does. Animate only `transform` and `opacity`.
- Images go in `public/<deck>/` at the size they are shown at 2×, not camera originals.
- After a change that could cost frames, compare the deck viewer before and after in the orb's Chrome, looking at long main-thread tasks and fps on `/<deck>#1`.
