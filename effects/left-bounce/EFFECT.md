---
name: left-bounce
description: Animate stacked lines entering from the left with staggered rebound, horizontal blur and reverse-order departure. Use for the saved 左边弹入 reference effect.
---

<!-- Saved effect bundled with motioncopy; not a standalone skill. -->

# Left Bounce (左边弹入)

> **中文：左边弹入** —— 多行文字依次从左侧滑入并淡入，轻微向右回弹，带水平模糊；退场按相反顺序离开。

Each complete line slides in from the left, fades in and rebounds slightly to the right. Preserve the stagger and horizontal blur. Exit reverses line order and includes the pre-exit rightward anticipation.

## Use

Read [integration.md](references/integration.md) before rendering. Use the bundled [motion curves](references/motion-curves.json) and [sampler](scripts/motion.mjs); these describe this saved effect, not arbitrary reference footage. For a different reference, analyze it rather than substituting this motion.

Resolve the new text and target from the request or editable item. Preserve spelling, language and intentional line breaks. Inherit the approved target styling; otherwise request missing style choices when needed. Text, fonts, weight, size, colors and spacing remain editable. Do not hardcode a previous video's copy, position or project identifiers.

Keep each line as one shaped unit. Align settled positions according to the new layout; the source has a compact left-side stack. Entry can extend beyond the frame edge, but size the local asset for its motion envelope. No extra reveal mask is evidenced.

Inspect the target composition before placement. Use frame/fps in seconds; source samples run at 30 fps. Adjust static hold first when fitting duration, retaining complete entrance, rebound and exit. The sampler rejects durations shorter than its complete motion. It does not perform timeline edits or grant permission to alter unrelated items.

## Verify

Inspect actual rendered entrance, maximum overshoot, recovery, settled hold, exit anticipation, departure, last visible frame and following shot. Check glyph integrity, masks, motion envelope and collisions with faces, captions or adjacent overlays. A successful asset write does not prove rendering. Report reference-derived approximation honestly.
