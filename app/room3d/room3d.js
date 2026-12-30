var Room3D=(()=>{var Za=Object.defineProperty;var Rd=Object.getOwnPropertyDescriptor;var Pd=Object.getOwnPropertyNames;var Id=Object.prototype.hasOwnProperty;var Ld=(i,t)=>{for(var e in t)Za(i,e,{get:t[e],enumerable:!0})},Dd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Pd(t))!Id.call(i,s)&&s!==e&&Za(i,s,{get:()=>t[s],enumerable:!(n=Rd(t,s))||n.enumerable});return i};var Ud=i=>Dd(Za({},"__esModule",{value:!0}),i);var ox={};Ld(ox,{open:()=>rx});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nd=0,kh=1,Od=2;var ba=1,Fd=2,xi=3,qi=0,Ye=1,Ee=2,Xi=0,Zs=1,cs=2,Vh=3,Hh=4,Bd=5,rs=100,zd=101,kd=102,Vd=103,Hd=104,Gd=200,Wd=201,Xd=202,qd=203,Il=204,Ll=205,Yd=206,Zd=207,$d=208,Jd=209,Kd=210,jd=211,Qd=212,tp=213,ep=214,Dl=0,Ul=1,Nl=2,js=3,Ol=4,Fl=5,Bl=6,zl=7,af=0,np=1,ip=2,jn=0,sp=1,rp=2,op=3,ap=4,lp=5,cp=6,eh=7,Gh="attached",hp="detached",lf=300,Qs=301,tr=302,kl=303,Vl=304,Sa=306,hs=1e3,as=1001,Hl=1002,Nn=1003,up=1004;var po=1005;var ri=1006,$a=1007;var ls=1008;var bi=1009,cf=1010,hf=1011,kr=1012,nh=1013,us=1014,oi=1015,no=1016,ih=1017,sh=1018,er=1020,uf=35902,ff=1021,df=1022,Hn=1023,pf=1024,mf=1025,$s=1026,nr=1027,gf=1028,rh=1029,_f=1030,oh=1031;var ah=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Zl=37492,$l=37496,Jl=37808,Kl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,$o=36492,hc=36494,uc=36495,yf=36283,fc=36284,dc=36285,pc=36286;var Jo=2300,mc=2301,Ja=2302,Wh=2400,Xh=2401,qh=2402;var fp=3200,dp=3201;var xf=0,pp=1,Gi="",Je="srgb",pr="srgb-linear",wa="linear",Re="srgb";var Cs=7680;var Yh=519,mp=512,gp=513,_p=514,vf=515,yp=516,xp=517,vp=518,Mp=519,gc=35044;var Zh="300 es",vi=2e3,Ko=2001,Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Ur=Math.PI/180,ir=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function lh(i,t){return(i%t+t)%t}function bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sp(i,t,e){return i!==t?(e-i)/(t-i):0}function Nr(i,t,e){return(1-e)*i+e*t}function wp(i,t,e,n){return Nr(i,t,1-Math.exp(-e*n))}function Ep(i,t=1){return t-Math.abs(lh(i,t*2)-t)}function Tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rp(i,t){return i+Math.random()*(t-i)}function Pp(i){return i*(.5-Math.random())}function Ip(i){i!==void 0&&($h=i);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lp(i){return i*Ur}function Dp(i){return i*ir}function Up(i){return(i&i-1)===0&&i!==0}function Np(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Op(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mf={DEG2RAD:Ur,RAD2DEG:ir,generateUUID:Qn,clamp:Ke,euclideanModulo:lh,mapLinear:bp,inverseLerp:Sp,lerp:Nr,damp:wp,pingpong:Ep,smoothstep:Tp,smootherstep:Ap,randInt:Cp,randFloat:Rp,randFloatSpread:Pp,seededRandom:Ip,degToRad:Lp,radToDeg:Dp,isPowerOfTwo:Up,ceilPowerOfTwo:Np,floorPowerOfTwo:Op,setQuaternionFromProperEuler:Fp,normalize:Ae,denormalize:Kn},St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],T=s[1],x=s[4],_=s[7],D=s[2],A=s[5],R=s[8];return r[0]=o*y+a*T+l*D,r[3]=o*m+a*x+l*A,r[6]=o*p+a*_+l*R,r[1]=c*y+h*T+f*D,r[4]=c*m+h*x+f*A,r[7]=c*p+h*_+f*R,r[2]=u*y+d*T+g*D,r[5]=u*m+d*x+g*A,r[8]=u*p+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new ce;function bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=Vr("canvas");return i.style.display="block",i}var Jh={};function Lr(i){i in Jh||(Jh[i]=!0,console.warn(i))}function zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function kp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?wa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kh=[.64,.33,.3,.6,.15,.06],jh=[.2126,.7152,.0722],Qh=[.3127,.329],tu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[pr]:{primaries:Kh,whitePoint:Qh,transfer:wa,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:jh,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:Kh,whitePoint:Qh,transfer:Re,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:jh,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var Rs,_c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rs===void 0&&(Rs=Vr("canvas")),Rs.width=t.width,Rs.height=t.height;let n=Rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hp=0,jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ja(s[o].image)):r.push(ja(s[o]))}else r=ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gp=0,vn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=as,s=as,r=ri,o=ls,a=Hn,l=bi,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Qn(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=lf;vn.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(d+1)/2,D=(p+1)/2,A=(h+u)/4,R=(f+y)/4,V=(g+m)/4;return x>_&&x>D?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=R/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=V/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=V/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-y)/T,this.z=(u-h)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new jo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends yc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(f!==y||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*y,T=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let D=Math.sqrt(x),A=Math.atan2(D,p*T);m=Math.sin(m*A)/D,a=Math.sin(a*A)/D}let _=a*T;if(l=l*m+u*_,c=c*m+d*_,h=h*m+g*_,f=f*m+y*_,m===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=D,c*=D,h*=D,f*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new z,nu=new pn,hn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),go.subVectors(this.max,wr),Ps.subVectors(t.a,wr),Is.subVectors(t.b,wr),Ls.subVectors(t.c,wr),Fi.subVectors(Is,Ps),Bi.subVectors(Ls,Is),ji.subVectors(Ps,Ls);let e=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-ji.z,ji.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,ji.z,0,-ji.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-ji.y,ji.x,0];return!tl(e,Ps,Is,Ls,go)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,Ps,Is,Ls,go))?!1:(_o.crossVectors(Fi,Bi),e=[_o.x,_o.y,_o.z],tl(e,Ps,Is,Ls,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pi=[new z,new z,new z,new z,new z,new z,new z,new z],Zn=new z,mo=new hn,Ps=new z,Is=new z,Ls=new z,Fi=new z,Bi=new z,ji=new z,wr=new z,go=new z,_o=new z,Qi=new z;function tl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wp=new hn,Er=new z,el=new z,Yi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(el)),this.expandByPoint(Er.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new z,nl=new z,yo=new z,zi=new z,il=new z,xo=new z,sl=new z,ai=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nl.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(nl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=zi.dot(this.direction),l=-zi.dot(yo),c=zi.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nl).addScaledVector(yo,u),d}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){il.subVectors(e,t),xo.subVectors(n,t),sl.crossVectors(il,xo);let o=this.direction.dot(sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let l=a*this.direction.dot(xo.crossVectors(zi,xo));if(l<0)return null;let c=a*this.direction.dot(il.cross(zi));if(c<0||l+c>o)return null;let h=-a*zi.dot(sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,y,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u+y*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,qp)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ki.crossVectors(n,Dn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ki.crossVectors(n,Dn)),ki.normalize(),vo.crossVectors(Dn,ki),s[0]=ki.x,s[4]=vo.x,s[8]=Dn.x,s[1]=ki.y,s[5]=vo.y,s[9]=Dn.y,s[2]=ki.z,s[6]=vo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],T=n[3],x=n[7],_=n[11],D=n[15],A=s[0],R=s[4],V=s[8],S=s[12],M=s[1],N=s[5],tt=s[9],W=s[13],H=s[2],E=s[6],B=s[10],F=s[14],I=s[3],lt=s[7],ut=s[11],gt=s[15];return r[0]=o*A+a*M+l*H+c*I,r[4]=o*R+a*N+l*E+c*lt,r[8]=o*V+a*tt+l*B+c*ut,r[12]=o*S+a*W+l*F+c*gt,r[1]=h*A+f*M+u*H+d*I,r[5]=h*R+f*N+u*E+d*lt,r[9]=h*V+f*tt+u*B+d*ut,r[13]=h*S+f*W+u*F+d*gt,r[2]=g*A+y*M+m*H+p*I,r[6]=g*R+y*N+m*E+p*lt,r[10]=g*V+y*tt+m*B+p*ut,r[14]=g*S+y*W+m*F+p*gt,r[3]=T*A+x*M+_*H+D*I,r[7]=T*R+x*N+_*E+D*lt,r[11]=T*V+x*tt+_*B+D*ut,r[15]=T*S+x*W+_*F+D*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+y*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],T=f*m*c-y*u*c+y*l*d-a*m*d-f*l*p+a*u*p,x=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,_=h*y*c-g*f*c+g*a*d-o*y*d-h*a*p+o*f*p,D=g*f*l-h*y*l-g*a*u+o*y*u+h*a*m-o*f*m,A=e*T+n*x+s*_+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=T*R,t[1]=(y*u*r-f*m*r-y*s*d+n*m*d+f*s*p-n*u*p)*R,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*R,t[4]=x*R,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*R,t[8]=_*R,t[9]=(g*f*r-h*y*r-g*n*d+e*y*d+h*n*p-e*f*p)*R,t[10]=(o*y*r-g*a*r+g*n*c-e*y*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*R,t[12]=D*R,t[13]=(h*y*s-g*f*s+g*n*u-e*y*u-h*n*m+e*f*m)*R,t[14]=(g*a*s-o*y*s-g*n*l+e*y*l+o*n*m-e*a*m)*R,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,y=o*h,m=o*f,p=a*f,T=l*c,x=l*h,_=l*f,D=n.x,A=n.y,R=n.z;return s[0]=(1-(y+p))*D,s[1]=(d+_)*D,s[2]=(g-x)*D,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(u+p))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+x)*R,s[9]=(m-T)*R,s[10]=(1-(u+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let c=1/r,h=1/o,f=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===vi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ko)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,g,y;if(a===vi)g=(o+r)*f,y=-2*f;else if(a===Ko)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new z,$n=new fe,Xp=new z(0,0,0),qp=new z(1,1,1),ki=new z,vo=new z,Dn=new z,iu=new fe,su=new pn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,ru=new z,Us=new pn,gi=new fe,Mo=new z,Tr=new z,Zp=new z,$p=new pn,ou=new z(1,0,0),au=new z(0,1,0),lu=new z(0,0,1),cu={type:"added"},Jp={type:"removed"},Ns={type:"childadded",child:null},rl={type:"childremoved",child:null},je=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Gn,n=new pn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ce}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Tr,Mo,this.up):gi.lookAt(Mo,Tr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(gi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new z(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new z,_i=new z,ol=new z,yi=new z,Os=new z,Fs=new z,hu=new z,al=new z,ll=new z,cl=new z,hl=new we,ul=new we,fl=new we,Wi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),_i.subVectors(n,e),ol.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(_i),l=Jn.dot(ol),c=_i.dot(_i),h=_i.dot(ol),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hl.setScalar(0),ul.setScalar(0),fl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),fl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hl,r.x),o.addScaledVector(ul,r.y),o.addScaledVector(fl,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),_i.subVectors(t,e),Jn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Jn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),Fs.subVectors(r,n),al.subVectors(t,n);let l=Os.dot(al),c=Fs.dot(al);if(l<=0&&c<=0)return e.copy(n);ll.subVectors(t,s);let h=Os.dot(ll),f=Fs.dot(ll);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Os,o);cl.subVectors(t,r);let d=Os.dot(cl),g=Fs.dot(cl);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Fs,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return hu.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(hu,a);let p=1/(m+y+u);return o=y*p,a=u*p,e.copy(n).addScaledVector(Os,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=lh(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dl(o,r,t+1/3),this.g=dl(o,r,t),this.b=dl(o,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ve.fromWorkingColorSpace(dn.copy(this),t),Math.round(Ke(dn.r*255,0,255))*65536+Math.round(Ke(dn.g*255,0,255))*256+Math.round(Ke(dn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Je){ve.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(bo);let n=Nr(Vi.h,bo.h,e),s=Nr(Vi.s,bo.s,e),r=Nr(Vi.l,bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ie;ie.NAMES=Sf;var Kp=0,li=class extends Si{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Qn(),this.name="",this.blending=Zs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Ll,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Ll&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ve=class extends li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new z,So=new St,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}};var sr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},jp=0,Vn=new fe,pl=new je,Bs=new z,Un=new hn,Ar=new hn,cn=new z,Te=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?ta:sr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Un.min,Ar.min),Un.expandByPoint(cn),cn.addVectors(Un.max,Ar.max),Un.expandByPoint(cn)):(Un.expandByPoint(Ar.min),Un.expandByPoint(Ar.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(t,c),cn.add(Bs)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let V=0;V<n.count;V++)a[V]=new z,l[V]=new z;let c=new z,h=new z,f=new z,u=new St,d=new St,g=new St,y=new z,m=new z;function p(V,S,M){c.fromBufferAttribute(n,V),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,V),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(N),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(N),a[V].add(y),a[S].add(y),a[M].add(y),l[V].add(m),l[S].add(m),l[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let V=0,S=T.length;V<S;++V){let M=T[V],N=M.start,tt=M.count;for(let W=N,H=N+tt;W<H;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let x=new z,_=new z,D=new z,A=new z;function R(V){D.fromBufferAttribute(s,V),A.copy(D);let S=a[V];x.copy(S),x.sub(D.multiplyScalar(D.dot(S))).normalize(),_.crossVectors(A,S);let N=_.dot(l[V])<0?-1:1;o.setXYZW(V,x.x,x.y,x.z,N)}for(let V=0,S=T.length;V<S;++V){let M=T[V],N=M.start,tt=M.count;for(let W=N,H=N+tt;W<H;W+=3)R(t.getX(W+0)),R(t.getX(W+1)),R(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Be(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uu=new fe,ts=new ai,wo=new Yi,fu=new z,Eo=new z,To=new z,Ao=new z,ml=new z,Co=new z,du=new z,Ro=new z,Rt=class extends je{constructor(t=new Te,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(ml.fromBufferAttribute(f,t),o?Co.addScaledVector(ml,h):Co.addScaledVector(ml.sub(e),h))}e.add(Co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(wo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(wo,fu)===null||ts.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(uu.copy(r).invert(),ts.copy(t.ray).applyMatrix4(uu),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=T,D=x;_<D;_+=3){let A=a.getX(_),R=a.getX(_+1),V=a.getX(_+2);s=Po(this,p,t,n,c,h,f,A,R,V),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let T=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Po(this,o,t,n,c,h,f,T,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=T,D=x;_<D;_+=3){let A=_,R=_+1,V=_+2;s=Po(this,p,t,n,c,h,f,A,R,V),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let T=m,x=m+1,_=m+2;s=Po(this,o,t,n,c,h,f,T,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qp(i,t,e,n,s,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qi,a),l===null)return null;Ro.copy(a),Ro.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ro);return c<e.near||c>e.far?null:{distance:c,point:Ro.clone(),object:i}}function Po(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Eo),i.getVertexPosition(l,To),i.getVertexPosition(c,Ao);let h=Qp(i,t,e,n,Eo,To,Ao,du);if(h){let f=new z;Wi.getBarycoord(du,Eo,To,Ao,f),s&&(h.uv=Wi.getInterpolatedAttribute(s,a,l,c,f,new St)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,a,l,c,f,new St)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Wi.getNormal(Eo,To,Ao,u.normal),h.face=u,h.barycoord=f}return h}var Ei=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(f,2));function g(y,m,p,T,x,_,D,A,R,V,S){let M=_/R,N=D/V,tt=_/2,W=D/2,H=A/2,E=R+1,B=V+1,F=0,I=0,lt=new z;for(let ut=0;ut<B;ut++){let gt=ut*N-W;for(let _t=0;_t<E;_t++){let wt=_t*M-tt;lt[y]=wt*T,lt[m]=gt*x,lt[p]=H,c.push(lt.x,lt.y,lt.z),lt[y]=0,lt[m]=0,lt[p]=A>0?1:-1,h.push(lt.x,lt.y,lt.z),f.push(_t/R),f.push(1-ut/V),F+=1}}for(let ut=0;ut<V;ut++)for(let gt=0;gt<R;gt++){let _t=u+gt+E*ut,wt=u+gt+E*(ut+1),st=u+(gt+1)+E*(ut+1),xt=u+(gt+1)+E*ut;l.push(_t,wt,xt),l.push(wt,st,xt),I+=6}a.addGroup(d,I,S),d+=I,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function t0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var e0={clone:rr,merge:yn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=t0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ea=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new z,pu=new St,mu=new St,tn=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,pu,mu),e.subVectors(mu,pu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,ks=1,vc=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new tn(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new tn(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new tn(zs,ks,t,e);a.layers=this.layers,this.add(a);let l=new tn(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new tn(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},na=class extends vn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mc=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ri}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ei(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Xi});r.uniforms.tEquirect.value=e;let o=new Rt(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=ri),new vc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gl=new z,s0=new z,r0=new ce,xn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(s0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r0.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Yi,Io=new z,Gr=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,o=new xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],T=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,m-d,_-p).normalize(),n[1].setComponents(l+r,u+c,m+d,_+p).normalize(),n[2].setComponents(l+o,u+h,m+g,_+T).normalize(),n[3].setComponents(l-o,u-h,m-g,_-T).normalize(),n[4].setComponents(l-a,u-f,m-y,_-x).normalize(),e===vi)n[5].setComponents(l+a,u+f,m+y,_+x).normalize();else if(e===Ko)n[5].setComponents(a,f,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ef(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var en=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let T=p*u-o;for(let x=0;x<c;x++){let _=x*f-r;g.push(_,-T,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let x=T+c*p,_=T+c*(p+1),D=T+1+c*(p+1),A=T+1+c*p;d.push(x,_,A),d.push(_,D,A)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,v0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,M0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,P0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,L0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Q0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,om=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,eg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Eg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ig=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Og=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:a0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:_0,beginnormal_vertex:y0,bsdfs:x0,iridescence_fragment:v0,bumpmap_pars_fragment:M0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:C0,color_vertex:R0,common:P0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:U0,emissivemap_fragment:N0,emissivemap_pars_fragment:O0,colorspace_fragment:F0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:V0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:$0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:K0,lights_pars_begin:j0,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:om,lights_fragment_maps:am,lights_fragment_end:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:fm,map_fragment:dm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:ym,morphinstance_vertex:xm,morphcolor_vertex:vm,morphnormal_vertex:Mm,morphtarget_pars_vertex:bm,morphtarget_vertex:Sm,normal_fragment_begin:wm,normal_fragment_maps:Em,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Cm,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Um,packing:Nm,premultiplied_alpha_fragment:Om,project_vertex:Fm,dithering_fragment:Bm,dithering_pars_fragment:zm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Vm,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Zm,skinnormal_vertex:$m,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:fg,depth_frag:dg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:yg,linedashed_frag:xg,meshbasic_vert:vg,meshbasic_frag:Mg,meshlambert_vert:bg,meshlambert_frag:Sg,meshmatcap_vert:wg,meshmatcap_frag:Eg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Cg,meshphong_frag:Rg,meshphysical_vert:Pg,meshphysical_frag:Ig,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ug,points_frag:Ng,shadow_vert:Og,shadow_frag:Fg,sprite_vert:Bg,sprite_frag:zg},Ht={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},si={basic:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ie(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:yn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:yn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new ie(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:yn([Ht.points,Ht.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:yn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:yn([Ht.common,Ht.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:yn([Ht.sprite,Ht.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:yn([Ht.common,Ht.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:yn([Ht.lights,Ht.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};si.physical={uniforms:yn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Lo={r:0,b:0,g:0},ns=new Gn,kg=new fe;function Vg(i,t,e,n,s,r,o){let a=new ie(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?e:t).get(x)),x}function y(T){let x=!1,_=g(T);_===null?p(a,l):_&&_.isColor&&(p(_,1),x=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===Sa)?(h===void 0&&(h=new Rt(new Ei(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:rr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ns.copy(x.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(ns)),h.material.toneMapped=ve.getTransfer(_.colorSpace)!==Re,(f!==_||u!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Rt(new en(2,2),new ci({name:"BackgroundMaterial",uniforms:rr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ve.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,x){T.getRGB(Lo,wf(i)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(T,x=1){a.set(T),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:y,addToRenderList:m}}function Hg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,N,tt,W,H){let E=!1,B=f(W,tt,N);r!==B&&(r=B,c(r.object)),E=d(M,W,tt,H),E&&g(M,W,tt,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,_(M,N,tt,W),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,N,tt){let W=tt.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let E=H[N.id];E===void 0&&(E={},H[N.id]=E);let B=E[W];return B===void 0&&(B=u(l()),E[W]=B),B}function u(M){let N=[],tt=[],W=[];for(let H=0;H<e;H++)N[H]=0,tt[H]=0,W[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:tt,attributeDivisors:W,object:M,attributes:{},index:null}}function d(M,N,tt,W){let H=r.attributes,E=N.attributes,B=0,F=tt.getAttributes();for(let I in F)if(F[I].location>=0){let ut=H[I],gt=E[I];if(gt===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),ut===void 0||ut.attribute!==gt||gt&&ut.data!==gt.data)return!0;B++}return r.attributesNum!==B||r.index!==W}function g(M,N,tt,W){let H={},E=N.attributes,B=0,F=tt.getAttributes();for(let I in F)if(F[I].location>=0){let ut=E[I];ut===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));let gt={};gt.attribute=ut,ut&&ut.data&&(gt.data=ut.data),H[I]=gt,B++}r.attributes=H,r.attributesNum=B,r.index=W}function y(){let M=r.newAttributes;for(let N=0,tt=M.length;N<tt;N++)M[N]=0}function m(M){p(M,0)}function p(M,N){let tt=r.newAttributes,W=r.enabledAttributes,H=r.attributeDivisors;tt[M]=1,W[M]===0&&(i.enableVertexAttribArray(M),W[M]=1),H[M]!==N&&(i.vertexAttribDivisor(M,N),H[M]=N)}function T(){let M=r.newAttributes,N=r.enabledAttributes;for(let tt=0,W=N.length;tt<W;tt++)N[tt]!==M[tt]&&(i.disableVertexAttribArray(tt),N[tt]=0)}function x(M,N,tt,W,H,E,B){B===!0?i.vertexAttribIPointer(M,N,tt,H,E):i.vertexAttribPointer(M,N,tt,W,H,E)}function _(M,N,tt,W){y();let H=W.attributes,E=tt.getAttributes(),B=N.defaultAttributeValues;for(let F in E){let I=E[F];if(I.location>=0){let lt=H[F];if(lt===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let ut=lt.normalized,gt=lt.itemSize,_t=t.get(lt);if(_t===void 0)continue;let wt=_t.buffer,st=_t.type,xt=_t.bytesPerElement,It=st===i.INT||st===i.UNSIGNED_INT||lt.gpuType===nh;if(lt.isInterleavedBufferAttribute){let vt=lt.data,Nt=vt.stride,U=lt.offset;if(vt.isInstancedInterleavedBuffer){for(let J=0;J<I.locationSize;J++)p(I.location+J,vt.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let J=0;J<I.locationSize;J++)m(I.location+J);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let J=0;J<I.locationSize;J++)x(I.location+J,gt/I.locationSize,st,ut,Nt*xt,(U+gt/I.locationSize*J)*xt,It)}else{if(lt.isInstancedBufferAttribute){for(let vt=0;vt<I.locationSize;vt++)p(I.location+vt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let vt=0;vt<I.locationSize;vt++)m(I.location+vt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let vt=0;vt<I.locationSize;vt++)x(I.location+vt,gt/I.locationSize,st,ut,gt*xt,gt/I.locationSize*vt*xt,It)}}else if(B!==void 0){let ut=B[F];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(I.location,ut);break;case 3:i.vertexAttrib3fv(I.location,ut);break;case 4:i.vertexAttrib4fv(I.location,ut);break;default:i.vertexAttrib1fv(I.location,ut)}}}}T()}function D(){V();for(let M in n){let N=n[M];for(let tt in N){let W=N[tt];for(let H in W)h(W[H].object),delete W[H];delete N[tt]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let N=n[M.id];for(let tt in N){let W=N[tt];for(let H in W)h(W[H].object),delete W[H];delete N[tt]}delete n[M.id]}function R(M){for(let N in n){let tt=n[N];if(tt[M.id]===void 0)continue;let W=tt[M.id];for(let H in W)h(W[H].object),delete W[H];delete tt[M.id]}}function V(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function Gg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y]*u[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let V=R===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==bi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==oi&&!V)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:D,maxSamples:A}}function Xg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xn,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,x=T*4,_=p.clippingState||null;l.value=_,_=h(g,u,x,d);for(let D=0;D!==x;++D)_[D]=e[D];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==y;++x,_+=4)o.copy(f[x]).applyMatrix4(T,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function qg(i){let t=new WeakMap;function e(o,a){return a===kl?o.mapping=Qs:a===Vl&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===Vl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Mc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qs=4,gu=[.125,.215,.35,.446,.526,.582],os=20,_l=new ia,_u=new ie,yl=null,xl=0,vl=0,Ml=!1,ss=(1+Math.sqrt(5))/2,Vs=1/ss,yu=[new z(-ss,Vs,0),new z(ss,Vs,0),new z(-Vs,0,ss),new z(Vs,0,ss),new z(0,ss,-Vs),new z(0,ss,Vs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yl,xl,vl),this._renderer.xr.enabled=Ml,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:no,format:Hn,colorSpace:pr,depthBuffer:!1},s=xu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(r)),this._blurMaterial=Zg(r,t,e)}return s}_compileMaterial(t){let e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,_l)}_sceneToCubeUV(t,e,n,s){let a=new tn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(_u),h.toneMapping=jn,h.autoClear=!1;let d=new Ve({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new Rt(new Ei,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(_u),y=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):T===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Do(s,T*x,p>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Do(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_l)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yu[(s-r-1)%yu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Rt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],T=0;for(let R=0;R<os;++R){let V=R/y,S=Math.exp(-V*V/2);p.push(S),R===0?T+=S:R<m&&(T+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let _=this._sizeLods[s],D=3*_*(s>x-qs?s-x+qs:0),A=4*(this._cubeSize-_);Do(e,D,A,3*_,2*_),l.setRenderTarget(e),l.render(f,_l)}};function Yg(i){let t=[],e=[],n=[],s=i,r=i-qs+1+gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-qs?l=gu[o-i+qs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,y=3,m=2,p=1,T=new Float32Array(y*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,V=A>2?0:-1,S=[R,V,0,R+2/3,V,0,R+2/3,V+1,0,R,V,0,R+2/3,V+1,0,R,V+1,0];T.set(S,y*g*A),x.set(u,m*g*A);let M=[A,A,A,A,A,A];_.set(M,p*g*A)}let D=new Te;D.setAttribute("position",new Be(T,y)),D.setAttribute("uv",new Be(x,m)),D.setAttribute("faceIndex",new Be(_,p)),t.push(D),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xu(i,t,e){let n=new wi(i,t,e);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zg(i,t,e){let n=new Float32Array(os),s=new z(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function vu(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Mu(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===kl||l===Vl,h=l===Qs||l===tr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new or(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new or(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kg(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,g=f.attributes.position,y=0;if(d!==null){let T=d.array;y=d.version;for(let x=0,_=T.length;x<_;x+=3){let D=T[x+0],A=T[x+1],R=T[x+2];u.push(D,A,A,R,R,D)}}else if(g!==void 0){let T=g.array;y=g.version;for(let x=0,_=T.length/3-1;x<_;x+=3){let D=x+0,A=x+1,R=x+2;u.push(D,A,A,R,R,D)}}else return;let m=new(bf(u)?ta:sr)(u,1);m.version=y;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function jg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,y,0,g);let p=0;for(let T=0;T<g;T++)p+=d[T]*y[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Qg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,t,e){let n=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,D=1;_>t.maxTextureSize&&(D=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*D*4*f),R=new Qo(A,_,D,f);R.type=oi,R.needsUpdate=!0;let V=x*4;for(let M=0;M<f;M++){let N=m[M],tt=p[M],W=T[M],H=_*D*4*M;for(let E=0;E<N.count;E++){let B=E*V;d===!0&&(s.fromBufferAttribute(N,E),A[H+B+0]=s.x,A[H+B+1]=s.y,A[H+B+2]=s.z,A[H+B+3]=0),g===!0&&(s.fromBufferAttribute(tt,E),A[H+B+4]=s.x,A[H+B+5]=s.y,A[H+B+6]=s.z,A[H+B+7]=0),y===!0&&(s.fromBufferAttribute(W,E),A[H+B+8]=s.x,A[H+B+9]=s.y,A[H+B+10]=s.z,A[H+B+11]=W.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new St(_,D)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var sa=class extends vn{constructor(t,e,n,s,r,o,a,l,c,h=$s){if(h!==$s&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$s&&(n=us),n===void 0&&h===nr&&(n=er),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Tf=new vn,bu=new sa(1,1),Af=new Qo,Cf=new xc,Rf=new na,Su=[],wu=[],Eu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=wu[t];e===void 0&&(e=new Int32Array(t),wu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),sn(e,n)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),sn(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),sn(e,n)}}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bu.compareFunction=vf,r=bu):r=Tf,e.setTexture2D(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cf,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rf,s)}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Af,s)}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}function b_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function w_(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function E_(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function T_(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A_(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C_(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R_(i,t){i.uniform1iv(this.addr,t)}function P_(i,t){i.uniform2iv(this.addr,t)}function I_(i,t){i.uniform3iv(this.addr,t)}function L_(i,t){i.uniform4iv(this.addr,t)}function D_(i,t){i.uniform1uiv(this.addr,t)}function U_(i,t){i.uniform2uiv(this.addr,t)}function N_(i,t){i.uniform3uiv(this.addr,t)}function O_(i,t){i.uniform4uiv(this.addr,t)}function F_(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Tf,r[o])}function B_(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cf,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rf,r[o])}function k_(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Af,r[o])}function V_(i){switch(i){case 5126:return b_;case 35664:return S_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return C_;case 5124:case 35670:return R_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return U_;case 36295:return N_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}var bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M_(e.type)}},Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function H_(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),o=bl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cu(e,c===void 0?new bc(a,i,t):new Sc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new wc(a),Cu(e,f)),e=f}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);H_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G_=37297,W_=0;function X_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Pu=new ce;function q_(i){ve._getMatrix(Pu,ve.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+X_(i.getShaderSource(t),o)}else return s}function Y_(i,t){let e=q_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z_(i,t){let e;switch(t){case sp:e="Linear";break;case rp:e="Reinhard";break;case op:e="Cineon";break;case ap:e="ACESFilmic";break;case cp:e="AgX";break;case eh:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new z;function $_(){ve.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function K_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Dr(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(Q_,e1)}var t1=new Map;function e1(i,t){let e=ue[t];if(e===void 0){let n=t1.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}var n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(n1,i1)}function i1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ba?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function r1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function a1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case af:t="ENVMAP_BLENDING_MULTIPLY";break;case np:t="ENVMAP_BLENDING_MIX";break;case ip:t="ENVMAP_BLENDING_ADD";break}return t}function l1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function c1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=s1(e),c=r1(e),h=o1(e),f=a1(e),u=l1(e),d=J_(e),g=K_(r),y=s.createProgram(),m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ue.tonemapping_pars_fragment:"",e.toneMapping!==jn?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=Ec(o),o=Lu(o,e),o=Du(o,e),a=Ec(a),a=Lu(a,e),a=Du(a,e),o=Uu(o),a=Uu(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=T+m+o,_=T+p+a,D=Ru(s,s.VERTEX_SHADER,x),A=Ru(s,s.FRAGMENT_SHADER,_);s.attachShader(y,D),s.attachShader(y,A),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(N){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(y).trim(),W=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(A).trim(),E=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(E=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,D,A);else{let F=Iu(s,D,"vertex"),I=Iu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+tt+`
`+F+`
`+I)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(W===""||H==="")&&(B=!1);B&&(N.diagnostics={runnable:E,programLog:tt,vertexShader:{log:W,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(A),V=new Ks(s,y),S=j_(s,y)}let V;this.getUniforms=function(){return V===void 0&&R(this),V};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,G_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=A,this}var h1=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ac(t),e.set(t,n)),n}},Ac=class{constructor(t){this.id=h1++,this.code=t,this.usedTimes=0}};function u1(i,t,e,n,s,r,o){let a=new Hr,l=new Tc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,N,tt,W){let H=tt.fog,E=W.geometry,B=S.isMeshStandardMaterial?tt.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),I=F&&F.mapping===Sa?F.image.height:null,lt=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ut=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,gt=ut!==void 0?ut.length:0,_t=0;E.morphAttributes.position!==void 0&&(_t=1),E.morphAttributes.normal!==void 0&&(_t=2),E.morphAttributes.color!==void 0&&(_t=3);let wt,st,xt,It;if(lt){let xe=si[lt];wt=xe.vertexShader,st=xe.fragmentShader}else wt=S.vertexShader,st=S.fragmentShader,l.update(S),xt=l.getVertexShaderID(S),It=l.getFragmentShaderID(S);let vt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),U=W.isInstancedMesh===!0,J=W.isBatchedMesh===!0,Z=!!S.map,k=!!S.matcap,G=!!F,b=!!S.aoMap,Q=!!S.lightMap,q=!!S.bumpMap,O=!!S.normalMap,X=!!S.displacementMap,dt=!!S.emissiveMap,Y=!!S.metalnessMap,C=!!S.roughnessMap,v=S.anisotropy>0,$=S.clearcoat>0,ht=S.dispersion>0,it=S.iridescence>0,nt=S.sheen>0,Tt=S.transmission>0,Ct=v&&!!S.anisotropyMap,Dt=$&&!!S.clearcoatMap,At=$&&!!S.clearcoatNormalMap,Mt=$&&!!S.clearcoatRoughnessMap,Lt=it&&!!S.iridescenceMap,Xt=it&&!!S.iridescenceThicknessMap,$t=nt&&!!S.sheenColorMap,Vt=nt&&!!S.sheenRoughnessMap,ne=!!S.specularMap,jt=!!S.specularColorMap,re=!!S.specularIntensityMap,et=Tt&&!!S.transmissionMap,Ft=Tt&&!!S.thicknessMap,pt=!!S.gradientMap,bt=!!S.alphaMap,Gt=S.alphaTest>0,Bt=!!S.alphaHash,Qt=!!S.extensions,Le=jn;S.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Fe={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:wt,fragmentShader:st,defines:S.defines,customVertexShaderID:xt,customFragmentShaderID:It,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:J,batchingColor:J&&W._colorsTexture!==null,instancing:U,instancingColor:U&&W.instanceColor!==null,instancingMorph:U&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:pr,alphaToCoverage:!!S.alphaToCoverage,map:Z,matcap:k,envMap:G,envMapMode:G&&F.mapping,envMapCubeUVHeight:I,aoMap:b,lightMap:Q,bumpMap:q,normalMap:O,displacementMap:u&&X,emissiveMap:dt,normalMapObjectSpace:O&&S.normalMapType===pp,normalMapTangentSpace:O&&S.normalMapType===xf,metalnessMap:Y,roughnessMap:C,anisotropy:v,anisotropyMap:Ct,clearcoat:$,clearcoatMap:Dt,clearcoatNormalMap:At,clearcoatRoughnessMap:Mt,dispersion:ht,iridescence:it,iridescenceMap:Lt,iridescenceThicknessMap:Xt,sheen:nt,sheenColorMap:$t,sheenRoughnessMap:Vt,specularMap:ne,specularColorMap:jt,specularIntensityMap:re,transmission:Tt,transmissionMap:et,thicknessMap:Ft,gradientMap:pt,opaque:S.transparent===!1&&S.blending===Zs&&S.alphaToCoverage===!1,alphaMap:bt,alphaTest:Gt,alphaHash:Bt,combine:S.combine,mapUv:Z&&y(S.map.channel),aoMapUv:b&&y(S.aoMap.channel),lightMapUv:Q&&y(S.lightMap.channel),bumpMapUv:q&&y(S.bumpMap.channel),normalMapUv:O&&y(S.normalMap.channel),displacementMapUv:X&&y(S.displacementMap.channel),emissiveMapUv:dt&&y(S.emissiveMap.channel),metalnessMapUv:Y&&y(S.metalnessMap.channel),roughnessMapUv:C&&y(S.roughnessMap.channel),anisotropyMapUv:Ct&&y(S.anisotropyMap.channel),clearcoatMapUv:Dt&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:At&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&y(S.sheenRoughnessMap.channel),specularMapUv:ne&&y(S.specularMap.channel),specularColorMapUv:jt&&y(S.specularColorMap.channel),specularIntensityMapUv:re&&y(S.specularIntensityMap.channel),transmissionMapUv:et&&y(S.transmissionMap.channel),thicknessMapUv:Ft&&y(S.thicknessMap.channel),alphaMapUv:bt&&y(S.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(O||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!E.attributes.uv&&(Z||bt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Nt,skinning:W.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Z&&S.map.isVideoTexture===!0&&ve.getTransfer(S.map.colorSpace)===Re,decodeVideoTextureEmissive:dt&&S.emissiveMap.isVideoTexture===!0&&ve.getTransfer(S.emissiveMap.colorSpace)===Re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ee,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&S.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)M.push(N),M.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(T(M,S),x(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function T(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],N;if(M){let tt=si[M];N=e0.clone(tt.uniforms)}else N=S.uniforms;return N}function D(S,M){let N;for(let tt=0,W=h.length;tt<W;tt++){let H=h[tt];if(H.cacheKey===M){N=H,++N.usedTimes;break}}return N===void 0&&(N=new c1(i,M,S,r),h.push(N)),N}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:V}}function f1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,y,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=y,p.group=m),t++,p}function a(f,u,d,g,y,m){let p=o(f,u,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,y,m){let p=o(f,u,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||d1),n.length>1&&n.sort(u||Ou),s.length>1&&s.sort(u||Ou)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function p1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fu,i.set(n,[o])):s>=r.length?(o=new Fu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function m1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ie};break;case"SpotLight":e={position:new z,direction:new z,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function g1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _1=0;function y1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x1(i){let t=new m1,e=g1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new fe,o=new fe;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,T=0,x=0,_=0,D=0,A=0,R=0;c.sort(y1);for(let S=0,M=c.length;S<M;S++){let N=c[S],tt=N.color,W=N.intensity,H=N.distance,E=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=tt.r*W,f+=tt.g*W,u+=tt.b*W;else if(N.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(N.sh.coefficients[B],W);R++}else if(N.isDirectionalLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,I=e.get(N);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,n.directionalShadow[d]=I,n.directionalShadowMap[d]=E,n.directionalShadowMatrix[d]=N.shadow.matrix,T++}n.directional[d]=B,d++}else if(N.isSpotLight){let B=t.get(N);B.position.setFromMatrixPosition(N.matrixWorld),B.color.copy(tt).multiplyScalar(W),B.distance=H,B.coneCos=Math.cos(N.angle),B.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),B.decay=N.decay,n.spot[y]=B;let F=N.shadow;if(N.map&&(n.spotLightMap[D]=N.map,D++,F.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[y]=F.matrix,N.castShadow){let I=e.get(N);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,n.spotShadow[y]=I,n.spotShadowMap[y]=E,_++}y++}else if(N.isRectAreaLight){let B=t.get(N);B.color.copy(tt).multiplyScalar(W),B.halfWidth.set(N.width*.5,0,0),B.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=B,m++}else if(N.isPointLight){let B=t.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),B.distance=N.distance,B.decay=N.decay,N.castShadow){let F=N.shadow,I=e.get(N);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,I.shadowCameraNear=F.camera.near,I.shadowCameraFar=F.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=E,n.pointShadowMatrix[g]=N.shadow.matrix,x++}n.point[g]=B,g++}else if(N.isHemisphereLight){let B=t.get(N);B.skyColor.copy(N.color).multiplyScalar(W),B.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let V=n.hash;(V.directionalLength!==d||V.pointLength!==g||V.spotLength!==y||V.rectAreaLength!==m||V.hemiLength!==p||V.numDirectionalShadows!==T||V.numPointShadows!==x||V.numSpotShadows!==_||V.numSpotMaps!==D||V.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,V.directionalLength=d,V.pointLength=g,V.spotLength=y,V.rectAreaLength=m,V.hemiLength=p,V.numDirectionalShadows=T,V.numPointShadows=x,V.numSpotShadows=_,V.numSpotMaps=D,V.numLightProbes=R,n.version=_1++)}function l(c,h){let f=0,u=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let x=c[p];if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Bu(i){let t=new x1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function v1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bu(i),t.set(s,[a])):r>=o.length?(a=new Bu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cc=class extends li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S1(i,t,e){let n=new Gr,s=new St,r=new St,o=new we,a=new Cc({depthPacking:dp}),l=new Rc,c={},h=e.maxTextureSize,f={[qi]:Ye,[Ye]:qi,[Ee]:Ee},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:M1,fragmentShader:b1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Rt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let p=this.type;this.render=function(A,R,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(Xi),tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let W=p!==xi&&this.type===xi,H=p===xi&&this.type!==xi;for(let E=0,B=A.length;E<B;E++){let F=A[E],I=F.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let lt=I.getFrameExtents();if(s.multiply(lt),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,I.mapSize.y=r.y)),I.map===null||W===!0||H===!0){let gt=this.type!==xi?{minFilter:Nn,magFilter:Nn}:{};I.map!==null&&I.map.dispose(),I.map=new wi(s.x,s.y,gt),I.map.texture.name=F.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let ut=I.getViewportCount();for(let gt=0;gt<ut;gt++){let _t=I.getViewport(gt);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),tt.viewport(o),I.updateMatrices(F,gt),n=I.getFrustum(),_(R,V,I.camera,F,this.type)}I.isPointLightShadow!==!0&&this.type===xi&&T(I,V),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,N)};function T(A,R){let V=t.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,V,u,y,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,V,d,y,null)}function x(A,R,V,S){let M=null,N=V.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)M=N;else if(M=V.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let tt=M.uuid,W=R.uuid,H=c[tt];H===void 0&&(H={},c[tt]=H);let E=H[W];E===void 0&&(E=M.clone(),H[W]=E,R.addEventListener("dispose",D)),M=E}if(M.visible=R.visible,M.wireframe=R.wireframe,S===xi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,V.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let tt=i.properties.get(M);tt.light=V}return M}function _(A,R,V,S,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===xi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld);let W=t.update(A),H=A.material;if(Array.isArray(H)){let E=W.groups;for(let B=0,F=E.length;B<F;B++){let I=E[B],lt=H[I.materialIndex];if(lt&&lt.visible){let ut=x(A,lt,S,M);A.onBeforeShadow(i,A,R,V,W,ut,I),i.renderBufferDirect(V,null,W,ut,A,I),A.onAfterShadow(i,A,R,V,W,ut,I)}}}else if(H.visible){let E=x(A,H,S,M);A.onBeforeShadow(i,A,R,V,W,E,null),i.renderBufferDirect(V,null,W,E,A,null),A.onAfterShadow(i,A,R,V,W,E,null)}}let tt=A.children;for(let W=0,H=tt.length;W<H;W++)_(tt[W],R,V,S,M)}function D(A){A.target.removeEventListener("dispose",D);for(let V in c){let S=c[V],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var w1={[Dl]:Ul,[Nl]:Bl,[Ol]:zl,[js]:Fl,[Ul]:Dl,[Bl]:Nl,[zl]:Ol,[Fl]:js};function E1(i,t){function e(){let et=!1,Ft=new we,pt=null,bt=new we(0,0,0,0);return{setMask:function(Gt){pt!==Gt&&!et&&(i.colorMask(Gt,Gt,Gt,Gt),pt=Gt)},setLocked:function(Gt){et=Gt},setClear:function(Gt,Bt,Qt,Le,Fe){Fe===!0&&(Gt*=Le,Bt*=Le,Qt*=Le),Ft.set(Gt,Bt,Qt,Le),bt.equals(Ft)===!1&&(i.clearColor(Gt,Bt,Qt,Le),bt.copy(Ft))},reset:function(){et=!1,pt=null,bt.set(-1,0,0,0)}}}function n(){let et=!1,Ft=!1,pt=null,bt=null,Gt=null;return{setReversed:function(Bt){if(Ft!==Bt){let Qt=t.get("EXT_clip_control");Ft?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let Le=Gt;Gt=null,this.setClear(Le)}Ft=Bt},getReversed:function(){return Ft},setTest:function(Bt){Bt?vt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(Bt){pt!==Bt&&!et&&(i.depthMask(Bt),pt=Bt)},setFunc:function(Bt){if(Ft&&(Bt=w1[Bt]),bt!==Bt){switch(Bt){case Dl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Bt}},setLocked:function(Bt){et=Bt},setClear:function(Bt){Gt!==Bt&&(Ft&&(Bt=1-Bt),i.clearDepth(Bt),Gt=Bt)},reset:function(){et=!1,pt=null,bt=null,Gt=null,Ft=!1}}}function s(){let et=!1,Ft=null,pt=null,bt=null,Gt=null,Bt=null,Qt=null,Le=null,Fe=null;return{setTest:function(xe){et||(xe?vt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(xe){Ft!==xe&&!et&&(i.stencilMask(xe),Ft=xe)},setFunc:function(xe,un,Ln){(pt!==xe||bt!==un||Gt!==Ln)&&(i.stencilFunc(xe,un,Ln),pt=xe,bt=un,Gt=Ln)},setOp:function(xe,un,Ln){(Bt!==xe||Qt!==un||Le!==Ln)&&(i.stencilOp(xe,un,Ln),Bt=xe,Qt=un,Le=Ln)},setLocked:function(xe){et=xe},setClear:function(xe){Fe!==xe&&(i.clearStencil(xe),Fe=xe)},reset:function(){et=!1,Ft=null,pt=null,bt=null,Gt=null,Bt=null,Qt=null,Le=null,Fe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,y=!1,m=null,p=null,T=null,x=null,_=null,D=null,A=null,R=new ie(0,0,0),V=0,S=!1,M=null,N=null,tt=null,W=null,H=null,E=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,F=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),B=F>=1):I.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),B=F>=2);let lt=null,ut={},gt=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),wt=new we().fromArray(gt),st=new we().fromArray(_t);function xt(et,Ft,pt,bt){let Gt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(et,Bt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<pt;Qt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Gt):i.texImage2D(Ft+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Gt);return Bt}let It={};It[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),o.setFunc(js),q(!1),O(kh),vt(i.CULL_FACE),b(Xi);function vt(et){h[et]!==!0&&(i.enable(et),h[et]=!0)}function Nt(et){h[et]!==!1&&(i.disable(et),h[et]=!1)}function U(et,Ft){return f[et]!==Ft?(i.bindFramebuffer(et,Ft),f[et]=Ft,et===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ft),et===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function J(et,Ft){let pt=d,bt=!1;if(et){pt=u.get(Ft),pt===void 0&&(pt=[],u.set(Ft,pt));let Gt=et.textures;if(pt.length!==Gt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Qt=Gt.length;Bt<Qt;Bt++)pt[Bt]=i.COLOR_ATTACHMENT0+Bt;pt.length=Gt.length,bt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(pt)}function Z(et){return g!==et?(i.useProgram(et),g=et,!0):!1}let k={[rs]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};k[Vd]=i.MIN,k[Hd]=i.MAX;let G={[Gd]:i.ZERO,[Wd]:i.ONE,[Xd]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[Qd]:i.ONE_MINUS_CONSTANT_COLOR,[tp]:i.CONSTANT_ALPHA,[ep]:i.ONE_MINUS_CONSTANT_ALPHA};function b(et,Ft,pt,bt,Gt,Bt,Qt,Le,Fe,xe){if(et===Xi){y===!0&&(Nt(i.BLEND),y=!1);return}if(y===!1&&(vt(i.BLEND),y=!0),et!==Bd){if(et!==m||xe!==S){if((p!==rs||_!==rs)&&(i.blendEquation(i.FUNC_ADD),p=rs,_=rs),xe)switch(et){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}T=null,x=null,D=null,A=null,R.set(0,0,0),V=0,m=et,S=xe}return}Gt=Gt||Ft,Bt=Bt||pt,Qt=Qt||bt,(Ft!==p||Gt!==_)&&(i.blendEquationSeparate(k[Ft],k[Gt]),p=Ft,_=Gt),(pt!==T||bt!==x||Bt!==D||Qt!==A)&&(i.blendFuncSeparate(G[pt],G[bt],G[Bt],G[Qt]),T=pt,x=bt,D=Bt,A=Qt),(Le.equals(R)===!1||Fe!==V)&&(i.blendColor(Le.r,Le.g,Le.b,Fe),R.copy(Le),V=Fe),m=et,S=!1}function Q(et,Ft){et.side===Ee?Nt(i.CULL_FACE):vt(i.CULL_FACE);let pt=et.side===Ye;Ft&&(pt=!pt),q(pt),et.blending===Zs&&et.transparent===!1?b(Xi):b(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let bt=et.stencilWrite;a.setTest(bt),bt&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),dt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(et){M!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),M=et)}function O(et){et!==Nd?(vt(i.CULL_FACE),et!==N&&(et===kh?i.cullFace(i.BACK):et===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),N=et}function X(et){et!==tt&&(B&&i.lineWidth(et),tt=et)}function dt(et,Ft,pt){et?(vt(i.POLYGON_OFFSET_FILL),(W!==Ft||H!==pt)&&(i.polygonOffset(Ft,pt),W=Ft,H=pt)):Nt(i.POLYGON_OFFSET_FILL)}function Y(et){et?vt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function C(et){et===void 0&&(et=i.TEXTURE0+E-1),lt!==et&&(i.activeTexture(et),lt=et)}function v(et,Ft,pt){pt===void 0&&(lt===null?pt=i.TEXTURE0+E-1:pt=lt);let bt=ut[pt];bt===void 0&&(bt={type:void 0,texture:void 0},ut[pt]=bt),(bt.type!==et||bt.texture!==Ft)&&(lt!==pt&&(i.activeTexture(pt),lt=pt),i.bindTexture(et,Ft||It[et]),bt.type=et,bt.texture=Ft)}function $(){let et=ut[lt];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function At(){try{i.texStorage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function $t(et){wt.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),wt.copy(et))}function Vt(et){st.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),st.copy(et))}function ne(et,Ft){let pt=c.get(Ft);pt===void 0&&(pt=new WeakMap,c.set(Ft,pt));let bt=pt.get(et);bt===void 0&&(bt=i.getUniformBlockIndex(Ft,et.name),pt.set(et,bt))}function jt(et,Ft){let bt=c.get(Ft).get(et);l.get(Ft)!==bt&&(i.uniformBlockBinding(Ft,bt,et.__bindingPointIndex),l.set(Ft,bt))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,ut={},f={},u=new WeakMap,d=[],g=null,y=!1,m=null,p=null,T=null,x=null,_=null,D=null,A=null,R=new ie(0,0,0),V=0,S=!1,M=null,N=null,tt=null,W=null,H=null,wt.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Nt,bindFramebuffer:U,drawBuffers:J,useProgram:Z,setBlending:b,setMaterial:Q,setFlipSided:q,setCullFace:O,setLineWidth:X,setPolygonOffset:dt,setScissorTest:Y,activeTexture:C,bindTexture:v,unbindTexture:$,compressedTexImage2D:ht,compressedTexImage3D:it,texImage2D:Lt,texImage3D:Xt,updateUBOMapping:ne,uniformBlockBinding:jt,texStorage2D:At,texStorage3D:Mt,texSubImage2D:nt,texSubImage3D:Tt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Dt,scissor:$t,viewport:Vt,reset:re}}function zu(i,t,e,n){let s=T1(n);switch(e){case ff:return i*t;case pf:return i*t;case mf:return i*t*2;case gf:return i*t/s.components*s.byteLength;case rh:return i*t/s.components*s.byteLength;case _f:return i*t*2/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case df:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case ah:return i*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(t,8)/4;case Gl:case Xl:return Math.max(i,8)*Math.max(t,8)/2;case Yl:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $o:case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yf:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T1(i){switch(i){case bi:case cf:return{byteLength:1,components:1};case kr:case hf:case no:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case us:case nh:case oi:return{byteLength:4,components:1};case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function A1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,v){return d?new OffscreenCanvas(C,v):Vr("canvas")}function y(C,v,$){let ht=1,it=Y(C);if((it.width>$||it.height>$)&&(ht=$/Math.max(it.width,it.height)),ht<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let nt=Math.floor(ht*it.width),Tt=Math.floor(ht*it.height);f===void 0&&(f=g(nt,Tt));let Ct=v?g(nt,Tt):f;return Ct.width=nt,Ct.height=Tt,Ct.getContext("2d").drawImage(C,0,0,nt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+nt+"x"+Tt+")."),Ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,v,$,ht,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let nt=v;if(v===i.RED&&($===i.FLOAT&&(nt=i.R32F),$===i.HALF_FLOAT&&(nt=i.R16F),$===i.UNSIGNED_BYTE&&(nt=i.R8)),v===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.R8UI),$===i.UNSIGNED_SHORT&&(nt=i.R16UI),$===i.UNSIGNED_INT&&(nt=i.R32UI),$===i.BYTE&&(nt=i.R8I),$===i.SHORT&&(nt=i.R16I),$===i.INT&&(nt=i.R32I)),v===i.RG&&($===i.FLOAT&&(nt=i.RG32F),$===i.HALF_FLOAT&&(nt=i.RG16F),$===i.UNSIGNED_BYTE&&(nt=i.RG8)),v===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RG8UI),$===i.UNSIGNED_SHORT&&(nt=i.RG16UI),$===i.UNSIGNED_INT&&(nt=i.RG32UI),$===i.BYTE&&(nt=i.RG8I),$===i.SHORT&&(nt=i.RG16I),$===i.INT&&(nt=i.RG32I)),v===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),$===i.UNSIGNED_INT&&(nt=i.RGB32UI),$===i.BYTE&&(nt=i.RGB8I),$===i.SHORT&&(nt=i.RGB16I),$===i.INT&&(nt=i.RGB32I)),v===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),$===i.UNSIGNED_INT&&(nt=i.RGBA32UI),$===i.BYTE&&(nt=i.RGBA8I),$===i.SHORT&&(nt=i.RGBA16I),$===i.INT&&(nt=i.RGBA32I)),v===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),v===i.RGBA){let Tt=it?wa:ve.getTransfer(ht);$===i.FLOAT&&(nt=i.RGBA32F),$===i.HALF_FLOAT&&(nt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(nt=Tt===Re?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(C,v){let $;return C?v===null||v===us||v===er?$=i.DEPTH24_STENCIL8:v===oi?$=i.DEPTH32F_STENCIL8:v===kr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===us||v===er?$=i.DEPTH_COMPONENT24:v===oi?$=i.DEPTH_COMPONENT32F:v===kr&&($=i.DEPTH_COMPONENT16),$}function D(C,v){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nn&&C.minFilter!==ri?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function A(C){let v=C.target;v.removeEventListener("dispose",A),V(v),v.isVideoTexture&&h.delete(v)}function R(C){let v=C.target;v.removeEventListener("dispose",R),M(v)}function V(C){let v=n.get(C);if(v.__webglInit===void 0)return;let $=C.source,ht=u.get($);if(ht){let it=ht[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(C),Object.keys(ht).length===0&&u.delete($)}n.remove(C)}function S(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let $=C.source,ht=u.get($);delete ht[v.__cacheKey],o.memory.textures--}function M(C){let v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(v.__webglFramebuffer[ht]))for(let it=0;it<v.__webglFramebuffer[ht].length;it++)i.deleteFramebuffer(v.__webglFramebuffer[ht][it]);else i.deleteFramebuffer(v.__webglFramebuffer[ht]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ht])}else{if(Array.isArray(v.__webglFramebuffer))for(let ht=0;ht<v.__webglFramebuffer.length;ht++)i.deleteFramebuffer(v.__webglFramebuffer[ht]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ht=0;ht<v.__webglColorRenderbuffer.length;ht++)v.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ht]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let $=C.textures;for(let ht=0,it=$.length;ht<it;ht++){let nt=n.get($[ht]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove($[ht])}n.remove(C)}let N=0;function tt(){N=0}function W(){let C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function H(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function E(C,v){let $=n.get(C);if(C.isVideoTexture&&X(C),C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){let ht=C.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st($,C,v);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+v)}function B(C,v){let $=n.get(C);if(C.version>0&&$.__version!==C.version){st($,C,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+v)}function F(C,v){let $=n.get(C);if(C.version>0&&$.__version!==C.version){st($,C,v);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+v)}function I(C,v){let $=n.get(C);if(C.version>0&&$.__version!==C.version){xt($,C,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+v)}let lt={[hs]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},ut={[Nn]:i.NEAREST,[up]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},gt={[mp]:i.NEVER,[Mp]:i.ALWAYS,[gp]:i.LESS,[vf]:i.LEQUAL,[_p]:i.EQUAL,[vp]:i.GEQUAL,[yp]:i.GREATER,[xp]:i.NOTEQUAL};function _t(C,v){if(v.type===oi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ri||v.magFilter===$a||v.magFilter===po||v.magFilter===ls||v.minFilter===ri||v.minFilter===$a||v.minFilter===po||v.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ut[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ut[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nn||v.minFilter!==po&&v.minFilter!==ls||v.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function wt(C,v){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",A));let ht=v.source,it=u.get(ht);it===void 0&&(it={},u.set(ht,it));let nt=H(v);if(nt!==C.__cacheKey){it[nt]===void 0&&(it[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),it[nt].usedTimes++;let Tt=it[C.__cacheKey];Tt!==void 0&&(it[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(v)),C.__cacheKey=nt,C.__webglTexture=it[nt].texture}return $}function st(C,v,$){let ht=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ht=i.TEXTURE_3D);let it=wt(C,v),nt=v.source;e.bindTexture(ht,C.__webglTexture,i.TEXTURE0+$);let Tt=n.get(nt);if(nt.version!==Tt.__version||it===!0){e.activeTexture(i.TEXTURE0+$);let Ct=ve.getPrimaries(ve.workingColorSpace),Dt=v.colorSpace===Gi?null:ve.getPrimaries(v.colorSpace),At=v.colorSpace===Gi||Ct===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Mt=y(v.image,!1,s.maxTextureSize);Mt=dt(v,Mt);let Lt=r.convert(v.format,v.colorSpace),Xt=r.convert(v.type),$t=x(v.internalFormat,Lt,Xt,v.colorSpace,v.isVideoTexture);_t(ht,v);let Vt,ne=v.mipmaps,jt=v.isVideoTexture!==!0,re=Tt.__version===void 0||it===!0,et=nt.dataReady,Ft=D(v,Mt);if(v.isDepthTexture)$t=_(v.format===nr,v.type),re&&(jt?e.texStorage2D(i.TEXTURE_2D,1,$t,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,$t,Mt.width,Mt.height,0,Lt,Xt,null));else if(v.isDataTexture)if(ne.length>0){jt&&re&&e.texStorage2D(i.TEXTURE_2D,Ft,$t,ne[0].width,ne[0].height);for(let pt=0,bt=ne.length;pt<bt;pt++)Vt=ne[pt],jt?et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Vt.width,Vt.height,Lt,Xt,Vt.data):e.texImage2D(i.TEXTURE_2D,pt,$t,Vt.width,Vt.height,0,Lt,Xt,Vt.data);v.generateMipmaps=!1}else jt?(re&&e.texStorage2D(i.TEXTURE_2D,Ft,$t,Mt.width,Mt.height),et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Lt,Xt,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,$t,Mt.width,Mt.height,0,Lt,Xt,Mt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){jt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,$t,ne[0].width,ne[0].height,Mt.depth);for(let pt=0,bt=ne.length;pt<bt;pt++)if(Vt=ne[pt],v.format!==Hn)if(Lt!==null)if(jt){if(et)if(v.layerUpdates.size>0){let Gt=zu(Vt.width,Vt.height,v.format,v.type);for(let Bt of v.layerUpdates){let Qt=Vt.data.subarray(Bt*Gt/Vt.data.BYTES_PER_ELEMENT,(Bt+1)*Gt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Bt,Vt.width,Vt.height,1,Lt,Qt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Vt.width,Vt.height,Mt.depth,Lt,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,$t,Vt.width,Vt.height,Mt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Vt.width,Vt.height,Mt.depth,Lt,Xt,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,$t,Vt.width,Vt.height,Mt.depth,0,Lt,Xt,Vt.data)}else{jt&&re&&e.texStorage2D(i.TEXTURE_2D,Ft,$t,ne[0].width,ne[0].height);for(let pt=0,bt=ne.length;pt<bt;pt++)Vt=ne[pt],v.format!==Hn?Lt!==null?jt?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Vt.width,Vt.height,Lt,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,$t,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Vt.width,Vt.height,Lt,Xt,Vt.data):e.texImage2D(i.TEXTURE_2D,pt,$t,Vt.width,Vt.height,0,Lt,Xt,Vt.data)}else if(v.isDataArrayTexture)if(jt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,$t,Mt.width,Mt.height,Mt.depth),et)if(v.layerUpdates.size>0){let pt=zu(Mt.width,Mt.height,v.format,v.type);for(let bt of v.layerUpdates){let Gt=Mt.data.subarray(bt*pt/Mt.data.BYTES_PER_ELEMENT,(bt+1)*pt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,Mt.width,Mt.height,1,Lt,Xt,Gt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Lt,Xt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,Mt.width,Mt.height,Mt.depth,0,Lt,Xt,Mt.data);else if(v.isData3DTexture)jt?(re&&e.texStorage3D(i.TEXTURE_3D,Ft,$t,Mt.width,Mt.height,Mt.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Lt,Xt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,Mt.width,Mt.height,Mt.depth,0,Lt,Xt,Mt.data);else if(v.isFramebufferTexture){if(re)if(jt)e.texStorage2D(i.TEXTURE_2D,Ft,$t,Mt.width,Mt.height);else{let pt=Mt.width,bt=Mt.height;for(let Gt=0;Gt<Ft;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,$t,pt,bt,0,Lt,Xt,null),pt>>=1,bt>>=1}}else if(ne.length>0){if(jt&&re){let pt=Y(ne[0]);e.texStorage2D(i.TEXTURE_2D,Ft,$t,pt.width,pt.height)}for(let pt=0,bt=ne.length;pt<bt;pt++)Vt=ne[pt],jt?et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Lt,Xt,Vt):e.texImage2D(i.TEXTURE_2D,pt,$t,Lt,Xt,Vt);v.generateMipmaps=!1}else if(jt){if(re){let pt=Y(Mt);e.texStorage2D(i.TEXTURE_2D,Ft,$t,pt.width,pt.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Xt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,$t,Lt,Xt,Mt);m(v)&&p(ht),Tt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function xt(C,v,$){if(v.image.length!==6)return;let ht=wt(C,v),it=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let nt=n.get(it);if(it.version!==nt.__version||ht===!0){e.activeTexture(i.TEXTURE0+$);let Tt=ve.getPrimaries(ve.workingColorSpace),Ct=v.colorSpace===Gi?null:ve.getPrimaries(v.colorSpace),Dt=v.colorSpace===Gi||Tt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let At=v.isCompressedTexture||v.image[0].isCompressedTexture,Mt=v.image[0]&&v.image[0].isDataTexture,Lt=[];for(let bt=0;bt<6;bt++)!At&&!Mt?Lt[bt]=y(v.image[bt],!0,s.maxCubemapSize):Lt[bt]=Mt?v.image[bt].image:v.image[bt],Lt[bt]=dt(v,Lt[bt]);let Xt=Lt[0],$t=r.convert(v.format,v.colorSpace),Vt=r.convert(v.type),ne=x(v.internalFormat,$t,Vt,v.colorSpace),jt=v.isVideoTexture!==!0,re=nt.__version===void 0||ht===!0,et=it.dataReady,Ft=D(v,Xt);_t(i.TEXTURE_CUBE_MAP,v);let pt;if(At){jt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ne,Xt.width,Xt.height);for(let bt=0;bt<6;bt++){pt=Lt[bt].mipmaps;for(let Gt=0;Gt<pt.length;Gt++){let Bt=pt[Gt];v.format!==Hn?$t!==null?jt?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt,0,0,Bt.width,Bt.height,$t,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt,ne,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt,0,0,Bt.width,Bt.height,$t,Vt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt,ne,Bt.width,Bt.height,0,$t,Vt,Bt.data)}}}else{if(pt=v.mipmaps,jt&&re){pt.length>0&&Ft++;let bt=Y(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ne,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Mt){jt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Lt[bt].width,Lt[bt].height,$t,Vt,Lt[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ne,Lt[bt].width,Lt[bt].height,0,$t,Vt,Lt[bt].data);for(let Gt=0;Gt<pt.length;Gt++){let Qt=pt[Gt].image[bt].image;jt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt+1,0,0,Qt.width,Qt.height,$t,Vt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt+1,ne,Qt.width,Qt.height,0,$t,Vt,Qt.data)}}else{jt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,$t,Vt,Lt[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ne,$t,Vt,Lt[bt]);for(let Gt=0;Gt<pt.length;Gt++){let Bt=pt[Gt];jt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt+1,0,0,$t,Vt,Bt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt+1,ne,$t,Vt,Bt.image[bt])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),nt.__version=it.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function It(C,v,$,ht,it,nt){let Tt=r.convert($.format,$.colorSpace),Ct=r.convert($.type),Dt=x($.internalFormat,Tt,Ct,$.colorSpace),At=n.get(v),Mt=n.get($);if(Mt.__renderTarget=v,!At.__hasExternalTextures){let Lt=Math.max(1,v.width>>nt),Xt=Math.max(1,v.height>>nt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,nt,Dt,Lt,Xt,v.depth,0,Tt,Ct,null):e.texImage2D(it,nt,Dt,Lt,Xt,0,Tt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),O(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,it,Mt.__webglTexture,0,q(v)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,it,Mt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(C,v,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let ht=v.depthTexture,it=ht&&ht.isDepthTexture?ht.type:null,nt=_(v.stencilBuffer,it),Tt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=q(v);O(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,nt,v.width,v.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,nt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,nt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,C)}else{let ht=v.textures;for(let it=0;it<ht.length;it++){let nt=ht[it],Tt=r.convert(nt.format,nt.colorSpace),Ct=r.convert(nt.type),Dt=x(nt.internalFormat,Tt,Ct,nt.colorSpace),At=q(v);$&&O(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,Dt,v.width,v.height):O(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,Dt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(v.depthTexture);ht.__renderTarget=v,(!ht.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),E(v.depthTexture,0);let it=ht.__webglTexture,nt=q(v);if(v.depthTexture.format===$s)O(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(v.depthTexture.format===nr)O(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function U(C){let v=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let ht=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ht){let it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ht.removeEventListener("dispose",it)};ht.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=ht}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Nt(v.__webglFramebuffer,C)}else if($){v.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ht]),v.__webglDepthbuffer[ht]===void 0)v.__webglDepthbuffer[ht]=i.createRenderbuffer(),vt(v.__webglDepthbuffer[ht],C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),vt(v.__webglDepthbuffer,C,!1);else{let ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(C,v,$){let ht=n.get(C);v!==void 0&&It(ht.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&U(C)}function Z(C){let v=C.texture,$=n.get(C),ht=n.get(v);C.addEventListener("dispose",R);let it=C.textures,nt=C.isWebGLCubeRenderTarget===!0,Tt=it.length>1;if(Tt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=v.version,o.memory.textures++),nt){$.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(v.mipmaps&&v.mipmaps.length>0){$.__webglFramebuffer[Ct]=[];for(let Dt=0;Dt<v.mipmaps.length;Dt++)$.__webglFramebuffer[Ct][Dt]=i.createFramebuffer()}else $.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ct=0;Ct<v.mipmaps.length;Ct++)$.__webglFramebuffer[Ct]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let Ct=0,Dt=it.length;Ct<Dt;Ct++){let At=n.get(it[Ct]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&O(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ct=0;Ct<it.length;Ct++){let Dt=it[Ct];$.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Ct]);let At=r.convert(Dt.format,Dt.colorSpace),Mt=r.convert(Dt.type),Lt=x(Dt.internalFormat,At,Mt,Dt.colorSpace,C.isXRRenderTarget===!0),Xt=q(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,$.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),vt($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),_t(i.TEXTURE_CUBE_MAP,v);for(let Ct=0;Ct<6;Ct++)if(v.mipmaps&&v.mipmaps.length>0)for(let Dt=0;Dt<v.mipmaps.length;Dt++)It($.__webglFramebuffer[Ct][Dt],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Dt);else It($.__webglFramebuffer[Ct],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let Ct=0,Dt=it.length;Ct<Dt;Ct++){let At=it[Ct],Mt=n.get(At);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),_t(i.TEXTURE_2D,At),It($.__webglFramebuffer,C,At,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,0),m(At)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ct=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ht.__webglTexture),_t(Ct,v),v.mipmaps&&v.mipmaps.length>0)for(let Dt=0;Dt<v.mipmaps.length;Dt++)It($.__webglFramebuffer[Dt],C,v,i.COLOR_ATTACHMENT0,Ct,Dt);else It($.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,Ct,0);m(v)&&p(Ct),e.unbindTexture()}C.depthBuffer&&U(C)}function k(C){let v=C.textures;for(let $=0,ht=v.length;$<ht;$++){let it=v[$];if(m(it)){let nt=T(C),Tt=n.get(it).__webglTexture;e.bindTexture(nt,Tt),p(nt),e.unbindTexture()}}}let G=[],b=[];function Q(C){if(C.samples>0){if(O(C)===!1){let v=C.textures,$=C.width,ht=C.height,it=i.COLOR_BUFFER_BIT,nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(C),Ct=v.length>1;if(Ct)for(let Dt=0;Dt<v.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Dt=0;Dt<v.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Dt]);let At=n.get(v[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,$,ht,0,0,$,ht,it,i.NEAREST),l===!0&&(G.length=0,b.length=0,G.push(i.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(G.push(nt),b.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let Dt=0;Dt<v.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Dt]);let At=n.get(v[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function q(C){return Math.min(s.maxSamples,C.samples)}function O(C){let v=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function X(C){let v=o.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function dt(C,v){let $=C.colorSpace,ht=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==pr&&$!==Gi&&(ve.getTransfer($)===Re?(ht!==Hn||it!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),v}function Y(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=tt,this.setTexture2D=E,this.setTexture2DArray=B,this.setTexture3D=F,this.setTextureCube=I,this.rebindTextures=J,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=It,this.useMultisampledRTT=O}function C1(i,t){function e(n,s=Gi){let r,o=ve.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.BYTE;if(n===hf)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===no)return i.HALF_FLOAT;if(n===ff)return i.ALPHA;if(n===df)return i.RGB;if(n===Hn)return i.RGBA;if(n===pf)return i.LUMINANCE;if(n===mf)return i.LUMINANCE_ALPHA;if(n===$s)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===gf)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===_f)return i.RG;if(n===oh)return i.RG_INTEGER;if(n===ah)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Zl)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===hc||n===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yf||n===fc||n===dc||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pc=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pt=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},R1={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ci({vertexShader:P1,fragmentShader:I1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,y=new Ic,m=e.getContextAttributes(),p=null,T=null,x=[],_=[],D=new St,A=null,R=new tn;R.viewport=new we;let V=new tn;V.viewport=new we;let S=[R,V],M=new Pc,N=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let xt=x[st];return xt===void 0&&(xt=new Or,x[st]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(st){let xt=x[st];return xt===void 0&&(xt=new Or,x[st]=xt),xt.getGripSpace()},this.getHand=function(st){let xt=x[st];return xt===void 0&&(xt=new Or,x[st]=xt),xt.getHandSpace()};function W(st){let xt=_.indexOf(st.inputSource);if(xt===-1)return;let It=x[xt];It!==void 0&&(It.update(st.inputSource,st.frame,c||o),It.dispatchEvent({type:st.type,data:st.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",E);for(let st=0;st<x.length;st++){let xt=_[st];xt!==null&&(_[st]=null,x[st].disconnect(xt))}N=null,tt=null,y.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,T=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",E),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new wi(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let xt=null,It=null,vt=null;m.depth&&(vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?nr:$s,It=m.stencil?er:us);let Nt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new wi(u.textureWidth,u.textureHeight,{format:Hn,type:bi,depthTexture:new sa(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function E(st){for(let xt=0;xt<st.removed.length;xt++){let It=st.removed[xt],vt=_.indexOf(It);vt>=0&&(_[vt]=null,x[vt].disconnect(It))}for(let xt=0;xt<st.added.length;xt++){let It=st.added[xt],vt=_.indexOf(It);if(vt===-1){for(let U=0;U<x.length;U++)if(U>=_.length){_.push(It),vt=U;break}else if(_[U]===null){_[U]=It,vt=U;break}if(vt===-1)break}let Nt=x[vt];Nt&&Nt.connect(It)}}let B=new z,F=new z;function I(st,xt,It){B.setFromMatrixPosition(xt.matrixWorld),F.setFromMatrixPosition(It.matrixWorld);let vt=B.distanceTo(F),Nt=xt.projectionMatrix.elements,U=It.projectionMatrix.elements,J=Nt[14]/(Nt[10]-1),Z=Nt[14]/(Nt[10]+1),k=(Nt[9]+1)/Nt[5],G=(Nt[9]-1)/Nt[5],b=(Nt[8]-1)/Nt[0],Q=(U[8]+1)/U[0],q=J*b,O=J*Q,X=vt/(-b+Q),dt=X*-b;if(xt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(dt),st.translateZ(X),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Nt[10]===-1)st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let Y=J+X,C=Z+X,v=q-dt,$=O+(vt-dt),ht=k*Z/C*Y,it=G*Z/C*Y;st.projectionMatrix.makePerspective(v,$,ht,it,Y,C),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function lt(st,xt){xt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(xt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let xt=st.near,It=st.far;y.texture!==null&&(y.depthNear>0&&(xt=y.depthNear),y.depthFar>0&&(It=y.depthFar)),M.near=V.near=R.near=xt,M.far=V.far=R.far=It,(N!==M.near||tt!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,tt=M.far),R.layers.mask=st.layers.mask|2,V.layers.mask=st.layers.mask|4,M.layers.mask=R.layers.mask|V.layers.mask;let vt=st.parent,Nt=M.cameras;lt(M,vt);for(let U=0;U<Nt.length;U++)lt(Nt[U],vt);Nt.length===2?I(M,R,V):M.projectionMatrix.copy(R.projectionMatrix),ut(st,M,vt)};function ut(st,xt,It){It===null?st.matrix.copy(xt.matrixWorld):(st.matrix.copy(It.matrixWorld),st.matrix.invert(),st.matrix.multiply(xt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=ir*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(st){l=st,u!==null&&(u.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let gt=null;function _t(st,xt){if(h=xt.getViewerPose(c||o),g=xt,h!==null){let It=h.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let vt=!1;It.length!==M.cameras.length&&(M.cameras.length=0,vt=!0);for(let U=0;U<It.length;U++){let J=It[U],Z=null;if(d!==null)Z=d.getViewport(J);else{let G=f.getViewSubImage(u,J);Z=G.viewport,U===0&&(t.setRenderTargetTextures(T,G.colorTexture,u.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(T))}let k=S[U];k===void 0&&(k=new tn,k.layers.enable(U),k.viewport=new we,S[U]=k),k.matrix.fromArray(J.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(J.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(Z.x,Z.y,Z.width,Z.height),U===0&&(M.matrix.copy(k.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),vt===!0&&M.cameras.push(k)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let U=f.getDepthInformation(It[0]);U&&U.isValid&&U.texture&&y.init(t,U,s.renderState)}}for(let It=0;It<x.length;It++){let vt=_[It],Nt=x[It];vt!==null&&Nt!==void 0&&Nt.update(vt,xt,c||o)}gt&&gt(st,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let wt=new Ef;wt.setAnimationLoop(_t),this.setAnimationLoop=function(st){gt=st},this.dispose=function(){}}},is=new Gn,L1=new fe;function D1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),x=T.envMap,_=T.envMapRotation;x&&(m.envMap.value=x,is.copy(_),is.x*=-1,is.y*=-1,is.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(is)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,x){let _=x.program;n.uniformBlockBinding(T,_)}function c(T,x){let _=s[T.id];_===void 0&&(g(T),_=h(T),s[T.id]=_,T.addEventListener("dispose",m));let D=x.program;n.updateUBOMapping(T,D);let A=t.render.frame;r[T.id]!==A&&(u(T),r[T.id]=A)}function h(T){let x=f();T.__bindingPointIndex=x;let _=i.createBuffer(),D=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let x=s[T.id],_=T.uniforms,D=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=_.length;A<R;A++){let V=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,M=V.length;S<M;S++){let N=V[S];if(d(N,A,S,D)===!0){let tt=N.__offset,W=Array.isArray(N.value)?N.value:[N.value],H=0;for(let E=0;E<W.length;E++){let B=W[E],F=y(B);typeof B=="number"||typeof B=="boolean"?(N.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,tt+H,N.__data)):B.isMatrix3?(N.__data[0]=B.elements[0],N.__data[1]=B.elements[1],N.__data[2]=B.elements[2],N.__data[3]=0,N.__data[4]=B.elements[3],N.__data[5]=B.elements[4],N.__data[6]=B.elements[5],N.__data[7]=0,N.__data[8]=B.elements[6],N.__data[9]=B.elements[7],N.__data[10]=B.elements[8],N.__data[11]=0):(B.toArray(N.__data,H),H+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,tt,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,x,_,D){let A=T.value,R=x+"_"+_;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{let V=D[R];if(typeof A=="number"||typeof A=="boolean"){if(V!==A)return D[R]=A,!0}else if(V.equals(A)===!1)return V.copy(A),!0}return!1}function g(T){let x=T.uniforms,_=0,D=16;for(let R=0,V=x.length;R<V;R++){let S=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,N=S.length;M<N;M++){let tt=S[M],W=Array.isArray(tt.value)?tt.value:[tt.value];for(let H=0,E=W.length;H<E;H++){let B=W[H],F=y(B),I=_%D,lt=I%F.boundary,ut=I+lt;_+=lt,ut!==0&&D-ut<F.storage&&(_+=D-ut),tt.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),tt.__offset=_,_+=F.storage}}}let A=_%D;return A>0&&(_+=D-A),T.__size=_,T.__cache={},this}function y(T){let x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=48,x.storage=48):T.isMatrix4?(x.boundary=64,x.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),x}function m(T){let x=T.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ra=class{constructor(t={}){let{canvas:e=Bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,T=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=jn,this.toneMappingExposure=1;let _=this,D=!1,A=0,R=0,V=null,S=-1,M=null,N=new we,tt=new we,W=null,H=new ie(0),E=0,B=e.width,F=e.height,I=1,lt=null,ut=null,gt=new we(0,0,B,F),_t=new we(0,0,B,F),wt=!1,st=new Gr,xt=!1,It=!1,vt=new fe,Nt=new fe,U=new z,J=new we,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function G(){return V===null?I:1}let b=n;function Q(w,K){return e.getContext(w,K)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),b===null){let K="webgl2";if(b=Q(K,w),b===null)throw Q(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let q,O,X,dt,Y,C,v,$,ht,it,nt,Tt,Ct,Dt,At,Mt,Lt,Xt,$t,Vt,ne,jt,re,et;function Ft(){q=new Jg(b),q.init(),jt=new C1(b,q),O=new Wg(b,q,t,jt),X=new E1(b,q),O.reverseDepthBuffer&&u&&X.buffers.depth.setReversed(!0),dt=new Qg(b),Y=new f1,C=new A1(b,q,X,Y,O,jt,dt),v=new qg(_),$=new $g(_),ht=new o0(b),re=new Hg(b,ht),it=new Kg(b,ht,dt,re),nt=new e_(b,it,ht,dt),$t=new t_(b,O,C),Mt=new Xg(Y),Tt=new u1(_,v,$,q,O,re,Mt),Ct=new D1(_,Y),Dt=new p1,At=new v1(q),Xt=new Vg(_,v,$,X,nt,d,l),Lt=new S1(_,nt,O),et=new U1(b,dt,O,X),Vt=new Gg(b,q,dt),ne=new jg(b,q,dt),dt.programs=Tt.programs,_.capabilities=O,_.extensions=q,_.properties=Y,_.renderLists=Dt,_.shadowMap=Lt,_.state=X,_.info=dt}Ft();let pt=new Lc(_,b);this.xr=pt,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let w=q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(w){w!==void 0&&(I=w,this.setSize(B,F,!1))},this.getSize=function(w){return w.set(B,F)},this.setSize=function(w,K,rt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,F=K,e.width=Math.floor(w*I),e.height=Math.floor(K*I),rt===!0&&(e.style.width=w+"px",e.style.height=K+"px"),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(B*I,F*I).floor()},this.setDrawingBufferSize=function(w,K,rt){B=w,F=K,I=rt,e.width=Math.floor(w*rt),e.height=Math.floor(K*rt),this.setViewport(0,0,w,K)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,K,rt,ot){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,K,rt,ot),X.viewport(N.copy(gt).multiplyScalar(I).round())},this.getScissor=function(w){return w.copy(_t)},this.setScissor=function(w,K,rt,ot){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,K,rt,ot),X.scissor(tt.copy(_t).multiplyScalar(I).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(w){X.setScissorTest(wt=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(w=!0,K=!0,rt=!0){let ot=0;if(w){let j=!1;if(V!==null){let Et=V.texture.format;j=Et===ah||Et===oh||Et===rh}if(j){let Et=V.texture.type,Ut=Et===bi||Et===us||Et===kr||Et===er||Et===ih||Et===sh,Wt=Xt.getClearColor(),qt=Xt.getClearAlpha(),ee=Wt.r,se=Wt.g,Zt=Wt.b;Ut?(g[0]=ee,g[1]=se,g[2]=Zt,g[3]=qt,b.clearBufferuiv(b.COLOR,0,g)):(y[0]=ee,y[1]=se,y[2]=Zt,y[3]=qt,b.clearBufferiv(b.COLOR,0,y))}else ot|=b.COLOR_BUFFER_BIT}K&&(ot|=b.DEPTH_BUFFER_BIT),rt&&(ot|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Dt.dispose(),At.dispose(),Y.dispose(),v.dispose(),$.dispose(),nt.dispose(),re.dispose(),et.dispose(),Tt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",ii),pt.removeEventListener("sessionend",Ni),Ze.stop()};function bt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let w=dt.autoReset,K=Lt.enabled,rt=Lt.autoUpdate,ot=Lt.needsUpdate,j=Lt.type;Ft(),dt.autoReset=w,Lt.enabled=K,Lt.autoUpdate=rt,Lt.needsUpdate=ot,Lt.type=j}function Bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qt(w){let K=w.target;K.removeEventListener("dispose",Qt),Le(K)}function Le(w){Fe(w),Y.remove(w)}function Fe(w){let K=Y.get(w).programs;K!==void 0&&(K.forEach(function(rt){Tt.releaseProgram(rt)}),w.isShaderMaterial&&Tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,rt,ot,j,Et){K===null&&(K=Z);let Ut=j.isMesh&&j.matrixWorld.determinant()<0,Wt=He(w,K,rt,ot,j);X.setMaterial(ot,Ut);let qt=rt.index,ee=1;if(ot.wireframe===!0){if(qt=it.getWireframeAttribute(rt),qt===void 0)return;ee=2}let se=rt.drawRange,Zt=rt.attributes.position,_e=se.start*ee,Ce=(se.start+se.count)*ee;Et!==null&&(_e=Math.max(_e,Et.start*ee),Ce=Math.min(Ce,(Et.start+Et.count)*ee)),qt!==null?(_e=Math.max(_e,0),Ce=Math.min(Ce,qt.count)):Zt!=null&&(_e=Math.max(_e,0),Ce=Math.min(Ce,Zt.count));let oe=Ce-_e;if(oe<0||oe===1/0)return;re.setup(j,ot,Wt,rt,qt);let ln,ye=Vt;if(qt!==null&&(ln=ht.get(qt),ye=ne,ye.setIndex(ln)),j.isMesh)ot.wireframe===!0?(X.setLineWidth(ot.wireframeLinewidth*G()),ye.setMode(b.LINES)):ye.setMode(b.TRIANGLES);else if(j.isLine){let Jt=ot.linewidth;Jt===void 0&&(Jt=1),X.setLineWidth(Jt*G()),j.isLineSegments?ye.setMode(b.LINES):j.isLineLoop?ye.setMode(b.LINE_LOOP):ye.setMode(b.LINE_STRIP)}else j.isPoints?ye.setMode(b.POINTS):j.isSprite&&ye.setMode(b.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ye.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))ye.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Jt=j._multiDrawStarts,En=j._multiDrawCounts,ge=j._multiDrawCount,Tn=qt?ht.get(qt).bytesPerElement:1,Yn=Y.get(ot).currentProgram.getUniforms();for(let gn=0;gn<ge;gn++)Yn.setValue(b,"_gl_DrawID",gn),ye.render(Jt[gn]/Tn,En[gn])}else if(j.isInstancedMesh)ye.renderInstances(_e,oe,j.count);else if(rt.isInstancedBufferGeometry){let Jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,En=Math.min(rt.instanceCount,Jt);ye.renderInstances(_e,oe,En)}else ye.render(_e,oe)};function xe(w,K,rt){w.transparent===!0&&w.side===Ee&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,kt(w,K,rt),w.side=qi,w.needsUpdate=!0,kt(w,K,rt),w.side=Ee):kt(w,K,rt)}this.compile=function(w,K,rt=null){rt===null&&(rt=w),p=At.get(rt),p.init(K),x.push(p),rt.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),w!==rt&&w.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ot=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Et=j.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let Wt=Et[Ut];xe(Wt,rt,j),ot.add(Wt)}else xe(Et,rt,j),ot.add(Et)}),x.pop(),p=null,ot},this.compileAsync=function(w,K,rt=null){let ot=this.compile(w,K,rt);return new Promise(j=>{function Et(){if(ot.forEach(function(Ut){Y.get(Ut).currentProgram.isReady()&&ot.delete(Ut)}),ot.size===0){j(w);return}setTimeout(Et,10)}q.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let un=null;function Ln(w){un&&un(w)}function ii(){Ze.stop()}function Ni(){Ze.start()}let Ze=new Ef;Ze.setAnimationLoop(Ln),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(w){un=w,pt.setAnimationLoop(w),w===null?Ze.stop():Ze.start()},pt.addEventListener("sessionstart",ii),pt.addEventListener("sessionend",Ni),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(K),K=pt.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,K,V),p=At.get(w,x.length),p.init(K),x.push(p),Nt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),st.setFromProjectionMatrix(Nt),It=this.localClippingEnabled,xt=Mt.init(this.clippingPlanes,It),m=Dt.get(w,T.length),m.init(),T.push(m),pt.enabled===!0&&pt.isPresenting===!0){let Et=_.xr.getDepthSensingMesh();Et!==null&&P(Et,K,-1/0,_.sortObjects)}P(w,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(lt,ut),k=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,k&&Xt.addToRenderList(m,w),this.info.render.frame++,xt===!0&&Mt.beginShadows();let rt=p.state.shadowsArray;Lt.render(rt,w,K),xt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=m.opaque,j=m.transmissive;if(p.setupLights(),K.isArrayCamera){let Et=K.cameras;if(j.length>0)for(let Ut=0,Wt=Et.length;Ut<Wt;Ut++){let qt=Et[Ut];ct(ot,j,w,qt)}k&&Xt.render(w);for(let Ut=0,Wt=Et.length;Ut<Wt;Ut++){let qt=Et[Ut];at(m,w,qt,qt.viewport)}}else j.length>0&&ct(ot,j,w,K),k&&Xt.render(w),at(m,w,K);V!==null&&(C.updateMultisampleRenderTarget(V),C.updateRenderTargetMipmap(V)),w.isScene===!0&&w.onAfterRender(_,w,K),re.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],xt===!0&&Mt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function P(w,K,rt,ot){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)rt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||st.intersectsSprite(w)){ot&&J.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Nt);let Ut=nt.update(w),Wt=w.material;Wt.visible&&m.push(w,Ut,Wt,rt,J.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||st.intersectsObject(w))){let Ut=nt.update(w),Wt=w.material;if(ot&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),J.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),J.copy(Ut.boundingSphere.center)),J.applyMatrix4(w.matrixWorld).applyMatrix4(Nt)),Array.isArray(Wt)){let qt=Ut.groups;for(let ee=0,se=qt.length;ee<se;ee++){let Zt=qt[ee],_e=Wt[Zt.materialIndex];_e&&_e.visible&&m.push(w,Ut,_e,rt,J.z,Zt)}}else Wt.visible&&m.push(w,Ut,Wt,rt,J.z,null)}}let Et=w.children;for(let Ut=0,Wt=Et.length;Ut<Wt;Ut++)P(Et[Ut],K,rt,ot)}function at(w,K,rt,ot){let j=w.opaque,Et=w.transmissive,Ut=w.transparent;p.setupLightsView(rt),xt===!0&&Mt.setGlobalState(_.clippingPlanes,rt),ot&&X.viewport(N.copy(ot)),j.length>0&&ft(j,K,rt),Et.length>0&&ft(Et,K,rt),Ut.length>0&&ft(Ut,K,rt),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function ct(w,K,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new wi(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?no:bi,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Et=p.state.transmissionRenderTarget[ot.id],Ut=ot.viewport||N;Et.setSize(Ut.z,Ut.w);let Wt=_.getRenderTarget();_.setRenderTarget(Et),_.getClearColor(H),E=_.getClearAlpha(),E<1&&_.setClearColor(16777215,.5),_.clear(),k&&Xt.render(rt);let qt=_.toneMapping;_.toneMapping=jn;let ee=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),xt===!0&&Mt.setGlobalState(_.clippingPlanes,ot),ft(w,rt,ot),C.updateMultisampleRenderTarget(Et),C.updateRenderTargetMipmap(Et),q.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Zt=0,_e=K.length;Zt<_e;Zt++){let Ce=K[Zt],oe=Ce.object,ln=Ce.geometry,ye=Ce.material,Jt=Ce.group;if(ye.side===Ee&&oe.layers.test(ot.layers)){let En=ye.side;ye.side=Ye,ye.needsUpdate=!0,Ot(oe,rt,ot,ln,ye,Jt),ye.side=En,ye.needsUpdate=!0,se=!0}}se===!0&&(C.updateMultisampleRenderTarget(Et),C.updateRenderTargetMipmap(Et))}_.setRenderTarget(Wt),_.setClearColor(H,E),ee!==void 0&&(ot.viewport=ee),_.toneMapping=qt}function ft(w,K,rt){let ot=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Et=w.length;j<Et;j++){let Ut=w[j],Wt=Ut.object,qt=Ut.geometry,ee=ot===null?Ut.material:ot,se=Ut.group;Wt.layers.test(rt.layers)&&Ot(Wt,K,rt,qt,ee,se)}}function Ot(w,K,rt,ot,j,Et){w.onBeforeRender(_,K,rt,ot,j,Et),w.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(_,K,rt,ot,w,Et),j.transparent===!0&&j.side===Ee&&j.forceSinglePass===!1?(j.side=Ye,j.needsUpdate=!0,_.renderBufferDirect(rt,K,ot,j,w,Et),j.side=qi,j.needsUpdate=!0,_.renderBufferDirect(rt,K,ot,j,w,Et),j.side=Ee):_.renderBufferDirect(rt,K,ot,j,w,Et),w.onAfterRender(_,K,rt,ot,j,Et)}function kt(w,K,rt){K.isScene!==!0&&(K=Z);let ot=Y.get(w),j=p.state.lights,Et=p.state.shadowsArray,Ut=j.state.version,Wt=Tt.getParameters(w,j.state,Et,K,rt),qt=Tt.getProgramCacheKey(Wt),ee=ot.programs;ot.environment=w.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(w.isMeshStandardMaterial?$:v).get(w.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,ee===void 0&&(w.addEventListener("dispose",Qt),ee=new Map,ot.programs=ee);let se=ee.get(qt);if(se!==void 0){if(ot.currentProgram===se&&ot.lightsStateVersion===Ut)return Ne(w,Wt),se}else Wt.uniforms=Tt.getUniforms(w),w.onBeforeCompile(Wt,_),se=Tt.acquireProgram(Wt,qt),ee.set(qt,se),ot.uniforms=Wt.uniforms;let Zt=ot.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Zt.clippingPlanes=Mt.uniform),Ne(w,Wt),ot.needsLights=de(w),ot.lightsStateVersion=Ut,ot.needsLights&&(Zt.ambientLightColor.value=j.state.ambient,Zt.lightProbe.value=j.state.probe,Zt.directionalLights.value=j.state.directional,Zt.directionalLightShadows.value=j.state.directionalShadow,Zt.spotLights.value=j.state.spot,Zt.spotLightShadows.value=j.state.spotShadow,Zt.rectAreaLights.value=j.state.rectArea,Zt.ltc_1.value=j.state.rectAreaLTC1,Zt.ltc_2.value=j.state.rectAreaLTC2,Zt.pointLights.value=j.state.point,Zt.pointLightShadows.value=j.state.pointShadow,Zt.hemisphereLights.value=j.state.hemi,Zt.directionalShadowMap.value=j.state.directionalShadowMap,Zt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Zt.spotShadowMap.value=j.state.spotShadowMap,Zt.spotLightMatrix.value=j.state.spotLightMatrix,Zt.spotLightMap.value=j.state.spotLightMap,Zt.pointShadowMap.value=j.state.pointShadowMap,Zt.pointShadowMatrix.value=j.state.pointShadowMatrix),ot.currentProgram=se,ot.uniformsList=null,se}function he(w){if(w.uniformsList===null){let K=w.currentProgram.getUniforms();w.uniformsList=Ks.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function Ne(w,K){let rt=Y.get(w);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function He(w,K,rt,ot,j){K.isScene!==!0&&(K=Z),C.resetTextureUnits();let Et=K.fog,Ut=ot.isMeshStandardMaterial?K.environment:null,Wt=V===null?_.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pr,qt=(ot.isMeshStandardMaterial?$:v).get(ot.envMap||Ut),ee=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,se=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Zt=!!rt.morphAttributes.position,_e=!!rt.morphAttributes.normal,Ce=!!rt.morphAttributes.color,oe=jn;ot.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(oe=_.toneMapping);let ln=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ye=ln!==void 0?ln.length:0,Jt=Y.get(ot),En=p.state.lights;if(xt===!0&&(It===!0||w!==M)){let Yt=w===M&&ot.id===S;Mt.setState(ot,w,Yt)}let ge=!1;ot.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==En.state.version||Jt.outputColorSpace!==Wt||j.isBatchedMesh&&Jt.batching===!1||!j.isBatchedMesh&&Jt.batching===!0||j.isBatchedMesh&&Jt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Jt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Jt.instancing===!1||!j.isInstancedMesh&&Jt.instancing===!0||j.isSkinnedMesh&&Jt.skinning===!1||!j.isSkinnedMesh&&Jt.skinning===!0||j.isInstancedMesh&&Jt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Jt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Jt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Jt.instancingMorph===!1&&j.morphTexture!==null||Jt.envMap!==qt||ot.fog===!0&&Jt.fog!==Et||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Mt.numPlanes||Jt.numIntersection!==Mt.numIntersection)||Jt.vertexAlphas!==ee||Jt.vertexTangents!==se||Jt.morphTargets!==Zt||Jt.morphNormals!==_e||Jt.morphColors!==Ce||Jt.toneMapping!==oe||Jt.morphTargetsCount!==ye)&&(ge=!0):(ge=!0,Jt.__version=ot.version);let Tn=Jt.currentProgram;ge===!0&&(Tn=kt(ot,K,j));let Yn=!1,gn=!1,Oi=!1,L=Tn.getUniforms(),yt=Jt.uniforms;if(X.useProgram(Tn.program)&&(Yn=!0,gn=!0,Oi=!0),ot.id!==S&&(S=ot.id,gn=!0),Yn||M!==w){X.buffers.depth.getReversed()?(vt.copy(w.projectionMatrix),kp(vt),Vp(vt),L.setValue(b,"projectionMatrix",vt)):L.setValue(b,"projectionMatrix",w.projectionMatrix),L.setValue(b,"viewMatrix",w.matrixWorldInverse);let Se=L.map.cameraPosition;Se!==void 0&&Se.setValue(b,U.setFromMatrixPosition(w.matrixWorld)),O.logarithmicDepthBuffer&&L.setValue(b,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&L.setValue(b,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,gn=!0,Oi=!0)}if(j.isSkinnedMesh){L.setOptional(b,j,"bindMatrix"),L.setOptional(b,j,"bindMatrixInverse");let Yt=j.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),L.setValue(b,"boneTexture",Yt.boneTexture,C))}j.isBatchedMesh&&(L.setOptional(b,j,"batchingTexture"),L.setValue(b,"batchingTexture",j._matricesTexture,C),L.setOptional(b,j,"batchingIdTexture"),L.setValue(b,"batchingIdTexture",j._indirectTexture,C),L.setOptional(b,j,"batchingColorTexture"),j._colorsTexture!==null&&L.setValue(b,"batchingColorTexture",j._colorsTexture,C));let zt=rt.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&$t.update(j,rt,Tn),(gn||Jt.receiveShadow!==j.receiveShadow)&&(Jt.receiveShadow=j.receiveShadow,L.setValue(b,"receiveShadow",j.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(yt.envMap.value=qt,yt.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(yt.envMapIntensity.value=K.environmentIntensity),gn&&(L.setValue(b,"toneMappingExposure",_.toneMappingExposure),Jt.needsLights&&be(yt,Oi),Et&&ot.fog===!0&&Ct.refreshFogUniforms(yt,Et),Ct.refreshMaterialUniforms(yt,ot,I,F,p.state.transmissionRenderTarget[w.id]),Ks.upload(b,he(Jt),yt,C)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Ks.upload(b,he(Jt),yt,C),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&L.setValue(b,"center",j.center),L.setValue(b,"modelViewMatrix",j.modelViewMatrix),L.setValue(b,"normalMatrix",j.normalMatrix),L.setValue(b,"modelMatrix",j.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Yt=ot.uniformsGroups;for(let Se=0,ze=Yt.length;Se<ze;Se++){let qe=Yt[Se];et.update(qe,Tn),et.bind(qe,Tn)}}return Tn}function be(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function de(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(w,K,rt){Y.get(w.texture).__webglTexture=K,Y.get(w.depthTexture).__webglTexture=rt;let ot=Y.get(w);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,K){let rt=Y.get(w);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(w,K=0,rt=0){V=w,A=K,R=rt;let ot=!0,j=null,Et=!1,Ut=!1;if(w){let qt=Y.get(w);if(qt.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(b.FRAMEBUFFER,null),ot=!1;else if(qt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(qt.__hasExternalTextures)C.rebindTextures(w,Y.get(w.texture).__webglTexture,Y.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Zt=w.depthTexture;if(qt.__boundDepthTexture!==Zt){if(Zt!==null&&Y.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let ee=w.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ut=!0);let se=Y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[K])?j=se[K][rt]:j=se[K],Et=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?j=Y.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?j=se[rt]:j=se,N.copy(w.viewport),tt.copy(w.scissor),W=w.scissorTest}else N.copy(gt).multiplyScalar(I).floor(),tt.copy(_t).multiplyScalar(I).floor(),W=wt;if(X.bindFramebuffer(b.FRAMEBUFFER,j)&&ot&&X.drawBuffers(w,j),X.viewport(N),X.scissor(tt),X.setScissorTest(W),Et){let qt=Y.get(w.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+K,qt.__webglTexture,rt)}else if(Ut){let qt=Y.get(w.texture),ee=K||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,qt.__webglTexture,rt||0,ee)}S=-1},this.readRenderTargetPixels=function(w,K,rt,ot,j,Et,Ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Wt=Wt[Ut]),Wt){X.bindFramebuffer(b.FRAMEBUFFER,Wt);try{let qt=w.texture,ee=qt.format,se=qt.type;if(!O.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-ot&&rt>=0&&rt<=w.height-j&&b.readPixels(K,rt,ot,j,jt.convert(ee),jt.convert(se),Et)}finally{let qt=V!==null?Y.get(V).__webglFramebuffer:null;X.bindFramebuffer(b.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,K,rt,ot,j,Et,Ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Wt=Wt[Ut]),Wt){let qt=w.texture,ee=qt.format,se=qt.type;if(!O.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=w.width-ot&&rt>=0&&rt<=w.height-j){X.bindFramebuffer(b.FRAMEBUFFER,Wt);let Zt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Zt),b.bufferData(b.PIXEL_PACK_BUFFER,Et.byteLength,b.STREAM_READ),b.readPixels(K,rt,ot,j,jt.convert(ee),jt.convert(se),0);let _e=V!==null?Y.get(V).__webglFramebuffer:null;X.bindFramebuffer(b.FRAMEBUFFER,_e);let Ce=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await zp(b,Ce,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Zt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,Et),b.deleteBuffer(Zt),b.deleteSync(Ce),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,K=null,rt=0){w.isTexture!==!0&&(Lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1]);let ot=Math.pow(2,-rt),j=Math.floor(w.image.width*ot),Et=Math.floor(w.image.height*ot),Ut=K!==null?K.x:0,Wt=K!==null?K.y:0;C.setTexture2D(w,0),b.copyTexSubImage2D(b.TEXTURE_2D,rt,0,0,Ut,Wt,j,Et),X.unbindTexture()},this.copyTextureToTexture=function(w,K,rt=null,ot=null,j=0){w.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,w=arguments[1],K=arguments[2],j=arguments[3]||0,rt=null);let Et,Ut,Wt,qt,ee,se,Zt,_e,Ce,oe=w.isCompressedTexture?w.mipmaps[j]:w.image;rt!==null?(Et=rt.max.x-rt.min.x,Ut=rt.max.y-rt.min.y,Wt=rt.isBox3?rt.max.z-rt.min.z:1,qt=rt.min.x,ee=rt.min.y,se=rt.isBox3?rt.min.z:0):(Et=oe.width,Ut=oe.height,Wt=oe.depth||1,qt=0,ee=0,se=0),ot!==null?(Zt=ot.x,_e=ot.y,Ce=ot.z):(Zt=0,_e=0,Ce=0);let ln=jt.convert(K.format),ye=jt.convert(K.type),Jt;K.isData3DTexture?(C.setTexture3D(K,0),Jt=b.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(C.setTexture2DArray(K,0),Jt=b.TEXTURE_2D_ARRAY):(C.setTexture2D(K,0),Jt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,K.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,K.unpackAlignment);let En=b.getParameter(b.UNPACK_ROW_LENGTH),ge=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Tn=b.getParameter(b.UNPACK_SKIP_PIXELS),Yn=b.getParameter(b.UNPACK_SKIP_ROWS),gn=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,oe.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,oe.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,qt),b.pixelStorei(b.UNPACK_SKIP_ROWS,ee),b.pixelStorei(b.UNPACK_SKIP_IMAGES,se);let Oi=w.isDataArrayTexture||w.isData3DTexture,L=K.isDataArrayTexture||K.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let yt=Y.get(w),zt=Y.get(K),Yt=Y.get(yt.__renderTarget),Se=Y.get(zt.__renderTarget);X.bindFramebuffer(b.READ_FRAMEBUFFER,Yt.__webglFramebuffer),X.bindFramebuffer(b.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ze=0;ze<Wt;ze++)Oi&&b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Y.get(w).__webglTexture,j,se+ze),w.isDepthTexture?(L&&b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Y.get(K).__webglTexture,j,Ce+ze),b.blitFramebuffer(qt,ee,Et,Ut,Zt,_e,Et,Ut,b.DEPTH_BUFFER_BIT,b.NEAREST)):L?b.copyTexSubImage3D(Jt,j,Zt,_e,Ce+ze,qt,ee,Et,Ut):b.copyTexSubImage2D(Jt,j,Zt,_e,Ce+ze,qt,ee,Et,Ut);X.bindFramebuffer(b.READ_FRAMEBUFFER,null),X.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else L?w.isDataTexture||w.isData3DTexture?b.texSubImage3D(Jt,j,Zt,_e,Ce,Et,Ut,Wt,ln,ye,oe.data):K.isCompressedArrayTexture?b.compressedTexSubImage3D(Jt,j,Zt,_e,Ce,Et,Ut,Wt,ln,oe.data):b.texSubImage3D(Jt,j,Zt,_e,Ce,Et,Ut,Wt,ln,ye,oe):w.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,j,Zt,_e,Et,Ut,ln,ye,oe.data):w.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,j,Zt,_e,oe.width,oe.height,ln,oe.data):b.texSubImage2D(b.TEXTURE_2D,j,Zt,_e,Et,Ut,ln,ye,oe);b.pixelStorei(b.UNPACK_ROW_LENGTH,En),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ge),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Tn),b.pixelStorei(b.UNPACK_SKIP_ROWS,Yn),b.pixelStorei(b.UNPACK_SKIP_IMAGES,gn),j===0&&K.generateMipmaps&&b.generateMipmap(Jt),X.unbindTexture()},this.copyTextureToTexture3D=function(w,K,rt=null,ot=null,j=0){return w.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ot=arguments[1]||null,w=arguments[2],K=arguments[3],j=arguments[4]||0),Lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,K,rt,ot,j)},this.initRenderTarget=function(w){Y.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),X.unbindTexture()},this.resetState=function(){A=0,R=0,V=null,X.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ar=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new z,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fs=class extends li{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hs,Cr=new z,Gs=new z,Ws=new z,Xs=new St,Rr=new St,Pf=new fe,No=new z,Pr=new z,Oo=new z,ku=new St,Sl=new St,Vu=new St,lr=class extends je{constructor(t=new fs){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oa(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new Wr(n,3,0,!1)),Hs.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Fo(No.set(-.5,-.5,0),Ws,o,Gs,s,r),Fo(Pr.set(.5,-.5,0),Ws,o,Gs,s,r),Fo(Oo.set(.5,.5,0),Ws,o,Gs,s,r),ku.set(0,0),Sl.set(1,0),Vu.set(1,1);let a=t.ray.intersectTriangle(No,Pr,Oo,!1,Cr);if(a===null&&(Fo(Pr.set(-.5,.5,0),Ws,o,Gs,s,r),Sl.set(0,1),a=t.ray.intersectTriangle(No,Oo,Pr,!1,Cr),a===null))return;let l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:Wi.getInterpolation(Cr,No,Pr,Oo,ku,Sl,Vu,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Fo(i,t,e,n,s,r){Xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Rr.x=r*Xs.x-s*Xs.y,Rr.y=s*Xs.x+r*Xs.y):Rr.copy(Xs),i.copy(t),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(Pf)}var Hu=new z,Gu=new we,Wu=new we,N1=new z,Xu=new fe,Bo=new z,wl=new Yi,qu=new fe,El=new ai,Xr=class extends Rt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gh,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Bo),this.boundingBox.expandByPoint(Bo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Bo),this.boundingSphere.expandByPoint(Bo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(s),t.ray.intersectsSphere(wl)!==!1&&(qu.copy(s).invert(),El.copy(t.ray).applyMatrix4(qu),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,El)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new we,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Gu.fromBufferAttribute(s.attributes.skinIndex,t),Wu.fromBufferAttribute(s.attributes.skinWeight,t),Hu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Wu.getComponent(r);if(o!==0){let a=Gu.getComponent(r);Xu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(N1.copy(Hu).applyMatrix4(Xu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},qr=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dc=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Nn,h=Nn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yu=new fe,O1=new fe,aa=class i{constructor(t=[],e=[]){this.uuid=Qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new fe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:O1;Yu.multiplyMatrices(a,e[r]),Yu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Dc(e,t,t,Hn,oi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new qr),this.bones.push(o),this.boneInverses.push(new fe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Yr=class extends li{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zu=new fe,Uc=new ai,zo=new Yi,ko=new z,la=class extends je{constructor(t=new Te,e=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;Zu.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(Zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,y=d;g<y;g++){let m=c.getX(g);ko.fromBufferAttribute(f,m),$u(ko,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,y=d;g<y;g++)ko.fromBufferAttribute(f,g),$u(ko,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $u(i,t,e,n,s,r,o){let a=Uc.distanceSqToPoint(i);if(a<e){let l=new z;Uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cn=class extends vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],o=[],a=new z,l=new fe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nc=class extends Zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Vo=new z,Tl=new hh,Al=new hh,Cl=new hh,Zi=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vo.subVectors(s[0],s[1]).add(s[0]),c=Vo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Tl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,m),Al.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,m),Cl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Al.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Cl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Tl.calc(l),Al.calc(l),Cl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ju(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function F1(i,t){let e=1-i;return e*e*t}function B1(i,t){return 2*(1-i)*i*t}function z1(i,t){return i*i*t}function Fr(i,t,e,n){return F1(i,t)+B1(i,e)+z1(i,n)}function k1(i,t){let e=1-i;return e*e*e*t}function V1(i,t){let e=1-i;return 3*e*e*i*t}function H1(i,t){return 3*(1-i)*i*i*t}function G1(i,t){return i*i*i*t}function Br(i,t,e,n,s){return k1(i,t)+V1(i,e)+H1(i,n)+G1(i,s)}var ca=class extends Wn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends Wn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Wn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends Wn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Wn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Wn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y),Fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ju(a,l.x,c.x,h.x,f.x),Ju(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Zi,CubicBezierCurve:ca,CubicBezierCurve3:Oc,EllipseCurve:Zr,LineCurve:ha,LineCurve3:Fc,QuadraticBezierCurve:ua,QuadraticBezierCurve3:fa,SplineCurve:da}),Bc=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pa[s.type]().fromJSON(s))}return this}},cr=class extends Bc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ca(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Zr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ma=class i extends Te{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new z,u=new St,d=new z,g=new z,y=new z,m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let T=0;T<=e;T++){let x=n+T*h*s,_=Math.sin(x),D=Math.cos(x);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*_,f.y=t[A].y,f.z=t[A].x*D,o.push(f.x,f.y,f.z),u.x=T/e,u.y=A/(t.length-1),a.push(u.x,u.y);let R=l[3*A+0]*_,V=l[3*A+1],S=l[3*A+0]*D;c.push(R,V,S)}}for(let T=0;T<e;T++)for(let x=0;x<t.length-1;x++){let _=x+T*t.length,D=_,A=_+t.length,R=_+t.length+1,V=_+1;r.push(D,A,V),r.push(R,V,A)}this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hr=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var hi=class extends cr{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}},W1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=If(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=$1(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return $r(r,o,e,a,l,d,0),o}};function If(i,t,e,n,s){let r,o;if(s===oy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ku(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ku(r,i[r],i[r+1],o);return o&&Ta(o,o.next)&&(Kr(o),o=o.next),o}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ta(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ty(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?q1(i,n,s,r):X1(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Kr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Y1(ds(i),t,e),$r(i,t,e,n,s,r,2)):o===2&&Z1(i,t,e,n,s,r):$r(ds(i),t,e,n,s,r,1);break}}}function X1(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Ys(s,a,r,l,o,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function q1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,y=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=zc(d,g,t,e,n),T=zc(y,m,t,e,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=T;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ys(a,h,l,f,c,u,x.x,x.y)&&Ge(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ys(a,h,l,f,c,u,_.x,_.y)&&Ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ys(a,h,l,f,c,u,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ys(a,h,l,f,c,u,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Y1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ta(s,r)&&Lf(s,n,n.next,r)&&Jr(s,r)&&Jr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Kr(n),Kr(n.next),n=i=r),n=n.next}while(n!==i);return ds(n)}function Z1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&iy(o,a)){let l=Df(o,a);o=ds(o,o.next),l=ds(l,l.next),$r(o,t,e,n,s,r,0),$r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $1(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=If(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ny(c));for(s.sort(J1),r=0;r<s.length;r++)e=K1(s[r],e);return e}function J1(i,t){return i.x-t.x}function K1(i,t){let e=j1(i,t);if(!e)return t;let n=Df(e,i);return ds(n,n.next),ds(e,e.next)}function j1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ys(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Jr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Q1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Q1(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function ty(i,t,e,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ey(s)}function ey(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ny(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ys(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function iy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sy(i,t)&&(Jr(i,t)&&Jr(t,i)&&ry(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Ta(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ta(i,t){return i.x===t.x&&i.y===t.y}function Lf(i,t,e,n){let s=Go(Ge(i,t,e)),r=Go(Ge(i,t,n)),o=Go(Ge(e,n,i)),a=Go(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Ho(i,e,t)||r===0&&Ho(i,n,t)||o===0&&Ho(e,i,n)||a===0&&Ho(e,t,n))}function Ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Go(i){return i>0?1:i<0?-1:0}function sy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function ry(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Df(i,t){let e=new kc(i.i,i.x,i.y),n=new kc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ku(i,t,e,n){let s=new kc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function oy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ju(t),Qu(n,t);let o=t.length;e.forEach(ju);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Qu(n,e[l]);let a=W1.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ti=class i extends Te{constructor(t=new hi([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:ay,x,_=!1,D,A,R,V;p&&(x=p.getSpacedPoints(h),_=!0,u=!1,D=p.computeFrenetFrames(h,!1),A=new z,R=new z,V=new z),u||(m=0,d=0,g=0,y=0);let S=a.extractPoints(c),M=S.shape,N=S.holes;if(!zr.isClockWise(M)){M=M.reverse();for(let k=0,G=N.length;k<G;k++){let b=N[k];zr.isClockWise(b)&&(N[k]=b.reverse())}}let W=zr.triangulateShape(M,N),H=M;for(let k=0,G=N.length;k<G;k++){let b=N[k];M=M.concat(b)}function E(k,G,b){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(G,b)}let B=M.length,F=W.length;function I(k,G,b){let Q,q,O,X=k.x-G.x,dt=k.y-G.y,Y=b.x-k.x,C=b.y-k.y,v=X*X+dt*dt,$=X*C-dt*Y;if(Math.abs($)>Number.EPSILON){let ht=Math.sqrt(v),it=Math.sqrt(Y*Y+C*C),nt=G.x-dt/ht,Tt=G.y+X/ht,Ct=b.x-C/it,Dt=b.y+Y/it,At=((Ct-nt)*C-(Dt-Tt)*Y)/(X*C-dt*Y);Q=nt+X*At-k.x,q=Tt+dt*At-k.y;let Mt=Q*Q+q*q;if(Mt<=2)return new St(Q,q);O=Math.sqrt(Mt/2)}else{let ht=!1;X>Number.EPSILON?Y>Number.EPSILON&&(ht=!0):X<-Number.EPSILON?Y<-Number.EPSILON&&(ht=!0):Math.sign(dt)===Math.sign(C)&&(ht=!0),ht?(Q=-dt,q=X,O=Math.sqrt(v)):(Q=X,q=dt,O=Math.sqrt(v/2))}return new St(Q/O,q/O)}let lt=[];for(let k=0,G=H.length,b=G-1,Q=k+1;k<G;k++,b++,Q++)b===G&&(b=0),Q===G&&(Q=0),lt[k]=I(H[k],H[b],H[Q]);let ut=[],gt,_t=lt.concat();for(let k=0,G=N.length;k<G;k++){let b=N[k];gt=[];for(let Q=0,q=b.length,O=q-1,X=Q+1;Q<q;Q++,O++,X++)O===q&&(O=0),X===q&&(X=0),gt[Q]=I(b[Q],b[O],b[X]);ut.push(gt),_t=_t.concat(gt)}for(let k=0;k<m;k++){let G=k/m,b=d*Math.cos(G*Math.PI/2),Q=g*Math.sin(G*Math.PI/2)+y;for(let q=0,O=H.length;q<O;q++){let X=E(H[q],lt[q],Q);vt(X.x,X.y,-b)}for(let q=0,O=N.length;q<O;q++){let X=N[q];gt=ut[q];for(let dt=0,Y=X.length;dt<Y;dt++){let C=E(X[dt],gt[dt],Q);vt(C.x,C.y,-b)}}}let wt=g+y;for(let k=0;k<B;k++){let G=u?E(M[k],_t[k],wt):M[k];_?(R.copy(D.normals[0]).multiplyScalar(G.x),A.copy(D.binormals[0]).multiplyScalar(G.y),V.copy(x[0]).add(R).add(A),vt(V.x,V.y,V.z)):vt(G.x,G.y,0)}for(let k=1;k<=h;k++)for(let G=0;G<B;G++){let b=u?E(M[G],_t[G],wt):M[G];_?(R.copy(D.normals[k]).multiplyScalar(b.x),A.copy(D.binormals[k]).multiplyScalar(b.y),V.copy(x[k]).add(R).add(A),vt(V.x,V.y,V.z)):vt(b.x,b.y,f/h*k)}for(let k=m-1;k>=0;k--){let G=k/m,b=d*Math.cos(G*Math.PI/2),Q=g*Math.sin(G*Math.PI/2)+y;for(let q=0,O=H.length;q<O;q++){let X=E(H[q],lt[q],Q);vt(X.x,X.y,f+b)}for(let q=0,O=N.length;q<O;q++){let X=N[q];gt=ut[q];for(let dt=0,Y=X.length;dt<Y;dt++){let C=E(X[dt],gt[dt],Q);_?vt(C.x,C.y+x[h-1].y,x[h-1].x+b):vt(C.x,C.y,f+b)}}}st(),xt();function st(){let k=s.length/3;if(u){let G=0,b=B*G;for(let Q=0;Q<F;Q++){let q=W[Q];Nt(q[2]+b,q[1]+b,q[0]+b)}G=h+m*2,b=B*G;for(let Q=0;Q<F;Q++){let q=W[Q];Nt(q[0]+b,q[1]+b,q[2]+b)}}else{for(let G=0;G<F;G++){let b=W[G];Nt(b[2],b[1],b[0])}for(let G=0;G<F;G++){let b=W[G];Nt(b[0]+B*h,b[1]+B*h,b[2]+B*h)}}n.addGroup(k,s.length/3-k,0)}function xt(){let k=s.length/3,G=0;It(H,G),G+=H.length;for(let b=0,Q=N.length;b<Q;b++){let q=N[b];It(q,G),G+=q.length}n.addGroup(k,s.length/3-k,1)}function It(k,G){let b=k.length;for(;--b>=0;){let Q=b,q=b-1;q<0&&(q=k.length-1);for(let O=0,X=h+m*2;O<X;O++){let dt=B*O,Y=B*(O+1),C=G+Q+dt,v=G+q+dt,$=G+q+Y,ht=G+Q+Y;U(C,v,$,ht)}}}function vt(k,G,b){l.push(k),l.push(G),l.push(b)}function Nt(k,G,b){J(k),J(G),J(b);let Q=s.length/3,q=T.generateTopUV(n,s,Q-3,Q-2,Q-1);Z(q[0]),Z(q[1]),Z(q[2])}function U(k,G,b,Q){J(k),J(G),J(Q),J(G),J(b),J(Q);let q=s.length/3,O=T.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);Z(O[0]),Z(O[1]),Z(O[3]),Z(O[1]),Z(O[2]),Z(O[3])}function J(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function Z(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ly(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pa[s.type]().fromJSON(s)),new i(n,t.options)}},ay={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-f),new St(u,1-g),new St(y,1-p)]:[new St(a,1-l),new St(h,1-f),new St(d,1-g),new St(m,1-p)]}};function ly(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ai=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,u=new z,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let T=[],x=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){let A=D/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(A+_,1-x),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){let x=h[p][T+1],_=h[p][T],D=h[p+1][T],A=h[p+1][T+1];(p!==0||o>0)&&d.push(x,_,A),(p!==n-1||l<Math.PI)&&d.push(_,D,A)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qe=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,f=new z,u=new z;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,T=(s+1)*d+g;o.push(y,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ps=class i extends Te{constructor(t=new fa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new St,h=new z,f=[],u=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(d,2));function y(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),T(),p()}function m(x){h=t.getPointAt(x/e,h);let _=o.normals[x],D=o.binormals[x];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,V=Math.sin(R),S=-Math.cos(R);l.x=S*_.x+V*D.x,l.y=S*_.y+V*D.y,l.z=S*_.z+V*D.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){let D=(s+1)*(x-1)+(_-1),A=(s+1)*x+(_-1),R=(s+1)*x+_,V=(s+1)*(x-1)+_;g.push(D,A,V),g.push(A,R,V)}}function T(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)c.x=x/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var jr=class extends li{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ie(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var On=class extends li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xf,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ms=class extends On{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Wo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ur=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends ur{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,a=2*e-n;break;case qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,l=2*n-e;break;case qh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,T=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,x=(-1-d)*m+(1.5+d)*y+.5*g,_=d*m-d*y;for(let D=0;D!==a;++D)r[D]=p*o[h+D]+T*o[c+D]+x*o[l+D]+_*o[f+D];return r}},Hc=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Gc=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(e,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=mc;var gs=class extends ti{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Jo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends ti{};Wc.prototype.ValueTypeName="color";var Xc=class extends ti{};Xc.prototype.ValueTypeName="number";var qc=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends ti{InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ti{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Jo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends ti{};Yc.prototype.ValueTypeName="vector";var tf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Zc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},hy=new Zc,Qr=class{constructor(t){this.manager=t!==void 0?t:hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $c=class extends Qr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=tf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Vr("img");function l(){h(),tf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var _a=class extends Qr{constructor(t){super(t)}load(t,e,n,s){let r=new vn,o=new $c(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},fr=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ya=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rl=new fe,ef=new z,nf=new z,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jc=class extends to{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ir*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},xa=class extends fr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},sf=new fe,Ir=new z,Pl=new z,Kc=class extends to{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ir),Pl.copy(n.position),Pl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pl),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf)}},ys=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},jc=class extends to{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uh="\\[\\]\\.:\\/",uy=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",fy="[^"+uh.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",fh),py=/(WCOD+)?/.source.replace("WCOD",fy),my=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),_y=new RegExp("^"+dy+py+my+gy+"$"),yy=["material","materials","bones","map"],Qc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uy,"")}static parseTrackName(t){let e=_y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Qc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);var rf=new fe,dr=class{constructor(t,e,n=0,s=1/0){this.ray=new ai(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(t,e=!0,n=[]){return th(t,this,n,e),n.sort(of),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)th(t[s],this,n,e);return n.sort(of),n}};function of(i,t){return i.distance-t.distance}function th(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)th(r[o],t,e,!0)}}var eo=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ma=class extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Uf={type:"change"},ph={type:"start"},Of={type:"end"},Aa=new ai,Nf=new xn,xy=Math.cos(70*Mf.DEG2RAD),rn=new z,Rn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dh=1e-6,Ca=class extends Ma{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new pn,this._lastTargetPosition=new z,this._quat=new pn().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new eo,this._sphericalDelta=new eo,this._scale=1,this._panOffset=new z,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new z,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=My.bind(this),this._onPointerDown=vy.bind(this),this._onPointerUp=by.bind(this),this._onContextMenu=Ry.bind(this),this._onMouseWheel=Ey.bind(this),this._onKeyDown=Ty.bind(this),this._onTouchStart=Ay.bind(this),this._onTouchMove=Cy.bind(this),this._onMouseDown=Sy.bind(this),this._onMouseMove=wy.bind(this),this._interceptControlDown=Py.bind(this),this._interceptControlUp=Iy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Uf),this.update(),this.state=Pe.NONE}update(t=null){let e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=rn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Aa.origin.copy(this.object.position),Aa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Aa.direction))<xy?this.object.lookAt(this.target):(Nf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Aa.intersectPlane(Nf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dh||this._lastTargetPosition.distanceToSquared(this.target)>dh?(this.dispatchEvent(Uf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Rn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function vy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function My(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function by(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Of),this.state=Pe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(ph)}function wy(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ey(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(ph),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Of))}function Ty(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Ay(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(ph)}function Cy(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function Ry(i){this.enabled!==!1&&i.preventDefault()}function Py(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ra=class extends ar{constructor(){super();let t=new Ei;t.deleteAttribute("uv");let e=new On({side:Ye}),n=new On,s=new ys(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Rt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Rt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Rt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Rt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Rt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Rt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new Rt(t,gr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Rt(t,gr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Rt(t,gr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new Rt(t,gr(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new Rt(t,gr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Rt(t,gr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function gr(i){let t=new Ve;return t.color.setScalar(i),t}function Ff(i){let t=new ra({canvas:i,antialias:!0,alpha:!0});t.shadowMap.enabled=!0,t.shadowMap.type=ba,t.toneMapping=jn;let e=new ar,n=new tn(24,1,.8,60),s=()=>{let c=new or(t);e.environment?.dispose(),e.environment=c.fromScene(new Ra,.04).texture,c.dispose()};s(),e.environmentIntensity=.3;let r=new va(16775924,.8);r.position.set(-1.9,6.2,3.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-2.2,near:1,far:14}),r.shadow.radius=9,r.shadow.bias=-4e-4,r.shadow.normalBias=.02,r.target.position.set(0,1.1,0);let o=new Rt(new hr(6,48),new jr({color:8016432,opacity:.15}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0;let a=new Rt(new hr(16,48),new jr({color:5912600,opacity:.24}));a.rotation.x=-Math.PI/2,a.position.y=-.162,a.receiveShadow=!0,a.visible=!1,e.add(a);let l=new ya(16777215,15527640,1.84);return e.add(r,r.target,l,o,Ly()),{r:t,s:e,c:n,k:r,f:o,env:s,big(){o.visible=!1,e.children.at(-1).visible=!1,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.position.set(1.6,7.5,6),r.target.position.set(0,.6,0),r.shadow.radius=5,r.intensity=1,l.intensity=1.5,l.color.set(16776178),l.groundColor.set(15785144),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0},mood(c,h,f){this.big();let u=r.shadow.camera;if(t.toneMapping=c?eh:jn,t.toneMappingExposure=c?1.02:1,c){let d=h<0,g=h>0&&h<1,y=(m,p,T,x)=>d?x:g?p:h?T:m;Object.assign(u,{left:-6.4,right:6.4,top:6.4,bottom:-6.4,near:1,far:26}),u.updateProjectionMatrix(),r.position.set(...y([8.4,7.6,3.3],[9.8,5.4,2.4],[6.2,8.2,6.6],[6.4,7.4,7.6])),r.target.position.set(0,.4,0),r.color.set(y(16773334,16754792,9348840,16769988)),r.intensity=y(3.1,2.7,.3,1.75),r.shadow.radius=4,l.color.set(y(15331327,15123407,9410500,14673658)),l.groundColor.set(y(13806460,11959640,7033160,14464140)),l.intensity=y(.86,.74,f?1.12:.8,1.3),e.environmentIntensity=y(.34,.22,.16,.36)}else r.color.set(h?12174578:16775924),r.intensity=h?.22:1,l.intensity=h?.62:1.5,h&&(l.color.set(11187430),l.groundColor.set(9072496)),e.environmentIntensity=h?.12:.3;r.shadow.map?.dispose(),r.shadow.map=null,a.visible=!1,a.material.opacity=h===1||h===!0?.1:.24}}}function Ly(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(110,70,40,.42)"),e.addColorStop(.5,"rgba(110,70,40,.2)"),e.addColorStop(1,"rgba(110,70,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Rt(new hr(.62,40),new Ve({map:new Cn(i),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.004,n.scale.y=.62,n}var{hypot:gh,min:Ia,max:Pa,abs:_h,exp:Dy}=Math,kf={head:{y:1.8,rx:.795,up:.75,dn:.675,rz:.7},torso:{y:.65,rx:.47,up:.64,dn:.4,rz:.355},arm:{a:[.29,1.075,0],b:[.628,.757,.03],ra:.155,rb:.128},leg:{a:[.25,.44,0],b:[.262,.178,.025],ra:.195,rb:.172}},Bf=(i,t,e,n,s,r)=>{let o=gh(i/n,t/s,e/r),a=gh(i/n/n,t/s/s,e/r/r);return a<1e-6?-Ia(n,s,r):o*(o-1)/a},zf=(i,t,e,{a:n,b:s,ra:r,rb:o})=>{let a=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],h=i-n[0],f=t-n[1],u=e-n[2],d=Pa(0,Ia(1,(h*a+f*l+u*c)/(a*a+l*l+c*c)));return gh(h-a*d,f-l*d,u-c*d)-(r+(o-r)*d)},mh=(i,t,e)=>{let n=Pa(e-_h(i-t),0)/e;return Ia(i,t)-n*n*e*.25};function Vf(i,t,e,n){let s=i.head,r=i.torso,o=_h(t);return[Bf(t,e-s.y,n,s.rx,e>s.y?s.up:s.dn,s.rz),Bf(t,e-r.y,n,r.rx,e>r.y?r.up:r.dn,r.rz),zf(o,e,n,i.arm),zf(o,e,n,i.leg)]}function Ci(i,t,e,n){let[s,r,o,a]=Vf(i,t,e,n);return mh(mh(mh(r,a,.09),o,.12),s,.085)}function io(i,t,e,n,s){return s.set(Ci(i,t+.0015,e,n)-Ci(i,t-.0015,e,n),Ci(i,t,e+.0015,n)-Ci(i,t,e-.0015,n),Ci(i,t,e,n+.0015)-Ci(i,t,e,n-.0015)),s.normalize()}function Hf(i,t,e){let n=1.2;for(let s=0;s<60;s++){let r=Ci(i,t,e,n);if(n-=r*.8,_h(r)<1e-5)break}return n}var yh=[["root",null,[0,0,0]],["hip","root",[0,.46,0]],["chest","hip",[0,.8,0]],["head","chest",[0,1.24,0]],["armL","chest",[.33,1.07,0]],["armR","chest",[-.33,1.07,0]],["legL","hip",[.245,.42,0]],["legR","hip",[-.245,.42,0]]];function Gf(i,t=.03){let e=[-.95,-.06,-.8],n=[Math.ceil(1.9/t),Math.ceil(2.68/t),Math.ceil(1.6/t)],s=n[0]+1,r=n[1]+1,o=new Float32Array(s*r*(n[2]+1)),a=(_,D,A)=>_+s*(D+r*A);for(let _=0;_<=n[2];_++)for(let D=0;D<r;D++)for(let A=0;A<s;A++)o[a(A,D,_)]=Ci(i,e[0]+A*t,e[1]+D*t,e[2]+_*t);let l=new Int32Array(o.length).fill(-1),c=[],h=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let _=0;_<n[2];_++)for(let D=0;D<n[1];D++)for(let A=0;A<n[0];A++){let R=[];for(let tt=0;tt<8;tt++)R.push(o[a(A+(tt&1),D+(tt>>1&1),_+(tt>>2))]);let V=0,S=0,M=0,N=0;for(let[tt,W]of h)if(R[tt]<0!=R[W]<0){let H=R[tt]/(R[tt]-R[W]);S+=(tt&1)+((W&1)-(tt&1))*H,M+=(tt>>1&1)+((W>>1&1)-(tt>>1&1))*H,N+=(tt>>2)+((W>>2)-(tt>>2))*H,V++}V&&(l[a(A,D,_)]=c.length/3,c.push(e[0]+(A+S/V)*t,e[1]+(D+M/V)*t,e[2]+(_+N/V)*t))}let f=[],u=(_,D,A,R,V)=>V?f.push(_,A,D,D,A,R):f.push(_,D,A,D,R,A);for(let _=1;_<n[2];_++)for(let D=1;D<n[1];D++)for(let A=1;A<n[0];A++){let R=o[a(A,D,_)]<0;R!==o[a(A+1,D,_)]<0&&u(l[a(A,D-1,_-1)],l[a(A,D,_-1)],l[a(A,D-1,_)],l[a(A,D,_)],!R),R!==o[a(A,D+1,_)]<0&&u(l[a(A-1,D,_-1)],l[a(A,D,_-1)],l[a(A-1,D,_)],l[a(A,D,_)],R),R!==o[a(A,D,_+1)]<0&&u(l[a(A-1,D-1,_)],l[a(A,D-1,_)],l[a(A-1,D,_)],l[a(A,D,_)],!R)}let d=c.length/3,g=new Float32Array(d*3),y=new Uint16Array(d*4),m=new Float32Array(d*4),p=new z,T=new Float64Array(8);for(let _=0;_<d;_++){let D=c[_*3],A=c[_*3+1],R=c[_*3+2];for(let I=0;I<4;I++){let lt=Ci(i,D,A,R);io(i,D,A,R,p),D-=p.x*lt,A-=p.y*lt,R-=p.z*lt}c[_*3]=D,c[_*3+1]=A,c[_*3+2]=R,io(i,D,A,R,p),g.set([p.x,p.y,p.z],_*3);let[V,S,M,N]=Vf(i,D,A,R),tt=I=>Dy(-Pa(I,0)/.045),W=Pa(0,Ia(1,(A-.42)/.45)),H=tt(S),E=D>0;T.fill(0),T[3]=tt(V),T[1]=H*(1-W),T[2]=H*W,T[E?4:5]=tt(M),T[E?6:7]=tt(N);let B=[...T.keys()].sort((I,lt)=>T[lt]-T[I]).slice(0,4),F=B.reduce((I,lt)=>I+T[lt],0);B.forEach((I,lt)=>{y[_*4+lt]=I,m[_*4+lt]=T[I]/F})}let x=new Te;return x.setAttribute("position",new Be(new Float32Array(c),3)),x.setAttribute("normal",new Be(g,3)),x.setAttribute("skinIndex",new sr(y,4)),x.setAttribute("skinWeight",new Be(m,4)),x.setIndex(f),x}var Uy=(i,t)=>[(i-83)/100,(279-t)/100],Ny=3350543;function Wf(i={}){let t=kf,e=new Pt,n=Gf(t,i.cell),s={},r=yh.map(([H,E,B])=>{let F=new qr;F.name=H;let I=E?yh.find(lt=>lt[0]===E)[2]:[0,0,0];return F.position.set(B[0]-I[0],B[1]-I[1],B[2]-I[2]),s[H]=F,E&&s[E].add(F),F}),o=(H,E)=>new z(H,E,Hf(t,H,E)),a=H=>`vec3(${H.toArray().map(E=>E.toFixed(4))})`,l=[-1,1].map(H=>o(.47*H,1.56)),c=[];for(let H of[-1,1])for(let[E,B]of[[.541,.024],[.481,.012],[.426,.023]])c.push([o(E*H,1.572),B]);let h=new ms({color:12705686,roughness:.52,clearcoat:.22,clearcoatRoughness:.36});h.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;
float ck(vec3 c){return 1.-smoothstep(.05,.205,length((vB-c)*vec3(.86,1.08,.86)));}
float dt(vec3 c,float r){return 1.-smoothstep(r-.004,r+.004,length(vB-c));}`).replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new ie(10474071).toArray().map(E=>E.toFixed(4))}),(1.-smoothstep(.0,.17,length(vB-vec3(0.,2.545,0.))))*.75);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new ie(15962789).toArray().map(E=>E.toFixed(4))}),.95*max(${l.map(E=>`ck(${a(E)})`).join()}));
      float w=0.;${c.map(([E,B])=>`w=max(w,dt(${a(E)},${B}));`).join("")}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.95),w);`)};let f=new Xr(n,h),u=new aa(r);f.add(s.root),f.bind(u),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,e.add(f),e.updateMatrixWorld(!0);let d=s.head,g=new z(0,1.24,0),y=H=>(H.position.sub(g),d.add(H),H),m=[];if(i.line){let H=new Ve({color:4927259,side:Ye});H.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.0115;")};let E=new Xr(n,H);E.bind(u,f.bindMatrix),E.frustumCulled=!1,e.add(E),m.push(E)}let p=new ms({color:Ny,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),T=new pn,x=new z,_=new z(0,0,1),D=[-1,1].map(H=>{let E=o(.328*H,1.724),B=new Rt(new Ai(1,28,20),p);return io(t,E.x,E.y,E.z,x),B.quaternion.copy(T.setFromUnitVectors(_,x)),B.position.copy(E).addScaledVector(x,-.006),B.scale.set(.051,.098,.026),y(B)}),A=[];for(let H=0;H<=40;H++){let E=H/20,B=E<1?0:1,F=(E-B)*Math.PI,I=(B?6.3:-6.3)-Math.cos(F)*6.3*1,lt=115.2+Math.sin(F)*5,[ut,gt]=Uy(83+I,lt),_t=o(ut,gt);io(t,_t.x,_t.y,_t.z,x),A.push(_t.addScaledVector(x,.002))}let R=new Zi(A,!1,"centripetal"),V=y(new Rt(new ps(R,90,.0125,10),p));for(let H of[A[0],A.at(-1)]){let E=new Rt(new Ai(.0125,12,10),p);E.position.copy(H),V.add(E)}let S=new Ve({color:4927259,side:Ye});S.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.009;")};let M=new ms({color:16777215,vertexColors:!0,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:Ee}),N=new Pt;N.position.set(0,2.53,0);let tt=new Rt(new ps(new Zi([new z(0,-.02,0),new z(.004,.05,.004),new z(0,.115,0)]),16,.0135,10),new ms({color:8830793,roughness:.5}));tt.castShadow=!0,N.add(tt);let W=[-1,1].map(H=>{let E=new Rt(Oy(),M);if(E.position.set(0,.105,0),H<0&&(E.rotation.y=Math.PI),E.quaternion.premultiply(new pn().setFromAxisAngle(new z(.87*H,.49,0),H*.95)),E.castShadow=!0,N.add(E),i.line){let B=new Rt(E.geometry,S);E.add(B),m.push(B)}return E});return y(N),{g:e,B:s,body:f,eyes:D,mouth:V,sprout:N,leaves:W,skin:h,ink:p,leafM:M,line:m,tris:n.index.count/3}}function Oy(){let e=[],n=[],s=[],r=new ie(9949010),o=new ie(6925621),a=new ie;for(let f of[1,-1])for(let u=0;u<=26;u++)for(let d=0;d<=14;d++){let g=u/26,y=d/14*2-1,m=.08*Math.pow(Math.sin(Math.PI*Math.pow(g,.86)),.8)*(1-.25*g),p=Math.sqrt(Math.max(0,1-y*y)),T=.013*p*Math.min(1,Math.sin(Math.PI*Math.min(.98,g+.02))*2),x=.192*g,_=.108*Math.pow(g,.75)+.035*y*y*Math.sin(Math.PI*g),D=m*y;e.push(x-f*T*.5,_+f*T,D),a.copy(o).lerp(r,Math.min(1,Math.abs(y)*3.2+Math.max(0,g-.72)*4)),n.push(a.r,a.g,a.b)}let l=15,c=27*l;for(let f=0;f<2;f++)for(let u=0;u<26;u++)for(let d=0;d<14;d++){let g=f*c+u*l+d;f?s.push(g,g+l,g+1,g+1,g+l,g+l+1):s.push(g,g+1,g+l,g+1,g+l+1,g+l)}let h=new Te;return h.setAttribute("position",new Be(new Float32Array(e),3)),h.setAttribute("color",new Be(new Float32Array(n),3)),h.setIndex(s),h.computeVertexNormals(),h}var Xf=41,We=()=>(Xf=Xf*16807%2147483647)/2147483647,Ms=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Mn=(i,t=!0)=>{let e=new Cn(i);return t&&(e.colorSpace=Je),e.wrapS=e.wrapT=hs,e.anisotropy=8,e},ui=(i,t)=>{let e=Float32Array.from({length:i*t},We),n=s=>s*s*(3-2*s);return(s,r)=>{let o=s*i,a=r*t,l=Math.floor(o),c=Math.floor(a),h=n(o-l),f=n(a-c),u=l%i,d=c%t,g=(u+1)%i,y=(d+1)%t;return(e[d*i+u]*(1-h)+e[d*i+g]*h)*(1-f)+(e[y*i+u]*(1-h)+e[y*i+g]*h)*f}},so=(i,t,e)=>Ms(i,t,n=>{let s=n.createImageData(i,t),r=s.data;for(let o=0,a=0;o<t;o++)for(let l=0;l<i;l++,a+=4){let c=e(l/i,o/t,l,o);r[a]=c[0],r[a+1]=c[1],r[a+2]=c[2],r[a+3]=255}n.putImageData(s,0,0)}),Jf=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],xh,qf,Yf,vh=()=>{if(xh)return xh;let i=ui(3,5),t=ui(6,60),e=ui(20,128),n=[222,176,122],s=[158,104,58];return xh=so(512,256,(r,o)=>{let a=.5+.5*Math.sin(6.28318*(7*o+1.7*i(r,o))),l=.42*Math.pow(a,2.2)+.34*t(r,o)+.3*e(r,o)-.1;return Jf(n,s,Math.max(0,Math.min(1,l)))})},Mh=()=>qf??(qf=(()=>{let i=ui(9,9);return Mn(so(256,256,(t,e,n,s)=>{let r=n>>2,o=s>>2,a=r+o&1,l=Math.sin(a?(n%4+.5)/4*Math.PI:(s%4+.5)/4*Math.PI),c=210+34*l+8*i(t,e)-4;return[c,c,c]}))})()),Zf=()=>Yf??(Yf=(()=>{let i=ui(7,7),t=ui(40,40),e=ui(128,128);return Mn(so(256,256,(n,s)=>{let r=228+12*i(n,s)+8*t(n,s)+7*e(n,s);return[r,r,r]}))})()),$f,Sh=()=>$f??($f=(()=>{let i=ui(4,4),t=ui(24,24),e=ui(110,110);return so(256,256,(n,s)=>Jf([240,186,112],[204,134,62],Math.max(0,Math.min(1,.55*i(n,s)+.25*t(n,s)+.3*e(n,s)-.08))))})()),bh={},Ri=(i,t)=>bh[i]??(bh[i]=t()),$i=(i,t)=>{let e=new On(i);return e.userData.uv=t,e},Me={wood:()=>Ri("wood",()=>{let i=Mn(vh());return $i({map:i,bumpMap:i,bumpScale:.7,roughness:.55},[1.3,.55])}),dark:()=>Ri("dark",()=>{let i=Mn(vh());return $i({map:i,bumpMap:i,bumpScale:.7,roughness:.65,color:9662810},[1.3,.55])}),cloth:i=>Ri("cloth"+i,()=>$i({map:Mh(),bumpMap:Mh(),bumpScale:.8,roughness:.96,color:i},[.42,.42])),plaid:()=>Ri("plaid",()=>$i({map:Mn(Ms(128,128,(i,t,e)=>{i.fillStyle="#efe5cd",i.fillRect(0,0,t,e),i.fillStyle="#7f9159",i.globalAlpha=.5;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)})),bumpMap:Mh(),bumpScale:.7,roughness:.96},[.3,.3])),wall:()=>Ri("wall",()=>$i({map:Zf(),bumpMap:Zf(),bumpScale:.8,roughness:.95,color:15983302},[1.7,1.7])),floor:()=>Ri("floor",()=>{let i=Mn(Ms(2048,2048,(t,e,n)=>{let r=n/13,o=vh();for(let a=0;a<13;a++){let l=We()*e,c=560+We()*240,h=560+We()*240,f=[[0,c],[c,h],[c+h,e-c-h]].map(([u,d])=>[(u+l)%e,d]);for(let[u,d]of f){let g=We()*160,y=We()*120,m=["#7a4b22","#f7dcae","#a4683a","#5e3a1e"][We()*4|0],p=.06+We()*.13;for(let T of u+d>e?[u,u-e]:[u])t.save(),t.beginPath(),t.rect(T,a*r,d,r),t.clip(),t.drawImage(o,y,g,390,90,T,a*r,d,r),t.fillStyle=m,t.globalAlpha=p,t.fillRect(T,a*r,d,r),t.restore(),t.strokeStyle="#4d2e16",t.globalAlpha=.75,t.lineWidth=3,t.strokeRect(T,a*r,d,r),t.globalAlpha=1}}}));return $i({map:i,bumpMap:i,bumpScale:1.1,roughness:.5})}),rug:()=>Ri("rug",()=>{let i=Mn(Ms(1024,1024,(t,e)=>{t.fillStyle="#8d6537",t.fillRect(0,0,e,e),t.lineCap="round";for(let n=6;n<512;n+=12){let s=Math.max(6,Math.round(n*6.283/17)),r=n>424&&n<452;for(let o=0;o<s;o++){let a=o/s*6.283+n*.31,l=We();t.strokeStyle=r?l<.5?"#f3e6ca":"#e6d5b2":["#cfa066","#c4935a","#d8ad76","#bb8a50"][l*4|0],t.lineWidth=9,t.beginPath(),t.moveTo(512+Math.cos(a)*(n-3),512+Math.sin(a)*(n-3));let c=a+6.283/s*.72;t.lineTo(512+Math.cos(c)*(n+3),512+Math.sin(c)*(n+3)),t.stroke()}}}));return $i({map:i,bumpMap:i,bumpScale:1.4,roughness:1})}),basket:()=>Ri("basket",()=>{let i=Mn(Ms(256,256,(t,e,n)=>{t.fillStyle="#7a4c20",t.fillRect(0,0,e,n);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=(s&1)*16,a=t.createLinearGradient(0,s*32,0,s*32+32);a.addColorStop(0,"#a8743a"),a.addColorStop(.45,"#dcae70"),a.addColorStop(1,"#96642f"),t.fillStyle=a,t.beginPath(),t.ellipse(r*32+o+(o?0:16),s*32+16,17,13,0,0,7),t.fill()}}));return $i({map:i,bumpMap:i,bumpScale:2.5,roughness:.85})})};function Kf(i,[t,e]){i=i.index?i.toNonIndexed():i,i.computeBoundingBox();let n=i.boundingBox,s=[n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z],r=i.attributes.position,o=i.attributes.normal,a=i.attributes.uv,l=We(),c=We();if(!a)return i;let h=f=>[r.getX(f),r.getY(f),r.getZ(f)];for(let f=0;f<r.count;f+=3){let u=[0,0,0];for(let p=0;p<3;p++)u[0]+=o.getX(f+p),u[1]+=o.getY(f+p),u[2]+=o.getZ(f+p);let d=u.map(Math.abs),g=d[0]>d[1]&&d[0]>d[2]?0:d[1]>d[2]?1:2,[y,m]=[[2,1],[0,2],[0,1]][g];s[m]>s[y]&&([y,m]=[m,y]);for(let p=0;p<3;p++){let T=h(f+p);a.setXY(f+p,T[y]/t+l,T[m]/e+c)}}return i}function ae(i,t,e=!1,n=.42,s=.22){let r=i+s*2,o=t+s*2,a=so(64,64,()=>[0,0,0]),l=a.getContext("2d"),c=l.getImageData(0,0,64,64);for(let f=0,u=0;f<64;f++)for(let d=0;d<64;d++,u+=4){let g=Math.abs((d+.5)/64-.5)*r,y=Math.abs((f+.5)/64-.5)*o,m=e?(Math.hypot(g/(i/2),y/(t/2))-1)*Math.min(i,t)/2:Math.hypot(Math.max(0,g-i/2+.06),Math.max(0,y-t/2+.06))-.06,p=Math.max(0,Math.min(1,1-(m+.05)/(s+.05)));c.data[u]=52,c.data[u+1]=30,c.data[u+2]=16,c.data[u+3]=255*n*p*p*(3-2*p)}l.putImageData(c,0,0);let h=new Rt(new en(r,o),new Ve({map:Mn(a),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.005,h.renderOrder=2,h}var ro=i=>Ri("sky"+ +i,()=>{let t=+i==1,e=i<0,n=!t&&i>0;return Mn(Ms(384,384,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o),l=(c,h,f,u,d)=>{let g=s.createRadialGradient(c,h,0,c,h,f);g.addColorStop(0,`rgba(${u},${d})`),g.addColorStop(.55,`rgba(${u},${d*.55})`),g.addColorStop(1,`rgba(${u},0)`),s.fillStyle=g,s.fillRect(c-f,h-f,f*2,f*2)};if((t?["#141d3b","#2f3c66","#4b4f78"]:n?["#8f8fc0","#f0a98a","#ffd699"]:e?["#a9cfee","#f3dcd0","#ffeec2"]:["#6fb4e6","#a9d6f0","#e6f3f6"]).forEach((c,h)=>a.addColorStop(h/2,c)),s.fillStyle=a,s.fillRect(0,0,r,o),t){for(let c=0;c<46;c++)l(We()*r,We()*o*.7,1.5+We()*2.5,"255,246,220",.5+We()*.5);l(270,86,70,"255,240,200",.35),s.fillStyle="#fff3cf",s.beginPath(),s.arc(270,86,20,0,7),s.fill()}else if(n){l(268,250,120,"255,236,180",.75),l(268,250,34,"255,250,225",1);for(let[c,h,f]of[[70,110,40],[120,100,52],[176,112,36],[290,70,34],[330,78,42]])l(c,h,f,"255,196,170",.7)}else if(e){l(120,196,150,"255,240,190",.9),l(120,196,40,"255,253,236",1);for(let[c,h,f]of[[236,92,38],[278,82,48],[326,96,36],[60,70,30],[96,62,34]])l(c,h,f,"255,246,240",.8)}else for(let[c,h,f]of[[70,96,46],[112,84,58],[158,100,44],[250,176,40],[292,166,54],[336,180,40]])l(c,h,f,"255,255,255",.85);for(let c=0;c<70;c++)l(We()*r,o-We()*We()*120+6,14+We()*22,t?"24,38,44":e?["142,168,104","168,186,120","120,150,92"][We()*3|0]:n?["120,92,72","142,108,74","98,82,74"][We()*3|0]:["108,140,78","134,164,92","88,122,66"][We()*3|0],.5)}))});function wh(i){let t=Ms(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,205,130,.55)"),s.addColorStop(.35,"rgba(255,180,95,.2)"),s.addColorStop(1,"rgba(255,170,80,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}),e=new lr(new fs({map:Mn(t),blending:cs,depthWrite:!1,transparent:!0}));return e.scale.setScalar(i),e}var{sin:ei,cos:bn,PI:on,round:jf,max:Qf}=Math,td=({bed:i,pad:t,desk:e,flowers:n,put:s,box:r,turn:o,tube:a,ball:l,star:c,mat:h,col:f,tex:u,cup1:d,lampOn:g,hang:y,picture:m})=>{let p=U=>Me.cloth(U),T="#f2a3ae",x="#fff3dd",_="#a5d6cb",D="#834e34",A=()=>h("bis",()=>{let U=Mn(Sh());return{map:U,bumpMap:U,bumpScale:1.2,roughness:.82,userData:{uv:[1.1,1.1]}}}),R=()=>f(D,.36),V=()=>f("#653b28",.6),S=()=>f(T,.7),M=()=>f(x,.55),N=()=>f(_,.5),tt=()=>f("#a8662f",.95),W=(U,J,Z,k,G=.17,b=[],Q=.022)=>{let q=new hi,O=U/2-Q,X=J/2-Q,dt=Qf(2,jf(U/G)),Y=Qf(2,jf(J/G)),C=G*.16,v=0,$=(Tt,Ct,Dt,At,Mt)=>{let Lt=(Dt-Tt)/Mt,Xt=(At-Ct)/Mt,$t=Math.hypot(Lt,Xt),Vt=Xt/$t*C*2,ne=-Lt/$t*C*2;for(let jt=0;jt<Mt;jt++){let re=Tt+Lt*jt,et=Ct+Xt*jt;v++||q.moveTo(re,et),q.quadraticCurveTo(re+Lt/2+Vt,et+Xt/2+ne,re+Lt,et+Xt)}},ht=O-C,it=X-C;$(-ht,-it,ht,-it,dt),$(ht,-it,ht,it,Y),$(ht,it,-ht,it,dt),$(-ht,it,-ht,-it,Y);for(let[Tt,Ct,Dt,At]of b){let Mt=new cr;Mt.moveTo(Tt,Ct),Mt.lineTo(Tt,At),Mt.lineTo(Dt,At),Mt.lineTo(Dt,Ct),Mt.closePath(),q.holes.push(Mt)}let nt=new Ti(q,{depth:Z-Q*2,bevelEnabled:!0,bevelSize:Q,bevelThickness:Q,bevelSegments:3,curveSegments:6});return nt.translate(0,0,-(Z-Q*2)/2),new Rt(nt,k)},H=(U,J,Z,k=22,G=.02)=>{let b=new hi,Q=k*8;for(let O=0;O<=Q;O++){let X=O/Q*2*on,dt=(U-G)*(1-.035*(1-Math.abs(bn(X*k/2))));O?b.lineTo(bn(X)*dt,ei(X)*dt):b.moveTo(bn(X)*dt,ei(X)*dt)}let q=new Ti(b,{depth:J-G*2,bevelEnabled:!0,bevelSize:G,bevelThickness:G,bevelSegments:3});return q.translate(0,0,G),q.rotateX(-on/2),new Rt(q,Z)},E=(U,J,Z,k=.013)=>{for(let G of J){let b=l(k,tt(),8);b.scale.set(...Z),s(U,b,...G,{ns:1})}},B=(U,J,Z=M(),k=7,G=.13)=>{let b=o([[0,0],[U*.82,0,U*.1],[U,J*.13,U*.2],[U*.86,J*.36,U*.2],[U*.58,J*.6,U*.1],[U*.24,J*.86,U*.1],[U*.05,J,U*.02],[0,J]],Z,56),Q=b.geometry.attributes.position;for(let q=0;q<Q.count;q++){let O=Q.getX(q),X=Q.getY(q),dt=Q.getZ(q),Y=X/J,C=1+G*Math.min(1,Y*6)*bn(k*(Math.atan2(dt,O)+Y*2.1));Q.setXYZ(q,O*C,X,dt*C)}return b.geometry.computeVertexNormals(),b},F=(U,J,Z=22,k=.045)=>{let G=o(U,J,Z*4),b=G.geometry.attributes.position;for(let Q=0;Q<b.count;Q++){let q=b.getX(Q),O=b.getZ(Q),X=1+k*bn(Z*Math.atan2(O,q));b.setX(Q,q*X),b.setZ(Q,O*X)}return G.geometry.computeVertexNormals(),G},I=(U,J,Z,k,G)=>h("st"+U,()=>({roughness:.35,map:u(128,128,(b,Q,q)=>{b.fillStyle=J,b.fillRect(0,0,Q,q),b.fillStyle=Z;for(let O of[-Q,0,Q])b.beginPath(),b.moveTo(O,0),b.lineTo(O+Q/2,0),b.lineTo(O+Q*1.5,q),b.lineTo(O+Q,q),b.fill()},k,G)})),lt=(U,J,Z,k,G)=>h("sw"+U,()=>({roughness:.32,map:u(256,256,(b,Q)=>{b.fillStyle=J,b.fillRect(0,0,Q,Q),b.fillStyle=Z;for(let q=0;q<k;q++){b.beginPath();for(let O of[0,1])for(let X=0;X<=60;X++){let dt=(O?60-X:X)/60,Y=(q+O*.5)/k*2*on+dt*G*2*on;b.lineTo(128+bn(Y)*dt*132,128+ei(Y)*dt*132)}b.fill()}})})),ut=U=>{let J=U.geometry.attributes.uv,Z=U.geometry.attributes.position;U.geometry.computeBoundingBox();let k=U.geometry.boundingBox,G=k.max.x-k.min.x,b=k.max.z-k.min.z;for(let Q=0;Q<J.count;Q++)J.setXY(Q,(Z.getX(Q)-k.min.x)/G,(Z.getZ(Q)-k.min.z)/b);return U},gt=(U,J,Z,k,G,b,Q=0)=>{let q=new Pt;q.position.set(J,Z,k),q.rotation.y=Q,q.scale.setScalar(G);for(let X of[-1,1]){let dt=l(1,b,14);dt.scale.set(.52,.34,.17),s(q,dt,X*.5,.06,0,{r:[0,0,X*.35]});let Y=r(.17,.62,.08,.04,b);s(q,Y,X*.24,-.42,0,{r:[0,0,X*.36]})}let O=l(.2,b,12);s(q,O,0,0,.06),U.add(q)},_t=(U,J,Z,k,G,b,Q,q=M())=>{let O=f(Q,.7);s(U,o([[0,0],[G*.8,0,G*.2],[G,b*.2,G*.12],[G*.96,b*.36],[0,b*.36]],O,36),J,Z,k),s(U,o([[0,b*.34],[G*.93,b*.34,G*.03],[G*.93,b*.6,G*.03],[0,b*.6]],q,36),J,Z,k),s(U,o([[0,b*.58],[G*.96,b*.58],[G,b*.74,G*.12],[G*.8,b,G*.3],[0,b]],O,36),J,Z,k)},wt=(U,J,Z,k,G,b)=>{s(U,F([[0,0],[G*.62,0,G*.05],[G*.86,G*.95],[0,G*.95]],f(b,.7),16,.06),J,Z,k),s(U,B(G*.98,G*1.25),J,Z+G*.88,k),[["#e8697f",.5,.9],[_,.45,3],["#f4c65a",.75,5]].forEach(([Q,q,O])=>s(U,l(G*.07,f(Q,.4),8),J+bn(O)*G*(1.02-q),Z+G*(.95+q),k+ei(O)*G*(1.02-q),{ns:1}))},st=()=>h("glass",()=>({color:16777215,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1,side:Ee})),xt=(U,J,Z,k,G)=>{[[-.05,.045,.02,"#f4a7b4"],[.05,.045,.03,"#f8d774"],[0,.045,-.05,_],[0,.115,.045,"#f8d774"],[-.055,.115,-.02,_],[.055,.12,-.02,"#f4a7b4"],[0,.05,.075,"#fbeedd"]].forEach(([Q,q,O,X],dt)=>{let Y=c(.047,.022,f(X,.45));s(U,Y,J+Q*G,Z+q*G,k+O*G,{r:[dt*.7,dt*1.1,dt*.5],ns:1}),Y.scale.setScalar(G)});let b=o([[.085,0,.02],[.125,.05,.05],[.125,.15,.05],[.088,.195,.01],[.095,.21]].map(Q=>Q.map(q=>q*G)),st(),32);s(U,b,J,Z,k,{ns:1}),b.receiveShadow=!1,b.renderOrder=3,s(U,o([[0,.2],[.102,.2,.006],[.102,.222,.01],[.05,.245,.01],[0,.247]].map(Q=>Q.map(q=>q*G)),f("#dfe7e6",.25),28),J,Z,k),s(U,l(.026*G,f("#dfe7e6",.25),12),J,Z+.265*G,k)},It=(U,J,Z,k,G)=>{let b=l(1,f("#d9363c",.3),14);b.scale.set(G*.82,G*1.05,G*.82),s(U,b,J,Z,k)},vt=(U,J,Z,k,G,b,Q,q)=>{s(U,r(J,Z,k,.014,R()),G,b,Q);let O=Z>J,X=(O?Z:J)/q;for(let dt=0;dt<q;dt++){let Y=-(O?Z:J)/2+X*(dt+.5);s(U,r((O?J:X)-.026,(O?X:Z)-.026,.03,.014,R()),G+(O?0:Y),b+(O?Y:0),Q+k/2)}},Nt={sofa(){let U=new Pt;U.add(ae(2.3,.95,!1,.6));for(let k of[-.85,.85])for(let G of[-.3,.3])s(U,r(.15,.13,.15,.03,R()),k,.065,G);s(U,r(2.1,.12,.88,.045,A()),0,.17,0);let J=W(2,.9,.24,A(),.19);s(U,J,0,.68,-.3,{r:[-.1,0,0]});let Z=new Pt;Z.position.set(0,.68,-.3),Z.rotation.x=-.1;for(let k of[.2,.32])for(let G=-3;G<=3;G++)E(Z,[[G*.24+(k>.3?0:.12)*(G<3?1:0),k,.118]],[1,1,.35],.016);U.add(Z);for(let k of[-1,1]){let G=o([[0,-.45],[.2,-.45,.03],[.2,.45,.03],[0,.45]],S(),40);G.scale.set(1,1,1.24),s(U,G,k*1,.475,.02,{r:[on/2,0,0]});for(let b of[-1,1]){let Q=o([[0,0],[.178,0],[.17,.012],[0,.016]],lt("roll",T,x,1,2.1),40);ut(Q),Q.scale.set(1,1,1.24),s(U,Q,k*1,.475,.02+b*.449,{r:[b*on/2,0,0],ns:1})}}for(let k of[-.4,.4])s(U,r(.79,.2,.68,.085,S()),k,.37,.1);s(U,r(1.56,.05,.6,.02,M()),0,.265,.12);for(let k of[-1,1]){let G=B(.235,.33);G.scale.z=.72,s(U,G,k*.56,.455,-0,{r:[-.1,k*.4,0]})}return U},table(){let U=new Pt;U.add(ae(.68,.68,!0,.55));let J=o([[0,0],[.32,0,.03],[.34,.045,.03],[.29,.1,.05],[0,.115]],h("mintw",()=>({roughness:.4,map:u(256,256,(Z,k)=>{for(let G=0;G<12;G++)Z.fillStyle=G&1?x:_,Z.beginPath(),Z.moveTo(128,128),Z.arc(128,128,190,G/12*2*on,(G+1)/12*2*on),Z.fill()})})),56);return ut(J),s(U,J,0,0,0),s(U,o([[0,.1],[.088,.1],[.088,.54],[0,.54]],I("cane",x,"#ee8d9b",2,1.6),36),0,0,0),s(U,H(.57,.075,A(),26),0,.535,0),E(U,[[0,0],...Array.from({length:6},(Z,k)=>[bn(k*on/3)*.21,ei(k*on/3)*.21]),...Array.from({length:10},(Z,k)=>[bn(k*on/5+.3)*.41,ei(k*on/5+.3)*.41])].map(([Z,k])=>[Z,.609,k]),[1,.35,1],.014),U},snack(){let U=new Pt;s(U,o([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],N()),0,0,0);let J=new Pt;J.userData.live=!0,Nt.mug(J),J.position.set(-.1,.018,.02),U.add(J),U.userData.cup=J,s(U,F([[0,0],[.074,0,.01],[.104,.062,.006],[.094,.066],[0,.055]],A(),20,.05),.115,.018,0),s(U,o([[0,0],[.088,0,.01],[.06,.03,.02],[0,.035]],M(),28),.115,.072,0);for(let Z=0;Z<5;Z++){let k=Z/5*2*on+.3;It(U,.115+bn(k)*.052,.115,ei(k)*.052,.036)}return s(U,B(.036,.06,M(),6),.115,.125,0),U},mug(U,J=0){s(U,o([[0,0],[.058,0,.015],[.08,.03,.03],[.08,.125,.008],[.069,.125,.008],[.064,.1],[0,.1]],N(),32),0,J,0),s(U,new Rt(new Qe(.037,.012,8,20),N()),.085,J+.065,0);let Z=o([[0,.103],[.066,.103]],f("#5b3216",.3),24);Z.material.side=Ee,s(U,Z,0,J,0,{ns:1});for(let[G,b,Q]of[[-.02,.01,.4],[.024,-.012,1.2],[.012,.032,2]])s(U,r(.03,.022,.03,.009,f("#fffaf0",.8)),G,J+.108,b,{r:[0,Q,0],ns:1});let k=new hi;k.moveTo(0,-.022),k.bezierCurveTo(-.045,.008,-.022,.036,0,.014),k.bezierCurveTo(.022,.036,.045,.008,0,-.022),s(U,new Rt(new Ti(k,{depth:.004,bevelEnabled:!1}),M()),0,J+.068,.0785,{ns:1})},shelf(){let U=new Pt,J=.98,Z=1.95,k=.4;U.add(ae(1,.42,!1,.6)),s(U,r(J,Z,.05,.02,V()),0,Z/2+.08,-k/2+.03);for(let G of[-1,1])vt(U,.09,Z,k-.02,G*(J/2-.045),Z/2+.08,-.01,6);for(let G of[.13,.76,1.38,Z+.04])vt(U,J-.18,.085,k-.02,0,G,-.01,3);for(let G of[-.36,.36])s(U,r(.13,.1,.22,.03,R()),G,.05,.03);return xt(U,-.19,1.425,.02,1.35),xt(U,.19,1.425,.02,1.35),[[-.27,[T,T,T]],[0,["#f8e3ae","#f8e3ae"]],[.27,[_,_,_]]].forEach(([G,b])=>b.forEach((Q,q)=>_t(U,G+(q&1?.008:-.006),.805+q*.108,.02,.115,.105,Q))),wt(U,-.2,.175,.02,.155,T),wt(U,.2,.175,.02,.155,_),U},window(U){let J=new Pt,Z=1.45,k=1.5,G=m(U,1)||null,b=new Rt(new en(Z-.1,k-.1),new Ve({map:G||ro(!1),toneMapped:!1}));b.position.set(0,k/2,.012),J.add(b),Nt.view(J,b,G),s(J,W(Z+.1,k+.1,.13,A(),.15,[[-.595,-.61,-.035,-.035],[.035,-.61,.595,-.035],[-.595,.035,-.035,.61],[.035,.035,.595,.61]]),0,k/2,.055);for(let Q=0;Q<9;Q++){let q=-.62+Q*.155;E(J,[[q,.075,.122],[q,k-.075,.122]],[1,1,.4],.012),Q&&Q<8&&E(J,[[-.66,k/2+q,.122],[.66,k/2+q,.122]],[1,1,.4],.012)}return s(J,r(Z+.22,.045,.26,.018,A()),0,-.075,.1),s(J,r(Z+.19,.035,.24,.014,S()),0,-.04,.1),s(J,r(Z+.22,.045,.26,.018,A()),0,-.005,.1),J},view(U,J,Z){U.userData.real=!0,U.userData.night=k=>{Z?J.material.color.set(k===1?4872844:k>0?16763296:k<0?16772829:16777215):J.material.map=ro(k)}},frame(U){let J=new Pt,Z=ae(.8,1,!1,.3,.09);Z.rotation.set(0,0,0),Z.position.set(.02,-.04,.004),J.add(Z);let k=new Rt(new en(.62,.82),new On({roughness:.9,map:m(U)}));k.position.z=.03,k.receiveShadow=!0,J.add(k);for(let G of[-1,1])vt(J,.115,1,.06,G*.3425,0,.035,4);for(let G of[-1,1])vt(J,.57,.115,.06,0,G*.4425,.035,3);return J},lamp(){let U=new Pt,J=f("#e9b04c",.35);U.add(ae(.4,.4,!0,.55,.14)),s(U,H(.215,.05,A(),14),0,0,0),E(U,[0,1,2,3,4,5].map(G=>[bn(G*1.047)*.13,.049,ei(G*1.047)*.13]),[1,.35,1],.011),s(U,o([[0,.05],[.05,.05,.01],[.05,.1,.01],[.03,.12],[0,.12]],J,24),0,0,0),s(U,o([[0,.1],[.027,.1],[.027,1.42],[0,1.42]],R(),20),0,0,0);let Z=F([[.275,1.37],[.255,1.41,.01],[.165,1.74,.02],[.15,1.74],[.24,1.41],[.262,1.37],[.275,1.37]],f("#f7a9b4",.8).clone(),18,.05);s(U,Z,0,0,0),Z.userData.live=!0,Z.material.side=Ee;let k=new Rt(new Qe(.272,.016,8,48),A());return s(U,k,0,1.375,0,{r:[on/2,0,0],ns:1}),s(U,B(.185,.19,M(),6,.1),0,1.715,0,{ns:1}),s(U,l(.05,f("#d9363c",.25),18),0,1.925,0,{ns:1}),s(U,a([[0,1.965,0],[.012,2.02,0],[.05,2.06,0]],.0065,V(),8),0,0,0,{ns:1}),s(U,a([[.16,1.4,.12],[.16,1.24,.12]],.005,J,2),0,0,0,{ns:1}),s(U,l(.02,J,12),.16,1.225,.12,{ns:1}),g(U,Z,1),U},plant(){let U=new Pt;U.add(ae(.44,.44,!0,.6)),s(U,F([[0,0],[.155,0,.02],[.225,.36],[.2,.36],[0,.34]],S(),20,.05),0,0,0);for(let J=0;J<13;J++){let Z=J/13*2*on,k=l(.052,M(),12);k.scale.y=.85,s(U,k,bn(Z)*.195,.375,ei(Z)*.195)}s(U,o([[0,.36],[.17,.36],[.1,.385],[0,.39]],V(),28),0,0,0),gt(U,0,.25,.235,.105,N());for(let[J,Z,k,G,b,Q,q]of[[0,1.24,0,.215,T,x,"p"],[-.21,.92,.05,.145,_,x,"m"],[.21,.92,.05,.145,"#f3b25e",x,"o"]]){s(U,a([[J*.15,.36,k*.4],[J*.5,.36+(Z-.36)*.5,k],[J,Z,k]],.013,R(),12));let O=o([[0,-.032],[G*.8,-.03,.02],[G,0,.03],[G*.8,.03,.02],[0,.032]],lt(q,b,Q,q==="p"?5:4,.55),44);ut(O),s(U,O,J,Z,k,{r:[on/2,0,0]})}for(let J of[-1,1]){let Z=l(1,N(),18);Z.scale.set(.155,.022,.072),s(U,Z,J*.165,.53,.07,{r:[.35,0,J*.55]})}return U},rug(){let U=new Pt,J=u(1024,1024,(b,Q)=>{b.fillStyle="#fff4e6",b.fillRect(0,0,Q,Q);let q=512;b.strokeStyle="#efa5ae",b.lineWidth=7,b.setLineDash([26,16]),b.beginPath(),b.arc(q,q,462,0,7),b.stroke(),b.setLineDash([]),b.save(),b.beginPath(),b.arc(q,q,428,0,7),b.clip(),b.fillStyle="#efb96f",b.fillRect(0,0,Q,Q);for(let O=0;O<14;O++)for(let X=0;X<14;X++){let dt=O*76-20,Y=X*76-20,C=b.createLinearGradient(dt,Y,dt+64,Y+64);C.addColorStop(0,"#c98645"),C.addColorStop(.35,"#dda058"),C.addColorStop(1,"#e8b06a"),b.fillStyle=C,b.beginPath(),b.roundRect(dt+8,Y+8,60,60,10),b.fill()}b.restore(),b.strokeStyle="#c88543",b.lineWidth=10,b.beginPath(),b.arc(q,q,428,0,7),b.stroke()}),Z=h("waffle",()=>({map:J,bumpMap:J,bumpScale:2.2,roughness:.9})),k=o([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],Z,176);ut(k);let G=k.geometry.attributes.position;for(let b=0;b<G.count;b++){let Q=G.getX(b),q=G.getZ(b);if(Math.hypot(Q,q)>.5){let X=1-.022*(1-Math.abs(bn(Math.atan2(q,Q)*22)));G.setX(b,Q*X),G.setZ(b,q*X)}}return k.geometry.computeVertexNormals(),s(U,k,0,0,0,{ns:1}),k.scale.set(1.5,1,1.05),U.add(ae(3,2.1,!0,.4,.1)),U},trophy(){let U=new Pt,J=ae(1.5,.16,!1,.34,.12);J.rotation.set(0,0,0),J.position.set(0,-.05,.004),U.add(J),s(U,r(1.55,.034,.3,.012,A()),0,.026,.15),s(U,r(1.52,.03,.285,.012,S()),0,-.004,.15),s(U,r(1.55,.034,.3,.012,A()),0,-.034,.15);for(let Z of[-.55,.55])s(U,r(.06,.14,.18,.02,R()),Z,-.11,.1);return d(U,-.48,1.12),d(U,-.02,.82),xt(U,.48,.042,.16,1.25),U},mobile(){let U=I("bar",x,D,7,1),J=[[T,0],[x,1],[_,2]];return y(U,(Z,k,G)=>{let b=J[G][0],Q=f(b,.6);s(Z,r(.052,k-.14,.01,.004,Q),0,-(k-.14)/2,0),gt(Z,0,-k+.17,.028,.075,Q),s(Z,c(.155,.046,A()),0,-k,0),s(Z,c(.128,.052,Q),0,-k,.004);for(let q=0;q<5;q++){let O=q/5*2*on;s(Z,l(.0095,f("#fffaf0",.5),8),ei(O)*.082,-k+bn(O)*.082,.044,{ns:1})}})},cushion(U){_t(U,-.24,.024,-.04,.31,.205,T),gt(U,-.03999999999999998,.115,.19499999999999998,.085,N(),.7)},nook:["#f7d3d2","#fff4e6"],stool:[15901614,10868427],wall:()=>h("wallsw",()=>({roughness:.93,map:u(512,1024,(U,J,Z)=>{let k=Z*.7;U.fillStyle="#fdeeeb",U.fillRect(0,0,J,Z),U.fillStyle="#fbe6e3",U.fillRect(0,0,J/2,Z),U.fillStyle="#f1cdc7",U.fillRect(0,k,J,Z-k),U.strokeStyle="#e2b2aa",U.lineWidth=5;for(let b of[0,1])U.beginPath(),U.roundRect(b*256+26,k+72,204,Z-k-150,10),U.stroke();let G=(b,Q)=>{U.fillStyle=Q,U.beginPath(),U.moveTo(0,k-20+b),U.lineTo(J,k-20+b),U.lineTo(J,k+14+b);for(let q=7;q>=0;q--)U.arc(q*64+32,k+14+b,32,0,on);U.fill()};G(7,"rgba(150,80,70,.22)"),G(0,"#fff9ef")})})),floor:()=>h("floorsw",()=>{let U=Sh(),J=u(1024,1024,(Z,k,G)=>{let Q=k/8;for(let q=0;q<8;q++)for(let O=0;O<8;O++){let X=(q*37+O*61)%7/7;Z.drawImage(U,q*53%116,O*71%116,140,140,q*Q,O*Q,Q,Q),Z.fillStyle="#fff0cc",Z.globalAlpha=.3+X*.16,Z.fillRect(q*Q,O*Q,Q,Q),Z.globalAlpha=1,Z.strokeStyle="#c08345",Z.lineWidth=5,Z.strokeRect(q*Q,O*Q,Q,Q),Z.strokeStyle="rgba(255,236,190,.55)",Z.lineWidth=2,Z.strokeRect(q*Q+5,O*Q+5,Q-10,Q-10),Z.fillStyle="#b06f36";for(let dt of[.3,.7])for(let Y of[.3,.7])Z.beginPath(),Z.arc((q+dt)*Q,(O+Y)*Q,4.5,0,7),Z.fill()}});return{map:J,bumpMap:J,bumpScale:1,roughness:.72}}),skirt:R,stoolLeg:M,desk:()=>e({id:"sw",wood:A(),leg:I("cane",x,"#ee8d9b",2,1.6),body:f("#fbdfe2",.45),mic:N(),gold:S(),knob:f("#d9363c",.3),keys:["#f2b9c1","#fff3dd","#fffaf4"],mug:U=>Nt.mug(U),screen(U,J,Z){let k=U.createLinearGradient(0,0,0,Z);k.addColorStop(0,"#fbd3dc"),k.addColorStop(1,"#fff3dd"),U.fillStyle=k,U.fillRect(0,0,J,Z);let G=(b,Q,q,O,X)=>{U.fillStyle=b,U.beginPath(),U.ellipse(Q,q,O,X,0,0,7),U.fill()};G("#a5d6cb",110,250,190,84),G("#f2a3ae",310,256,170,74);for(let[b,Q,q]of[[250,62,1],[322,40,.7]])G("#fff",b,Q,28*q,18*q),G("#fff",b+24*q,Q+5*q,20*q,13*q),G("#fff",b-24*q,Q+6*q,18*q,12*q);U.fillStyle="rgba(255,255,255,.9)",U.beginPath(),U.roundRect(22,24,112,120,12),U.fill(),["#f2a3ae","#7cc3b4","#f4c65a","#f2a3ae"].forEach((b,Q)=>{U.fillStyle=b,U.beginPath(),U.roundRect(36,42+Q*25,[84,60,74,48][Q],9,4),U.fill()})}}),bed(){let U=p(16775922);return i({frame:R(),leg:S(),quilt:p(16035515),fold:p(16774112),linen:U,pillow:U,puff:.02,head(J){s(J,W(1.24,.74,.1,A(),.155),0,.7,-.93),E(J,[-.42,-.21,0,.21,.42].flatMap(Z=>[[Z,.92,-.876],[Z,.72,-.876]]),[1,1,.35],.016);for(let Z=0;Z<7;Z++)s(J,B(.095,.125),-.51+Z*.17,1.045,-.93);for(let Z of[1,3,5])It(J,-.51+Z*.17,1.185,-.93,.045)},foot(J){s(J,W(1.22,.3,.08,A(),.152),0,.42,.94)},extra(J){_t(J,.2,.56,-.44,.17,.12,_);let Z=t(.34,.28,.14,p(16774112));s(J,Z,-.22,.61,-.44,{r:[-1.05,0,-.15]})}})},chair(){let U=new Pt,J=M();U.add(ae(.44,.44,!0,.5,.16));for(let G of[-1,1])for(let b of[-1,1])s(U,a([[G*.2,0,b*.2],[G*.15,.36,b*.15]],.023,J,4));_t(U,0,.335,0,.238,.177,T);for(let G of[-.1,.1])s(U,a([[G,.42,.19],[G*1.1,.66,.245]],.018,J,4));let Z=new hi;Z.moveTo(0,-.15),Z.bezierCurveTo(-.1,-.07,-.215,0,-.215,.095),Z.bezierCurveTo(-.215,.2,-.06,.215,0,.115),Z.bezierCurveTo(.06,.215,.215,.2,.215,.095),Z.bezierCurveTo(.215,0,.1,-.07,0,-.15);let k=new Ti(Z,{depth:.03,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:4,curveSegments:16});return k.translate(0,0,-.015),s(U,new Rt(k,S()),0,.735,.255,{r:[.16,0,0]}),U},chest(){let U=new Pt,J=1.42,Z=.5,k=.42;U.add(ae(J,k,!1,.6));for(let Q of[-1,1])for(let q of[-1,1])s(U,o([[0,0],[.036,0,.01],[.05,.13],[0,.13]],S(),16),Q*(J/2-.1),0,q*(k/2-.08));s(U,r(J,Z,k,.05,V()),0,.12+Z/2,0),s(U,r(J+.05,.075,k+.05,.035,M()),0,.12+Z+.002,0);for(let Q=0;Q<9;Q++){let q=[.05,.085,.06,.1,.055,.08,.11,.06,.09][Q],O=l(1,M(),14);O.scale.set(.07,q,.028),s(U,O,-.62+Q*.155,.12+Z-.03,k/2+.012)}for(let Q of[-1,1])for(let q of[0,1]){let O=Q*(J/4-.005),X=.12+Z*(.24+q*.42);for(let dt of[-1,0,1])s(U,r(.198,.165,.03,.016,R()),O+dt*.206,X,k/2+.004);s(U,l(.03,f("#d9363c",.3),14),O,X,k/2+.04)}let G=.12+Z+.04;xt(U,-.46,G,.02,1.15),wt(U,-.18,G,.05,.075,_);let b=new Pt;return b.position.set(.42,G,.02),b.rotation.y=.35,s(b,r(.26,.15,.22,.016,S()),0,.075,0),s(b,r(.045,.156,.226,.008,M()),0,.077,0),s(b,r(.266,.156,.045,.008,M()),0,.077,0),gt(b,0,.185,0,.075,M()),U.add(b),U},flowers:()=>n({wood:A(),soil:V(),bloom(U){[[-.33,.02,.36,T,0],[-.22,-.06,.47,"#f8d774",.5],[-.12,.05,.31,_,.2],[0,-.04,.44,T,.9],[.11,.05,.33,"#f8d774",.4],[.22,-.05,.48,_,.7],[.33,.03,.35,T,.1]].forEach(([J,Z,k,G,b],Q)=>{let q=k*.74,O=new Pt;O.position.set(J,.19,Z),O.rotation.set(.05*bn(Q*2),b*.5-.2,.06*ei(Q*3)),s(O,a([[0,0,0],[0,q*.5,0],[0,q,0]],.009,f("#fffaf0",.4),3));let X=o([[0,-.018],[.082,-.018,.016],[.082,.018,.016],[0,.018]],lt("lol"+G.slice(1),G,x,1,2.4),34);ut(X),s(O,X,0,q+.05,0,{r:[on/2,0,0]}),U.add(O)});for(let[J,Z]of[[-.27,.08],[.05,.09],[.28,.09],[-.05,-.09]])s(U,B(.05,.062),J,.2,Z)}}),yarn(){let U=new Pt,J=[[-.075,.075,.05,T],[.085,.075,.03,"#f8d774"],[0,.075,-.09,_],[-.02,.075,.11,x],[-.09,.175,-.03,"#f8d774"],[.05,.18,.08,T],[.07,.185,-.06,x],[-.04,.19,.075,_],[0,.275,0,T],[.09,.28,.03,_],[-.085,.275,.03,x]];return U.add(ae(.42,.42,!0,.55,.14)),J.forEach(([Z,k,G,b],Q)=>{let q=l(.056,lt("cd"+b.slice(1),b,"#fffaf0",5,.35),20);s(U,q,Z,k,G,{r:[Q,Q*.7,Q*1.3]})}),s(U,o([[0,.004],[.165,.004,.03],[.195,.06,.04],[.195,.28,.05],[.145,.345,.03],[.145,.37]],st(),44),0,0,0,{ns:1}),s(U,o([[0,.36],[.165,.36,.012],[.165,.41,.02],[0,.42]],S(),40),0,0,0),s(U,l(.034,M(),16),0,.445,0),gt(U,0,.335,.155,.085,N()),U}};return Nt};var{sin:La,cos:Da,PI:ni}=Math,ed=({bed:i,desk:t,flowers:e,sprig:n,flower:s,put:r,box:o,turn:a,tube:l,ball:c,star:h,pad:f,mat:u,col:d,tex:g,cup1:y,lampOn:m,hang:p,plant:T,leafTex:x,window:_,frame:D})=>{let A=()=>d("#3a3a44",.46),R=()=>d("#2b2b33",.6),V=()=>d("#d8dbe2",.6),S=()=>u("steel",()=>({color:14014946,roughness:.3,metalness:.45,emissive:3949136,emissiveIntensity:.25})),M=()=>u("skin",()=>({color:4408142,roughness:.4,bumpScale:.5,bumpMap:g(256,256,(E,B,F)=>{E.fillStyle="#808080",E.fillRect(0,0,B,F);let I=9,lt=()=>(I=I*16807%2147483647)/2147483647;for(let ut=0;ut<900;ut++){E.strokeStyle=lt()<.5?"#6a6a6a":"#989898",E.lineWidth=1.2,E.beginPath();let gt=lt()*B,_t=lt()*F,wt=lt()*7;E.moveTo(gt,_t),E.quadraticCurveTo(gt+Da(wt)*8,_t+La(wt)*8,gt+Da(wt+.8)*16,_t+La(wt+.8)*16),E.stroke()}}),userData:{uv:[.5,.5]}})),N=E=>{let B=E.geometry.attributes.position,F=E.geometry.attributes.uv;E.geometry.computeBoundingBox();let I=E.geometry.boundingBox;for(let lt=0;lt<F.count;lt++)F.setXY(lt,(B.getX(lt)-I.min.x)/(I.max.x-I.min.x),(B.getY(lt)-I.min.y)/(I.max.y-I.min.y));return E},tt=(E,B,F,I,lt,ut,gt)=>{let _t=new hi;_t.moveTo(0,0),_t.absarc(0,0,lt,-.42,.42,!1),_t.closePath();let wt=new Ti(_t,{depth:ut-.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2});wt.rotateX(-ni/2),r(E,new Rt(wt,d(gt,.75)),B,F+.004,I,{r:[0,-.5,0]})},W=(E,B,F,I,lt,ut,gt)=>r(E,a([[0,-ut/2],[lt,-ut/2,ut*.3],[lt,ut/2,ut*.3],[0,ut/2]],gt,40),B,F,I,{r:[ni/2,0,0]}),H={sofa(){let E=new Pt,B=M();E.add(ae(2.3,.95,!1,.6));for(let F of[-.86,.86])for(let I of[-.3,.3])r(E,a([[0,0],[.045,0,.01],[.045,.13],[0,.13]],S(),20),F,0,I);r(E,o(2.08,.13,.88,.05,B),0,.18,0),r(E,o(2,.84,.28,.13,B),0,.65,-.31,{r:[-.1,0,0]});for(let F of[-1.02,1.02])r(E,o(.32,.5,.9,.12,B),F,.43,.02);for(let F of[-.43,.43])r(E,o(.84,.2,.68,.075,B),F,.37,.1),r(E,o(.8,.4,.15,.07,B),F,.68,-.13,{r:[-.18,0,0]});for(let F of[-1,1])r(E,f(.4,.36,.17,F<0?Me.cloth(13225172):Me.cloth(3819120)),F*.72,.67,.07,{r:[-.24,-F*.25,-F*.12]});return E},table(){let E=new Pt;return E.add(ae(.72,.72,!0,.55)),r(E,a([[0,0],[.35,0,.01],[.35,.025,.01],[.12,.055,.05],[.052,.09,.03],[.052,.535],[0,.535]],S(),44),0,0,0),r(E,a([[0,.53],[.555,.53,.02],[.57,.57,.02],[.555,.61,.015],[0,.61]],A(),60),0,0,0),E},snack(){let E=new Pt;r(E,a([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],d("#4b4b56",.4)),0,0,0);let B=new Pt;return B.userData.live=!0,H.mug(B),B.position.set(-.1,.018,.03),E.add(B),E.userData.cup=B,tt(E,.01,.016,-.01,.22,.022,"#c08a4c"),tt(E,.01,.038,-.01,.215,.085,"#fbeed2"),tt(E,.01,.122,-.01,.217,.014,"#d9984a"),E},mug(E,B=0){let F=d("#33333c",.35);r(E,a([[0,0],[.066,0,.012],[.07,.135,.006],[.06,.135,.006],[.058,.11],[0,.11]],F,32),0,B,0),r(E,new Rt(new Qe(.038,.011,8,22),F),.078,B+.068,0);let I=a([[0,.113],[.06,.113]],d("#5b3216",.3),24);I.material.side=Ee,r(E,I,0,B,0,{ns:1})},shelf(){let E=new Pt,B=.98,F=1.95,I=.4,lt=A();E.add(ae(1,.42,!1,.6)),r(E,o(B-.04,F-.04,.03,.01,R()),0,F/2+.08,-I/2+.02);for(let wt of[-1,1])for(let st of[-1,1])r(E,o(.07,F,.07,.016,lt),wt*(B/2-.035),F/2+.08,st*(I/2-.035));for(let wt of[.12,.76,1.38,F+.05])r(E,o(B,.065,I,.02,lt),0,wt,0);for(let wt of[-.4,.4])r(E,o(.11,.09,.2,.02,R()),wt,.045,.05);let ut=-.38;for(let[wt,st,xt]of[[.055,.42,"#3a4670"],[.05,.44,"#e9e2d2"],[.06,.41,"#3a4670"],[.05,.43,"#7d8290"],[.055,.42,"#2f3a5e"]])r(E,o(wt,st,.25,.008,d(xt,.7)),ut+wt/2,1.412+st/2,0),ut+=wt+.004;r(E,o(.4,.4,.02,.006,d("#e9e2d2",.7)),.19,1.625,-.02,{r:[-.12,0,0]});let gt=new Pt;gt.position.set(.21,1.615,.035),gt.rotation.x=-.12,W(gt,0,0,0,.19,.012,d("#26262d",.28));for(let wt of[.09,.12,.15])r(gt,new Rt(new Qe(wt,.0016,4,48),d("#5b5b68",.3)),0,0,.007,{ns:1});W(gt,0,0,.004,.062,.012,d("#8fc3e0",.5)),W(gt,0,0,.008,.012,.012,V()),E.add(gt);let _t=new Pt;_t.position.set(0,.8,.03),r(_t,new Rt(new Qe(.185,.024,12,40,ni),lt),0,.215,0),r(_t,new Rt(new Qe(.16,.014,10,40,ni),S()),0,.215,0);for(let wt of[-1,1]){r(_t,o(.035,.12,.05,.012,S()),wt*.182,.195,0);let st=new Pt;st.position.set(wt*.175,.125,0),st.rotation.z=wt*.12,r(st,a([[0,-.045],[.092,-.045,.02],[.102,.005,.02],[.08,.045,.02],[0,.045]],lt,32),0,0,0,{r:[0,0,-wt*ni/2]}),r(st,new Rt(new Qe(.07,.03,10,32),R()),-wt*.045,0,0,{r:[0,ni/2,0]}),_t.add(st)}E.add(_t);for(let wt of[-1,1]){let st=new Pt;st.position.set(wt*.205,.155,.02),r(st,o(.33,.5,.27,.025,R()),0,.25,0),W(st,0,.17,.135,.115,.02,lt),W(st,0,.17,.146,.092,.012,V()),W(st,0,.17,.154,.04,.022,R()),W(st,0,.38,.135,.055,.02,lt),W(st,0,.38,.146,.034,.014,S()),r(st,c(.009,d("#9fe0ff",.3),8),.12,.045,.137,{ns:1}),E.add(st)}return E},window:E=>_(E,A()),frame:E=>D(E,S()),lamp(){let E=new Pt;E.add(ae(.4,.4,!0,.55,.14)),r(E,a([[0,0],[.2,0,.01],[.2,.035,.015],[.04,.055,.02],[0,.055]],S(),40),0,0,0),r(E,a([[0,.05],[.022,.05],[.022,1.76],[0,1.76]],A(),20),0,0,0);let B=a([[.262,1.385],[.248,1.79]],d("#30303a",.5),44);B.material.side=Ee,r(E,B,0,0,0,{ns:1});for(let[I,lt]of[[.262,1.385],[.248,1.79]])r(E,new Rt(new Qe(I,.007,8,48),S()),0,lt,0,{r:[ni/2,0,0],ns:1});let F=a([[.252,1.39],[.239,1.785]],d("#e8f2f8",.7).clone(),44);return F.material.side=Ee,r(E,F,0,0,0),F.userData.live=!0,m(E,F,1,16768180),E},plant:()=>T({leaf:()=>u("leafs",()=>({map:x("#77838f","#a9b4bd"),roughness:.55})),pot(E){let B=u("conc",()=>({roughness:.92,map:g(128,128,(F,I,lt)=>{F.fillStyle="#b9bcc2",F.fillRect(0,0,I,lt);let ut=5,gt=()=>(ut=ut*16807%2147483647)/2147483647;for(let _t=0;_t<160;_t++)F.fillStyle=gt()<.5?"#a2a5ac":"#cdd0d5",F.beginPath(),F.arc(gt()*I,gt()*lt,.8+gt()*2.4,0,7),F.fill()})}));r(E,o(.42,.4,.42,.03,B),0,.2,0),r(E,o(.34,.02,.34,.005,d("#4a3b34",1)),0,.402,0,{ns:1})}}),rug(){let E=new Pt,B=g(1024,1024,(ut,gt)=>{ut.fillStyle="#4a4a55",ut.fillRect(0,0,gt,gt);let _t=3,wt=()=>(_t=_t*16807%2147483647)/2147483647;for(let st=0;st<26e3;st++)ut.fillStyle=wt()<.5?"#42424c":"#565663",ut.fillRect(wt()*gt,wt()*gt,3,3);ut.strokeStyle="#eceef2",ut.lineWidth=15,ut.beginPath(),ut.arc(512,512,440,0,7),ut.stroke()}),F=a([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],u("rugs",()=>({map:B,bumpMap:B,bumpScale:1,roughness:1})),72),I=F.geometry.attributes.uv,lt=F.geometry.attributes.position;for(let ut=0;ut<I.count;ut++)I.setXY(ut,.5+lt.getX(ut)/2,.5+lt.getZ(ut)/2);return r(E,F,0,0,0,{ns:1}),F.scale.set(1.5,1,1.05),E.add(ae(3,2.1,!0,.4,.1)),E},trophy(){let E=new Pt,B=ae(1.5,.16,!1,.34,.12);B.rotation.set(0,0,0),B.position.set(0,-.05,.004),E.add(B),r(E,o(1.55,.085,.3,.025,A()),0,0,.15);for(let I of[-.55,.55])r(E,o(.04,.14,.18,.01,S()),I,-.1,.1);y(E,-.48,1.12,S(),R()),y(E,-.02,.82,S(),R());let F=new Pt;F.position.set(.48,.042,.16),r(F,a([[0,0],[.075,0,.01],[.075,.035,.015],[.02,.055,.01],[.016,.11],[0,.11]],R(),32),0,0,0),r(F,a([[0,.1],[.03,.1],[.075,.135,.04],[.085,.22],[.07,.315,.05],[.02,.35,.02],[0,.35]],S(),36),0,0,0);for(let I of[.165,.2,.235,.27])r(F,o(.115,.013,.03,.005,R()),0,I,.062,{ns:1});r(F,o(.016,.21,.02,.006,S()),0,.225,.083);for(let I of[-1,1])r(F,c(.017,S(),12),I*.09,.19,0);return E.add(F),E},mobile:()=>p(A(),(E,B)=>{r(E,l([[0,0,0],[0,-B+.13,0]],.005,R(),2)),r(E,h(.155,.06,S()),0,-B,0)}),cushion(E){let B=f(.66,.46,.25,u("navy",()=>({roughness:.75,map:g(256,192,(F,I,lt)=>{F.fillStyle="#3a4670",F.fillRect(0,0,I,lt),F.strokeStyle="#d5d9e2",F.lineWidth=17,F.beginPath(),F.moveTo(-10,lt*.92),F.lineTo(I+10,lt*.14),F.stroke()})})));N(B),r(E,B,-.24,.145,-.04,{r:[-ni/2,0,.35]})},nook:[13883101,4408142],stool:[4408142,13225172],wall:()=>u("wallst",()=>({roughness:.93,map:g(512,1024,(E,B,F)=>{let I=F*.7;E.fillStyle="#e3e5ea",E.fillRect(0,0,B,F),E.fillStyle="#dadde3",E.fillRect(0,0,B/2,F),E.fillStyle="#b4b9c3",E.fillRect(0,I,B,F-I),E.strokeStyle="#9aa0ac",E.lineWidth=5;for(let lt of[0,1])E.beginPath(),E.roundRect(lt*256+26,I+52,204,F-I-130,8),E.stroke();E.fillStyle="#4a4e58",E.fillRect(0,I-10,B,22)})})),floor:()=>u("floorst",()=>{let E=g(1024,1024,(B,F,I)=>{let lt=11,ut=()=>(lt=lt*16807%2147483647)/2147483647,gt=12,_t=I/gt;for(let wt=0;wt<gt;wt++){let st=ut()*F,xt=F*(.4+ut()*.2);for(let[It,vt]of[[st,xt],[st+xt,F-xt]]){let Nt=134+(ut()*22|0);for(let U of[It%F,It%F-F])B.fillStyle=`rgb(${Nt},${Nt},${Nt+6})`,B.fillRect(U,wt*_t,vt,_t),B.strokeStyle="#6d6d75",B.lineWidth=3,B.strokeRect(U,wt*_t,vt,_t)}for(let It=0;It<16;It++){B.strokeStyle="rgba(90,90,98,.20)",B.lineWidth=1.5;let vt=wt*_t+ut()*_t,Nt=ut()*F;B.beginPath(),B.moveTo(Nt,vt),B.lineTo(Nt+60+ut()*200,vt),B.stroke()}}});return{map:E,bumpMap:E,bumpScale:.8,roughness:.55}}),skirt:A,stoolLeg:S,desk:()=>t({id:"st",wood:A(),leg:S(),body:d("#30303a",.45),mic:R(),gold:S(),knob:S(),keys:["#24242b","#8fc3e0","#4b4b57"],mug:E=>H.mug(E),screen(E,B,F){E.fillStyle="#1c2440",E.fillRect(0,0,B,F),E.fillStyle="#2a3558",E.fillRect(0,0,B,26),E.fillRect(0,0,58,F),["#8fc3e0","#e9e2d2","#8fc3e0"].forEach((I,lt)=>{let ut=62+lt*58;E.fillStyle="#243056",E.fillRect(64,ut-24,B-70,48),E.fillStyle=I;for(let gt=0;gt<48;gt++){let _t=4+Math.abs(La(gt*.55+lt*2)*Da(gt*.21+lt))*36;E.fillRect(70+gt*6.4,ut-_t/2,3.4,_t)}E.beginPath(),E.arc(29,ut,11,0,7),E.fill()}),E.fillStyle="#ff8f8f",E.fillRect(214,26,3,F),E.beginPath(),E.arc(B-20,13,6,0,7),E.fill()}}),bed(){let E=Me.cloth(15001324);return i({frame:A(),leg:S(),quilt:Me.cloth(4279412),fold:Me.cloth(14277860),linen:E,pillow:E,puff:.006,head(B){r(B,o(1.24,.66,.07,.03,A()),0,.62,-.945);for(let F of[-.405,0,.405])r(B,o(.395,.44,.09,.04,M()),F,.76,-.895);r(B,o(1.24,.018,.09,.006,S()),0,.985,-.935)},extra(B){r(B,f(.46,.3,.15,Me.cloth(4408142)),0,.61,-.43,{r:[-1.02,0,0]})}})},chair(){let E=new Pt,B=M();E.add(ae(.5,.5,!0,.5,.16));for(let F=0;F<5;F++){let I=F/5*2*ni+ni/2,lt=La(I),ut=Da(I);r(E,l([[0,.095,0],[lt*.12,.085,ut*.12],[lt*.235,.062,ut*.235]],.017,S(),4)),r(E,c(.028,R(),12),lt*.235,.028,ut*.235)}return r(E,a([[0,.07],[.034,.07],[.03,.37],[0,.37]],S(),20),0,0,0),r(E,o(.47,.115,.46,.05,B),0,.448,-.01),r(E,o(.43,.4,.085,.04,B),0,.74,.245,{r:[.14,0,0]}),r(E,o(.1,.34,.03,.012,S()),0,.6,.262,{r:[.14,0,0]}),r(E,o(.3,.085,.05,.022,d("#3a4670",.6)),0,.875,.232,{r:[.14,0,0]}),E},chest(){let E=new Pt,B=1.42,F=.5,I=.42,lt=A(),ut=.12+F+.04;E.add(ae(B,I,!1,.6));for(let st of[-1,1])for(let xt of[-1,1])r(E,a([[0,0],[.022,0,.008],[.022,.14],[0,.14]],S(),16),st*(B/2-.1),0,xt*(I/2-.08));r(E,o(B,.055,I,.02,lt),0,.148,0),r(E,o(B+.04,.055,I+.03,.02,lt),0,.12+F+.012,0),r(E,o(B-.02,F,.03,.01,R()),0,.12+F/2,-I/2+.02);for(let st of[-1,0,1])r(E,o(.05,F,I-.01,.014,lt),st*(B/2-.025),.12+F/2,0);let gt=["#3a4670","#e9e2d2","#8a90a0","#26262d","#c9ccd4","#5a6a9c","#e9e2d2","#8fb6d0","#3a4670","#26262d","#c9ccd4","#7d8290","#e9e2d2","#3a4670"];for(let st of[-1,1])for(let xt=0;xt<13;xt++){let It=.36+xt*7%3*.006;r(E,o(.036,It,.33,.004,d(gt[(xt+(st>0?5:0))%14],.75)),st*.345-.265+xt*.0405,.177+It/2,.01,{r:[0,0,xt===12?-.05:0]})}let _t=new Pt;_t.position.set(-.34,ut,0),r(_t,o(.5,.075,.36,.018,R()),0,.04,0),r(_t,a([[0,.078],[.155,.078,.006],[.155,.094,.006],[0,.094]],S(),44),-.055,0,0),r(_t,a([[0,.094],[.148,.094,.004],[.148,.101,.004],[0,.101]],d("#1f1f26",.25),44),-.055,0,0),r(_t,a([[0,.101],[.048,.101],[.048,.104],[0,.104]],d("#8fc3e0",.5),28),-.055,0,0,{ns:1});for(let st of[.075,.1,.125])r(_t,new Rt(new Qe(st,.0014,4,44),d("#565663",.3)),-.055,.1015,0,{r:[ni/2,0,0],ns:1});r(_t,a([[0,.078],[.026,.078,.006],[.024,.135,.006],[0,.135]],S(),20),.175,0,-.105),r(_t,l([[.175,.128,-.105],[.172,.13,0],[.13,.122,.085],[.07,.112,.062]],.0065,S(),12)),r(_t,o(.03,.012,.022,.004,R()),.066,.11,.06);for(let st of[.06,.115])r(_t,c(.015,S(),12),.2,.082,st);E.add(_t),r(E,a([[0,0],[.06,0,.02],[.072,.1,.03],[.03,.19,.02],[.036,.225,.008],[.028,.225,.008],[.022,.19],[0,.12]],d("#d8dbe2",.35),30),.2,ut,0),s(E,.19,ut+.16,0,.22,"#f4f6fa",.2,1.2),s(E,.21,ut+.16,.01,.16,"#b9c6e6",.32,4.4);let wt=new Pt;wt.position.set(.5,ut,.02),wt.rotation.y=.3,r(wt,o(.24,.15,.2,.012,d("#e3e5ea",.7)),0,.075,0),r(wt,o(.25,.045,.21,.01,d("#d3d6dd",.7)),0,.165,0),r(wt,o(.045,.19,.214,.006,d("#3a4670",.5)),0,.096,0);for(let st of[-1,1])r(wt,new Rt(new Qe(.034,.011,8,20),d("#3a4670",.5)),st*.036,.205,0,{r:[.5,0,st*.5]});return E.add(wt),E},flowers:()=>e({wood:d("#a9adb6",.85),soil:d("#4a3b34",1),bloom(E){[-.27,0,.27].forEach((B,F)=>{n(E,B,.19,0,8,.21,F%2?"#93a1ac":"#74838f");for(let I=0;I<4;I++)s(E,B+[-.05,.06,.02,-.03][I],.2,[.03,.05,-.05,-.06][I],.19+I*.028+F%2*.02,["#f7f8fb","#aebbe0","#f7f8fb"][F],.3,I*1.6+F)})}}),yarn(){let E=new Pt,B=A();E.add(ae(.44,.4,!1,.55)),r(E,o(.42,.03,.36,.01,B),0,.03,0);for(let F of[-1,1])r(E,o(.42,.17,.022,.008,B),0,.115,F*.17),r(E,o(.022,.17,.34,.008,B),F*.2,.115,0),r(E,o(.13,.022,.012,.005,S()),0,.155,F*.184);return["#3a4670","#e9e2d2","#8a90a0","#8fb6d0","#26262d","#c9ccd4","#5a6a9c"].forEach((F,I)=>{let lt=o(.335,.335,.018,.004,d(F,.75));r(E,lt,(I%3-1)*.008,.215,-.125+I*.036,{r:[-.13+I*.012,0,0]})}),W(E,0,.225,.118,.135,.006,d("#1f1f26",.25)),W(E,0,.225,.123,.045,.006,d("#8fc3e0",.5)),E}};return H};var{sin:_r,cos:nd,abs:Oa,min:Eh,max:Na,PI:Pi,sqrt:Fy}=Math,Fa=(i,t,e)=>i+(t-i)*e,bs=i=>(i=Na(0,Eh(1,i)),i*i*(3-2*i)),oo=.44,rd=.68,od=.64,id=.555,Ua=.905,By=(i,t)=>{let e=Fa(.445,.33,bs((t-.34)/.26))*(1-bs((t-.62)/.17)),n=Fa(.455,.34,bs((t-.22)/.32));return e/(1+(Oa(i)/n)**5)*(1-bs((Oa(i)-.38)/.15))};function sd(i,t,e,{body:n=!1,lift:s=0,puff:r=.012,side:o=.2,uv:a=[1.5,1.8]}={}){let c=Na(6,Math.round((t-i)/.028)),h=.06,f=[],u=[],d=[];for(let m=0;m<=c;m++)for(let p=0;p<=52;p++){let T=Fa(i,t,m/c),x=(p/52*2-1)*(id-h+h*Pi/2+o),_=Oa(x),D=id-h,A=_,R=0,V=T,S=0;if(T>Ua-h){let tt=Eh(Pi/2,(T-Ua+h)/h);V=Ua-h+h*_r(tt),S=h*(1-nd(tt))+Na(0,T-Ua+h-h*Pi/2)}if(_>D){let tt=Eh(Pi/2,(_-D)/h);A=D+h*_r(tt),R=-h*(1-nd(tt)),_>D+h*Pi/2&&(R-=_-D-h*Pi/2)}let M=1-bs((_-D+.1)/.12),N=Fy(Oa(_r(Pi*(x+.11)/.22)*_r(Pi*(V+.03)/.22)));R+=oo+.05+s+r*N*(M*.8+.2)+.004*_r(x*13+V*5)*M-S,R=Na(R,oo-.2),n&&(R+=By(A,V)*(_>D?M*.6:1)),_>D&&(A+=s*.8*bs((_-D)/h)+r*N*.6+.006*_r(V*17+(x>0?0:2))),f.push(x<0?-A:A,R,V),u.push(x/a[0]+.5,(T+.9)/a[1])}for(let m=0;m<c;m++)for(let p=0;p<52;p++){let T=m*53+p,x=T+52+1;d.push(T,x,T+1,T+1,x,x+1)}let g=new Te;g.setAttribute("position",new Be(new Float32Array(f),3)),g.setAttribute("uv",new Be(new Float32Array(u),2)),g.setIndex(d),g.computeVertexNormals();let y=new Rt(g,e.clone());return y.material.side=Ee,y}var ad=({put:i,box:t,turn:e,pad:n})=>s=>{let r=new Pt;r.add(ae(1.24,1.92,!1,.6));for(let c of[-1,1])for(let h of[-1,1])i(r,e([[0,0],[.034,0,.01],[.046,.16],[0,.16]],s.leg,18),c*.5,0,h*.84);i(r,t(1.16,.16,1.86,.035,s.frame),0,.22,0),i(r,t(1.1,.2,1.78,.06,s.linen),0,oo-.1,0),i(r,n(.86,.5,.24,s.pillow),0,oo+.115,-.64,{r:[-Pi/2+.3,0,0]}),s.head(r),s.foot?.(r);let o=c=>{let h=new Pt;return h.userData.live=!0,i(h,sd(c?.055:-.34,1.06,s.quilt,{body:c,puff:s.puff??.012,uv:s.uv})),i(h,sd(c?.04:-.355,c?.19:-.19,s.fold,{body:c,lift:(s.puff??.012)+.01,puff:.003,side:.185})),r.add(h),h},a=o(!1),l=o(!0);return s.extra&&s.extra(a),l.visible=!1,r.userData.tuck=(c,h=0)=>{a.visible=!c,l.visible=!!c;let f=c?Fa(.35,1,bs(c))+h*.022:1;l.scale.y=f,l.position.y=(oo+.05)*(1-f)},r};function cd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Te,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=ld(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let g=ld(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ld(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Be(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let y=h.getComponent(u,g);a.setComponent(u+f,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ao=new z;function Xn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ao.copy(t),ao[n]=0,ao.normalize();let c=.5*o/(o+a),h=1-ao.angleTo(i)/l;return Math.sign(ao[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ba=class extends Ei{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,g=new z,y=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),u[p+0]=Xn(g,l,"z","y",r,n),u[p+1]=1-Xn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-Xn(g,l,"z","y",r,n),u[p+1]=1-Xn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-Xn(g,l,"x","z",r,t),u[p+1]=Xn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-Xn(g,l,"x","z",r,t),u[p+1]=1-Xn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-Xn(g,l,"x","y",r,t),u[p+1]=1-Xn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=Xn(g,l,"x","y",r,t),u[p+1]=1-Xn(g,l,"y","x",r,e);break}}};var hd=7,Ji=()=>(hd=hd*16807%2147483647)/2147483647,wn=(i,t,e,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new Cn(r);return o.colorSpace=Je,o.wrapS=o.wrapT=hs,o.repeat.set(n,s),o.anisotropy=4,o},Uh=(i,t,e,n,s,r)=>{i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle=s;for(let o=0;o<r;o++){let a=Ji()*e,l=Ji()*6;i.globalAlpha=.1+Ji()*.22,i.lineWidth=.8+Ji()*2,i.beginPath(),i.moveTo(0,a);for(let c=0;c<=t;c+=16)i.lineTo(c,a+Math.sin(c/t*6.283+l)*4);i.stroke()}i.globalAlpha=1},Th=(i,t)=>wn(128,128,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let r=0;r<n;r+=4)for(let o=0;o<s;o+=4)(r+o)/4%2<1&&(e.globalAlpha=.12+Ji()*.2,e.fillRect(r,o,4,4))},3,2),Ie=!1,Ah={},an=(i,t)=>{var e;return Ah[e=(Ie?"r:":"")+i]??(Ah[e]=(()=>{let{userData:n,...s}=t(),r=new On({roughness:.68,...s});return n&&(r.userData=n),r})())},De=()=>Ie?Me.wood():an("wood",()=>({map:wn(256,256,(i,t,e)=>Uh(i,t,e,"#e2a257","#a8662a",46)),roughness:.5})),Nh=()=>Ie?Me.dark():an("dark",()=>({map:wn(128,128,(i,t,e)=>Uh(i,t,e,"#94602f","#5f3a18",26))})),le=(i,t=.62)=>an(i+t,()=>({color:i,roughness:t})),zy=[];var Ch={},ky=(i,t=.012)=>{let e=Ch[t]??(Ch[t]=(()=>{let s=new Ve({color:5911064,side:Ye});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position+normalize(normal)*${t};`)},s.customProgramCacheKey=()=>"ln"+t,s})()),n=new Rt(i.geometry,e);return i.add(n),zy.push(n),i},mt=(i,t,e=0,n=0,s=0,r={})=>{if(t.position.set(e,n,s),t.castShadow=!r.ns,t.receiveShadow=!0,r.r&&t.rotation.set(...r.r),Ie){let o=t.material.userData.uv;o&&(t.geometry=Kf(t.geometry,o))}else r.nl||ky(t,r.t);return i.add(t),t},Kt=(i,t,e,n,s)=>new Rt(new Ba(i,t,e,n<.016?1:n<.031?2:n<.05?3:5,Math.min(n,i/2.01,t/2.01,e/2.01)),s),me=(i,t,e=40)=>{let n=[];return i.forEach(([s,r,o=0],a)=>{let l=i[a-1],c=i[a+1];if(!o||!l||!c)return n.push(new St(s,r));let h=new St(s,r),f=new St(l[0],l[1]).sub(h),u=new St(c[0],c[1]).sub(h);f.setLength(Math.min(o,f.length()/2)),u.setLength(Math.min(o,u.length()/2));for(let d=0;d<=6;d++){let g=d/6,y=(1-g)*(1-g),m=g*g;n.push(new St(s+f.x*y+u.x*m,r+f.y*y+u.y*m))}}),new Rt(new ma(n,e),t)},mn=(i,t,e,n=24)=>new Rt(new ps(new Zi(i.map(s=>new z(...s))),n,t,10),e),lo=(i,t,e,n,s,r=1)=>{let o=me([[0,0],[.055,0,.02],[.075,.03,.03],[.078,.125,.008],[.066,.125,.008],[.062,.1],[0,.1]].map(l=>l.map(c=>c*r)),le(s,.4),28);mt(i,o,t,e,n,{t:.007}),mt(i,new Rt(new Qe(.036*r,.012*r,8,20),le(s,.4)),t+.083*r,e+.065*r,n,{t:.006});let a=me([[0,.103*r],[.064*r,.103*r]],le("#5b3216",.3),24);a.material.side=Ee,mt(i,a,t,e,n,{nl:1,ns:1})},Ss=(i,t,e,n)=>{let r=[],o=[];for(let h of[1,-1])for(let f=0;f<=18;f++)for(let u=0;u<=18;u++){let d=f/18*2-1,g=u/18*2-1,y=Math.pow(Math.max(0,(1-d*d)*(1-g*g)),.36),m=1-.07*(1-d*d)*Math.abs(g)**3,p=1-.07*(1-g*g)*Math.abs(d)**3;r.push(d*i/2*p,g*t/2*m,h*e/2*y)}let a=19,l=a*a;for(let h=0;h<2;h++)for(let f=0;f<18;f++)for(let u=0;u<18;u++){let d=h*l+f*a+u;h?o.push(d,d+1,d+a,d+1,d+a+1,d+a):o.push(d,d+a,d+1,d+1,d+a,d+a+1)}let c=new Te;return c.setAttribute("position",new pe(r,3)),c.setAttribute("uv",new pe(r.length/3*2,2).copyArray(r.filter((h,f)=>f%3<2).map(h=>h*2))),c.setIndex(o),c.computeVertexNormals(),new Rt(c,n)},dd=()=>Ie?Me.plaid():an("plaid",()=>({map:wn(128,128,(i,t,e)=>{i.fillStyle="#f3ead3",i.fillRect(0,0,t,e),i.fillStyle="#8a9d5f",i.globalAlpha=.55;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)},2,2)}));function Ph(i,t,e,n){let s=i.userData.light=new ys(n||(e?16757865:16761994),e?10:3.6,12,1.45),r=wh(e?2.1:1.7);s.position.set(0,1.58,.02),r.position.copy(s.position),s.shadow.mapSize.set(1024,1024),s.shadow.radius=6,s.shadow.bias=-.002,s.shadow.normalBias=.03,s.shadow.camera.near=.12,s.castShadow=!0,s.visible=r.visible=!1,i.add(s,r);let o=s.intensity;i.userData.night=a=>{s.visible=r.visible=!!a,s.intensity=o*a,r.material.opacity=a,t.castShadow=!a,t.material.emissive.set(a?16758886:0),t.material.emissiveIntensity=.85*a,t.material.needsUpdate=!0}}var Rh={},pd=()=>{};function Ih(i,t){return i?Rh[i]??(Rh[i]=(()=>{let e=new _a().load(`img/room/${i}.webp`,()=>pd());e.colorSpace=Je,e.anisotropy=8;let n={"sweets-frame":[.165,.125,.67,.75],"studio-frame":[.105,.085,.79,.83]}[i];return n&&(e.offset.set(n[0],n[1]),e.repeat.set(n[2],n[3])),e})()):null}var md=(i,t)=>wn(128,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.strokeStyle=t,e.lineWidth=5,e.beginPath(),e.moveTo(64,0),e.lineTo(64,s),e.stroke(),e.lineWidth=2.5;for(let r=30;r<s;r+=30)for(let o of[-1,1])e.beginPath(),e.moveTo(64,r),e.lineTo(64+o*60,r-34),e.stroke()}),co=.47,Vy=.44,Hy=i=>i*i,Lh=i=>ad({put:mt,box:Kt,turn:me,pad:Ss})(i),Sn={rug(){let i=new Pt,t=Ie?Me.rug():an("rug",()=>({map:wn(512,512,(r,o)=>{r.fillStyle="#d9aa6c",r.fillRect(0,0,o,o),r.strokeStyle="#a87438",r.lineWidth=2,r.globalAlpha=.45;for(let a=10;a<256;a+=9)r.beginPath(),r.arc(256,256,a,0,7),r.stroke();r.globalAlpha=1,r.strokeStyle="#fbefd6",r.lineWidth=9,r.setLineDash([26,18]),r.beginPath(),r.arc(256,256,226,0,7),r.stroke()}),roughness:.95})),e=me([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],t,64),n=e.geometry.attributes.uv,s=e.geometry.attributes.position;for(let r=0;r<n.count;r++)n.setXY(r,.5+s.getX(r)/2,.5+s.getZ(r)/2);return mt(i,e,0,0,0,{ns:1}),e.scale.set(1.5,1,1.05),Ie&&i.add(ae(3,2.1,!0,.4,.1)),i},sofa(){let i=new Pt,t=Ie?Me.cloth(14725756):an("sofa",()=>({map:Th("#dfb27a","#b98549"),roughness:.9})),e=Ie?Me.cloth(16445660):an("seat",()=>({map:Th("#f3e4c8","#d5bd92"),roughness:.9}));mt(i,Kt(2.05,.13,.86,.05,De()),0,.17,0);for(let n of[-.85,.85])for(let s of[-.3,.3])mt(i,me([[0,0],[.05,0,.02],[.06,.12,.01],[0,.12]],De(),20),n,0,s);mt(i,Kt(1.98,.86,.3,.15,t),0,.66,-.3,{r:[-.1,0,0]});for(let n of[-1.03,1.03])mt(i,Kt(.32,.56,.9,.155,t),n,.46,.02);for(let n of[-.44,.44])mt(i,Kt(.86,.2,.68,.085,e),n,co-.1,.1);for(let n of[-.5,0,.5])mt(i,new Rt(new Ai(.03,14,10),t),n,.86,-.155,{t:.007});return mt(i,Ss(.46,.42,.2,dd()),-.7,.7,.04,{r:[-.22,.25,.12]}),Ie&&i.add(ae(2.3,.95,!1,.6)),mt(i,Ss(.44,.4,.2,Ie?Me.cloth(13595730):le("#d9704a",.85)),.7,.69,.04,{r:[-.22,-.25,-.12]}),i},table(){let i=new Pt;return Ie&&i.add(ae(.68,.68,!0,.55)),mt(i,me([[0,0],[.34,0,.03],[.34,.06,.04],[.12,.1,.03],[.075,.17,.03],[.1,.3,.05],[.07,.44,.03],[.12,.53,.02],[0,.53]],De()),0,0,0),mt(i,me([[0,.53],[.56,.53,.03],[.56,.61,.03],[0,.61]],De(),56),0,0,0),i},snack(){let i=new Pt;mt(i,me([[0,0],[.17,0,.02],[.26,.03,.01],[.25,.037,.01],[.16,.015],[0,.015]],le("#f6ecd6",.4)),0,0,0,{t:.007});let t=new Pt;t.userData.live=!0,lo(t,0,0,0,"#f7eedb"),t.position.set(-.09,.018,.03),i.add(t),i.userData.cup=t;let e=(n,s,r)=>{let l=[],h=[[0,0]];for(let g=0;g<=8;g++){let y=-.42+.84*g/8;h.push([Math.cos(y)*.23,Math.sin(y)*.23])}for(let g=1;g<h.length-1;g++)l.push(h[0],h[g+1],h[g]);let f=[];for(let g of l)f.push(g[0],s,g[1]);for(let g=0;g<h.length;g++){let y=h[g],m=h[(g+1)%h.length];f.push(y[0],0,y[1],y[0],s,y[1],m[0],0,m[1],m[0],0,m[1],y[0],s,y[1],m[0],s,m[1])}let u=new Te;u.setAttribute("position",new pe(f,3)),u.computeVertexNormals();let d=new Rt(u,le(r,.8));d.material.side=Ee,mt(i,d,0,.018+n,-.02,{nl:1,r:[0,-.5,0]})};return e(0,.035,"#f2c65c"),e(.035,.03,"#fff6e6"),e(.065,.035,"#f2c65c"),e(.1,.022,"#fff6e6"),mt(i,new Rt(new Ai(.03,16,12),le("#dc4638",.35)),.13,.168,.05,{t:.006}),i},shelf(){let i=new Pt,t=.98,e=1.95,n=.4;mt(i,Kt(t,e,.05,.02,Nh()),0,e/2+.08,-n/2+.03);for(let r of[-1,1])mt(i,Kt(.08,e,n,.035,De()),r*(t/2-.04),e/2+.08,0);for(let r of[.12,.76,1.38,e+.04])mt(i,Kt(t-.02,.08,n,.035,De()),0,r,0);for(let r of[-.36,.36])mt(i,Kt(.12,.1,.2,.03,De()),r,.05,.05);let s=-.36;for(let[r,o,a]of[[.1,.36,"#8a9d5f"],[.11,.42,"#d9785a"],[.1,.37,"#f1e4c8"],[.1,.32,"#8a9d5f"],[.07,.28,"#f1e4c8"]])mt(i,Kt(r,o,.24,.015,le(a)),s+r/2,1.42+o/2,.02,{t:.008}),s+=r+.006;return mt(i,me([[0,0],[.075,0,.02],[.08,.16,.03],[.055,.19,.01],[.06,.23,.01],[0,.23]],le("#f6ecd6",.45),24),.3,1.42,.02,{t:.008}),lo(i,-.28,.8,.04,"#f6ecd6",1.35),lo(i,-.02,.8,.04,"#d9785a",1.35),["#f1e4c8","#e3cfa6","#8a9d5f"].forEach((r,o)=>mt(i,Kt(.26,.062,.2,.012,le(r)),.27,.835+o*.066,.03,{t:.008})),Ie?(i.add(ae(1,.42,!1,.6)),Ky(i)):mt(i,Kt(.56,.3,.26,.07,an("bsk",()=>({map:Th("#d49a55","#8f5a26")}))),0,.31,.03),i},window(i,t=De()){let e=new Pt,n=1.45,s=1.5,r=.13,o=Ih(i),a=Ie?new Rt(new en(n-.1,s-.1),new Ve({map:o||ro(!1),toneMapped:!1})):new Rt(new en(n-.1,s-.1),new Ve({map:wn(256,256,(l,c,h)=>{let f=l.createLinearGradient(0,0,0,h);f.addColorStop(0,"#9fd4f3"),f.addColorStop(1,"#dff2fb"),l.fillStyle=f,l.fillRect(0,0,c,h),l.fillStyle="#fff";for(let[u,d,g]of[[60,70,18],[82,62,24],[106,72,18],[170,150,18],[194,142,25],[220,152,17]])l.beginPath(),l.arc(u,d,g,0,7),l.fill()})}));a.position.set(0,s/2,.012),e.add(a),e.userData.night=l=>{$y(e)||a.material.color.set(l?3491196:16777215)},e.userData.real=Ie,Ie&&Oh.sweets.view(e,a,o);for(let l of[-1,1])mt(e,Kt(r,s,.13,.045,t),l*(n/2-r/2),s/2,.05);for(let l of[r/2,s-r/2])mt(e,Kt(n,r,.13,.045,t),0,l,.05);return mt(e,Kt(.075,s-.1,.09,.03,t),0,s/2,.05),mt(e,Kt(n-.1,.075,.09,.03,t),0,s/2,.052),mt(e,Kt(n+.2,.1,.26,.04,t),0,-.03,.1),e},frame(i,t=De()){let e=new Pt;if(Ie){let a=ae(.8,1,!1,.3,.09);a.rotation.set(0,0,0),a.position.set(.02,-.04,.004),e.add(a)}let n=.8,s=1,r=.11,o=new Rt(new en(n-.1,s-.1),new On({roughness:.9,map:Ih(i)||wn(280,360,(a,l,c)=>{a.fillStyle="#f8edd6",a.fillRect(0,0,l,c),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#f1e6cb",a.beginPath(),a.ellipse(136,272,98,20,0,0,7),a.fill(),a.stroke(),a.beginPath(),a.arc(205,205,30,0,7),a.lineWidth=24,a.stroke(),a.strokeStyle="#d9643f",a.lineWidth=11,a.stroke(),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#d9643f",a.beginPath(),a.moveTo(62,166),a.lineTo(206,166),a.bezierCurveTo(206,240,180,266,134,266),a.bezierCurveTo(88,266,62,240,62,166),a.fill(),a.stroke(),a.fillStyle="#6a3a1c",a.beginPath(),a.ellipse(134,166,72,14,0,0,7),a.fill(),a.stroke(),a.lineWidth=9,a.lineCap="round";for(let h of[112,152])a.beginPath(),a.moveTo(h,132),a.bezierCurveTo(h-22,112,h+22,98,h,76),a.stroke()})}));o.position.z=.02,e.add(o);for(let a of[-1,1])mt(e,Kt(r,s,.08,.03,t),a*(n/2-r/2),0,.04);for(let a of[-1,1])mt(e,Kt(n,r,.08,.03,t),0,a*(s/2-r/2),.04);return e},lamp(){let i=new Pt;mt(i,me([[0,0],[.2,0,.03],[.2,.05,.03],[.05,.09,.02],[.03,.13,.02],[.027,1.45],[0,1.45]],De(),32),0,0,0),Ie&&i.add(ae(.4,.4,!0,.55,.14));let t=me([[.27,1.38],[.17,1.8],[.155,1.8],[.255,1.38],[.27,1.38]],(Ie?Me.cloth(16510678):le("#f7e8cc",.85)).clone(),40);return mt(i,t,0,0,0),t.userData.live=!0,t.material.side=Ee,Ph(i,t,Ie),i},plant(i){let t=new Pt;Ie&&t.add(ae(.44,.44,!0,.6)),i?i.pot(t):mt(t,me([[0,0],[.16,0,.03],[.215,.32],[.25,.32,.02],[.25,.42,.03],[.2,.42,.01],[.19,.38],[0,.38]],le(Ie?"#bf7a55":"#cd7340",.8),36),0,0,0);let e=i?i.leaf():an("leaf",()=>({map:md("#86a058","#b5c981"),roughness:.55}));for(let[n,s,r,o]of[[0,.1,1,.36],[1.3,.62,.66,.31],[2.9,.6,.7,.31],[4.3,.66,.64,.3],[5.4,.5,.72,.3]]){let c=[],h=[],f=[];for(let y of[1,-1])for(let m=0;m<=16;m++)for(let p=0;p<=8;p++){let T=m/16,x=p/8*2-1,_=o/2*Math.pow(Math.sin(Math.PI*Math.pow(T,.78)),.85)+.012*(1-T),D=s*(.35+T*.9),A=.01*Math.sqrt(Math.max(0,1-x*x));c.push(_*x,r*T*Math.cos(D*.8),r*T*Math.sin(D)*.9+.1*x*x*_*4*.5+y*A),h.push(p/8,T)}let u=9,d=17*u;for(let y=0;y<2;y++)for(let m=0;m<16;m++)for(let p=0;p<8;p++){let T=y*d+m*u+p;y?f.push(T,T+u,T+1,T+1,T+u,T+u+1):f.push(T,T+1,T+u,T+1,T+u+1,T+u)}let g=new Te;g.setAttribute("position",new pe(c,3)),g.setAttribute("uv",new pe(h,2)),g.setIndex(f),g.computeVertexNormals(),mt(t,new Rt(g,e),0,.36,0,{r:[0,n,0],t:.009})}return t}},gd=()=>an("gold",()=>({color:16171086,roughness:.27,metalness:.22,emissive:8012800,emissiveIntensity:.35})),za=(i,t,e)=>{let n=i*.52,s=Math.PI/5,r=10,o=60,a=[],l=[];for(let f of[1,-1])for(let u=0;u<=r;u++)for(let d=0;d<=o;d++){let g=d/o*Math.PI*2,y=Math.abs((g/(2*s)+.5)%1-.5)*2*s,m=Math.min(s,Math.sqrt(y*y+.016)),p=i*n*Math.sin(s)/(i*Math.sin(m)+n*Math.sin(s-m)),T=Math.sin(u/r*Math.PI/2);a.push(Math.sin(g)*p*T,Math.cos(g)*p*T,f*t*Math.cos(u/r*Math.PI/2))}let c=(r+1)*(o+1);for(let f=0;f<2;f++)for(let u=0;u<r;u++)for(let d=0;d<o;d++){let g=f*c+u*(o+1)+d,y=g+o+1;f?l.push(g,g+1,y,g+1,y+1,y):l.push(g,y,g+1,g+1,y,y+1)}let h=new Te;return h.setAttribute("position",new pe(a,3)),h.setAttribute("uv",new pe(new Float32Array(a.length/3*2),2)),h.setIndex(l),h.computeVertexNormals(),new Rt(h,e)},Pn=(i,t,e=20)=>new Rt(new Ai(i,e,Math.round(e*.7)),t),ka=(i,t,e,n,s,r,o)=>{for(let a=0;a<s;a++){let l=a/s*6.283+.4,c=a%2?.75:.35,h=Pn(1,le(o,.55),12);h.scale.set(r*.26,r*.5,r*.07);let f=new Pt;h.position.y=r*.5,f.add(h),h.castShadow=h.receiveShadow=!0,f.position.set(t,e,n),f.rotation.set(0,l,0);let u=new Pt;u.rotation.x=c,f.remove(h),u.add(h),f.add(u),i.add(f)}},yr=(i,t,e,n,s,r,o=.12,a=0)=>{let l=new Pt;l.position.set(t,e,n),l.rotation.set(o*Math.cos(a),0,-o*Math.sin(a)),mt(l,mn([[0,0,0],[.008,s*.5,0],[0,s,0]],.007,le("#7f9a55"),6));for(let c=0;c<6;c++){let h=c/6*6.283,f=Pn(1,le(r,.7),7);f.scale.set(.034,.012,.022),mt(l,f,Math.cos(h)*.036,s+.008,Math.sin(h)*.036,{r:[0,-h,.25]})}mt(l,Pn(.021,le("#eebb48",.7),8),0,s+.014,0),i.add(l)},Va=(i,t,e,n=gd(),s=Nh())=>{let r=new Pt;r.position.set(t,.042,.16),r.scale.setScalar(e),mt(r,Kt(.2,.055,.16,.012,s),0,.028,0),mt(r,Kt(.15,.035,.12,.01,s),0,.07,0),mt(r,me([[0,.085],[.062,.085,.01],[.055,.105,.01],[.018,.135,.02],[.018,.165,.01],[.032,.175,.01],[.03,.19,.01],[.075,.215,.03],[.125,.3,.03],[.133,.4],[.142,.408,.006],[.136,.418,.006],[.122,.41],[.11,.3],[0,.24]],n,36));for(let a of[-1,1])mt(r,mn([[a*.128,.385,0],[a*.185,.4,0],[a*.205,.345,0],[a*.165,.285,0],[a*.1,.262,0]],.0125,n,20));let o=za(.042,.012,n);mt(r,o,0,.33,.128,{r:[-.12,0,0]}),i.add(r)},Dh=(i,t)=>{let e=new Pt;for(let s of[-.42,.42])mt(e,mn([[s,0,0],[s,0,.36]],.018,i,4));mt(e,mn([[-.64,0,.36],[0,0,.36],[.64,0,.36]],.028,i,8));for(let s of[-.64,.64])mt(e,Pn(.036,i,14),s,0,.36);let n=[[-.42,.62],[0,.92],[.42,.46]].map(([s,r],o)=>{let a=new Pt;return a.userData.live=!0,a.position.set(s,-.02,.36),t(a,r,o),a.rotation.y=[.35,-.25,.5][o],e.add(a),a});return e.userData.wind=0,e.userData.sway=s=>{let r=e.userData.wind;n.forEach((o,a)=>{o.rotation.z=Math.sin(s*.8+a*1.7)*.035+Math.sin(s*4.2+a*.9)*.16*r,o.rotation.y=[.35,-.25,.5][a]+Math.sin(s*.5+a*2.1)*.35+Math.sin(s*2.6+a)*.7*r})},e};Object.assign(Sn,{trophy(){let i=new Pt,t=ae(1.5,.16,!1,.34,.12);t.rotation.set(0,0,0),t.position.set(0,-.05,.004),i.add(t),mt(i,Kt(1.55,.085,.3,.04,De()),0,0,.15);for(let e of[-.55,.55])mt(i,Kt(.05,.15,.18,.02,De()),e,-.1,.1);return Va(i,-.48,1.12),Va(i,-.02,.82),mt(i,me([[0,0],[.075,0,.02],[.095,.13,.02],[.083,.13,.01],[.075,.11],[0,.11]],le("#f4ead6",.45),28),.48,.042,.16),ka(i,.48,.14,.16,7,.21,"#7f9c58"),i},mobile(){return Dh(De(),(i,t)=>{mt(i,mn([[0,0,0],[0,-t+.12,0]],.006,Nh(),2)),mt(i,za(.155,.052,an("star",()=>({color:16763733,roughness:.38,emissive:9064960,emissiveIntensity:.38}))),0,-t,0)})},chest(){let i=new Pt,t=1.42,e=.5,n=.42;i.add(ae(t,n,!1,.6));for(let o of[-1,1])for(let a of[-1,1])mt(i,me([[0,0],[.028,0,.01],[.04,.13],[0,.13]],De(),16),o*(t/2-.1),0,a*(n/2-.08));mt(i,Kt(t,e,n,.05,De()),0,.12+e/2,0),mt(i,Kt(t+.06,.05,n+.05,.024,De()),0,.12+e+.015,0);for(let o of[-1,1])for(let a of[0,1])mt(i,Kt(t/2-.07,e/2-.055,.03,.014,De()),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.005),mt(i,Pn(.021,le("#f1e2c4",.4),14),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.035);let s=.12+e+.04;mt(i,me([[0,0],[.055,0,.02],[.088,.08,.04],[.04,.17,.03],[.05,.21,.01],[.042,.21,.01],[.03,.17],[0,.1]],le("#8fa7a0",.35),30),-.46,s,.02),yr(i,-.47,s+.15,.02,.2,"#fbf3e4",.22,1.2),yr(i,-.45,s+.15,.03,.25,"#e79a7c",.1,3.2),yr(i,-.46,s+.15,.01,.17,"#fbf3e4",.38,5);let r=new Pt;r.position.set(.42,s,.02),r.rotation.y=.35,mt(r,Kt(.24,.15,.2,.014,le("#f0dcc0",.8)),0,.075,0),mt(r,Kt(.25,.045,.21,.012,le("#e8cfae",.8)),0,.165,0),mt(r,Kt(.045,.19,.214,.008,le("#cf6f50",.6)),0,.096,0);for(let o of[-1,1])mt(r,new Rt(new Qe(.034,.011,8,20),le("#cf6f50",.6)),o*.036,.205,0,{r:[.5,0,o*.5]});return i.add(r),i},desk(i={}){let t=i.wood||De(),e=i.body||le("#f3ead9",.45),n=i.mic||le("#6d5140",.45),s=new Pt,r=1.4,o=.62,a=.72;s.add(ae(r,o,!1,.42)),mt(s,Kt(r,.06,o,.028,t),0,a,0);for(let m of[-1,1])for(let p of[-1,1])mt(s,me([[0,0],[.022,0,.008],[.036,a-.03],[0,a-.03]],i.leg||t,18),m*(r/2-.09),0,p*(o/2-.08));mt(s,Kt(.42,.17,o-.1,.02,t),.42,a-.11,0),mt(s,Kt(.36,.115,.025,.012,t),.42,a-.112,o/2-.045),mt(s,Pn(.018,i.knob||le("#f1e2c4",.4),14),.42,a-.112,o/2-.022);let l=a+.03;mt(s,Kt(.25,.018,.17,.008,e),-.06,l+.009,-.15),mt(s,Kt(.05,.14,.03,.012,e),-.06,l+.07,-.17),mt(s,Kt(.72,.44,.045,.03,e),-.06,l+.3,-.14);let c=an("screen"+(i.id||""),()=>({roughness:.35,emissive:16777215,emissiveIntensity:.25,map:wn(384,224,i.screen||((m,p,T)=>{let x=m.createLinearGradient(0,0,0,T);x.addColorStop(0,"#cfe6df"),x.addColorStop(1,"#f8ecd0"),m.fillStyle=x,m.fillRect(0,0,p,T),m.fillStyle="#a9c487",m.beginPath(),m.ellipse(110,250,190,90,0,0,7),m.fill(),m.fillStyle="#8fb06f",m.beginPath(),m.ellipse(300,260,180,80,0,0,7),m.fill(),m.fillStyle="#fff7e2",m.beginPath(),m.arc(292,62,26,0,7),m.fill(),m.fillStyle="rgba(255,255,255,.88)",m.beginPath(),m.roundRect(22,24,112,120,12),m.fill(),m.fillStyle="#d58a68";for(let _=0;_<4;_++)m.beginPath(),m.roundRect(36,42+_*25,[84,60,74,48][_],9,4),m.fill()}))}));c.emissiveMap=c.map,s.userData.live2=m=>{c.emissiveIntensity=m},mt(s,new Rt(new en(.66,.38),c),-.06,l+.3,-.1155,{ns:1}),mt(s,Kt(.4,.018,.14,.008,i.body||le("#f3ead9",.5)),-.08,l+.009,.11);let h=an("keys"+(i.id||""),()=>({roughness:.6,map:wn(256,96,(m,p,T)=>{m.fillStyle=i.keys?.[0]||"#e6d9c0",m.fillRect(0,0,p,T);for(let x=0;x<4;x++)for(let _=0;_<12;_++)m.fillStyle=(_*7+x*3)%11===0?i.keys?.[1]||"#a9bd86":i.keys?.[2]||"#fffaf0",m.beginPath(),m.roundRect(5+_*20.7,5+x*22.6,17,18,4),m.fill()})}));mt(s,new Rt(new en(.375,.118),h),-.08,l+.0195,.11,{r:[-Math.PI/2,0,0],ns:1}),mt(s,Kt(.055,.026,.085,.013,i.body||le("#fffaf0",.4)),.2,l+.013,.12),mt(s,me([[0,0],[.068,0,.01],[.068,.018,.008],[.012,.028,.01],[.009,.17],[0,.17]],n,28),-.5,l,.08);let f=new Pt;if(f.position.set(-.5,l+.235,.08),f.rotation.set(-.3,.5,0),mt(f,me([[0,-.085],[.034,-.08,.01],[.036,.012],[0,.012]],n,26)),mt(f,me([[.04,.01],[.042,.022,.004],[.036,.022]],i.gold||gd(),26)),mt(f,me([[0,.088],[.028,.082,.02],[.039,.05,.02],[.036,.022],[0,.022]].reverse(),an("mesh",()=>({color:14273976,roughness:.4,metalness:.4})),26)),s.add(f),i.mug){let m=new Pt;i.mug(m),m.position.set(.34,l,.1),s.add(m)}else lo(s,.34,l,.1,"#d9785a",.95);let u=le("#fff3dc",.6).clone();mt(s,me([[0,0],[.06,0,.01],[.064,.022,.006],[.05,.026]],i.gold||t,28),.54,l,-.12);let d=me(Array.from({length:19},(m,p)=>{let T=p/18*Math.PI,x=-Math.cos(T);return[Math.sin(T)*.092*(1-.13*x),.125+x*.118]}),u,30);mt(s,d,.54,l+.012,-.12);let g=new ys(16760954,3.2,6,1.6),y=wh(.95);return g.position.set(.54,l+.3,.12),y.position.set(.54,l+.13,-.12),g.visible=y.visible=!1,s.add(g,y),s.userData.night=m=>{g.visible=y.visible=!!m,g.intensity=3.4*(m||0),y.material.opacity=m,u.emissive.set(m?16761466:0),u.emissiveIntensity=.95*(m||0),c.emissiveIntensity=m===1?.5:.25},s},chair(){let i=new Pt,t=Me.cloth(11911311);i.add(ae(.44,.44,!0,.5,.16));for(let e of[-1,1])for(let n of[-1,1])mt(i,mn([[e*.2,0,n*.2],[e*.15,.42,n*.15]],.021,De(),4));mt(i,me([[0,.4],[.235,.4,.02],[.24,.445,.02],[0,.445]],De(),40)),mt(i,me([[0,.44],[.2,.44,.02],[.222,.475,.03],[.19,.505,.03],[0,.512]],t,40));for(let e of[-.13,0,.13])mt(i,mn([[e,.43,.19],[e*1.12,.8,.265]],.013,De(),4));mt(i,mn([[-.215,.8,.2],[-.12,.815,.262],[0,.82,.28],[.12,.815,.262],[.215,.8,.2]],.032,De(),24));for(let e of[-1,1])mt(i,Pn(.032,De(),12),e*.215,.8,.2);return i},bed(){let i=De(),t=Me.cloth(16512230);return Lh({frame:i,leg:i,quilt:dd(),uv:[1.12,1.12],fold:Me.cloth(16182486),linen:t,pillow:t,head(e){for(let n of[-.55,.55])mt(e,me([[0,0],[.036,0,.01],[.04,1.04],[0,1.04]],i,22),n,0,-.93),mt(e,Pn(.052,i,18),n,1.07,-.93);mt(e,mn([[-.55,.93,-.93],[-.28,1.02,-.93],[0,1.05,-.93],[.28,1.02,-.93],[.55,.93,-.93]],.036,i,30)),mt(e,Kt(1.1,.07,.045,.018,i),0,.5,-.93);for(let n=-3;n<=3;n++)mt(e,mn([[n*.138,.5,-.93],[n*.138,1.04-Hy(n)*.013,-.93]],.017,i,4))},foot(e){for(let n of[-.55,.55])mt(e,me([[0,0],[.034,0,.01],[.036,.55],[0,.55]],i,20),n,0,.93),mt(e,Pn(.044,i,16),n,.575,.93);mt(e,Kt(1.1,.065,.045,.018,i),0,.5,.93),mt(e,Kt(1.1,.055,.04,.016,i),0,.32,.93)},extra(e){mt(e,Ss(.36,.3,.15,Me.cloth(13595730)),.2,Vy+.17,-.43,{r:[-1.02,0,.18]})}})},stool(i=13595730,t=De()){let e=new Pt;e.add(ae(.4,.4,!0,.55,.16));for(let n=0;n<3;n++){let s=n/3*6.283+.5;mt(e,mn([[Math.cos(s)*.19,0,Math.sin(s)*.19],[Math.cos(s)*.13,.32,Math.sin(s)*.13]],.022,t,4))}return mt(e,me([[0,.3],[.215,.3,.02],[.22,.335,.02],[0,.335]],t,36)),mt(e,me([[0,.33],[.2,.33,.03],[.228,.375,.03],[.19,.43,.05],[0,.44]],Me.cloth(i),40)),mt(e,Pn(.017,le("#f1e2c4",.6),12),0,.438,0),e},stool2(){return Sn.stool(15786694)},nook(i){let t=new Pt,[e,n]=i?.nook||[13620651,16050898];t.add(ae(1.5,1.18,!0,.32,.1));let s=me([[0,0],[1,0,.01],[1,.022,.01],[0,.022]],Me.cloth(e),64);mt(t,s,0,0,0,{ns:1}),s.scale.set(.76,1,.6);let r=new Rt(new Qe(1,.022,8,72),Me.cloth(n));if(mt(t,r,0,.02,0,{r:[Math.PI/2,0,0],ns:1}),r.scale.set(.75,.59,1),i)i.cushion(t);else{let f=Ss(.64,.52,.27,Me.cloth(10334836)),u=f.geometry.attributes.position;for(let d=0;d<u.count;d++){let g=u.getX(d),y=u.getY(d),m=Math.hypot(g,y);u.setZ(d,u.getZ(d)*(1-.45*Math.exp(-m*m/.006))*(1+.05*Math.sin(Math.atan2(y,g)*8)*Math.exp(-m*m/.03)))}f.geometry.computeVertexNormals(),mt(t,f,-.24,.145,-.04,{r:[-Math.PI/2,0,.35]}),mt(t,Pn(.027,le("#f1e2c4",.5),14),-.24,.222,-.04).scale.y=.6}let o=.025;[["#d9785a",.26,.19,.1],["#f1e4c8",.25,.18,-.15],["#8a9d5f",.22,.16,.22]].forEach(([f,u,d,g])=>{let y=new Pt;y.position.set(.42,o,-.18),y.rotation.y=g,mt(y,Kt(u,.042,d,.008,le(f)),0,.021,0),mt(y,Kt(u-.012,.03,d-.004,.003,le("#fbf4e4",.9)),.008,.021,.004),t.add(y),o+=.043});let a=new Pt;a.userData.live=!0,t.userData.book=a,a.position.set(.26,.026,.24),a.rotation.y=-.35;let l=an("page",()=>({roughness:.9,side:Ee,map:wn(256,192,(f,u,d)=>{f.fillStyle="#fdf6e6",f.fillRect(0,0,u,d),f.fillStyle="#bcd3a0",f.beginPath(),f.ellipse(64,170,70,46,0,0,7),f.fill(),f.fillStyle="#f0c14f",f.beginPath(),f.arc(88,56,18,0,7),f.fill(),f.fillStyle="#d9785a",f.fillRect(40,104,34,28),f.beginPath(),f.moveTo(34,106),f.lineTo(57,82),f.lineTo(80,106),f.fill(),f.fillStyle="#b9a48a";for(let g=0;g<6;g++)f.fillRect(150,44+g*20,[80,72,84,60,78,40][g],5)})}));mt(a,Kt(.36,.012,.25,.005,le("#d9785a")),0,.006,0);let c=new en(.34,.235,24,1),h=c.attributes.position;for(let f=0;f<h.count;f++){let u=Math.abs(h.getX(f))/.17;h.setZ(f,.028*Math.sqrt(u)*(1.25-u*.75))}return c.computeVertexNormals(),mt(a,new Rt(c,l),0,.014,0,{r:[-Math.PI/2,0,0]}),t.add(a),t},yarn(){let i=new Pt,t=Me.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=Ee,i.add(ae(.42,.42,!0,.55,.14)),mt(i,me([[0,0],[.17,0,.03],[.225,.25],[.205,.25],[.155,.03],[0,.03]],t,44)),mt(i,new Rt(new Qe(.216,.018,10,52),Me.basket()),0,.252,0,{r:[Math.PI/2,0,0]});let e=n=>an("yarn"+n,()=>({color:n,roughness:1,bumpScale:3,bumpMap:wn(128,128,(s,r,o)=>{s.fillStyle="#777",s.fillRect(0,0,r,o),s.lineWidth=3;for(let a=-20;a<40;a++)s.strokeStyle=a&1?"#fff":"#222",s.beginPath(),s.moveTo(a*8,0),s.lineTo(a*8+64,o),s.stroke()},2,2)}));return[[-.075,.235,.05,.115,"#d98a6c"],[.09,.225,.055,.105,"#f3e6cc"],[.01,.24,-.085,.11,"#98ab70"]].forEach(([n,s,r,o,a],l)=>mt(i,Pn(o,e(a),24),n,s,r,{r:[l,l*2,.4]})),i},flowers(i={}){let t=i.wood||De(),e=new Pt,n=.86,s=.32,r=.24;e.add(ae(n,s,!1,.55));for(let o of[-1,1])for(let a of[.06,.175])mt(e,Kt(n,.105,.03,.012,t),0,a+.02,o*(s/2-.015));for(let o of[-1,1])for(let a of[.06,.175])mt(e,Kt(.03,.105,s-.05,.012,t),o*(n/2-.03),a+.02,0);return mt(e,Kt(n-.07,.03,s-.06,.01,i.soil||le("#6b4a33",1)),0,r-.045,0,{ns:1}),i.bloom?i.bloom(e):[[-.27,"#fbf3e4"],[0,"#e79a7c"],[.27,"#f3d27a"]].forEach(([o,a],l)=>{ka(e,o,.19,0,8,.2,l%2?"#8aa562":"#7a9853");for(let c=0;c<4;c++)yr(e,o+[-.05,.06,.02,-.03][c],.2,[.03,.05,-.05,-.06][c],.19+c*.028+l%2*.02,a,.3,c*1.6+l)}),e}});var Oh={sweets:td({bed:Lh,pad:Ss,desk:i=>Sn.desk(i),flowers:i=>Sn.flowers(i),sprig:ka,flower:yr,put:mt,box:Kt,turn:me,tube:mn,ball:Pn,star:za,mat:an,col:le,tex:wn,cup1:Va,lampOn:Ph,hang:Dh,picture:Ih}),studio:ed({bed:Lh,desk:i=>Sn.desk(i),flowers:i=>Sn.flowers(i),sprig:ka,flower:yr,put:mt,box:Kt,turn:me,tube:mn,ball:Pn,star:za,pad:Ss,mat:an,col:le,tex:wn,cup1:Va,lampOn:Ph,hang:Dh,leafTex:md,plant:i=>Sn.plant(i),window:(i,t)=>Sn.window(i,t),frame:(i,t)=>Sn.frame(i,t)})},Gy=/^art-(mic|moon)$/,Ha=(i,t)=>Oh[(i?.[t]||"").split("-")[0]],Wy={nook:"cushion",yarn:"cushion",stool:"table",stool2:"table",desk:"shelf",chair:"shelf",chest:"trophy",flowers:"plant",bed:"sofa"},Xy=(i,t)=>{let e=Wy[i]||i,n=Ha(t,e),s=t?.[e]||"";if(i==="nook")return Sn.nook(n);if(/^stool/.test(i)){let r=n?.stool;return r?Sn.stool(r[i==="stool"?0:1],n.stoolLeg()):Sn[i]()}return i==="window"?(n||Sn).window(/^out-/.test(t?.out)?t.out:""):i==="frame"?n?n.frame(s):Gy.test(s)?Oh.studio.frame(s):Sn.frame(/^art-/.test(s)?s:""):(n?.[i]||Sn[i])()},Ii=2.95,ud=(i,t,e,n)=>{let s=i/2,r=t/2;return{W:i,D:t,me:[e+.05,.85],place:{rug:[e,0,n,0],sofa:[e-.2,0,-r+.6,0],table:[s-1,0,.45,0],snack:[s-1,.61,.45,.5],shelf:[-s+.23,0,-.35,Math.PI/2],window:[e-.2,1.25,-r,0],frame:[-s,1.75,1.05,Math.PI/2],lamp:[e+1.4,0,-r+.45,0],plant:[-s+.72,0,-r+.6,.4]}}},fi={now:{W:4.8,D:4.8,me:[-.05,1],place:{rug:[.25,0,.55,0],sofa:[.45,0,-1.8,0],table:[1.62,0,-.35,0],snack:[1.62,.61,-.35,.5],shelf:[-2.17,0,-.55,Math.PI/2],window:[.45,1.25,-2.4,0],frame:[-2.4,1.75,.95,Math.PI/2],lamp:[2.02,0,-1.95,0],plant:[-1.68,0,-1.88,.4]}},a:ud(6.4,4.8,-.3,.45),b:ud(7.2,5.4,-.3,.45)};fi.home={...fi.b,place:{...fi.b.place,bed:[-2.95,0,-1.64,0],sofa:[-.12,0,-2.1,0],window:[-.12,1.25,-2.7,0],lamp:[1.38,0,-2.25,0],shelf:[-3.37,0,.17,Math.PI/2],frame:[-3.6,1.75,1.3,Math.PI/2],plant:[-1.82,0,-2.11,.4],trophy:[2.5,1.52,-2.7,0],mobile:[-2.05,2.62,-2.7,0],chest:[2.5,0,-2.44,0],desk:[-3.24,0,1.42,Math.PI/2],chair:[-2.6,0,1.4,Math.PI/2],stool:[2.02,0,1.34,0],stool2:[3.2,0,-.44,.6],nook:[.35,0,2.02,.1],yarn:[1.42,0,2.32,.4],flowers:[2.98,0,2.42,0]}};var qy=fi.now.place;function fd(i){let t=new Map,e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=r=>{for(let o of r.children)if(!o.userData.live)if(o.isMesh&&!o.material.transparent&&!o.children.length){let a=o.material.uuid+o.castShadow;(t.get(a)??t.set(a,[]).get(a)).push(o)}else s(o)};s(i);for(let r of t.values()){if(r.length<2)continue;let o=r.map(l=>{let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let h in c.attributes)["position","normal","uv"].includes(h)||c.deleteAttribute(h);return c.applyMatrix4(n.clone().multiply(l.matrixWorld))}),a=new Rt(cd(o),r[0].material);a.castShadow=r[0].castShadow,a.receiveShadow=!0,r.forEach(l=>l.removeFromParent()),e.push(a)}e.forEach(r=>i.add(r))}function Yy(i){let t=new Pt;i?i(t,-.06):lo(t,0,-.06,0,"#f7eedb");let e=new Pt,n=le("#d9785a");for(let a of[-1,1]){let l=new Pt;l.rotation.z=a*.22,mt(l,Kt(.155,.012,.2,.004,n),a*.078,0,0),mt(l,Kt(.146,.016,.188,.004,le("#fdf6e6",.9)),a*.075,.012,0),e.add(l)}let s=new Pt;mt(s,Kt(.142,.003,.184,.001,le("#fdf6e6",.9)),.073,0,0),s.position.y=.022,e.add(s),e.userData.page=s;let r=new Pt,o=le("#8fa7a0",.4);return mt(r,me([[0,0],[.078,0,.02],[.085,.11,.02],[.07,.125,.01],[.06,.12],[0,.1]],o,28),0,-.06,0),mt(r,mn([[0,-.03,.07],[0,.02,.15],[0,.09,.21]],.014,o,10)),mt(r,me([[0,0],[.036,.012,.004],[.034,.02],[0,.02]],o,18),0,.088,.208,{r:[.75,0,0]}),mt(r,mn([[0,.055,.05],[0,.14,.02],[0,.13,-.09],[0,.01,-.082]],.011,o,18)),r.userData.tip=[0,.1,.225],{cup:t,book:e,can:r}}function Zy(i,t,e){let n=new Pt,s=Ha(e,"wall"),r=Ha(e,"floor"),o=r?r.skirt():De(),a=s?s.wall():Ie?Me.wall():le("#f4e0be",.95),l=r?r.floor():Ie?Me.floor():an("floor",()=>({roughness:.7,map:wn(1024,1024,(y,m,p)=>{let x=p/13;for(let _=0;_<13;_++){let D=-Ji()*300;for(;D<m;){let A=300+Ji()*200;y.save(),y.beginPath(),y.rect(D,_*x,A,x),y.clip(),y.translate(D,_*x),Uh(y,A,x,["#e6b97d","#e0b073","#ebc28a"][Ji()*3|0],"#b67e40",7),y.restore(),y.strokeStyle="#a9713a",y.lineWidth=2.5,y.strokeRect(D,_*x,A,x),D+=A}}})})),c=.12,h=Kt(i+c,.16,t+c,.03,l);mt(n,h,-c/2,-.08,-c/2);let f=h.geometry.attributes.uv,u=h.geometry.attributes.position;for(let y=0;y<f.count;y++)f.setXY(y,u.getX(y)/5+.5,u.getZ(y)/5+.5);let d=Kt(i+c,Ii,c,.03,a),g=Kt(c,Ii,t+c,.03,a);if(mt(n,d,-c/2,Ii/2-.001,-t/2-c/2),mt(n,g,-i/2-c/2,Ii/2-.001,-c/2),s)for(let[y,m]of[[d,"getX"],[g,"getZ"]]){let p=y.geometry.attributes.uv,T=y.geometry.attributes.position;for(let x=0;x<p.count;x++)p.setXY(x,T[m](x)/1.2,T.getY(x)/Ii+.5)}if(mt(n,Kt(i,.14,.05,.02,o),0,.07,-t/2+.02,{t:.008}),mt(n,Kt(.05,.14,t,.02,o),-i/2+.02,.07,0,{t:.008}),Ie&&Jy(n,i,t),Ie){let y=ae(i+.3,t+.3,!1,.34,.9);y.position.set(-.05,-.156,.12),n.add(y)}return n}function _d(i=!1,t=["now"],e=null,n){Ie=i,pd=n||(()=>{});let s=new Pt,r={};for(let c of t)s.add(r[c]=Zy(fi[c].W,fi[c].D,e));let o={};for(let c in fi[t[0]].place)s.add(o[c]=Xy(c,e));let a=i?Yy(Ha(e,"snack")?.mug):null;if(Ie=!1,i)for(let c in o)fd(o[c]);if(i)for(let c in r)fd(r[c]);let l=c=>{for(let h in r)r[h].visible=h===c;for(let h in o){let[f,u,d,g]=fi[c].place[h];o[h].position.set(f,u,d),o[h].rotation.y=g}};return l(t[0]),{g:s,it:o,sh:r,hand:a,size:l,night(c){for(let h in o)o[h].userData.night?.(h==="window"?+c:Math.max(0,+c))},sway(c){for(let h in o)o[h].userData.sway?.(c)}}}var $y=i=>i.userData.real;function Jy(i,t,e){let n=document.createElement("canvas");n.width=4,n.height=64;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,64);r.addColorStop(0,"rgba(60,36,20,0)"),r.addColorStop(.6,"rgba(60,36,20,.10)"),r.addColorStop(1,"rgba(60,36,20,.34)"),s.fillStyle=r,s.fillRect(0,0,4,64);let o=new Cn(n);o.colorSpace=Je;let a=new Ve({map:o,transparent:!0,depthWrite:!1,side:Ee}),l=(u,d,g,y)=>{let m=new Rt(new en(u,d),a);m.position.set(...g),m.rotation.set(...y),m.renderOrder=1,i.add(m)},c=.55,h=Math.PI/2,f=.02;l(t,c,[0,.003,-e/2+c/2-f],[h,0,0]),l(e,c,[-t/2+c/2-f,.0035,0],[h,0,h]),l(Ii,c,[-t/2+c/2-f,Ii/2,-e/2+.003],[0,0,-h]),l(Ii,c,[-t/2+.003,Ii/2,-e/2+c/2-f],[h,-h,0])}function Ky(i){let t=Me.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=Ee;let e=me([[0,0],[.2,0,.03],[.255,.27],[.235,.27],[.185,.03],[0,.03]],t,48);mt(i,e,0,.16,.03),e.scale.set(1.12,1,.6);let n=Me.basket(),s=new Rt(new Qe(.248,.019,10,60),n);mt(i,s,0,.43,.03,{r:[Math.PI/2,0,0]}),s.scale.set(1.12,.6,1);for(let r of[-1,1])mt(i,mn([[r*.285,.42,-.05],[r*.3,.5,-.02],[r*.3,.5,.07],[r*.285,.42,.1]],.014,n),0,0,0)}var Fh=2.79;function yd(i,t,e,n){if(!i)return ae(.62,.42,!0,.62,.2);let s=e/Fh,r=t.g.position;i.scale.setScalar(s*1.25),i.rotation.z=t.g.rotation.y,i.position.set(r.x,n?co+.012:.036,r.z+(n?.12*s:0))}var{sin:xr,cos:ws,hypot:ho,max:Fn,min:vr,abs:xd,PI:Ga}=Math,Ki={rug:"ラグ",sofa:"ソファ",table:"お茶のテーブル",shelf:"本棚",window:"窓",frame:"額の絵",lamp:"フロアランプ",plant:"観葉植物",trophy:"トロフィー棚",mobile:"星のモビール",chest:"チェスト",desk:"配信デスク",chair:"いす",stool:"赤いスツール",stool2:"白いスツール",nook:"絵本コーナー",bed:"ベッド",yarn:"毛糸のかご",flowers:"お花の木箱"},Xe={window:1,frame:1,trophy:1,mobile:1},Es={rug:1},Xa={rug:1,nook:1},qa={snack:"table"},Mr={table:[.56,.56],stool:[.23,.22],stool2:[.23,.22],lamp:[.27,.2],plant:[.36,.27],yarn:[.23,.22],chair:[.25,.25]},Wa={rug:[1.5,1.05],nook:[.76,.6]},jy=2.95;function vd(i,{W:t,D:e}){let n={},s=new fe,r=new fe,o=new hn;for(let x in i){let _=i[x],D=n[x]=new hn;_.updateMatrixWorld(!0),s.copy(_.matrixWorld).invert(),_.traverse(A=>{A.isMesh&&!A.material.transparent&&(A.geometry.boundingBox??A.geometry.computeBoundingBox(),D.union(o.copy(A.geometry.boundingBox).applyMatrix4(r.multiplyMatrices(s,A.matrixWorld))))})}let a=(x,_,D)=>Array.from({length:D},(A,R)=>[ws(R/D*2*Ga)*x,xr(R/D*2*Ga)*_]),l=Object.fromEntries(Object.keys(i).map(x=>{let _=n[x];return[x,Mr[x]?a(Mr[x][0],Mr[x][0],16):Wa[x]?a(...Wa[x],24):[[_.min.x,_.min.z],[_.max.x,_.min.z],[_.max.x,_.max.z],[_.min.x,_.max.z]]]})),c=Object.fromEntries(Object.keys(i).map(x=>{let _=n[x];return[x,Mr[x]||Wa[x]?l[x]:[[_.min.x,_.min.z],[_.max.x,_.min.z],[_.max.x,_.max.z],[_.min.x,_.max.z]]]}));c.plant=[[n.plant.min.x,n.plant.min.z],[n.plant.max.x,n.plant.min.z],[n.plant.max.x,n.plant.max.z],[n.plant.min.x,n.plant.max.z]];let h=Object.fromEntries(Object.keys(i).map(x=>[x,[{f:l[x],a:n[x].min.y,b:n[x].max.y}]]));{let x=n.desk;h.desk=[{f:l.desk,a:x.min.y,b:.8},{f:[[x.min.x,-.2],[x.max.x,-.2],[x.max.x,x.max.z],[x.min.x,x.max.z]],a:.8,b:x.max.y}]}let f=(x,[_,,D,A])=>{let R=ws(A),V=xr(A);return x.map(([S,M])=>[_+S*R+M*V,D-S*V+M*R])},u=(x,_)=>{for(let[D,A]of[[x,_],[_,x]])for(let R=0;R<D.length;R++){let V=D[R],S=D[(R+1)%D.length],M=V[1]-S[1],N=S[0]-V[0],tt=1e9,W=-1e9,H=1e9,E=-1e9;for(let F of D){let I=F[0]*M+F[1]*N;tt=vr(tt,I),W=Fn(W,I)}for(let F of A){let I=F[0]*M+F[1]*N;H=vr(H,I),E=Fn(E,I)}let B=.004*ho(M,N);if(W<=H+B||E<=tt+B)return!1}return!0},d=(x,_)=>{if(_=[..._],Xe[x]){let S=n[x],M=xd(_[3])>.1,N=M?e:t,tt=Fn(-N/2-(M?-S.max.x:S.min.x)+.03,vr(N/2-(M?-S.min.x:S.max.x)-.03,M?_[2]:_[0]));return _[1]=Fn(.2-S.min.y,vr(jy-.02-S.max.y,_[1])),M?[-t/2,_[1],tt,Ga/2]:[tt,_[1],-e/2,0]}let D=1e9,A=-1e9,R=1e9,V=-1e9;for(let[S,M]of f(c[x],_))D=vr(D,S),A=Fn(A,S),R=vr(R,M),V=Fn(V,M);return _[0]+=Fn(0,-t/2+.02-D)-Fn(0,A-t/2+.01),_[2]+=Fn(0,-e/2+.02-R)-Fn(0,V-e/2+.01),_},g=(x,_)=>{let D=d(x,_);return ho(D[0]-_[0],D[1]-_[1],D[2]-_[2])<1e-6};return{box:n,flat:l,spin:f,cross:u,keep:d,inside:g,hit:(x,_,D,A={})=>{if(Es[x])return null;let R=h[x].map(V=>({f:f(V.f,_),a:_[1]+V.a,b:_[1]+V.b}));for(let V in D){if(V===x||Es[V]||A[V]||qa[V])continue;let S=D[V];for(let M of h[V]){let N=S[1]+M.a+.01,tt=S[1]+M.b-.01,W=null;for(let H of R)if(H.b>N&&tt>H.a&&u(H.f,W??(W=f(M.f,S))))return V}}return null},near:(x,_,D,A=1.4)=>{if(_=d(x,_),D(_))return _;for(let R=.05;R<=A;R+=.05){let V=Fn(8,Math.round(R*40));for(let S=0;S<V;S++){let M=S/V*2*Ga,N=[..._];if(Xe[x]?(N[1]+=xr(M)*R,xd(_[3])>.1?N[2]+=ws(M)*R:N[0]+=ws(M)*R):(N[0]+=ws(M)*R,N[2]+=xr(M)*R),g(x,N)&&D(N))return N}}return null},gap:(x,_,D,A)=>{let R=ws(_[3]),V=xr(_[3]),S=D-_[0],M=A-_[2],N=S*R-M*V,tt=S*V+M*R;if(Mr[x])return ho(N,tt)-Mr[x][1];let W=n[x],H=x==="nook"?.14:0;return ho(Fn(W.min.x+H-N,0,N-W.max.x+H),Fn(W.min.z+H-tt,0,tt-W.max.z+H))},over:(x,_,D,A)=>{let R=ws(_[3]),V=xr(_[3]),S=D-_[0],M=A-_[2],[N,tt]=Wa[x];return ho((S*R-M*V)/N,(S*V+M*R)/tt)<1}}}var{sin:te,cos:Li,abs:Ts,min:zn,max:kn,PI:Ue,hypot:Di,atan2:br,floor:Ui,exp:Ya}=Math,Oe=(i,t,e)=>i+(t-i)*e,qn=i=>(i=kn(0,zn(1,i)),i*i*(3-2*i)),Bn=(i,t)=>{let e=(t-i)%(2*Ue);return e>Ue&&(e-=2*Ue),e<-Ue&&(e+=2*Ue),e},In=(i,t,e,n=.5)=>qn((i-t)/n)*(1-qn((i-e)/n));function Md(i,t,e,n,s){let o=1.32/Fh,{W:a,D:l,me:c}=n.size,h=t.it,f=i.B,u=i.g,d=(P,at=0,ct=0,ft=0)=>(h[P].updateMatrixWorld(!0),new z(at,ct,ft).applyMatrix4(h[P].matrixWorld));u.scale.setScalar(o),u.rotation.order="YXZ";let g=t.hand;for(let P in g)g[P].scale.setScalar(1/o),g[P].visible=!1,f.chest.add(g[P]);let y=(P,at,ct,ft,Ot=0,kt=0,he=0)=>{g[P].visible=!0,g[P].position.set(at,ct-.8,ft),g[P].rotation.set(Ot,kt,he)},m={},p=(P,at)=>m[P]??(m[P]=(()=>{let ct=document.createElement("canvas");ct.width=ct.height=96;let ft=ct.getContext("2d");return at(ft),Mn(ct)})()),T=(P,at)=>ct=>{ct.font='700 74px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif',ct.textAlign="center",ct.textBaseline="middle",ct.lineJoin="round",ct.strokeStyle="#fffaf0",ct.lineWidth=12,ct.strokeText(P,48,52),ct.fillStyle=at,ct.fillText(P,48,52)},x=P=>{P.beginPath(),P.moveTo(48,82),P.bezierCurveTo(-6,44,18,6,48,32),P.bezierCurveTo(78,6,102,44,48,82),P.lineJoin="round",P.strokeStyle="#fffaf0",P.lineWidth=10,P.stroke(),P.fillStyle="#ef8296",P.fill()},_=P=>at=>{let ct=at.createRadialGradient(48,48,0,48,48,46);ct.addColorStop(0,`rgba(${P},.9)`),ct.addColorStop(1,`rgba(${P},0)`),at.fillStyle=ct,at.fillRect(0,0,96,96)},D={note:[()=>p("note",T("♪","#d9785a")),.24,1.6],zz:[()=>p("zz",T("z","#7f8fc4")),.22,2.6],heart:[()=>p("heart",x),.22,1.5],drop:[()=>p("drop",_("150,205,235")),.055,.55],steam:[()=>p("steam",_("255,255,255")),.16,1.8]},A=Array.from({length:14},()=>{let P=new lr(new fs({transparent:!0,depthWrite:!1,toneMapped:!1}));return P.visible=!1,P.renderOrder=5,t.g.add(P),{s:P,t:9,n:1}}),R=(P,at,ct)=>{let ft=A.find(Ne=>!Ne.s.visible);if(!ft)return;let[Ot,kt,he]=D[P];ft.s.material.map=Ot(),ft.s.material.needsUpdate=!0,ft.s.scale.setScalar(kt),ft.z=kt,ft.s.position.copy(at),ft.v=ct,ft.t=0,ft.n=he,ft.kind=P,ft.s.visible=!0},V=P=>{for(let at of A)if(at.s.visible){at.t+=P;let ct=at.t/at.n;if(ct>=1){at.s.visible=!1;continue}at.s.position.x+=at.v[0]*P,at.s.position.y+=at.v[1]*P,at.s.position.z+=at.v[2]*P,at.kind==="drop"?at.v[1]-=3.4*P:at.s.scale.setScalar(at.z*(.6+.5*qn(ct*3))),at.s.material.opacity=(at.kind==="steam"?.38:1)*zn(1,ct*6)*(1-qn((ct-.6)/.4))}},S=(P,at,ct,ft=0)=>Ui((P+ft)/ct)!==Ui((P-at+ft)/ct),M=(P=0,at=2.5,ct=0)=>new z(P,at,ct).multiplyScalar(o).applyAxisAngle(new z(0,1,0),u.rotation.y).add(u.position),N=new z,tt=.12,W=Math.ceil(a/tt),H=Math.ceil(l/tt),E=new Uint8Array(W*H),B=new hn,F={},I=P=>-a/2+(P+.5)*tt,lt=P=>-l/2+(P+.5)*tt,ut=P=>kn(0,zn(W-1,Ui((P+a/2)/tt))),gt=P=>kn(0,zn(H-1,Ui((P+l/2)/tt))),_t=[];function wt(){_t.length=0,t.g.updateMatrixWorld(!0);for(let P in F)delete F[P];for(let P in h){if(!s.has(P)||(F[P]=s.pl.box[P].clone().applyMatrix4(h[P].matrixWorld),P==="snack"||Es[P]||Xe[P]))continue;let at=h[P].position;_t.push({k:P,p:[at.x,at.y,at.z,h[P].rotation.y],m:F[P].max.y>.55?.36:.25})}for(let P=0;P<H;P++)for(let at=0;at<W;at++)E[P*W+at]=st(I(at),lt(P))<0?1:0}function st(P,at){let ct=zn(P+a/2-.36,a/2-.28-P,at+l/2-.36,l/2-.26-at);for(let ft of _t)ct=zn(ct,s.pl.gap(ft.k,ft.p,P,at)-ft.m);return ct}let xt=(P,at)=>{let[ct,ft]=vt(P,at),Ot=new Uint8Array(W*H),kt=[gt(ft)*W+ut(ct)];for(Ot[kt[0]]=1;kt.length;){let he=kt.pop(),Ne=he%W,He=Ui(he/W);for(let[be,de]of[[1,0],[-1,0],[0,1],[0,-1]]){let w=Ne+be,K=He+de,rt=K*W+w;w<0||K<0||w>=W||K>=H||Ot[rt]||E[rt]===1||(Ot[rt]=1,kt.push(rt))}}return Ot},It=(P,at=.45,ct=xt(N.x,N.z))=>{let ft=null,Ot=1e9;return P.forEach((kt,he)=>{let Ne=ut(kt.x),He=gt(kt.z);if(st(kt.x,kt.z)>=0&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([de,w])=>ct[(He+w)*W+Ne+de])){he*.05<Ot&&(Ot=he*.05,ft=kt.clone(),ft.r=kt.r);return}for(let de=-5;de<=5;de++)for(let w=-5;w<=5;w++){let K=Ne+w,rt=He+de;if(K<0||rt<0||K>=W||rt>=H||!ct[rt*W+K])continue;let ot=Di(I(K)-kt.x,lt(rt)-kt.z),j=ot*2+he*.05;ot<=at&&j<Ot&&(Ot=j,ft=new z(I(K),0,lt(rt)),ft.r=kt.r)}}),ft},vt=(P,at)=>{let ct=null,ft=1e9;for(let Ot=0;Ot<H;Ot++)for(let kt=0;kt<W;kt++)if(!E[Ot*W+kt]){let he=Di(I(kt)-P,lt(Ot)-at);he<ft&&(ft=he,ct=[I(kt),lt(Ot)])}return st(P,at)>=0||!ct?[P,at]:ct},Nt=(P,at)=>{let ct=Math.ceil(Di(at[0]-P[0],at[1]-P[1])/.05);for(let ft=1;ft<ct;ft++)if(st(Oe(P[0],at[0],ft/ct),Oe(P[1],at[1],ft/ct))<-.015)return!1;return!0};function U(P,at){if(P=vt(...P),at=vt(...at),Nt(P,at))return[P,at];let ct=new Float32Array(W*H).fill(1e9),ft=new Int32Array(W*H).fill(-1),Ot=gt(P[1])*W+ut(P[0]),kt=gt(at[1])*W+ut(at[0]),he=new Set([Ot]);ct[Ot]=0,E[Ot]&&(E[Ot]=2);let Ne=de=>Di(de%W-kt%W,Ui(de/W)-Ui(kt/W));for(;he.size;){let de=-1,w=1e9;for(let ot of he){let j=ct[ot]+Ne(ot);j<w&&(w=j,de=ot)}if(de===kt)break;he.delete(de);let K=de%W,rt=Ui(de/W);for(let ot=-1;ot<2;ot++)for(let j=-1;j<2;j++){if(!j&&!ot)continue;let Et=K+j,Ut=rt+ot;if(Et<0||Ut<0||Et>=W||Ut>=H)continue;let Wt=Ut*W+Et;if(E[Wt]===1&&Wt!==kt||j&&ot&&(E[rt*W+Et]===1||E[Ut*W+K]===1))continue;let qt=ct[de]+Di(j,ot);qt<ct[Wt]&&(ct[Wt]=qt,ft[Wt]=de,he.add(Wt))}}if(E[Ot]===2&&(E[Ot]=1),ft[kt]<0)return null;let He=[at];for(let de=ft[kt];de>=0&&de!==Ot;de=ft[de])He.unshift([I(de%W),lt(Ui(de/W))]);He.unshift(P);let be=[He[0]];for(let de=0;de<He.length-1;){let w=He.length-1;for(;w>de+1&&!Nt(He[de],He[w]);)w--;be.push(He[w]),de=w}return be}let J=(P,at,ct)=>s.has(P)&&s.pl.over(P,s.P[P],at,ct),Z=(P,at)=>J("nook",P,at)?s.P.nook[1]+.023:J("rug",P,at)?.031:0,k=[.298,-.313,.03],G=new pn,b=new Gn,Q=[1,-1].map(P=>new z(k[0]*P,k[1],k[2]).normalize()),q=new z,O=1,X=(P,at)=>{for(let ct of["hip","chest","head","legL","legR"])f[ct].quaternion.slerp(G.setFromEuler(b.set(...P[ct]??[0,0,0])),at);[["armL",1],["armR",-1]].forEach(([ct,ft],Ot)=>{let kt=P[ct]??k;f[ct].quaternion.slerp(G.setFromUnitVectors(Q[Ot],q.set(kt[0]*ft,kt[1],kt[2]).normalize()),at)})},dt=(P,at=.12)=>({legL:[-1.42+te(P*2.2)*at,.16,0],legR:[-1.42-te(P*2.2)*at,-.16,0]}),Y=P=>P-.25*o,C=P=>P.map((at,ct)=>[Ts(Bn(v,at.r))+ct*.01,at]).sort((at,ct)=>at[0]-ct[0]).map(at=>at[1]),v=Ue/4,$={sofa:{say:()=>n.night===1?"ソファでうとうとしています":"ソファでひとやすみ中です",dur:14,az:.42,spot:()=>({near:[d("sofa",0,0,1),d("sofa",-.5,0,1),d("sofa",.5,0,1),d("sofa",0,0,.86),d("sofa",-.6,0,.86),d("sofa",.6,0,.86)],seat:d("sofa",0,Y(co),.19),r:h.sofa.rotation.y+.12}),pose(P,at){let ct=n.night===1&&P>1.5;return ct&&(Mt=1,S(P,at,1.7)&&R("zz",M(.45,2.35,.35),[.1,.26,.05])),ct?{...dt(0,0),armL:[.3,-.3,.18],armR:[.3,-.3,.18],head:[.24+te(P*1.1)*.06,.1,.16+te(P*.55)*.03],chest:[.05,0,.03]}:{...dt(P,.17),armL:[.34,-.28,.12],armR:[.34,-.28,.12],head:[-.03,te(P*.6)*.3,te(P*1.1)*.07],chest:[0,0,te(P*1.1)*.03]}}},tea:{say:()=>"お茶を飲んでいます",dur:16,az:.1,spot(){let P=h.table.position,at=C(["stool2","stool","chair"].filter(ct=>s.has(ct)&&Di(h[ct].position.x-P.x,h[ct].position.z-P.z)<1.3).map(ct=>{let ft=h[ct].position,Ot=br(P.x-ft.x,P.z-ft.z);return{seat:new z(ft.x,ft.y+Y(ct==="chair"?.51:.44),ft.z),r:Ot,near:[-Ue/2,Ue/2,-2.2,2.2,Ue,-1.2,1.2].map(kt=>new z(ft.x+te(Ot+kt)*.7,0,ft.z+Li(Ot+kt)*.7))}})).find(ct=>It(ct.near,.3));return at||{r:0,near:C([.8,-.8,2.4,-2.4,0,Ue,1.6,-1.6].map(ct=>{let ft=new z(P.x+te(ct)*1,0,P.z+Li(ct)*1);return ft.r=ct+Ue,ft}))}},on(){h.snack.userData.cup.visible=!1},off(){h.snack.userData.cup.visible=!0,g.cup.visible=!1},pose(P,at){let ct=P%5.2,ft=In(ct,1.6,3.3,.6),Ot=Oe(1.04,1.34,ft);y("cup",0,Ot,Oe(.7,.8,ft),-.42*In(ct,2.1,3.2,.35),Ue),ft<.2&&S(P,at,.9)&&R("steam",M(0,1.35,.72),[.01,.16,0]);let kt=In(ct,3.9,4.8,.3);return{...At.seat?dt(P,.08):{},armL:[-.12,Oe(-.12,.13,ft),.42],armR:[-.12,Oe(-.12,.13,ft),.42],head:[Oe(.1,-.1,In(ct,2.1,3.2,.35)),0,kt*.13*te(P*7)],chest:[-.02,0,0]}}},desk:{say:()=>"配信をがんばっています",dur:20,az:.3,spot(){let P=s.P.desk,at=h.chair.position,ct=(at.x-P[0])*Li(P[3])-(at.z-P[2])*te(P[3]),ft=(at.x-P[0])*te(P[3])+(at.z-P[2])*Li(P[3]);if(s.has("chair")&&Ts(ct)<.3&&ft<.85&&ft>.4){let Ot={near:[d("chair",-.72,0,.22),d("chair",.72,0,.22),d("chair",0,0,.74)],seat:d("chair",0,Y(.51),0),r:P[3]+Ue};if(It(Ot.near))return Ot}return{near:[d("desk",-.05,0,.76)],r:P[3]+Ue}},on(){this.sit=!!At.seat,this.b=h.chair.rotation.y,h.desk.userData.live2(.75)},off(){this.sit&&(h.chair.rotation.y=this.b),h.desk.userData.live2(n.night?.5:.25)},pose(P,at){let ct=P%10,ft=In(ct,5.4,8.7,.8),Ot=ft*2.2;this.sit&&(h.chair.rotation.y=this.b+Ot);let kt=this.sit?dt(P,.05):{},he=te(P*13),Ne=te(P*13+2);return ft>.95&&S(P,at,1.1)&&R("note",M(-.5,2.6,0),[-.05,.25,.05]),ft>.05?{turn:Ot,...kt,armL:[.42,.1+te(P*9)*.1,.1],armR:[.3,-.28,.16],head:[-.04,0,te(P*4.5)*.08]}:{turn:Ot,...kt,armL:[-.02,-.1+he*.05,.42],armR:[-.02,-.1+Ne*.05,.42],head:[.05,te(P*.8)*.1,te(P*1.7)*.04],chest:[.08,0,0]}}},nook:{say:()=>"絵本を読んでいます",dur:18,az:.62,spot:()=>({near:[d("nook",-.42,0,-.8),d("nook",-.24,0,.86),d("nook",-1.05,0,0)],seat:d("nook",-.24,Y(.21),-.04),r:h.nook.rotation.y+.55}),on(){h.nook.userData.book.visible=!1},off(){h.nook.userData.book.visible=!0,g.book.visible=!1},pose(P){let at=P%4.4,ct=qn((at-3.5)/.8);return y("book",0,1,.74,.55),g.book.userData.page.rotation.z=Oe(.22,Ue-.22,ct),{...dt(P,.05),armL:[-.02,-.1,.42],armR:[-.02,-.1+In(at,3.4,4.1,.25)*.1,.42],head:[.2,Oe(-.12,.12,qn(at/3.4))*(1-ct),0],chest:[.03,0,0]}}},flowers:{say:()=>"お花に水をあげています",dur:13,az:.45,spot:()=>({r:0,near:C([[-.05,-.66,0],[.05,.66,Ue],[-.95,0,Ue/2],[.95,0,-Ue/2]].map(([P,at,ct])=>{let ft=d("flowers",P,0,at).setY(0);return ft.r=h.flowers.rotation.y+ct,ft}))}),off(){g.can.visible=!1},pose(P,at){let ct=P%6,ft=In(ct,.9,4.6,.5),Ot=te(P*1.3)*.3;if(y("can",.2,1.08,.66,Oe(-.05,.62,ft)),ft>.9&&S(P,at,.07)){g.can.updateMatrixWorld(!0);let kt=new z(...g.can.userData.tip).applyMatrix4(g.can.matrixWorld),he=u.rotation.y;R("drop",kt,[te(he)*.42+(Math.random()-.5)*.12,-.1,Li(he)*.42+(Math.random()-.5)*.12])}return{turn:Ot*ft,armL:[-.1,-.02,.42],armR:[-.18,-.04,.42],head:[.2,0,te(P*1.3)*.06],chest:[.07*ft,0,0]}}},trophy:{say:()=>"トロフィーを見て、よろこんでいます",dur:13,az:.6,spot:()=>({near:[1.18,1.5,.85].flatMap(P=>[-.05,-.5,.5].map(at=>d("trophy",at,0,P).setY(0))),r:h.trophy.rotation.y+Ue}),pose(P,at){let ct=P%6.5,ft=In(ct,2.6,5.9,.5),Ot=ft>.9?Ts(te(P*6)):0;return ft>.95&&S(P,at,.55)&&R("heart",M((Math.random()-.5)*1.6,2.4,.2),[(Math.random()-.5)*.2,.35,.05]),{turn:Bn(At.r,v)*ft,lift:Ot*.13,armL:[.42,Oe(-.28,.13,ft),.12],armR:[.42,Oe(-.28,.13,ft),.12],head:[Oe(-.34,-.04,ft),0,ft*te(P*6)*.06]}}},stars:{say:()=>"お星さまと遊んでいます",dur:14,az:.8,spot:()=>({near:[[.25,1.3],[-.25,1.3],[0,1.7],[.6,1.2],[-.6,1.2]].map(([P,at])=>d("mobile",P,0,at).setY(0)),r:h.mobile.rotation.y+Ue-.55}),off(){h.mobile.userData.wind=0},pose(P,at){let ct=P%5,ft=In(ct,2.5,4.6,.45),Ot=In(ct,1.5,1.75,.25),kt=In(ct,1.2,2.2,.3),he=h.mobile.userData;return he.wind=Oe(he.wind,ct>1.7&&ct<2.1?1:0,1-Ya(-at*(ct>1.7&&ct<2.1?12:1.1))),ft>.9&&S(P,at,.9)&&R("note",M(.6,2.5,0),[.06,.28,.04]),{turn:Bn(At.r,v)*ft,lift:Ot*.24,armL:[.38,Oe(-.24,.12,kn(kt,ft)),.26],armR:[.38,Oe(-.24,.12,kn(kt,ft)),.26],head:[-.36*(1-ft),te(P*.9)*.12*(1-ft),te(P*3)*.1*ft],legL:[Ot*.4,0,.1*Ot],legR:[Ot*.4,0,-.1*Ot]}}},shelf:{say:()=>"本をえらんでいます",dur:14,az:.85,spot:()=>({near:[d("shelf",.05,0,.95),d("shelf",-.3,0,.95),d("shelf",.4,0,.95)],r:h.shelf.rotation.y+Ue}),off(){g.book.visible=!1},pose(P){let at=qn((P-5)/.8);return at>.4&&(y("book",0,1.02,.74,.55),g.book.userData.page.rotation.z=Oe(.22,Ue-.22,qn((P%3.6-2.7)/.8))),at<.5?{turn:Bn(At.r,v)*at,head:[te(P*1.2)*.26-.05,te(P*.8)*.25,0],armL:[.3,-.3,.1],armR:[.02,Oe(-.3,.1,In(P,2.6,4.7,.5)),.42]}:{turn:Bn(At.r,v)*at,armL:[-.02,-.1,.42],armR:[-.02,-.1,.42],head:[.2,te(P*1.1)*.1,te(P*2)*.03]}}},dance:{say:()=>"ごきげんにおどっています",dur:14,az:v,spot:()=>({near:s.has("rug")?[[0,0],[.6,0],[-.6,0],[0,.5],[0,-.5]].map(([P,at])=>d("rug",P,0,at).setY(0)):[new z(0,0,.4),new z(0,0,1.2),u.position.clone().setY(0)],r:v}),pose(P,at){let ct=P*5.2,ft=te(ct),Ot=P%7,kt=qn((Ot-5.4)/1.1);return S(P,at,.8)&&R("note",M(ft>0?.8:-.8,2.3,.2),[ft*.12,.32,0]),{turn:kt*2*Ue,live:Ot>5.4&&Ot<6.6,side:ft*.1,lift:Ts(Li(ct))*.055,hip:[0,0,ft*.1],chest:[0,ft*.16,-ft*.13],head:[0,0,ft*.13],armL:[.42,ft*.22-.05,.12],armR:[.42,-ft*.22-.05,.12],legL:[kn(0,ft)*-.35,0,0],legR:[kn(0,-ft)*-.35,0,0]}}},sun:{say:()=>n.morn?"朝日をあびて、のびをしています":n.night===1?"お月さまをながめています":"窓の外をながめています",dur:14,az:.6,spot:()=>({near:[1.5,1.9,1.05,2.3].flatMap(P=>[.2,-.5,.8].map(at=>d("window",at,0,P).setY(0))),r:h.window.rotation.y+Ue}),pose(P,at){let ct=P%7.5,ft=In(ct,n.morn?1.6:3.6,6.4,.7),Ot=n.morn?In(ct,2.6,5.4,.6):0,kt=te(P*1.5);return Ot>.6&&(Mt=1),!n.morn&&ft>.95&&S(P,at,1.6)&&R(n.night===1?"heart":"note",M(.6,2.5,0),[.05,.28,.04]),{turn:Bn(At.r,v)*ft,lift:Ot*.045,side:kt*.02*Ot,armL:[Oe(.3,.36,Ot),Oe(-.3,.27,Ot)+kt*.015*Ot,Oe(.05,-.04,Ot)],armR:[Oe(.3,.36,Ot),Oe(-.3,.27,Ot)-kt*.015*Ot,Oe(.05,-.04,Ot)],head:[Oe(-.24*(1-ft),-.2,Ot),0,kt*.05],chest:[-.07*Ot,0,kt*.05*Ot]}}},sleep:{say:()=>n.night===1?"ぐっすりねむっています":n.morn?"もうちょっとだけ、ねむりたいみたいです":"お昼寝をしています",dur:34,az:.5,spot:()=>({near:[[1.02,.3],[1.02,.02],[1.02,.62],[-1.02,.3],[-1.02,.62],[.1,1.42],[-.4,1.42],[.5,1.42]].map(([P,at])=>d("bed",P,0,at)),seat:d("bed",0,rd,od),r:h.bed.rotation.y,lie:1}),on(){h.bed.userData.tuck(.01)},off(){h.bed.userData.tuck(0)},pose(P,at){let ct=te(P*1.5);return h.bed.userData.tuck(zn(1,.01+P/.5),ct),!($t>0)&&P>1&&(Mt=1),P>2&&S(P,at,1.9)&&R("zz",d("bed",.24,1.12,-.42),[.12,.26,.05]),{armL:[.22,-.36,.06],armR:[.22,-.36,.06],head:[.62+ct*.012,.16+te(P*.23)*.12,te(P*.17)*.05]}}},rest:{say:()=>"お部屋でのんびりしています",dur:5,az:v,spot:()=>({near:[u.position.clone().setY(0)],r:v}),pose:P=>n.watch?{turn:Bn(v,br(n.watch.x-u.position.x,n.watch.z-u.position.z)),head:[kn(-.3,zn(.18,(.7-n.watch.y)*.22)),0,te(P*2.2)*.05],armL:k,armR:k}:{head:[0,te(P*.9)*.22,te(P*1.3)*.05],armL:[.298,-.313,.03],armR:[.298,-.313,.03]}}},ht={sofa:"sofa",tea:"table",desk:"desk",nook:"nook",flowers:"flowers",trophy:"trophy",stars:"mobile",shelf:"shelf",sun:"window",sleep:"bed"},it="rest",nt="do",Tt=0,Ct=0,Dt=[],At={near:u.position,r:v},Mt=0,Lt=null,Xt=null,$t=0,Vt=v,ne=2,jt=0,re=1;u.position.set(c[0],0,c[1]),u.rotation.y=v,N=u.position.clone(),wt();{let[P,at]=vt(...c);u.position.set(P,0,at),N.copy(u.position)}At={near:u.position.clone(),r:v};let et=[],Ft=(P,at)=>{if(ht[P]&&!s.has(ht[P]))return null;let ct=at?{near:[at],r:v}:$[P].spot(),ft=It(ct.near,P==="rest"||P==="dance"?9:.45);return ft&&{...ct,near:ft.setY(0),r:ft.r??ct.r}},pt=()=>{it="rest",At={near:u.position.clone().setY(0),r:v},nt="do",Tt=0,re=1},bt=(P,at)=>{N.copy(u.position);let ct=Ft(P,at),ft=ct&&U([u.position.x,u.position.z],[ct.near.x,ct.near.z]);if(!ft){et.push("道なし "+P),pt(),n.say?.($.rest.say(),it,nt);return}it=P,At=ct,Dt=ft.slice(1),At.seat||(At.near=new z(ft.at(-1)[0],0,ft.at(-1)[1])),nt="walk",Tt=0,re=1,n.say?.("とことこ歩いています",it,nt)},Gt=(P,at)=>{if(nt==="hop"||nt==="down")return Xt=[P,at],!0;if(!Ft(P,at))return n.say?.("そこまで行けないみたいです",it,nt),!1;if(nt==="do"&&($[it].off?.(),At.seat)){let ct=At.near,ft=vt(ct.x,ct.z);return Lt={a:u.position.clone(),b:new z(ft[0],Z(...ft),ft[1]),r0:u.rotation.y,r1:br(ft[0]-u.position.x,ft[1]-u.position.z),lie:At.lie},nt="down",Tt=0,re=1,Xt=[P,at],n.say?.("よいしょ",it,nt),!0}return bt(P,at),!0},Bt=()=>!!At.lie&&nt==="do",Qt=()=>{if(nt==="hop"||nt==="down"||nt==="do"&&At.seat||st(u.position.x,u.position.z)>-.06)return!1;let P=vt(u.position.x,u.position.z);return Di(P[0]-u.position.x,P[1]-u.position.z)<.03?!1:(nt==="do"&&$[it].off?.(),Lt={a:u.position.clone(),b:new z(P[0],Z(...P),P[1]),r0:u.rotation.y,r1:u.rotation.y},nt="down",Tt=0,re=1,Xt=["rest"],n.say?.("おっとっと",it,nt),!0)},Le=()=>{$t||($t=2.2),R("heart",Bt()?d("bed",0,1.25,-.35):M(0,2.7,.2),[0,.3,.05])};function Fe(){nt="do",Tt=0,re=1,$[it].on?.(),n.say?.($[it].say(),it,nt)}let xe=P=>{let at=n.eye,ct=it==="rest"||it==="dance";if(!at)return P;let ft=br(at.x-u.position.x,at.z-u.position.z),Ot=Di(at.x-u.position.x,at.z-u.position.z);P={...P},ct&&(P.turn=Bn(At.r,ft),P.live=0,P.side=0);let kt=kn(-.8,zn(.8,Bn(u.rotation.y,ft))),he=-zn(.32,br(at.y-u.position.y-.85,Ot)*.55);return Mt=0,P.head=[he,kt,n.pose==="tilt"?.3:0],(ct||it==="sofa")&&(n.pose==="wave"&&(P.armL=[.42,.12+te(Tt*9)*.1,.12],P.armR=k,P.head[2]=.1),n.pose==="cheer"&&(P.armL=P.armR=[.36,.29+te(Tt*6)*.02,.04],P.chest=[-.05,0,0]),n.pose==="tilt"&&(P.armL=P.armR=k,P.chest=[0,0,.05]),it==="rest"&&n.pose==="look"&&(P.armL=P.armR=k)),P};function un(P){Tt+=P,Mt=0;let at=nt==="hop"||nt==="down",ct={},ft=1-Ya(-P*11),Ot=Z(u.position.x,u.position.z),kt=0,he=!1;if(nt!=="hop"&&!(nt==="do"&&At.seat)&&!at&&N.copy(u.position),nt==="walk"){Ct+=P,he=!0;let w=.92*P;for(;w>0&&Dt.length;){let[ot,j]=Dt[0],Et=ot-u.position.x,Ut=j-u.position.z,Wt=Di(Et,Ut);if(Wt>1e-4&&(Vt=br(Et,Ut)),Wt<=w)u.position.x=ot,u.position.z=j,w-=Wt,Dt.shift();else{let qt=kn(.35,Li(Bn(u.rotation.y,Vt)));u.position.x+=Et/Wt*w*qt,u.position.z+=Ut/Wt*w*qt,w=0}}u.rotation.y+=Bn(u.rotation.y,Vt)*(1-Ya(-P*9));let K=Ct*11.5,rt=te(K);kt=Ts(Li(K))*.028,ct={legL:[rt*.55,0,0],legR:[-rt*.55,0,0],armL:[.32,-.28,-rt*.2],armR:[.32,-.28,rt*.2],hip:[0,0,rt*.045],head:[.02,0,-rt*.05],chest:[.04,0,0]},Dt.length||(At.seat?(Lt={a:u.position.clone(),b:At.seat,r0:u.rotation.y,r1:At.r,lie:At.lie},nt="hop",Tt=0):Fe())}else if(nt==="hop"||nt==="down"){he=!0;let w=zn(1,Tt/.62),K=qn(w);u.position.lerpVectors(Lt.a,Lt.b,K),Ot=u.position.y,kt=te(Ue*w)*.26,u.rotation.y=Lt.r0+Bn(Lt.r0,Lt.r1)*K;let rt=nt==="hop"?qn((w-.35)/.6):1-qn(w/.6),ot=Lt.lie?0:rt;if(u.rotation.x=Lt.lie?-Ue/2*rt:0,ct={legL:[-1.42*ot,.1,0],legR:[-1.42*ot,-.1,0],armL:[.42,.02,.12],armR:[.42,.02,.12]},w>=1)if(nt==="hop"){if(Fe(),Xt){let j=Xt;Xt=null,Gt(...j)}}else{let j=Xt??["rest"];Xt=null,bt(...j)}}else{let w=$[it];ct=w.pose.call(w,Tt,P)??{},n.pose&&!At.lie&&(ct=xe(ct)),u.rotation.x=At.lie?-Ue/2:0,At.seat&&(Ot=At.seat.y),kt=ct.lift??0,u.rotation.y+=Bn(u.rotation.y,At.r+(ct.turn??0))*(1-Ya(-P*(ct.live?30:10)));let K=ct.side??0;u.position.x=(At.seat??At.near).x+Li(At.r)*K,u.position.z=(At.seat??At.near).z-te(At.r)*K,n.auto&&Tt>w.dur&&!Xt&&Gt(ii())}$t>0&&($t=kn(0,$t-P),nt==="do"&&!At.lie&&!["cup","book","can"].some(w=>g[w].visible)&&(ct={...ct,armL:[.42,.1+te(Tt*11)*.11,.12]},At.seat||(kt+=Ts(te($t*7))*.1*zn(1,$t)))),u.position.y=Oe(u.position.y-jt,Ot,at?1:ft),jt=kt,u.position.y+=kt,X(ct,ft),O+=P;let Ne=te(O*1.9);f.chest.scale.set(1+Ne*.008,1+Ne*.01,1+Ne*.014),f.head.scale.set(1/(1+Ne*.008),1/(1+Ne*.01),1/(1+Ne*.014)),i.sprout.rotation.set(te(O*1.3)*.05-kt*.6,0,te(O*1.7+.6)*.08+(nt==="walk"?te(Ct*11.5)*.14:0)),ne-=P,ne<-.16&&(ne=2+Math.random()*3.2);let He=Mt?.1:ne<0?kn(.09,Ts(ne+.08)/.08):1;i.eyes.forEach(w=>{w.scale.y+=(.098*He-w.scale.y)*(Mt?ft:1)});let be=At.seat&&nt==="do"?At.seat.y+.25*o:Z(u.position.x,u.position.z);e.position.set(u.position.x,be+.007,u.position.z),e.rotation.z=u.rotation.y,e.scale.setScalar(o*1.25*(1-zn(.5,kt*1.6))),e.visible=!(nt==="hop"||nt==="down"||Bt()),V(P);let de=re;return re=0,{moved:he||kt>.01||!!ct.turn||!!ct.side,bake:de&&(nt==="do"?"with":"without")}}let Ln={morn:{sleep:1,sun:6,tea:4,flowers:4,desk:1,nook:1,shelf:2,dance:2},day:{sleep:1,sun:1,sofa:2,tea:3,desk:3,nook:2,flowers:3,trophy:2,stars:2,shelf:2,dance:2},eve:{sun:2,sofa:3,tea:3,desk:2,nook:3,flowers:1,trophy:1,stars:2,shelf:2,dance:2},night:{sleep:9,sun:2,sofa:3,tea:2,desk:3,nook:3,stars:2,shelf:1}},ii=()=>{let P={...Ln[n.morn?"morn":n.night===1?"night":n.night?"eve":"day"]};delete P[it];for(let ct in P)Ft(ct)||delete P[ct];let at=Math.random()*Object.values(P).reduce((ct,ft)=>ct+ft,0);for(let ct in P)if((at-=P[ct])<0)return ct;return"rest"};return{get lying(){return Bt()},at:d,lost:()=>Object.keys(ht).filter(P=>s.has(ht[P])&&!Ft(P)),dodge:Qt,find:Ft,NEED:ht,step:un,go:Gt,poke:Le,pick:ii,survey:wt,path:U,room:st,solid:_t,log:et,A:$,OWN:{bed:"sleep",sofa:"sofa",lamp:"sofa",table:"tea",snack:"tea",stool:"tea",stool2:"tea",desk:"desk",chair:"desk",nook:"nook",yarn:"nook",flowers:"flowers",trophy:"trophy",chest:"trophy",mobile:"stars",plant:"stars",window:"sun",shelf:"shelf",frame:"shelf",rug:"dance"},bx:F,snap:vt,bake(){re=1},wink(){Mt||(ne=kn(ne,1),i.eyes.forEach(P=>{P.scale.y=.098}))},get act(){return it},get phase(){return nt},get t(){return Tt},get spot(){return At},say:()=>nt==="do"?$[it].say():null}}var{abs:uo,hypot:Qy,PI:As,round:Bh,max:tx,min:fv}=Math,ex=-500,nx=As/4,bd={sofa:[-.5,0,-2.1,0],shelf:[-3.37,0,-.35,As/2],window:[-.5,1.25,-2.7,0],frame:[-3.6,1.75,1.05,As/2],lamp:[1.1,0,-2.25,0],plant:[-2.88,0,-2.1,.4],mobile:[-2.35,2.62,-2.7,0]};function Sd(i,t,e){let n=i.it,s=Object.keys(n).filter(O=>!qa[O]),r=Object.fromEntries(s.map(O=>[O,[...t.place[O]]])),o=vd(n,t),a=structuredClone(r),l=structuredClone(r),c=new Set,h=[],f=[],u=()=>JSON.stringify({p:a,last:l,out:[...c]}),d=()=>Object.fromEntries(s.filter(O=>!c.has(O)).map(O=>[O,a[O]])),g=(O,X)=>Xe[O]||O==="rug"||c.has("rug")?X[1]:o.over("rug",a.rug,X[0],X[2])||O==="nook"&&o.cross(o.spin(o.flat.nook,X),o.spin(o.flat.rug,a.rug))?.027:0,y=(O,X,dt=0)=>{let Y=n[O];if(Y.position.set(X[0],X[1]+dt,X[2]),Y.rotation.y=X[3],O==="table"){let C=n.snack;C.position.set(X[0],X[1]+dt+.61,X[2]),C.rotation.y=X[3]+.5}},m=()=>{for(let O of s)c.has(O)?y(O,[0,ex,0,0]):(Xe[O]||(a[O][1]=g(O,a[O])),y(O,a[O]))},p=[],T=O=>{let X=JSON.parse(O),dt=Y=>Array.isArray(Y)&&Y.length===4&&Y.every(C=>Number.isFinite(C)&&uo(C)<20);c=new Set((X.out??[]).filter(Y=>s.includes(Y))),p=[];for(let Y of s)!dt(X.p?.[Y])&&!c.has(Y)&&!Xe[Y]&&!Es[Y]&&p.push(Y),a[Y]=o.keep(Y,dt(X.p?.[Y])?X.p[Y]:r[Y]),l[Y]=dt(X.last?.[Y])?X.last[Y]:[...a[Y]];for(let Y of p)c.add(Y);m()},x=O=>{let X=p.length>0,dt=[...p];if(p.includes("bed")){let Y=O(),C=u(),v=q().length,$=Object.keys(bd).filter(it=>!c.has(it)&&bd[it].every((nt,Tt)=>uo(nt-a[it][Tt])<.03)),ht=!0;$.forEach(it=>c.add(it));for(let it of["bed",...$]){let nt=o.near(it,r[it],A(it),.6);if(!nt){ht=!1;break}a[it]=l[it]=nt,c.delete(it)}if(m(),ht&&q().length<=v&&O()<=Y)p=p.filter(it=>it!=="bed");else{let it=p;T(C),p=it}}for(let Y of p){let C=O(),v=t.W/2,$=t.D/2,ht=o.box[Y],it=[r[Y]];for(let nt=-v+.7;nt<v;nt+=.5)it.push([nt,0,-$-ht.min.z+.03,0]);for(let nt=-$+.7;nt<$;nt+=.5)it.push([-v-ht.min.z+.03,0,nt,As/2]);for(let nt of it){let Tt=o.near(Y,nt,A(Y),.25);if(Tt){if(c.delete(Y),a[Y]=l[Y]=Tt,m(),O()<=C)break;c.add(Y),m()}}}return p=[],O(),X&&D(),dt.filter(Y=>c.has(Y)).map(Y=>Ki[Y])},_=!0,D=()=>{_=e.save(JSON.parse(u()))!==!1},A=(O,X)=>dt=>{let Y=d();if(o.hit(O,dt,Y,X?{chair:1}:{}))return!1;if(!X)return!0;let C=M(dt,X);return o.inside("chair",C)&&!o.hit("chair",C,{...Y,desk:dt})};try{let O=e.load();O&&T(JSON.stringify(O))}catch{a=structuredClone(r),c=new Set}m();let R=O=>O===u()?!1:(h.push(O),h.length>60&&h.shift(),f=[],D(),!0),V=(O,X)=>O.length?(X.push(u()),T(O.pop()),D(),!0):!1,S=O=>{if(O!=="desk"||c.has("chair"))return null;let X=n.desk.position,dt=n.chair.position,Y=a.desk[3],C=dt.x-X.x,v=dt.z-X.z,$=C*Math.cos(Y)-v*Math.sin(Y),ht=C*Math.sin(Y)+v*Math.cos(Y);return uo($)<.45&&ht>.4&&ht<.95?{u:$,v:ht,r:a.chair[3]-Y}:null},M=(O,X)=>[O[0]+X.u*Math.cos(O[3])+X.v*Math.sin(O[3]),0,O[2]-X.u*Math.sin(O[3])+X.v*Math.cos(O[3]),O[3]+X.r],N=(O,X,dt)=>{let Y=o.near(O,X,A(O,dt));return Y?(a[O]=Y,dt&&(a.chair=M(Y,dt)),!0):!1},tt=document.createElement("canvas");tt.width=tt.height=128;let W=tt.getContext("2d");W.fillStyle="rgba(255,255,255,.42)",W.beginPath(),W.roundRect(5,5,118,118,18),W.fill(),W.strokeStyle="#fff",W.lineWidth=6,W.stroke();let H=new Rt(new en(1,1),new Ve({map:new Cn(tt),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}));H.visible=!1,H.renderOrder=4,i.g.add(H);let E=(O,X,dt)=>{if(H.visible=!!O,!O)return;let Y=o.box[O],C=Y.max.x-Y.min.x+.14,v=Xe[O]?Y.max.y-Y.min.y+.14:Y.max.z-Y.min.z+.14,$=(Y.min.x+Y.max.x)/2,ht=(Y.min.z+Y.max.z)/2,it=(Y.min.y+Y.max.y)/2;H.scale.set(C,v,1),H.material.color.set(dt?7319109:14701373);let nt=Math.cos(X[3]),Tt=Math.sin(X[3]);Xe[O]?(H.rotation.set(0,X[3],0),H.position.set(X[0]+$*nt+.012*Tt,X[1]+it,X[2]-$*Tt+.012*nt)):(H.rotation.set(-As/2,0,X[3]),H.position.set(X[0]+$*nt+ht*Tt,Es[O]?.04:.034,X[2]-$*Tt+ht*nt))},B=new dr,F=new fe,I=new ai,lt=new hn,ut=new z,gt=(O,X,dt)=>(B.setFromCamera(new St(O,X),dt),B),_t=(O,X,dt)=>{gt(O,X,dt);let Y=s.filter(it=>!c.has(it)),C=it=>{let nt=1e9,Tt=null,Ct=null;for(let Dt of it){let At=B.intersectObjects(Dt==="table"?[n.table,n.snack]:[n[Dt]],!0).find(Mt=>!Mt.object.material.transparent);At&&At.distance<nt&&(nt=At.distance,Tt=Dt,Ct=At.point.clone())}return Tt&&{k:Tt,at:Ct,d:nt}},v=C(Y.filter(it=>it!=="rug"));if(v&&!Xa[v.k])return v;let $=v,ht=v?.d??1e9;if(!v||Xa[v.k]){for(let it of Y)if(!Xa[it]&&(F.copy(n[it].matrixWorld).invert(),I.copy(B.ray).applyMatrix4(F),I.intersectBox(lt.copy(o.box[it]).expandByScalar(.05),ut))){let nt=ut.applyMatrix4(n[it].matrixWorld).distanceTo(B.ray.origin);nt<ht&&(ht=nt,$={k:it,at:ut.clone(),d:nt})}}return $??C(["rug"].filter(it=>!c.has(it)))},wt=null,st=new xn,xt=new z,It=t.W,vt=t.D,Nt=O=>{let X=a[O.k];if(wt={k:O.k,b:u(),m:S(O.k),o:[...X],p:[...X],y:O.at.y,dx:X[0]-O.at.x,dy:X[1]-O.at.y,dz:X[2]-O.at.z,left:uo(X[3])>.1,good:!0},Xe[O.k]){let dt=wt.left?O.at.x+It/2:O.at.z+vt/2;wt.dep=tx(0,dt)}},U=(O,X,dt)=>{let Y=wt;if(!Y)return;gt(O,X,dt);let C=[...Y.p];if(Xe[Y.k]){let v=B.ray.intersectPlane(st.set(ut.set(0,0,1),vt/2-Y.dep),xt)?xt.clone():null,$=B.ray.intersectPlane(st.set(ut.set(1,0,0),It/2-Y.dep),xt)?xt.clone():null,ht=$&&(!v||v.x<-It/2+(Y.left?.25:0));if(!ht&&!v)return;let it=ht===Y.left?ht?Y.dz:Y.dx:0;C=ht?[-It/2,$.y+Y.dy,$.z+it,As/2]:[v.x+it,v.y+Y.dy,-vt/2,0],ht!==Y.left&&(Y.left=ht,Y.dx=Y.dz=0);for(let nt of[0,1,2])C[nt]=Bh(C[nt]*20)/20}else{if(!B.ray.intersectPlane(st.set(ut.set(0,1,0),-Y.y),xt))return;C=[Bh((xt.x+Y.dx)*20)/20,0,Bh((xt.z+Y.dz)*20)/20,C[3]]}Y.p=o.keep(Y.k,C),Y.good=A(Y.k,Y.m)(Y.p),Xe[Y.k]||(Y.p[1]=g(Y.k,Y.p)),y(Y.k,Y.p,Xe[Y.k]?0:.07),Y.m&&y("chair",M(Y.p,Y.m),.07),E(Y.k,Y.p,Y.good)},J=O=>{let X=wt;if(wt=null,!X)return null;let dt=!O&&N(X.k,X.p,X.m);return m(),E(X.k,a[X.k],!0),{k:X.k,moved:dt&&R(X.b),slid:dt&&Qy(a[X.k][0]-X.p[0],a[X.k][2]-X.p[2],Xe[X.k]?a[X.k][1]-X.p[1]:0)>.02,full:!O&&!dt}},Z=(O,X=1)=>{if(Xe[O])return null;let dt=u(),Y=S(O),C=a[O][3];for(let v=1;v<8;v++){let $=[...a[O]];$[3]=(C+X*v*nx)%(2*As);let ht=o.near(O,$,A(O,Y),v<2?.8:.3);if(ht)return a[O]=ht,Y&&(a.chair=M(ht,Y)),m(),R(dt),E(O,a[O],!0),!0}return!1},k=(O,X,dt)=>{let Y=u(),C=S(O),v=[...a[O]],$=.1;Xe[O]?(v[1]+=dt*$,uo(v[3])>.1?v[2]-=X*$:v[0]+=X*$):(v[0]+=X*$,v[2]-=dt*$);let ht=o.keep(O,v);return A(O,C)(ht)?(a[O]=ht,C&&(a.chair=M(ht,C)),m(),E(O,a[O],!0),R(Y)):!1},G=O=>{let X=u();l[O]=[...a[O]],c.add(O),m(),E(null),R(X)},b=O=>{let X=u();c.delete(O);for(let dt of[l[O],r[O],Xe[O]?r[O]:[0,0,.9,r[O][3]]]){let Y=o.near(O,dt,A(O),dt===l[O]?.6:4);if(Y)return a[O]=Y,m(),R(X),!0}return c.add(O),!1},Q=()=>{let O=u();return a=structuredClone(r),l=structuredClone(r),c=new Set,m(),R(O)},q=()=>{let O=d(),X=[];for(let dt in O){o.inside(dt,O[dt])||X.push(dt+" はみ出し");let Y=o.hit(dt,O[dt],O);Y&&dt<Y&&X.push(dt+"×"+Y)}return X};return{pl:o,K:s,NAME:Ki,settle:x,get P(){return a},has:O=>!c.has(qa[O]??O),get out(){return s.filter(O=>c.has(O))},get saved(){return _},get drag(){return wt},pick:_t,grab:Nt,move:U,drop:J,spin:Z,nudge:k,stow:G,fetch:b,reset:Q,show:E,check:q,apply:m,load:T,copy:u,undo:()=>V(h,f),redo:()=>V(f,h),get canUndo(){return h.length>0},get canRedo(){return f.length>0},first:r}}var ix=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),wd=i=>{let t=ix(i);return`<header><button id="r3-home">ホームへ</button><h1>${t}のお部屋</h1><p id="r3-say" role="status"></p></header>
<div class="st"><canvas aria-label="3Dのお部屋と、${t}。指やマウスで回せます"></canvas><button id="r3-look">眺める</button><button id="r3-photo">写真</button><button id="r3-edit">家具を動かす</button><button id="r3-pick">家具をえらぶ</button><button id="r3-back">もどる</button><p id="r3-hint" hidden>画面を押すと「もどる」が出ます</p><p id="r3-cap" aria-hidden="true" hidden><b></b><span></span></p><i id="r3-flash"></i><p id="r3-msg">${t}を呼んでいます…</p></div>
<footer><p class="tip" id="r3-tip" role="status" data-t="家具・床・${t}を押してみてね。指で回せます。">家具・床・${t}を押してみてね。指で回せます。</p><div class="g tools" role="group" aria-label="もようがえ"><button id="r3-undo">もどす</button><button id="r3-redo">やりなおす</button><button id="r3-reset">はじめの配置</button><button id="r3-done">できた</button></div><div class="g" id="r3-bag" role="group" aria-label="しまった家具"></div><div id="r3-pop" role="group" aria-label="えらんだ家具" hidden><b id="r3-name"></b><button id="r3-turn">回す</button><button id="r3-stow">しまう</button><button id="r3-shut" aria-label="閉じる">✕</button></div><div class="g acts" role="group" aria-label="${t}にお願いする"><button data-act="sofa" aria-pressed="false">ソファ</button><button data-act="sleep" aria-pressed="false">ねる</button><button data-act="tea" aria-pressed="false">お茶</button><button data-act="desk" aria-pressed="false">配信</button><button data-act="nook" aria-pressed="false">絵本</button><button data-act="shelf" aria-pressed="false">本棚</button><button data-act="flowers" aria-pressed="false">お花</button><button data-act="trophy" aria-pressed="false">トロフィー</button><button data-act="stars" aria-pressed="false">お星さま</button><button data-act="dance" aria-pressed="false">ダンス</button><button id="r3-auto" aria-pressed="true">おまかせ</button></div><div class="g w"><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕方</button><button data-k="time" data-v="night">夜</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div id="r3-ph" role="group" aria-label="写真"><div class="g top"><button id="r3-px">おわる</button><p class="tip" id="r3-pt" role="status"></p></div>
<div class="g"><div class="g" role="group" aria-label="写真の形"><button data-p="shape" data-v="sq">しかく</button><button data-p="shape" data-v="tate">たて</button><button data-p="shape" data-v="yoko">よこ</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div class="g" role="group" aria-label="${t}のポーズ"><button data-p="pose" data-v="">そのまま</button><button data-p="pose" data-v="look" aria-label="こっちを見る">こっち</button><button data-p="pose" data-v="wave">手をふる</button><button data-p="pose" data-v="cheer">ばんざい</button><button data-p="pose" data-v="tilt" aria-label="首をかしげる">こてん</button></div>
<div class="g" role="group" aria-label="背景の色"><button class="c" data-p="bg" data-v="room" aria-label="背景：お部屋の色"></button><button class="c" data-p="bg" data-v="white" aria-label="背景：白"></button><button class="c" data-p="bg" data-v="pink" aria-label="背景：ピンク"></button><button class="c" data-p="bg" data-v="blue" aria-label="背景：水色"></button><button class="c" data-p="bg" data-v="green" aria-label="背景：みどり"></button><button class="c" data-p="bg" data-v="none" aria-label="背景：なし（透明）"></button><button id="r3-name1" aria-pressed="false" aria-label="名前と日付を入れる">文字</button></div>
<div class="g shot"><button id="r3-shot">撮る</button><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕</button><button data-k="time" data-v="night">夜</button></div></div></div></footer>`};var Ed=[[-.6,.14],[.05,.14],[-.6,.79],[.05,.79]].map(([i,t])=>[i,t,i+.55,t+.57]);function Td(i){let t=i.it.window,e=new Pt,n=new z(.3,-.46,1).normalize(),s=new z(0,.75,.06),r=9;e.visible=!1,t.add(e);let o=new xa(16766876,0,0,.13,0,0);o.position.copy(s).addScaledVector(n,-r),o.target.position.copy(s),e.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.near=4,o.shadow.camera.far=22,o.shadow.radius=3,o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.autoUpdate=!1;let a=document.createElement("canvas");a.width=a.height=192;let l=a.getContext("2d"),c=new tn(o.angle*2*180/Math.PI,1,1,30);l.fillStyle="#000",l.fillRect(0,0,192,192),c.position.copy(o.position),c.lookAt(s),c.updateMatrixWorld(),c.updateProjectionMatrix();let h=new z;for(let[N,tt,W,H]of Ed)for(let[E,B]of[[.03,.35],[0,.6],[-.03,1]]){l.fillStyle=`rgba(255,255,255,${B})`,l.beginPath();for(let[F,I]of[[N-E,tt-E],[W+E,tt-E],[W+E,H+E],[N-E,H+E]])h.set(F,I,.06).project(c),l.lineTo((h.x*.5+.5)*192,(.5-h.y*.5)*192);l.fill()}let f=new Cn(a);f.colorSpace=Je,o.map=f;let u=[],d=[],g=14;for(let[N,tt,W,H]of Ed)for(let E=0;E<g;E++){let B=N+(W-N)*(E+.5)/g,F=[[B,tt],[B,H]].map(([gt,_t])=>new z(gt,_t,.1)),I=F.map(gt=>gt.clone().addScaledVector(n,2.3)),lt=[F[0],F[1],I[1],F[0],I[1],I[0]],ut=[1,1,0,1,0,0];lt.forEach((gt,_t)=>{u.push(gt.x,gt.y,gt.z);let wt=ut[_t]*.0062;d.push(wt,wt*.84,wt*.58)})}let y=new Te;y.setAttribute("position",new pe(u,3)),y.setAttribute("color",new pe(d,3));let m=new Rt(y,new Ve({vertexColors:!0,transparent:!0,blending:cs,depthWrite:!1,side:Ee,toneMapped:!1}));m.renderOrder=6,m.raycast=()=>{},e.add(m);let p=34,T=Array.from({length:p},(N,tt)=>{let W=H=>{let E=Math.sin(tt*127.1+H*311.7)*43758.5;return E-Math.floor(E)};return[W(1),W(2),W(3),W(4)]}),x=new Te,_=new Float32Array(p*3);x.setAttribute("position",new pe(_,3));let D=document.createElement("canvas");D.width=D.height=32;let A=D.getContext("2d"),R=A.createRadialGradient(16,16,0,16,16,16);R.addColorStop(0,"rgba(255,246,214,1)"),R.addColorStop(1,"rgba(255,236,190,0)"),A.fillStyle=R,A.fillRect(0,0,32,32);let V=new la(x,new Yr({map:new Cn(D),size:.045,transparent:!0,depthWrite:!1,opacity:.75,blending:cs,toneMapped:!1}));V.frustumCulled=!1,V.renderOrder=7,V.raycast=()=>{},e.add(V);let S=N=>{let tt=x.attributes.position;T.forEach(([W,H,E,B],F)=>{let I=.15+2.1*((E+N*.012*(.6+B))%1),lt=-.55+W*1.1+Math.sin(N*.35+B*9)*.06,ut=.2+H*1.1+Math.sin(N*.28+W*9)*.07;tt.setXYZ(F,lt+n.x*I,ut+n.y*I,.1+n.z*I)}),tt.needsUpdate=!0};S(0);let M=[];for(let N of[t,...Object.values(i.sh)])N.traverse(tt=>{tt.isMesh&&tt.castShadow&&M.push(tt)});return{light:o,on(N){e.visible=N,o.intensity=N?7.5:0;for(let tt of M)tt.castShadow=!N;o.shadow.needsUpdate=!0},drift(N){e.visible&&S(N)}}}var Sr={sq:[1600,1600],tate:[1440,1800],yoko:[1920,1080]},sx={morn:["#eaf1f8","#f6d9b8"],day:["#fbf1e0","#efd2a4"],eve:["#f6d3b4","#e3a477"],night:["#23273a","#171a28"]},Ad={white:"#ffffff",pink:"#fbdfe3",blue:"#d8ebf4",green:"#dfecd0"},zh=(i,t)=>[i==="none"?null:i==="room"?sx[t]:[Ad[i],Ad[i]],i==="room"&&t==="night"?["#fff3df","#171a28"]:["#4a2f1b","#fffaf1"]];function Cd(i,t,e,n,s,r){i.r.setPixelRatio(1),i.r.setSize(t,e,!1),i.c.aspect=t/e,i.c.updateProjectionMatrix(),i.r.render(i.s,i.c);let o=document.createElement("canvas"),a=o.getContext("2d");if(o.width=t,o.height=e,n){let l=a.createLinearGradient(0,0,0,e);l.addColorStop(.5,n[0]),l.addColorStop(1,n[1]),a.fillStyle=l,a.fillRect(0,0,t,e)}if(a.drawImage(i.r.domElement,0,0,t,e),r){let l=Math.min(t,e),c=l*.045,h=l*.045,f=e-l*.04,u=getComputedStyle(i.r.domElement).fontFamily;a.fillStyle=s[0],a.shadowColor=s[1],a.textBaseline="alphabetic",a.lineJoin="round";for(let[d,g,y]of[[r[0],c,f-c*1.12],[r[1],c*.72,f-c*.2]]){a.font=`700 ${g}px ${u}`;for(let m of[c*.35,c*.12,0])a.shadowBlur=m,a.fillText(d,h,y,t-h*2)}}return o}function rx(i,t){let e=t.name||"めめ";i.innerHTML=wd(e);let n=L=>i.querySelector(L.replace("#","#r3-")),s=L=>[...i.querySelectorAll(L)],r=n("canvas"),o=n("#say"),a=i,l=new AbortController,c=(L,yt,zt)=>window.addEventListener(L,yt,{signal:l.signal,capture:!!zt}),h=!1,f=matchMedia("(prefers-reduced-motion: reduce)").matches,u=fi.home,d;try{d=Ff(r)}catch(L){return console.warn(L),n("#msg").textContent="この端末では、3Dを表示できませんでした。",n("#home").onclick=()=>t.close(),{ok:!1,mini(){},close(){i.replaceChildren()}}}let g=Wf({line:1}),y=_d(!0,["home"],t.deco,()=>_t?.()),m=yd(),p=new Ca(d.c,r),T={time:(L=>L<5||L>=19?"night":L<10?"morn":L<16?"day":"eve")(new Date().getHours()),cam:"all"};g.line.forEach(L=>{L.visible=!1}),d.s.add(g.g,y.g,m),Object.assign(p,{enablePan:!1,enableDamping:!0,minDistance:3,maxDistance:60,minPolarAngle:.5,maxPolarAngle:1.52,minAzimuthAngle:-.05,maxAzimuthAngle:Math.PI/2+.05,rotateSpeed:.7});let x={size:u,night:0,auto:!f,say(L,yt,zt){o.textContent=e+"："+L,s("[data-act]").forEach(Yt=>Yt.setAttribute("aria-pressed",Yt.dataset.act===yt)),zt==="do"&&T.cam==="near"&&!E&&!pt&&(H=Z(It(yt)))}},_=0,D=L=>{T.cam=L,_=L==="near"?1:0},A=!!t.mini,R=!1,V=0,S=0,M=0,N=0,tt=0,W=0,H=null,E=!1,B=0,F=Sd(y,u,t),I=Md(g,y,m,x,F),lt=F.settle(()=>(I.survey(),I.lost().length)),ut=y.it.lamp.userData.light,gt=Td(y),_t=()=>{N=performance.now()+3e3},wt=(L,yt,zt)=>L+(yt-L)*zt;d.r.shadowMap.autoUpdate=!1,d.k.shadow.autoUpdate=ut.shadow.autoUpdate=!1;let st=(L,yt)=>{L&&(d.k.shadow.needsUpdate=!0),yt&&(ut.shadow.needsUpdate=gt.light.shadow.needsUpdate=!0),d.r.shadowMap.needsUpdate=!0},xt={sofa:.12,tea:0,desk:-Math.PI/2,nook:.65,flowers:0,trophy:Math.PI,stars:Math.PI-.55,shelf:Math.PI*1.5,sun:Math.PI,sleep:0},It=L=>{let yt=I.A[L].az;if(!(L in xt)||!I.spot)return yt;let zt=(I.spot.r-xt[L])%(2*Math.PI);return zt>Math.PI&&(zt-=2*Math.PI),zt<-Math.PI&&(zt+=2*Math.PI),Math.max(.05,Math.min(1.52,yt+(L==="tea"?0:zt)))},vt=new z,Nt=!1,U=0,J=()=>Nt&&T.cam==="near"&&!H&&(E||performance.now()<U),Z=L=>_<=0?{t:[0,1.05,0],az:Math.PI/4,el:.47,d:k()}:{follow:!0,t:Q(),az:L??p.getAzimuthalAngle(),el:wt(.47,.27,Math.min(1,_)),d:b(_)},k=()=>{let L=d.c.aspect,yt=.2126,zt=(u.W+u.D)/9.6;return Nt?Math.max(4.15*zt/(yt*L),3.75/yt):Math.max(3.75*zt/(yt*L),(3+(zt-1)*3.6)/yt)},G=()=>Math.max(1.55/(.2126*d.c.aspect),1.6/.2126),b=L=>k()*(G()/k())**L,Q=()=>{let L=q(),yt=Math.min(1,_*1.25);return[L[0]*yt,wt(1.05,L[1]+Math.max(0,_-1)*.22,yt),L[2]*yt]},q=()=>{if(I.lying){let L=I.at("bed",0,.8,-.12);return[L.x+vt.x,L.y+vt.y,L.z+vt.z]}return O()},O=()=>[g.g.position.x+vt.x,.72+Math.min(.45,Math.max(0,g.g.position.y))*.8+vt.y,g.g.position.z+vt.z],X=L=>{p.target.set(...L.t),d.c.position.set(L.t[0]+Math.sin(L.az)*Math.cos(L.el)*L.d,L.t[1]+Math.sin(L.el)*L.d,L.t[2]+Math.cos(L.az)*Math.cos(L.el)*L.d)},dt=()=>({t:p.target.toArray(),az:p.getAzimuthalAngle(),el:Math.PI/2-p.getPolarAngle(),d:d.c.position.distanceTo(p.target)}),Y=()=>{let L=x.morn=T.time==="morn";x.night={morn:0,day:0,eve:.4,night:1}[T.time],gt.on(L),d.mood(!0,L?-1:x.night,!0),d.k.shadow.autoUpdate=!1,y.night(L?-1:x.night),a.classList.remove("morn","eve","night"),T.time!=="day"&&a.classList.add(T.time),I.bake(),st(!0,!0),_t(),Nt&&En()},C=()=>{s("[data-k]").forEach(L=>L.setAttribute("aria-pressed",T[L.dataset.k]===L.dataset.v)),t.zoomed?.(_>.5)},v=()=>!Ze&&!Nt&&!pt,$=()=>{p.enableZoom=!v()},ht=(L,yt,zt)=>{_=Math.max(0,Math.min(1.5,L)),_<.04&&(_=0),T.cam=_>.5?"near":"all",H=null,R=!0;let Yt=dt();X({t:Q(),az:Yt.az,el:Math.max(.08,Math.min(1.05,zt-.2*(Math.min(1,_)-Math.min(1,yt)))),d:b(_)}),p.update(),C(),_t()},it=null,nt=L=>Math.hypot(L.touches[0].clientX-L.touches[1].clientX,L.touches[0].clientY-L.touches[1].clientY)||1;r.addEventListener("touchstart",L=>{if(L.touches.length!==2||!v()){it=null;return}L.preventDefault(),it={g:nt(L),z:_,el:dt().el}},{passive:!1}),r.addEventListener("touchmove",L=>{!it||L.touches.length!==2||(L.preventDefault(),E=!0,ht(it.z+Math.log(nt(L)/it.g)/Math.log(k()/G())*1.15,it.z,it.el))},{passive:!1});for(let L of["touchend","touchcancel"])r.addEventListener(L,()=>{it&&(it=null,E=!1,_t())});r.addEventListener("gesturestart",L=>L.preventDefault()),r.addEventListener("wheel",L=>{if(!v()||A&&!L.ctrlKey)return;L.preventDefault();let yt=Math.max(-60,Math.min(60,L.deltaY*(L.deltaMode?16:1)));ht(_-yt*(L.ctrlKey?.012:.0022),_,dt().el)},{passive:!1});let Tt=()=>{let L=r.clientWidth,yt=r.clientHeight;return!L||!yt?!1:((L!==S||yt!==M)&&(S=L,M=yt,d.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),d.r.setSize(L,yt,!1),d.c.aspect=L/yt,d.c.updateProjectionMatrix(),(!W||!R)&&(X(pt?un(0):Z()),H=null),Nt&&En(),_t()),!0)},Ct=0;function Dt(L){if(h||(requestAnimationFrame(Dt),document.hidden||d.r.getContext().isContextLost()||W&&t.quiet?.())||L-tt<(H||L<N?14:31))return;let yt=Math.min(.06,(L-tt)/1e3);if(tt=L,!Tt())return;Nt&&(x.eye=d.c.position,J()&&(vt.set(0,0,0),vt.fromArray(q()).negate().add(p.target)));let zt=I.step(f&&I.phase==="do"?0:yt);if(f||(y.sway(Ct+=yt),gt.drift(Ct)),F.drag&&at&&(at=!1,F.drag.k!=="rug"&&!Xe[F.drag.k]&&(L-V>110?(V=L,I.survey(),I.dodge()):at=!0),st(!0,(x.night&&F.drag.k==="lamp"||x.morn&&F.drag.k==="window")&&W%5===0)),(zt.moved||++B>4)&&(st(!0,!1),B=0),zt.bake&&(x.night||x.morn)){let Yt=zt.bake==="with";g.body.castShadow=Yt,st(!0,!0),At=!0}if(pt&&Ln(yt,L),H){let Yt=f?1:1-Math.exp(-yt*5),Se=dt();H.follow&&(H.t=Q());let ze={t:Se.t.map((qe,An)=>wt(qe,H.t[An],Yt)),az:wt(Se.az,H.az,Yt),el:wt(Se.el,H.el,Yt),d:wt(Se.d,H.d,Yt)};X(ze),Math.abs(Se.d-H.d)<.02&&Math.abs(Se.az-H.az)<.004&&(H=null),N=L+300}else if(_>0&&!pt&&!J()){let Yt=1-Math.exp(-yt*5),Se=Q(),ze=Se.map((An,di)=>(An-p.target.getComponent(di))*Yt),qe=new z(...ze);p.target.add(qe),d.c.position.add(qe)}Nt&&p.target.clamp(_e,Ce),p.update(),d.r.render(d.s,d.c),At&&(g.body.castShadow=!0,st(!0,!1),At=!1),W++||(n("#msg").hidden=!0,i.dataset.ready="1")}let At=!1,Mt=new dr,Lt=new St,Xt=new z,$t=new xn(new z(0,1,0),0),Vt=new hn;function ne(L,yt){if(pt)return ii();let zt=r.getBoundingClientRect();Lt.set((L-zt.left)/zt.width*2-1,1-(yt-zt.top)/zt.height*2),Mt.setFromCamera(Lt,d.c);let Yt=g.g.position,Se=di=>Mt.ray.intersectBox(di,Xt)?Xt.distanceTo(d.c.position):1e9;if(I.lying){let di=I.at("bed",0,.85,-.1);Vt.min.copy(di).addScalar(-.42),Vt.max.copy(di).addScalar(.42)}else Vt.min.set(Yt.x-.36,Yt.y,Yt.z-.36),Vt.max.set(Yt.x+.36,Yt.y+1.3,Yt.z+.36);let ze=Se(Vt),qe="meme",An=F.pick(Lt.x,Lt.y,d.c);if(An&&An.k!=="rug"&&An.d<ze&&(ze=An.d,qe=An.k),qe==="meme"&&ze<1e9)return t.poke?.(),I.poke();if(Nt&&qe!=="sofa"&&oe.pose&&oe.pose!=="look"&&Tn("look"),qe!=="meme"){let di=I.OWN[qe];if(F.has(I.NEED[di]??qe))return I.go(di);let fo=F.P[qe];return I.go("rest",new z(fo[0]+Math.sin(fo[3])*.9,0,fo[2]+Math.cos(fo[3])*.9))}!Mt.ray.intersectPlane($t,Xt)||Math.abs(Xt.x)>u.W/2||Math.abs(Xt.z)>u.D/2||I.go("rest",Xt.clone().setY(0))}let jt=null;r.addEventListener("pointerdown",L=>{jt=jt||Ze?{no:1}:{x:L.clientX,y:L.clientY,t:L.timeStamp,id:L.pointerId}}),c("pointerup",L=>{let yt=jt;jt=null,yt&&!yt.no&&L.pointerId===yt.id&&Math.hypot(L.clientX-yt.x,L.clientY-yt.y)<9&&L.timeStamp-yt.t<450&&ne(L.clientX,L.clientY)}),c("pointercancel",()=>{jt=null}),p.addEventListener("start",()=>{R=!0,bt=performance.now()+9e3,H=null,E=!0,_t()}),p.addEventListener("end",()=>{E=!1,U=performance.now()+700,bt=performance.now()+9e3,_t()}),s("[data-k]").forEach(L=>{L.onclick=()=>{let yt=L.dataset.k;yt==="time"?T.time=L.dataset.v:D(L.dataset.v),C(),yt==="time"?Y():(vt.set(0,0,0),R=!1,H=Z(I.phase==="do"?It(I.act):void 0))}}),s("[data-act]").forEach(L=>{L.onclick=()=>I.go(L.dataset.act)});let re=n("#auto");re.onclick=()=>{x.auto=!x.auto,re.setAttribute("aria-pressed",x.auto)},re.setAttribute("aria-pressed",x.auto);let et=L=>L.preventDefault();r.addEventListener("webglcontextlost",et),r.addEventListener("webglcontextrestored",()=>{d.env(),d.k.shadow.map?.dispose(),d.k.shadow.map=null;for(let L of[ut,gt.light])L.shadow.map?.dispose(),L.shadow.map=null;I.bake(),st(!0,!0),S=0,_t()});let Ft=0,pt=!1,bt=0,Gt=0,Bt=0,Qt=0,Le=!0,Fe=n("#back"),xe=26,un=L=>{Bt+=L;let yt=Math.floor(Bt/xe)%3,zt=Math.sin(Bt*.11),Yt=d.c.aspect,Se=.2126,ze=(()=>{let An=(u.W+u.D)/9.6;return Math.max(3.75*An/(Se*Yt),(3+(An-1)*3.6)/Se)})(),qe=q();if(yt===0){let An=I.phase==="do"?It(I.act):Math.PI/4;return{t:qe,az:Math.max(.05,Math.min(1.5,An+zt*.16)),el:.22+Math.sin(Bt*.07)*.04,d:Math.max(1.7/(Se*Yt),1.75/Se)}}return yt===1?{t:[qe[0]*.55,1,qe[2]*.55],az:Math.PI/4+zt*.42,el:.34,d:ze*.56}:{t:[0,1.05,0],az:Math.PI/4+zt*.3,el:.47+Math.sin(Bt*.07)*.05,d:ze*1.04}},Ln=(L,yt)=>{if(E||yt<bt||f)return;let zt=un(L),Yt=dt(),Se=1-Math.exp(-L*1.1);X({t:Yt.t.map((ze,qe)=>wt(ze,zt.t[qe],Se)),az:wt(Yt.az,zt.az,Se),el:wt(Yt.el,zt.el,Se),d:wt(Yt.d,zt.d,Se)}),p.update()},ii=()=>{Fe.classList.add("on"),clearTimeout(Qt),Qt=setTimeout(()=>Fe.classList.remove("on"),3500)},Ni=L=>{pt=L,$(),a.classList.toggle("gaze",L),H=null,R=!1,bt=0,Bt=0,L?(Le=x.auto,x.auto=!f,n("#hint").hidden=!1,Ft=setTimeout(()=>{n("#hint").hidden=!0},4e3),ii(),Fe.focus({preventScroll:!0})):(x.auto=Le,D("all"),C(),Fe.classList.remove("on"),clearTimeout(Qt),H=Z(),n("#look").focus({preventScroll:!0})),_t()};n("#look").onclick=()=>Ni(!0),Fe.onclick=()=>Ni(!1),c("keydown",L=>{pt&&(L.key==="Escape"?(L.preventDefault(),Ni(!1)):ii())}),c("mousemove",L=>{pt&&Math.abs(L.movementX)+Math.abs(L.movementY)>3&&ii()});let Ze=!1,P=null,at=!1,ct=0,ft=null,Ot=n(".st"),kt=n("#pop"),he=n("#bag"),Ne=n("#tip"),He=new Set,be=null,de="つかんで動かす。押すと、回す・しまう。",w=(L,yt)=>{Ne.textContent=L,clearTimeout(ct),yt||(ct=setTimeout(()=>{Ne.textContent=Ze?de:Ne.dataset.t},4200))},K={sofa:"ソファ",tea:"お茶のテーブル",desk:"配信デスク",nook:"絵本コーナー",flowers:"お花の木箱",trophy:"トロフィー棚",stars:"星のモビール",shelf:"本棚",sun:"窓",sleep:"ベッド"},rt=()=>{n("#undo").disabled=!F.canUndo,n("#redo").disabled=!F.canRedo,n("#reset").disabled=!1,he.replaceChildren();let L=F.out,yt=document.createElement("span");yt.textContent=L.length?"しまった家具":"しまった家具はありません",he.append(yt);for(let zt of L){let Yt=document.createElement("button");Yt.textContent=Ki[zt]+"を出す",Yt.dataset.fetch=zt,Yt.onclick=()=>{F.fetch(zt)?(ot(),Et(zt),w(Ki[zt]+"を出しました")):w("置ける場所がありません。ほかの家具を動かしてみてください。")},he.append(Yt)}s("[data-act]").forEach(zt=>{let Yt=I.NEED[zt.dataset.act];zt.hidden=!!Yt&&!F.has(Yt)})},ot=()=>{I.survey(),I.dodge(),I.bake(),st(!0,!0),_t(),rt(),F.has("desk")&&x.night&&y.night(x.night),C()},j=()=>{let L=I.lost();return L.length?e+"が行けない所："+L.map(yt=>K[yt]).join("、"):""},Et=L=>{P=L,x.watch=L?y.it[L].position:null,kt.hidden=!L,he.hidden=!!L,L?(n("#name").textContent=Ki[L],n("#turn").hidden=!!Xe[L],F.show(L,F.P[L],!0)):F.show(null),_t()},Ut=L=>{if(Ze=L,$(),a.classList.toggle("edit",L),be=null,L)n("#msg").hidden=!0,x.hold=x.auto,x.auto=!1,I.go("rest"),D("all"),C(),R=!1,H=Z(),w(de,!0),o.textContent=e+"：模様がえを見ています";else{let yt=ft;Et(null),x.auto=x.hold,Ne.textContent=Ne.dataset.t,clearTimeout(ct),ot();let zt=yt&&F.has(yt)&&I.OWN[yt];zt&&I.go(zt)||(o.textContent=e+"："+I.A.rest.say());let Yt=j();Yt&&w(Yt)}ft=null,rt(),_t()},Wt=L=>{let yt=r.getBoundingClientRect();return[(L.clientX-yt.left)/yt.width*2-1,1-(L.clientY-yt.top)/yt.height*2]};Ot.addEventListener("pointerdown",L=>{if(!Ze||L.target!==r)return;if(He.add(L.pointerId),He.size>1){F.drag||(be=null);return}if(L.button)return;let yt=F.pick(...Wt(L),d.c);be=yt?{h:yt,x:L.clientX,y:L.clientY,id:L.pointerId}:{x:L.clientX,y:L.clientY,id:L.pointerId},yt&&(p.enableRotate=!1)},!0),c("pointermove",L=>{if(!be||L.pointerId!==be.id)return;let yt=Math.hypot(L.clientX-be.x,L.clientY-be.y);be.h&&!F.drag&&yt>7&&(p.enabled=!1,H=null,F.grab(be.h),P=be.h.k,x.watch=y.it[P].position),F.drag?(F.move(...Wt(L),d.c),at=!0,_t(),r.style.cursor="grabbing"):yt>7&&(be.far=!0)});let qt=(L,yt)=>{if(He.delete(L.pointerId),!Ze){He.size||(p.enabled=p.enableRotate=!0);return}if(F.drag&&be&&L.pointerId===be.id){let zt=F.drop(yt);ft=zt.moved?zt.k:ft,ot(),Et(zt.k);let Yt=j();yt?w("もとの場所にもどしました"):zt.full?w("そこには置けないので、もとの場所にもどしました。"):Yt?w(Yt):zt.slid?w("ほかの家具と重ならない所に置きました。"):w(de,!0),F.saved||w("この端末には保存できませんでした。"),be=null}else be&&L.pointerId===be.id&&(!be.far&&!yt&&Et(be.h?be.h.k===P?null:be.h.k:null),be=null);He.size||(p.enabled=p.enableRotate=!0,r.style.cursor="")};c("pointerup",L=>qt(L,!1)),c("pointercancel",L=>qt(L,!0)),n("#edit").onclick=()=>Ut(!0),n("#done").onclick=()=>Ut(!1);let ee=()=>{if(!(!P||Xe[P]))if(F.spin(P)){ft=P,ot();let L=j();w(L||de,!L)}else w("ここだと回せません。広い所へ動かしてください。")},se=()=>{if(!P)return;let L=P;F.stow(L),Et(null),ot(),w(Ki[L]+"をしまいました")};n("#turn").onclick=ee,n("#stow").onclick=se,n("#shut").onclick=()=>Et(null);let Zt=L=>{if(!L())return;let yt=P;Et(null),ot(),yt&&F.has(yt)&&Et(yt)};n("#undo").onclick=()=>Zt(F.undo),n("#redo").onclick=()=>Zt(F.redo),n("#reset").onclick=()=>{Zt(F.reset),w("はじめの配置にしました。「もどす」で戻せます。")},c("keydown",L=>{if(!Ze)return;let yt=L.key;if((L.ctrlKey||L.metaKey)&&yt.toLowerCase()==="z")return L.preventDefault(),Zt(L.shiftKey?F.redo:F.undo);if(yt==="Escape")return L.preventDefault(),P?Et(null):Ut(!1);if(!P||L.target.closest?.("button"))return;let Yt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[yt];Yt?(L.preventDefault(),F.nudge(P,...Yt)&&(ft=P,ot())):yt==="r"?ee():yt==="Delete"&&se()}),rt();let _e=new z(-4,0,-3.4),Ce=new z(4,3,3.4),oe={shape:"sq",pose:"",bg:"room",name:!1},ln=!0,ye=!1,Jt=()=>{let L=new Date;return[e+"のお部屋",[L.getFullYear(),L.getMonth()+1,L.getDate()].join(".")]},En=()=>{let[L,yt]=zh(oe.bg,T.time);r.style.background=L?`linear-gradient(${L[0]} 50%,${L[1]})`:"repeating-conic-gradient(#fff 0 25%,#dcd6cf 0 50%) 0 0/20px 20px";let zt=n("#cap"),Yt=Math.min(r.clientWidth,r.clientHeight),Se=r.parentNode;if(zt.hidden=!oe.name,oe.name){let ze=Jt();zt.children[0].textContent=ze[0],zt.children[1].textContent=ze[1],zt.style.cssText=`left:${r.offsetLeft+Yt*.045}px;bottom:${Se.clientHeight-r.offsetTop-r.clientHeight+Yt*.04}px;font-size:${Yt*.045}px;color:${yt[0]};text-shadow:0 0 .35em ${yt[1]},0 0 .12em ${yt[1]}`}},ge=()=>{s("[data-p]").forEach(L=>L.setAttribute("aria-pressed",oe[L.dataset.p]===L.dataset.v)),n("#name1").setAttribute("aria-pressed",oe.name)},Tn=L=>{oe.pose=x.pose=L,x.auto=ln&&!L,L&&L!=="look"&&I.act!=="rest"&&!(I.act==="sofa"&&I.phase==="do")&&I.go("rest"),ge(),_t()},Yn=L=>{Ze||(Nt=L,vt.set(0,0,0),a.classList.toggle("photo",L),p.enablePan=L,p.minDistance=L?2.6:3,R=!1,H=null,D("all"),$(),L?(ln=x.auto,Object.assign(oe,{pose:"",bg:"room",name:!1}),r.style.setProperty("--ra",Sr[oe.shape][0]/Sr[oe.shape][1]),n("#pt").textContent=matchMedia("(pointer:coarse)").matches?"指1本で回す、2本で大きさと位置":"ドラッグで回す、ホイールで大きさ、右ボタンで位置",ge()):(x.pose="",x.auto=ln,x.eye=null,r.style.background="",n("#cap").hidden=!0),C(),S=0,_t(),n(L?"#shot":"#photo").focus({preventScroll:!0}))};s("[data-p]").forEach(L=>{L.onclick=()=>{let yt=L.dataset.p,zt=L.dataset.v;if(yt==="pose")return Tn(zt);oe[yt]=zt,yt==="shape"?r.style.setProperty("--ra",Sr[zt][0]/Sr[zt][1]):En(),ge(),_t()}}),n("#name1").onclick=()=>{oe.name=!oe.name,ge(),En()},n("#photo").onclick=()=>Yn(!0),n("#px").onclick=()=>Yn(!1),n("#shot").onclick=async()=>{if(!(ye||!W||d.r.getContext().isContextLost())){ye=!0;try{let[L,yt]=Sr[oe.shape];I.wink();let zt=Cd(d,L,yt,...zh(oe.bg,T.time),oe.name?Jt():null);d.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),d.r.setSize(S,M,!1),d.c.aspect=S/M,d.c.updateProjectionMatrix(),d.r.render(d.s,d.c),f||(n("#flash").animate([{opacity:.9},{opacity:0}],300),await new Promise(Yt=>setTimeout(Yt,260))),h||await t.photo?.(zt)}catch(L){console.warn(L),n("#pt").textContent="うまく撮れませんでした。もう一度ためしてください。"}finally{ye=!1}}},c("keydown",L=>{if(!(L.key!=="Escape"||L.defaultPrevented||t.quiet?.())){if(Nt)return L.preventDefault(),Yn(!1);!A&&!Ze&&!pt&&t.close()}},!0),n("#home").onclick=()=>t.close(),o.textContent=e+"："+I.A.rest.say(),C(),Y(),lt.length&&w("新しい家具「"+lt.join("・")+"」がふえました。置く所が足りないので「しまった家具」に入れてあります。「家具を動かす」から出せます。",!0),requestAnimationFrame(Dt);let gn=()=>{h||(h=!0,l.abort(),clearTimeout(ct),clearTimeout(Qt),clearTimeout(Ft),p.dispose(),r.removeEventListener("webglcontextlost",et),d.s.traverse(L=>{L.geometry?.dispose(),L.shadow?.dispose?.()}),d.s.environment?.dispose(),d.r.dispose(),d.r.forceContextLoss(),i.replaceChildren(),i.className="",delete i.dataset.ready)},Oi=L=>{A=L,Ze&&Ut(!1),pt&&Ni(!1),Nt&&Yn(!1),a.classList.toggle("r3s",L),D("all"),$(),C(),R=!1,S=0,_t()};return Oi(A),n("#pick").hidden=!t.pick,n("#pick").onclick=()=>t.pick(),{ok:!0,mini:Oi,close:gn,near(L=_<=.5){return D(L?"near":"all"),R=!1,vt.set(0,0,0),H=Z(I.phase==="do"?It(I.act):void 0),C(),_t(),L},get zoom(){return _},L:I,ar:F,cam:dt,at(L){let yt=I.bx[L].getCenter(new z).project(d.c),zt=r.getBoundingClientRect();return[zt.left+(yt.x+1)/2*zt.width,zt.top+(1-yt.y)/2*zt.height]},me(){let L=new z(...q());L.project(d.c);let yt=r.getBoundingClientRect();return[yt.left+(L.x+1)/2*yt.width,yt.top+(1-L.y)/2*yt.height]},get edit(){return Ze},get gaze(){return pt},get photo(){return Nt}}}return Ud(ox);})();
