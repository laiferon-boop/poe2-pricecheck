# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One player of Path of Exile 2 (Russian client, borderless windowed fullscreen, Forbidden Rites league) checking loot mid-session: mapping, sorting the stash in the hideout, deciding in seconds whether an item is worth listing, crafting further, or vendoring.

## Product Purpose

A price-check overlay in the spirit of Exiled Exchange 2 / PoE Overlay II. Hover an item, press a key: the window appears over the game with what the item is worth on the official trade site (instant buyout only), how it compares to similar listings, and short advice on how to sell or craft it. Success: the price is readable within a fraction of a second, and the player sells at the right price in the right currency without opening the trade site.

## Positioning

Not just a number: a "smart search" relaxes the comparison step by step (exact, −15%, −30%, then drops the least important property) until enough similar listings exist, and the advice column turns the market data into decisions — which currency sells better, whether a cheap base is worth a few orbs, which listings are bait.

## Operating Context

- Overlay window drawn over the running game (Edge app window, frameless, semi-transparent, always on top); local server at 127.0.0.1:8768.
- Hotkeys only while the game is focused: Alt+D quick price (small window under the cursor, disappears when the mouse leaves it), Alt+S full price check with filters and advice (stays until closed), Alt+Q item properties, Alt+1 open the window (settings, history).
- Data: official trade API (ru.pathofexile.com, rate limits per IP and per account; login taken from the player's Chrome via a small extension), poe.ninja and poe2scout prices.

## Capabilities and Constraints

- Item parsing, filters and trade queries come from the Exiled Exchange 2 core (MIT).
- Trade search is limited (8 per 10 s, 15 per minute, 60 per 5 min, 600 per 3 h per IP; 3 per 5 s per account): every extra request costs; the UI must never fire searches on its own beyond the smart-search budget.
- All UI text is Russian; tier labels on listings stay in English short form (P1, S2).
- Hotkeys and window behavior are fixed (confirmed by the user): redesign changes look, not behavior.

## Brand Commitments

- Visual reference is Path of Exile 2 itself (item tooltips, rarity colors: normal grey, magic blue, rare yellow, unique orange), not a copy of it.
- The window stays semi-transparent over the game (user requirement).
- User asked for: light tones in PoE 2 style, crisper text and numbers, more animation, "fashionable and beautiful".

## Evidence on Hand

- Real item texts from the user's game: `cache/items/*.txt`; real Russian trade items: `tests/fixtures/ru_items.json`.
- No logo, no brand assets beyond PoE rarity conventions and the Fontin font used by the game.

## Product Principles

- The price comes first: it must be legible at a glance before anything else animates in.
- Every number states its currency and source.
- Advice is short and actionable; no tip without a reason in the data.
- Spend trade requests as if they were money.

## Accessibility & Inclusion

Readable over any game scene: text contrast must hold on top of bright and dark game backgrounds at the configured opacity.
