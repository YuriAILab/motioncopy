import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const names = ['sequential-reveal', 'split-slide', 'left-bounce', 'white-strip-reveal', 'white-label-pop'];
const loaded = {};
for (const name of names) {
  const folder = new URL(`../effects/${name}/`, import.meta.url);
  const data = JSON.parse(await readFile(new URL('references/motion-curves.json', folder), 'utf8'));
  const {createMotion} = await import(new URL('scripts/motion.mjs', folder));
  const motion = createMotion(data);
  loaded[name] = {data, motion};
  for (const group of data.groups) {
    assert(group.samples.length > data.entry[1]);
    for (const row of group.samples) {
      assert.equal(row.length, group.fields.length);
      assert(row.every(Number.isFinite));
    }
  }
  const {minimum} = motion();
  assert.throws(() => motion({duration: minimum - 0.01}));
  const duration = minimum + 1;
  for (const fps of [24, 30000 / 1001, 60]) {
    for (let frame = 0; frame <= Math.ceil(duration * fps); frame++) {
      const result = motion({time: frame / fps, duration});
      for (const group of result.groups)
        assert(Object.values(group).filter(v => typeof v === 'number').every(Number.isFinite));
    }
  }
  const entryEnd = (data.entry[1] - data.entry[0]) / data.fps;
  assert.deepEqual(motion({time: entryEnd + 0.1, duration}).groups,
    motion({time: entryEnd + 0.7, duration}).groups, 'Hold must remain settled');
  assert(motion({time: duration, duration}).groups.every(g => !g.visible));
  assert(motion({time: duration + 1, duration}).groups.every(g => !g.visible));
  // Extending the hold must preserve the complete exit at matching end-relative times.
  const originalExit = motion({time: duration - 0.2, duration}).groups;
  const extendedExit = motion({time: duration + 1.8, duration: duration + 2}).groups;
  originalExit.forEach((group, i) => {
    for (const [key, value] of Object.entries(group)) {
      if (typeof value === 'number') assert(Math.abs(value - extendedExit[i][key]) < 1e-9);
      else assert.equal(value, extendedExit[i][key]);
    }
  });
}
const split = loaded['split-slide'].data;
assert(split.groups[1].samples[8][1] > 0 && split.groups[0].samples[8][1] === 0);
assert(split.groups.every(g => g.samples.some(v => v[0] > 0.15)));
const left = loaded['left-bounce'].data;
assert(left.groups[0].samples[9][1] > 0 && left.groups[2].samples[9][1] === 0);
const strips = loaded['white-strip-reveal'].data;
assert(strips.groups[0].samples.some(v => v[0] < -0.1));
assert(strips.groups[1].samples.some(v => v[0] > 0.1));
const pop = loaded['white-label-pop'].data.groups[0].samples;
assert(pop.some(([background, text]) => background > 0 && text === 0));
assert(pop.some(([background, text]) => background > 1 && text > 1));
console.log('Five saved effects: curves, duration, hold, fractional FPS and motion invariants passed.');
