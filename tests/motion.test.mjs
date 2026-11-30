import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createMotion as line} from '../effects/line-flip/scripts/motion.mjs';
import {createMotion as letter} from '../effects/letter-drop/scripts/motion.mjs';
const load = async name => JSON.parse(await readFile(new URL(`../effects/${name}/references/motion-curves.json`,import.meta.url),'utf8'));
const flip=line(await load('line-flip')), drop=letter(await load('letter-drop'));
for(const fn of [flip,drop]) {
  for(const text of ['Text','第一行\nSecond line','日本語\n한국어\nالعربية\nहिन्दी\n🙂','a\n\nb']) {
    const initial=fn({text,time:0});
    const settled=fn({text,time:initial.duration/2,duration:initial.duration});
    assert.ok(settled.units.every(u=>u.opacity>.95 || !u.text.trim()));
    for(const row of text.split('\n').keys())
      assert.equal(settled.units.filter(u=>u.row===row).map(u=>u.text).join(''),text.split('\n')[row]);
    assert.ok(fn({text,time:initial.duration,duration:initial.duration}).units.every(u=>u.opacity===0));
    assert.throws(()=>fn({text,time:0,duration:.2}));
  }
  const a=fn({text:'A',time:12/30}), b=fn({text:'A',time:24/60});
  assert.deepEqual(a,b);
}
// Preserve the visible first-line rebound, not just an entrance/exit.
const open=flip({text:'A',time:4/30}).units[0].matrix[5];
const rebound=flip({text:'A',time:9/30}).units[0].matrix[5];
assert.ok(open>.97 && rebound<.84);
// Preserve the downward overshoot from the drop reference.
assert.ok(drop({text:'A',time:7/30}).units[0].translateY>10);
const unicode=drop({text:'e\u0301👩‍💻',time:1});
assert.equal(unicode.units.length,2);
assert.equal(drop({text:'مرحبا',time:1}).units.length,1);
assert.ok(flip({text:Array(8).fill('x').join('\n')}).minimum>flip({text:'x'}).minimum);
console.log('Motion, timing, line-count and Unicode checks passed.');
