// めめの置き方。大きさ h（部屋の中での背の高さ）に合わせて、立つ・座るを決める
import {SEAT,PLACE} from './room.js';
import {contact} from './real.js';
export const TALL=2.79;
export function stand(M,h,x=-.05,z=1.0,r=Math.PI/4){const s=h/TALL;M.g.scale.setScalar(s);M.g.position.set(x,.032,z);M.g.rotation.y=r;for(const n in M.B)M.B[n].rotation.set(0,0,0)}
export function sit(M,h,at=PLACE.sofa){const s=h/TALL;stand(M,h);const[x,,z]=at;M.g.position.set(x,SEAT-.25*s,z+.02+.36*s);M.g.rotation.y=.12;M.B.legL.rotation.set(-1.42,.16,0);M.B.legR.rotation.set(-1.42,-.16,0);M.B.armL.rotation.set(-.35,0,-.15);M.B.armR.rotation.set(-.35,0,.15);M.B.head.rotation.set(-.05,.12,.03)}

// めめの足もと（おしり）のやわらかいかげ。引数なしで作り、あとは位置を合わせる
export function foot(F,M,h,sitting){
  if(!F)return contact(.62,.42,true,.62,.2);
  const s=h/TALL,p=M.g.position;F.scale.setScalar(s*1.25);F.rotation.z=M.g.rotation.y;
  F.position.set(p.x,sitting?SEAT+.012:.036,p.z+(sitting?.12*s:0));
}
