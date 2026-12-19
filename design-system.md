# InteractUp — Air Design System Specification

> **Theme:** Midnight sky through glass sculpture (`#000000` void / `#426188` twilight sky transitioning to soft atmospheric horizon, `#f5f5f5` Haze islands, `#1b1b1b` Ink, `#ffffff` Whiteout, `#2b7fff` Signal Blue for links/tags only).

## Color Tokens
- `--color-whiteout`: `#ffffff` — Text on dark/sky canvas, ghost button `1px` borders, monochrome logos.
- `--color-haze`: `#f5f5f5` — Flat island cards, inputs, light buttons above the atmospheric sky.
- `--color-ink`: `#1b1b1b` — Text and `1px` borders on light Haze cards.
- `--color-black-void`: `#000000` — Deepest contrast layer, footer canvas, dark anchor.
- `--color-twilight-blue`: `#426188` — Desaturated steel-blue atmospheric accents & headings.
- `--color-signal-blue`: `#2b7fff` — Inline links, tags, and micro-highlights **only** (never primary CTA fills).

## Typography
- **Control (`Inter`, 400/500):** Primary UI, body (`16px`), nav (`14px`), buttons (`14px`).
- **Control Compressed (`Anton`, 400/900 uppercase):** Poster-scale statements (`clamp(64px, 13vw, 210px)`, `line-height: 0.85`).
- **Control Cursive (`Caveat`, 400/500 italic feel):** Single emphasized accent word inside upright headlines (`28px`–`64px`).

## Strict Shape & Elevation Rules
- Inputs: `4px` radius (`rounded-[4px]`)
- Buttons: `8px` radius (`rounded-[8px]`)
- Cards: `12px` radius (`rounded-[12px]`), zero drop shadows
- Images / 3D stages: `11px` radius (`rounded-[11px]`)
- Pills (`9999px`): **Only** for segmented toggles & filter chips.
- Every interactive card, button, and 3D stage uses tactile 3D cursor tilt (`TiltCard3D`).
