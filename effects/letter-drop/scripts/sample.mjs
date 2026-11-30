import {readFile} from 'node:fs/promises';
import {createMotion} from './motion.mjs';
const curves=JSON.parse(await readFile(new URL('../references/motion-curves.json',import.meta.url),'utf8'));
const request=JSON.parse(await readFile(process.argv[2],'utf8'));
console.log(JSON.stringify(createMotion(curves)(request)));
