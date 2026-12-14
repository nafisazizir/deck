# Decks

- Read `.agents/skills/deck/SKILL.md` before touching a slide, baked art (`Baked`, `pnpm bake`, `public/baked`), or running the deck in an orb.
- Heavy slide art (shaders, glass blurs, SVG masks, looping CSS, phone timelines) goes in `Baked` and is exported with `pnpm bake <id>`. Commit the code, its `public/baked` files and `components/decks/baked.json` together.
- In an orb, start the dev server with `amp orb services ensure` and share the portal URL it prints. `?live` renders baked art from code.
- Check with `pnpm typecheck` and `pnpm lint`. UI changes need a screenshot of the slide, taken from `/bake/<deck>/<n>` at a 1280×720 viewport at 2×.
