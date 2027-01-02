import test from 'node:test';import assert from 'node:assert/strict';
import {KINDS,moveOf,moves} from '../room3d/src/live.js';
const no=w=>{throw Error(w)},vec=(x=0,y=0,z=0)=>({x,y,z,clone(){return vec(this.x,this.y,this.z)},set(a,b,c){this.x=a;this.y=b;this.z=c;return this},copy(v){return this.set(v.x,v.y,v.z)},multiplyScalar(k){return this.set(this.x*k,this.y*k,this.z*k)}}),thing=(x,y,z)=>({position:vec(x,y,z),rotation:vec(),scale:vec(1,1,1),material:{map:null,clone(){return{...this}}}});
test('動く家具：正しい動きはそのまま、知らない動きは「動かない物」として読む',()=>{
  for(const[k,n]of Object.entries(KINDS)){const m=[k,...Array(n).fill(1)];assert.deepEqual(moveOf(m,no),m)}
  for(const m of[['fly',1],['toString'],['__proto__',1],['constructor',1,2]])assert.equal(moveOf(m,no),null)});
test('動く家具：こわれたデータは読まない',()=>{
  for(const m of[null,'swim',{},[],[5,1],['bob',1,2,3],['bob',1,2,3,4,5],['bob',1,2,3,'4'],['bob',1,2,3,NaN],['bob',1,2,3,99],['wave',1,1,1,3],['wave',1,1,1,.5],['bob',...Array(20).fill(1)]])assert.throws(()=>moveOf(m,no),JSON.stringify(m))});
test('動く家具：元の場所のまわりだけを動き、ずっと動かしても、ずれていかない',()=>{
  const A=thing(1,2,3),B=thing(0,1,0),C=thing(0,0,0),D=thing(0,.5,0),E=thing(0,0,0),run=moves([[A,['swim',.3,.1,.05,1,0]],[B,['bob',.1,1,0,.1]],[C,['wave',.2,1,0,2]],[D,['rise',1,.3,0,.02]],[E,['flow',.1,.1]]]);
  for(let t=0;t<5000;t+=3.7){run(t);assert.ok(Math.abs(A.position.x-1)<=.3001&&Math.abs(A.position.y-2)<=.0501&&Math.abs(A.position.z-3)<=.1001);assert.ok(Math.abs(B.position.y-1)<=.1001&&B.scale.x>.85&&B.scale.x<1.15);assert.ok(Math.abs(C.rotation.z)<=.2001);assert.ok(D.position.y>=.5&&D.position.y<=1.5&&D.scale.x>0&&D.scale.x<=1)}
  run(2);const p=A.position.clone();run(4000);run(2);assert.deepEqual([A.position.x,A.position.y,A.position.z],[p.x,p.y,p.z])});
test('動く家具：魚は、鼻を進む方に向けて泳ぐ',()=>{const A=thing(0,0,0),run=moves([[A,['swim',.5,.2,0,1,0]]]);for(const t of[.3,1.4,2.9,4.4]){run(t);const x=A.position.x,z=A.position.z,r=A.rotation.y;run(t+.001);const dx=A.position.x-x,dz=A.position.z-z,l=Math.hypot(dx,dz);assert.ok((Math.cos(r)*dx-Math.sin(r)*dz)/l>.999)}});
