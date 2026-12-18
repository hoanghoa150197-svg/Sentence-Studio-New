import test from 'node:test';
import assert from 'node:assert/strict';
import {hintPairs,ghostUnits,missingReadings,splitPinyin,canonicalCase} from '../modules/cumulative-hints.js';
import {seed} from '../modules/seed.js';
import {createCumulative,gradeCumulative,cumulativeDefaults} from '../modules/cumulative.js';
import {normalize} from '../modules/core.js';
test('English words keep their occurrence-specific readings when shuffled',()=>{
 const pairs=hintPairs(['I','read','read.'],'/aɪ riːd rɛd/','en');assert.deepEqual([pairs[2],pairs[0],pairs[1]].map(x=>[x.text,x.reading]),[['read.','rɛd'],['I','aɪ'],['read','riːd']]);
});
test('Ghost units preserve spaces, punctuation, exact original text and IPA',()=>{
 const target='I wake up.\n  Hello!';const u=ghostUnits(target,'/aɪ weɪk ʌp həˈloʊ/','en');assert.equal(u.map(x=>x.text).join(''),target);assert.deepEqual(u.filter(x=>x.reading).map(x=>x.reading),['aɪ','weɪk','ʌp','həˈloʊ']);assert.equal(missingReadings(u,'en'),false);
});
test('Joined Pinyin is split for every bundled Chinese lesson',()=>{
 for(const x of seed.zh){const u=ghostUnits(x.text,x.phon,'zh');assert.equal(u.map(p=>p.text).join(''),x.text);assert.equal(missingReadings(u,'zh'),false,x.text);}
 assert.deepEqual(splitPinyin('Wǒ měitiān liù diǎn qǐchuáng.',7),['Wǒ','měi','tiān','liù','diǎn','qǐ','chuáng']);
});
test('Pinyin follows words in shuffled hints and characters in ghost mode',()=>{
 const p=hintPairs(['我','每天','六点','起床','。'],'Wǒ měitiān liù diǎn qǐchuáng.','zh');assert.deepEqual(p.map(x=>x.reading),['Wǒ','měi tiān','liù diǎn','qǐ chuáng','']);
 const u=ghostUnits('我每天六点起床。','Wǒ měitiān liù diǎn qǐchuáng.','zh');assert.deepEqual(u.map(x=>x.reading),['Wǒ','měi','tiān','liù','diǎn','qǐ','chuáng','']);
});
test('Do not invent missing or ambiguous readings; Pinyin entry has no duplicate reading',()=>{
 assert.equal(splitPinyin('nǐ',3),null);assert.equal(splitPinyin('xian',2),null);assert.equal(missingReadings(ghostUnits('你好','nǐ','zh'),'zh'),true);assert.deepEqual(ghostUnits('nǐ hǎo','nǐ hǎo','zh',true).map(p=>p.reading),['','','']);
});
test('Case canonicalization preserves exact wrong characters, deletion, punctuation and extra input',()=>{
 assert.equal(canonicalCase('i WAKE up at SIX.','I wake up at six.'),'I wake up at six.');assert.equal(canonicalCase('hELLo, eNGLISH!','Hello, English!'),'Hello, English!');assert.equal(canonicalCase('i Woke','I wake'),'I woke');assert.equal(canonicalCase('i','I wake'),'I');assert.equal(canonicalCase('helloXX','Hello'),'HelloXX');
});
test('Ghost strict grading ignores English case but retains punctuation; old strict mode remains unchanged',()=>{
 const x=[{id:'a',text:'Hello.',phon:''}];assert.deepEqual(gradeCumulative(createCumulative(['a'],{mode:'ghost',strict:true}),x,['hello.'],normalize,'en'),[true]);assert.deepEqual(gradeCumulative(createCumulative(['a'],{mode:'ghost',strict:true}),x,['hello'],normalize,'en'),[false]);assert.deepEqual(gradeCumulative(createCumulative(['a'],{mode:'recall',strict:true}),x,['hello.'],normalize,'en'),[false]);assert.equal(cumulativeDefaults().ghostOpacity,25);assert.equal(cumulativeDefaults().phon,true);
});
