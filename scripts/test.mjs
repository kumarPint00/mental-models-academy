import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {execFileSync} from 'node:child_process';
const html=readFileSync('public/index.html','utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
for(const file of scripts)execFileSync(process.execPath,['--check','public/'+file]);
const data=runInNewContext(scripts.filter(p=>p!=='app.js').map(p=>readFileSync('public/'+p,'utf8')).join('\n')+'\n;({LAWS,GROUPS,STARTS})');
assert.equal(data.LAWS.length,500);assert.equal(data.GROUPS.length,15);
assert.equal(data.STARTS.length,16);assert.equal(data.STARTS.at(-1),500);
const names=new Set;
for(const [i,l] of data.LAWS.entries()){
 assert.equal(l.id,i);let key=l.name.toLowerCase().replace(/[^a-z0-9]/g,'');assert(!names.has(key),'Duplicate '+l.name);names.add(key);
 assert(l.group>=0&&l.group<15);assert(i>=data.STARTS[l.group]&&i<data.STARTS[l.group+1]);
 for(const k of ['name','type','definition','mechanism','example','everyday','apply','caveat','question','correct','exercise'])assert(typeof l[k]==='string'&&l[k].trim(),l.name+' '+k);
 assert.equal(l.steps.length,3);assert(l.steps.every(Boolean));assert.equal(l.wrong.length,2);assert.equal(new Set([l.correct,...l.wrong]).size,3);
 assert(l.related.length>0&&l.related.every(x=>Number.isInteger(x)&&x>=0&&x<500&&x!==l.id));
}
console.log('PASS: 500 uniquely named validated lessons, 15 modules, 1,000 knowledge checks; JS syntax valid.');
