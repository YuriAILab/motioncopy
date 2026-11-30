const sample = (values, frame) => {
  const q = Math.max(0, Math.min(values.length - 1, frame));
  const lo = Math.floor(q), hi = Math.min(lo + 1, values.length - 1);
  return values[lo].map((v, i) => v + (values[hi][i] - v) * (q - lo));
};

// Geometry is normalized; text, shaping, fonts and placement belong to the renderer.
export function createMotion(data) {
  const entrySeconds = (data.entry[1] - data.entry[0]) / data.fps;
  const exitSeconds = (data.exit[1] - data.exit[0]) / data.fps;
  const minimum = entrySeconds + exitSeconds;
  return ({time = 0, duration = Math.max(3.5, minimum + 0.5)} = {}) => {
    if (!Number.isFinite(time) || time < 0 || !Number.isFinite(duration) || duration < minimum)
      throw new Error(`Use nonnegative time and duration >= ${minimum} seconds.`);
    const exitAt = duration - exitSeconds;
    const frame = time >= exitAt
      ? data.exit[0] + (time - exitAt) * data.fps
      : Math.min(data.entry[1], data.entry[0] + time * data.fps);
    const visible = time < duration;
    const groups = data.groups.map(group => {
      const values = sample(group.samples, frame);
      const state = Object.fromEntries(group.fields.map((field, i) => [field, values[i]]));
      return {role: group.role, ...state, visible: visible && (state.visible ?? true)};
    });
    return {duration, minimum, phase: !visible ? 'absent' : time >= exitAt ? 'exit' : time < entrySeconds ? 'entry' : 'hold', groups};
  };
}
