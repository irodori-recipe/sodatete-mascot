// 体の形。絵の寸法（1 = 100ピクセル、足の裏が0）から、ひとつながりのなめらかな立体を作る
import {BufferGeometry,BufferAttribute,Uint16BufferAttribute,Vector3} from 'three';
const {hypot,min,max,abs,exp}=Math;
export const BASE={
  head:{y:1.80,rx:.795,up:.75,dn:.675,rz:.70},
  torso:{y:.65,rx:.47,up:.64,dn:.40,rz:.355},
  arm:{a:[.29,1.075,0],b:[.628,.757,.03],ra:.155,rb:.128},
  leg:{a:[.25,.44,0],b:[.262,.178,.025],ra:.195,rb:.172},
};
export const ell=(x,y,z,rx,ry,rz)=>{const a=hypot(x/rx,y/ry,z/rz),b=hypot(x/rx/rx,y/ry/ry,z/rz/rz);return b<1e-6?-min(rx,ry,rz):a*(a-1)/b};
export const cap=(x,y,z,{a,b,ra,rb})=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=max(0,min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return hypot(px-bx*t,py-by*t,pz-bz*t)-(ra+(rb-ra)*t)};
export const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25};
export function parts(P,x,y,z){const h=P.head,t=P.torso,ax=abs(x);
  let H=ell(x,y-h.y,z,h.rx,y>h.y?h.up:h.dn,h.rz);if(P.puff){const[a,b,c,rx,ry,rz,k=.10]=P.puff;H=smin(H,ell(ax-a,y-b,z-c,rx,ry,rz),k)}if(P.nub){const[b,c,rx,ry,k]=P.nub;H=smin(H,ell(x,y-b,z-c,rx,ry,.105),k)}
  // あごの下：口もとから首までを、段のない曲線でつなぐ、かたむけた玉 [高さ, 前後, よこ, 長さ, 厚み, かたむき, つなぎ]
  if(P.chin){const[b,c,rx,rl,rs,a,k]=P.chin,Y=y-b,Z=z-c,C=Math.cos(a),S=Math.sin(a);H=smin(H,ell(x,Y*C+Z*S,Z*C-Y*S,rx,rl,rs),k)}
  return[H,ell(x,y-t.y,z,t.rx,y>t.y?t.up:t.dn,t.rz),cap(ax,y,z,P.arm),cap(ax,y,z,P.leg)]}
export function sdf(P,x,y,z){const[h,t,a,l]=parts(P,x,y,z);return smin(smin(smin(t,l,.09),a,.12),h,.085)}
export function grad(P,x,y,z,o){const e=.0015;o.set(sdf(P,x+e,y,z)-sdf(P,x-e,y,z),sdf(P,x,y+e,z)-sdf(P,x,y-e,z),sdf(P,x,y,z+e)-sdf(P,x,y,z-e));return o.normalize()}
// 正面から見た (x,y) の、表面の奥行き
export function front(P,x,y){let z=1.2;for(let i=0;i<60;i++){const d=sdf(P,x,y,z);z-=d*.8;if(abs(d)<1e-5)break}return z}
export const BONES=[['root',null,[0,0,0]],['hip','root',[0,.46,0]],['chest','hip',[0,.80,0]],['head','chest',[0,1.24,0]],['armL','chest',[.33,1.07,0]],['armR','chest',[-.33,1.07,0]],['legL','hip',[.245,.42,0]],['legR','hip',[-.245,.42,0]]];
// 式 F（中が−、外が＋）の表面に、網の目を張る
export function net(F,lo,w,s){const n=w.map(v=>Math.ceil(v/s)),X=n[0]+1,Y=n[1]+1,f=new Float32Array(X*Y*(n[2]+1)),id=(i,j,k)=>i+X*(j+Y*k);
  for(let k=0;k<=n[2];k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)f[id(i,j,k)]=F(lo[0]+i*s,lo[1]+j*s,lo[2]+k*s);
  const vi=new Int32Array(f.length).fill(-1),pos=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<n[2];k++)for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++){const v=[];for(let c=0;c<8;c++)v.push(f[id(i+(c&1),j+(c>>1&1),k+(c>>2))]);
    let q=0,sx=0,sy=0,sz=0;for(const[a,b]of E)if(v[a]<0!==v[b]<0){const t=v[a]/(v[a]-v[b]);sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2)+((b>>2)-(a>>2))*t;q++}
    if(q){vi[id(i,j,k)]=pos.length/3;pos.push(lo[0]+(i+sx/q)*s,lo[1]+(j+sy/q)*s,lo[2]+(k+sz/q)*s)}}
  const ix=[],quad=(a,b,c,d,r)=>r?ix.push(a,c,b,b,c,d):ix.push(a,b,c,b,d,c);
  for(let k=1;k<n[2];k++)for(let j=1;j<n[1];j++)for(let i=1;i<n[0];i++){const a=f[id(i,j,k)]<0;
    if(a!==f[id(i+1,j,k)]<0)quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j-1,k)],vi[id(i,j,k)],!a);
    if(a!==f[id(i,j+1,k)]<0)quad(vi[id(i-1,j,k-1)],vi[id(i,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],a);
    if(a!==f[id(i,j,k+1)]<0)quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i-1,j,k)],vi[id(i,j,k)],!a)}
  return{pos,ix}}
