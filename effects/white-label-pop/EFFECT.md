---
name: white-label-pop
description: Pop a text label using independent background and glyph scale curves, overshoot and reverse shrink. Use for the saved 白底弹出 reference effect.
---

<!-- Saved effect bundled with motioncopy; not a standalone skill. -->

# White Label Pop (白底弹出)

> **中文：白底弹出** —— 白色底板和文字分别按各自的曲线放大弹出（带过冲），退场时反向缩小。

The solid background grows from the center before the text appears. Text uses a delayed, independent scale curve. Both overshoot and settle. Exit briefly enlarges them, then shrinks the text and background separately to zero.

## Use

Read [integration.md](references/integration.md) before rendering. Use the bundled [motion curves](references/motion-curves.json) and [sampler](scripts/motion.mjs); these describe this saved effect, not arbitrary reference footage. For a different reference, analyze it rather than substituting this motion.

Resolve the new text and target from the request or editable item. Preserve spelling, language and intentional line breaks. Inherit the approved target styling; otherwise request missing style choices when needed. Text, fonts, weight, size, colors and spacing remain editable. Do not hardcode a previous video's copy, position or project identifiers.

Measure the text and set a padded panel width before animating. Background and glyph scales are uniform about a shared center. Expose panel width or padding, text size, text color and background color. Do not add a clipping reveal or translation.

Inspect the target composition before placement. Use frame/fps in seconds; source samples run at 30 fps. Adjust static hold first when fitting duration, retaining complete entrance, rebound and exit. The sampler rejects durations shorter than its complete motion. It does not perform timeline edits or grant permission to alter unrelated items.

## Verify

Inspect actual rendered entrance, maximum overshoot, recovery, settled hold, exit anticipation, departure, last visible frame and following shot. Check glyph integrity, masks, motion envelope and collisions with faces, captions or adjacent overlays. A successful asset write does not prove rendering. Report reference-derived approximation honestly.
