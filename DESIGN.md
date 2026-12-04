---
name: Kalguuran rune tablet
mode: operate
---

# Design

Light, cold stone over the running game: the overlay is a pale granite tablet with engraved hairlines; names sit on dark rune-slate inlays in the game's own rarity colours; prices are molten gold that ignites once when it arrives. Semi-transparent window (opacity setting, default 0.9) so the game shows through.

## Colour

Restrained: stone neutrals plus two reserved accents.

| Token | Value | Use |
|---|---|---|
| `--stone` / `--stone-hi` / `--stone-2` / `--stone-3` | #eef1f3 / #f8fafb / #e2e8ec / #d3dbe1 | ground, panels, inputs, tracks |
| `--line` / `--line2` | rgba(38,58,74,.13) / .28 | engraved hairlines, panel borders |
| `--ink` / `--text` / `--ink-2` / `--dim` | #1d2830 / #26323b / #46545f / #5d6b76 | text hierarchy |
| `--slate` / `--slate-2` | #232d35 / #2d3943 | rune inlays: item name strip, primary button, keycaps |
| `--price` / `--price-hi` | #94540a / #c27a17 | prices only (numbers, active marks, focus) |
| `--decide` / `--decide-bg` / `--decide-ink` | #1f7a72 / rgba(31,122,114,.11) / #0f5a53 | reserved: "which currency to sell in" decision only |

Rarity on stone uses deep versions (`--magic` #3f45c4, `--rare` #7d6200, `--unique` #a14a0c); inside slate inlays the game's own bright colours (#9a9cff, #ffef7a, #ee8a3c). Listing tooltips (`#lotPop`) stay a dark game-style inlay.

## Type

- Fontin (game face) for item names and mod lines; Fontin SmallCaps for tabs, section titles, primary button.
- System UI sans for everything operational; all numbers `font-variant-numeric: tabular-nums`.
- Price scale: quick window 28px, estimate 28px, poe.ninja panel 24px; body 13px; meta 11–12px.

## Components

- Panels: `--stone-hi` fill, `--line2` border, 7px radius, white top engrave (`inset 0 1px 0`), soft offset shadow.
- Item head: slate inlay with two carved gold hairlines drawn in on appear.
- Estimate (`.est`): label, ignited price, range, confidence pill (high/mid/low), market strip (log-scale dots: fresh solid, aging/stale faded, outliers dashed; gold band = estimate range; gold mark = estimate), sub-line, decision line (patina) or quiet line.
- Tips: stone plaques with a round tone badge holding a drawn SVG glyph (money gold, craft blue, warn red, info slate); no side bars.
- Smart-search steps: pills, chosen step gold-tinted.

## Motion

One authored moment: the price ignites (blur → gold glow → rest, 1s, once). Supporting: carve lines on the name strip, band grows from the left, dots drop in with stagger, rows slide in, tips slide from the right edge with a short blur, main button gold sheen on hover, tab underline grows. Ease `cubic-bezier(.2,.8,.2,1)`. `prefers-reduced-motion` disables all of it.

## Themes (2026-12-04)

- **Smoky glass** (default, `body.theme-smoke`): cold dark slate `#1b2126`/panels `#262e35`, light text `#eef1f2`, gold prices `#f3c56e`, patina decision `#45b8ab`; window opacity 0.9 — the user rejected the light stone as "too light, not transparent" and 0.82 as unreadable over bright scenes.
- **Light stone** (`theme: stone` in settings): the original Kalguuran tablet above.

## Layout of the full price check

Name strip → price block (estimate, range, confidence word «точно / примерно / разброс большой», market strip, one line «Ставь X» rounded in the selling currency) → filters collapsed into one summary line («Фильтры · точно, по 3 св. · 50 лотов») → listings. Advice: at most three, one short sentence each, full text on hover. The user asked for «проще, без нудятины».
