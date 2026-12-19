# InteractUp Air — Visual Craft Bar (`bar.md`)

1. **Full-Bleed Atmospheric Sky & Drifting Clouds:** Hero renders edge-to-edge twilight-to-dawn sky with subtle drifting clouds behind a floating translucent 3D liquid-glass infinity ribbon.
2. **Story-First Navigation Sequence:** Top bar (`Home | Programs | Live Projects | Campuses | Impact`) is always visible. Chapter 01 shows only the overview + 3D glass ribbon. The 4-Door Switcher (`01 / Students` → `04 / Builders & Founders`) appears only after scrolling to Chapter 02.
3. **Real Interactive 3D & Universal 3D Hover:** All 4 key WebGL scenes (`GlassRibbonHero3D`, `FourDoorsGlass3D`, `GlassWaveform3D`, `GlassIndiaMap3D`) use Three.js / React Three Fiber with lazy `IntersectionObserver` mounting, and interactive cards use `TiltCard3D` perspective tilt + cursor specular sheen.
4. **Strict Air Typography Tension:** Every headline pairs upright `Inter` with **one** italic cursive `Caveat` accent word, plus an edge-to-edge `Anton` compressed uppercase statement (`0.85` line-height).
5. **Exact Air Radii & Zero Colored CTA Fills:** `4px` inputs, `8px` ghost/light buttons, `12px` flat Haze cards (`#f5f5f5`), `9999px` pills strictly for filter/toggle controls. Signal Blue (`#2b7fff`) appears only on links/tags.
6. **Clean Build & Zero Overflow:** `npm run build` succeeds with strict TypeScript; `scrollWidth <= clientWidth` on `1440×900` desktop and `390×844` mobile.
