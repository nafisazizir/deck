# Deck study

Keynote slides from three companies, rebuilt in [ziiz](https://github.com/nafisazizir/ziiz), each shown next to the original frame it was cloned from.

| Pack | Slides | Source |
| --- | --- | --- |
| Grok Bot lecture | 18 | Lee Robinson, Stanford CS146S, Oct 2026 ([video](https://www.youtube.com/watch?v=L1OBRtfPS34), [slide transcript](https://leerob-always-on-agents.pages.dev/transcript)) |
| Vercel Ship | 22 | Ship 26 [London](https://www.youtube.com/watch?v=T1vs9jE-EEI), [NYC](https://www.youtube.com/watch?v=w6bjGDwn4ZY), [SF](https://www.youtube.com/watch?v=mocT5tlLKG0) and [Ship 2025](https://www.youtube.com/watch?v=lNmO7fDiyuE) keynotes |
| ElevenLabs Summit | 13 | Mati Staniszewski's [Summit NYC keynote](https://www.youtube.com/watch?v=c4iUBGu_bWQ) |

Every slide uses only ziiz tokens (ramp colours, type roles and materials), so each one works in light and dark. Four ElevenLabs backgrounds are drawn by the streak shader from nafisazizir.com Labs.

## Run it

```bash
pnpm install
pnpm dev
```

`/` lists the packs. `/<pack>` (`grok-bot`, `vercel-ship`, `elevenlabs`) is the viewer: ← → step through slides, 1 2 3 switch between side by side, clone and original, T flips the theme and F presents the clone fullscreen. A slide number in the hash, such as `/vercel-ship#7`, opens on that slide.

## Layout

- `components/decks/<pack>/`: each pack's slides, shared parts and `pack.tsx` (titles, sources and notes).
- `components/decks/slide-canvas.tsx`: the fixed 1280×720 stage every slide is authored on, scaled to fit.
- `components/decks/viewer.tsx` and `index-page.tsx`: the viewer and the front page.
- `components/labs/streaks/` and `components/shaders/layers/`: the streak shader, copied from nafisazizir.com.
- `public/decks/ref/<pack>/`: the original frames. The ElevenLabs ones are white-balanced to remove the camera's pink cast on the stage screen.

The original frames are captures from public talks, kept here for side-by-side study. The slides belong to their companies.
