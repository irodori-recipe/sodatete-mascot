// めめ。体は body.js、ここは色・顔・葉っぱ・骨
import {Bone,Skeleton,SkinnedMesh,Mesh,Group,MeshPhysicalMaterial,MeshBasicMaterial,Color,Vector3,Quaternion,BufferGeometry,BufferAttribute,SphereGeometry,TubeGeometry,CatmullRomCurve3,BackSide,DoubleSide} from 'three';
import {BASE,BONES,build,front,grad} from './body.js';
const px=(x,y)=>[(x-83)/100,(279-y)/100],INK=0x33200f;
export function meme(o={}){
  const P=BASE,g=new Group,geo=build(P,o.cell),B={},bones=BONES.map(([n,p,at])=>{const b=new Bone;b.name=n;const q=p?BONES.find(e=>e[0]===p)[2]:[0,0,0];b.position.set(at[0]-q[0],at[1]-q[1],at[2]-q[2]);B[n]=b;if(p)B[p].add(b);return b});
  const on=(x,y)=>new Vector3(x,y,front(P,x,y)),V=v=>`vec3(${v.toArray().map(n=>n.toFixed(4))})`;
  const chk=[-1,1].map(s=>on(.47*s,1.56)),dots=[];for(const s of[-1,1])for(const[d,r]of[[.541,.024],[.481,.012],[.426,.023]])dots.push([on(d*s,1.572),r]);
  const skin=new MeshPhysicalMaterial({color:0xc1df96,roughness:.52,clearcoat:.22,clearcoatRoughness:.36});
  // ほっぺ・頭のてっぺんの色は、形にそって塗る（どこから見ても丸い）
  skin.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vB;\nfloat ck(vec3 c){return 1.-smoothstep(.05,.205,length((vB-c)*vec3(.86,1.08,.86)));}\nfloat dt(vec3 c,float r){return 1.-smoothstep(r-.004,r+.004,length(vB-c));}')
     .replace('#include <color_fragment>',`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new Color(0x9fd257).toArray().map(n=>n.toFixed(4))}),(1.-smoothstep(.0,.17,length(vB-vec3(0.,2.545,0.))))*.75);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new Color(0xf392a5).toArray().map(n=>n.toFixed(4))}),.95*max(${chk.map(c=>`ck(${V(c)})`).join()}));
      float w=0.;${dots.map(([c,r])=>`w=max(w,dt(${V(c)},${r}));`).join('')}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.95),w);`)};
  const body=new SkinnedMesh(geo,skin),sk=new Skeleton(bones);body.add(B.root);body.bind(sk);body.castShadow=body.receiveShadow=true;body.frustumCulled=false;g.add(body);
  g.updateMatrixWorld(true);const hd=B.head,hp=new Vector3(0,1.24,0),toHead=m=>{m.position.sub(hp);hd.add(m);return m};
  const line=[];
  if(o.line){const m=new MeshBasicMaterial({color:0x4b2f1b,side:BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.0115;')};
    const l=new SkinnedMesh(geo,m);l.bind(sk,body.bindMatrix);l.frustumCulled=false;g.add(l);line.push(l)}
  const ink=new MeshPhysicalMaterial({color:INK,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),q=new Quaternion,n=new Vector3,Z=new Vector3(0,0,1);
  const eyes=[-1,1].map(s=>{const p=on(.328*s,1.724),e=new Mesh(new SphereGeometry(1,28,20),ink);grad(P,p.x,p.y,p.z,n);e.quaternion.copy(q.setFromUnitVectors(Z,n));e.position.copy(p).addScaledVector(n,-.006);e.scale.set(.051,.098,.026);return toHead(e)});
  const pts=[];for(let i=0;i<=40;i++){const t=i/20,k=t<1?0:1,a=(t-k)*Math.PI,x=(k?6.3:-6.3)-Math.cos(a)*6.3*1,y=115.2+Math.sin(a)*5;const[u,v]=px(83+x,y);const p=on(u,v);grad(P,p.x,p.y,p.z,n);pts.push(p.addScaledVector(n,.002))}
  const cv=new CatmullRomCurve3(pts,false,'centripetal'),mouth=toHead(new Mesh(new TubeGeometry(cv,90,.0125,10),ink));for(const p of[pts[0],pts.at(-1)]){const c=new Mesh(new SphereGeometry(.0125,12,10),ink);c.position.copy(p);mouth.add(c)}
  // ふたば
  const line0=new MeshBasicMaterial({color:0x4b2f1b,side:BackSide});line0.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.009;')};
  const leafM=new MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:DoubleSide}),sprout=new Group;sprout.position.set(0,2.53,0);
  const stem=new Mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(0,-.02,0),new Vector3(.004,.05,.004),new Vector3(0,.115,0)]),16,.0135,10),new MeshPhysicalMaterial({color:0x86bf49,roughness:.5}));stem.castShadow=true;sprout.add(stem);
  const leaves=[-1,1].map(s=>{const m=new Mesh(leafGeo(),leafM);m.position.set(0,.105,0);if(s<0)m.rotation.y=Math.PI;m.quaternion.premultiply(new Quaternion().setFromAxisAngle(new Vector3(.87*s,.49,0),s*.95));m.castShadow=true;sprout.add(m);if(o.line){const l=new Mesh(m.geometry,line0);m.add(l);line.push(l)}return m});toHead(sprout);
  return{g,B,body,eyes,mouth,sprout,leaves,skin,ink,leafM,line,tris:geo.index.count/3}}
// 葉っぱ1枚：先がとがって、まん中がくぼみ、先へ向かって上にそる
function leafGeo(){const U=26,W=14,pos=[],col=[],ix=[],a=new Color(0x97cf52),b=new Color(0x69ad35),c=new Color;
  for(const side of[1,-1])for(let i=0;i<=U;i++)for(let j=0;j<=W;j++){const u=i/U,v=j/W*2-1,w=.080*Math.pow(Math.sin(Math.PI*Math.pow(u,.86)),.8)*(1-.25*u),r=Math.sqrt(Math.max(0,1-v*v)),th=.013*r*Math.min(1,Math.sin(Math.PI*Math.min(.98,u+.02))*2);
    const x=.192*u,y=.108*Math.pow(u,.75)+.035*v*v*Math.sin(Math.PI*u),z=w*v;pos.push(x-side*th*.5,y+side*th,z);c.copy(b).lerp(a,Math.min(1,Math.abs(v)*3.2+Math.max(0,u-.72)*4));col.push(c.r,c.g,c.b)}
  const R=W+1,O=(U+1)*R;for(let s=0;s<2;s++)for(let i=0;i<U;i++)for(let j=0;j<W;j++){const p=s*O+i*R+j;s?ix.push(p,p+R,p+1,p+1,p+R,p+R+1):ix.push(p,p+1,p+R,p+1,p+R+1,p+R)}
  const G=new BufferGeometry;G.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));G.setAttribute('color',new BufferAttribute(new Float32Array(col),3));G.setIndex(ix);G.computeVertexNormals();return G}
