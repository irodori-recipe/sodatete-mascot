// リアル寄りの素材。絵の具（色のむら）と、ざらざら（でこぼこ）をその場で作る。画像ファイルは使わない
import {CanvasTexture,SRGBColorSpace,RepeatWrapping,MeshStandardMaterial,MeshBasicMaterial,Mesh,PlaneGeometry,Sprite,SpriteMaterial,AdditiveBlending} from 'three';
let sd=41;
const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
export const texOf=(c,srgb=true)=>{const t=new CanvasTexture(c);if(srgb)t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=8;return t};
// つなぎ目のない、なめらかな でたらめ
const noise=(nx,ny)=>{
  const a=Float32Array.from({length:nx*ny},rnd),s=t=>t*t*(3-2*t);
  return(u,v)=>{
    const x=u*nx,y=v*ny,i=Math.floor(x),j=Math.floor(y),p=s(x-i),q=s(y-j),I=i%nx,J=j%ny,K=(I+1)%nx,L=(J+1)%ny;
    return(a[J*nx+I]*(1-p)+a[J*nx+K]*p)*(1-q)+(a[L*nx+I]*(1-p)+a[L*nx+K]*p)*q;
  };
};
const paint=(w,h,f)=>canvas(w,h,x=>{
  const d=x.createImageData(w,h),p=d.data;
  for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4){const c=f(i/w,j/h,i,j);p[k]=c[0];p[k+1]=c[1];p[k+2]=c[2];p[k+3]=255}
  x.putImageData(d,0,0);
});
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
let woodC,clothT,wallT;
const woodCanvas=()=>{
  if(woodC)return woodC;
  const a=noise(3,5),b=noise(6,60),c=noise(20,128),L=[222,176,122],D=[158,104,58];
  return woodC=paint(512,256,(u,v)=>{
    const r=.5+.5*Math.sin(6.28318*(7*v+1.7*a(u,v))),t=.42*Math.pow(r,2.2)+.34*b(u,v)+.30*c(u,v)-.10;
    return mix(L,D,Math.max(0,Math.min(1,t)));
  });
};
const cloth=()=>clothT??=(()=>{
  const n=noise(9,9);
  return texOf(paint(256,256,(u,v,i,j)=>{
    const X=i>>2,Y=j>>2,o=(X+Y)&1,e=o?Math.sin((i%4+.5)/4*Math.PI):Math.sin((j%4+.5)/4*Math.PI),g=210+34*e+8*n(u,v)-4;
    return[g,g,g];
  }));
})();
const plaster=()=>wallT??=(()=>{
  const a=noise(7,7),b=noise(40,40),c=noise(128,128);
  return texOf(paint(256,256,(u,v)=>{const g=228+12*a(u,v)+8*b(u,v)+7*c(u,v);return[g,g,g]}));
})();
let bisT;
// ビスケットの焼き色
export const biscuit=()=>bisT??=(()=>{const a=noise(4,4),b=noise(24,24),c=noise(110,110);return paint(256,256,(u,v)=>mix([240,186,112],[204,134,62],Math.max(0,Math.min(1,.55*a(u,v)+.25*b(u,v)+.30*c(u,v)-.08))))})();
const cache={};
const keep=(k,f)=>cache[k]??=f();
const std=(o,uv,role)=>{const m=new MeshStandardMaterial(o);m.userData.uv=uv;if(role)m.userData.role=role;return m}; // role＝色と素材をえらぶ時の、部分の名前
export const R={
  wood:()=>keep('wood',()=>{const t=texOf(woodCanvas());return std({map:t,bumpMap:t,bumpScale:.7,roughness:.55},[1.3,.55],'wood')}),
  dark:()=>keep('dark',()=>{const t=texOf(woodCanvas());return std({map:t,bumpMap:t,bumpScale:.7,roughness:.65,color:0x93715a},[1.3,.55],'dark')}),
  cloth:c=>keep('cloth'+c,()=>std({map:cloth(),bumpMap:cloth(),bumpScale:.8,roughness:.96,color:c},[.42,.42],'cloth')),
  plaid:()=>keep('plaid',()=>std({map:texOf(canvas(128,128,(x,w,h)=>{
    x.fillStyle='#efe5cd';x.fillRect(0,0,w,h);x.fillStyle='#7f9159';x.globalAlpha=.5;
    for(let i=0;i<w;i+=32){x.fillRect(i,0,16,h);x.fillRect(0,i,w,16)}
  })),bumpMap:cloth(),bumpScale:.7,roughness:.96},[.30,.30],'plaid')),
  wall:()=>keep('wall',()=>std({map:plaster(),bumpMap:plaster(),bumpScale:.8,roughness:.95,color:0xf3e2c6},[1.7,1.7])),
  floor:()=>keep('floor',()=>{
    const t=texOf(canvas(2048,2048,(x,w,h)=>{
      const n=13,q=h/n,W=woodCanvas();
      for(let i=0;i<n;i++){
        // 1列＝板3枚。右はしと左はしがつながるように、はみ出した分は反対側にも描く
        const o0=rnd()*w,c1=560+rnd()*240,c2=560+rnd()*240,P=[[0,c1],[c1,c2],[c1+c2,w-c1-c2]].map(([p,L])=>[(p+o0)%w,L]);
        for(const[A,L]of P){
          const oy=rnd()*160,ox=rnd()*120,tc=['#7a4b22','#f7dcae','#a4683a','#5e3a1e'][rnd()*4|0],ta=.06+rnd()*.13;
          for(const a of A+L>w?[A,A-w]:[A]){
          x.save();x.beginPath();x.rect(a,i*q,L,q);x.clip();
          x.drawImage(W,ox,oy,390,90,a,i*q,L,q);
          x.fillStyle=tc;x.globalAlpha=ta;x.fillRect(a,i*q,L,q);
          x.restore();
          x.strokeStyle='#4d2e16';x.globalAlpha=.75;x.lineWidth=3;x.strokeRect(a,i*q,L,q);x.globalAlpha=1;
          }
        }
      }
    }));
    return std({map:t,bumpMap:t,bumpScale:1.1,roughness:.5});
  }),
  rug:()=>keep('rug',()=>{
    const t=texOf(canvas(1024,1024,(x,w)=>{
      x.fillStyle='#8d6537';x.fillRect(0,0,w,w);x.lineCap='round';
      for(let r=6;r<512;r+=12){
        const m=Math.max(6,Math.round(r*6.283/17)),edge=r>424&&r<452;
        for(let i=0;i<m;i++){
          const a=i/m*6.283+r*.31,k=rnd();
          x.strokeStyle=edge?(k<.5?'#f3e6ca':'#e6d5b2'):['#cfa066','#c4935a','#d8ad76','#bb8a50'][k*4|0];
          x.lineWidth=9;x.beginPath();x.moveTo(512+Math.cos(a)*(r-3),512+Math.sin(a)*(r-3));
          const b=a+6.283/m*.72;x.lineTo(512+Math.cos(b)*(r+3),512+Math.sin(b)*(r+3));x.stroke();
        }
      }
    }));
    return std({map:t,bumpMap:t,bumpScale:1.4,roughness:1},undefined,'rug');
  }),
  basket:()=>keep('basket',()=>{
    const t=texOf(canvas(256,256,(x,w,h)=>{
      x.fillStyle='#7a4c20';x.fillRect(0,0,w,h);
      for(let j=0;j<8;j++)for(let i=0;i<8;i++){
        const o=(j&1)*16,g=x.createLinearGradient(0,j*32,0,j*32+32);
        g.addColorStop(0,'#a8743a');g.addColorStop(.45,'#dcae70');g.addColorStop(1,'#96642f');
        x.fillStyle=g;x.beginPath();x.ellipse(i*32+o+(o?0:16),j*32+16,17,13,0,0,7);x.fill();
      }
    }));
    return std({map:t,bumpMap:t,bumpScale:2.5,roughness:.85});
  }),
};
// 板や布の目が、面ごとに正しい向き・大きさになるように貼り直す（木目は長いほうへ）
export function fitUV(g,[su,sv]){
  g=g.index?g.toNonIndexed():g;g.computeBoundingBox();
  const b=g.boundingBox,D=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z],p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,ox=rnd(),oy=rnd();
  if(!u)return g;
  const P=i=>[p.getX(i),p.getY(i),p.getZ(i)];
  for(let i=0;i<p.count;i+=3){
    const s=[0,0,0];
    for(let k=0;k<3;k++){s[0]+=n.getX(i+k);s[1]+=n.getY(i+k);s[2]+=n.getZ(i+k)}
    const m=s.map(Math.abs),ax=m[0]>m[1]&&m[0]>m[2]?0:m[1]>m[2]?1:2;
    let[a,c]=[[2,1],[0,2],[0,1]][ax];
    if(D[c]>D[a])[a,c]=[c,a];
    for(let k=0;k<3;k++){const q=P(i+k);u.setXY(i+k,q[a]/su+ox,q[c]/sv+oy)}
  }
  return g;
}
// その物だけが使っている材質と絵。家具を片づける時に、いっしょに捨てる（ほかの家具と共有している物には付けない）
const lone=m=>{m.userData.lone=true;return m};
export const rid=o=>{o.geometry?.dispose();if(o.isLight)o.dispose?.();for(const m of[].concat(o.material||[]))if(m.userData.lone){m.map?.dispose();m.dispose()}};
// 家具の足もとの、やわらかいかげ
export function contact(w,d,round=false,power=.42,pad=.22){
  const W=w+pad*2,H=d+pad*2,c=paint(64,64,()=>[0,0,0]),x=c.getContext('2d'),I=x.getImageData(0,0,64,64);
  for(let j=0,k=0;j<64;j++)for(let i=0;i<64;i++,k+=4){
    const X=Math.abs((i+.5)/64-.5)*W,Y=Math.abs((j+.5)/64-.5)*H;
    const e=round?(Math.hypot(X/(w/2),Y/(d/2))-1)*Math.min(w,d)/2:Math.hypot(Math.max(0,X-w/2+.06),Math.max(0,Y-d/2+.06))-.06;
    const t=Math.max(0,Math.min(1,1-(e+.05)/(pad+.05)));
    I.data[k]=52;I.data[k+1]=30;I.data[k+2]=16;I.data[k+3]=255*power*t*t*(3-2*t);
  }
  x.putImageData(I,0,0);
  const m=new Mesh(new PlaneGeometry(W,H),lone(new MeshBasicMaterial({map:texOf(c),transparent:true,depthWrite:false})));
  m.rotation.x=-Math.PI/2;m.position.y=.005;m.renderOrder=2;
  return m;
}
// 窓の外（-1 朝・0 昼・0〜1 夕方・1 夜）
export const sky=n=>keep('sky'+(+n),()=>{const night=+n===1,morn=n<0,eve=!night&&n>0;return texOf(canvas(384,384,(x,w,h)=>{
  const q=x.createLinearGradient(0,0,0,h),soft=(X,Y,r,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.55,`rgba(${c},${a*.55})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)};
  (night?['#141d3b','#2f3c66','#4b4f78']:eve?['#8f8fc0','#f0a98a','#ffd699']:morn?['#a9cfee','#f3dcd0','#ffeec2']:['#6fb4e6','#a9d6f0','#e6f3f6']).forEach((c,i)=>q.addColorStop(i/2,c));
  x.fillStyle=q;x.fillRect(0,0,w,h);
  if(night){
    for(let i=0;i<46;i++)soft(rnd()*w,rnd()*h*.7,1.5+rnd()*2.5,'255,246,220',.5+rnd()*.5);
    soft(270,86,70,'255,240,200',.35);x.fillStyle='#fff3cf';x.beginPath();x.arc(270,86,20,0,7);x.fill();
  }else if(eve){soft(268,250,120,'255,236,180',.75);soft(268,250,34,'255,250,225',1);for(const[X,Y,r]of[[70,110,40],[120,100,52],[176,112,36],[290,70,34],[330,78,42]])soft(X,Y,r,'255,196,170',.7)}
  else if(morn){soft(120,196,150,'255,240,190',.9);soft(120,196,40,'255,253,236',1);for(const[X,Y,r]of[[236,92,38],[278,82,48],[326,96,36],[60,70,30],[96,62,34]])soft(X,Y,r,'255,246,240',.8)}
  else for(const[X,Y,r]of[[70,96,46],[112,84,58],[158,100,44],[250,176,40],[292,166,54],[336,180,40]])soft(X,Y,r,'255,255,255',.85);
  for(let i=0;i<70;i++)soft(rnd()*w,h-rnd()*rnd()*120+6,14+rnd()*22,night?'24,38,44':morn?['142,168,104','168,186,120','120,150,92'][rnd()*3|0]:eve?['120,92,72','142,108,74','98,82,74'][rnd()*3|0]:['108,140,78','134,164,92','88,122,66'][rnd()*3|0],.5);
}))});
export function glow(r){
  const c=canvas(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,205,130,.55)');g.addColorStop(.35,'rgba(255,180,95,.2)');g.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const s=new Sprite(lone(new SpriteMaterial({map:texOf(c),blending:AdditiveBlending,depthWrite:false,transparent:true})));
  s.scale.setScalar(r);return s;
}
