// お部屋とお庭に舞うもの。1枚の小さな絵をたくさんの板に貼って、1回で描く
import {InstancedMesh,PlaneGeometry,MeshBasicMaterial,Object3D,Color,DoubleSide,AdditiveBlending,NormalBlending} from 'three';
import {texOf} from './real.js';
const {sin,cos,PI}=Math,R=(i,k)=>{const s=sin(i*127.1+k*311.7)*43758.5;return s-Math.floor(s)};
const draw=f=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');f(x);return texOf(c)};
const dot=(a,b)=>x=>{const q=x.createRadialGradient(32,32,0,32,32,31);q.addColorStop(0,`rgba(255,255,255,${a})`);q.addColorStop(b,`rgba(255,255,255,${a*.55})`);q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64)};
const PIC={
  petal:x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(32,60);x.bezierCurveTo(4,44,8,10,26,6);x.lineTo(32,13);x.lineTo(38,6);x.bezierCurveTo(56,10,60,44,32,60);x.fill()},
  leaf:x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(32,4);x.bezierCurveTo(60,20,54,46,32,60);x.bezierCurveTo(10,46,4,20,32,4);x.fill();x.strokeStyle='rgba(120,60,20,.35)';x.lineWidth=3;x.beginPath();x.moveTo(32,10);x.lineTo(32,60);x.stroke()},
  snow:dot(1,.55),fly:dot(1,.22),
  bubble:x=>{const q=x.createRadialGradient(32,32,16,32,32,30);q.addColorStop(0,'rgba(255,255,255,.05)');q.addColorStop(.72,'rgba(214,238,255,.28)');q.addColorStop(.92,'rgba(255,224,246,.85)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.ellipse(22,20,6,3.5,-.7,0,7);x.fill()},
  star:x=>{x.fillStyle='#fff';x.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?12:30;x.lineTo(32+cos(a)*r,32+sin(a)*r)}x.fill()},
  paper:x=>{x.fillStyle='#fff';x.fillRect(14,20,36,24)},
  feather:x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(32,2);x.bezierCurveTo(50,16,46,44,33,56);x.bezierCurveTo(18,44,14,16,32,2);x.fill();x.strokeStyle='rgba(150,160,190,.6)';x.lineWidth=2;x.beginPath();x.moveTo(32,8);x.lineTo(33,63);x.stroke()}};
// n 数・s 大きさ・v おちる速さ（マイナスは上へ）・w 横ゆれ・turn くるくる・face いつもこちらを向く・add 光・night 夜だけ明るく
const KIND={
  bubble:{n:22,s:[.10,.24],v:-.13,w:.20,face:1,c:['#ffffff','#e6f4ff','#ffeaf6']},
  petal:{n:44,s:[.055,.095],v:.26,w:.34,turn:1,c:['#f9b7c8','#fcd3de','#f6a3ba']},
  leaf:{n:26,s:[.07,.12],v:.28,w:.42,turn:1,c:['#e58a3c','#d9603a','#f0b548']},
  fly:{n:26,s:[.09,.16],v:0,w:.55,face:1,add:1,blink:1,c:['#eaff8a','#d3ff9a','#fff2a0']},
  snow:{n:80,s:[.025,.060],v:.24,w:.22,face:1,c:['#ffffff']},
  star:{n:30,s:[.045,.10],v:.12,w:.20,face:1,add:1,blink:1,c:['#ffe08a','#ffffff','#a9d4ff','#ffc0e2']},
  paper:{n:60,s:[.06,.10],v:.36,w:.30,turn:1,c:['#f47f97','#ffd35c','#6fb4e6','#8fcf8a','#c9a2e6','#ffffff']},
  feather:{n:18,s:[.10,.18],v:.13,w:.50,turn:.4,c:['#ffffff','#eef3ff','#fff6e6']}};
export const AIRS=Object.keys(KIND);
export function air(k,{W,D},H=2.9){const o=KIND[k];if(!o)return null;const m=new MeshBasicMaterial({map:draw(PIC[k]),transparent:true,depthWrite:false,side:DoubleSide,toneMapped:false,blending:o.add?AdditiveBlending:NormalBlending}),q=new InstancedMesh(new PlaneGeometry(1,1),m,o.n),d=new Object3D,c=new Color;
  for(let i=0;i<o.n;i++)q.setColorAt(i,c.set(o.c[i%o.c.length]));q.frustumCulled=false;q.renderOrder=6;q.raycast=()=>{};q.castShadow=q.receiveShadow=false;
  return{g:q,k,night(n){if(o.add)m.opacity=.45+.55*n},step(t,cam){for(let i=0;i<o.n;i++){const a=R(i,1),b=R(i,2),e=R(i,3),f=R(i,4),s=o.s[0]+(o.s[1]-o.s[0])*f,u=(e+t*o.v/H*(.7+.6*f))%1,y=o.v?H*(1-((u%1)+1)%1):.3+1.9*e+sin(t*.6+i)*.25,w=o.w*(.6+.8*b);
      d.position.set((a-.5)*(W-.3)+sin(t*(.5+f*.5)+i)*w,y+.02,(b-.5)*(D-.3)+cos(t*(.4+e*.5)+i*2)*w*.8);if(o.face)d.quaternion.copy(cam.quaternion);else d.rotation.set(t*(.8+f)*o.turn+i,t*(.6+e)*o.turn+i*2,sin(t*1.1+i)*.8);
      const edge=o.v?Math.min(1,Math.min(y,H-y)*4):1;d.scale.setScalar(s*Math.max(.001,edge)*(o.blink?.35+.65*Math.abs(sin(t*(.5+f*.7)+i*1.7)):1));d.updateMatrix();q.setMatrixAt(i,d.matrix)}q.instanceMatrix.needsUpdate=true},end(){q.removeFromParent();q.geometry.dispose();m.map.dispose();m.dispose();q.dispose()}}}