// 耳・もこもこ・しっぽなど、骨のない形。ink(x,y,z,nz) が色 [r,g,b] を返す
export function solid(F,lo,w,s,ink){const{pos,ix}=net(F,lo,w,s),N=pos.length/3,nor=new Float32Array(pos.length),col=new Float32Array(pos.length),e=s*.05,G=(x,y,z)=>[F(x+e,y,z)-F(x-e,y,z),F(x,y+e,z)-F(x,y-e,z),F(x,y,z+e)-F(x,y,z-e)];
  for(let i=0;i<N;i++){let x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],g;for(let t=0;t<3;t++){const d=F(x,y,z);g=G(x,y,z);const l=hypot(...g)||1,m=max(-s,min(s,d*2*e/l))/l;x-=g[0]*m;y-=g[1]*m;z-=g[2]*m}
    g=G(x,y,z);const l=hypot(...g)||1;pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;nor.set(g.map(v=>v/l),i*3);col.set(ink(x,y,z,g[2]/l),i*3)}
  const o=new BufferGeometry;o.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));o.setAttribute('normal',new BufferAttribute(nor,3));o.setAttribute('color',new BufferAttribute(col,3));o.setIndex(ix);return o}
export function build(P,s=.03){const{pos,ix}=net((x,y,z)=>sdf(P,x,y,z),[-.95,-.06,-.80],[1.9,2.68,1.6],s);
  const N=pos.length/3,nor=new Float32Array(N*3),si=new Uint16Array(N*4),sw=new Float32Array(N*4),g=new Vector3,w=new Float64Array(8);
  for(let i=0;i<N;i++){let x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2];
    for(let t=0;t<4;t++){const d=sdf(P,x,y,z);grad(P,x,y,z,g);x-=g.x*d;y-=g.y*d;z-=g.z*d}
    pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;grad(P,x,y,z,g);nor.set([g.x,g.y,g.z],i*3);
    // 骨の重み：近い部分ほど強く。胴は腰と胸で分ける
    const[h,t,a,l]=parts(P,x,y,z),e=d=>exp(-max(d,0)/.045),c=max(0,min(1,(y-.42)/.45)),T=e(t),L=x>0;w.fill(0);
    w[3]=e(h);w[1]=T*(1-c);w[2]=T*c;w[L?4:5]=e(a);w[L?6:7]=e(l);if(P.firm){const q=max(0,min(1,h/.022));for(let b=1;b<8;b++)if(b!==3)w[b]*=q} // 顔は、頭の骨だけで動く
    const o=[...w.keys()].sort((p,q)=>w[q]-w[p]).slice(0,4),S=o.reduce((m,b)=>m+w[b],0);o.forEach((b,m)=>{si[i*4+m]=b;sw[i*4+m]=w[b]/S})}
  const G=new BufferGeometry;G.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));G.setAttribute('normal',new BufferAttribute(nor,3));
  G.setAttribute('skinIndex',new Uint16BufferAttribute(si,4));G.setAttribute('skinWeight',new BufferAttribute(sw,4));G.setIndex(ix);return G}
