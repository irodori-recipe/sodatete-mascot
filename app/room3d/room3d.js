var Room3D=(()=>{var Ia=Object.defineProperty;var id=Object.getOwnPropertyDescriptor;var sd=Object.getOwnPropertyNames;var rd=Object.prototype.hasOwnProperty;var od=(i,t)=>{for(var e in t)Ia(i,e,{get:t[e],enumerable:!0})},ad=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of sd(t))!rd.call(i,s)&&s!==e&&Ia(i,s,{get:()=>t[s],enumerable:!(n=id(t,s))||n.enumerable});return i};var ld=i=>ad(Ia({},"__esModule",{value:!0}),i);var Px={};od(Px,{open:()=>Rx});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cd=0,Mh=1,hd=2;var ha=1,ud=2,ci=3,Ni=0,He=1,Ie=2,Ui=0,Os=1,ji=2,bh=3,Sh=4,fd=5,Zi=100,dd=101,pd=102,md=103,gd=104,_d=200,yd=201,xd=202,vd=203,pl=204,ml=205,Md=206,bd=207,Sd=208,wd=209,Ed=210,Ad=211,Td=212,Cd=213,Rd=214,gl=0,_l=1,yl=2,ks=3,xl=4,vl=5,Ml=6,bl=7,Vu=0,Pd=1,Id=2,Gn=0,Ld=1,Dd=2,Ud=3,Nd=4,Od=5,Fd=6,Bc=7,wh="attached",Bd="detached",Hu=300,Vs=301,Hs=302,Sl=303,wl=304,ua=306,Qi=1e3,Ji=1001,El=1002,wn=1003,zd=1004;var eo=1005;var Jn=1006,La=1007;var Ki=1008;var fi=1009,Gu=1010,Wu=1011,Pr=1012,zc=1013,ts=1014,Kn=1015,qr=1016,kc=1017,Vc=1018,Gs=1020,Xu=35902,qu=1021,Yu=1022,Dn=1023,Zu=1024,$u=1025,Fs=1026,Ws=1027,Ju=1028,Hc=1029,Ku=1030,Gc=1031;var Wc=1033,Do=33776,Uo=33777,No=33778,Oo=33779,Al=35840,Tl=35841,Cl=35842,Rl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37808,Ul=37809,Nl=37810,Ol=37811,Fl=37812,Bl=37813,zl=37814,kl=37815,Vl=37816,Hl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,Fo=36492,Yl=36494,Zl=36495,ju=36283,$l=36284,Jl=36285,Kl=36286;var Bo=2300,jl=2301,Da=2302,Eh=2400,Ah=2401,Th=2402;var kd=3200,Vd=3201;var Qu=0,Hd=1,Li="",Xe="srgb",ir="srgb-linear",fa="linear",we="srgb";var gs=7680;var Ch=519,Gd=512,Wd=513,Xd=514,tf=515,qd=516,Yd=517,Zd=518,$d=519,Ql=35044;var Rh="300 es",hi=2e3,zo=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,wr=Math.PI/180,Xs=180/Math.PI;function Wn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Xc(i,t){return(i%t+t)%t}function Jd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kd(i,t,e){return i!==t?(e-i)/(t-i):0}function Er(i,t,e){return(1-e)*i+e*t}function jd(i,t,e,n){return Er(i,t,1-Math.exp(-e*n))}function Qd(i,t=1){return t-Math.abs(Xc(i,t*2)-t)}function tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ep(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function np(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ip(i,t){return i+Math.random()*(t-i)}function sp(i){return i*(.5-Math.random())}function rp(i){i!==void 0&&(Ph=i);let t=Ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function op(i){return i*wr}function ap(i){return i*Xs}function lp(i){return(i&i-1)===0&&i!==0}function cp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function up(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ef={DEG2RAD:wr,RAD2DEG:Xs,generateUUID:Wn,clamp:qe,euclideanModulo:Xc,mapLinear:Jd,inverseLerp:Kd,lerp:Er,damp:jd,pingpong:Qd,smoothstep:tp,smootherstep:ep,randInt:np,randFloat:ip,randFloatSpread:sp,seededRandom:rp,degToRad:op,radToDeg:ap,isPowerOfTwo:lp,ceilPowerOfTwo:cp,floorPowerOfTwo:hp,setQuaternionFromProperEuler:up,normalize:be,denormalize:Hn},vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],w=s[1],x=s[4],y=s[7],L=s[2],E=s[5],R=s[8];return r[0]=o*_+a*w+l*L,r[3]=o*g+a*x+l*E,r[6]=o*p+a*y+l*R,r[1]=c*_+h*w+f*L,r[4]=c*g+h*x+f*E,r[7]=c*p+h*y+f*R,r[2]=u*_+d*w+m*L,r[5]=u*g+d*x+m*E,r[8]=u*p+d*y+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ua=new ae;function nf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=Ir("canvas");return i.style.display="block",i}var Ih={};function br(i){i in Ih||(Ih[i]=!0,console.warn(i))}function dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function pp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lh=[.64,.33,.3,.6,.15,.06],Dh=[.2126,.7152,.0722],Uh=[.3127,.329],Nh=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[ir]:{primaries:Lh,whitePoint:Uh,transfer:fa,toXYZ:Nh,fromXYZ:Oh,luminanceCoefficients:Dh,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:Lh,whitePoint:Uh,transfer:we,toXYZ:Nh,fromXYZ:Oh,luminanceCoefficients:Dh,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});var _s,tc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=Ir("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,pn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=Jn,o=Ki,a=Dn,l=fi,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Wn(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Hu;pn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(d+1)/2,L=(p+1)/2,E=(h+u)/4,R=(f+_)/4,N=(m+g)/4;return x>y&&x>L?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=R/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=N/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=N/r),this.set(n,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(f-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vo=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nc=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(f!==_||l!==u||c!==d||h!==m){let g=1-a,p=l*u+c*d+h*m+f*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let L=Math.sqrt(x),E=Math.atan2(L,p*w);g=Math.sin(g*E)/L,a=Math.sin(a*E)/L}let y=a*w;if(l=l*g+u*y,c=c*g+d*y,h=h*g+m*y,f=f*g+_*y,g===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new U,Fh=new hn,on=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),io.subVectors(this.max,pr),ys.subVectors(t.a,pr),xs.subVectors(t.b,pr),vs.subVectors(t.c,pr),Ai.subVectors(xs,ys),Ti.subVectors(vs,xs),Vi.subVectors(ys,vs);let e=[0,-Ai.z,Ai.y,0,-Ti.z,Ti.y,0,-Vi.z,Vi.y,Ai.z,0,-Ai.x,Ti.z,0,-Ti.x,Vi.z,0,-Vi.x,-Ai.y,Ai.x,0,-Ti.y,Ti.x,0,-Vi.y,Vi.x,0];return!Fa(e,ys,xs,vs,io)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,ys,xs,vs,io))?!1:(so.crossVectors(Ai,Ti),e=[so.x,so.y,so.z],Fa(e,ys,xs,vs,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,no=new on,ys=new U,xs=new U,vs=new U,Ai=new U,Ti=new U,Vi=new U,pr=new U,io=new U,so=new U,Hi=new U;function Fa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yp=new on,mr=new U,Ba=new U,Oi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Ba)),this.expandByPoint(mr.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new U,za=new U,ro=new U,Ci=new U,ka=new U,oo=new U,Va=new U,jn=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){za.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=Ci.dot(this.direction),l=-Ci.dot(ro),c=Ci.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(za).addScaledVector(ro,u),d}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){ka.subVectors(e,t),oo.subVectors(n,t),Va.crossVectors(ka,oo);let o=this.direction.dot(Va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let l=a*this.direction.dot(oo.crossVectors(Ci,oo));if(l<0)return null;let c=a*this.direction.dot(ka.cross(Ci));if(c<0||l+c>o)return null;let h=-a*Ci.dot(Va);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,_,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,vp)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ri.crossVectors(n,bn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ri.crossVectors(n,bn)),Ri.normalize(),ao.crossVectors(bn,Ri),s[0]=Ri.x,s[4]=ao.x,s[8]=bn.x,s[1]=Ri.y,s[5]=ao.y,s[9]=bn.y,s[2]=Ri.z,s[6]=ao.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],w=n[3],x=n[7],y=n[11],L=n[15],E=s[0],R=s[4],N=s[8],S=s[12],M=s[1],I=s[5],G=s[9],z=s[13],V=s[2],O=s[6],W=s[10],pt=s[14],j=s[3],mt=s[7],Tt=s[11],At=s[15];return r[0]=o*E+a*M+l*V+c*j,r[4]=o*R+a*I+l*O+c*mt,r[8]=o*N+a*G+l*W+c*Tt,r[12]=o*S+a*z+l*pt+c*At,r[1]=h*E+f*M+u*V+d*j,r[5]=h*R+f*I+u*O+d*mt,r[9]=h*N+f*G+u*W+d*Tt,r[13]=h*S+f*z+u*pt+d*At,r[2]=m*E+_*M+g*V+p*j,r[6]=m*R+_*I+g*O+p*mt,r[10]=m*N+_*G+g*W+p*Tt,r[14]=m*S+_*z+g*pt+p*At,r[3]=w*E+x*M+y*V+L*j,r[7]=w*R+x*I+y*O+L*mt,r[11]=w*N+x*G+y*W+L*Tt,r[15]=w*S+x*z+y*pt+L*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+_*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],w=f*g*c-_*u*c+_*l*d-a*g*d-f*l*p+a*u*p,x=m*u*c-h*g*c-m*l*d+o*g*d+h*l*p-o*u*p,y=h*_*c-m*f*c+m*a*d-o*_*d-h*a*p+o*f*p,L=m*f*l-h*_*l-m*a*u+o*_*u+h*a*g-o*f*g,E=e*w+n*x+s*y+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=w*R,t[1]=(_*u*r-f*g*r-_*s*d+n*g*d+f*s*p-n*u*p)*R,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*R,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*R,t[4]=x*R,t[5]=(h*g*r-m*u*r+m*s*d-e*g*d-h*s*p+e*u*p)*R,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*R,t[8]=y*R,t[9]=(m*f*r-h*_*r-m*n*d+e*_*d+h*n*p-e*f*p)*R,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*R,t[12]=L*R,t[13]=(h*_*s-m*f*s+m*n*u-e*_*u-h*n*g+e*f*g)*R,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*g-e*a*g)*R,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,_=o*h,g=o*f,p=a*f,w=l*c,x=l*h,y=l*f,L=n.x,E=n.y,R=n.z;return s[0]=(1-(_+p))*L,s[1]=(d+y)*L,s[2]=(m-x)*L,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+p))*E,s[6]=(g+w)*E,s[7]=0,s[8]=(m+x)*R,s[9]=(g-w)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let c=1/r,h=1/o,f=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,m;if(a===hi)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===zo)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,m,_;if(a===hi)m=(o+r)*f,_=-2*f;else if(a===zo)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new U,kn=new ue,xp=new U(0,0,0),vp=new U(1,1,1),Ri=new U,ao=new U,bn=new U,Bh=new ue,zh=new hn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mp=0,kh=new U,bs=new hn,oi=new ue,lo=new U,gr=new U,bp=new U,Sp=new hn,Vh=new U(1,0,0),Hh=new U(0,1,0),Gh=new U(0,0,1),Wh={type:"added"},wp={type:"removed"},Ss={type:"childadded",child:null},Ha={type:"childremoved",child:null},Ye=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Un,n=new hn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new ae}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(gr,lo,this.up):oi.lookAt(lo,gr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(oi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wp),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new U(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new U,ai=new U,Ga=new U,li=new U,ws=new U,Es=new U,Xh=new U,Wa=new U,Xa=new U,qa=new U,Ya=new Me,Za=new Me,$a=new Me,Di=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),ai.subVectors(n,e),Ga.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(ai),l=Vn.dot(Ga),c=ai.dot(ai),h=ai.dot(Ga),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ya.setScalar(0),Za.setScalar(0),$a.setScalar(0),Ya.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ya,r.x),o.addScaledVector(Za,r.y),o.addScaledVector($a,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),ai.subVectors(t,e),Vn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Vn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Es.subVectors(r,n),Wa.subVectors(t,n);let l=ws.dot(Wa),c=Es.dot(Wa);if(l<=0&&c<=0)return e.copy(n);Xa.subVectors(t,s);let h=ws.dot(Xa),f=Es.dot(Xa);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ws,o);qa.subVectors(t,r);let d=ws.dot(qa),m=Es.dot(qa);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Es,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Xh.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Xh,a);let p=1/(g+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(ws,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},co={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Xc(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ja(o,r,t+1/3),this.g=Ja(o,r,t),this.b=Ja(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return xe.fromWorkingColorSpace(cn.copy(this),t),Math.round(qe(cn.r*255,0,255))*65536+Math.round(qe(cn.g*255,0,255))*256+Math.round(qe(cn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Xe){xe.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(co);let n=Er(Pi.h,co.h,e),s=Er(Pi.s,co.s,e),r=Er(Pi.l,co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Qt;Qt.NAMES=sf;var Ep=0,Qn=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Wn(),this.name="",this.blending=Os,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pl&&(n.blendSrc=this.blendSrc),this.blendDst!==ml&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ne=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new U,ho=new vt,ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ql&&(t.usage=this.usage),t}};var qs=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ho=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ap=0,Ln=new ue,Ka=new Ye,As=new U,Sn=new on,_r=new on,nn=new U,Se=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?Ho:qs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Sn.min,_r.min),Sn.expandByPoint(nn),nn.addVectors(Sn.max,_r.max),Sn.expandByPoint(nn)):(Sn.expandByPoint(_r.min),Sn.expandByPoint(_r.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(t,c),nn.add(As)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new U,l[N]=new U;let c=new U,h=new U,f=new U,u=new vt,d=new vt,m=new vt,_=new U,g=new U;function p(N,S,M){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,N),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(I),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[N].add(_),a[S].add(_),a[M].add(_),l[N].add(g),l[S].add(g),l[M].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,S=w.length;N<S;++N){let M=w[N],I=M.start,G=M.count;for(let z=I,V=I+G;z<V;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let x=new U,y=new U,L=new U,E=new U;function R(N){L.fromBufferAttribute(s,N),E.copy(L);let S=a[N];x.copy(S),x.sub(L.multiplyScalar(L.dot(S))).normalize(),y.crossVectors(E,S);let I=y.dot(l[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,I)}for(let N=0,S=w.length;N<S;++N){let M=w[N],I=M.start,G=M.count;for(let z=I,V=I+G;z<V;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new ze(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new ue,Gi=new jn,uo=new Oi,Yh=new U,fo=new U,po=new U,mo=new U,ja=new U,go=new U,Zh=new U,_o=new U,Bt=class extends Ye{constructor(t=new Se,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(ja.fromBufferAttribute(f,t),o?go.addScaledVector(ja,h):go.addScaledVector(ja.sub(e),h))}e.add(go)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(uo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(uo,Yh)===null||Gi.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,L=x;y<L;y+=3){let E=a.getX(y),R=a.getX(y+1),N=a.getX(y+2);s=yo(this,p,t,n,c,h,f,E,R,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let w=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=yo(this,o,t,n,c,h,f,w,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,L=x;y<L;y+=3){let E=y,R=y+1,N=y+2;s=yo(this,p,t,n,c,h,f,E,R,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let w=g,x=g+1,y=g+2;s=yo(this,o,t,n,c,h,f,w,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Tp(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;_o.copy(a),_o.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_o);return c<e.near||c>e.far?null:{distance:c,point:_o.clone(),object:i}}function yo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fo),i.getVertexPosition(l,po),i.getVertexPosition(c,mo);let h=Tp(i,t,e,n,fo,po,mo,Zh);if(h){let f=new U;Di.getBarycoord(Zh,fo,po,mo,f),s&&(h.uv=Di.getInterpolatedAttribute(s,a,l,c,f,new vt)),r&&(h.uv1=Di.getInterpolatedAttribute(r,a,l,c,f,new vt)),o&&(h.normal=Di.getInterpolatedAttribute(o,a,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};Di.getNormal(fo,po,mo,u.normal),h.face=u,h.barycoord=f}return h}var mi=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function m(_,g,p,w,x,y,L,E,R,N,S){let M=y/R,I=L/N,G=y/2,z=L/2,V=E/2,O=R+1,W=N+1,pt=0,j=0,mt=new U;for(let Tt=0;Tt<W;Tt++){let At=Tt*I-z;for(let Gt=0;Gt<O;Gt++){let $t=Gt*M-G;mt[_]=$t*w,mt[g]=At*x,mt[p]=V,c.push(mt.x,mt.y,mt.z),mt[_]=0,mt[g]=0,mt[p]=E>0?1:-1,h.push(mt.x,mt.y,mt.z),f.push(Gt/R),f.push(1-Tt/N),pt+=1}}for(let Tt=0;Tt<N;Tt++)for(let At=0;At<R;At++){let Gt=u+At+O*Tt,$t=u+At+O*(Tt+1),T=u+(At+1)+O*(Tt+1),F=u+(At+1)+O*Tt;l.push(Gt,$t,F),l.push($t,T,F),j+=6}a.addGroup(d,j,S),d+=j,u+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Rp={clone:Ys,merge:fn},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Go=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new U,$h=new vt,Jh=new vt,Je=class extends Go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Jh),e.subVectors(Jh,$h)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,Cs=1,ic=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Ts,Cs,t,e);s.layers=this.layers,this.add(s);let r=new Je(Ts,Cs,t,e);r.layers=this.layers,this.add(r);let o=new Je(Ts,Cs,t,e);o.layers=this.layers,this.add(o);let a=new Je(Ts,Cs,t,e);a.layers=this.layers,this.add(a);let l=new Je(Ts,Cs,t,e);l.layers=this.layers,this.add(l);let c=new Je(Ts,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wo=class extends pn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Vs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sc=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Ui});r.uniforms.tEquirect.value=e;let o=new Bt(s,r),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Jn),new ic(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qa=new U,Lp=new U,Dp=new ae,dn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qa.subVectors(n,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(Qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Oi,xo=new U,Dr=class{constructor(t=new dn,e=new dn,n=new dn,s=new dn,r=new dn,o=new dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],_=s[10],g=s[11],p=s[12],w=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-d,y-p).normalize(),n[1].setComponents(l+r,u+c,g+d,y+p).normalize(),n[2].setComponents(l+o,u+h,g+m,y+w).normalize(),n[3].setComponents(l-o,u-h,g-m,y-w).normalize(),n[4].setComponents(l-a,u-f,g-_,y-x).normalize(),e===hi)n[5].setComponents(l+a,u+f,g+_,y+x).normalize();else if(e===zo)n[5].setComponents(a,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function of(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Up(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ke=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let w=p*u-o;for(let x=0;x<c;x++){let y=x*f-r;m.push(y,-w,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let x=w+c*p,y=w+c*(p+1),L=w+1+c*(p+1),E=w+1+c*p;d.push(x,y,E),d.push(y,L,E)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Dm=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,og=`#define TOON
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
}`,ag=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Np,alphahash_pars_fragment:Op,alphamap_fragment:Fp,alphamap_pars_fragment:Bp,alphatest_fragment:zp,alphatest_pars_fragment:kp,aomap_fragment:Vp,aomap_pars_fragment:Hp,batching_pars_vertex:Gp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Qp,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,cube_uv_reflection_fragment:rm,defaultnormal_vertex:om,displacementmap_pars_vertex:am,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:fm,envmap_fragment:dm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Tm,envmap_vertex:_m,fog_vertex:ym,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:Mm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:Sm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Rm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Im,lights_physical_fragment:Lm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Om,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:km,map_fragment:Vm,map_pars_fragment:Hm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:Zm,morphnormal_vertex:$m,morphtarget_pars_vertex:Jm,morphtarget_vertex:Km,normal_fragment_begin:jm,normal_fragment_maps:Qm,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:f0,dithering_pars_fragment:d0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:y0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:M0,skinning_vertex:b0,skinnormal_vertex:S0,specularmap_fragment:w0,specularmap_pars_fragment:E0,tonemapping_fragment:A0,tonemapping_pars_fragment:T0,transmission_fragment:C0,transmission_pars_fragment:R0,uv_pars_fragment:P0,uv_pars_vertex:I0,uv_vertex:L0,worldpos_vertex:D0,background_vert:U0,background_frag:N0,backgroundCube_vert:O0,backgroundCube_frag:F0,cube_vert:B0,cube_frag:z0,depth_vert:k0,depth_frag:V0,distanceRGBA_vert:H0,distanceRGBA_frag:G0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:$0,meshlambert_vert:J0,meshlambert_frag:K0,meshmatcap_vert:j0,meshmatcap_frag:Q0,meshnormal_vert:tg,meshnormal_frag:eg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:og,meshtoon_frag:ag,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:fg,sprite_frag:dg},kt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},$n={basic:{uniforms:fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:fn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:fn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:fn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:fn([kt.points,kt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:fn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:fn([kt.common,kt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:fn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:fn([kt.sprite,kt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:fn([kt.common,kt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:fn([kt.lights,kt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};$n.physical={uniforms:fn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var vo={r:0,b:0,g:0},Xi=new Un,pg=new ue;function mg(i,t,e,n,s,r,o){let a=new Qt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function _(w){let x=!1,y=m(w);y===null?p(a,l):y&&y.isColor&&(p(y,1),x=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,x){let y=m(x);y&&(y.isCubeTexture||y.mapping===ua)?(h===void 0&&(h=new Bt(new mi(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ys($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(x.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Xi)),h.material.toneMapped=xe.getTransfer(y.colorSpace)!==we,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Bt(new Ke(2,2),new ti({name:"BackgroundMaterial",uniforms:Ys($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=xe.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(vo,rf(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:g}}function gg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,I,G,z,V){let O=!1,W=f(z,G,I);r!==W&&(r=W,c(r.object)),O=d(M,z,G,V),O&&m(M,z,G,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(M,I,G,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,I,G){let z=G.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let O=V[I.id];O===void 0&&(O={},V[I.id]=O);let W=O[z];return W===void 0&&(W=u(l()),O[z]=W),W}function u(M){let I=[],G=[],z=[];for(let V=0;V<e;V++)I[V]=0,G[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,I,G,z){let V=r.attributes,O=I.attributes,W=0,pt=G.getAttributes();for(let j in pt)if(pt[j].location>=0){let Tt=V[j],At=O[j];if(At===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),Tt===void 0||Tt.attribute!==At||At&&Tt.data!==At.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function m(M,I,G,z){let V={},O=I.attributes,W=0,pt=G.getAttributes();for(let j in pt)if(pt[j].location>=0){let Tt=O[j];Tt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor));let At={};At.attribute=Tt,Tt&&Tt.data&&(At.data=Tt.data),V[j]=At,W++}r.attributes=V,r.attributesNum=W,r.index=z}function _(){let M=r.newAttributes;for(let I=0,G=M.length;I<G;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let G=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;G[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),V[M]!==I&&(i.vertexAttribDivisor(M,I),V[M]=I)}function w(){let M=r.newAttributes,I=r.enabledAttributes;for(let G=0,z=I.length;G<z;G++)I[G]!==M[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function x(M,I,G,z,V,O,W){W===!0?i.vertexAttribIPointer(M,I,G,V,O):i.vertexAttribPointer(M,I,G,z,V,O)}function y(M,I,G,z){_();let V=z.attributes,O=G.getAttributes(),W=I.defaultAttributeValues;for(let pt in O){let j=O[pt];if(j.location>=0){let mt=V[pt];if(mt===void 0&&(pt==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),pt==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),mt!==void 0){let Tt=mt.normalized,At=mt.itemSize,Gt=t.get(mt);if(Gt===void 0)continue;let $t=Gt.buffer,T=Gt.type,F=Gt.bytesPerElement,q=T===i.INT||T===i.UNSIGNED_INT||mt.gpuType===zc;if(mt.isInterleavedBufferAttribute){let B=mt.data,J=B.stride,Q=mt.offset;if(B.isInstancedInterleavedBuffer){for(let ot=0;ot<j.locationSize;ot++)p(j.location+ot,B.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ot=0;ot<j.locationSize;ot++)g(j.location+ot);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let ot=0;ot<j.locationSize;ot++)x(j.location+ot,At/j.locationSize,T,Tt,J*F,(Q+At/j.locationSize*ot)*F,q)}else{if(mt.isInstancedBufferAttribute){for(let B=0;B<j.locationSize;B++)p(j.location+B,mt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let B=0;B<j.locationSize;B++)g(j.location+B);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let B=0;B<j.locationSize;B++)x(j.location+B,At/j.locationSize,T,Tt,At*F,At/j.locationSize*B*F,q)}}else if(W!==void 0){let Tt=W[pt];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(j.location,Tt);break;case 3:i.vertexAttrib3fv(j.location,Tt);break;case 4:i.vertexAttrib4fv(j.location,Tt);break;default:i.vertexAttrib1fv(j.location,Tt)}}}}w()}function L(){N();for(let M in n){let I=n[M];for(let G in I){let z=I[G];for(let V in z)h(z[V].object),delete z[V];delete I[G]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let G in I){let z=I[G];for(let V in z)h(z[V].object),delete z[V];delete I[G]}delete n[M.id]}function R(M){for(let I in n){let G=n[I];if(G[M.id]===void 0)continue;let z=G[M.id];for(let V in z)h(z[V].object),delete z[V];delete G[M.id]}}function N(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function _g(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*u[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let N=R===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==fi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Kn&&!N)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:L,maxSamples:E}}function xg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new dn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,x=w*4,y=p.clippingState||null;l.value=y,y=h(m,u,x,d);for(let L=0;L!==x;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=d+_*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(f[x]).applyMatrix4(w,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function vg(i){let t=new WeakMap;function e(o,a){return a===Sl?o.mapping=Vs:a===wl&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sl||a===wl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xo=class extends Go{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,Kh=[.125,.215,.35,.446,.526,.582],$i=20,tl=new Xo,jh=new Qt,el=null,nl=0,il=0,sl=!1,Yi=(1+Math.sqrt(5))/2,Rs=1/Yi,Qh=[new U(-Yi,Rs,0),new U(Yi,Rs,0),new U(-Rs,0,Yi),new U(Rs,0,Yi),new U(0,Yi,-Rs),new U(0,Yi,Rs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Zs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,Mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:qr,format:Dn,colorSpace:ir,depthBuffer:!1},s=tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=bg(r,t,e)}return s}_compileMaterial(t){let e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,n,s){let a=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(jh),h.toneMapping=Gn,h.autoClear=!1;let d=new Ne({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new Bt(new mi,d),_=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(jh),_=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Mo(s,w*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Mo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,tl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qh[(s-r-1)%Qh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Bt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$i-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):$i;g>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$i}`);let p=[],w=0;for(let R=0;R<$i;++R){let N=R/_,S=Math.exp(-N*N/2);p.push(S),R===0?w+=S:R<g&&(w+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;let y=this._sizeLods[s],L=3*y*(s>x-Us?s-x+Us:0),E=4*(this._cubeSize-y);Mo(e,L,E,3*y,2*y),l.setRenderTarget(e),l.render(f,tl)}};function Mg(i){let t=[],e=[],n=[],s=i,r=i-Us+1+Kh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Us?l=Kh[o-i+Us-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,_=3,g=2,p=1,w=new Float32Array(_*m*d),x=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,N=E>2?0:-1,S=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];w.set(S,_*m*E),x.set(u,g*m*E);let M=[E,E,E,E,E,E];y.set(M,p*m*E)}let L=new Se;L.setAttribute("position",new ze(w,_)),L.setAttribute("uv",new ze(x,g)),L.setAttribute("faceIndex",new ze(y,p)),t.push(L),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tu(i,t,e){let n=new pi(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bg(i,t,e){let n=new Float32Array($i),s=new U(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function eu(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function nu(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function Sg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sl||l===wl,h=l===Vs||l===Hs;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Zs(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Zs(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,m=f.attributes.position,_=0;if(d!==null){let w=d.array;_=d.version;for(let x=0,y=w.length;x<y;x+=3){let L=w[x+0],E=w[x+1],R=w[x+2];u.push(L,E,E,R,R,L)}}else if(m!==void 0){let w=m.array;_=m.version;for(let x=0,y=w.length/3-1;x<y;x+=3){let L=x+0,E=x+1,R=x+2;u.push(L,E,E,R,R,L)}}else return;let g=new(nf(u)?Ho:qs)(u,1);g.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Ag(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*o,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(u,d,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*_[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Tg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cg(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*L*4*f),R=new Vo(E,y,L,f);R.type=Kn,R.needsUpdate=!0;let N=x*4;for(let M=0;M<f;M++){let I=g[M],G=p[M],z=w[M],V=y*L*4*M;for(let O=0;O<I.count;O++){let W=O*N;d===!0&&(s.fromBufferAttribute(I,O),E[V+W+0]=s.x,E[V+W+1]=s.y,E[V+W+2]=s.z,E[V+W+3]=0),m===!0&&(s.fromBufferAttribute(G,O),E[V+W+4]=s.x,E[V+W+5]=s.y,E[V+W+6]=s.z,E[V+W+7]=0),_===!0&&(s.fromBufferAttribute(z,O),E[V+W+8]=s.x,E[V+W+9]=s.y,E[V+W+10]=s.z,E[V+W+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new vt(y,L)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Rg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var qo=class extends pn{constructor(t,e,n,s,r,o,a,l,c,h=Fs){if(h!==Fs&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fs&&(n=ts),n===void 0&&h===Ws&&(n=Gs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},af=new pn,iu=new qo(1,1),lf=new Vo,cf=new nc,hf=new Wo,su=[],ru=[],ou=new Float32Array(16),au=new Float32Array(9),lu=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Qe(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;au.set(n),i.uniformMatrix3fv(this.addr,!1,au),Qe(e,n)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),Qe(e,n)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iu.compareFunction=tf,r=iu):r=af,e.setTexture2D(t||r,s)}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cf,s)}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hf,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lf,s)}function $g(i){switch(i){case 5126:return Pg;case 35664:return Ig;case 35665:return Lg;case 35666:return Dg;case 35674:return Ug;case 35675:return Ng;case 35676:return Og;case 5124:case 35670:return Fg;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Hg;case 36295:return Gg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Jg(i,t){i.uniform1fv(this.addr,t)}function Kg(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function jg(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Qg(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function t_(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e_(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n_(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i_(i,t){i.uniform1iv(this.addr,t)}function s_(i,t){i.uniform2iv(this.addr,t)}function r_(i,t){i.uniform3iv(this.addr,t)}function o_(i,t){i.uniform4iv(this.addr,t)}function a_(i,t){i.uniform1uiv(this.addr,t)}function l_(i,t){i.uniform2uiv(this.addr,t)}function c_(i,t){i.uniform3uiv(this.addr,t)}function h_(i,t){i.uniform4uiv(this.addr,t)}function u_(i,t,e){let n=this.cache,s=t.length,r=da(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||af,r[o])}function f_(i,t,e){let n=this.cache,s=t.length,r=da(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cf,r[o])}function d_(i,t,e){let n=this.cache,s=t.length,r=da(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hf,r[o])}function p_(i,t,e){let n=this.cache,s=t.length,r=da(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lf,r[o])}function m_(i){switch(i){case 5126:return Jg;case 35664:return Kg;case 35665:return jg;case 35666:return Qg;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}},oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rl=/(\w+)(\])?(\[|\.)?/g;function cu(i,t){i.seq.push(t),i.map[t.id]=t}function g_(i,t,e){let n=i.name,s=n.length;for(rl.lastIndex=0;;){let r=rl.exec(n),o=rl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cu(e,c===void 0?new rc(a,i,t):new oc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ac(a),cu(e,f)),e=f}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);g_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var __=37297,y_=0;function x_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var uu=new ae;function v_(i){xe._getMatrix(uu,xe.workingColorSpace,i);let t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+x_(i.getShaderSource(t),o)}else return s}function M_(i,t){let e=v_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b_(i,t){let e;switch(t){case Ld:e="Linear";break;case Dd:e="Reinhard";break;case Ud:e="Cineon";break;case Nd:e="ACESFilmic";break;case Fd:e="AgX";break;case Bc:e="Neutral";break;case Od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bo=new U;function S_(){xe.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function E_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Sr(i){return i!==""}function du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(T_,R_)}var C_=new Map;function R_(i,t){let e=he[t];if(e===void 0){let n=C_.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lc(e)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(P_,I_)}function I_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function L_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ha?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function D_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Hs:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function U_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hs&&(t="ENVMAP_MODE_REFRACTION"),t}function N_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vu:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Id:t="ENVMAP_BLENDING_ADD";break}return t}function O_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function F_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=L_(e),c=D_(e),h=U_(e),f=N_(e),u=O_(e),d=w_(e),m=E_(r),_=s.createProgram(),g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(g=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?he.tonemapping_pars_fragment:"",e.toneMapping!==Gn?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,M_("linearToOutputTexel",e.outputColorSpace),S_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=lc(o),o=du(o,e),o=pu(o,e),a=lc(a),a=du(a,e),a=pu(a,e),o=mu(o),a=mu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=w+g+o,y=w+p+a,L=hu(s,s.VERTEX_SHADER,x),E=hu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(L).trim(),V=s.getShaderInfoLog(E).trim(),O=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,E);else{let pt=fu(s,L,"vertex"),j=fu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+pt+`
`+j)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||V==="")&&(W=!1);W&&(I.diagnostics={runnable:O,programLog:G,vertexShader:{log:z,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(L),s.deleteShader(E),N=new zs(s,_),S=A_(s,_)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,__)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=E,this}var B_=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hc(t),e.set(t,n)),n}},hc=class{constructor(t){this.id=B_++,this.code=t,this.usedTimes=0}};function z_(i,t,e,n,s,r,o){let a=new Lr,l=new cc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,I,G,z){let V=G.fog,O=z.geometry,W=S.isMeshStandardMaterial?G.environment:null,pt=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),j=pt&&pt.mapping===ua?pt.image.height:null,mt=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,At=Tt!==void 0?Tt.length:0,Gt=0;O.morphAttributes.position!==void 0&&(Gt=1),O.morphAttributes.normal!==void 0&&(Gt=2),O.morphAttributes.color!==void 0&&(Gt=3);let $t,T,F,q;if(mt){let pe=$n[mt];$t=pe.vertexShader,T=pe.fragmentShader}else $t=S.vertexShader,T=S.fragmentShader,l.update(S),F=l.getVertexShaderID(S),q=l.getFragmentShaderID(S);let B=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),Q=z.isInstancedMesh===!0,ot=z.isBatchedMesh===!0,ft=!!S.map,tt=!!S.matcap,ut=!!pt,D=!!S.aoMap,H=!!S.lightMap,X=!!S.bumpMap,gt=!!S.normalMap,$=!!S.displacementMap,Et=!!S.emissiveMap,yt=!!S.metalnessMap,A=!!S.roughnessMap,v=S.anisotropy>0,Y=S.clearcoat>0,at=S.dispersion>0,ht=S.iridescence>0,et=S.sheen>0,It=S.transmission>0,bt=v&&!!S.anisotropyMap,Lt=Y&&!!S.clearcoatMap,Vt=Y&&!!S.clearcoatNormalMap,Mt=Y&&!!S.clearcoatRoughnessMap,Dt=ht&&!!S.iridescenceMap,Xt=ht&&!!S.iridescenceThicknessMap,qt=et&&!!S.sheenColorMap,Ht=et&&!!S.sheenRoughnessMap,te=!!S.specularMap,ee=!!S.specularColorMap,le=!!S.specularIntensityMap,Z=It&&!!S.transmissionMap,Rt=It&&!!S.thicknessMap,lt=!!S.gradientMap,xt=!!S.alphaMap,Ot=S.alphaTest>0,Ut=!!S.alphaHash,ne=!!S.extensions,Ce=Gn;S.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Oe={shaderID:mt,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:T,defines:S.defines,customVertexShaderID:F,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ot,batchingColor:ot&&z._colorsTexture!==null,instancing:Q,instancingColor:Q&&z.instanceColor!==null,instancingMorph:Q&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ir,alphaToCoverage:!!S.alphaToCoverage,map:ft,matcap:tt,envMap:ut,envMapMode:ut&&pt.mapping,envMapCubeUVHeight:j,aoMap:D,lightMap:H,bumpMap:X,normalMap:gt,displacementMap:u&&$,emissiveMap:Et,normalMapObjectSpace:gt&&S.normalMapType===Hd,normalMapTangentSpace:gt&&S.normalMapType===Qu,metalnessMap:yt,roughnessMap:A,anisotropy:v,anisotropyMap:bt,clearcoat:Y,clearcoatMap:Lt,clearcoatNormalMap:Vt,clearcoatRoughnessMap:Mt,dispersion:at,iridescence:ht,iridescenceMap:Dt,iridescenceThicknessMap:Xt,sheen:et,sheenColorMap:qt,sheenRoughnessMap:Ht,specularMap:te,specularColorMap:ee,specularIntensityMap:le,transmission:It,transmissionMap:Z,thicknessMap:Rt,gradientMap:lt,opaque:S.transparent===!1&&S.blending===Os&&S.alphaToCoverage===!1,alphaMap:xt,alphaTest:Ot,alphaHash:Ut,combine:S.combine,mapUv:ft&&_(S.map.channel),aoMapUv:D&&_(S.aoMap.channel),lightMapUv:H&&_(S.lightMap.channel),bumpMapUv:X&&_(S.bumpMap.channel),normalMapUv:gt&&_(S.normalMap.channel),displacementMapUv:$&&_(S.displacementMap.channel),emissiveMapUv:Et&&_(S.emissiveMap.channel),metalnessMapUv:yt&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:bt&&_(S.anisotropyMap.channel),clearcoatMapUv:Lt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(S.sheenRoughnessMap.channel),specularMapUv:te&&_(S.specularMap.channel),specularColorMapUv:ee&&_(S.specularColorMap.channel),specularIntensityMapUv:le&&_(S.specularIntensityMap.channel),transmissionMapUv:Z&&_(S.transmissionMap.channel),thicknessMapUv:Rt&&_(S.thicknessMap.channel),alphaMapUv:xt&&_(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(gt||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(ft||xt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:J,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:ft&&S.map.isVideoTexture===!0&&xe.getTransfer(S.map.colorSpace)===we,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&xe.getTransfer(S.emissiveMap.colorSpace)===we,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ie,flipSided:S.side===He,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&S.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(w(M,S),x(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function w(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=m[S.type],I;if(M){let G=$n[M];I=Rp.clone(G.uniforms)}else I=S.uniforms;return I}function L(S,M){let I;for(let G=0,z=h.length;G<z;G++){let V=h[G];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new F_(i,M,S,r),h.push(I)),I}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:N}}function k_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function V_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,m,_,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function a(f,u,d,m,_,g){let p=o(f,u,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,_,g){let p=o(f,u,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||V_),n.length>1&&n.sort(u||_u),s.length>1&&s.sort(u||_u)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function H_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yu,i.set(n,[o])):s>=r.length?(o=new yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Qt};break;case"SpotLight":e={position:new U,direction:new U,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function W_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var X_=0;function q_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y_(i){let t=new G_,e=W_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ue,o=new ue;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,w=0,x=0,y=0,L=0,E=0,R=0;c.sort(q_);for(let S=0,M=c.length;S<M;S++){let I=c[S],G=I.color,z=I.intensity,V=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=G.r*z,f+=G.g*z,u+=G.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],z);R++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let pt=I.shadow,j=e.get(I);j.shadowIntensity=pt.intensity,j.shadowBias=pt.bias,j.shadowNormalBias=pt.normalBias,j.shadowRadius=pt.radius,j.shadowMapSize=pt.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=I.shadow.matrix,w++}n.directional[d]=W,d++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(G).multiplyScalar(z),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let pt=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,pt.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=pt.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=pt.intensity,j.shadowBias=pt.bias,j.shadowNormalBias=pt.normalBias,j.shadowRadius=pt.radius,j.shadowMapSize=pt.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=O,y++}_++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(G).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=W,g++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let pt=I.shadow,j=e.get(I);j.shadowIntensity=pt.intensity,j.shadowBias=pt.bias,j.shadowNormalBias=pt.normalBias,j.shadowRadius=pt.radius,j.shadowMapSize=pt.mapSize,j.shadowCameraNear=pt.camera.near,j.shadowCameraFar=pt.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=I.shadow.matrix,x++}n.point[m]=W,m++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.directionalLength!==d||N.pointLength!==m||N.spotLength!==_||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==w||N.numPointShadows!==x||N.numSpotShadows!==y||N.numSpotMaps!==L||N.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,N.directionalLength=d,N.pointLength=m,N.spotLength=_,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=w,N.numPointShadows=x,N.numSpotShadows=y,N.numSpotMaps=L,N.numLightProbes=R,n.version=X_++)}function l(c,h){let f=0,u=0,d=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let x=c[p];if(x.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function xu(i){let t=new Y_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Z_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xu(i),t.set(s,[a])):r>=o.length?(a=new xu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uc=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function K_(i,t,e){let n=new Dr,s=new vt,r=new vt,o=new Me,a=new uc({depthPacking:Vd}),l=new fc,c={},h=e.maxTextureSize,f={[Ni]:He,[He]:Ni,[Ie]:Ie},u=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:$_,fragmentShader:J_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Bt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let p=this.type;this.render=function(E,R,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ui),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let z=p!==ci&&this.type===ci,V=p===ci&&this.type!==ci;for(let O=0,W=E.length;O<W;O++){let pt=E[O],j=pt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let mt=j.getFrameExtents();if(s.multiply(mt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,j.mapSize.y=r.y)),j.map===null||z===!0||V===!0){let At=this.type!==ci?{minFilter:wn,magFilter:wn}:{};j.map!==null&&j.map.dispose(),j.map=new pi(s.x,s.y,At),j.map.texture.name=pt.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let Tt=j.getViewportCount();for(let At=0;At<Tt;At++){let Gt=j.getViewport(At);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),G.viewport(o),j.updateMatrices(pt,At),n=j.getFrustum(),y(R,N,j.camera,pt,this.type)}j.isPointLightShadow!==!0&&this.type===ci&&w(j,N),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,I)};function w(E,R){let N=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pi(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,N,u,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,N,d,_,null)}function x(E,R,N,S){let M=null,I=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=N.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=M.uuid,z=R.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let O=V[z];O===void 0&&(O=M.clone(),V[z]=O,R.addEventListener("dispose",L)),M=O}if(M.visible=R.visible,M.wireframe=R.wireframe,S===ci?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=i.properties.get(M);G.light=N}return M}function y(E,R,N,S,M){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ci)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let z=t.update(E),V=E.material;if(Array.isArray(V)){let O=z.groups;for(let W=0,pt=O.length;W<pt;W++){let j=O[W],mt=V[j.materialIndex];if(mt&&mt.visible){let Tt=x(E,mt,S,M);E.onBeforeShadow(i,E,R,N,z,Tt,j),i.renderBufferDirect(N,null,z,Tt,E,j),E.onAfterShadow(i,E,R,N,z,Tt,j)}}}else if(V.visible){let O=x(E,V,S,M);E.onBeforeShadow(i,E,R,N,z,O,null),i.renderBufferDirect(N,null,z,O,E,null),E.onAfterShadow(i,E,R,N,z,O,null)}}let G=E.children;for(let z=0,V=G.length;z<V;z++)y(G[z],R,N,S,M)}function L(E){E.target.removeEventListener("dispose",L);for(let N in c){let S=c[N],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var j_={[gl]:_l,[yl]:Ml,[xl]:bl,[ks]:vl,[_l]:gl,[Ml]:yl,[bl]:xl,[vl]:ks};function Q_(i,t){function e(){let Z=!1,Rt=new Me,lt=null,xt=new Me(0,0,0,0);return{setMask:function(Ot){lt!==Ot&&!Z&&(i.colorMask(Ot,Ot,Ot,Ot),lt=Ot)},setLocked:function(Ot){Z=Ot},setClear:function(Ot,Ut,ne,Ce,Oe){Oe===!0&&(Ot*=Ce,Ut*=Ce,ne*=Ce),Rt.set(Ot,Ut,ne,Ce),xt.equals(Rt)===!1&&(i.clearColor(Ot,Ut,ne,Ce),xt.copy(Rt))},reset:function(){Z=!1,lt=null,xt.set(-1,0,0,0)}}}function n(){let Z=!1,Rt=!1,lt=null,xt=null,Ot=null;return{setReversed:function(Ut){if(Rt!==Ut){let ne=t.get("EXT_clip_control");Rt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let Ce=Ot;Ot=null,this.setClear(Ce)}Rt=Ut},getReversed:function(){return Rt},setTest:function(Ut){Ut?B(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Ut){lt!==Ut&&!Z&&(i.depthMask(Ut),lt=Ut)},setFunc:function(Ut){if(Rt&&(Ut=j_[Ut]),xt!==Ut){switch(Ut){case gl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ut}},setLocked:function(Ut){Z=Ut},setClear:function(Ut){Ot!==Ut&&(Rt&&(Ut=1-Ut),i.clearDepth(Ut),Ot=Ut)},reset:function(){Z=!1,lt=null,xt=null,Ot=null,Rt=!1}}}function s(){let Z=!1,Rt=null,lt=null,xt=null,Ot=null,Ut=null,ne=null,Ce=null,Oe=null;return{setTest:function(pe){Z||(pe?B(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(pe){Rt!==pe&&!Z&&(i.stencilMask(pe),Rt=pe)},setFunc:function(pe,$e,ye){(lt!==pe||xt!==$e||Ot!==ye)&&(i.stencilFunc(pe,$e,ye),lt=pe,xt=$e,Ot=ye)},setOp:function(pe,$e,ye){(Ut!==pe||ne!==$e||Ce!==ye)&&(i.stencilOp(pe,$e,ye),Ut=pe,ne=$e,Ce=ye)},setLocked:function(pe){Z=pe},setClear:function(pe){Oe!==pe&&(i.clearStencil(pe),Oe=pe)},reset:function(){Z=!1,Rt=null,lt=null,xt=null,Ot=null,Ut=null,ne=null,Ce=null,Oe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,w=null,x=null,y=null,L=null,E=null,R=new Qt(0,0,0),N=0,S=!1,M=null,I=null,G=null,z=null,V=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,pt=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=pt>=1):j.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=pt>=2);let mt=null,Tt={},At=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),$t=new Me().fromArray(At),T=new Me().fromArray(Gt);function F(Z,Rt,lt,xt){let Ot=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(Z,Ut),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<lt;ne++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(Rt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Ut}let q={};q[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(i.DEPTH_TEST),o.setFunc(ks),X(!1),gt(Mh),B(i.CULL_FACE),D(Ui);function B(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function J(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function Q(Z,Rt){return f[Z]!==Rt?(i.bindFramebuffer(Z,Rt),f[Z]=Rt,Z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Rt),Z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ot(Z,Rt){let lt=d,xt=!1;if(Z){lt=u.get(Rt),lt===void 0&&(lt=[],u.set(Rt,lt));let Ot=Z.textures;if(lt.length!==Ot.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,ne=Ot.length;Ut<ne;Ut++)lt[Ut]=i.COLOR_ATTACHMENT0+Ut;lt.length=Ot.length,xt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(lt)}function ft(Z){return m!==Z?(i.useProgram(Z),m=Z,!0):!1}let tt={[Zi]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};tt[md]=i.MIN,tt[gd]=i.MAX;let ut={[_d]:i.ZERO,[yd]:i.ONE,[xd]:i.SRC_COLOR,[pl]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[ml]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function D(Z,Rt,lt,xt,Ot,Ut,ne,Ce,Oe,pe){if(Z===Ui){_===!0&&(J(i.BLEND),_=!1);return}if(_===!1&&(B(i.BLEND),_=!0),Z!==fd){if(Z!==g||pe!==S){if((p!==Zi||y!==Zi)&&(i.blendEquation(i.FUNC_ADD),p=Zi,y=Zi),pe)switch(Z){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}w=null,x=null,L=null,E=null,R.set(0,0,0),N=0,g=Z,S=pe}return}Ot=Ot||Rt,Ut=Ut||lt,ne=ne||xt,(Rt!==p||Ot!==y)&&(i.blendEquationSeparate(tt[Rt],tt[Ot]),p=Rt,y=Ot),(lt!==w||xt!==x||Ut!==L||ne!==E)&&(i.blendFuncSeparate(ut[lt],ut[xt],ut[Ut],ut[ne]),w=lt,x=xt,L=Ut,E=ne),(Ce.equals(R)===!1||Oe!==N)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Oe),R.copy(Ce),N=Oe),g=Z,S=!1}function H(Z,Rt){Z.side===Ie?J(i.CULL_FACE):B(i.CULL_FACE);let lt=Z.side===He;Rt&&(lt=!lt),X(lt),Z.blending===Os&&Z.transparent===!1?D(Ui):D(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let xt=Z.stencilWrite;a.setTest(xt),xt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Et(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(Z){M!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),M=Z)}function gt(Z){Z!==cd?(B(i.CULL_FACE),Z!==I&&(Z===Mh?i.cullFace(i.BACK):Z===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),I=Z}function $(Z){Z!==G&&(W&&i.lineWidth(Z),G=Z)}function Et(Z,Rt,lt){Z?(B(i.POLYGON_OFFSET_FILL),(z!==Rt||V!==lt)&&(i.polygonOffset(Rt,lt),z=Rt,V=lt)):J(i.POLYGON_OFFSET_FILL)}function yt(Z){Z?B(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function A(Z){Z===void 0&&(Z=i.TEXTURE0+O-1),mt!==Z&&(i.activeTexture(Z),mt=Z)}function v(Z,Rt,lt){lt===void 0&&(mt===null?lt=i.TEXTURE0+O-1:lt=mt);let xt=Tt[lt];xt===void 0&&(xt={type:void 0,texture:void 0},Tt[lt]=xt),(xt.type!==Z||xt.texture!==Rt)&&(mt!==lt&&(i.activeTexture(lt),mt=lt),i.bindTexture(Z,Rt||q[Z]),xt.type=Z,xt.texture=Rt)}function Y(){let Z=Tt[mt];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Vt(){try{i.texStorage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function qt(Z){$t.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),$t.copy(Z))}function Ht(Z){T.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),T.copy(Z))}function te(Z,Rt){let lt=c.get(Rt);lt===void 0&&(lt=new WeakMap,c.set(Rt,lt));let xt=lt.get(Z);xt===void 0&&(xt=i.getUniformBlockIndex(Rt,Z.name),lt.set(Z,xt))}function ee(Z,Rt){let xt=c.get(Rt).get(Z);l.get(Rt)!==xt&&(i.uniformBlockBinding(Rt,xt,Z.__bindingPointIndex),l.set(Rt,xt))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},mt=null,Tt={},f={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,w=null,x=null,y=null,L=null,E=null,R=new Qt(0,0,0),N=0,S=!1,M=null,I=null,G=null,z=null,V=null,$t.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:J,bindFramebuffer:Q,drawBuffers:ot,useProgram:ft,setBlending:D,setMaterial:H,setFlipSided:X,setCullFace:gt,setLineWidth:$,setPolygonOffset:Et,setScissorTest:yt,activeTexture:A,bindTexture:v,unbindTexture:Y,compressedTexImage2D:at,compressedTexImage3D:ht,texImage2D:Dt,texImage3D:Xt,updateUBOMapping:te,uniformBlockBinding:ee,texStorage2D:Vt,texStorage3D:Mt,texSubImage2D:et,texSubImage3D:It,compressedTexSubImage2D:bt,compressedTexSubImage3D:Lt,scissor:qt,viewport:Ht,reset:le}}function vu(i,t,e,n){let s=ty(n);switch(e){case qu:return i*t;case Zu:return i*t;case $u:return i*t*2;case Ju:return i*t/s.components*s.byteLength;case Hc:return i*t/s.components*s.byteLength;case Ku:return i*t*2/s.components*s.byteLength;case Gc:return i*t*2/s.components*s.byteLength;case Yu:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case Wc:return i*t*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Rl:return Math.max(i,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fo:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ju:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ty(i){switch(i){case fi:case Gu:return{byteLength:1,components:1};case Pr:case Wu:case qr:return{byteLength:2,components:1};case kc:case Vc:return{byteLength:2,components:4};case ts:case zc:case Kn:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ey(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return d?new OffscreenCanvas(A,v):Ir("canvas")}function _(A,v,Y){let at=1,ht=yt(A);if((ht.width>Y||ht.height>Y)&&(at=Y/Math.max(ht.width,ht.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let et=Math.floor(at*ht.width),It=Math.floor(at*ht.height);f===void 0&&(f=m(et,It));let bt=v?m(et,It):f;return bt.width=et,bt.height=It,bt.getContext("2d").drawImage(A,0,0,et,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+et+"x"+It+")."),bt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,v,Y,at,ht=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let et=v;if(v===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8)),v===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),v===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8)),v===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),v===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),v===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),v===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),v===i.RGBA){let It=ht?fa:xe.getTransfer(at);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=It===we?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(A,v){let Y;return A?v===null||v===ts||v===Gs?Y=i.DEPTH24_STENCIL8:v===Kn?Y=i.DEPTH32F_STENCIL8:v===Pr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ts||v===Gs?Y=i.DEPTH_COMPONENT24:v===Kn?Y=i.DEPTH_COMPONENT32F:v===Pr&&(Y=i.DEPTH_COMPONENT16),Y}function L(A,v){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==wn&&A.minFilter!==Jn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function E(A){let v=A.target;v.removeEventListener("dispose",E),N(v),v.isVideoTexture&&h.delete(v)}function R(A){let v=A.target;v.removeEventListener("dispose",R),M(v)}function N(A){let v=n.get(A);if(v.__webglInit===void 0)return;let Y=A.source,at=u.get(Y);if(at){let ht=at[v.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(A),Object.keys(at).length===0&&u.delete(Y)}n.remove(A)}function S(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let Y=A.source,at=u.get(Y);delete at[v.__cacheKey],o.memory.textures--}function M(A){let v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(v.__webglFramebuffer[at]))for(let ht=0;ht<v.__webglFramebuffer[at].length;ht++)i.deleteFramebuffer(v.__webglFramebuffer[at][ht]);else i.deleteFramebuffer(v.__webglFramebuffer[at]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[at])}else{if(Array.isArray(v.__webglFramebuffer))for(let at=0;at<v.__webglFramebuffer.length;at++)i.deleteFramebuffer(v.__webglFramebuffer[at]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let at=0;at<v.__webglColorRenderbuffer.length;at++)v.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[at]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Y=A.textures;for(let at=0,ht=Y.length;at<ht;at++){let et=n.get(Y[at]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(Y[at])}n.remove(A)}let I=0;function G(){I=0}function z(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function V(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function O(A,v){let Y=n.get(A);if(A.isVideoTexture&&$(A),A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){let at=A.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{T(Y,A,v);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+v)}function W(A,v){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){T(Y,A,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+v)}function pt(A,v){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){T(Y,A,v);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+v)}function j(A,v){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){F(Y,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+v)}let mt={[Qi]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[El]:i.MIRRORED_REPEAT},Tt={[wn]:i.NEAREST,[zd]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},At={[Gd]:i.NEVER,[$d]:i.ALWAYS,[Wd]:i.LESS,[tf]:i.LEQUAL,[Xd]:i.EQUAL,[Zd]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function Gt(A,v){if(v.type===Kn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Jn||v.magFilter===La||v.magFilter===eo||v.magFilter===Ki||v.minFilter===Jn||v.minFilter===La||v.minFilter===eo||v.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,mt[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,mt[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,mt[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Tt[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Tt[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,At[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===wn||v.minFilter!==eo&&v.minFilter!==Ki||v.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function $t(A,v){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",E));let at=v.source,ht=u.get(at);ht===void 0&&(ht={},u.set(at,ht));let et=V(v);if(et!==A.__cacheKey){ht[et]===void 0&&(ht[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[et].usedTimes++;let It=ht[A.__cacheKey];It!==void 0&&(ht[A.__cacheKey].usedTimes--,It.usedTimes===0&&S(v)),A.__cacheKey=et,A.__webglTexture=ht[et].texture}return Y}function T(A,v,Y){let at=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=i.TEXTURE_3D);let ht=$t(A,v),et=v.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+Y);let It=n.get(et);if(et.version!==It.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);let bt=xe.getPrimaries(xe.workingColorSpace),Lt=v.colorSpace===Li?null:xe.getPrimaries(v.colorSpace),Vt=v.colorSpace===Li||bt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Mt=_(v.image,!1,s.maxTextureSize);Mt=Et(v,Mt);let Dt=r.convert(v.format,v.colorSpace),Xt=r.convert(v.type),qt=x(v.internalFormat,Dt,Xt,v.colorSpace,v.isVideoTexture);Gt(at,v);let Ht,te=v.mipmaps,ee=v.isVideoTexture!==!0,le=It.__version===void 0||ht===!0,Z=et.dataReady,Rt=L(v,Mt);if(v.isDepthTexture)qt=y(v.format===Ws,v.type),le&&(ee?e.texStorage2D(i.TEXTURE_2D,1,qt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,qt,Mt.width,Mt.height,0,Dt,Xt,null));else if(v.isDataTexture)if(te.length>0){ee&&le&&e.texStorage2D(i.TEXTURE_2D,Rt,qt,te[0].width,te[0].height);for(let lt=0,xt=te.length;lt<xt;lt++)Ht=te[lt],ee?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Dt,Xt,Ht.data):e.texImage2D(i.TEXTURE_2D,lt,qt,Ht.width,Ht.height,0,Dt,Xt,Ht.data);v.generateMipmaps=!1}else ee?(le&&e.texStorage2D(i.TEXTURE_2D,Rt,qt,Mt.width,Mt.height),Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Dt,Xt,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,qt,Mt.width,Mt.height,0,Dt,Xt,Mt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ee&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,qt,te[0].width,te[0].height,Mt.depth);for(let lt=0,xt=te.length;lt<xt;lt++)if(Ht=te[lt],v.format!==Dn)if(Dt!==null)if(ee){if(Z)if(v.layerUpdates.size>0){let Ot=vu(Ht.width,Ht.height,v.format,v.type);for(let Ut of v.layerUpdates){let ne=Ht.data.subarray(Ut*Ot/Ht.data.BYTES_PER_ELEMENT,(Ut+1)*Ot/Ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Ut,Ht.width,Ht.height,1,Dt,ne)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Ht.width,Ht.height,Mt.depth,Dt,Ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,qt,Ht.width,Ht.height,Mt.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Ht.width,Ht.height,Mt.depth,Dt,Xt,Ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,qt,Ht.width,Ht.height,Mt.depth,0,Dt,Xt,Ht.data)}else{ee&&le&&e.texStorage2D(i.TEXTURE_2D,Rt,qt,te[0].width,te[0].height);for(let lt=0,xt=te.length;lt<xt;lt++)Ht=te[lt],v.format!==Dn?Dt!==null?ee?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Dt,Ht.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,qt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Dt,Xt,Ht.data):e.texImage2D(i.TEXTURE_2D,lt,qt,Ht.width,Ht.height,0,Dt,Xt,Ht.data)}else if(v.isDataArrayTexture)if(ee){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,qt,Mt.width,Mt.height,Mt.depth),Z)if(v.layerUpdates.size>0){let lt=vu(Mt.width,Mt.height,v.format,v.type);for(let xt of v.layerUpdates){let Ot=Mt.data.subarray(xt*lt/Mt.data.BYTES_PER_ELEMENT,(xt+1)*lt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,Dt,Xt,Ot)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Dt,Xt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,Mt.width,Mt.height,Mt.depth,0,Dt,Xt,Mt.data);else if(v.isData3DTexture)ee?(le&&e.texStorage3D(i.TEXTURE_3D,Rt,qt,Mt.width,Mt.height,Mt.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Dt,Xt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,qt,Mt.width,Mt.height,Mt.depth,0,Dt,Xt,Mt.data);else if(v.isFramebufferTexture){if(le)if(ee)e.texStorage2D(i.TEXTURE_2D,Rt,qt,Mt.width,Mt.height);else{let lt=Mt.width,xt=Mt.height;for(let Ot=0;Ot<Rt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,qt,lt,xt,0,Dt,Xt,null),lt>>=1,xt>>=1}}else if(te.length>0){if(ee&&le){let lt=yt(te[0]);e.texStorage2D(i.TEXTURE_2D,Rt,qt,lt.width,lt.height)}for(let lt=0,xt=te.length;lt<xt;lt++)Ht=te[lt],ee?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Dt,Xt,Ht):e.texImage2D(i.TEXTURE_2D,lt,qt,Dt,Xt,Ht);v.generateMipmaps=!1}else if(ee){if(le){let lt=yt(Mt);e.texStorage2D(i.TEXTURE_2D,Rt,qt,lt.width,lt.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Xt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,qt,Dt,Xt,Mt);g(v)&&p(at),It.__version=et.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function F(A,v,Y){if(v.image.length!==6)return;let at=$t(A,v),ht=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);let et=n.get(ht);if(ht.version!==et.__version||at===!0){e.activeTexture(i.TEXTURE0+Y);let It=xe.getPrimaries(xe.workingColorSpace),bt=v.colorSpace===Li?null:xe.getPrimaries(v.colorSpace),Lt=v.colorSpace===Li||It===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Vt=v.isCompressedTexture||v.image[0].isCompressedTexture,Mt=v.image[0]&&v.image[0].isDataTexture,Dt=[];for(let xt=0;xt<6;xt++)!Vt&&!Mt?Dt[xt]=_(v.image[xt],!0,s.maxCubemapSize):Dt[xt]=Mt?v.image[xt].image:v.image[xt],Dt[xt]=Et(v,Dt[xt]);let Xt=Dt[0],qt=r.convert(v.format,v.colorSpace),Ht=r.convert(v.type),te=x(v.internalFormat,qt,Ht,v.colorSpace),ee=v.isVideoTexture!==!0,le=et.__version===void 0||at===!0,Z=ht.dataReady,Rt=L(v,Xt);Gt(i.TEXTURE_CUBE_MAP,v);let lt;if(Vt){ee&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,te,Xt.width,Xt.height);for(let xt=0;xt<6;xt++){lt=Dt[xt].mipmaps;for(let Ot=0;Ot<lt.length;Ot++){let Ut=lt[Ot];v.format!==Dn?qt!==null?ee?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot,0,0,Ut.width,Ut.height,qt,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot,te,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot,0,0,Ut.width,Ut.height,qt,Ht,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot,te,Ut.width,Ut.height,0,qt,Ht,Ut.data)}}}else{if(lt=v.mipmaps,ee&&le){lt.length>0&&Rt++;let xt=yt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,te,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){ee?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Dt[xt].width,Dt[xt].height,qt,Ht,Dt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,te,Dt[xt].width,Dt[xt].height,0,qt,Ht,Dt[xt].data);for(let Ot=0;Ot<lt.length;Ot++){let ne=lt[Ot].image[xt].image;ee?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot+1,0,0,ne.width,ne.height,qt,Ht,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot+1,te,ne.width,ne.height,0,qt,Ht,ne.data)}}else{ee?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,qt,Ht,Dt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,te,qt,Ht,Dt[xt]);for(let Ot=0;Ot<lt.length;Ot++){let Ut=lt[Ot];ee?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot+1,0,0,qt,Ht,Ut.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ot+1,te,qt,Ht,Ut.image[xt])}}}g(v)&&p(i.TEXTURE_CUBE_MAP),et.__version=ht.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function q(A,v,Y,at,ht,et){let It=r.convert(Y.format,Y.colorSpace),bt=r.convert(Y.type),Lt=x(Y.internalFormat,It,bt,Y.colorSpace),Vt=n.get(v),Mt=n.get(Y);if(Mt.__renderTarget=v,!Vt.__hasExternalTextures){let Dt=Math.max(1,v.width>>et),Xt=Math.max(1,v.height>>et);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,et,Lt,Dt,Xt,v.depth,0,It,bt,null):e.texImage2D(ht,et,Lt,Dt,Xt,0,It,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ht,Mt.__webglTexture,0,X(v)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ht,Mt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function B(A,v,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let at=v.depthTexture,ht=at&&at.isDepthTexture?at.type:null,et=y(v.stencilBuffer,ht),It=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=X(v);gt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,et,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,et,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,et,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,A)}else{let at=v.textures;for(let ht=0;ht<at.length;ht++){let et=at[ht],It=r.convert(et.format,et.colorSpace),bt=r.convert(et.type),Lt=x(et.internalFormat,It,bt,et.colorSpace),Vt=X(v);Y&&gt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Lt,v.width,v.height):gt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt,Lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(v.depthTexture);at.__renderTarget=v,(!at.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),O(v.depthTexture,0);let ht=at.__webglTexture,et=X(v);if(v.depthTexture.format===Fs)gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(v.depthTexture.format===Ws)gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Q(A){let v=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let ht=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",ht)};at.addEventListener("dispose",ht),v.__depthDisposeCallback=ht}v.__boundDepthTexture=at}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");J(v.__webglFramebuffer,A)}else if(Y){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=i.createRenderbuffer(),B(v.__webglDepthbuffer[at],A,!1);else{let ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),B(v.__webglDepthbuffer,A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(A,v,Y){let at=n.get(A);v!==void 0&&q(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Q(A)}function ft(A){let v=A.texture,Y=n.get(A),at=n.get(v);A.addEventListener("dispose",R);let ht=A.textures,et=A.isWebGLCubeRenderTarget===!0,It=ht.length>1;if(It||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=v.version,o.memory.textures++),et){Y.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer[bt]=[];for(let Lt=0;Lt<v.mipmaps.length;Lt++)Y.__webglFramebuffer[bt][Lt]=i.createFramebuffer()}else Y.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let bt=0;bt<v.mipmaps.length;bt++)Y.__webglFramebuffer[bt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(It)for(let bt=0,Lt=ht.length;bt<Lt;bt++){let Vt=n.get(ht[bt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&gt(A)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let bt=0;bt<ht.length;bt++){let Lt=ht[bt];Y.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[bt]);let Vt=r.convert(Lt.format,Lt.colorSpace),Mt=r.convert(Lt.type),Dt=x(Lt.internalFormat,Vt,Mt,Lt.colorSpace,A.isXRRenderTarget===!0),Xt=X(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),B(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,v);for(let bt=0;bt<6;bt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Lt=0;Lt<v.mipmaps.length;Lt++)q(Y.__webglFramebuffer[bt][Lt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Lt);else q(Y.__webglFramebuffer[bt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let bt=0,Lt=ht.length;bt<Lt;bt++){let Vt=ht[bt],Mt=n.get(Vt);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),Gt(i.TEXTURE_2D,Vt),q(Y.__webglFramebuffer,A,Vt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),g(Vt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(bt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,at.__webglTexture),Gt(bt,v),v.mipmaps&&v.mipmaps.length>0)for(let Lt=0;Lt<v.mipmaps.length;Lt++)q(Y.__webglFramebuffer[Lt],A,v,i.COLOR_ATTACHMENT0,bt,Lt);else q(Y.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,bt,0);g(v)&&p(bt),e.unbindTexture()}A.depthBuffer&&Q(A)}function tt(A){let v=A.textures;for(let Y=0,at=v.length;Y<at;Y++){let ht=v[Y];if(g(ht)){let et=w(A),It=n.get(ht).__webglTexture;e.bindTexture(et,It),p(et),e.unbindTexture()}}}let ut=[],D=[];function H(A){if(A.samples>0){if(gt(A)===!1){let v=A.textures,Y=A.width,at=A.height,ht=i.COLOR_BUFFER_BIT,et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(A),bt=v.length>1;if(bt)for(let Lt=0;Lt<v.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<v.length;Lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let Vt=n.get(v[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Vt,0)}i.blitFramebuffer(0,0,Y,at,0,0,Y,at,ht,i.NEAREST),l===!0&&(ut.length=0,D.length=0,ut.push(i.COLOR_ATTACHMENT0+Lt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ut.push(et),D.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Lt=0;Lt<v.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let Vt=n.get(v[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function X(A){return Math.min(s.maxSamples,A.samples)}function gt(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function $(A){let v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Et(A,v){let Y=A.colorSpace,at=A.format,ht=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==ir&&Y!==Li&&(xe.getTransfer(Y)===we?(at!==Dn||ht!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),v}function yt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=pt,this.setTextureCube=j,this.rebindTextures=ot,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=q,this.useMultisampledRTT=gt}function ny(i,t){function e(n,s=Li){let r,o=xe.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===zc)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===Dn)return i.RGBA;if(n===Zu)return i.LUMINANCE;if(n===$u)return i.LUMINANCE_ALPHA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===Ju)return i.RED;if(n===Hc)return i.RED_INTEGER;if(n===Ku)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===No||n===Oo)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Tl||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Ul||n===Nl||n===Ol||n===Fl||n===Bl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===Yl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fo)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===$l||n===Jl||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dc=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Zt=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},iy={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mc=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,_=new pc,g=e.getContextAttributes(),p=null,w=null,x=[],y=[],L=new vt,E=null,R=new Je;R.viewport=new Me;let N=new Je;N.viewport=new Me;let S=[R,N],M=new dc,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let F=x[T];return F===void 0&&(F=new Ar,x[T]=F),F.getTargetRaySpace()},this.getControllerGrip=function(T){let F=x[T];return F===void 0&&(F=new Ar,x[T]=F),F.getGripSpace()},this.getHand=function(T){let F=x[T];return F===void 0&&(F=new Ar,x[T]=F),F.getHandSpace()};function z(T){let F=y.indexOf(T.inputSource);if(F===-1)return;let q=x[F];q!==void 0&&(q.update(T.inputSource,T.frame,c||o),q.dispatchEvent({type:T.type,data:T.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",O);for(let T=0;T<x.length;T++){let F=y[T];F!==null&&(y[T]=null,x[T].disconnect(F))}I=null,G=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,w=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(T){c=T},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let F={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new pi(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let F=null,q=null,B=null;g.depth&&(B=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=g.stencil?Ws:Fs,q=g.stencil?Gs:ts);let J={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(J),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new pi(u.textureWidth,u.textureHeight,{format:Dn,type:fi,depthTexture:new qo(u.textureWidth,u.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(T){for(let F=0;F<T.removed.length;F++){let q=T.removed[F],B=y.indexOf(q);B>=0&&(y[B]=null,x[B].disconnect(q))}for(let F=0;F<T.added.length;F++){let q=T.added[F],B=y.indexOf(q);if(B===-1){for(let Q=0;Q<x.length;Q++)if(Q>=y.length){y.push(q),B=Q;break}else if(y[Q]===null){y[Q]=q,B=Q;break}if(B===-1)break}let J=x[B];J&&J.connect(q)}}let W=new U,pt=new U;function j(T,F,q){W.setFromMatrixPosition(F.matrixWorld),pt.setFromMatrixPosition(q.matrixWorld);let B=W.distanceTo(pt),J=F.projectionMatrix.elements,Q=q.projectionMatrix.elements,ot=J[14]/(J[10]-1),ft=J[14]/(J[10]+1),tt=(J[9]+1)/J[5],ut=(J[9]-1)/J[5],D=(J[8]-1)/J[0],H=(Q[8]+1)/Q[0],X=ot*D,gt=ot*H,$=B/(-D+H),Et=$*-D;if(F.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Et),T.translateZ($),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),J[10]===-1)T.projectionMatrix.copy(F.projectionMatrix),T.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let yt=ot+$,A=ft+$,v=X-Et,Y=gt+(B-Et),at=tt*ft/A*yt,ht=ut*ft/A*yt;T.projectionMatrix.makePerspective(v,Y,at,ht,yt,A),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function mt(T,F){F===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(F.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let F=T.near,q=T.far;_.texture!==null&&(_.depthNear>0&&(F=_.depthNear),_.depthFar>0&&(q=_.depthFar)),M.near=N.near=R.near=F,M.far=N.far=R.far=q,(I!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,G=M.far),R.layers.mask=T.layers.mask|2,N.layers.mask=T.layers.mask|4,M.layers.mask=R.layers.mask|N.layers.mask;let B=T.parent,J=M.cameras;mt(M,B);for(let Q=0;Q<J.length;Q++)mt(J[Q],B);J.length===2?j(M,R,N):M.projectionMatrix.copy(R.projectionMatrix),Tt(T,M,B)};function Tt(T,F,q){q===null?T.matrix.copy(F.matrixWorld):(T.matrix.copy(q.matrixWorld),T.matrix.invert(),T.matrix.multiply(F.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(F.projectionMatrix),T.projectionMatrixInverse.copy(F.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Xs*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(T){l=T,u!==null&&(u.fixedFoveation=T),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=T)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let At=null;function Gt(T,F){if(h=F.getViewerPose(c||o),m=F,h!==null){let q=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let B=!1;q.length!==M.cameras.length&&(M.cameras.length=0,B=!0);for(let Q=0;Q<q.length;Q++){let ot=q[Q],ft=null;if(d!==null)ft=d.getViewport(ot);else{let ut=f.getViewSubImage(u,ot);ft=ut.viewport,Q===0&&(t.setRenderTargetTextures(w,ut.colorTexture,u.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(w))}let tt=S[Q];tt===void 0&&(tt=new Je,tt.layers.enable(Q),tt.viewport=new Me,S[Q]=tt),tt.matrix.fromArray(ot.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ot.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ft.x,ft.y,ft.width,ft.height),Q===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),B===!0&&M.cameras.push(tt)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")){let Q=f.getDepthInformation(q[0]);Q&&Q.isValid&&Q.texture&&_.init(t,Q,s.renderState)}}for(let q=0;q<x.length;q++){let B=y[q],J=x[q];B!==null&&J!==void 0&&J.update(B,F,c||o)}At&&At(T,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),m=null}let $t=new of;$t.setAnimationLoop(Gt),this.setAnimationLoop=function(T){At=T},this.dispose=function(){}}},qi=new Un,oy=new ue;function ay(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,rf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=t.get(p),x=w.envMap,y=w.envMapRotation;x&&(g.envMap.value=x,qi.copy(y),qi.x*=-1,qi.y*=-1,qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),g.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(qi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ly(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){let y=x.program;n.uniformBlockBinding(w,y)}function c(w,x){let y=s[w.id];y===void 0&&(m(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",g));let L=x.program;n.updateUBOMapping(w,L);let E=t.render.frame;r[w.id]!==E&&(u(w),r[w.id]=E)}function h(w){let x=f();w.__bindingPointIndex=x;let y=i.createBuffer(),L=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let x=s[w.id],y=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,R=y.length;E<R;E++){let N=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,M=N.length;S<M;S++){let I=N[S];if(d(I,E,S,L)===!0){let G=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],V=0;for(let O=0;O<z.length;O++){let W=z[O],pt=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,G+V,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,V),V+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,x,y,L){let E=w.value,R=x+"_"+y;if(L[R]===void 0)return typeof E=="number"||typeof E=="boolean"?L[R]=E:L[R]=E.clone(),!0;{let N=L[R];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return L[R]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function m(w){let x=w.uniforms,y=0,L=16;for(let R=0,N=x.length;R<N;R++){let S=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,I=S.length;M<I;M++){let G=S[M],z=Array.isArray(G.value)?G.value:[G.value];for(let V=0,O=z.length;V<O;V++){let W=z[V],pt=_(W),j=y%L,mt=j%pt.boundary,Tt=j+mt;y+=mt,Tt!==0&&L-Tt<pt.storage&&(y+=L-Tt),G.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=pt.storage}}}let E=y%L;return E>0&&(y+=L-E),w.__size=y,w.__cache={},this}function _(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function g(w){let x=w.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Yo=class{constructor(t={}){let{canvas:e=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=Gn,this.toneMappingExposure=1;let y=this,L=!1,E=0,R=0,N=null,S=-1,M=null,I=new Me,G=new Me,z=null,V=new Qt(0),O=0,W=e.width,pt=e.height,j=1,mt=null,Tt=null,At=new Me(0,0,W,pt),Gt=new Me(0,0,W,pt),$t=!1,T=new Dr,F=!1,q=!1,B=new ue,J=new ue,Q=new U,ot=new Me,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ut(){return N===null?j:1}let D=n;function H(b,k){return e.getContext(b,k)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),D===null){let k="webgl2";if(D=H(k,b),D===null)throw H(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let X,gt,$,Et,yt,A,v,Y,at,ht,et,It,bt,Lt,Vt,Mt,Dt,Xt,qt,Ht,te,ee,le,Z;function Rt(){X=new wg(D),X.init(),ee=new ny(D,X),gt=new yg(D,X,t,ee),$=new Q_(D,X),gt.reverseDepthBuffer&&u&&$.buffers.depth.setReversed(!0),Et=new Tg(D),yt=new k_,A=new ey(D,X,$,yt,gt,ee,Et),v=new vg(y),Y=new Sg(y),at=new Up(D),le=new gg(D,at),ht=new Eg(D,at,Et,le),et=new Rg(D,ht,at,Et),qt=new Cg(D,gt,A),Mt=new xg(yt),It=new z_(y,v,Y,X,gt,le,Mt),bt=new ay(y,yt),Lt=new H_,Vt=new Z_(X),Xt=new mg(y,v,Y,$,et,d,l),Dt=new K_(y,et,gt),Z=new ly(D,Et,gt,$),Ht=new _g(D,X,Et),te=new Ag(D,X,Et),Et.programs=It.programs,y.capabilities=gt,y.extensions=X,y.properties=yt,y.renderLists=Lt,y.shadowMap=Dt,y.state=$,y.info=Et}Rt();let lt=new mc(y,D);this.xr=lt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=X.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=X.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(W,pt,!1))},this.getSize=function(b){return b.set(W,pt)},this.setSize=function(b,k,nt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,pt=k,e.width=Math.floor(b*j),e.height=Math.floor(k*j),nt===!0&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(W*j,pt*j).floor()},this.setDrawingBufferSize=function(b,k,nt){W=b,pt=k,j=nt,e.width=Math.floor(b*nt),e.height=Math.floor(k*nt),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,k,nt,rt){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,k,nt,rt),$.viewport(I.copy(At).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(Gt)},this.setScissor=function(b,k,nt,rt){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,k,nt,rt),$.scissor(G.copy(Gt).multiplyScalar(j).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(b){$.setScissorTest($t=b)},this.setOpaqueSort=function(b){mt=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(b=!0,k=!0,nt=!0){let rt=0;if(b){let K=!1;if(N!==null){let St=N.texture.format;K=St===Wc||St===Gc||St===Hc}if(K){let St=N.texture.type,Pt=St===fi||St===ts||St===Pr||St===Gs||St===kc||St===Vc,Wt=Xt.getClearColor(),Yt=Xt.getClearAlpha(),Kt=Wt.r,re=Wt.g,P=Wt.b;Pt?(m[0]=Kt,m[1]=re,m[2]=P,m[3]=Yt,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Kt,_[1]=re,_[2]=P,_[3]=Yt,D.clearBufferiv(D.COLOR,0,_))}else rt|=D.COLOR_BUFFER_BIT}k&&(rt|=D.DEPTH_BUFFER_BIT),nt&&(rt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Lt.dispose(),Vt.dispose(),yt.dispose(),v.dispose(),Y.dispose(),et.dispose(),le.dispose(),Z.dispose(),It.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Si),lt.removeEventListener("sessionend",en),C.stop()};function xt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=Et.autoReset,k=Dt.enabled,nt=Dt.autoUpdate,rt=Dt.needsUpdate,K=Dt.type;Rt(),Et.autoReset=b,Dt.enabled=k,Dt.autoUpdate=nt,Dt.needsUpdate=rt,Dt.type=K}function Ut(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ne(b){let k=b.target;k.removeEventListener("dispose",ne),Ce(k)}function Ce(b){Oe(b),yt.remove(b)}function Oe(b){let k=yt.get(b).programs;k!==void 0&&(k.forEach(function(nt){It.releaseProgram(nt)}),b.isShaderMaterial&&It.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,nt,rt,K,St){k===null&&(k=ft);let Pt=K.isMesh&&K.matrixWorld.determinant()<0,Wt=Pn(b,k,nt,rt,K);$.setMaterial(rt,Pt);let Yt=nt.index,Kt=1;if(rt.wireframe===!0){if(Yt=ht.getWireframeAttribute(nt),Yt===void 0)return;Kt=2}let re=nt.drawRange,P=nt.attributes.position,dt=re.start*Kt,wt=(re.start+re.count)*Kt;St!==null&&(dt=Math.max(dt,St.start*Kt),wt=Math.min(wt,(St.start+St.count)*Kt)),Yt!==null?(dt=Math.max(dt,0),wt=Math.min(wt,Yt.count)):P!=null&&(dt=Math.max(dt,0),wt=Math.min(wt,P.count));let Nt=wt-dt;if(Nt<0||Nt===1/0)return;le.setup(K,rt,Wt,nt,Yt);let me,jt=Ht;if(Yt!==null&&(me=at.get(Yt),jt=te,jt.setIndex(me)),K.isMesh)rt.wireframe===!0?($.setLineWidth(rt.wireframeLinewidth*ut()),jt.setMode(D.LINES)):jt.setMode(D.TRIANGLES);else if(K.isLine){let zt=rt.linewidth;zt===void 0&&(zt=1),$.setLineWidth(zt*ut()),K.isLineSegments?jt.setMode(D.LINES):K.isLineLoop?jt.setMode(D.LINE_LOOP):jt.setMode(D.LINE_STRIP)}else K.isPoints?jt.setMode(D.POINTS):K.isSprite&&jt.setMode(D.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)jt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))jt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let zt=K._multiDrawStarts,De=K._multiDrawCounts,ge=K._multiDrawCount,an=Yt?at.get(Yt).bytesPerElement:1,ms=yt.get(rt).currentProgram.getUniforms();for(let Mn=0;Mn<ge;Mn++)ms.setValue(D,"_gl_DrawID",Mn),jt.render(zt[Mn]/an,De[Mn])}else if(K.isInstancedMesh)jt.renderInstances(dt,Nt,K.count);else if(nt.isInstancedBufferGeometry){let zt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,De=Math.min(nt.instanceCount,zt);jt.renderInstances(dt,Nt,De)}else jt.render(dt,Nt)};function pe(b,k,nt){b.transparent===!0&&b.side===Ie&&b.forceSinglePass===!1?(b.side=He,b.needsUpdate=!0,ce(b,k,nt),b.side=Ni,b.needsUpdate=!0,ce(b,k,nt),b.side=Ie):ce(b,k,nt)}this.compile=function(b,k,nt=null){nt===null&&(nt=b),p=Vt.get(nt),p.init(k),x.push(p),nt.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),b!==nt&&b.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let rt=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let St=K.material;if(St)if(Array.isArray(St))for(let Pt=0;Pt<St.length;Pt++){let Wt=St[Pt];pe(Wt,nt,K),rt.add(Wt)}else pe(St,nt,K),rt.add(St)}),x.pop(),p=null,rt},this.compileAsync=function(b,k,nt=null){let rt=this.compile(b,k,nt);return new Promise(K=>{function St(){if(rt.forEach(function(Pt){yt.get(Pt).currentProgram.isReady()&&rt.delete(Pt)}),rt.size===0){K(b);return}setTimeout(St,10)}X.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let $e=null;function ye(b){$e&&$e(b)}function Si(){C.stop()}function en(){C.start()}let C=new of;C.setAnimationLoop(ye),typeof self<"u"&&C.setContext(self),this.setAnimationLoop=function(b){$e=b,lt.setAnimationLoop(b),b===null?C.stop():C.start()},lt.addEventListener("sessionstart",Si),lt.addEventListener("sessionend",en),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,k,N),p=Vt.get(b,x.length),p.init(k),x.push(p),J.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),T.setFromProjectionMatrix(J),q=this.localClippingEnabled,F=Mt.init(this.clippingPlanes,q),g=Lt.get(b,w.length),g.init(),w.push(g),lt.enabled===!0&&lt.isPresenting===!0){let St=y.xr.getDepthSensingMesh();St!==null&&st(St,k,-1/0,y.sortObjects)}st(b,k,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(mt,Tt),tt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,tt&&Xt.addToRenderList(g,b),this.info.render.frame++,F===!0&&Mt.beginShadows();let nt=p.state.shadowsArray;Dt.render(nt,b,k),F===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=g.opaque,K=g.transmissive;if(p.setupLights(),k.isArrayCamera){let St=k.cameras;if(K.length>0)for(let Pt=0,Wt=St.length;Pt<Wt;Pt++){let Yt=St[Pt];ct(rt,K,b,Yt)}tt&&Xt.render(b);for(let Pt=0,Wt=St.length;Pt<Wt;Pt++){let Yt=St[Pt];it(g,b,Yt,Yt.viewport)}}else K.length>0&&ct(rt,K,b,k),tt&&Xt.render(b),it(g,b,k);N!==null&&(A.updateMultisampleRenderTarget(N),A.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(y,b,k),le.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],F===!0&&Mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function st(b,k,nt,rt){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)nt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||T.intersectsSprite(b)){rt&&ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(J);let Pt=et.update(b),Wt=b.material;Wt.visible&&g.push(b,Pt,Wt,nt,ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||T.intersectsObject(b))){let Pt=et.update(b),Wt=b.material;if(rt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ot.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ot.copy(Pt.boundingSphere.center)),ot.applyMatrix4(b.matrixWorld).applyMatrix4(J)),Array.isArray(Wt)){let Yt=Pt.groups;for(let Kt=0,re=Yt.length;Kt<re;Kt++){let P=Yt[Kt],dt=Wt[P.materialIndex];dt&&dt.visible&&g.push(b,Pt,dt,nt,ot.z,P)}}else Wt.visible&&g.push(b,Pt,Wt,nt,ot.z,null)}}let St=b.children;for(let Pt=0,Wt=St.length;Pt<Wt;Pt++)st(St[Pt],k,nt,rt)}function it(b,k,nt,rt){let K=b.opaque,St=b.transmissive,Pt=b.transparent;p.setupLightsView(nt),F===!0&&Mt.setGlobalState(y.clippingPlanes,nt),rt&&$.viewport(I.copy(rt)),K.length>0&&Ct(K,k,nt),St.length>0&&Ct(St,k,nt),Pt.length>0&&Ct(Pt,k,nt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function ct(b,k,nt,rt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new pi(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?qr:fi,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let St=p.state.transmissionRenderTarget[rt.id],Pt=rt.viewport||I;St.setSize(Pt.z,Pt.w);let Wt=y.getRenderTarget();y.setRenderTarget(St),y.getClearColor(V),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),tt&&Xt.render(nt);let Yt=y.toneMapping;y.toneMapping=Gn;let Kt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),F===!0&&Mt.setGlobalState(y.clippingPlanes,rt),Ct(b,nt,rt),A.updateMultisampleRenderTarget(St),A.updateRenderTargetMipmap(St),X.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let P=0,dt=k.length;P<dt;P++){let wt=k[P],Nt=wt.object,me=wt.geometry,jt=wt.material,zt=wt.group;if(jt.side===Ie&&Nt.layers.test(rt.layers)){let De=jt.side;jt.side=He,jt.needsUpdate=!0,Ft(Nt,nt,rt,me,jt,zt),jt.side=De,jt.needsUpdate=!0,re=!0}}re===!0&&(A.updateMultisampleRenderTarget(St),A.updateRenderTargetMipmap(St))}y.setRenderTarget(Wt),y.setClearColor(V,O),Kt!==void 0&&(rt.viewport=Kt),y.toneMapping=Yt}function Ct(b,k,nt){let rt=k.isScene===!0?k.overrideMaterial:null;for(let K=0,St=b.length;K<St;K++){let Pt=b[K],Wt=Pt.object,Yt=Pt.geometry,Kt=rt===null?Pt.material:rt,re=Pt.group;Wt.layers.test(nt.layers)&&Ft(Wt,k,nt,Yt,Kt,re)}}function Ft(b,k,nt,rt,K,St){b.onBeforeRender(y,k,nt,rt,K,St),b.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(y,k,nt,rt,b,St),K.transparent===!0&&K.side===Ie&&K.forceSinglePass===!1?(K.side=He,K.needsUpdate=!0,y.renderBufferDirect(nt,k,rt,K,b,St),K.side=Ni,K.needsUpdate=!0,y.renderBufferDirect(nt,k,rt,K,b,St),K.side=Ie):y.renderBufferDirect(nt,k,rt,K,b,St),b.onAfterRender(y,k,nt,rt,K,St)}function ce(b,k,nt){k.isScene!==!0&&(k=ft);let rt=yt.get(b),K=p.state.lights,St=p.state.shadowsArray,Pt=K.state.version,Wt=It.getParameters(b,K.state,St,k,nt),Yt=It.getProgramCacheKey(Wt),Kt=rt.programs;rt.environment=b.isMeshStandardMaterial?k.environment:null,rt.fog=k.fog,rt.envMap=(b.isMeshStandardMaterial?Y:v).get(b.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Kt===void 0&&(b.addEventListener("dispose",ne),Kt=new Map,rt.programs=Kt);let re=Kt.get(Yt);if(re!==void 0){if(rt.currentProgram===re&&rt.lightsStateVersion===Pt)return Ve(b,Wt),re}else Wt.uniforms=It.getUniforms(b),b.onBeforeCompile(Wt,y),re=It.acquireProgram(Wt,Yt),Kt.set(Yt,re),rt.uniforms=Wt.uniforms;let P=rt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(P.clippingPlanes=Mt.uniform),Ve(b,Wt),rt.needsLights=se(b),rt.lightsStateVersion=Pt,rt.needsLights&&(P.ambientLightColor.value=K.state.ambient,P.lightProbe.value=K.state.probe,P.directionalLights.value=K.state.directional,P.directionalLightShadows.value=K.state.directionalShadow,P.spotLights.value=K.state.spot,P.spotLightShadows.value=K.state.spotShadow,P.rectAreaLights.value=K.state.rectArea,P.ltc_1.value=K.state.rectAreaLTC1,P.ltc_2.value=K.state.rectAreaLTC2,P.pointLights.value=K.state.point,P.pointLightShadows.value=K.state.pointShadow,P.hemisphereLights.value=K.state.hemi,P.directionalShadowMap.value=K.state.directionalShadowMap,P.directionalShadowMatrix.value=K.state.directionalShadowMatrix,P.spotShadowMap.value=K.state.spotShadowMap,P.spotLightMatrix.value=K.state.spotLightMatrix,P.spotLightMap.value=K.state.spotLightMap,P.pointShadowMap.value=K.state.pointShadowMap,P.pointShadowMatrix.value=K.state.pointShadowMatrix),rt.currentProgram=re,rt.uniformsList=null,re}function Fe(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=zs.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Ve(b,k){let nt=yt.get(b);nt.outputColorSpace=k.outputColorSpace,nt.batching=k.batching,nt.batchingColor=k.batchingColor,nt.instancing=k.instancing,nt.instancingColor=k.instancingColor,nt.instancingMorph=k.instancingMorph,nt.skinning=k.skinning,nt.morphTargets=k.morphTargets,nt.morphNormals=k.morphNormals,nt.morphColors=k.morphColors,nt.morphTargetsCount=k.morphTargetsCount,nt.numClippingPlanes=k.numClippingPlanes,nt.numIntersection=k.numClipIntersection,nt.vertexAlphas=k.vertexAlphas,nt.vertexTangents=k.vertexTangents,nt.toneMapping=k.toneMapping}function Pn(b,k,nt,rt,K){k.isScene!==!0&&(k=ft),A.resetTextureUnits();let St=k.fog,Pt=rt.isMeshStandardMaterial?k.environment:null,Wt=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ir,Yt=(rt.isMeshStandardMaterial?Y:v).get(rt.envMap||Pt),Kt=rt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,re=!!nt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),P=!!nt.morphAttributes.position,dt=!!nt.morphAttributes.normal,wt=!!nt.morphAttributes.color,Nt=Gn;rt.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let me=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,jt=me!==void 0?me.length:0,zt=yt.get(rt),De=p.state.lights;if(F===!0&&(q===!0||b!==M)){let In=b===M&&rt.id===S;Mt.setState(rt,b,In)}let ge=!1;rt.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==De.state.version||zt.outputColorSpace!==Wt||K.isBatchedMesh&&zt.batching===!1||!K.isBatchedMesh&&zt.batching===!0||K.isBatchedMesh&&zt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&zt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&zt.instancing===!1||!K.isInstancedMesh&&zt.instancing===!0||K.isSkinnedMesh&&zt.skinning===!1||!K.isSkinnedMesh&&zt.skinning===!0||K.isInstancedMesh&&zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&zt.instancingMorph===!1&&K.morphTexture!==null||zt.envMap!==Yt||rt.fog===!0&&zt.fog!==St||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==Mt.numPlanes||zt.numIntersection!==Mt.numIntersection)||zt.vertexAlphas!==Kt||zt.vertexTangents!==re||zt.morphTargets!==P||zt.morphNormals!==dt||zt.morphColors!==wt||zt.toneMapping!==Nt||zt.morphTargetsCount!==jt)&&(ge=!0):(ge=!0,zt.__version=rt.version);let an=zt.currentProgram;ge===!0&&(an=ce(rt,k,K));let ms=!1,Mn=!1,fr=!1,Pe=an.getUniforms(),Zn=zt.uniforms;if($.useProgram(an.program)&&(ms=!0,Mn=!0,fr=!0),rt.id!==S&&(S=rt.id,Mn=!0),ms||M!==b){$.buffers.depth.getReversed()?(B.copy(b.projectionMatrix),pp(B),mp(B),Pe.setValue(D,"projectionMatrix",B)):Pe.setValue(D,"projectionMatrix",b.projectionMatrix),Pe.setValue(D,"viewMatrix",b.matrixWorldInverse);let wi=Pe.map.cameraPosition;wi!==void 0&&wi.setValue(D,Q.setFromMatrixPosition(b.matrixWorld)),gt.logarithmicDepthBuffer&&Pe.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Pe.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Mn=!0,fr=!0)}if(K.isSkinnedMesh){Pe.setOptional(D,K,"bindMatrix"),Pe.setOptional(D,K,"bindMatrixInverse");let In=K.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Pe.setValue(D,"boneTexture",In.boneTexture,A))}K.isBatchedMesh&&(Pe.setOptional(D,K,"batchingTexture"),Pe.setValue(D,"batchingTexture",K._matricesTexture,A),Pe.setOptional(D,K,"batchingIdTexture"),Pe.setValue(D,"batchingIdTexture",K._indirectTexture,A),Pe.setOptional(D,K,"batchingColorTexture"),K._colorsTexture!==null&&Pe.setValue(D,"batchingColorTexture",K._colorsTexture,A));let dr=nt.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0)&&qt.update(K,nt,an),(Mn||zt.receiveShadow!==K.receiveShadow)&&(zt.receiveShadow=K.receiveShadow,Pe.setValue(D,"receiveShadow",K.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Zn.envMap.value=Yt,Zn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&k.environment!==null&&(Zn.envMapIntensity.value=k.environmentIntensity),Mn&&(Pe.setValue(D,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&fe(Zn,fr),St&&rt.fog===!0&&bt.refreshFogUniforms(Zn,St),bt.refreshMaterialUniforms(Zn,rt,j,pt,p.state.transmissionRenderTarget[b.id]),zs.upload(D,Fe(zt),Zn,A)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(zs.upload(D,Fe(zt),Zn,A),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Pe.setValue(D,"center",K.center),Pe.setValue(D,"modelViewMatrix",K.modelViewMatrix),Pe.setValue(D,"normalMatrix",K.normalMatrix),Pe.setValue(D,"modelMatrix",K.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let In=rt.uniformsGroups;for(let wi=0,Ei=In.length;wi<Ei;wi++){let vh=In[wi];Z.update(vh,an),Z.bind(vh,an)}}return an}function fe(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function se(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,k,nt){yt.get(b.texture).__webglTexture=k,yt.get(b.depthTexture).__webglTexture=nt;let rt=yt.get(b);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=nt===void 0,rt.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){let nt=yt.get(b);nt.__webglFramebuffer=k,nt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,nt=0){N=b,E=k,R=nt;let rt=!0,K=null,St=!1,Pt=!1;if(b){let Yt=yt.get(b);if(Yt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(D.FRAMEBUFFER,null),rt=!1;else if(Yt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Yt.__hasExternalTextures)A.rebindTextures(b,yt.get(b.texture).__webglTexture,yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let P=b.depthTexture;if(Yt.__boundDepthTexture!==P){if(P!==null&&yt.has(P)&&(b.width!==P.image.width||b.height!==P.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}let Kt=b.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Pt=!0);let re=yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(re[k])?K=re[k][nt]:K=re[k],St=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?K=yt.get(b).__webglMultisampledFramebuffer:Array.isArray(re)?K=re[nt]:K=re,I.copy(b.viewport),G.copy(b.scissor),z=b.scissorTest}else I.copy(At).multiplyScalar(j).floor(),G.copy(Gt).multiplyScalar(j).floor(),z=$t;if($.bindFramebuffer(D.FRAMEBUFFER,K)&&rt&&$.drawBuffers(b,K),$.viewport(I),$.scissor(G),$.setScissorTest(z),St){let Yt=yt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Yt.__webglTexture,nt)}else if(Pt){let Yt=yt.get(b.texture),Kt=k||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Yt.__webglTexture,nt||0,Kt)}S=-1},this.readRenderTargetPixels=function(b,k,nt,rt,K,St,Pt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Wt=Wt[Pt]),Wt){$.bindFramebuffer(D.FRAMEBUFFER,Wt);try{let Yt=b.texture,Kt=Yt.format,re=Yt.type;if(!gt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-rt&&nt>=0&&nt<=b.height-K&&D.readPixels(k,nt,rt,K,ee.convert(Kt),ee.convert(re),St)}finally{let Yt=N!==null?yt.get(N).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(b,k,nt,rt,K,St,Pt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Wt=Wt[Pt]),Wt){let Yt=b.texture,Kt=Yt.format,re=Yt.type;if(!gt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-rt&&nt>=0&&nt<=b.height-K){$.bindFramebuffer(D.FRAMEBUFFER,Wt);let P=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,P),D.bufferData(D.PIXEL_PACK_BUFFER,St.byteLength,D.STREAM_READ),D.readPixels(k,nt,rt,K,ee.convert(Kt),ee.convert(re),0);let dt=N!==null?yt.get(N).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,dt);let wt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dp(D,wt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,P),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,St),D.deleteBuffer(P),D.deleteSync(wt),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,nt=0){b.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);let rt=Math.pow(2,-nt),K=Math.floor(b.image.width*rt),St=Math.floor(b.image.height*rt),Pt=k!==null?k.x:0,Wt=k!==null?k.y:0;A.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,Pt,Wt,K,St),$.unbindTexture()},this.copyTextureToTexture=function(b,k,nt=null,rt=null,K=0){b.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,b=arguments[1],k=arguments[2],K=arguments[3]||0,nt=null);let St,Pt,Wt,Yt,Kt,re,P,dt,wt,Nt=b.isCompressedTexture?b.mipmaps[K]:b.image;nt!==null?(St=nt.max.x-nt.min.x,Pt=nt.max.y-nt.min.y,Wt=nt.isBox3?nt.max.z-nt.min.z:1,Yt=nt.min.x,Kt=nt.min.y,re=nt.isBox3?nt.min.z:0):(St=Nt.width,Pt=Nt.height,Wt=Nt.depth||1,Yt=0,Kt=0,re=0),rt!==null?(P=rt.x,dt=rt.y,wt=rt.z):(P=0,dt=0,wt=0);let me=ee.convert(k.format),jt=ee.convert(k.type),zt;k.isData3DTexture?(A.setTexture3D(k,0),zt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),zt=D.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),zt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let De=D.getParameter(D.UNPACK_ROW_LENGTH),ge=D.getParameter(D.UNPACK_IMAGE_HEIGHT),an=D.getParameter(D.UNPACK_SKIP_PIXELS),ms=D.getParameter(D.UNPACK_SKIP_ROWS),Mn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Nt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Nt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,re);let fr=b.isDataArrayTexture||b.isData3DTexture,Pe=k.isDataArrayTexture||k.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Zn=yt.get(b),dr=yt.get(k),In=yt.get(Zn.__renderTarget),wi=yt.get(dr.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,In.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ei=0;Ei<Wt;Ei++)fr&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(b).__webglTexture,K,re+Ei),b.isDepthTexture?(Pe&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(k).__webglTexture,K,wt+Ei),D.blitFramebuffer(Yt,Kt,St,Pt,P,dt,St,Pt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Pe?D.copyTexSubImage3D(zt,K,P,dt,wt+Ei,Yt,Kt,St,Pt):D.copyTexSubImage2D(zt,K,P,dt,wt+Ei,Yt,Kt,St,Pt);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Pe?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(zt,K,P,dt,wt,St,Pt,Wt,me,jt,Nt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(zt,K,P,dt,wt,St,Pt,Wt,me,Nt.data):D.texSubImage3D(zt,K,P,dt,wt,St,Pt,Wt,me,jt,Nt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,K,P,dt,St,Pt,me,jt,Nt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,K,P,dt,Nt.width,Nt.height,me,Nt.data):D.texSubImage2D(D.TEXTURE_2D,K,P,dt,St,Pt,me,jt,Nt);D.pixelStorei(D.UNPACK_ROW_LENGTH,De),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge),D.pixelStorei(D.UNPACK_SKIP_PIXELS,an),D.pixelStorei(D.UNPACK_SKIP_ROWS,ms),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Mn),K===0&&k.generateMipmaps&&D.generateMipmap(zt),$.unbindTexture()},this.copyTextureToTexture3D=function(b,k,nt=null,rt=null,K=0){return b.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,rt=arguments[1]||null,b=arguments[2],k=arguments[3],K=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,k,nt,rt,K)},this.initRenderTarget=function(b){yt.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),$.unbindTexture()},this.resetState=function(){E=0,R=0,N=null,$.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var $s=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new U,Ur=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},es=class extends Qn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ps,yr=new U,Is=new U,Ls=new U,Ds=new vt,xr=new vt,uf=new ue,So=new U,vr=new U,wo=new U,Mu=new vt,ol=new vt,bu=new vt,Js=class extends Ye{constructor(t=new es){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zo(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Ur(n,3,0,!1)),Ps.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Eo(So.set(-.5,-.5,0),Ls,o,Is,s,r),Eo(vr.set(.5,-.5,0),Ls,o,Is,s,r),Eo(wo.set(.5,.5,0),Ls,o,Is,s,r),Mu.set(0,0),ol.set(1,0),bu.set(1,1);let a=t.ray.intersectTriangle(So,vr,wo,!1,yr);if(a===null&&(Eo(vr.set(-.5,.5,0),Ls,o,Is,s,r),ol.set(0,1),a=t.ray.intersectTriangle(So,wo,vr,!1,yr),a===null))return;let l=t.ray.origin.distanceTo(yr);l<t.near||l>t.far||e.push({distance:l,point:yr.clone(),uv:Di.getInterpolation(yr,So,vr,wo,Mu,ol,bu,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Eo(i,t,e,n,s,r){Ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Ds.x-s*Ds.y,xr.y=s*Ds.x+r*Ds.y):xr.copy(Ds),i.copy(t),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(uf)}var Su=new U,wu=new Me,Eu=new Me,cy=new U,Au=new ue,Ao=new U,al=new Oi,Tu=new ue,ll=new jn,Nr=class extends Bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new ue,this.bindMatrixInverse=new ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ao),this.boundingSphere.expandByPoint(Ao)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(s),t.ray.intersectsSphere(al)!==!1&&(Tu.copy(s).invert(),ll.copy(t.ray).applyMatrix4(Tu),!(this.boundingBox!==null&&ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ll)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;wu.fromBufferAttribute(s.attributes.skinIndex,t),Eu.fromBufferAttribute(s.attributes.skinWeight,t),Su.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Eu.getComponent(r);if(o!==0){let a=wu.getComponent(r);Au.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(cy.copy(Su).applyMatrix4(Au),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Or=class extends Ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},gc=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=wn,h=wn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cu=new ue,hy=new ue,$o=class i{constructor(t=[],e=[]){this.uuid=Wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ue)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ue;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:hy;Cu.multiplyMatrices(a,e[r]),Cu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new gc(e,t,t,Dn,Kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new ue().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Fr=class extends Qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ru=new ue,_c=new jn,To=new Oi,Co=new U,Jo=class extends Ye{constructor(t=new Se,e=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;Ru.copy(s).invert(),_c.copy(t.ray).applyMatrix4(Ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,_=d;m<_;m++){let g=c.getX(m);Co.fromBufferAttribute(f,g),Pu(Co,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,_=d;m<_;m++)Co.fromBufferAttribute(f,m),Pu(Co,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pu(i,t,e,n,s,r,o){let a=_c.distanceSqToPoint(i);if(a<e){let l=new U;_c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gn=class extends pn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,l=new ue;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Br=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yc=class extends Br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ro=new U,cl=new Yc,hl=new Yc,ul=new Yc,Fi=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),c=Ro);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),cl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,g),hl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,g),ul.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),hl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ul.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(cl.calc(l),hl.calc(l),ul.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Iu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function uy(i,t){let e=1-i;return e*e*t}function fy(i,t){return 2*(1-i)*i*t}function dy(i,t){return i*i*t}function Tr(i,t,e,n){return uy(i,t)+fy(i,e)+dy(i,n)}function py(i,t){let e=1-i;return e*e*e*t}function my(i,t){let e=1-i;return 3*e*e*i*t}function gy(i,t){return 3*(1-i)*i*i*t}function _y(i,t){return i*i*i*t}function Cr(i,t,e,n,s){return py(i,t)+my(i,e)+gy(i,n)+_y(i,s)}var Ko=class extends Nn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xc=class extends Nn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y),Cr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends Nn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends Nn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Nn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Nn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y),Tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Iu(a,l.x,c.x,h.x,f.x),Iu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},na=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:Fi,CubicBezierCurve:Ko,CubicBezierCurve3:xc,EllipseCurve:Br,LineCurve:jo,LineCurve3:vc,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:ta,SplineCurve:ea}),Mc=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new na[s.type]().fromJSON(s))}return this}},Ks=class extends Mc{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qo(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ko(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Br(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ia=class i extends Se{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new U,u=new vt,d=new U,m=new U,_=new U,g=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let w=0;w<=e;w++){let x=n+w*h*s,y=Math.sin(x),L=Math.cos(x);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*y,f.y=t[E].y,f.z=t[E].x*L,o.push(f.x,f.y,f.z),u.x=w/e,u.y=E/(t.length-1),a.push(u.x,u.y);let R=l[3*E+0]*y,N=l[3*E+1],S=l[3*E+0]*L;c.push(R,N,S)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){let y=x+w*t.length,L=y,E=y+t.length,R=y+t.length+1,N=y+1;r.push(L,E,N),r.push(R,N,E)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var js=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ns=class extends Ks{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ks().fromJSON(s))}return this}},yy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ff(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=Sy(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)f=i[m],u=i[m+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return zr(r,o,e,a,l,d,0),o}};function ff(i,t,e,n,s){let r,o;if(s===Uy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Lu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Lu(r,i[r],i[r+1],o);return o&&pa(o,o.next)&&(Vr(o),o=o.next),o}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pa(e,e.next)||Be(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Cy(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?vy(i,n,s,r):xy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Vr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=My(is(i),t,e),zr(i,t,e,n,s,r,2)):o===2&&by(i,t,e,n,s,r):zr(is(i),t,e,n,s,r,1);break}}}function xy(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Ns(s,a,r,l,o,c,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<f?h<u?h:u:f<u?f:u,_=a>l?a>c?a:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,p=bc(d,m,t,e,n),w=bc(_,g,t,e,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=w;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ns(a,h,l,f,c,u,x.x,x.y)&&Be(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ns(a,h,l,f,c,u,y.x,y.y)&&Be(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ns(a,h,l,f,c,u,x.x,x.y)&&Be(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ns(a,h,l,f,c,u,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function My(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!pa(s,r)&&df(s,n,n.next,r)&&kr(s,r)&&kr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vr(n),Vr(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function by(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Iy(o,a)){let l=pf(o,a);o=is(o,o.next),l=is(l,l.next),zr(o,t,e,n,s,r,0),zr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sy(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ff(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Py(c));for(s.sort(wy),r=0;r<s.length;r++)e=Ey(s[r],e);return e}function wy(i,t){return i.x-t.x}function Ey(i,t){let e=Ay(i,t);if(!e)return t;let n=pf(e,i);return is(n,n.next),is(e,e.next)}function Ay(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ns(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),kr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Ty(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Ty(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function Cy(i,t,e,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ry(s)}function Ry(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Py(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ns(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Iy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ly(i,t)&&(kr(i,t)&&kr(t,i)&&Dy(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||pa(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pa(i,t){return i.x===t.x&&i.y===t.y}function df(i,t,e,n){let s=Io(Be(i,t,e)),r=Io(Be(i,t,n)),o=Io(Be(e,n,i)),a=Io(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&Po(i,e,t)||r===0&&Po(i,n,t)||o===0&&Po(e,i,n)||a===0&&Po(e,t,n))}function Po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function Ly(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function kr(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Dy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pf(i,t){let e=new Sc(i.i,i.x,i.y),n=new Sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lu(i,t,e,n){let s=new Sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Uy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Du(t),Uu(n,t);let o=t.length;e.forEach(Du);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Uu(n,e[l]);let a=yy.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Du(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qs=class i extends Se{constructor(t=new ns([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ny,x,y=!1,L,E,R,N;p&&(x=p.getSpacedPoints(h),y=!0,u=!1,L=p.computeFrenetFrames(h,!1),E=new U,R=new U,N=new U),u||(g=0,d=0,m=0,_=0);let S=a.extractPoints(c),M=S.shape,I=S.holes;if(!Rr.isClockWise(M)){M=M.reverse();for(let tt=0,ut=I.length;tt<ut;tt++){let D=I[tt];Rr.isClockWise(D)&&(I[tt]=D.reverse())}}let z=Rr.triangulateShape(M,I),V=M;for(let tt=0,ut=I.length;tt<ut;tt++){let D=I[tt];M=M.concat(D)}function O(tt,ut,D){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,D)}let W=M.length,pt=z.length;function j(tt,ut,D){let H,X,gt,$=tt.x-ut.x,Et=tt.y-ut.y,yt=D.x-tt.x,A=D.y-tt.y,v=$*$+Et*Et,Y=$*A-Et*yt;if(Math.abs(Y)>Number.EPSILON){let at=Math.sqrt(v),ht=Math.sqrt(yt*yt+A*A),et=ut.x-Et/at,It=ut.y+$/at,bt=D.x-A/ht,Lt=D.y+yt/ht,Vt=((bt-et)*A-(Lt-It)*yt)/($*A-Et*yt);H=et+$*Vt-tt.x,X=It+Et*Vt-tt.y;let Mt=H*H+X*X;if(Mt<=2)return new vt(H,X);gt=Math.sqrt(Mt/2)}else{let at=!1;$>Number.EPSILON?yt>Number.EPSILON&&(at=!0):$<-Number.EPSILON?yt<-Number.EPSILON&&(at=!0):Math.sign(Et)===Math.sign(A)&&(at=!0),at?(H=-Et,X=$,gt=Math.sqrt(v)):(H=$,X=Et,gt=Math.sqrt(v/2))}return new vt(H/gt,X/gt)}let mt=[];for(let tt=0,ut=V.length,D=ut-1,H=tt+1;tt<ut;tt++,D++,H++)D===ut&&(D=0),H===ut&&(H=0),mt[tt]=j(V[tt],V[D],V[H]);let Tt=[],At,Gt=mt.concat();for(let tt=0,ut=I.length;tt<ut;tt++){let D=I[tt];At=[];for(let H=0,X=D.length,gt=X-1,$=H+1;H<X;H++,gt++,$++)gt===X&&(gt=0),$===X&&($=0),At[H]=j(D[H],D[gt],D[$]);Tt.push(At),Gt=Gt.concat(At)}for(let tt=0;tt<g;tt++){let ut=tt/g,D=d*Math.cos(ut*Math.PI/2),H=m*Math.sin(ut*Math.PI/2)+_;for(let X=0,gt=V.length;X<gt;X++){let $=O(V[X],mt[X],H);B($.x,$.y,-D)}for(let X=0,gt=I.length;X<gt;X++){let $=I[X];At=Tt[X];for(let Et=0,yt=$.length;Et<yt;Et++){let A=O($[Et],At[Et],H);B(A.x,A.y,-D)}}}let $t=m+_;for(let tt=0;tt<W;tt++){let ut=u?O(M[tt],Gt[tt],$t):M[tt];y?(R.copy(L.normals[0]).multiplyScalar(ut.x),E.copy(L.binormals[0]).multiplyScalar(ut.y),N.copy(x[0]).add(R).add(E),B(N.x,N.y,N.z)):B(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<W;ut++){let D=u?O(M[ut],Gt[ut],$t):M[ut];y?(R.copy(L.normals[tt]).multiplyScalar(D.x),E.copy(L.binormals[tt]).multiplyScalar(D.y),N.copy(x[tt]).add(R).add(E),B(N.x,N.y,N.z)):B(D.x,D.y,f/h*tt)}for(let tt=g-1;tt>=0;tt--){let ut=tt/g,D=d*Math.cos(ut*Math.PI/2),H=m*Math.sin(ut*Math.PI/2)+_;for(let X=0,gt=V.length;X<gt;X++){let $=O(V[X],mt[X],H);B($.x,$.y,f+D)}for(let X=0,gt=I.length;X<gt;X++){let $=I[X];At=Tt[X];for(let Et=0,yt=$.length;Et<yt;Et++){let A=O($[Et],At[Et],H);y?B(A.x,A.y+x[h-1].y,x[h-1].x+D):B(A.x,A.y,f+D)}}}T(),F();function T(){let tt=s.length/3;if(u){let ut=0,D=W*ut;for(let H=0;H<pt;H++){let X=z[H];J(X[2]+D,X[1]+D,X[0]+D)}ut=h+g*2,D=W*ut;for(let H=0;H<pt;H++){let X=z[H];J(X[0]+D,X[1]+D,X[2]+D)}}else{for(let ut=0;ut<pt;ut++){let D=z[ut];J(D[2],D[1],D[0])}for(let ut=0;ut<pt;ut++){let D=z[ut];J(D[0]+W*h,D[1]+W*h,D[2]+W*h)}}n.addGroup(tt,s.length/3-tt,0)}function F(){let tt=s.length/3,ut=0;q(V,ut),ut+=V.length;for(let D=0,H=I.length;D<H;D++){let X=I[D];q(X,ut),ut+=X.length}n.addGroup(tt,s.length/3-tt,1)}function q(tt,ut){let D=tt.length;for(;--D>=0;){let H=D,X=D-1;X<0&&(X=tt.length-1);for(let gt=0,$=h+g*2;gt<$;gt++){let Et=W*gt,yt=W*(gt+1),A=ut+H+Et,v=ut+X+Et,Y=ut+X+yt,at=ut+H+yt;Q(A,v,Y,at)}}}function B(tt,ut,D){l.push(tt),l.push(ut),l.push(D)}function J(tt,ut,D){ot(tt),ot(ut),ot(D);let H=s.length/3,X=w.generateTopUV(n,s,H-3,H-2,H-1);ft(X[0]),ft(X[1]),ft(X[2])}function Q(tt,ut,D,H){ot(tt),ot(ut),ot(H),ot(ut),ot(D),ot(H);let X=s.length/3,gt=w.generateSideWallUV(n,s,X-6,X-3,X-2,X-1);ft(gt[0]),ft(gt[1]),ft(gt[3]),ft(gt[1]),ft(gt[2]),ft(gt[3])}function ot(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ft(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Oy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new na[s.type]().fromJSON(s)),new i(n,t.options)}},Ny={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-f),new vt(u,1-m),new vt(_,1-p)]:[new vt(a,1-l),new vt(h,1-f),new vt(d,1-m),new vt(g,1-p)]}};function Oy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gi=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,u=new U,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let w=[],x=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let E=L/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+x*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(E+y,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let x=h[p][w+1],y=h[p][w],L=h[p+1][w],E=h[p+1][w+1];(p!==0||o>0)&&d.push(x,y,E),(p!==n-1||l<Math.PI)&&d.push(y,L,E)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xn=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,f=new U,u=new U;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let _=m/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,w=(s+1)*d+m;o.push(_,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ss=class i extends Se{constructor(t=new ta(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new vt,h=new U,f=[],u=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function _(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),w(),p()}function g(x){h=t.getPointAt(x/e,h);let y=o.normals[x],L=o.binormals[x];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,N=Math.sin(R),S=-Math.cos(R);l.x=S*y.x+N*L.x,l.y=S*y.y+N*L.y,l.z=S*y.z+N*L.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){let L=(s+1)*(x-1)+(y-1),E=(s+1)*x+(y-1),R=(s+1)*x+y,N=(s+1)*(x-1)+y;m.push(L,E,N),m.push(E,R,N)}}function w(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Hr=class extends Qn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var En=class extends Qn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rs=class extends En{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Lo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,a=2*e-n;break;case Th:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=t,l=2*n-e;break;case Th:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,w=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+w*o[c+L]+x*o[l+L]+y*o[f+L];return r}},Ec=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ac=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lo(e,this.TimeBufferType),this.values=Lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lo(t.times,Array),values:Lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Fy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=jl;var os=class extends qn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Bo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends qn{};Tc.prototype.ValueTypeName="color";var Cc=class extends qn{};Cc.prototype.ValueTypeName="number";var Rc=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},sa=class extends qn{InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends qn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Bo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends qn{};Pc.prototype.ValueTypeName="vector";var Nu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ic=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},By=new Ic,Gr=class{constructor(t){this.manager=t!==void 0?t:By,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lc=class extends Gr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Nu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ir("img");function l(){h(),Nu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var ra=class extends Gr{constructor(t){super(t)}load(t,e,n,s){let r=new pn,o=new Lc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},er=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oa=class extends er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fl=new ue,Ou=new U,Fu=new U,Wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Dc=class extends Wr{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Xs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},aa=class extends er{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Dc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Bu=new ue,Mr=new U,dl=new U,Uc=class extends Wr{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mr),dl.copy(n.position),dl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dl),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Bu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu)}},ls=class extends er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Nc=class extends Wr{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zc="\\[\\]\\.:\\/",zy=new RegExp("["+Zc+"]","g"),$c="[^"+Zc+"]",ky="[^"+Zc.replace("\\.","")+"]",Vy=/((?:WC+[\/:])*)/.source.replace("WC",$c),Hy=/(WCOD+)?/.source.replace("WCOD",ky),Gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),Wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),Xy=new RegExp("^"+Vy+Hy+Gy+Wy+"$"),qy=["material","materials","bones","map"],Oc=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zy,"")}static parseTrackName(t){let e=Xy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Oc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var zu=new ue,nr=class{constructor(t,e,n=0,s=1/0){this.ray=new jn(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(t,e=!0,n=[]){return Fc(t,this,n,e),n.sort(ku),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fc(t[s],this,n,e);return n.sort(ku),n}};function ku(i,t){return i.distance-t.distance}function Fc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fc(r[o],t,e,!0)}}var Xr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ca=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var mf={type:"change"},Kc={type:"start"},_f={type:"end"},ma=new jn,gf=new dn,Yy=Math.cos(70*ef.DEG2RAD),tn=new U,_n=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jc=1e-6,ga=class extends ca{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new hn,this._lastTargetPosition=new U,this._quat=new hn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xr,this._sphericalDelta=new Xr,this._scale=1,this._panOffset=new U,this._rotateStart=new vt,this._rotateEnd=new vt,this._rotateDelta=new vt,this._panStart=new vt,this._panEnd=new vt,this._panDelta=new vt,this._dollyStart=new vt,this._dollyEnd=new vt,this._dollyDelta=new vt,this._dollyDirection=new U,this._mouse=new vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$y.bind(this),this._onPointerDown=Zy.bind(this),this._onPointerUp=Jy.bind(this),this._onContextMenu=ix.bind(this),this._onMouseWheel=Qy.bind(this),this._onKeyDown=tx.bind(this),this._onTouchStart=ex.bind(this),this._onTouchMove=nx.bind(this),this._onMouseDown=Ky.bind(this),this._onMouseMove=jy.bind(this),this._interceptControlDown=sx.bind(this),this._interceptControlUp=rx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mf),this.update(),this.state=Ee.NONE}update(t=null){let e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ma.origin.copy(this.object.position),ma.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ma.direction))<Yy?this.object.lookAt(this.target):(gf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ma.intersectPlane(gf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Jc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jc||this._lastTargetPosition.distanceToSquared(this.target)>Jc?(this.dispatchEvent(mf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_n/60*this.autoRotateSpeed*t:_n/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Zy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function $y(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Jy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_f),this.state=Ee.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ky(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ee.DOLLY;break;case cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}break;case cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(Kc)}function jy(i){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Qy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(i.preventDefault(),this.dispatchEvent(Kc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_f))}function tx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function ex(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ee.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ee.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(Kc)}function nx(i){switch(this._trackPointer(i),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ee.NONE}}function ix(i){this.enabled!==!1&&i.preventDefault()}function sx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _a=class extends $s{constructor(){super();let t=new mi;t.deleteAttribute("uv");let e=new En({side:He}),n=new En,s=new ls(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Bt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Bt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Bt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Bt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Bt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Bt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Bt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new Bt(t,rr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Bt(t,rr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new Bt(t,rr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new Bt(t,rr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new Bt(t,rr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new Bt(t,rr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function rr(i){let t=new Ne;return t.color.setScalar(i),t}function yf(i){let t=new Yo({canvas:i,antialias:!0,alpha:!0});t.shadowMap.enabled=!0,t.shadowMap.type=ha,t.toneMapping=Gn;let e=new $s,n=new Je(24,1,.8,60),s=()=>{let c=new Zs(t);e.environment?.dispose(),e.environment=c.fromScene(new _a,.04).texture,c.dispose()};s(),e.environmentIntensity=.3;let r=new la(16775924,.8);r.position.set(-1.9,6.2,3.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-2.2,near:1,far:14}),r.shadow.radius=9,r.shadow.bias=-4e-4,r.shadow.normalBias=.02,r.target.position.set(0,1.1,0);let o=new Bt(new js(6,48),new Hr({color:8016432,opacity:.15}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0;let a=new Bt(new js(16,48),new Hr({color:5912600,opacity:.24}));a.rotation.x=-Math.PI/2,a.position.y=-.162,a.receiveShadow=!0,a.visible=!1,e.add(a);let l=new oa(16777215,15527640,1.84);return e.add(r,r.target,l,o,ox()),{r:t,s:e,c:n,k:r,f:o,env:s,big(){o.visible=!1,e.children.at(-1).visible=!1,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.position.set(1.6,7.5,6),r.target.position.set(0,.6,0),r.shadow.radius=5,r.intensity=1,l.intensity=1.5,l.color.set(16776178),l.groundColor.set(15785144),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0},mood(c,h,f){this.big();let u=r.shadow.camera;if(t.toneMapping=c?Bc:Gn,t.toneMappingExposure=c?1.02:1,c){let d=h<0,m=h>0&&h<1,_=(g,p,w,x)=>d?x:m?p:h?w:g;Object.assign(u,{left:-6.4,right:6.4,top:6.4,bottom:-6.4,near:1,far:26}),u.updateProjectionMatrix(),r.position.set(..._([8.4,7.6,3.3],[9.8,5.4,2.4],[6.2,8.2,6.6],[6.4,7.4,7.6])),r.target.position.set(0,.4,0),r.color.set(_(16773334,16754792,9348840,16769988)),r.intensity=_(3.1,2.7,.3,1.75),r.shadow.radius=4,l.color.set(_(15331327,15123407,9410500,14673658)),l.groundColor.set(_(13806460,11959640,7033160,14464140)),l.intensity=_(.86,.74,f?1.12:.8,1.3),e.environmentIntensity=_(.34,.22,.16,.36)}else r.color.set(h?12174578:16775924),r.intensity=h?.22:1,l.intensity=h?.62:1.5,h&&(l.color.set(11187430),l.groundColor.set(9072496)),e.environmentIntensity=h?.12:.3;r.shadow.map?.dispose(),r.shadow.map=null,a.visible=!1,a.material.opacity=h===1||h===!0?.1:.24}}}function ox(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(110,70,40,.42)"),e.addColorStop(.5,"rgba(110,70,40,.2)"),e.addColorStop(1,"rgba(110,70,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Bt(new js(.62,40),new Ne({map:new gn(i),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.004,n.scale.y=.62,n}var{hypot:Qc,min:xa,max:ya,abs:th,exp:ax}=Math,Mf={head:{y:1.8,rx:.795,up:.75,dn:.675,rz:.7},torso:{y:.65,rx:.47,up:.64,dn:.4,rz:.355},arm:{a:[.29,1.075,0],b:[.628,.757,.03],ra:.155,rb:.128},leg:{a:[.25,.44,0],b:[.262,.178,.025],ra:.195,rb:.172}},xf=(i,t,e,n,s,r)=>{let o=Qc(i/n,t/s,e/r),a=Qc(i/n/n,t/s/s,e/r/r);return a<1e-6?-xa(n,s,r):o*(o-1)/a},vf=(i,t,e,{a:n,b:s,ra:r,rb:o})=>{let a=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],h=i-n[0],f=t-n[1],u=e-n[2],d=ya(0,xa(1,(h*a+f*l+u*c)/(a*a+l*l+c*c)));return Qc(h-a*d,f-l*d,u-c*d)-(r+(o-r)*d)},jc=(i,t,e)=>{let n=ya(e-th(i-t),0)/e;return xa(i,t)-n*n*e*.25};function bf(i,t,e,n){let s=i.head,r=i.torso,o=th(t);return[xf(t,e-s.y,n,s.rx,e>s.y?s.up:s.dn,s.rz),xf(t,e-r.y,n,r.rx,e>r.y?r.up:r.dn,r.rz),vf(o,e,n,i.arm),vf(o,e,n,i.leg)]}function _i(i,t,e,n){let[s,r,o,a]=bf(i,t,e,n);return jc(jc(jc(r,a,.09),o,.12),s,.085)}function Yr(i,t,e,n,s){return s.set(_i(i,t+.0015,e,n)-_i(i,t-.0015,e,n),_i(i,t,e+.0015,n)-_i(i,t,e-.0015,n),_i(i,t,e,n+.0015)-_i(i,t,e,n-.0015)),s.normalize()}function Sf(i,t,e){let n=1.2;for(let s=0;s<60;s++){let r=_i(i,t,e,n);if(n-=r*.8,th(r)<1e-5)break}return n}var eh=[["root",null,[0,0,0]],["hip","root",[0,.46,0]],["chest","hip",[0,.8,0]],["head","chest",[0,1.24,0]],["armL","chest",[.33,1.07,0]],["armR","chest",[-.33,1.07,0]],["legL","hip",[.245,.42,0]],["legR","hip",[-.245,.42,0]]];function wf(i,t=.03){let e=[-.95,-.06,-.8],n=[Math.ceil(1.9/t),Math.ceil(2.68/t),Math.ceil(1.6/t)],s=n[0]+1,r=n[1]+1,o=new Float32Array(s*r*(n[2]+1)),a=(y,L,E)=>y+s*(L+r*E);for(let y=0;y<=n[2];y++)for(let L=0;L<r;L++)for(let E=0;E<s;E++)o[a(E,L,y)]=_i(i,e[0]+E*t,e[1]+L*t,e[2]+y*t);let l=new Int32Array(o.length).fill(-1),c=[],h=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let y=0;y<n[2];y++)for(let L=0;L<n[1];L++)for(let E=0;E<n[0];E++){let R=[];for(let G=0;G<8;G++)R.push(o[a(E+(G&1),L+(G>>1&1),y+(G>>2))]);let N=0,S=0,M=0,I=0;for(let[G,z]of h)if(R[G]<0!=R[z]<0){let V=R[G]/(R[G]-R[z]);S+=(G&1)+((z&1)-(G&1))*V,M+=(G>>1&1)+((z>>1&1)-(G>>1&1))*V,I+=(G>>2)+((z>>2)-(G>>2))*V,N++}N&&(l[a(E,L,y)]=c.length/3,c.push(e[0]+(E+S/N)*t,e[1]+(L+M/N)*t,e[2]+(y+I/N)*t))}let f=[],u=(y,L,E,R,N)=>N?f.push(y,E,L,L,E,R):f.push(y,L,E,L,R,E);for(let y=1;y<n[2];y++)for(let L=1;L<n[1];L++)for(let E=1;E<n[0];E++){let R=o[a(E,L,y)]<0;R!==o[a(E+1,L,y)]<0&&u(l[a(E,L-1,y-1)],l[a(E,L,y-1)],l[a(E,L-1,y)],l[a(E,L,y)],!R),R!==o[a(E,L+1,y)]<0&&u(l[a(E-1,L,y-1)],l[a(E,L,y-1)],l[a(E-1,L,y)],l[a(E,L,y)],R),R!==o[a(E,L,y+1)]<0&&u(l[a(E-1,L-1,y)],l[a(E,L-1,y)],l[a(E-1,L,y)],l[a(E,L,y)],!R)}let d=c.length/3,m=new Float32Array(d*3),_=new Uint16Array(d*4),g=new Float32Array(d*4),p=new U,w=new Float64Array(8);for(let y=0;y<d;y++){let L=c[y*3],E=c[y*3+1],R=c[y*3+2];for(let j=0;j<4;j++){let mt=_i(i,L,E,R);Yr(i,L,E,R,p),L-=p.x*mt,E-=p.y*mt,R-=p.z*mt}c[y*3]=L,c[y*3+1]=E,c[y*3+2]=R,Yr(i,L,E,R,p),m.set([p.x,p.y,p.z],y*3);let[N,S,M,I]=bf(i,L,E,R),G=j=>ax(-ya(j,0)/.045),z=ya(0,xa(1,(E-.42)/.45)),V=G(S),O=L>0;w.fill(0),w[3]=G(N),w[1]=V*(1-z),w[2]=V*z,w[O?4:5]=G(M),w[O?6:7]=G(I);let W=[...w.keys()].sort((j,mt)=>w[mt]-w[j]).slice(0,4),pt=W.reduce((j,mt)=>j+w[mt],0);W.forEach((j,mt)=>{_[y*4+mt]=j,g[y*4+mt]=w[j]/pt})}let x=new Se;return x.setAttribute("position",new ze(new Float32Array(c),3)),x.setAttribute("normal",new ze(m,3)),x.setAttribute("skinIndex",new qs(_,4)),x.setAttribute("skinWeight",new ze(g,4)),x.setIndex(f),x}var lx=(i,t)=>[(i-83)/100,(279-t)/100],cx=3350543;function Ef(i={}){let t=Mf,e=new Zt,n=wf(t,i.cell),s={},r=eh.map(([V,O,W])=>{let pt=new Or;pt.name=V;let j=O?eh.find(mt=>mt[0]===O)[2]:[0,0,0];return pt.position.set(W[0]-j[0],W[1]-j[1],W[2]-j[2]),s[V]=pt,O&&s[O].add(pt),pt}),o=(V,O)=>new U(V,O,Sf(t,V,O)),a=V=>`vec3(${V.toArray().map(O=>O.toFixed(4))})`,l=[-1,1].map(V=>o(.47*V,1.56)),c=[];for(let V of[-1,1])for(let[O,W]of[[.541,.024],[.481,.012],[.426,.023]])c.push([o(O*V,1.572),W]);let h=new rs({color:12705686,roughness:.52,clearcoat:.22,clearcoatRoughness:.36});h.onBeforeCompile=V=>{V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;
float ck(vec3 c){return 1.-smoothstep(.05,.205,length((vB-c)*vec3(.86,1.08,.86)));}
float dt(vec3 c,float r){return 1.-smoothstep(r-.004,r+.004,length(vB-c));}`).replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new Qt(10474071).toArray().map(O=>O.toFixed(4))}),(1.-smoothstep(.0,.17,length(vB-vec3(0.,2.545,0.))))*.75);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new Qt(15962789).toArray().map(O=>O.toFixed(4))}),.95*max(${l.map(O=>`ck(${a(O)})`).join()}));
      float w=0.;${c.map(([O,W])=>`w=max(w,dt(${a(O)},${W}));`).join("")}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.95),w);`)};let f=new Nr(n,h),u=new $o(r);f.add(s.root),f.bind(u),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,e.add(f),e.updateMatrixWorld(!0);let d=s.head,m=new U(0,1.24,0),_=V=>(V.position.sub(m),d.add(V),V),g=[];if(i.line){let V=new Ne({color:4927259,side:He});V.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.0115;")};let O=new Nr(n,V);O.bind(u,f.bindMatrix),O.frustumCulled=!1,e.add(O),g.push(O)}let p=new rs({color:cx,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),w=new hn,x=new U,y=new U(0,0,1),L=[-1,1].map(V=>{let O=o(.328*V,1.724),W=new Bt(new gi(1,28,20),p);return Yr(t,O.x,O.y,O.z,x),W.quaternion.copy(w.setFromUnitVectors(y,x)),W.position.copy(O).addScaledVector(x,-.006),W.scale.set(.051,.098,.026),_(W)}),E=[];for(let V=0;V<=40;V++){let O=V/20,W=O<1?0:1,pt=(O-W)*Math.PI,j=(W?6.3:-6.3)-Math.cos(pt)*6.3*1,mt=115.2+Math.sin(pt)*5,[Tt,At]=lx(83+j,mt),Gt=o(Tt,At);Yr(t,Gt.x,Gt.y,Gt.z,x),E.push(Gt.addScaledVector(x,.002))}let R=new Fi(E,!1,"centripetal"),N=_(new Bt(new ss(R,90,.0125,10),p));for(let V of[E[0],E.at(-1)]){let O=new Bt(new gi(.0125,12,10),p);O.position.copy(V),N.add(O)}let S=new Ne({color:4927259,side:He});S.onBeforeCompile=V=>{V.vertexShader=V.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.009;")};let M=new rs({color:16777215,vertexColors:!0,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:Ie}),I=new Zt;I.position.set(0,2.53,0);let G=new Bt(new ss(new Fi([new U(0,-.02,0),new U(.004,.05,.004),new U(0,.115,0)]),16,.0135,10),new rs({color:8830793,roughness:.5}));G.castShadow=!0,I.add(G);let z=[-1,1].map(V=>{let O=new Bt(hx(),M);if(O.position.set(0,.105,0),V<0&&(O.rotation.y=Math.PI),O.quaternion.premultiply(new hn().setFromAxisAngle(new U(.87*V,.49,0),V*.95)),O.castShadow=!0,I.add(O),i.line){let W=new Bt(O.geometry,S);O.add(W),g.push(W)}return O});return _(I),{g:e,B:s,body:f,eyes:L,mouth:N,sprout:I,leaves:z,skin:h,ink:p,leafM:M,line:g,tris:n.index.count/3}}function hx(){let e=[],n=[],s=[],r=new Qt(9949010),o=new Qt(6925621),a=new Qt;for(let f of[1,-1])for(let u=0;u<=26;u++)for(let d=0;d<=14;d++){let m=u/26,_=d/14*2-1,g=.08*Math.pow(Math.sin(Math.PI*Math.pow(m,.86)),.8)*(1-.25*m),p=Math.sqrt(Math.max(0,1-_*_)),w=.013*p*Math.min(1,Math.sin(Math.PI*Math.min(.98,m+.02))*2),x=.192*m,y=.108*Math.pow(m,.75)+.035*_*_*Math.sin(Math.PI*m),L=g*_;e.push(x-f*w*.5,y+f*w,L),a.copy(o).lerp(r,Math.min(1,Math.abs(_)*3.2+Math.max(0,m-.72)*4)),n.push(a.r,a.g,a.b)}let l=15,c=27*l;for(let f=0;f<2;f++)for(let u=0;u<26;u++)for(let d=0;d<14;d++){let m=f*c+u*l+d;f?s.push(m,m+l,m+1,m+1,m+l,m+l+1):s.push(m,m+1,m+l,m+1,m+l+1,m+l)}let h=new Se;return h.setAttribute("position",new ze(new Float32Array(e),3)),h.setAttribute("color",new ze(new Float32Array(n),3)),h.setIndex(s),h.computeVertexNormals(),h}var Af=41,ke=()=>(Af=Af*16807%2147483647)/2147483647,us=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},mn=(i,t=!0)=>{let e=new gn(i);return t&&(e.colorSpace=Xe),e.wrapS=e.wrapT=Qi,e.anisotropy=8,e},ei=(i,t)=>{let e=Float32Array.from({length:i*t},ke),n=s=>s*s*(3-2*s);return(s,r)=>{let o=s*i,a=r*t,l=Math.floor(o),c=Math.floor(a),h=n(o-l),f=n(a-c),u=l%i,d=c%t,m=(u+1)%i,_=(d+1)%t;return(e[d*i+u]*(1-h)+e[d*i+m]*h)*(1-f)+(e[_*i+u]*(1-h)+e[_*i+m]*h)*f}},Zr=(i,t,e)=>us(i,t,n=>{let s=n.createImageData(i,t),r=s.data;for(let o=0,a=0;o<t;o++)for(let l=0;l<i;l++,a+=4){let c=e(l/i,o/t,l,o);r[a]=c[0],r[a+1]=c[1],r[a+2]=c[2],r[a+3]=255}n.putImageData(s,0,0)}),If=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],nh,Tf,Cf,ih=()=>{if(nh)return nh;let i=ei(3,5),t=ei(6,60),e=ei(20,128),n=[222,176,122],s=[158,104,58];return nh=Zr(512,256,(r,o)=>{let a=.5+.5*Math.sin(6.28318*(7*o+1.7*i(r,o))),l=.42*Math.pow(a,2.2)+.34*t(r,o)+.3*e(r,o)-.1;return If(n,s,Math.max(0,Math.min(1,l)))})},sh=()=>Tf??(Tf=(()=>{let i=ei(9,9);return mn(Zr(256,256,(t,e,n,s)=>{let r=n>>2,o=s>>2,a=r+o&1,l=Math.sin(a?(n%4+.5)/4*Math.PI:(s%4+.5)/4*Math.PI),c=210+34*l+8*i(t,e)-4;return[c,c,c]}))})()),Rf=()=>Cf??(Cf=(()=>{let i=ei(7,7),t=ei(40,40),e=ei(128,128);return mn(Zr(256,256,(n,s)=>{let r=228+12*i(n,s)+8*t(n,s)+7*e(n,s);return[r,r,r]}))})()),Pf,oh=()=>Pf??(Pf=(()=>{let i=ei(4,4),t=ei(24,24),e=ei(110,110);return Zr(256,256,(n,s)=>If([240,186,112],[204,134,62],Math.max(0,Math.min(1,.55*i(n,s)+.25*t(n,s)+.3*e(n,s)-.08))))})()),rh={},yi=(i,t)=>rh[i]??(rh[i]=t()),Bi=(i,t)=>{let e=new En(i);return e.userData.uv=t,e},Ze={wood:()=>yi("wood",()=>{let i=mn(ih());return Bi({map:i,bumpMap:i,bumpScale:.7,roughness:.55},[1.3,.55])}),dark:()=>yi("dark",()=>{let i=mn(ih());return Bi({map:i,bumpMap:i,bumpScale:.7,roughness:.65,color:9662810},[1.3,.55])}),cloth:i=>yi("cloth"+i,()=>Bi({map:sh(),bumpMap:sh(),bumpScale:.8,roughness:.96,color:i},[.42,.42])),plaid:()=>yi("plaid",()=>Bi({map:mn(us(128,128,(i,t,e)=>{i.fillStyle="#efe5cd",i.fillRect(0,0,t,e),i.fillStyle="#7f9159",i.globalAlpha=.5;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)})),bumpMap:sh(),bumpScale:.7,roughness:.96},[.3,.3])),wall:()=>yi("wall",()=>Bi({map:Rf(),bumpMap:Rf(),bumpScale:.8,roughness:.95,color:15983302},[1.7,1.7])),floor:()=>yi("floor",()=>{let i=mn(us(2048,2048,(t,e,n)=>{let r=n/13,o=ih();for(let a=0;a<13;a++){let l=ke()*e,c=560+ke()*240,h=560+ke()*240,f=[[0,c],[c,h],[c+h,e-c-h]].map(([u,d])=>[(u+l)%e,d]);for(let[u,d]of f){let m=ke()*160,_=ke()*120,g=["#7a4b22","#f7dcae","#a4683a","#5e3a1e"][ke()*4|0],p=.06+ke()*.13;for(let w of u+d>e?[u,u-e]:[u])t.save(),t.beginPath(),t.rect(w,a*r,d,r),t.clip(),t.drawImage(o,_,m,390,90,w,a*r,d,r),t.fillStyle=g,t.globalAlpha=p,t.fillRect(w,a*r,d,r),t.restore(),t.strokeStyle="#4d2e16",t.globalAlpha=.75,t.lineWidth=3,t.strokeRect(w,a*r,d,r),t.globalAlpha=1}}}));return Bi({map:i,bumpMap:i,bumpScale:1.1,roughness:.5})}),rug:()=>yi("rug",()=>{let i=mn(us(1024,1024,(t,e)=>{t.fillStyle="#8d6537",t.fillRect(0,0,e,e),t.lineCap="round";for(let n=6;n<512;n+=12){let s=Math.max(6,Math.round(n*6.283/17)),r=n>424&&n<452;for(let o=0;o<s;o++){let a=o/s*6.283+n*.31,l=ke();t.strokeStyle=r?l<.5?"#f3e6ca":"#e6d5b2":["#cfa066","#c4935a","#d8ad76","#bb8a50"][l*4|0],t.lineWidth=9,t.beginPath(),t.moveTo(512+Math.cos(a)*(n-3),512+Math.sin(a)*(n-3));let c=a+6.283/s*.72;t.lineTo(512+Math.cos(c)*(n+3),512+Math.sin(c)*(n+3)),t.stroke()}}}));return Bi({map:i,bumpMap:i,bumpScale:1.4,roughness:1})}),basket:()=>yi("basket",()=>{let i=mn(us(256,256,(t,e,n)=>{t.fillStyle="#7a4c20",t.fillRect(0,0,e,n);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=(s&1)*16,a=t.createLinearGradient(0,s*32,0,s*32+32);a.addColorStop(0,"#a8743a"),a.addColorStop(.45,"#dcae70"),a.addColorStop(1,"#96642f"),t.fillStyle=a,t.beginPath(),t.ellipse(r*32+o+(o?0:16),s*32+16,17,13,0,0,7),t.fill()}}));return Bi({map:i,bumpMap:i,bumpScale:2.5,roughness:.85})})};function Lf(i,[t,e]){i=i.index?i.toNonIndexed():i,i.computeBoundingBox();let n=i.boundingBox,s=[n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z],r=i.attributes.position,o=i.attributes.normal,a=i.attributes.uv,l=ke(),c=ke();if(!a)return i;let h=f=>[r.getX(f),r.getY(f),r.getZ(f)];for(let f=0;f<r.count;f+=3){let u=[0,0,0];for(let p=0;p<3;p++)u[0]+=o.getX(f+p),u[1]+=o.getY(f+p),u[2]+=o.getZ(f+p);let d=u.map(Math.abs),m=d[0]>d[1]&&d[0]>d[2]?0:d[1]>d[2]?1:2,[_,g]=[[2,1],[0,2],[0,1]][m];s[g]>s[_]&&([_,g]=[g,_]);for(let p=0;p<3;p++){let w=h(f+p);a.setXY(f+p,w[_]/t+l,w[g]/e+c)}}return i}function Ae(i,t,e=!1,n=.42,s=.22){let r=i+s*2,o=t+s*2,a=Zr(64,64,()=>[0,0,0]),l=a.getContext("2d"),c=l.getImageData(0,0,64,64);for(let f=0,u=0;f<64;f++)for(let d=0;d<64;d++,u+=4){let m=Math.abs((d+.5)/64-.5)*r,_=Math.abs((f+.5)/64-.5)*o,g=e?(Math.hypot(m/(i/2),_/(t/2))-1)*Math.min(i,t)/2:Math.hypot(Math.max(0,m-i/2+.06),Math.max(0,_-t/2+.06))-.06,p=Math.max(0,Math.min(1,1-(g+.05)/(s+.05)));c.data[u]=52,c.data[u+1]=30,c.data[u+2]=16,c.data[u+3]=255*n*p*p*(3-2*p)}l.putImageData(c,0,0);let h=new Bt(new Ke(r,o),new Ne({map:mn(a),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.005,h.renderOrder=2,h}var $r=i=>yi("sky"+ +i,()=>{let t=+i==1,e=i<0,n=!t&&i>0;return mn(us(384,384,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o),l=(c,h,f,u,d)=>{let m=s.createRadialGradient(c,h,0,c,h,f);m.addColorStop(0,`rgba(${u},${d})`),m.addColorStop(.55,`rgba(${u},${d*.55})`),m.addColorStop(1,`rgba(${u},0)`),s.fillStyle=m,s.fillRect(c-f,h-f,f*2,f*2)};if((t?["#141d3b","#2f3c66","#4b4f78"]:n?["#8f8fc0","#f0a98a","#ffd699"]:e?["#a9cfee","#f3dcd0","#ffeec2"]:["#6fb4e6","#a9d6f0","#e6f3f6"]).forEach((c,h)=>a.addColorStop(h/2,c)),s.fillStyle=a,s.fillRect(0,0,r,o),t){for(let c=0;c<46;c++)l(ke()*r,ke()*o*.7,1.5+ke()*2.5,"255,246,220",.5+ke()*.5);l(270,86,70,"255,240,200",.35),s.fillStyle="#fff3cf",s.beginPath(),s.arc(270,86,20,0,7),s.fill()}else if(n){l(268,250,120,"255,236,180",.75),l(268,250,34,"255,250,225",1);for(let[c,h,f]of[[70,110,40],[120,100,52],[176,112,36],[290,70,34],[330,78,42]])l(c,h,f,"255,196,170",.7)}else if(e){l(120,196,150,"255,240,190",.9),l(120,196,40,"255,253,236",1);for(let[c,h,f]of[[236,92,38],[278,82,48],[326,96,36],[60,70,30],[96,62,34]])l(c,h,f,"255,246,240",.8)}else for(let[c,h,f]of[[70,96,46],[112,84,58],[158,100,44],[250,176,40],[292,166,54],[336,180,40]])l(c,h,f,"255,255,255",.85);for(let c=0;c<70;c++)l(ke()*r,o-ke()*ke()*120+6,14+ke()*22,t?"24,38,44":e?["142,168,104","168,186,120","120,150,92"][ke()*3|0]:n?["120,92,72","142,108,74","98,82,74"][ke()*3|0]:["108,140,78","134,164,92","88,122,66"][ke()*3|0],.5)}))});function ah(i){let t=us(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,205,130,.55)"),s.addColorStop(.35,"rgba(255,180,95,.2)"),s.addColorStop(1,"rgba(255,170,80,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}),e=new Js(new es({map:mn(t),blending:ji,depthWrite:!1,transparent:!0}));return e.scale.setScalar(i),e}var{sin:ni,cos:yn,PI:sn,round:Df,max:Uf}=Math,Nf=({put:i,box:t,turn:e,tube:n,ball:s,star:r,mat:o,col:a,tex:l,cup1:c,lampOn:h,hang:f,picture:u})=>{let d="#f2a3ae",m="#fff3dd",_="#a5d6cb",g="#834e34",p=()=>o("bis",()=>{let T=mn(oh());return{map:T,bumpMap:T,bumpScale:1.2,roughness:.82,userData:{uv:[1.1,1.1]}}}),w=()=>a(g,.36),x=()=>a("#653b28",.6),y=()=>a(d,.7),L=()=>a(m,.55),E=()=>a(_,.5),R=()=>a("#a8662f",.95),N=(T,F,q,B,J=.17,Q=[],ot=.022)=>{let ft=new ns,tt=T/2-ot,ut=F/2-ot,D=Uf(2,Df(T/J)),H=Uf(2,Df(F/J)),X=J*.16,gt=0,$=(v,Y,at,ht,et)=>{let It=(at-v)/et,bt=(ht-Y)/et,Lt=Math.hypot(It,bt),Vt=bt/Lt*X*2,Mt=-It/Lt*X*2;for(let Dt=0;Dt<et;Dt++){let Xt=v+It*Dt,qt=Y+bt*Dt;gt++||ft.moveTo(Xt,qt),ft.quadraticCurveTo(Xt+It/2+Vt,qt+bt/2+Mt,Xt+It,qt+bt)}},Et=tt-X,yt=ut-X;$(-Et,-yt,Et,-yt,D),$(Et,-yt,Et,yt,H),$(Et,yt,-Et,yt,D),$(-Et,yt,-Et,-yt,H);for(let[v,Y,at,ht]of Q){let et=new Ks;et.moveTo(v,Y),et.lineTo(v,ht),et.lineTo(at,ht),et.lineTo(at,Y),et.closePath(),ft.holes.push(et)}let A=new Qs(ft,{depth:q-ot*2,bevelEnabled:!0,bevelSize:ot,bevelThickness:ot,bevelSegments:3,curveSegments:6});return A.translate(0,0,-(q-ot*2)/2),new Bt(A,B)},S=(T,F,q,B=22,J=.02)=>{let Q=new ns,ot=B*8;for(let tt=0;tt<=ot;tt++){let ut=tt/ot*2*sn,D=(T-J)*(1-.035*(1-Math.abs(yn(ut*B/2))));tt?Q.lineTo(yn(ut)*D,ni(ut)*D):Q.moveTo(yn(ut)*D,ni(ut)*D)}let ft=new Qs(Q,{depth:F-J*2,bevelEnabled:!0,bevelSize:J,bevelThickness:J,bevelSegments:3});return ft.translate(0,0,J),ft.rotateX(-sn/2),new Bt(ft,q)},M=(T,F,q,B=.013)=>{for(let J of F){let Q=s(B,R(),8);Q.scale.set(...q),i(T,Q,...J,{ns:1})}},I=(T,F,q=L(),B=7,J=.13)=>{let Q=e([[0,0],[T*.82,0,T*.1],[T,F*.13,T*.2],[T*.86,F*.36,T*.2],[T*.58,F*.6,T*.1],[T*.24,F*.86,T*.1],[T*.05,F,T*.02],[0,F]],q,56),ot=Q.geometry.attributes.position;for(let ft=0;ft<ot.count;ft++){let tt=ot.getX(ft),ut=ot.getY(ft),D=ot.getZ(ft),H=ut/F,X=1+J*Math.min(1,H*6)*yn(B*(Math.atan2(D,tt)+H*2.1));ot.setXYZ(ft,tt*X,ut,D*X)}return Q.geometry.computeVertexNormals(),Q},G=(T,F,q=22,B=.045)=>{let J=e(T,F,q*4),Q=J.geometry.attributes.position;for(let ot=0;ot<Q.count;ot++){let ft=Q.getX(ot),tt=Q.getZ(ot),ut=1+B*yn(q*Math.atan2(tt,ft));Q.setX(ot,ft*ut),Q.setZ(ot,tt*ut)}return J.geometry.computeVertexNormals(),J},z=(T,F,q,B,J)=>o("st"+T,()=>({roughness:.35,map:l(128,128,(Q,ot,ft)=>{Q.fillStyle=F,Q.fillRect(0,0,ot,ft),Q.fillStyle=q;for(let tt of[-ot,0,ot])Q.beginPath(),Q.moveTo(tt,0),Q.lineTo(tt+ot/2,0),Q.lineTo(tt+ot*1.5,ft),Q.lineTo(tt+ot,ft),Q.fill()},B,J)})),V=(T,F,q,B,J)=>o("sw"+T,()=>({roughness:.32,map:l(256,256,(Q,ot)=>{Q.fillStyle=F,Q.fillRect(0,0,ot,ot),Q.fillStyle=q;for(let ft=0;ft<B;ft++){Q.beginPath();for(let tt of[0,1])for(let ut=0;ut<=60;ut++){let D=(tt?60-ut:ut)/60,H=(ft+tt*.5)/B*2*sn+D*J*2*sn;Q.lineTo(128+yn(H)*D*132,128+ni(H)*D*132)}Q.fill()}})})),O=T=>{let F=T.geometry.attributes.uv,q=T.geometry.attributes.position;T.geometry.computeBoundingBox();let B=T.geometry.boundingBox,J=B.max.x-B.min.x,Q=B.max.z-B.min.z;for(let ot=0;ot<F.count;ot++)F.setXY(ot,(q.getX(ot)-B.min.x)/J,(q.getZ(ot)-B.min.z)/Q);return T},W=(T,F,q,B,J,Q,ot=0)=>{let ft=new Zt;ft.position.set(F,q,B),ft.rotation.y=ot,ft.scale.setScalar(J);for(let ut of[-1,1]){let D=s(1,Q,14);D.scale.set(.52,.34,.17),i(ft,D,ut*.5,.06,0,{r:[0,0,ut*.35]});let H=t(.17,.62,.08,.04,Q);i(ft,H,ut*.24,-.42,0,{r:[0,0,ut*.36]})}let tt=s(.2,Q,12);i(ft,tt,0,0,.06),T.add(ft)},pt=(T,F,q,B,J,Q,ot,ft=L())=>{let tt=a(ot,.7);i(T,e([[0,0],[J*.8,0,J*.2],[J,Q*.2,J*.12],[J*.96,Q*.36],[0,Q*.36]],tt,36),F,q,B),i(T,e([[0,Q*.34],[J*.93,Q*.34,J*.03],[J*.93,Q*.6,J*.03],[0,Q*.6]],ft,36),F,q,B),i(T,e([[0,Q*.58],[J*.96,Q*.58],[J,Q*.74,J*.12],[J*.8,Q,J*.3],[0,Q]],tt,36),F,q,B)},j=(T,F,q,B,J,Q)=>{i(T,G([[0,0],[J*.62,0,J*.05],[J*.86,J*.95],[0,J*.95]],a(Q,.7),16,.06),F,q,B),i(T,I(J*.98,J*1.25),F,q+J*.88,B),[["#e8697f",.5,.9],[_,.45,3],["#f4c65a",.75,5]].forEach(([ot,ft,tt])=>i(T,s(J*.07,a(ot,.4),8),F+yn(tt)*J*(1.02-ft),q+J*(.95+ft),B+ni(tt)*J*(1.02-ft),{ns:1}))},mt=()=>o("glass",()=>({color:16777215,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1,side:Ie})),Tt=(T,F,q,B,J)=>{[[-.05,.045,.02,"#f4a7b4"],[.05,.045,.03,"#f8d774"],[0,.045,-.05,_],[0,.115,.045,"#f8d774"],[-.055,.115,-.02,_],[.055,.12,-.02,"#f4a7b4"],[0,.05,.075,"#fbeedd"]].forEach(([ot,ft,tt,ut],D)=>{let H=r(.047,.022,a(ut,.45));i(T,H,F+ot*J,q+ft*J,B+tt*J,{r:[D*.7,D*1.1,D*.5],ns:1}),H.scale.setScalar(J)});let Q=e([[.085,0,.02],[.125,.05,.05],[.125,.15,.05],[.088,.195,.01],[.095,.21]].map(ot=>ot.map(ft=>ft*J)),mt(),32);i(T,Q,F,q,B,{ns:1}),Q.receiveShadow=!1,Q.renderOrder=3,i(T,e([[0,.2],[.102,.2,.006],[.102,.222,.01],[.05,.245,.01],[0,.247]].map(ot=>ot.map(ft=>ft*J)),a("#dfe7e6",.25),28),F,q,B),i(T,s(.026*J,a("#dfe7e6",.25),12),F,q+.265*J,B)},At=(T,F,q,B,J)=>{let Q=s(1,a("#d9363c",.3),14);Q.scale.set(J*.82,J*1.05,J*.82),i(T,Q,F,q,B)},Gt=(T,F,q,B,J,Q,ot,ft)=>{i(T,t(F,q,B,.014,w()),J,Q,ot);let tt=q>F,ut=(tt?q:F)/ft;for(let D=0;D<ft;D++){let H=-(tt?q:F)/2+ut*(D+.5);i(T,t((tt?F:ut)-.026,(tt?ut:q)-.026,.03,.014,w()),J+(tt?0:H),Q+(tt?H:0),ot+B/2)}},$t={sofa(){let T=new Zt;T.add(Ae(2.3,.95,!1,.6));for(let B of[-.85,.85])for(let J of[-.3,.3])i(T,t(.15,.13,.15,.03,w()),B,.065,J);i(T,t(2.1,.12,.88,.045,p()),0,.17,0);let F=N(2,.9,.24,p(),.19);i(T,F,0,.68,-.3,{r:[-.1,0,0]});let q=new Zt;q.position.set(0,.68,-.3),q.rotation.x=-.1;for(let B of[.2,.32])for(let J=-3;J<=3;J++)M(q,[[J*.24+(B>.3?0:.12)*(J<3?1:0),B,.118]],[1,1,.35],.016);T.add(q);for(let B of[-1,1]){let J=e([[0,-.45],[.2,-.45,.03],[.2,.45,.03],[0,.45]],y(),40);J.scale.set(1,1,1.24),i(T,J,B*1,.475,.02,{r:[sn/2,0,0]});for(let Q of[-1,1]){let ot=e([[0,0],[.178,0],[.17,.012],[0,.016]],V("roll",d,m,1,2.1),40);O(ot),ot.scale.set(1,1,1.24),i(T,ot,B*1,.475,.02+Q*.449,{r:[Q*sn/2,0,0],ns:1})}}for(let B of[-.4,.4])i(T,t(.79,.2,.68,.085,y()),B,.37,.1);i(T,t(1.56,.05,.6,.02,L()),0,.265,.12);for(let B of[-1,1]){let J=I(.235,.33);J.scale.z=.72,i(T,J,B*.56,.455,-0,{r:[-.1,B*.4,0]})}return T},table(){let T=new Zt;T.add(Ae(.68,.68,!0,.55));let F=e([[0,0],[.32,0,.03],[.34,.045,.03],[.29,.1,.05],[0,.115]],o("mintw",()=>({roughness:.4,map:l(256,256,(q,B)=>{for(let J=0;J<12;J++)q.fillStyle=J&1?m:_,q.beginPath(),q.moveTo(128,128),q.arc(128,128,190,J/12*2*sn,(J+1)/12*2*sn),q.fill()})})),56);return O(F),i(T,F,0,0,0),i(T,e([[0,.1],[.088,.1],[.088,.54],[0,.54]],z("cane",m,"#ee8d9b",2,1.6),36),0,0,0),i(T,S(.57,.075,p(),26),0,.535,0),M(T,[[0,0],...Array.from({length:6},(q,B)=>[yn(B*sn/3)*.21,ni(B*sn/3)*.21]),...Array.from({length:10},(q,B)=>[yn(B*sn/5+.3)*.41,ni(B*sn/5+.3)*.41])].map(([q,B])=>[q,.609,B]),[1,.35,1],.014),T},snack(){let T=new Zt;i(T,e([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],E()),0,0,0);let F=new Zt;F.userData.live=!0,$t.mug(F),F.position.set(-.1,.018,.02),T.add(F),T.userData.cup=F,i(T,G([[0,0],[.074,0,.01],[.104,.062,.006],[.094,.066],[0,.055]],p(),20,.05),.115,.018,0),i(T,e([[0,0],[.088,0,.01],[.06,.03,.02],[0,.035]],L(),28),.115,.072,0);for(let q=0;q<5;q++){let B=q/5*2*sn+.3;At(T,.115+yn(B)*.052,.115,ni(B)*.052,.036)}return i(T,I(.036,.06,L(),6),.115,.125,0),T},mug(T,F=0){i(T,e([[0,0],[.058,0,.015],[.08,.03,.03],[.08,.125,.008],[.069,.125,.008],[.064,.1],[0,.1]],E(),32),0,F,0),i(T,new Bt(new Xn(.037,.012,8,20),E()),.085,F+.065,0);let q=e([[0,.103],[.066,.103]],a("#5b3216",.3),24);q.material.side=Ie,i(T,q,0,F,0,{ns:1});for(let[J,Q,ot]of[[-.02,.01,.4],[.024,-.012,1.2],[.012,.032,2]])i(T,t(.03,.022,.03,.009,a("#fffaf0",.8)),J,F+.108,Q,{r:[0,ot,0],ns:1});let B=new ns;B.moveTo(0,-.022),B.bezierCurveTo(-.045,.008,-.022,.036,0,.014),B.bezierCurveTo(.022,.036,.045,.008,0,-.022),i(T,new Bt(new Qs(B,{depth:.004,bevelEnabled:!1}),L()),0,F+.068,.0785,{ns:1})},shelf(){let T=new Zt,F=.98,q=1.95,B=.4;T.add(Ae(1,.42,!1,.6)),i(T,t(F,q,.05,.02,x()),0,q/2+.08,-B/2+.03);for(let J of[-1,1])Gt(T,.09,q,B-.02,J*(F/2-.045),q/2+.08,-.01,6);for(let J of[.13,.76,1.38,q+.04])Gt(T,F-.18,.085,B-.02,0,J,-.01,3);for(let J of[-.36,.36])i(T,t(.13,.1,.22,.03,w()),J,.05,.03);return Tt(T,-.19,1.425,.02,1.35),Tt(T,.19,1.425,.02,1.35),[[-.27,[d,d,d]],[0,["#f8e3ae","#f8e3ae"]],[.27,[_,_,_]]].forEach(([J,Q])=>Q.forEach((ot,ft)=>pt(T,J+(ft&1?.008:-.006),.805+ft*.108,.02,.115,.105,ot))),j(T,-.2,.175,.02,.155,d),j(T,.2,.175,.02,.155,_),T},window(T){let F=new Zt,q=1.45,B=1.5,J=u(T,1)||null,Q=new Bt(new Ke(q-.1,B-.1),new Ne({map:J||$r(!1),toneMapped:!1}));Q.position.set(0,B/2,.012),F.add(Q),$t.view(F,Q,J),i(F,N(q+.1,B+.1,.13,p(),.15,[[-.595,-.61,-.035,-.035],[.035,-.61,.595,-.035],[-.595,.035,-.035,.61],[.035,.035,.595,.61]]),0,B/2,.055);for(let ot=0;ot<9;ot++){let ft=-.62+ot*.155;M(F,[[ft,.075,.122],[ft,B-.075,.122]],[1,1,.4],.012),ot&&ot<8&&M(F,[[-.66,B/2+ft,.122],[.66,B/2+ft,.122]],[1,1,.4],.012)}return i(F,t(q+.22,.045,.26,.018,p()),0,-.075,.1),i(F,t(q+.19,.035,.24,.014,y()),0,-.04,.1),i(F,t(q+.22,.045,.26,.018,p()),0,-.005,.1),F},view(T,F,q){T.userData.real=!0,T.userData.night=B=>{q?F.material.color.set(B===1?4872844:B>0?16763296:B<0?16772829:16777215):F.material.map=$r(B)}},frame(T){let F=new Zt,q=Ae(.8,1,!1,.3,.09);q.rotation.set(0,0,0),q.position.set(.02,-.04,.004),F.add(q);let B=new Bt(new Ke(.62,.82),new En({roughness:.9,map:u(T)}));B.position.z=.03,B.receiveShadow=!0,F.add(B);for(let J of[-1,1])Gt(F,.115,1,.06,J*.3425,0,.035,4);for(let J of[-1,1])Gt(F,.57,.115,.06,0,J*.4425,.035,3);return F},lamp(){let T=new Zt,F=a("#e9b04c",.35);T.add(Ae(.4,.4,!0,.55,.14)),i(T,S(.215,.05,p(),14),0,0,0),M(T,[0,1,2,3,4,5].map(J=>[yn(J*1.047)*.13,.049,ni(J*1.047)*.13]),[1,.35,1],.011),i(T,e([[0,.05],[.05,.05,.01],[.05,.1,.01],[.03,.12],[0,.12]],F,24),0,0,0),i(T,e([[0,.1],[.027,.1],[.027,1.42],[0,1.42]],w(),20),0,0,0);let q=G([[.275,1.37],[.255,1.41,.01],[.165,1.74,.02],[.15,1.74],[.24,1.41],[.262,1.37],[.275,1.37]],a("#f7a9b4",.8).clone(),18,.05);i(T,q,0,0,0),q.userData.live=!0,q.material.side=Ie;let B=new Bt(new Xn(.272,.016,8,48),p());return i(T,B,0,1.375,0,{r:[sn/2,0,0],ns:1}),i(T,I(.185,.19,L(),6,.1),0,1.715,0,{ns:1}),i(T,s(.05,a("#d9363c",.25),18),0,1.925,0,{ns:1}),i(T,n([[0,1.965,0],[.012,2.02,0],[.05,2.06,0]],.0065,x(),8),0,0,0,{ns:1}),i(T,n([[.16,1.4,.12],[.16,1.24,.12]],.005,F,2),0,0,0,{ns:1}),i(T,s(.02,F,12),.16,1.225,.12,{ns:1}),h(T,q,1),T},plant(){let T=new Zt;T.add(Ae(.44,.44,!0,.6)),i(T,G([[0,0],[.155,0,.02],[.225,.36],[.2,.36],[0,.34]],y(),20,.05),0,0,0);for(let F=0;F<13;F++){let q=F/13*2*sn,B=s(.052,L(),12);B.scale.y=.85,i(T,B,yn(q)*.195,.375,ni(q)*.195)}i(T,e([[0,.36],[.17,.36],[.1,.385],[0,.39]],x(),28),0,0,0),W(T,0,.25,.235,.105,E());for(let[F,q,B,J,Q,ot,ft]of[[0,1.24,0,.215,d,m,"p"],[-.21,.92,.05,.145,_,m,"m"],[.21,.92,.05,.145,"#f3b25e",m,"o"]]){i(T,n([[F*.15,.36,B*.4],[F*.5,.36+(q-.36)*.5,B],[F,q,B]],.013,w(),12));let tt=e([[0,-.032],[J*.8,-.03,.02],[J,0,.03],[J*.8,.03,.02],[0,.032]],V(ft,Q,ot,ft==="p"?5:4,.55),44);O(tt),i(T,tt,F,q,B,{r:[sn/2,0,0]})}for(let F of[-1,1]){let q=s(1,E(),18);q.scale.set(.155,.022,.072),i(T,q,F*.165,.53,.07,{r:[.35,0,F*.55]})}return T},rug(){let T=new Zt,F=l(1024,1024,(Q,ot)=>{Q.fillStyle="#fff4e6",Q.fillRect(0,0,ot,ot);let ft=512;Q.strokeStyle="#efa5ae",Q.lineWidth=7,Q.setLineDash([26,16]),Q.beginPath(),Q.arc(ft,ft,462,0,7),Q.stroke(),Q.setLineDash([]),Q.save(),Q.beginPath(),Q.arc(ft,ft,428,0,7),Q.clip(),Q.fillStyle="#efb96f",Q.fillRect(0,0,ot,ot);for(let tt=0;tt<14;tt++)for(let ut=0;ut<14;ut++){let D=tt*76-20,H=ut*76-20,X=Q.createLinearGradient(D,H,D+64,H+64);X.addColorStop(0,"#c98645"),X.addColorStop(.35,"#dda058"),X.addColorStop(1,"#e8b06a"),Q.fillStyle=X,Q.beginPath(),Q.roundRect(D+8,H+8,60,60,10),Q.fill()}Q.restore(),Q.strokeStyle="#c88543",Q.lineWidth=10,Q.beginPath(),Q.arc(ft,ft,428,0,7),Q.stroke()}),q=o("waffle",()=>({map:F,bumpMap:F,bumpScale:2.2,roughness:.9})),B=e([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],q,176);O(B);let J=B.geometry.attributes.position;for(let Q=0;Q<J.count;Q++){let ot=J.getX(Q),ft=J.getZ(Q);if(Math.hypot(ot,ft)>.5){let ut=1-.022*(1-Math.abs(yn(Math.atan2(ft,ot)*22)));J.setX(Q,ot*ut),J.setZ(Q,ft*ut)}}return B.geometry.computeVertexNormals(),i(T,B,0,0,0,{ns:1}),B.scale.set(1.5,1,1.05),T.add(Ae(3,2.1,!0,.4,.1)),T},trophy(){let T=new Zt,F=Ae(1.5,.16,!1,.34,.12);F.rotation.set(0,0,0),F.position.set(0,-.05,.004),T.add(F),i(T,t(1.55,.034,.3,.012,p()),0,.026,.15),i(T,t(1.52,.03,.285,.012,y()),0,-.004,.15),i(T,t(1.55,.034,.3,.012,p()),0,-.034,.15);for(let q of[-.55,.55])i(T,t(.06,.14,.18,.02,w()),q,-.11,.1);return c(T,-.48,1.12),c(T,-.02,.82),Tt(T,.48,.042,.16,1.25),T},mobile(){let T=z("bar",m,g,7,1),F=[[d,0],[m,1],[_,2]];return f(T,(q,B,J)=>{let Q=F[J][0],ot=a(Q,.6);i(q,t(.052,B-.14,.01,.004,ot),0,-(B-.14)/2,0),W(q,0,-B+.17,.028,.075,ot),i(q,r(.155,.046,p()),0,-B,0),i(q,r(.128,.052,ot),0,-B,.004);for(let ft=0;ft<5;ft++){let tt=ft/5*2*sn;i(q,s(.0095,a("#fffaf0",.5),8),ni(tt)*.082,-B+yn(tt)*.082,.044,{ns:1})}})},cushion(T){pt(T,-.24,.024,-.04,.31,.205,d),W(T,-.03999999999999998,.115,.19499999999999998,.085,E(),.7)},nook:["#f7d3d2","#fff4e6"],stool:[15901614,10868427],wall:()=>o("wallsw",()=>({roughness:.93,map:l(512,1024,(T,F,q)=>{let B=q*.7;T.fillStyle="#fdeeeb",T.fillRect(0,0,F,q),T.fillStyle="#fbe6e3",T.fillRect(0,0,F/2,q),T.fillStyle="#f1cdc7",T.fillRect(0,B,F,q-B),T.strokeStyle="#e2b2aa",T.lineWidth=5;for(let Q of[0,1])T.beginPath(),T.roundRect(Q*256+26,B+72,204,q-B-150,10),T.stroke();let J=(Q,ot)=>{T.fillStyle=ot,T.beginPath(),T.moveTo(0,B-20+Q),T.lineTo(F,B-20+Q),T.lineTo(F,B+14+Q);for(let ft=7;ft>=0;ft--)T.arc(ft*64+32,B+14+Q,32,0,sn);T.fill()};J(7,"rgba(150,80,70,.22)"),J(0,"#fff9ef")})})),floor:()=>o("floorsw",()=>{let T=oh(),F=l(1024,1024,(q,B,J)=>{let ot=B/8;for(let ft=0;ft<8;ft++)for(let tt=0;tt<8;tt++){let ut=(ft*37+tt*61)%7/7;q.drawImage(T,ft*53%116,tt*71%116,140,140,ft*ot,tt*ot,ot,ot),q.fillStyle="#fff0cc",q.globalAlpha=.3+ut*.16,q.fillRect(ft*ot,tt*ot,ot,ot),q.globalAlpha=1,q.strokeStyle="#c08345",q.lineWidth=5,q.strokeRect(ft*ot,tt*ot,ot,ot),q.strokeStyle="rgba(255,236,190,.55)",q.lineWidth=2,q.strokeRect(ft*ot+5,tt*ot+5,ot-10,ot-10),q.fillStyle="#b06f36";for(let D of[.3,.7])for(let H of[.3,.7])q.beginPath(),q.arc((ft+D)*ot,(tt+H)*ot,4.5,0,7),q.fill()}});return{map:F,bumpMap:F,bumpScale:1,roughness:.72}}),skirt:w};return $t};function Ff(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Of(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let m=Of(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Of(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ze(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let _=h.getComponent(u,m);a.setComponent(u+f,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Jr=new U;function On(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Jr.copy(t),Jr[n]=0,Jr.normalize();let c=.5*o/(o+a),h=1-Jr.angleTo(i)/l;return Math.sign(Jr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var va=class extends mi{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,m=new U,_=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[p+0]=On(m,l,"z","y",r,n),u[p+1]=1-On(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[p+0]=1-On(m,l,"z","y",r,n),u[p+1]=1-On(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[p+0]=1-On(m,l,"x","z",r,t),u[p+1]=On(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[p+0]=1-On(m,l,"x","z",r,t),u[p+1]=1-On(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[p+0]=1-On(m,l,"x","y",r,t),u[p+1]=1-On(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[p+0]=On(m,l,"x","y",r,t),u[p+1]=1-On(m,l,"y","x",r,e);break}}};var Bf=7,ki=()=>(Bf=Bf*16807%2147483647)/2147483647,xn=(i,t,e,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new gn(r);return o.colorSpace=Xe,o.wrapS=o.wrapT=Qi,o.repeat.set(n,s),o.anisotropy=4,o},mh=(i,t,e,n,s,r)=>{i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle=s;for(let o=0;o<r;o++){let a=ki()*e,l=ki()*6;i.globalAlpha=.1+ki()*.22,i.lineWidth=.8+ki()*2,i.beginPath(),i.moveTo(0,a);for(let c=0;c<=t;c+=16)i.lineTo(c,a+Math.sin(c/t*6.283+l)*4);i.stroke()}i.globalAlpha=1},lh=(i,t)=>xn(128,128,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let r=0;r<n;r+=4)for(let o=0;o<s;o+=4)(r+o)/4%2<1&&(e.globalAlpha=.12+ki()*.2,e.fillRect(r,o,4,4))},3,2),Te=!1,ch={},rn=(i,t)=>{var e;return ch[e=(Te?"r:":"")+i]??(ch[e]=(()=>{let{userData:n,...s}=t(),r=new En({roughness:.68,...s});return n&&(r.userData=n),r})())},_e=()=>Te?Ze.wood():rn("wood",()=>({map:xn(256,256,(i,t,e)=>mh(i,t,e,"#e2a257","#a8662a",46)),roughness:.5})),Sa=()=>Te?Ze.dark():rn("dark",()=>({map:xn(128,128,(i,t,e)=>mh(i,t,e,"#94602f","#5f3a18",26))})),oe=(i,t=.62)=>rn(i+t,()=>({color:i,roughness:t})),ux=[];var hh={},fx=(i,t=.012)=>{let e=hh[t]??(hh[t]=(()=>{let s=new Ne({color:5911064,side:He});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position+normalize(normal)*${t};`)},s.customProgramCacheKey=()=>"ln"+t,s})()),n=new Bt(i.geometry,e);return i.add(n),ux.push(n),i},_t=(i,t,e=0,n=0,s=0,r={})=>{if(t.position.set(e,n,s),t.castShadow=!r.ns,t.receiveShadow=!0,r.r&&t.rotation.set(...r.r),Te){let o=t.material.userData.uv;o&&(t.geometry=Lf(t.geometry,o))}else r.nl||fx(t,r.t);return i.add(t),t},Jt=(i,t,e,n,s)=>new Bt(new va(i,t,e,n<.016?1:n<.031?2:n<.05?3:5,Math.min(n,i/2.01,t/2.01,e/2.01)),s),ve=(i,t,e=40)=>{let n=[];return i.forEach(([s,r,o=0],a)=>{let l=i[a-1],c=i[a+1];if(!o||!l||!c)return n.push(new vt(s,r));let h=new vt(s,r),f=new vt(l[0],l[1]).sub(h),u=new vt(c[0],c[1]).sub(h);f.setLength(Math.min(o,f.length()/2)),u.setLength(Math.min(o,u.length()/2));for(let d=0;d<=6;d++){let m=d/6,_=(1-m)*(1-m),g=m*m;n.push(new vt(s+f.x*_+u.x*g,r+f.y*_+u.y*g))}}),new Bt(new ia(n,e),t)},An=(i,t,e,n=24)=>new Bt(new ss(new Fi(i.map(s=>new U(...s))),n,t,10),e),Kr=(i,t,e,n,s,r=1)=>{let o=ve([[0,0],[.055,0,.02],[.075,.03,.03],[.078,.125,.008],[.066,.125,.008],[.062,.1],[0,.1]].map(l=>l.map(c=>c*r)),oe(s,.4),28);_t(i,o,t,e,n,{t:.007}),_t(i,new Bt(new Xn(.036*r,.012*r,8,20),oe(s,.4)),t+.083*r,e+.065*r,n,{t:.006});let a=ve([[0,.103*r],[.064*r,.103*r]],oe("#5b3216",.3),24);a.material.side=Ie,_t(i,a,t,e,n,{nl:1,ns:1})},fh=(i,t,e,n)=>{let r=[],o=[];for(let h of[1,-1])for(let f=0;f<=18;f++)for(let u=0;u<=18;u++){let d=f/18*2-1,m=u/18*2-1,_=Math.pow(Math.max(0,(1-d*d)*(1-m*m)),.36),g=1-.07*(1-d*d)*Math.abs(m)**3,p=1-.07*(1-m*m)*Math.abs(d)**3;r.push(d*i/2*p,m*t/2*g,h*e/2*_)}let a=19,l=a*a;for(let h=0;h<2;h++)for(let f=0;f<18;f++)for(let u=0;u<18;u++){let d=h*l+f*a+u;h?o.push(d,d+1,d+a,d+1,d+a+1,d+a):o.push(d,d+a,d+1,d+1,d+a,d+a+1)}let c=new Se;return c.setAttribute("position",new de(r,3)),c.setAttribute("uv",new de(r.length/3*2,2).copyArray(r.filter((h,f)=>f%3<2).map(h=>h*2))),c.setIndex(o),c.computeVertexNormals(),new Bt(c,n)},dx=()=>Te?Ze.plaid():rn("plaid",()=>({map:xn(128,128,(i,t,e)=>{i.fillStyle="#f3ead3",i.fillRect(0,0,t,e),i.fillStyle="#8a9d5f",i.globalAlpha=.55;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)},2,2)}));function Hf(i,t,e){let n=i.userData.light=new ls(e?16757865:16761994,e?10:3.6,12,1.45),s=ah(e?2.1:1.7);n.position.set(0,1.58,.02),s.position.copy(n.position),n.shadow.mapSize.set(1024,1024),n.shadow.radius=6,n.shadow.bias=-.002,n.shadow.normalBias=.03,n.shadow.camera.near=.12,n.castShadow=!0,n.visible=s.visible=!1,i.add(n,s);let r=n.intensity;i.userData.night=o=>{n.visible=s.visible=!!o,n.intensity=r*o,s.material.opacity=o,t.castShadow=!o,t.material.emissive.set(o?16758886:0),t.material.emissiveIntensity=.85*o,t.material.needsUpdate=!0}}var uh={},Gf=()=>{};function dh(i,t){return i?uh[i]??(uh[i]=(()=>{let e=new ra().load(`img/room/${i}.webp`,()=>Gf());return e.colorSpace=Xe,e.anisotropy=8,i==="sweets-frame"&&(e.offset.set(.165,.125),e.repeat.set(.67,.75)),e})()):null}var Qr=.47,zi={rug(){let i=new Zt,t=Te?Ze.rug():rn("rug",()=>({map:xn(512,512,(r,o)=>{r.fillStyle="#d9aa6c",r.fillRect(0,0,o,o),r.strokeStyle="#a87438",r.lineWidth=2,r.globalAlpha=.45;for(let a=10;a<256;a+=9)r.beginPath(),r.arc(256,256,a,0,7),r.stroke();r.globalAlpha=1,r.strokeStyle="#fbefd6",r.lineWidth=9,r.setLineDash([26,18]),r.beginPath(),r.arc(256,256,226,0,7),r.stroke()}),roughness:.95})),e=ve([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],t,64),n=e.geometry.attributes.uv,s=e.geometry.attributes.position;for(let r=0;r<n.count;r++)n.setXY(r,.5+s.getX(r)/2,.5+s.getZ(r)/2);return _t(i,e,0,0,0,{ns:1}),e.scale.set(1.5,1,1.05),Te&&i.add(Ae(3,2.1,!0,.4,.1)),i},sofa(){let i=new Zt,t=Te?Ze.cloth(14725756):rn("sofa",()=>({map:lh("#dfb27a","#b98549"),roughness:.9})),e=Te?Ze.cloth(16445660):rn("seat",()=>({map:lh("#f3e4c8","#d5bd92"),roughness:.9}));_t(i,Jt(2.05,.13,.86,.05,_e()),0,.17,0);for(let n of[-.85,.85])for(let s of[-.3,.3])_t(i,ve([[0,0],[.05,0,.02],[.06,.12,.01],[0,.12]],_e(),20),n,0,s);_t(i,Jt(1.98,.86,.3,.15,t),0,.66,-.3,{r:[-.1,0,0]});for(let n of[-1.03,1.03])_t(i,Jt(.32,.56,.9,.155,t),n,.46,.02);for(let n of[-.44,.44])_t(i,Jt(.86,.2,.68,.085,e),n,Qr-.1,.1);for(let n of[-.5,0,.5])_t(i,new Bt(new gi(.03,14,10),t),n,.86,-.155,{t:.007});return _t(i,fh(.46,.42,.2,dx()),-.7,.7,.04,{r:[-.22,.25,.12]}),Te&&i.add(Ae(2.3,.95,!1,.6)),_t(i,fh(.44,.4,.2,Te?Ze.cloth(13595730):oe("#d9704a",.85)),.7,.69,.04,{r:[-.22,-.25,-.12]}),i},table(){let i=new Zt;return Te&&i.add(Ae(.68,.68,!0,.55)),_t(i,ve([[0,0],[.34,0,.03],[.34,.06,.04],[.12,.1,.03],[.075,.17,.03],[.1,.3,.05],[.07,.44,.03],[.12,.53,.02],[0,.53]],_e()),0,0,0),_t(i,ve([[0,.53],[.56,.53,.03],[.56,.61,.03],[0,.61]],_e(),56),0,0,0),i},snack(){let i=new Zt;_t(i,ve([[0,0],[.17,0,.02],[.26,.03,.01],[.25,.037,.01],[.16,.015],[0,.015]],oe("#f6ecd6",.4)),0,0,0,{t:.007});let t=new Zt;t.userData.live=!0,Kr(t,0,0,0,"#f7eedb"),t.position.set(-.09,.018,.03),i.add(t),i.userData.cup=t;let e=(n,s,r)=>{let l=[],h=[[0,0]];for(let m=0;m<=8;m++){let _=-.42+.84*m/8;h.push([Math.cos(_)*.23,Math.sin(_)*.23])}for(let m=1;m<h.length-1;m++)l.push(h[0],h[m+1],h[m]);let f=[];for(let m of l)f.push(m[0],s,m[1]);for(let m=0;m<h.length;m++){let _=h[m],g=h[(m+1)%h.length];f.push(_[0],0,_[1],_[0],s,_[1],g[0],0,g[1],g[0],0,g[1],_[0],s,_[1],g[0],s,g[1])}let u=new Se;u.setAttribute("position",new de(f,3)),u.computeVertexNormals();let d=new Bt(u,oe(r,.8));d.material.side=Ie,_t(i,d,0,.018+n,-.02,{nl:1,r:[0,-.5,0]})};return e(0,.035,"#f2c65c"),e(.035,.03,"#fff6e6"),e(.065,.035,"#f2c65c"),e(.1,.022,"#fff6e6"),_t(i,new Bt(new gi(.03,16,12),oe("#dc4638",.35)),.13,.168,.05,{t:.006}),i},shelf(){let i=new Zt,t=.98,e=1.95,n=.4;_t(i,Jt(t,e,.05,.02,Sa()),0,e/2+.08,-n/2+.03);for(let r of[-1,1])_t(i,Jt(.08,e,n,.035,_e()),r*(t/2-.04),e/2+.08,0);for(let r of[.12,.76,1.38,e+.04])_t(i,Jt(t-.02,.08,n,.035,_e()),0,r,0);for(let r of[-.36,.36])_t(i,Jt(.12,.1,.2,.03,_e()),r,.05,.05);let s=-.36;for(let[r,o,a]of[[.1,.36,"#8a9d5f"],[.11,.42,"#d9785a"],[.1,.37,"#f1e4c8"],[.1,.32,"#8a9d5f"],[.07,.28,"#f1e4c8"]])_t(i,Jt(r,o,.24,.015,oe(a)),s+r/2,1.42+o/2,.02,{t:.008}),s+=r+.006;return _t(i,ve([[0,0],[.075,0,.02],[.08,.16,.03],[.055,.19,.01],[.06,.23,.01],[0,.23]],oe("#f6ecd6",.45),24),.3,1.42,.02,{t:.008}),Kr(i,-.28,.8,.04,"#f6ecd6",1.35),Kr(i,-.02,.8,.04,"#d9785a",1.35),["#f1e4c8","#e3cfa6","#8a9d5f"].forEach((r,o)=>_t(i,Jt(.26,.062,.2,.012,oe(r)),.27,.835+o*.066,.03,{t:.008})),Te?(i.add(Ae(1,.42,!1,.6)),Mx(i)):_t(i,Jt(.56,.3,.26,.07,rn("bsk",()=>({map:lh("#d49a55","#8f5a26")}))),0,.31,.03),i},window(i){let t=new Zt,e=1.45,n=1.5,s=.13,r=dh(i),o=Te?new Bt(new Ke(e-.1,n-.1),new Ne({map:r||$r(!1),toneMapped:!1})):new Bt(new Ke(e-.1,n-.1),new Ne({map:xn(256,256,(a,l,c)=>{let h=a.createLinearGradient(0,0,0,c);h.addColorStop(0,"#9fd4f3"),h.addColorStop(1,"#dff2fb"),a.fillStyle=h,a.fillRect(0,0,l,c),a.fillStyle="#fff";for(let[f,u,d]of[[60,70,18],[82,62,24],[106,72,18],[170,150,18],[194,142,25],[220,152,17]])a.beginPath(),a.arc(f,u,d,0,7),a.fill()})}));o.position.set(0,n/2,.012),t.add(o),t.userData.night=a=>{xx(t)||o.material.color.set(a?3491196:16777215)},t.userData.real=Te,Te&&Xf.sweets.view(t,o,r);for(let a of[-1,1])_t(t,Jt(s,n,.13,.045,_e()),a*(e/2-s/2),n/2,.05);for(let a of[s/2,n-s/2])_t(t,Jt(e,s,.13,.045,_e()),0,a,.05);return _t(t,Jt(.075,n-.1,.09,.03,_e()),0,n/2,.05),_t(t,Jt(e-.1,.075,.09,.03,_e()),0,n/2,.052),_t(t,Jt(e+.2,.1,.26,.04,_e()),0,-.03,.1),t},frame(i){let t=new Zt;if(Te){let o=Ae(.8,1,!1,.3,.09);o.rotation.set(0,0,0),o.position.set(.02,-.04,.004),t.add(o)}let e=.8,n=1,s=.11,r=new Bt(new Ke(e-.1,n-.1),new En({roughness:.9,map:dh(i)||xn(280,360,(o,a,l)=>{o.fillStyle="#f8edd6",o.fillRect(0,0,a,l),o.lineWidth=7,o.strokeStyle="#5a3218",o.fillStyle="#f1e6cb",o.beginPath(),o.ellipse(136,272,98,20,0,0,7),o.fill(),o.stroke(),o.beginPath(),o.arc(205,205,30,0,7),o.lineWidth=24,o.stroke(),o.strokeStyle="#d9643f",o.lineWidth=11,o.stroke(),o.lineWidth=7,o.strokeStyle="#5a3218",o.fillStyle="#d9643f",o.beginPath(),o.moveTo(62,166),o.lineTo(206,166),o.bezierCurveTo(206,240,180,266,134,266),o.bezierCurveTo(88,266,62,240,62,166),o.fill(),o.stroke(),o.fillStyle="#6a3a1c",o.beginPath(),o.ellipse(134,166,72,14,0,0,7),o.fill(),o.stroke(),o.lineWidth=9,o.lineCap="round";for(let c of[112,152])o.beginPath(),o.moveTo(c,132),o.bezierCurveTo(c-22,112,c+22,98,c,76),o.stroke()})}));r.position.z=.02,t.add(r);for(let o of[-1,1])_t(t,Jt(s,n,.08,.03,_e()),o*(e/2-s/2),0,.04);for(let o of[-1,1])_t(t,Jt(e,s,.08,.03,_e()),0,o*(n/2-s/2),.04);return t},lamp(){let i=new Zt;_t(i,ve([[0,0],[.2,0,.03],[.2,.05,.03],[.05,.09,.02],[.03,.13,.02],[.027,1.45],[0,1.45]],_e(),32),0,0,0),Te&&i.add(Ae(.4,.4,!0,.55,.14));let t=ve([[.27,1.38],[.17,1.8],[.155,1.8],[.255,1.38],[.27,1.38]],(Te?Ze.cloth(16510678):oe("#f7e8cc",.85)).clone(),40);return _t(i,t,0,0,0),t.userData.live=!0,t.material.side=Ie,Hf(i,t,Te),i},plant(){let i=new Zt;Te&&i.add(Ae(.44,.44,!0,.6)),_t(i,ve([[0,0],[.16,0,.03],[.215,.32],[.25,.32,.02],[.25,.42,.03],[.2,.42,.01],[.19,.38],[0,.38]],oe(Te?"#bf7a55":"#cd7340",.8),36),0,0,0);let t=rn("leaf",()=>({map:xn(128,256,(e,n,s)=>{e.fillStyle="#86a058",e.fillRect(0,0,n,s),e.strokeStyle="#b5c981",e.lineWidth=5,e.beginPath(),e.moveTo(64,0),e.lineTo(64,s),e.stroke(),e.lineWidth=2.5;for(let r=30;r<s;r+=30)for(let o of[-1,1])e.beginPath(),e.moveTo(64,r),e.lineTo(64+o*60,r-34),e.stroke()}),roughness:.55}));for(let[e,n,s,r]of[[0,.1,1,.36],[1.3,.62,.66,.31],[2.9,.6,.7,.31],[4.3,.66,.64,.3],[5.4,.5,.72,.3]]){let l=[],c=[],h=[];for(let m of[1,-1])for(let _=0;_<=16;_++)for(let g=0;g<=8;g++){let p=_/16,w=g/8*2-1,x=r/2*Math.pow(Math.sin(Math.PI*Math.pow(p,.78)),.85)+.012*(1-p),y=n*(.35+p*.9),L=.01*Math.sqrt(Math.max(0,1-w*w));l.push(x*w,s*p*Math.cos(y*.8),s*p*Math.sin(y)*.9+.1*w*w*x*4*.5+m*L),c.push(g/8,p)}let f=9,u=17*f;for(let m=0;m<2;m++)for(let _=0;_<16;_++)for(let g=0;g<8;g++){let p=m*u+_*f+g;m?h.push(p,p+f,p+1,p+1,p+f,p+f+1):h.push(p,p+1,p+f,p+1,p+f+1,p+f)}let d=new Se;d.setAttribute("position",new de(l,3)),d.setAttribute("uv",new de(c,2)),d.setIndex(h),d.computeVertexNormals(),_t(i,new Bt(d,t),0,.36,0,{r:[0,e,0],t:.009})}return i}},ba=()=>rn("gold",()=>({color:16171086,roughness:.27,metalness:.22,emissive:8012800,emissiveIntensity:.35})),gh=(i,t,e)=>{let n=i*.52,s=Math.PI/5,r=10,o=60,a=[],l=[];for(let f of[1,-1])for(let u=0;u<=r;u++)for(let d=0;d<=o;d++){let m=d/o*Math.PI*2,_=Math.abs((m/(2*s)+.5)%1-.5)*2*s,g=Math.min(s,Math.sqrt(_*_+.016)),p=i*n*Math.sin(s)/(i*Math.sin(g)+n*Math.sin(s-g)),w=Math.sin(u/r*Math.PI/2);a.push(Math.sin(m)*p*w,Math.cos(m)*p*w,f*t*Math.cos(u/r*Math.PI/2))}let c=(r+1)*(o+1);for(let f=0;f<2;f++)for(let u=0;u<r;u++)for(let d=0;d<o;d++){let m=f*c+u*(o+1)+d,_=m+o+1;f?l.push(m,m+1,_,m+1,_+1,_):l.push(m,_,m+1,m+1,_,_+1)}let h=new Se;return h.setAttribute("position",new de(a,3)),h.setAttribute("uv",new de(new Float32Array(a.length/3*2),2)),h.setIndex(l),h.computeVertexNormals(),new Bt(h,e)},Yn=(i,t,e=20)=>new Bt(new gi(i,e,Math.round(e*.7)),t),zf=(i,t,e,n,s,r,o)=>{for(let a=0;a<s;a++){let l=a/s*6.283+.4,c=a%2?.75:.35,h=Yn(1,oe(o,.55),12);h.scale.set(r*.26,r*.5,r*.07);let f=new Zt;h.position.y=r*.5,f.add(h),h.castShadow=h.receiveShadow=!0,f.position.set(t,e,n),f.rotation.set(0,l,0);let u=new Zt;u.rotation.x=c,f.remove(h),u.add(h),f.add(u),i.add(f)}},Ma=(i,t,e,n,s,r,o=.12,a=0)=>{let l=new Zt;l.position.set(t,e,n),l.rotation.set(o*Math.cos(a),0,-o*Math.sin(a)),_t(l,An([[0,0,0],[.008,s*.5,0],[0,s,0]],.007,oe("#7f9a55"),6));for(let c=0;c<6;c++){let h=c/6*6.283,f=Yn(1,oe(r,.7),7);f.scale.set(.034,.012,.022),_t(l,f,Math.cos(h)*.036,s+.008,Math.sin(h)*.036,{r:[0,-h,.25]})}_t(l,Yn(.021,oe("#eebb48",.7),8),0,s+.014,0),i.add(l)},ph=(i,t,e)=>{let n=new Zt;n.position.set(t,.042,.16),n.scale.setScalar(e),_t(n,Jt(.2,.055,.16,.012,Sa()),0,.028,0),_t(n,Jt(.15,.035,.12,.01,Sa()),0,.07,0),_t(n,ve([[0,.085],[.062,.085,.01],[.055,.105,.01],[.018,.135,.02],[.018,.165,.01],[.032,.175,.01],[.03,.19,.01],[.075,.215,.03],[.125,.3,.03],[.133,.4],[.142,.408,.006],[.136,.418,.006],[.122,.41],[.11,.3],[0,.24]],ba(),36));for(let r of[-1,1])_t(n,An([[r*.128,.385,0],[r*.185,.4,0],[r*.205,.345,0],[r*.165,.285,0],[r*.1,.262,0]],.0125,ba(),20));let s=gh(.042,.012,ba());_t(n,s,0,.33,.128,{r:[-.12,0,0]}),i.add(n)},Wf=(i,t)=>{let e=new Zt;for(let s of[-.42,.42])_t(e,An([[s,0,0],[s,0,.36]],.018,i,4));_t(e,An([[-.64,0,.36],[0,0,.36],[.64,0,.36]],.028,i,8));for(let s of[-.64,.64])_t(e,Yn(.036,i,14),s,0,.36);let n=[[-.42,.62],[0,.92],[.42,.46]].map(([s,r],o)=>{let a=new Zt;return a.userData.live=!0,a.position.set(s,-.02,.36),t(a,r,o),a.rotation.y=[.35,-.25,.5][o],e.add(a),a});return e.userData.wind=0,e.userData.sway=s=>{let r=e.userData.wind;n.forEach((o,a)=>{o.rotation.z=Math.sin(s*.8+a*1.7)*.035+Math.sin(s*4.2+a*.9)*.16*r,o.rotation.y=[.35,-.25,.5][a]+Math.sin(s*.5+a*2.1)*.35+Math.sin(s*2.6+a)*.7*r})},e};Object.assign(zi,{trophy(){let i=new Zt,t=Ae(1.5,.16,!1,.34,.12);t.rotation.set(0,0,0),t.position.set(0,-.05,.004),i.add(t),_t(i,Jt(1.55,.085,.3,.04,_e()),0,0,.15);for(let e of[-.55,.55])_t(i,Jt(.05,.15,.18,.02,_e()),e,-.1,.1);return ph(i,-.48,1.12),ph(i,-.02,.82),_t(i,ve([[0,0],[.075,0,.02],[.095,.13,.02],[.083,.13,.01],[.075,.11],[0,.11]],oe("#f4ead6",.45),28),.48,.042,.16),zf(i,.48,.14,.16,7,.21,"#7f9c58"),i},mobile(){return Wf(_e(),(i,t)=>{_t(i,An([[0,0,0],[0,-t+.12,0]],.006,Sa(),2)),_t(i,gh(.155,.052,rn("star",()=>({color:16763733,roughness:.38,emissive:9064960,emissiveIntensity:.38}))),0,-t,0)})},chest(){let i=new Zt,t=1.42,e=.5,n=.42;i.add(Ae(t,n,!1,.6));for(let o of[-1,1])for(let a of[-1,1])_t(i,ve([[0,0],[.028,0,.01],[.04,.13],[0,.13]],_e(),16),o*(t/2-.1),0,a*(n/2-.08));_t(i,Jt(t,e,n,.05,_e()),0,.12+e/2,0),_t(i,Jt(t+.06,.05,n+.05,.024,_e()),0,.12+e+.015,0);for(let o of[-1,1])for(let a of[0,1])_t(i,Jt(t/2-.07,e/2-.055,.03,.014,_e()),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.005),_t(i,Yn(.021,oe("#f1e2c4",.4),14),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.035);let s=.12+e+.04;_t(i,ve([[0,0],[.055,0,.02],[.088,.08,.04],[.04,.17,.03],[.05,.21,.01],[.042,.21,.01],[.03,.17],[0,.1]],oe("#8fa7a0",.35),30),-.46,s,.02),Ma(i,-.47,s+.15,.02,.2,"#fbf3e4",.22,1.2),Ma(i,-.45,s+.15,.03,.25,"#e79a7c",.1,3.2),Ma(i,-.46,s+.15,.01,.17,"#fbf3e4",.38,5);let r=new Zt;r.position.set(.42,s,.02),r.rotation.y=.35,_t(r,Jt(.24,.15,.2,.014,oe("#f0dcc0",.8)),0,.075,0),_t(r,Jt(.25,.045,.21,.012,oe("#e8cfae",.8)),0,.165,0),_t(r,Jt(.045,.19,.214,.008,oe("#cf6f50",.6)),0,.096,0);for(let o of[-1,1])_t(r,new Bt(new Xn(.034,.011,8,20),oe("#cf6f50",.6)),o*.036,.205,0,{r:[.5,0,o*.5]});return i.add(r),i},desk(){let i=new Zt,t=1.4,e=.62,n=.72;i.add(Ae(t,e,!1,.42)),_t(i,Jt(t,.06,e,.028,_e()),0,n,0);for(let u of[-1,1])for(let d of[-1,1])_t(i,ve([[0,0],[.022,0,.008],[.036,n-.03],[0,n-.03]],_e(),18),u*(t/2-.09),0,d*(e/2-.08));_t(i,Jt(.42,.17,e-.1,.02,_e()),.42,n-.11,0),_t(i,Jt(.36,.115,.025,.012,_e()),.42,n-.112,e/2-.045),_t(i,Yn(.018,oe("#f1e2c4",.4),14),.42,n-.112,e/2-.022);let s=n+.03;_t(i,Jt(.25,.018,.17,.008,oe("#f3ead9",.45)),-.06,s+.009,-.15),_t(i,Jt(.05,.14,.03,.012,oe("#f3ead9",.45)),-.06,s+.07,-.17),_t(i,Jt(.72,.44,.045,.03,oe("#f3ead9",.45)),-.06,s+.3,-.14);let r=rn("screen",()=>({roughness:.35,emissive:16777215,emissiveIntensity:.25,map:xn(384,224,(u,d,m)=>{let _=u.createLinearGradient(0,0,0,m);_.addColorStop(0,"#cfe6df"),_.addColorStop(1,"#f8ecd0"),u.fillStyle=_,u.fillRect(0,0,d,m),u.fillStyle="#a9c487",u.beginPath(),u.ellipse(110,250,190,90,0,0,7),u.fill(),u.fillStyle="#8fb06f",u.beginPath(),u.ellipse(300,260,180,80,0,0,7),u.fill(),u.fillStyle="#fff7e2",u.beginPath(),u.arc(292,62,26,0,7),u.fill(),u.fillStyle="rgba(255,255,255,.88)",u.beginPath(),u.roundRect(22,24,112,120,12),u.fill(),u.fillStyle="#d58a68";for(let g=0;g<4;g++)u.beginPath(),u.roundRect(36,42+g*25,[84,60,74,48][g],9,4),u.fill()})}));r.emissiveMap=r.map,i.userData.live2=u=>{r.emissiveIntensity=u},_t(i,new Bt(new Ke(.66,.38),r),-.06,s+.3,-.1155,{ns:1}),_t(i,Jt(.4,.018,.14,.008,oe("#f3ead9",.5)),-.08,s+.009,.11);let o=rn("keys",()=>({roughness:.6,map:xn(256,96,(u,d,m)=>{u.fillStyle="#e6d9c0",u.fillRect(0,0,d,m);for(let _=0;_<4;_++)for(let g=0;g<12;g++)u.fillStyle=(g*7+_*3)%11===0?"#a9bd86":"#fffaf0",u.beginPath(),u.roundRect(5+g*20.7,5+_*22.6,17,18,4),u.fill()})}));_t(i,new Bt(new Ke(.375,.118),o),-.08,s+.0195,.11,{r:[-Math.PI/2,0,0],ns:1}),_t(i,Jt(.055,.026,.085,.013,oe("#fffaf0",.4)),.2,s+.013,.12),_t(i,ve([[0,0],[.068,0,.01],[.068,.018,.008],[.012,.028,.01],[.009,.17],[0,.17]],oe("#6d5140",.45),28),-.5,s,.08);let a=new Zt;a.position.set(-.5,s+.235,.08),a.rotation.set(-.3,.5,0),_t(a,ve([[0,-.085],[.034,-.08,.01],[.036,.012],[0,.012]],oe("#6d5140",.45),26)),_t(a,ve([[.04,.01],[.042,.022,.004],[.036,.022]],ba(),26)),_t(a,ve([[0,.088],[.028,.082,.02],[.039,.05,.02],[.036,.022],[0,.022]].reverse(),rn("mesh",()=>({color:14273976,roughness:.4,metalness:.4})),26)),i.add(a),Kr(i,.34,s,.1,"#d9785a",.95);let l=oe("#fff3dc",.6).clone();_t(i,ve([[0,0],[.06,0,.01],[.064,.022,.006],[.05,.026]],_e(),28),.54,s,-.12);let c=ve(Array.from({length:19},(u,d)=>{let m=d/18*Math.PI,_=-Math.cos(m);return[Math.sin(m)*.092*(1-.13*_),.125+_*.118]}),l,30);_t(i,c,.54,s+.012,-.12);let h=new ls(16760954,3.2,6,1.6),f=ah(.95);return h.position.set(.54,s+.3,.12),f.position.set(.54,s+.13,-.12),h.visible=f.visible=!1,i.add(h,f),i.userData.night=u=>{h.visible=f.visible=!!u,h.intensity=3.4*(u||0),f.material.opacity=u,l.emissive.set(u?16761466:0),l.emissiveIntensity=.95*(u||0),r.emissiveIntensity=u===1?.5:.25},i},chair(){let i=new Zt,t=Ze.cloth(11911311);i.add(Ae(.44,.44,!0,.5,.16));for(let e of[-1,1])for(let n of[-1,1])_t(i,An([[e*.2,0,n*.2],[e*.15,.42,n*.15]],.021,_e(),4));_t(i,ve([[0,.4],[.235,.4,.02],[.24,.445,.02],[0,.445]],_e(),40)),_t(i,ve([[0,.44],[.2,.44,.02],[.222,.475,.03],[.19,.505,.03],[0,.512]],t,40));for(let e of[-.13,0,.13])_t(i,An([[e,.43,.19],[e*1.12,.8,.265]],.013,_e(),4));_t(i,An([[-.215,.8,.2],[-.12,.815,.262],[0,.82,.28],[.12,.815,.262],[.215,.8,.2]],.032,_e(),24));for(let e of[-1,1])_t(i,Yn(.032,_e(),12),e*.215,.8,.2);return i},stool(i=13595730){let t=new Zt;t.add(Ae(.4,.4,!0,.55,.16));for(let e=0;e<3;e++){let n=e/3*6.283+.5;_t(t,An([[Math.cos(n)*.19,0,Math.sin(n)*.19],[Math.cos(n)*.13,.32,Math.sin(n)*.13]],.022,_e(),4))}return _t(t,ve([[0,.3],[.215,.3,.02],[.22,.335,.02],[0,.335]],_e(),36)),_t(t,ve([[0,.33],[.2,.33,.03],[.228,.375,.03],[.19,.43,.05],[0,.44]],Ze.cloth(i),40)),_t(t,Yn(.017,oe("#f1e2c4",.6),12),0,.438,0),t},stool2(){return zi.stool(15786694)},nook(i){let t=new Zt,[e,n]=i?.nook||[13620651,16050898];t.add(Ae(1.5,1.18,!0,.32,.1));let s=ve([[0,0],[1,0,.01],[1,.022,.01],[0,.022]],Ze.cloth(e),64);_t(t,s,0,0,0,{ns:1}),s.scale.set(.76,1,.6);let r=new Bt(new Xn(1,.022,8,72),Ze.cloth(n));if(_t(t,r,0,.02,0,{r:[Math.PI/2,0,0],ns:1}),r.scale.set(.75,.59,1),i)i.cushion(t);else{let f=fh(.64,.52,.27,Ze.cloth(10334836)),u=f.geometry.attributes.position;for(let d=0;d<u.count;d++){let m=u.getX(d),_=u.getY(d),g=Math.hypot(m,_);u.setZ(d,u.getZ(d)*(1-.45*Math.exp(-g*g/.006))*(1+.05*Math.sin(Math.atan2(_,m)*8)*Math.exp(-g*g/.03)))}f.geometry.computeVertexNormals(),_t(t,f,-.24,.145,-.04,{r:[-Math.PI/2,0,.35]}),_t(t,Yn(.027,oe("#f1e2c4",.5),14),-.24,.222,-.04).scale.y=.6}let o=.025;[["#d9785a",.26,.19,.1],["#f1e4c8",.25,.18,-.15],["#8a9d5f",.22,.16,.22]].forEach(([f,u,d,m])=>{let _=new Zt;_.position.set(.42,o,-.18),_.rotation.y=m,_t(_,Jt(u,.042,d,.008,oe(f)),0,.021,0),_t(_,Jt(u-.012,.03,d-.004,.003,oe("#fbf4e4",.9)),.008,.021,.004),t.add(_),o+=.043});let a=new Zt;a.userData.live=!0,t.userData.book=a,a.position.set(.26,.026,.24),a.rotation.y=-.35;let l=rn("page",()=>({roughness:.9,side:Ie,map:xn(256,192,(f,u,d)=>{f.fillStyle="#fdf6e6",f.fillRect(0,0,u,d),f.fillStyle="#bcd3a0",f.beginPath(),f.ellipse(64,170,70,46,0,0,7),f.fill(),f.fillStyle="#f0c14f",f.beginPath(),f.arc(88,56,18,0,7),f.fill(),f.fillStyle="#d9785a",f.fillRect(40,104,34,28),f.beginPath(),f.moveTo(34,106),f.lineTo(57,82),f.lineTo(80,106),f.fill(),f.fillStyle="#b9a48a";for(let m=0;m<6;m++)f.fillRect(150,44+m*20,[80,72,84,60,78,40][m],5)})}));_t(a,Jt(.36,.012,.25,.005,oe("#d9785a")),0,.006,0);let c=new Ke(.34,.235,24,1),h=c.attributes.position;for(let f=0;f<h.count;f++){let u=Math.abs(h.getX(f))/.17;h.setZ(f,.028*Math.sqrt(u)*(1.25-u*.75))}return c.computeVertexNormals(),_t(a,new Bt(c,l),0,.014,0,{r:[-Math.PI/2,0,0]}),t.add(a),t},yarn(){let i=new Zt,t=Ze.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=Ie,i.add(Ae(.42,.42,!0,.55,.14)),_t(i,ve([[0,0],[.17,0,.03],[.225,.25],[.205,.25],[.155,.03],[0,.03]],t,44)),_t(i,new Bt(new Xn(.216,.018,10,52),Ze.basket()),0,.252,0,{r:[Math.PI/2,0,0]});let e=n=>rn("yarn"+n,()=>({color:n,roughness:1,bumpScale:3,bumpMap:xn(128,128,(s,r,o)=>{s.fillStyle="#777",s.fillRect(0,0,r,o),s.lineWidth=3;for(let a=-20;a<40;a++)s.strokeStyle=a&1?"#fff":"#222",s.beginPath(),s.moveTo(a*8,0),s.lineTo(a*8+64,o),s.stroke()},2,2)}));return[[-.075,.235,.05,.115,"#d98a6c"],[.09,.225,.055,.105,"#f3e6cc"],[.01,.24,-.085,.11,"#98ab70"]].forEach(([n,s,r,o,a],l)=>_t(i,Yn(o,e(a),24),n,s,r,{r:[l,l*2,.4]})),i},flowers(){let i=new Zt,t=.86,e=.32,n=.24;i.add(Ae(t,e,!1,.55));for(let s of[-1,1])for(let r of[.06,.175])_t(i,Jt(t,.105,.03,.012,_e()),0,r+.02,s*(e/2-.015));for(let s of[-1,1])for(let r of[.06,.175])_t(i,Jt(.03,.105,e-.05,.012,_e()),s*(t/2-.03),r+.02,0);return _t(i,Jt(t-.07,.03,e-.06,.01,oe("#6b4a33",1)),0,n-.045,0,{ns:1}),[[-.27,"#fbf3e4"],[0,"#e79a7c"],[.27,"#f3d27a"]].forEach(([s,r],o)=>{zf(i,s,.19,0,8,.2,o%2?"#8aa562":"#7a9853");for(let a=0;a<4;a++)Ma(i,s+[-.05,.06,.02,-.03][a],.2,[.03,.05,-.05,-.06][a],.19+a*.028+o%2*.02,r,.3,a*1.6+o)}),i}});var Xf={sweets:Nf({put:_t,box:Jt,turn:ve,tube:An,ball:Yn,star:gh,mat:rn,col:oe,tex:xn,cup1:ph,lampOn:Hf,hang:Wf,picture:dh})},jr=(i,t)=>Xf[(i?.[t]||"").split("-")[0]],px={nook:"cushion"},mx=(i,t)=>{let e=px[i]||i,n=jr(t,e),s=t?.[e]||"";if(i==="nook")return zi.nook(n);if(/^stool/.test(i)){let r=jr(t,"table")?.stool;return r?zi.stool(r[i==="stool"?0:1]):zi[i]()}return i==="window"?(n||zi).window(/^out-/.test(t?.out)?t.out:""):i==="frame"?(n||zi).frame(n||/^art-/.test(s)?s:""):(n?.[i]||zi[i])()},xi=2.95,kf=(i,t,e,n)=>{let s=i/2,r=t/2;return{W:i,D:t,me:[e+.05,.85],place:{rug:[e,0,n,0],sofa:[e-.2,0,-r+.6,0],table:[s-1,0,.45,0],snack:[s-1,.61,.45,.5],shelf:[-s+.23,0,-.35,Math.PI/2],window:[e-.2,1.25,-r,0],frame:[-s,1.75,1.05,Math.PI/2],lamp:[e+1.4,0,-r+.45,0],plant:[-s+.72,0,-r+.6,.4]}}},ii={now:{W:4.8,D:4.8,me:[-.05,1],place:{rug:[.25,0,.55,0],sofa:[.45,0,-1.8,0],table:[1.62,0,-.35,0],snack:[1.62,.61,-.35,.5],shelf:[-2.17,0,-.55,Math.PI/2],window:[.45,1.25,-2.4,0],frame:[-2.4,1.75,.95,Math.PI/2],lamp:[2.02,0,-1.95,0],plant:[-1.68,0,-1.88,.4]}},a:kf(6.4,4.8,-.3,.45),b:kf(7.2,5.4,-.3,.45)};ii.home={...ii.b,place:{...ii.b.place,trophy:[2.5,1.52,-2.7,0],mobile:[-2.35,2.62,-2.7,0],chest:[2.5,0,-2.44,0],desk:[-3.24,0,1.42,Math.PI/2],chair:[-2.6,0,1.4,Math.PI/2],stool:[2.02,0,1.34,0],stool2:[3.2,0,-.44,.6],nook:[.35,0,2.02,.1],yarn:[1.42,0,2.32,.4],flowers:[2.98,0,2.42,0]}};var gx=ii.now.place;function Vf(i){let t=new Map,e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=r=>{for(let o of r.children)if(!o.userData.live)if(o.isMesh&&!o.material.transparent&&!o.children.length){let a=o.material.uuid+o.castShadow;(t.get(a)??t.set(a,[]).get(a)).push(o)}else s(o)};s(i);for(let r of t.values()){if(r.length<2)continue;let o=r.map(l=>{let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let h in c.attributes)["position","normal","uv"].includes(h)||c.deleteAttribute(h);return c.applyMatrix4(n.clone().multiply(l.matrixWorld))}),a=new Bt(Ff(o),r[0].material);a.castShadow=r[0].castShadow,a.receiveShadow=!0,r.forEach(l=>l.removeFromParent()),e.push(a)}e.forEach(r=>i.add(r))}function _x(i){let t=new Zt;i?i(t,-.06):Kr(t,0,-.06,0,"#f7eedb");let e=new Zt,n=oe("#d9785a");for(let a of[-1,1]){let l=new Zt;l.rotation.z=a*.22,_t(l,Jt(.155,.012,.2,.004,n),a*.078,0,0),_t(l,Jt(.146,.016,.188,.004,oe("#fdf6e6",.9)),a*.075,.012,0),e.add(l)}let s=new Zt;_t(s,Jt(.142,.003,.184,.001,oe("#fdf6e6",.9)),.073,0,0),s.position.y=.022,e.add(s),e.userData.page=s;let r=new Zt,o=oe("#8fa7a0",.4);return _t(r,ve([[0,0],[.078,0,.02],[.085,.11,.02],[.07,.125,.01],[.06,.12],[0,.1]],o,28),0,-.06,0),_t(r,An([[0,-.03,.07],[0,.02,.15],[0,.09,.21]],.014,o,10)),_t(r,ve([[0,0],[.036,.012,.004],[.034,.02],[0,.02]],o,18),0,.088,.208,{r:[.75,0,0]}),_t(r,An([[0,.055,.05],[0,.14,.02],[0,.13,-.09],[0,.01,-.082]],.011,o,18)),r.userData.tip=[0,.1,.225],{cup:t,book:e,can:r}}function yx(i,t,e){let n=new Zt,s=jr(e,"wall"),r=jr(e,"floor"),o=r?r.skirt():_e(),a=s?s.wall():Te?Ze.wall():oe("#f4e0be",.95),l=r?r.floor():Te?Ze.floor():rn("floor",()=>({roughness:.7,map:xn(1024,1024,(_,g,p)=>{let x=p/13;for(let y=0;y<13;y++){let L=-ki()*300;for(;L<g;){let E=300+ki()*200;_.save(),_.beginPath(),_.rect(L,y*x,E,x),_.clip(),_.translate(L,y*x),mh(_,E,x,["#e6b97d","#e0b073","#ebc28a"][ki()*3|0],"#b67e40",7),_.restore(),_.strokeStyle="#a9713a",_.lineWidth=2.5,_.strokeRect(L,y*x,E,x),L+=E}}})})),c=.12,h=Jt(i+c,.16,t+c,.03,l);_t(n,h,-c/2,-.08,-c/2);let f=h.geometry.attributes.uv,u=h.geometry.attributes.position;for(let _=0;_<f.count;_++)f.setXY(_,u.getX(_)/5+.5,u.getZ(_)/5+.5);let d=Jt(i+c,xi,c,.03,a),m=Jt(c,xi,t+c,.03,a);if(_t(n,d,-c/2,xi/2-.001,-t/2-c/2),_t(n,m,-i/2-c/2,xi/2-.001,-c/2),s)for(let[_,g]of[[d,"getX"],[m,"getZ"]]){let p=_.geometry.attributes.uv,w=_.geometry.attributes.position;for(let x=0;x<p.count;x++)p.setXY(x,w[g](x)/1.2,w.getY(x)/xi+.5)}if(_t(n,Jt(i,.14,.05,.02,o),0,.07,-t/2+.02,{t:.008}),_t(n,Jt(.05,.14,t,.02,o),-i/2+.02,.07,0,{t:.008}),Te&&vx(n,i,t),Te){let _=Ae(i+.3,t+.3,!1,.34,.9);_.position.set(-.05,-.156,.12),n.add(_)}return n}function qf(i=!1,t=["now"],e=null,n){Te=i,Gf=n||(()=>{});let s=new Zt,r={};for(let c of t)s.add(r[c]=yx(ii[c].W,ii[c].D,e));let o={};for(let c in ii[t[0]].place)s.add(o[c]=mx(c,e));let a=i?_x(jr(e,"snack")?.mug):null;if(Te=!1,i)for(let c in o)Vf(o[c]);if(i)for(let c in r)Vf(r[c]);let l=c=>{for(let h in r)r[h].visible=h===c;for(let h in o){let[f,u,d,m]=ii[c].place[h];o[h].position.set(f,u,d),o[h].rotation.y=m}};return l(t[0]),{g:s,it:o,sh:r,hand:a,size:l,night(c){for(let h in o)o[h].userData.night?.(h==="window"?+c:Math.max(0,+c))},sway(c){for(let h in o)o[h].userData.sway?.(c)}}}var xx=i=>i.userData.real;function vx(i,t,e){let n=document.createElement("canvas");n.width=4,n.height=64;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,64);r.addColorStop(0,"rgba(60,36,20,0)"),r.addColorStop(.6,"rgba(60,36,20,.10)"),r.addColorStop(1,"rgba(60,36,20,.34)"),s.fillStyle=r,s.fillRect(0,0,4,64);let o=new gn(n);o.colorSpace=Xe;let a=new Ne({map:o,transparent:!0,depthWrite:!1,side:Ie}),l=(u,d,m,_)=>{let g=new Bt(new Ke(u,d),a);g.position.set(...m),g.rotation.set(..._),g.renderOrder=1,i.add(g)},c=.55,h=Math.PI/2,f=.02;l(t,c,[0,.003,-e/2+c/2-f],[h,0,0]),l(e,c,[-t/2+c/2-f,.0035,0],[h,0,h]),l(xi,c,[-t/2+c/2-f,xi/2,-e/2+.003],[0,0,-h]),l(xi,c,[-t/2+.003,xi/2,-e/2+c/2-f],[h,-h,0])}function Mx(i){let t=Ze.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=Ie;let e=ve([[0,0],[.2,0,.03],[.255,.27],[.235,.27],[.185,.03],[0,.03]],t,48);_t(i,e,0,.16,.03),e.scale.set(1.12,1,.6);let n=Ze.basket(),s=new Bt(new Xn(.248,.019,10,60),n);_t(i,s,0,.43,.03,{r:[Math.PI/2,0,0]}),s.scale.set(1.12,.6,1);for(let r of[-1,1])_t(i,An([[r*.285,.42,-.05],[r*.3,.5,-.02],[r*.3,.5,.07],[r*.285,.42,.1]],.014,n),0,0,0)}var _h=2.79;function Yf(i,t,e,n){if(!i)return Ae(.62,.42,!0,.62,.2);let s=e/_h,r=t.g.position;i.scale.setScalar(s*1.25),i.rotation.z=t.g.rotation.y,i.position.set(r.x,n?Qr+.012:.036,r.z+(n?.12*s:0))}var{sin:or,cos:fs,hypot:to,max:Tn,min:ar,abs:Zf,PI:wa}=Math,ds={rug:"ラグ",sofa:"ソファ",table:"お茶のテーブル",shelf:"本棚",window:"窓",frame:"額の絵",lamp:"フロアランプ",plant:"観葉植物",trophy:"トロフィー棚",mobile:"星のモビール",chest:"チェスト",desk:"配信デスク",chair:"いす",stool:"赤いスツール",stool2:"白いスツール",nook:"絵本コーナー",yarn:"毛糸のかご",flowers:"お花の木箱"},Ge={window:1,frame:1,trophy:1,mobile:1},cr={rug:1},Aa={rug:1,nook:1},Ta={snack:"table"},lr={table:[.56,.56],stool:[.23,.22],stool2:[.23,.22],lamp:[.27,.2],plant:[.36,.27],yarn:[.23,.22],chair:[.25,.25]},Ea={rug:[1.5,1.05],nook:[.76,.6]},bx=2.95;function $f(i,{W:t,D:e}){let n={},s=new ue,r=new ue,o=new on;for(let x in i){let y=i[x],L=n[x]=new on;y.updateMatrixWorld(!0),s.copy(y.matrixWorld).invert(),y.traverse(E=>{E.isMesh&&!E.material.transparent&&(E.geometry.boundingBox??E.geometry.computeBoundingBox(),L.union(o.copy(E.geometry.boundingBox).applyMatrix4(r.multiplyMatrices(s,E.matrixWorld))))})}let a=(x,y,L)=>Array.from({length:L},(E,R)=>[fs(R/L*2*wa)*x,or(R/L*2*wa)*y]),l=Object.fromEntries(Object.keys(i).map(x=>{let y=n[x];return[x,lr[x]?a(lr[x][0],lr[x][0],16):Ea[x]?a(...Ea[x],24):[[y.min.x,y.min.z],[y.max.x,y.min.z],[y.max.x,y.max.z],[y.min.x,y.max.z]]]})),c=Object.fromEntries(Object.keys(i).map(x=>{let y=n[x];return[x,lr[x]||Ea[x]?l[x]:[[y.min.x,y.min.z],[y.max.x,y.min.z],[y.max.x,y.max.z],[y.min.x,y.max.z]]]}));c.plant=[[n.plant.min.x,n.plant.min.z],[n.plant.max.x,n.plant.min.z],[n.plant.max.x,n.plant.max.z],[n.plant.min.x,n.plant.max.z]];let h=Object.fromEntries(Object.keys(i).map(x=>[x,[{f:l[x],a:n[x].min.y,b:n[x].max.y}]]));{let x=n.desk;h.desk=[{f:l.desk,a:x.min.y,b:.8},{f:[[x.min.x,-.2],[x.max.x,-.2],[x.max.x,x.max.z],[x.min.x,x.max.z]],a:.8,b:x.max.y}]}let f=(x,[y,,L,E])=>{let R=fs(E),N=or(E);return x.map(([S,M])=>[y+S*R+M*N,L-S*N+M*R])},u=(x,y)=>{for(let[L,E]of[[x,y],[y,x]])for(let R=0;R<L.length;R++){let N=L[R],S=L[(R+1)%L.length],M=N[1]-S[1],I=S[0]-N[0],G=1e9,z=-1e9,V=1e9,O=-1e9;for(let pt of L){let j=pt[0]*M+pt[1]*I;G=ar(G,j),z=Tn(z,j)}for(let pt of E){let j=pt[0]*M+pt[1]*I;V=ar(V,j),O=Tn(O,j)}let W=.004*to(M,I);if(z<=V+W||O<=G+W)return!1}return!0},d=(x,y)=>{if(y=[...y],Ge[x]){let S=n[x],M=Zf(y[3])>.1,I=M?e:t,G=Tn(-I/2-(M?-S.max.x:S.min.x)+.03,ar(I/2-(M?-S.min.x:S.max.x)-.03,M?y[2]:y[0]));return y[1]=Tn(.2-S.min.y,ar(bx-.02-S.max.y,y[1])),M?[-t/2,y[1],G,wa/2]:[G,y[1],-e/2,0]}let L=1e9,E=-1e9,R=1e9,N=-1e9;for(let[S,M]of f(c[x],y))L=ar(L,S),E=Tn(E,S),R=ar(R,M),N=Tn(N,M);return y[0]+=Tn(0,-t/2+.02-L)-Tn(0,E-t/2+.01),y[2]+=Tn(0,-e/2+.02-R)-Tn(0,N-e/2+.01),y},m=(x,y)=>{let L=d(x,y);return to(L[0]-y[0],L[1]-y[1],L[2]-y[2])<1e-6};return{box:n,flat:l,spin:f,cross:u,keep:d,inside:m,hit:(x,y,L,E={})=>{if(cr[x])return null;let R=h[x].map(N=>({f:f(N.f,y),a:y[1]+N.a,b:y[1]+N.b}));for(let N in L){if(N===x||cr[N]||E[N]||Ta[N])continue;let S=L[N];for(let M of h[N]){let I=S[1]+M.a+.01,G=S[1]+M.b-.01,z=null;for(let V of R)if(V.b>I&&G>V.a&&u(V.f,z??(z=f(M.f,S))))return N}}return null},near:(x,y,L,E=1.4)=>{if(y=d(x,y),L(y))return y;for(let R=.05;R<=E;R+=.05){let N=Tn(8,Math.round(R*40));for(let S=0;S<N;S++){let M=S/N*2*wa,I=[...y];if(Ge[x]?(I[1]+=or(M)*R,Zf(y[3])>.1?I[2]+=fs(M)*R:I[0]+=fs(M)*R):(I[0]+=fs(M)*R,I[2]+=or(M)*R),m(x,I)&&L(I))return I}}return null},gap:(x,y,L,E)=>{let R=fs(y[3]),N=or(y[3]),S=L-y[0],M=E-y[2],I=S*R-M*N,G=S*N+M*R;if(lr[x])return to(I,G)-lr[x][1];let z=n[x],V=x==="nook"?.14:0;return to(Tn(z.min.x+V-I,0,I-z.max.x+V),Tn(z.min.z+V-G,0,G-z.max.z+V))},over:(x,y,L,E)=>{let R=fs(y[3]),N=or(y[3]),S=L-y[0],M=E-y[2],[I,G]=Ea[x];return to((S*R-M*N)/I,(S*N+M*R)/G)<1}}}var{sin:ie,cos:vi,abs:ps,min:Fn,max:Rn,PI:Le,hypot:Mi,atan2:hr,floor:bi,exp:Ca}=Math,Re=(i,t,e)=>i+(t-i)*e,Bn=i=>(i=Rn(0,Fn(1,i)),i*i*(3-2*i)),Cn=(i,t)=>{let e=(t-i)%(2*Le);return e>Le&&(e-=2*Le),e<-Le&&(e+=2*Le),e},vn=(i,t,e,n=.5)=>Bn((i-t)/n)*(1-Bn((i-e)/n));function Jf(i,t,e,n,s){let o=1.32/_h,{W:a,D:l,me:c}=n.size,h=t.it,f=i.B,u=i.g,d=(C,st=0,it=0,ct=0)=>(h[C].updateMatrixWorld(!0),new U(st,it,ct).applyMatrix4(h[C].matrixWorld));u.scale.setScalar(o);let m=t.hand;for(let C in m)m[C].scale.setScalar(1/o),m[C].visible=!1,f.chest.add(m[C]);let _=(C,st,it,ct,Ct=0,Ft=0,ce=0)=>{m[C].visible=!0,m[C].position.set(st,it-.8,ct),m[C].rotation.set(Ct,Ft,ce)},g={},p=(C,st)=>g[C]??(g[C]=(()=>{let it=document.createElement("canvas");it.width=it.height=96;let ct=it.getContext("2d");return st(ct),mn(it)})()),w=(C,st)=>it=>{it.font='700 74px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif',it.textAlign="center",it.textBaseline="middle",it.lineJoin="round",it.strokeStyle="#fffaf0",it.lineWidth=12,it.strokeText(C,48,52),it.fillStyle=st,it.fillText(C,48,52)},x=C=>{C.beginPath(),C.moveTo(48,82),C.bezierCurveTo(-6,44,18,6,48,32),C.bezierCurveTo(78,6,102,44,48,82),C.lineJoin="round",C.strokeStyle="#fffaf0",C.lineWidth=10,C.stroke(),C.fillStyle="#ef8296",C.fill()},y=C=>st=>{let it=st.createRadialGradient(48,48,0,48,48,46);it.addColorStop(0,`rgba(${C},.9)`),it.addColorStop(1,`rgba(${C},0)`),st.fillStyle=it,st.fillRect(0,0,96,96)},L={note:[()=>p("note",w("♪","#d9785a")),.24,1.6],zz:[()=>p("zz",w("z","#7f8fc4")),.22,2.6],heart:[()=>p("heart",x),.22,1.5],drop:[()=>p("drop",y("150,205,235")),.055,.55],steam:[()=>p("steam",y("255,255,255")),.16,1.8]},E=Array.from({length:14},()=>{let C=new Js(new es({transparent:!0,depthWrite:!1,toneMapped:!1}));return C.visible=!1,C.renderOrder=5,t.g.add(C),{s:C,t:9,n:1}}),R=(C,st,it)=>{let ct=E.find(Fe=>!Fe.s.visible);if(!ct)return;let[Ct,Ft,ce]=L[C];ct.s.material.map=Ct(),ct.s.material.needsUpdate=!0,ct.s.scale.setScalar(Ft),ct.z=Ft,ct.s.position.copy(st),ct.v=it,ct.t=0,ct.n=ce,ct.kind=C,ct.s.visible=!0},N=C=>{for(let st of E)if(st.s.visible){st.t+=C;let it=st.t/st.n;if(it>=1){st.s.visible=!1;continue}st.s.position.x+=st.v[0]*C,st.s.position.y+=st.v[1]*C,st.s.position.z+=st.v[2]*C,st.kind==="drop"?st.v[1]-=3.4*C:st.s.scale.setScalar(st.z*(.6+.5*Bn(it*3))),st.s.material.opacity=(st.kind==="steam"?.38:1)*Fn(1,it*6)*(1-Bn((it-.6)/.4))}},S=(C,st,it,ct=0)=>bi((C+ct)/it)!==bi((C-st+ct)/it),M=(C=0,st=2.5,it=0)=>new U(C,st,it).multiplyScalar(o).applyAxisAngle(new U(0,1,0),u.rotation.y).add(u.position),I=new U,G=.12,z=Math.ceil(a/G),V=Math.ceil(l/G),O=new Uint8Array(z*V),W=new on,pt={},j=C=>-a/2+(C+.5)*G,mt=C=>-l/2+(C+.5)*G,Tt=C=>Rn(0,Fn(z-1,bi((C+a/2)/G))),At=C=>Rn(0,Fn(V-1,bi((C+l/2)/G))),Gt=[];function $t(){Gt.length=0,t.g.updateMatrixWorld(!0);for(let C in pt)delete pt[C];for(let C in h){if(!s.has(C)||(pt[C]=s.pl.box[C].clone().applyMatrix4(h[C].matrixWorld),C==="snack"||cr[C]||Ge[C]))continue;let st=h[C].position;Gt.push({k:C,p:[st.x,st.y,st.z,h[C].rotation.y],m:pt[C].max.y>.55?.36:.25})}for(let C=0;C<V;C++)for(let st=0;st<z;st++)O[C*z+st]=T(j(st),mt(C))<0?1:0}function T(C,st){let it=Fn(C+a/2-.36,a/2-.28-C,st+l/2-.36,l/2-.26-st);for(let ct of Gt)it=Fn(it,s.pl.gap(ct.k,ct.p,C,st)-ct.m);return it}let F=(C,st)=>{let[it,ct]=B(C,st),Ct=new Uint8Array(z*V),Ft=[At(ct)*z+Tt(it)];for(Ct[Ft[0]]=1;Ft.length;){let ce=Ft.pop(),Fe=ce%z,Ve=bi(ce/z);for(let[Pn,fe]of[[1,0],[-1,0],[0,1],[0,-1]]){let se=Fe+Pn,b=Ve+fe,k=b*z+se;se<0||b<0||se>=z||b>=V||Ct[k]||O[k]===1||(Ct[k]=1,Ft.push(k))}}return Ct},q=(C,st=.45,it=F(I.x,I.z))=>{let ct=null,Ct=1e9;return C.forEach((Ft,ce)=>{let Fe=Tt(Ft.x),Ve=At(Ft.z);if(T(Ft.x,Ft.z)>=0&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([fe,se])=>it[(Ve+se)*z+Fe+fe])){ce*.05<Ct&&(Ct=ce*.05,ct=Ft.clone(),ct.r=Ft.r);return}for(let fe=-5;fe<=5;fe++)for(let se=-5;se<=5;se++){let b=Fe+se,k=Ve+fe;if(b<0||k<0||b>=z||k>=V||!it[k*z+b])continue;let nt=Mi(j(b)-Ft.x,mt(k)-Ft.z),rt=nt*2+ce*.05;nt<=st&&rt<Ct&&(Ct=rt,ct=new U(j(b),0,mt(k)),ct.r=Ft.r)}}),ct},B=(C,st)=>{let it=null,ct=1e9;for(let Ct=0;Ct<V;Ct++)for(let Ft=0;Ft<z;Ft++)if(!O[Ct*z+Ft]){let ce=Mi(j(Ft)-C,mt(Ct)-st);ce<ct&&(ct=ce,it=[j(Ft),mt(Ct)])}return T(C,st)>=0||!it?[C,st]:it},J=(C,st)=>{let it=Math.ceil(Mi(st[0]-C[0],st[1]-C[1])/.05);for(let ct=1;ct<it;ct++)if(T(Re(C[0],st[0],ct/it),Re(C[1],st[1],ct/it))<-.015)return!1;return!0};function Q(C,st){if(C=B(...C),st=B(...st),J(C,st))return[C,st];let it=new Float32Array(z*V).fill(1e9),ct=new Int32Array(z*V).fill(-1),Ct=At(C[1])*z+Tt(C[0]),Ft=At(st[1])*z+Tt(st[0]),ce=new Set([Ct]);it[Ct]=0,O[Ct]&&(O[Ct]=2);let Fe=fe=>Mi(fe%z-Ft%z,bi(fe/z)-bi(Ft/z));for(;ce.size;){let fe=-1,se=1e9;for(let nt of ce){let rt=it[nt]+Fe(nt);rt<se&&(se=rt,fe=nt)}if(fe===Ft)break;ce.delete(fe);let b=fe%z,k=bi(fe/z);for(let nt=-1;nt<2;nt++)for(let rt=-1;rt<2;rt++){if(!rt&&!nt)continue;let K=b+rt,St=k+nt;if(K<0||St<0||K>=z||St>=V)continue;let Pt=St*z+K;if(O[Pt]===1&&Pt!==Ft||rt&&nt&&(O[k*z+K]===1||O[St*z+b]===1))continue;let Wt=it[fe]+Mi(rt,nt);Wt<it[Pt]&&(it[Pt]=Wt,ct[Pt]=fe,ce.add(Pt))}}if(O[Ct]===2&&(O[Ct]=1),ct[Ft]<0)return null;let Ve=[st];for(let fe=ct[Ft];fe>=0&&fe!==Ct;fe=ct[fe])Ve.unshift([j(fe%z),mt(bi(fe/z))]);Ve.unshift(C);let Pn=[Ve[0]];for(let fe=0;fe<Ve.length-1;){let se=Ve.length-1;for(;se>fe+1&&!J(Ve[fe],Ve[se]);)se--;Pn.push(Ve[se]),fe=se}return Pn}let ot=(C,st,it)=>s.has(C)&&s.pl.over(C,s.P[C],st,it),ft=(C,st)=>ot("nook",C,st)?s.P.nook[1]+.023:ot("rug",C,st)?.031:0,tt=[.298,-.313,.03],ut=new hn,D=new Un,H=[1,-1].map(C=>new U(tt[0]*C,tt[1],tt[2]).normalize()),X=new U,gt=1,$=(C,st)=>{for(let it of["hip","chest","head","legL","legR"])f[it].quaternion.slerp(ut.setFromEuler(D.set(...C[it]??[0,0,0])),st);[["armL",1],["armR",-1]].forEach(([it,ct],Ct)=>{let Ft=C[it]??tt;f[it].quaternion.slerp(ut.setFromUnitVectors(H[Ct],X.set(Ft[0]*ct,Ft[1],Ft[2]).normalize()),st)})},Et=(C,st=.12)=>({legL:[-1.42+ie(C*2.2)*st,.16,0],legR:[-1.42-ie(C*2.2)*st,-.16,0]}),yt=C=>C-.25*o,A=C=>C.map((st,it)=>[ps(Cn(v,st.r))+it*.01,st]).sort((st,it)=>st[0]-it[0]).map(st=>st[1]),v=Le/4,Y={sofa:{say:()=>n.night===1?"ソファでうとうとしています":"ソファでひとやすみ中です",dur:14,az:.42,spot:()=>({near:[d("sofa",0,0,1),d("sofa",-.5,0,1),d("sofa",.5,0,1),d("sofa",0,0,.86),d("sofa",-.6,0,.86),d("sofa",.6,0,.86)],seat:d("sofa",0,yt(Qr),.19),r:h.sofa.rotation.y+.12}),pose(C,st){let it=n.night===1&&C>1.5;return it&&(Mt=1,S(C,st,1.7)&&R("zz",M(.45,2.35,.35),[.1,.26,.05])),it?{...Et(0,0),armL:[.3,-.3,.18],armR:[.3,-.3,.18],head:[.24+ie(C*1.1)*.06,.1,.16+ie(C*.55)*.03],chest:[.05,0,.03]}:{...Et(C,.17),armL:[.34,-.28,.12],armR:[.34,-.28,.12],head:[-.03,ie(C*.6)*.3,ie(C*1.1)*.07],chest:[0,0,ie(C*1.1)*.03]}}},tea:{say:()=>"お茶を飲んでいます",dur:16,az:.1,spot(){let C=h.table.position,st=A(["stool2","stool","chair"].filter(it=>s.has(it)&&Mi(h[it].position.x-C.x,h[it].position.z-C.z)<1.3).map(it=>{let ct=h[it].position,Ct=hr(C.x-ct.x,C.z-ct.z);return{seat:new U(ct.x,ct.y+yt(it==="chair"?.51:.44),ct.z),r:Ct,near:[-Le/2,Le/2,-2.2,2.2,Le,-1.2,1.2].map(Ft=>new U(ct.x+ie(Ct+Ft)*.7,0,ct.z+vi(Ct+Ft)*.7))}})).find(it=>q(it.near,.3));return st||{r:0,near:A([.8,-.8,2.4,-2.4,0,Le,1.6,-1.6].map(it=>{let ct=new U(C.x+ie(it)*1,0,C.z+vi(it)*1);return ct.r=it+Le,ct}))}},on(){h.snack.userData.cup.visible=!1},off(){h.snack.userData.cup.visible=!0,m.cup.visible=!1},pose(C,st){let it=C%5.2,ct=vn(it,1.6,3.3,.6),Ct=Re(1.04,1.34,ct);_("cup",0,Ct,Re(.7,.8,ct),-.42*vn(it,2.1,3.2,.35),Le),ct<.2&&S(C,st,.9)&&R("steam",M(0,1.35,.72),[.01,.16,0]);let Ft=vn(it,3.9,4.8,.3);return{...Vt.seat?Et(C,.08):{},armL:[-.12,Re(-.12,.13,ct),.42],armR:[-.12,Re(-.12,.13,ct),.42],head:[Re(.1,-.1,vn(it,2.1,3.2,.35)),0,Ft*.13*ie(C*7)],chest:[-.02,0,0]}}},desk:{say:()=>"配信をがんばっています",dur:20,az:.3,spot(){let C=s.P.desk,st=h.chair.position,it=(st.x-C[0])*vi(C[3])-(st.z-C[2])*ie(C[3]),ct=(st.x-C[0])*ie(C[3])+(st.z-C[2])*vi(C[3]);if(s.has("chair")&&ps(it)<.3&&ct<.85&&ct>.4){let Ct={near:[d("chair",-.72,0,.22),d("chair",.72,0,.22),d("chair",0,0,.74)],seat:d("chair",0,yt(.51),0),r:C[3]+Le};if(q(Ct.near))return Ct}return{near:[d("desk",-.05,0,.76)],r:C[3]+Le}},on(){this.sit=!!Vt.seat,this.b=h.chair.rotation.y,h.desk.userData.live2(.75)},off(){this.sit&&(h.chair.rotation.y=this.b),h.desk.userData.live2(n.night?.5:.25)},pose(C,st){let it=C%10,ct=vn(it,5.4,8.7,.8),Ct=ct*2.2;this.sit&&(h.chair.rotation.y=this.b+Ct);let Ft=this.sit?Et(C,.05):{},ce=ie(C*13),Fe=ie(C*13+2);return ct>.95&&S(C,st,1.1)&&R("note",M(-.5,2.6,0),[-.05,.25,.05]),ct>.05?{turn:Ct,...Ft,armL:[.42,.1+ie(C*9)*.1,.1],armR:[.3,-.28,.16],head:[-.04,0,ie(C*4.5)*.08]}:{turn:Ct,...Ft,armL:[-.02,-.1+ce*.05,.42],armR:[-.02,-.1+Fe*.05,.42],head:[.05,ie(C*.8)*.1,ie(C*1.7)*.04],chest:[.08,0,0]}}},nook:{say:()=>"絵本を読んでいます",dur:18,az:.62,spot:()=>({near:[d("nook",-.42,0,-.8),d("nook",-.24,0,.86),d("nook",-1.05,0,0)],seat:d("nook",-.24,yt(.21),-.04),r:h.nook.rotation.y+.55}),on(){h.nook.userData.book.visible=!1},off(){h.nook.userData.book.visible=!0,m.book.visible=!1},pose(C){let st=C%4.4,it=Bn((st-3.5)/.8);return _("book",0,1,.74,.55),m.book.userData.page.rotation.z=Re(.22,Le-.22,it),{...Et(C,.05),armL:[-.02,-.1,.42],armR:[-.02,-.1+vn(st,3.4,4.1,.25)*.1,.42],head:[.2,Re(-.12,.12,Bn(st/3.4))*(1-it),0],chest:[.03,0,0]}}},flowers:{say:()=>"お花に水をあげています",dur:13,az:.45,spot:()=>({r:0,near:A([[-.05,-.66,0],[.05,.66,Le],[-.95,0,Le/2],[.95,0,-Le/2]].map(([C,st,it])=>{let ct=d("flowers",C,0,st).setY(0);return ct.r=h.flowers.rotation.y+it,ct}))}),off(){m.can.visible=!1},pose(C,st){let it=C%6,ct=vn(it,.9,4.6,.5),Ct=ie(C*1.3)*.3;if(_("can",.2,1.08,.66,Re(-.05,.62,ct)),ct>.9&&S(C,st,.07)){m.can.updateMatrixWorld(!0);let Ft=new U(...m.can.userData.tip).applyMatrix4(m.can.matrixWorld),ce=u.rotation.y;R("drop",Ft,[ie(ce)*.42+(Math.random()-.5)*.12,-.1,vi(ce)*.42+(Math.random()-.5)*.12])}return{turn:Ct*ct,armL:[-.1,-.02,.42],armR:[-.18,-.04,.42],head:[.2,0,ie(C*1.3)*.06],chest:[.07*ct,0,0]}}},trophy:{say:()=>"トロフィーを見て、よろこんでいます",dur:13,az:.6,spot:()=>({near:[1.18,1.5,.85].flatMap(C=>[-.05,-.5,.5].map(st=>d("trophy",st,0,C).setY(0))),r:h.trophy.rotation.y+Le}),pose(C,st){let it=C%6.5,ct=vn(it,2.6,5.9,.5),Ct=ct>.9?ps(ie(C*6)):0;return ct>.95&&S(C,st,.55)&&R("heart",M((Math.random()-.5)*1.6,2.4,.2),[(Math.random()-.5)*.2,.35,.05]),{turn:Cn(Vt.r,v)*ct,lift:Ct*.13,armL:[.42,Re(-.28,.13,ct),.12],armR:[.42,Re(-.28,.13,ct),.12],head:[Re(-.34,-.04,ct),0,ct*ie(C*6)*.06]}}},stars:{say:()=>"お星さまと遊んでいます",dur:14,az:.8,spot:()=>({near:[[.25,1.3],[-.25,1.3],[0,1.7],[.6,1.2],[-.6,1.2]].map(([C,st])=>d("mobile",C,0,st).setY(0)),r:h.mobile.rotation.y+Le-.55}),off(){h.mobile.userData.wind=0},pose(C,st){let it=C%5,ct=vn(it,2.5,4.6,.45),Ct=vn(it,1.5,1.75,.25),Ft=vn(it,1.2,2.2,.3),ce=h.mobile.userData;return ce.wind=Re(ce.wind,it>1.7&&it<2.1?1:0,1-Ca(-st*(it>1.7&&it<2.1?12:1.1))),ct>.9&&S(C,st,.9)&&R("note",M(.6,2.5,0),[.06,.28,.04]),{turn:Cn(Vt.r,v)*ct,lift:Ct*.24,armL:[.38,Re(-.24,.12,Rn(Ft,ct)),.26],armR:[.38,Re(-.24,.12,Rn(Ft,ct)),.26],head:[-.36*(1-ct),ie(C*.9)*.12*(1-ct),ie(C*3)*.1*ct],legL:[Ct*.4,0,.1*Ct],legR:[Ct*.4,0,-.1*Ct]}}},shelf:{say:()=>"本をえらんでいます",dur:14,az:.85,spot:()=>({near:[d("shelf",.05,0,.95),d("shelf",-.3,0,.95),d("shelf",.4,0,.95)],r:h.shelf.rotation.y+Le}),off(){m.book.visible=!1},pose(C){let st=Bn((C-5)/.8);return st>.4&&(_("book",0,1.02,.74,.55),m.book.userData.page.rotation.z=Re(.22,Le-.22,Bn((C%3.6-2.7)/.8))),st<.5?{turn:Cn(Vt.r,v)*st,head:[ie(C*1.2)*.26-.05,ie(C*.8)*.25,0],armL:[.3,-.3,.1],armR:[.02,Re(-.3,.1,vn(C,2.6,4.7,.5)),.42]}:{turn:Cn(Vt.r,v)*st,armL:[-.02,-.1,.42],armR:[-.02,-.1,.42],head:[.2,ie(C*1.1)*.1,ie(C*2)*.03]}}},dance:{say:()=>"ごきげんにおどっています",dur:14,az:v,spot:()=>({near:s.has("rug")?[[0,0],[.6,0],[-.6,0],[0,.5],[0,-.5]].map(([C,st])=>d("rug",C,0,st).setY(0)):[new U(0,0,.4),new U(0,0,1.2),u.position.clone().setY(0)],r:v}),pose(C,st){let it=C*5.2,ct=ie(it),Ct=C%7,Ft=Bn((Ct-5.4)/1.1);return S(C,st,.8)&&R("note",M(ct>0?.8:-.8,2.3,.2),[ct*.12,.32,0]),{turn:Ft*2*Le,live:Ct>5.4&&Ct<6.6,side:ct*.1,lift:ps(vi(it))*.055,hip:[0,0,ct*.1],chest:[0,ct*.16,-ct*.13],head:[0,0,ct*.13],armL:[.42,ct*.22-.05,.12],armR:[.42,-ct*.22-.05,.12],legL:[Rn(0,ct)*-.35,0,0],legR:[Rn(0,-ct)*-.35,0,0]}}},sun:{say:()=>n.morn?"朝日をあびて、のびをしています":n.night===1?"お月さまをながめています":"窓の外をながめています",dur:14,az:.6,spot:()=>({near:[1.5,1.9,1.05,2.3].flatMap(C=>[.2,-.5,.8].map(st=>d("window",st,0,C).setY(0))),r:h.window.rotation.y+Le}),pose(C,st){let it=C%7.5,ct=vn(it,n.morn?1.6:3.6,6.4,.7),Ct=n.morn?vn(it,2.6,5.4,.6):0,Ft=ie(C*1.5);return Ct>.6&&(Mt=1),!n.morn&&ct>.95&&S(C,st,1.6)&&R(n.night===1?"heart":"note",M(.6,2.5,0),[.05,.28,.04]),{turn:Cn(Vt.r,v)*ct,lift:Ct*.045,side:Ft*.02*Ct,armL:[Re(.3,.36,Ct),Re(-.3,.27,Ct)+Ft*.015*Ct,Re(.05,-.04,Ct)],armR:[Re(.3,.36,Ct),Re(-.3,.27,Ct)-Ft*.015*Ct,Re(.05,-.04,Ct)],head:[Re(-.24*(1-ct),-.2,Ct),0,Ft*.05],chest:[-.07*Ct,0,Ft*.05*Ct]}}},rest:{say:()=>"お部屋でのんびりしています",dur:5,az:v,spot:()=>({near:[u.position.clone().setY(0)],r:v}),pose:C=>n.watch?{turn:Cn(v,hr(n.watch.x-u.position.x,n.watch.z-u.position.z)),head:[Rn(-.3,Fn(.18,(.7-n.watch.y)*.22)),0,ie(C*2.2)*.05],armL:tt,armR:tt}:{head:[0,ie(C*.9)*.22,ie(C*1.3)*.05],armL:[.298,-.313,.03],armR:[.298,-.313,.03]}}},at={sofa:"sofa",tea:"table",desk:"desk",nook:"nook",flowers:"flowers",trophy:"trophy",stars:"mobile",shelf:"shelf",sun:"window"},ht="rest",et="do",It=0,bt=0,Lt=[],Vt={near:u.position,r:v},Mt=0,Dt=null,Xt=null,qt=0,Ht=v,te=2,ee=0,le=1;u.position.set(c[0],0,c[1]),u.rotation.y=v,I=u.position.clone(),$t();{let[C,st]=B(...c);u.position.set(C,0,st),I.copy(u.position)}Vt={near:u.position.clone(),r:v};let Z=[],Rt=(C,st)=>{if(at[C]&&!s.has(at[C]))return null;let it=st?{near:[st],r:v}:Y[C].spot(),ct=q(it.near,C==="rest"||C==="dance"?9:.45);return ct&&{...it,near:ct.setY(0),r:ct.r??it.r}},lt=()=>{ht="rest",Vt={near:u.position.clone().setY(0),r:v},et="do",It=0,le=1},xt=(C,st)=>{I.copy(u.position);let it=Rt(C,st),ct=it&&Q([u.position.x,u.position.z],[it.near.x,it.near.z]);if(!ct){Z.push("道なし "+C),lt(),n.say?.(Y.rest.say(),ht,et);return}ht=C,Vt=it,Lt=ct.slice(1),Vt.seat||(Vt.near=new U(ct.at(-1)[0],0,ct.at(-1)[1])),et="walk",It=0,le=1,n.say?.("とことこ歩いています",ht,et)},Ot=(C,st)=>{if(et==="hop"||et==="down")return Xt=[C,st],!0;if(!Rt(C,st))return n.say?.("そこまで行けないみたいです",ht,et),!1;if(et==="do"&&(Y[ht].off?.(),Vt.seat)){let it=Vt.near,ct=B(it.x,it.z);return Dt={a:u.position.clone(),b:new U(ct[0],ft(...ct),ct[1]),r0:u.rotation.y,r1:hr(ct[0]-u.position.x,ct[1]-u.position.z)},et="down",It=0,le=1,Xt=[C,st],n.say?.("よいしょ",ht,et),!0}return xt(C,st),!0},Ut=()=>{if(et==="hop"||et==="down"||et==="do"&&Vt.seat||T(u.position.x,u.position.z)>-.06)return!1;let C=B(u.position.x,u.position.z);return Mi(C[0]-u.position.x,C[1]-u.position.z)<.03?!1:(et==="do"&&Y[ht].off?.(),Dt={a:u.position.clone(),b:new U(C[0],ft(...C),C[1]),r0:u.rotation.y,r1:u.rotation.y},et="down",It=0,le=1,Xt=["rest"],n.say?.("おっとっと",ht,et),!0)},ne=()=>{qt||(qt=2.2),R("heart",M(0,2.7,.2),[0,.3,.05])};function Ce(){et="do",It=0,le=1,Y[ht].on?.(),n.say?.(Y[ht].say(),ht,et)}let Oe=C=>{let st=n.eye,it=ht==="rest"||ht==="dance";if(!st)return C;let ct=hr(st.x-u.position.x,st.z-u.position.z),Ct=Mi(st.x-u.position.x,st.z-u.position.z);C={...C},it&&(C.turn=Cn(Vt.r,ct),C.live=0,C.side=0);let Ft=Rn(-.8,Fn(.8,Cn(u.rotation.y,ct))),ce=-Fn(.32,hr(st.y-u.position.y-.85,Ct)*.55);return Mt=0,C.head=[ce,Ft,n.pose==="tilt"?.3:0],(it||ht==="sofa")&&(n.pose==="wave"&&(C.armL=[.42,.12+ie(It*9)*.1,.12],C.armR=tt,C.head[2]=.1),n.pose==="cheer"&&(C.armL=C.armR=[.36,.29+ie(It*6)*.02,.04],C.chest=[-.05,0,0]),n.pose==="tilt"&&(C.armL=C.armR=tt,C.chest=[0,0,.05]),ht==="rest"&&n.pose==="look"&&(C.armL=C.armR=tt)),C};function pe(C){It+=C,Mt=0;let st=et==="hop"||et==="down",it={},ct=1-Ca(-C*11),Ct=ft(u.position.x,u.position.z),Ft=0,ce=!1;if(et!=="hop"&&!(et==="do"&&Vt.seat)&&!st&&I.copy(u.position),et==="walk"){bt+=C,ce=!0;let se=.92*C;for(;se>0&&Lt.length;){let[nt,rt]=Lt[0],K=nt-u.position.x,St=rt-u.position.z,Pt=Mi(K,St);if(Pt>1e-4&&(Ht=hr(K,St)),Pt<=se)u.position.x=nt,u.position.z=rt,se-=Pt,Lt.shift();else{let Wt=Rn(.35,vi(Cn(u.rotation.y,Ht)));u.position.x+=K/Pt*se*Wt,u.position.z+=St/Pt*se*Wt,se=0}}u.rotation.y+=Cn(u.rotation.y,Ht)*(1-Ca(-C*9));let b=bt*11.5,k=ie(b);Ft=ps(vi(b))*.028,it={legL:[k*.55,0,0],legR:[-k*.55,0,0],armL:[.32,-.28,-k*.2],armR:[.32,-.28,k*.2],hip:[0,0,k*.045],head:[.02,0,-k*.05],chest:[.04,0,0]},Lt.length||(Vt.seat?(Dt={a:u.position.clone(),b:Vt.seat,r0:u.rotation.y,r1:Vt.r},et="hop",It=0):Ce())}else if(et==="hop"||et==="down"){ce=!0;let se=Fn(1,It/.62),b=Bn(se);u.position.lerpVectors(Dt.a,Dt.b,b),Ct=u.position.y,Ft=ie(Le*se)*.26,u.rotation.y=Dt.r0+Cn(Dt.r0,Dt.r1)*b;let k=et==="hop"?Bn((se-.35)/.6):1-Bn(se/.6);if(it={legL:[-1.42*k,.1,0],legR:[-1.42*k,-.1,0],armL:[.42,.02,.12],armR:[.42,.02,.12]},se>=1)if(et==="hop"){if(Ce(),Xt){let nt=Xt;Xt=null,Ot(...nt)}}else{let nt=Xt??["rest"];Xt=null,xt(...nt)}}else{let se=Y[ht];it=se.pose.call(se,It,C)??{},n.pose&&(it=Oe(it)),Vt.seat&&(Ct=Vt.seat.y),Ft=it.lift??0,u.rotation.y+=Cn(u.rotation.y,Vt.r+(it.turn??0))*(1-Ca(-C*(it.live?30:10)));let b=it.side??0;u.position.x=(Vt.seat??Vt.near).x+vi(Vt.r)*b,u.position.z=(Vt.seat??Vt.near).z-ie(Vt.r)*b,n.auto&&It>se.dur&&!Xt&&Ot(ye())}qt>0&&(qt=Rn(0,qt-C),et==="do"&&!["cup","book","can"].some(se=>m[se].visible)&&(it={...it,armL:[.42,.1+ie(It*11)*.11,.12]},Vt.seat||(Ft+=ps(ie(qt*7))*.1*Fn(1,qt)))),u.position.y=Re(u.position.y-ee,Ct,st?1:ct),ee=Ft,u.position.y+=Ft,$(it,ct),gt+=C;let Fe=ie(gt*1.9);f.chest.scale.set(1+Fe*.008,1+Fe*.01,1+Fe*.014),f.head.scale.set(1/(1+Fe*.008),1/(1+Fe*.01),1/(1+Fe*.014)),i.sprout.rotation.set(ie(gt*1.3)*.05-Ft*.6,0,ie(gt*1.7+.6)*.08+(et==="walk"?ie(bt*11.5)*.14:0)),te-=C,te<-.16&&(te=2+Math.random()*3.2);let Ve=Mt?.1:te<0?Rn(.09,ps(te+.08)/.08):1;i.eyes.forEach(se=>{se.scale.y+=(.098*Ve-se.scale.y)*(Mt?ct:1)});let Pn=Vt.seat&&et==="do"?Vt.seat.y+.25*o:ft(u.position.x,u.position.z);e.position.set(u.position.x,Pn+.007,u.position.z),e.rotation.z=u.rotation.y,e.scale.setScalar(o*1.25*(1-Fn(.5,Ft*1.6))),e.visible=!(et==="hop"||et==="down"),N(C);let fe=le;return le=0,{moved:ce||Ft>.01||!!it.turn||!!it.side,bake:fe&&(et==="do"?"with":"without")}}let $e={morn:{sun:6,tea:4,flowers:4,desk:1,nook:1,shelf:2,dance:2},day:{sun:1,sofa:2,tea:3,desk:3,nook:2,flowers:3,trophy:2,stars:2,shelf:2,dance:2},eve:{sun:2,sofa:3,tea:3,desk:2,nook:3,flowers:1,trophy:1,stars:2,shelf:2,dance:2},night:{sun:2,sofa:6,tea:2,desk:3,nook:3,stars:2,shelf:1}},ye=()=>{let C={...$e[n.morn?"morn":n.night===1?"night":n.night?"eve":"day"]};delete C[ht];for(let it in C)Rt(it)||delete C[it];let st=Math.random()*Object.values(C).reduce((it,ct)=>it+ct,0);for(let it in C)if((st-=C[it])<0)return it;return"rest"};return{lost:()=>Object.keys(at).filter(C=>s.has(at[C])&&!Rt(C)),dodge:Ut,find:Rt,NEED:at,step:pe,go:Ot,poke:ne,pick:ye,survey:$t,path:Q,room:T,solid:Gt,log:Z,A:Y,OWN:{sofa:"sofa",lamp:"sofa",table:"tea",snack:"tea",stool:"tea",stool2:"tea",desk:"desk",chair:"desk",nook:"nook",yarn:"nook",flowers:"flowers",trophy:"trophy",chest:"trophy",mobile:"stars",plant:"stars",window:"sun",shelf:"shelf",frame:"shelf",rug:"dance"},bx:pt,snap:B,bake(){le=1},wink(){Mt||(te=Rn(te,1),i.eyes.forEach(C=>{C.scale.y=.098}))},get act(){return ht},get phase(){return et},get t(){return It},get spot(){return Vt},say:()=>et==="do"?Y[ht].say():null}}var{abs:Ra,hypot:Sx,PI:Pa,round:yh,max:wx,min:Tv}=Math,Ex=-500,Ax=Pa/4;function Kf(i,t,e){let n=i.it,s=Object.keys(n).filter(H=>!Ta[H]),r=Object.fromEntries(s.map(H=>[H,[...t.place[H]]])),o=$f(n,t),a=structuredClone(r),l=structuredClone(r),c=new Set,h=[],f=[],u=()=>JSON.stringify({p:a,last:l,out:[...c]}),d=()=>Object.fromEntries(s.filter(H=>!c.has(H)).map(H=>[H,a[H]])),m=(H,X)=>Ge[H]||H==="rug"||c.has("rug")?X[1]:o.over("rug",a.rug,X[0],X[2])||H==="nook"&&o.cross(o.spin(o.flat.nook,X),o.spin(o.flat.rug,a.rug))?.027:0,_=(H,X,gt=0)=>{let $=n[H];if($.position.set(X[0],X[1]+gt,X[2]),$.rotation.y=X[3],H==="table"){let Et=n.snack;Et.position.set(X[0],X[1]+gt+.61,X[2]),Et.rotation.y=X[3]+.5}},g=()=>{for(let H of s)c.has(H)?_(H,[0,Ex,0,0]):(Ge[H]||(a[H][1]=m(H,a[H])),_(H,a[H]))},p=H=>{let X=JSON.parse(H),gt=$=>Array.isArray($)&&$.length===4&&$.every(Et=>Number.isFinite(Et)&&Ra(Et)<20);for(let $ of s)a[$]=o.keep($,gt(X.p?.[$])?X.p[$]:r[$]),l[$]=gt(X.last?.[$])?X.last[$]:[...a[$]];c=new Set((X.out??[]).filter($=>s.includes($))),g()},w=!0,x=()=>{w=e.save(JSON.parse(u()))!==!1};try{let H=e.load();H&&p(JSON.stringify(H))}catch{a=structuredClone(r),c=new Set}g();let y=H=>H===u()?!1:(h.push(H),h.length>60&&h.shift(),f=[],x(),!0),L=(H,X)=>H.length?(X.push(u()),p(H.pop()),x(),!0):!1,E=H=>{if(H!=="desk"||c.has("chair"))return null;let X=n.desk.position,gt=n.chair.position,$=a.desk[3],Et=gt.x-X.x,yt=gt.z-X.z,A=Et*Math.cos($)-yt*Math.sin($),v=Et*Math.sin($)+yt*Math.cos($);return Ra(A)<.45&&v>.4&&v<.95?{u:A,v,r:a.chair[3]-$}:null},R=(H,X)=>[H[0]+X.u*Math.cos(H[3])+X.v*Math.sin(H[3]),0,H[2]-X.u*Math.sin(H[3])+X.v*Math.cos(H[3]),H[3]+X.r],N=(H,X)=>gt=>{let $=d();if(o.hit(H,gt,$,X?{chair:1}:{}))return!1;if(!X)return!0;let Et=R(gt,X);return o.inside("chair",Et)&&!o.hit("chair",Et,{...$,desk:gt})},S=(H,X,gt)=>{let $=o.near(H,X,N(H,gt));return $?(a[H]=$,gt&&(a.chair=R($,gt)),!0):!1},M=document.createElement("canvas");M.width=M.height=128;let I=M.getContext("2d");I.fillStyle="rgba(255,255,255,.42)",I.beginPath(),I.roundRect(5,5,118,118,18),I.fill(),I.strokeStyle="#fff",I.lineWidth=6,I.stroke();let G=new Bt(new Ke(1,1),new Ne({map:new gn(M),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}));G.visible=!1,G.renderOrder=4,i.g.add(G);let z=(H,X,gt)=>{if(G.visible=!!H,!H)return;let $=o.box[H],Et=$.max.x-$.min.x+.14,yt=Ge[H]?$.max.y-$.min.y+.14:$.max.z-$.min.z+.14,A=($.min.x+$.max.x)/2,v=($.min.z+$.max.z)/2,Y=($.min.y+$.max.y)/2;G.scale.set(Et,yt,1),G.material.color.set(gt?7319109:14701373);let at=Math.cos(X[3]),ht=Math.sin(X[3]);Ge[H]?(G.rotation.set(0,X[3],0),G.position.set(X[0]+A*at+.012*ht,X[1]+Y,X[2]-A*ht+.012*at)):(G.rotation.set(-Pa/2,0,X[3]),G.position.set(X[0]+A*at+v*ht,cr[H]?.04:.034,X[2]-A*ht+v*at))},V=new nr,O=new ue,W=new jn,pt=new on,j=new U,mt=(H,X,gt)=>(V.setFromCamera(new vt(H,X),gt),V),Tt=(H,X,gt)=>{mt(H,X,gt);let $=s.filter(Y=>!c.has(Y)),Et=Y=>{let at=1e9,ht=null,et=null;for(let It of Y){let bt=V.intersectObjects(It==="table"?[n.table,n.snack]:[n[It]],!0).find(Lt=>!Lt.object.material.transparent);bt&&bt.distance<at&&(at=bt.distance,ht=It,et=bt.point.clone())}return ht&&{k:ht,at:et,d:at}},yt=Et($.filter(Y=>Y!=="rug"));if(yt&&!Aa[yt.k])return yt;let A=yt,v=yt?.d??1e9;if(!yt||Aa[yt.k]){for(let Y of $)if(!Aa[Y]&&(O.copy(n[Y].matrixWorld).invert(),W.copy(V.ray).applyMatrix4(O),W.intersectBox(pt.copy(o.box[Y]).expandByScalar(.05),j))){let at=j.applyMatrix4(n[Y].matrixWorld).distanceTo(V.ray.origin);at<v&&(v=at,A={k:Y,at:j.clone(),d:at})}}return A??Et(["rug"].filter(Y=>!c.has(Y)))},At=null,Gt=new dn,$t=new U,T=t.W,F=t.D;return{pl:o,K:s,NAME:ds,get P(){return a},has:H=>!c.has(Ta[H]??H),get out(){return s.filter(H=>c.has(H))},get saved(){return w},get drag(){return At},pick:Tt,grab:H=>{let X=a[H.k];if(At={k:H.k,b:u(),m:E(H.k),o:[...X],p:[...X],y:H.at.y,dx:X[0]-H.at.x,dy:X[1]-H.at.y,dz:X[2]-H.at.z,left:Ra(X[3])>.1,good:!0},Ge[H.k]){let gt=At.left?H.at.x+T/2:H.at.z+F/2;At.dep=wx(0,gt)}},move:(H,X,gt)=>{let $=At;if(!$)return;mt(H,X,gt);let Et=[...$.p];if(Ge[$.k]){let yt=V.ray.intersectPlane(Gt.set(j.set(0,0,1),F/2-$.dep),$t)?$t.clone():null,A=V.ray.intersectPlane(Gt.set(j.set(1,0,0),T/2-$.dep),$t)?$t.clone():null,v=A&&(!yt||yt.x<-T/2+($.left?.25:0));if(!v&&!yt)return;let Y=v===$.left?v?$.dz:$.dx:0;Et=v?[-T/2,A.y+$.dy,A.z+Y,Pa/2]:[yt.x+Y,yt.y+$.dy,-F/2,0],v!==$.left&&($.left=v,$.dx=$.dz=0);for(let at of[0,1,2])Et[at]=yh(Et[at]*20)/20}else{if(!V.ray.intersectPlane(Gt.set(j.set(0,1,0),-$.y),$t))return;Et=[yh(($t.x+$.dx)*20)/20,0,yh(($t.z+$.dz)*20)/20,Et[3]]}$.p=o.keep($.k,Et),$.good=N($.k,$.m)($.p),Ge[$.k]||($.p[1]=m($.k,$.p)),_($.k,$.p,Ge[$.k]?0:.07),$.m&&_("chair",R($.p,$.m),.07),z($.k,$.p,$.good)},drop:H=>{let X=At;if(At=null,!X)return null;let gt=!H&&S(X.k,X.p,X.m);return g(),z(X.k,a[X.k],!0),{k:X.k,moved:gt&&y(X.b),slid:gt&&Sx(a[X.k][0]-X.p[0],a[X.k][2]-X.p[2],Ge[X.k]?a[X.k][1]-X.p[1]:0)>.02,full:!H&&!gt}},spin:(H,X=1)=>{if(Ge[H])return null;let gt=u(),$=E(H),Et=a[H][3];for(let yt=1;yt<8;yt++){let A=[...a[H]];A[3]=(Et+X*yt*Ax)%(2*Pa);let v=o.near(H,A,N(H,$),yt<2?.8:.3);if(v)return a[H]=v,$&&(a.chair=R(v,$)),g(),y(gt),z(H,a[H],!0),!0}return!1},nudge:(H,X,gt)=>{let $=u(),Et=E(H),yt=[...a[H]],A=.1;Ge[H]?(yt[1]+=gt*A,Ra(yt[3])>.1?yt[2]-=X*A:yt[0]+=X*A):(yt[0]+=X*A,yt[2]-=gt*A);let v=o.keep(H,yt);return N(H,Et)(v)?(a[H]=v,Et&&(a.chair=R(v,Et)),g(),z(H,a[H],!0),y($)):!1},stow:H=>{let X=u();l[H]=[...a[H]],c.add(H),g(),z(null),y(X)},fetch:H=>{let X=u();c.delete(H);for(let gt of[l[H],r[H],Ge[H]?r[H]:[0,0,.9,r[H][3]]]){let $=o.near(H,gt,N(H),gt===l[H]?.6:4);if($)return a[H]=$,g(),y(X),!0}return c.add(H),!1},reset:()=>{let H=u();return a=structuredClone(r),l=structuredClone(r),c=new Set,g(),y(H)},show:z,check:()=>{let H=d(),X=[];for(let gt in H){o.inside(gt,H[gt])||X.push(gt+" はみ出し");let $=o.hit(gt,H[gt],H);$&&gt<$&&X.push(gt+"×"+$)}return X},apply:g,load:p,copy:u,undo:()=>L(h,f),redo:()=>L(f,h),get canUndo(){return h.length>0},get canRedo(){return f.length>0},first:r}}var Tx=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),jf=i=>{let t=Tx(i);return`<header><button id="r3-home">ホームへ</button><h1>${t}のお部屋</h1><p id="r3-say" role="status"></p></header>
<div class="st"><canvas aria-label="3Dのお部屋と、${t}。指やマウスで回せます"></canvas><button id="r3-look">眺める</button><button id="r3-photo">写真</button><button id="r3-edit">もようがえ</button><button id="r3-back">もどる</button><p id="r3-hint" hidden>画面を押すと「もどる」が出ます</p><p id="r3-cap" aria-hidden="true" hidden><b></b><span></span></p><i id="r3-flash"></i><p id="r3-msg">${t}を呼んでいます…</p></div>
<footer><p class="tip" id="r3-tip" role="status" data-t="家具・床・${t}を押してみてね。指で回せます。">家具・床・${t}を押してみてね。指で回せます。</p><div class="g tools" role="group" aria-label="もようがえ"><button id="r3-undo">もどす</button><button id="r3-redo">やりなおす</button><button id="r3-reset">はじめの配置</button><button id="r3-done">できた</button></div><div class="g" id="r3-bag" role="group" aria-label="しまった家具"></div><div id="r3-pop" role="group" aria-label="えらんだ家具" hidden><b id="r3-name"></b><button id="r3-turn">回す</button><button id="r3-stow">しまう</button><button id="r3-shut" aria-label="閉じる">✕</button></div><div class="g acts" role="group" aria-label="${t}にお願いする"><button data-act="sofa" aria-pressed="false">ソファ</button><button data-act="tea" aria-pressed="false">お茶</button><button data-act="desk" aria-pressed="false">配信</button><button data-act="nook" aria-pressed="false">絵本</button><button data-act="shelf" aria-pressed="false">本棚</button><button data-act="flowers" aria-pressed="false">お花</button><button data-act="trophy" aria-pressed="false">トロフィー</button><button data-act="stars" aria-pressed="false">お星さま</button><button data-act="dance" aria-pressed="false">ダンス</button><button id="r3-auto" aria-pressed="true">おまかせ</button></div><div class="g w"><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕方</button><button data-k="time" data-v="night">夜</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div id="r3-ph" role="group" aria-label="写真"><div class="g top"><button id="r3-px">おわる</button><p class="tip" id="r3-pt" role="status"></p></div>
<div class="g"><div class="g" role="group" aria-label="写真の形"><button data-p="shape" data-v="sq">しかく</button><button data-p="shape" data-v="tate">たて</button><button data-p="shape" data-v="yoko">よこ</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div class="g" role="group" aria-label="${t}のポーズ"><button data-p="pose" data-v="">そのまま</button><button data-p="pose" data-v="look" aria-label="こっちを見る">こっち</button><button data-p="pose" data-v="wave">手をふる</button><button data-p="pose" data-v="cheer">ばんざい</button><button data-p="pose" data-v="tilt" aria-label="首をかしげる">こてん</button></div>
<div class="g" role="group" aria-label="背景の色"><button class="c" data-p="bg" data-v="room" aria-label="背景：お部屋の色"></button><button class="c" data-p="bg" data-v="white" aria-label="背景：白"></button><button class="c" data-p="bg" data-v="pink" aria-label="背景：ピンク"></button><button class="c" data-p="bg" data-v="blue" aria-label="背景：水色"></button><button class="c" data-p="bg" data-v="green" aria-label="背景：みどり"></button><button class="c" data-p="bg" data-v="none" aria-label="背景：なし（透明）"></button><button id="r3-name1" aria-pressed="false" aria-label="名前と日付を入れる">文字</button></div>
<div class="g shot"><button id="r3-shot">撮る</button><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕</button><button data-k="time" data-v="night">夜</button></div></div></div></footer>`};var Qf=[[-.6,.14],[.05,.14],[-.6,.79],[.05,.79]].map(([i,t])=>[i,t,i+.55,t+.57]);function td(i){let t=i.it.window,e=new Zt,n=new U(.3,-.46,1).normalize(),s=new U(0,.75,.06),r=9;e.visible=!1,t.add(e);let o=new aa(16766876,0,0,.13,0,0);o.position.copy(s).addScaledVector(n,-r),o.target.position.copy(s),e.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.near=4,o.shadow.camera.far=22,o.shadow.radius=3,o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.autoUpdate=!1;let a=document.createElement("canvas");a.width=a.height=192;let l=a.getContext("2d"),c=new Je(o.angle*2*180/Math.PI,1,1,30);l.fillStyle="#000",l.fillRect(0,0,192,192),c.position.copy(o.position),c.lookAt(s),c.updateMatrixWorld(),c.updateProjectionMatrix();let h=new U;for(let[I,G,z,V]of Qf)for(let[O,W]of[[.03,.35],[0,.6],[-.03,1]]){l.fillStyle=`rgba(255,255,255,${W})`,l.beginPath();for(let[pt,j]of[[I-O,G-O],[z+O,G-O],[z+O,V+O],[I-O,V+O]])h.set(pt,j,.06).project(c),l.lineTo((h.x*.5+.5)*192,(.5-h.y*.5)*192);l.fill()}let f=new gn(a);f.colorSpace=Xe,o.map=f;let u=[],d=[],m=14;for(let[I,G,z,V]of Qf)for(let O=0;O<m;O++){let W=I+(z-I)*(O+.5)/m,pt=[[W,G],[W,V]].map(([At,Gt])=>new U(At,Gt,.1)),j=pt.map(At=>At.clone().addScaledVector(n,2.3)),mt=[pt[0],pt[1],j[1],pt[0],j[1],j[0]],Tt=[1,1,0,1,0,0];mt.forEach((At,Gt)=>{u.push(At.x,At.y,At.z);let $t=Tt[Gt]*.0062;d.push($t,$t*.84,$t*.58)})}let _=new Se;_.setAttribute("position",new de(u,3)),_.setAttribute("color",new de(d,3));let g=new Bt(_,new Ne({vertexColors:!0,transparent:!0,blending:ji,depthWrite:!1,side:Ie,toneMapped:!1}));g.renderOrder=6,g.raycast=()=>{},e.add(g);let p=34,w=Array.from({length:p},(I,G)=>{let z=V=>{let O=Math.sin(G*127.1+V*311.7)*43758.5;return O-Math.floor(O)};return[z(1),z(2),z(3),z(4)]}),x=new Se,y=new Float32Array(p*3);x.setAttribute("position",new de(y,3));let L=document.createElement("canvas");L.width=L.height=32;let E=L.getContext("2d"),R=E.createRadialGradient(16,16,0,16,16,16);R.addColorStop(0,"rgba(255,246,214,1)"),R.addColorStop(1,"rgba(255,236,190,0)"),E.fillStyle=R,E.fillRect(0,0,32,32);let N=new Jo(x,new Fr({map:new gn(L),size:.045,transparent:!0,depthWrite:!1,opacity:.75,blending:ji,toneMapped:!1}));N.frustumCulled=!1,N.renderOrder=7,N.raycast=()=>{},e.add(N);let S=I=>{let G=x.attributes.position;w.forEach(([z,V,O,W],pt)=>{let j=.15+2.1*((O+I*.012*(.6+W))%1),mt=-.55+z*1.1+Math.sin(I*.35+W*9)*.06,Tt=.2+V*1.1+Math.sin(I*.28+z*9)*.07;G.setXYZ(pt,mt+n.x*j,Tt+n.y*j,.1+n.z*j)}),G.needsUpdate=!0};S(0);let M=[];for(let I of[t,...Object.values(i.sh)])I.traverse(G=>{G.isMesh&&G.castShadow&&M.push(G)});return{light:o,on(I){e.visible=I,o.intensity=I?7.5:0;for(let G of M)G.castShadow=!I;o.shadow.needsUpdate=!0},drift(I){e.visible&&S(I)}}}var ur={sq:[1600,1600],tate:[1440,1800],yoko:[1920,1080]},Cx={morn:["#eaf1f8","#f6d9b8"],day:["#fbf1e0","#efd2a4"],eve:["#f6d3b4","#e3a477"],night:["#23273a","#171a28"]},ed={white:"#ffffff",pink:"#fbdfe3",blue:"#d8ebf4",green:"#dfecd0"},xh=(i,t)=>[i==="none"?null:i==="room"?Cx[t]:[ed[i],ed[i]],i==="room"&&t==="night"?["#fff3df","#171a28"]:["#4a2f1b","#fffaf1"]];function nd(i,t,e,n,s,r){i.r.setPixelRatio(1),i.r.setSize(t,e,!1),i.c.aspect=t/e,i.c.updateProjectionMatrix(),i.r.render(i.s,i.c);let o=document.createElement("canvas"),a=o.getContext("2d");if(o.width=t,o.height=e,n){let l=a.createLinearGradient(0,0,0,e);l.addColorStop(.5,n[0]),l.addColorStop(1,n[1]),a.fillStyle=l,a.fillRect(0,0,t,e)}if(a.drawImage(i.r.domElement,0,0,t,e),r){let l=Math.min(t,e),c=l*.045,h=l*.045,f=e-l*.04,u=getComputedStyle(i.r.domElement).fontFamily;a.fillStyle=s[0],a.shadowColor=s[1],a.textBaseline="alphabetic",a.lineJoin="round";for(let[d,m,_]of[[r[0],c,f-c*1.12],[r[1],c*.72,f-c*.2]]){a.font=`700 ${m}px ${u}`;for(let g of[c*.35,c*.12,0])a.shadowBlur=g,a.fillText(d,h,_,t-h*2)}}return o}function Rx(i,t){let e=t.name||"めめ";i.innerHTML=jf(e);let n=P=>i.querySelector(P.replace("#","#r3-")),s=P=>[...i.querySelectorAll(P)],r=n("canvas"),o=n("#say"),a=i,l=new AbortController,c=(P,dt,wt)=>window.addEventListener(P,dt,{signal:l.signal,capture:!!wt}),h=!1,f=matchMedia("(prefers-reduced-motion: reduce)").matches,u=ii.home,d;try{d=yf(r)}catch(P){return console.warn(P),n("#msg").textContent="この端末では、3Dを表示できませんでした。",n("#home").onclick=()=>t.close(),{ok:!1,mini(){},close(){i.replaceChildren()}}}let m=Ef({line:1}),_=qf(!0,["home"],t.deco,()=>mt?.()),g=Yf(),p=new ga(d.c,r),w={time:(P=>P<5||P>=19?"night":P<10?"morn":P<16?"day":"eve")(new Date().getHours()),cam:"all"};m.line.forEach(P=>{P.visible=!1}),d.s.add(m.g,_.g,g),Object.assign(p,{enablePan:!1,enableDamping:!0,minDistance:4,maxDistance:60,minPolarAngle:.5,maxPolarAngle:1.52,minAzimuthAngle:-.05,maxAzimuthAngle:Math.PI/2+.05,rotateSpeed:.7});let x={size:u,night:0,auto:!f,say(P,dt,wt){o.textContent=e+"："+P,s("[data-act]").forEach(Nt=>Nt.setAttribute("aria-pressed",Nt.dataset.act===dt)),wt==="do"&&w.cam==="near"&&!z&&!bt&&(G=J($t(dt)))}},y=!!t.mini,L=!1,E=0,R=0,N=0,S=0,M=0,I=0,G=null,z=!1,V=0,O=Kf(_,u,t),W=Jf(m,_,g,x,O),pt=_.it.lamp.userData.light,j=td(_),mt=()=>{S=performance.now()+3e3},Tt=(P,dt,wt)=>P+(dt-P)*wt;d.r.shadowMap.autoUpdate=!1,d.k.shadow.autoUpdate=pt.shadow.autoUpdate=!1;let At=(P,dt)=>{P&&(d.k.shadow.needsUpdate=!0),dt&&(pt.shadow.needsUpdate=j.light.shadow.needsUpdate=!0),d.r.shadowMap.needsUpdate=!0},Gt={sofa:.12,tea:0,desk:-Math.PI/2,nook:.65,flowers:0,trophy:Math.PI,stars:Math.PI-.55,shelf:Math.PI*1.5,sun:Math.PI},$t=P=>{let dt=W.A[P].az;if(!(P in Gt)||!W.spot)return dt;let wt=(W.spot.r-Gt[P])%(2*Math.PI);return wt>Math.PI&&(wt-=2*Math.PI),wt<-Math.PI&&(wt+=2*Math.PI),Math.max(.05,Math.min(1.52,dt+(P==="tea"?0:wt)))},T=new U,F=!1,q=0,B=()=>F&&w.cam==="near"&&!G&&(z||performance.now()<q),J=P=>{let dt=d.c.aspect,wt=.2126,Nt=(u.W+u.D)/9.6;return w.cam==="all"?{t:[0,1.05,0],az:Math.PI/4,el:.47,d:F?Math.max(4.15*Nt/(wt*dt),3.75/wt):Math.max(3.75*Nt/(wt*dt),(3+(Nt-1)*3.6)/wt)}:{follow:!0,t:Q(),az:P??p.getAzimuthalAngle(),el:.27,d:Math.max(1.55/(wt*dt),1.6/wt)}},Q=()=>[m.g.position.x+T.x,.72+Math.min(.45,Math.max(0,m.g.position.y))*.8+T.y,m.g.position.z+T.z],ot=P=>{p.target.set(...P.t),d.c.position.set(P.t[0]+Math.sin(P.az)*Math.cos(P.el)*P.d,P.t[1]+Math.sin(P.el)*P.d,P.t[2]+Math.cos(P.az)*Math.cos(P.el)*P.d)},ft=()=>({t:p.target.toArray(),az:p.getAzimuthalAngle(),el:Math.PI/2-p.getPolarAngle(),d:d.c.position.distanceTo(p.target)}),tt=()=>{let P=x.morn=w.time==="morn";x.night={morn:0,day:0,eve:.4,night:1}[w.time],j.on(P),d.mood(!0,P?-1:x.night,!0),d.k.shadow.autoUpdate=!1,_.night(P?-1:x.night),a.classList.remove("morn","eve","night"),w.time!=="day"&&a.classList.add(w.time),W.bake(),At(!0,!0),mt(),F&&St()},ut=()=>s("[data-k]").forEach(P=>P.setAttribute("aria-pressed",w[P.dataset.k]===P.dataset.v)),D=()=>{let P=r.clientWidth,dt=r.clientHeight;return!P||!dt?!1:((P!==R||dt!==N)&&(R=P,N=dt,d.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),d.r.setSize(P,dt,!1),d.c.aspect=P/dt,d.c.updateProjectionMatrix(),(!I||!L)&&(ot(bt?te(0):J()),G=null),F&&St(),mt()),!0)},H=0;function X(P){if(h||(requestAnimationFrame(X),document.hidden||d.r.getContext().isContextLost()||I&&t.quiet?.())||P-M<(G||P<S?14:31))return;let dt=Math.min(.06,(P-M)/1e3);if(M=P,!D())return;F&&(x.eye=d.c.position,B()&&(T.set(0,0,0),T.fromArray(Q()).negate().add(p.target)));let wt=W.step(f&&W.phase==="do"?0:dt);if(f||(_.sway(H+=dt),j.drift(H)),O.drag&&xt&&(xt=!1,O.drag.k!=="rug"&&!Ge[O.drag.k]&&(P-E>110?(E=P,W.survey(),W.dodge()):xt=!0),At(!0,(x.night&&O.drag.k==="lamp"||x.morn&&O.drag.k==="window")&&I%5===0)),(wt.moved||++V>4)&&(At(!0,!1),V=0),wt.bake&&(x.night||x.morn)){let Nt=wt.bake==="with";m.body.castShadow=Nt,At(!0,!0),gt=!0}if(bt&&ee(dt,P),G){let Nt=f?1:1-Math.exp(-dt*5),me=ft();G.follow&&(G.t=Q());let jt={t:me.t.map((zt,De)=>Tt(zt,G.t[De],Nt)),az:Tt(me.az,G.az,Nt),el:Tt(me.el,G.el,Nt),d:Tt(me.d,G.d,Nt)};ot(jt),Math.abs(me.d-G.d)<.02&&Math.abs(me.az-G.az)<.004&&(G=null),S=P+300}else if(w.cam==="near"&&!bt&&!B()){let Nt=1-Math.exp(-dt*5),me=Q(),jt=me.map((De,ge)=>(De-p.target.getComponent(ge))*Nt),zt=new U(...jt);p.target.add(zt),d.c.position.add(zt)}F&&p.target.clamp(se,b),p.update(),d.r.render(d.s,d.c),gt&&(m.body.castShadow=!0,At(!0,!1),gt=!1),I++||(n("#msg").hidden=!0,i.dataset.ready="1")}let gt=!1,$=new nr,Et=new vt,yt=new U,A=new dn(new U(0,1,0),0),v=new on;function Y(P,dt){if(bt)return le();let wt=r.getBoundingClientRect();Et.set((P-wt.left)/wt.width*2-1,1-(dt-wt.top)/wt.height*2),$.setFromCamera(Et,d.c);let Nt=m.g.position,me=ge=>$.ray.intersectBox(ge,yt)?yt.distanceTo(d.c.position):1e9;v.min.set(Nt.x-.36,Nt.y,Nt.z-.36),v.max.set(Nt.x+.36,Nt.y+1.3,Nt.z+.36);let jt=me(v),zt="meme",De=O.pick(Et.x,Et.y,d.c);if(De&&De.k!=="rug"&&De.d<jt&&(jt=De.d,zt=De.k),zt==="meme"&&jt<1e9)return t.poke?.(),W.poke();if(F&&zt!=="sofa"&&k.pose&&k.pose!=="look"&&Wt("look"),zt!=="meme"){let ge=W.OWN[zt];if(O.has(W.NEED[ge]??zt))return W.go(ge);let an=O.P[zt];return W.go("rest",new U(an[0]+Math.sin(an[3])*.9,0,an[2]+Math.cos(an[3])*.9))}!$.ray.intersectPlane(A,yt)||Math.abs(yt.x)>u.W/2||Math.abs(yt.z)>u.D/2||W.go("rest",yt.clone().setY(0))}let at=null;r.addEventListener("pointerdown",P=>{at=at||Rt?{no:1}:{x:P.clientX,y:P.clientY,t:P.timeStamp,id:P.pointerId}}),c("pointerup",P=>{let dt=at;at=null,dt&&!dt.no&&P.pointerId===dt.id&&Math.hypot(P.clientX-dt.x,P.clientY-dt.y)<9&&P.timeStamp-dt.t<450&&Y(P.clientX,P.clientY)}),c("pointercancel",()=>{at=null}),p.addEventListener("start",()=>{L=!0,Lt=performance.now()+9e3,G=null,z=!0,mt()}),p.addEventListener("end",()=>{z=!1,q=performance.now()+700,Lt=performance.now()+9e3,mt()}),s("[data-k]").forEach(P=>{P.onclick=()=>{let dt=P.dataset.k;w[dt]=P.dataset.v,ut(),dt==="time"?tt():(T.set(0,0,0),L=!1,G=J(W.phase==="do"?$t(W.act):void 0))}}),s("[data-act]").forEach(P=>{P.onclick=()=>W.go(P.dataset.act)});let ht=n("#auto");ht.onclick=()=>{x.auto=!x.auto,ht.setAttribute("aria-pressed",x.auto)},ht.setAttribute("aria-pressed",x.auto);let et=P=>P.preventDefault();r.addEventListener("webglcontextlost",et),r.addEventListener("webglcontextrestored",()=>{d.env(),d.k.shadow.map?.dispose(),d.k.shadow.map=null;for(let P of[pt,j.light])P.shadow.map?.dispose(),P.shadow.map=null;W.bake(),At(!0,!0),R=0,mt()});let It=0,bt=!1,Lt=0,Vt=0,Mt=0,Dt=0,Xt=!0,qt=n("#back"),Ht=26,te=P=>{Mt+=P;let dt=Math.floor(Mt/Ht)%3,wt=Math.sin(Mt*.11),Nt=d.c.aspect,me=.2126,jt=(()=>{let De=(u.W+u.D)/9.6;return Math.max(3.75*De/(me*Nt),(3+(De-1)*3.6)/me)})(),zt=Q();if(dt===0){let De=W.phase==="do"?$t(W.act):Math.PI/4;return{t:zt,az:Math.max(.05,Math.min(1.5,De+wt*.16)),el:.22+Math.sin(Mt*.07)*.04,d:Math.max(1.7/(me*Nt),1.75/me)}}return dt===1?{t:[zt[0]*.55,1,zt[2]*.55],az:Math.PI/4+wt*.42,el:.34,d:jt*.56}:{t:[0,1.05,0],az:Math.PI/4+wt*.3,el:.47+Math.sin(Mt*.07)*.05,d:jt*1.04}},ee=(P,dt)=>{if(z||dt<Lt||f)return;let wt=te(P),Nt=ft(),me=1-Math.exp(-P*1.1);ot({t:Nt.t.map((jt,zt)=>Tt(jt,wt.t[zt],me)),az:Tt(Nt.az,wt.az,me),el:Tt(Nt.el,wt.el,me),d:Tt(Nt.d,wt.d,me)}),p.update()},le=()=>{qt.classList.add("on"),clearTimeout(Dt),Dt=setTimeout(()=>qt.classList.remove("on"),3500)},Z=P=>{bt=P,a.classList.toggle("gaze",P),G=null,L=!1,Lt=0,Mt=0,P?(Xt=x.auto,x.auto=!f,n("#hint").hidden=!1,It=setTimeout(()=>{n("#hint").hidden=!0},4e3),le(),qt.focus({preventScroll:!0})):(x.auto=Xt,w.cam="all",ut(),qt.classList.remove("on"),clearTimeout(Dt),G=J(),n("#look").focus({preventScroll:!0})),mt()};n("#look").onclick=()=>Z(!0),qt.onclick=()=>Z(!1),c("keydown",P=>{bt&&(P.key==="Escape"?(P.preventDefault(),Z(!1)):le())}),c("mousemove",P=>{bt&&Math.abs(P.movementX)+Math.abs(P.movementY)>3&&le()});let Rt=!1,lt=null,xt=!1,Ot=0,Ut=null,ne=n(".st"),Ce=n("#pop"),Oe=n("#bag"),pe=n("#tip"),$e=new Set,ye=null,Si="つかんで動かす。押すと、回す・しまう。",en=(P,dt)=>{pe.textContent=P,clearTimeout(Ot),dt||(Ot=setTimeout(()=>{pe.textContent=Rt?Si:pe.dataset.t},4200))},C={sofa:"ソファ",tea:"お茶のテーブル",desk:"配信デスク",nook:"絵本コーナー",flowers:"お花の木箱",trophy:"トロフィー棚",stars:"星のモビール",shelf:"本棚",sun:"窓"},st=()=>{n("#undo").disabled=!O.canUndo,n("#redo").disabled=!O.canRedo,n("#reset").disabled=!1,Oe.replaceChildren();let P=O.out,dt=document.createElement("span");dt.textContent=P.length?"しまった家具":"しまった家具はありません",Oe.append(dt);for(let wt of P){let Nt=document.createElement("button");Nt.textContent=ds[wt]+"を出す",Nt.dataset.fetch=wt,Nt.onclick=()=>{O.fetch(wt)?(it(),Ct(wt),en(ds[wt]+"を出しました")):en("置ける場所がありません。ほかの家具を動かしてみてください。")},Oe.append(Nt)}s("[data-act]").forEach(wt=>{let Nt=W.NEED[wt.dataset.act];wt.hidden=!!Nt&&!O.has(Nt)})},it=()=>{W.survey(),W.dodge(),W.bake(),At(!0,!0),mt(),st(),O.has("desk")&&x.night&&_.night(x.night),ut()},ct=()=>{let P=W.lost();return P.length?e+"が行けない所："+P.map(dt=>C[dt]).join("、"):""},Ct=P=>{lt=P,x.watch=P?_.it[P].position:null,Ce.hidden=!P,Oe.hidden=!!P,P?(n("#name").textContent=ds[P],n("#turn").hidden=!!Ge[P],O.show(P,O.P[P],!0)):O.show(null),mt()},Ft=P=>{if(Rt=P,a.classList.toggle("edit",P),ye=null,P)n("#msg").hidden=!0,x.hold=x.auto,x.auto=!1,W.go("rest"),w.cam="all",ut(),L=!1,G=J(),en(Si,!0),o.textContent=e+"：もようがえを見ています";else{let dt=Ut;Ct(null),x.auto=x.hold,pe.textContent=pe.dataset.t,clearTimeout(Ot),it();let wt=dt&&O.has(dt)&&W.OWN[dt];wt&&W.go(wt)||(o.textContent=e+"："+W.A.rest.say());let Nt=ct();Nt&&en(Nt)}Ut=null,st(),mt()},ce=P=>{let dt=r.getBoundingClientRect();return[(P.clientX-dt.left)/dt.width*2-1,1-(P.clientY-dt.top)/dt.height*2]};ne.addEventListener("pointerdown",P=>{if(!Rt||P.target!==r)return;if($e.add(P.pointerId),$e.size>1){O.drag||(ye=null);return}if(P.button)return;let dt=O.pick(...ce(P),d.c);ye=dt?{h:dt,x:P.clientX,y:P.clientY,id:P.pointerId}:{x:P.clientX,y:P.clientY,id:P.pointerId},dt&&(p.enableRotate=!1)},!0),c("pointermove",P=>{if(!ye||P.pointerId!==ye.id)return;let dt=Math.hypot(P.clientX-ye.x,P.clientY-ye.y);ye.h&&!O.drag&&dt>7&&(p.enabled=!1,G=null,O.grab(ye.h),lt=ye.h.k,x.watch=_.it[lt].position),O.drag?(O.move(...ce(P),d.c),xt=!0,mt(),r.style.cursor="grabbing"):dt>7&&(ye.far=!0)});let Fe=(P,dt)=>{if($e.delete(P.pointerId),!Rt){$e.size||(p.enabled=p.enableRotate=!0);return}if(O.drag&&ye&&P.pointerId===ye.id){let wt=O.drop(dt);Ut=wt.moved?wt.k:Ut,it(),Ct(wt.k);let Nt=ct();dt?en("もとの場所にもどしました"):wt.full?en("そこには置けないので、もとの場所にもどしました。"):Nt?en(Nt):wt.slid?en("ほかの家具と重ならない所に置きました。"):en(Si,!0),O.saved||en("この端末には保存できませんでした。"),ye=null}else ye&&P.pointerId===ye.id&&(!ye.far&&!dt&&Ct(ye.h?ye.h.k===lt?null:ye.h.k:null),ye=null);$e.size||(p.enabled=p.enableRotate=!0,r.style.cursor="")};c("pointerup",P=>Fe(P,!1)),c("pointercancel",P=>Fe(P,!0)),n("#edit").onclick=()=>Ft(!0),n("#done").onclick=()=>Ft(!1);let Ve=()=>{if(!(!lt||Ge[lt]))if(O.spin(lt)){Ut=lt,it();let P=ct();en(P||Si,!P)}else en("ここだと回せません。広い所へ動かしてください。")},Pn=()=>{if(!lt)return;let P=lt;O.stow(P),Ct(null),it(),en(ds[P]+"をしまいました")};n("#turn").onclick=Ve,n("#stow").onclick=Pn,n("#shut").onclick=()=>Ct(null);let fe=P=>{if(!P())return;let dt=lt;Ct(null),it(),dt&&O.has(dt)&&Ct(dt)};n("#undo").onclick=()=>fe(O.undo),n("#redo").onclick=()=>fe(O.redo),n("#reset").onclick=()=>{fe(O.reset),en("はじめの配置にしました。「もどす」で戻せます。")},c("keydown",P=>{if(!Rt)return;let dt=P.key;if((P.ctrlKey||P.metaKey)&&dt.toLowerCase()==="z")return P.preventDefault(),fe(P.shiftKey?O.redo:O.undo);if(dt==="Escape")return P.preventDefault(),lt?Ct(null):Ft(!1);if(!lt||P.target.closest?.("button"))return;let Nt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[dt];Nt?(P.preventDefault(),O.nudge(lt,...Nt)&&(Ut=lt,it())):dt==="r"?Ve():dt==="Delete"&&Pn()}),st();let se=new U(-4,0,-3.4),b=new U(4,3,3.4),k={shape:"sq",pose:"",bg:"room",name:!1},nt=!0,rt=!1,K=()=>{let P=new Date;return[e+"のお部屋",[P.getFullYear(),P.getMonth()+1,P.getDate()].join(".")]},St=()=>{let[P,dt]=xh(k.bg,w.time);r.style.background=P?`linear-gradient(${P[0]} 50%,${P[1]})`:"repeating-conic-gradient(#fff 0 25%,#dcd6cf 0 50%) 0 0/20px 20px";let wt=n("#cap"),Nt=Math.min(r.clientWidth,r.clientHeight),me=r.parentNode;if(wt.hidden=!k.name,k.name){let jt=K();wt.children[0].textContent=jt[0],wt.children[1].textContent=jt[1],wt.style.cssText=`left:${r.offsetLeft+Nt*.045}px;bottom:${me.clientHeight-r.offsetTop-r.clientHeight+Nt*.04}px;font-size:${Nt*.045}px;color:${dt[0]};text-shadow:0 0 .35em ${dt[1]},0 0 .12em ${dt[1]}`}},Pt=()=>{s("[data-p]").forEach(P=>P.setAttribute("aria-pressed",k[P.dataset.p]===P.dataset.v)),n("#name1").setAttribute("aria-pressed",k.name)},Wt=P=>{k.pose=x.pose=P,x.auto=nt&&!P,P&&P!=="look"&&W.act!=="rest"&&!(W.act==="sofa"&&W.phase==="do")&&W.go("rest"),Pt(),mt()},Yt=P=>{Rt||(F=P,T.set(0,0,0),a.classList.toggle("photo",P),p.enablePan=P,p.minDistance=P?2.6:4,L=!1,G=null,w.cam="all",P?(nt=x.auto,Object.assign(k,{pose:"",bg:"room",name:!1}),r.style.setProperty("--ra",ur[k.shape][0]/ur[k.shape][1]),n("#pt").textContent=matchMedia("(pointer:coarse)").matches?"指1本で回す、2本で大きさと位置":"ドラッグで回す、ホイールで大きさ、右ボタンで位置",Pt()):(x.pose="",x.auto=nt,x.eye=null,r.style.background="",n("#cap").hidden=!0),ut(),R=0,mt(),n(P?"#shot":"#photo").focus({preventScroll:!0}))};s("[data-p]").forEach(P=>{P.onclick=()=>{let dt=P.dataset.p,wt=P.dataset.v;if(dt==="pose")return Wt(wt);k[dt]=wt,dt==="shape"?r.style.setProperty("--ra",ur[wt][0]/ur[wt][1]):St(),Pt(),mt()}}),n("#name1").onclick=()=>{k.name=!k.name,Pt(),St()},n("#photo").onclick=()=>Yt(!0),n("#px").onclick=()=>Yt(!1),n("#shot").onclick=async()=>{if(!(rt||!I||d.r.getContext().isContextLost())){rt=!0;try{let[P,dt]=ur[k.shape];W.wink();let wt=nd(d,P,dt,...xh(k.bg,w.time),k.name?K():null);d.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),d.r.setSize(R,N,!1),d.c.aspect=R/N,d.c.updateProjectionMatrix(),d.r.render(d.s,d.c),f||(n("#flash").animate([{opacity:.9},{opacity:0}],300),await new Promise(Nt=>setTimeout(Nt,260))),h||await t.photo?.(wt)}catch(P){console.warn(P),n("#pt").textContent="うまく撮れませんでした。もう一度ためしてください。"}finally{rt=!1}}},c("keydown",P=>{if(!(P.key!=="Escape"||P.defaultPrevented||t.quiet?.())){if(F)return P.preventDefault(),Yt(!1);!y&&!Rt&&!bt&&t.close()}},!0),n("#home").onclick=()=>t.close(),o.textContent=e+"："+W.A.rest.say(),ut(),tt(),requestAnimationFrame(X);let Kt=()=>{h||(h=!0,l.abort(),clearTimeout(Ot),clearTimeout(Dt),clearTimeout(It),p.dispose(),r.removeEventListener("webglcontextlost",et),d.s.traverse(P=>{P.geometry?.dispose(),P.shadow?.dispose?.()}),d.s.environment?.dispose(),d.r.dispose(),d.r.forceContextLoss(),i.replaceChildren(),i.className="",delete i.dataset.ready)},re=P=>{y=P,Rt&&Ft(!1),bt&&Z(!1),F&&Yt(!1),a.classList.toggle("r3s",P),p.enableZoom=!P,w.cam="all",ut(),L=!1,R=0,mt()};return re(y),{ok:!0,mini:re,close:Kt,L:W,ar:O,cam:ft,at(P){let dt=W.bx[P].getCenter(new U).project(d.c),wt=r.getBoundingClientRect();return[wt.left+(dt.x+1)/2*wt.width,wt.top+(1-dt.y)/2*wt.height]},me(){let P=m.g.position.clone();P.y+=.7,P.project(d.c);let dt=r.getBoundingClientRect();return[dt.left+(P.x+1)/2*dt.width,dt.top+(1-P.y)/2*dt.height]},get edit(){return Rt},get gaze(){return bt},get photo(){return F}}}return ld(Px);})();
