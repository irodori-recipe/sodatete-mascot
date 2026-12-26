import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const r=f=>fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8'),line=(s,a)=>s.split('\n').find(l=>l.startsWith(a));
const T=r('tools.js'),c={window:{},S:{ntalk:true,kng:'',gen:{ゲーム:{h:1}},nhide:[]},NEWS:{items:[['新作$&「A」','M','https://example.com/a?x=1&y="2',['ゲーム'],'']]},kws:()=>[],hit:()=>false,SAD:/訃報/,dayKey:()=>'2026-12-20',pick:a=>a[0],safeURL:u=>/^https?:\/\//i.test(u)?u:'',ic:()=>'',Date,Map};
c.esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
vm.runInNewContext([line(T,'const said_='),line(T,'function newsTalk'),line(r('app.js'),'const bubIn='),'this.talk=newsTalk;this.bub=bubIn'].join('\n'),c);
test('相棒が話したニュースは、吹き出しからその記事をひらける',()=>{const t=c.talk();assert.equal(t,'「新作$&「A」」だって。もう見た？');const h=c.bub(t);assert.ok(h.includes('href="https://example.com/a?x=1&amp;y=&quot;2"'));assert.ok(h.includes('rel="noopener noreferrer"'))});
test('ふつうのひとことには、リンクがつかない',()=>{assert.equal(c.bub('<b>やあ'),'&lt;b&gt;やあ')});
