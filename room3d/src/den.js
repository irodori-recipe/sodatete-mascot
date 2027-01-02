// サブルーム。小さめの、何もないお部屋。1階と2階の家具をどれでも置いて、好きな部屋にできる
// はじめにあるのは、窓と扉だけ。置き場所と色は、1階・2階とは別に覚える
import {Group,Mesh,MeshStandardMaterial,MeshBasicMaterial,CircleGeometry,PointLight} from 'three';
import {goods,furnish} from './goods.js';
import {acts as attic} from './loft.js';
const {PI}=Math,L=PI/2;
export const W=5.0,D=4.4,H=2.95;
const HOME={window:[0,1.25,-D/2,0],door:[-W/2,0,1.30,L]};
// しまってある家具の、はじめの置き場所。ふさがっている時は、いちばん近いあいた所に置く
const MORE={sofa:[-.1,0,-1.60,0],table:[.95,0,.45,0],snack:[.95,.61,.45,.5],stool:[.10,0,.80,0],stool2:[1.55,0,1.25,.6],rug:[0,0,.35,0],lamp:[1.55,0,-1.75,0],plant:[-2.0,0,-1.70,.4],shelf:[-W/2+.23,0,-.10,L],frame:[-W/2,1.75,.20,L],trophy:[1.60,1.52,-D/2,0],mobile:[-1.55,2.62,-D/2,0],chest:[1.60,0,-1.94,0],bed:[-1.75,0,-1.10,0],desk:[-2.14,0,-.10,L],chair:[-1.50,0,-.12,L],nook:[-.70,0,1.45,.1],yarn:[.50,0,1.80,.4],flowers:[1.70,0,1.92,0],fridge:[-2.0,0,-1.88,0],kitchen:[-.70,0,-1.88,0],tv:[-W/2+.23,0,-.10,L],washer:[1.95,0,-1.88,0],pendant:[0,H,.4,0],chandelier:[0,H,.4,0],planter:[1.75,H,-1.70,0],
  trunk:[-1.50,0,-1.85,0],nest:[-.30,0,.30,0],crate:[1.20,0,-1.95,0],scope:[0,0,-1.45,0],train:[1.30,0,1.10,0],horse:[1.0,0,.45,.62],mat:[0,0,.45,0],toys:[2.05,0,1.75,-.3],chart:[-W/2,1.55,-.95,L],moon:[W/2,1.45,-.60,-L]};
// 2階の家具のうち、ここにも置ける物。ベッドと本棚は、1階とおなじ形
export const GOODS=['trunk','nest','scope','train','horse','mat','crate','toys','chart','moon'];

export function den(kit,{season='winter',hand,deco=null,fin=null}={}){
  const{mat,pack}=kit,g=new Group,it={},G=goods(kit,{season,base:g}),{nights,swayers}=G,OWN=Object.fromEntries(GOODS.map(k=>[k,G.OWN[k]]));
  // 壁と床：白い壁と、明るい木の床
  const sh=kit.shell(W,D,deco,{wall:()=>mat('den-wall',()=>({color:'#f7f4ee',roughness:.94})),floor:()=>mat('den-floor',()=>({roughness:.62,map:G.plank(['#ecd9bd','#e6d1b3','#f0dfc6','#e9d5b8','#e3cdae'],'rgba(120,86,52,.38)',8,5/2.3)}))});g.add(sh);
  const walls=sh.userData.walls,top=sh.userData.top;
  // 天井の、まるい灯り。夜はお部屋ぜんたいを照らす
  const mL=new MeshBasicMaterial({color:'#fffaf0',toneMapped:false}),c=new Mesh(new CircleGeometry(.30,40),mL);c.rotation.x=L;c.position.set(0,H-.012,.1);c.raycast=()=>{};top.add(c);
  const l=new PointLight(0xffd3a0,7,9,1.4),l2=new PointLight(0xffbd74,0,6,1.5);l.position.set(0,2.45,.1);for(const q of[l,l2]){q.visible=false;q.castShadow=false;g.add(q)}let lantern=false;
  nights.push(n=>{l.visible=l2.visible=n>0;l.intensity=6.2*n;l2.intensity=lantern?2.6*n:0;mL.color.set(n>0?'#ffe6b8':'#fffaf0')});
  const size={W,D,me:[0,.55],place:{...HOME,...MORE},all:[...Object.keys(HOME),...Object.keys(MORE)],opt:Object.keys(MORE)};
  // ランタンの灯りは、木箱といっしょに動く
  const K=furnish(kit,{g,sh,it,OWN,nights,swayers,size,first:Object.keys(HOME),deco,fin,keep:l2,dress:{crate(o){lantern=true;l2.position.set(0,.80,.45);o.add(l2);l2.intensity=l2.visible?2.6:0}}});
  K.start(()=>{pack(sh);for(const q of[...walls,top])pack(q)});
  return Object.defineProperties({g,it,hand:G.hands(hand),walls,top,season,lamp:l,size},Object.getOwnPropertyDescriptors(K.tools))}

// 相棒の動き：1階の動きに、2階の家具の動きを足す
export const acts=y=>x=>{const m=attic(y)(x),pick=['scope','gaze','horse','trunk','train'],of=o=>Object.fromEntries(pick.map(k=>[k,o[k]])),A=of(m.A),b=v=>({...Object.fromEntries(pick.map(k=>[k,v])),out:.5});
  Object.defineProperty(A.gaze,'say',{value:()=>'マットの上で、ごろごろしています'});
  return{mix:true,A,NEED:of(m.NEED),OWN:{scope:'scope',nest:'gaze',horse:'horse',trunk:'trunk',train:'train',crate:'sleep',window:'sun'},bag:{morn:b(3),day:b(3),eve:b(3),night:b(2)}}};
