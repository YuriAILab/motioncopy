---
name: white-strip-reveal
description: Reveal two text-bearing strips through opposing fixed masks with rebound. Use for the saved 白底 reference effect, distinct from a scaling label.
---

<!-- Saved effect bundled with motioncopy; not a standalone skill. -->

# White Strip Reveal (白底)

> **中文：白底** —— 两条带文字的白底长条，从方向相反的固定遮罩里露出并回弹。与"白底弹出"不同，它不是缩放。

The upper strip rises from below a fixed bottom clipping edge; the lower strip moves downward from above a fixed top edge. The text travels with its strip and has separately measured opacity. Both rebound before settling. The lower strip retracts first.

## Use

Read [integration.md](references/integration.md) before rendering. Use the bundled [motion curves](references/motion-curves.json) and [sampler](scripts/motion.mjs); these describe this saved effect, not arbitrary reference footage. For a different reference, analyze it rather than substituting this motion.

Resolve the new text and target from the request or editable item. Preserve spelling, language and intentional line breaks. Inherit the approved target styling; otherwise request missing style choices when needed. Text, fonts, weight, size, colors and spacing remain editable. Do not hardcode a previous video's copy, position or project identifiers.

Use independent fixed masks: upper allows space above the settled strip, lower allows space below. Keep enough room for overshoot. The strip width follows actual text width plus padding. Very thin first/last edge lines are threshold-limited in this measurement; do not claim pixel-identical recovery.

Inspect the target composition before placement. Use frame/fps in seconds; source samples run at 30 fps. Adjust static hold first when fitting duration, retaining complete entrance, rebound and exit. The sampler rejects durations shorter than its complete motion. It does not perform timeline edits or grant permission to alter unrelated items.

## Verify

Inspect actual rendered entrance, maximum overshoot, recovery, settled hold, exit anticipation, departure, last visible frame and following shot. Check glyph integrity, masks, motion envelope and collisions with faces, captions or adjacent overlays. A successful asset write does not prove rendering. Report reference-derived approximation honestly.
