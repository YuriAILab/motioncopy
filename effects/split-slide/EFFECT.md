---
name: split-slide
description: Animate a title as independently sliding upper and lower glyph halves with rebound and horizontal motion blur. Use for the saved 切开 reference effect.
---

<!-- Saved effect bundled with motioncopy; not a standalone skill. -->

# Split Slide (切开)

> **中文：切开** —— 标题被切成上下两半，分别横向滑动、回弹后合拢，带水平动态模糊。

Render one shaped text line twice, clipping one copy to its upper half and the other to its lower half. The lower half enters first from the left; the upper half follows. Both overshoot right and align exactly at rest. The upper half departs first.

## Use

Read [integration.md](references/integration.md) before rendering. Use the bundled [motion curves](references/motion-curves.json) and [sampler](scripts/motion.mjs); these describe this saved effect, not arbitrary reference footage. For a different reference, analyze it rather than substituting this motion.

Resolve the new text and target from the request or editable item. Preserve spelling, language and intentional line breaks. Inherit the approved target styling; otherwise request missing style choices when needed. Text, fonts, weight, size, colors and spacing remain editable. Do not hardcode a previous video's copy, position or project identifiers.

Split at the midpoint of measured visible glyph bounds (reference y=590 within glyph bounds y=546–634), not blindly at the midpoint of a padded line box. Both copies must share the same font, shaping, baseline, size and text. Apply horizontal transforms without moving the split boundary vertically.

Inspect the target composition before placement. Use frame/fps in seconds; source samples run at 30 fps. Adjust static hold first when fitting duration, retaining complete entrance, rebound and exit. The sampler rejects durations shorter than its complete motion. It does not perform timeline edits or grant permission to alter unrelated items.

## Verify

Inspect actual rendered entrance, maximum overshoot, recovery, settled hold, exit anticipation, departure, last visible frame and following shot. Check glyph integrity, masks, motion envelope and collisions with faces, captions or adjacent overlays. A successful asset write does not prove rendering. Report reference-derived approximation honestly.
