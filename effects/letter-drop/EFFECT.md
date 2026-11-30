---
name: letter-drop
description: Animate arbitrary text with staggered masked letter drops, overshoot, damped bounce, and reverse exit. Use for Letter Drop kinetic titles.
---

<!-- Saved effect bundled with motioncopy; not a standalone skill. -->

# Letter Drop

> **中文：逐字掉落** —— 文字逐个字符错位从上方掉落（带遮罩），过冲后弹跳落定，退场反向。适合活泼的动态标题。

Drop text units through a fixed top mask in sequence. Each unit overshoots, rebounds and settles. Reverse the sequence for exit, including the pre-exit bounce. Use the bundled trajectories rather than a generic slide or fade.

## Inputs

Required: text. Optional: font, color, size, line spacing, duration, placement and replacement target. Preserve original text and line breaks. Default to Noto Sans SC, white, weight 900 and transparent background. All styling defaults are user-selectable.

## Build

1. Read [integration.md](references/integration.md) for the engine and renderer contract.
2. Load `references/motion-curves.json` and `scripts/motion.mjs`. Use the resolved duration; never truncate bounce to fit a short clip.
3. Segment ordinary text by Unicode grapheme, not UTF-16 character. Keep combining marks and emoji sequences intact. The engine groups connected-script words; for additional scripts requiring shaping, supply equivalent shaped groups rather than breaking ligatures. Preserve reading direction and whitespace.
4. Map up to nine units across the reference stagger. Additional units extend the last trajectory at two-reference-frame offsets; reverse this order on exit. Multiple lines follow reading order.
5. Give each unit a fixed top clipping boundary and enough space below for overshoot. Measure actual glyphs and check font coverage. Do not add rigid character-width spacing to proportional English or connected scripts.
6. Expose text, font, color, size and spacing as editable controls. Recompute duration and layout after content changes. Modify only the requested target.

## Check

Inspect partial reveal, downward overshoot, upward recovery, settled hold, reverse exit and full disappearance. Check glyph integrity, direction, clipping and nearby content. Use dense frames or playback; a settled screenshot cannot verify bounce.
