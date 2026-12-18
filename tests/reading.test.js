import test from 'node:test';import assert from 'node:assert/strict';import {align,generateReading,localIPA} from '../modules/reading.js';
test('English saved IPA aligned by occurrence',()=>{assert.deepEqual(align(['read','read.'],'/riːd rɛd/','en').map(x=>x.reading),['riːd','rɛd']);});
test('Chinese phrases and punctuation retain alignment',()=>{assert.deepEqual(align(['我','喜欢','你','。'],'wǒ xǐ huān nǐ','zh').map(x=>x.reading),['wǒ','xǐ huān','nǐ','']);});
test('mismatched Chinese readings are not guessed',()=>{assert.equal(align(['你好'],'nǐ','zh')[0].reading,'');});
test('offline IPA generation uses bundled dictionary',async()=>{assert.ok(localIPA('hello'));const r=await generateReading('Hello world!','en');assert.equal(r.unknown.length,0);assert.ok(r.phon.endsWith('!'));});
