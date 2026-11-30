---
name: line-flip
description: Animate arbitrary text with a staggered line flip, damped rebound, and reverse exit. Use for Line Flip titles with one or more lines.
---

<!-- Saved effect bundled with motioncopy; not a standalone skill. -->

# Line Flip

> **中文：逐行翻转** —— 每一行文字依次绕水平轴翻转入场，带阻尼回弹，退场时反向翻转收起。适合一行或多行标题。

Flip lines open from top to bottom, retain the damped rebound, then reverse the wobble and close bottom to top. Use the bundled curves; a simple rotation or generic spring is not equivalent.

## Inputs

Required: text. Optional: font, color, size, line spacing, duration, placement and replacement target. Preserve the supplied language, spelling, punctuation and line breaks. Default to Noto Sans SC, white, weight 900, transparent background. Let the user override these defaults.

## Build

1. Read [integration.md](references/integration.md) for the engine and renderer contract.
2. Load `references/motion-curves.json` and `scripts/motion.mjs`. Use the engine's resolved duration. It rejects durations that cut off motion.
3. Render whole shaped lines. Do not split characters, destroy connected scripts, or silently substitute missing glyphs. Verify font coverage and actual text bounds.
4. Keep equal sizes, centered lines and room for overshoot. Line breaks define the groups; blank lines retain spacing.
5. The first three lines preserve the reference variations. Additional lines repeat the third trajectory at five-reference-frame offsets; reverse this order for exit. Add time for more lines rather than accelerating the motion.
6. Create an editable template with text, font, color, size and spacing controls. Recalculate bounds and minimum duration after text or line count changes. Place or replace only the requested target.

## Check

Inspect first reveal, peak rebound, recovery, settled hold, pre-exit wobble and final empty frame. Verify all lines complete their motion, remain readable and avoid nearby content. Preserve the supplied curves across frame rates by using seconds. Do not claim completion from a static frame alone.
