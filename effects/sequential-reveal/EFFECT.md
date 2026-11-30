---
name: sequential-reveal
description: Animate three text groups with successive upward rebounds and an independently scaling label. Use for the saved 依次出现 reference effect.
---

<!-- Saved effect bundled with motioncopy; not a standalone skill. -->

# Sequential Reveal (依次出现)

> **中文：依次出现** —— 三组文字依次向上弹入，其中一个标签单独缩放。适合"主标题 + 副标题 + 标签"的组合。

The main and secondary groups rise from below and fade in, overshoot upward, then settle. The label scales in separately. Exit shrinks the label first, followed by downward departure of secondary and main groups. Keep all three readable together during the hold.

## Use

Read [integration.md](references/integration.md) before rendering. Use the bundled [motion curves](references/motion-curves.json) and [sampler](scripts/motion.mjs); these describe this saved effect, not arbitrary reference footage. For a different reference, analyze it rather than substituting this motion.

Resolve the new text and target from the request or editable item. Preserve spelling, language and intentional line breaks. Inherit the approved target styling; otherwise request missing style choices when needed. Text, fonts, weight, size, colors and spacing remain editable. Do not hardcode a previous video's copy, position or project identifiers.

The reference label sits above the title; the delivered adaptation used main, secondary, label in top-to-bottom reading order. Choose ordering from the new content rather than forcing the previous layout. No clipping mask is evidenced.

Inspect the target composition before placement. Use frame/fps in seconds; source samples run at 30 fps. Adjust static hold first when fitting duration, retaining complete entrance, rebound and exit. The sampler rejects durations shorter than its complete motion. It does not perform timeline edits or grant permission to alter unrelated items.

## Verify

Inspect actual rendered entrance, maximum overshoot, recovery, settled hold, exit anticipation, departure, last visible frame and following shot. Check glyph integrity, masks, motion envelope and collisions with faces, captions or adjacent overlays. A successful asset write does not prove rendering. Report reference-derived approximation honestly.
