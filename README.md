# Decks

A read-only slides app, like Google Slides or Keynote with the editing taken out. Every deck is a set of React components built with [ziiz](https://github.com/nafisazizir/ziiz), so each slide works in light and dark.

| Deck | Slides | Based on |
| --- | --- | --- |
| Raising Adam | 21 | Nafis Riza, BrisJS, Dec 2026 |
| How always-on agents work | 18 | Lee Robinson, Stanford CS146S, Oct 2026 |
| Building the interaction layer for AI | 13 | Mati Staniszewski, ElevenLabs Summit NYC, Nov 2026 |

## Run it

```bash
pnpm install
pnpm dev
```

## Using it

- `/` lists the decks. Click one to open it.
- `/<deck>` shows a filmstrip of every slide, the selected slide large, and its speaker notes. A slide number in the hash, such as `/grok-bot#5`, opens on that slide.
- **Present** (P) plays the deck fullscreen. Click the right of the screen or press → to advance, the left third or ← to go back, Esc to stop.
- **Presenter view** (S) opens a second window with the current slide, the next slide, the notes and a timer. Both windows stay on the same slide, so you can drive the talk from either one.
- **Export PDF** (⌘P) prints every slide, one per page, in the current theme. Choose Save as PDF in the print dialog. Slide text stays real text you can select and search; only images and baked art are pictures. `/<deck>/print` is the page it prints.
- N toggles the notes, T flips light and dark.

## Adding a deck

1. Write the slides as components in `components/decks/<deck>/slides.tsx`. Each one renders at `size-full` on a fixed 1280×720 stage (`components/decks/slide-canvas.tsx`), which scales to fit wherever it is shown.
2. List them with titles and speaker notes in `components/decks/<deck>/deck.ts`.
3. Add the deck to `components/decks/decks.ts`.

Four ElevenLabs backgrounds are drawn by the streak shader in `components/labs/streaks/`, copied from nafisazizir.com Labs.

## Baked art

Anything expensive on a slide, such as the streak shader, the glass dock, the scripted iPhones or the moving Adam on the cover, sits in a `Baked` box (`components/decks/baked.tsx`). The deck shows an exported still or looping video in its place, so a slide costs an image instead of a GPU pass, and thumbnails never animate. The code stays the source:

- `?live` on any page, such as `/raising-adam?live#2`, renders the code instead.
- `pnpm bake <id>` re-exports one piece of art from a running dev server (`--url`, default `http://localhost:3000`) into `public/baked/` and `components/decks/baked.json`. `pnpm bake` with no id re-exports everything. It needs Chrome and ffmpeg.

`.agents/skills/deck/SKILL.md` has the full workflow, including running the deck in an Amp orb.
