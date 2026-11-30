# Integration

The core is pure JavaScript: no model, agent, editor, DOM, or network dependency.

Load `motion-curves.json`, import `createMotion` from `scripts/motion.mjs`, then call the returned function with `{text, time, duration, fontSize}`. Time and duration are seconds. Output includes resolved duration, minimum duration, and render units. At or after duration, all units are transparent. Preserve whitespace and row order.

The CLI `node scripts/sample.mjs input.json` emits one frame as JSON. Its input uses the same object. Node 18+ with full Intl support is required. Font size defaults to 95; duration is computed when omitted. Font, color, position and actual glyph measurement belong to the renderer.

## React adapter

`adapters/TextMotion.jsx` accepts curves, text, time, duration, fontFamily, fontSize, color and rowGap. Use React with JSX compilation; supply frame/fps as time for frame-based renderers. Load fonts before measuring or rendering. Defaults: Noto Sans SC, white, weight 900. Keep the natural box large enough for all lines and rebound overshoot. Measure actual text; character-count estimates are not font measurements.

## Editor adapter

For ChatCut or another editor, read the current creation API. Inline the core and curves when module imports are unsupported, bind time to the host frame/fps and expose text/font/color/size properties. Use the editor's native placement and export tools. Modify only the selected instance; clone a shared asset before changing its animation. The included React component is a visual adapter, not a drop-in payload for import-free JSX hosts.

## Motion data

Curves were fitted from a user-supplied reference recording. They are sampled at 30 fps and represent projected motion, not original source keyframes. Preserve the curves; adjust the hold rather than speeding up rebounds. Source footage, fonts and original template files are not included.
