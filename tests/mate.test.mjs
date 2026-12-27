import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const r=f=>fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8');
const w={};vm.runInNewContext(r('data.js').split('window.TOPICS=')[0],Object.assign(w,{window:w}));
const cap=new Function(r('core.js').match(/const mineCap=.*/)[0]+';return mineCap')();
test('どの性格にも、全部の場面のセリフがある',()=>{const k=Object.keys(w.LINES.genki);for(const p in w.PERSONA)for(const x of k){const a=w.LINES[p]?.[x];assert.ok(Array.isArray(a)&&a.length&&a.every(s=>typeof s==='string'&&s),p+':'+x);for(const s of a)for(const m of s.match(/\{.*?\}/g)||[])assert.ok(['{u}','{m}','{t}','{r}'].includes(m),s)}});
test('描いた子は5人、もらった相棒は12人まで。数は別々',()=>{const a=[...Array(20)].map((_,i)=>({id:i,gift:i%2===0}));const z=cap(a);assert.equal(z.filter(m=>m.gift).length,10);assert.equal(z.filter(m=>!m.gift).length,5);assert.equal(cap([...Array(14)].map(()=>({gift:true}))).length,12)});
test('もらった相棒は、画像づくりの立ち絵に出ない',()=>{let n=0;for(const f of['studio.js','rewards.js','radio.js','info.js'])for(const l of r(f).split('\n'))for(const m of l.matchAll(/<button[^>]*data-a="(?:[a-z]*buddy|\$\{bud\})"/g)){n++;assert.match(l.slice(Math.max(0,m.index-30),m.index),/isMate\(\)/,f)}assert.equal(n,5);assert.match(r('studio.js'),/async function buddy\(\)\{\n  if\(isMate\(\)\)throw/)});
test('めがねの左右と幅：使っていない子の記録は前と同じ',()=>{const c=fs.readFileSync(new URL('../app/js/core.js',import.meta.url),'utf8');assert.match(c,/\(\+m\.ex&&\{ex:/);assert.match(c,/m\.ew&&\+m\.ew!==1&&\{ew:/)});
