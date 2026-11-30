# Reconstructing motion from pixels

A rendered clip does not uniquely reveal its original keyframes or renderer. Match observable behavior. Record each unit's time, geometry, opacity, visibility and confidence. Store the source interval and coordinate system with fitted data. If a recording cuts off a phase, say so rather than fabricating it.

Ignore recording UI and unrelated overlays. Use stable, unoccluded frames as templates. For moving-camera footage, estimate background motion separately so it does not become text motion. If separation is unreliable, describe the uncertainty and compare visually.

## Choose the fit from observation

| Observed behavior | Useful measurement |
| --- | --- |
| Whole line translating | Template registration or glyph landmarks; fit x/y displacement and opacity |
| Independent letters | Track each visible unit and its stagger |
| Scale/in-plane rotation | Similarity or affine registration around a measured pivot |
| Perspective flip | Track corners/edges and fit projective transforms; box height alone is insufficient |
| Masked reveal | Jointly fit transforms and clip boundaries; distinguish clipping from opacity |
| Stroke draw, splits, deformation | Reconstruct paths, fragments or mesh/masks, not rigid translation |
| Motion blur | Compare edge spread against settled glyphs; reproduce only supported blur |

For translation on a stable background, let `T` be the settled template and `I(t)` the observed frame after background separation. For each candidate displacement, fit opacity using `dot(T_shifted, I) / dot(T_shifted, T_shifted)` and minimize residual error. Restrict the search to the same unit: another brighter row must not steal the match. Inspect low-opacity frames manually. Hidden transforms are unobservable; continuous extrapolation can connect visible samples but is not a measurement.

For planar flips, one possible normalized model is:

```text
x' = (a*x + b*y + tx) / (g*x + h*y + 1)
y' = (c*x + d*y + ty) / (g*x + h*y + 1)
```

Fit required degrees of freedom from visible landmarks. Convert coefficients to new glyph bounds before building renderer transforms. Check transform order, pivot and backface visibility separately. Do not use a planar model for non-planar deformation.

## Secondary motion and clocks

Store measured samples or fit curves with acceptable rendered residuals. Find overshoot extrema and direction changes; inspect frames before, at and after each. Compression jitter should not become animation, but do not smooth away real wobble.

For variable FPS, use timestamps. Reference time `t` maps to target time `t`, not the same frame index. Interpolate dense samples as a starting point. Keep entry and exit datasets separate, with an explicit hold. Do not substitute a fixed pose for a moving hold.

For new copy lengths, preserve unit-level trajectories and ordering. State how extra/fewer units are mapped and recalculate duration. Single-line copy need not acquire a fake second line; multiline copy must not be forced into a two-line template's dimensions.

## Two levels of verification

1. Motion fidelity: compare normalized translation, angle, scale, opacity, masks and phase times. When useful, privately render original reference copy to isolate motion from typography changes.
2. Target composition: render the user's copy in the actual scene. Check fonts, proportional spacing, motion envelope, readability, shadows and clearance from people/text.

Inspect real pixels, not only successful tool responses. Keep a short mismatch list and fix evidenced differences. Do not call a plausible approximation pixel-identical without a supporting comparison.
