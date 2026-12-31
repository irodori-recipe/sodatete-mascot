var Room3D=(()=>{var ja=Object.defineProperty;var Od=Object.getOwnPropertyDescriptor;var Fd=Object.getOwnPropertyNames;var Bd=Object.prototype.hasOwnProperty;var zd=(i,t)=>{for(var e in t)ja(i,e,{get:t[e],enumerable:!0})},kd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Fd(t))!Bd.call(i,s)&&s!==e&&ja(i,s,{get:()=>t[s],enumerable:!(n=Od(t,s))||n.enumerable});return i};var Vd=i=>kd(ja({},"__esModule",{value:!0}),i);var dv={};zd(dv,{open:()=>fv});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hd=0,qh=1,Gd=2;var Ea=1,Wd=2,bi=3,Zi=0,$e=1,xe=2,Yi=0,Js=1,fs=2,Yh=3,Zh=4,Xd=5,cs=100,qd=101,Yd=102,Zd=103,$d=104,Jd=200,Kd=201,jd=202,Qd=203,Nc=204,Oc=205,tp=206,ep=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,cp=214,Fc=0,Bc=1,zc=2,tr=3,kc=4,Vc=5,Hc=6,Gc=7,df=0,lp=1,hp=2,ti=0,up=1,fp=2,dp=3,pp=4,mp=5,gp=6,rh=7,$h="attached",_p="detached",pf=300,er=301,nr=302,Wc=303,Xc=304,Ta=306,ds=1e3,hs=1001,qc=1002,kn=1003,yp=1004;var _o=1005;var li=1006,Qa=1007;var us=1008;var Ei=1009,mf=1010,gf=1011,Gr=1012,oh=1013,ps=1014,hi=1015,ro=1016,ah=1017,ch=1018,ir=1020,_f=35902,yf=1021,vf=1022,Gn=1023,xf=1024,Mf=1025,Ks=1026,sr=1027,bf=1028,lh=1029,Sf=1030,hh=1031;var uh=1033,Zo=33776,$o=33777,Jo=33778,Ko=33779,Yc=35840,Zc=35841,$c=35842,Jc=35843,Kc=36196,jc=37492,Qc=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,cl=37816,ll=37817,hl=37818,ul=37819,fl=37820,dl=37821,jo=36492,pl=36494,ml=36495,wf=36283,gl=36284,_l=36285,yl=36286;var Qo=2300,vl=2301,tc=2302,Jh=2400,Kh=2401,jh=2402;var vp=3200,xp=3201;var Ef=0,Mp=1,Xi="",en="srgb",gr="srgb-linear",Aa="linear",De="srgb";var Ps=7680;var Qh=519,bp=512,Sp=513,wp=514,Tf=515,Ep=516,Tp=517,Ap=518,Rp=519,xl=35044;var tu="300 es",Si=2e3,ta=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Fr=Math.PI/180,rr=180/Math.PI;function ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function fh(i,t){return(i%t+t)%t}function Cp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pp(i,t,e){return i!==t?(e-i)/(t-i):0}function Br(i,t,e){return(1-e)*i+e*t}function Ip(i,t,e,n){return Br(i,t,1-Math.exp(-e*n))}function Lp(i,t=1){return t-Math.abs(fh(i,t*2)-t)}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Np(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Op(i,t){return i+Math.random()*(t-i)}function Fp(i){return i*(.5-Math.random())}function Bp(i){i!==void 0&&(eu=i);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zp(i){return i*Fr}function kp(i){return i*rr}function Vp(i){return(i&i-1)===0&&i!==0}function Hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Af={DEG2RAD:Fr,RAD2DEG:rr,generateUUID:ei,clamp:nn,euclideanModulo:fh,mapLinear:Cp,inverseLerp:Pp,lerp:Br,damp:Ip,pingpong:Lp,smoothstep:Dp,smootherstep:Up,randInt:Np,randFloat:Op,randFloatSpread:Fp,seededRandom:Bp,degToRad:zp,radToDeg:kp,isPowerOfTwo:Vp,ceilPowerOfTwo:Hp,floorPowerOfTwo:Gp,setQuaternionFromProperEuler:Wp,normalize:Ce,denormalize:Qn},Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],y=s[4],_=s[7],L=s[2],C=s[5],P=s[8];return r[0]=o*v+a*x+c*L,r[3]=o*m+a*y+c*C,r[6]=o*p+a*_+c*P,r[1]=l*v+h*x+f*L,r[4]=l*m+h*y+f*C,r[7]=l*p+h*_+f*P,r[2]=d*v+u*x+g*L,r[5]=d*m+u*y+g*C,r[8]=d*p+u*_+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,g=e*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new ue;function Rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xp(){let i=Wr("canvas");return i.style.display="block",i}var nu={};function Nr(i){i in nu||(nu[i]=!0,console.warn(i))}function qp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Yp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Zp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Se={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?Aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var iu=[.64,.33,.3,.6,.15,.06],su=[.2126,.7152,.0722],ru=[.3127,.329],ou=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[gr]:{primaries:iu,whitePoint:ru,transfer:Aa,toXYZ:ou,fromXYZ:au,luminanceCoefficients:su,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:iu,whitePoint:ru,transfer:De,toXYZ:ou,fromXYZ:au,luminanceCoefficients:su,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var Is,Ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=Wr("canvas")),Is.width=t.width,Is.height=t.height;let n=Is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$p=0,ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nc(s[o].image)):r.push(nc(s[o]))}else r=nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,Tn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=li,o=us,a=Gn,c=Ei,l=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ei(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=pf;Tn.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(u+1)/2,L=(p+1)/2,C=(h+d)/4,P=(f+v)/4,N=(g+m)/4;return y>_&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=P/n):_>L?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=N/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=P/r,s=N/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==d||l!==u||h!==g){let m=1-a,p=c*d+l*u+h*g+f*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let L=Math.sqrt(y),C=Math.atan2(L,p*x);m=Math.sin(m*C)/L,a=Math.sin(a*C)/L}let _=a*x;if(c=c*m+d*_,l=l*m+u*_,h=h*m+g*_,f=f*m+v*_,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=L,l*=L,h*=L,f*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-a*u,t[e+2]=l*g+h*u+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new V,cu=new vn,dn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),vo.subVectors(this.max,Ar),Ls.subVectors(t.a,Ar),Ds.subVectors(t.b,Ar),Us.subVectors(t.c,Ar),zi.subVectors(Ds,Ls),ki.subVectors(Us,Ds),es.subVectors(Ls,Us);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-es.z,es.y,zi.z,0,-zi.x,ki.z,0,-ki.x,es.z,0,-es.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-es.y,es.x,0];return!sc(e,Ls,Ds,Us,vo)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,Ls,Ds,Us,vo))?!1:(xo.crossVectors(zi,ki),e=[xo.x,xo.y,xo.z],sc(e,Ls,Ds,Us,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_i=[new V,new V,new V,new V,new V,new V,new V,new V],Jn=new V,yo=new dn,Ls=new V,Ds=new V,Us=new V,zi=new V,ki=new V,es=new V,Ar=new V,vo=new V,xo=new V,ns=new V;function sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Kp=new dn,Rr=new V,rc=new V,$i=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(rc)),this.expandByPoint(Rr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new V,oc=new V,Mo=new V,Vi=new V,ac=new V,bo=new V,cc=new V,ui=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=Vi.dot(this.direction),c=-Vi.dot(Mo),l=Vi.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oc).addScaledVector(Mo,d),u}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){ac.subVectors(e,t),bo.subVectors(n,t),cc.crossVectors(ac,bo);let o=this.direction.dot(cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);let c=a*this.direction.dot(bo.crossVectors(Vi,bo));if(c<0)return null;let l=a*this.direction.dot(ac.cross(Vi));if(l<0||c+l>o)return null;let h=-a*Vi.dot(cc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,d,u,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,u,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,f,d,u,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,g=l*h,v=l*f;e[0]=d+v*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,g=l*h,v=l*f;e[0]=d-v*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,v=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,u=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+v,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,Qp)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Hi.crossVectors(n,Bn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Hi.crossVectors(n,Bn)),Hi.normalize(),So.crossVectors(Bn,Hi),s[0]=Hi.x,s[4]=So.x,s[8]=Bn.x,s[1]=Hi.y,s[5]=So.y,s[9]=Bn.y,s[2]=Hi.z,s[6]=So.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],L=n[15],C=s[0],P=s[4],N=s[8],S=s[12],M=s[1],D=s[5],Y=s[9],k=s[13],G=s[2],A=s[6],O=s[10],F=s[14],E=s[3],ot=s[7],ht=s[11],ut=s[15];return r[0]=o*C+a*M+c*G+l*E,r[4]=o*P+a*D+c*A+l*ot,r[8]=o*N+a*Y+c*O+l*ht,r[12]=o*S+a*k+c*F+l*ut,r[1]=h*C+f*M+d*G+u*E,r[5]=h*P+f*D+d*A+u*ot,r[9]=h*N+f*Y+d*O+u*ht,r[13]=h*S+f*k+d*F+u*ut,r[2]=g*C+v*M+m*G+p*E,r[6]=g*P+v*D+m*A+p*ot,r[10]=g*N+v*Y+m*O+p*ht,r[14]=g*S+v*k+m*F+p*ut,r[3]=x*C+y*M+_*G+L*E,r[7]=x*P+y*D+_*A+L*ot,r[11]=x*N+y*Y+_*O+L*ht,r[15]=x*S+y*k+_*F+L*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*u-n*c*u)+v*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+m*(+e*l*f-e*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*d+s*o*f-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=f*m*l-v*d*l+v*c*u-a*m*u-f*c*p+a*d*p,y=g*d*l-h*m*l-g*c*u+o*m*u+h*c*p-o*d*p,_=h*v*l-g*f*l+g*a*u-o*v*u-h*a*p+o*f*p,L=g*f*c-h*v*c-g*a*d+o*v*d+h*a*m-o*f*m,C=e*x+n*y+s*_+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=x*P,t[1]=(v*d*r-f*m*r-v*s*u+n*m*u+f*s*p-n*d*p)*P,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*P,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*u-n*c*u)*P,t[4]=y*P,t[5]=(h*m*r-g*d*r+g*s*u-e*m*u-h*s*p+e*d*p)*P,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*P,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*u+e*c*u)*P,t[8]=_*P,t[9]=(g*f*r-h*v*r-g*n*u+e*v*u+h*n*p-e*f*p)*P,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*u-e*a*u)*P,t[12]=L*P,t[13]=(h*v*s-g*f*s+g*n*d-e*v*d-h*n*m+e*f*m)*P,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*P,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,g=r*f,v=o*h,m=o*f,p=a*f,x=c*l,y=c*h,_=c*f,L=n.x,C=n.y,P=n.z;return s[0]=(1-(v+p))*L,s[1]=(u+_)*L,s[2]=(g-y)*L,s[3]=0,s[4]=(u-_)*C,s[5]=(1-(d+p))*C,s[6]=(m+x)*C,s[7]=0,s[8]=(g+y)*P,s[9]=(m-x)*P,s[10]=(1-(d+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let l=1/r,h=1/o,f=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Si){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),u,g;if(a===Si)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ta)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Si){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*l,u=(n+s)*h,g,v;if(a===Si)g=(o+r)*f,v=-2*f;else if(a===ta)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new V,Kn=new de,jp=new V(0,0,0),Qp=new V(1,1,1),Hi=new V,So=new V,Bn=new V,lu=new de,hu=new vn,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,uu=new V,Os=new vn,vi=new de,wo=new V,Cr=new V,e0=new V,n0=new vn,fu=new V(1,0,0),du=new V(0,1,0),pu=new V(0,0,1),mu={type:"added"},i0={type:"removed"},Fs={type:"childadded",child:null},lc={type:"childremoved",child:null},sn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Wn,n=new vn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ue}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Cr,wo,this.up):vi.lookAt(wo,Cr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(vi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i0),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new V(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new V,xi=new V,hc=new V,Mi=new V,Bs=new V,zs=new V,gu=new V,uc=new V,fc=new V,dc=new V,pc=new Ae,mc=new Ae,gc=new Ae,qi=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),xi.subVectors(n,e),hc.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(xi),c=jn.dot(hc),l=xi.dot(xi),h=xi.dot(hc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pc,r.x),o.addScaledVector(mc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),xi.subVectors(t,e),jn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),jn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),zs.subVectors(r,n),uc.subVectors(t,n);let c=Bs.dot(uc),l=zs.dot(uc);if(c<=0&&l<=0)return e.copy(n);fc.subVectors(t,s);let h=Bs.dot(fc),f=zs.dot(fc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Bs,o);dc.subVectors(t,r);let u=Bs.dot(dc),g=zs.dot(dc);if(g>=0&&u<=g)return e.copy(r);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(zs,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return gu.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(gu,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Bs,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=fh(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Se.fromWorkingColorSpace(yn.copy(this),t),Math.round(nn(yn.r*255,0,255))*65536+Math.round(nn(yn.g*255,0,255))*256+Math.round(nn(yn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=en){Se.fromWorkingColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Eo);let n=Br(Gi.h,Eo.h,e),s=Br(Gi.s,Eo.s,e),r=Br(Gi.l,Eo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new re;re.NAMES=Cf;var s0=0,fi=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ei(),this.name="",this.blending=Js,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Oc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fe=class extends fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new V,To=new Tt,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xl&&(t.usage=this.usage),t}};var or=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},r0=0,Hn=new de,yc=new sn,ks=new V,zn=new dn,Pr=new dn,fn=new V,Re=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?ia:or)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(zn.min,Pr.min),zn.expandByPoint(fn),fn.addVectors(zn.max,Pr.max),zn.expandByPoint(fn)):(zn.expandByPoint(Pr.min),zn.expandByPoint(Pr.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(ks.fromBufferAttribute(t,l),fn.add(ks)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new V,c[N]=new V;let l=new V,h=new V,f=new V,d=new Tt,u=new Tt,g=new Tt,v=new V,m=new V;function p(N,S,M){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,N),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),u.sub(d),g.sub(d);let D=1/(u.x*g.y-g.x*u.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(D),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(D),a[N].add(v),a[S].add(v),a[M].add(v),c[N].add(m),c[S].add(m),c[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let N=0,S=x.length;N<S;++N){let M=x[N],D=M.start,Y=M.count;for(let k=D,G=D+Y;k<G;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new V,_=new V,L=new V,C=new V;function P(N){L.fromBufferAttribute(s,N),C.copy(L);let S=a[N];y.copy(S),y.sub(L.multiplyScalar(L.dot(S))).normalize(),_.crossVectors(C,S);let D=_.dot(c[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,D)}for(let N=0,S=x.length;N<S;++N){let M=x[N],D=M.start,Y=M.count;for(let k=D,G=D+Y;k<G;k+=3)P(t.getX(k+0)),P(t.getX(k+1)),P(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,f=new V;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[u++]}return new ke(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_u=new de,is=new ui,Ao=new $i,yu=new V,Ro=new V,Co=new V,Po=new V,vc=new V,Io=new V,vu=new V,Lo=new V,Ut=class extends sn{constructor(t=new Re,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(vc.fromBufferAttribute(f,t),o?Io.addScaledVector(vc,h):Io.addScaledVector(vc.sub(e),h))}e.add(Io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Ao.containsPoint(is.origin)===!1&&(is.intersectSphere(Ao,yu)===null||is.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),is.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=x,L=y;_<L;_+=3){let C=a.getX(_),P=a.getX(_+1),N=a.getX(_+2);s=Do(this,p,t,n,l,h,f,C,P,N),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Do(this,o,t,n,l,h,f,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,u.start),y=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=x,L=y;_<L;_+=3){let C=_,P=_+1,N=_+2;s=Do(this,p,t,n,l,h,f,C,P,N),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let x=m,y=m+1,_=m+2;s=Do(this,o,t,n,l,h,f,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function o0(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Zi,a),c===null)return null;Lo.copy(a),Lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lo);return l<e.near||l>e.far?null:{distance:l,point:Lo.clone(),object:i}}function Do(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ro),i.getVertexPosition(c,Co),i.getVertexPosition(l,Po);let h=o0(i,t,e,n,Ro,Co,Po,vu);if(h){let f=new V;qi.getBarycoord(vu,Ro,Co,Po,f),s&&(h.uv=qi.getInterpolatedAttribute(s,a,c,l,f,new Tt)),r&&(h.uv1=qi.getInterpolatedAttribute(r,a,c,l,f,new Tt)),o&&(h.normal=qi.getInterpolatedAttribute(o,a,c,l,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};qi.getNormal(Ro,Co,Po,d.normal),h.face=d,h.barycoord=f}return h}var Ri=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function g(v,m,p,x,y,_,L,C,P,N,S){let M=_/P,D=L/N,Y=_/2,k=L/2,G=C/2,A=P+1,O=N+1,F=0,E=0,ot=new V;for(let ht=0;ht<O;ht++){let ut=ht*D-k;for(let pt=0;pt<A;pt++){let At=pt*M-Y;ot[v]=At*x,ot[m]=ut*y,ot[p]=G,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=C>0?1:-1,h.push(ot.x,ot.y,ot.z),f.push(pt/P),f.push(1-ht/N),F+=1}}for(let ht=0;ht<N;ht++)for(let ut=0;ut<P;ut++){let pt=d+ut+A*ht,At=d+ut+A*(ht+1),st=d+(ut+1)+A*(ht+1),vt=d+(ut+1)+A*ht;c.push(pt,At,vt),c.push(At,st,vt),E+=6}a.addGroup(u,E,S),u+=E,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function a0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var c0={clone:ar,merge:wn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sa=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new V,xu=new Tt,Mu=new Tt,rn=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,Mu),e.subVectors(Mu,xu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vs=-90,Hs=1,wl=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new rn(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new rn(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new rn(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let c=new rn(Vs,Hs,t,e);c.layers=this.layers,this.add(c);let l=new rn(Vs,Hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ra=class extends Tn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},El=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Yi});r.uniforms.tEquirect.value=e;let o=new Ut(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=li),new wl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xc=new V,u0=new V,f0=new ue,En=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xc.subVectors(n,e).cross(u0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||f0.getNormalMatrix(t),s=this.coplanarPoint(xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new $i,Uo=new V,qr=class{constructor(t=new En,e=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,m-u,_-p).normalize(),n[1].setComponents(c+r,d+l,m+u,_+p).normalize(),n[2].setComponents(c+o,d+h,m+g,_+x).normalize(),n[3].setComponents(c-o,d-h,m-g,_-x).normalize(),n[4].setComponents(c-a,d-f,m-v,_-y).normalize(),e===Si)n[5].setComponents(c+a,d+f,m+v,_+y).normalize();else if(e===ta)n[5].setComponents(a,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function If(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Je=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*d-o;for(let y=0;y<l;y++){let _=y*f-r;g.push(_,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let y=x+l*p,_=x+l*(p+1),L=x+1+l*(p+1),C=x+1+l*p;u.push(y,_,C),u.push(_,L,C)}this.setIndex(u),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,dm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,kg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:y0,alphatest_pars_fragment:v0,aomap_fragment:x0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:U0,color_pars_vertex:N0,color_vertex:O0,common:F0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:z0,displacementmap_pars_vertex:k0,displacementmap_vertex:V0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:om,envmap_vertex:J0,fog_vertex:K0,fog_pars_vertex:j0,fog_fragment:Q0,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:am,lights_toon_pars_fragment:cm,lights_phong_fragment:lm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:vm,map_fragment:xm,map_pars_fragment:Mm,map_particle_fragment:bm,map_particle_pars_fragment:Sm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Pm,normal_fragment_begin:Im,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Um,normal_vertex:Nm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Hm,premultiplied_alpha_fragment:Gm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:cg,uv_pars_fragment:lg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:yg,depth_vert:vg,depth_frag:xg,distanceRGBA_vert:Mg,distanceRGBA_frag:bg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Eg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Ug,meshphong_vert:Ng,meshphong_frag:Og,meshphysical_vert:Fg,meshphysical_frag:Bg,meshtoon_vert:zg,meshtoon_frag:kg,points_vert:Vg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},Gt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ci={basic:{uniforms:wn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:wn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:wn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:wn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:wn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new re(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:wn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:wn([Gt.points,Gt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:wn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:wn([Gt.common,Gt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:wn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:wn([Gt.sprite,Gt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:wn([Gt.common,Gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:wn([Gt.lights,Gt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ci.physical={uniforms:wn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var No={r:0,b:0,g:0},rs=new Wn,Yg=new de;function Zg(i,t,e,n,s,r,o){let a=new re(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1,_=g(x);_===null?p(a,c):_&&_.isColor&&(p(_,1),y=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===Ta)?(h===void 0&&(h=new Ut(new Ri(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:ar(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rs.copy(y.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(rs)),h.material.toneMapped=Se.getTransfer(_.colorSpace)!==De,(f!==_||d!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,u=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ut(new Je(2,2),new di({name:"BackgroundMaterial",uniforms:ar(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Se.getTransfer(_.colorSpace)!==De,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(No,Pf(i)),n.buffers.color.setClear(No.r,No.g,No.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m}}function $g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,D,Y,k,G){let A=!1,O=f(k,Y,D);r!==O&&(r=O,l(r.object)),A=u(M,k,Y,G),A&&g(M,k,Y,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(A||o)&&(o=!1,_(M,D,Y,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,D,Y){let k=Y.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let A=G[D.id];A===void 0&&(A={},G[D.id]=A);let O=A[k];return O===void 0&&(O=d(c()),A[k]=O),O}function d(M){let D=[],Y=[],k=[];for(let G=0;G<e;G++)D[G]=0,Y[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:k,object:M,attributes:{},index:null}}function u(M,D,Y,k){let G=r.attributes,A=D.attributes,O=0,F=Y.getAttributes();for(let E in F)if(F[E].location>=0){let ht=G[E],ut=A[E];if(ut===void 0&&(E==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),E==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ht===void 0||ht.attribute!==ut||ut&&ht.data!==ut.data)return!0;O++}return r.attributesNum!==O||r.index!==k}function g(M,D,Y,k){let G={},A=D.attributes,O=0,F=Y.getAttributes();for(let E in F)if(F[E].location>=0){let ht=A[E];ht===void 0&&(E==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),E==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));let ut={};ut.attribute=ht,ht&&ht.data&&(ut.data=ht.data),G[E]=ut,O++}r.attributes=G,r.attributesNum=O,r.index=k}function v(){let M=r.newAttributes;for(let D=0,Y=M.length;D<Y;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){let Y=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;Y[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),G[M]!==D&&(i.vertexAttribDivisor(M,D),G[M]=D)}function x(){let M=r.newAttributes,D=r.enabledAttributes;for(let Y=0,k=D.length;Y<k;Y++)D[Y]!==M[Y]&&(i.disableVertexAttribArray(Y),D[Y]=0)}function y(M,D,Y,k,G,A,O){O===!0?i.vertexAttribIPointer(M,D,Y,G,A):i.vertexAttribPointer(M,D,Y,k,G,A)}function _(M,D,Y,k){v();let G=k.attributes,A=Y.getAttributes(),O=D.defaultAttributeValues;for(let F in A){let E=A[F];if(E.location>=0){let ot=G[F];if(ot===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let ht=ot.normalized,ut=ot.itemSize,pt=t.get(ot);if(pt===void 0)continue;let At=pt.buffer,st=pt.type,vt=pt.bytesPerElement,_t=st===i.INT||st===i.UNSIGNED_INT||ot.gpuType===oh;if(ot.isInterleavedBufferAttribute){let gt=ot.data,Nt=gt.stride,z=ot.offset;if(gt.isInstancedInterleavedBuffer){for(let $=0;$<E.locationSize;$++)p(E.location+$,gt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let $=0;$<E.locationSize;$++)m(E.location+$);i.bindBuffer(i.ARRAY_BUFFER,At);for(let $=0;$<E.locationSize;$++)y(E.location+$,ut/E.locationSize,st,ht,Nt*vt,(z+ut/E.locationSize*$)*vt,_t)}else{if(ot.isInstancedBufferAttribute){for(let gt=0;gt<E.locationSize;gt++)p(E.location+gt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let gt=0;gt<E.locationSize;gt++)m(E.location+gt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let gt=0;gt<E.locationSize;gt++)y(E.location+gt,ut/E.locationSize,st,ht,ut*vt,ut/E.locationSize*gt*vt,_t)}}else if(O!==void 0){let ht=O[F];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(E.location,ht);break;case 3:i.vertexAttrib3fv(E.location,ht);break;case 4:i.vertexAttrib4fv(E.location,ht);break;default:i.vertexAttrib1fv(E.location,ht)}}}}x()}function L(){N();for(let M in n){let D=n[M];for(let Y in D){let k=D[Y];for(let G in k)h(k[G].object),delete k[G];delete D[Y]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let Y in D){let k=D[Y];for(let G in k)h(k[G].object),delete k[G];delete D[Y]}delete n[M.id]}function P(M){for(let D in n){let Y=n[D];if(Y[M.id]===void 0)continue;let k=Y[M.id];for(let G in k)h(k[G].object),delete k[G];delete Y[M.id]}}function N(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Jg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Kg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Gn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let N=P===ro&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ei&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==hi&&!N)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:L,maxSamples:C}}function jg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new En,a=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,y=x*4,_=p.clippingState||null;c.value=_,_=h(g,d,y,u);for(let L=0;L!==y;++L)_[L]=e[L];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=u+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=u;y!==v;++y,_+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Qg(i){let t=new WeakMap;function e(o,a){return a===Wc?o.mapping=er:a===Xc&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Xc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new El(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var oa=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zs=4,bu=[.125,.215,.35,.446,.526,.582],ls=20,Mc=new oa,Su=new re,bc=null,Sc=0,wc=0,Ec=!1,as=(1+Math.sqrt(5))/2,Gs=1/as,wu=[new V(-as,Gs,0),new V(as,Gs,0),new V(-Gs,0,as),new V(Gs,0,as),new V(0,as,-Gs),new V(0,as,Gs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],cr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,Sc,wc),this._renderer.xr.enabled=Ec,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:li,minFilter:li,generateMipmaps:!1,type:ro,format:Gn,colorSpace:gr,depthBuffer:!1},s=Eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t1(r)),this._blurMaterial=e1(r,t,e)}return s}_compileMaterial(t){let e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,n,s){let a=new rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Su),h.toneMapping=ti,h.autoClear=!1;let u=new Fe({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new Ut(new Ri,u),v=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,v=!0):(u.color.copy(Su),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;Oo(s,x*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Oo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wu[(s-r-1)%wu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ut(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ls-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ls;m>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let p=[],x=0;for(let P=0;P<ls;++P){let N=P/v,S=Math.exp(-N*N/2);p.push(S),P===0?x+=S:P<m&&(x+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[s],L=3*_*(s>y-Zs?s-y+Zs:0),C=4*(this._cubeSize-_);Oo(e,L,C,3*_,2*_),c.setRenderTarget(e),c.render(f,Mc)}};function t1(i){let t=[],e=[],n=[],s=i,r=i-Zs+1+bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Zs?c=bu[o-i+Zs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*u),y=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let C=0;C<u;C++){let P=C%3*2/3-1,N=C>2?0:-1,S=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];x.set(S,v*g*C),y.set(d,m*g*C);let M=[C,C,C,C,C,C];_.set(M,p*g*C)}let L=new Re;L.setAttribute("position",new ke(x,v)),L.setAttribute("uv",new ke(y,m)),L.setAttribute("faceIndex",new ke(_,p)),t.push(L),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eu(i,t,e){let n=new Ai(i,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function e1(i,t,e){let n=new Float32Array(ls),s=new V(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Tu(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Au(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function n1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wc||c===Xc,h=c===er||c===nr;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new cr(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new cr(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function i1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let v=u[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,g=f.attributes.position,v=0;if(u!==null){let x=u.array;v=u.version;for(let y=0,_=x.length;y<_;y+=3){let L=x[y+0],C=x[y+1],P=x[y+2];d.push(L,C,C,P,P,L)}}else if(g!==void 0){let x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){let L=y+0,C=y+1,P=y+2;d.push(L,C,C,P,P,L)}}else return;let m=new(Rf(d)?ia:or)(d,1);m.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function r1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*o,g),e.update(u,n,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function f(d,u,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=u[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function o1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a1(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,L=1;_>t.maxTextureSize&&(L=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*L*4*f),P=new na(C,_,L,f);P.type=hi,P.needsUpdate=!0;let N=y*4;for(let M=0;M<f;M++){let D=m[M],Y=p[M],k=x[M],G=_*L*4*M;for(let A=0;A<D.count;A++){let O=A*N;u===!0&&(s.fromBufferAttribute(D,A),C[G+O+0]=s.x,C[G+O+1]=s.y,C[G+O+2]=s.z,C[G+O+3]=0),g===!0&&(s.fromBufferAttribute(Y,A),C[G+O+4]=s.x,C[G+O+5]=s.y,C[G+O+6]=s.z,C[G+O+7]=0),v===!0&&(s.fromBufferAttribute(k,A),C[G+O+8]=s.x,C[G+O+9]=s.y,C[G+O+10]=s.z,C[G+O+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new Tt(_,L)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function c1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var aa=class extends Tn{constructor(t,e,n,s,r,o,a,c,l,h=Ks){if(h!==Ks&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=ps),n===void 0&&h===sr&&(n=ir),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:kn,this.minFilter=c!==void 0?c:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Lf=new Tn,Ru=new aa(1,1),Df=new na,Uf=new Sl,Nf=new ra,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ra(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),an(e,n)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),an(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),an(e,n)}}function g1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ru.compareFunction=Tf,r=Ru):r=Lf,e.setTexture2D(t||r,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uf,s)}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nf,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Df,s)}function R1(i){switch(i){case 5126:return l1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return y1;case 35669:case 35673:return v1;case 5125:return x1;case 36294:return M1;case 36295:return b1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(i,t){i.uniform1fv(this.addr,t)}function P1(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function I1(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function L1(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function D1(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U1(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N1(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O1(i,t){i.uniform1iv(this.addr,t)}function F1(i,t){i.uniform2iv(this.addr,t)}function B1(i,t){i.uniform3iv(this.addr,t)}function z1(i,t){i.uniform4iv(this.addr,t)}function k1(i,t){i.uniform1uiv(this.addr,t)}function V1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function G1(i,t){i.uniform4uiv(this.addr,t)}function W1(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lf,r[o])}function X1(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uf,r[o])}function q1(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nf,r[o])}function Y1(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Df,r[o])}function Z1(i){switch(i){case 5126:return C1;case 35664:return P1;case 35665:return I1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return O1;case 35667:case 35671:return F1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return V1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}var Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R1(e.type)}},Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z1(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Uu(i,t){i.seq.push(t),i.map[t.id]=t}function $1(i,t,e){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),o=Tc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Uu(e,l===void 0?new Tl(a,i,t):new Al(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Rl(a),Uu(e,f)),e=f}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J1=37297,K1=0;function j1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ou=new ue;function Q1(i){Se._getMatrix(Ou,Se.workingColorSpace,i);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Aa:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+j1(i.getShaderSource(t),o)}else return s}function t_(i,t){let e=Q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e_(i,t){let e;switch(t){case up:e="Linear";break;case fp:e="Reinhard";break;case dp:e="Cineon";break;case pp:e="ACESFilmic";break;case gp:e="AgX";break;case rh:e="Neutral";break;case mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new V;function n_(){Se.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function s_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Or(i){return i!==""}function Bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(i){return i.replace(o_,c_)}var a_=new Map;function c_(i,t){let e=fe[t];if(e===void 0){let n=a_.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(l_,h_)}function h_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function u_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ea?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function f_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(t="ENVMAP_MODE_REFRACTION"),t}function p_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case df:t="ENVMAP_BLENDING_MULTIPLY";break;case lp:t="ENVMAP_BLENDING_MIX";break;case hp:t="ENVMAP_BLENDING_ADD";break}return t}function m_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=u_(e),l=f_(e),h=d_(e),f=p_(e),d=m_(e),u=i_(e),g=s_(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(m=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?fe.tonemapping_pars_fragment:"",e.toneMapping!==ti?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,t_("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=Cl(o),o=Bu(o,e),o=zu(o,e),a=Cl(a),a=Bu(a,e),a=zu(a,e),o=ku(o),a=ku(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+m+o,_=x+p+a,L=Nu(s,s.VERTEX_SHADER,y),C=Nu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,L),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(D){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(L).trim(),G=s.getShaderInfoLog(C).trim(),A=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,C);else{let F=Fu(s,L,"vertex"),E=Fu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+F+`
`+E)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(k===""||G==="")&&(O=!1);O&&(D.diagnostics={runnable:A,programLog:Y,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(L),s.deleteShader(C),N=new Qs(s,v),S=r_(s,v)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,J1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=C,this}var __=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Il(t),e.set(t,n)),n}},Il=class{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}};function y_(i,t,e,n,s,r,o){let a=new Xr,c=new Pl,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,D,Y,k){let G=Y.fog,A=k.geometry,O=S.isMeshStandardMaterial?Y.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),E=F&&F.mapping===Ta?F.image.height:null,ot=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let ht=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ut=ht!==void 0?ht.length:0,pt=0;A.morphAttributes.position!==void 0&&(pt=1),A.morphAttributes.normal!==void 0&&(pt=2),A.morphAttributes.color!==void 0&&(pt=3);let At,st,vt,_t;if(ot){let be=ci[ot];At=be.vertexShader,st=be.fragmentShader}else At=S.vertexShader,st=S.fragmentShader,c.update(S),vt=c.getVertexShaderID(S),_t=c.getFragmentShaderID(S);let gt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),z=k.isInstancedMesh===!0,$=k.isBatchedMesh===!0,Z=!!S.map,H=!!S.matcap,W=!!F,T=!!S.aoMap,Q=!!S.lightMap,q=!!S.bumpMap,ft=!!S.normalMap,yt=!!S.displacementMap,It=!!S.emissiveMap,X=!!S.metalnessMap,w=!!S.roughnessMap,b=S.anisotropy>0,U=S.clearcoat>0,lt=S.dispersion>0,rt=S.iridescence>0,et=S.sheen>0,wt=S.transmission>0,xt=b&&!!S.anisotropyMap,Et=U&&!!S.clearcoatMap,Ct=U&&!!S.clearcoatNormalMap,bt=U&&!!S.clearcoatRoughnessMap,Ot=rt&&!!S.iridescenceMap,Vt=rt&&!!S.iridescenceThicknessMap,Jt=et&&!!S.sheenColorMap,Ht=et&&!!S.sheenRoughnessMap,se=!!S.specularMap,te=!!S.specularColorMap,le=!!S.specularIntensityMap,tt=wt&&!!S.transmissionMap,Bt=wt&&!!S.thicknessMap,dt=!!S.gradientMap,St=!!S.alphaMap,Wt=S.alphaTest>0,zt=!!S.alphaHash,ee=!!S.extensions,Oe=ti;S.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let ze={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:At,fragmentShader:st,defines:S.defines,customVertexShaderID:vt,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:$,batchingColor:$&&k._colorsTexture!==null,instancing:z,instancingColor:z&&k.instanceColor!==null,instancingMorph:z&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:gr,alphaToCoverage:!!S.alphaToCoverage,map:Z,matcap:H,envMap:W,envMapMode:W&&F.mapping,envMapCubeUVHeight:E,aoMap:T,lightMap:Q,bumpMap:q,normalMap:ft,displacementMap:d&&yt,emissiveMap:It,normalMapObjectSpace:ft&&S.normalMapType===Mp,normalMapTangentSpace:ft&&S.normalMapType===Ef,metalnessMap:X,roughnessMap:w,anisotropy:b,anisotropyMap:xt,clearcoat:U,clearcoatMap:Et,clearcoatNormalMap:Ct,clearcoatRoughnessMap:bt,dispersion:lt,iridescence:rt,iridescenceMap:Ot,iridescenceThicknessMap:Vt,sheen:et,sheenColorMap:Jt,sheenRoughnessMap:Ht,specularMap:se,specularColorMap:te,specularIntensityMap:le,transmission:wt,transmissionMap:tt,thicknessMap:Bt,gradientMap:dt,opaque:S.transparent===!1&&S.blending===Js&&S.alphaToCoverage===!1,alphaMap:St,alphaTest:Wt,alphaHash:zt,combine:S.combine,mapUv:Z&&v(S.map.channel),aoMapUv:T&&v(S.aoMap.channel),lightMapUv:Q&&v(S.lightMap.channel),bumpMapUv:q&&v(S.bumpMap.channel),normalMapUv:ft&&v(S.normalMap.channel),displacementMapUv:yt&&v(S.displacementMap.channel),emissiveMapUv:It&&v(S.emissiveMap.channel),metalnessMapUv:X&&v(S.metalnessMap.channel),roughnessMapUv:w&&v(S.roughnessMap.channel),anisotropyMapUv:xt&&v(S.anisotropyMap.channel),clearcoatMapUv:Et&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&v(S.sheenRoughnessMap.channel),specularMapUv:se&&v(S.specularMap.channel),specularColorMapUv:te&&v(S.specularColorMap.channel),specularIntensityMapUv:le&&v(S.specularIntensityMap.channel),transmissionMapUv:tt&&v(S.transmissionMap.channel),thicknessMapUv:Bt&&v(S.thicknessMap.channel),alphaMapUv:St&&v(S.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(ft||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!A.attributes.uv&&(Z||St),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Nt,skinning:k.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Z&&S.map.isVideoTexture===!0&&Se.getTransfer(S.map.colorSpace)===De,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&Se.getTransfer(S.emissiveMap.colorSpace)===De,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===xe,flipSided:S.side===$e,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(x(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],D;if(M){let Y=ci[M];D=c0.clone(Y.uniforms)}else D=S.uniforms;return D}function L(S,M){let D;for(let Y=0,k=h.length;Y<k;Y++){let G=h[Y];if(G.cacheKey===M){D=G,++D.usedTimes;break}}return D===void 0&&(D=new g_(i,M,S,r),h.push(D)),D}function C(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:N}}function v_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function x_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,u,g,v,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function a(f,d,u,g,v,m){let p=o(f,d,u,g,v,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(f,d,u,g,v,m){let p=o(f,d,u,g,v,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||x_),n.length>1&&n.sort(d||Hu),s.length>1&&s.sort(d||Hu)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function M_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gu,i.set(n,[o])):s>=r.length?(o=new Gu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new re};break;case"SpotLight":e={position:new V,direction:new V,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w_=0;function E_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T_(i){let t=new b_,e=S_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new de,o=new de;function a(l){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,L=0,C=0,P=0;l.sort(E_);for(let S=0,M=l.length;S<M;S++){let D=l[S],Y=D.color,k=D.intensity,G=D.distance,A=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=Y.r*k,f+=Y.g*k,d+=Y.b*k;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],k);P++}else if(D.isDirectionalLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,E=e.get(D);E.shadowIntensity=F.intensity,E.shadowBias=F.bias,E.shadowNormalBias=F.normalBias,E.shadowRadius=F.radius,E.shadowMapSize=F.mapSize,n.directionalShadow[u]=E,n.directionalShadowMap[u]=A,n.directionalShadowMatrix[u]=D.shadow.matrix,x++}n.directional[u]=O,u++}else if(D.isSpotLight){let O=t.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(Y).multiplyScalar(k),O.distance=G,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[v]=O;let F=D.shadow;if(D.map&&(n.spotLightMap[L]=D.map,L++,F.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=F.matrix,D.castShadow){let E=e.get(D);E.shadowIntensity=F.intensity,E.shadowBias=F.bias,E.shadowNormalBias=F.normalBias,E.shadowRadius=F.radius,E.shadowMapSize=F.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=A,_++}v++}else if(D.isRectAreaLight){let O=t.get(D);O.color.copy(Y).multiplyScalar(k),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=O,m++}else if(D.isPointLight){let O=t.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let F=D.shadow,E=e.get(D);E.shadowIntensity=F.intensity,E.shadowBias=F.bias,E.shadowNormalBias=F.normalBias,E.shadowRadius=F.radius,E.shadowMapSize=F.mapSize,E.shadowCameraNear=F.camera.near,E.shadowCameraFar=F.camera.far,n.pointShadow[g]=E,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=O,g++}else if(D.isHemisphereLight){let O=t.get(D);O.skyColor.copy(D.color).multiplyScalar(k),O.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==u||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==x||N.numPointShadows!==y||N.numSpotShadows!==_||N.numSpotMaps!==L||N.numLightProbes!==P)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,N.directionalLength=u,N.pointLength=g,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=x,N.numPointShadows=y,N.numSpotShadows=_,N.numSpotMaps=L,N.numLightProbes=P,n.version=w_++)}function c(l,h){let f=0,d=0,u=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Wu(i){let t=new T_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function A_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wu(i),t.set(s,[a])):r>=o.length?(a=new Wu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ll=class extends fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function P_(i,t,e){let n=new qr,s=new Tt,r=new Tt,o=new Ae,a=new Ll({depthPacking:xp}),c=new Dl,l={},h=e.maxTextureSize,f={[Zi]:$e,[$e]:Zi,[xe]:xe},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ut(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let p=this.type;this.render=function(C,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Yi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let k=p!==bi&&this.type===bi,G=p===bi&&this.type!==bi;for(let A=0,O=C.length;A<O;A++){let F=C[A],E=F.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let ot=E.getFrameExtents();if(s.multiply(ot),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,E.mapSize.y=r.y)),E.map===null||k===!0||G===!0){let ut=this.type!==bi?{minFilter:kn,magFilter:kn}:{};E.map!==null&&E.map.dispose(),E.map=new Ai(s.x,s.y,ut),E.map.texture.name=F.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let ht=E.getViewportCount();for(let ut=0;ut<ht;ut++){let pt=E.getViewport(ut);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),Y.viewport(o),E.updateMatrices(F,ut),n=E.getFrustum(),_(P,N,E.camera,F,this.type)}E.isPointLightShadow!==!0&&this.type===bi&&x(E,N),E.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,D)};function x(C,P){let N=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ai(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,N,d,v,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,N,u,v,null)}function y(C,P,N,S){let M=null,D=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)M=D;else if(M=N.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let Y=M.uuid,k=P.uuid,G=l[Y];G===void 0&&(G={},l[Y]=G);let A=G[k];A===void 0&&(A=M.clone(),G[k]=A,P.addEventListener("dispose",L)),M=A}if(M.visible=P.visible,M.wireframe=P.wireframe,S===bi?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:f[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=i.properties.get(M);Y.light=N}return M}function _(C,P,N,S,M){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===bi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let k=t.update(C),G=C.material;if(Array.isArray(G)){let A=k.groups;for(let O=0,F=A.length;O<F;O++){let E=A[O],ot=G[E.materialIndex];if(ot&&ot.visible){let ht=y(C,ot,S,M);C.onBeforeShadow(i,C,P,N,k,ht,E),i.renderBufferDirect(N,null,k,ht,C,E),C.onAfterShadow(i,C,P,N,k,ht,E)}}}else if(G.visible){let A=y(C,G,S,M);C.onBeforeShadow(i,C,P,N,k,A,null),i.renderBufferDirect(N,null,k,A,C,null),C.onAfterShadow(i,C,P,N,k,A,null)}}let Y=C.children;for(let k=0,G=Y.length;k<G;k++)_(Y[k],P,N,S,M)}function L(C){C.target.removeEventListener("dispose",L);for(let N in l){let S=l[N],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var I_={[Fc]:Bc,[zc]:Hc,[kc]:Gc,[tr]:Vc,[Bc]:Fc,[Hc]:zc,[Gc]:kc,[Vc]:tr};function L_(i,t){function e(){let tt=!1,Bt=new Ae,dt=null,St=new Ae(0,0,0,0);return{setMask:function(Wt){dt!==Wt&&!tt&&(i.colorMask(Wt,Wt,Wt,Wt),dt=Wt)},setLocked:function(Wt){tt=Wt},setClear:function(Wt,zt,ee,Oe,ze){ze===!0&&(Wt*=Oe,zt*=Oe,ee*=Oe),Bt.set(Wt,zt,ee,Oe),St.equals(Bt)===!1&&(i.clearColor(Wt,zt,ee,Oe),St.copy(Bt))},reset:function(){tt=!1,dt=null,St.set(-1,0,0,0)}}}function n(){let tt=!1,Bt=!1,dt=null,St=null,Wt=null;return{setReversed:function(zt){if(Bt!==zt){let ee=t.get("EXT_clip_control");Bt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let Oe=Wt;Wt=null,this.setClear(Oe)}Bt=zt},getReversed:function(){return Bt},setTest:function(zt){zt?gt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(zt){dt!==zt&&!tt&&(i.depthMask(zt),dt=zt)},setFunc:function(zt){if(Bt&&(zt=I_[zt]),St!==zt){switch(zt){case Fc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Vc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=zt}},setLocked:function(zt){tt=zt},setClear:function(zt){Wt!==zt&&(Bt&&(zt=1-zt),i.clearDepth(zt),Wt=zt)},reset:function(){tt=!1,dt=null,St=null,Wt=null,Bt=!1}}}function s(){let tt=!1,Bt=null,dt=null,St=null,Wt=null,zt=null,ee=null,Oe=null,ze=null;return{setTest:function(be){tt||(be?gt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(be){Bt!==be&&!tt&&(i.stencilMask(be),Bt=be)},setFunc:function(be,gn,Fn){(dt!==be||St!==gn||Wt!==Fn)&&(i.stencilFunc(be,gn,Fn),dt=be,St=gn,Wt=Fn)},setOp:function(be,gn,Fn){(zt!==be||ee!==gn||Oe!==Fn)&&(i.stencilOp(be,gn,Fn),zt=be,ee=gn,Oe=Fn)},setLocked:function(be){tt=be},setClear:function(be){ze!==be&&(i.clearStencil(be),ze=be)},reset:function(){tt=!1,Bt=null,dt=null,St=null,Wt=null,zt=null,ee=null,Oe=null,ze=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,L=null,C=null,P=new re(0,0,0),N=0,S=!1,M=null,D=null,Y=null,k=null,G=null,A=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,F=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(E)[1]),O=F>=1):E.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),O=F>=2);let ot=null,ht={},ut=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),At=new Ae().fromArray(ut),st=new Ae().fromArray(pt);function vt(tt,Bt,dt,St){let Wt=new Uint8Array(4),zt=i.createTexture();i.bindTexture(tt,zt),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<dt;ee++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(Bt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(Bt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return zt}let _t={};_t[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(tr),q(!1),ft(qh),gt(i.CULL_FACE),T(Yi);function gt(tt){h[tt]!==!0&&(i.enable(tt),h[tt]=!0)}function Nt(tt){h[tt]!==!1&&(i.disable(tt),h[tt]=!1)}function z(tt,Bt){return f[tt]!==Bt?(i.bindFramebuffer(tt,Bt),f[tt]=Bt,tt===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Bt),tt===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Bt),!0):!1}function $(tt,Bt){let dt=u,St=!1;if(tt){dt=d.get(Bt),dt===void 0&&(dt=[],d.set(Bt,dt));let Wt=tt.textures;if(dt.length!==Wt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,ee=Wt.length;zt<ee;zt++)dt[zt]=i.COLOR_ATTACHMENT0+zt;dt.length=Wt.length,St=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,St=!0);St&&i.drawBuffers(dt)}function Z(tt){return g!==tt?(i.useProgram(tt),g=tt,!0):!1}let H={[cs]:i.FUNC_ADD,[qd]:i.FUNC_SUBTRACT,[Yd]:i.FUNC_REVERSE_SUBTRACT};H[Zd]=i.MIN,H[$d]=i.MAX;let W={[Jd]:i.ZERO,[Kd]:i.ONE,[jd]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[sp]:i.SRC_ALPHA_SATURATE,[np]:i.DST_COLOR,[tp]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[ip]:i.ONE_MINUS_DST_COLOR,[ep]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[cp]:i.ONE_MINUS_CONSTANT_ALPHA};function T(tt,Bt,dt,St,Wt,zt,ee,Oe,ze,be){if(tt===Yi){v===!0&&(Nt(i.BLEND),v=!1);return}if(v===!1&&(gt(i.BLEND),v=!0),tt!==Xd){if(tt!==m||be!==S){if((p!==cs||_!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,_=cs),be)switch(tt){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}x=null,y=null,L=null,C=null,P.set(0,0,0),N=0,m=tt,S=be}return}Wt=Wt||Bt,zt=zt||dt,ee=ee||St,(Bt!==p||Wt!==_)&&(i.blendEquationSeparate(H[Bt],H[Wt]),p=Bt,_=Wt),(dt!==x||St!==y||zt!==L||ee!==C)&&(i.blendFuncSeparate(W[dt],W[St],W[zt],W[ee]),x=dt,y=St,L=zt,C=ee),(Oe.equals(P)===!1||ze!==N)&&(i.blendColor(Oe.r,Oe.g,Oe.b,ze),P.copy(Oe),N=ze),m=tt,S=!1}function Q(tt,Bt){tt.side===xe?Nt(i.CULL_FACE):gt(i.CULL_FACE);let dt=tt.side===$e;Bt&&(dt=!dt),q(dt),tt.blending===Js&&tt.transparent===!1?T(Yi):T(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),r.setMask(tt.colorWrite);let St=tt.stencilWrite;a.setTest(St),St&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),It(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(tt){M!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),M=tt)}function ft(tt){tt!==Hd?(gt(i.CULL_FACE),tt!==D&&(tt===qh?i.cullFace(i.BACK):tt===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),D=tt}function yt(tt){tt!==Y&&(O&&i.lineWidth(tt),Y=tt)}function It(tt,Bt,dt){tt?(gt(i.POLYGON_OFFSET_FILL),(k!==Bt||G!==dt)&&(i.polygonOffset(Bt,dt),k=Bt,G=dt)):Nt(i.POLYGON_OFFSET_FILL)}function X(tt){tt?gt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function w(tt){tt===void 0&&(tt=i.TEXTURE0+A-1),ot!==tt&&(i.activeTexture(tt),ot=tt)}function b(tt,Bt,dt){dt===void 0&&(ot===null?dt=i.TEXTURE0+A-1:dt=ot);let St=ht[dt];St===void 0&&(St={type:void 0,texture:void 0},ht[dt]=St),(St.type!==tt||St.texture!==Bt)&&(ot!==dt&&(i.activeTexture(dt),ot=dt),i.bindTexture(tt,Bt||_t[tt]),St.type=tt,St.texture=Bt)}function U(){let tt=ht[ot];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ct(){try{i.texStorage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Jt(tt){At.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),At.copy(tt))}function Ht(tt){st.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),st.copy(tt))}function se(tt,Bt){let dt=l.get(Bt);dt===void 0&&(dt=new WeakMap,l.set(Bt,dt));let St=dt.get(tt);St===void 0&&(St=i.getUniformBlockIndex(Bt,tt.name),dt.set(tt,St))}function te(tt,Bt){let St=l.get(Bt).get(tt);c.get(Bt)!==St&&(i.uniformBlockBinding(Bt,St,tt.__bindingPointIndex),c.set(Bt,St))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,ht={},f={},d=new WeakMap,u=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,L=null,C=null,P=new re(0,0,0),N=0,S=!1,M=null,D=null,Y=null,k=null,G=null,At.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Nt,bindFramebuffer:z,drawBuffers:$,useProgram:Z,setBlending:T,setMaterial:Q,setFlipSided:q,setCullFace:ft,setLineWidth:yt,setPolygonOffset:It,setScissorTest:X,activeTexture:w,bindTexture:b,unbindTexture:U,compressedTexImage2D:lt,compressedTexImage3D:rt,texImage2D:Ot,texImage3D:Vt,updateUBOMapping:se,uniformBlockBinding:te,texStorage2D:Ct,texStorage3D:bt,texSubImage2D:et,texSubImage3D:wt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Jt,viewport:Ht,reset:le}}function Xu(i,t,e,n){let s=D_(n);switch(e){case yf:return i*t;case xf:return i*t;case Mf:return i*t*2;case bf:return i*t/s.components*s.byteLength;case lh:return i*t/s.components*s.byteLength;case Sf:return i*t*2/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case vf:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case uh:return i*t*4/s.components*s.byteLength;case Zo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:case Jc:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case $c:return Math.max(i,8)*Math.max(t,8)/2;case Kc:case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jo:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wf:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D_(i){switch(i){case Ei:case mf:return{byteLength:1,components:1};case Gr:case gf:case ro:return{byteLength:2,components:1};case ah:case ch:return{byteLength:2,components:4};case ps:case oh:case hi:return{byteLength:4,components:1};case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function U_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return u?new OffscreenCanvas(w,b):Wr("canvas")}function v(w,b,U){let lt=1,rt=X(w);if((rt.width>U||rt.height>U)&&(lt=U/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let et=Math.floor(lt*rt.width),wt=Math.floor(lt*rt.height);f===void 0&&(f=g(et,wt));let xt=b?g(et,wt):f;return xt.width=et,xt.height=wt,xt.getContext("2d").drawImage(w,0,0,et,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+wt+")."),xt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,b,U,lt,rt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let et=b;if(b===i.RED&&(U===i.FLOAT&&(et=i.R32F),U===i.HALF_FLOAT&&(et=i.R16F),U===i.UNSIGNED_BYTE&&(et=i.R8)),b===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(et=i.R8UI),U===i.UNSIGNED_SHORT&&(et=i.R16UI),U===i.UNSIGNED_INT&&(et=i.R32UI),U===i.BYTE&&(et=i.R8I),U===i.SHORT&&(et=i.R16I),U===i.INT&&(et=i.R32I)),b===i.RG&&(U===i.FLOAT&&(et=i.RG32F),U===i.HALF_FLOAT&&(et=i.RG16F),U===i.UNSIGNED_BYTE&&(et=i.RG8)),b===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(et=i.RG8UI),U===i.UNSIGNED_SHORT&&(et=i.RG16UI),U===i.UNSIGNED_INT&&(et=i.RG32UI),U===i.BYTE&&(et=i.RG8I),U===i.SHORT&&(et=i.RG16I),U===i.INT&&(et=i.RG32I)),b===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(et=i.RGB8UI),U===i.UNSIGNED_SHORT&&(et=i.RGB16UI),U===i.UNSIGNED_INT&&(et=i.RGB32UI),U===i.BYTE&&(et=i.RGB8I),U===i.SHORT&&(et=i.RGB16I),U===i.INT&&(et=i.RGB32I)),b===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),U===i.UNSIGNED_INT&&(et=i.RGBA32UI),U===i.BYTE&&(et=i.RGBA8I),U===i.SHORT&&(et=i.RGBA16I),U===i.INT&&(et=i.RGBA32I)),b===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),b===i.RGBA){let wt=rt?Aa:Se.getTransfer(lt);U===i.FLOAT&&(et=i.RGBA32F),U===i.HALF_FLOAT&&(et=i.RGBA16F),U===i.UNSIGNED_BYTE&&(et=wt===De?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(w,b){let U;return w?b===null||b===ps||b===ir?U=i.DEPTH24_STENCIL8:b===hi?U=i.DEPTH32F_STENCIL8:b===Gr&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ps||b===ir?U=i.DEPTH_COMPONENT24:b===hi?U=i.DEPTH_COMPONENT32F:b===Gr&&(U=i.DEPTH_COMPONENT16),U}function L(w,b){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==kn&&w.minFilter!==li?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function C(w){let b=w.target;b.removeEventListener("dispose",C),N(b),b.isVideoTexture&&h.delete(b)}function P(w){let b=w.target;b.removeEventListener("dispose",P),M(b)}function N(w){let b=n.get(w);if(b.__webglInit===void 0)return;let U=w.source,lt=d.get(U);if(lt){let rt=lt[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(w),Object.keys(lt).length===0&&d.delete(U)}n.remove(w)}function S(w){let b=n.get(w);i.deleteTexture(b.__webglTexture);let U=w.source,lt=d.get(U);delete lt[b.__cacheKey],o.memory.textures--}function M(w){let b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(b.__webglFramebuffer[lt]))for(let rt=0;rt<b.__webglFramebuffer[lt].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[lt][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[lt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let lt=0;lt<b.__webglFramebuffer.length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[lt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let lt=0;lt<b.__webglColorRenderbuffer.length;lt++)b.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[lt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let U=w.textures;for(let lt=0,rt=U.length;lt<rt;lt++){let et=n.get(U[lt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(U[lt])}n.remove(w)}let D=0;function Y(){D=0}function k(){let w=D;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function G(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function A(w,b){let U=n.get(w);if(w.isVideoTexture&&yt(w),w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){let lt=w.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(U,w,b);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+b)}function O(w,b){let U=n.get(w);if(w.version>0&&U.__version!==w.version){st(U,w,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+b)}function F(w,b){let U=n.get(w);if(w.version>0&&U.__version!==w.version){st(U,w,b);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+b)}function E(w,b){let U=n.get(w);if(w.version>0&&U.__version!==w.version){vt(U,w,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+b)}let ot={[ds]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[qc]:i.MIRRORED_REPEAT},ht={[kn]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[li]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},ut={[bp]:i.NEVER,[Rp]:i.ALWAYS,[Sp]:i.LESS,[Tf]:i.LEQUAL,[wp]:i.EQUAL,[Ap]:i.GEQUAL,[Ep]:i.GREATER,[Tp]:i.NOTEQUAL};function pt(w,b){if(b.type===hi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===li||b.magFilter===Qa||b.magFilter===_o||b.magFilter===us||b.minFilter===li||b.minFilter===Qa||b.minFilter===_o||b.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ot[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ot[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ot[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kn||b.minFilter!==_o&&b.minFilter!==us||b.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function At(w,b){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",C));let lt=b.source,rt=d.get(lt);rt===void 0&&(rt={},d.set(lt,rt));let et=G(b);if(et!==w.__cacheKey){rt[et]===void 0&&(rt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),rt[et].usedTimes++;let wt=rt[w.__cacheKey];wt!==void 0&&(rt[w.__cacheKey].usedTimes--,wt.usedTimes===0&&S(b)),w.__cacheKey=et,w.__webglTexture=rt[et].texture}return U}function st(w,b,U){let lt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=i.TEXTURE_3D);let rt=At(w,b),et=b.source;e.bindTexture(lt,w.__webglTexture,i.TEXTURE0+U);let wt=n.get(et);if(et.version!==wt.__version||rt===!0){e.activeTexture(i.TEXTURE0+U);let xt=Se.getPrimaries(Se.workingColorSpace),Et=b.colorSpace===Xi?null:Se.getPrimaries(b.colorSpace),Ct=b.colorSpace===Xi||xt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let bt=v(b.image,!1,s.maxTextureSize);bt=It(b,bt);let Ot=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),Jt=y(b.internalFormat,Ot,Vt,b.colorSpace,b.isVideoTexture);pt(lt,b);let Ht,se=b.mipmaps,te=b.isVideoTexture!==!0,le=wt.__version===void 0||rt===!0,tt=et.dataReady,Bt=L(b,bt);if(b.isDepthTexture)Jt=_(b.format===sr,b.type),le&&(te?e.texStorage2D(i.TEXTURE_2D,1,Jt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,Jt,bt.width,bt.height,0,Ot,Vt,null));else if(b.isDataTexture)if(se.length>0){te&&le&&e.texStorage2D(i.TEXTURE_2D,Bt,Jt,se[0].width,se[0].height);for(let dt=0,St=se.length;dt<St;dt++)Ht=se[dt],te?tt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ht.width,Ht.height,Ot,Vt,Ht.data):e.texImage2D(i.TEXTURE_2D,dt,Jt,Ht.width,Ht.height,0,Ot,Vt,Ht.data);b.generateMipmaps=!1}else te?(le&&e.texStorage2D(i.TEXTURE_2D,Bt,Jt,bt.width,bt.height),tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,Ot,Vt,bt.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,bt.width,bt.height,0,Ot,Vt,bt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Jt,se[0].width,se[0].height,bt.depth);for(let dt=0,St=se.length;dt<St;dt++)if(Ht=se[dt],b.format!==Gn)if(Ot!==null)if(te){if(tt)if(b.layerUpdates.size>0){let Wt=Xu(Ht.width,Ht.height,b.format,b.type);for(let zt of b.layerUpdates){let ee=Ht.data.subarray(zt*Wt/Ht.data.BYTES_PER_ELEMENT,(zt+1)*Wt/Ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,zt,Ht.width,Ht.height,1,Ot,ee)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Ht.width,Ht.height,bt.depth,Ot,Ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Jt,Ht.width,Ht.height,bt.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Ht.width,Ht.height,bt.depth,Ot,Vt,Ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Jt,Ht.width,Ht.height,bt.depth,0,Ot,Vt,Ht.data)}else{te&&le&&e.texStorage2D(i.TEXTURE_2D,Bt,Jt,se[0].width,se[0].height);for(let dt=0,St=se.length;dt<St;dt++)Ht=se[dt],b.format!==Gn?Ot!==null?te?tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Ht.width,Ht.height,Ot,Ht.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Jt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?tt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ht.width,Ht.height,Ot,Vt,Ht.data):e.texImage2D(i.TEXTURE_2D,dt,Jt,Ht.width,Ht.height,0,Ot,Vt,Ht.data)}else if(b.isDataArrayTexture)if(te){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Jt,bt.width,bt.height,bt.depth),tt)if(b.layerUpdates.size>0){let dt=Xu(bt.width,bt.height,b.format,b.type);for(let St of b.layerUpdates){let Wt=bt.data.subarray(St*dt/bt.data.BYTES_PER_ELEMENT,(St+1)*dt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,St,bt.width,bt.height,1,Ot,Vt,Wt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Ot,Vt,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,bt.width,bt.height,bt.depth,0,Ot,Vt,bt.data);else if(b.isData3DTexture)te?(le&&e.texStorage3D(i.TEXTURE_3D,Bt,Jt,bt.width,bt.height,bt.depth),tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Ot,Vt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,bt.width,bt.height,bt.depth,0,Ot,Vt,bt.data);else if(b.isFramebufferTexture){if(le)if(te)e.texStorage2D(i.TEXTURE_2D,Bt,Jt,bt.width,bt.height);else{let dt=bt.width,St=bt.height;for(let Wt=0;Wt<Bt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,Jt,dt,St,0,Ot,Vt,null),dt>>=1,St>>=1}}else if(se.length>0){if(te&&le){let dt=X(se[0]);e.texStorage2D(i.TEXTURE_2D,Bt,Jt,dt.width,dt.height)}for(let dt=0,St=se.length;dt<St;dt++)Ht=se[dt],te?tt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ot,Vt,Ht):e.texImage2D(i.TEXTURE_2D,dt,Jt,Ot,Vt,Ht);b.generateMipmaps=!1}else if(te){if(le){let dt=X(bt);e.texStorage2D(i.TEXTURE_2D,Bt,Jt,dt.width,dt.height)}tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Vt,bt)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Ot,Vt,bt);m(b)&&p(lt),wt.__version=et.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function vt(w,b,U){if(b.image.length!==6)return;let lt=At(w,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+U);let et=n.get(rt);if(rt.version!==et.__version||lt===!0){e.activeTexture(i.TEXTURE0+U);let wt=Se.getPrimaries(Se.workingColorSpace),xt=b.colorSpace===Xi?null:Se.getPrimaries(b.colorSpace),Et=b.colorSpace===Xi||wt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Ct=b.isCompressedTexture||b.image[0].isCompressedTexture,bt=b.image[0]&&b.image[0].isDataTexture,Ot=[];for(let St=0;St<6;St++)!Ct&&!bt?Ot[St]=v(b.image[St],!0,s.maxCubemapSize):Ot[St]=bt?b.image[St].image:b.image[St],Ot[St]=It(b,Ot[St]);let Vt=Ot[0],Jt=r.convert(b.format,b.colorSpace),Ht=r.convert(b.type),se=y(b.internalFormat,Jt,Ht,b.colorSpace),te=b.isVideoTexture!==!0,le=et.__version===void 0||lt===!0,tt=rt.dataReady,Bt=L(b,Vt);pt(i.TEXTURE_CUBE_MAP,b);let dt;if(Ct){te&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,se,Vt.width,Vt.height);for(let St=0;St<6;St++){dt=Ot[St].mipmaps;for(let Wt=0;Wt<dt.length;Wt++){let zt=dt[Wt];b.format!==Gn?Jt!==null?te?tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt,0,0,zt.width,zt.height,Jt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt,se,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt,0,0,zt.width,zt.height,Jt,Ht,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt,se,zt.width,zt.height,0,Jt,Ht,zt.data)}}}else{if(dt=b.mipmaps,te&&le){dt.length>0&&Bt++;let St=X(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,se,St.width,St.height)}for(let St=0;St<6;St++)if(bt){te?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ot[St].width,Ot[St].height,Jt,Ht,Ot[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,se,Ot[St].width,Ot[St].height,0,Jt,Ht,Ot[St].data);for(let Wt=0;Wt<dt.length;Wt++){let ee=dt[Wt].image[St].image;te?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt+1,0,0,ee.width,ee.height,Jt,Ht,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt+1,se,ee.width,ee.height,0,Jt,Ht,ee.data)}}else{te?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Jt,Ht,Ot[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,se,Jt,Ht,Ot[St]);for(let Wt=0;Wt<dt.length;Wt++){let zt=dt[Wt];te?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt+1,0,0,Jt,Ht,zt.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt+1,se,Jt,Ht,zt.image[St])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),et.__version=rt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function _t(w,b,U,lt,rt,et){let wt=r.convert(U.format,U.colorSpace),xt=r.convert(U.type),Et=y(U.internalFormat,wt,xt,U.colorSpace),Ct=n.get(b),bt=n.get(U);if(bt.__renderTarget=b,!Ct.__hasExternalTextures){let Ot=Math.max(1,b.width>>et),Vt=Math.max(1,b.height>>et);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,Et,Ot,Vt,b.depth,0,wt,xt,null):e.texImage2D(rt,et,Et,Ot,Vt,0,wt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,rt,bt.__webglTexture,0,q(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,rt,bt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(w,b,U){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){let lt=b.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,et=_(b.stencilBuffer,rt),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=q(b);ft(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,et,b.width,b.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,et,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,w)}else{let lt=b.textures;for(let rt=0;rt<lt.length;rt++){let et=lt[rt],wt=r.convert(et.format,et.colorSpace),xt=r.convert(et.type),Et=y(et.internalFormat,wt,xt,et.colorSpace),Ct=q(b);U&&ft(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Et,b.width,b.height):ft(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=n.get(b.depthTexture);lt.__renderTarget=b,(!lt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),A(b.depthTexture,0);let rt=lt.__webglTexture,et=q(b);if(b.depthTexture.format===Ks)ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(b.depthTexture.format===sr)ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function z(w){let b=n.get(w),U=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let lt=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=lt}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Nt(b.__webglFramebuffer,w)}else if(U){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=i.createRenderbuffer(),gt(b.__webglDepthbuffer[lt],w,!1);else{let rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),gt(b.__webglDepthbuffer,w,!1);else{let lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(w,b,U){let lt=n.get(w);b!==void 0&&_t(lt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&z(w)}function Z(w){let b=w.texture,U=n.get(w),lt=n.get(b);w.addEventListener("dispose",P);let rt=w.textures,et=w.isWebGLCubeRenderTarget===!0,wt=rt.length>1;if(wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=b.version,o.memory.textures++),et){U.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer[xt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)U.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else U.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)U.__webglFramebuffer[xt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(wt)for(let xt=0,Et=rt.length;xt<Et;xt++){let Ct=n.get(rt[xt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ft(w)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let Et=rt[xt];U.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[xt]);let Ct=r.convert(Et.format,Et.colorSpace),bt=r.convert(Et.type),Ot=y(Et.internalFormat,Ct,bt,Et.colorSpace,w.isXRRenderTarget===!0),Vt=q(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,U.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(U.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),pt(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)_t(U.__webglFramebuffer[xt][Et],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else _t(U.__webglFramebuffer[xt],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let xt=0,Et=rt.length;xt<Et;xt++){let Ct=rt[xt],bt=n.get(Ct);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),pt(i.TEXTURE_2D,Ct),_t(U.__webglFramebuffer,w,Ct,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(Ct)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(xt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,lt.__webglTexture),pt(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)_t(U.__webglFramebuffer[Et],w,b,i.COLOR_ATTACHMENT0,xt,Et);else _t(U.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,xt,0);m(b)&&p(xt),e.unbindTexture()}w.depthBuffer&&z(w)}function H(w){let b=w.textures;for(let U=0,lt=b.length;U<lt;U++){let rt=b[U];if(m(rt)){let et=x(w),wt=n.get(rt).__webglTexture;e.bindTexture(et,wt),p(et),e.unbindTexture()}}}let W=[],T=[];function Q(w){if(w.samples>0){if(ft(w)===!1){let b=w.textures,U=w.width,lt=w.height,rt=i.COLOR_BUFFER_BIT,et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(w),xt=b.length>1;if(xt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);let Ct=n.get(b[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,U,lt,0,0,U,lt,rt,i.NEAREST),c===!0&&(W.length=0,T.length=0,W.push(i.COLOR_ATTACHMENT0+Et),w.depthBuffer&&w.resolveDepthBuffer===!1&&(W.push(et),T.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);let Ct=n.get(b[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function q(w){return Math.min(s.maxSamples,w.samples)}function ft(w){let b=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(w){let b=o.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function It(w,b){let U=w.colorSpace,lt=w.format,rt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==gr&&U!==Xi&&(Se.getTransfer(U)===De?(lt!==Gn||rt!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),b}function X(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=Y,this.setTexture2D=A,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=E,this.rebindTextures=$,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ft}function N_(i,t){function e(n,s=Xi){let r,o=Se.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mf)return i.BYTE;if(n===gf)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===oh)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===ro)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===vf)return i.RGB;if(n===Gn)return i.RGBA;if(n===xf)return i.LUMINANCE;if(n===Mf)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===bf)return i.RED;if(n===lh)return i.RED_INTEGER;if(n===Sf)return i.RG;if(n===hh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===Zo||n===$o||n===Jo||n===Ko)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Zc||n===$c||n===Jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===jc)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wf||n===gl||n===_l||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ul=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Lt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},O_={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:F_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,v=new Nl,m=e.getContextAttributes(),p=null,x=null,y=[],_=[],L=new Tt,C=null,P=new rn;P.viewport=new Ae;let N=new rn;N.viewport=new Ae;let S=[P,N],M=new Ul,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=y[st];return vt===void 0&&(vt=new zr,y[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=y[st];return vt===void 0&&(vt=new zr,y[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=y[st];return vt===void 0&&(vt=new zr,y[st]=vt),vt.getHandSpace()};function k(st){let vt=_.indexOf(st.inputSource);if(vt===-1)return;let _t=y[vt];_t!==void 0&&(_t.update(st.inputSource,st.frame,l||o),_t.dispatchEvent({type:st.type,data:st.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",A);for(let st=0;st<y.length;st++){let vt=_[st];vt!==null&&(_[st]=null,y[st].disconnect(vt))}D=null,Y=null,v.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,x=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",A),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Ai(u.framebufferWidth,u.framebufferHeight,{format:Gn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let vt=null,_t=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?sr:Ks,_t=m.stencil?ir:ps);let Nt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ai(d.textureWidth,d.textureHeight,{format:Gn,type:Ei,depthTexture:new aa(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function A(st){for(let vt=0;vt<st.removed.length;vt++){let _t=st.removed[vt],gt=_.indexOf(_t);gt>=0&&(_[gt]=null,y[gt].disconnect(_t))}for(let vt=0;vt<st.added.length;vt++){let _t=st.added[vt],gt=_.indexOf(_t);if(gt===-1){for(let z=0;z<y.length;z++)if(z>=_.length){_.push(_t),gt=z;break}else if(_[z]===null){_[z]=_t,gt=z;break}if(gt===-1)break}let Nt=y[gt];Nt&&Nt.connect(_t)}}let O=new V,F=new V;function E(st,vt,_t){O.setFromMatrixPosition(vt.matrixWorld),F.setFromMatrixPosition(_t.matrixWorld);let gt=O.distanceTo(F),Nt=vt.projectionMatrix.elements,z=_t.projectionMatrix.elements,$=Nt[14]/(Nt[10]-1),Z=Nt[14]/(Nt[10]+1),H=(Nt[9]+1)/Nt[5],W=(Nt[9]-1)/Nt[5],T=(Nt[8]-1)/Nt[0],Q=(z[8]+1)/z[0],q=$*T,ft=$*Q,yt=gt/(-T+Q),It=yt*-T;if(vt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(It),st.translateZ(yt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Nt[10]===-1)st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let X=$+yt,w=Z+yt,b=q-It,U=ft+(gt-It),lt=H*Z/w*X,rt=W*Z/w*X;st.projectionMatrix.makePerspective(b,U,lt,rt,X,w),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function ot(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,_t=st.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),M.near=N.near=P.near=vt,M.far=N.far=P.far=_t,(D!==M.near||Y!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,Y=M.far),P.layers.mask=st.layers.mask|2,N.layers.mask=st.layers.mask|4,M.layers.mask=P.layers.mask|N.layers.mask;let gt=st.parent,Nt=M.cameras;ot(M,gt);for(let z=0;z<Nt.length;z++)ot(Nt[z],gt);Nt.length===2?E(M,P,N):M.projectionMatrix.copy(P.projectionMatrix),ht(st,M,gt)};function ht(st,vt,_t){_t===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(_t.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=rr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(st){c=st,d!==null&&(d.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ut=null;function pt(st,vt){if(h=vt.getViewerPose(l||o),g=vt,h!==null){let _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let gt=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,gt=!0);for(let z=0;z<_t.length;z++){let $=_t[z],Z=null;if(u!==null)Z=u.getViewport($);else{let W=f.getViewSubImage(d,$);Z=W.viewport,z===0&&(t.setRenderTargetTextures(x,W.colorTexture,d.ignoreDepthValues?void 0:W.depthStencilTexture),t.setRenderTarget(x))}let H=S[z];H===void 0&&(H=new rn,H.layers.enable(z),H.viewport=new Ae,S[z]=H),H.matrix.fromArray($.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray($.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Z.x,Z.y,Z.width,Z.height),z===0&&(M.matrix.copy(H.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),gt===!0&&M.cameras.push(H)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let z=f.getDepthInformation(_t[0]);z&&z.isValid&&z.texture&&v.init(t,z,s.renderState)}}for(let _t=0;_t<y.length;_t++){let gt=_[_t],Nt=y[_t];gt!==null&&Nt!==void 0&&Nt.update(gt,vt,l||o)}ut&&ut(st,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let At=new If;At.setAnimationLoop(pt),this.setAnimationLoop=function(st){ut=st},this.dispose=function(){}}},os=new Wn,z_=new de;function k_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,os.copy(_),os.x*=-1,os.y*=-1,os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),m.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(os)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){let _=y.program;n.uniformBlockBinding(x,_)}function l(x,y){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",m));let L=y.program;n.updateUBOMapping(x,L);let C=t.render.frame;r[x.id]!==C&&(d(x),r[x.id]=C)}function h(x){let y=f();x.__bindingPointIndex=y;let _=i.createBuffer(),L=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=s[x.id],_=x.uniforms,L=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,P=_.length;C<P;C++){let N=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,M=N.length;S<M;S++){let D=N[S];if(u(D,C,S,L)===!0){let Y=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],G=0;for(let A=0;A<k.length;A++){let O=k[A],F=v(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,Y+G,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,G),G+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,_,L){let C=x.value,P=y+"_"+_;if(L[P]===void 0)return typeof C=="number"||typeof C=="boolean"?L[P]=C:L[P]=C.clone(),!0;{let N=L[P];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return L[P]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(x){let y=x.uniforms,_=0,L=16;for(let P=0,N=y.length;P<N;P++){let S=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,D=S.length;M<D;M++){let Y=S[M],k=Array.isArray(Y.value)?Y.value:[Y.value];for(let G=0,A=k.length;G<A;G++){let O=k[G],F=v(O),E=_%L,ot=E%F.boundary,ht=E+ot;_+=ot,ht!==0&&L-ht<F.storage&&(_+=L-ht),Y.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=_,_+=F.storage}}}let C=_%L;return C>0&&(_+=L-C),x.__size=_,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ca=class{constructor(t={}){let{canvas:e=Xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=ti,this.toneMappingExposure=1;let _=this,L=!1,C=0,P=0,N=null,S=-1,M=null,D=new Ae,Y=new Ae,k=null,G=new re(0),A=0,O=e.width,F=e.height,E=1,ot=null,ht=null,ut=new Ae(0,0,O,F),pt=new Ae(0,0,O,F),At=!1,st=new qr,vt=!1,_t=!1,gt=new de,Nt=new de,z=new V,$=new Ae,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function W(){return N===null?E:1}let T=n;function Q(R,J){return e.getContext(R,J)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),T===null){let J="webgl2";if(T=Q(J,R),T===null)throw Q(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let q,ft,yt,It,X,w,b,U,lt,rt,et,wt,xt,Et,Ct,bt,Ot,Vt,Jt,Ht,se,te,le,tt;function Bt(){q=new i1(T),q.init(),te=new N_(T,q),ft=new Kg(T,q,t,te),yt=new L_(T,q),ft.reverseDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),It=new o1(T),X=new v_,w=new U_(T,q,yt,X,ft,te,It),b=new Qg(_),U=new n1(_),lt=new d0(T),le=new $g(T,lt),rt=new s1(T,lt,It,le),et=new c1(T,rt,lt,It),Jt=new a1(T,ft,w),bt=new jg(X),wt=new y_(_,b,U,q,ft,le,bt),xt=new k_(_,X),Et=new M_,Ct=new A_(q),Vt=new Zg(_,b,U,yt,et,u,c),Ot=new P_(_,et,ft),tt=new V_(T,It,ft,yt),Ht=new Jg(T,q,It),se=new r1(T,q,It),It.programs=wt.programs,_.capabilities=ft,_.extensions=q,_.properties=X,_.renderLists=Et,_.shadowMap=Ot,_.state=yt,_.info=It}Bt();let dt=new Ol(_,T);this.xr=dt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let R=q.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=q.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(R){R!==void 0&&(E=R,this.setSize(O,F,!1))},this.getSize=function(R){return R.set(O,F)},this.setSize=function(R,J,at=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,F=J,e.width=Math.floor(R*E),e.height=Math.floor(J*E),at===!0&&(e.style.width=R+"px",e.style.height=J+"px"),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(O*E,F*E).floor()},this.setDrawingBufferSize=function(R,J,at){O=R,F=J,E=at,e.width=Math.floor(R*at),e.height=Math.floor(J*at),this.setViewport(0,0,R,J)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(ut)},this.setViewport=function(R,J,at,ct){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,J,at,ct),yt.viewport(D.copy(ut).multiplyScalar(E).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,J,at,ct){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,J,at,ct),yt.scissor(Y.copy(pt).multiplyScalar(E).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(R){yt.setScissorTest(At=R)},this.setOpaqueSort=function(R){ot=R},this.setTransparentSort=function(R){ht=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(R=!0,J=!0,at=!0){let ct=0;if(R){let K=!1;if(N!==null){let Pt=N.texture.format;K=Pt===uh||Pt===hh||Pt===lh}if(K){let Pt=N.texture.type,Ft=Pt===Ei||Pt===ps||Pt===Gr||Pt===ir||Pt===ah||Pt===ch,Xt=Vt.getClearColor(),qt=Vt.getClearAlpha(),ie=Xt.r,ce=Xt.g,Zt=Xt.b;Ft?(g[0]=ie,g[1]=ce,g[2]=Zt,g[3]=qt,T.clearBufferuiv(T.COLOR,0,g)):(v[0]=ie,v[1]=ce,v[2]=Zt,v[3]=qt,T.clearBufferiv(T.COLOR,0,v))}else ct|=T.COLOR_BUFFER_BIT}J&&(ct|=T.DEPTH_BUFFER_BIT),at&&(ct|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Et.dispose(),Ct.dispose(),X.dispose(),b.dispose(),U.dispose(),et.dispose(),le.dispose(),tt.dispose(),wt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",ai),dt.removeEventListener("sessionend",Fi),Qe.stop()};function St(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let R=It.autoReset,J=Ot.enabled,at=Ot.autoUpdate,ct=Ot.needsUpdate,K=Ot.type;Bt(),It.autoReset=R,Ot.enabled=J,Ot.autoUpdate=at,Ot.needsUpdate=ct,Ot.type=K}function zt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){let J=R.target;J.removeEventListener("dispose",ee),Oe(J)}function Oe(R){ze(R),X.remove(R)}function ze(R){let J=X.get(R).programs;J!==void 0&&(J.forEach(function(at){wt.releaseProgram(at)}),R.isShaderMaterial&&wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,at,ct,K,Pt){J===null&&(J=Z);let Ft=K.isMesh&&K.matrixWorld.determinant()<0,Xt=We(R,J,at,ct,K);yt.setMaterial(ct,Ft);let qt=at.index,ie=1;if(ct.wireframe===!0){if(qt=rt.getWireframeAttribute(at),qt===void 0)return;ie=2}let ce=at.drawRange,Zt=at.attributes.position,ye=ce.start*ie,Le=(ce.start+ce.count)*ie;Pt!==null&&(ye=Math.max(ye,Pt.start*ie),Le=Math.min(Le,(Pt.start+Pt.count)*ie)),qt!==null?(ye=Math.max(ye,0),Le=Math.min(Le,qt.count)):Zt!=null&&(ye=Math.max(ye,0),Le=Math.min(Le,Zt.count));let he=Le-ye;if(he<0||he===1/0)return;le.setup(K,ct,Xt,at,qt);let un,ve=Ht;if(qt!==null&&(un=lt.get(qt),ve=se,ve.setIndex(un)),K.isMesh)ct.wireframe===!0?(yt.setLineWidth(ct.wireframeLinewidth*W()),ve.setMode(T.LINES)):ve.setMode(T.TRIANGLES);else if(K.isLine){let Kt=ct.linewidth;Kt===void 0&&(Kt=1),yt.setLineWidth(Kt*W()),K.isLineSegments?ve.setMode(T.LINES):K.isLineLoop?ve.setMode(T.LINE_LOOP):ve.setMode(T.LINE_STRIP)}else K.isPoints?ve.setMode(T.POINTS):K.isSprite&&ve.setMode(T.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ve.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Kt=K._multiDrawStarts,Pn=K._multiDrawCounts,_e=K._multiDrawCount,In=qt?lt.get(qt).bytesPerElement:1,$n=X.get(ct).currentProgram.getUniforms();for(let bn=0;bn<_e;bn++)$n.setValue(T,"_gl_DrawID",bn),ve.render(Kt[bn]/In,Pn[bn])}else if(K.isInstancedMesh)ve.renderInstances(ye,he,K.count);else if(at.isInstancedBufferGeometry){let Kt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Pn=Math.min(at.instanceCount,Kt);ve.renderInstances(ye,he,Pn)}else ve.render(ye,he)};function be(R,J,at){R.transparent===!0&&R.side===xe&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,Dt(R,J,at),R.side=Zi,R.needsUpdate=!0,Dt(R,J,at),R.side=xe):Dt(R,J,at)}this.compile=function(R,J,at=null){at===null&&(at=R),p=Ct.get(at),p.init(J),y.push(p),at.traverseVisible(function(K){K.isLight&&K.layers.test(J.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),R!==at&&R.traverseVisible(function(K){K.isLight&&K.layers.test(J.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ct=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Pt=K.material;if(Pt)if(Array.isArray(Pt))for(let Ft=0;Ft<Pt.length;Ft++){let Xt=Pt[Ft];be(Xt,at,K),ct.add(Xt)}else be(Pt,at,K),ct.add(Pt)}),y.pop(),p=null,ct},this.compileAsync=function(R,J,at=null){let ct=this.compile(R,J,at);return new Promise(K=>{function Pt(){if(ct.forEach(function(Ft){X.get(Ft).currentProgram.isReady()&&ct.delete(Ft)}),ct.size===0){K(R);return}setTimeout(Pt,10)}q.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let gn=null;function Fn(R){gn&&gn(R)}function ai(){Qe.stop()}function Fi(){Qe.start()}let Qe=new If;Qe.setAnimationLoop(Fn),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(R){gn=R,dt.setAnimationLoop(R),R===null?Qe.stop():Qe.start()},dt.addEventListener("sessionstart",ai),dt.addEventListener("sessionend",Fi),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(J),J=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,J,N),p=Ct.get(R,y.length),p.init(J),y.push(p),Nt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),st.setFromProjectionMatrix(Nt),_t=this.localClippingEnabled,vt=bt.init(this.clippingPlanes,_t),m=Et.get(R,x.length),m.init(),x.push(m),dt.enabled===!0&&dt.isPresenting===!0){let Pt=_.xr.getDepthSensingMesh();Pt!==null&&I(Pt,J,-1/0,_.sortObjects)}I(R,J,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ot,ht),H=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,H&&Vt.addToRenderList(m,R),this.info.render.frame++,vt===!0&&bt.beginShadows();let at=p.state.shadowsArray;Ot.render(at,R,J),vt===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=m.opaque,K=m.transmissive;if(p.setupLights(),J.isArrayCamera){let Pt=J.cameras;if(K.length>0)for(let Ft=0,Xt=Pt.length;Ft<Xt;Ft++){let qt=Pt[Ft];j(ct,K,R,qt)}H&&Vt.render(R);for(let Ft=0,Xt=Pt.length;Ft<Xt;Ft++){let qt=Pt[Ft];it(m,R,qt,qt.viewport)}}else K.length>0&&j(ct,K,R,J),H&&Vt.render(R),it(m,R,J);N!==null&&(w.updateMultisampleRenderTarget(N),w.updateRenderTargetMipmap(N)),R.isScene===!0&&R.onAfterRender(_,R,J),le.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],vt===!0&&bt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function I(R,J,at,ct){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||st.intersectsSprite(R)){ct&&$.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);let Ft=et.update(R),Xt=R.material;Xt.visible&&m.push(R,Ft,Xt,at,$.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||st.intersectsObject(R))){let Ft=et.update(R),Xt=R.material;if(ct&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),$.copy(Ft.boundingSphere.center)),$.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(Xt)){let qt=Ft.groups;for(let ie=0,ce=qt.length;ie<ce;ie++){let Zt=qt[ie],ye=Xt[Zt.materialIndex];ye&&ye.visible&&m.push(R,Ft,ye,at,$.z,Zt)}}else Xt.visible&&m.push(R,Ft,Xt,at,$.z,null)}}let Pt=R.children;for(let Ft=0,Xt=Pt.length;Ft<Xt;Ft++)I(Pt[Ft],J,at,ct)}function it(R,J,at,ct){let K=R.opaque,Pt=R.transmissive,Ft=R.transparent;p.setupLightsView(at),vt===!0&&bt.setGlobalState(_.clippingPlanes,at),ct&&yt.viewport(D.copy(ct)),K.length>0&&nt(K,J,at),Pt.length>0&&nt(Pt,J,at),Ft.length>0&&nt(Ft,J,at),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function j(R,J,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ct.id]===void 0&&(p.state.transmissionRenderTarget[ct.id]=new Ai(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?ro:Ei,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let Pt=p.state.transmissionRenderTarget[ct.id],Ft=ct.viewport||D;Pt.setSize(Ft.z,Ft.w);let Xt=_.getRenderTarget();_.setRenderTarget(Pt),_.getClearColor(G),A=_.getClearAlpha(),A<1&&_.setClearColor(16777215,.5),_.clear(),H&&Vt.render(at);let qt=_.toneMapping;_.toneMapping=ti;let ie=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),p.setupLightsView(ct),vt===!0&&bt.setGlobalState(_.clippingPlanes,ct),nt(R,at,ct),w.updateMultisampleRenderTarget(Pt),w.updateRenderTargetMipmap(Pt),q.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Zt=0,ye=J.length;Zt<ye;Zt++){let Le=J[Zt],he=Le.object,un=Le.geometry,ve=Le.material,Kt=Le.group;if(ve.side===xe&&he.layers.test(ct.layers)){let Pn=ve.side;ve.side=$e,ve.needsUpdate=!0,Rt(he,at,ct,un,ve,Kt),ve.side=Pn,ve.needsUpdate=!0,ce=!0}}ce===!0&&(w.updateMultisampleRenderTarget(Pt),w.updateRenderTargetMipmap(Pt))}_.setRenderTarget(Xt),_.setClearColor(G,A),ie!==void 0&&(ct.viewport=ie),_.toneMapping=qt}function nt(R,J,at){let ct=J.isScene===!0?J.overrideMaterial:null;for(let K=0,Pt=R.length;K<Pt;K++){let Ft=R[K],Xt=Ft.object,qt=Ft.geometry,ie=ct===null?Ft.material:ct,ce=Ft.group;Xt.layers.test(at.layers)&&Rt(Xt,J,at,qt,ie,ce)}}function Rt(R,J,at,ct,K,Pt){R.onBeforeRender(_,J,at,ct,K,Pt),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(_,J,at,ct,R,Pt),K.transparent===!0&&K.side===xe&&K.forceSinglePass===!1?(K.side=$e,K.needsUpdate=!0,_.renderBufferDirect(at,J,ct,K,R,Pt),K.side=Zi,K.needsUpdate=!0,_.renderBufferDirect(at,J,ct,K,R,Pt),K.side=xe):_.renderBufferDirect(at,J,ct,K,R,Pt),R.onAfterRender(_,J,at,ct,K,Pt)}function Dt(R,J,at){J.isScene!==!0&&(J=Z);let ct=X.get(R),K=p.state.lights,Pt=p.state.shadowsArray,Ft=K.state.version,Xt=wt.getParameters(R,K.state,Pt,J,at),qt=wt.getProgramCacheKey(Xt),ie=ct.programs;ct.environment=R.isMeshStandardMaterial?J.environment:null,ct.fog=J.fog,ct.envMap=(R.isMeshStandardMaterial?U:b).get(R.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,ie===void 0&&(R.addEventListener("dispose",ee),ie=new Map,ct.programs=ie);let ce=ie.get(qt);if(ce!==void 0){if(ct.currentProgram===ce&&ct.lightsStateVersion===Ft)return Ie(R,Xt),ce}else Xt.uniforms=wt.getUniforms(R),R.onBeforeCompile(Xt,_),ce=wt.acquireProgram(Xt,qt),ie.set(qt,ce),ct.uniforms=Xt.uniforms;let Zt=ct.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=bt.uniform),Ie(R,Xt),ct.needsLights=pe(R),ct.lightsStateVersion=Ft,ct.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.lightProbe.value=K.state.probe,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.directionalShadowMap.value=K.state.directionalShadowMap,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotShadowMap.value=K.state.spotShadowMap,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMap.value=K.state.pointShadowMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),ct.currentProgram=ce,ct.uniformsList=null,ce}function ae(R){if(R.uniformsList===null){let J=R.currentProgram.getUniforms();R.uniformsList=Qs.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Ie(R,J){let at=X.get(R);at.outputColorSpace=J.outputColorSpace,at.batching=J.batching,at.batchingColor=J.batchingColor,at.instancing=J.instancing,at.instancingColor=J.instancingColor,at.instancingMorph=J.instancingMorph,at.skinning=J.skinning,at.morphTargets=J.morphTargets,at.morphNormals=J.morphNormals,at.morphColors=J.morphColors,at.morphTargetsCount=J.morphTargetsCount,at.numClippingPlanes=J.numClippingPlanes,at.numIntersection=J.numClipIntersection,at.vertexAlphas=J.vertexAlphas,at.vertexTangents=J.vertexTangents,at.toneMapping=J.toneMapping}function We(R,J,at,ct,K){J.isScene!==!0&&(J=Z),w.resetTextureUnits();let Pt=J.fog,Ft=ct.isMeshStandardMaterial?J.environment:null,Xt=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:gr,qt=(ct.isMeshStandardMaterial?U:b).get(ct.envMap||Ft),ie=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ce=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Zt=!!at.morphAttributes.position,ye=!!at.morphAttributes.normal,Le=!!at.morphAttributes.color,he=ti;ct.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(he=_.toneMapping);let un=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ve=un!==void 0?un.length:0,Kt=X.get(ct),Pn=p.state.lights;if(vt===!0&&(_t===!0||R!==M)){let $t=R===M&&ct.id===S;bt.setState(ct,R,$t)}let _e=!1;ct.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Pn.state.version||Kt.outputColorSpace!==Xt||K.isBatchedMesh&&Kt.batching===!1||!K.isBatchedMesh&&Kt.batching===!0||K.isBatchedMesh&&Kt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Kt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Kt.instancing===!1||!K.isInstancedMesh&&Kt.instancing===!0||K.isSkinnedMesh&&Kt.skinning===!1||!K.isSkinnedMesh&&Kt.skinning===!0||K.isInstancedMesh&&Kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Kt.instancingMorph===!1&&K.morphTexture!==null||Kt.envMap!==qt||ct.fog===!0&&Kt.fog!==Pt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==bt.numPlanes||Kt.numIntersection!==bt.numIntersection)||Kt.vertexAlphas!==ie||Kt.vertexTangents!==ce||Kt.morphTargets!==Zt||Kt.morphNormals!==ye||Kt.morphColors!==Le||Kt.toneMapping!==he||Kt.morphTargetsCount!==ve)&&(_e=!0):(_e=!0,Kt.__version=ct.version);let In=Kt.currentProgram;_e===!0&&(In=Dt(ct,J,K));let $n=!1,bn=!1,Bi=!1,B=In.getUniforms(),Mt=Kt.uniforms;if(yt.useProgram(In.program)&&($n=!0,bn=!0,Bi=!0),ct.id!==S&&(S=ct.id,bn=!0),$n||M!==R){yt.buffers.depth.getReversed()?(gt.copy(R.projectionMatrix),Yp(gt),Zp(gt),B.setValue(T,"projectionMatrix",gt)):B.setValue(T,"projectionMatrix",R.projectionMatrix),B.setValue(T,"viewMatrix",R.matrixWorldInverse);let Te=B.map.cameraPosition;Te!==void 0&&Te.setValue(T,z.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&B.setValue(T,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&B.setValue(T,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,bn=!0,Bi=!0)}if(K.isSkinnedMesh){B.setOptional(T,K,"bindMatrix"),B.setOptional(T,K,"bindMatrixInverse");let $t=K.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),B.setValue(T,"boneTexture",$t.boneTexture,w))}K.isBatchedMesh&&(B.setOptional(T,K,"batchingTexture"),B.setValue(T,"batchingTexture",K._matricesTexture,w),B.setOptional(T,K,"batchingIdTexture"),B.setValue(T,"batchingIdTexture",K._indirectTexture,w),B.setOptional(T,K,"batchingColorTexture"),K._colorsTexture!==null&&B.setValue(T,"batchingColorTexture",K._colorsTexture,w));let kt=at.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&Jt.update(K,at,In),(bn||Kt.receiveShadow!==K.receiveShadow)&&(Kt.receiveShadow=K.receiveShadow,B.setValue(T,"receiveShadow",K.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Mt.envMap.value=qt,Mt.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&J.environment!==null&&(Mt.envMapIntensity.value=J.environmentIntensity),bn&&(B.setValue(T,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&Ee(Mt,Bi),Pt&&ct.fog===!0&&xt.refreshFogUniforms(Mt,Pt),xt.refreshMaterialUniforms(Mt,ct,E,F,p.state.transmissionRenderTarget[R.id]),Qs.upload(T,ae(Kt),Mt,w)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Qs.upload(T,ae(Kt),Mt,w),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&B.setValue(T,"center",K.center),B.setValue(T,"modelViewMatrix",K.modelViewMatrix),B.setValue(T,"normalMatrix",K.normalMatrix),B.setValue(T,"modelMatrix",K.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let $t=ct.uniformsGroups;for(let Te=0,Ve=$t.length;Te<Ve;Te++){let Ze=$t[Te];tt.update(Ze,In),tt.bind(Ze,In)}}return In}function Ee(R,J){R.ambientLightColor.needsUpdate=J,R.lightProbe.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function pe(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(R,J,at){X.get(R.texture).__webglTexture=J,X.get(R.depthTexture).__webglTexture=at;let ct=X.get(R);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=at===void 0,ct.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,J){let at=X.get(R);at.__webglFramebuffer=J,at.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(R,J=0,at=0){N=R,C=J,P=at;let ct=!0,K=null,Pt=!1,Ft=!1;if(R){let qt=X.get(R);if(qt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(T.FRAMEBUFFER,null),ct=!1;else if(qt.__webglFramebuffer===void 0)w.setupRenderTarget(R);else if(qt.__hasExternalTextures)w.rebindTextures(R,X.get(R.texture).__webglTexture,X.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(qt.__boundDepthTexture!==Zt){if(Zt!==null&&X.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(R)}}let ie=R.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ft=!0);let ce=X.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ce[J])?K=ce[J][at]:K=ce[J],Pt=!0):R.samples>0&&w.useMultisampledRTT(R)===!1?K=X.get(R).__webglMultisampledFramebuffer:Array.isArray(ce)?K=ce[at]:K=ce,D.copy(R.viewport),Y.copy(R.scissor),k=R.scissorTest}else D.copy(ut).multiplyScalar(E).floor(),Y.copy(pt).multiplyScalar(E).floor(),k=At;if(yt.bindFramebuffer(T.FRAMEBUFFER,K)&&ct&&yt.drawBuffers(R,K),yt.viewport(D),yt.scissor(Y),yt.setScissorTest(k),Pt){let qt=X.get(R.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+J,qt.__webglTexture,at)}else if(Ft){let qt=X.get(R.texture),ie=J||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,qt.__webglTexture,at||0,ie)}S=-1},this.readRenderTargetPixels=function(R,J,at,ct,K,Pt,Ft){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Xt=Xt[Ft]),Xt){yt.bindFramebuffer(T.FRAMEBUFFER,Xt);try{let qt=R.texture,ie=qt.format,ce=qt.type;if(!ft.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-ct&&at>=0&&at<=R.height-K&&T.readPixels(J,at,ct,K,te.convert(ie),te.convert(ce),Pt)}finally{let qt=N!==null?X.get(N).__webglFramebuffer:null;yt.bindFramebuffer(T.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,J,at,ct,K,Pt,Ft){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Xt=Xt[Ft]),Xt){let qt=R.texture,ie=qt.format,ce=qt.type;if(!ft.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=R.width-ct&&at>=0&&at<=R.height-K){yt.bindFramebuffer(T.FRAMEBUFFER,Xt);let Zt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Zt),T.bufferData(T.PIXEL_PACK_BUFFER,Pt.byteLength,T.STREAM_READ),T.readPixels(J,at,ct,K,te.convert(ie),te.convert(ce),0);let ye=N!==null?X.get(N).__webglFramebuffer:null;yt.bindFramebuffer(T.FRAMEBUFFER,ye);let Le=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await qp(T,Le,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Zt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Pt),T.deleteBuffer(Zt),T.deleteSync(Le),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,J=null,at=0){R.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1]);let ct=Math.pow(2,-at),K=Math.floor(R.image.width*ct),Pt=Math.floor(R.image.height*ct),Ft=J!==null?J.x:0,Xt=J!==null?J.y:0;w.setTexture2D(R,0),T.copyTexSubImage2D(T.TEXTURE_2D,at,0,0,Ft,Xt,K,Pt),yt.unbindTexture()},this.copyTextureToTexture=function(R,J,at=null,ct=null,K=0){R.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,R=arguments[1],J=arguments[2],K=arguments[3]||0,at=null);let Pt,Ft,Xt,qt,ie,ce,Zt,ye,Le,he=R.isCompressedTexture?R.mipmaps[K]:R.image;at!==null?(Pt=at.max.x-at.min.x,Ft=at.max.y-at.min.y,Xt=at.isBox3?at.max.z-at.min.z:1,qt=at.min.x,ie=at.min.y,ce=at.isBox3?at.min.z:0):(Pt=he.width,Ft=he.height,Xt=he.depth||1,qt=0,ie=0,ce=0),ct!==null?(Zt=ct.x,ye=ct.y,Le=ct.z):(Zt=0,ye=0,Le=0);let un=te.convert(J.format),ve=te.convert(J.type),Kt;J.isData3DTexture?(w.setTexture3D(J,0),Kt=T.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(w.setTexture2DArray(J,0),Kt=T.TEXTURE_2D_ARRAY):(w.setTexture2D(J,0),Kt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,J.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,J.unpackAlignment);let Pn=T.getParameter(T.UNPACK_ROW_LENGTH),_e=T.getParameter(T.UNPACK_IMAGE_HEIGHT),In=T.getParameter(T.UNPACK_SKIP_PIXELS),$n=T.getParameter(T.UNPACK_SKIP_ROWS),bn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,he.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,he.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,qt),T.pixelStorei(T.UNPACK_SKIP_ROWS,ie),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ce);let Bi=R.isDataArrayTexture||R.isData3DTexture,B=J.isDataArrayTexture||J.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Mt=X.get(R),kt=X.get(J),$t=X.get(Mt.__renderTarget),Te=X.get(kt.__renderTarget);yt.bindFramebuffer(T.READ_FRAMEBUFFER,$t.__webglFramebuffer),yt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ve=0;Ve<Xt;Ve++)Bi&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,X.get(R).__webglTexture,K,ce+Ve),R.isDepthTexture?(B&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,X.get(J).__webglTexture,K,Le+Ve),T.blitFramebuffer(qt,ie,Pt,Ft,Zt,ye,Pt,Ft,T.DEPTH_BUFFER_BIT,T.NEAREST)):B?T.copyTexSubImage3D(Kt,K,Zt,ye,Le+Ve,qt,ie,Pt,Ft):T.copyTexSubImage2D(Kt,K,Zt,ye,Le+Ve,qt,ie,Pt,Ft);yt.bindFramebuffer(T.READ_FRAMEBUFFER,null),yt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else B?R.isDataTexture||R.isData3DTexture?T.texSubImage3D(Kt,K,Zt,ye,Le,Pt,Ft,Xt,un,ve,he.data):J.isCompressedArrayTexture?T.compressedTexSubImage3D(Kt,K,Zt,ye,Le,Pt,Ft,Xt,un,he.data):T.texSubImage3D(Kt,K,Zt,ye,Le,Pt,Ft,Xt,un,ve,he):R.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,K,Zt,ye,Pt,Ft,un,ve,he.data):R.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,K,Zt,ye,he.width,he.height,un,he.data):T.texSubImage2D(T.TEXTURE_2D,K,Zt,ye,Pt,Ft,un,ve,he);T.pixelStorei(T.UNPACK_ROW_LENGTH,Pn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,_e),T.pixelStorei(T.UNPACK_SKIP_PIXELS,In),T.pixelStorei(T.UNPACK_SKIP_ROWS,$n),T.pixelStorei(T.UNPACK_SKIP_IMAGES,bn),K===0&&J.generateMipmaps&&T.generateMipmap(Kt),yt.unbindTexture()},this.copyTextureToTexture3D=function(R,J,at=null,ct=null,K=0){return R.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ct=arguments[1]||null,R=arguments[2],J=arguments[3],K=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,J,at,ct,K)},this.initRenderTarget=function(R){X.get(R).__webglFramebuffer===void 0&&w.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?w.setTextureCube(R,0):R.isData3DTexture?w.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?w.setTexture2DArray(R,0):w.setTexture2D(R,0),yt.unbindTexture()},this.resetState=function(){C=0,P=0,N=null,yt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var lr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new V,Yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ms=class extends fi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,Ir=new V,Xs=new V,qs=new V,Ys=new Tt,Lr=new Tt,Of=new de,Bo=new V,Dr=new V,zo=new V,qu=new Tt,Ac=new Tt,Yu=new Tt,hr=class extends sn{constructor(t=new ms){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new Yr(n,3,0,!1)),Ws.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new Tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),Of.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ko(Bo.set(-.5,-.5,0),qs,o,Xs,s,r),ko(Dr.set(.5,-.5,0),qs,o,Xs,s,r),ko(zo.set(.5,.5,0),qs,o,Xs,s,r),qu.set(0,0),Ac.set(1,0),Yu.set(1,1);let a=t.ray.intersectTriangle(Bo,Dr,zo,!1,Ir);if(a===null&&(ko(Dr.set(-.5,.5,0),qs,o,Xs,s,r),Ac.set(0,1),a=t.ray.intersectTriangle(Bo,zo,Dr,!1,Ir),a===null))return;let c=t.ray.origin.distanceTo(Ir);c<t.near||c>t.far||e.push({distance:c,point:Ir.clone(),uv:qi.getInterpolation(Ir,Bo,Dr,zo,qu,Ac,Yu,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ko(i,t,e,n,s,r){Ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*Ys.x-s*Ys.y,Lr.y=s*Ys.x+r*Ys.y):Lr.copy(Ys),i.copy(t),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(Of)}var Zu=new V,$u=new Ae,Ju=new Ae,H_=new V,Ku=new de,Vo=new V,Rc=new $i,ju=new de,Cc=new ui,Zr=class extends Ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$h,this.bindMatrix=new de,this.bindMatrixInverse=new de,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rc.copy(this.boundingSphere),Rc.applyMatrix4(s),t.ray.intersectsSphere(Rc)!==!1&&(ju.copy(s).invert(),Cc.copy(t.ray).applyMatrix4(ju),!(this.boundingBox!==null&&Cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Cc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$u.fromBufferAttribute(s.attributes.skinIndex,t),Ju.fromBufferAttribute(s.attributes.skinWeight,t),Zu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Ju.getComponent(r);if(o!==0){let a=$u.getComponent(r);Ku.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(H_.copy(Zu).applyMatrix4(Ku),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},$r=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fl=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=kn,h=kn,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qu=new de,G_=new de,ha=class i{constructor(t=[],e=[]){this.uuid=ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new de;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:G_;Qu.multiplyMatrices(a,e[r]),Qu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Fl(e,t,t,Gn,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new $r),this.bones.push(o),this.boneInverses.push(new de().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Jr=class extends fi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tf=new de,Bl=new ui,Ho=new $i,Go=new V,ua=class extends sn{constructor(t=new Re,e=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;tf.copy(s).invert(),Bl.copy(t.ray).applyMatrix4(tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=d,v=u;g<v;g++){let m=l.getX(g);Go.fromBufferAttribute(f,m),ef(Go,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,v=u;g<v;g++)Go.fromBufferAttribute(f,g),ef(Go,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ef(i,t,e,n,s,r,o){let a=Bl.distanceSqToPoint(i);if(a<e){let c=new V;Bl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Dn=class extends Tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Tt:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],o=[],a=new V,c=new de;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(nn(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Kr=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends Kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Wo=new V,Pc=new ph,Ic=new ph,Lc=new ph,Ji=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wo.subVectors(s[0],s[1]).add(s[0]),l=Wo);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Pc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,v,m),Ic.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,v,m),Lc.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Ic.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Lc.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Pc.calc(c),Ic.calc(c),Lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function W_(i,t){let e=1-i;return e*e*t}function X_(i,t){return 2*(1-i)*i*t}function q_(i,t){return i*i*t}function kr(i,t,e,n){return W_(i,t)+X_(i,e)+q_(i,n)}function Y_(i,t){let e=1-i;return e*e*e*t}function Z_(i,t){let e=1-i;return 3*e*e*i*t}function $_(i,t){return 3*(1-i)*i*i*t}function J_(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return Y_(i,t)+Z_(i,e)+$_(i,n)+J_(i,s)}var fa=class extends Xn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(t,s.x,r.x,o.x,a.x),Vr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends Xn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(t,s.x,r.x,o.x,a.x),Vr(t,s.y,r.y,o.y,a.y),Vr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends Xn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends Xn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Xn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Xn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y),kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(nf(a,c.x,l.x,h.x,f.x),nf(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},_a=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:Ji,CubicBezierCurve:fa,CubicBezierCurve3:kl,EllipseCurve:Kr,LineCurve:da,LineCurve3:Vl,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:ga}),Hl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _a[s.type]().fromJSON(s))}return this}},ur=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Kr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ya=class i extends Re{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new V,d=new Tt,u=new V,g=new V,v=new V,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(g)}for(let x=0;x<=e;x++){let y=n+x*h*s,_=Math.sin(y),L=Math.cos(y);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*_,f.y=t[C].y,f.z=t[C].x*L,o.push(f.x,f.y,f.z),d.x=x/e,d.y=C/(t.length-1),a.push(d.x,d.y);let P=c[3*C+0]*_,N=c[3*C+1],S=c[3*C+0]*L;l.push(P,N,S)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let _=y+x*t.length,L=_,C=_+t.length,P=_+t.length+1,N=_+1;r.push(L,C,N),r.push(P,N,C)}this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("uv",new me(a,2)),this.setAttribute("normal",new me(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fr=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new V,h=new Tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var pi=class extends ur{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ur().fromJSON(s))}return this}},K_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ff(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(n&&(r=ny(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)f=i[g],d=i[g+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return jr(r,o,e,a,c,u,0),o}};function Ff(i,t,e,n,s){let r,o;if(s===dy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=sf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=sf(r,i[r],i[r+1],o);return o&&Ca(o,o.next)&&(to(o),o=o.next),o}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ca(e,e.next)||Xe(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ay(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Q_(i,n,s,r):j_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),to(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ty(gs(i),t,e),jr(i,t,e,n,s,r,2)):o===2&&ey(i,t,e,n,s,r):jr(gs(i),t,e,n,s,r,1);break}}}function j_(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&$s(s,a,r,c,o,l,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Q_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,g=h<f?h<d?h:d:f<d?f:d,v=a>c?a>l?a:l:c>l?c:l,m=h>f?h>d?h:d:f>d?f:d,p=Gl(u,g,t,e,n),x=Gl(v,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=u&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&$s(a,h,c,f,l,d,y.x,y.y)&&Xe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=u&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&$s(a,h,c,f,l,d,_.x,_.y)&&Xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=u&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&$s(a,h,c,f,l,d,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=u&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&$s(a,h,c,f,l,d,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ty(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ca(s,r)&&Bf(s,n,n.next,r)&&Qr(s,r)&&Qr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),to(n),to(n.next),n=i=r),n=n.next}while(n!==i);return gs(n)}function ey(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hy(o,a)){let c=zf(o,a);o=gs(o,o.next),c=gs(c,c.next),jr(o,t,e,n,s,r,0),jr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ny(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Ff(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(ly(l));for(s.sort(iy),r=0;r<s.length;r++)e=sy(s[r],e);return e}function iy(i,t){return i.x-t.x}function sy(i,t){let e=ry(i,t);if(!e)return t;let n=zf(e,i);return gs(n,n.next),gs(e,e.next)}function ry(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&$s(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Qr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&oy(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function oy(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function ay(i,t,e,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cy(s)}function cy(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ly(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $s(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!uy(i,t)&&(Qr(i,t)&&Qr(t,i)&&fy(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Ca(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ca(i,t){return i.x===t.x&&i.y===t.y}function Bf(i,t,e,n){let s=qo(Xe(i,t,e)),r=qo(Xe(i,t,n)),o=qo(Xe(e,n,i)),a=qo(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Xo(i,e,t)||r===0&&Xo(i,n,t)||o===0&&Xo(e,i,n)||a===0&&Xo(e,t,n))}function Xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qo(i){return i>0?1:i<0?-1:0}function uy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function fy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zf(i,t){let e=new Wl(i.i,i.x,i.y),n=new Wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sf(i,t,e,n){let s=new Wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rf(t),of(n,t);let o=t.length;e.forEach(rf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,of(n,e[c]);let a=K_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function rf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ci=class i extends Re{constructor(t=new pi([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:py,y,_=!1,L,C,P,N;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,L=p.computeFrenetFrames(h,!1),C=new V,P=new V,N=new V),d||(m=0,u=0,g=0,v=0);let S=a.extractPoints(l),M=S.shape,D=S.holes;if(!Hr.isClockWise(M)){M=M.reverse();for(let H=0,W=D.length;H<W;H++){let T=D[H];Hr.isClockWise(T)&&(D[H]=T.reverse())}}let k=Hr.triangulateShape(M,D),G=M;for(let H=0,W=D.length;H<W;H++){let T=D[H];M=M.concat(T)}function A(H,W,T){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(W,T)}let O=M.length,F=k.length;function E(H,W,T){let Q,q,ft,yt=H.x-W.x,It=H.y-W.y,X=T.x-H.x,w=T.y-H.y,b=yt*yt+It*It,U=yt*w-It*X;if(Math.abs(U)>Number.EPSILON){let lt=Math.sqrt(b),rt=Math.sqrt(X*X+w*w),et=W.x-It/lt,wt=W.y+yt/lt,xt=T.x-w/rt,Et=T.y+X/rt,Ct=((xt-et)*w-(Et-wt)*X)/(yt*w-It*X);Q=et+yt*Ct-H.x,q=wt+It*Ct-H.y;let bt=Q*Q+q*q;if(bt<=2)return new Tt(Q,q);ft=Math.sqrt(bt/2)}else{let lt=!1;yt>Number.EPSILON?X>Number.EPSILON&&(lt=!0):yt<-Number.EPSILON?X<-Number.EPSILON&&(lt=!0):Math.sign(It)===Math.sign(w)&&(lt=!0),lt?(Q=-It,q=yt,ft=Math.sqrt(b)):(Q=yt,q=It,ft=Math.sqrt(b/2))}return new Tt(Q/ft,q/ft)}let ot=[];for(let H=0,W=G.length,T=W-1,Q=H+1;H<W;H++,T++,Q++)T===W&&(T=0),Q===W&&(Q=0),ot[H]=E(G[H],G[T],G[Q]);let ht=[],ut,pt=ot.concat();for(let H=0,W=D.length;H<W;H++){let T=D[H];ut=[];for(let Q=0,q=T.length,ft=q-1,yt=Q+1;Q<q;Q++,ft++,yt++)ft===q&&(ft=0),yt===q&&(yt=0),ut[Q]=E(T[Q],T[ft],T[yt]);ht.push(ut),pt=pt.concat(ut)}for(let H=0;H<m;H++){let W=H/m,T=u*Math.cos(W*Math.PI/2),Q=g*Math.sin(W*Math.PI/2)+v;for(let q=0,ft=G.length;q<ft;q++){let yt=A(G[q],ot[q],Q);gt(yt.x,yt.y,-T)}for(let q=0,ft=D.length;q<ft;q++){let yt=D[q];ut=ht[q];for(let It=0,X=yt.length;It<X;It++){let w=A(yt[It],ut[It],Q);gt(w.x,w.y,-T)}}}let At=g+v;for(let H=0;H<O;H++){let W=d?A(M[H],pt[H],At):M[H];_?(P.copy(L.normals[0]).multiplyScalar(W.x),C.copy(L.binormals[0]).multiplyScalar(W.y),N.copy(y[0]).add(P).add(C),gt(N.x,N.y,N.z)):gt(W.x,W.y,0)}for(let H=1;H<=h;H++)for(let W=0;W<O;W++){let T=d?A(M[W],pt[W],At):M[W];_?(P.copy(L.normals[H]).multiplyScalar(T.x),C.copy(L.binormals[H]).multiplyScalar(T.y),N.copy(y[H]).add(P).add(C),gt(N.x,N.y,N.z)):gt(T.x,T.y,f/h*H)}for(let H=m-1;H>=0;H--){let W=H/m,T=u*Math.cos(W*Math.PI/2),Q=g*Math.sin(W*Math.PI/2)+v;for(let q=0,ft=G.length;q<ft;q++){let yt=A(G[q],ot[q],Q);gt(yt.x,yt.y,f+T)}for(let q=0,ft=D.length;q<ft;q++){let yt=D[q];ut=ht[q];for(let It=0,X=yt.length;It<X;It++){let w=A(yt[It],ut[It],Q);_?gt(w.x,w.y+y[h-1].y,y[h-1].x+T):gt(w.x,w.y,f+T)}}}st(),vt();function st(){let H=s.length/3;if(d){let W=0,T=O*W;for(let Q=0;Q<F;Q++){let q=k[Q];Nt(q[2]+T,q[1]+T,q[0]+T)}W=h+m*2,T=O*W;for(let Q=0;Q<F;Q++){let q=k[Q];Nt(q[0]+T,q[1]+T,q[2]+T)}}else{for(let W=0;W<F;W++){let T=k[W];Nt(T[2],T[1],T[0])}for(let W=0;W<F;W++){let T=k[W];Nt(T[0]+O*h,T[1]+O*h,T[2]+O*h)}}n.addGroup(H,s.length/3-H,0)}function vt(){let H=s.length/3,W=0;_t(G,W),W+=G.length;for(let T=0,Q=D.length;T<Q;T++){let q=D[T];_t(q,W),W+=q.length}n.addGroup(H,s.length/3-H,1)}function _t(H,W){let T=H.length;for(;--T>=0;){let Q=T,q=T-1;q<0&&(q=H.length-1);for(let ft=0,yt=h+m*2;ft<yt;ft++){let It=O*ft,X=O*(ft+1),w=W+Q+It,b=W+q+It,U=W+q+X,lt=W+Q+X;z(w,b,U,lt)}}}function gt(H,W,T){c.push(H),c.push(W),c.push(T)}function Nt(H,W,T){$(H),$(W),$(T);let Q=s.length/3,q=x.generateTopUV(n,s,Q-3,Q-2,Q-1);Z(q[0]),Z(q[1]),Z(q[2])}function z(H,W,T,Q){$(H),$(W),$(Q),$(W),$(T),$(Q);let q=s.length/3,ft=x.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);Z(ft[0]),Z(ft[1]),Z(ft[3]),Z(ft[1]),Z(ft[2]),Z(ft[3])}function $(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function Z(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return my(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _a[s.type]().fromJSON(s)),new i(n,t.options)}},py={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,c),new Tt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Tt(o,1-c),new Tt(l,1-f),new Tt(d,1-g),new Tt(v,1-p)]:[new Tt(a,1-c),new Tt(h,1-f),new Tt(u,1-g),new Tt(m,1-p)]}};function my(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ni=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new V,d=new V,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){let C=L/e;f.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(C+_,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let y=h[p][x+1],_=h[p][x],L=h[p+1][x],C=h[p+1][x+1];(p!==0||o>0)&&u.push(y,_,C),(p!==n-1||c<Math.PI)&&u.push(_,L,C)}this.setIndex(u),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ge=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,f=new V,d=new V;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let v=g/s*r,m=u/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let v=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,x=(s+1)*u+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _s=class i extends Re{constructor(t=new ma(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new Tt,h=new V,f=[],d=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(u,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),x(),p()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],L=o.binormals[y];for(let C=0;C<=s;C++){let P=C/s*Math.PI*2,N=Math.sin(P),S=-Math.cos(P);c.x=S*_.x+N*L.x,c.y=S*_.y+N*L.y,c.z=S*_.z+N*L.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let L=(s+1)*(y-1)+(_-1),C=(s+1)*y+(_-1),P=(s+1)*y+_,N=(s+1)*(y-1)+_;g.push(L,C,N),g.push(C,P,N)}}function x(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var eo=class extends fi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new re(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var xn=class extends fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ef,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ys=class extends xn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Yo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var dr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends dr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,a=2*e-n;break;case jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kh:o=t,c=2*n-e;break;case jh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-u)*m+(1.5+u)*v+.5*g,_=u*m-u*v;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+x*o[l+L]+y*o[c+L]+_*o[f+L];return r}},ql=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Yl=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yo(e,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yo(t.times,Array),values:Yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&gy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=vl;var vs=class extends ii{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Qo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends ii{};Zl.prototype.ValueTypeName="color";var $l=class extends ii{};$l.prototype.ValueTypeName="number";var Jl=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)vn.slerpFlat(r,0,o,l-a,o,l,c);return r}},va=class extends ii{InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends ii{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Qo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ii{};Kl.prototype.ValueTypeName="vector";var af={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},_y=new jl,no=class{constructor(t){this.manager=t!==void 0?t:_y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ql=class extends no{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=af.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Wr("img");function c(){h(),af.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var xa=class extends no{constructor(t){super(t)}load(t,e,n,s){let r=new Tn,o=new Ql(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},pr=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ma=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Dc=new de,cf=new V,lf=new V,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},th=class extends io{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=rr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ba=class extends pr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new th}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},hf=new de,Ur=new V,Uc=new V,eh=class extends io{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ur),Uc.copy(n.position),Uc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Uc),n.updateMatrixWorld(),s.makeTranslation(-Ur.x,-Ur.y,-Ur.z),hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hf)}},Ms=class extends pr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},nh=class extends io{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mh="\\[\\]\\.:\\/",yy=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",vy="[^"+mh.replace("\\.","")+"]",xy=/((?:WC+[\/:])*)/.source.replace("WC",gh),My=/(WCOD+)?/.source.replace("WCOD",vy),by=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),Sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),wy=new RegExp("^"+xy+My+by+Sy+"$"),Ey=["material","materials","bones","map"],ih=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(t){let e=wy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ey.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=ih;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var uf=new de,mr=class{constructor(t,e,n=0,s=1/0){this.ray=new ui(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(t,e=!0,n=[]){return sh(t,this,n,e),n.sort(ff),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)sh(t[s],this,n,e);return n.sort(ff),n}};function ff(i,t){return i.distance-t.distance}function sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)sh(r[o],t,e,!0)}}var so=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(nn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wa=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var kf={type:"change"},yh={type:"start"},Hf={type:"end"},Pa=new ui,Vf=new En,Ty=Math.cos(70*Af.DEG2RAD),cn=new V,Un=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_h=1e-6,Ia=class extends wa{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new vn,this._lastTargetPosition=new V,this._quat=new vn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new V,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new V,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ry.bind(this),this._onPointerDown=Ay.bind(this),this._onPointerUp=Cy.bind(this),this._onContextMenu=Oy.bind(this),this._onMouseWheel=Ly.bind(this),this._onKeyDown=Dy.bind(this),this._onTouchStart=Uy.bind(this),this._onTouchMove=Ny.bind(this),this._onMouseDown=Py.bind(this),this._onMouseMove=Iy.bind(this),this._interceptControlDown=Fy.bind(this),this._interceptControlUp=By.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kf),this.update(),this.state=Ue.NONE}update(t=null){let e=this.object.position;cn.copy(e).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),e.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=cn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new V(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pa.origin.copy(this.object.position),Pa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pa.direction))<Ty?this.object.lookAt(this.target):(Vf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pa.intersectPlane(Vf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_h||this._lastTargetPosition.distanceToSquared(this.target)>_h?(this.dispatchEvent(kf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){cn.setFromMatrixColumn(e,0),cn.multiplyScalar(-t),this._panOffset.add(cn)}_panUp(t,e){this.screenSpacePanning===!0?cn.setFromMatrixColumn(e,1):(cn.setFromMatrixColumn(e,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(t),this._panOffset.add(cn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;cn.copy(s).sub(this.target);let r=cn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ay(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ry(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Cy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hf),this.state=Ue.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Py(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ue.DOLLY;break;case bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}break;case bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(yh)}function Iy(i){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ly(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(i.preventDefault(),this.dispatchEvent(yh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hf))}function Dy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Uy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ue.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ue.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(yh)}function Ny(i){switch(this._trackPointer(i),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ue.NONE}}function Oy(i){this.enabled!==!1&&i.preventDefault()}function Fy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function By(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var La=class extends lr{constructor(){super();let t=new Ri;t.deleteAttribute("uv");let e=new xn({side:$e}),n=new xn,s=new Ms(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ut(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ut(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ut(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Ut(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Ut(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Ut(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Ut(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let d=new Ut(t,yr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let u=new Ut(t,yr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let g=new Ut(t,yr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Ut(t,yr(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new Ut(t,yr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Ut(t,yr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function yr(i){let t=new Fe;return t.color.setScalar(i),t}function Gf(i){let t=new ca({canvas:i,antialias:!0,alpha:!0});t.shadowMap.enabled=!0,t.shadowMap.type=Ea,t.toneMapping=ti;let e=new lr,n=new rn(24,1,.8,60),s=()=>{let l=new cr(t);e.environment?.dispose(),e.environment=l.fromScene(new La,.04).texture,l.dispose()};s(),e.environmentIntensity=.3;let r=new Sa(16775924,.8);r.position.set(-1.9,6.2,3.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-2.2,near:1,far:14}),r.shadow.radius=9,r.shadow.bias=-4e-4,r.shadow.normalBias=.02,r.target.position.set(0,1.1,0);let o=new Ut(new fr(6,48),new eo({color:8016432,opacity:.15}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0;let a=new Ut(new fr(16,48),new eo({color:5912600,opacity:.24}));a.rotation.x=-Math.PI/2,a.position.y=-.162,a.receiveShadow=!0,a.visible=!1,e.add(a);let c=new Ma(16777215,15527640,1.84);return e.add(r,r.target,c,o,zy()),{r:t,s:e,c:n,k:r,f:o,env:s,big(){o.visible=!1,e.children.at(-1).visible=!1,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.position.set(1.6,7.5,6),r.target.position.set(0,.6,0),r.shadow.radius=5,r.intensity=1,c.intensity=1.5,c.color.set(16776178),c.groundColor.set(15785144),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0},mood(l,h,f){this.big();let d=r.shadow.camera;if(t.toneMapping=l?rh:ti,t.toneMappingExposure=l?1.02:1,l){let u=h<0,g=h>0&&h<1,v=(m,p,x,y)=>u?y:g?p:h?x:m;Object.assign(d,{left:-6.4,right:6.4,top:6.4,bottom:-6.4,near:1,far:26}),d.updateProjectionMatrix(),r.position.set(...v([8.4,7.6,3.3],[9.8,5.4,2.4],[6.2,8.2,6.6],[6.4,7.4,7.6])),r.target.position.set(0,.4,0),r.color.set(v(16773334,16754792,9348840,16769988)),r.intensity=v(3.1,2.7,.3,1.75),r.shadow.radius=4,c.color.set(v(15331327,15123407,9410500,14673658)),c.groundColor.set(v(13806460,11959640,7033160,14464140)),c.intensity=v(.86,.74,f?1.12:.8,1.3),e.environmentIntensity=v(.34,.22,.16,.36)}else r.color.set(h?12174578:16775924),r.intensity=h?.22:1,c.intensity=h?.62:1.5,h&&(c.color.set(11187430),c.groundColor.set(9072496)),e.environmentIntensity=h?.12:.3;r.shadow.map?.dispose(),r.shadow.map=null,a.visible=!1,a.material.opacity=h===1||h===!0?.1:.24}}}function zy(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(110,70,40,.42)"),e.addColorStop(.5,"rgba(110,70,40,.2)"),e.addColorStop(1,"rgba(110,70,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Ut(new fr(.62,40),new Fe({map:new Dn(i),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.004,n.scale.y=.62,n}var{hypot:xh,min:Ua,max:Da,abs:Mh,exp:ky}=Math,qf={head:{y:1.8,rx:.795,up:.75,dn:.675,rz:.7},torso:{y:.65,rx:.47,up:.64,dn:.4,rz:.355},arm:{a:[.29,1.075,0],b:[.628,.757,.03],ra:.155,rb:.128},leg:{a:[.25,.44,0],b:[.262,.178,.025],ra:.195,rb:.172}},Wf=(i,t,e,n,s,r)=>{let o=xh(i/n,t/s,e/r),a=xh(i/n/n,t/s/s,e/r/r);return a<1e-6?-Ua(n,s,r):o*(o-1)/a},Xf=(i,t,e,{a:n,b:s,ra:r,rb:o})=>{let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],h=i-n[0],f=t-n[1],d=e-n[2],u=Da(0,Ua(1,(h*a+f*c+d*l)/(a*a+c*c+l*l)));return xh(h-a*u,f-c*u,d-l*u)-(r+(o-r)*u)},vh=(i,t,e)=>{let n=Da(e-Mh(i-t),0)/e;return Ua(i,t)-n*n*e*.25};function Yf(i,t,e,n){let s=i.head,r=i.torso,o=Mh(t);return[Wf(t,e-s.y,n,s.rx,e>s.y?s.up:s.dn,s.rz),Wf(t,e-r.y,n,r.rx,e>r.y?r.up:r.dn,r.rz),Xf(o,e,n,i.arm),Xf(o,e,n,i.leg)]}function Pi(i,t,e,n){let[s,r,o,a]=Yf(i,t,e,n);return vh(vh(vh(r,a,.09),o,.12),s,.085)}function oo(i,t,e,n,s){return s.set(Pi(i,t+.0015,e,n)-Pi(i,t-.0015,e,n),Pi(i,t,e+.0015,n)-Pi(i,t,e-.0015,n),Pi(i,t,e,n+.0015)-Pi(i,t,e,n-.0015)),s.normalize()}function Zf(i,t,e){let n=1.2;for(let s=0;s<60;s++){let r=Pi(i,t,e,n);if(n-=r*.8,Mh(r)<1e-5)break}return n}var bh=[["root",null,[0,0,0]],["hip","root",[0,.46,0]],["chest","hip",[0,.8,0]],["head","chest",[0,1.24,0]],["armL","chest",[.33,1.07,0]],["armR","chest",[-.33,1.07,0]],["legL","hip",[.245,.42,0]],["legR","hip",[-.245,.42,0]]];function $f(i,t=.03){let e=[-.95,-.06,-.8],n=[Math.ceil(1.9/t),Math.ceil(2.68/t),Math.ceil(1.6/t)],s=n[0]+1,r=n[1]+1,o=new Float32Array(s*r*(n[2]+1)),a=(_,L,C)=>_+s*(L+r*C);for(let _=0;_<=n[2];_++)for(let L=0;L<r;L++)for(let C=0;C<s;C++)o[a(C,L,_)]=Pi(i,e[0]+C*t,e[1]+L*t,e[2]+_*t);let c=new Int32Array(o.length).fill(-1),l=[],h=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let _=0;_<n[2];_++)for(let L=0;L<n[1];L++)for(let C=0;C<n[0];C++){let P=[];for(let Y=0;Y<8;Y++)P.push(o[a(C+(Y&1),L+(Y>>1&1),_+(Y>>2))]);let N=0,S=0,M=0,D=0;for(let[Y,k]of h)if(P[Y]<0!=P[k]<0){let G=P[Y]/(P[Y]-P[k]);S+=(Y&1)+((k&1)-(Y&1))*G,M+=(Y>>1&1)+((k>>1&1)-(Y>>1&1))*G,D+=(Y>>2)+((k>>2)-(Y>>2))*G,N++}N&&(c[a(C,L,_)]=l.length/3,l.push(e[0]+(C+S/N)*t,e[1]+(L+M/N)*t,e[2]+(_+D/N)*t))}let f=[],d=(_,L,C,P,N)=>N?f.push(_,C,L,L,C,P):f.push(_,L,C,L,P,C);for(let _=1;_<n[2];_++)for(let L=1;L<n[1];L++)for(let C=1;C<n[0];C++){let P=o[a(C,L,_)]<0;P!==o[a(C+1,L,_)]<0&&d(c[a(C,L-1,_-1)],c[a(C,L,_-1)],c[a(C,L-1,_)],c[a(C,L,_)],!P),P!==o[a(C,L+1,_)]<0&&d(c[a(C-1,L,_-1)],c[a(C,L,_-1)],c[a(C-1,L,_)],c[a(C,L,_)],P),P!==o[a(C,L,_+1)]<0&&d(c[a(C-1,L-1,_)],c[a(C,L-1,_)],c[a(C-1,L,_)],c[a(C,L,_)],!P)}let u=l.length/3,g=new Float32Array(u*3),v=new Uint16Array(u*4),m=new Float32Array(u*4),p=new V,x=new Float64Array(8);for(let _=0;_<u;_++){let L=l[_*3],C=l[_*3+1],P=l[_*3+2];for(let E=0;E<4;E++){let ot=Pi(i,L,C,P);oo(i,L,C,P,p),L-=p.x*ot,C-=p.y*ot,P-=p.z*ot}l[_*3]=L,l[_*3+1]=C,l[_*3+2]=P,oo(i,L,C,P,p),g.set([p.x,p.y,p.z],_*3);let[N,S,M,D]=Yf(i,L,C,P),Y=E=>ky(-Da(E,0)/.045),k=Da(0,Ua(1,(C-.42)/.45)),G=Y(S),A=L>0;x.fill(0),x[3]=Y(N),x[1]=G*(1-k),x[2]=G*k,x[A?4:5]=Y(M),x[A?6:7]=Y(D);let O=[...x.keys()].sort((E,ot)=>x[ot]-x[E]).slice(0,4),F=O.reduce((E,ot)=>E+x[ot],0);O.forEach((E,ot)=>{v[_*4+ot]=E,m[_*4+ot]=x[E]/F})}let y=new Re;return y.setAttribute("position",new ke(new Float32Array(l),3)),y.setAttribute("normal",new ke(g,3)),y.setAttribute("skinIndex",new or(v,4)),y.setAttribute("skinWeight",new ke(m,4)),y.setIndex(f),y}var Vy=(i,t)=>[(i-83)/100,(279-t)/100],Hy=3350543;function Jf(i={}){let t=qf,e=new Lt,n=$f(t,i.cell),s={},r=bh.map(([G,A,O])=>{let F=new $r;F.name=G;let E=A?bh.find(ot=>ot[0]===A)[2]:[0,0,0];return F.position.set(O[0]-E[0],O[1]-E[1],O[2]-E[2]),s[G]=F,A&&s[A].add(F),F}),o=(G,A)=>new V(G,A,Zf(t,G,A)),a=G=>`vec3(${G.toArray().map(A=>A.toFixed(4))})`,c=[-1,1].map(G=>o(.47*G,1.56)),l=[];for(let G of[-1,1])for(let[A,O]of[[.541,.024],[.481,.012],[.426,.023]])l.push([o(A*G,1.572),O]);let h=new ys({color:12705686,roughness:.52,clearcoat:.22,clearcoatRoughness:.36});h.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;
float ck(vec3 c){return 1.-smoothstep(.05,.205,length((vB-c)*vec3(.86,1.08,.86)));}
float dt(vec3 c,float r){return 1.-smoothstep(r-.004,r+.004,length(vB-c));}`).replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new re(10474071).toArray().map(A=>A.toFixed(4))}),(1.-smoothstep(.0,.17,length(vB-vec3(0.,2.545,0.))))*.75);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new re(15962789).toArray().map(A=>A.toFixed(4))}),.95*max(${c.map(A=>`ck(${a(A)})`).join()}));
      float w=0.;${l.map(([A,O])=>`w=max(w,dt(${a(A)},${O}));`).join("")}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.95),w);`)};let f=new Zr(n,h),d=new ha(r);f.add(s.root),f.bind(d),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,e.add(f),e.updateMatrixWorld(!0);let u=s.head,g=new V(0,1.24,0),v=G=>(G.position.sub(g),u.add(G),G),m=[];if(i.line){let G=new Fe({color:4927259,side:$e});G.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.0115;")};let A=new Zr(n,G);A.bind(d,f.bindMatrix),A.frustumCulled=!1,e.add(A),m.push(A)}let p=new ys({color:Hy,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),x=new vn,y=new V,_=new V(0,0,1),L=[-1,1].map(G=>{let A=o(.328*G,1.724),O=new Ut(new ni(1,28,20),p);return oo(t,A.x,A.y,A.z,y),O.quaternion.copy(x.setFromUnitVectors(_,y)),O.position.copy(A).addScaledVector(y,-.006),O.scale.set(.051,.098,.026),v(O)}),C=[];for(let G=0;G<=40;G++){let A=G/20,O=A<1?0:1,F=(A-O)*Math.PI,E=(O?6.3:-6.3)-Math.cos(F)*6.3*1,ot=115.2+Math.sin(F)*5,[ht,ut]=Vy(83+E,ot),pt=o(ht,ut);oo(t,pt.x,pt.y,pt.z,y),C.push(pt.addScaledVector(y,.002))}let P=new Ji(C,!1,"centripetal"),N=v(new Ut(new _s(P,90,.0125,10),p));for(let G of[C[0],C.at(-1)]){let A=new Ut(new ni(.0125,12,10),p);A.position.copy(G),N.add(A)}let S=new Fe({color:4927259,side:$e});S.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.009;")};let M=new ys({color:16777215,vertexColors:!0,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:xe}),D=new Lt;D.position.set(0,2.53,0);let Y=new Ut(new _s(new Ji([new V(0,-.02,0),new V(.004,.05,.004),new V(0,.115,0)]),16,.0135,10),new ys({color:8830793,roughness:.5}));Y.castShadow=!0,D.add(Y);let k=[-1,1].map(G=>{let A=new Ut(Gy(),M);if(A.position.set(0,.105,0),G<0&&(A.rotation.y=Math.PI),A.quaternion.premultiply(new vn().setFromAxisAngle(new V(.87*G,.49,0),G*.95)),A.castShadow=!0,D.add(A),i.line){let O=new Ut(A.geometry,S);A.add(O),m.push(O)}return A});return v(D),{g:e,B:s,body:f,eyes:L,mouth:N,sprout:D,leaves:k,skin:h,ink:p,leafM:M,line:m,tris:n.index.count/3}}function Gy(){let e=[],n=[],s=[],r=new re(9949010),o=new re(6925621),a=new re;for(let f of[1,-1])for(let d=0;d<=26;d++)for(let u=0;u<=14;u++){let g=d/26,v=u/14*2-1,m=.08*Math.pow(Math.sin(Math.PI*Math.pow(g,.86)),.8)*(1-.25*g),p=Math.sqrt(Math.max(0,1-v*v)),x=.013*p*Math.min(1,Math.sin(Math.PI*Math.min(.98,g+.02))*2),y=.192*g,_=.108*Math.pow(g,.75)+.035*v*v*Math.sin(Math.PI*g),L=m*v;e.push(y-f*x*.5,_+f*x,L),a.copy(o).lerp(r,Math.min(1,Math.abs(v)*3.2+Math.max(0,g-.72)*4)),n.push(a.r,a.g,a.b)}let c=15,l=27*c;for(let f=0;f<2;f++)for(let d=0;d<26;d++)for(let u=0;u<14;u++){let g=f*l+d*c+u;f?s.push(g,g+c,g+1,g+1,g+c,g+c+1):s.push(g,g+1,g+c,g+1,g+c+1,g+c)}let h=new Re;return h.setAttribute("position",new ke(new Float32Array(e),3)),h.setAttribute("color",new ke(new Float32Array(n),3)),h.setIndex(s),h.computeVertexNormals(),h}var Kf=41,qe=()=>(Kf=Kf*16807%2147483647)/2147483647,ws=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},An=(i,t=!0)=>{let e=new Dn(i);return t&&(e.colorSpace=en),e.wrapS=e.wrapT=ds,e.anisotropy=8,e},mi=(i,t)=>{let e=Float32Array.from({length:i*t},qe),n=s=>s*s*(3-2*s);return(s,r)=>{let o=s*i,a=r*t,c=Math.floor(o),l=Math.floor(a),h=n(o-c),f=n(a-l),d=c%i,u=l%t,g=(d+1)%i,v=(u+1)%t;return(e[u*i+d]*(1-h)+e[u*i+g]*h)*(1-f)+(e[v*i+d]*(1-h)+e[v*i+g]*h)*f}},ao=(i,t,e)=>ws(i,t,n=>{let s=n.createImageData(i,t),r=s.data;for(let o=0,a=0;o<t;o++)for(let c=0;c<i;c++,a+=4){let l=e(c/i,o/t,c,o);r[a]=l[0],r[a+1]=l[1],r[a+2]=l[2],r[a+3]=255}n.putImageData(s,0,0)}),nd=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Sh,jf,Qf,wh=()=>{if(Sh)return Sh;let i=mi(3,5),t=mi(6,60),e=mi(20,128),n=[222,176,122],s=[158,104,58];return Sh=ao(512,256,(r,o)=>{let a=.5+.5*Math.sin(6.28318*(7*o+1.7*i(r,o))),c=.42*Math.pow(a,2.2)+.34*t(r,o)+.3*e(r,o)-.1;return nd(n,s,Math.max(0,Math.min(1,c)))})},Eh=()=>jf??(jf=(()=>{let i=mi(9,9);return An(ao(256,256,(t,e,n,s)=>{let r=n>>2,o=s>>2,a=r+o&1,c=Math.sin(a?(n%4+.5)/4*Math.PI:(s%4+.5)/4*Math.PI),l=210+34*c+8*i(t,e)-4;return[l,l,l]}))})()),td=()=>Qf??(Qf=(()=>{let i=mi(7,7),t=mi(40,40),e=mi(128,128);return An(ao(256,256,(n,s)=>{let r=228+12*i(n,s)+8*t(n,s)+7*e(n,s);return[r,r,r]}))})()),ed,Ah=()=>ed??(ed=(()=>{let i=mi(4,4),t=mi(24,24),e=mi(110,110);return ao(256,256,(n,s)=>nd([240,186,112],[204,134,62],Math.max(0,Math.min(1,.55*i(n,s)+.25*t(n,s)+.3*e(n,s)-.08))))})()),Th={},Ii=(i,t)=>Th[i]??(Th[i]=t()),Ki=(i,t)=>{let e=new xn(i);return e.userData.uv=t,e},Me={wood:()=>Ii("wood",()=>{let i=An(wh());return Ki({map:i,bumpMap:i,bumpScale:.7,roughness:.55},[1.3,.55])}),dark:()=>Ii("dark",()=>{let i=An(wh());return Ki({map:i,bumpMap:i,bumpScale:.7,roughness:.65,color:9662810},[1.3,.55])}),cloth:i=>Ii("cloth"+i,()=>Ki({map:Eh(),bumpMap:Eh(),bumpScale:.8,roughness:.96,color:i},[.42,.42])),plaid:()=>Ii("plaid",()=>Ki({map:An(ws(128,128,(i,t,e)=>{i.fillStyle="#efe5cd",i.fillRect(0,0,t,e),i.fillStyle="#7f9159",i.globalAlpha=.5;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)})),bumpMap:Eh(),bumpScale:.7,roughness:.96},[.3,.3])),wall:()=>Ii("wall",()=>Ki({map:td(),bumpMap:td(),bumpScale:.8,roughness:.95,color:15983302},[1.7,1.7])),floor:()=>Ii("floor",()=>{let i=An(ws(2048,2048,(t,e,n)=>{let r=n/13,o=wh();for(let a=0;a<13;a++){let c=qe()*e,l=560+qe()*240,h=560+qe()*240,f=[[0,l],[l,h],[l+h,e-l-h]].map(([d,u])=>[(d+c)%e,u]);for(let[d,u]of f){let g=qe()*160,v=qe()*120,m=["#7a4b22","#f7dcae","#a4683a","#5e3a1e"][qe()*4|0],p=.06+qe()*.13;for(let x of d+u>e?[d,d-e]:[d])t.save(),t.beginPath(),t.rect(x,a*r,u,r),t.clip(),t.drawImage(o,v,g,390,90,x,a*r,u,r),t.fillStyle=m,t.globalAlpha=p,t.fillRect(x,a*r,u,r),t.restore(),t.strokeStyle="#4d2e16",t.globalAlpha=.75,t.lineWidth=3,t.strokeRect(x,a*r,u,r),t.globalAlpha=1}}}));return Ki({map:i,bumpMap:i,bumpScale:1.1,roughness:.5})}),rug:()=>Ii("rug",()=>{let i=An(ws(1024,1024,(t,e)=>{t.fillStyle="#8d6537",t.fillRect(0,0,e,e),t.lineCap="round";for(let n=6;n<512;n+=12){let s=Math.max(6,Math.round(n*6.283/17)),r=n>424&&n<452;for(let o=0;o<s;o++){let a=o/s*6.283+n*.31,c=qe();t.strokeStyle=r?c<.5?"#f3e6ca":"#e6d5b2":["#cfa066","#c4935a","#d8ad76","#bb8a50"][c*4|0],t.lineWidth=9,t.beginPath(),t.moveTo(512+Math.cos(a)*(n-3),512+Math.sin(a)*(n-3));let l=a+6.283/s*.72;t.lineTo(512+Math.cos(l)*(n+3),512+Math.sin(l)*(n+3)),t.stroke()}}}));return Ki({map:i,bumpMap:i,bumpScale:1.4,roughness:1})}),basket:()=>Ii("basket",()=>{let i=An(ws(256,256,(t,e,n)=>{t.fillStyle="#7a4c20",t.fillRect(0,0,e,n);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=(s&1)*16,a=t.createLinearGradient(0,s*32,0,s*32+32);a.addColorStop(0,"#a8743a"),a.addColorStop(.45,"#dcae70"),a.addColorStop(1,"#96642f"),t.fillStyle=a,t.beginPath(),t.ellipse(r*32+o+(o?0:16),s*32+16,17,13,0,0,7),t.fill()}}));return Ki({map:i,bumpMap:i,bumpScale:2.5,roughness:.85})})};function id(i,[t,e]){i=i.index?i.toNonIndexed():i,i.computeBoundingBox();let n=i.boundingBox,s=[n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z],r=i.attributes.position,o=i.attributes.normal,a=i.attributes.uv,c=qe(),l=qe();if(!a)return i;let h=f=>[r.getX(f),r.getY(f),r.getZ(f)];for(let f=0;f<r.count;f+=3){let d=[0,0,0];for(let p=0;p<3;p++)d[0]+=o.getX(f+p),d[1]+=o.getY(f+p),d[2]+=o.getZ(f+p);let u=d.map(Math.abs),g=u[0]>u[1]&&u[0]>u[2]?0:u[1]>u[2]?1:2,[v,m]=[[2,1],[0,2],[0,1]][g];s[m]>s[v]&&([v,m]=[m,v]);for(let p=0;p<3;p++){let x=h(f+p);a.setXY(f+p,x[v]/t+c,x[m]/e+l)}}return i}function ne(i,t,e=!1,n=.42,s=.22){let r=i+s*2,o=t+s*2,a=ao(64,64,()=>[0,0,0]),c=a.getContext("2d"),l=c.getImageData(0,0,64,64);for(let f=0,d=0;f<64;f++)for(let u=0;u<64;u++,d+=4){let g=Math.abs((u+.5)/64-.5)*r,v=Math.abs((f+.5)/64-.5)*o,m=e?(Math.hypot(g/(i/2),v/(t/2))-1)*Math.min(i,t)/2:Math.hypot(Math.max(0,g-i/2+.06),Math.max(0,v-t/2+.06))-.06,p=Math.max(0,Math.min(1,1-(m+.05)/(s+.05)));l.data[d]=52,l.data[d+1]=30,l.data[d+2]=16,l.data[d+3]=255*n*p*p*(3-2*p)}c.putImageData(l,0,0);let h=new Ut(new Je(r,o),new Fe({map:An(a),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.005,h.renderOrder=2,h}var co=i=>Ii("sky"+ +i,()=>{let t=+i==1,e=i<0,n=!t&&i>0;return An(ws(384,384,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o),c=(l,h,f,d,u)=>{let g=s.createRadialGradient(l,h,0,l,h,f);g.addColorStop(0,`rgba(${d},${u})`),g.addColorStop(.55,`rgba(${d},${u*.55})`),g.addColorStop(1,`rgba(${d},0)`),s.fillStyle=g,s.fillRect(l-f,h-f,f*2,f*2)};if((t?["#141d3b","#2f3c66","#4b4f78"]:n?["#8f8fc0","#f0a98a","#ffd699"]:e?["#a9cfee","#f3dcd0","#ffeec2"]:["#6fb4e6","#a9d6f0","#e6f3f6"]).forEach((l,h)=>a.addColorStop(h/2,l)),s.fillStyle=a,s.fillRect(0,0,r,o),t){for(let l=0;l<46;l++)c(qe()*r,qe()*o*.7,1.5+qe()*2.5,"255,246,220",.5+qe()*.5);c(270,86,70,"255,240,200",.35),s.fillStyle="#fff3cf",s.beginPath(),s.arc(270,86,20,0,7),s.fill()}else if(n){c(268,250,120,"255,236,180",.75),c(268,250,34,"255,250,225",1);for(let[l,h,f]of[[70,110,40],[120,100,52],[176,112,36],[290,70,34],[330,78,42]])c(l,h,f,"255,196,170",.7)}else if(e){c(120,196,150,"255,240,190",.9),c(120,196,40,"255,253,236",1);for(let[l,h,f]of[[236,92,38],[278,82,48],[326,96,36],[60,70,30],[96,62,34]])c(l,h,f,"255,246,240",.8)}else for(let[l,h,f]of[[70,96,46],[112,84,58],[158,100,44],[250,176,40],[292,166,54],[336,180,40]])c(l,h,f,"255,255,255",.85);for(let l=0;l<70;l++)c(qe()*r,o-qe()*qe()*120+6,14+qe()*22,t?"24,38,44":e?["142,168,104","168,186,120","120,150,92"][qe()*3|0]:n?["120,92,72","142,108,74","98,82,74"][qe()*3|0]:["108,140,78","134,164,92","88,122,66"][qe()*3|0],.5)}))});function Rh(i){let t=ws(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,205,130,.55)"),s.addColorStop(.35,"rgba(255,180,95,.2)"),s.addColorStop(1,"rgba(255,170,80,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}),e=new hr(new ms({map:An(t),blending:fs,depthWrite:!1,transparent:!0}));return e.scale.setScalar(i),e}var{sin:si,cos:Rn,PI:ln,round:sd,max:rd}=Math,od=({bed:i,pad:t,desk:e,flowers:n,put:s,box:r,turn:o,tube:a,ball:c,star:l,mat:h,col:f,tex:d,cup1:u,lampOn:g,hang:v,picture:m})=>{let p=z=>Me.cloth(z),x="#f2a3ae",y="#fff3dd",_="#a5d6cb",L="#834e34",C=()=>h("bis",()=>{let z=An(Ah());return{map:z,bumpMap:z,bumpScale:1.2,roughness:.82,userData:{uv:[1.1,1.1]}}}),P=()=>f(L,.36),N=()=>f("#653b28",.6),S=()=>f(x,.7),M=()=>f(y,.55),D=()=>f(_,.5),Y=()=>f("#a8662f",.95),k=(z,$,Z,H,W=.17,T=[],Q=.022)=>{let q=new pi,ft=z/2-Q,yt=$/2-Q,It=rd(2,sd(z/W)),X=rd(2,sd($/W)),w=W*.16,b=0,U=(wt,xt,Et,Ct,bt)=>{let Ot=(Et-wt)/bt,Vt=(Ct-xt)/bt,Jt=Math.hypot(Ot,Vt),Ht=Vt/Jt*w*2,se=-Ot/Jt*w*2;for(let te=0;te<bt;te++){let le=wt+Ot*te,tt=xt+Vt*te;b++||q.moveTo(le,tt),q.quadraticCurveTo(le+Ot/2+Ht,tt+Vt/2+se,le+Ot,tt+Vt)}},lt=ft-w,rt=yt-w;U(-lt,-rt,lt,-rt,It),U(lt,-rt,lt,rt,X),U(lt,rt,-lt,rt,It),U(-lt,rt,-lt,-rt,X);for(let[wt,xt,Et,Ct]of T){let bt=new ur;bt.moveTo(wt,xt),bt.lineTo(wt,Ct),bt.lineTo(Et,Ct),bt.lineTo(Et,xt),bt.closePath(),q.holes.push(bt)}let et=new Ci(q,{depth:Z-Q*2,bevelEnabled:!0,bevelSize:Q,bevelThickness:Q,bevelSegments:3,curveSegments:6});return et.translate(0,0,-(Z-Q*2)/2),new Ut(et,H)},G=(z,$,Z,H=22,W=.02)=>{let T=new pi,Q=H*8;for(let ft=0;ft<=Q;ft++){let yt=ft/Q*2*ln,It=(z-W)*(1-.035*(1-Math.abs(Rn(yt*H/2))));ft?T.lineTo(Rn(yt)*It,si(yt)*It):T.moveTo(Rn(yt)*It,si(yt)*It)}let q=new Ci(T,{depth:$-W*2,bevelEnabled:!0,bevelSize:W,bevelThickness:W,bevelSegments:3});return q.translate(0,0,W),q.rotateX(-ln/2),new Ut(q,Z)},A=(z,$,Z,H=.013)=>{for(let W of $){let T=c(H,Y(),8);T.scale.set(...Z),s(z,T,...W,{ns:1})}},O=(z,$,Z=M(),H=7,W=.13)=>{let T=o([[0,0],[z*.82,0,z*.1],[z,$*.13,z*.2],[z*.86,$*.36,z*.2],[z*.58,$*.6,z*.1],[z*.24,$*.86,z*.1],[z*.05,$,z*.02],[0,$]],Z,56),Q=T.geometry.attributes.position;for(let q=0;q<Q.count;q++){let ft=Q.getX(q),yt=Q.getY(q),It=Q.getZ(q),X=yt/$,w=1+W*Math.min(1,X*6)*Rn(H*(Math.atan2(It,ft)+X*2.1));Q.setXYZ(q,ft*w,yt,It*w)}return T.geometry.computeVertexNormals(),T},F=(z,$,Z=22,H=.045)=>{let W=o(z,$,Z*4),T=W.geometry.attributes.position;for(let Q=0;Q<T.count;Q++){let q=T.getX(Q),ft=T.getZ(Q),yt=1+H*Rn(Z*Math.atan2(ft,q));T.setX(Q,q*yt),T.setZ(Q,ft*yt)}return W.geometry.computeVertexNormals(),W},E=(z,$,Z,H,W)=>h("st"+z,()=>({roughness:.35,map:d(128,128,(T,Q,q)=>{T.fillStyle=$,T.fillRect(0,0,Q,q),T.fillStyle=Z;for(let ft of[-Q,0,Q])T.beginPath(),T.moveTo(ft,0),T.lineTo(ft+Q/2,0),T.lineTo(ft+Q*1.5,q),T.lineTo(ft+Q,q),T.fill()},H,W)})),ot=(z,$,Z,H,W)=>h("sw"+z,()=>({roughness:.32,map:d(256,256,(T,Q)=>{T.fillStyle=$,T.fillRect(0,0,Q,Q),T.fillStyle=Z;for(let q=0;q<H;q++){T.beginPath();for(let ft of[0,1])for(let yt=0;yt<=60;yt++){let It=(ft?60-yt:yt)/60,X=(q+ft*.5)/H*2*ln+It*W*2*ln;T.lineTo(128+Rn(X)*It*132,128+si(X)*It*132)}T.fill()}})})),ht=z=>{let $=z.geometry.attributes.uv,Z=z.geometry.attributes.position;z.geometry.computeBoundingBox();let H=z.geometry.boundingBox,W=H.max.x-H.min.x,T=H.max.z-H.min.z;for(let Q=0;Q<$.count;Q++)$.setXY(Q,(Z.getX(Q)-H.min.x)/W,(Z.getZ(Q)-H.min.z)/T);return z},ut=(z,$,Z,H,W,T,Q=0)=>{let q=new Lt;q.position.set($,Z,H),q.rotation.y=Q,q.scale.setScalar(W);for(let yt of[-1,1]){let It=c(1,T,14);It.scale.set(.52,.34,.17),s(q,It,yt*.5,.06,0,{r:[0,0,yt*.35]});let X=r(.17,.62,.08,.04,T);s(q,X,yt*.24,-.42,0,{r:[0,0,yt*.36]})}let ft=c(.2,T,12);s(q,ft,0,0,.06),z.add(q)},pt=(z,$,Z,H,W,T,Q,q=M())=>{let ft=f(Q,.7);s(z,o([[0,0],[W*.8,0,W*.2],[W,T*.2,W*.12],[W*.96,T*.36],[0,T*.36]],ft,36),$,Z,H),s(z,o([[0,T*.34],[W*.93,T*.34,W*.03],[W*.93,T*.6,W*.03],[0,T*.6]],q,36),$,Z,H),s(z,o([[0,T*.58],[W*.96,T*.58],[W,T*.74,W*.12],[W*.8,T,W*.3],[0,T]],ft,36),$,Z,H)},At=(z,$,Z,H,W,T)=>{s(z,F([[0,0],[W*.62,0,W*.05],[W*.86,W*.95],[0,W*.95]],f(T,.7),16,.06),$,Z,H),s(z,O(W*.98,W*1.25),$,Z+W*.88,H),[["#e8697f",.5,.9],[_,.45,3],["#f4c65a",.75,5]].forEach(([Q,q,ft])=>s(z,c(W*.07,f(Q,.4),8),$+Rn(ft)*W*(1.02-q),Z+W*(.95+q),H+si(ft)*W*(1.02-q),{ns:1}))},st=()=>h("glass",()=>({color:16777215,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1,side:xe})),vt=(z,$,Z,H,W)=>{[[-.05,.045,.02,"#f4a7b4"],[.05,.045,.03,"#f8d774"],[0,.045,-.05,_],[0,.115,.045,"#f8d774"],[-.055,.115,-.02,_],[.055,.12,-.02,"#f4a7b4"],[0,.05,.075,"#fbeedd"]].forEach(([Q,q,ft,yt],It)=>{let X=l(.047,.022,f(yt,.45));s(z,X,$+Q*W,Z+q*W,H+ft*W,{r:[It*.7,It*1.1,It*.5],ns:1}),X.scale.setScalar(W)});let T=o([[.085,0,.02],[.125,.05,.05],[.125,.15,.05],[.088,.195,.01],[.095,.21]].map(Q=>Q.map(q=>q*W)),st(),32);s(z,T,$,Z,H,{ns:1}),T.receiveShadow=!1,T.renderOrder=3,s(z,o([[0,.2],[.102,.2,.006],[.102,.222,.01],[.05,.245,.01],[0,.247]].map(Q=>Q.map(q=>q*W)),f("#dfe7e6",.25),28),$,Z,H),s(z,c(.026*W,f("#dfe7e6",.25),12),$,Z+.265*W,H)},_t=(z,$,Z,H,W)=>{let T=c(1,f("#d9363c",.3),14);T.scale.set(W*.82,W*1.05,W*.82),s(z,T,$,Z,H)},gt=(z,$,Z,H,W,T,Q,q)=>{s(z,r($,Z,H,.014,P()),W,T,Q);let ft=Z>$,yt=(ft?Z:$)/q;for(let It=0;It<q;It++){let X=-(ft?Z:$)/2+yt*(It+.5);s(z,r((ft?$:yt)-.026,(ft?yt:Z)-.026,.03,.014,P()),W+(ft?0:X),T+(ft?X:0),Q+H/2)}},Nt={sofa(){let z=new Lt;z.add(ne(2.3,.95,!1,.6));for(let H of[-.85,.85])for(let W of[-.3,.3])s(z,r(.15,.13,.15,.03,P()),H,.065,W);s(z,r(2.1,.12,.88,.045,C()),0,.17,0);let $=k(2,.9,.24,C(),.19);s(z,$,0,.68,-.3,{r:[-.1,0,0]});let Z=new Lt;Z.position.set(0,.68,-.3),Z.rotation.x=-.1;for(let H of[.2,.32])for(let W=-3;W<=3;W++)A(Z,[[W*.24+(H>.3?0:.12)*(W<3?1:0),H,.118]],[1,1,.35],.016);z.add(Z);for(let H of[-1,1]){let W=o([[0,-.45],[.2,-.45,.03],[.2,.45,.03],[0,.45]],S(),40);W.scale.set(1,1,1.24),s(z,W,H*1,.475,.02,{r:[ln/2,0,0]});for(let T of[-1,1]){let Q=o([[0,0],[.178,0],[.17,.012],[0,.016]],ot("roll",x,y,1,2.1),40);ht(Q),Q.scale.set(1,1,1.24),s(z,Q,H*1,.475,.02+T*.449,{r:[T*ln/2,0,0],ns:1})}}for(let H of[-.4,.4])s(z,r(.79,.2,.68,.085,S()),H,.37,.1);s(z,r(1.56,.05,.6,.02,M()),0,.265,.12);for(let H of[-1,1]){let W=O(.235,.33);W.scale.z=.72,s(z,W,H*.56,.455,-0,{r:[-.1,H*.4,0]})}return z},table(){let z=new Lt;z.add(ne(.68,.68,!0,.55));let $=o([[0,0],[.32,0,.03],[.34,.045,.03],[.29,.1,.05],[0,.115]],h("mintw",()=>({roughness:.4,map:d(256,256,(Z,H)=>{for(let W=0;W<12;W++)Z.fillStyle=W&1?y:_,Z.beginPath(),Z.moveTo(128,128),Z.arc(128,128,190,W/12*2*ln,(W+1)/12*2*ln),Z.fill()})})),56);return ht($),s(z,$,0,0,0),s(z,o([[0,.1],[.088,.1],[.088,.54],[0,.54]],E("cane",y,"#ee8d9b",2,1.6),36),0,0,0),s(z,G(.57,.075,C(),26),0,.535,0),A(z,[[0,0],...Array.from({length:6},(Z,H)=>[Rn(H*ln/3)*.21,si(H*ln/3)*.21]),...Array.from({length:10},(Z,H)=>[Rn(H*ln/5+.3)*.41,si(H*ln/5+.3)*.41])].map(([Z,H])=>[Z,.609,H]),[1,.35,1],.014),z},snack(){let z=new Lt;s(z,o([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],D()),0,0,0);let $=new Lt;$.userData.live=!0,Nt.mug($),$.position.set(-.1,.018,.02),z.add($),z.userData.cup=$,s(z,F([[0,0],[.074,0,.01],[.104,.062,.006],[.094,.066],[0,.055]],C(),20,.05),.115,.018,0),s(z,o([[0,0],[.088,0,.01],[.06,.03,.02],[0,.035]],M(),28),.115,.072,0);for(let Z=0;Z<5;Z++){let H=Z/5*2*ln+.3;_t(z,.115+Rn(H)*.052,.115,si(H)*.052,.036)}return s(z,O(.036,.06,M(),6),.115,.125,0),z},mug(z,$=0){s(z,o([[0,0],[.058,0,.015],[.08,.03,.03],[.08,.125,.008],[.069,.125,.008],[.064,.1],[0,.1]],D(),32),0,$,0),s(z,new Ut(new Ge(.037,.012,8,20),D()),.085,$+.065,0);let Z=o([[0,.103],[.066,.103]],f("#5b3216",.3),24);Z.material.side=xe,s(z,Z,0,$,0,{ns:1});for(let[W,T,Q]of[[-.02,.01,.4],[.024,-.012,1.2],[.012,.032,2]])s(z,r(.03,.022,.03,.009,f("#fffaf0",.8)),W,$+.108,T,{r:[0,Q,0],ns:1});let H=new pi;H.moveTo(0,-.022),H.bezierCurveTo(-.045,.008,-.022,.036,0,.014),H.bezierCurveTo(.022,.036,.045,.008,0,-.022),s(z,new Ut(new Ci(H,{depth:.004,bevelEnabled:!1}),M()),0,$+.068,.0785,{ns:1})},shelf(){let z=new Lt,$=.98,Z=1.95,H=.4;z.add(ne(1,.42,!1,.6)),s(z,r($,Z,.05,.02,N()),0,Z/2+.08,-H/2+.03);for(let W of[-1,1])gt(z,.09,Z,H-.02,W*($/2-.045),Z/2+.08,-.01,6);for(let W of[.13,.76,1.38,Z+.04])gt(z,$-.18,.085,H-.02,0,W,-.01,3);for(let W of[-.36,.36])s(z,r(.13,.1,.22,.03,P()),W,.05,.03);return vt(z,-.19,1.425,.02,1.35),vt(z,.19,1.425,.02,1.35),[[-.27,[x,x,x]],[0,["#f8e3ae","#f8e3ae"]],[.27,[_,_,_]]].forEach(([W,T])=>T.forEach((Q,q)=>pt(z,W+(q&1?.008:-.006),.805+q*.108,.02,.115,.105,Q))),At(z,-.2,.175,.02,.155,x),At(z,.2,.175,.02,.155,_),z},window(z){let $=new Lt,Z=1.45,H=1.5,W=m(z,1)||null,T=new Ut(new Je(Z-.1,H-.1),new Fe({map:W||co(!1),toneMapped:!1}));T.position.set(0,H/2,.012),$.add(T),Nt.view($,T,W),s($,k(Z+.1,H+.1,.13,C(),.15,[[-.595,-.61,-.035,-.035],[.035,-.61,.595,-.035],[-.595,.035,-.035,.61],[.035,.035,.595,.61]]),0,H/2,.055);for(let Q=0;Q<9;Q++){let q=-.62+Q*.155;A($,[[q,.075,.122],[q,H-.075,.122]],[1,1,.4],.012),Q&&Q<8&&A($,[[-.66,H/2+q,.122],[.66,H/2+q,.122]],[1,1,.4],.012)}return s($,r(Z+.22,.045,.26,.018,C()),0,-.075,.1),s($,r(Z+.19,.035,.24,.014,S()),0,-.04,.1),s($,r(Z+.22,.045,.26,.018,C()),0,-.005,.1),$},view(z,$,Z){z.userData.real=!0,z.userData.night=H=>{Z?$.material.color.set(H===1?4872844:H>0?16763296:H<0?16772829:16777215):$.material.map=co(H)}},frame(z){let $=new Lt,Z=ne(.8,1,!1,.3,.09);Z.rotation.set(0,0,0),Z.position.set(.02,-.04,.004),$.add(Z);let H=new Ut(new Je(.62,.82),new xn({roughness:.9,map:m(z)}));H.position.z=.03,H.receiveShadow=!0,$.add(H);for(let W of[-1,1])gt($,.115,1,.06,W*.3425,0,.035,4);for(let W of[-1,1])gt($,.57,.115,.06,0,W*.4425,.035,3);return $},lamp(){let z=new Lt,$=f("#e9b04c",.35);z.add(ne(.4,.4,!0,.55,.14)),s(z,G(.215,.05,C(),14),0,0,0),A(z,[0,1,2,3,4,5].map(W=>[Rn(W*1.047)*.13,.049,si(W*1.047)*.13]),[1,.35,1],.011),s(z,o([[0,.05],[.05,.05,.01],[.05,.1,.01],[.03,.12],[0,.12]],$,24),0,0,0),s(z,o([[0,.1],[.027,.1],[.027,1.42],[0,1.42]],P(),20),0,0,0);let Z=F([[.275,1.37],[.255,1.41,.01],[.165,1.74,.02],[.15,1.74],[.24,1.41],[.262,1.37],[.275,1.37]],f("#f7a9b4",.8).clone(),18,.05);s(z,Z,0,0,0),Z.userData.live=!0,Z.material.side=xe;let H=new Ut(new Ge(.272,.016,8,48),C());return s(z,H,0,1.375,0,{r:[ln/2,0,0],ns:1}),s(z,O(.185,.19,M(),6,.1),0,1.715,0,{ns:1}),s(z,c(.05,f("#d9363c",.25),18),0,1.925,0,{ns:1}),s(z,a([[0,1.965,0],[.012,2.02,0],[.05,2.06,0]],.0065,N(),8),0,0,0,{ns:1}),s(z,a([[.16,1.4,.12],[.16,1.24,.12]],.005,$,2),0,0,0,{ns:1}),s(z,c(.02,$,12),.16,1.225,.12,{ns:1}),g(z,Z,1),z},plant(){let z=new Lt;z.add(ne(.44,.44,!0,.6)),s(z,F([[0,0],[.155,0,.02],[.225,.36],[.2,.36],[0,.34]],S(),20,.05),0,0,0);for(let $=0;$<13;$++){let Z=$/13*2*ln,H=c(.052,M(),12);H.scale.y=.85,s(z,H,Rn(Z)*.195,.375,si(Z)*.195)}s(z,o([[0,.36],[.17,.36],[.1,.385],[0,.39]],N(),28),0,0,0),ut(z,0,.25,.235,.105,D());for(let[$,Z,H,W,T,Q,q]of[[0,1.24,0,.215,x,y,"p"],[-.21,.92,.05,.145,_,y,"m"],[.21,.92,.05,.145,"#f3b25e",y,"o"]]){s(z,a([[$*.15,.36,H*.4],[$*.5,.36+(Z-.36)*.5,H],[$,Z,H]],.013,P(),12));let ft=o([[0,-.032],[W*.8,-.03,.02],[W,0,.03],[W*.8,.03,.02],[0,.032]],ot(q,T,Q,q==="p"?5:4,.55),44);ht(ft),s(z,ft,$,Z,H,{r:[ln/2,0,0]})}for(let $ of[-1,1]){let Z=c(1,D(),18);Z.scale.set(.155,.022,.072),s(z,Z,$*.165,.53,.07,{r:[.35,0,$*.55]})}return z},rug(){let z=new Lt,$=d(1024,1024,(T,Q)=>{T.fillStyle="#fff4e6",T.fillRect(0,0,Q,Q);let q=512;T.strokeStyle="#efa5ae",T.lineWidth=7,T.setLineDash([26,16]),T.beginPath(),T.arc(q,q,462,0,7),T.stroke(),T.setLineDash([]),T.save(),T.beginPath(),T.arc(q,q,428,0,7),T.clip(),T.fillStyle="#efb96f",T.fillRect(0,0,Q,Q);for(let ft=0;ft<14;ft++)for(let yt=0;yt<14;yt++){let It=ft*76-20,X=yt*76-20,w=T.createLinearGradient(It,X,It+64,X+64);w.addColorStop(0,"#c98645"),w.addColorStop(.35,"#dda058"),w.addColorStop(1,"#e8b06a"),T.fillStyle=w,T.beginPath(),T.roundRect(It+8,X+8,60,60,10),T.fill()}T.restore(),T.strokeStyle="#c88543",T.lineWidth=10,T.beginPath(),T.arc(q,q,428,0,7),T.stroke()}),Z=h("waffle",()=>({map:$,bumpMap:$,bumpScale:2.2,roughness:.9})),H=o([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],Z,176);ht(H);let W=H.geometry.attributes.position;for(let T=0;T<W.count;T++){let Q=W.getX(T),q=W.getZ(T);if(Math.hypot(Q,q)>.5){let yt=1-.022*(1-Math.abs(Rn(Math.atan2(q,Q)*22)));W.setX(T,Q*yt),W.setZ(T,q*yt)}}return H.geometry.computeVertexNormals(),s(z,H,0,0,0,{ns:1}),H.scale.set(1.5,1,1.05),z.add(ne(3,2.1,!0,.4,.1)),z},trophy(){let z=new Lt,$=ne(1.5,.16,!1,.34,.12);$.rotation.set(0,0,0),$.position.set(0,-.05,.004),z.add($),s(z,r(1.55,.034,.3,.012,C()),0,.026,.15),s(z,r(1.52,.03,.285,.012,S()),0,-.004,.15),s(z,r(1.55,.034,.3,.012,C()),0,-.034,.15);for(let Z of[-.55,.55])s(z,r(.06,.14,.18,.02,P()),Z,-.11,.1);return u(z,-.48,1.12),u(z,-.02,.82),vt(z,.48,.042,.16,1.25),z},mobile(){let z=E("bar",y,L,7,1),$=[[x,0],[y,1],[_,2]];return v(z,(Z,H,W)=>{let T=$[W][0],Q=f(T,.6);s(Z,r(.052,H-.14,.01,.004,Q),0,-(H-.14)/2,0),ut(Z,0,-H+.17,.028,.075,Q),s(Z,l(.155,.046,C()),0,-H,0),s(Z,l(.128,.052,Q),0,-H,.004);for(let q=0;q<5;q++){let ft=q/5*2*ln;s(Z,c(.0095,f("#fffaf0",.5),8),si(ft)*.082,-H+Rn(ft)*.082,.044,{ns:1})}})},cushion(z){pt(z,-.24,.024,-.04,.31,.205,x),ut(z,-.03999999999999998,.115,.19499999999999998,.085,D(),.7)},nook:["#f7d3d2","#fff4e6"],stool:[15901614,10868427],wall:()=>h("wallsw",()=>({roughness:.93,map:d(512,1024,(z,$,Z)=>{let H=Z*.7;z.fillStyle="#fdeeeb",z.fillRect(0,0,$,Z),z.fillStyle="#fbe6e3",z.fillRect(0,0,$/2,Z),z.fillStyle="#f1cdc7",z.fillRect(0,H,$,Z-H),z.strokeStyle="#e2b2aa",z.lineWidth=5;for(let T of[0,1])z.beginPath(),z.roundRect(T*256+26,H+72,204,Z-H-150,10),z.stroke();let W=(T,Q)=>{z.fillStyle=Q,z.beginPath(),z.moveTo(0,H-20+T),z.lineTo($,H-20+T),z.lineTo($,H+14+T);for(let q=7;q>=0;q--)z.arc(q*64+32,H+14+T,32,0,ln);z.fill()};W(7,"rgba(150,80,70,.22)"),W(0,"#fff9ef")})})),floor:()=>h("floorsw",()=>{let z=Ah(),$=d(1024,1024,(Z,H,W)=>{let Q=H/8;for(let q=0;q<8;q++)for(let ft=0;ft<8;ft++){let yt=(q*37+ft*61)%7/7;Z.drawImage(z,q*53%116,ft*71%116,140,140,q*Q,ft*Q,Q,Q),Z.fillStyle="#fff0cc",Z.globalAlpha=.3+yt*.16,Z.fillRect(q*Q,ft*Q,Q,Q),Z.globalAlpha=1,Z.strokeStyle="#c08345",Z.lineWidth=5,Z.strokeRect(q*Q,ft*Q,Q,Q),Z.strokeStyle="rgba(255,236,190,.55)",Z.lineWidth=2,Z.strokeRect(q*Q+5,ft*Q+5,Q-10,Q-10),Z.fillStyle="#b06f36";for(let It of[.3,.7])for(let X of[.3,.7])Z.beginPath(),Z.arc((q+It)*Q,(ft+X)*Q,4.5,0,7),Z.fill()}});return{map:$,bumpMap:$,bumpScale:1,roughness:.72}}),skirt:P,stoolLeg:M,desk:()=>e({id:"sw",wood:C(),leg:E("cane",y,"#ee8d9b",2,1.6),body:f("#fbdfe2",.45),mic:D(),gold:S(),knob:f("#d9363c",.3),keys:["#f2b9c1","#fff3dd","#fffaf4"],mug:z=>Nt.mug(z),screen(z,$,Z){let H=z.createLinearGradient(0,0,0,Z);H.addColorStop(0,"#fbd3dc"),H.addColorStop(1,"#fff3dd"),z.fillStyle=H,z.fillRect(0,0,$,Z);let W=(T,Q,q,ft,yt)=>{z.fillStyle=T,z.beginPath(),z.ellipse(Q,q,ft,yt,0,0,7),z.fill()};W("#a5d6cb",110,250,190,84),W("#f2a3ae",310,256,170,74);for(let[T,Q,q]of[[250,62,1],[322,40,.7]])W("#fff",T,Q,28*q,18*q),W("#fff",T+24*q,Q+5*q,20*q,13*q),W("#fff",T-24*q,Q+6*q,18*q,12*q);z.fillStyle="rgba(255,255,255,.9)",z.beginPath(),z.roundRect(22,24,112,120,12),z.fill(),["#f2a3ae","#7cc3b4","#f4c65a","#f2a3ae"].forEach((T,Q)=>{z.fillStyle=T,z.beginPath(),z.roundRect(36,42+Q*25,[84,60,74,48][Q],9,4),z.fill()})}}),bed(){let z=p(16775922);return i({frame:P(),leg:S(),quilt:p(16035515),fold:p(16774112),linen:z,pillow:z,puff:.02,head($){s($,k(1.24,.74,.1,C(),.155),0,.7,-.93),A($,[-.42,-.21,0,.21,.42].flatMap(Z=>[[Z,.92,-.876],[Z,.72,-.876]]),[1,1,.35],.016);for(let Z=0;Z<7;Z++)s($,O(.095,.125),-.51+Z*.17,1.045,-.93);for(let Z of[1,3,5])_t($,-.51+Z*.17,1.185,-.93,.045)},foot($){s($,k(1.22,.3,.08,C(),.152),0,.42,.94)},extra($){pt($,.2,.56,-.44,.17,.12,_);let Z=t(.34,.28,.14,p(16774112));s($,Z,-.22,.61,-.44,{r:[-1.05,0,-.15]})}})},chair(){let z=new Lt,$=M();z.add(ne(.44,.44,!0,.5,.16));for(let W of[-1,1])for(let T of[-1,1])s(z,a([[W*.2,0,T*.2],[W*.15,.36,T*.15]],.023,$,4));pt(z,0,.335,0,.238,.177,x);for(let W of[-.1,.1])s(z,a([[W,.42,.19],[W*1.1,.66,.245]],.018,$,4));let Z=new pi;Z.moveTo(0,-.15),Z.bezierCurveTo(-.1,-.07,-.215,0,-.215,.095),Z.bezierCurveTo(-.215,.2,-.06,.215,0,.115),Z.bezierCurveTo(.06,.215,.215,.2,.215,.095),Z.bezierCurveTo(.215,0,.1,-.07,0,-.15);let H=new Ci(Z,{depth:.03,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:4,curveSegments:16});return H.translate(0,0,-.015),s(z,new Ut(H,S()),0,.735,.255,{r:[.16,0,0]}),z},chest(){let z=new Lt,$=1.42,Z=.5,H=.42;z.add(ne($,H,!1,.6));for(let Q of[-1,1])for(let q of[-1,1])s(z,o([[0,0],[.036,0,.01],[.05,.13],[0,.13]],S(),16),Q*($/2-.1),0,q*(H/2-.08));s(z,r($,Z,H,.05,N()),0,.12+Z/2,0),s(z,r($+.05,.075,H+.05,.035,M()),0,.12+Z+.002,0);for(let Q=0;Q<9;Q++){let q=[.05,.085,.06,.1,.055,.08,.11,.06,.09][Q],ft=c(1,M(),14);ft.scale.set(.07,q,.028),s(z,ft,-.62+Q*.155,.12+Z-.03,H/2+.012)}for(let Q of[-1,1])for(let q of[0,1]){let ft=Q*($/4-.005),yt=.12+Z*(.24+q*.42);for(let It of[-1,0,1])s(z,r(.198,.165,.03,.016,P()),ft+It*.206,yt,H/2+.004);s(z,c(.03,f("#d9363c",.3),14),ft,yt,H/2+.04)}let W=.12+Z+.04;vt(z,-.46,W,.02,1.15),At(z,-.18,W,.05,.075,_);let T=new Lt;return T.position.set(.42,W,.02),T.rotation.y=.35,s(T,r(.26,.15,.22,.016,S()),0,.075,0),s(T,r(.045,.156,.226,.008,M()),0,.077,0),s(T,r(.266,.156,.045,.008,M()),0,.077,0),ut(T,0,.185,0,.075,M()),z.add(T),z},flowers:()=>n({wood:C(),soil:N(),bloom(z){[[-.33,.02,.36,x,0],[-.22,-.06,.47,"#f8d774",.5],[-.12,.05,.31,_,.2],[0,-.04,.44,x,.9],[.11,.05,.33,"#f8d774",.4],[.22,-.05,.48,_,.7],[.33,.03,.35,x,.1]].forEach(([$,Z,H,W,T],Q)=>{let q=H*.74,ft=new Lt;ft.position.set($,.19,Z),ft.rotation.set(.05*Rn(Q*2),T*.5-.2,.06*si(Q*3)),s(ft,a([[0,0,0],[0,q*.5,0],[0,q,0]],.009,f("#fffaf0",.4),3));let yt=o([[0,-.018],[.082,-.018,.016],[.082,.018,.016],[0,.018]],ot("lol"+W.slice(1),W,y,1,2.4),34);ht(yt),s(ft,yt,0,q+.05,0,{r:[ln/2,0,0]}),z.add(ft)});for(let[$,Z]of[[-.27,.08],[.05,.09],[.28,.09],[-.05,-.09]])s(z,O(.05,.062),$,.2,Z)}}),yarn(){let z=new Lt,$=[[-.075,.075,.05,x],[.085,.075,.03,"#f8d774"],[0,.075,-.09,_],[-.02,.075,.11,y],[-.09,.175,-.03,"#f8d774"],[.05,.18,.08,x],[.07,.185,-.06,y],[-.04,.19,.075,_],[0,.275,0,x],[.09,.28,.03,_],[-.085,.275,.03,y]];return z.add(ne(.42,.42,!0,.55,.14)),$.forEach(([Z,H,W,T],Q)=>{let q=c(.056,ot("cd"+T.slice(1),T,"#fffaf0",5,.35),20);s(z,q,Z,H,W,{r:[Q,Q*.7,Q*1.3]})}),s(z,o([[0,.004],[.165,.004,.03],[.195,.06,.04],[.195,.28,.05],[.145,.345,.03],[.145,.37]],st(),44),0,0,0,{ns:1}),s(z,o([[0,.36],[.165,.36,.012],[.165,.41,.02],[0,.42]],S(),40),0,0,0),s(z,c(.034,M(),16),0,.445,0),ut(z,0,.335,.155,.085,D()),z}};return Nt};var{sin:Na,cos:Oa,PI:ri}=Math,ad=({bed:i,desk:t,flowers:e,sprig:n,flower:s,put:r,box:o,turn:a,tube:c,ball:l,star:h,pad:f,mat:d,col:u,tex:g,cup1:v,lampOn:m,hang:p,plant:x,leafTex:y,window:_,frame:L})=>{let C=()=>u("#3a3a44",.46),P=()=>u("#2b2b33",.6),N=()=>u("#d8dbe2",.6),S=()=>d("steel",()=>({color:14014946,roughness:.3,metalness:.45,emissive:3949136,emissiveIntensity:.25})),M=()=>d("skin",()=>({color:4408142,roughness:.4,bumpScale:.5,bumpMap:g(256,256,(A,O,F)=>{A.fillStyle="#808080",A.fillRect(0,0,O,F);let E=9,ot=()=>(E=E*16807%2147483647)/2147483647;for(let ht=0;ht<900;ht++){A.strokeStyle=ot()<.5?"#6a6a6a":"#989898",A.lineWidth=1.2,A.beginPath();let ut=ot()*O,pt=ot()*F,At=ot()*7;A.moveTo(ut,pt),A.quadraticCurveTo(ut+Oa(At)*8,pt+Na(At)*8,ut+Oa(At+.8)*16,pt+Na(At+.8)*16),A.stroke()}}),userData:{uv:[.5,.5]}})),D=A=>{let O=A.geometry.attributes.position,F=A.geometry.attributes.uv;A.geometry.computeBoundingBox();let E=A.geometry.boundingBox;for(let ot=0;ot<F.count;ot++)F.setXY(ot,(O.getX(ot)-E.min.x)/(E.max.x-E.min.x),(O.getY(ot)-E.min.y)/(E.max.y-E.min.y));return A},Y=(A,O,F,E,ot,ht,ut)=>{let pt=new pi;pt.moveTo(0,0),pt.absarc(0,0,ot,-.42,.42,!1),pt.closePath();let At=new Ci(pt,{depth:ht-.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2});At.rotateX(-ri/2),r(A,new Ut(At,u(ut,.75)),O,F+.004,E,{r:[0,-.5,0]})},k=(A,O,F,E,ot,ht,ut)=>r(A,a([[0,-ht/2],[ot,-ht/2,ht*.3],[ot,ht/2,ht*.3],[0,ht/2]],ut,40),O,F,E,{r:[ri/2,0,0]}),G={sofa(){let A=new Lt,O=M();A.add(ne(2.3,.95,!1,.6));for(let F of[-.86,.86])for(let E of[-.3,.3])r(A,a([[0,0],[.045,0,.01],[.045,.13],[0,.13]],S(),20),F,0,E);r(A,o(2.08,.13,.88,.05,O),0,.18,0),r(A,o(2,.84,.28,.13,O),0,.65,-.31,{r:[-.1,0,0]});for(let F of[-1.02,1.02])r(A,o(.32,.5,.9,.12,O),F,.43,.02);for(let F of[-.43,.43])r(A,o(.84,.2,.68,.075,O),F,.37,.1),r(A,o(.8,.4,.15,.07,O),F,.68,-.13,{r:[-.18,0,0]});for(let F of[-1,1])r(A,f(.4,.36,.17,F<0?Me.cloth(13225172):Me.cloth(3819120)),F*.72,.67,.07,{r:[-.24,-F*.25,-F*.12]});return A},table(){let A=new Lt;return A.add(ne(.72,.72,!0,.55)),r(A,a([[0,0],[.35,0,.01],[.35,.025,.01],[.12,.055,.05],[.052,.09,.03],[.052,.535],[0,.535]],S(),44),0,0,0),r(A,a([[0,.53],[.555,.53,.02],[.57,.57,.02],[.555,.61,.015],[0,.61]],C(),60),0,0,0),A},snack(){let A=new Lt;r(A,a([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],u("#4b4b56",.4)),0,0,0);let O=new Lt;return O.userData.live=!0,G.mug(O),O.position.set(-.1,.018,.03),A.add(O),A.userData.cup=O,Y(A,.01,.016,-.01,.22,.022,"#c08a4c"),Y(A,.01,.038,-.01,.215,.085,"#fbeed2"),Y(A,.01,.122,-.01,.217,.014,"#d9984a"),A},mug(A,O=0){let F=u("#33333c",.35);r(A,a([[0,0],[.066,0,.012],[.07,.135,.006],[.06,.135,.006],[.058,.11],[0,.11]],F,32),0,O,0),r(A,new Ut(new Ge(.038,.011,8,22),F),.078,O+.068,0);let E=a([[0,.113],[.06,.113]],u("#5b3216",.3),24);E.material.side=xe,r(A,E,0,O,0,{ns:1})},shelf(){let A=new Lt,O=.98,F=1.95,E=.4,ot=C();A.add(ne(1,.42,!1,.6)),r(A,o(O-.04,F-.04,.03,.01,P()),0,F/2+.08,-E/2+.02);for(let At of[-1,1])for(let st of[-1,1])r(A,o(.07,F,.07,.016,ot),At*(O/2-.035),F/2+.08,st*(E/2-.035));for(let At of[.12,.76,1.38,F+.05])r(A,o(O,.065,E,.02,ot),0,At,0);for(let At of[-.4,.4])r(A,o(.11,.09,.2,.02,P()),At,.045,.05);let ht=-.38;for(let[At,st,vt]of[[.055,.42,"#3a4670"],[.05,.44,"#e9e2d2"],[.06,.41,"#3a4670"],[.05,.43,"#7d8290"],[.055,.42,"#2f3a5e"]])r(A,o(At,st,.25,.008,u(vt,.7)),ht+At/2,1.412+st/2,0),ht+=At+.004;r(A,o(.4,.4,.02,.006,u("#e9e2d2",.7)),.19,1.625,-.02,{r:[-.12,0,0]});let ut=new Lt;ut.position.set(.21,1.615,.035),ut.rotation.x=-.12,k(ut,0,0,0,.19,.012,u("#26262d",.28));for(let At of[.09,.12,.15])r(ut,new Ut(new Ge(At,.0016,4,48),u("#5b5b68",.3)),0,0,.007,{ns:1});k(ut,0,0,.004,.062,.012,u("#8fc3e0",.5)),k(ut,0,0,.008,.012,.012,N()),A.add(ut);let pt=new Lt;pt.position.set(0,.8,.03),r(pt,new Ut(new Ge(.185,.024,12,40,ri),ot),0,.215,0),r(pt,new Ut(new Ge(.16,.014,10,40,ri),S()),0,.215,0);for(let At of[-1,1]){r(pt,o(.035,.12,.05,.012,S()),At*.182,.195,0);let st=new Lt;st.position.set(At*.175,.125,0),st.rotation.z=At*.12,r(st,a([[0,-.045],[.092,-.045,.02],[.102,.005,.02],[.08,.045,.02],[0,.045]],ot,32),0,0,0,{r:[0,0,-At*ri/2]}),r(st,new Ut(new Ge(.07,.03,10,32),P()),-At*.045,0,0,{r:[0,ri/2,0]}),pt.add(st)}A.add(pt);for(let At of[-1,1]){let st=new Lt;st.position.set(At*.205,.155,.02),r(st,o(.33,.5,.27,.025,P()),0,.25,0),k(st,0,.17,.135,.115,.02,ot),k(st,0,.17,.146,.092,.012,N()),k(st,0,.17,.154,.04,.022,P()),k(st,0,.38,.135,.055,.02,ot),k(st,0,.38,.146,.034,.014,S()),r(st,l(.009,u("#9fe0ff",.3),8),.12,.045,.137,{ns:1}),A.add(st)}return A},window:A=>_(A,C()),frame:A=>L(A,S()),lamp(){let A=new Lt;A.add(ne(.4,.4,!0,.55,.14)),r(A,a([[0,0],[.2,0,.01],[.2,.035,.015],[.04,.055,.02],[0,.055]],S(),40),0,0,0),r(A,a([[0,.05],[.022,.05],[.022,1.76],[0,1.76]],C(),20),0,0,0);let O=a([[.262,1.385],[.248,1.79]],u("#30303a",.5),44);O.material.side=xe,r(A,O,0,0,0,{ns:1});for(let[E,ot]of[[.262,1.385],[.248,1.79]])r(A,new Ut(new Ge(E,.007,8,48),S()),0,ot,0,{r:[ri/2,0,0],ns:1});let F=a([[.252,1.39],[.239,1.785]],u("#e8f2f8",.7).clone(),44);return F.material.side=xe,r(A,F,0,0,0),F.userData.live=!0,m(A,F,1,16768180),A},plant:()=>x({leaf:()=>d("leafs",()=>({map:y("#77838f","#a9b4bd"),roughness:.55})),pot(A){let O=d("conc",()=>({roughness:.92,map:g(128,128,(F,E,ot)=>{F.fillStyle="#b9bcc2",F.fillRect(0,0,E,ot);let ht=5,ut=()=>(ht=ht*16807%2147483647)/2147483647;for(let pt=0;pt<160;pt++)F.fillStyle=ut()<.5?"#a2a5ac":"#cdd0d5",F.beginPath(),F.arc(ut()*E,ut()*ot,.8+ut()*2.4,0,7),F.fill()})}));r(A,o(.42,.4,.42,.03,O),0,.2,0),r(A,o(.34,.02,.34,.005,u("#4a3b34",1)),0,.402,0,{ns:1})}}),rug(){let A=new Lt,O=g(1024,1024,(ht,ut)=>{ht.fillStyle="#4a4a55",ht.fillRect(0,0,ut,ut);let pt=3,At=()=>(pt=pt*16807%2147483647)/2147483647;for(let st=0;st<26e3;st++)ht.fillStyle=At()<.5?"#42424c":"#565663",ht.fillRect(At()*ut,At()*ut,3,3);ht.strokeStyle="#eceef2",ht.lineWidth=15,ht.beginPath(),ht.arc(512,512,440,0,7),ht.stroke()}),F=a([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],d("rugs",()=>({map:O,bumpMap:O,bumpScale:1,roughness:1})),72),E=F.geometry.attributes.uv,ot=F.geometry.attributes.position;for(let ht=0;ht<E.count;ht++)E.setXY(ht,.5+ot.getX(ht)/2,.5+ot.getZ(ht)/2);return r(A,F,0,0,0,{ns:1}),F.scale.set(1.5,1,1.05),A.add(ne(3,2.1,!0,.4,.1)),A},trophy(){let A=new Lt,O=ne(1.5,.16,!1,.34,.12);O.rotation.set(0,0,0),O.position.set(0,-.05,.004),A.add(O),r(A,o(1.55,.085,.3,.025,C()),0,0,.15);for(let E of[-.55,.55])r(A,o(.04,.14,.18,.01,S()),E,-.1,.1);v(A,-.48,1.12,S(),P()),v(A,-.02,.82,S(),P());let F=new Lt;F.position.set(.48,.042,.16),r(F,a([[0,0],[.075,0,.01],[.075,.035,.015],[.02,.055,.01],[.016,.11],[0,.11]],P(),32),0,0,0),r(F,a([[0,.1],[.03,.1],[.075,.135,.04],[.085,.22],[.07,.315,.05],[.02,.35,.02],[0,.35]],S(),36),0,0,0);for(let E of[.165,.2,.235,.27])r(F,o(.115,.013,.03,.005,P()),0,E,.062,{ns:1});r(F,o(.016,.21,.02,.006,S()),0,.225,.083);for(let E of[-1,1])r(F,l(.017,S(),12),E*.09,.19,0);return A.add(F),A},mobile:()=>p(C(),(A,O)=>{r(A,c([[0,0,0],[0,-O+.13,0]],.005,P(),2)),r(A,h(.155,.06,S()),0,-O,0)}),cushion(A){let O=f(.66,.46,.25,d("navy",()=>({roughness:.75,map:g(256,192,(F,E,ot)=>{F.fillStyle="#3a4670",F.fillRect(0,0,E,ot),F.strokeStyle="#d5d9e2",F.lineWidth=17,F.beginPath(),F.moveTo(-10,ot*.92),F.lineTo(E+10,ot*.14),F.stroke()})})));D(O),r(A,O,-.24,.145,-.04,{r:[-ri/2,0,.35]})},nook:[13883101,4408142],stool:[4408142,13225172],wall:()=>d("wallst",()=>({roughness:.93,map:g(512,1024,(A,O,F)=>{let E=F*.7;A.fillStyle="#e3e5ea",A.fillRect(0,0,O,F),A.fillStyle="#dadde3",A.fillRect(0,0,O/2,F),A.fillStyle="#b4b9c3",A.fillRect(0,E,O,F-E),A.strokeStyle="#9aa0ac",A.lineWidth=5;for(let ot of[0,1])A.beginPath(),A.roundRect(ot*256+26,E+52,204,F-E-130,8),A.stroke();A.fillStyle="#4a4e58",A.fillRect(0,E-10,O,22)})})),floor:()=>d("floorst",()=>{let A=g(1024,1024,(O,F,E)=>{let ot=11,ht=()=>(ot=ot*16807%2147483647)/2147483647,ut=12,pt=E/ut;for(let At=0;At<ut;At++){let st=ht()*F,vt=F*(.4+ht()*.2);for(let[_t,gt]of[[st,vt],[st+vt,F-vt]]){let Nt=134+(ht()*22|0);for(let z of[_t%F,_t%F-F])O.fillStyle=`rgb(${Nt},${Nt},${Nt+6})`,O.fillRect(z,At*pt,gt,pt),O.strokeStyle="#6d6d75",O.lineWidth=3,O.strokeRect(z,At*pt,gt,pt)}for(let _t=0;_t<16;_t++){O.strokeStyle="rgba(90,90,98,.20)",O.lineWidth=1.5;let gt=At*pt+ht()*pt,Nt=ht()*F;O.beginPath(),O.moveTo(Nt,gt),O.lineTo(Nt+60+ht()*200,gt),O.stroke()}}});return{map:A,bumpMap:A,bumpScale:.8,roughness:.55}}),skirt:C,stoolLeg:S,desk:()=>t({id:"st",wood:C(),leg:S(),body:u("#30303a",.45),mic:P(),gold:S(),knob:S(),keys:["#24242b","#8fc3e0","#4b4b57"],mug:A=>G.mug(A),screen(A,O,F){A.fillStyle="#1c2440",A.fillRect(0,0,O,F),A.fillStyle="#2a3558",A.fillRect(0,0,O,26),A.fillRect(0,0,58,F),["#8fc3e0","#e9e2d2","#8fc3e0"].forEach((E,ot)=>{let ht=62+ot*58;A.fillStyle="#243056",A.fillRect(64,ht-24,O-70,48),A.fillStyle=E;for(let ut=0;ut<48;ut++){let pt=4+Math.abs(Na(ut*.55+ot*2)*Oa(ut*.21+ot))*36;A.fillRect(70+ut*6.4,ht-pt/2,3.4,pt)}A.beginPath(),A.arc(29,ht,11,0,7),A.fill()}),A.fillStyle="#ff8f8f",A.fillRect(214,26,3,F),A.beginPath(),A.arc(O-20,13,6,0,7),A.fill()}}),bed(){let A=Me.cloth(15001324);return i({frame:C(),leg:S(),quilt:Me.cloth(4279412),fold:Me.cloth(14277860),linen:A,pillow:A,puff:.006,head(O){r(O,o(1.24,.66,.07,.03,C()),0,.62,-.945);for(let F of[-.405,0,.405])r(O,o(.395,.44,.09,.04,M()),F,.76,-.895);r(O,o(1.24,.018,.09,.006,S()),0,.985,-.935)},extra(O){r(O,f(.46,.3,.15,Me.cloth(4408142)),0,.61,-.43,{r:[-1.02,0,0]})}})},chair(){let A=new Lt,O=M();A.add(ne(.5,.5,!0,.5,.16));for(let F=0;F<5;F++){let E=F/5*2*ri+ri/2,ot=Na(E),ht=Oa(E);r(A,c([[0,.095,0],[ot*.12,.085,ht*.12],[ot*.235,.062,ht*.235]],.017,S(),4)),r(A,l(.028,P(),12),ot*.235,.028,ht*.235)}return r(A,a([[0,.07],[.034,.07],[.03,.37],[0,.37]],S(),20),0,0,0),r(A,o(.47,.115,.46,.05,O),0,.448,-.01),r(A,o(.43,.4,.085,.04,O),0,.74,.245,{r:[.14,0,0]}),r(A,o(.1,.34,.03,.012,S()),0,.6,.262,{r:[.14,0,0]}),r(A,o(.3,.085,.05,.022,u("#3a4670",.6)),0,.875,.232,{r:[.14,0,0]}),A},chest(){let A=new Lt,O=1.42,F=.5,E=.42,ot=C(),ht=.12+F+.04;A.add(ne(O,E,!1,.6));for(let st of[-1,1])for(let vt of[-1,1])r(A,a([[0,0],[.022,0,.008],[.022,.14],[0,.14]],S(),16),st*(O/2-.1),0,vt*(E/2-.08));r(A,o(O,.055,E,.02,ot),0,.148,0),r(A,o(O+.04,.055,E+.03,.02,ot),0,.12+F+.012,0),r(A,o(O-.02,F,.03,.01,P()),0,.12+F/2,-E/2+.02);for(let st of[-1,0,1])r(A,o(.05,F,E-.01,.014,ot),st*(O/2-.025),.12+F/2,0);let ut=["#3a4670","#e9e2d2","#8a90a0","#26262d","#c9ccd4","#5a6a9c","#e9e2d2","#8fb6d0","#3a4670","#26262d","#c9ccd4","#7d8290","#e9e2d2","#3a4670"];for(let st of[-1,1])for(let vt=0;vt<13;vt++){let _t=.36+vt*7%3*.006;r(A,o(.036,_t,.33,.004,u(ut[(vt+(st>0?5:0))%14],.75)),st*.345-.265+vt*.0405,.177+_t/2,.01,{r:[0,0,vt===12?-.05:0]})}let pt=new Lt;pt.position.set(-.34,ht,0),r(pt,o(.5,.075,.36,.018,P()),0,.04,0),r(pt,a([[0,.078],[.155,.078,.006],[.155,.094,.006],[0,.094]],S(),44),-.055,0,0),r(pt,a([[0,.094],[.148,.094,.004],[.148,.101,.004],[0,.101]],u("#1f1f26",.25),44),-.055,0,0),r(pt,a([[0,.101],[.048,.101],[.048,.104],[0,.104]],u("#8fc3e0",.5),28),-.055,0,0,{ns:1});for(let st of[.075,.1,.125])r(pt,new Ut(new Ge(st,.0014,4,44),u("#565663",.3)),-.055,.1015,0,{r:[ri/2,0,0],ns:1});r(pt,a([[0,.078],[.026,.078,.006],[.024,.135,.006],[0,.135]],S(),20),.175,0,-.105),r(pt,c([[.175,.128,-.105],[.172,.13,0],[.13,.122,.085],[.07,.112,.062]],.0065,S(),12)),r(pt,o(.03,.012,.022,.004,P()),.066,.11,.06);for(let st of[.06,.115])r(pt,l(.015,S(),12),.2,.082,st);A.add(pt),r(A,a([[0,0],[.06,0,.02],[.072,.1,.03],[.03,.19,.02],[.036,.225,.008],[.028,.225,.008],[.022,.19],[0,.12]],u("#d8dbe2",.35),30),.2,ht,0),s(A,.19,ht+.16,0,.22,"#f4f6fa",.2,1.2),s(A,.21,ht+.16,.01,.16,"#b9c6e6",.32,4.4);let At=new Lt;At.position.set(.5,ht,.02),At.rotation.y=.3,r(At,o(.24,.15,.2,.012,u("#e3e5ea",.7)),0,.075,0),r(At,o(.25,.045,.21,.01,u("#d3d6dd",.7)),0,.165,0),r(At,o(.045,.19,.214,.006,u("#3a4670",.5)),0,.096,0);for(let st of[-1,1])r(At,new Ut(new Ge(.034,.011,8,20),u("#3a4670",.5)),st*.036,.205,0,{r:[.5,0,st*.5]});return A.add(At),A},flowers:()=>e({wood:u("#a9adb6",.85),soil:u("#4a3b34",1),bloom(A){[-.27,0,.27].forEach((O,F)=>{n(A,O,.19,0,8,.21,F%2?"#93a1ac":"#74838f");for(let E=0;E<4;E++)s(A,O+[-.05,.06,.02,-.03][E],.2,[.03,.05,-.05,-.06][E],.19+E*.028+F%2*.02,["#f7f8fb","#aebbe0","#f7f8fb"][F],.3,E*1.6+F)})}}),yarn(){let A=new Lt,O=C();A.add(ne(.44,.4,!1,.55)),r(A,o(.42,.03,.36,.01,O),0,.03,0);for(let F of[-1,1])r(A,o(.42,.17,.022,.008,O),0,.115,F*.17),r(A,o(.022,.17,.34,.008,O),F*.2,.115,0),r(A,o(.13,.022,.012,.005,S()),0,.155,F*.184);return["#3a4670","#e9e2d2","#8a90a0","#8fb6d0","#26262d","#c9ccd4","#5a6a9c"].forEach((F,E)=>{let ot=o(.335,.335,.018,.004,u(F,.75));r(A,ot,(E%3-1)*.008,.215,-.125+E*.036,{r:[-.13+E*.012,0,0]})}),k(A,0,.225,.118,.135,.006,u("#1f1f26",.25)),k(A,0,.225,.123,.045,.006,u("#8fc3e0",.5)),A}};return G};var{sin:vr,cos:cd,abs:za,min:Ch,max:Ba,PI:Li,sqrt:Wy}=Math,ka=(i,t,e)=>i+(t-i)*e,Es=i=>(i=Ba(0,Ch(1,i)),i*i*(3-2*i)),lo=.44,ud=.68,fd=.64,ld=.555,Fa=.905,Xy=(i,t)=>{let e=ka(.445,.33,Es((t-.34)/.26))*(1-Es((t-.62)/.17)),n=ka(.455,.34,Es((t-.22)/.32));return e/(1+(za(i)/n)**5)*(1-Es((za(i)-.38)/.15))};function hd(i,t,e,{body:n=!1,lift:s=0,puff:r=.012,side:o=.2,uv:a=[1.5,1.8]}={}){let l=Ba(6,Math.round((t-i)/.028)),h=.06,f=[],d=[],u=[];for(let m=0;m<=l;m++)for(let p=0;p<=52;p++){let x=ka(i,t,m/l),y=(p/52*2-1)*(ld-h+h*Li/2+o),_=za(y),L=ld-h,C=_,P=0,N=x,S=0;if(x>Fa-h){let Y=Ch(Li/2,(x-Fa+h)/h);N=Fa-h+h*vr(Y),S=h*(1-cd(Y))+Ba(0,x-Fa+h-h*Li/2)}if(_>L){let Y=Ch(Li/2,(_-L)/h);C=L+h*vr(Y),P=-h*(1-cd(Y)),_>L+h*Li/2&&(P-=_-L-h*Li/2)}let M=1-Es((_-L+.1)/.12),D=Wy(za(vr(Li*(y+.11)/.22)*vr(Li*(N+.03)/.22)));P+=lo+.05+s+r*D*(M*.8+.2)+.004*vr(y*13+N*5)*M-S,P=Ba(P,lo-.2),n&&(P+=Xy(C,N)*(_>L?M*.6:1)),_>L&&(C+=s*.8*Es((_-L)/h)+r*D*.6+.006*vr(N*17+(y>0?0:2))),f.push(y<0?-C:C,P,N),d.push(y/a[0]+.5,(x+.9)/a[1])}for(let m=0;m<l;m++)for(let p=0;p<52;p++){let x=m*53+p,y=x+52+1;u.push(x,y,x+1,x+1,y,y+1)}let g=new Re;g.setAttribute("position",new ke(new Float32Array(f),3)),g.setAttribute("uv",new ke(new Float32Array(d),2)),g.setIndex(u),g.computeVertexNormals();let v=new Ut(g,e.clone());return v.material.side=xe,v}var dd=({put:i,box:t,turn:e,pad:n})=>s=>{let r=new Lt;r.add(ne(1.24,1.92,!1,.6));for(let l of[-1,1])for(let h of[-1,1])i(r,e([[0,0],[.034,0,.01],[.046,.16],[0,.16]],s.leg,18),l*.5,0,h*.84);i(r,t(1.16,.16,1.86,.035,s.frame),0,.22,0),i(r,t(1.1,.2,1.78,.06,s.linen),0,lo-.1,0),i(r,n(.86,.5,.24,s.pillow),0,lo+.115,-.64,{r:[-Li/2+.3,0,0]}),s.head(r),s.foot?.(r);let o=l=>{let h=new Lt;return h.userData.live=!0,i(h,hd(l?.055:-.34,1.06,s.quilt,{body:l,puff:s.puff??.012,uv:s.uv})),i(h,hd(l?.04:-.355,l?.19:-.19,s.fold,{body:l,lift:(s.puff??.012)+.01,puff:.003,side:.185})),r.add(h),h},a=o(!1),c=o(!0);return s.extra&&s.extra(a),c.visible=!1,r.userData.tuck=(l,h=0)=>{a.visible=!l,c.visible=!!l;let f=l?ka(.35,1,Es(l))+h*.022:1;c.scale.y=f,c.position.y=(lo+.05)*(1-f)},r};var{sin:xr,cos:Mr,PI:Nn,max:Gv,min:Wv}=Math,Ph={"":{body:"#f5ead3",tint:"#a9bd92",trim:"#fff8e8",pot:"#d9785a",towel:["#f3d9a0","#e79a7c","#a9bd92"]},sweets:{body:"#fdeef0",tint:"#f3b3c0",trim:"#fffaf2",pot:"#f08ba0",towel:["#bfe6dc","#f7c3cd","#fbe3a8"]},studio:{body:"#4a4a55",tint:"#33333c",trim:"#c9ccd4",pot:"#3a4670",towel:["#c9ccd4","#3a4670","#8fc3e0"]}},pd=({put:i,box:t,turn:e,tube:n,ball:s,mat:r,col:o,tex:a,wood:c,pad:l})=>{let h=()=>r("kd-steel",()=>({color:12896463,roughness:.28,metalness:.65})),f=()=>o("#fffdf6",.5),d=v=>{let m=Ph[v]||Ph[""],p=v==="studio";return{...m,id:Ph[v]?v:"",B:o(m.body,.32),T:o(m.tint,.32),R:o(m.trim,.4),top:p?o("#26262d",.3):v==="sweets"?o("#e6b06a",.6):c(),grip:p?h():v==="sweets"?r("kd-gold",()=>({color:14264668,roughness:.35,metalness:.5})):c(),leg:p?h():c()}},u=(v,m,p,x,y=.09)=>{for(let _ of[-1,1])for(let L of[-1,1])i(v,e([[0,0],[.024,0,.008],[.036,y],[0,y]],m.leg,16),_*(p/2-.08),0,L*(x/2-.08))},g=(v,m=0,p=0,x=0)=>{let y=new Lt;return y.userData.live=!0,y.position.set(m,p,x),v.add(y),y};return{fridge(v){let m=d(v),p=new Lt,x=.7,y=.58,_=.09,L=.96,C=1.46,P=y-.08;p.add(ne(x,y,!1,.6)),u(p,m,x,y);let N=-.04,S=r("kd-inn"+m.id,()=>({color:16317434,roughness:.6,emissive:16774096,emissiveIntensity:0}));i(p,t(x,L-_,.05,.02,m.T),0,(_+L)/2,-y/2+.025);for(let k of[-1,1])i(p,t(.05,L-_,P,.022,m.T),k*(x/2-.025),(_+L)/2,N);i(p,t(x,.06,P,.024,m.T),0,_+.03,N),i(p,t(x,C-L,P,.07,m.T),0,(L+C)/2,N),i(p,t(x-.1,L-_-.05,.012,.004,S),0,(_+L)/2+.01,-y/2+.056,{ns:1});for(let k of[-1,1])i(p,t(.012,L-_-.05,P-.06,.004,S),k*(x/2-.056),(_+L)/2+.01,N+.01,{ns:1});i(p,t(x-.1,.012,P-.06,.004,S),0,_+.066,N+.01,{ns:1}),i(p,t(x-.1,.012,P-.06,.004,S),0,L-.006,N+.01,{ns:1});for(let k of[.38,.66])i(p,t(x-.12,.014,P-.09,.004,m.R),0,k,N+.01,{ns:1});i(p,e([[0,0],[.12,0,.01],[.125,.012,.006],[0,.012]],f(),30),-.13,.667,-.02),i(p,e([[0,0],[.095,0,.01],[.095,.075,.015],[0,.075]],o("#fff6e6",.7),30),-.13,.679,-.02),i(p,e([[0,.028],[.0965,.028],[.0965,.044],[0,.044]],o("#ef8296",.6),30),-.13,.679,-.02,{ns:1});for(let k=0;k<5;k++)i(p,s(.019,o("#e2495a",.45),12),-.13+Mr(k*1.257)*.058,.764,-.02+xr(k*1.257)*.058);for(let k of[.08,.2])i(p,e([[0,0],[.04,0,.008],[.052,.055],[0,.055]],o("#f7d37c",.4),22),k,.667,.02),i(p,e([[0,.052],[.052,.052],[.044,.068,.006],[0,.068]],o("#8a4a22",.35),22),k,.667,.02);i(p,e([[0,0],[.045,0,.01],[.045,.13,.03],[.024,.175,.01],[.026,.2],[0,.2]],f(),24),-.21,.387,-.02),i(p,e([[0,.195],[.029,.195,.004],[.029,.222,.006],[0,.222]],o("#7fb3d9",.5),20),-.21,.387,-.02);for(let[k,G]of[[-.08,"#d9485a"],[.02,"#f0b13c"]])i(p,e([[0,0],[.038,0,.01],[.038,.075,.012],[0,.075]],o(G,.3),20),k,.387,0),i(p,e([[0,.07],[.041,.07,.004],[.041,.096,.006],[0,.096]],m.R,20),k,.387,0);i(p,t(.15,.1,.12,.014,o("#f3dca4",.8)),.19,.44,-.02);for(let[k,G,A]of[[-.2,.02,"#dd4f45"],[-.1,-.05,"#dd4f45"],[-.1,.07,"#f0b13c"]])i(p,s(.052,o(A,.4),18),k,.215,G);i(p,s(.095,o("#a8cc7a",.8),20),.12,.25,-.02).scale.y=.85;let M=(k,G,A,O)=>{let F=G-k-.012,E=x-.004;i(A,t(E,F,.075,.034,m.B),E/2,(k+G)/2,0),i(A,n([[E-.09,(k+G)/2+O*.5,.035],[E-.09,(k+G)/2+O*.5,.075],[E-.09,(k+G)/2-O*.5,.075],[E-.09,(k+G)/2-O*.5,.035]],.013,m.grip,18))},D=g(p,-x/2+.002,0,y/2-.035);M(_,L,D,.26);for(let[k,G]of[[.3,.13],[.62,.13]])i(D,t(x-.16,G*.5,.06,.012,m.R),x/2,k,-.065),i(D,e([[0,0],[.027,0,.006],[.027,.09,.02],[.014,.13],[0,.13]],o(k<.5?"#f0a24a":"#8fbf6a",.35),18),x/2-.12,k+.01,-.065),i(D,e([[0,0],[.03,0,.006],[.03,.1,.01],[0,.1]],o(k<.5?"#d9485a":"#f6ecd6",.4),18),x/2+.02,k+.01,-.065);let Y=new Lt;Y.position.set(-x/2+.002,0,y/2-.035),M(L,C,Y,.14),i(Y,t(.13,.15,.004,.001,o("#fff3c4",.9)),.2,1.2,.04,{r:[0,0,.06],ns:1}),i(Y,s(.015,o("#d9785a",.4),12),.2,1.262,.043);for(let k=0;k<3;k++)i(Y,t([.08,.09,.06][k],.006,.002,5e-4,o("#b9a48a",.9)),.2,1.225-k*.028,.043,{r:[0,0,.06],ns:1});return p.add(Y),i(p,t(.3,.13,.22,.02,m.id==="studio"?o("#2b2b33",.5):o("#e9cfa2",.9)),-.12,C+.065,-.05),i(p,e([[0,0],[.055,0,.01],[.062,.1,.01],[.054,.1],[.05,.02],[0,.02]],o(m.pot,.4),24),.18,C,-.05),p.userData.open=k=>{D.rotation.y=-1.95*k,S.emissiveIntensity=k*.55},p},kitchen(v){let m=d(v),p=new Lt,x=1.26,y=.58,_=.74,L=-.32,C=.07;p.add(ne(x,y,!1,.6)),i(p,t(x-.06,.09,y-.1,.01,o(m.id==="studio"?"#26262d":"#8a6a48",.8)),0,.045,-.02),i(p,t(x,_-.13,y-.04,.03,m.B),0,.085+(_-.13)/2,-.02);let P=_,N=.36,S=.36,M=.3,D=.02;i(p,t(N-S/2+x/2+.02,.05,y+.02,.014,m.top),(-x/2-.02+N-S/2)/2,P-.025,0),i(p,t(x/2+.02-N-S/2,.05,y+.02,.014,m.top),(x/2+.02+N+S/2)/2,P-.025,0),i(p,t(S+.01,.05,y/2+.01-D-M/2,.012,m.top),N,P-.025,(y/2+.01+D+M/2)/2),i(p,t(S+.01,.05,y/2+.01+D-M/2,.012,m.top),N,P-.025,(-y/2-.01+D-M/2)/2),i(p,t(S+.02,.012,M+.02,.004,h()),N,P-.115,D);for(let _t of[-1,1])i(p,t(.014,.11,M+.02,.004,h()),N+_t*S/2,P-.06,D),i(p,t(S+.02,.11,.014,.004,h()),N,P-.06,D+_t*M/2);i(p,n([[N,P-.01,-.2],[N,P+.17,-.2],[N,P+.23,-.15],[N,P+.21,-.07],[N,P+.16,-.055]],.014,m.id==="sweets"?m.grip:h(),26));for(let _t of[-1,1])i(p,s(.021,m.R,12),N+_t*.075,P+.018,-.2);i(p,t(x,.15,.03,.01,m.R),0,P+.075,-y/2+.015);let Y=.5;i(p,t(Y,.4,.03,.02,m.T),L+.01,.34,y/2-.035);let k=r("kd-oven"+m.id,()=>({color:4860956,roughness:.25,emissive:16751164,emissiveIntensity:0}));i(p,t(Y-.13,.2,.012,.02,k),L+.01,.32,y/2-.016),i(p,n([[L-.17,.495,y/2-.02],[L-.17,.495,y/2+.02],[L+.19,.495,y/2+.02],[L+.19,.495,y/2-.02]],.011,m.grip,20));for(let _t=0;_t<4;_t++)i(p,e([[0,0],[.024,0,.004],[.021,.026,.006],[0,.026]],m.grip,18),L-.15+_t*.107,.6,y/2-.045,{r:[Nn/2,0,0]});for(let _t of[-1,1])i(p,t(.275,.42,.026,.018,m.T),N-.02+_t*.142,.335,y/2-.035),i(p,s(.018,m.grip,14),N-.02+_t*.035,.4,y/2-.005);i(p,t(.56,.1,.026,.016,m.T),N-.02,.607,y/2-.035),i(p,s(.018,m.grip,14),N-.02,.607,y/2-.005),i(p,t(.17,.23,.012,.004,o(m.towel[1],.95)),N+.1,.44,y/2+.014),i(p,t(.17,.035,.014,.003,o(m.towel[0],.95)),N+.1,.37,y/2+.0145,{ns:1}),i(p,t(.5,.014,.4,.008,o("#33302e",.35)),L,P+.007,0);let G=g(p),A=new Fe({color:16753978,toneMapped:!1});for(let _t of[.075,.092]){let gt=new Ut(new Ge(_t,.007,6,30),A);gt.rotation.x=Nn/2,gt.position.set(L,P+.026,C),G.add(gt)}G.visible=!1;for(let _t=0;_t<4;_t++){let gt=_t*Nn/2+.4;i(p,t(.13,.01,.012,.003,h()),L+Mr(gt)*.07,P+.034,C+xr(gt)*.07,{r:[0,-gt,0]})}let O=P+.04,F=o(m.pot,.35),E=e([[0,0],[.125,0,.025],[.135,.125,.006],[.123,.125,.004],[.115,.02],[0,.02]],F,40);i(p,E,L,O,C);for(let _t of[-1,1])i(p,n([[L+_t*.128,O+.09,C-.035],[L+_t*.175,O+.095,C-.03],[L+_t*.175,O+.095,C+.03],[L+_t*.128,O+.09,C+.035]],.011,F,16));let ot=g(p,L,O+.088,C);i(ot,e([[0,0],[.121,0]].reverse(),r("kd-soup",()=>({color:15976824,roughness:.35,side:xe})),32),0,0,0,{ns:1});for(let[_t,gt,Nt]of[[.05,.02,"#ea8a3c"],[-.04,.05,"#9cc06a"],[-.05,-.04,"#ea8a3c"],[.03,-.06,"#fff3d8"],[.075,-.03,"#9cc06a"]])i(ot,s(.017,o(Nt,.6),10),_t,.002,gt,{ns:1}).scale.y=.5;let ht=_t=>{i(_t,e([[0,.036],[.05,.034],[.105,.02,.02],[.138,0],[.138,-.008],[0,-.008]].reverse(),F,40)),i(_t,s(.02,m.grip,14),0,.05,0)},ut=g(p,L,O+.128,C),pt=g(p,.02,P+.135,-.205);ht(ut),ht(pt),pt.rotation.x=1.35,pt.visible=!1;let At=.13,st=.045;i(p,t(.2,.016,.26,.008,m.id==="studio"?o("#e9e2d2",.6):o("#edc98a",.7)),st,P+.008,At);let vt=e([[0,0],[.01,.004],[.027,.12,.012],[0,.13]],o("#ea8a3c",.6),16);i(p,vt,st-.035,P+.04,At-.06,{r:[Nn/2,0,.12]});for(let _t=0;_t<3;_t++)i(p,e([[0,0],[.022,0,.004],[.022,.012,.004],[0,.012]],o("#ef9a4c",.6),16),st+.05,P+.016,At-.06+_t*.05);for(let[_t,gt,Nt]of[[-.58,"#f6ecd6",.1],[-.5,"#cf6f50",.085]])i(p,e([[0,0],[.03,0,.006],[.03,Nt,.008],[0,Nt]],o(gt,.4),18),_t,P,-.21),i(p,e([[0,Nt],[.026,Nt,.004],[.024,Nt+.028,.008],[0,Nt+.028]],m.grip,18),_t,P,-.21);return p.userData.pot=[L,O+.12,C],p.userData.cook=_t=>{G.visible=_t>0,ut.visible=!_t,pt.visible=!!_t,k.emissiveIntensity=_t?.8:0},p.userData.stir=_t=>{ot.rotation.y=_t},p},tv(v){let m=d(v),p=m.id==="studio",x=new Lt,y=1.1,_=.4,L=.4;x.add(ne(y,_,!1,.55));for(let E of[-1,1])for(let ot of[-1,1])i(x,e([[0,0],[.017,0,.006],[.028,.14],[0,.14]],m.leg,16),E*(y/2-.09),0,ot*(_/2-.07));i(x,t(y,L-.13,_,.03,p?m.B:m.id==="sweets"?m.T:c()),0,.13+(L-.13)/2,0);for(let E of[-1,1])i(x,t(y/2-.06,L-.2,.024,.016,m.id===""?m.B:m.R),E*(y/4-.008),.265,_/2),i(x,s(.017,m.grip,14),E*.055,.265,_/2+.018);let C=.92,P=.6,N=L+.045,S=p?o("#26262d",.3):m.id==="sweets"?m.B:m.T;for(let E of[-1,1])i(x,t(.1,.05,.2,.012,m.leg),E*.28,L+.022,0);i(x,t(C,P,.2,p?.025:.075,S),0,N+P/2,-.02),i(x,t(.56,.4,.1,.05,S),-.03,N+P/2,-.14);let M=p?0:-.085,D=p?.86:.66,Y=p?.52:.47;i(x,t(D+.035,Y+.035,.03,p?.012:.05,m.R),M,N+P/2,.077);let k=a(1280,200,(E,ot,ht)=>{for(let ut=0;ut<4;ut++){E.save(),E.translate(ut*320,0),E.beginPath(),E.rect(0,0,320,200),E.clip();let pt=E.createLinearGradient(0,0,0,200);pt.addColorStop(0,"#8fd0ea"),pt.addColorStop(1,"#fdf0c8"),E.fillStyle=pt,E.fillRect(0,0,320,200),E.fillStyle="#fff";for(let[vt,_t,gt]of[[50+ut*7,44,17],[72+ut*7,38,22],[96+ut*7,46,16],[238-ut*5,62,13],[255-ut*5,57,17]])E.beginPath(),E.arc(vt,_t,gt,0,7),E.fill();E.fillStyle="#a5cf7c",E.beginPath(),E.ellipse(80,214,170,66,0,0,7),E.fill(),E.fillStyle="#86b862",E.beginPath(),E.ellipse(260,222,150,62,0,0,7),E.fill();let At=[0,-14,0,-14][ut],st=[-.16,0,.16,0][ut];E.translate(160,112+At),E.rotate(st),E.fillStyle="#ffd257",E.strokeStyle="#e09a34",E.lineWidth=5,E.lineJoin="round",E.beginPath();for(let vt=0;vt<10;vt++){let _t=vt%2?33:58,gt=vt*Nn/5-Nn/2;E.lineTo(Mr(gt)*_t,xr(gt)*_t)}E.closePath(),E.stroke(),E.fill(),E.fillStyle="#5a3218";for(let vt of[-13,13])E.beginPath(),E.ellipse(vt,-5,4.5,6.5,0,0,7),E.fill();E.fillStyle="#f2937f";for(let vt of[-24,24])E.beginPath(),E.arc(vt,8,6,0,7),E.fill();E.strokeStyle="#5a3218",E.lineWidth=4,E.beginPath(),E.arc(0,5,8,.2,Nn-.2),E.stroke(),E.restore(),E.save(),E.translate(ut*320,0),E.fillStyle="#ef8296",E.font="700 34px sans-serif";for(let[vt,_t]of[[60,96],[258,112]])E.fillText("♪",vt,_t-[0,12,4,16][ut]);E.restore()}});k.repeat.set(.25,1);let G=new xn({map:k,emissiveMap:k,emissive:16777215,emissiveIntensity:.62,roughness:.4}),A=r("kd-off"+m.id,()=>({roughness:.22,map:a(128,80,(E,ot,ht)=>{let ut=E.createLinearGradient(0,0,ot,ht);ut.addColorStop(0,"#5a6468"),ut.addColorStop(.45,"#343b3f"),ut.addColorStop(1,"#23282b"),E.fillStyle=ut,E.fillRect(0,0,ot,ht),E.fillStyle="rgba(255,255,255,.10)",E.beginPath(),E.moveTo(18,0),E.lineTo(52,0),E.lineTo(20,ht),E.lineTo(-14,ht),E.fill()})})),O=g(x,M,N+P/2,.0935),F=new Ut(new Je(D,Y),A);if(F.receiveShadow=!0,O.add(F),!p){for(let E of[0,1])i(x,e([[0,0],[.04,0,.006],[.034,.03,.008],[0,.03]],m.grip,22),C/2-.085,N+P-.13-E*.12,.078,{r:[Nn/2,0,0]});for(let E=0;E<4;E++)i(x,t(.085,.01,.008,.002,m.R),C/2-.085,N+.1+E*.03,.08,{ns:1});i(x,e([[0,0],[.07,0,.01],[.045,.045,.02],[0,.05]],m.grip,24),0,N+P-.01,-.03);for(let E of[-1,1])i(x,n([[E*.02,N+P+.02,-.03],[E*.2,N+P+.27,-.05]],.006,h(),4)),i(x,s(.016,m.R,12),E*.2,N+P+.275,-.05)}return x.userData.play=E=>{F.material=E==null?A:G,E!=null&&(k.offset.x=Math.floor(E*2.6)%4*.25)},x.userData.glow=E=>{G.emissiveIntensity=.62+E*.25},x.userData.off=()=>{k.dispose(),G.dispose()},x},washer(v){let m=d(v),p=new Lt,x=.62,y=.84,_=.56;p.add(ne(x,_,!1,.6)),u(p,m,x,_,.06),i(p,t(x,y-.05,_,.055,m.B),0,.05+(y-.05)/2,0),i(p,t(x-.06,.115,.02,.012,m.T),0,y-.09,_/2),i(p,e([[0,0],[.036,0,.006],[.03,.034,.008],[0,.034]],m.grip,24),-.19,y-.09,_/2+.008,{r:[Nn/2,0,0]});let L=r("kd-led",()=>({color:10477760,emissive:8380592,emissiveIntensity:.5,roughness:.4}));i(p,t(.13,.045,.008,.006,L),.02,y-.09,_/2+.01,{ns:1});for(let M of[.15,.21])i(p,s(.013,m.R,12),M,y-.09,_/2+.01);let C=.4,P=_/2;i(p,new Ut(new Ge(.205,.03,14,56),m.T),0,C,P+.008),i(p,new Ut(new Ge(.176,.011,10,56),h()),0,C,P+.026),i(p,e([[0,0],[.19,0],[.19,.006],[0,.006]],o("#7d8d96",.5),44),0,C,P-.002,{r:[Nn/2,0,0],ns:1});let N=g(p,0,C,P+.006);for(let M=0;M<8;M++){let D=M*Nn/4;i(N,s(.008,o("#5a6870",.6),8),Mr(D)*.155,xr(D)*.155,.002,{ns:1})}m.towel.concat("#fffdf6","#7fb3d9").forEach((M,D)=>{let Y=D*1.257+.3,k=s(.062,o(M,.95),18);i(N,k,Mr(Y)*.092,xr(Y)*.092,.012,{r:[0,0,Y],ns:1}),k.scale.set(.85,1.15,.42)});for(let M=0;M<9;M++){let D=M*2.4,Y=.05+M%3*.045;i(N,s(.012+M%2*.006,f(),10),Mr(D)*Y,xr(D)*Y,.04,{ns:1})}let S=new Ut(new ni(.185,36,14,0,2*Nn,0,Nn/2),new xn({color:14676730,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1}));return S.scale.y=.32,S.rotation.x=Nn/2,S.position.set(0,C,P+.012),S.renderOrder=2,p.add(S),i(p,t(.028,.09,.026,.01,m.grip),.213,C,P+.036),m.towel.forEach((M,D)=>i(p,t(.25-D*.008,.045,.2-D*.006,.02,o(M,.95)),-.12,y+.022+D*.044,-.04,{r:[0,[.05,-.06,.03][D],0]})),i(p,e([[0,0],[.046,0,.012],[.046,.12,.02],[.02,.15],[0,.15]],o(m.id==="studio"?"#8fc3e0":"#a9d3e6",.35),24),.15,y,-.05),i(p,e([[0,.145],[.026,.145,.005],[.024,.185,.008],[0,.185]],m.R,20),.15,y,-.05),p.userData.spin=M=>{N.rotation.z=-M,L.emissiveIntensity=M?.9:.35},p}}};function gd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Re,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=md(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][d]);let g=md(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function md(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ke(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);a.setComponent(d+f,g,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ho=new V;function qn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ho.copy(t),ho[n]=0,ho.normalize();let l=.5*o/(o+a),h=1-ho.angleTo(i)/c;return Math.sign(ho[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Va=class extends Ri{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new V,c=new V,l=new V(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,u=h.length/6,g=new V,v=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/u)){case 0:g.set(1,0,0),d[p+0]=qn(g,c,"z","y",r,n),d[p+1]=1-qn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-qn(g,c,"z","y",r,n),d[p+1]=1-qn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-qn(g,c,"x","z",r,t),d[p+1]=qn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-qn(g,c,"x","z",r,t),d[p+1]=1-qn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-qn(g,c,"x","y",r,t),d[p+1]=1-qn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=qn(g,c,"x","y",r,t),d[p+1]=1-qn(g,c,"y","x",r,e);break}}};var _d=7,ji=()=>(_d=_d*16807%2147483647)/2147483647,Mn=(i,t,e,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new Dn(r);return o.colorSpace=en,o.wrapS=o.wrapT=ds,o.repeat.set(n,s),o.anisotropy=4,o},zh=(i,t,e,n,s,r)=>{i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle=s;for(let o=0;o<r;o++){let a=ji()*e,c=ji()*6;i.globalAlpha=.1+ji()*.22,i.lineWidth=.8+ji()*2,i.beginPath(),i.moveTo(0,a);for(let l=0;l<=t;l+=16)i.lineTo(l,a+Math.sin(l/t*6.283+c)*4);i.stroke()}i.globalAlpha=1},Ih=(i,t)=>Mn(128,128,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let r=0;r<n;r+=4)for(let o=0;o<s;o+=4)(r+o)/4%2<1&&(e.globalAlpha=.12+ji()*.2,e.fillRect(r,o,4,4))},3,2),Ne=!1,Lh={},Ke=(i,t)=>{var e;return Lh[e=(Ne?"r:":"")+i]??(Lh[e]=(()=>{let{userData:n,...s}=t(),r=new xn({roughness:.68,...s});return n&&(r.userData=n),r})())},Pe=()=>Ne?Me.wood():Ke("wood",()=>({map:Mn(256,256,(i,t,e)=>zh(i,t,e,"#e2a257","#a8662a",46)),roughness:.5})),kh=()=>Ne?Me.dark():Ke("dark",()=>({map:Mn(128,128,(i,t,e)=>zh(i,t,e,"#94602f","#5f3a18",26))})),oe=(i,t=.62)=>Ke(i+t,()=>({color:i,roughness:t})),qy=[];var Dh={},Yy=(i,t=.012)=>{let e=Dh[t]??(Dh[t]=(()=>{let s=new Fe({color:5911064,side:$e});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position+normalize(normal)*${t};`)},s.customProgramCacheKey=()=>"ln"+t,s})()),n=new Ut(i.geometry,e);return i.add(n),qy.push(n),i},mt=(i,t,e=0,n=0,s=0,r={})=>{if(t.position.set(e,n,s),t.castShadow=!r.ns,t.receiveShadow=!0,r.r&&t.rotation.set(...r.r),Ne){let o=t.material.userData.uv;o&&(t.geometry=id(t.geometry,o))}else r.nl||Yy(t,r.t);return i.add(t),t},Qt=(i,t,e,n,s)=>new Ut(new Va(i,t,e,n<.016?1:n<.031?2:n<.05?3:5,Math.min(n,i/2.01,t/2.01,e/2.01)),s),ge=(i,t,e=40)=>{let n=[];return i.forEach(([s,r,o=0],a)=>{let c=i[a-1],l=i[a+1];if(!o||!c||!l)return n.push(new Tt(s,r));let h=new Tt(s,r),f=new Tt(c[0],c[1]).sub(h),d=new Tt(l[0],l[1]).sub(h);f.setLength(Math.min(o,f.length()/2)),d.setLength(Math.min(o,d.length()/2));for(let u=0;u<=6;u++){let g=u/6,v=(1-g)*(1-g),m=g*g;n.push(new Tt(s+f.x*v+d.x*m,r+f.y*v+d.y*m))}}),new Ut(new ya(n,e),t)},hn=(i,t,e,n=24)=>new Ut(new _s(new Ji(i.map(s=>new V(...s))),n,t,10),e),uo=(i,t,e,n,s,r=1)=>{let o=ge([[0,0],[.055,0,.02],[.075,.03,.03],[.078,.125,.008],[.066,.125,.008],[.062,.1],[0,.1]].map(c=>c.map(l=>l*r)),oe(s,.4),28);mt(i,o,t,e,n,{t:.007}),mt(i,new Ut(new Ge(.036*r,.012*r,8,20),oe(s,.4)),t+.083*r,e+.065*r,n,{t:.006});let a=ge([[0,.103*r],[.064*r,.103*r]],oe("#5b3216",.3),24);a.material.side=xe,mt(i,a,t,e,n,{nl:1,ns:1})},Ui=(i,t,e,n)=>{let r=[],o=[];for(let h of[1,-1])for(let f=0;f<=18;f++)for(let d=0;d<=18;d++){let u=f/18*2-1,g=d/18*2-1,v=Math.pow(Math.max(0,(1-u*u)*(1-g*g)),.36),m=1-.07*(1-u*u)*Math.abs(g)**3,p=1-.07*(1-g*g)*Math.abs(u)**3;r.push(u*i/2*p,g*t/2*m,h*e/2*v)}let a=19,c=a*a;for(let h=0;h<2;h++)for(let f=0;f<18;f++)for(let d=0;d<18;d++){let u=h*c+f*a+d;h?o.push(u,u+1,u+a,u+1,u+a+1,u+a):o.push(u,u+a,u+1,u+1,u+a,u+a+1)}let l=new Re;return l.setAttribute("position",new me(r,3)),l.setAttribute("uv",new me(r.length/3*2,2).copyArray(r.filter((h,f)=>f%3<2).map(h=>h*2))),l.setIndex(o),l.computeVertexNormals(),new Ut(l,n)},Vh=()=>Ne?Me.plaid():Ke("plaid",()=>({map:Mn(128,128,(i,t,e)=>{i.fillStyle="#f3ead3",i.fillRect(0,0,t,e),i.fillStyle="#8a9d5f",i.globalAlpha=.55;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)},2,2)}));function Nh(i,t,e,n){let s=i.userData.light=new Ms(n||(e?16757865:16761994),e?10:3.6,12,1.45),r=Rh(e?2.1:1.7);s.position.set(0,1.58,.02),r.position.copy(s.position),s.shadow.mapSize.set(1024,1024),s.shadow.radius=6,s.shadow.bias=-.002,s.shadow.normalBias=.03,s.shadow.camera.near=.12,s.castShadow=!0,s.visible=r.visible=!1,i.add(s,r);let o=s.intensity;i.userData.night=a=>{s.visible=r.visible=!!a,s.intensity=o*a,r.material.opacity=a,t.castShadow=!a,t.material.emissive.set(a?16758886:0),t.material.emissiveIntensity=.85*a,t.material.needsUpdate=!0}}var Uh={},Md=()=>{};function Oh(i,t){return i?Uh[i]??(Uh[i]=(()=>{let e=new xa().load(`img/room/${i}.webp`,()=>Md());e.colorSpace=en,e.anisotropy=8;let n={"sweets-frame":[.165,.125,.67,.75],"studio-frame":[.105,.085,.79,.83]}[i];return n&&(e.offset.set(n[0],n[1]),e.repeat.set(n[2],n[3])),e})()):null}var bd=(i,t)=>Mn(128,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.strokeStyle=t,e.lineWidth=5,e.beginPath(),e.moveTo(64,0),e.lineTo(64,s),e.stroke(),e.lineWidth=2.5;for(let r=30;r<s;r+=30)for(let o of[-1,1])e.beginPath(),e.moveTo(64,r),e.lineTo(64+o*60,r-34),e.stroke()}),fo=.47,Zy=.44,$y=i=>i*i,Fh=i=>dd({put:mt,box:Qt,turn:ge,pad:Ui})(i),Cn={rug(){let i=new Lt,t=Ne?Me.rug():Ke("rug",()=>({map:Mn(512,512,(r,o)=>{r.fillStyle="#d9aa6c",r.fillRect(0,0,o,o),r.strokeStyle="#a87438",r.lineWidth=2,r.globalAlpha=.45;for(let a=10;a<256;a+=9)r.beginPath(),r.arc(256,256,a,0,7),r.stroke();r.globalAlpha=1,r.strokeStyle="#fbefd6",r.lineWidth=9,r.setLineDash([26,18]),r.beginPath(),r.arc(256,256,226,0,7),r.stroke()}),roughness:.95})),e=ge([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],t,64),n=e.geometry.attributes.uv,s=e.geometry.attributes.position;for(let r=0;r<n.count;r++)n.setXY(r,.5+s.getX(r)/2,.5+s.getZ(r)/2);return mt(i,e,0,0,0,{ns:1}),e.scale.set(1.5,1,1.05),Ne&&i.add(ne(3,2.1,!0,.4,.1)),i},sofa(){let i=new Lt,t=Ne?Me.cloth(14725756):Ke("sofa",()=>({map:Ih("#dfb27a","#b98549"),roughness:.9})),e=Ne?Me.cloth(16445660):Ke("seat",()=>({map:Ih("#f3e4c8","#d5bd92"),roughness:.9}));mt(i,Qt(2.05,.13,.86,.05,Pe()),0,.17,0);for(let n of[-.85,.85])for(let s of[-.3,.3])mt(i,ge([[0,0],[.05,0,.02],[.06,.12,.01],[0,.12]],Pe(),20),n,0,s);mt(i,Qt(1.98,.86,.3,.15,t),0,.66,-.3,{r:[-.1,0,0]});for(let n of[-1.03,1.03])mt(i,Qt(.32,.56,.9,.155,t),n,.46,.02);for(let n of[-.44,.44])mt(i,Qt(.86,.2,.68,.085,e),n,fo-.1,.1);for(let n of[-.5,0,.5])mt(i,new Ut(new ni(.03,14,10),t),n,.86,-.155,{t:.007});return mt(i,Ui(.46,.42,.2,Vh()),-.7,.7,.04,{r:[-.22,.25,.12]}),Ne&&i.add(ne(2.3,.95,!1,.6)),mt(i,Ui(.44,.4,.2,Ne?Me.cloth(13595730):oe("#d9704a",.85)),.7,.69,.04,{r:[-.22,-.25,-.12]}),i},table(){let i=new Lt;return Ne&&i.add(ne(.68,.68,!0,.55)),mt(i,ge([[0,0],[.34,0,.03],[.34,.06,.04],[.12,.1,.03],[.075,.17,.03],[.1,.3,.05],[.07,.44,.03],[.12,.53,.02],[0,.53]],Pe()),0,0,0),mt(i,ge([[0,.53],[.56,.53,.03],[.56,.61,.03],[0,.61]],Pe(),56),0,0,0),i},snack(){let i=new Lt;mt(i,ge([[0,0],[.17,0,.02],[.26,.03,.01],[.25,.037,.01],[.16,.015],[0,.015]],oe("#f6ecd6",.4)),0,0,0,{t:.007});let t=new Lt;t.userData.live=!0,uo(t,0,0,0,"#f7eedb"),t.position.set(-.09,.018,.03),i.add(t),i.userData.cup=t;let e=(n,s,r)=>{let c=[],h=[[0,0]];for(let g=0;g<=8;g++){let v=-.42+.84*g/8;h.push([Math.cos(v)*.23,Math.sin(v)*.23])}for(let g=1;g<h.length-1;g++)c.push(h[0],h[g+1],h[g]);let f=[];for(let g of c)f.push(g[0],s,g[1]);for(let g=0;g<h.length;g++){let v=h[g],m=h[(g+1)%h.length];f.push(v[0],0,v[1],v[0],s,v[1],m[0],0,m[1],m[0],0,m[1],v[0],s,v[1],m[0],s,m[1])}let d=new Re;d.setAttribute("position",new me(f,3)),d.computeVertexNormals();let u=new Ut(d,oe(r,.8));u.material.side=xe,mt(i,u,0,.018+n,-.02,{nl:1,r:[0,-.5,0]})};return e(0,.035,"#f2c65c"),e(.035,.03,"#fff6e6"),e(.065,.035,"#f2c65c"),e(.1,.022,"#fff6e6"),mt(i,new Ut(new ni(.03,16,12),oe("#dc4638",.35)),.13,.168,.05,{t:.006}),i},shelf(){let i=new Lt,t=.98,e=1.95,n=.4;mt(i,Qt(t,e,.05,.02,kh()),0,e/2+.08,-n/2+.03);for(let r of[-1,1])mt(i,Qt(.08,e,n,.035,Pe()),r*(t/2-.04),e/2+.08,0);for(let r of[.12,.76,1.38,e+.04])mt(i,Qt(t-.02,.08,n,.035,Pe()),0,r,0);for(let r of[-.36,.36])mt(i,Qt(.12,.1,.2,.03,Pe()),r,.05,.05);let s=-.36;for(let[r,o,a]of[[.1,.36,"#8a9d5f"],[.11,.42,"#d9785a"],[.1,.37,"#f1e4c8"],[.1,.32,"#8a9d5f"],[.07,.28,"#f1e4c8"]])mt(i,Qt(r,o,.24,.015,oe(a)),s+r/2,1.42+o/2,.02,{t:.008}),s+=r+.006;return mt(i,ge([[0,0],[.075,0,.02],[.08,.16,.03],[.055,.19,.01],[.06,.23,.01],[0,.23]],oe("#f6ecd6",.45),24),.3,1.42,.02,{t:.008}),uo(i,-.28,.8,.04,"#f6ecd6",1.35),uo(i,-.02,.8,.04,"#d9785a",1.35),["#f1e4c8","#e3cfa6","#8a9d5f"].forEach((r,o)=>mt(i,Qt(.26,.062,.2,.012,oe(r)),.27,.835+o*.066,.03,{t:.008})),Ne?(i.add(ne(1,.42,!1,.6)),sv(i)):mt(i,Qt(.56,.3,.26,.07,Ke("bsk",()=>({map:Ih("#d49a55","#8f5a26")}))),0,.31,.03),i},window(i,t=Pe()){let e=new Lt,n=1.45,s=1.5,r=.13,o=Oh(i),a=Ne?new Ut(new Je(n-.1,s-.1),new Fe({map:o||co(!1),toneMapped:!1})):new Ut(new Je(n-.1,s-.1),new Fe({map:Mn(256,256,(c,l,h)=>{let f=c.createLinearGradient(0,0,0,h);f.addColorStop(0,"#9fd4f3"),f.addColorStop(1,"#dff2fb"),c.fillStyle=f,c.fillRect(0,0,l,h),c.fillStyle="#fff";for(let[d,u,g]of[[60,70,18],[82,62,24],[106,72,18],[170,150,18],[194,142,25],[220,152,17]])c.beginPath(),c.arc(d,u,g,0,7),c.fill()})}));a.position.set(0,s/2,.012),e.add(a),e.userData.night=c=>{nv(e)||a.material.color.set(c?3491196:16777215)},e.userData.real=Ne,Ne&&Hh.sweets.view(e,a,o);for(let c of[-1,1])mt(e,Qt(r,s,.13,.045,t),c*(n/2-r/2),s/2,.05);for(let c of[r/2,s-r/2])mt(e,Qt(n,r,.13,.045,t),0,c,.05);return mt(e,Qt(.075,s-.1,.09,.03,t),0,s/2,.05),mt(e,Qt(n-.1,.075,.09,.03,t),0,s/2,.052),mt(e,Qt(n+.2,.1,.26,.04,t),0,-.03,.1),e},frame(i,t=Pe()){let e=new Lt;if(Ne){let a=ne(.8,1,!1,.3,.09);a.rotation.set(0,0,0),a.position.set(.02,-.04,.004),e.add(a)}let n=.8,s=1,r=.11,o=new Ut(new Je(n-.1,s-.1),new xn({roughness:.9,map:Oh(i)||Mn(280,360,(a,c,l)=>{a.fillStyle="#f8edd6",a.fillRect(0,0,c,l),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#f1e6cb",a.beginPath(),a.ellipse(136,272,98,20,0,0,7),a.fill(),a.stroke(),a.beginPath(),a.arc(205,205,30,0,7),a.lineWidth=24,a.stroke(),a.strokeStyle="#d9643f",a.lineWidth=11,a.stroke(),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#d9643f",a.beginPath(),a.moveTo(62,166),a.lineTo(206,166),a.bezierCurveTo(206,240,180,266,134,266),a.bezierCurveTo(88,266,62,240,62,166),a.fill(),a.stroke(),a.fillStyle="#6a3a1c",a.beginPath(),a.ellipse(134,166,72,14,0,0,7),a.fill(),a.stroke(),a.lineWidth=9,a.lineCap="round";for(let h of[112,152])a.beginPath(),a.moveTo(h,132),a.bezierCurveTo(h-22,112,h+22,98,h,76),a.stroke()})}));o.position.z=.02,e.add(o);for(let a of[-1,1])mt(e,Qt(r,s,.08,.03,t),a*(n/2-r/2),0,.04);for(let a of[-1,1])mt(e,Qt(n,r,.08,.03,t),0,a*(s/2-r/2),.04);return e},lamp(){let i=new Lt;mt(i,ge([[0,0],[.2,0,.03],[.2,.05,.03],[.05,.09,.02],[.03,.13,.02],[.027,1.45],[0,1.45]],Pe(),32),0,0,0),Ne&&i.add(ne(.4,.4,!0,.55,.14));let t=ge([[.27,1.38],[.17,1.8],[.155,1.8],[.255,1.38],[.27,1.38]],(Ne?Me.cloth(16510678):oe("#f7e8cc",.85)).clone(),40);return mt(i,t,0,0,0),t.userData.live=!0,t.material.side=xe,Nh(i,t,Ne),i},plant(i){let t=new Lt;Ne&&t.add(ne(.44,.44,!0,.6)),i?i.pot(t):mt(t,ge([[0,0],[.16,0,.03],[.215,.32],[.25,.32,.02],[.25,.42,.03],[.2,.42,.01],[.19,.38],[0,.38]],oe(Ne?"#bf7a55":"#cd7340",.8),36),0,0,0);let e=i?i.leaf():Ke("leaf",()=>({map:bd("#86a058","#b5c981"),roughness:.55}));for(let[n,s,r,o]of[[0,.1,1,.36],[1.3,.62,.66,.31],[2.9,.6,.7,.31],[4.3,.66,.64,.3],[5.4,.5,.72,.3]]){let l=[],h=[],f=[];for(let v of[1,-1])for(let m=0;m<=16;m++)for(let p=0;p<=8;p++){let x=m/16,y=p/8*2-1,_=o/2*Math.pow(Math.sin(Math.PI*Math.pow(x,.78)),.85)+.012*(1-x),L=s*(.35+x*.9),C=.01*Math.sqrt(Math.max(0,1-y*y));l.push(_*y,r*x*Math.cos(L*.8),r*x*Math.sin(L)*.9+.1*y*y*_*4*.5+v*C),h.push(p/8,x)}let d=9,u=17*d;for(let v=0;v<2;v++)for(let m=0;m<16;m++)for(let p=0;p<8;p++){let x=v*u+m*d+p;v?f.push(x,x+d,x+1,x+1,x+d,x+d+1):f.push(x,x+1,x+d,x+1,x+d+1,x+d)}let g=new Re;g.setAttribute("position",new me(l,3)),g.setAttribute("uv",new me(h,2)),g.setIndex(f),g.computeVertexNormals(),mt(t,new Ut(g,e),0,.36,0,{r:[0,n,0],t:.009})}return t}},Sd=()=>Ke("gold",()=>({color:16171086,roughness:.27,metalness:.22,emissive:8012800,emissiveIntensity:.35})),Ha=(i,t,e)=>{let n=i*.52,s=Math.PI/5,r=10,o=60,a=[],c=[];for(let f of[1,-1])for(let d=0;d<=r;d++)for(let u=0;u<=o;u++){let g=u/o*Math.PI*2,v=Math.abs((g/(2*s)+.5)%1-.5)*2*s,m=Math.min(s,Math.sqrt(v*v+.016)),p=i*n*Math.sin(s)/(i*Math.sin(m)+n*Math.sin(s-m)),x=Math.sin(d/r*Math.PI/2);a.push(Math.sin(g)*p*x,Math.cos(g)*p*x,f*t*Math.cos(d/r*Math.PI/2))}let l=(r+1)*(o+1);for(let f=0;f<2;f++)for(let d=0;d<r;d++)for(let u=0;u<o;u++){let g=f*l+d*(o+1)+u,v=g+o+1;f?c.push(g,g+1,v,g+1,v+1,v):c.push(g,v,g+1,g+1,v,v+1)}let h=new Re;return h.setAttribute("position",new me(a,3)),h.setAttribute("uv",new me(new Float32Array(a.length/3*2),2)),h.setIndex(c),h.computeVertexNormals(),new Ut(h,e)},pn=(i,t,e=20)=>new Ut(new ni(i,e,Math.round(e*.7)),t),Ga=(i,t,e,n,s,r,o)=>{for(let a=0;a<s;a++){let c=a/s*6.283+.4,l=a%2?.75:.35,h=pn(1,oe(o,.55),12);h.scale.set(r*.26,r*.5,r*.07);let f=new Lt;h.position.y=r*.5,f.add(h),h.castShadow=h.receiveShadow=!0,f.position.set(t,e,n),f.rotation.set(0,c,0);let d=new Lt;d.rotation.x=l,f.remove(h),d.add(h),f.add(d),i.add(f)}},br=(i,t,e,n,s,r,o=.12,a=0)=>{let c=new Lt;c.position.set(t,e,n),c.rotation.set(o*Math.cos(a),0,-o*Math.sin(a)),mt(c,hn([[0,0,0],[.008,s*.5,0],[0,s,0]],.007,oe("#7f9a55"),6));for(let l=0;l<6;l++){let h=l/6*6.283,f=pn(1,oe(r,.7),7);f.scale.set(.034,.012,.022),mt(c,f,Math.cos(h)*.036,s+.008,Math.sin(h)*.036,{r:[0,-h,.25]})}mt(c,pn(.021,oe("#eebb48",.7),8),0,s+.014,0),i.add(c)},Wa=(i,t,e,n=Sd(),s=kh())=>{let r=new Lt;r.position.set(t,.042,.16),r.scale.setScalar(e),mt(r,Qt(.2,.055,.16,.012,s),0,.028,0),mt(r,Qt(.15,.035,.12,.01,s),0,.07,0),mt(r,ge([[0,.085],[.062,.085,.01],[.055,.105,.01],[.018,.135,.02],[.018,.165,.01],[.032,.175,.01],[.03,.19,.01],[.075,.215,.03],[.125,.3,.03],[.133,.4],[.142,.408,.006],[.136,.418,.006],[.122,.41],[.11,.3],[0,.24]],n,36));for(let a of[-1,1])mt(r,hn([[a*.128,.385,0],[a*.185,.4,0],[a*.205,.345,0],[a*.165,.285,0],[a*.1,.262,0]],.0125,n,20));let o=Ha(.042,.012,n);mt(r,o,0,.33,.128,{r:[-.12,0,0]}),i.add(r)},Bh=(i,t)=>{let e=new Lt;for(let s of[-.42,.42])mt(e,hn([[s,0,0],[s,0,.36]],.018,i,4));mt(e,hn([[-.64,0,.36],[0,0,.36],[.64,0,.36]],.028,i,8));for(let s of[-.64,.64])mt(e,pn(.036,i,14),s,0,.36);let n=[[-.42,.62],[0,.92],[.42,.46]].map(([s,r],o)=>{let a=new Lt;return a.userData.live=!0,a.position.set(s,-.02,.36),t(a,r,o),a.rotation.y=[.35,-.25,.5][o],e.add(a),a});return e.userData.wind=0,e.userData.sway=s=>{let r=e.userData.wind;n.forEach((o,a)=>{o.rotation.z=Math.sin(s*.8+a*1.7)*.035+Math.sin(s*4.2+a*.9)*.16*r,o.rotation.y=[.35,-.25,.5][a]+Math.sin(s*.5+a*2.1)*.35+Math.sin(s*2.6+a)*.7*r})},e};Object.assign(Cn,{trophy(){let i=new Lt,t=ne(1.5,.16,!1,.34,.12);t.rotation.set(0,0,0),t.position.set(0,-.05,.004),i.add(t),mt(i,Qt(1.55,.085,.3,.04,Pe()),0,0,.15);for(let e of[-.55,.55])mt(i,Qt(.05,.15,.18,.02,Pe()),e,-.1,.1);return Wa(i,-.48,1.12),Wa(i,-.02,.82),mt(i,ge([[0,0],[.075,0,.02],[.095,.13,.02],[.083,.13,.01],[.075,.11],[0,.11]],oe("#f4ead6",.45),28),.48,.042,.16),Ga(i,.48,.14,.16,7,.21,"#7f9c58"),i},mobile(){return Bh(Pe(),(i,t)=>{mt(i,hn([[0,0,0],[0,-t+.12,0]],.006,kh(),2)),mt(i,Ha(.155,.052,Ke("star",()=>({color:16763733,roughness:.38,emissive:9064960,emissiveIntensity:.38}))),0,-t,0)})},chest(){let i=new Lt,t=1.42,e=.5,n=.42;i.add(ne(t,n,!1,.6));for(let o of[-1,1])for(let a of[-1,1])mt(i,ge([[0,0],[.028,0,.01],[.04,.13],[0,.13]],Pe(),16),o*(t/2-.1),0,a*(n/2-.08));mt(i,Qt(t,e,n,.05,Pe()),0,.12+e/2,0),mt(i,Qt(t+.06,.05,n+.05,.024,Pe()),0,.12+e+.015,0);for(let o of[-1,1])for(let a of[0,1])mt(i,Qt(t/2-.07,e/2-.055,.03,.014,Pe()),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.005),mt(i,pn(.021,oe("#f1e2c4",.4),14),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.035);let s=.12+e+.04;mt(i,ge([[0,0],[.055,0,.02],[.088,.08,.04],[.04,.17,.03],[.05,.21,.01],[.042,.21,.01],[.03,.17],[0,.1]],oe("#8fa7a0",.35),30),-.46,s,.02),br(i,-.47,s+.15,.02,.2,"#fbf3e4",.22,1.2),br(i,-.45,s+.15,.03,.25,"#e79a7c",.1,3.2),br(i,-.46,s+.15,.01,.17,"#fbf3e4",.38,5);let r=new Lt;r.position.set(.42,s,.02),r.rotation.y=.35,mt(r,Qt(.24,.15,.2,.014,oe("#f0dcc0",.8)),0,.075,0),mt(r,Qt(.25,.045,.21,.012,oe("#e8cfae",.8)),0,.165,0),mt(r,Qt(.045,.19,.214,.008,oe("#cf6f50",.6)),0,.096,0);for(let o of[-1,1])mt(r,new Ut(new Ge(.034,.011,8,20),oe("#cf6f50",.6)),o*.036,.205,0,{r:[.5,0,o*.5]});return i.add(r),i},desk(i={}){let t=i.wood||Pe(),e=i.body||oe("#f3ead9",.45),n=i.mic||oe("#6d5140",.45),s=new Lt,r=1.4,o=.62,a=.72;s.add(ne(r,o,!1,.42)),mt(s,Qt(r,.06,o,.028,t),0,a,0);for(let m of[-1,1])for(let p of[-1,1])mt(s,ge([[0,0],[.022,0,.008],[.036,a-.03],[0,a-.03]],i.leg||t,18),m*(r/2-.09),0,p*(o/2-.08));mt(s,Qt(.42,.17,o-.1,.02,t),.42,a-.11,0),mt(s,Qt(.36,.115,.025,.012,t),.42,a-.112,o/2-.045),mt(s,pn(.018,i.knob||oe("#f1e2c4",.4),14),.42,a-.112,o/2-.022);let c=a+.03;mt(s,Qt(.25,.018,.17,.008,e),-.06,c+.009,-.15),mt(s,Qt(.05,.14,.03,.012,e),-.06,c+.07,-.17),mt(s,Qt(.72,.44,.045,.03,e),-.06,c+.3,-.14);let l=Ke("screen"+(i.id||""),()=>({roughness:.35,emissive:16777215,emissiveIntensity:.25,map:Mn(384,224,i.screen||((m,p,x)=>{let y=m.createLinearGradient(0,0,0,x);y.addColorStop(0,"#cfe6df"),y.addColorStop(1,"#f8ecd0"),m.fillStyle=y,m.fillRect(0,0,p,x),m.fillStyle="#a9c487",m.beginPath(),m.ellipse(110,250,190,90,0,0,7),m.fill(),m.fillStyle="#8fb06f",m.beginPath(),m.ellipse(300,260,180,80,0,0,7),m.fill(),m.fillStyle="#fff7e2",m.beginPath(),m.arc(292,62,26,0,7),m.fill(),m.fillStyle="rgba(255,255,255,.88)",m.beginPath(),m.roundRect(22,24,112,120,12),m.fill(),m.fillStyle="#d58a68";for(let _=0;_<4;_++)m.beginPath(),m.roundRect(36,42+_*25,[84,60,74,48][_],9,4),m.fill()}))}));l.emissiveMap=l.map,s.userData.live2=m=>{l.emissiveIntensity=m},mt(s,new Ut(new Je(.66,.38),l),-.06,c+.3,-.1155,{ns:1}),mt(s,Qt(.4,.018,.14,.008,i.body||oe("#f3ead9",.5)),-.08,c+.009,.11);let h=Ke("keys"+(i.id||""),()=>({roughness:.6,map:Mn(256,96,(m,p,x)=>{m.fillStyle=i.keys?.[0]||"#e6d9c0",m.fillRect(0,0,p,x);for(let y=0;y<4;y++)for(let _=0;_<12;_++)m.fillStyle=(_*7+y*3)%11===0?i.keys?.[1]||"#a9bd86":i.keys?.[2]||"#fffaf0",m.beginPath(),m.roundRect(5+_*20.7,5+y*22.6,17,18,4),m.fill()})}));mt(s,new Ut(new Je(.375,.118),h),-.08,c+.0195,.11,{r:[-Math.PI/2,0,0],ns:1}),mt(s,Qt(.055,.026,.085,.013,i.body||oe("#fffaf0",.4)),.2,c+.013,.12),mt(s,ge([[0,0],[.068,0,.01],[.068,.018,.008],[.012,.028,.01],[.009,.17],[0,.17]],n,28),-.5,c,.08);let f=new Lt;if(f.position.set(-.5,c+.235,.08),f.rotation.set(-.3,.5,0),mt(f,ge([[0,-.085],[.034,-.08,.01],[.036,.012],[0,.012]],n,26)),mt(f,ge([[.04,.01],[.042,.022,.004],[.036,.022]],i.gold||Sd(),26)),mt(f,ge([[0,.088],[.028,.082,.02],[.039,.05,.02],[.036,.022],[0,.022]].reverse(),Ke("mesh",()=>({color:14273976,roughness:.4,metalness:.4})),26)),s.add(f),i.mug){let m=new Lt;i.mug(m),m.position.set(.34,c,.1),s.add(m)}else uo(s,.34,c,.1,"#d9785a",.95);let d=oe("#fff3dc",.6).clone();mt(s,ge([[0,0],[.06,0,.01],[.064,.022,.006],[.05,.026]],i.gold||t,28),.54,c,-.12);let u=ge(Array.from({length:19},(m,p)=>{let x=p/18*Math.PI,y=-Math.cos(x);return[Math.sin(x)*.092*(1-.13*y),.125+y*.118]}),d,30);mt(s,u,.54,c+.012,-.12);let g=new Ms(16760954,3.2,6,1.6),v=Rh(.95);return g.position.set(.54,c+.3,.12),v.position.set(.54,c+.13,-.12),g.visible=v.visible=!1,s.add(g,v),s.userData.night=m=>{g.visible=v.visible=!!m,g.intensity=3.4*(m||0),v.material.opacity=m,d.emissive.set(m?16761466:0),d.emissiveIntensity=.95*(m||0),l.emissiveIntensity=m===1?.5:.25},s},chair(){let i=new Lt,t=Me.cloth(11911311);i.add(ne(.44,.44,!0,.5,.16));for(let e of[-1,1])for(let n of[-1,1])mt(i,hn([[e*.2,0,n*.2],[e*.15,.42,n*.15]],.021,Pe(),4));mt(i,ge([[0,.4],[.235,.4,.02],[.24,.445,.02],[0,.445]],Pe(),40)),mt(i,ge([[0,.44],[.2,.44,.02],[.222,.475,.03],[.19,.505,.03],[0,.512]],t,40));for(let e of[-.13,0,.13])mt(i,hn([[e,.43,.19],[e*1.12,.8,.265]],.013,Pe(),4));mt(i,hn([[-.215,.8,.2],[-.12,.815,.262],[0,.82,.28],[.12,.815,.262],[.215,.8,.2]],.032,Pe(),24));for(let e of[-1,1])mt(i,pn(.032,Pe(),12),e*.215,.8,.2);return i},bed(){let i=Pe(),t=Me.cloth(16512230);return Fh({frame:i,leg:i,quilt:Vh(),uv:[1.12,1.12],fold:Me.cloth(16182486),linen:t,pillow:t,head(e){for(let n of[-.55,.55])mt(e,ge([[0,0],[.036,0,.01],[.04,1.04],[0,1.04]],i,22),n,0,-.93),mt(e,pn(.052,i,18),n,1.07,-.93);mt(e,hn([[-.55,.93,-.93],[-.28,1.02,-.93],[0,1.05,-.93],[.28,1.02,-.93],[.55,.93,-.93]],.036,i,30)),mt(e,Qt(1.1,.07,.045,.018,i),0,.5,-.93);for(let n=-3;n<=3;n++)mt(e,hn([[n*.138,.5,-.93],[n*.138,1.04-$y(n)*.013,-.93]],.017,i,4))},foot(e){for(let n of[-.55,.55])mt(e,ge([[0,0],[.034,0,.01],[.036,.55],[0,.55]],i,20),n,0,.93),mt(e,pn(.044,i,16),n,.575,.93);mt(e,Qt(1.1,.065,.045,.018,i),0,.5,.93),mt(e,Qt(1.1,.055,.04,.016,i),0,.32,.93)},extra(e){mt(e,Ui(.36,.3,.15,Me.cloth(13595730)),.2,Zy+.17,-.43,{r:[-1.02,0,.18]})}})},stool(i=13595730,t=Pe()){let e=new Lt;e.add(ne(.4,.4,!0,.55,.16));for(let n=0;n<3;n++){let s=n/3*6.283+.5;mt(e,hn([[Math.cos(s)*.19,0,Math.sin(s)*.19],[Math.cos(s)*.13,.32,Math.sin(s)*.13]],.022,t,4))}return mt(e,ge([[0,.3],[.215,.3,.02],[.22,.335,.02],[0,.335]],t,36)),mt(e,ge([[0,.33],[.2,.33,.03],[.228,.375,.03],[.19,.43,.05],[0,.44]],Me.cloth(i),40)),mt(e,pn(.017,oe("#f1e2c4",.6),12),0,.438,0),e},stool2(){return Cn.stool(15786694)},nook(i){let t=new Lt,[e,n]=i?.nook||[13620651,16050898];t.add(ne(1.5,1.18,!0,.32,.1));let s=ge([[0,0],[1,0,.01],[1,.022,.01],[0,.022]],Me.cloth(e),64);mt(t,s,0,0,0,{ns:1}),s.scale.set(.76,1,.6);let r=new Ut(new Ge(1,.022,8,72),Me.cloth(n));if(mt(t,r,0,.02,0,{r:[Math.PI/2,0,0],ns:1}),r.scale.set(.75,.59,1),i)i.cushion(t);else{let f=Ui(.64,.52,.27,Me.cloth(10334836)),d=f.geometry.attributes.position;for(let u=0;u<d.count;u++){let g=d.getX(u),v=d.getY(u),m=Math.hypot(g,v);d.setZ(u,d.getZ(u)*(1-.45*Math.exp(-m*m/.006))*(1+.05*Math.sin(Math.atan2(v,g)*8)*Math.exp(-m*m/.03)))}f.geometry.computeVertexNormals(),mt(t,f,-.24,.145,-.04,{r:[-Math.PI/2,0,.35]}),mt(t,pn(.027,oe("#f1e2c4",.5),14),-.24,.222,-.04).scale.y=.6}let o=.025;[["#d9785a",.26,.19,.1],["#f1e4c8",.25,.18,-.15],["#8a9d5f",.22,.16,.22]].forEach(([f,d,u,g])=>{let v=new Lt;v.position.set(.42,o,-.18),v.rotation.y=g,mt(v,Qt(d,.042,u,.008,oe(f)),0,.021,0),mt(v,Qt(d-.012,.03,u-.004,.003,oe("#fbf4e4",.9)),.008,.021,.004),t.add(v),o+=.043});let a=new Lt;a.userData.live=!0,t.userData.book=a,a.position.set(.26,.026,.24),a.rotation.y=-.35;let c=Ke("page",()=>({roughness:.9,side:xe,map:Mn(256,192,(f,d,u)=>{f.fillStyle="#fdf6e6",f.fillRect(0,0,d,u),f.fillStyle="#bcd3a0",f.beginPath(),f.ellipse(64,170,70,46,0,0,7),f.fill(),f.fillStyle="#f0c14f",f.beginPath(),f.arc(88,56,18,0,7),f.fill(),f.fillStyle="#d9785a",f.fillRect(40,104,34,28),f.beginPath(),f.moveTo(34,106),f.lineTo(57,82),f.lineTo(80,106),f.fill(),f.fillStyle="#b9a48a";for(let g=0;g<6;g++)f.fillRect(150,44+g*20,[80,72,84,60,78,40][g],5)})}));mt(a,Qt(.36,.012,.25,.005,oe("#d9785a")),0,.006,0);let l=new Je(.34,.235,24,1),h=l.attributes.position;for(let f=0;f<h.count;f++){let d=Math.abs(h.getX(f))/.17;h.setZ(f,.028*Math.sqrt(d)*(1.25-d*.75))}return l.computeVertexNormals(),mt(a,new Ut(l,c),0,.014,0,{r:[-Math.PI/2,0,0]}),t.add(a),t},yarn(){let i=new Lt,t=Me.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=xe,i.add(ne(.42,.42,!0,.55,.14)),mt(i,ge([[0,0],[.17,0,.03],[.225,.25],[.205,.25],[.155,.03],[0,.03]],t,44)),mt(i,new Ut(new Ge(.216,.018,10,52),Me.basket()),0,.252,0,{r:[Math.PI/2,0,0]});let e=n=>Ke("yarn"+n,()=>({color:n,roughness:1,bumpScale:3,bumpMap:Mn(128,128,(s,r,o)=>{s.fillStyle="#777",s.fillRect(0,0,r,o),s.lineWidth=3;for(let a=-20;a<40;a++)s.strokeStyle=a&1?"#fff":"#222",s.beginPath(),s.moveTo(a*8,0),s.lineTo(a*8+64,o),s.stroke()},2,2)}));return[[-.075,.235,.05,.115,"#d98a6c"],[.09,.225,.055,.105,"#f3e6cc"],[.01,.24,-.085,.11,"#98ab70"]].forEach(([n,s,r,o,a],c)=>mt(i,pn(o,e(a),24),n,s,r,{r:[c,c*2,.4]})),i},flowers(i={}){let t=i.wood||Pe(),e=new Lt,n=.86,s=.32,r=.24;e.add(ne(n,s,!1,.55));for(let o of[-1,1])for(let a of[.06,.175])mt(e,Qt(n,.105,.03,.012,t),0,a+.02,o*(s/2-.015));for(let o of[-1,1])for(let a of[.06,.175])mt(e,Qt(.03,.105,s-.05,.012,t),o*(n/2-.03),a+.02,0);return mt(e,Qt(n-.07,.03,s-.06,.01,i.soil||oe("#6b4a33",1)),0,r-.045,0,{ns:1}),i.bloom?i.bloom(e):[[-.27,"#fbf3e4"],[0,"#e79a7c"],[.27,"#f3d27a"]].forEach(([o,a],c)=>{Ga(e,o,.19,0,8,.2,c%2?"#8aa562":"#7a9853");for(let l=0;l<4;l++)br(e,o+[-.05,.06,.02,-.03][l],.2,[.03,.05,-.05,-.06][l],.19+l*.028+c%2*.02,a,.3,l*1.6+c)}),e}});var Hh={sweets:od({bed:Fh,pad:Ui,desk:i=>Cn.desk(i),flowers:i=>Cn.flowers(i),sprig:Ga,flower:br,put:mt,box:Qt,turn:ge,tube:hn,ball:pn,star:Ha,mat:Ke,col:oe,tex:Mn,cup1:Wa,lampOn:Nh,hang:Bh,picture:Oh}),studio:ad({bed:Fh,desk:i=>Cn.desk(i),flowers:i=>Cn.flowers(i),sprig:Ga,flower:br,put:mt,box:Qt,turn:ge,tube:hn,ball:pn,star:Ha,pad:Ui,mat:Ke,col:oe,tex:Mn,cup1:Wa,lampOn:Nh,hang:Bh,leafTex:bd,plant:i=>Cn.plant(i),window:(i,t)=>Cn.window(i,t),frame:(i,t)=>Cn.frame(i,t)})},Jy=/^art-(mic|moon)$/,Xa=(i,t)=>Hh[(i?.[t]||"").split("-")[0]],Ky={nook:"cushion",yarn:"cushion",stool:"table",stool2:"table",desk:"shelf",chair:"shelf",chest:"trophy",flowers:"plant",bed:"sofa",fridge:"trophy",kitchen:"trophy",tv:"shelf",washer:"plant"},yd=pd({put:mt,box:Qt,turn:ge,tube:hn,ball:pn,mat:Ke,col:oe,tex:Mn,wood:Pe,pad:Ui}),jy=(i,t)=>{let e=Ky[i]||i,n=Xa(t,e),s=t?.[e]||"";if(yd[i])return yd[i](n?s.split("-")[0]:"");if(i==="nook")return Cn.nook(n);if(/^stool/.test(i)){let r=n?.stool;return r?Cn.stool(r[i==="stool"?0:1],n.stoolLeg()):Cn[i]()}return i==="window"?(n||Cn).window(/^out-/.test(t?.out)?t.out:""):i==="frame"?n?n.frame(s):Jy.test(s)?Hh.studio.frame(s):Cn.frame(/^art-/.test(s)?s:""):(n?.[i]||Cn[i])()},Di=2.95,vd=(i,t,e,n)=>{let s=i/2,r=t/2;return{W:i,D:t,me:[e+.05,.85],place:{rug:[e,0,n,0],sofa:[e-.2,0,-r+.6,0],table:[s-1,0,.45,0],snack:[s-1,.61,.45,.5],shelf:[-s+.23,0,-.35,Math.PI/2],window:[e-.2,1.25,-r,0],frame:[-s,1.75,1.05,Math.PI/2],lamp:[e+1.4,0,-r+.45,0],plant:[-s+.72,0,-r+.6,.4]}}},oi={now:{W:4.8,D:4.8,me:[-.05,1],place:{rug:[.25,0,.55,0],sofa:[.45,0,-1.8,0],table:[1.62,0,-.35,0],snack:[1.62,.61,-.35,.5],shelf:[-2.17,0,-.55,Math.PI/2],window:[.45,1.25,-2.4,0],frame:[-2.4,1.75,.95,Math.PI/2],lamp:[2.02,0,-1.95,0],plant:[-1.68,0,-1.88,.4]}},a:vd(6.4,4.8,-.3,.45),b:vd(7.2,5.4,-.3,.45)};oi.home={...oi.b,place:{...oi.b.place,bed:[-2.95,0,-1.64,0],sofa:[-.12,0,-2.1,0],window:[-.12,1.25,-2.7,0],lamp:[1.38,0,-2.25,0],shelf:[-3.37,0,.17,Math.PI/2],frame:[-3.6,1.75,1.3,Math.PI/2],plant:[-1.82,0,-2.11,.4],trophy:[2.5,1.52,-2.7,0],mobile:[-2.05,2.62,-2.7,0],chest:[2.5,0,-2.44,0],desk:[-3.24,0,1.42,Math.PI/2],chair:[-2.6,0,1.4,Math.PI/2],stool:[2.02,0,1.34,0],stool2:[3.2,0,-.44,.6],nook:[.35,0,2.02,.1],yarn:[1.42,0,2.32,.4],flowers:[2.98,0,2.42,0],fridge:[1.71,0,-2.38,0],kitchen:[2.76,0,-2.38,0],tv:[-3.37,0,.06,Math.PI/2],washer:[-1.96,0,-2.38,0]}};oi.home.life={out:["shelf","plant","chest"],place:{sofa:[-.44,0,-2.1,0],window:[-.44,1.25,-2.7,0],lamp:[1.05,0,-2.36,0],trophy:[2.68,1.8,-2.7,0]}};var Qy=oi.now.place;function xd(i){let t=new Map,e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=r=>{for(let o of r.children)if(!o.userData.live)if(o.isMesh&&!o.material.transparent&&!o.children.length){let a=o.material.uuid+o.castShadow;(t.get(a)??t.set(a,[]).get(a)).push(o)}else s(o)};s(i);for(let r of t.values()){if(r.length<2)continue;let o=r.map(c=>{let l=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(let h in l.attributes)["position","normal","uv"].includes(h)||l.deleteAttribute(h);return l.applyMatrix4(n.clone().multiply(c.matrixWorld))}),a=new Ut(gd(o),r[0].material);a.castShadow=r[0].castShadow,a.receiveShadow=!0,r.forEach(c=>c.removeFromParent()),e.push(a)}e.forEach(r=>i.add(r))}function tv(i,t){let e=new Lt;i?i(e,-.06):uo(e,0,-.06,0,"#f7eedb");let n=new Lt,s=oe("#d9785a");for(let u of[-1,1]){let g=new Lt;g.rotation.z=u*.22,mt(g,Qt(.155,.012,.2,.004,s),u*.078,0,0),mt(g,Qt(.146,.016,.188,.004,oe("#fdf6e6",.9)),u*.075,.012,0),n.add(g)}let r=new Lt;mt(r,Qt(.142,.003,.184,.001,oe("#fdf6e6",.9)),.073,0,0),r.position.y=.022,n.add(r),n.userData.page=r;let o=new Lt,a=oe("#8fa7a0",.4);mt(o,ge([[0,0],[.078,0,.02],[.085,.11,.02],[.07,.125,.01],[.06,.12],[0,.1]],a,28),0,-.06,0),mt(o,hn([[0,-.03,.07],[0,.02,.15],[0,.09,.21]],.014,a,10)),mt(o,ge([[0,0],[.036,.012,.004],[.034,.02],[0,.02]],a,18),0,.088,.208,{r:[.75,0,0]}),mt(o,hn([[0,.055,.05],[0,.14,.02],[0,.13,-.09],[0,.01,-.082]],.011,a,18)),o.userData.tip=[0,.1,.225];let c=new Lt,l=Ke("ladle",()=>({color:12896463,roughness:.3,metalness:.6}));mt(c,hn([[0,0,-.12],[0,0,.2],[0,-.02,.42],[0,-.16,.56]],.016,l,20)),mt(c,hn([[0,0,-.2],[0,0,.02]],.026,Pe(),6));let h=ge([[0,0],[.055,.012,.01],[.075,.055],[.066,.055],[.048,.02],[0,.012]],l,24);h.material.side=xe,mt(c,h,0,-.21,.575);let f=new Lt;mt(f,ge([[0,-.1],[.03,-.085,.01],[.085,.02,.04],[.06,.075,.03],[0,.085]],oe("#e2495a",.4),26));for(let u=0;u<5;u++){let g=u*1.257;mt(f,pn(.028,oe("#7fae57",.7),10),Math.cos(g)*.035,.085,Math.sin(g)*.035).scale.set(1.2,.4,.8)}for(let u=0;u<10;u++){let g=u*2.4;mt(f,pn(.007,oe("#fbe3a8",.6),6),Math.cos(g)*.07,-.03+u%4*.022,Math.sin(g)*.07,{ns:1})}let d=new Lt;return mt(d,Ui(.62,.52,.3,{sweets:()=>Me.cloth(15968696),studio:()=>Me.cloth(3819120)}[t]?.()||Vh())),{cup:e,book:n,can:o,ladle:c,berry:f,cushion:d}}function ev(i,t,e){let n=new Lt,s=Xa(e,"wall"),r=Xa(e,"floor"),o=r?r.skirt():Pe(),a=s?s.wall():Ne?Me.wall():oe("#f4e0be",.95),c=r?r.floor():Ne?Me.floor():Ke("floor",()=>({roughness:.7,map:Mn(1024,1024,(v,m,p)=>{let y=p/13;for(let _=0;_<13;_++){let L=-ji()*300;for(;L<m;){let C=300+ji()*200;v.save(),v.beginPath(),v.rect(L,_*y,C,y),v.clip(),v.translate(L,_*y),zh(v,C,y,["#e6b97d","#e0b073","#ebc28a"][ji()*3|0],"#b67e40",7),v.restore(),v.strokeStyle="#a9713a",v.lineWidth=2.5,v.strokeRect(L,_*y,C,y),L+=C}}})})),l=.12,h=Qt(i+l,.16,t+l,.03,c);mt(n,h,-l/2,-.08,-l/2);let f=h.geometry.attributes.uv,d=h.geometry.attributes.position;for(let v=0;v<f.count;v++)f.setXY(v,d.getX(v)/5+.5,d.getZ(v)/5+.5);let u=Qt(i+l,Di,l,.03,a),g=Qt(l,Di,t+l,.03,a);if(mt(n,u,-l/2,Di/2-.001,-t/2-l/2),mt(n,g,-i/2-l/2,Di/2-.001,-l/2),s)for(let[v,m]of[[u,"getX"],[g,"getZ"]]){let p=v.geometry.attributes.uv,x=v.geometry.attributes.position;for(let y=0;y<p.count;y++)p.setXY(y,x[m](y)/1.2,x.getY(y)/Di+.5)}if(mt(n,Qt(i,.14,.05,.02,o),0,.07,-t/2+.02,{t:.008}),mt(n,Qt(.05,.14,t,.02,o),-i/2+.02,.07,0,{t:.008}),Ne&&iv(n,i,t),Ne){let v=ne(i+.3,t+.3,!1,.34,.9);v.position.set(-.05,-.156,.12),n.add(v)}return n}function wd(i=!1,t=["now"],e=null,n){Ne=i,Md=n||(()=>{});let s=new Lt,r={};for(let l of t)s.add(r[l]=ev(oi[l].W,oi[l].D,e));let o={};for(let l in oi[t[0]].place)s.add(o[l]=jy(l,e));let a=i?tv(Xa(e,"snack")?.mug,(e?.sofa||"").split("-")[0]):null;if(Ne=!1,i)for(let l in o)xd(o[l]);if(i)for(let l in r)xd(r[l]);let c=l=>{for(let h in r)r[h].visible=h===l;for(let h in o){let[f,d,u,g]=oi[l].place[h];o[h].position.set(f,d,u),o[h].rotation.y=g}};return c(t[0]),{g:s,it:o,sh:r,hand:a,size:c,night(l){for(let h in o)o[h].userData.night?.(h==="window"?+l:Math.max(0,+l))},sway(l){for(let h in o)o[h].userData.sway?.(l)}}}var nv=i=>i.userData.real;function iv(i,t,e){let n=document.createElement("canvas");n.width=4,n.height=64;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,64);r.addColorStop(0,"rgba(60,36,20,0)"),r.addColorStop(.6,"rgba(60,36,20,.10)"),r.addColorStop(1,"rgba(60,36,20,.34)"),s.fillStyle=r,s.fillRect(0,0,4,64);let o=new Dn(n);o.colorSpace=en;let a=new Fe({map:o,transparent:!0,depthWrite:!1,side:xe}),c=(d,u,g,v)=>{let m=new Ut(new Je(d,u),a);m.position.set(...g),m.rotation.set(...v),m.renderOrder=1,i.add(m)},l=.55,h=Math.PI/2,f=.02;c(t,l,[0,.003,-e/2+l/2-f],[h,0,0]),c(e,l,[-t/2+l/2-f,.0035,0],[h,0,h]),c(Di,l,[-t/2+l/2-f,Di/2,-e/2+.003],[0,0,-h]),c(Di,l,[-t/2+.003,Di/2,-e/2+l/2-f],[h,-h,0])}function sv(i){let t=Me.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=xe;let e=ge([[0,0],[.2,0,.03],[.255,.27],[.235,.27],[.185,.03],[0,.03]],t,48);mt(i,e,0,.16,.03),e.scale.set(1.12,1,.6);let n=Me.basket(),s=new Ut(new Ge(.248,.019,10,60),n);mt(i,s,0,.43,.03,{r:[Math.PI/2,0,0]}),s.scale.set(1.12,.6,1);for(let r of[-1,1])mt(i,hn([[r*.285,.42,-.05],[r*.3,.5,-.02],[r*.3,.5,.07],[r*.285,.42,.1]],.014,n),0,0,0)}var Gh=2.79;function Ed(i,t,e,n){if(!i)return ne(.62,.42,!0,.62,.2);let s=e/Gh,r=t.g.position;i.scale.setScalar(s*1.25),i.rotation.z=t.g.rotation.y,i.position.set(r.x,n?fo+.012:.036,r.z+(n?.12*s:0))}var{sin:Sr,cos:Ts,hypot:po,max:Vn,min:wr,abs:Td,PI:qa}=Math,Qi={rug:"ラグ",sofa:"ソファ",table:"お茶のテーブル",shelf:"本棚",window:"窓",frame:"額の絵",lamp:"フロアランプ",plant:"観葉植物",trophy:"トロフィー棚",mobile:"星のモビール",chest:"チェスト",desk:"配信デスク",chair:"いす",stool:"赤いスツール",stool2:"白いスツール",nook:"絵本コーナー",bed:"ベッド",yarn:"毛糸のかご",flowers:"お花の木箱",fridge:"冷蔵庫",kitchen:"キッチン",tv:"テレビ",washer:"洗濯機"},Za={fridge:1,kitchen:1,tv:1,washer:1},Ye={window:1,frame:1,trophy:1,mobile:1},As={rug:1},$a={rug:1,nook:1},Ja={snack:"table"},Er={table:[.56,.56],stool:[.23,.22],stool2:[.23,.22],lamp:[.27,.2],plant:[.36,.27],yarn:[.23,.22],chair:[.25,.25]},Ya={rug:[1.5,1.05],nook:[.76,.6]},rv=2.95;function Ad(i,{W:t,D:e}){let n={},s=new de,r=new de,o=new dn;for(let y in i){let _=i[y],L=n[y]=new dn;_.updateMatrixWorld(!0),s.copy(_.matrixWorld).invert(),_.traverse(C=>{C.isMesh&&!C.material.transparent&&(C.geometry.boundingBox??C.geometry.computeBoundingBox(),L.union(o.copy(C.geometry.boundingBox).applyMatrix4(r.multiplyMatrices(s,C.matrixWorld))))})}let a=(y,_,L)=>Array.from({length:L},(C,P)=>[Ts(P/L*2*qa)*y,Sr(P/L*2*qa)*_]),c=Object.fromEntries(Object.keys(i).map(y=>{let _=n[y];return[y,Er[y]?a(Er[y][0],Er[y][0],16):Ya[y]?a(...Ya[y],24):[[_.min.x,_.min.z],[_.max.x,_.min.z],[_.max.x,_.max.z],[_.min.x,_.max.z]]]})),l=Object.fromEntries(Object.keys(i).map(y=>{let _=n[y];return[y,Er[y]||Ya[y]?c[y]:[[_.min.x,_.min.z],[_.max.x,_.min.z],[_.max.x,_.max.z],[_.min.x,_.max.z]]]}));l.plant=[[n.plant.min.x,n.plant.min.z],[n.plant.max.x,n.plant.min.z],[n.plant.max.x,n.plant.max.z],[n.plant.min.x,n.plant.max.z]];let h=Object.fromEntries(Object.keys(i).map(y=>[y,[{f:c[y],a:n[y].min.y,b:n[y].max.y}]]));{let y=n.desk;h.desk=[{f:c.desk,a:y.min.y,b:.8},{f:[[y.min.x,-.2],[y.max.x,-.2],[y.max.x,y.max.z],[y.min.x,y.max.z]],a:.8,b:y.max.y}]}let f=(y,[_,,L,C])=>{let P=Ts(C),N=Sr(C);return y.map(([S,M])=>[_+S*P+M*N,L-S*N+M*P])},d=(y,_)=>{for(let[L,C]of[[y,_],[_,y]])for(let P=0;P<L.length;P++){let N=L[P],S=L[(P+1)%L.length],M=N[1]-S[1],D=S[0]-N[0],Y=1e9,k=-1e9,G=1e9,A=-1e9;for(let F of L){let E=F[0]*M+F[1]*D;Y=wr(Y,E),k=Vn(k,E)}for(let F of C){let E=F[0]*M+F[1]*D;G=wr(G,E),A=Vn(A,E)}let O=.004*po(M,D);if(k<=G+O||A<=Y+O)return!1}return!0},u=(y,_)=>{if(_=[..._],Ye[y]){let S=n[y],M=Td(_[3])>.1,D=M?e:t,Y=Vn(-D/2-(M?-S.max.x:S.min.x)+.03,wr(D/2-(M?-S.min.x:S.max.x)-.03,M?_[2]:_[0]));return _[1]=Vn(.2-S.min.y,wr(rv-.02-S.max.y,_[1])),M?[-t/2,_[1],Y,qa/2]:[Y,_[1],-e/2,0]}let L=1e9,C=-1e9,P=1e9,N=-1e9;for(let[S,M]of f(l[y],_))L=wr(L,S),C=Vn(C,S),P=wr(P,M),N=Vn(N,M);return _[0]+=Vn(0,-t/2+.02-L)-Vn(0,C-t/2+.01),_[2]+=Vn(0,-e/2+.02-P)-Vn(0,N-e/2+.01),_},g=(y,_)=>{let L=u(y,_);return po(L[0]-_[0],L[1]-_[1],L[2]-_[2])<1e-6};return{box:n,flat:c,spin:f,cross:d,keep:u,inside:g,hit:(y,_,L,C={})=>{if(As[y])return null;let P=h[y].map(N=>({f:f(N.f,_),a:_[1]+N.a,b:_[1]+N.b}));for(let N in L){if(N===y||As[N]||C[N]||Ja[N])continue;let S=L[N];for(let M of h[N]){let D=S[1]+M.a+.01,Y=S[1]+M.b-.01,k=null;for(let G of P)if(G.b>D&&Y>G.a&&d(G.f,k??(k=f(M.f,S))))return N}}return null},near:(y,_,L,C=1.4)=>{if(_=u(y,_),L(_))return _;for(let P=.05;P<=C;P+=.05){let N=Vn(8,Math.round(P*40));for(let S=0;S<N;S++){let M=S/N*2*qa,D=[..._];if(Ye[y]?(D[1]+=Sr(M)*P,Td(_[3])>.1?D[2]+=Ts(M)*P:D[0]+=Ts(M)*P):(D[0]+=Ts(M)*P,D[2]+=Sr(M)*P),g(y,D)&&L(D))return D}}return null},gap:(y,_,L,C)=>{let P=Ts(_[3]),N=Sr(_[3]),S=L-_[0],M=C-_[2],D=S*P-M*N,Y=S*N+M*P;if(Er[y])return po(D,Y)-Er[y][1];let k=n[y],G=y==="nook"?.14:0;return po(Vn(k.min.x+G-D,0,D-k.max.x+G),Vn(k.min.z+G-Y,0,Y-k.max.z+G))},over:(y,_,L,C)=>{let P=Ts(_[3]),N=Sr(_[3]),S=L-_[0],M=C-_[2],[D,Y]=Ya[y];return po((S*P-M*N)/D,(S*N+M*P)/Y)<1}}}var{sin:Yt,cos:Yn,abs:ts,min:On,max:je,PI:we,hypot:Ni,atan2:Rs,floor:Oi,exp:Ka}=Math,jt=(i,t,e)=>i+(t-i)*e,Zn=i=>(i=je(0,On(1,i)),i*i*(3-2*i)),mn=(i,t)=>{let e=(t-i)%(2*we);return e>we&&(e-=2*we),e<-we&&(e+=2*we),e},Be=(i,t,e,n=.5)=>Zn((i-t)/n)*(1-Zn((i-e)/n));function Rd(i,t,e,n,s){let o=1.32/Gh,{W:a,D:c,me:l}=n.size,h=t.it,f=i.B,d=i.g,u=(I,it=0,j=0,nt=0)=>(h[I].updateMatrixWorld(!0),new V(it,j,nt).applyMatrix4(h[I].matrixWorld));d.scale.setScalar(o),d.rotation.order="YXZ";let g=t.hand;for(let I in g)g[I].scale.setScalar(1/o),g[I].visible=!1,f.chest.add(g[I]);let v=(I,it,j,nt,Rt=0,Dt=0,ae=0)=>{g[I].visible=!0,g[I].position.set(it,j-.8,nt),g[I].rotation.set(Rt,Dt,ae)},m={},p=(I,it)=>m[I]??(m[I]=(()=>{let j=document.createElement("canvas");j.width=j.height=96;let nt=j.getContext("2d");return it(nt),An(j)})()),x=(I,it)=>j=>{j.font='700 74px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif',j.textAlign="center",j.textBaseline="middle",j.lineJoin="round",j.strokeStyle="#fffaf0",j.lineWidth=12,j.strokeText(I,48,52),j.fillStyle=it,j.fillText(I,48,52)},y=I=>{I.beginPath(),I.moveTo(48,82),I.bezierCurveTo(-6,44,18,6,48,32),I.bezierCurveTo(78,6,102,44,48,82),I.lineJoin="round",I.strokeStyle="#fffaf0",I.lineWidth=10,I.stroke(),I.fillStyle="#ef8296",I.fill()},_=I=>it=>{let j=it.createRadialGradient(48,48,0,48,48,46);j.addColorStop(0,`rgba(${I},.9)`),j.addColorStop(1,`rgba(${I},0)`),it.fillStyle=j,it.fillRect(0,0,96,96)},L={note:[()=>p("note",x("♪","#d9785a")),.24,1.6],zz:[()=>p("zz",x("z","#7f8fc4")),.22,2.6],heart:[()=>p("heart",y),.22,1.5],drop:[()=>p("drop",_("150,205,235")),.055,.55],steam:[()=>p("steam",_("255,255,255")),.16,1.8]},C=Array.from({length:14},()=>{let I=new hr(new ms({transparent:!0,depthWrite:!1,toneMapped:!1}));return I.visible=!1,I.renderOrder=5,t.g.add(I),{s:I,t:9,n:1}}),P=(I,it,j)=>{let nt=C.find(Ie=>!Ie.s.visible);if(!nt)return;let[Rt,Dt,ae]=L[I];nt.s.material.map=Rt(),nt.s.material.needsUpdate=!0,nt.s.scale.setScalar(Dt),nt.z=Dt,nt.s.position.copy(it),nt.v=j,nt.t=0,nt.n=ae,nt.kind=I,nt.s.visible=!0},N=I=>{for(let it of C)if(it.s.visible){it.t+=I;let j=it.t/it.n;if(j>=1){it.s.visible=!1;continue}it.s.position.x+=it.v[0]*I,it.s.position.y+=it.v[1]*I,it.s.position.z+=it.v[2]*I,it.kind==="drop"?it.v[1]-=3.4*I:it.s.scale.setScalar(it.z*(.6+.5*Zn(j*3))),it.s.material.opacity=(it.kind==="steam"?.38:1)*On(1,j*6)*(1-Zn((j-.6)/.4))}},S=(I,it,j,nt=0)=>Oi((I+nt)/j)!==Oi((I-it+nt)/j),M=(I=0,it=2.5,j=0)=>new V(I,it,j).multiplyScalar(o).applyAxisAngle(new V(0,1,0),d.rotation.y).add(d.position),D=new V,Y=.12,k=Math.ceil(a/Y),G=Math.ceil(c/Y),A=new Uint8Array(k*G),O=new dn,F={},E=I=>-a/2+(I+.5)*Y,ot=I=>-c/2+(I+.5)*Y,ht=I=>je(0,On(k-1,Oi((I+a/2)/Y))),ut=I=>je(0,On(G-1,Oi((I+c/2)/Y))),pt=[];function At(){pt.length=0,t.g.updateMatrixWorld(!0);for(let I in F)delete F[I];for(let I in h){if(!s.has(I)||(F[I]=s.pl.box[I].clone().applyMatrix4(h[I].matrixWorld),I==="snack"||As[I]||Ye[I]))continue;let it=h[I].position;pt.push({k:I,p:[it.x,it.y,it.z,h[I].rotation.y],m:F[I].max.y>.55?.36:.25})}for(let I=0;I<G;I++)for(let it=0;it<k;it++)A[I*k+it]=st(E(it),ot(I))<0?1:0}function st(I,it){let j=On(I+a/2-.36,a/2-.28-I,it+c/2-.36,c/2-.26-it);for(let nt of pt)j=On(j,s.pl.gap(nt.k,nt.p,I,it)-nt.m);return j}let vt=(I,it)=>{let[j,nt]=gt(I,it),Rt=new Uint8Array(k*G),Dt=[ut(nt)*k+ht(j)];for(Rt[Dt[0]]=1;Dt.length;){let ae=Dt.pop(),Ie=ae%k,We=Oi(ae/k);for(let[Ee,pe]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=Ie+Ee,J=We+pe,at=J*k+R;R<0||J<0||R>=k||J>=G||Rt[at]||A[at]===1||(Rt[at]=1,Dt.push(at))}}return Rt},_t=(I,it=.45,j=vt(D.x,D.z))=>{let nt=null,Rt=1e9;return I.forEach((Dt,ae)=>{let Ie=ht(Dt.x),We=ut(Dt.z);if(st(Dt.x,Dt.z)>=0&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([pe,R])=>j[(We+R)*k+Ie+pe])){ae*.05<Rt&&(Rt=ae*.05,nt=Dt.clone(),nt.r=Dt.r);return}for(let pe=-5;pe<=5;pe++)for(let R=-5;R<=5;R++){let J=Ie+R,at=We+pe;if(J<0||at<0||J>=k||at>=G||!j[at*k+J])continue;let ct=Ni(E(J)-Dt.x,ot(at)-Dt.z),K=ct*2+ae*.05;ct<=it&&K<Rt&&(Rt=K,nt=new V(E(J),0,ot(at)),nt.r=Dt.r)}}),nt},gt=(I,it)=>{let j=null,nt=1e9;for(let Rt=0;Rt<G;Rt++)for(let Dt=0;Dt<k;Dt++)if(!A[Rt*k+Dt]){let ae=Ni(E(Dt)-I,ot(Rt)-it);ae<nt&&(nt=ae,j=[E(Dt),ot(Rt)])}return st(I,it)>=0||!j?[I,it]:j},Nt=(I,it)=>{let j=Math.ceil(Ni(it[0]-I[0],it[1]-I[1])/.05);for(let nt=1;nt<j;nt++)if(st(jt(I[0],it[0],nt/j),jt(I[1],it[1],nt/j))<-.015)return!1;return!0};function z(I,it){if(I=gt(...I),it=gt(...it),Nt(I,it))return[I,it];let j=new Float32Array(k*G).fill(1e9),nt=new Int32Array(k*G).fill(-1),Rt=ut(I[1])*k+ht(I[0]),Dt=ut(it[1])*k+ht(it[0]),ae=new Set([Rt]);j[Rt]=0,A[Rt]&&(A[Rt]=2);let Ie=pe=>Ni(pe%k-Dt%k,Oi(pe/k)-Oi(Dt/k));for(;ae.size;){let pe=-1,R=1e9;for(let ct of ae){let K=j[ct]+Ie(ct);K<R&&(R=K,pe=ct)}if(pe===Dt)break;ae.delete(pe);let J=pe%k,at=Oi(pe/k);for(let ct=-1;ct<2;ct++)for(let K=-1;K<2;K++){if(!K&&!ct)continue;let Pt=J+K,Ft=at+ct;if(Pt<0||Ft<0||Pt>=k||Ft>=G)continue;let Xt=Ft*k+Pt;if(A[Xt]===1&&Xt!==Dt||K&&ct&&(A[at*k+Pt]===1||A[Ft*k+J]===1))continue;let qt=j[pe]+Ni(K,ct);qt<j[Xt]&&(j[Xt]=qt,nt[Xt]=pe,ae.add(Xt))}}if(A[Rt]===2&&(A[Rt]=1),nt[Dt]<0)return null;let We=[it];for(let pe=nt[Dt];pe>=0&&pe!==Rt;pe=nt[pe])We.unshift([E(pe%k),ot(Oi(pe/k))]);We.unshift(I);let Ee=[We[0]];for(let pe=0;pe<We.length-1;){let R=We.length-1;for(;R>pe+1&&!Nt(We[pe],We[R]);)R--;Ee.push(We[R]),pe=R}return Ee}let $=(I,it,j)=>s.has(I)&&s.pl.over(I,s.P[I],it,j),Z=(I,it)=>$("nook",I,it)?s.P.nook[1]+.023:$("rug",I,it)?.031:0,H=[.298,-.313,.03],W=new vn,T=new Wn,Q=[1,-1].map(I=>new V(H[0]*I,H[1],H[2]).normalize()),q=new V,ft=1,yt=(I,it)=>{for(let j of["hip","chest","head","legL","legR"])f[j].quaternion.slerp(W.setFromEuler(T.set(...I[j]??[0,0,0])),it);[["armL",1],["armR",-1]].forEach(([j,nt],Rt)=>{let Dt=I[j]??H;f[j].quaternion.slerp(W.setFromUnitVectors(Q[Rt],q.set(Dt[0]*nt,Dt[1],Dt[2]).normalize()),it)})},It=(I,it=.12)=>({legL:[-1.42+Yt(I*2.2)*it,.16,0],legR:[-1.42-Yt(I*2.2)*it,-.16,0]}),X=I=>I-.25*o,w=I=>I.map((it,j)=>[ts(mn(b,it.r))+j*.01,it]).sort((it,j)=>it[0]-j[0]).map(it=>it[1]),b=we/4,U={sofa:{say:()=>n.night===1?"ソファでうとうとしています":"ソファでひとやすみ中です",dur:14,az:.42,spot:()=>({near:[u("sofa",0,0,1),u("sofa",-.5,0,1),u("sofa",.5,0,1),u("sofa",0,0,.86),u("sofa",-.6,0,.86),u("sofa",.6,0,.86)],seat:u("sofa",0,X(fo),.19),r:h.sofa.rotation.y+.12}),pose(I,it){let j=n.night===1&&I>1.5;return j&&(bt=1,S(I,it,1.7)&&P("zz",M(.45,2.35,.35),[.1,.26,.05])),j?{...It(0,0),armL:[.3,-.3,.18],armR:[.3,-.3,.18],head:[.24+Yt(I*1.1)*.06,.1,.16+Yt(I*.55)*.03],chest:[.05,0,.03]}:{...It(I,.17),armL:[.34,-.28,.12],armR:[.34,-.28,.12],head:[-.03,Yt(I*.6)*.3,Yt(I*1.1)*.07],chest:[0,0,Yt(I*1.1)*.03]}}},tea:{say:()=>"お茶を飲んでいます",dur:16,az:.1,spot(){let I=h.table.position,it=w(["stool2","stool","chair"].filter(j=>s.has(j)&&Ni(h[j].position.x-I.x,h[j].position.z-I.z)<1.3).map(j=>{let nt=h[j].position,Rt=Rs(I.x-nt.x,I.z-nt.z);return{seat:new V(nt.x,nt.y+X(j==="chair"?.51:.44),nt.z),r:Rt,near:[-we/2,we/2,-2.2,2.2,we,-1.2,1.2].map(Dt=>new V(nt.x+Yt(Rt+Dt)*.7,0,nt.z+Yn(Rt+Dt)*.7))}})).find(j=>_t(j.near,.3));return it||{r:0,near:w([.8,-.8,2.4,-2.4,0,we,1.6,-1.6].map(j=>{let nt=new V(I.x+Yt(j)*1,0,I.z+Yn(j)*1);return nt.r=j+we,nt}))}},on(){h.snack.userData.cup.visible=!1},off(){h.snack.userData.cup.visible=!0,g.cup.visible=!1},pose(I,it){let j=I%5.2,nt=Be(j,1.6,3.3,.6),Rt=jt(1.04,1.34,nt);v("cup",0,Rt,jt(.7,.8,nt),-.42*Be(j,2.1,3.2,.35),we),nt<.2&&S(I,it,.9)&&P("steam",M(0,1.35,.72),[.01,.16,0]);let Dt=Be(j,3.9,4.8,.3);return{...Ct.seat?It(I,.08):{},armL:[-.12,jt(-.12,.13,nt),.42],armR:[-.12,jt(-.12,.13,nt),.42],head:[jt(.1,-.1,Be(j,2.1,3.2,.35)),0,Dt*.13*Yt(I*7)],chest:[-.02,0,0]}}},desk:{say:()=>"配信をがんばっています",dur:20,az:.3,spot(){let I=s.P.desk,it=h.chair.position,j=(it.x-I[0])*Yn(I[3])-(it.z-I[2])*Yt(I[3]),nt=(it.x-I[0])*Yt(I[3])+(it.z-I[2])*Yn(I[3]);if(s.has("chair")&&ts(j)<.3&&nt<.85&&nt>.4){let Rt={near:[u("chair",-.72,0,.22),u("chair",.72,0,.22),u("chair",0,0,.74)],seat:u("chair",0,X(.51),0),r:I[3]+we};if(_t(Rt.near))return Rt}return{near:[u("desk",-.05,0,.76)],r:I[3]+we}},on(){this.sit=!!Ct.seat,this.b=h.chair.rotation.y,h.desk.userData.live2(.75)},off(){this.sit&&(h.chair.rotation.y=this.b),h.desk.userData.live2(n.night?.5:.25)},pose(I,it){let j=I%10,nt=Be(j,5.4,8.7,.8),Rt=nt*2.2;this.sit&&(h.chair.rotation.y=this.b+Rt);let Dt=this.sit?It(I,.05):{},ae=Yt(I*13),Ie=Yt(I*13+2);return nt>.95&&S(I,it,1.1)&&P("note",M(-.5,2.6,0),[-.05,.25,.05]),nt>.05?{turn:Rt,...Dt,armL:[.42,.1+Yt(I*9)*.1,.1],armR:[.3,-.28,.16],head:[-.04,0,Yt(I*4.5)*.08]}:{turn:Rt,...Dt,armL:[-.02,-.1+ae*.05,.42],armR:[-.02,-.1+Ie*.05,.42],head:[.05,Yt(I*.8)*.1,Yt(I*1.7)*.04],chest:[.08,0,0]}}},nook:{say:()=>"絵本を読んでいます",dur:18,az:.62,spot:()=>({near:[u("nook",-.42,0,-.8),u("nook",-.24,0,.86),u("nook",-1.05,0,0)],seat:u("nook",-.24,X(.21),-.04),r:h.nook.rotation.y+.55}),on(){h.nook.userData.book.visible=!1},off(){h.nook.userData.book.visible=!0,g.book.visible=!1},pose(I){let it=I%4.4,j=Zn((it-3.5)/.8);return v("book",0,1,.74,.55),g.book.userData.page.rotation.z=jt(.22,we-.22,j),{...It(I,.05),armL:[-.02,-.1,.42],armR:[-.02,-.1+Be(it,3.4,4.1,.25)*.1,.42],head:[.2,jt(-.12,.12,Zn(it/3.4))*(1-j),0],chest:[.03,0,0]}}},flowers:{say:()=>"お花に水をあげています",dur:13,az:.45,spot:()=>({r:0,near:w([[-.05,-.66,0],[.05,.66,we],[-.95,0,we/2],[.95,0,-we/2]].map(([I,it,j])=>{let nt=u("flowers",I,0,it).setY(0);return nt.r=h.flowers.rotation.y+j,nt}))}),off(){g.can.visible=!1},pose(I,it){let j=I%6,nt=Be(j,.9,4.6,.5),Rt=Yt(I*1.3)*.3;if(v("can",.2,1.08,.66,jt(-.05,.62,nt)),nt>.9&&S(I,it,.07)){g.can.updateMatrixWorld(!0);let Dt=new V(...g.can.userData.tip).applyMatrix4(g.can.matrixWorld),ae=d.rotation.y;P("drop",Dt,[Yt(ae)*.42+(Math.random()-.5)*.12,-.1,Yn(ae)*.42+(Math.random()-.5)*.12])}return{turn:Rt*nt,armL:[-.1,-.02,.42],armR:[-.18,-.04,.42],head:[.2,0,Yt(I*1.3)*.06],chest:[.07*nt,0,0]}}},trophy:{say:()=>"トロフィーを見て、よろこんでいます",dur:13,az:.6,spot:()=>({near:[1.18,1.5,.85].flatMap(I=>[-.05,-.5,.5].map(it=>u("trophy",it,0,I).setY(0))),r:h.trophy.rotation.y+we}),pose(I,it){let j=I%6.5,nt=Be(j,2.6,5.9,.5),Rt=nt>.9?ts(Yt(I*6)):0;return nt>.95&&S(I,it,.55)&&P("heart",M((Math.random()-.5)*1.6,2.4,.2),[(Math.random()-.5)*.2,.35,.05]),{turn:mn(Ct.r,b)*nt,lift:Rt*.13,armL:[.42,jt(-.28,.13,nt),.12],armR:[.42,jt(-.28,.13,nt),.12],head:[jt(-.34,-.04,nt),0,nt*Yt(I*6)*.06]}}},stars:{say:()=>"お星さまと遊んでいます",dur:14,az:.8,spot:()=>({near:[[.25,1.3],[-.25,1.3],[0,1.7],[.6,1.2],[-.6,1.2]].map(([I,it])=>u("mobile",I,0,it).setY(0)),r:h.mobile.rotation.y+we-.55}),off(){h.mobile.userData.wind=0},pose(I,it){let j=I%5,nt=Be(j,2.5,4.6,.45),Rt=Be(j,1.5,1.75,.25),Dt=Be(j,1.2,2.2,.3),ae=h.mobile.userData;return ae.wind=jt(ae.wind,j>1.7&&j<2.1?1:0,1-Ka(-it*(j>1.7&&j<2.1?12:1.1))),nt>.9&&S(I,it,.9)&&P("note",M(.6,2.5,0),[.06,.28,.04]),{turn:mn(Ct.r,b)*nt,lift:Rt*.24,armL:[.38,jt(-.24,.12,je(Dt,nt)),.26],armR:[.38,jt(-.24,.12,je(Dt,nt)),.26],head:[-.36*(1-nt),Yt(I*.9)*.12*(1-nt),Yt(I*3)*.1*nt],legL:[Rt*.4,0,.1*Rt],legR:[Rt*.4,0,-.1*Rt]}}},shelf:{say:()=>"本をえらんでいます",dur:14,az:.85,spot:()=>({near:[u("shelf",.05,0,.95),u("shelf",-.3,0,.95),u("shelf",.4,0,.95)],r:h.shelf.rotation.y+we}),off(){g.book.visible=!1},pose(I){let it=Zn((I-5)/.8);return it>.4&&(v("book",0,1.02,.74,.55),g.book.userData.page.rotation.z=jt(.22,we-.22,Zn((I%3.6-2.7)/.8))),it<.5?{turn:mn(Ct.r,b)*it,head:[Yt(I*1.2)*.26-.05,Yt(I*.8)*.25,0],armL:[.3,-.3,.1],armR:[.02,jt(-.3,.1,Be(I,2.6,4.7,.5)),.42]}:{turn:mn(Ct.r,b)*it,armL:[-.02,-.1,.42],armR:[-.02,-.1,.42],head:[.2,Yt(I*1.1)*.1,Yt(I*2)*.03]}}},dance:{say:()=>"ごきげんにおどっています",dur:14,az:b,spot:()=>({near:s.has("rug")?[[0,0],[.6,0],[-.6,0],[0,.5],[0,-.5]].map(([I,it])=>u("rug",I,0,it).setY(0)):[new V(0,0,.4),new V(0,0,1.2),d.position.clone().setY(0)],r:b}),pose(I,it){let j=I*5.2,nt=Yt(j),Rt=I%7,Dt=Zn((Rt-5.4)/1.1);return S(I,it,.8)&&P("note",M(nt>0?.8:-.8,2.3,.2),[nt*.12,.32,0]),{turn:Dt*2*we,live:Rt>5.4&&Rt<6.6,side:nt*.1,lift:ts(Yn(j))*.055,hip:[0,0,nt*.1],chest:[0,nt*.16,-nt*.13],head:[0,0,nt*.13],armL:[.42,nt*.22-.05,.12],armR:[.42,-nt*.22-.05,.12],legL:[je(0,nt)*-.35,0,0],legR:[je(0,-nt)*-.35,0,0]}}},sun:{say:()=>n.morn?"朝日をあびて、のびをしています":n.night===1?"お月さまをながめています":"窓の外をながめています",dur:14,az:.6,spot:()=>({near:[1.5,1.9,1.05,2.3].flatMap(I=>[.2,-.5,.8].map(it=>u("window",it,0,I).setY(0))),r:h.window.rotation.y+we}),pose(I,it){let j=I%7.5,nt=Be(j,n.morn?1.6:3.6,6.4,.7),Rt=n.morn?Be(j,2.6,5.4,.6):0,Dt=Yt(I*1.5);return Rt>.6&&(bt=1),!n.morn&&nt>.95&&S(I,it,1.6)&&P(n.night===1?"heart":"note",M(.6,2.5,0),[.05,.28,.04]),{turn:mn(Ct.r,b)*nt,lift:Rt*.045,side:Dt*.02*Rt,armL:[jt(.3,.36,Rt),jt(-.3,.27,Rt)+Dt*.015*Rt,jt(.05,-.04,Rt)],armR:[jt(.3,.36,Rt),jt(-.3,.27,Rt)-Dt*.015*Rt,jt(.05,-.04,Rt)],head:[jt(-.24*(1-nt),-.2,Rt),0,Dt*.05],chest:[-.07*Rt,0,Dt*.05*Rt]}}},sleep:{say:()=>n.night===1?"ぐっすりねむっています":n.morn?"もうちょっとだけ、ねむりたいみたいです":"お昼寝をしています",dur:34,az:.5,spot:()=>({near:[[1.02,.3],[1.02,.02],[1.02,.62],[-1.02,.3],[-1.02,.62],[.1,1.42],[-.4,1.42],[.5,1.42]].map(([I,it])=>u("bed",I,0,it)),seat:u("bed",0,ud,fd),r:h.bed.rotation.y,lie:1}),on(){h.bed.userData.tuck(.01)},off(){h.bed.userData.tuck(0)},pose(I,it){let j=Yt(I*1.5);return h.bed.userData.tuck(On(1,.01+I/.5),j),!(Jt>0)&&I>1&&(bt=1),I>2&&S(I,it,1.9)&&P("zz",u("bed",.24,1.12,-.42),[.12,.26,.05]),{armL:[.22,-.36,.06],armR:[.22,-.36,.06],head:[.62+j*.012,.16+Yt(I*.23)*.12,Yt(I*.17)*.05]}}},fridge:{say:()=>n.night===1?"こっそり夜食をさがしています":"つまみ食いをしています",dur:19,az:.66,spot:()=>({near:[[.16,.98],[.28,1.04],[.02,1.06]].map(([I,it])=>u("fridge",I,0,it).setY(0)),r:h.fridge.rotation.y+we}),off(){h.fridge.userData.open(0),g.berry.visible=!1},pose(I,it){let j=I%9.6,nt=Be(j,.5,7.9,.6),Rt=Be(j,1.7,2.7,.4),Dt=Be(j,3.1,7.3,.5),ae=Be(j,3.7,6.7,.3),Ie=Yt(I*13);return h.fridge.userData.open(nt),g.berry.visible=!1,j>2.3&&j<6.6&&(v("berry",.06,jt(1,1.2,ae),jt(.74,.66,ae),.2,0,.1),g.berry.scale.setScalar((j<4.3?1:j<5.4?.78:.55)/o)),ae>.9&&S(I,it,1.1)&&P("heart",M((Math.random()-.5)*1.2,2.5,.2),[(Math.random()-.5)*.2,.32,.05]),{turn:mn(Ct.r,b)*Dt,armL:[jt(.2,-.06,je(Rt,Dt)),jt(-.32,.02,je(Rt,Dt)),jt(.1,.42,je(Rt,Dt))],armR:[jt(jt(.3,.02,Be(j,.2,1.2,.4)),-.06,Dt),jt(-.3,.02,je(Dt,Be(j,.2,1.2,.4))),jt(.05,.42,je(Dt,Be(j,.2,1.2,.4)))],head:[jt(.1*nt,ae*(.03+Ie*.035),Dt),jt(Yt(I*1.9)*.16*nt,Be(j,6.9,7.6,.25)*Yt(I*9)*.35,Dt),Dt*Yt(I*3)*.05],chest:[.08*Rt,0,0]}}},kitchen:{say:()=>n.morn?"朝ごはんを作っています":n.night?"晩ごはんを作っています":"お料理をしています",dur:22,az:1.12,spot(){let[I]=h.kitchen.userData.pot;return{near:[[0,.68],[.1,.7],[-.1,.7]].map(([it,j])=>u("kitchen",I+it,0,j).setY(0)),r:h.kitchen.rotation.y+we}},on(){h.kitchen.userData.cook(1)},off(){h.kitchen.userData.cook(0),g.ladle.visible=!1},pose(I,it){let j=I%11,nt=Be(j,6.2,8.2,.6),Rt=Be(j,8.3,10.3,.5),Dt=I*3.4;return h.kitchen.userData.stir(-Dt*.5),S(I,it,.45)&&P("steam",u("kitchen",h.kitchen.userData.pot[0]+(Math.random()-.5)*.1,h.kitchen.userData.pot[1]+.04,h.kitchen.userData.pot[2]),[.01,.24,0]),v("ladle",jt(.1,-.46,Rt)+Yn(Dt)*.045*(1-nt),jt(jt(1.2,1.3,nt),1.02,Rt),jt(.62,.52,je(nt,Rt))+Yt(Dt)*.045*(1-nt),jt(jt(.28,-.1,nt),-1.25,Rt),jt(-.08,2.55,nt),0),Rt>.95&&S(I,it,.8)&&P("heart",M((Math.random()-.5)*1.4,2.5,.2),[(Math.random()-.5)*.2,.32,.05]),{turn:mn(Ct.r,b)*je(Rt,nt*.45),armL:[jt(.24,.36,Rt),jt(-.26,.1,Rt),.2],armR:[jt(-.02+Yn(Dt)*.03*(1-nt),.3,Rt),jt(.02,.1,nt),jt(.42,.26,Rt)],head:[jt(.16,-.04,je(nt,Rt)),Yt(I*.8)*.06,Rt*Yt(I*6)*.08],chest:[jt(.05,0,Rt),0,0]}}},tv:{say:()=>"テレビを見ています",dur:24,az:.34,spot(){let I=h.tv.rotation.y+we,it=[1.45,1.25,1.7,1.95].flatMap(j=>[0,.3,-.3].map(nt=>u("tv",nt,0,j).setY(0)));for(let j of it){let nt=_t([j],.05);if(nt)return{near:[j],seat:new V(nt.x,Z(nt.x,nt.z)+X(.02),nt.z),r:I}}return{near:it,r:I}},off(){h.tv.userData.play(null),g.cushion.visible=!1},pose(I,it){let j=I%8,nt=Be(j,4.6,7.2,.4),Rt=n.night===1;h.tv.userData.play(I),v("cushion",0,.74,.6,-.25),nt>.9&&S(I,it,.7)&&P("note",M(.6,2.4,.2),[.08,.3,.03]);let Dt=Rt&&I%16>9;return Dt&&(bt=1),{turn:mn(Ct.r,b)*nt*.42,...Ct.seat?It(I,.04):{},armL:[.1,-.2,.38],armR:[.1,-.2,.38],head:Dt?[.22+Yt(I*1.1)*.06,0,.12]:[-.06+nt*Yt(I*12)*.035,Yt(I*.5)*.08,Yt(I*1.2)*.06],chest:[nt*Yt(I*12)*.02,0,Yt(I*1.2)*.03]}}},washer:{say:()=>"お洗濯が回るのを見ています",dur:18,az:-.36,spot:()=>({near:[[.42,1.1],[.36,1.14],[-.42,1.06],[.14,.9],[0,.92],[0,1.05]].map(([I,it])=>{let j=u("washer",I,0,it).setY(0);return j.r=h.washer.rotation.y+Rs(-I,.24-it),j}),r:h.washer.rotation.y+we}),on(){this.a=0},off(){h.washer.userData.spin(0)},pose(I,it){let j=I%9,nt=Be(j,6,8.4,.5);this.a+=it*On(1,I/1.5)*(4+3*Yt(I*.35)),h.washer.userData.spin(this.a);let Rt=this.a*.5;return nt>.95&&S(I,it,.8)&&P("note",M(-.5,2.5,0),[-.05,.28,.04]),{turn:(mn(Ct.r,b)+2*we)%(2*we)*jt(.24,1,nt),lift:nt*ts(Yt(I*5))*.06,armL:[jt(.16,.42,nt),jt(-.1,.1,nt),jt(.36,.12,nt)],armR:[jt(.16,.42,nt),jt(-.1,.1,nt),jt(.36,.12,nt)],head:[(1-nt)*(.14+Yt(Rt)*.09),(1-nt)*(Yn(Rt)*.12-.42),(1-nt)*Yt(Rt)*.1+nt*Yt(I*5)*.08],chest:[.08*(1-nt),0,0]}}},rest:{say:()=>"お部屋でのんびりしています",dur:5,az:b,spot:()=>({near:[d.position.clone().setY(0)],r:b}),pose:I=>n.watch?{turn:mn(b,Rs(n.watch.x-d.position.x,n.watch.z-d.position.z)),head:[je(-.3,On(.18,(.7-n.watch.y)*.22)),0,Yt(I*2.2)*.05],armL:H,armR:H}:{head:[0,Yt(I*.9)*.22,Yt(I*1.3)*.05],armL:[.298,-.313,.03],armR:[.298,-.313,.03]}}},lt={sofa:"sofa",tea:"table",desk:"desk",nook:"nook",flowers:"flowers",trophy:"trophy",stars:"mobile",shelf:"shelf",sun:"window",sleep:"bed",fridge:"fridge",kitchen:"kitchen",tv:"tv",washer:"washer"},rt="rest",et="do",wt=0,xt=0,Et=[],Ct={near:d.position,r:b},bt=0,Ot=null,Vt=null,Jt=0,Ht=b,se=2,te=0,le=1;d.position.set(l[0],0,l[1]),d.rotation.y=b,D=d.position.clone(),At();{let[I,it]=gt(...l);d.position.set(I,0,it),D.copy(d.position)}Ct={near:d.position.clone(),r:b};let tt=[],Bt=(I,it)=>{if(lt[I]&&!s.has(lt[I]))return null;let j=it?{near:[it],r:b}:U[I].spot(),nt=_t(j.near,I==="rest"||I==="dance"?9:.45);return nt&&{...j,near:nt.setY(0),r:nt.r??j.r}},dt=()=>{rt="rest",Ct={near:d.position.clone().setY(0),r:b},et="do",wt=0,le=1},St=(I,it)=>{D.copy(d.position);let j=Bt(I,it),nt=j&&z([d.position.x,d.position.z],[j.near.x,j.near.z]);if(!nt){tt.push("道なし "+I),dt(),n.say?.(U.rest.say(),rt,et);return}rt=I,Ct=j,Et=nt.slice(1),Ct.seat||(Ct.near=new V(nt.at(-1)[0],0,nt.at(-1)[1])),et="walk",wt=0,le=1,n.say?.("とことこ歩いています",rt,et)},Wt=(I,it)=>{if(et==="hop"||et==="down")return Vt=[I,it],!0;if(!Bt(I,it))return n.say?.("そこまで行けないみたいです",rt,et),!1;if(et==="do"&&(U[rt].off?.(),Ct.seat)){let j=Ct.near,nt=gt(j.x,j.z);return Ot={a:d.position.clone(),b:new V(nt[0],Z(...nt),nt[1]),r0:d.rotation.y,r1:Rs(nt[0]-d.position.x,nt[1]-d.position.z),lie:Ct.lie},et="down",wt=0,le=1,Vt=[I,it],n.say?.("よいしょ",rt,et),!0}return St(I,it),!0},zt=()=>!!Ct.lie&&et==="do",ee=()=>{if(et==="hop"||et==="down"||et==="do"&&Ct.seat||st(d.position.x,d.position.z)>-.06)return!1;let I=gt(d.position.x,d.position.z);return Ni(I[0]-d.position.x,I[1]-d.position.z)<.03?!1:(et==="do"&&U[rt].off?.(),Ot={a:d.position.clone(),b:new V(I[0],Z(...I),I[1]),r0:d.rotation.y,r1:d.rotation.y},et="down",wt=0,le=1,Vt=["rest"],n.say?.("おっとっと",rt,et),!0)},Oe=()=>{Jt||(Jt=2.2),P("heart",zt()?u("bed",0,1.25,-.35):M(0,2.7,.2),[0,.3,.05])};function ze(){et="do",wt=0,le=1,U[rt].on?.(),n.say?.(U[rt].say(),rt,et)}let be=I=>{let it=n.eye,j=rt==="rest"||rt==="dance";if(!it)return I;let nt=Rs(it.x-d.position.x,it.z-d.position.z),Rt=Ni(it.x-d.position.x,it.z-d.position.z);I={...I},j&&(I.turn=mn(Ct.r,nt),I.live=0,I.side=0);let Dt=je(-.8,On(.8,mn(d.rotation.y,nt))),ae=-On(.32,Rs(it.y-d.position.y-.85,Rt)*.55);return bt=0,I.head=[ae,Dt,n.pose==="tilt"?.3:0],(j||rt==="sofa")&&(n.pose==="wave"&&(I.armL=[.42,.12+Yt(wt*9)*.1,.12],I.armR=H,I.head[2]=.1),n.pose==="cheer"&&(I.armL=I.armR=[.36,.29+Yt(wt*6)*.02,.04],I.chest=[-.05,0,0]),n.pose==="tilt"&&(I.armL=I.armR=H,I.chest=[0,0,.05]),rt==="rest"&&n.pose==="look"&&(I.armL=I.armR=H)),I};function gn(I){wt+=I,bt=0;let it=et==="hop"||et==="down",j={},nt=1-Ka(-I*11),Rt=Z(d.position.x,d.position.z),Dt=0,ae=!1;if(et!=="hop"&&!(et==="do"&&Ct.seat)&&!it&&D.copy(d.position),et==="walk"){xt+=I,ae=!0;let R=.92*I;for(;R>0&&Et.length;){let[ct,K]=Et[0],Pt=ct-d.position.x,Ft=K-d.position.z,Xt=Ni(Pt,Ft);if(Xt>1e-4&&(Ht=Rs(Pt,Ft)),Xt<=R)d.position.x=ct,d.position.z=K,R-=Xt,Et.shift();else{let qt=je(.35,Yn(mn(d.rotation.y,Ht)));d.position.x+=Pt/Xt*R*qt,d.position.z+=Ft/Xt*R*qt,R=0}}d.rotation.y+=mn(d.rotation.y,Ht)*(1-Ka(-I*9));let J=xt*11.5,at=Yt(J);Dt=ts(Yn(J))*.028,j={legL:[at*.55,0,0],legR:[-at*.55,0,0],armL:[.32,-.28,-at*.2],armR:[.32,-.28,at*.2],hip:[0,0,at*.045],head:[.02,0,-at*.05],chest:[.04,0,0]},Et.length||(Ct.seat?(Ot={a:d.position.clone(),b:Ct.seat,r0:d.rotation.y,r1:Ct.r,lie:Ct.lie},et="hop",wt=0):ze())}else if(et==="hop"||et==="down"){ae=!0;let R=On(1,wt/.62),J=Zn(R);d.position.lerpVectors(Ot.a,Ot.b,J),Rt=d.position.y,Dt=Yt(we*R)*.26,d.rotation.y=Ot.r0+mn(Ot.r0,Ot.r1)*J;let at=et==="hop"?Zn((R-.35)/.6):1-Zn(R/.6),ct=Ot.lie?0:at;if(d.rotation.x=Ot.lie?-we/2*at:0,j={legL:[-1.42*ct,.1,0],legR:[-1.42*ct,-.1,0],armL:[.42,.02,.12],armR:[.42,.02,.12]},R>=1)if(et==="hop"){if(ze(),Vt){let K=Vt;Vt=null,Wt(...K)}}else{let K=Vt??["rest"];Vt=null,St(...K)}}else{let R=U[rt];j=R.pose.call(R,wt,I)??{},n.pose&&!Ct.lie&&(j=be(j)),d.rotation.x=Ct.lie?-we/2:0,Ct.seat&&(Rt=Ct.seat.y),Dt=j.lift??0,d.rotation.y+=mn(d.rotation.y,Ct.r+(j.turn??0))*(1-Ka(-I*(j.live?30:10)));let J=j.side??0;d.position.x=(Ct.seat??Ct.near).x+Yn(Ct.r)*J,d.position.z=(Ct.seat??Ct.near).z-Yt(Ct.r)*J,n.auto&&wt>R.dur&&!Vt&&Wt(ai())}Jt>0&&(Jt=je(0,Jt-I),et==="do"&&!Ct.lie&&!Object.keys(g).some(R=>g[R].visible)&&(j={...j,armL:[.42,.1+Yt(wt*11)*.11,.12]},Ct.seat||(Dt+=ts(Yt(Jt*7))*.1*On(1,Jt)))),d.position.y=jt(d.position.y-te,Rt,it?1:nt),te=Dt,d.position.y+=Dt,yt(j,nt),ft+=I;let Ie=Yt(ft*1.9);f.chest.scale.set(1+Ie*.008,1+Ie*.01,1+Ie*.014),f.head.scale.set(1/(1+Ie*.008),1/(1+Ie*.01),1/(1+Ie*.014)),i.sprout.rotation.set(Yt(ft*1.3)*.05-Dt*.6,0,Yt(ft*1.7+.6)*.08+(et==="walk"?Yt(xt*11.5)*.14:0)),se-=I,se<-.16&&(se=2+Math.random()*3.2);let We=bt?.1:se<0?je(.09,ts(se+.08)/.08):1;i.eyes.forEach(R=>{R.scale.y+=(.098*We-R.scale.y)*(bt?nt:1)});let Ee=Ct.seat&&et==="do"?Ct.seat.y+.25*o:Z(d.position.x,d.position.z);e.position.set(d.position.x,Ee+.007,d.position.z),e.rotation.z=d.rotation.y,e.scale.setScalar(o*1.25*(1-On(.5,Dt*1.6))),e.visible=!(et==="hop"||et==="down"||zt()),N(I);let pe=le;return le=0,{moved:ae||Dt>.01||!!j.turn||!!j.side,bake:pe&&(et==="do"?"with":"without")}}let Fn={morn:{kitchen:4,fridge:1,washer:3,sleep:1,sun:6,tea:4,flowers:4,desk:1,nook:1,shelf:2,dance:2},day:{kitchen:2,fridge:3,tv:3,washer:3,sleep:1,sun:1,sofa:2,tea:3,desk:3,nook:2,flowers:3,trophy:2,stars:2,shelf:2,dance:2},eve:{kitchen:5,fridge:1,tv:4,sun:2,sofa:3,tea:3,desk:2,nook:3,flowers:1,trophy:1,stars:2,shelf:2,dance:2},night:{tv:3,fridge:2,sleep:9,sun:2,sofa:3,tea:2,desk:3,nook:3,stars:2,shelf:1}},ai=()=>{let I={...Fn[n.morn?"morn":n.night===1?"night":n.night?"eve":"day"]};delete I[rt];for(let j in I)Bt(j)||delete I[j];let it=Math.random()*Object.values(I).reduce((j,nt)=>j+nt,0);for(let j in I)if((it-=I[j])<0)return j;return"rest"};return{get lying(){return zt()},at:u,lost:()=>Object.keys(lt).filter(I=>s.has(lt[I])&&!Bt(I)),dodge:ee,find:Bt,NEED:lt,step:gn,go:Wt,poke:Oe,pick:ai,survey:At,path:z,room:st,solid:pt,log:tt,A:U,OWN:{bed:"sleep",sofa:"sofa",lamp:"sofa",table:"tea",snack:"tea",stool:"tea",stool2:"tea",desk:"desk",chair:"desk",nook:"nook",yarn:"nook",flowers:"flowers",trophy:"trophy",chest:"trophy",mobile:"stars",plant:"stars",window:"sun",shelf:"shelf",frame:"shelf",rug:"dance",fridge:"fridge",kitchen:"kitchen",tv:"tv",washer:"washer"},bx:F,snap:gt,bake(){le=1},wink(){bt||(se=je(se,1),i.eyes.forEach(I=>{I.scale.y=.098}))},get act(){return rt},get phase(){return et},get t(){return wt},get spot(){return Ct},say:()=>et==="do"?U[rt].say():null}}var{abs:mo,hypot:ov,PI:Cs,round:Wh,max:av,min:Ex}=Math,cv=-500,lv=Cs/4,Cd={sofa:[-.5,0,-2.1,0],shelf:[-3.37,0,-.35,Cs/2],window:[-.5,1.25,-2.7,0],frame:[-3.6,1.75,1.05,Cs/2],lamp:[1.1,0,-2.25,0],plant:[-2.88,0,-2.1,.4],mobile:[-2.35,2.62,-2.7,0]};function Pd(i,t,e){let n=i.it,s=Object.keys(n).filter(X=>!Ja[X]),r=Object.fromEntries(s.map(X=>[X,[...t.place[X]]])),o=Ad(n,t),a=structuredClone(r),c=structuredClone(r),l=new Set,h=[],f=[],d=()=>new Set(s.filter(X=>Za[X]));l=d();let u=()=>JSON.stringify({p:a,last:c,out:[...l]}),g=()=>Object.fromEntries(s.filter(X=>!l.has(X)).map(X=>[X,a[X]])),v=(X,w)=>Ye[X]||X==="rug"||l.has("rug")?w[1]:o.over("rug",a.rug,w[0],w[2])||X==="nook"&&o.cross(o.spin(o.flat.nook,w),o.spin(o.flat.rug,a.rug))?.027:0,m=(X,w,b=0)=>{let U=n[X];if(U.position.set(w[0],w[1]+b,w[2]),U.rotation.y=w[3],X==="table"){let lt=n.snack;lt.position.set(w[0],w[1]+b+.61,w[2]),lt.rotation.y=w[3]+.5}},p=()=>{for(let X of s)l.has(X)?m(X,[0,cv,0,0]):(Ye[X]||(a[X][1]=v(X,a[X])),m(X,a[X]))},x=[],y=X=>{let w=JSON.parse(X),b=U=>Array.isArray(U)&&U.length===4&&U.every(lt=>Number.isFinite(lt)&&mo(lt)<20);l=new Set((w.out??[]).filter(U=>s.includes(U))),x=[];for(let U of s)!b(w.p?.[U])&&!l.has(U)&&!Ye[U]&&!As[U]&&x.push(U),a[U]=o.keep(U,b(w.p?.[U])?w.p[U]:r[U]),c[U]=b(w.last?.[U])?w.last[U]:[...a[U]];for(let U of x)l.add(U);p()},_=[],L=X=>{let w=x.length>0;_=x.filter(U=>Za[U]),x=x.filter(U=>!Za[U]);let b=[...x];if(x.includes("bed")){let U=X(),lt=u(),rt=It().length,et=Object.keys(Cd).filter(xt=>!l.has(xt)&&Cd[xt].every((Et,Ct)=>mo(Et-a[xt][Ct])<.03)),wt=!0;et.forEach(xt=>l.add(xt));for(let xt of["bed",...et]){let Et=o.near(xt,r[xt],N(xt),.6);if(!Et){wt=!1;break}a[xt]=c[xt]=Et,l.delete(xt)}if(p(),wt&&It().length<=rt&&X()<=U)x=x.filter(xt=>xt!=="bed");else{let xt=x;y(lt),x=xt}}for(let U of x){let lt=X(),rt=t.W/2,et=t.D/2,wt=o.box[U],xt=[r[U]];for(let Et=-rt+.7;Et<rt;Et+=.5)xt.push([Et,0,-et-wt.min.z+.03,0]);for(let Et=-et+.7;Et<et;Et+=.5)xt.push([-rt-wt.min.z+.03,0,Et,Cs/2]);for(let Et of xt){let Ct=o.near(U,Et,N(U),.25);if(Ct){if(l.delete(U),a[U]=c[U]=Ct,p(),X()<=lt)break;l.add(U),p()}}}return x=[],X(),w&&P(),b.filter(U=>l.has(U)).map(U=>Qi[U])},C=!0,P=()=>{C=e.save(JSON.parse(u()))!==!1},N=(X,w)=>b=>{let U=g();if(o.hit(X,b,U,w?{chair:1}:{}))return!1;if(!w)return!0;let lt=Y(b,w);return o.inside("chair",lt)&&!o.hit("chair",lt,{...U,desk:b})};try{let X=e.load();X&&y(JSON.stringify(X))}catch{a=structuredClone(r),l=d()}p();let S=X=>X===u()?!1:(h.push(X),h.length>60&&h.shift(),f=[],P(),!0),M=(X,w)=>X.length?(w.push(u()),y(X.pop()),P(),!0):!1,D=X=>{if(X!=="desk"||l.has("chair"))return null;let w=n.desk.position,b=n.chair.position,U=a.desk[3],lt=b.x-w.x,rt=b.z-w.z,et=lt*Math.cos(U)-rt*Math.sin(U),wt=lt*Math.sin(U)+rt*Math.cos(U);return mo(et)<.45&&wt>.4&&wt<.95?{u:et,v:wt,r:a.chair[3]-U}:null},Y=(X,w)=>[X[0]+w.u*Math.cos(X[3])+w.v*Math.sin(X[3]),0,X[2]-w.u*Math.sin(X[3])+w.v*Math.cos(X[3]),X[3]+w.r],k=(X,w,b)=>{let U=o.near(X,w,N(X,b));return U?(a[X]=U,b&&(a.chair=Y(U,b)),!0):!1},G=document.createElement("canvas");G.width=G.height=128;let A=G.getContext("2d");A.fillStyle="rgba(255,255,255,.42)",A.beginPath(),A.roundRect(5,5,118,118,18),A.fill(),A.strokeStyle="#fff",A.lineWidth=6,A.stroke();let O=new Ut(new Je(1,1),new Fe({map:new Dn(G),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}));O.visible=!1,O.renderOrder=4,i.g.add(O);let F=(X,w,b)=>{if(O.visible=!!X,!X)return;let U=o.box[X],lt=U.max.x-U.min.x+.14,rt=Ye[X]?U.max.y-U.min.y+.14:U.max.z-U.min.z+.14,et=(U.min.x+U.max.x)/2,wt=(U.min.z+U.max.z)/2,xt=(U.min.y+U.max.y)/2;O.scale.set(lt,rt,1),O.material.color.set(b?7319109:14701373);let Et=Math.cos(w[3]),Ct=Math.sin(w[3]);Ye[X]?(O.rotation.set(0,w[3],0),O.position.set(w[0]+et*Et+.012*Ct,w[1]+xt,w[2]-et*Ct+.012*Et)):(O.rotation.set(-Cs/2,0,w[3]),O.position.set(w[0]+et*Et+wt*Ct,As[X]?.04:.034,w[2]-et*Ct+wt*Et))},E=new mr,ot=new de,ht=new ui,ut=new dn,pt=new V,At=(X,w,b)=>(E.setFromCamera(new Tt(X,w),b),E),st=(X,w,b)=>{At(X,w,b);let U=s.filter(xt=>!l.has(xt)),lt=xt=>{let Et=1e9,Ct=null,bt=null;for(let Ot of xt){let Vt=E.intersectObjects(Ot==="table"?[n.table,n.snack]:[n[Ot]],!0).find(Jt=>!Jt.object.material.transparent);Vt&&Vt.distance<Et&&(Et=Vt.distance,Ct=Ot,bt=Vt.point.clone())}return Ct&&{k:Ct,at:bt,d:Et}},rt=lt(U.filter(xt=>xt!=="rug"));if(rt&&!$a[rt.k])return rt;let et=rt,wt=rt?.d??1e9;if(!rt||$a[rt.k]){for(let xt of U)if(!$a[xt]&&(ot.copy(n[xt].matrixWorld).invert(),ht.copy(E.ray).applyMatrix4(ot),ht.intersectBox(ut.copy(o.box[xt]).expandByScalar(.05),pt))){let Et=pt.applyMatrix4(n[xt].matrixWorld).distanceTo(E.ray.origin);Et<wt&&(wt=Et,et={k:xt,at:pt.clone(),d:Et})}}return et??lt(["rug"].filter(xt=>!l.has(xt)))},vt=null,_t=new En,gt=new V,Nt=t.W,z=t.D,$=X=>{let w=a[X.k];if(vt={k:X.k,b:u(),m:D(X.k),o:[...w],p:[...w],y:X.at.y,dx:w[0]-X.at.x,dy:w[1]-X.at.y,dz:w[2]-X.at.z,left:mo(w[3])>.1,good:!0},Ye[X.k]){let b=vt.left?X.at.x+Nt/2:X.at.z+z/2;vt.dep=av(0,b)}},Z=(X,w,b)=>{let U=vt;if(!U)return;At(X,w,b);let lt=[...U.p];if(Ye[U.k]){let rt=E.ray.intersectPlane(_t.set(pt.set(0,0,1),z/2-U.dep),gt)?gt.clone():null,et=E.ray.intersectPlane(_t.set(pt.set(1,0,0),Nt/2-U.dep),gt)?gt.clone():null,wt=et&&(!rt||rt.x<-Nt/2+(U.left?.25:0));if(!wt&&!rt)return;let xt=wt===U.left?wt?U.dz:U.dx:0;lt=wt?[-Nt/2,et.y+U.dy,et.z+xt,Cs/2]:[rt.x+xt,rt.y+U.dy,-z/2,0],wt!==U.left&&(U.left=wt,U.dx=U.dz=0);for(let Et of[0,1,2])lt[Et]=Wh(lt[Et]*20)/20}else{if(!E.ray.intersectPlane(_t.set(pt.set(0,1,0),-U.y),gt))return;lt=[Wh((gt.x+U.dx)*20)/20,0,Wh((gt.z+U.dz)*20)/20,lt[3]]}U.p=o.keep(U.k,lt),U.good=N(U.k,U.m)(U.p),Ye[U.k]||(U.p[1]=v(U.k,U.p)),m(U.k,U.p,Ye[U.k]?0:.07),U.m&&m("chair",Y(U.p,U.m),.07),F(U.k,U.p,U.good)},H=X=>{let w=vt;if(vt=null,!w)return null;let b=!X&&k(w.k,w.p,w.m);return p(),F(w.k,a[w.k],!0),{k:w.k,moved:b&&S(w.b),slid:b&&ov(a[w.k][0]-w.p[0],a[w.k][2]-w.p[2],Ye[w.k]?a[w.k][1]-w.p[1]:0)>.02,full:!X&&!b}},W=(X,w=1)=>{if(Ye[X])return null;let b=u(),U=D(X),lt=a[X][3];for(let rt=1;rt<8;rt++){let et=[...a[X]];et[3]=(lt+w*rt*lv)%(2*Cs);let wt=o.near(X,et,N(X,U),rt<2?.8:.3);if(wt)return a[X]=wt,U&&(a.chair=Y(wt,U)),p(),S(b),F(X,a[X],!0),!0}return!1},T=(X,w,b)=>{let U=u(),lt=D(X),rt=[...a[X]],et=.1;Ye[X]?(rt[1]+=b*et,mo(rt[3])>.1?rt[2]-=w*et:rt[0]+=w*et):(rt[0]+=w*et,rt[2]-=b*et);let wt=o.keep(X,rt);return N(X,lt)(wt)?(a[X]=wt,lt&&(a.chair=Y(wt,lt)),p(),F(X,a[X],!0),S(U)):!1},Q=X=>{let w=u();c[X]=[...a[X]],l.add(X),p(),F(null),S(w)},q=X=>{let w=u();l.delete(X);for(let b of[c[X],r[X],Ye[X]?r[X]:[0,0,.9,r[X][3]]]){let U=o.near(X,b,N(X),b===c[X]?.6:4);if(U)return a[X]=U,p(),S(w),!0}return l.add(X),!1},ft=()=>{let X=u();return a=structuredClone(r),c=structuredClone(r),l=d(),p(),S(X)},yt=()=>{let X=u(),w=t.life;a=structuredClone(r);for(let b in w.place)a[b]=[...w.place[b]];return c=structuredClone(a),l=new Set(w.out),p(),S(X)},It=()=>{let X=g(),w=[];for(let b in X){o.inside(b,X[b])||w.push(b+" はみ出し");let U=o.hit(b,X[b],X);U&&b<U&&w.push(b+"×"+U)}return w};return{pl:o,K:s,NAME:Qi,settle:L,get P(){return a},has:X=>!l.has(Ja[X]??X),get out(){return s.filter(X=>l.has(X))},get saved(){return C},get drag(){return vt},pick:st,grab:$,move:Z,drop:H,spin:W,nudge:T,stow:Q,fetch:q,reset:ft,life:yt,get news(){return _},show:F,check:It,apply:p,load:y,copy:u,undo:()=>M(h,f),redo:()=>M(f,h),get canUndo(){return h.length>0},get canRedo(){return f.length>0},first:r}}var hv=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Id=i=>{let t=hv(i);return`<header><button id="r3-home">ホームへ</button><h1>${t}のお部屋</h1><p id="r3-say" role="status"></p></header>
<div class="st"><canvas aria-label="3Dのお部屋と、${t}。指やマウスで回せます"></canvas><button id="r3-look">眺める</button><button id="r3-photo">写真</button><button id="r3-edit">家具を動かす</button><button id="r3-pick">家具をえらぶ</button><button id="r3-back">もどる</button><p id="r3-hint" hidden>画面を押すと「もどる」が出ます</p><p id="r3-cap" aria-hidden="true" hidden><b></b><span></span></p><i id="r3-flash"></i><p id="r3-msg">${t}を呼んでいます…</p></div>
<footer><p class="tip" id="r3-tip" role="status" data-t="家具・床・${t}を押してみてね。指で回せます。">家具・床・${t}を押してみてね。指で回せます。</p><div class="g tools" role="group" aria-label="もようがえ"><button id="r3-undo">もどす</button><button id="r3-redo">やりなおす</button><button id="r3-done">できた</button><i></i><button id="r3-reset">はじめの配置</button><button id="r3-life">くらしの配置</button></div><div class="g" id="r3-bag" role="group" aria-label="しまった家具"></div><div id="r3-pop" role="group" aria-label="えらんだ家具" hidden><b id="r3-name"></b><button id="r3-turn">回す</button><button id="r3-stow">しまう</button><button id="r3-shut" aria-label="閉じる">✕</button></div><div class="g acts" role="group" aria-label="${t}にお願いする"><button data-act="sofa" aria-pressed="false">ソファ</button><button data-act="sleep" aria-pressed="false">ねる</button><button data-act="tea" aria-pressed="false">お茶</button><button data-act="desk" aria-pressed="false">配信</button><button data-act="nook" aria-pressed="false">絵本</button><button data-act="shelf" aria-pressed="false">本棚</button><button data-act="flowers" aria-pressed="false">お花</button><button data-act="trophy" aria-pressed="false">トロフィー</button><button data-act="stars" aria-pressed="false">お星さま</button><button data-act="kitchen" aria-pressed="false">お料理</button><button data-act="fridge" aria-pressed="false">つまみ食い</button><button data-act="tv" aria-pressed="false">テレビ</button><button data-act="washer" aria-pressed="false">お洗濯</button><button data-act="dance" aria-pressed="false">ダンス</button><button id="r3-auto" aria-pressed="true">おまかせ</button></div><div class="g w"><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕方</button><button data-k="time" data-v="night">夜</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div id="r3-ph" role="group" aria-label="写真"><div class="g top"><button id="r3-px">おわる</button><p class="tip" id="r3-pt" role="status"></p></div>
<div class="g"><div class="g" role="group" aria-label="写真の形"><button data-p="shape" data-v="sq">しかく</button><button data-p="shape" data-v="tate">たて</button><button data-p="shape" data-v="yoko">よこ</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div class="g" role="group" aria-label="${t}のポーズ"><button data-p="pose" data-v="">そのまま</button><button data-p="pose" data-v="look" aria-label="こっちを見る">こっち</button><button data-p="pose" data-v="wave">手をふる</button><button data-p="pose" data-v="cheer">ばんざい</button><button data-p="pose" data-v="tilt" aria-label="首をかしげる">こてん</button></div>
<div class="g" role="group" aria-label="背景の色"><button class="c" data-p="bg" data-v="room" aria-label="背景：お部屋の色"></button><button class="c" data-p="bg" data-v="white" aria-label="背景：白"></button><button class="c" data-p="bg" data-v="pink" aria-label="背景：ピンク"></button><button class="c" data-p="bg" data-v="blue" aria-label="背景：水色"></button><button class="c" data-p="bg" data-v="green" aria-label="背景：みどり"></button><button class="c" data-p="bg" data-v="none" aria-label="背景：なし（透明）"></button><button id="r3-name1" aria-pressed="false" aria-label="名前と日付を入れる">文字</button></div>
<div class="g shot"><button id="r3-shot">撮る</button><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕</button><button data-k="time" data-v="night">夜</button></div></div></div></footer>`};var Ld=[[-.6,.14],[.05,.14],[-.6,.79],[.05,.79]].map(([i,t])=>[i,t,i+.55,t+.57]);function Dd(i){let t=i.it.window,e=new Lt,n=new V(.3,-.46,1).normalize(),s=new V(0,.75,.06),r=9;e.visible=!1,t.add(e);let o=new ba(16766876,0,0,.13,0,0);o.position.copy(s).addScaledVector(n,-r),o.target.position.copy(s),e.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.near=4,o.shadow.camera.far=22,o.shadow.radius=3,o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.autoUpdate=!1;let a=document.createElement("canvas");a.width=a.height=192;let c=a.getContext("2d"),l=new rn(o.angle*2*180/Math.PI,1,1,30);c.fillStyle="#000",c.fillRect(0,0,192,192),l.position.copy(o.position),l.lookAt(s),l.updateMatrixWorld(),l.updateProjectionMatrix();let h=new V;for(let[D,Y,k,G]of Ld)for(let[A,O]of[[.03,.35],[0,.6],[-.03,1]]){c.fillStyle=`rgba(255,255,255,${O})`,c.beginPath();for(let[F,E]of[[D-A,Y-A],[k+A,Y-A],[k+A,G+A],[D-A,G+A]])h.set(F,E,.06).project(l),c.lineTo((h.x*.5+.5)*192,(.5-h.y*.5)*192);c.fill()}let f=new Dn(a);f.colorSpace=en,o.map=f;let d=[],u=[],g=14;for(let[D,Y,k,G]of Ld)for(let A=0;A<g;A++){let O=D+(k-D)*(A+.5)/g,F=[[O,Y],[O,G]].map(([ut,pt])=>new V(ut,pt,.1)),E=F.map(ut=>ut.clone().addScaledVector(n,2.3)),ot=[F[0],F[1],E[1],F[0],E[1],E[0]],ht=[1,1,0,1,0,0];ot.forEach((ut,pt)=>{d.push(ut.x,ut.y,ut.z);let At=ht[pt]*.0062;u.push(At,At*.84,At*.58)})}let v=new Re;v.setAttribute("position",new me(d,3)),v.setAttribute("color",new me(u,3));let m=new Ut(v,new Fe({vertexColors:!0,transparent:!0,blending:fs,depthWrite:!1,side:xe,toneMapped:!1}));m.renderOrder=6,m.raycast=()=>{},e.add(m);let p=34,x=Array.from({length:p},(D,Y)=>{let k=G=>{let A=Math.sin(Y*127.1+G*311.7)*43758.5;return A-Math.floor(A)};return[k(1),k(2),k(3),k(4)]}),y=new Re,_=new Float32Array(p*3);y.setAttribute("position",new me(_,3));let L=document.createElement("canvas");L.width=L.height=32;let C=L.getContext("2d"),P=C.createRadialGradient(16,16,0,16,16,16);P.addColorStop(0,"rgba(255,246,214,1)"),P.addColorStop(1,"rgba(255,236,190,0)"),C.fillStyle=P,C.fillRect(0,0,32,32);let N=new ua(y,new Jr({map:new Dn(L),size:.045,transparent:!0,depthWrite:!1,opacity:.75,blending:fs,toneMapped:!1}));N.frustumCulled=!1,N.renderOrder=7,N.raycast=()=>{},e.add(N);let S=D=>{let Y=y.attributes.position;x.forEach(([k,G,A,O],F)=>{let E=.15+2.1*((A+D*.012*(.6+O))%1),ot=-.55+k*1.1+Math.sin(D*.35+O*9)*.06,ht=.2+G*1.1+Math.sin(D*.28+k*9)*.07;Y.setXYZ(F,ot+n.x*E,ht+n.y*E,.1+n.z*E)}),Y.needsUpdate=!0};S(0);let M=[];for(let D of[t,...Object.values(i.sh)])D.traverse(Y=>{Y.isMesh&&Y.castShadow&&M.push(Y)});return{light:o,on(D){e.visible=D,o.intensity=D?7.5:0;for(let Y of M)Y.castShadow=!D;o.shadow.needsUpdate=!0},drift(D){e.visible&&S(D)}}}var Tr={sq:[1600,1600],tate:[1440,1800],yoko:[1920,1080]},uv={morn:["#eaf1f8","#f6d9b8"],day:["#fbf1e0","#efd2a4"],eve:["#f6d3b4","#e3a477"],night:["#23273a","#171a28"]},Ud={white:"#ffffff",pink:"#fbdfe3",blue:"#d8ebf4",green:"#dfecd0"},Xh=(i,t)=>[i==="none"?null:i==="room"?uv[t]:[Ud[i],Ud[i]],i==="room"&&t==="night"?["#fff3df","#171a28"]:["#4a2f1b","#fffaf1"]];function Nd(i,t,e,n,s,r){i.r.setPixelRatio(1),i.r.setSize(t,e,!1),i.c.aspect=t/e,i.c.updateProjectionMatrix(),i.r.render(i.s,i.c);let o=document.createElement("canvas"),a=o.getContext("2d");if(o.width=t,o.height=e,n){let c=a.createLinearGradient(0,0,0,e);c.addColorStop(.5,n[0]),c.addColorStop(1,n[1]),a.fillStyle=c,a.fillRect(0,0,t,e)}if(a.drawImage(i.r.domElement,0,0,t,e),r){let c=Math.min(t,e),l=c*.045,h=c*.045,f=e-c*.04,d=getComputedStyle(i.r.domElement).fontFamily;a.fillStyle=s[0],a.shadowColor=s[1],a.textBaseline="alphabetic",a.lineJoin="round";for(let[u,g,v]of[[r[0],l,f-l*1.12],[r[1],l*.72,f-l*.2]]){a.font=`700 ${g}px ${d}`;for(let m of[l*.35,l*.12,0])a.shadowBlur=m,a.fillText(u,h,v,t-h*2)}}return o}function fv(i,t){let e=t.name||"めめ";i.innerHTML=Id(e);let n=B=>i.querySelector(B.replace("#","#r3-")),s=B=>[...i.querySelectorAll(B)],r=n("canvas"),o=n("#say"),a=i,c=new AbortController,l=(B,Mt,kt)=>window.addEventListener(B,Mt,{signal:c.signal,capture:!!kt}),h=!1,f=matchMedia("(prefers-reduced-motion: reduce)").matches,d=oi.home,u;try{u=Gf(r)}catch(B){return console.warn(B),n("#msg").textContent="この端末では、3Dを表示できませんでした。",n("#home").onclick=()=>t.close(),{ok:!1,mini(){},close(){i.replaceChildren()}}}let g=Jf({line:1}),v=wd(!0,["home"],t.deco,()=>pt?.()),m=Ed(),p=new Ia(u.c,r),x={time:(B=>B<5||B>=19?"night":B<10?"morn":B<16?"day":"eve")(new Date().getHours()),cam:"all"};g.line.forEach(B=>{B.visible=!1}),u.s.add(g.g,v.g,m),Object.assign(p,{enablePan:!1,enableDamping:!0,minDistance:3,maxDistance:60,minPolarAngle:.5,maxPolarAngle:1.52,minAzimuthAngle:-.05,maxAzimuthAngle:Math.PI/2+.05,rotateSpeed:.7});let y={size:d,night:0,auto:!f,say(B,Mt,kt){o.textContent=e+"："+B,s("[data-act]").forEach($t=>$t.setAttribute("aria-pressed",$t.dataset.act===Mt)),kt==="do"&&x.cam==="near"&&!A&&!dt&&(G=Z(_t(Mt)))}},_=0,L=B=>{x.cam=B,_=B==="near"?1:0},C=!!t.mini,P=!1,N=0,S=0,M=0,D=0,Y=0,k=0,G=null,A=!1,O=0,F=Pd(v,d,t),E=Rd(g,v,m,y,F),ot=F.settle(()=>(E.survey(),E.lost().length)),ht=v.it.lamp.userData.light,ut=Dd(v),pt=()=>{D=performance.now()+3e3},At=(B,Mt,kt)=>B+(Mt-B)*kt;u.r.shadowMap.autoUpdate=!1,u.k.shadow.autoUpdate=ht.shadow.autoUpdate=!1;let st=(B,Mt)=>{B&&(u.k.shadow.needsUpdate=!0),Mt&&(ht.shadow.needsUpdate=ut.light.shadow.needsUpdate=!0),u.r.shadowMap.needsUpdate=!0},vt={sofa:.12,tea:0,desk:-Math.PI/2,nook:.65,flowers:0,trophy:Math.PI,stars:Math.PI-.55,shelf:Math.PI*1.5,sun:Math.PI,sleep:0,fridge:Math.PI,kitchen:Math.PI,tv:Math.PI*1.5,washer:Math.PI},_t=B=>{let Mt=E.A[B].az;if(!(B in vt)||!E.spot)return Mt;let kt=(E.spot.r-vt[B])%(2*Math.PI);return kt>Math.PI&&(kt-=2*Math.PI),kt<-Math.PI&&(kt+=2*Math.PI),Math.max(.05,Math.min(1.52,Mt+(B==="tea"?0:kt)))},gt=new V,Nt=!1,z=0,$=()=>Nt&&x.cam==="near"&&!G&&(A||performance.now()<z),Z=B=>_<=0?{t:[0,1.05,0],az:Math.PI/4,el:.47,d:H()}:{follow:!0,t:Q(),az:B??p.getAzimuthalAngle(),el:At(.47,.27,Math.min(1,_)),d:T(_)},H=()=>{let B=u.c.aspect,Mt=.2126,kt=(d.W+d.D)/9.6;return Nt?Math.max(4.15*kt/(Mt*B),3.75/Mt):Math.max(3.75*kt/(Mt*B),(3+(kt-1)*3.6)/Mt)},W=()=>Math.max(1.55/(.2126*u.c.aspect),1.6/.2126),T=B=>H()*(W()/H())**B,Q=()=>{let B=q(),Mt=Math.min(1,_*1.25);return[B[0]*Mt,At(1.05,B[1]+Math.max(0,_-1)*.22,Mt),B[2]*Mt]},q=()=>{if(E.lying){let B=E.at("bed",0,.8,-.12);return[B.x+gt.x,B.y+gt.y,B.z+gt.z]}return ft()},ft=()=>[g.g.position.x+gt.x,.72+Math.min(.45,Math.max(0,g.g.position.y))*.8+gt.y,g.g.position.z+gt.z],yt=B=>{p.target.set(...B.t),u.c.position.set(B.t[0]+Math.sin(B.az)*Math.cos(B.el)*B.d,B.t[1]+Math.sin(B.el)*B.d,B.t[2]+Math.cos(B.az)*Math.cos(B.el)*B.d)},It=()=>({t:p.target.toArray(),az:p.getAzimuthalAngle(),el:Math.PI/2-p.getPolarAngle(),d:u.c.position.distanceTo(p.target)}),X=()=>{let B=y.morn=x.time==="morn";y.night={morn:0,day:0,eve:.4,night:1}[x.time],ut.on(B),u.mood(!0,B?-1:y.night,!0),u.k.shadow.autoUpdate=!1,v.night(B?-1:y.night),a.classList.remove("morn","eve","night"),x.time!=="day"&&a.classList.add(x.time),E.bake(),st(!0,!0),pt(),Nt&&Pn()},w=()=>{s("[data-k]").forEach(B=>B.setAttribute("aria-pressed",x[B.dataset.k]===B.dataset.v)),t.zoomed?.(_>.5)},b=()=>!Qe&&!Nt&&!dt,U=()=>{p.enableZoom=!b()},lt=(B,Mt,kt)=>{_=Math.max(0,Math.min(1.5,B)),_<.04&&(_=0),x.cam=_>.5?"near":"all",G=null,P=!0;let $t=It();yt({t:Q(),az:$t.az,el:Math.max(.08,Math.min(1.05,kt-.2*(Math.min(1,_)-Math.min(1,Mt)))),d:T(_)}),p.update(),w(),pt()},rt=null,et=B=>Math.hypot(B.touches[0].clientX-B.touches[1].clientX,B.touches[0].clientY-B.touches[1].clientY)||1;r.addEventListener("touchstart",B=>{if(B.touches.length!==2||!b()){rt=null;return}B.preventDefault(),rt={g:et(B),z:_,el:It().el}},{passive:!1}),r.addEventListener("touchmove",B=>{!rt||B.touches.length!==2||(B.preventDefault(),A=!0,lt(rt.z+Math.log(et(B)/rt.g)/Math.log(H()/W())*1.15,rt.z,rt.el))},{passive:!1});for(let B of["touchend","touchcancel"])r.addEventListener(B,()=>{rt&&(rt=null,A=!1,pt())});r.addEventListener("gesturestart",B=>B.preventDefault()),r.addEventListener("wheel",B=>{if(!b()||C&&!B.ctrlKey)return;B.preventDefault();let Mt=Math.max(-60,Math.min(60,B.deltaY*(B.deltaMode?16:1)));lt(_-Mt*(B.ctrlKey?.012:.0022),_,It().el)},{passive:!1});let wt=()=>{let B=r.clientWidth,Mt=r.clientHeight;return!B||!Mt?!1:((B!==S||Mt!==M)&&(S=B,M=Mt,u.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),u.r.setSize(B,Mt,!1),u.c.aspect=B/Mt,u.c.updateProjectionMatrix(),(!k||!P)&&(yt(dt?gn(0):Z()),G=null),Nt&&Pn(),pt()),!0)},xt=0;function Et(B){if(h||(requestAnimationFrame(Et),document.hidden||u.r.getContext().isContextLost()||k&&t.quiet?.())||B-Y<(G||B<D?14:31))return;let Mt=Math.min(.06,(B-Y)/1e3);if(Y=B,!wt())return;Nt&&(y.eye=u.c.position,$()&&(gt.set(0,0,0),gt.fromArray(q()).negate().add(p.target)));let kt=E.step(f&&E.phase==="do"?0:Mt);if(f||(v.sway(xt+=Mt),ut.drift(xt)),F.drag&&it&&(it=!1,F.drag.k!=="rug"&&!Ye[F.drag.k]&&(B-N>110?(N=B,E.survey(),E.dodge()):it=!0),st(!0,(y.night&&F.drag.k==="lamp"||y.morn&&F.drag.k==="window")&&k%5===0)),(kt.moved||++O>4)&&(st(!0,!1),O=0),kt.bake&&(y.night||y.morn)){let $t=kt.bake==="with";g.body.castShadow=$t,st(!0,!0),Ct=!0}if(dt&&Fn(Mt,B),G){let $t=f?1:1-Math.exp(-Mt*5),Te=It();G.follow&&(G.t=Q());let Ve={t:Te.t.map((Ze,Ln)=>At(Ze,G.t[Ln],$t)),az:At(Te.az,G.az,$t),el:At(Te.el,G.el,$t),d:At(Te.d,G.d,$t)};yt(Ve),Math.abs(Te.d-G.d)<.02&&Math.abs(Te.az-G.az)<.004&&(G=null),D=B+300}else if(_>0&&!dt&&!$()){let $t=1-Math.exp(-Mt*5),Te=Q(),Ve=Te.map((Ln,gi)=>(Ln-p.target.getComponent(gi))*$t),Ze=new V(...Ve);p.target.add(Ze),u.c.position.add(Ze)}Nt&&p.target.clamp(ye,Le),p.update(),u.r.render(u.s,u.c),Ct&&(g.body.castShadow=!0,st(!0,!1),Ct=!1),k++||(n("#msg").hidden=!0,i.dataset.ready="1")}let Ct=!1,bt=new mr,Ot=new Tt,Vt=new V,Jt=new En(new V(0,1,0),0),Ht=new dn;function se(B,Mt){if(dt)return ai();let kt=r.getBoundingClientRect();Ot.set((B-kt.left)/kt.width*2-1,1-(Mt-kt.top)/kt.height*2),bt.setFromCamera(Ot,u.c);let $t=g.g.position,Te=gi=>bt.ray.intersectBox(gi,Vt)?Vt.distanceTo(u.c.position):1e9;if(E.lying){let gi=E.at("bed",0,.85,-.1);Ht.min.copy(gi).addScalar(-.42),Ht.max.copy(gi).addScalar(.42)}else Ht.min.set($t.x-.36,$t.y,$t.z-.36),Ht.max.set($t.x+.36,$t.y+1.3,$t.z+.36);let Ve=Te(Ht),Ze="meme",Ln=F.pick(Ot.x,Ot.y,u.c);if(Ln&&Ln.k!=="rug"&&Ln.d<Ve&&(Ve=Ln.d,Ze=Ln.k),Ze==="meme"&&Ve<1e9)return t.poke?.(),E.poke();if(Nt&&Ze!=="sofa"&&he.pose&&he.pose!=="look"&&In("look"),Ze!=="meme"){let gi=E.OWN[Ze];if(F.has(E.NEED[gi]??Ze))return E.go(gi);let go=F.P[Ze];return E.go("rest",new V(go[0]+Math.sin(go[3])*.9,0,go[2]+Math.cos(go[3])*.9))}!bt.ray.intersectPlane(Jt,Vt)||Math.abs(Vt.x)>d.W/2||Math.abs(Vt.z)>d.D/2||E.go("rest",Vt.clone().setY(0))}let te=null;r.addEventListener("pointerdown",B=>{te=te||Qe?{no:1}:{x:B.clientX,y:B.clientY,t:B.timeStamp,id:B.pointerId}}),l("pointerup",B=>{let Mt=te;te=null,Mt&&!Mt.no&&B.pointerId===Mt.id&&Math.hypot(B.clientX-Mt.x,B.clientY-Mt.y)<9&&B.timeStamp-Mt.t<450&&se(B.clientX,B.clientY)}),l("pointercancel",()=>{te=null}),p.addEventListener("start",()=>{P=!0,St=performance.now()+9e3,G=null,A=!0,pt()}),p.addEventListener("end",()=>{A=!1,z=performance.now()+700,St=performance.now()+9e3,pt()}),s("[data-k]").forEach(B=>{B.onclick=()=>{let Mt=B.dataset.k;Mt==="time"?x.time=B.dataset.v:L(B.dataset.v),w(),Mt==="time"?X():(gt.set(0,0,0),P=!1,G=Z(E.phase==="do"?_t(E.act):void 0))}}),s("[data-act]").forEach(B=>{B.onclick=()=>E.go(B.dataset.act)});let le=n("#auto");le.onclick=()=>{y.auto=!y.auto,le.setAttribute("aria-pressed",y.auto)},le.setAttribute("aria-pressed",y.auto);let tt=B=>B.preventDefault();r.addEventListener("webglcontextlost",tt),r.addEventListener("webglcontextrestored",()=>{u.env(),u.k.shadow.map?.dispose(),u.k.shadow.map=null;for(let B of[ht,ut.light])B.shadow.map?.dispose(),B.shadow.map=null;E.bake(),st(!0,!0),S=0,pt()});let Bt=0,dt=!1,St=0,Wt=0,zt=0,ee=0,Oe=!0,ze=n("#back"),be=26,gn=B=>{zt+=B;let Mt=Math.floor(zt/be)%3,kt=Math.sin(zt*.11),$t=u.c.aspect,Te=.2126,Ve=(()=>{let Ln=(d.W+d.D)/9.6;return Math.max(3.75*Ln/(Te*$t),(3+(Ln-1)*3.6)/Te)})(),Ze=q();if(Mt===0){let Ln=E.phase==="do"?_t(E.act):Math.PI/4;return{t:Ze,az:Math.max(.05,Math.min(1.5,Ln+kt*.16)),el:.22+Math.sin(zt*.07)*.04,d:Math.max(1.7/(Te*$t),1.75/Te)}}return Mt===1?{t:[Ze[0]*.55,1,Ze[2]*.55],az:Math.PI/4+kt*.42,el:.34,d:Ve*.56}:{t:[0,1.05,0],az:Math.PI/4+kt*.3,el:.47+Math.sin(zt*.07)*.05,d:Ve*1.04}},Fn=(B,Mt)=>{if(A||Mt<St||f)return;let kt=gn(B),$t=It(),Te=1-Math.exp(-B*1.1);yt({t:$t.t.map((Ve,Ze)=>At(Ve,kt.t[Ze],Te)),az:At($t.az,kt.az,Te),el:At($t.el,kt.el,Te),d:At($t.d,kt.d,Te)}),p.update()},ai=()=>{ze.classList.add("on"),clearTimeout(ee),ee=setTimeout(()=>ze.classList.remove("on"),3500)},Fi=B=>{dt=B,U(),a.classList.toggle("gaze",B),G=null,P=!1,St=0,zt=0,B?(Oe=y.auto,y.auto=!f,n("#hint").hidden=!1,Bt=setTimeout(()=>{n("#hint").hidden=!0},4e3),ai(),ze.focus({preventScroll:!0})):(y.auto=Oe,L("all"),w(),ze.classList.remove("on"),clearTimeout(ee),G=Z(),n("#look").focus({preventScroll:!0})),pt()};n("#look").onclick=()=>Fi(!0),ze.onclick=()=>Fi(!1),l("keydown",B=>{dt&&(B.key==="Escape"?(B.preventDefault(),Fi(!1)):ai())}),l("mousemove",B=>{dt&&Math.abs(B.movementX)+Math.abs(B.movementY)>3&&ai()});let Qe=!1,I=null,it=!1,j=0,nt=null,Rt=n(".st"),Dt=n("#pop"),ae=n("#bag"),Ie=n("#tip"),We=new Set,Ee=null,pe="つかんで動かす。押すと、回す・しまう。",R=(B,Mt)=>{Ie.textContent=B,clearTimeout(j),Mt||(j=setTimeout(()=>{Ie.textContent=Qe?pe:Ie.dataset.t},4200))},J={sofa:"ソファ",tea:"お茶のテーブル",desk:"配信デスク",nook:"絵本コーナー",flowers:"お花の木箱",trophy:"トロフィー棚",stars:"星のモビール",shelf:"本棚",sun:"窓",sleep:"ベッド",fridge:"冷蔵庫",kitchen:"キッチン",tv:"テレビ",washer:"洗濯機"},at=()=>{n("#undo").disabled=!F.canUndo,n("#redo").disabled=!F.canRedo,n("#reset").disabled=!1,ae.replaceChildren();let B=F.out,Mt=document.createElement("span");Mt.textContent=B.length?"しまった家具":"しまった家具はありません",ae.append(Mt);for(let kt of B){let $t=document.createElement("button");$t.textContent=Qi[kt]+"を出す",$t.dataset.fetch=kt,$t.onclick=()=>{F.fetch(kt)?(ct(),Pt(kt),R(Qi[kt]+"を出しました")):R("置ける場所がありません。ほかの家具を動かしてみてください。")},ae.append($t)}s("[data-act]").forEach(kt=>{let $t=E.NEED[kt.dataset.act];kt.hidden=!!$t&&!F.has($t)})},ct=()=>{E.survey(),E.dodge(),E.bake(),st(!0,!0),pt(),at(),F.has("desk")&&y.night&&v.night(y.night),w()},K=()=>{let B=E.lost();return B.length?e+"が行けない所："+B.map(Mt=>J[Mt]).join("、"):""},Pt=B=>{I=B,y.watch=B?v.it[B].position:null,Dt.hidden=!B,ae.hidden=!!B,B?(n("#name").textContent=Qi[B],n("#turn").hidden=!!Ye[B],F.show(B,F.P[B],!0)):F.show(null),pt()},Ft=B=>{if(Qe=B,U(),a.classList.toggle("edit",B),Ee=null,B)n("#msg").hidden=!0,y.hold=y.auto,y.auto=!1,E.go("rest"),L("all"),w(),P=!1,G=Z(),R(pe,!0),o.textContent=e+"：模様がえを見ています";else{let Mt=nt;Pt(null),y.auto=y.hold,Ie.textContent=Ie.dataset.t,clearTimeout(j),ct();let kt=Mt&&F.has(Mt)&&E.OWN[Mt];kt&&E.go(kt)||(o.textContent=e+"："+E.A.rest.say());let $t=K();$t&&R($t)}nt=null,at(),pt()},Xt=B=>{let Mt=r.getBoundingClientRect();return[(B.clientX-Mt.left)/Mt.width*2-1,1-(B.clientY-Mt.top)/Mt.height*2]};Rt.addEventListener("pointerdown",B=>{if(!Qe||B.target!==r)return;if(We.add(B.pointerId),We.size>1){F.drag||(Ee=null);return}if(B.button)return;let Mt=F.pick(...Xt(B),u.c);Ee=Mt?{h:Mt,x:B.clientX,y:B.clientY,id:B.pointerId}:{x:B.clientX,y:B.clientY,id:B.pointerId},Mt&&(p.enableRotate=!1)},!0),l("pointermove",B=>{if(!Ee||B.pointerId!==Ee.id)return;let Mt=Math.hypot(B.clientX-Ee.x,B.clientY-Ee.y);Ee.h&&!F.drag&&Mt>7&&(p.enabled=!1,G=null,F.grab(Ee.h),I=Ee.h.k,y.watch=v.it[I].position),F.drag?(F.move(...Xt(B),u.c),it=!0,pt(),r.style.cursor="grabbing"):Mt>7&&(Ee.far=!0)});let qt=(B,Mt)=>{if(We.delete(B.pointerId),!Qe){We.size||(p.enabled=p.enableRotate=!0);return}if(F.drag&&Ee&&B.pointerId===Ee.id){let kt=F.drop(Mt);nt=kt.moved?kt.k:nt,ct(),Pt(kt.k);let $t=K();Mt?R("もとの場所にもどしました"):kt.full?R("そこには置けないので、もとの場所にもどしました。"):$t?R($t):kt.slid?R("ほかの家具と重ならない所に置きました。"):R(pe,!0),F.saved||R("この端末には保存できませんでした。"),Ee=null}else Ee&&B.pointerId===Ee.id&&(!Ee.far&&!Mt&&Pt(Ee.h?Ee.h.k===I?null:Ee.h.k:null),Ee=null);We.size||(p.enabled=p.enableRotate=!0,r.style.cursor="")};l("pointerup",B=>qt(B,!1)),l("pointercancel",B=>qt(B,!0)),n("#edit").onclick=()=>Ft(!0),n("#done").onclick=()=>Ft(!1);let ie=()=>{if(!(!I||Ye[I]))if(F.spin(I)){nt=I,ct();let B=K();R(B||pe,!B)}else R("ここだと回せません。広い所へ動かしてください。")},ce=()=>{if(!I)return;let B=I;F.stow(B),Pt(null),ct(),R(Qi[B]+"をしまいました")};n("#turn").onclick=ie,n("#stow").onclick=ce,n("#shut").onclick=()=>Pt(null);let Zt=B=>{if(!B())return;let Mt=I;Pt(null),ct(),Mt&&F.has(Mt)&&Pt(Mt)};n("#undo").onclick=()=>Zt(F.undo),n("#redo").onclick=()=>Zt(F.redo),n("#reset").onclick=()=>{Zt(F.reset),R("はじめの配置にしました。「もどす」で戻せます。")},n("#life").onclick=()=>{Zt(F.life),R("家電を置いて、本棚などをしまいました。")},l("keydown",B=>{if(!Qe)return;let Mt=B.key;if((B.ctrlKey||B.metaKey)&&Mt.toLowerCase()==="z")return B.preventDefault(),Zt(B.shiftKey?F.redo:F.undo);if(Mt==="Escape")return B.preventDefault(),I?Pt(null):Ft(!1);if(!I||B.target.closest?.("button"))return;let $t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[Mt];$t?(B.preventDefault(),F.nudge(I,...$t)&&(nt=I,ct())):Mt==="r"?ie():Mt==="Delete"&&ce()}),at();let ye=new V(-4,0,-3.4),Le=new V(4,3,3.4),he={shape:"sq",pose:"",bg:"room",name:!1},un=!0,ve=!1,Kt=()=>{let B=new Date;return[e+"のお部屋",[B.getFullYear(),B.getMonth()+1,B.getDate()].join(".")]},Pn=()=>{let[B,Mt]=Xh(he.bg,x.time);r.style.background=B?`linear-gradient(${B[0]} 50%,${B[1]})`:"repeating-conic-gradient(#fff 0 25%,#dcd6cf 0 50%) 0 0/20px 20px";let kt=n("#cap"),$t=Math.min(r.clientWidth,r.clientHeight),Te=r.parentNode;if(kt.hidden=!he.name,he.name){let Ve=Kt();kt.children[0].textContent=Ve[0],kt.children[1].textContent=Ve[1],kt.style.cssText=`left:${r.offsetLeft+$t*.045}px;bottom:${Te.clientHeight-r.offsetTop-r.clientHeight+$t*.04}px;font-size:${$t*.045}px;color:${Mt[0]};text-shadow:0 0 .35em ${Mt[1]},0 0 .12em ${Mt[1]}`}},_e=()=>{s("[data-p]").forEach(B=>B.setAttribute("aria-pressed",he[B.dataset.p]===B.dataset.v)),n("#name1").setAttribute("aria-pressed",he.name)},In=B=>{he.pose=y.pose=B,y.auto=un&&!B,B&&B!=="look"&&E.act!=="rest"&&!(E.act==="sofa"&&E.phase==="do")&&E.go("rest"),_e(),pt()},$n=B=>{Qe||(Nt=B,gt.set(0,0,0),a.classList.toggle("photo",B),p.enablePan=B,p.minDistance=B?2.6:3,P=!1,G=null,L("all"),U(),B?(un=y.auto,Object.assign(he,{pose:"",bg:"room",name:!1}),r.style.setProperty("--ra",Tr[he.shape][0]/Tr[he.shape][1]),n("#pt").textContent=matchMedia("(pointer:coarse)").matches?"指1本で回す、2本で大きさと位置":"ドラッグで回す、ホイールで大きさ、右ボタンで位置",_e()):(y.pose="",y.auto=un,y.eye=null,r.style.background="",n("#cap").hidden=!0),w(),S=0,pt(),n(B?"#shot":"#photo").focus({preventScroll:!0}))};s("[data-p]").forEach(B=>{B.onclick=()=>{let Mt=B.dataset.p,kt=B.dataset.v;if(Mt==="pose")return In(kt);he[Mt]=kt,Mt==="shape"?r.style.setProperty("--ra",Tr[kt][0]/Tr[kt][1]):Pn(),_e(),pt()}}),n("#name1").onclick=()=>{he.name=!he.name,_e(),Pn()},n("#photo").onclick=()=>$n(!0),n("#px").onclick=()=>$n(!1),n("#shot").onclick=async()=>{if(!(ve||!k||u.r.getContext().isContextLost())){ve=!0;try{let[B,Mt]=Tr[he.shape];E.wink();let kt=Nd(u,B,Mt,...Xh(he.bg,x.time),he.name?Kt():null);u.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),u.r.setSize(S,M,!1),u.c.aspect=S/M,u.c.updateProjectionMatrix(),u.r.render(u.s,u.c),f||(n("#flash").animate([{opacity:.9},{opacity:0}],300),await new Promise($t=>setTimeout($t,260))),h||await t.photo?.(kt)}catch(B){console.warn(B),n("#pt").textContent="うまく撮れませんでした。もう一度ためしてください。"}finally{ve=!1}}},l("keydown",B=>{if(!(B.key!=="Escape"||B.defaultPrevented||t.quiet?.())){if(Nt)return B.preventDefault(),$n(!1);!C&&!Qe&&!dt&&t.close()}},!0),n("#home").onclick=()=>t.close(),o.textContent=e+"："+E.A.rest.say(),w(),X(),ot.length?R("新しい家具「"+ot.join("・")+"」がふえました。置く所が足りないので「しまった家具」に入れてあります。「家具を動かす」から出せます。",!0):F.news.length&&R("冷蔵庫・キッチン・テレビ・洗濯機が使えるようになりました。「家具を動かす」の「くらしの配置」で、まとめて置けます。",!0),requestAnimationFrame(Et);let bn=()=>{h||(h=!0,c.abort(),clearTimeout(j),clearTimeout(ee),clearTimeout(Bt),p.dispose(),r.removeEventListener("webglcontextlost",tt),u.s.traverse(B=>{B.geometry?.dispose(),B.shadow?.dispose?.()}),u.s.environment?.dispose(),u.r.dispose(),u.r.forceContextLoss(),i.replaceChildren(),i.className="",delete i.dataset.ready)},Bi=B=>{C=B,Qe&&Ft(!1),dt&&Fi(!1),Nt&&$n(!1),a.classList.toggle("r3s",B),L("all"),U(),w(),P=!1,S=0,pt()};return Bi(C),n("#pick").hidden=!t.pick,n("#pick").onclick=()=>t.pick(),{ok:!0,mini:Bi,close:bn,near(B=_<=.5){return L(B?"near":"all"),P=!1,gt.set(0,0,0),G=Z(E.phase==="do"?_t(E.act):void 0),w(),pt(),B},get zoom(){return _},L:E,ar:F,cam:It,at(B){let Mt=E.bx[B].getCenter(new V).project(u.c),kt=r.getBoundingClientRect();return[kt.left+(Mt.x+1)/2*kt.width,kt.top+(1-Mt.y)/2*kt.height]},me(){let B=new V(...q());B.project(u.c);let Mt=r.getBoundingClientRect();return[Mt.left+(B.x+1)/2*Mt.width,Mt.top+(1-B.y)/2*Mt.height]},get edit(){return Qe},get gaze(){return dt},get photo(){return Nt}}}return Vd(dv);})();
