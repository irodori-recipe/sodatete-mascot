// 朝日。窓の外から差しこむ光・光のすじ・光の中のほこり。窓にくっついているので、窓を動かすといっしょに動く
import {SpotLight,Object3D,PerspectiveCamera,Vector3,Mesh,BufferGeometry,Float32BufferAttribute,MeshBasicMaterial,AdditiveBlending,DoubleSide,Points,PointsMaterial,CanvasTexture,SRGBColorSpace,Group} from 'three';
const PANE=[[-.60,.14],[.05,.14],[-.60,.79],[.05,.79]].map(([x,y])=>[x,y,x+.55,y+.57]); // ガラス4枚
export function morning(rm){
  let w=rm.it.window;const g=new Group,dir=new Vector3(.30,-.46,1).normalize(),mid=new Vector3(0,.75,.06),far=9;g.visible=false;w.add(g);
  const l=new SpotLight(0xffd79c,0,0,.13,0,0);l.position.copy(mid).addScaledVector(dir,-far);l.target.position.copy(mid);g.add(l,l.target);
  l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.camera.near=4;l.shadow.camera.far=22;l.shadow.radius=3;l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.autoUpdate=false;
  // 窓の形の光：光のほうから見た4枚のガラスを絵にする
  const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d'),cam=new PerspectiveCamera(l.angle*2*180/Math.PI,1,1,30);
  cam.position.copy(l.position);cam.lookAt(mid);cam.updateMatrixWorld();cam.updateProjectionMatrix();const v=new Vector3;
  const map=new CanvasTexture(c);map.colorSpace=SRGBColorSpace;l.map=map;
  const geo=new BufferGeometry;let was;
  // 丸い窓（[まん中の高さ, 半径]）なら、光も丸く
  const shape=R=>{if(was===String(R))return;was=String(R);x.fillStyle='#000';x.fillRect(0,0,192,192);
  if(R)for(const[k,o]of[[.03,.35],[0,.6],[-.03,1]]){x.fillStyle=`rgba(255,255,255,${o})`;x.beginPath();for(let i=0;i<48;i++){const a=i/48*Math.PI*2;v.set(Math.cos(a)*(R[1]+k),R[0]+Math.sin(a)*(R[1]+k),.06).project(cam);x.lineTo((v.x*.5+.5)*192,(.5-v.y*.5)*192)}x.fill()}
  else for(const[a,b,d,e]of PANE)for(const[k,o]of[[.03,.35],[0,.6],[-.03,1]]){x.fillStyle=`rgba(255,255,255,${o})`;x.beginPath();for(const[X,Y]of[[a-k,b-k],[d+k,b-k],[d+k,e+k],[a-k,e+k]]){v.set(X,Y,.06).project(cam);x.lineTo((v.x*.5+.5)*192,(.5-v.y*.5)*192)}x.fill()}
  map.needsUpdate=true;
  // 光のすじ：ガラスから床へのびる、うすい板を何枚か
  const pos=[],col=[],N=14;for(const[a,b,d,e]of R?[[-R[1],0,0,0],[0,0,R[1],0]]:PANE)for(let i=0;i<N;i++){const X=a+(d-a)*(i+.5)/N,h=R&&Math.sqrt(R[1]*R[1]-X*X),P=[[X,R?R[0]-h:b],[X,R?R[0]+h:e]].map(([X,Y])=>new Vector3(X,Y,.10)),Q=P.map(p=>p.clone().addScaledVector(dir,2.3));const s=[P[0],P[1],Q[1],P[0],Q[1],Q[0]],o=[1,1,0,1,0,0];s.forEach((p,j)=>{pos.push(p.x,p.y,p.z);const k=o[j]*.0062;col.push(k,k*.84,k*.58)})}
  geo.setAttribute('position',new Float32BufferAttribute(pos,3));geo.setAttribute('color',new Float32BufferAttribute(col,3))};shape(w.userData.round);
  const ray=new Mesh(geo,new MeshBasicMaterial({vertexColors:true,transparent:true,blending:AdditiveBlending,depthWrite:false,side:DoubleSide,toneMapped:false}));ray.renderOrder=6;ray.raycast=()=>{};g.add(ray);
  // ほこり
  const n=34,seed=Array.from({length:n},(_,i)=>{const r=k=>{const s=Math.sin(i*127.1+k*311.7)*43758.5;return s-Math.floor(s)};return[r(1),r(2),r(3),r(4)]}),dg=new BufferGeometry,arr=new Float32Array(n*3);dg.setAttribute('position',new Float32BufferAttribute(arr,3));
  const dc=document.createElement('canvas');dc.width=dc.height=32;const dx=dc.getContext('2d'),q=dx.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'rgba(255,246,214,1)');q.addColorStop(1,'rgba(255,236,190,0)');dx.fillStyle=q;dx.fillRect(0,0,32,32);
  const dust=new Points(dg,new PointsMaterial({map:new CanvasTexture(dc),size:.045,transparent:true,depthWrite:false,opacity:.75,blending:AdditiveBlending,toneMapped:false}));dust.frustumCulled=false;dust.renderOrder=7;dust.raycast=()=>{};g.add(dust);
  const drift=t=>{const a=dg.attributes.position;seed.forEach(([p,q,r,s],i)=>{const k=.15+2.1*((r+t*.012*(.6+s))%1),X=-.55+p*1.1+Math.sin(t*.35+s*9)*.06,Y=.2+q*1.1+Math.sin(t*.28+p*9)*.07;a.setXYZ(i,X+dir.x*k,Y+dir.y*k,.1+dir.z*k)});a.needsUpdate=true};drift(0);
  // 朝の間だけ、壁と窓はかげを落とさない（光を通す）
  let pass=[];const gather=()=>{pass=[];for(const o of[w,...Object.values(rm.sh)])o.traverse(m=>{if(m.isMesh&&m.castShadow)pass.push(m)})};gather();
  return{light:l,out(){for(const m of pass)m.castShadow=true;g.removeFromParent()},into(){w=rm.it.window;shape(w.userData.round);w.add(g);gather()},on(v){g.visible=v;l.intensity=v?7.5:0;for(const m of pass)m.castShadow=!v;l.shadow.needsUpdate=true},drift(t){if(g.visible)drift(t)}};
}
