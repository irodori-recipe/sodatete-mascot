// 撮影台：光とカメラ
import {NeutralToneMapping,Scene,PerspectiveCamera,WebGLRenderer,DirectionalLight,HemisphereLight,Mesh,CircleGeometry,ShadowMaterial,PMREMGenerator,PCFShadowMap,NoToneMapping,CanvasTexture,MeshBasicMaterial} from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export function stage(cv){const r=new WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.shadowMap.enabled=true;r.shadowMap.type=PCFShadowMap;r.toneMapping=NoToneMapping;
  const s=new Scene,c=new PerspectiveCamera(24,1,.8,60),env=()=>{const p=new PMREMGenerator(r);s.environment?.dispose();s.environment=p.fromScene(new RoomEnvironment,.04).texture;p.dispose()};env();s.environmentIntensity=.3;
  const k=new DirectionalLight(0xfffaf4,.80);k.position.set(-1.9,6.2,3.6);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-2.2,near:1,far:14});k.shadow.radius=9;k.shadow.bias=-.0004;k.shadow.normalBias=.02;k.target.position.set(0,1.1,0);
  const f=new Mesh(new CircleGeometry(6,48),new ShadowMaterial({color:0x7a5230,opacity:.15}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;
  const g2=new Mesh(new CircleGeometry(16,48),new ShadowMaterial({color:0x5a3818,opacity:.24}));g2.rotation.x=-Math.PI/2;g2.position.y=-.162;g2.receiveShadow=true;g2.visible=false;s.add(g2);
  const h=new HemisphereLight(0xffffff,0xeceed8,1.84);// 手前と右の壁を内がわから見ている時だけの、うしろからのやわらかい光（影は落とさない）
  const b=new DirectionalLight(0xffffff,0);b.position.set(-1,0,0);const bl=blob();s.add(k,k.target,h,f,bl);s.add(b);return{r,s,c,k,h,f,env,
  fill(x,z){const n=Math.hypot(x,z);if(n>.01)b.position.set(-x/n,.12,-z/n);b.color.copy(k.color).lerp(h.color,.5);b.intensity=n*(.55*k.intensity+.10)},
  // 家具の一覧の絵：お部屋が夜でも、昼の明るさで描く
  noon(f){const o=[k.color.getHex(),k.intensity,h.color.getHex(),h.groundColor.getHex(),h.intensity,s.environmentIntensity];k.color.set(0xfff0d6);k.intensity=2.4;h.color.set(0xf1f3ff);h.groundColor.set(0xd2ab7c);h.intensity=1.5;s.environmentIntensity=.4;const bi=b.intensity;b.intensity=0;f();b.intensity=bi;k.color.set(o[0]);k.intensity=o[1];h.color.set(o[2]);h.groundColor.set(o[3]);h.intensity=o[4];s.environmentIntensity=o[5]},
  big(){f.visible=false;bl.visible=false;Object.assign(k.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20});k.shadow.camera.updateProjectionMatrix();k.shadow.mapSize.set(2048,2048);k.position.set(1.6,7.5,6);k.target.position.set(0,.6,0);k.shadow.radius=5;k.intensity=1.0;h.intensity=1.5;h.color.set(0xfffbf2);h.groundColor.set(0xf0dcb8);r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true},
  // お庭の光：空の下なので、日ざしを強く、まわりの明るさを空と草の色に
  out(t,snow){const q=a=>a[{morn:0,day:1,eve:2,night:3}[t]];k.intensity=q([2.3,3.3,2.7,.85]);k.position.set(...q([[-5.2,6.4,7.4],[4.6,8.8,6.2],[7.8,4.6,6.4],[3.4,8.6,6.2]]));h.color.set(q([0xe6f1ff,0xe2f1ff,0xf0cbd2,0x8f9cd6]));h.groundColor.set(snow?q([0xe8e4e4,0xe3e9f2,0xe0bfb4,0x6d7396]):q([0xc9cf9c,0xbccd90,0xc79a6c,0x4e5a5c]));h.intensity=q([1.25,1.05,.95,1.75]);k.shadow.map?.dispose();k.shadow.map=null},
  // 見た目（real）と時間（night）で、光を切りかえる。wide＝広いお部屋は灯りがめめの後ろに来るので、夜の全体の明るさを少し足す
  mood(real,night,wide){this.big();const z=k.shadow.camera;r.toneMapping=real?NeutralToneMapping:NoToneMapping;r.toneMappingExposure=real?1.02:1;
    if(real){const m=night<0,e=night>0&&night<1,q=(d,v,n,a)=>m?a:e?v:night?n:d; // 昼・夕方・夜・朝（朝の主役は窓からの光 sun.js。ここは部屋全体のやわらかい明るさ）
      Object.assign(z,{left:-6.4,right:6.4,top:6.4,bottom:-6.4,near:1,far:26});z.updateProjectionMatrix();
      k.position.set(...q([8.4,7.6,3.3],[9.8,5.4,2.4],[6.2,8.2,6.6],[6.4,7.4,7.6]));k.target.position.set(0,.4,0);k.color.set(q(0xfff0d6,0xffa868,0x8ea6e8,0xffe3c4));k.intensity=q(3.1,2.7,.30,1.75);k.shadow.radius=4;
      h.color.set(q(0xe9efff,0xe6c3cf,0x8f97c4,0xdfe6fa));h.groundColor.set(q(0xd2ab7c,0xb67d58,0x6b5148,0xdcb48c));h.intensity=q(.86,.74,wide?1.12:.80,1.30);s.environmentIntensity=q(.34,.22,.16,.36)}
    else{k.color.set(night?0xb9c4f2:0xfffaf4);k.intensity=night?.22:1;h.intensity=night?.62:1.5;if(night){h.color.set(0xaab4e6);h.groundColor.set(0x8a6f70)}s.environmentIntensity=night?.12:.3}
    k.shadow.map?.dispose();k.shadow.map=null;g2.visible=false;g2.material.opacity=night===1||night===true?.10:.24}}}
// 足もとのやわらかい影
function blob(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(110,70,40,.42)');g.addColorStop(.5,'rgba(110,70,40,.2)');g.addColorStop(1,'rgba(110,70,40,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  const m=new Mesh(new CircleGeometry(.62,40),new MeshBasicMaterial({map:new CanvasTexture(c),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.004;m.scale.y=.62;return m}
