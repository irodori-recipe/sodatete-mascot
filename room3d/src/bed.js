// ベッド。頭は奥（-z）、足は手前（+z）。めめが寝ている時は、ふとんが体の形にふくらむ
import {Group,Mesh,BufferGeometry,BufferAttribute,DoubleSide} from 'three';
import {contact} from './real.js';
const {sin,cos,abs,min,max,PI,sqrt}=Math,mix=(a,b,k)=>a+(b-a)*k,ease=t=>{t=max(0,min(1,t));return t*t*(3-2*t)};
// TOP マットレスの上、AXIS 寝ている体のまん中の高さ、FEET 足の裏の場所
export const TOP=.44,AXIS=.68,FEET=.64;
const HW=.555,EZ=.905;
// 寝ている体の上の、ふとんの高さ
const lump=(x,z)=>{const h=mix(.445,.33,ease((z-.34)/.26))*(1-ease((z-.62)/.17)),w=mix(.455,.34,ease((z-.22)/.32));return h/(1+(abs(x)/w)**5)*(1-ease((abs(x)-.38)/.15))};
// ふとん：z0（えり元）から z1（足もと）まで。横はマットレスの角でたれる
function sheet(z0,z1,m,{body=false,lift=0,puff=.012,side=.20,uv:U=[1.5,1.8]}={}){
  const nx=52,nz=max(6,Math.round((z1-z0)/.028)),R=.06,p=[],uv=[],ix=[];
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const zz=mix(z0,z1,j/nz),a=(i/nx*2-1)*(HW-R+R*PI/2+side),k=abs(a),e=HW-R;let x=k,y=0,z=zz,dz=0;
    // 足もとも、角でたれる
    if(zz>EZ-R){const t=min(PI/2,(zz-EZ+R)/R);z=EZ-R+R*sin(t);dz=R*(1-cos(t))+max(0,zz-EZ+R-R*PI/2)}
    if(k>e){const t=min(PI/2,(k-e)/R);x=e+R*sin(t);y=-R*(1-cos(t));if(k>e+R*PI/2)y-=k-e-R*PI/2}
    const flat=1-ease((k-e+.10)/.12),q=sqrt(abs(sin(PI*(a+.11)/.22)*sin(PI*(z+.03)/.22)));
    y+=TOP+.05+lift+puff*q*(flat*.8+.2)+.004*sin(a*13+z*5)*flat-dz;y=max(y,TOP-.20);if(body)y+=lump(x,z)*(k>e?flat*.6:1);
    if(k>e)x+=lift*.8*ease((k-e)/R)+puff*q*.6+.006*sin(z*17+(a>0?0:2));p.push(a<0?-x:x,y,z);uv.push(a/U[0]+.5,(zz+.9)/U[1])}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;ix.push(a,b,a+1,a+1,b,b+1)}
  const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(p),3));g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2));g.setIndex(ix);g.computeVertexNormals();
  const o=new Mesh(g,m.clone());o.material.side=DoubleSide;return o}
// o = {frame, leg, quilt, fold, linen, pillow 材質, puff ふくらみ, head(g) 頭がわの板, foot(g) 足がわの板, extra(g) かざり}
export const bedOf=({put,box,turn,pad})=>o=>{const g=new Group;g.add(contact(1.24,1.92,false,.6));
  for(const x of[-1,1])for(const z of[-1,1])put(g,turn([[0,0],[.034,0,.01],[.046,.16],[0,.16]],o.leg,18),x*.50,0,z*.84);
  put(g,box(1.16,.16,1.86,.035,o.frame),0,.22,0);put(g,box(1.10,.20,1.78,.06,o.linen),0,TOP-.10,0);
  put(g,pad(.86,.50,.24,o.pillow),0,TOP+.115,-.64,{r:[-PI/2+.30,0,0]});o.head(g);o.foot?.(g);
  const L=(b)=>{const q=new Group;q.userData.live=true;put(q,sheet(b?.055:-.34,1.06,o.quilt,{body:b,puff:o.puff??.012,uv:o.uv}));put(q,sheet(b?.04:-.355,b?.19:-.19,o.fold,{body:b,lift:(o.puff??.012)+.010,puff:.003,side:.185}));g.add(q);return q},flat=L(false),up=L(true);
  if(o.extra)o.extra(flat);up.visible=false;
  // k：0 からっぽ、1 めめが入っている。breath は寝息のゆれ。low：パジャマが見えるように、ふとんをおなかまで下げる
  return tuck(g,flat,up)};
export const tuck=(g,flat,up)=>{up.visible=false;g.userData.tuck=(k,breath=0,low=0)=>{flat.visible=!k;up.visible=!!k;const s=k?mix(.35,1-.10*low,ease(k))+breath*.022:1;up.scale.y=s;up.position.y=(TOP+.05)*(1-s);up.scale.z=1-.52*low;up.position.z=EZ*.52*low};return g};
