# Integration

Load `motion-curves.json` and import `createMotion` from `../scripts/motion.mjs`. Call `createMotion(data)({time, duration})`, with time and duration in seconds. No model, editor or network dependency is required. The sampler returns normalized group states, phase, requested duration and minimum duration; the renderer supplies text and measured layout.

## Fields and renderer contract

each strip: translateHeight, visible, textOpacity. Multiply translateHeight by that strip’s full height. The white surface uses visible; the glyphs additionally use textOpacity. Do not scale glyphs to simulate clipping.

The sampler's outer `visible` result on each group overrides every channel: when false, draw nothing, even if a sampled scale remains nonzero. Preserve intentional opacity values in visible groups. Hold freezes the settled sample; no looping drift was observed. Values beyond the final source sample clamp to its final state, then visibility becomes false at the requested end.

## Timing and content adaptation

Entry samples are source frames 3–35; exit samples are 89–111, at 30 fps. Preserve the recorded relative delays by default. To align separate groups to speech, shift each entrance independently in seconds while retaining its trajectory, then ensure every group finishes settling before the common exit starts. Extend the hold or available slot when needed; do not silently cut motion.

The bundled groups are motion roles, not a required character count. Map the requested text explicitly to these roles. Do not silently drop extra lines or invent missing text. If group count differs, adapt grouping and stagger deliberately, recompute the minimum duration and document the mapping; the sampler does not invent extra groups. Keep Unicode shaping and ligatures intact; these effects do not require grapheme-by-grapheme splitting. Measure real glyph bounds after fonts load instead of estimating proportional text with character counts.

## Editor use

Use current editor APIs. In hosts requiring import-free inline JSX, inline the curve data and sampling helper, bind time to the actual frame/fps, and read editable values from instance properties. Use a natural asset box containing the motion envelope, then set placement through the editor. For an existing compatible asset, prefer a new instance with overrides; changing shared source affects all its uses. An adapter must respect the host's current source revision/update mechanism.

## Provenance and limits

Curves were measured from the user-provided 白底 recording: 2080×1080, 30 fps. They represent observable projected movement, not recovered original keyframes. Solid bounds, text bounds and/or row templates were measured on consecutive decoded frames. Compression, duplicate recorded frames and invisible poses limit precision. Source footage, fonts, project media, fixed copy and timeline IDs are intentionally excluded. These resources are for local reuse; no publication or global installation is implied.
