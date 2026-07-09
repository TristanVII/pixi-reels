# pixi-reels (CSX fork — prebuilt artifact)

This branch is a **prebuilt, root-level artifact** of the `pixi-reels` package so it
can be consumed directly as a git dependency (the upstream repo is a monorepo where
the package lives at `packages/pixi-reels`, which pnpm/npm can't install by subpath).

- Source fix branch: `fix/cascade-survivor-vanish` (f5ccdc2350fb9d83eabeb572ea7233422317c35c)
- Change: cascade never parks moving symbols at alpha 0 during the place→drop
  handoff (fixes the tumble/reveal survivor "blink"). Mirrors gates-of-fire-horse.
- Rebuild: on the source branch run `pnpm --filter pixi-reels build`, then copy
  `packages/pixi-reels/{dist,package.json}` here.

Do not edit `dist/` by hand — it is generated.
