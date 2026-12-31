var Room3D=(()=>{var Cc=Object.defineProperty;var Ep=Object.getOwnPropertyDescriptor;var Ap=Object.getOwnPropertyNames;var Tp=Object.prototype.hasOwnProperty;var Rp=(i,t)=>{for(var e in t)Cc(i,e,{get:t[e],enumerable:!0})},Cp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ap(t))!Tp.call(i,s)&&s!==e&&Cc(i,s,{get:()=>t[s],enumerable:!(n=Ep(t,s))||n.enumerable});return i};var Pp=i=>Cp(Cc({},"__esModule",{value:!0}),i);var uv={};Rp(uv,{open:()=>hv,theme:()=>up});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ip=0,wu=1,Lp=2;var ja=1,Dp=2,Fi=3,ps=0,$e=1,be=2,ds=0,mr=1,ki=2,Eu=3,Au=4,Up=5,Ps=100,Np=101,Op=102,Fp=103,Bp=104,zp=200,kp=201,Vp=202,Hp=203,fl=204,dl=205,Gp=206,Wp=207,Xp=208,qp=209,Yp=210,Zp=211,$p=212,Jp=213,jp=214,pl=0,ml=1,gl=2,vr=3,_l=4,yl=5,vl=6,xl=7,Xf=0,Kp=1,Qp=2,ri=0,t0=1,e0=2,n0=3,i0=4,s0=5,r0=6,Oh=7,Tu="attached",o0="detached",qf=300,xr=301,br=302,bl=303,Ml=304,Ka=306,Vi=1e3,Ls=1001,Sl=1002,Vn=1003,a0=1004;var Go=1005;var _i=1006,Pc=1007;var Ds=1008;var Hi=1009,Yf=1010,Zf=1011,uo=1012,Fh=1013,Us=1014,yi=1015,To=1016,Bh=1017,zh=1018,Mr=1020,$f=35902,Jf=1021,jf=1022,Zn=1023,Kf=1024,Qf=1025,gr=1026,Sr=1027,td=1028,kh=1029,ed=1030,Vh=1031;var Hh=1033,xa=33776,ba=33777,Ma=33778,Sa=33779,wl=35840,El=35841,Al=35842,Tl=35843,Rl=36196,Cl=37492,Pl=37496,Il=37808,Ll=37809,Dl=37810,Ul=37811,Nl=37812,Ol=37813,Fl=37814,Bl=37815,zl=37816,kl=37817,Vl=37818,Hl=37819,Gl=37820,Wl=37821,wa=36492,Xl=36494,ql=36495,nd=36283,Yl=36284,Zl=36285,$l=36286;var Ea=2300,Jl=2301,Ic=2302,Ru=2400,Cu=2401,Pu=2402;var c0=3200,l0=3201;var id=0,h0=1,us="",ke="srgb",Ur="srgb-linear",Qa="linear",Ne="srgb";var $s=7680;var Iu=519,u0=512,f0=513,d0=514,sd=515,p0=516,m0=517,g0=518,_0=519,jl=35044;var Lu="300 es",Bi=2e3,Aa=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,ro=Math.PI/180,wr=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function Gh(i,t){return(i%t+t)%t}function y0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function v0(i,t,e){return i!==t?(e-i)/(t-i):0}function oo(i,t,e){return(1-e)*i+e*t}function x0(i,t,e,n){return oo(i,t,1-Math.exp(-e*n))}function b0(i,t=1){return t-Math.abs(Gh(i,t*2)-t)}function M0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function S0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function w0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function E0(i,t){return i+Math.random()*(t-i)}function A0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(Du=i);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function R0(i){return i*ro}function C0(i){return i*wr}function P0(i){return(i&i-1)===0&&i!==0}function I0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function L0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rd={DEG2RAD:ro,RAD2DEG:wr,generateUUID:oi,clamp:en,euclideanModulo:Gh,mapLinear:y0,inverseLerp:v0,lerp:oo,damp:x0,pingpong:b0,smoothstep:M0,smootherstep:S0,randInt:w0,randFloat:E0,randFloatSpread:A0,seededRandom:T0,degToRad:R0,radToDeg:C0,isPowerOfTwo:P0,ceilPowerOfTwo:I0,floorPowerOfTwo:L0,setQuaternionFromProperEuler:D0,normalize:Pe,denormalize:si},Pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],y=s[7],L=s[2],A=s[5],P=s[8];return r[0]=o*_+a*v+c*L,r[3]=o*m+a*x+c*A,r[6]=o*p+a*y+c*P,r[1]=l*_+h*v+u*L,r[4]=l*m+h*x+u*A,r[7]=l*p+h*y+u*P,r[2]=d*_+f*v+g*L,r[5]=d*m+f*x+g*A,r[8]=d*p+f*y+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new ue;function od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){let i=fo("canvas");return i.style.display="block",i}var Uu={};function io(i){i in Uu||(Uu[i]=!0,console.warn(i))}function N0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function O0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function F0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Se={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ne&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ne&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Qa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nu=[.64,.33,.3,.6,.15,.06],Ou=[.2126,.7152,.0722],Fu=[.3127,.329],Bu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[Ur]:{primaries:Nu,whitePoint:Fu,transfer:Qa,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:Ou,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Nu,whitePoint:Fu,transfer:Ne,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:Ou,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var Js,Kl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Js===void 0&&(Js=fo("canvas")),Js.width=t.width,Js.height=t.height;let n=Js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B0=0,Ta=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dc(s[o].image)):r.push(Dc(s[o]))}else r=Dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var z0=0,_n=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ls,s=Ls,r=_i,o=Ds,a=Zn,c=Hi,l=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=oi(),this.name="",this.source=new Ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=qf;_n.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(f+1)/2,L=(p+1)/2,A=(h+d)/4,P=(u+_)/4,U=(g+m)/4;return x>y&&x>L?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=P/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=U/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=P/r,s=U/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ta(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class extends Ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ra=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var th=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let L=Math.sqrt(x),A=Math.atan2(L,p*v);m=Math.sin(m*A)/L,a=Math.sin(a*A)/L}let y=a*v;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new B,ku=new Je,yn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Xo.subVectors(this.max,$r),js.subVectors(t.a,$r),Ks.subVectors(t.b,$r),Qs.subVectors(t.c,$r),rs.subVectors(Ks,js),os.subVectors(Qs,Ks),Ss.subVectors(js,Qs);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ss.z,Ss.y,rs.z,0,-rs.x,os.z,0,-os.x,Ss.z,0,-Ss.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ss.y,Ss.x,0];return!Nc(e,js,Ks,Qs,Xo)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,js,Ks,Qs,Xo))?!1:(qo.crossVectors(rs,os),e=[qo.x,qo.y,qo.z],Nc(e,js,Ks,Qs,Xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Li=[new B,new B,new B,new B,new B,new B,new B,new B],ei=new B,Wo=new yn,js=new B,Ks=new B,Qs=new B,rs=new B,os=new B,Ss=new B,$r=new B,Xo=new B,qo=new B,ws=new B;function Nc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),l=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var k0=new yn,Jr=new B,Oc=new B,ms=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):k0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Oc)),this.expandByPoint(Jr.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Di=new B,Fc=new B,Yo=new B,as=new B,Bc=new B,Zo=new B,zc=new B,vi=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),as.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yo),a=as.dot(this.direction),c=-as.dot(Yo),l=as.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(Yo,d),f}intersectSphere(t,e){Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){Bc.subVectors(e,t),Zo.subVectors(n,t),zc.crossVectors(Bc,Zo);let o=this.direction.dot(zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,t);let c=a*this.direction.dot(Zo.crossVectors(as,Zo));if(c<0)return null;let l=a*this.direction.dot(Bc.cross(as));if(l<0||c+l>o)return null;let h=-a*as.dot(zc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V0,t,H0)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),cs.crossVectors(n,zn),cs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),cs.crossVectors(n,zn)),cs.normalize(),$o.crossVectors(zn,cs),s[0]=cs.x,s[4]=$o.x,s[8]=zn.x,s[1]=cs.y,s[5]=$o.y,s[9]=zn.y,s[2]=cs.z,s[6]=$o.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],y=n[11],L=n[15],A=s[0],P=s[4],U=s[8],S=s[12],w=s[1],D=s[5],$=s[9],H=s[13],q=s[2],T=s[6],k=s[10],W=s[14],F=s[3],O=s[7],ht=s[11],dt=s[15];return r[0]=o*A+a*w+c*q+l*F,r[4]=o*P+a*D+c*T+l*O,r[8]=o*U+a*$+c*k+l*ht,r[12]=o*S+a*H+c*W+l*dt,r[1]=h*A+u*w+d*q+f*F,r[5]=h*P+u*D+d*T+f*O,r[9]=h*U+u*$+d*k+f*ht,r[13]=h*S+u*H+d*W+f*dt,r[2]=g*A+_*w+m*q+p*F,r[6]=g*P+_*D+m*T+p*O,r[10]=g*U+_*$+m*k+p*ht,r[14]=g*S+_*H+m*W+p*dt,r[3]=v*A+x*w+y*q+L*F,r[7]=v*P+x*D+y*T+L*O,r[11]=v*U+x*$+y*k+L*ht,r[15]=v*S+x*H+y*W+L*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,x=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,L=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,A=e*v+n*x+s*y+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=v*P,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*P,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*P,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*P,t[4]=x*P,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*P,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*P,t[8]=y*P,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*P,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*P,t[12]=L*P,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*P,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=c*l,x=c*h,y=c*u,L=n.x,A=n.y,P=n.z;return s[0]=(1-(_+p))*L,s[1]=(f+y)*L,s[2]=(g-x)*L,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(d+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+x)*P,s[9]=(m-v)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);let l=1/r,h=1/o,u=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Bi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Aa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,g,_;if(a===Bi)g=(o+r)*u,_=-2*u;else if(a===Aa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new B,ni=new pe,V0=new B(0,0,0),H0=new B(1,1,1),cs=new B,$o=new B,zn=new B,Vu=new pe,Hu=new Je,$n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},G0=0,Gu=new B,er=new Je,Ui=new pe,Jo=new B,jr=new B,W0=new B,X0=new Je,Wu=new B(1,0,0),Xu=new B(0,1,0),qu=new B(0,0,1),Yu={type:"added"},q0={type:"removed"},nr={type:"childadded",child:null},kc={type:"childremoved",child:null},nn=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new $n,n=new Je,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ue}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(jr,Jo,this.up):Ui.lookAt(Jo,jr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ui),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(q0),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,W0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,X0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new B(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new B,Ni=new B,Vc=new B,Oi=new B,ir=new B,sr=new B,Zu=new B,Hc=new B,Gc=new B,Wc=new B,Xc=new Te,qc=new Te,Yc=new Te,fs=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ni.subVectors(n,e),Vc.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Ni),c=ii.dot(Vc),l=Ni.dot(Ni),h=Ni.dot(Vc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,n),Yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ni.subVectors(t,e),ii.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ii.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),Hc.subVectors(t,n);let c=ir.dot(Hc),l=sr.dot(Hc);if(c<=0&&l<=0)return e.copy(n);Gc.subVectors(t,s);let h=ir.dot(Gc),u=sr.dot(Gc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ir,o);Wc.subVectors(t,r);let f=ir.dot(Wc),g=sr.dot(Wc);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(sr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Zu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Zu,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Gh(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Se.fromWorkingColorSpace(Sn.copy(this),t),Math.round(en(Sn.r*255,0,255))*65536+Math.round(en(Sn.g*255,0,255))*256+Math.round(en(Sn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=ke){Se.fromWorkingColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(jo);let n=oo(ls.h,jo.h,e),s=oo(ls.s,jo.s,e),r=oo(ls.l,jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new ae;ae.NAMES=ad;var Y0=0,xi=class extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=oi(),this.name="",this.blending=mr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fl&&(n.blendSrc=this.blendSrc),this.blendDst!==dl&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ie=class extends xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new B,Ko=new Pt,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}};var Er=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ca=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Z0=0,Yn=new pe,$c=new nn,rr=new B,kn=new yn,Kr=new yn,pn=new B,Me=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?Ca:Er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(kn.min,Kr.min),kn.expandByPoint(pn),pn.addVectors(kn.max,Kr.max),kn.expandByPoint(pn)):(kn.expandByPoint(Kr.min),kn.expandByPoint(Kr.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(t,l),pn.add(rr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new B,c[U]=new B;let l=new B,h=new B,u=new B,d=new Pt,f=new Pt,g=new Pt,_=new B,m=new B;function p(U,S,w){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[U].add(_),a[S].add(_),a[w].add(_),c[U].add(m),c[S].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let U=0,S=v.length;U<S;++U){let w=v[U],D=w.start,$=w.count;for(let H=D,q=D+$;H<q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let x=new B,y=new B,L=new B,A=new B;function P(U){L.fromBufferAttribute(s,U),A.copy(L);let S=a[U];x.copy(S),x.sub(L.multiplyScalar(L.dot(S))).normalize(),y.crossVectors(A,S);let D=y.dot(c[U])<0?-1:1;o.setXYZW(U,x.x,x.y,x.z,D)}for(let U=0,S=v.length;U<S;++U){let w=v[U],D=w.start,$=w.count;for(let H=D,q=D+$;H<q;H+=3)P(t.getX(H+0)),P(t.getX(H+1)),P(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new _e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new pe,Es=new vi,Qo=new ms,Ju=new B,ta=new B,ea=new B,na=new B,Jc=new B,ia=new B,ju=new B,sa=new B,Rt=class extends nn{constructor(t=new Me,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Jc.fromBufferAttribute(u,t),o?ia.addScaledVector(Jc,h):ia.addScaledVector(Jc.sub(e),h))}e.add(ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Qo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Qo,Ju)===null||Es.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&($u.copy(r).invert(),Es.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,L=x;y<L;y+=3){let A=a.getX(y),P=a.getX(y+1),U=a.getX(y+2);s=ra(this,p,t,n,l,h,u,A,P,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=ra(this,o,t,n,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,L=x;y<L;y+=3){let A=y,P=y+1,U=y+2;s=ra(this,p,t,n,l,h,u,A,P,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,x=m+1,y=m+2;s=ra(this,o,t,n,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $0(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ps,a),c===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(sa);return l<e.near||l>e.far?null:{distance:l,point:sa.clone(),object:i}}function ra(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ta),i.getVertexPosition(c,ea),i.getVertexPosition(l,na);let h=$0(i,t,e,n,ta,ea,na,ju);if(h){let u=new B;fs.getBarycoord(ju,ta,ea,na,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,c,l,u,new Pt)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,c,l,u,new Pt)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};fs.getNormal(ta,ea,na,d.normal),h.face=d,h.barycoord=u}return h}var Xi=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function g(_,m,p,v,x,y,L,A,P,U,S){let w=y/P,D=L/U,$=y/2,H=L/2,q=A/2,T=P+1,k=U+1,W=0,F=0,O=new B;for(let ht=0;ht<k;ht++){let dt=ht*D-H;for(let mt=0;mt<T;mt++){let Mt=mt*w-$;O[_]=Mt*v,O[m]=dt*x,O[p]=q,l.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[p]=A>0?1:-1,h.push(O.x,O.y,O.z),u.push(mt/P),u.push(1-ht/U),W+=1}}for(let ht=0;ht<U;ht++)for(let dt=0;dt<P;dt++){let mt=d+dt+T*ht,Mt=d+dt+T*(ht+1),rt=d+(dt+1)+T*(ht+1),vt=d+(dt+1)+T*ht;c.push(mt,Mt,vt),c.push(Mt,rt,vt),F+=6}a.addGroup(f,F,S),f+=F,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Ar(i[e]);for(let s in n)t[s]=n[s]}return t}function J0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var j0={clone:Ar,merge:Tn},K0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=J0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pa=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new B,Ku=new Pt,Qu=new Pt,sn=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,Qu),e.subVectors(Qu,Ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},or=-90,ar=1,eh=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(or,ar,t,e);s.layers=this.layers,this.add(s);let r=new sn(or,ar,t,e);r.layers=this.layers,this.add(r);let o=new sn(or,ar,t,e);o.layers=this.layers,this.add(o);let a=new sn(or,ar,t,e);a.layers=this.layers,this.add(a);let c=new sn(or,ar,t,e);c.layers=this.layers,this.add(c);let l=new sn(or,ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ia=class extends _n{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:xr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nh=class extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_i}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ds});r.uniforms.tEquirect.value=e;let o=new Rt(s,r),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=_i),new eh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jc=new B,tm=new B,em=new ue,Rn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross(tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||em.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new ms,oa=new B,mo=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+o,d+h,m+g,y+v).normalize(),n[3].setComponents(c-o,d-h,m-g,y-v).normalize(),n[4].setComponents(c-a,d-u,m-_,y-x).normalize(),e===Bi)n[5].setComponents(c+a,d+u,m+_,y+x).normalize();else if(e===Aa)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ld(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var je=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let x=0;x<l;x++){let y=x*u-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let x=v+l*p,y=v+l*(p+1),L=v+1+l*(p+1),A=v+1+l*p;f.push(x,y,A),f.push(y,L,A)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,eg=`struct PhysicalMaterial {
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,h1=`#define DISTANCE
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
}`,u1=`#define DISTANCE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`uniform float scale;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,w1=`#define PHONG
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
}`,E1=`#define PHONG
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
}`,A1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,R1=`#define TOON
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
}`,C1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,U1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:om,alphatest_fragment:am,alphatest_pars_fragment:cm,aomap_fragment:lm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:fm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:_m,clipping_planes_fragment:ym,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:bm,color_fragment:Mm,color_pars_fragment:Sm,color_pars_vertex:wm,color_vertex:Em,common:Am,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Im,emissivemap_pars_fragment:Lm,colorspace_fragment:Dm,colorspace_pars_fragment:Um,envmap_fragment:Nm,envmap_common_pars_fragment:Om,envmap_pars_fragment:Fm,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:$m,envmap_vertex:zm,fog_vertex:km,fog_pars_vertex:Vm,fog_fragment:Hm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Jm,lights_toon_pars_fragment:jm,lights_phong_fragment:Km,lights_phong_pars_fragment:Qm,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:cg,map_fragment:lg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:_g,morphtarget_pars_vertex:yg,morphtarget_vertex:vg,normal_fragment_begin:xg,normal_fragment_maps:bg,normal_pars_fragment:Mg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Pg,packing:Ig,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ug,dithering_pars_fragment:Ng,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:zg,shadowmap_vertex:kg,shadowmask_pars_fragment:Vg,skinbase_vertex:Hg,skinning_pars_vertex:Gg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:Zg,tonemapping_pars_fragment:$g,transmission_fragment:Jg,transmission_pars_fragment:jg,uv_pars_fragment:Kg,uv_pars_vertex:Qg,uv_vertex:t1,worldpos_vertex:e1,background_vert:n1,background_frag:i1,backgroundCube_vert:s1,backgroundCube_frag:r1,cube_vert:o1,cube_frag:a1,depth_vert:c1,depth_frag:l1,distanceRGBA_vert:h1,distanceRGBA_frag:u1,equirect_vert:f1,equirect_frag:d1,linedashed_vert:p1,linedashed_frag:m1,meshbasic_vert:g1,meshbasic_frag:_1,meshlambert_vert:y1,meshlambert_frag:v1,meshmatcap_vert:x1,meshmatcap_frag:b1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:w1,meshphong_frag:E1,meshphysical_vert:A1,meshphysical_frag:T1,meshtoon_vert:R1,meshtoon_frag:C1,points_vert:P1,points_frag:I1,shadow_vert:L1,shadow_frag:D1,sprite_vert:U1,sprite_frag:N1},qt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},gi={basic:{uniforms:Tn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Tn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ae(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Tn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Tn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Tn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new ae(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Tn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Tn([qt.points,qt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Tn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Tn([qt.common,qt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Tn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Tn([qt.sprite,qt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:Tn([qt.common,qt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:Tn([qt.lights,qt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};gi.physical={uniforms:Tn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var aa={r:0,b:0,g:0},Ts=new $n,O1=new pe;function F1(i,t,e,n,s,r,o){let a=new ae(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1,y=g(v);y===null?p(a,c):y&&y.isColor&&(p(y,1),x=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===Ka)?(h===void 0&&(h=new Rt(new Xi(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Ar(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(x.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(Ts)),h.material.toneMapped=Se.getTransfer(y.colorSpace)!==Ne,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Rt(new je(2,2),new bi({name:"BackgroundMaterial",uniforms:Ar(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Se.getTransfer(y.colorSpace)!==Ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(aa,cd(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:_,addToRenderList:m}}function B1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,D,$,H,q){let T=!1,k=u(H,$,D);r!==k&&(r=k,l(r.object)),T=f(w,H,$,q),T&&g(w,H,$,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(T||o)&&(o=!1,y(w,D,$,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,D,$){let H=$.wireframe===!0,q=n[w.id];q===void 0&&(q={},n[w.id]=q);let T=q[D.id];T===void 0&&(T={},q[D.id]=T);let k=T[H];return k===void 0&&(k=d(c()),T[H]=k),k}function d(w){let D=[],$=[],H=[];for(let q=0;q<e;q++)D[q]=0,$[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:$,attributeDivisors:H,object:w,attributes:{},index:null}}function f(w,D,$,H){let q=r.attributes,T=D.attributes,k=0,W=$.getAttributes();for(let F in W)if(W[F].location>=0){let ht=q[F],dt=T[F];if(dt===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor)),ht===void 0||ht.attribute!==dt||dt&&ht.data!==dt.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function g(w,D,$,H){let q={},T=D.attributes,k=0,W=$.getAttributes();for(let F in W)if(W[F].location>=0){let ht=T[F];ht===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor));let dt={};dt.attribute=ht,ht&&ht.data&&(dt.data=ht.data),q[F]=dt,k++}r.attributes=q,r.attributesNum=k,r.index=H}function _(){let w=r.newAttributes;for(let D=0,$=w.length;D<$;D++)w[D]=0}function m(w){p(w,0)}function p(w,D){let $=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;$[w]=1,H[w]===0&&(i.enableVertexAttribArray(w),H[w]=1),q[w]!==D&&(i.vertexAttribDivisor(w,D),q[w]=D)}function v(){let w=r.newAttributes,D=r.enabledAttributes;for(let $=0,H=D.length;$<H;$++)D[$]!==w[$]&&(i.disableVertexAttribArray($),D[$]=0)}function x(w,D,$,H,q,T,k){k===!0?i.vertexAttribIPointer(w,D,$,q,T):i.vertexAttribPointer(w,D,$,H,q,T)}function y(w,D,$,H){_();let q=H.attributes,T=$.getAttributes(),k=D.defaultAttributeValues;for(let W in T){let F=T[W];if(F.location>=0){let O=q[W];if(O===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let ht=O.normalized,dt=O.itemSize,mt=t.get(O);if(mt===void 0)continue;let Mt=mt.buffer,rt=mt.type,vt=mt.bytesPerElement,Ut=rt===i.INT||rt===i.UNSIGNED_INT||O.gpuType===Fh;if(O.isInterleavedBufferAttribute){let lt=O.data,Dt=lt.stride,N=O.offset;if(lt.isInstancedInterleavedBuffer){for(let K=0;K<F.locationSize;K++)p(F.location+K,lt.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let K=0;K<F.locationSize;K++)m(F.location+K);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let K=0;K<F.locationSize;K++)x(F.location+K,dt/F.locationSize,rt,ht,Dt*vt,(N+dt/F.locationSize*K)*vt,Ut)}else{if(O.isInstancedBufferAttribute){for(let lt=0;lt<F.locationSize;lt++)p(F.location+lt,O.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let lt=0;lt<F.locationSize;lt++)m(F.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let lt=0;lt<F.locationSize;lt++)x(F.location+lt,dt/F.locationSize,rt,ht,dt*vt,dt/F.locationSize*lt*vt,Ut)}}else if(k!==void 0){let ht=k[W];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(F.location,ht);break;case 3:i.vertexAttrib3fv(F.location,ht);break;case 4:i.vertexAttrib4fv(F.location,ht);break;default:i.vertexAttrib1fv(F.location,ht)}}}}v()}function L(){U();for(let w in n){let D=n[w];for(let $ in D){let H=D[$];for(let q in H)h(H[q].object),delete H[q];delete D[$]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let D=n[w.id];for(let $ in D){let H=D[$];for(let q in H)h(H[q].object),delete H[q];delete D[$]}delete n[w.id]}function P(w){for(let D in n){let $=n[D];if($[w.id]===void 0)continue;let H=$[w.id];for(let q in H)h(H[q].object),delete H[q];delete $[w.id]}}function U(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function z1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function k1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Zn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let U=P===To&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Hi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==yi&&!U)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:L,maxSamples:A}}function V1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Rn,a=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,x=v*4,y=p.clippingState||null;c.value=y,y=h(g,d,x,f);for(let L=0;L!==x;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function H1(i){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=xr:a===Ml&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===Ml)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new nh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var La=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dr=4,tf=[.125,.215,.35,.446,.526,.582],Is=20,Kc=new La,ef=new ae,Qc=null,tl=0,el=0,nl=!1,Cs=(1+Math.sqrt(5))/2,cr=1/Cs,nf=[new B(-Cs,cr,0),new B(Cs,cr,0),new B(-cr,0,Cs),new B(cr,0,Cs),new B(0,Cs,-cr),new B(0,Cs,cr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Tr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qc,tl,el),this._renderer.xr.enabled=nl,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:To,format:Zn,colorSpace:Ur,depthBuffer:!1},s=sf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=W1(r,t,e)}return s}_compileMaterial(t){let e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,Kc)}_sceneToCubeUV(t,e,n,s){let a=new sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ef),h.toneMapping=ri,h.autoClear=!1;let f=new Ie({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new Rt(new Xi,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(ef),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;ca(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ca(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Kc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nf[(s-r-1)%nf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Rt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Is-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Is;m>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let p=[],v=0;for(let P=0;P<Is;++P){let U=P/_,S=Math.exp(-U*U/2);p.push(S),P===0?v+=S:P<m&&(v+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let y=this._sizeLods[s],L=3*y*(s>x-dr?s-x+dr:0),A=4*(this._cubeSize-y);ca(e,L,A,3*y,2*y),c.setRenderTarget(e),c.render(u,Kc)}};function G1(i){let t=[],e=[],n=[],s=i,r=i-dr+1+tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-dr?c=tf[o-i+dr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,U=A>2?0:-1,S=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];v.set(S,_*g*A),x.set(d,m*g*A);let w=[A,A,A,A,A,A];y.set(w,p*g*A)}let L=new Me;L.setAttribute("position",new _e(v,_)),L.setAttribute("uv",new _e(x,m)),L.setAttribute("faceIndex",new _e(y,p)),t.push(L),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sf(i,t,e){let n=new Wi(i,t,e);return n.texture.mapping=Ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ca(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function W1(i,t,e){let n=new Float32Array(Is),s=new B(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function rf(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function of(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function X1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===bl||c===Ml,h=c===xr||c===br;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Tr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Tr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function q1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y1(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){let L=v[x+0],A=v[x+1],P=v[x+2];d.push(L,A,A,P,P,L)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let L=x+0,A=x+1,P=x+2;d.push(L,A,A,P,P,L)}}else return;let m=new(od(d)?Ca:Er)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Z1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J1(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*L*4*u),P=new Ra(A,y,L,u);P.type=yi,P.needsUpdate=!0;let U=x*4;for(let w=0;w<u;w++){let D=m[w],$=p[w],H=v[w],q=y*L*4*w;for(let T=0;T<D.count;T++){let k=T*U;f===!0&&(s.fromBufferAttribute(D,T),A[q+k+0]=s.x,A[q+k+1]=s.y,A[q+k+2]=s.z,A[q+k+3]=0),g===!0&&(s.fromBufferAttribute($,T),A[q+k+4]=s.x,A[q+k+5]=s.y,A[q+k+6]=s.z,A[q+k+7]=0),_===!0&&(s.fromBufferAttribute(H,T),A[q+k+8]=s.x,A[q+k+9]=s.y,A[q+k+10]=s.z,A[q+k+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Pt(y,L)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function j1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Da=class extends _n{constructor(t,e,n,s,r,o,a,c,l,h=gr){if(h!==gr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gr&&(n=Us),n===void 0&&h===Sr&&(n=Mr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Vn,this.minFilter=c!==void 0?c:Vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hd=new _n,af=new Da(1,1),ud=new Ra,fd=new th,dd=new Ia,cf=[],lf=[],hf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function K1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),on(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),on(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),on(e,n)}}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function l_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(af.compareFunction=sd,r=af):r=hd,e.setTexture2D(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fd,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dd,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function __(i){switch(i){case 5126:return K1;case 35664:return Q1;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function y_(i,t){i.uniform1fv(this.addr,t)}function v_(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function x_(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function b_(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function M_(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S_(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w_(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function T_(i,t){i.uniform3iv(this.addr,t)}function R_(i,t){i.uniform4iv(this.addr,t)}function C_(i,t){i.uniform1uiv(this.addr,t)}function P_(i,t){i.uniform2uiv(this.addr,t)}function I_(i,t){i.uniform3uiv(this.addr,t)}function L_(i,t){i.uniform4uiv(this.addr,t)}function D_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hd,r[o])}function U_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fd,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dd,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ud,r[o])}function F_(i){switch(i){case 5126:return y_;case 35664:return v_;case 35665:return x_;case 35666:return b_;case 35674:return M_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return T_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return O_}}var ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function df(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){let n=i.name,s=n.length;for(il.lastIndex=0;;){let r=il.exec(n),o=il.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){df(e,l===void 0?new ih(a,i,t):new sh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new rh(a),df(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);B_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var z_=37297,k_=0;function V_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mf=new ue;function H_(i){Se._getMatrix(mf,Se.workingColorSpace,i);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Qa:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+V_(i.getShaderSource(t),o)}else return s}function G_(i,t){let e=H_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function W_(i,t){let e;switch(t){case t0:e="Linear";break;case e0:e="Reinhard";break;case n0:e="Cineon";break;case i0:e="ACESFilmic";break;case r0:e="AgX";break;case Oh:e="Neutral";break;case s0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var la=new B;function X_(){Se.getLuminanceCoefficients(la);let i=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function Y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function so(i){return i!==""}function _f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace($_,j_)}var J_=new Map;function j_(i,t){let e=de[t];if(e===void 0){let n=J_.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oh(e)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(K_,Q_)}function Q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ty(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ja?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function ey(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case br:t="ENVMAP_TYPE_CUBE";break;case Ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ny(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===br&&(t="ENVMAP_MODE_REFRACTION"),t}function iy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xf:t="ENVMAP_BLENDING_MULTIPLY";break;case Kp:t="ENVMAP_BLENDING_MIX";break;case Qp:t="ENVMAP_BLENDING_ADD";break}return t}function sy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ry(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ty(e),l=ey(e),h=ny(e),u=iy(e),d=sy(e),f=q_(e),g=Y_(r),_=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(so).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(so).join(`
`),p.length>0&&(p+=`
`)):(m=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?de.tonemapping_pars_fragment:"",e.toneMapping!==ri?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),o=oh(o),o=_f(o,e),o=yf(o,e),a=oh(a),a=_f(a,e),a=yf(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=v+m+o,y=v+p+a,L=pf(s,s.VERTEX_SHADER,x),A=pf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(D){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(_).trim(),H=s.getShaderInfoLog(L).trim(),q=s.getShaderInfoLog(A).trim(),T=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(T=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,A);else{let W=gf(s,L,"vertex"),F=gf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+W+`
`+F)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(H===""||q==="")&&(k=!1);k&&(D.diagnostics={runnable:T,programLog:$,vertexShader:{log:H,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(L),s.deleteShader(A),U=new yr(s,_),S=Z_(s,_)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,z_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}var oy=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ch(t),e.set(t,n)),n}},ch=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ay(i,t,e,n,s,r,o){let a=new po,c=new ah,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,D,$,H){let q=$.fog,T=H.geometry,k=S.isMeshStandardMaterial?$.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),F=W&&W.mapping===Ka?W.image.height:null,O=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ht=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,dt=ht!==void 0?ht.length:0,mt=0;T.morphAttributes.position!==void 0&&(mt=1),T.morphAttributes.normal!==void 0&&(mt=2),T.morphAttributes.color!==void 0&&(mt=3);let Mt,rt,vt,Ut;if(O){let fe=gi[O];Mt=fe.vertexShader,rt=fe.fragmentShader}else Mt=S.vertexShader,rt=S.fragmentShader,c.update(S),vt=c.getVertexShaderID(S),Ut=c.getFragmentShaderID(S);let lt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),N=H.isInstancedMesh===!0,K=H.isBatchedMesh===!0,J=!!S.map,V=!!S.matcap,G=!!W,E=!!S.aoMap,tt=!!S.lightMap,Z=!!S.bumpMap,ut=!!S.normalMap,_t=!!S.displacementMap,Nt=!!S.emissiveMap,X=!!S.metalnessMap,M=!!S.roughnessMap,b=S.anisotropy>0,R=S.clearcoat>0,st=S.dispersion>0,ct=S.iridescence>0,it=S.sheen>0,wt=S.transmission>0,yt=b&&!!S.anisotropyMap,gt=R&&!!S.clearcoatMap,Ft=R&&!!S.clearcoatNormalMap,St=R&&!!S.clearcoatRoughnessMap,Vt=ct&&!!S.iridescenceMap,Zt=ct&&!!S.iridescenceThicknessMap,It=it&&!!S.sheenColorMap,Ht=it&&!!S.sheenRoughnessMap,ie=!!S.specularMap,te=!!S.specularColorMap,le=!!S.specularIntensityMap,et=wt&&!!S.transmissionMap,zt=wt&&!!S.thicknessMap,xt=!!S.gradientMap,bt=!!S.alphaMap,Wt=S.alphaTest>0,Xt=!!S.alphaHash,re=!!S.extensions,Ce=ri;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Ge={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:Mt,fragmentShader:rt,defines:S.defines,customVertexShaderID:vt,customFragmentShaderID:Ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:K,batchingColor:K&&H._colorsTexture!==null,instancing:N,instancingColor:N&&H.instanceColor!==null,instancingMorph:N&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ur,alphaToCoverage:!!S.alphaToCoverage,map:J,matcap:V,envMap:G,envMapMode:G&&W.mapping,envMapCubeUVHeight:F,aoMap:E,lightMap:tt,bumpMap:Z,normalMap:ut,displacementMap:d&&_t,emissiveMap:Nt,normalMapObjectSpace:ut&&S.normalMapType===h0,normalMapTangentSpace:ut&&S.normalMapType===id,metalnessMap:X,roughnessMap:M,anisotropy:b,anisotropyMap:yt,clearcoat:R,clearcoatMap:gt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:St,dispersion:st,iridescence:ct,iridescenceMap:Vt,iridescenceThicknessMap:Zt,sheen:it,sheenColorMap:It,sheenRoughnessMap:Ht,specularMap:ie,specularColorMap:te,specularIntensityMap:le,transmission:wt,transmissionMap:et,thicknessMap:zt,gradientMap:xt,opaque:S.transparent===!1&&S.blending===mr&&S.alphaToCoverage===!1,alphaMap:bt,alphaTest:Wt,alphaHash:Xt,combine:S.combine,mapUv:J&&_(S.map.channel),aoMapUv:E&&_(S.aoMap.channel),lightMapUv:tt&&_(S.lightMap.channel),bumpMapUv:Z&&_(S.bumpMap.channel),normalMapUv:ut&&_(S.normalMap.channel),displacementMapUv:_t&&_(S.displacementMap.channel),emissiveMapUv:Nt&&_(S.emissiveMap.channel),metalnessMapUv:X&&_(S.metalnessMap.channel),roughnessMapUv:M&&_(S.roughnessMap.channel),anisotropyMapUv:yt&&_(S.anisotropyMap.channel),clearcoatMapUv:gt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(S.sheenRoughnessMap.channel),specularMapUv:ie&&_(S.specularMap.channel),specularColorMapUv:te&&_(S.specularColorMap.channel),specularIntensityMapUv:le&&_(S.specularIntensityMap.channel),transmissionMapUv:et&&_(S.transmissionMap.channel),thicknessMapUv:zt&&_(S.thicknessMap.channel),alphaMapUv:bt&&_(S.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(ut||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!T.attributes.uv&&(J||bt),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:H.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:mt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:J&&S.map.isVideoTexture===!0&&Se.getTransfer(S.map.colorSpace)===Ne,decodeVideoTextureEmissive:Nt&&S.emissiveMap.isVideoTexture===!0&&Se.getTransfer(S.emissiveMap.colorSpace)===Ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===be,flipSided:S.side===$e,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:re&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&S.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(w,S),x(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function x(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let w=g[S.type],D;if(w){let $=gi[w];D=j0.clone($.uniforms)}else D=S.uniforms;return D}function L(S,w){let D;for(let $=0,H=h.length;$<H;$++){let q=h[$];if(q.cacheKey===w){D=q,++D.usedTimes;break}}return D===void 0&&(D=new ry(i,w,S,r),h.push(D)),D}function A(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:U}}function cy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||ly),n.length>1&&n.sort(d||bf),s.length>1&&s.sort(d||bf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function hy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mf,i.set(n,[o])):s>=r.length?(o=new Mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ae};break;case"SpotLight":e={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dy=0;function py(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function my(i){let t=new uy,e=fy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new pe,o=new pe;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,x=0,y=0,L=0,A=0,P=0;l.sort(py);for(let S=0,w=l.length;S<w;S++){let D=l[S],$=D.color,H=D.intensity,q=D.distance,T=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=$.r*H,u+=$.g*H,d+=$.b*H;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],H);P++}else if(D.isDirectionalLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=T,n.directionalShadowMatrix[f]=D.shadow.matrix,v++}n.directional[f]=k,f++}else if(D.isSpotLight){let k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy($).multiplyScalar(H),k.distance=q,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[_]=k;let W=D.shadow;if(D.map&&(n.spotLightMap[L]=D.map,L++,W.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[_]=W.matrix,D.castShadow){let F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=T,y++}_++}else if(D.isRectAreaLight){let k=t.get(D);k.color.copy($).multiplyScalar(H),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=k,m++}else if(D.isPointLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let W=D.shadow,F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,F.shadowCameraNear=W.camera.near,F.shadowCameraFar=W.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=T,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=k,g++}else if(D.isHemisphereLight){let k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(H),k.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==v||U.numPointShadows!==x||U.numSpotShadows!==y||U.numSpotMaps!==L||U.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,U.directionalLength=f,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=v,U.numPointShadows=x,U.numSpotShadows=y,U.numSpotMaps=L,U.numLightProbes=P,n.version=dy++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let x=l[p];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Sf(i){let t=new my(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sf(i),t.set(s,[a])):r>=o.length?(a=new Sf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var lh=class extends xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hh=class extends xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`;function vy(i,t,e){let n=new mo,s=new Pt,r=new Pt,o=new Te,a=new lh({depthPacking:l0}),c=new hh,l={},h=e.maxTextureSize,u={[ps]:$e,[$e]:ps,[be]:be},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:_y,fragmentShader:yy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let p=this.type;this.render=function(A,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ds),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let H=p!==Fi&&this.type===Fi,q=p===Fi&&this.type!==Fi;for(let T=0,k=A.length;T<k;T++){let W=A[T],F=W.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();if(s.multiply(O),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,F.mapSize.y=r.y)),F.map===null||H===!0||q===!0){let dt=this.type!==Fi?{minFilter:Vn,magFilter:Vn}:{};F.map!==null&&F.map.dispose(),F.map=new Wi(s.x,s.y,dt),F.map.texture.name=W.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let ht=F.getViewportCount();for(let dt=0;dt<ht;dt++){let mt=F.getViewport(dt);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),$.viewport(o),F.updateMatrices(W,dt),n=F.getFrustum(),y(P,U,F.camera,W,this.type)}F.isPointLightShadow!==!0&&this.type===Fi&&v(F,U),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,D)};function v(A,P){let U=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,U,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,U,f,_,null)}function x(A,P,U,S){let w=null,D=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=U.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let $=w.uuid,H=P.uuid,q=l[$];q===void 0&&(q={},l[$]=q);let T=q[H];T===void 0&&(T=w.clone(),q[H]=T,P.addEventListener("dispose",L)),w=T}if(w.visible=P.visible,w.wireframe=P.wireframe,S===Fi?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:u[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let $=i.properties.get(w);$.light=U}return w}function y(A,P,U,S,w){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Fi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let H=t.update(A),q=A.material;if(Array.isArray(q)){let T=H.groups;for(let k=0,W=T.length;k<W;k++){let F=T[k],O=q[F.materialIndex];if(O&&O.visible){let ht=x(A,O,S,w);A.onBeforeShadow(i,A,P,U,H,ht,F),i.renderBufferDirect(U,null,H,ht,A,F),A.onAfterShadow(i,A,P,U,H,ht,F)}}}else if(q.visible){let T=x(A,q,S,w);A.onBeforeShadow(i,A,P,U,H,T,null),i.renderBufferDirect(U,null,H,T,A,null),A.onAfterShadow(i,A,P,U,H,T,null)}}let $=A.children;for(let H=0,q=$.length;H<q;H++)y($[H],P,U,S,w)}function L(A){A.target.removeEventListener("dispose",L);for(let U in l){let S=l[U],w=A.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var xy={[pl]:ml,[gl]:vl,[_l]:xl,[vr]:yl,[ml]:pl,[vl]:gl,[xl]:_l,[yl]:vr};function by(i,t){function e(){let et=!1,zt=new Te,xt=null,bt=new Te(0,0,0,0);return{setMask:function(Wt){xt!==Wt&&!et&&(i.colorMask(Wt,Wt,Wt,Wt),xt=Wt)},setLocked:function(Wt){et=Wt},setClear:function(Wt,Xt,re,Ce,Ge){Ge===!0&&(Wt*=Ce,Xt*=Ce,re*=Ce),zt.set(Wt,Xt,re,Ce),bt.equals(zt)===!1&&(i.clearColor(Wt,Xt,re,Ce),bt.copy(zt))},reset:function(){et=!1,xt=null,bt.set(-1,0,0,0)}}}function n(){let et=!1,zt=!1,xt=null,bt=null,Wt=null;return{setReversed:function(Xt){if(zt!==Xt){let re=t.get("EXT_clip_control");zt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let Ce=Wt;Wt=null,this.setClear(Ce)}zt=Xt},getReversed:function(){return zt},setTest:function(Xt){Xt?lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(Xt){xt!==Xt&&!et&&(i.depthMask(Xt),xt=Xt)},setFunc:function(Xt){if(zt&&(Xt=xy[Xt]),bt!==Xt){switch(Xt){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Xt}},setLocked:function(Xt){et=Xt},setClear:function(Xt){Wt!==Xt&&(zt&&(Xt=1-Xt),i.clearDepth(Xt),Wt=Xt)},reset:function(){et=!1,xt=null,bt=null,Wt=null,zt=!1}}}function s(){let et=!1,zt=null,xt=null,bt=null,Wt=null,Xt=null,re=null,Ce=null,Ge=null;return{setTest:function(fe){et||(fe?lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(fe){zt!==fe&&!et&&(i.stencilMask(fe),zt=fe)},setFunc:function(fe,En,Ln){(xt!==fe||bt!==En||Wt!==Ln)&&(i.stencilFunc(fe,En,Ln),xt=fe,bt=En,Wt=Ln)},setOp:function(fe,En,Ln){(Xt!==fe||re!==En||Ce!==Ln)&&(i.stencilOp(fe,En,Ln),Xt=fe,re=En,Ce=Ln)},setLocked:function(fe){et=fe},setClear:function(fe){Ge!==fe&&(i.clearStencil(fe),Ge=fe)},reset:function(){et=!1,zt=null,xt=null,bt=null,Wt=null,Xt=null,re=null,Ce=null,Ge=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,L=null,A=null,P=new ae(0,0,0),U=0,S=!1,w=null,D=null,$=null,H=null,q=null,T=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=W>=2);let O=null,ht={},dt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),Mt=new Te().fromArray(dt),rt=new Te().fromArray(mt);function vt(et,zt,xt,bt){let Wt=new Uint8Array(4),Xt=i.createTexture();i.bindTexture(et,Xt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<xt;re++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(zt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(zt+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return Xt}let Ut={};Ut[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(vr),Z(!1),ut(wu),lt(i.CULL_FACE),E(ds);function lt(et){h[et]!==!0&&(i.enable(et),h[et]=!0)}function Dt(et){h[et]!==!1&&(i.disable(et),h[et]=!1)}function N(et,zt){return u[et]!==zt?(i.bindFramebuffer(et,zt),u[et]=zt,et===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=zt),et===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=zt),!0):!1}function K(et,zt){let xt=f,bt=!1;if(et){xt=d.get(zt),xt===void 0&&(xt=[],d.set(zt,xt));let Wt=et.textures;if(xt.length!==Wt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Xt=0,re=Wt.length;Xt<re;Xt++)xt[Xt]=i.COLOR_ATTACHMENT0+Xt;xt.length=Wt.length,bt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(xt)}function J(et){return g!==et?(i.useProgram(et),g=et,!0):!1}let V={[Ps]:i.FUNC_ADD,[Np]:i.FUNC_SUBTRACT,[Op]:i.FUNC_REVERSE_SUBTRACT};V[Fp]=i.MIN,V[Bp]=i.MAX;let G={[zp]:i.ZERO,[kp]:i.ONE,[Vp]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[Yp]:i.SRC_ALPHA_SATURATE,[Xp]:i.DST_COLOR,[Gp]:i.DST_ALPHA,[Hp]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[qp]:i.ONE_MINUS_DST_COLOR,[Wp]:i.ONE_MINUS_DST_ALPHA,[Zp]:i.CONSTANT_COLOR,[$p]:i.ONE_MINUS_CONSTANT_COLOR,[Jp]:i.CONSTANT_ALPHA,[jp]:i.ONE_MINUS_CONSTANT_ALPHA};function E(et,zt,xt,bt,Wt,Xt,re,Ce,Ge,fe){if(et===ds){_===!0&&(Dt(i.BLEND),_=!1);return}if(_===!1&&(lt(i.BLEND),_=!0),et!==Up){if(et!==m||fe!==S){if((p!==Ps||y!==Ps)&&(i.blendEquation(i.FUNC_ADD),p=Ps,y=Ps),fe)switch(et){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}v=null,x=null,L=null,A=null,P.set(0,0,0),U=0,m=et,S=fe}return}Wt=Wt||zt,Xt=Xt||xt,re=re||bt,(zt!==p||Wt!==y)&&(i.blendEquationSeparate(V[zt],V[Wt]),p=zt,y=Wt),(xt!==v||bt!==x||Xt!==L||re!==A)&&(i.blendFuncSeparate(G[xt],G[bt],G[Xt],G[re]),v=xt,x=bt,L=Xt,A=re),(Ce.equals(P)===!1||Ge!==U)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Ge),P.copy(Ce),U=Ge),m=et,S=!1}function tt(et,zt){et.side===be?Dt(i.CULL_FACE):lt(i.CULL_FACE);let xt=et.side===$e;zt&&(xt=!xt),Z(xt),et.blending===mr&&et.transparent===!1?E(ds):E(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let bt=et.stencilWrite;a.setTest(bt),bt&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Nt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(et){w!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),w=et)}function ut(et){et!==Ip?(lt(i.CULL_FACE),et!==D&&(et===wu?i.cullFace(i.BACK):et===Lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),D=et}function _t(et){et!==$&&(k&&i.lineWidth(et),$=et)}function Nt(et,zt,xt){et?(lt(i.POLYGON_OFFSET_FILL),(H!==zt||q!==xt)&&(i.polygonOffset(zt,xt),H=zt,q=xt)):Dt(i.POLYGON_OFFSET_FILL)}function X(et){et?lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function M(et){et===void 0&&(et=i.TEXTURE0+T-1),O!==et&&(i.activeTexture(et),O=et)}function b(et,zt,xt){xt===void 0&&(O===null?xt=i.TEXTURE0+T-1:xt=O);let bt=ht[xt];bt===void 0&&(bt={type:void 0,texture:void 0},ht[xt]=bt),(bt.type!==et||bt.texture!==zt)&&(O!==xt&&(i.activeTexture(xt),O=xt),i.bindTexture(et,zt||Ut[et]),bt.type=et,bt.texture=zt)}function R(){let et=ht[O];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ft(){try{i.texStorage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function It(et){Mt.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),Mt.copy(et))}function Ht(et){rt.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),rt.copy(et))}function ie(et,zt){let xt=l.get(zt);xt===void 0&&(xt=new WeakMap,l.set(zt,xt));let bt=xt.get(et);bt===void 0&&(bt=i.getUniformBlockIndex(zt,et.name),xt.set(et,bt))}function te(et,zt){let bt=l.get(zt).get(et);c.get(zt)!==bt&&(i.uniformBlockBinding(zt,bt,et.__bindingPointIndex),c.set(zt,bt))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,ht={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,L=null,A=null,P=new ae(0,0,0),U=0,S=!1,w=null,D=null,$=null,H=null,q=null,Mt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Dt,bindFramebuffer:N,drawBuffers:K,useProgram:J,setBlending:E,setMaterial:tt,setFlipSided:Z,setCullFace:ut,setLineWidth:_t,setPolygonOffset:Nt,setScissorTest:X,activeTexture:M,bindTexture:b,unbindTexture:R,compressedTexImage2D:st,compressedTexImage3D:ct,texImage2D:Vt,texImage3D:Zt,updateUBOMapping:ie,uniformBlockBinding:te,texStorage2D:Ft,texStorage3D:St,texSubImage2D:it,texSubImage3D:wt,compressedTexSubImage2D:yt,compressedTexSubImage3D:gt,scissor:It,viewport:Ht,reset:le}}function wf(i,t,e,n){let s=My(n);switch(e){case Jf:return i*t;case Kf:return i*t;case Qf:return i*t*2;case td:return i*t/s.components*s.byteLength;case kh:return i*t/s.components*s.byteLength;case ed:return i*t*2/s.components*s.byteLength;case Vh:return i*t*2/s.components*s.byteLength;case jf:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Hh:return i*t*4/s.components*s.byteLength;case xa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case Tl:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Al:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nd:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function My(i){switch(i){case Hi:case Yf:return{byteLength:1,components:1};case uo:case Zf:case To:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case Us:case Fh:case yi:return{byteLength:4,components:1};case $f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Sy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,b){return f?new OffscreenCanvas(M,b):fo("canvas")}function _(M,b,R){let st=1,ct=X(M);if((ct.width>R||ct.height>R)&&(st=R/Math.max(ct.width,ct.height)),st<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let it=Math.floor(st*ct.width),wt=Math.floor(st*ct.height);u===void 0&&(u=g(it,wt));let yt=b?g(it,wt):u;return yt.width=it,yt.height=wt,yt.getContext("2d").drawImage(M,0,0,it,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+it+"x"+wt+")."),yt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),M;return M}function m(M){return M.generateMipmaps}function p(M){i.generateMipmap(M)}function v(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(M,b,R,st,ct=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let it=b;if(b===i.RED&&(R===i.FLOAT&&(it=i.R32F),R===i.HALF_FLOAT&&(it=i.R16F),R===i.UNSIGNED_BYTE&&(it=i.R8)),b===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(it=i.R8UI),R===i.UNSIGNED_SHORT&&(it=i.R16UI),R===i.UNSIGNED_INT&&(it=i.R32UI),R===i.BYTE&&(it=i.R8I),R===i.SHORT&&(it=i.R16I),R===i.INT&&(it=i.R32I)),b===i.RG&&(R===i.FLOAT&&(it=i.RG32F),R===i.HALF_FLOAT&&(it=i.RG16F),R===i.UNSIGNED_BYTE&&(it=i.RG8)),b===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(it=i.RG8UI),R===i.UNSIGNED_SHORT&&(it=i.RG16UI),R===i.UNSIGNED_INT&&(it=i.RG32UI),R===i.BYTE&&(it=i.RG8I),R===i.SHORT&&(it=i.RG16I),R===i.INT&&(it=i.RG32I)),b===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(it=i.RGB8UI),R===i.UNSIGNED_SHORT&&(it=i.RGB16UI),R===i.UNSIGNED_INT&&(it=i.RGB32UI),R===i.BYTE&&(it=i.RGB8I),R===i.SHORT&&(it=i.RGB16I),R===i.INT&&(it=i.RGB32I)),b===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),R===i.UNSIGNED_INT&&(it=i.RGBA32UI),R===i.BYTE&&(it=i.RGBA8I),R===i.SHORT&&(it=i.RGBA16I),R===i.INT&&(it=i.RGBA32I)),b===i.RGB&&R===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),b===i.RGBA){let wt=ct?Qa:Se.getTransfer(st);R===i.FLOAT&&(it=i.RGBA32F),R===i.HALF_FLOAT&&(it=i.RGBA16F),R===i.UNSIGNED_BYTE&&(it=wt===Ne?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(M,b){let R;return M?b===null||b===Us||b===Mr?R=i.DEPTH24_STENCIL8:b===yi?R=i.DEPTH32F_STENCIL8:b===uo&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Us||b===Mr?R=i.DEPTH_COMPONENT24:b===yi?R=i.DEPTH_COMPONENT32F:b===uo&&(R=i.DEPTH_COMPONENT16),R}function L(M,b){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==Vn&&M.minFilter!==_i?Math.log2(Math.max(b.width,b.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?b.mipmaps.length:1}function A(M){let b=M.target;b.removeEventListener("dispose",A),U(b),b.isVideoTexture&&h.delete(b)}function P(M){let b=M.target;b.removeEventListener("dispose",P),w(b)}function U(M){let b=n.get(M);if(b.__webglInit===void 0)return;let R=M.source,st=d.get(R);if(st){let ct=st[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&S(M),Object.keys(st).length===0&&d.delete(R)}n.remove(M)}function S(M){let b=n.get(M);i.deleteTexture(b.__webglTexture);let R=M.source,st=d.get(R);delete st[b.__cacheKey],o.memory.textures--}function w(M){let b=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let ct=0;ct<b.__webglFramebuffer[st].length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[st][ct]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let R=M.textures;for(let st=0,ct=R.length;st<ct;st++){let it=n.get(R[st]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(R[st])}n.remove(M)}let D=0;function $(){D=0}function H(){let M=D;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),D+=1,M}function q(M){let b=[];return b.push(M.wrapS),b.push(M.wrapT),b.push(M.wrapR||0),b.push(M.magFilter),b.push(M.minFilter),b.push(M.anisotropy),b.push(M.internalFormat),b.push(M.format),b.push(M.type),b.push(M.generateMipmaps),b.push(M.premultiplyAlpha),b.push(M.flipY),b.push(M.unpackAlignment),b.push(M.colorSpace),b.join()}function T(M,b){let R=n.get(M);if(M.isVideoTexture&&_t(M),M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){let st=M.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(R,M,b);return}}e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+b)}function k(M,b){let R=n.get(M);if(M.version>0&&R.__version!==M.version){rt(R,M,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+b)}function W(M,b){let R=n.get(M);if(M.version>0&&R.__version!==M.version){rt(R,M,b);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+b)}function F(M,b){let R=n.get(M);if(M.version>0&&R.__version!==M.version){vt(R,M,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+b)}let O={[Vi]:i.REPEAT,[Ls]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},ht={[Vn]:i.NEAREST,[a0]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[_i]:i.LINEAR,[Pc]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},dt={[u0]:i.NEVER,[_0]:i.ALWAYS,[f0]:i.LESS,[sd]:i.LEQUAL,[d0]:i.EQUAL,[g0]:i.GEQUAL,[p0]:i.GREATER,[m0]:i.NOTEQUAL};function mt(M,b){if(b.type===yi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===_i||b.magFilter===Pc||b.magFilter===Go||b.magFilter===Ds||b.minFilter===_i||b.minFilter===Pc||b.minFilter===Go||b.minFilter===Ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,O[b.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,O[b.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,O[b.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ht[b.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vn||b.minFilter!==Go&&b.minFilter!==Ds||b.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Mt(M,b){let R=!1;M.__webglInit===void 0&&(M.__webglInit=!0,b.addEventListener("dispose",A));let st=b.source,ct=d.get(st);ct===void 0&&(ct={},d.set(st,ct));let it=q(b);if(it!==M.__cacheKey){ct[it]===void 0&&(ct[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),ct[it].usedTimes++;let wt=ct[M.__cacheKey];wt!==void 0&&(ct[M.__cacheKey].usedTimes--,wt.usedTimes===0&&S(b)),M.__cacheKey=it,M.__webglTexture=ct[it].texture}return R}function rt(M,b,R){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let ct=Mt(M,b),it=b.source;e.bindTexture(st,M.__webglTexture,i.TEXTURE0+R);let wt=n.get(it);if(it.version!==wt.__version||ct===!0){e.activeTexture(i.TEXTURE0+R);let yt=Se.getPrimaries(Se.workingColorSpace),gt=b.colorSpace===us?null:Se.getPrimaries(b.colorSpace),Ft=b.colorSpace===us||yt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let St=_(b.image,!1,s.maxTextureSize);St=Nt(b,St);let Vt=r.convert(b.format,b.colorSpace),Zt=r.convert(b.type),It=x(b.internalFormat,Vt,Zt,b.colorSpace,b.isVideoTexture);mt(st,b);let Ht,ie=b.mipmaps,te=b.isVideoTexture!==!0,le=wt.__version===void 0||ct===!0,et=it.dataReady,zt=L(b,St);if(b.isDepthTexture)It=y(b.format===Sr,b.type),le&&(te?e.texStorage2D(i.TEXTURE_2D,1,It,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,It,St.width,St.height,0,Vt,Zt,null));else if(b.isDataTexture)if(ie.length>0){te&&le&&e.texStorage2D(i.TEXTURE_2D,zt,It,ie[0].width,ie[0].height);for(let xt=0,bt=ie.length;xt<bt;xt++)Ht=ie[xt],te?et&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ht.width,Ht.height,Vt,Zt,Ht.data):e.texImage2D(i.TEXTURE_2D,xt,It,Ht.width,Ht.height,0,Vt,Zt,Ht.data);b.generateMipmaps=!1}else te?(le&&e.texStorage2D(i.TEXTURE_2D,zt,It,St.width,St.height),et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Vt,Zt,St.data)):e.texImage2D(i.TEXTURE_2D,0,It,St.width,St.height,0,Vt,Zt,St.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,It,ie[0].width,ie[0].height,St.depth);for(let xt=0,bt=ie.length;xt<bt;xt++)if(Ht=ie[xt],b.format!==Zn)if(Vt!==null)if(te){if(et)if(b.layerUpdates.size>0){let Wt=wf(Ht.width,Ht.height,b.format,b.type);for(let Xt of b.layerUpdates){let re=Ht.data.subarray(Xt*Wt/Ht.data.BYTES_PER_ELEMENT,(Xt+1)*Wt/Ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Xt,Ht.width,Ht.height,1,Vt,re)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Ht.width,Ht.height,St.depth,Vt,Ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,It,Ht.width,Ht.height,St.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Ht.width,Ht.height,St.depth,Vt,Zt,Ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,It,Ht.width,Ht.height,St.depth,0,Vt,Zt,Ht.data)}else{te&&le&&e.texStorage2D(i.TEXTURE_2D,zt,It,ie[0].width,ie[0].height);for(let xt=0,bt=ie.length;xt<bt;xt++)Ht=ie[xt],b.format!==Zn?Vt!==null?te?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Ht.width,Ht.height,Vt,Ht.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,It,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?et&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ht.width,Ht.height,Vt,Zt,Ht.data):e.texImage2D(i.TEXTURE_2D,xt,It,Ht.width,Ht.height,0,Vt,Zt,Ht.data)}else if(b.isDataArrayTexture)if(te){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,It,St.width,St.height,St.depth),et)if(b.layerUpdates.size>0){let xt=wf(St.width,St.height,b.format,b.type);for(let bt of b.layerUpdates){let Wt=St.data.subarray(bt*xt/St.data.BYTES_PER_ELEMENT,(bt+1)*xt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,St.width,St.height,1,Vt,Zt,Wt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Vt,Zt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,St.width,St.height,St.depth,0,Vt,Zt,St.data);else if(b.isData3DTexture)te?(le&&e.texStorage3D(i.TEXTURE_3D,zt,It,St.width,St.height,St.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Vt,Zt,St.data)):e.texImage3D(i.TEXTURE_3D,0,It,St.width,St.height,St.depth,0,Vt,Zt,St.data);else if(b.isFramebufferTexture){if(le)if(te)e.texStorage2D(i.TEXTURE_2D,zt,It,St.width,St.height);else{let xt=St.width,bt=St.height;for(let Wt=0;Wt<zt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,It,xt,bt,0,Vt,Zt,null),xt>>=1,bt>>=1}}else if(ie.length>0){if(te&&le){let xt=X(ie[0]);e.texStorage2D(i.TEXTURE_2D,zt,It,xt.width,xt.height)}for(let xt=0,bt=ie.length;xt<bt;xt++)Ht=ie[xt],te?et&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Vt,Zt,Ht):e.texImage2D(i.TEXTURE_2D,xt,It,Vt,Zt,Ht);b.generateMipmaps=!1}else if(te){if(le){let xt=X(St);e.texStorage2D(i.TEXTURE_2D,zt,It,xt.width,xt.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,Zt,St)}else e.texImage2D(i.TEXTURE_2D,0,It,Vt,Zt,St);m(b)&&p(st),wt.__version=it.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function vt(M,b,R){if(b.image.length!==6)return;let st=Mt(M,b),ct=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+R);let it=n.get(ct);if(ct.version!==it.__version||st===!0){e.activeTexture(i.TEXTURE0+R);let wt=Se.getPrimaries(Se.workingColorSpace),yt=b.colorSpace===us?null:Se.getPrimaries(b.colorSpace),gt=b.colorSpace===us||wt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ft=b.isCompressedTexture||b.image[0].isCompressedTexture,St=b.image[0]&&b.image[0].isDataTexture,Vt=[];for(let bt=0;bt<6;bt++)!Ft&&!St?Vt[bt]=_(b.image[bt],!0,s.maxCubemapSize):Vt[bt]=St?b.image[bt].image:b.image[bt],Vt[bt]=Nt(b,Vt[bt]);let Zt=Vt[0],It=r.convert(b.format,b.colorSpace),Ht=r.convert(b.type),ie=x(b.internalFormat,It,Ht,b.colorSpace),te=b.isVideoTexture!==!0,le=it.__version===void 0||st===!0,et=ct.dataReady,zt=L(b,Zt);mt(i.TEXTURE_CUBE_MAP,b);let xt;if(Ft){te&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ie,Zt.width,Zt.height);for(let bt=0;bt<6;bt++){xt=Vt[bt].mipmaps;for(let Wt=0;Wt<xt.length;Wt++){let Xt=xt[Wt];b.format!==Zn?It!==null?te?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Wt,0,0,Xt.width,Xt.height,It,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Wt,ie,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Wt,0,0,Xt.width,Xt.height,It,Ht,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Wt,ie,Xt.width,Xt.height,0,It,Ht,Xt.data)}}}else{if(xt=b.mipmaps,te&&le){xt.length>0&&zt++;let bt=X(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ie,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(St){te?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Vt[bt].width,Vt[bt].height,It,Ht,Vt[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ie,Vt[bt].width,Vt[bt].height,0,It,Ht,Vt[bt].data);for(let Wt=0;Wt<xt.length;Wt++){let re=xt[Wt].image[bt].image;te?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Wt+1,0,0,re.width,re.height,It,Ht,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Wt+1,ie,re.width,re.height,0,It,Ht,re.data)}}else{te?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,It,Ht,Vt[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ie,It,Ht,Vt[bt]);for(let Wt=0;Wt<xt.length;Wt++){let Xt=xt[Wt];te?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Wt+1,0,0,It,Ht,Xt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Wt+1,ie,It,Ht,Xt.image[bt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),it.__version=ct.version,b.onUpdate&&b.onUpdate(b)}M.__version=b.version}function Ut(M,b,R,st,ct,it){let wt=r.convert(R.format,R.colorSpace),yt=r.convert(R.type),gt=x(R.internalFormat,wt,yt,R.colorSpace),Ft=n.get(b),St=n.get(R);if(St.__renderTarget=b,!Ft.__hasExternalTextures){let Vt=Math.max(1,b.width>>it),Zt=Math.max(1,b.height>>it);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,it,gt,Vt,Zt,b.depth,0,wt,yt,null):e.texImage2D(ct,it,gt,Vt,Zt,0,wt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ct,St.__webglTexture,0,Z(b)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ct,St.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(M,b,R){if(i.bindRenderbuffer(i.RENDERBUFFER,M),b.depthBuffer){let st=b.depthTexture,ct=st&&st.isDepthTexture?st.type:null,it=y(b.stencilBuffer,ct),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=Z(b);ut(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,it,b.width,b.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,M)}else{let st=b.textures;for(let ct=0;ct<st.length;ct++){let it=st[ct],wt=r.convert(it.format,it.colorSpace),yt=r.convert(it.type),gt=x(it.internalFormat,wt,yt,it.colorSpace),Ft=Z(b);R&&ut(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,gt,b.width,b.height):ut(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(M,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(b.depthTexture);st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),T(b.depthTexture,0);let ct=st.__webglTexture,it=Z(b);if(b.depthTexture.format===gr)ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(b.depthTexture.format===Sr)ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function N(M){let b=n.get(M),R=M.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==M.depthTexture){let st=M.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",ct)};st.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=st}if(M.depthTexture&&!b.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,M)}else if(R){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[st],M,!1);else{let ct=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,M,!1);else{let st=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(M,b,R){let st=n.get(M);b!==void 0&&Ut(st.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&N(M)}function J(M){let b=M.texture,R=n.get(M),st=n.get(b);M.addEventListener("dispose",P);let ct=M.textures,it=M.isWebGLCubeRenderTarget===!0,wt=ct.length>1;if(wt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),it){R.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){R.__webglFramebuffer[yt]=[];for(let gt=0;gt<b.mipmaps.length;gt++)R.__webglFramebuffer[yt][gt]=i.createFramebuffer()}else R.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){R.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)R.__webglFramebuffer[yt]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(wt)for(let yt=0,gt=ct.length;yt<gt;yt++){let Ft=n.get(ct[yt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&ut(M)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let yt=0;yt<ct.length;yt++){let gt=ct[yt];R.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[yt]);let Ft=r.convert(gt.format,gt.colorSpace),St=r.convert(gt.type),Vt=x(gt.internalFormat,Ft,St,gt.colorSpace,M.isXRRenderTarget===!0),Zt=Z(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Vt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,R.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(R.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),mt(i.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Ut(R.__webglFramebuffer[yt][gt],M,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,gt);else Ut(R.__webglFramebuffer[yt],M,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let yt=0,gt=ct.length;yt<gt;yt++){let Ft=ct[yt],St=n.get(Ft);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),mt(i.TEXTURE_2D,Ft),Ut(R.__webglFramebuffer,M,Ft,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Ft)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(yt=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,st.__webglTexture),mt(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Ut(R.__webglFramebuffer[gt],M,b,i.COLOR_ATTACHMENT0,yt,gt);else Ut(R.__webglFramebuffer,M,b,i.COLOR_ATTACHMENT0,yt,0);m(b)&&p(yt),e.unbindTexture()}M.depthBuffer&&N(M)}function V(M){let b=M.textures;for(let R=0,st=b.length;R<st;R++){let ct=b[R];if(m(ct)){let it=v(M),wt=n.get(ct).__webglTexture;e.bindTexture(it,wt),p(it),e.unbindTexture()}}}let G=[],E=[];function tt(M){if(M.samples>0){if(ut(M)===!1){let b=M.textures,R=M.width,st=M.height,ct=i.COLOR_BUFFER_BIT,it=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(M),yt=b.length>1;if(yt)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Ft=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,R,st,0,0,R,st,ct,i.NEAREST),c===!0&&(G.length=0,E.length=0,G.push(i.COLOR_ATTACHMENT0+gt),M.depthBuffer&&M.resolveDepthBuffer===!1&&(G.push(it),E.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Ft=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){let b=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Z(M){return Math.min(s.maxSamples,M.samples)}function ut(M){let b=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(M){let b=o.render.frame;h.get(M)!==b&&(h.set(M,b),M.update())}function Nt(M,b){let R=M.colorSpace,st=M.format,ct=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||R!==Ur&&R!==us&&(Se.getTransfer(R)===Ne?(st!==Zn||ct!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),b}function X(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=$,this.setTexture2D=T,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=F,this.rebindTextures=K,this.setupRenderTarget=J,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=ut}function wy(i,t){function e(n,s=us){let r,o=Se.getTransfer(s);if(n===Hi)return i.UNSIGNED_BYTE;if(n===Bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return i.BYTE;if(n===Zf)return i.SHORT;if(n===uo)return i.UNSIGNED_SHORT;if(n===Fh)return i.INT;if(n===Us)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===To)return i.HALF_FLOAT;if(n===Jf)return i.ALPHA;if(n===jf)return i.RGB;if(n===Zn)return i.RGBA;if(n===Kf)return i.LUMINANCE;if(n===Qf)return i.LUMINANCE_ALPHA;if(n===gr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===td)return i.RED;if(n===kh)return i.RED_INTEGER;if(n===ed)return i.RG;if(n===Vh)return i.RG_INTEGER;if(n===Hh)return i.RGBA_INTEGER;if(n===xa||n===ba||n===Ma||n===Sa)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===El||n===Al||n===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Ol||n===Fl||n===Bl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nd||n===Yl||n===Zl||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var uh=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ct=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ey={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ey)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bi({vertexShader:Ay,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new fh,m=e.getContextAttributes(),p=null,v=null,x=[],y=[],L=new Pt,A=null,P=new sn;P.viewport=new Te;let U=new sn;U.viewport=new Te;let S=[P,U],w=new uh,D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let vt=x[rt];return vt===void 0&&(vt=new ao,x[rt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(rt){let vt=x[rt];return vt===void 0&&(vt=new ao,x[rt]=vt),vt.getGripSpace()},this.getHand=function(rt){let vt=x[rt];return vt===void 0&&(vt=new ao,x[rt]=vt),vt.getHandSpace()};function H(rt){let vt=y.indexOf(rt.inputSource);if(vt===-1)return;let Ut=x[vt];Ut!==void 0&&(Ut.update(rt.inputSource,rt.frame,l||o),Ut.dispatchEvent({type:rt.type,data:rt.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",T);for(let rt=0;rt<x.length;rt++){let vt=y[rt];vt!==null&&(y[rt]=null,x[rt].disconnect(vt))}D=null,$=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(rt){l=rt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",T),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Wi(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let vt=null,Ut=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?Sr:gr,Ut=m.stencil?Mr:Us);let Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Wi(d.textureWidth,d.textureHeight,{format:Zn,type:Hi,depthTexture:new Da(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function T(rt){for(let vt=0;vt<rt.removed.length;vt++){let Ut=rt.removed[vt],lt=y.indexOf(Ut);lt>=0&&(y[lt]=null,x[lt].disconnect(Ut))}for(let vt=0;vt<rt.added.length;vt++){let Ut=rt.added[vt],lt=y.indexOf(Ut);if(lt===-1){for(let N=0;N<x.length;N++)if(N>=y.length){y.push(Ut),lt=N;break}else if(y[N]===null){y[N]=Ut,lt=N;break}if(lt===-1)break}let Dt=x[lt];Dt&&Dt.connect(Ut)}}let k=new B,W=new B;function F(rt,vt,Ut){k.setFromMatrixPosition(vt.matrixWorld),W.setFromMatrixPosition(Ut.matrixWorld);let lt=k.distanceTo(W),Dt=vt.projectionMatrix.elements,N=Ut.projectionMatrix.elements,K=Dt[14]/(Dt[10]-1),J=Dt[14]/(Dt[10]+1),V=(Dt[9]+1)/Dt[5],G=(Dt[9]-1)/Dt[5],E=(Dt[8]-1)/Dt[0],tt=(N[8]+1)/N[0],Z=K*E,ut=K*tt,_t=lt/(-E+tt),Nt=_t*-E;if(vt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Nt),rt.translateZ(_t),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Dt[10]===-1)rt.projectionMatrix.copy(vt.projectionMatrix),rt.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let X=K+_t,M=J+_t,b=Z-Nt,R=ut+(lt-Nt),st=V*J/M*X,ct=G*J/M*X;rt.projectionMatrix.makePerspective(b,R,st,ct,X,M),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function O(rt,vt){vt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(vt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let vt=rt.near,Ut=rt.far;_.texture!==null&&(_.depthNear>0&&(vt=_.depthNear),_.depthFar>0&&(Ut=_.depthFar)),w.near=U.near=P.near=vt,w.far=U.far=P.far=Ut,(D!==w.near||$!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,$=w.far),P.layers.mask=rt.layers.mask|2,U.layers.mask=rt.layers.mask|4,w.layers.mask=P.layers.mask|U.layers.mask;let lt=rt.parent,Dt=w.cameras;O(w,lt);for(let N=0;N<Dt.length;N++)O(Dt[N],lt);Dt.length===2?F(w,P,U):w.projectionMatrix.copy(P.projectionMatrix),ht(rt,w,lt)};function ht(rt,vt,Ut){Ut===null?rt.matrix.copy(vt.matrixWorld):(rt.matrix.copy(Ut.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(vt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(vt.projectionMatrix),rt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=wr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(rt){c=rt,d!==null&&(d.fixedFoveation=rt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=rt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let dt=null;function mt(rt,vt){if(h=vt.getViewerPose(l||o),g=vt,h!==null){let Ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let lt=!1;Ut.length!==w.cameras.length&&(w.cameras.length=0,lt=!0);for(let N=0;N<Ut.length;N++){let K=Ut[N],J=null;if(f!==null)J=f.getViewport(K);else{let G=u.getViewSubImage(d,K);J=G.viewport,N===0&&(t.setRenderTargetTextures(v,G.colorTexture,d.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(v))}let V=S[N];V===void 0&&(V=new sn,V.layers.enable(N),V.viewport=new Te,S[N]=V),V.matrix.fromArray(K.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(K.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(J.x,J.y,J.width,J.height),N===0&&(w.matrix.copy(V.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),lt===!0&&w.cameras.push(V)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let N=u.getDepthInformation(Ut[0]);N&&N.isValid&&N.texture&&_.init(t,N,s.renderState)}}for(let Ut=0;Ut<x.length;Ut++){let lt=y[Ut],Dt=x[Ut];lt!==null&&Dt!==void 0&&Dt.update(lt,vt,l||o)}dt&&dt(rt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Mt=new ld;Mt.setAnimationLoop(mt),this.setAnimationLoop=function(rt){dt=rt},this.dispose=function(){}}},Rs=new $n,Ry=new pe;function Cy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,Rs.copy(y),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(Rs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Py(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let y=x.program;n.uniformBlockBinding(v,y)}function l(v,x){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let L=x.program;n.updateUBOMapping(v,L);let A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){let x=u();v.__bindingPointIndex=x;let y=i.createBuffer(),L=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],y=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,P=y.length;A<P;A++){let U=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,w=U.length;S<w;S++){let D=U[S];if(f(D,A,S,L)===!0){let $=D.__offset,H=Array.isArray(D.value)?D.value:[D.value],q=0;for(let T=0;T<H.length;T++){let k=H[T],W=_(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,$+q,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,q),q+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,y,L){let A=v.value,P=x+"_"+y;if(L[P]===void 0)return typeof A=="number"||typeof A=="boolean"?L[P]=A:L[P]=A.clone(),!0;{let U=L[P];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return L[P]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(v){let x=v.uniforms,y=0,L=16;for(let P=0,U=x.length;P<U;P++){let S=Array.isArray(x[P])?x[P]:[x[P]];for(let w=0,D=S.length;w<D;w++){let $=S[w],H=Array.isArray($.value)?$.value:[$.value];for(let q=0,T=H.length;q<T;q++){let k=H[q],W=_(k),F=y%L,O=F%W.boundary,ht=F+O;y+=O,ht!==0&&L-ht<W.storage&&(y+=L-ht),$.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=W.storage}}}let A=y%L;return A>0&&(y+=L-A),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ua=class{constructor(t={}){let{canvas:e=U0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=ri,this.toneMappingExposure=1;let y=this,L=!1,A=0,P=0,U=null,S=-1,w=null,D=new Te,$=new Te,H=null,q=new ae(0),T=0,k=e.width,W=e.height,F=1,O=null,ht=null,dt=new Te(0,0,k,W),mt=new Te(0,0,k,W),Mt=!1,rt=new mo,vt=!1,Ut=!1,lt=new pe,Dt=new pe,N=new B,K=new Te,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function G(){return U===null?F:1}let E=n;function tt(I,j){return e.getContext(I,j)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),E===null){let j="webgl2";if(E=tt(j,I),E===null)throw tt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Z,ut,_t,Nt,X,M,b,R,st,ct,it,wt,yt,gt,Ft,St,Vt,Zt,It,Ht,ie,te,le,et;function zt(){Z=new q1(E),Z.init(),te=new wy(E,Z),ut=new k1(E,Z,t,te),_t=new by(E,Z),ut.reverseDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),Nt=new $1(E),X=new cy,M=new Sy(E,Z,_t,X,ut,te,Nt),b=new H1(y),R=new X1(y),st=new nm(E),le=new B1(E,st),ct=new Y1(E,st,Nt,le),it=new j1(E,ct,st,Nt),It=new J1(E,ut,M),St=new V1(X),wt=new ay(y,b,R,Z,ut,le,St),yt=new Cy(y,X),gt=new hy,Ft=new gy(Z),Zt=new F1(y,b,R,_t,it,f,c),Vt=new vy(y,it,ut),et=new Py(E,Nt,ut,_t),Ht=new z1(E,Z,Nt),ie=new Z1(E,Z,Nt),Nt.programs=wt.programs,y.capabilities=ut,y.extensions=Z,y.properties=X,y.renderLists=gt,y.shadowMap=Vt,y.state=_t,y.info=Nt}zt();let xt=new dh(y,E);this.xr=xt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let I=Z.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Z.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(I){I!==void 0&&(F=I,this.setSize(k,W,!1))},this.getSize=function(I){return I.set(k,W)},this.setSize=function(I,j,ft=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,W=j,e.width=Math.floor(I*F),e.height=Math.floor(j*F),ft===!0&&(e.style.width=I+"px",e.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(k*F,W*F).floor()},this.setDrawingBufferSize=function(I,j,ft){k=I,W=j,F=ft,e.width=Math.floor(I*ft),e.height=Math.floor(j*ft),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(D)},this.getViewport=function(I){return I.copy(dt)},this.setViewport=function(I,j,ft,at){I.isVector4?dt.set(I.x,I.y,I.z,I.w):dt.set(I,j,ft,at),_t.viewport(D.copy(dt).multiplyScalar(F).round())},this.getScissor=function(I){return I.copy(mt)},this.setScissor=function(I,j,ft,at){I.isVector4?mt.set(I.x,I.y,I.z,I.w):mt.set(I,j,ft,at),_t.scissor($.copy(mt).multiplyScalar(F).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(I){_t.setScissorTest(Mt=I)},this.setOpaqueSort=function(I){O=I},this.setTransparentSort=function(I){ht=I},this.getClearColor=function(I){return I.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(I=!0,j=!0,ft=!0){let at=0;if(I){let Y=!1;if(U!==null){let At=U.texture.format;Y=At===Hh||At===Vh||At===kh}if(Y){let At=U.texture.type,Lt=At===Hi||At===Us||At===uo||At===Mr||At===Bh||At===zh,kt=Zt.getClearColor(),Gt=Zt.getClearAlpha(),ne=kt.r,se=kt.g,Yt=kt.b;Lt?(g[0]=ne,g[1]=se,g[2]=Yt,g[3]=Gt,E.clearBufferuiv(E.COLOR,0,g)):(_[0]=ne,_[1]=se,_[2]=Yt,_[3]=Gt,E.clearBufferiv(E.COLOR,0,_))}else at|=E.COLOR_BUFFER_BIT}j&&(at|=E.DEPTH_BUFFER_BIT),ft&&(at|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),gt.dispose(),Ft.dispose(),X.dispose(),b.dispose(),R.dispose(),it.dispose(),le.dispose(),et.dispose(),wt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",bs),xt.removeEventListener("sessionend",Ci),Dn.stop()};function bt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let I=Nt.autoReset,j=Vt.enabled,ft=Vt.autoUpdate,at=Vt.needsUpdate,Y=Vt.type;zt(),Nt.autoReset=I,Vt.enabled=j,Vt.autoUpdate=ft,Vt.needsUpdate=at,Vt.type=Y}function Xt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function re(I){let j=I.target;j.removeEventListener("dispose",re),Ce(j)}function Ce(I){Ge(I),X.remove(I)}function Ge(I){let j=X.get(I).programs;j!==void 0&&(j.forEach(function(ft){wt.releaseProgram(ft)}),I.isShaderMaterial&&wt.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ft,at,Y,At){j===null&&(j=J);let Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,kt=Et(I,j,ft,at,Y);_t.setMaterial(at,Lt);let Gt=ft.index,ne=1;if(at.wireframe===!0){if(Gt=ct.getWireframeAttribute(ft),Gt===void 0)return;ne=2}let se=ft.drawRange,Yt=ft.attributes.position,he=se.start*ne,De=(se.start+se.count)*ne;At!==null&&(he=Math.max(he,At.start*ne),De=Math.min(De,(At.start+At.count)*ne)),Gt!==null?(he=Math.max(he,0),De=Math.min(De,Gt.count)):Yt!=null&&(he=Math.max(he,0),De=Math.min(De,Yt.count));let Be=De-he;if(Be<0||Be===1/0)return;le.setup(Y,at,kt,ft,Gt);let Ee,xe=Ht;if(Gt!==null&&(Ee=st.get(Gt),xe=ie,xe.setIndex(Ee)),Y.isMesh)at.wireframe===!0?(_t.setLineWidth(at.wireframeLinewidth*G()),xe.setMode(E.LINES)):xe.setMode(E.TRIANGLES);else if(Y.isLine){let Kt=at.linewidth;Kt===void 0&&(Kt=1),_t.setLineWidth(Kt*G()),Y.isLineSegments?xe.setMode(E.LINES):Y.isLineLoop?xe.setMode(E.LINE_LOOP):xe.setMode(E.LINE_STRIP)}else Y.isPoints?xe.setMode(E.POINTS):Y.isSprite&&xe.setMode(E.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Kt=Y._multiDrawStarts,qn=Y._multiDrawCounts,ve=Y._multiDrawCount,bn=Gt?st.get(Gt).bytesPerElement:1,Pi=X.get(at).currentProgram.getUniforms();for(let un=0;un<ve;un++)Pi.setValue(E,"_gl_DrawID",un),xe.render(Kt[un]/bn,qn[un])}else if(Y.isInstancedMesh)xe.renderInstances(he,Be,Y.count);else if(ft.isInstancedBufferGeometry){let Kt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,qn=Math.min(ft.instanceCount,Kt);xe.renderInstances(he,Be,qn)}else xe.render(he,Be)};function fe(I,j,ft){I.transparent===!0&&I.side===be&&I.forceSinglePass===!1?(I.side=$e,I.needsUpdate=!0,ot(I,j,ft),I.side=ps,I.needsUpdate=!0,ot(I,j,ft),I.side=be):ot(I,j,ft)}this.compile=function(I,j,ft=null){ft===null&&(ft=I),p=Ft.get(ft),p.init(j),x.push(p),ft.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),I!==ft&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let at=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Lt=0;Lt<At.length;Lt++){let kt=At[Lt];fe(kt,ft,Y),at.add(kt)}else fe(At,ft,Y),at.add(At)}),x.pop(),p=null,at},this.compileAsync=function(I,j,ft=null){let at=this.compile(I,j,ft);return new Promise(Y=>{function At(){if(at.forEach(function(Lt){X.get(Lt).currentProgram.isReady()&&at.delete(Lt)}),at.size===0){Y(I);return}setTimeout(At,10)}Z.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let En=null;function Ln(I){En&&En(I)}function bs(){Dn.stop()}function Ci(){Dn.start()}let Dn=new ld;Dn.setAnimationLoop(Ln),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(I){En=I,xt.setAnimationLoop(I),I===null?Dn.stop():Dn.start()},xt.addEventListener("sessionstart",bs),xt.addEventListener("sessionend",Ci),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(j),j=xt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,j,U),p=Ft.get(I,x.length),p.init(j),x.push(p),Dt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),rt.setFromProjectionMatrix(Dt),Ut=this.localClippingEnabled,vt=St.init(this.clippingPlanes,Ut),m=gt.get(I,v.length),m.init(),v.push(m),xt.enabled===!0&&xt.isPresenting===!0){let At=y.xr.getDepthSensingMesh();At!==null&&gn(At,j,-1/0,y.sortObjects)}gn(I,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(O,ht),V=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,V&&Zt.addToRenderList(m,I),this.info.render.frame++,vt===!0&&St.beginShadows();let ft=p.state.shadowsArray;Vt.render(ft,I,j),vt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=m.opaque,Y=m.transmissive;if(p.setupLights(),j.isArrayCamera){let At=j.cameras;if(Y.length>0)for(let Lt=0,kt=At.length;Lt<kt;Lt++){let Gt=At[Lt];ss(at,Y,I,Gt)}V&&Zt.render(I);for(let Lt=0,kt=At.length;Lt<kt;Lt++){let Gt=At[Lt];Ze(m,I,Gt,Gt.viewport)}}else Y.length>0&&ss(at,Y,I,j),V&&Zt.render(I),Ze(m,I,j);U!==null&&(M.updateMultisampleRenderTarget(U),M.updateRenderTargetMipmap(U)),I.isScene===!0&&I.onAfterRender(y,I,j),le.resetDefaultState(),S=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],vt===!0&&St.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function gn(I,j,ft,at){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ft=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||rt.intersectsSprite(I)){at&&K.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Dt);let Lt=it.update(I),kt=I.material;kt.visible&&m.push(I,Lt,kt,ft,K.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||rt.intersectsObject(I))){let Lt=it.update(I),kt=I.material;if(at&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),K.copy(I.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),K.copy(Lt.boundingSphere.center)),K.applyMatrix4(I.matrixWorld).applyMatrix4(Dt)),Array.isArray(kt)){let Gt=Lt.groups;for(let ne=0,se=Gt.length;ne<se;ne++){let Yt=Gt[ne],he=kt[Yt.materialIndex];he&&he.visible&&m.push(I,Lt,he,ft,K.z,Yt)}}else kt.visible&&m.push(I,Lt,kt,ft,K.z,null)}}let At=I.children;for(let Lt=0,kt=At.length;Lt<kt;Lt++)gn(At[Lt],j,ft,at)}function Ze(I,j,ft,at){let Y=I.opaque,At=I.transmissive,Lt=I.transparent;p.setupLightsView(ft),vt===!0&&St.setGlobalState(y.clippingPlanes,ft),at&&_t.viewport(D.copy(at)),Y.length>0&&mi(Y,j,ft),At.length>0&&mi(At,j,ft),Lt.length>0&&mi(Lt,j,ft),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ss(I,j,ft,at){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new Wi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?To:Hi,minFilter:Ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let At=p.state.transmissionRenderTarget[at.id],Lt=at.viewport||D;At.setSize(Lt.z,Lt.w);let kt=y.getRenderTarget();y.setRenderTarget(At),y.getClearColor(q),T=y.getClearAlpha(),T<1&&y.setClearColor(16777215,.5),y.clear(),V&&Zt.render(ft);let Gt=y.toneMapping;y.toneMapping=ri;let ne=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),vt===!0&&St.setGlobalState(y.clippingPlanes,at),mi(I,ft,at),M.updateMultisampleRenderTarget(At),M.updateRenderTargetMipmap(At),Z.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Yt=0,he=j.length;Yt<he;Yt++){let De=j[Yt],Be=De.object,Ee=De.geometry,xe=De.material,Kt=De.group;if(xe.side===be&&Be.layers.test(at.layers)){let qn=xe.side;xe.side=$e,xe.needsUpdate=!0,C(Be,ft,at,Ee,xe,Kt),xe.side=qn,xe.needsUpdate=!0,se=!0}}se===!0&&(M.updateMultisampleRenderTarget(At),M.updateRenderTargetMipmap(At))}y.setRenderTarget(kt),y.setClearColor(q,T),ne!==void 0&&(at.viewport=ne),y.toneMapping=Gt}function mi(I,j,ft){let at=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,At=I.length;Y<At;Y++){let Lt=I[Y],kt=Lt.object,Gt=Lt.geometry,ne=at===null?Lt.material:at,se=Lt.group;kt.layers.test(ft.layers)&&C(kt,j,ft,Gt,ne,se)}}function C(I,j,ft,at,Y,At){I.onBeforeRender(y,j,ft,at,Y,At),I.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(y,j,ft,at,I,At),Y.transparent===!0&&Y.side===be&&Y.forceSinglePass===!1?(Y.side=$e,Y.needsUpdate=!0,y.renderBufferDirect(ft,j,at,Y,I,At),Y.side=ps,Y.needsUpdate=!0,y.renderBufferDirect(ft,j,at,Y,I,At),Y.side=be):y.renderBufferDirect(ft,j,at,Y,I,At),I.onAfterRender(y,j,ft,at,Y,At)}function ot(I,j,ft){j.isScene!==!0&&(j=J);let at=X.get(I),Y=p.state.lights,At=p.state.shadowsArray,Lt=Y.state.version,kt=wt.getParameters(I,Y.state,At,j,ft),Gt=wt.getProgramCacheKey(kt),ne=at.programs;at.environment=I.isMeshStandardMaterial?j.environment:null,at.fog=j.fog,at.envMap=(I.isMeshStandardMaterial?R:b).get(I.envMap||at.environment),at.envMapRotation=at.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,ne===void 0&&(I.addEventListener("dispose",re),ne=new Map,at.programs=ne);let se=ne.get(Gt);if(se!==void 0){if(at.currentProgram===se&&at.lightsStateVersion===Lt)return nt(I,kt),se}else kt.uniforms=wt.getUniforms(I),I.onBeforeCompile(kt,y),se=wt.acquireProgram(kt,Gt),ne.set(Gt,se),at.uniforms=kt.uniforms;let Yt=at.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Yt.clippingPlanes=St.uniform),nt(I,kt),at.needsLights=Jt(I),at.lightsStateVersion=Lt,at.needsLights&&(Yt.ambientLightColor.value=Y.state.ambient,Yt.lightProbe.value=Y.state.probe,Yt.directionalLights.value=Y.state.directional,Yt.directionalLightShadows.value=Y.state.directionalShadow,Yt.spotLights.value=Y.state.spot,Yt.spotLightShadows.value=Y.state.spotShadow,Yt.rectAreaLights.value=Y.state.rectArea,Yt.ltc_1.value=Y.state.rectAreaLTC1,Yt.ltc_2.value=Y.state.rectAreaLTC2,Yt.pointLights.value=Y.state.point,Yt.pointLightShadows.value=Y.state.pointShadow,Yt.hemisphereLights.value=Y.state.hemi,Yt.directionalShadowMap.value=Y.state.directionalShadowMap,Yt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Yt.spotShadowMap.value=Y.state.spotShadowMap,Yt.spotLightMatrix.value=Y.state.spotLightMatrix,Yt.spotLightMap.value=Y.state.spotLightMap,Yt.pointShadowMap.value=Y.state.pointShadowMap,Yt.pointShadowMatrix.value=Y.state.pointShadowMatrix),at.currentProgram=se,at.uniformsList=null,se}function Q(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=yr.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function nt(I,j){let ft=X.get(I);ft.outputColorSpace=j.outputColorSpace,ft.batching=j.batching,ft.batchingColor=j.batchingColor,ft.instancing=j.instancing,ft.instancingColor=j.instancingColor,ft.instancingMorph=j.instancingMorph,ft.skinning=j.skinning,ft.morphTargets=j.morphTargets,ft.morphNormals=j.morphNormals,ft.morphColors=j.morphColors,ft.morphTargetsCount=j.morphTargetsCount,ft.numClippingPlanes=j.numClippingPlanes,ft.numIntersection=j.numClipIntersection,ft.vertexAlphas=j.vertexAlphas,ft.vertexTangents=j.vertexTangents,ft.toneMapping=j.toneMapping}function Et(I,j,ft,at,Y){j.isScene!==!0&&(j=J),M.resetTextureUnits();let At=j.fog,Lt=at.isMeshStandardMaterial?j.environment:null,kt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ur,Gt=(at.isMeshStandardMaterial?R:b).get(at.envMap||Lt),ne=at.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,se=!!ft.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Yt=!!ft.morphAttributes.position,he=!!ft.morphAttributes.normal,De=!!ft.morphAttributes.color,Be=ri;at.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Be=y.toneMapping);let Ee=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,xe=Ee!==void 0?Ee.length:0,Kt=X.get(at),qn=p.state.lights;if(vt===!0&&(Ut===!0||I!==w)){let Bt=I===w&&at.id===S;St.setState(at,I,Bt)}let ve=!1;at.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==qn.state.version||Kt.outputColorSpace!==kt||Y.isBatchedMesh&&Kt.batching===!1||!Y.isBatchedMesh&&Kt.batching===!0||Y.isBatchedMesh&&Kt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Kt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Kt.instancing===!1||!Y.isInstancedMesh&&Kt.instancing===!0||Y.isSkinnedMesh&&Kt.skinning===!1||!Y.isSkinnedMesh&&Kt.skinning===!0||Y.isInstancedMesh&&Kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Kt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Kt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Kt.instancingMorph===!1&&Y.morphTexture!==null||Kt.envMap!==Gt||at.fog===!0&&Kt.fog!==At||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==St.numPlanes||Kt.numIntersection!==St.numIntersection)||Kt.vertexAlphas!==ne||Kt.vertexTangents!==se||Kt.morphTargets!==Yt||Kt.morphNormals!==he||Kt.morphColors!==De||Kt.toneMapping!==Be||Kt.morphTargetsCount!==xe)&&(ve=!0):(ve=!0,Kt.__version=at.version);let bn=Kt.currentProgram;ve===!0&&(bn=ot(at,j,Y));let Pi=!1,un=!1,Ms=!1,Ue=bn.getUniforms(),z=Kt.uniforms;if(_t.useProgram(bn.program)&&(Pi=!0,un=!0,Ms=!0),at.id!==S&&(S=at.id,un=!0),Pi||w!==I){_t.buffers.depth.getReversed()?(lt.copy(I.projectionMatrix),O0(lt),F0(lt),Ue.setValue(E,"projectionMatrix",lt)):Ue.setValue(E,"projectionMatrix",I.projectionMatrix),Ue.setValue(E,"viewMatrix",I.matrixWorldInverse);let jt=Ue.map.cameraPosition;jt!==void 0&&jt.setValue(E,N.setFromMatrixPosition(I.matrixWorld)),ut.logarithmicDepthBuffer&&Ue.setValue(E,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ue.setValue(E,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,un=!0,Ms=!0)}if(Y.isSkinnedMesh){Ue.setOptional(E,Y,"bindMatrix"),Ue.setOptional(E,Y,"bindMatrixInverse");let Bt=Y.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Ue.setValue(E,"boneTexture",Bt.boneTexture,M))}Y.isBatchedMesh&&(Ue.setOptional(E,Y,"batchingTexture"),Ue.setValue(E,"batchingTexture",Y._matricesTexture,M),Ue.setOptional(E,Y,"batchingIdTexture"),Ue.setValue(E,"batchingIdTexture",Y._indirectTexture,M),Ue.setOptional(E,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ue.setValue(E,"batchingColorTexture",Y._colorsTexture,M));let Tt=ft.morphAttributes;if((Tt.position!==void 0||Tt.normal!==void 0||Tt.color!==void 0)&&It.update(Y,ft,bn),(un||Kt.receiveShadow!==Y.receiveShadow)&&(Kt.receiveShadow=Y.receiveShadow,Ue.setValue(E,"receiveShadow",Y.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(z.envMap.value=Gt,z.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&j.environment!==null&&(z.envMapIntensity.value=j.environmentIntensity),un&&(Ue.setValue(E,"toneMappingExposure",y.toneMappingExposure),Kt.needsLights&&Ot(z,Ms),At&&at.fog===!0&&yt.refreshFogUniforms(z,At),yt.refreshMaterialUniforms(z,at,F,W,p.state.transmissionRenderTarget[I.id]),yr.upload(E,Q(Kt),z,M)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(yr.upload(E,Q(Kt),z,M),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ue.setValue(E,"center",Y.center),Ue.setValue(E,"modelViewMatrix",Y.modelViewMatrix),Ue.setValue(E,"normalMatrix",Y.normalMatrix),Ue.setValue(E,"modelMatrix",Y.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Bt=at.uniformsGroups;for(let jt=0,Ae=Bt.length;jt<Ae;jt++){let fn=Bt[jt];et.update(fn,bn),et.bind(fn,bn)}}return bn}function Ot(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Jt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,j,ft){X.get(I.texture).__webglTexture=j,X.get(I.depthTexture).__webglTexture=ft;let at=X.get(I);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=ft===void 0,at.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,j){let ft=X.get(I);ft.__webglFramebuffer=j,ft.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ft=0){U=I,A=j,P=ft;let at=!0,Y=null,At=!1,Lt=!1;if(I){let Gt=X.get(I);if(Gt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(E.FRAMEBUFFER,null),at=!1;else if(Gt.__webglFramebuffer===void 0)M.setupRenderTarget(I);else if(Gt.__hasExternalTextures)M.rebindTextures(I,X.get(I.texture).__webglTexture,X.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Yt=I.depthTexture;if(Gt.__boundDepthTexture!==Yt){if(Yt!==null&&X.has(Yt)&&(I.width!==Yt.image.width||I.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(I)}}let ne=I.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Lt=!0);let se=X.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(se[j])?Y=se[j][ft]:Y=se[j],At=!0):I.samples>0&&M.useMultisampledRTT(I)===!1?Y=X.get(I).__webglMultisampledFramebuffer:Array.isArray(se)?Y=se[ft]:Y=se,D.copy(I.viewport),$.copy(I.scissor),H=I.scissorTest}else D.copy(dt).multiplyScalar(F).floor(),$.copy(mt).multiplyScalar(F).floor(),H=Mt;if(_t.bindFramebuffer(E.FRAMEBUFFER,Y)&&at&&_t.drawBuffers(I,Y),_t.viewport(D),_t.scissor($),_t.setScissorTest(H),At){let Gt=X.get(I.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+j,Gt.__webglTexture,ft)}else if(Lt){let Gt=X.get(I.texture),ne=j||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Gt.__webglTexture,ft||0,ne)}S=-1},this.readRenderTargetPixels=function(I,j,ft,at,Y,At,Lt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=X.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),kt){_t.bindFramebuffer(E.FRAMEBUFFER,kt);try{let Gt=I.texture,ne=Gt.format,se=Gt.type;if(!ut.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-at&&ft>=0&&ft<=I.height-Y&&E.readPixels(j,ft,at,Y,te.convert(ne),te.convert(se),At)}finally{let Gt=U!==null?X.get(U).__webglFramebuffer:null;_t.bindFramebuffer(E.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(I,j,ft,at,Y,At,Lt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=X.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),kt){let Gt=I.texture,ne=Gt.format,se=Gt.type;if(!ut.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=I.width-at&&ft>=0&&ft<=I.height-Y){_t.bindFramebuffer(E.FRAMEBUFFER,kt);let Yt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Yt),E.bufferData(E.PIXEL_PACK_BUFFER,At.byteLength,E.STREAM_READ),E.readPixels(j,ft,at,Y,te.convert(ne),te.convert(se),0);let he=U!==null?X.get(U).__webglFramebuffer:null;_t.bindFramebuffer(E.FRAMEBUFFER,he);let De=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await N0(E,De,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Yt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,At),E.deleteBuffer(Yt),E.deleteSync(De),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,j=null,ft=0){I.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1]);let at=Math.pow(2,-ft),Y=Math.floor(I.image.width*at),At=Math.floor(I.image.height*at),Lt=j!==null?j.x:0,kt=j!==null?j.y:0;M.setTexture2D(I,0),E.copyTexSubImage2D(E.TEXTURE_2D,ft,0,0,Lt,kt,Y,At),_t.unbindTexture()},this.copyTextureToTexture=function(I,j,ft=null,at=null,Y=0){I.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,I=arguments[1],j=arguments[2],Y=arguments[3]||0,ft=null);let At,Lt,kt,Gt,ne,se,Yt,he,De,Be=I.isCompressedTexture?I.mipmaps[Y]:I.image;ft!==null?(At=ft.max.x-ft.min.x,Lt=ft.max.y-ft.min.y,kt=ft.isBox3?ft.max.z-ft.min.z:1,Gt=ft.min.x,ne=ft.min.y,se=ft.isBox3?ft.min.z:0):(At=Be.width,Lt=Be.height,kt=Be.depth||1,Gt=0,ne=0,se=0),at!==null?(Yt=at.x,he=at.y,De=at.z):(Yt=0,he=0,De=0);let Ee=te.convert(j.format),xe=te.convert(j.type),Kt;j.isData3DTexture?(M.setTexture3D(j,0),Kt=E.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(M.setTexture2DArray(j,0),Kt=E.TEXTURE_2D_ARRAY):(M.setTexture2D(j,0),Kt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,j.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,j.unpackAlignment);let qn=E.getParameter(E.UNPACK_ROW_LENGTH),ve=E.getParameter(E.UNPACK_IMAGE_HEIGHT),bn=E.getParameter(E.UNPACK_SKIP_PIXELS),Pi=E.getParameter(E.UNPACK_SKIP_ROWS),un=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Be.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Be.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Gt),E.pixelStorei(E.UNPACK_SKIP_ROWS,ne),E.pixelStorei(E.UNPACK_SKIP_IMAGES,se);let Ms=I.isDataArrayTexture||I.isData3DTexture,Ue=j.isDataArrayTexture||j.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let z=X.get(I),Tt=X.get(j),Bt=X.get(z.__renderTarget),jt=X.get(Tt.__renderTarget);_t.bindFramebuffer(E.READ_FRAMEBUFFER,Bt.__webglFramebuffer),_t.bindFramebuffer(E.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Ae=0;Ae<kt;Ae++)Ms&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,X.get(I).__webglTexture,Y,se+Ae),I.isDepthTexture?(Ue&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,X.get(j).__webglTexture,Y,De+Ae),E.blitFramebuffer(Gt,ne,At,Lt,Yt,he,At,Lt,E.DEPTH_BUFFER_BIT,E.NEAREST)):Ue?E.copyTexSubImage3D(Kt,Y,Yt,he,De+Ae,Gt,ne,At,Lt):E.copyTexSubImage2D(Kt,Y,Yt,he,De+Ae,Gt,ne,At,Lt);_t.bindFramebuffer(E.READ_FRAMEBUFFER,null),_t.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Ue?I.isDataTexture||I.isData3DTexture?E.texSubImage3D(Kt,Y,Yt,he,De,At,Lt,kt,Ee,xe,Be.data):j.isCompressedArrayTexture?E.compressedTexSubImage3D(Kt,Y,Yt,he,De,At,Lt,kt,Ee,Be.data):E.texSubImage3D(Kt,Y,Yt,he,De,At,Lt,kt,Ee,xe,Be):I.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Y,Yt,he,At,Lt,Ee,xe,Be.data):I.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Y,Yt,he,Be.width,Be.height,Ee,Be.data):E.texSubImage2D(E.TEXTURE_2D,Y,Yt,he,At,Lt,Ee,xe,Be);E.pixelStorei(E.UNPACK_ROW_LENGTH,qn),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ve),E.pixelStorei(E.UNPACK_SKIP_PIXELS,bn),E.pixelStorei(E.UNPACK_SKIP_ROWS,Pi),E.pixelStorei(E.UNPACK_SKIP_IMAGES,un),Y===0&&j.generateMipmaps&&E.generateMipmap(Kt),_t.unbindTexture()},this.copyTextureToTexture3D=function(I,j,ft=null,at=null,Y=0){return I.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,at=arguments[1]||null,I=arguments[2],j=arguments[3],Y=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,j,ft,at,Y)},this.initRenderTarget=function(I){X.get(I).__webglFramebuffer===void 0&&M.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?M.setTextureCube(I,0):I.isData3DTexture?M.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?M.setTexture2DArray(I,0):M.setTexture2D(I,0),_t.unbindTexture()},this.resetState=function(){A=0,P=0,U=null,_t.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Rr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new B,go=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qi=class extends xi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lr,Qr=new B,hr=new B,ur=new B,fr=new Pt,to=new Pt,pd=new pe,ha=new B,eo=new B,ua=new B,Ef=new Pt,sl=new Pt,Af=new Pt,gs=class extends nn{constructor(t=new qi){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Na(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new go(n,3,0,!1)),lr.setAttribute("uv",new go(n,2,3,!1))}this.geometry=lr,this.material=t,this.center=new Pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fa(ha.set(-.5,-.5,0),ur,o,hr,s,r),fa(eo.set(.5,-.5,0),ur,o,hr,s,r),fa(ua.set(.5,.5,0),ur,o,hr,s,r),Ef.set(0,0),sl.set(1,0),Af.set(1,1);let a=t.ray.intersectTriangle(ha,eo,ua,!1,Qr);if(a===null&&(fa(eo.set(-.5,.5,0),ur,o,hr,s,r),sl.set(0,1),a=t.ray.intersectTriangle(ha,ua,eo,!1,Qr),a===null))return;let c=t.ray.origin.distanceTo(Qr);c<t.near||c>t.far||e.push({distance:c,point:Qr.clone(),uv:fs.getInterpolation(Qr,ha,eo,ua,Ef,sl,Af,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function fa(i,t,e,n,s,r){fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(to.x=r*fr.x-s*fr.y,to.y=s*fr.x+r*fr.y):to.copy(fr),i.copy(t),i.x+=to.x,i.y+=to.y,i.applyMatrix4(pd)}var Tf=new B,Rf=new Te,Cf=new Te,Iy=new B,Pf=new pe,da=new B,rl=new ms,If=new pe,ol=new vi,Ns=class extends Rt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ms),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(s),t.ray.intersectsSphere(rl)!==!1&&(If.copy(s).invert(),ol.copy(t.ray).applyMatrix4(If),!(this.boundingBox!==null&&ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ol)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Rf.fromBufferAttribute(s.attributes.skinIndex,t),Cf.fromBufferAttribute(s.attributes.skinWeight,t),Tf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Cf.getComponent(r);if(o!==0){let a=Rf.getComponent(r);Pf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Iy.copy(Tf).applyMatrix4(Pf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},_o=class extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ph=class extends _n{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Vn,h=Vn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lf=new pe,Ly=new pe,Oa=class i{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ly;Lf.multiplyMatrices(a,e[r]),Lf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ph(e,t,t,Zn,yi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _o),this.bones.push(o),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var yo=class extends xi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Df=new pe,mh=new vi,pa=new ms,ma=new B,Fa=class extends nn{constructor(t=new Me,e=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Df.copy(s).invert(),mh.copy(t.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);ma.fromBufferAttribute(u,m),Uf(ma,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)ma.fromBufferAttribute(u,g),Uf(ma,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uf(i,t,e,n,s,r,o){let a=mh.distanceSqToPoint(i);if(a<e){let c=new B;mh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var an=class extends _n{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Pt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],o=[],a=new B,c=new pe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(en(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(en(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},vo=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gh=class extends vo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ga=new B,al=new Xh,cl=new Xh,ll=new Xh,jn=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),l=ga);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),al.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),cl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),ll.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(al.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),cl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ll.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(al.calc(c),cl.calc(c),ll.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Dy(i,t){let e=1-i;return e*e*t}function Uy(i,t){return 2*(1-i)*i*t}function Ny(i,t){return i*i*t}function co(i,t,e,n){return Dy(i,t)+Uy(i,e)+Ny(i,n)}function Oy(i,t){let e=1-i;return e*e*e*t}function Fy(i,t){let e=1-i;return 3*e*e*i*t}function By(i,t){return 3*(1-i)*i*i*t}function zy(i,t){return i*i*i*t}function lo(i,t,e,n,s){return Oy(i,t)+Fy(i,e)+By(i,n)+zy(i,s)}var Ba=class extends Jn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_h=class extends Jn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y),lo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends Jn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yh=class extends Jn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Jn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(co(t,s.x,r.x,o.x),co(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Jn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(co(t,s.x,r.x,o.x),co(t,s.y,r.y,o.y),co(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,c.x,l.x,h.x,u.x),Nf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Ga=Object.freeze({__proto__:null,ArcCurve:gh,CatmullRomCurve3:jn,CubicBezierCurve:Ba,CubicBezierCurve3:_h,EllipseCurve:vo,LineCurve:za,LineCurve3:yh,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Va,SplineCurve:Ha}),vh=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ga[s.type]().fromJSON(s))}return this}},Cr=class extends vh{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ka(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ba(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new vo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wa=class i extends Me{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new B,d=new Pt,f=new B,g=new B,_=new B,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){let x=n+v*h*s,y=Math.sin(x),L=Math.cos(x);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*y,u.y=t[A].y,u.z=t[A].x*L,o.push(u.x,u.y,u.z),d.x=v/e,d.y=A/(t.length-1),a.push(d.x,d.y);let P=c[3*A+0]*y,U=c[3*A+1],S=c[3*A+0]*L;l.push(P,U,S)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let y=x+v*t.length,L=y,A=y+t.length,P=y+t.length+1,U=y+1;r.push(L,A,U),r.push(P,U,A)}this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("uv",new me(a,2)),this.setAttribute("normal",new me(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pr=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new Pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Mi=class extends Cr{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cr().fromJSON(s))}return this}},ky={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=md(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=Xy(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return xo(r,o,e,a,c,f,0),o}};function md(i,t,e,n,s){let r,o;if(s===n2(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Of(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Of(r,i[r],i[r+1],o);return o&&ec(o,o.next)&&(Mo(o),o=o.next),o}function Os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ec(e,e.next)||We(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jy(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Hy(i,n,s,r):Vy(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Mo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Gy(Os(i),t,e),xo(i,t,e,n,s,r,2)):o===2&&Wy(i,t,e,n,s,r):xo(Os(i),t,e,n,s,r,1);break}}}function Vy(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&pr(s,a,r,c,o,l,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=xh(f,g,t,e,n),v=xh(_,m,t,e,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&pr(a,h,c,u,l,d,x.x,x.y)&&We(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&pr(a,h,c,u,l,d,y.x,y.y)&&We(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&pr(a,h,c,u,l,d,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&pr(a,h,c,u,l,d,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ec(s,r)&&gd(s,n,n.next,r)&&bo(s,r)&&bo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Mo(n),Mo(n.next),n=i=r),n=n.next}while(n!==i);return Os(n)}function Wy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qy(o,a)){let c=_d(o,a);o=Os(o,o.next),c=Os(c,c.next),xo(o,t,e,n,s,r,0),xo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xy(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=md(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Ky(l));for(s.sort(qy),r=0;r<s.length;r++)e=Yy(s[r],e);return e}function qy(i,t){return i.x-t.x}function Yy(i,t){let e=Zy(i,t);if(!e)return t;let n=_d(e,i);return Os(n,n.next),Os(e,e.next)}function Zy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&pr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),bo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&$y(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function $y(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Jy(i,t,e,n){let s=i;do s.z===0&&(s.z=xh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jy(s)}function jy(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function xh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ky(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!t2(i,t)&&(bo(i,t)&&bo(t,i)&&e2(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||ec(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ec(i,t){return i.x===t.x&&i.y===t.y}function gd(i,t,e,n){let s=ya(We(i,t,e)),r=ya(We(i,t,n)),o=ya(We(e,n,i)),a=ya(We(e,n,t));return!!(s!==r&&o!==a||s===0&&_a(i,e,t)||r===0&&_a(i,n,t)||o===0&&_a(e,i,n)||a===0&&_a(e,t,n))}function _a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ya(i){return i>0?1:i<0?-1:0}function t2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function bo(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function e2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _d(i,t){let e=new bh(i.i,i.x,i.y),n=new bh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Of(i,t,e,n){let s=new bh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ho=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ff(t),Bf(n,t);let o=t.length;e.forEach(Ff);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Bf(n,e[c]);let a=ky.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ff(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Yi=class i extends Me{constructor(t=new Mi([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:i2,x,y=!1,L,A,P,U;p&&(x=p.getSpacedPoints(h),y=!0,d=!1,L=p.computeFrenetFrames(h,!1),A=new B,P=new B,U=new B),d||(m=0,f=0,g=0,_=0);let S=a.extractPoints(l),w=S.shape,D=S.holes;if(!ho.isClockWise(w)){w=w.reverse();for(let V=0,G=D.length;V<G;V++){let E=D[V];ho.isClockWise(E)&&(D[V]=E.reverse())}}let H=ho.triangulateShape(w,D),q=w;for(let V=0,G=D.length;V<G;V++){let E=D[V];w=w.concat(E)}function T(V,G,E){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(G,E)}let k=w.length,W=H.length;function F(V,G,E){let tt,Z,ut,_t=V.x-G.x,Nt=V.y-G.y,X=E.x-V.x,M=E.y-V.y,b=_t*_t+Nt*Nt,R=_t*M-Nt*X;if(Math.abs(R)>Number.EPSILON){let st=Math.sqrt(b),ct=Math.sqrt(X*X+M*M),it=G.x-Nt/st,wt=G.y+_t/st,yt=E.x-M/ct,gt=E.y+X/ct,Ft=((yt-it)*M-(gt-wt)*X)/(_t*M-Nt*X);tt=it+_t*Ft-V.x,Z=wt+Nt*Ft-V.y;let St=tt*tt+Z*Z;if(St<=2)return new Pt(tt,Z);ut=Math.sqrt(St/2)}else{let st=!1;_t>Number.EPSILON?X>Number.EPSILON&&(st=!0):_t<-Number.EPSILON?X<-Number.EPSILON&&(st=!0):Math.sign(Nt)===Math.sign(M)&&(st=!0),st?(tt=-Nt,Z=_t,ut=Math.sqrt(b)):(tt=_t,Z=Nt,ut=Math.sqrt(b/2))}return new Pt(tt/ut,Z/ut)}let O=[];for(let V=0,G=q.length,E=G-1,tt=V+1;V<G;V++,E++,tt++)E===G&&(E=0),tt===G&&(tt=0),O[V]=F(q[V],q[E],q[tt]);let ht=[],dt,mt=O.concat();for(let V=0,G=D.length;V<G;V++){let E=D[V];dt=[];for(let tt=0,Z=E.length,ut=Z-1,_t=tt+1;tt<Z;tt++,ut++,_t++)ut===Z&&(ut=0),_t===Z&&(_t=0),dt[tt]=F(E[tt],E[ut],E[_t]);ht.push(dt),mt=mt.concat(dt)}for(let V=0;V<m;V++){let G=V/m,E=f*Math.cos(G*Math.PI/2),tt=g*Math.sin(G*Math.PI/2)+_;for(let Z=0,ut=q.length;Z<ut;Z++){let _t=T(q[Z],O[Z],tt);lt(_t.x,_t.y,-E)}for(let Z=0,ut=D.length;Z<ut;Z++){let _t=D[Z];dt=ht[Z];for(let Nt=0,X=_t.length;Nt<X;Nt++){let M=T(_t[Nt],dt[Nt],tt);lt(M.x,M.y,-E)}}}let Mt=g+_;for(let V=0;V<k;V++){let G=d?T(w[V],mt[V],Mt):w[V];y?(P.copy(L.normals[0]).multiplyScalar(G.x),A.copy(L.binormals[0]).multiplyScalar(G.y),U.copy(x[0]).add(P).add(A),lt(U.x,U.y,U.z)):lt(G.x,G.y,0)}for(let V=1;V<=h;V++)for(let G=0;G<k;G++){let E=d?T(w[G],mt[G],Mt):w[G];y?(P.copy(L.normals[V]).multiplyScalar(E.x),A.copy(L.binormals[V]).multiplyScalar(E.y),U.copy(x[V]).add(P).add(A),lt(U.x,U.y,U.z)):lt(E.x,E.y,u/h*V)}for(let V=m-1;V>=0;V--){let G=V/m,E=f*Math.cos(G*Math.PI/2),tt=g*Math.sin(G*Math.PI/2)+_;for(let Z=0,ut=q.length;Z<ut;Z++){let _t=T(q[Z],O[Z],tt);lt(_t.x,_t.y,u+E)}for(let Z=0,ut=D.length;Z<ut;Z++){let _t=D[Z];dt=ht[Z];for(let Nt=0,X=_t.length;Nt<X;Nt++){let M=T(_t[Nt],dt[Nt],tt);y?lt(M.x,M.y+x[h-1].y,x[h-1].x+E):lt(M.x,M.y,u+E)}}}rt(),vt();function rt(){let V=s.length/3;if(d){let G=0,E=k*G;for(let tt=0;tt<W;tt++){let Z=H[tt];Dt(Z[2]+E,Z[1]+E,Z[0]+E)}G=h+m*2,E=k*G;for(let tt=0;tt<W;tt++){let Z=H[tt];Dt(Z[0]+E,Z[1]+E,Z[2]+E)}}else{for(let G=0;G<W;G++){let E=H[G];Dt(E[2],E[1],E[0])}for(let G=0;G<W;G++){let E=H[G];Dt(E[0]+k*h,E[1]+k*h,E[2]+k*h)}}n.addGroup(V,s.length/3-V,0)}function vt(){let V=s.length/3,G=0;Ut(q,G),G+=q.length;for(let E=0,tt=D.length;E<tt;E++){let Z=D[E];Ut(Z,G),G+=Z.length}n.addGroup(V,s.length/3-V,1)}function Ut(V,G){let E=V.length;for(;--E>=0;){let tt=E,Z=E-1;Z<0&&(Z=V.length-1);for(let ut=0,_t=h+m*2;ut<_t;ut++){let Nt=k*ut,X=k*(ut+1),M=G+tt+Nt,b=G+Z+Nt,R=G+Z+X,st=G+tt+X;N(M,b,R,st)}}}function lt(V,G,E){c.push(V),c.push(G),c.push(E)}function Dt(V,G,E){K(V),K(G),K(E);let tt=s.length/3,Z=v.generateTopUV(n,s,tt-3,tt-2,tt-1);J(Z[0]),J(Z[1]),J(Z[2])}function N(V,G,E,tt){K(V),K(G),K(tt),K(G),K(E),K(tt);let Z=s.length/3,ut=v.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);J(ut[0]),J(ut[1]),J(ut[3]),J(ut[1]),J(ut[2]),J(ut[3])}function K(V){s.push(c[V*3+0]),s.push(c[V*3+1]),s.push(c[V*3+2])}function J(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return s2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ga[s.type]().fromJSON(s)),new i(n,t.options)}},i2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Pt(r,o),new Pt(a,c),new Pt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Pt(o,1-c),new Pt(l,1-u),new Pt(d,1-g),new Pt(_,1-p)]:[new Pt(a,1-c),new Pt(h,1-u),new Pt(f,1-g),new Pt(m,1-p)]}};function s2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ke=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,d=new B,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],x=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+y,1-x),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let x=h[p][v+1],y=h[p][v],L=h[p+1][v],A=h[p+1][v+1];(p!==0||o>0)&&f.push(x,y,A),(p!==n-1||c<Math.PI)&&f.push(y,L,A)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ai=class i extends Me{constructor(t=new Va(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new Pt,h=new B,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),p()}function m(x){h=t.getPointAt(x/e,h);let y=o.normals[x],L=o.binormals[x];for(let A=0;A<=s;A++){let P=A/s*Math.PI*2,U=Math.sin(P),S=-Math.cos(P);c.x=S*y.x+U*L.x,c.y=S*y.y+U*L.y,c.z=S*y.z+U*L.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){let L=(s+1)*(x-1)+(y-1),A=(s+1)*x+(y-1),P=(s+1)*x+y,U=(s+1)*(x-1)+y;g.push(L,A,U),g.push(A,P,U)}}function v(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)l.x=x/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var So=class extends xi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ae(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var mn=class extends xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hn=class extends mn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function va(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function r2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends Ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=t,a=2*e-n;break;case Pu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cu:o=t,c=2*n-e;break;case Pu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+v*o[l+L]+x*o[c+L]+y*o[u+L];return r}},Sh=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},wh=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&r2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ic,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Jl;var Fs=class extends ci{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Ea;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends ci{};Eh.prototype.ValueTypeName="color";var Ah=class extends ci{};Ah.prototype.ValueTypeName="number";var Th=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Je.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xa=class extends ci{InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends ci{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Ea;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends ci{};Rh.prototype.ValueTypeName="vector";var zf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ch=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},o2=new Ch,wo=class{constructor(t){this.manager=t!==void 0?t:o2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ph=class extends wo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=zf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=fo("img");function c(){h(),zf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var qa=class extends wo{constructor(t){super(t)}load(t,e,n,s){let r=new _n,o=new Ph(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Lr=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ya=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hl=new pe,kf=new B,Vf=new B,Eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mo,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ih=class extends Eo{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=wr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Za=class extends Lr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Hf=new pe,no=new B,ul=new B,Lh=class extends Eo{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),no.setFromMatrixPosition(t.matrixWorld),n.position.copy(no),ul.copy(n.position),ul.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ul),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),Hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf)}},Zi=class extends Lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Dh=class extends Eo{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Dh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qh="\\[\\]\\.:\\/",a2=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",c2="[^"+qh.replace("\\.","")+"]",l2=/((?:WC+[\/:])*)/.source.replace("WC",Yh),h2=/(WCOD+)?/.source.replace("WCOD",c2),u2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),f2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),d2=new RegExp("^"+l2+h2+u2+f2+"$"),p2=["material","materials","bones","map"],Uh=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a2,"")}static parseTrackName(t){let e=d2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Uh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var Gf=new pe,Dr=class{constructor(t,e,n=0,s=1/0){this.ray=new vi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(t,e=!0,n=[]){return Nh(t,this,n,e),n.sort(Wf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nh(t[s],this,n,e);return n.sort(Wf),n}};function Wf(i,t){return i.distance-t.distance}function Nh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nh(r[o],t,e,!0)}}var Ao=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(en(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ja=class extends Gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var yd={type:"change"},$h={type:"start"},xd={type:"end"},nc=new vi,vd=new Rn,m2=Math.cos(70*rd.DEG2RAD),cn=new B,Nn=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zh=1e-6,ic=class extends Ja{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zs.ROTATE,MIDDLE:zs.DOLLY,RIGHT:zs.PAN},this.touches={ONE:ks.ROTATE,TWO:ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Je,this._lastTargetPosition=new B,this._quat=new Je().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ao,this._sphericalDelta=new Ao,this._scale=1,this._panOffset=new B,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new B,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_2.bind(this),this._onPointerDown=g2.bind(this),this._onPointerUp=y2.bind(this),this._onContextMenu=E2.bind(this),this._onMouseWheel=b2.bind(this),this._onKeyDown=M2.bind(this),this._onTouchStart=S2.bind(this),this._onTouchMove=w2.bind(this),this._onMouseDown=v2.bind(this),this._onMouseMove=x2.bind(this),this._interceptControlDown=A2.bind(this),this._interceptControlUp=T2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yd),this.update(),this.state=Oe.NONE}update(t=null){let e=this.object.position;cn.copy(e).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),e.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=cn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<m2?this.object.lookAt(this.target):(vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(vd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zh||this._lastTargetPosition.distanceToSquared(this.target)>Zh?(this.dispatchEvent(yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Nn/60*this.autoRotateSpeed*t:Nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){cn.setFromMatrixColumn(e,0),cn.multiplyScalar(-t),this._panOffset.add(cn)}_panUp(t,e){this.screenSpacePanning===!0?cn.setFromMatrixColumn(e,1):(cn.setFromMatrixColumn(e,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(t),this._panOffset.add(cn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;cn.copy(s).sub(this.target);let r=cn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function g2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function _2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function y2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xd),this.state=Oe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function v2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Oe.DOLLY;break;case zs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Oe.ROTATE}break;case zs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent($h)}function x2(i){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function b2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(i.preventDefault(),this.dispatchEvent($h),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xd))}function M2(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function S2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ks.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Oe.TOUCH_ROTATE;break;case ks.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Oe.TOUCH_DOLLY_PAN;break;case ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent($h)}function w2(i){switch(this._trackPointer(i),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Oe.NONE}}function E2(i){this.enabled!==!1&&i.preventDefault()}function A2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function T2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sc=class extends Rr{constructor(){super();let t=new Xi;t.deleteAttribute("uv");let e=new mn({side:$e}),n=new mn,s=new Zi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Rt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Rt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Rt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Rt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Rt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Rt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Rt(t,Or(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Rt(t,Or(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Rt(t,Or(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new Rt(t,Or(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new Rt(t,Or(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Rt(t,Or(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Or(i){let t=new Ie;return t.color.setScalar(i),t}function bd(i){let t=new Ua({canvas:i,antialias:!0,alpha:!0});t.shadowMap.enabled=!0,t.shadowMap.type=ja,t.toneMapping=ri;let e=new Rr,n=new sn(24,1,.8,60),s=()=>{let l=new Tr(t);e.environment?.dispose(),e.environment=l.fromScene(new sc,.04).texture,l.dispose()};s(),e.environmentIntensity=.3;let r=new $a(16775924,.8);r.position.set(-1.9,6.2,3.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-2.2,near:1,far:14}),r.shadow.radius=9,r.shadow.bias=-4e-4,r.shadow.normalBias=.02,r.target.position.set(0,1.1,0);let o=new Rt(new Pr(6,48),new So({color:8016432,opacity:.15}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0;let a=new Rt(new Pr(16,48),new So({color:5912600,opacity:.24}));a.rotation.x=-Math.PI/2,a.position.y=-.162,a.receiveShadow=!0,a.visible=!1,e.add(a);let c=new Ya(16777215,15527640,1.84);return e.add(r,r.target,c,o,R2()),{r:t,s:e,c:n,k:r,f:o,env:s,big(){o.visible=!1,e.children.at(-1).visible=!1,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.position.set(1.6,7.5,6),r.target.position.set(0,.6,0),r.shadow.radius=5,r.intensity=1,c.intensity=1.5,c.color.set(16776178),c.groundColor.set(15785144),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0},mood(l,h,u){this.big();let d=r.shadow.camera;if(t.toneMapping=l?Oh:ri,t.toneMappingExposure=l?1.02:1,l){let f=h<0,g=h>0&&h<1,_=(m,p,v,x)=>f?x:g?p:h?v:m;Object.assign(d,{left:-6.4,right:6.4,top:6.4,bottom:-6.4,near:1,far:26}),d.updateProjectionMatrix(),r.position.set(..._([8.4,7.6,3.3],[9.8,5.4,2.4],[6.2,8.2,6.6],[6.4,7.4,7.6])),r.target.position.set(0,.4,0),r.color.set(_(16773334,16754792,9348840,16769988)),r.intensity=_(3.1,2.7,.3,1.75),r.shadow.radius=4,c.color.set(_(15331327,15123407,9410500,14673658)),c.groundColor.set(_(13806460,11959640,7033160,14464140)),c.intensity=_(.86,.74,u?1.12:.8,1.3),e.environmentIntensity=_(.34,.22,.16,.36)}else r.color.set(h?12174578:16775924),r.intensity=h?.22:1,c.intensity=h?.62:1.5,h&&(c.color.set(11187430),c.groundColor.set(9072496)),e.environmentIntensity=h?.12:.3;r.shadow.map?.dispose(),r.shadow.map=null,a.visible=!1,a.material.opacity=h===1||h===!0?.1:.24}}}function R2(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(110,70,40,.42)"),e.addColorStop(.5,"rgba(110,70,40,.2)"),e.addColorStop(1,"rgba(110,70,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Rt(new Pr(.62,40),new Ie({map:new an(i),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.004,n.scale.y=.62,n}var{hypot:Ro,min:Po,max:Co,abs:Jh,exp:C2}=Math,jh={head:{y:1.8,rx:.795,up:.75,dn:.675,rz:.7},torso:{y:.65,rx:.47,up:.64,dn:.4,rz:.355},arm:{a:[.29,1.075,0],b:[.628,.757,.03],ra:.155,rb:.128},leg:{a:[.25,.44,0],b:[.262,.178,.025],ra:.195,rb:.172}},li=(i,t,e,n,s,r)=>{let o=Ro(i/n,t/s,e/r),a=Ro(i/n/n,t/s/s,e/r/r);return a<1e-6?-Po(n,s,r):o*(o-1)/a},Md=(i,t,e,{a:n,b:s,ra:r,rb:o})=>{let a=s[0]-n[0],c=s[1]-n[1],l=s[2]-n[2],h=i-n[0],u=t-n[1],d=e-n[2],f=Co(0,Po(1,(h*a+u*c+d*l)/(a*a+c*c+l*l)));return Ro(h-a*f,u-c*f,d-l*f)-(r+(o-r)*f)},Si=(i,t,e)=>{let n=Co(e-Jh(i-t),0)/e;return Po(i,t)-n*n*e*.25};function Sd(i,t,e,n){let s=i.head,r=i.torso,o=Jh(t),a=li(t,e-s.y,n,s.rx,e>s.y?s.up:s.dn,s.rz);if(i.puff){let[c,l,h,u,d,f]=i.puff;a=Si(a,li(o-c,e-l,n-h,u,d,f),.1)}return[a,li(t,e-r.y,n,r.rx,e>r.y?r.up:r.dn,r.rz),Md(o,e,n,i.arm),Md(o,e,n,i.leg)]}function $i(i,t,e,n){let[s,r,o,a]=Sd(i,t,e,n);return Si(Si(Si(r,a,.09),o,.12),s,.085)}function Vs(i,t,e,n,s){return s.set($i(i,t+.0015,e,n)-$i(i,t-.0015,e,n),$i(i,t,e+.0015,n)-$i(i,t,e-.0015,n),$i(i,t,e,n+.0015)-$i(i,t,e,n-.0015)),s.normalize()}function wd(i,t,e){let n=1.2;for(let s=0;s<60;s++){let r=$i(i,t,e,n);if(n-=r*.8,Jh(r)<1e-5)break}return n}var Kh=[["root",null,[0,0,0]],["hip","root",[0,.46,0]],["chest","hip",[0,.8,0]],["head","chest",[0,1.24,0]],["armL","chest",[.33,1.07,0]],["armR","chest",[-.33,1.07,0]],["legL","hip",[.245,.42,0]],["legR","hip",[-.245,.42,0]]];function Ed(i,t,e,n){let s=e.map(g=>Math.ceil(g/n)),r=s[0]+1,o=s[1]+1,a=new Float32Array(r*o*(s[2]+1)),c=(g,_,m)=>g+r*(_+o*m);for(let g=0;g<=s[2];g++)for(let _=0;_<o;_++)for(let m=0;m<r;m++)a[c(m,_,g)]=i(t[0]+m*n,t[1]+_*n,t[2]+g*n);let l=new Int32Array(a.length).fill(-1),h=[],u=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let g=0;g<s[2];g++)for(let _=0;_<s[1];_++)for(let m=0;m<s[0];m++){let p=[];for(let A=0;A<8;A++)p.push(a[c(m+(A&1),_+(A>>1&1),g+(A>>2))]);let v=0,x=0,y=0,L=0;for(let[A,P]of u)if(p[A]<0!=p[P]<0){let U=p[A]/(p[A]-p[P]);x+=(A&1)+((P&1)-(A&1))*U,y+=(A>>1&1)+((P>>1&1)-(A>>1&1))*U,L+=(A>>2)+((P>>2)-(A>>2))*U,v++}v&&(l[c(m,_,g)]=h.length/3,h.push(t[0]+(m+x/v)*n,t[1]+(_+y/v)*n,t[2]+(g+L/v)*n))}let d=[],f=(g,_,m,p,v)=>v?d.push(g,m,_,_,m,p):d.push(g,_,m,_,p,m);for(let g=1;g<s[2];g++)for(let _=1;_<s[1];_++)for(let m=1;m<s[0];m++){let p=a[c(m,_,g)]<0;p!==a[c(m+1,_,g)]<0&&f(l[c(m,_-1,g-1)],l[c(m,_,g-1)],l[c(m,_-1,g)],l[c(m,_,g)],!p),p!==a[c(m,_+1,g)]<0&&f(l[c(m-1,_,g-1)],l[c(m,_,g-1)],l[c(m-1,_,g)],l[c(m,_,g)],p),p!==a[c(m,_,g+1)]<0&&f(l[c(m-1,_-1,g)],l[c(m,_-1,g)],l[c(m-1,_,g)],l[c(m,_,g)],!p)}return{pos:h,ix:d}}function wi(i,t,e,n,s){let{pos:r,ix:o}=Ed(i,t,e,n),a=r.length/3,c=new Float32Array(r.length),l=new Float32Array(r.length),h=n*.05,u=(f,g,_)=>[i(f+h,g,_)-i(f-h,g,_),i(f,g+h,_)-i(f,g-h,_),i(f,g,_+h)-i(f,g,_-h)];for(let f=0;f<a;f++){let g=r[f*3],_=r[f*3+1],m=r[f*3+2],p;for(let x=0;x<3;x++){let y=i(g,_,m);p=u(g,_,m);let L=Ro(...p)||1,A=Co(-n,Po(n,y*2*h/L))/L;g-=p[0]*A,_-=p[1]*A,m-=p[2]*A}p=u(g,_,m);let v=Ro(...p)||1;r[f*3]=g,r[f*3+1]=_,r[f*3+2]=m,c.set(p.map(x=>x/v),f*3),l.set(s(g,_,m,p[2]/v),f*3)}let d=new Me;return d.setAttribute("position",new _e(new Float32Array(r),3)),d.setAttribute("normal",new _e(c,3)),d.setAttribute("color",new _e(l,3)),d.setIndex(o),d}function Ad(i,t=.03){let{pos:e,ix:n}=Ed((u,d,f)=>$i(i,u,d,f),[-.95,-.06,-.8],[1.9,2.68,1.6],t),s=e.length/3,r=new Float32Array(s*3),o=new Uint16Array(s*4),a=new Float32Array(s*4),c=new B,l=new Float64Array(8);for(let u=0;u<s;u++){let d=e[u*3],f=e[u*3+1],g=e[u*3+2];for(let S=0;S<4;S++){let w=$i(i,d,f,g);Vs(i,d,f,g,c),d-=c.x*w,f-=c.y*w,g-=c.z*w}e[u*3]=d,e[u*3+1]=f,e[u*3+2]=g,Vs(i,d,f,g,c),r.set([c.x,c.y,c.z],u*3);let[_,m,p,v]=Sd(i,d,f,g),x=S=>C2(-Co(S,0)/.045),y=Co(0,Po(1,(f-.42)/.45)),L=x(m),A=d>0;l.fill(0),l[3]=x(_),l[1]=L*(1-y),l[2]=L*y,l[A?4:5]=x(p),l[A?6:7]=x(v);let P=[...l.keys()].sort((S,w)=>l[w]-l[S]).slice(0,4),U=P.reduce((S,w)=>S+l[w],0);P.forEach((S,w)=>{o[u*4+w]=S,a[u*4+w]=l[S]/U})}let h=new Me;return h.setAttribute("position",new _e(new Float32Array(e),3)),h.setAttribute("normal",new _e(r,3)),h.setAttribute("skinIndex",new Er(o,4)),h.setAttribute("skinWeight",new _e(a,4)),h.setIndex(n),h}var{hypot:Gn,max:hi,min:Br,abs:Cd,sin:Ai,cos:Fr,PI:Ei}=Math;var Qh={ear:"round",tail:"bear",er:[.6,2.385,.235,.145]},tu={ear:"round",tail:"ham",er:[.6,2.42,.245,.13],puff:[.6,1.5,.1,.285,.265,.32],chk:[.6,1.545]},eu={ear:"long",tail:"rab"},nu={ear:"cat",nose:"cat",tail:"cat"},iu={beak:1,b:["#f8f8f6",.64,.345,.39]},su={wool:1},ru={"jolly-green":{leaf:1,c:"#c1df96"},"bear-darkbrown":{...Qh,c:"#66422b",in:"#8d6248",m:"#ae8a72",dark:1,ln:"#2a1408",lt:"#23100a"},"bear-honey":{...Qh,c:"#e8b462",in:"#b88628",m:"#f6eac6",b:["#f6eac6",.73,.29,.33]},"bear-white":{...Qh,c:"#f5f4f0",in:"#f3d9da"},"cat-black":{...nu,c:"#2a2a2b",in:"#7a4356",dark:1,ln:"#a39c98",lt:"#cfc6c0",wh:"#8d8d8d"},"cat-orange":{...nu,c:"#eda455",in:"#f3a09c",st:"#965a2a",wh:"#fff4e2"},"cat-white":{...nu,c:"#f5f5f2",in:"#f4b0b6",wh:"#a2a2a2"},"dog-black":{ear:"cat",nose:"dog",tail:"curl",c:"#2d2c2b",in:"#f0e0bd",b:["#f4e8d4",.59,.335,.5],dark:1,ln:"#6d4a38",lt:"#cdbfae"},"dog-brown":{ear:"flop",nose:"only",tail:"twist",c:"#b07a4d",ec:"#a5703f"},"dog-cream":{ear:"flop",nose:"dog",tail:"fluff",c:"#f5e7d2",ec:"#f0dcbd"},"hamster-gray":{...tu,c:"#a3a29f",oc:"#6c6a68",in:"#eda5ad",pc:"#c8c7c5",b:["#c8c7c5",.63,.335,.375]},"hamster-tan":{...tu,c:"#ddb287",in:"#e9aaaa",b:["#f5e9d8",.63,.335,.375]},"hamster-white":{...tu,c:"#f6f6f4",in:"#f7d6d7"},"penguin-navy":{...iu,c:"#27436d",dark:1,lt:"#d5dceb"},"penguin-pink":{...iu,c:"#f5c0c4"},"penguin-sky":{...iu,c:"#9bc2e2"},"rabbit-brown":{...eu,c:"#d1a883",in:"#f0adb0",b:["#f3dfc6",.68,.3,.35]},"rabbit-gray":{...eu,c:"#bcbdba",in:"#edb0b6",b:["#d4d4d2",.68,.3,.35]},"rabbit-pink":{...eu,c:"#f6dfe1",in:"#f1acb8"},"sheep-gray":{...su,c:"#a09f9d",face:"#f6e8d5",ec:"#93928f"},"sheep-pink":{...su,c:"#f3bcc3",face:"#f6e8d5",ec:"#f4c3c6"},"sheep-white":{...su,c:"#f6f5f1",face:"#f5e6d2",ec:"#f5e8d6"},"iromaru-rainbow":{ear:"iro",c:"#fcefd8",ey:"#6e2e22",ln:"#7a3428",eye:[.285,1.735],smile:1,curl:1}},Kn=i=>new ae(i).toArray(),Ji=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),ji=(i,t,e)=>{let n=hi(0,Br(1,(e-i)/(t-i)));return n*n*(3-2*n)},Io=(i={})=>new Hn({color:16777215,vertexColors:!0,roughness:.58,clearcoat:.14,clearcoatRoughness:.45,...i}),Hs={w:1.9,h:2.7,y:-.06};function Pd(i){if(!i.b&&!i.m&&!i.st&&!i.pc&&!i.face&&!i.smile)return null;let t=360,e=Hs.w*t,n=Hs.h*t,s=document.createElement("canvas");s.width=e*2,s.height=n;let r=s.getContext("2d");r.fillStyle=i.c,r.fillRect(0,0,e*2,n);let o=(h,u)=>{r.save(),r.beginPath(),r.rect(h*e,0,e,n),r.clip(),r.setTransform(t,0,0,-t,(h+.5)*e,n+Hs.y*t),u(),r.restore()},a=(h,u,d,f,g,_=.012)=>{r.save(),r.filter=_&&"filter"in r?`blur(${_*t}px)`:"none",r.fillStyle=g,r.beginPath(),r.ellipse(h,u,d,f,0,0,7),r.fill(),r.restore()},c=(h,u,d,f,g,_=0)=>{r.fillStyle=i.st,r.beginPath();let m=14,p=[],v=[];for(let x=0;x<=m;x++){let y=x/m,L=1-y,A=(h+d)/2,P=(u+f)/2+_,U=L*L*h+2*L*y*A+y*y*d,S=L*L*u+2*L*y*P+y*y*f,w=2*L*(A-h)+2*y*(d-A),D=2*L*(P-u)+2*y*(f-P),$=Gn(w,D)||1,H=g/2*Math.pow(hi(0,1-Math.pow(y,3)),.6);p.push([U-D/$*H,S+w/$*H]),v.unshift([U+D/$*H,S-w/$*H])}p.concat(v).forEach((x,y)=>y?r.lineTo(...x):r.moveTo(...x)),r.closePath(),r.fill()};if(o(0,()=>{if(i.face&&a(0,1.7,.8,.57,i.face,0),i.pc)for(let h of[-1,1])a(.66*h,1.5,.27,.27,i.pc,.02);if(i.b&&a(0,i.b[1],i.b[2],i.b[3],i.b[0]),i.m&&a(0,1.585,.235,.18,i.m),i.smile)for(let h of[-1,1]){a(.5*h,1.575,.145,.115,"#f9bd9c",.004),r.strokeStyle="#ee8468",r.lineWidth=.018,r.lineCap="round";for(let u of[-.055,0,.055])r.beginPath(),r.moveTo(.5*h+u-.018,1.545),r.lineTo(.5*h+u+.018,1.605),r.stroke()}}),i.st)for(let h of[0,1])o(h,()=>{for(let[u,d,f]of[[-.2,2.2,.115],[0,2.13,.125],[.2,2.2,.115]])c(u*1.12,2.68,u,d,f);for(let u of[-1,1]){for(let[d,f,g]of[[1.98,.17,.085],[1.8,.22,.095],[1.62,.18,.085]])(!h||d!==1.62)&&c(u*.9,d-.01,u*(.8-f),d+.015,g);for(let[d,f,g]of[[.72,.24,.08],[.55,.22,.08],[.36,.27,.075],[.19,.27,.07]])c(u*.56,d-.02,u*f,d,g);for(let[d,f]of[[.97,.1],[.86,.1]])c(u*.72,d-.1,u*(.42+f*.2),d+.02,.06)}if(h)for(let u of[1.02,.84,.66,.48])c(-.02,u,.3,u+.03,.085),c(.02,u,-.3,u+.03,.085);else for(let[u,d]of[[1.03,.27],[.91,.21]])c(-.02,u-.025,d,u+.02,.06,-.01),c(.02,u-.025,-d,u+.02,.06,-.01)});let l=new an(s);return l.colorSpace=ke,l.anisotropy=4,l}var Td=(i,t,e,n=.55)=>(s,r,o)=>{let a=li(s,r,o,i,t,e),c=li(s,r*1+t*.06,o-e*1.05,i*.72,t*.78,e*n*1.6);return-Si(-a,c,e*.5)},Rd=(i,t,e)=>{let n=1e9,s=1;for(let r=0;r<3;r++){let[o,a]=e[r],[c,l]=e[(r+1)%3],h=c-o,u=l-a,d=hi(0,Br(1,((i-o)*h+(t-a)*u)/(h*h+u*u)));n=Br(n,Gn(i-o-h*d,t-a-u*d)),h*(t-a)-u*(i-o)<0&&(s=-1)}return-s*n};function P2(i,t,e,n,s,r){let a=Math.round(256*e/t),c=document.createElement("canvas");c.width=256,c.height=a;let l=c.getContext("2d"),h=256/2/(t*1.2);l.fillStyle=s,l.fillRect(0,0,256,a),l.translate(256/2,a/2),l.scale(h,-a/2/(e*1.2)),l.lineCap="round",l.lineWidth=.088,r.forEach((_,m)=>{let p=[.085,.105,.105,.085][m],v=[.02,0,-.01,-.03][m]*n,x=.255-m*.155;l.strokeStyle=_,l.beginPath(),l.moveTo(v-p,x+p*.22*n),l.lineTo(v+p,x-p*.22*n),l.stroke()});let u=i.attributes.position,d=i.attributes.normal,f=[];for(let _=0;_<u.count;_++){let m=u.getX(_)/(t*1.2),p=u.getY(_)/(e*1.2);if(d.getZ(_)<.05){let v=hi(1,.9/(Gn(m,p)||1));m*=v,p*=v}f.push(m/2+.5,p/2+.5)}i.setAttribute("uv",new _e(new Float32Array(f),2));let g=new an(c);g.colorSpace=ke,g.anisotropy=4,i.userData.m=Io({map:g})}function I2(i){let t=Kn(i.oc||i.c),e=Kn(i.in||i.c),n=Kn(i.ec||i.c),s=[],r=Io(),o=(a,c,l,h,u)=>{let d=new Ct,f=new Rt(c,r);return f.castShadow=f.receiveShadow=!0,d.position.set(l[0]*a,l[1],l[2]),f.position.set(h[0]*a,h[1],h[2]),d.add(f),d.userData={s:a,k:u},s.push(d),f};for(let a of[-1,1]){if(i.ear==="round"){let[c,l,h,u]=i.er,d=wi(Td(h,h,h*.48),[-h*1.2,-h*1.2,-h*.7],[h*2.4,h*2.4,h*1.4],.016,(g,_,m,p)=>Ji(t,e,p>.1?1-ji(u-.012,u+.012,Gn(g,_+h*.1)):0));o(a,d,[c*.86,l-.16,-.02],[c*.14,.16,0],.05).rotation.set(-.08,a*.18,0)}if(i.ear==="cat"){let c=[[-.27,-.17],[.165,-.27],[.135,.31]],l=[[-.13,-.12],[.085,-.17],[.095,.19]],h=(f,g,_)=>{let m=hi(0,Br(1,(g+.2)/.5)),p=.055,v=Gn(hi(Rd(f*a,g,c)+p,0),hi(Cd(_+.05*m)-(.085*(1-m)+.012),0))-p,x=li(f*a-.035,g+.05,_-.13+.05*m,.17,.27,.1);return-Si(-v,x,.03)},u=wi(h,[-.38,-.38,-.24],[.76,.8,.46],.014,(f,g,_,m)=>Ji(t,e,m>.15?1-ji(-.012,.012,Rd(f*a,g,l)):0));o(a,u,[.42,2.3,0],[.03,.11,.02],.05).rotation.set(-.04,a*.2,-a*.04)}if(i.ear==="long"||i.ear==="iro"){let c=i.ear==="iro",[l,h,u]=c?[.285,.5,.125]:[.185,.43,.1],d=wi(Td(l,h,u,.45),[-l*1.15,-h*1.1,-u*1.4],[l*2.3,h*2.2,u*2.8],c?.018:.015,(g,_,m,p)=>c?[1,1,1]:p<.1?t:Ji(t,e,1-ji(.9,1.08,Gn(g/(l*.52),(_+.06)/(h*.7)))));c&&P2(d,l,h,a,i.c,a<0?["#f9525c","#ff9128","#ffd21c","#9ac81e"]:["#2fc4b4","#4db6fb","#3b77da","#ad66d2"]);let f=o(a,d,c?[.31,2.4,-.02]:[.3,2.42,-.02],[c?.09:.085,h*.84,0],.06);c&&(f.material=d.userData.m),f.rotation.set(-.05,a*.1,-a*(c?.1:.17))}if(i.ear==="flop"){let c=(u,d,f)=>{let g=.12+.1*ji(-.38,.28,-d);return li(u,d,f-.05*d*d,g,.49,.085)},l=wi(c,[-.25,-.53,-.12],[.5,1.06,.26],.018,(u,d,f,g)=>Ji(t,n,g>0?.55:.9));o(a,l,[.58,2.26,.04],[.195,-.42,.03],.12).rotation.set(.03,a*.5,a*.24)}if(i.wool){let c=(u,d,f)=>li(u,d,f+u*u*.8,.2,.1,.062),l=wi(c,[-.24,-.14,-.14],[.48,.28,.24],.014,(u,d,f,g)=>Ji(n,Kn("#efb9b4"),g>.3?(1-ji(.55,1,Gn(u/.15,d/.06)))*.45:0));o(a,l,[.88,1.98,.02],[.15,-.03,0],.08).rotation.set(0,a*.25,-a*.22)}}return s}function L2(i){let t=[],e=Ei*(3-Math.sqrt(5)),n=(l,h)=>Gn(l/.8,(h-1.7)/.6),s=Kn(i.c),r=Kn(i.c).map((l,h)=>l*[.86,.84,.86][h]);for(let l=0;l<74;l++){let h=1-(l+.5)/74*2,u=Math.sqrt(1-h*h),d=l*e,f=Ai(l*12.9)*43758.5%1,g=Fr(d)*u*.8,_=1.8+h*(h>0?.74:.6),m=Ai(d)*u*.7;if(m>.22&&n(g,_)<1.02)continue;let p=Ai(l*78.2)*9631.7%1;t.push([g+f*.07,_+p*.07,m+(f-p)*.04,.19+.05*f])}for(let l=0;l<26;l++){let h=l/26*Ei*2,u=Fr(h)*.735,d=1.7+Ai(h)*(Ai(h)>0?.545:.5),f=1-(u/.86)**2-((d-1.8)/(d>1.8?.82:.74))**2;t.push([u,d,.74*Math.sqrt(hi(.02,f)),(Ai(h)>.3?.135:.1)*(l%2?1.1:.9)])}let o=(l,h,u)=>{let d=hi(li(l,h-1.8,u,.86,h>1.8?.82:.735,.765),u>.12?(.97-n(l,h))*.4:-1);for(let f of t){let g=l-f[0],_=h-f[1],m=u-f[2];g*g+_*_+m*m<.18&&(d=Si(d,Gn(g,_,m)-f[3],.055))}return d},a=wi(o,[-1.08,1,-.98],[2.16,1.86,1.96],.034,(l,h,u)=>{let d=1;for(let g of t)d=Br(d,Cd(Gn(l-g[0],h-g[1],u-g[2])-g[3]));let f=Gn(l/.98,(h-1.8)/.95,u/.88);return Ji(r,s,ji(.86,1,f))}),c=new Rt(a,Io({roughness:.85,clearcoat:0}));return c.castShadow=c.receiveShadow=!0,c}var rc=(i,t,e,n=70)=>{let s=new jn(i.map(l=>new B(...l))),r=new ai(s,n,1,14),o=r.attributes.position,a=new B,c=[];for(let l=0;l<o.count;l++){let h=Math.floor(l/15)/n,u=t(h);s.getPointAt(h,a),o.setXYZ(l,a.x+(o.getX(l)-a.x)*u,a.y+(o.getY(l)-a.y)*u,a.z+(o.getZ(l)-a.z)*u),c.push(...e(h))}return r.setAttribute("color",new _e(new Float32Array(c),3)),r.computeVertexNormals(),r},oc=(i,t=.1)=>e=>i*Math.sqrt(hi(4e-4,1-hi(0,(e-(1-t))/t)**2));function D2(i){let t=new Ct,e=Kn(i.c),n=Io(),s=r=>{let o=new Rt(r,n);o.castShadow=o.receiveShadow=!0,t.add(o)};if(t.position.set(0,.4,-.3),i.tail==="cat"){let r=i.st&&Kn(i.st);s(rc(r?[[0,0,.06],[.12,-.07,-.14],[.45,-.1,-.22],[.78,.05,-.2],[.9,.3,-.16],[.86,.54,-.12],[1,.72,-.1],[1.16,.66,-.09]]:[[0,0,.06],[.12,-.07,-.14],[.46,-.11,-.22],[.84,.03,-.2],[1.02,.32,-.16],[.98,.62,-.12],[.8,.72,-.11],[.7,.6,-.11]],oc(.082,.07),o=>r?Ji(e,r,ji(.25,.5,Ai(o*46))*ji(.1,.2,o)):e))}if(i.tail==="curl"){let r=[[0,0,.06]];for(let o=0;o<=16;o++){let a=o/16,c=-1.9+a*7.2,l=.155*(1-a*.66);r.push([.2+Fr(c)*l*.75,.16+Ai(c)*l,-.12-Fr(c)*l*.45])}s(rc(r,oc(.078,.1),()=>e,90))}if(i.tail==="twist"&&s(rc([[0,0,.06],[.1,-.02,-.1],[.24,.04,-.16],[.34,.14,-.16],[.3,.22,-.15],[.24,.18,-.14],[.3,.12,-.13]],oc(.05,.12),()=>Kn(i.ec),60)),i.tail==="rab"){let r=[[0,.06,-.1,.14]];for(let o=0;o<34;o++){let a=1-(o+.5)/34*1.7,c=Math.sqrt(1-a*a),l=o*Ei*(3-Math.sqrt(5));r.push([Fr(l)*c*.105,.06+Ai(l)*c*.105,-.1-a*.105,.05])}s(wi((o,a,c)=>r.reduce((l,h)=>Si(l,Gn(o-h[0],a-h[1],c-h[2])-h[3],.03),1),[-.22,-.16,-.32],[.44,.44,.42],.015,()=>Ji(e,[1,1,1],.45)))}if(i.tail==="bear"||i.tail==="ham"){let r=i.tail==="bear"?.125:.08;s(wi((o,a,c)=>li(o,a-.05,c+.075,r,r*.95,r),[-.16,-.1,-.24],[.32,.3,.32],.014,()=>e))}if(i.tail==="fluff"){let r=[[.1,-.02,-.08,.1],[.22,.03,-.14,.115],[.34,.1,-.16,.1],[.3,-.02,-.15,.085],[.42,.17,-.16,.062]];s(wi((a,c,l)=>r.reduce((h,u)=>Si(h,Gn(a-u[0],c-u[1],l-u[2])-u[3],.035),1),[-.05,-.18,-.32],[.58,.46,.42],.018,()=>Kn(i.ec)))}return t}function U2(i,t,e){let n=new Ct,s=(a,c)=>new Hn({color:a,roughness:.35,clearcoat:.5,clearcoatRoughness:.25,...c}),r=new B(0,0,1),o=(a,c,l,h,u=0)=>{let d=new Rt(new Ke(1,24,18),h),f=e(a,c);return d.position.copy(t(a,c)).addScaledVector(f,u),d.quaternion.setFromUnitVectors(r,f),d.scale.set(...l),n.add(d),d};if(i.nose==="cat"){let a=o(0,1.69,[.043,.03,.024],s("#ea8f9d"));a.geometry.attributes.position.array.forEach((c,l,h)=>{l%3===0&&(h[l]*=.8+.32*h[l+1])}),a.geometry.computeVertexNormals()}if(i.nose==="dog"&&o(0,1.692,[.066,.044,.04],s("#171210"),.004),i.nose==="only"&&o(0,1.65,[.08,.053,.045],s("#120d0b"),.004),i.beak){let a=s("#f4c93c",{roughness:.45}),c=s("#c9473f",{roughness:.6,clearcoat:.1}),l=new Ct;l.position.copy(t(0,1.625)),l.quaternion.setFromUnitVectors(r,e(0,1.625)),n.beak=[1,-1].map(u=>{let d=new Ct,f=new Ct,g=new Rt(new Ke(1,28,12,0,Ei*2,u>0?0:Ei/2,Ei/2),a),_=new Rt(new Ke(u>0?.9:.8,24,8,0,Ei*2,u>0?0:Ei/2,Ei/2),c);if(_.scale.y=.1,_.rotation.x=Ei,_.position.set(0,u*.02,u>0?0:.02),g.castShadow=!0,f.scale.set(.128,.062,.105),f.add(g,_),u<0){let m=new Rt(new Ke(1,28,8),a);m.scale.y=.12,_.rotation.x=0,_.scale.set(1,.1,1),_.geometry=new Ke(.76,24,8),_.position.set(0,.075,.03),f.add(m)}return d.add(f),l.add(d),d});let h=n.maw=new Rt(new Ke(1,22,14),c);h.scale.set(.092,.001,.045),l.add(h),n.add(l)}if(i.wh)for(let a of[-1,1])for(let[c,l]of[[1.625,1.64],[1.535,1.46]]){let h=t(.62*a,c),u=e(.62*a,c),d=[h.clone().addScaledVector(u,-.01),h.clone().addScaledVector(u,.07).add(new B(.08*a,(l-c)*.4,0)),new B(.98*a,l,h.z-.03)],f=new Rt(new ai(new jn(d),14,.0065,6),s(i.wh,{roughness:.6,clearcoat:0}));n.add(f)}if(i.curl){let a=[];for(let l=0;l<=26;l++){let h=l/26,u=.9+h*6.4,d=.15*(1-h*.72),f=-.02+Fr(u)*d,g=2.335+Ai(u)*d,_=t(f,Br(g,2.5));a.push([f,g,_.z+.03+h*.03])}let c=new Rt(rc([[.1,2.56,.14],[.12,2.52,.26],...a],oc(.058,.08),l=>Ji(Kn("#f0d3a8"),Kn(i.c),ji(0,.3,l)),110),Io());c.castShadow=c.receiveShadow=!0,n.add(c)}return n}function Id(i,t,e){let n=[],s=i.ear||i.wool?I2(i):[],r=i.tail?D2(i):null;n.push(...s),i.wool&&n.push(L2(i));let o;return(i.nose||i.beak||i.wh||i.curl)&&n.push(o=U2(i,t,e)),{head:n,ears:s,tail:r,beak:o?.beak,maw:o?.maw}}var N2=(i,t)=>[(i-83)/100,(279-t)/100],ac=3350543;function Ld(i="jolly-green",t={}){let e=ru[i]||ru["jolly-green"],n=e.puff?{...jh,puff:e.puff}:jh,s=new Ct,r=Ad(n,t.cell),o={},a=Kh.map(([M,b,R])=>{let st=new _o;st.name=M;let ct=b?Kh.find(it=>it[0]===b)[2]:[0,0,0];return st.position.set(R[0]-ct[0],R[1]-ct[1],R[2]-ct[2]),o[M]=st,b&&o[b].add(st),st}),c=(M,b)=>new B(M,b,wd(n,M,b)),l=M=>`vec3(${M.toArray().map(b=>b.toFixed(4))})`,[h,u]=e.chk||[.47,1.56],d=[-1,1].map(M=>c(h*M,u)),f=[];for(let M of[-1,1])for(let[b,R]of[[.071,.024],[.011,.012],[-.044,.023]])f.push([c((h+b)*M,u+.012),R]);let g=Pd(e),_=e.nose==="cat"||e.nose==="dog"?-.026:0,m=e.beak?null:e.smile?[1.628,.112,.235,1.19]:e.nose==="only"?[1.585,.08,.15,.8]:[1.638+_,.088,.155,1],p={value:0},v=M=>M.toFixed(4),x=M=>`vec3(${new ae(M).toArray().map(v)})`,y=new Hn({color:g?16777215:e.c,...e.leaf?{roughness:.52,clearcoat:.22,clearcoatRoughness:.36}:{roughness:.58,clearcoat:.14,clearcoatRoughness:.45}});y.customProgramCacheKey=()=>"mate:"+i,y.onBeforeCompile=M=>{g&&(M.uniforms.uPic={value:g}),M.uniforms.uO=p,M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;${g?`
uniform sampler2D uPic;`:""}
uniform float uO;
float ck(vec3 c){return 1.-smoothstep(.05,.205,length((vB-c)*vec3(.86,1.08,.86)));}
float dt(vec3 c,float r){return 1.-smoothstep(r-.004,r+.004,length(vB-c));}`).replace("#include <color_fragment>",`#include <color_fragment>
${g?`{vec2 u=vec2((vB.x/${Hs.w.toFixed(3)}+.5)*.5,(vB.y-(${Hs.y.toFixed(3)}))/${Hs.h.toFixed(3)});vec3 f=texture2D(uPic,u).rgb,b=texture2D(uPic,u+vec2(.5,0.)).rgb;diffuseColor.rgb*=mix(b,f,smoothstep(-.02,.02,vB.z));}`:""}
      ${e.leaf?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new ae(10474071).toArray().map(b=>b.toFixed(4))}),(1.-smoothstep(.0,.17,length(vB-vec3(0.,2.545,0.))))*.75);`:""}
      ${e.smile?"":`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new ae(15962789).toArray().map(b=>b.toFixed(4))}),.95*max(${d.map(b=>`ck(${l(b)})`).join()}));
      float w=0.;${f.map(([b,R])=>`w=max(w,dt(${l(b)},${R}));`).join("")}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.95),w);`}
      ${m?`if(uO>.02&&vB.z>0.){float W=${v(m[1])}*(.62+.38*uO),D=${v(m[2])}*uO,Y=${v(m[0])},R=${v(.063*m[3])},ax=abs(vB.x),h=(ax-R)/R,tp=Y-.05*sqrt(max(0.,1.-h*h)),yy=max(Y-.026-vB.y,0.);
        vec2 e=vec2(ax/W,yy/D);float l=length(e),dl=l*(l-1.)/max(length(e/vec2(W,D)),1e-4),d=max(yy>0.?dl:ax-W,vB.y-tp),aa=fwidth(vB.y)+fwidth(vB.x)*.5+.0008,k=smoothstep(.02,.14,uO);
        vec2 q=vec2(vB.x,vB.y-(Y-.026-D*.93))/vec2(W*.80,max(D*.40,.012));vec3 mc=mix(${x("#b83f3c")},${x("#f58f86")},1.-smoothstep(.92,1.04,length(q)));
        diffuseColor.rgb=mix(diffuseColor.rgb,mc,k*(1.-smoothstep(-aa,aa,d)));diffuseColor.rgb=mix(diffuseColor.rgb,${x(e.ln||ac)},k*(1.-smoothstep(.0105-aa,.0105+aa,abs(d))));}`:""}`)};let L=new Ns(r,y),A=new Oa(a);L.add(o.root),L.bind(A),L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,s.add(L),s.updateMatrixWorld(!0);let P=o.head,U=new B(0,1.24,0),S=M=>(M.position.sub(U),P.add(M),M),w=[];if(t.line){let M=new Ie({color:4927259,side:$e});M.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.0115;")};let b=new Ns(r,M);b.bind(A,L.bindMatrix),b.frustumCulled=!1,s.add(b),w.push(b)}let D=new Hn({color:e.ln||ac,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),$=new Je,H=new B,q=new B(0,0,1),T=new Ie({color:16052718}),k=new Hn({color:6973028,roughness:.5}),[W,F]=e.eye||[.328,1.724],O=new Hn({color:e.dark?1380366:e.ey||ac,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),ht=[-1,1].map(M=>{let b=c(W*M,F),R=new Rt(new Ke(1,28,20),O);if(Vs(n,b.x,b.y,b.z,H),R.quaternion.copy($.setFromUnitVectors(q,H)),R.position.copy(b).addScaledVector(H,-.006),R.scale.set(.051,.098,.026),e.dark){let st=new Rt(new Ke(1,14,10),T);st.position.set(.22,.42,.84),st.scale.set(.3,.2,.22);let ct=new Rt(new Ke(1,28,20),k);ct.scale.set(1.22,1.13,.72),R.add(st,ct)}return S(R)}),dt=Id(e,c,(M,b)=>{let R=c(M,b);return Vs(n,R.x,R.y,R.z,new B)});dt.head.forEach(S),dt.tail&&(dt.tail.position.y-=.46,o.hip.add(dt.tail));let mt=[];if(m&&e.nose!=="only")for(let M=0;M<=40;M++){let b=M/20,R=b<1?0:1,st=(b-R)*Math.PI,ct=(R?6.3:-6.3)-Math.cos(st)*6.3*1,it=115.2+Math.sin(st)*5,[wt,yt]=N2(83+ct*m[3],it+(1.638+_-m[0])*100),gt=c(wt,yt+_);Vs(n,gt.x,gt.y,gt.z,H),mt.push(gt.addScaledVector(H,.002))}let Mt=mt.length?S(new Rt(new ai(new jn(mt,!1,"centripetal"),90,.0125,10),D)):null;if(Mt)for(let M of[mt[0],mt.at(-1)]){let b=new Rt(new Ke(.0125,12,10),D);b.position.copy(M),Mt.add(b)}let rt=new Hn({color:e.lt||e.ey||ac,roughness:.4,clearcoat:.3}),vt=(M,b,R)=>{let st=b.map(([wt,yt])=>{let gt=c((W+wt)*M,F+yt);return Vs(n,gt.x,gt.y,gt.z,H),gt.addScaledVector(H,.004)}),ct=new jn(st,!1,"centripetal"),it=S(new Rt(new ai(ct,40,R,8),rt));for(let wt of[st[0],st.at(-1)]){let yt=new Rt(new Ke(R,10,8),rt);yt.position.copy(wt),it.add(yt)}return it.visible=!1,it},Ut=(M,b,R)=>[M[0]+(b[0]-M[0])*R,M[1]+(b[1]-M[1])*R],lt=[[.082,.072],[-.066,0],[.082,-.072]],Dt=[...[0,.3,.6,.85,.96].map(M=>Ut(lt[0],lt[1],M)),...[.04,.15,.4,.7,1].map(M=>Ut(lt[1],lt[2],M))],N=Array.from({length:9},(M,b)=>{let R=b/8*2-1;return[R*.082,-.012-.04*(1-R*R)]}),K=[-1,1].map(M=>vt(M,Dt,.0165)),J=[-1,1].map(M=>vt(M,N,.0135)),V=M=>{ht.forEach(b=>b.visible=!M),K.forEach(b=>b.visible=M==="joy"),J.forEach(b=>b.visible=M==="nap")},G=M=>{if(p.value=M,dt.beak){let[b,R]=dt.beak;b.rotation.x=-.2*M,b.position.y=.014*M,R.rotation.x=.42*M,R.position.y=-.036*M,dt.maw.scale.y=.001+.048*M,dt.maw.position.y=-.014*M}};G(e.smile?1:0);let E=dt.ears.map(M=>M.rotation.clone()),tt=new Ie({color:4927259,side:$e});tt.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.009;")};let Z=new Hn({color:16777215,vertexColors:!0,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:be}),ut=new Ct;ut.position.set(0,2.53,0);let _t=new Rt(new ai(new jn([new B(0,-.02,0),new B(.004,.05,.004),new B(0,.115,0)]),16,.0135,10),new Hn({color:8830793,roughness:.5}));_t.castShadow=!0,ut.add(_t);let Nt=[-1,1].map(M=>{let b=new Rt(O2(),Z);if(b.position.set(0,.105,0),M<0&&(b.rotation.y=Math.PI),b.quaternion.premultiply(new Je().setFromAxisAngle(new B(.87*M,.49,0),M*.95)),b.castShadow=!0,ut.add(b),t.line){let R=new Rt(b.geometry,tt);b.add(R),w.push(R)}return b});return e.leaf&&S(ut),{id:i,K:e,sway:(M,b,R)=>{ut.rotation.set(Math.sin(M*1.3)*.05-b*.6,0,Math.sin(M*1.7+.6)*.08+R*.14),dt.ears.forEach((st,ct)=>{let{s:it,k:wt}=st.userData;st.rotation.z=E[ct].z+it*(Math.sin(M*1.5+ct*.5)*wt*.6+b*wt*2)+R*wt*.9,st.rotation.x=E[ct].x+Math.abs(R)*wt*.6}),dt.tail&&dt.tail.rotation.set(0,Math.sin(M*1.9)*.1+R*.16,Math.sin(M*1.2)*.04)},swap:V,say:G,get open(){return p.value},base:e.smile?1:0,tail:dt.tail,dispose(){g?.dispose()},g:s,B:o,body:L,eyes:ht,mouth:Mt,sprout:ut,leaves:Nt,skin:y,ink:D,leafM:Z,line:w,tris:r.index.count/3}}function O2(){let e=[],n=[],s=[],r=new ae(9949010),o=new ae(6925621),a=new ae;for(let u of[1,-1])for(let d=0;d<=26;d++)for(let f=0;f<=14;f++){let g=d/26,_=f/14*2-1,m=.08*Math.pow(Math.sin(Math.PI*Math.pow(g,.86)),.8)*(1-.25*g),p=Math.sqrt(Math.max(0,1-_*_)),v=.013*p*Math.min(1,Math.sin(Math.PI*Math.min(.98,g+.02))*2),x=.192*g,y=.108*Math.pow(g,.75)+.035*_*_*Math.sin(Math.PI*g),L=m*_;e.push(x-u*v*.5,y+u*v,L),a.copy(o).lerp(r,Math.min(1,Math.abs(_)*3.2+Math.max(0,g-.72)*4)),n.push(a.r,a.g,a.b)}let c=15,l=27*c;for(let u=0;u<2;u++)for(let d=0;d<26;d++)for(let f=0;f<14;f++){let g=u*l+d*c+f;u?s.push(g,g+c,g+1,g+1,g+c,g+c+1):s.push(g,g+1,g+c,g+1,g+c+1,g+c)}let h=new Me;return h.setAttribute("position",new _e(new Float32Array(e),3)),h.setAttribute("color",new _e(new Float32Array(n),3)),h.setIndex(s),h.computeVertexNormals(),h}var Dd=41,qe=()=>(Dd=Dd*16807%2147483647)/2147483647,Gs=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Cn=(i,t=!0)=>{let e=new an(i);return t&&(e.colorSpace=ke),e.wrapS=e.wrapT=Vi,e.anisotropy=8,e},Ti=(i,t)=>{let e=Float32Array.from({length:i*t},qe),n=s=>s*s*(3-2*s);return(s,r)=>{let o=s*i,a=r*t,c=Math.floor(o),l=Math.floor(a),h=n(o-c),u=n(a-l),d=c%i,f=l%t,g=(d+1)%i,_=(f+1)%t;return(e[f*i+d]*(1-h)+e[f*i+g]*h)*(1-u)+(e[_*i+d]*(1-h)+e[_*i+g]*h)*u}},Lo=(i,t,e)=>Gs(i,t,n=>{let s=n.createImageData(i,t),r=s.data;for(let o=0,a=0;o<t;o++)for(let c=0;c<i;c++,a+=4){let l=e(c/i,o/t,c,o);r[a]=l[0],r[a+1]=l[1],r[a+2]=l[2],r[a+3]=255}n.putImageData(s,0,0)}),Bd=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],ou,Ud,Nd,au=()=>{if(ou)return ou;let i=Ti(3,5),t=Ti(6,60),e=Ti(20,128),n=[222,176,122],s=[158,104,58];return ou=Lo(512,256,(r,o)=>{let a=.5+.5*Math.sin(6.28318*(7*o+1.7*i(r,o))),c=.42*Math.pow(a,2.2)+.34*t(r,o)+.3*e(r,o)-.1;return Bd(n,s,Math.max(0,Math.min(1,c)))})},cu=()=>Ud??(Ud=(()=>{let i=Ti(9,9);return Cn(Lo(256,256,(t,e,n,s)=>{let r=n>>2,o=s>>2,a=r+o&1,c=Math.sin(a?(n%4+.5)/4*Math.PI:(s%4+.5)/4*Math.PI),l=210+34*c+8*i(t,e)-4;return[l,l,l]}))})()),Od=()=>Nd??(Nd=(()=>{let i=Ti(7,7),t=Ti(40,40),e=Ti(128,128);return Cn(Lo(256,256,(n,s)=>{let r=228+12*i(n,s)+8*t(n,s)+7*e(n,s);return[r,r,r]}))})()),Fd,hu=()=>Fd??(Fd=(()=>{let i=Ti(4,4),t=Ti(24,24),e=Ti(110,110);return Lo(256,256,(n,s)=>Bd([240,186,112],[204,134,62],Math.max(0,Math.min(1,.55*i(n,s)+.25*t(n,s)+.3*e(n,s)-.08))))})()),lu={},Ki=(i,t)=>lu[i]??(lu[i]=t()),_s=(i,t)=>{let e=new mn(i);return e.userData.uv=t,e},ye={wood:()=>Ki("wood",()=>{let i=Cn(au());return _s({map:i,bumpMap:i,bumpScale:.7,roughness:.55},[1.3,.55])}),dark:()=>Ki("dark",()=>{let i=Cn(au());return _s({map:i,bumpMap:i,bumpScale:.7,roughness:.65,color:9662810},[1.3,.55])}),cloth:i=>Ki("cloth"+i,()=>_s({map:cu(),bumpMap:cu(),bumpScale:.8,roughness:.96,color:i},[.42,.42])),plaid:()=>Ki("plaid",()=>_s({map:Cn(Gs(128,128,(i,t,e)=>{i.fillStyle="#efe5cd",i.fillRect(0,0,t,e),i.fillStyle="#7f9159",i.globalAlpha=.5;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)})),bumpMap:cu(),bumpScale:.7,roughness:.96},[.3,.3])),wall:()=>Ki("wall",()=>_s({map:Od(),bumpMap:Od(),bumpScale:.8,roughness:.95,color:15983302},[1.7,1.7])),floor:()=>Ki("floor",()=>{let i=Cn(Gs(2048,2048,(t,e,n)=>{let r=n/13,o=au();for(let a=0;a<13;a++){let c=qe()*e,l=560+qe()*240,h=560+qe()*240,u=[[0,l],[l,h],[l+h,e-l-h]].map(([d,f])=>[(d+c)%e,f]);for(let[d,f]of u){let g=qe()*160,_=qe()*120,m=["#7a4b22","#f7dcae","#a4683a","#5e3a1e"][qe()*4|0],p=.06+qe()*.13;for(let v of d+f>e?[d,d-e]:[d])t.save(),t.beginPath(),t.rect(v,a*r,f,r),t.clip(),t.drawImage(o,_,g,390,90,v,a*r,f,r),t.fillStyle=m,t.globalAlpha=p,t.fillRect(v,a*r,f,r),t.restore(),t.strokeStyle="#4d2e16",t.globalAlpha=.75,t.lineWidth=3,t.strokeRect(v,a*r,f,r),t.globalAlpha=1}}}));return _s({map:i,bumpMap:i,bumpScale:1.1,roughness:.5})}),rug:()=>Ki("rug",()=>{let i=Cn(Gs(1024,1024,(t,e)=>{t.fillStyle="#8d6537",t.fillRect(0,0,e,e),t.lineCap="round";for(let n=6;n<512;n+=12){let s=Math.max(6,Math.round(n*6.283/17)),r=n>424&&n<452;for(let o=0;o<s;o++){let a=o/s*6.283+n*.31,c=qe();t.strokeStyle=r?c<.5?"#f3e6ca":"#e6d5b2":["#cfa066","#c4935a","#d8ad76","#bb8a50"][c*4|0],t.lineWidth=9,t.beginPath(),t.moveTo(512+Math.cos(a)*(n-3),512+Math.sin(a)*(n-3));let l=a+6.283/s*.72;t.lineTo(512+Math.cos(l)*(n+3),512+Math.sin(l)*(n+3)),t.stroke()}}}));return _s({map:i,bumpMap:i,bumpScale:1.4,roughness:1})}),basket:()=>Ki("basket",()=>{let i=Cn(Gs(256,256,(t,e,n)=>{t.fillStyle="#7a4c20",t.fillRect(0,0,e,n);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=(s&1)*16,a=t.createLinearGradient(0,s*32,0,s*32+32);a.addColorStop(0,"#a8743a"),a.addColorStop(.45,"#dcae70"),a.addColorStop(1,"#96642f"),t.fillStyle=a,t.beginPath(),t.ellipse(r*32+o+(o?0:16),s*32+16,17,13,0,0,7),t.fill()}}));return _s({map:i,bumpMap:i,bumpScale:2.5,roughness:.85})})};function zd(i,[t,e]){i=i.index?i.toNonIndexed():i,i.computeBoundingBox();let n=i.boundingBox,s=[n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z],r=i.attributes.position,o=i.attributes.normal,a=i.attributes.uv,c=qe(),l=qe();if(!a)return i;let h=u=>[r.getX(u),r.getY(u),r.getZ(u)];for(let u=0;u<r.count;u+=3){let d=[0,0,0];for(let p=0;p<3;p++)d[0]+=o.getX(u+p),d[1]+=o.getY(u+p),d[2]+=o.getZ(u+p);let f=d.map(Math.abs),g=f[0]>f[1]&&f[0]>f[2]?0:f[1]>f[2]?1:2,[_,m]=[[2,1],[0,2],[0,1]][g];s[m]>s[_]&&([_,m]=[m,_]);for(let p=0;p<3;p++){let v=h(u+p);a.setXY(u+p,v[_]/t+c,v[m]/e+l)}}return i}function oe(i,t,e=!1,n=.42,s=.22){let r=i+s*2,o=t+s*2,a=Lo(64,64,()=>[0,0,0]),c=a.getContext("2d"),l=c.getImageData(0,0,64,64);for(let u=0,d=0;u<64;u++)for(let f=0;f<64;f++,d+=4){let g=Math.abs((f+.5)/64-.5)*r,_=Math.abs((u+.5)/64-.5)*o,m=e?(Math.hypot(g/(i/2),_/(t/2))-1)*Math.min(i,t)/2:Math.hypot(Math.max(0,g-i/2+.06),Math.max(0,_-t/2+.06))-.06,p=Math.max(0,Math.min(1,1-(m+.05)/(s+.05)));l.data[d]=52,l.data[d+1]=30,l.data[d+2]=16,l.data[d+3]=255*n*p*p*(3-2*p)}c.putImageData(l,0,0);let h=new Rt(new je(r,o),new Ie({map:Cn(a),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.005,h.renderOrder=2,h}var zr=i=>Ki("sky"+ +i,()=>{let t=+i==1,e=i<0,n=!t&&i>0;return Cn(Gs(384,384,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o),c=(l,h,u,d,f)=>{let g=s.createRadialGradient(l,h,0,l,h,u);g.addColorStop(0,`rgba(${d},${f})`),g.addColorStop(.55,`rgba(${d},${f*.55})`),g.addColorStop(1,`rgba(${d},0)`),s.fillStyle=g,s.fillRect(l-u,h-u,u*2,u*2)};if((t?["#141d3b","#2f3c66","#4b4f78"]:n?["#8f8fc0","#f0a98a","#ffd699"]:e?["#a9cfee","#f3dcd0","#ffeec2"]:["#6fb4e6","#a9d6f0","#e6f3f6"]).forEach((l,h)=>a.addColorStop(h/2,l)),s.fillStyle=a,s.fillRect(0,0,r,o),t){for(let l=0;l<46;l++)c(qe()*r,qe()*o*.7,1.5+qe()*2.5,"255,246,220",.5+qe()*.5);c(270,86,70,"255,240,200",.35),s.fillStyle="#fff3cf",s.beginPath(),s.arc(270,86,20,0,7),s.fill()}else if(n){c(268,250,120,"255,236,180",.75),c(268,250,34,"255,250,225",1);for(let[l,h,u]of[[70,110,40],[120,100,52],[176,112,36],[290,70,34],[330,78,42]])c(l,h,u,"255,196,170",.7)}else if(e){c(120,196,150,"255,240,190",.9),c(120,196,40,"255,253,236",1);for(let[l,h,u]of[[236,92,38],[278,82,48],[326,96,36],[60,70,30],[96,62,34]])c(l,h,u,"255,246,240",.8)}else for(let[l,h,u]of[[70,96,46],[112,84,58],[158,100,44],[250,176,40],[292,166,54],[336,180,40]])c(l,h,u,"255,255,255",.85);for(let l=0;l<70;l++)c(qe()*r,o-qe()*qe()*120+6,14+qe()*22,t?"24,38,44":e?["142,168,104","168,186,120","120,150,92"][qe()*3|0]:n?["120,92,72","142,108,74","98,82,74"][qe()*3|0]:["108,140,78","134,164,92","88,122,66"][qe()*3|0],.5)}))});function Do(i){let t=Gs(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,205,130,.55)"),s.addColorStop(.35,"rgba(255,180,95,.2)"),s.addColorStop(1,"rgba(255,170,80,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}),e=new gs(new qi({map:Cn(t),blending:ki,depthWrite:!1,transparent:!0}));return e.scale.setScalar(i),e}var{sin:ui,cos:Pn,PI:ln,round:kd,max:Vd}=Math,Hd=({bed:i,pad:t,desk:e,flowers:n,put:s,box:r,turn:o,tube:a,ball:c,star:l,mat:h,col:u,tex:d,cup1:f,lampOn:g,hang:_,picture:m})=>{let p=N=>ye.cloth(N),v="#f2a3ae",x="#fff3dd",y="#a5d6cb",L="#834e34",A=()=>h("bis",()=>{let N=Cn(hu());return{map:N,bumpMap:N,bumpScale:1.2,roughness:.82,userData:{uv:[1.1,1.1]}}}),P=()=>u(L,.36),U=()=>u("#653b28",.6),S=()=>u(v,.7),w=()=>u(x,.55),D=()=>u(y,.5),$=()=>u("#a8662f",.95),H=(N,K,J,V,G=.17,E=[],tt=.022)=>{let Z=new Mi,ut=N/2-tt,_t=K/2-tt,Nt=Vd(2,kd(N/G)),X=Vd(2,kd(K/G)),M=G*.16,b=0,R=(wt,yt,gt,Ft,St)=>{let Vt=(gt-wt)/St,Zt=(Ft-yt)/St,It=Math.hypot(Vt,Zt),Ht=Zt/It*M*2,ie=-Vt/It*M*2;for(let te=0;te<St;te++){let le=wt+Vt*te,et=yt+Zt*te;b++||Z.moveTo(le,et),Z.quadraticCurveTo(le+Vt/2+Ht,et+Zt/2+ie,le+Vt,et+Zt)}},st=ut-M,ct=_t-M;R(-st,-ct,st,-ct,Nt),R(st,-ct,st,ct,X),R(st,ct,-st,ct,Nt),R(-st,ct,-st,-ct,X);for(let[wt,yt,gt,Ft]of E){let St=new Cr;St.moveTo(wt,yt),St.lineTo(wt,Ft),St.lineTo(gt,Ft),St.lineTo(gt,yt),St.closePath(),Z.holes.push(St)}let it=new Yi(Z,{depth:J-tt*2,bevelEnabled:!0,bevelSize:tt,bevelThickness:tt,bevelSegments:3,curveSegments:6});return it.translate(0,0,-(J-tt*2)/2),new Rt(it,V)},q=(N,K,J,V=22,G=.02)=>{let E=new Mi,tt=V*8;for(let ut=0;ut<=tt;ut++){let _t=ut/tt*2*ln,Nt=(N-G)*(1-.035*(1-Math.abs(Pn(_t*V/2))));ut?E.lineTo(Pn(_t)*Nt,ui(_t)*Nt):E.moveTo(Pn(_t)*Nt,ui(_t)*Nt)}let Z=new Yi(E,{depth:K-G*2,bevelEnabled:!0,bevelSize:G,bevelThickness:G,bevelSegments:3});return Z.translate(0,0,G),Z.rotateX(-ln/2),new Rt(Z,J)},T=(N,K,J,V=.013)=>{for(let G of K){let E=c(V,$(),8);E.scale.set(...J),s(N,E,...G,{ns:1})}},k=(N,K,J=w(),V=7,G=.13)=>{let E=o([[0,0],[N*.82,0,N*.1],[N,K*.13,N*.2],[N*.86,K*.36,N*.2],[N*.58,K*.6,N*.1],[N*.24,K*.86,N*.1],[N*.05,K,N*.02],[0,K]],J,56),tt=E.geometry.attributes.position;for(let Z=0;Z<tt.count;Z++){let ut=tt.getX(Z),_t=tt.getY(Z),Nt=tt.getZ(Z),X=_t/K,M=1+G*Math.min(1,X*6)*Pn(V*(Math.atan2(Nt,ut)+X*2.1));tt.setXYZ(Z,ut*M,_t,Nt*M)}return E.geometry.computeVertexNormals(),E},W=(N,K,J=22,V=.045)=>{let G=o(N,K,J*4),E=G.geometry.attributes.position;for(let tt=0;tt<E.count;tt++){let Z=E.getX(tt),ut=E.getZ(tt),_t=1+V*Pn(J*Math.atan2(ut,Z));E.setX(tt,Z*_t),E.setZ(tt,ut*_t)}return G.geometry.computeVertexNormals(),G},F=(N,K,J,V,G)=>h("st"+N,()=>({roughness:.35,map:d(128,128,(E,tt,Z)=>{E.fillStyle=K,E.fillRect(0,0,tt,Z),E.fillStyle=J;for(let ut of[-tt,0,tt])E.beginPath(),E.moveTo(ut,0),E.lineTo(ut+tt/2,0),E.lineTo(ut+tt*1.5,Z),E.lineTo(ut+tt,Z),E.fill()},V,G)})),O=(N,K,J,V,G)=>h("sw"+N,()=>({roughness:.32,map:d(256,256,(E,tt)=>{E.fillStyle=K,E.fillRect(0,0,tt,tt),E.fillStyle=J;for(let Z=0;Z<V;Z++){E.beginPath();for(let ut of[0,1])for(let _t=0;_t<=60;_t++){let Nt=(ut?60-_t:_t)/60,X=(Z+ut*.5)/V*2*ln+Nt*G*2*ln;E.lineTo(128+Pn(X)*Nt*132,128+ui(X)*Nt*132)}E.fill()}})})),ht=N=>{let K=N.geometry.attributes.uv,J=N.geometry.attributes.position;N.geometry.computeBoundingBox();let V=N.geometry.boundingBox,G=V.max.x-V.min.x,E=V.max.z-V.min.z;for(let tt=0;tt<K.count;tt++)K.setXY(tt,(J.getX(tt)-V.min.x)/G,(J.getZ(tt)-V.min.z)/E);return N},dt=(N,K,J,V,G,E,tt=0)=>{let Z=new Ct;Z.position.set(K,J,V),Z.rotation.y=tt,Z.scale.setScalar(G);for(let _t of[-1,1]){let Nt=c(1,E,14);Nt.scale.set(.52,.34,.17),s(Z,Nt,_t*.5,.06,0,{r:[0,0,_t*.35]});let X=r(.17,.62,.08,.04,E);s(Z,X,_t*.24,-.42,0,{r:[0,0,_t*.36]})}let ut=c(.2,E,12);s(Z,ut,0,0,.06),N.add(Z)},mt=(N,K,J,V,G,E,tt,Z=w())=>{let ut=u(tt,.7);s(N,o([[0,0],[G*.8,0,G*.2],[G,E*.2,G*.12],[G*.96,E*.36],[0,E*.36]],ut,36),K,J,V),s(N,o([[0,E*.34],[G*.93,E*.34,G*.03],[G*.93,E*.6,G*.03],[0,E*.6]],Z,36),K,J,V),s(N,o([[0,E*.58],[G*.96,E*.58],[G,E*.74,G*.12],[G*.8,E,G*.3],[0,E]],ut,36),K,J,V)},Mt=(N,K,J,V,G,E)=>{s(N,W([[0,0],[G*.62,0,G*.05],[G*.86,G*.95],[0,G*.95]],u(E,.7),16,.06),K,J,V),s(N,k(G*.98,G*1.25),K,J+G*.88,V),[["#e8697f",.5,.9],[y,.45,3],["#f4c65a",.75,5]].forEach(([tt,Z,ut])=>s(N,c(G*.07,u(tt,.4),8),K+Pn(ut)*G*(1.02-Z),J+G*(.95+Z),V+ui(ut)*G*(1.02-Z),{ns:1}))},rt=()=>h("glass",()=>({color:16777215,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1,side:be})),vt=(N,K,J,V,G)=>{[[-.05,.045,.02,"#f4a7b4"],[.05,.045,.03,"#f8d774"],[0,.045,-.05,y],[0,.115,.045,"#f8d774"],[-.055,.115,-.02,y],[.055,.12,-.02,"#f4a7b4"],[0,.05,.075,"#fbeedd"]].forEach(([tt,Z,ut,_t],Nt)=>{let X=l(.047,.022,u(_t,.45));s(N,X,K+tt*G,J+Z*G,V+ut*G,{r:[Nt*.7,Nt*1.1,Nt*.5],ns:1}),X.scale.setScalar(G)});let E=o([[.085,0,.02],[.125,.05,.05],[.125,.15,.05],[.088,.195,.01],[.095,.21]].map(tt=>tt.map(Z=>Z*G)),rt(),32);s(N,E,K,J,V,{ns:1}),E.receiveShadow=!1,E.renderOrder=3,s(N,o([[0,.2],[.102,.2,.006],[.102,.222,.01],[.05,.245,.01],[0,.247]].map(tt=>tt.map(Z=>Z*G)),u("#dfe7e6",.25),28),K,J,V),s(N,c(.026*G,u("#dfe7e6",.25),12),K,J+.265*G,V)},Ut=(N,K,J,V,G)=>{let E=c(1,u("#d9363c",.3),14);E.scale.set(G*.82,G*1.05,G*.82),s(N,E,K,J,V)},lt=(N,K,J,V,G,E,tt,Z)=>{s(N,r(K,J,V,.014,P()),G,E,tt);let ut=J>K,_t=(ut?J:K)/Z;for(let Nt=0;Nt<Z;Nt++){let X=-(ut?J:K)/2+_t*(Nt+.5);s(N,r((ut?K:_t)-.026,(ut?_t:J)-.026,.03,.014,P()),G+(ut?0:X),E+(ut?X:0),tt+V/2)}},Dt={sofa(){let N=new Ct;N.add(oe(2.3,.95,!1,.6));for(let V of[-.85,.85])for(let G of[-.3,.3])s(N,r(.15,.13,.15,.03,P()),V,.065,G);s(N,r(2.1,.12,.88,.045,A()),0,.17,0);let K=H(2,.9,.24,A(),.19);s(N,K,0,.68,-.3,{r:[-.1,0,0]});let J=new Ct;J.position.set(0,.68,-.3),J.rotation.x=-.1;for(let V of[.2,.32])for(let G=-3;G<=3;G++)T(J,[[G*.24+(V>.3?0:.12)*(G<3?1:0),V,.118]],[1,1,.35],.016);N.add(J);for(let V of[-1,1]){let G=o([[0,-.45],[.2,-.45,.03],[.2,.45,.03],[0,.45]],S(),40);G.scale.set(1,1,1.24),s(N,G,V*1,.475,.02,{r:[ln/2,0,0]});for(let E of[-1,1]){let tt=o([[0,0],[.178,0],[.17,.012],[0,.016]],O("roll",v,x,1,2.1),40);ht(tt),tt.scale.set(1,1,1.24),s(N,tt,V*1,.475,.02+E*.449,{r:[E*ln/2,0,0],ns:1})}}for(let V of[-.4,.4])s(N,r(.79,.2,.68,.085,S()),V,.37,.1);s(N,r(1.56,.05,.6,.02,w()),0,.265,.12);for(let V of[-1,1]){let G=k(.235,.33);G.scale.z=.72,s(N,G,V*.56,.455,-0,{r:[-.1,V*.4,0]})}return N},table(){let N=new Ct;N.add(oe(.68,.68,!0,.55));let K=o([[0,0],[.32,0,.03],[.34,.045,.03],[.29,.1,.05],[0,.115]],h("mintw",()=>({roughness:.4,map:d(256,256,(J,V)=>{for(let G=0;G<12;G++)J.fillStyle=G&1?x:y,J.beginPath(),J.moveTo(128,128),J.arc(128,128,190,G/12*2*ln,(G+1)/12*2*ln),J.fill()})})),56);return ht(K),s(N,K,0,0,0),s(N,o([[0,.1],[.088,.1],[.088,.54],[0,.54]],F("cane",x,"#ee8d9b",2,1.6),36),0,0,0),s(N,q(.57,.075,A(),26),0,.535,0),T(N,[[0,0],...Array.from({length:6},(J,V)=>[Pn(V*ln/3)*.21,ui(V*ln/3)*.21]),...Array.from({length:10},(J,V)=>[Pn(V*ln/5+.3)*.41,ui(V*ln/5+.3)*.41])].map(([J,V])=>[J,.609,V]),[1,.35,1],.014),N},snack(){let N=new Ct;s(N,o([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],D()),0,0,0);let K=new Ct;K.userData.live=!0,Dt.mug(K),K.position.set(-.1,.018,.02),N.add(K),N.userData.cup=K,s(N,W([[0,0],[.074,0,.01],[.104,.062,.006],[.094,.066],[0,.055]],A(),20,.05),.115,.018,0),s(N,o([[0,0],[.088,0,.01],[.06,.03,.02],[0,.035]],w(),28),.115,.072,0);for(let J=0;J<5;J++){let V=J/5*2*ln+.3;Ut(N,.115+Pn(V)*.052,.115,ui(V)*.052,.036)}return s(N,k(.036,.06,w(),6),.115,.125,0),N},mug(N,K=0){s(N,o([[0,0],[.058,0,.015],[.08,.03,.03],[.08,.125,.008],[.069,.125,.008],[.064,.1],[0,.1]],D(),32),0,K,0),s(N,new Rt(new He(.037,.012,8,20),D()),.085,K+.065,0);let J=o([[0,.103],[.066,.103]],u("#5b3216",.3),24);J.material.side=be,s(N,J,0,K,0,{ns:1});for(let[G,E,tt]of[[-.02,.01,.4],[.024,-.012,1.2],[.012,.032,2]])s(N,r(.03,.022,.03,.009,u("#fffaf0",.8)),G,K+.108,E,{r:[0,tt,0],ns:1});let V=new Mi;V.moveTo(0,-.022),V.bezierCurveTo(-.045,.008,-.022,.036,0,.014),V.bezierCurveTo(.022,.036,.045,.008,0,-.022),s(N,new Rt(new Yi(V,{depth:.004,bevelEnabled:!1}),w()),0,K+.068,.0785,{ns:1})},shelf(){let N=new Ct,K=.98,J=1.95,V=.4;N.add(oe(1,.42,!1,.6)),s(N,r(K,J,.05,.02,U()),0,J/2+.08,-V/2+.03);for(let G of[-1,1])lt(N,.09,J,V-.02,G*(K/2-.045),J/2+.08,-.01,6);for(let G of[.13,.76,1.38,J+.04])lt(N,K-.18,.085,V-.02,0,G,-.01,3);for(let G of[-.36,.36])s(N,r(.13,.1,.22,.03,P()),G,.05,.03);return vt(N,-.19,1.425,.02,1.35),vt(N,.19,1.425,.02,1.35),[[-.27,[v,v,v]],[0,["#f8e3ae","#f8e3ae"]],[.27,[y,y,y]]].forEach(([G,E])=>E.forEach((tt,Z)=>mt(N,G+(Z&1?.008:-.006),.805+Z*.108,.02,.115,.105,tt))),Mt(N,-.2,.175,.02,.155,v),Mt(N,.2,.175,.02,.155,y),N},window(N){let K=new Ct,J=1.45,V=1.5,G=m(N,1)||null,E=new Rt(new je(J-.1,V-.1),new Ie({map:G||zr(!1),toneMapped:!1}));E.position.set(0,V/2,.012),K.add(E),Dt.view(K,E,G),s(K,H(J+.1,V+.1,.13,A(),.15,[[-.595,-.61,-.035,-.035],[.035,-.61,.595,-.035],[-.595,.035,-.035,.61],[.035,.035,.595,.61]]),0,V/2,.055);for(let tt=0;tt<9;tt++){let Z=-.62+tt*.155;T(K,[[Z,.075,.122],[Z,V-.075,.122]],[1,1,.4],.012),tt&&tt<8&&T(K,[[-.66,V/2+Z,.122],[.66,V/2+Z,.122]],[1,1,.4],.012)}return s(K,r(J+.22,.045,.26,.018,A()),0,-.075,.1),s(K,r(J+.19,.035,.24,.014,S()),0,-.04,.1),s(K,r(J+.22,.045,.26,.018,A()),0,-.005,.1),K},view(N,K,J){N.userData.real=!0;let V=J?.userData.lit;N.userData.night=G=>{V?K.material.color.set(G===1?16777215:G>0?16772852:15922431):J?K.material.color.set(G===1?4872844:G>0?16763296:G<0?16772829:16777215):K.material.map=zr(G)}},frame(N){let K=new Ct,J=oe(.8,1,!1,.3,.09);J.rotation.set(0,0,0),J.position.set(.02,-.04,.004),K.add(J);let V=new Rt(new je(.62,.82),new mn({roughness:.9,map:m(N)}));V.position.z=.03,V.receiveShadow=!0,K.add(V);for(let G of[-1,1])lt(K,.115,1,.06,G*.3425,0,.035,4);for(let G of[-1,1])lt(K,.57,.115,.06,0,G*.4425,.035,3);return K},lamp(){let N=new Ct,K=u("#e9b04c",.35);N.add(oe(.4,.4,!0,.55,.14)),s(N,q(.215,.05,A(),14),0,0,0),T(N,[0,1,2,3,4,5].map(G=>[Pn(G*1.047)*.13,.049,ui(G*1.047)*.13]),[1,.35,1],.011),s(N,o([[0,.05],[.05,.05,.01],[.05,.1,.01],[.03,.12],[0,.12]],K,24),0,0,0),s(N,o([[0,.1],[.027,.1],[.027,1.42],[0,1.42]],P(),20),0,0,0);let J=W([[.275,1.37],[.255,1.41,.01],[.165,1.74,.02],[.15,1.74],[.24,1.41],[.262,1.37],[.275,1.37]],u("#f7a9b4",.8).clone(),18,.05);s(N,J,0,0,0),J.userData.live=!0,J.material.side=be;let V=new Rt(new He(.272,.016,8,48),A());return s(N,V,0,1.375,0,{r:[ln/2,0,0],ns:1}),s(N,k(.185,.19,w(),6,.1),0,1.715,0,{ns:1}),s(N,c(.05,u("#d9363c",.25),18),0,1.925,0,{ns:1}),s(N,a([[0,1.965,0],[.012,2.02,0],[.05,2.06,0]],.0065,U(),8),0,0,0,{ns:1}),s(N,a([[.16,1.4,.12],[.16,1.24,.12]],.005,K,2),0,0,0,{ns:1}),s(N,c(.02,K,12),.16,1.225,.12,{ns:1}),g(N,J,1),N},plant(){let N=new Ct;N.add(oe(.44,.44,!0,.6)),s(N,W([[0,0],[.155,0,.02],[.225,.36],[.2,.36],[0,.34]],S(),20,.05),0,0,0);for(let K=0;K<13;K++){let J=K/13*2*ln,V=c(.052,w(),12);V.scale.y=.85,s(N,V,Pn(J)*.195,.375,ui(J)*.195)}s(N,o([[0,.36],[.17,.36],[.1,.385],[0,.39]],U(),28),0,0,0),dt(N,0,.25,.235,.105,D());for(let[K,J,V,G,E,tt,Z]of[[0,1.24,0,.215,v,x,"p"],[-.21,.92,.05,.145,y,x,"m"],[.21,.92,.05,.145,"#f3b25e",x,"o"]]){s(N,a([[K*.15,.36,V*.4],[K*.5,.36+(J-.36)*.5,V],[K,J,V]],.013,P(),12));let ut=o([[0,-.032],[G*.8,-.03,.02],[G,0,.03],[G*.8,.03,.02],[0,.032]],O(Z,E,tt,Z==="p"?5:4,.55),44);ht(ut),s(N,ut,K,J,V,{r:[ln/2,0,0]})}for(let K of[-1,1]){let J=c(1,D(),18);J.scale.set(.155,.022,.072),s(N,J,K*.165,.53,.07,{r:[.35,0,K*.55]})}return N},rug(){let N=new Ct,K=d(1024,1024,(E,tt)=>{E.fillStyle="#fff4e6",E.fillRect(0,0,tt,tt);let Z=512;E.strokeStyle="#efa5ae",E.lineWidth=7,E.setLineDash([26,16]),E.beginPath(),E.arc(Z,Z,462,0,7),E.stroke(),E.setLineDash([]),E.save(),E.beginPath(),E.arc(Z,Z,428,0,7),E.clip(),E.fillStyle="#efb96f",E.fillRect(0,0,tt,tt);for(let ut=0;ut<14;ut++)for(let _t=0;_t<14;_t++){let Nt=ut*76-20,X=_t*76-20,M=E.createLinearGradient(Nt,X,Nt+64,X+64);M.addColorStop(0,"#c98645"),M.addColorStop(.35,"#dda058"),M.addColorStop(1,"#e8b06a"),E.fillStyle=M,E.beginPath(),E.roundRect(Nt+8,X+8,60,60,10),E.fill()}E.restore(),E.strokeStyle="#c88543",E.lineWidth=10,E.beginPath(),E.arc(Z,Z,428,0,7),E.stroke()}),J=h("waffle",()=>({map:K,bumpMap:K,bumpScale:2.2,roughness:.9})),V=o([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],J,176);ht(V);let G=V.geometry.attributes.position;for(let E=0;E<G.count;E++){let tt=G.getX(E),Z=G.getZ(E);if(Math.hypot(tt,Z)>.5){let _t=1-.022*(1-Math.abs(Pn(Math.atan2(Z,tt)*22)));G.setX(E,tt*_t),G.setZ(E,Z*_t)}}return V.geometry.computeVertexNormals(),s(N,V,0,0,0,{ns:1}),V.scale.set(1.5,1,1.05),N.add(oe(3,2.1,!0,.4,.1)),N},trophy(){let N=new Ct,K=oe(1.5,.16,!1,.34,.12);K.rotation.set(0,0,0),K.position.set(0,-.05,.004),N.add(K),s(N,r(1.55,.034,.3,.012,A()),0,.026,.15),s(N,r(1.52,.03,.285,.012,S()),0,-.004,.15),s(N,r(1.55,.034,.3,.012,A()),0,-.034,.15);for(let J of[-.55,.55])s(N,r(.06,.14,.18,.02,P()),J,-.11,.1);return f(N,-.48,1.12),f(N,-.02,.82),vt(N,.48,.042,.16,1.25),N},mobile(){let N=F("bar",x,L,7,1),K=[[v,0],[x,1],[y,2]];return _(N,(J,V,G)=>{let E=K[G][0],tt=u(E,.6);s(J,r(.052,V-.14,.01,.004,tt),0,-(V-.14)/2,0),dt(J,0,-V+.17,.028,.075,tt),s(J,l(.155,.046,A()),0,-V,0),s(J,l(.128,.052,tt),0,-V,.004);for(let Z=0;Z<5;Z++){let ut=Z/5*2*ln;s(J,c(.0095,u("#fffaf0",.5),8),ui(ut)*.082,-V+Pn(ut)*.082,.044,{ns:1})}})},cushion(N){mt(N,-.24,.024,-.04,.31,.205,v),dt(N,-.03999999999999998,.115,.19499999999999998,.085,D(),.7)},nook:["#f7d3d2","#fff4e6"],stool:[15901614,10868427],wall:()=>h("wallsw",()=>({roughness:.93,map:d(512,1024,(N,K,J)=>{let V=J*.7;N.fillStyle="#fdeeeb",N.fillRect(0,0,K,J),N.fillStyle="#fbe6e3",N.fillRect(0,0,K/2,J),N.fillStyle="#f1cdc7",N.fillRect(0,V,K,J-V),N.strokeStyle="#e2b2aa",N.lineWidth=5;for(let E of[0,1])N.beginPath(),N.roundRect(E*256+26,V+72,204,J-V-150,10),N.stroke();let G=(E,tt)=>{N.fillStyle=tt,N.beginPath(),N.moveTo(0,V-20+E),N.lineTo(K,V-20+E),N.lineTo(K,V+14+E);for(let Z=7;Z>=0;Z--)N.arc(Z*64+32,V+14+E,32,0,ln);N.fill()};G(7,"rgba(150,80,70,.22)"),G(0,"#fff9ef")})})),floor:()=>h("floorsw",()=>{let N=hu(),K=d(1024,1024,(J,V,G)=>{let tt=V/8;for(let Z=0;Z<8;Z++)for(let ut=0;ut<8;ut++){let _t=(Z*37+ut*61)%7/7;J.drawImage(N,Z*53%116,ut*71%116,140,140,Z*tt,ut*tt,tt,tt),J.fillStyle="#fff0cc",J.globalAlpha=.3+_t*.16,J.fillRect(Z*tt,ut*tt,tt,tt),J.globalAlpha=1,J.strokeStyle="#c08345",J.lineWidth=5,J.strokeRect(Z*tt,ut*tt,tt,tt),J.strokeStyle="rgba(255,236,190,.55)",J.lineWidth=2,J.strokeRect(Z*tt+5,ut*tt+5,tt-10,tt-10),J.fillStyle="#b06f36";for(let Nt of[.3,.7])for(let X of[.3,.7])J.beginPath(),J.arc((Z+Nt)*tt,(ut+X)*tt,4.5,0,7),J.fill()}});return{map:K,bumpMap:K,bumpScale:1,roughness:.72}}),skirt:P,stoolLeg:w,desk:()=>e({id:"sw",wood:A(),leg:F("cane",x,"#ee8d9b",2,1.6),body:u("#fbdfe2",.45),mic:D(),gold:S(),knob:u("#d9363c",.3),keys:["#f2b9c1","#fff3dd","#fffaf4"],mug:N=>Dt.mug(N),screen(N,K,J){let V=N.createLinearGradient(0,0,0,J);V.addColorStop(0,"#fbd3dc"),V.addColorStop(1,"#fff3dd"),N.fillStyle=V,N.fillRect(0,0,K,J);let G=(E,tt,Z,ut,_t)=>{N.fillStyle=E,N.beginPath(),N.ellipse(tt,Z,ut,_t,0,0,7),N.fill()};G("#a5d6cb",110,250,190,84),G("#f2a3ae",310,256,170,74);for(let[E,tt,Z]of[[250,62,1],[322,40,.7]])G("#fff",E,tt,28*Z,18*Z),G("#fff",E+24*Z,tt+5*Z,20*Z,13*Z),G("#fff",E-24*Z,tt+6*Z,18*Z,12*Z);N.fillStyle="rgba(255,255,255,.9)",N.beginPath(),N.roundRect(22,24,112,120,12),N.fill(),["#f2a3ae","#7cc3b4","#f4c65a","#f2a3ae"].forEach((E,tt)=>{N.fillStyle=E,N.beginPath(),N.roundRect(36,42+tt*25,[84,60,74,48][tt],9,4),N.fill()})}}),bed(){let N=p(16775922);return i({frame:P(),leg:S(),quilt:p(16035515),fold:p(16774112),linen:N,pillow:N,puff:.02,head(K){s(K,H(1.24,.74,.1,A(),.155),0,.7,-.93),T(K,[-.42,-.21,0,.21,.42].flatMap(J=>[[J,.92,-.876],[J,.72,-.876]]),[1,1,.35],.016);for(let J=0;J<7;J++)s(K,k(.095,.125),-.51+J*.17,1.045,-.93);for(let J of[1,3,5])Ut(K,-.51+J*.17,1.185,-.93,.045)},foot(K){s(K,H(1.22,.3,.08,A(),.152),0,.42,.94)},extra(K){mt(K,.2,.56,-.44,.17,.12,y);let J=t(.34,.28,.14,p(16774112));s(K,J,-.22,.61,-.44,{r:[-1.05,0,-.15]})}})},chair(){let N=new Ct,K=w();N.add(oe(.44,.44,!0,.5,.16));for(let G of[-1,1])for(let E of[-1,1])s(N,a([[G*.2,0,E*.2],[G*.15,.36,E*.15]],.023,K,4));mt(N,0,.335,0,.238,.177,v);for(let G of[-.1,.1])s(N,a([[G,.42,.19],[G*1.1,.66,.245]],.018,K,4));let J=new Mi;J.moveTo(0,-.15),J.bezierCurveTo(-.1,-.07,-.215,0,-.215,.095),J.bezierCurveTo(-.215,.2,-.06,.215,0,.115),J.bezierCurveTo(.06,.215,.215,.2,.215,.095),J.bezierCurveTo(.215,0,.1,-.07,0,-.15);let V=new Yi(J,{depth:.03,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:4,curveSegments:16});return V.translate(0,0,-.015),s(N,new Rt(V,S()),0,.735,.255,{r:[.16,0,0]}),N},chest(){let N=new Ct,K=1.42,J=.5,V=.42;N.add(oe(K,V,!1,.6));for(let tt of[-1,1])for(let Z of[-1,1])s(N,o([[0,0],[.036,0,.01],[.05,.13],[0,.13]],S(),16),tt*(K/2-.1),0,Z*(V/2-.08));s(N,r(K,J,V,.05,U()),0,.12+J/2,0),s(N,r(K+.05,.075,V+.05,.035,w()),0,.12+J+.002,0);for(let tt=0;tt<9;tt++){let Z=[.05,.085,.06,.1,.055,.08,.11,.06,.09][tt],ut=c(1,w(),14);ut.scale.set(.07,Z,.028),s(N,ut,-.62+tt*.155,.12+J-.03,V/2+.012)}for(let tt of[-1,1])for(let Z of[0,1]){let ut=tt*(K/4-.005),_t=.12+J*(.24+Z*.42);for(let Nt of[-1,0,1])s(N,r(.198,.165,.03,.016,P()),ut+Nt*.206,_t,V/2+.004);s(N,c(.03,u("#d9363c",.3),14),ut,_t,V/2+.04)}let G=.12+J+.04;vt(N,-.46,G,.02,1.15),Mt(N,-.18,G,.05,.075,y);let E=new Ct;return E.position.set(.42,G,.02),E.rotation.y=.35,s(E,r(.26,.15,.22,.016,S()),0,.075,0),s(E,r(.045,.156,.226,.008,w()),0,.077,0),s(E,r(.266,.156,.045,.008,w()),0,.077,0),dt(E,0,.185,0,.075,w()),N.add(E),N},flowers:()=>n({wood:A(),soil:U(),bloom(N){[[-.33,.02,.36,v,0],[-.22,-.06,.47,"#f8d774",.5],[-.12,.05,.31,y,.2],[0,-.04,.44,v,.9],[.11,.05,.33,"#f8d774",.4],[.22,-.05,.48,y,.7],[.33,.03,.35,v,.1]].forEach(([K,J,V,G,E],tt)=>{let Z=V*.74,ut=new Ct;ut.position.set(K,.19,J),ut.rotation.set(.05*Pn(tt*2),E*.5-.2,.06*ui(tt*3)),s(ut,a([[0,0,0],[0,Z*.5,0],[0,Z,0]],.009,u("#fffaf0",.4),3));let _t=o([[0,-.018],[.082,-.018,.016],[.082,.018,.016],[0,.018]],O("lol"+G.slice(1),G,x,1,2.4),34);ht(_t),s(ut,_t,0,Z+.05,0,{r:[ln/2,0,0]}),N.add(ut)});for(let[K,J]of[[-.27,.08],[.05,.09],[.28,.09],[-.05,-.09]])s(N,k(.05,.062),K,.2,J)}}),yarn(){let N=new Ct,K=[[-.075,.075,.05,v],[.085,.075,.03,"#f8d774"],[0,.075,-.09,y],[-.02,.075,.11,x],[-.09,.175,-.03,"#f8d774"],[.05,.18,.08,v],[.07,.185,-.06,x],[-.04,.19,.075,y],[0,.275,0,v],[.09,.28,.03,y],[-.085,.275,.03,x]];return N.add(oe(.42,.42,!0,.55,.14)),K.forEach(([J,V,G,E],tt)=>{let Z=c(.056,O("cd"+E.slice(1),E,"#fffaf0",5,.35),20);s(N,Z,J,V,G,{r:[tt,tt*.7,tt*1.3]})}),s(N,o([[0,.004],[.165,.004,.03],[.195,.06,.04],[.195,.28,.05],[.145,.345,.03],[.145,.37]],rt(),44),0,0,0,{ns:1}),s(N,o([[0,.36],[.165,.36,.012],[.165,.41,.02],[0,.42]],S(),40),0,0,0),s(N,c(.034,w(),16),0,.445,0),dt(N,0,.335,.155,.085,D()),N}};return Dt};var{sin:cc,cos:lc,PI:fi}=Math,Gd=({bed:i,desk:t,flowers:e,sprig:n,flower:s,put:r,box:o,turn:a,tube:c,ball:l,star:h,pad:u,mat:d,col:f,tex:g,cup1:_,lampOn:m,hang:p,plant:v,leafTex:x,window:y,frame:L})=>{let A=()=>f("#3a3a44",.46),P=()=>f("#2b2b33",.6),U=()=>f("#d8dbe2",.6),S=()=>d("steel",()=>({color:14014946,roughness:.3,metalness:.45,emissive:3949136,emissiveIntensity:.25})),w=()=>d("skin",()=>({color:4408142,roughness:.4,bumpScale:.5,bumpMap:g(256,256,(T,k,W)=>{T.fillStyle="#808080",T.fillRect(0,0,k,W);let F=9,O=()=>(F=F*16807%2147483647)/2147483647;for(let ht=0;ht<900;ht++){T.strokeStyle=O()<.5?"#6a6a6a":"#989898",T.lineWidth=1.2,T.beginPath();let dt=O()*k,mt=O()*W,Mt=O()*7;T.moveTo(dt,mt),T.quadraticCurveTo(dt+lc(Mt)*8,mt+cc(Mt)*8,dt+lc(Mt+.8)*16,mt+cc(Mt+.8)*16),T.stroke()}}),userData:{uv:[.5,.5]}})),D=T=>{let k=T.geometry.attributes.position,W=T.geometry.attributes.uv;T.geometry.computeBoundingBox();let F=T.geometry.boundingBox;for(let O=0;O<W.count;O++)W.setXY(O,(k.getX(O)-F.min.x)/(F.max.x-F.min.x),(k.getY(O)-F.min.y)/(F.max.y-F.min.y));return T},$=(T,k,W,F,O,ht,dt)=>{let mt=new Mi;mt.moveTo(0,0),mt.absarc(0,0,O,-.42,.42,!1),mt.closePath();let Mt=new Yi(mt,{depth:ht-.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2});Mt.rotateX(-fi/2),r(T,new Rt(Mt,f(dt,.75)),k,W+.004,F,{r:[0,-.5,0]})},H=(T,k,W,F,O,ht,dt)=>r(T,a([[0,-ht/2],[O,-ht/2,ht*.3],[O,ht/2,ht*.3],[0,ht/2]],dt,40),k,W,F,{r:[fi/2,0,0]}),q={sofa(){let T=new Ct,k=w();T.add(oe(2.3,.95,!1,.6));for(let W of[-.86,.86])for(let F of[-.3,.3])r(T,a([[0,0],[.045,0,.01],[.045,.13],[0,.13]],S(),20),W,0,F);r(T,o(2.08,.13,.88,.05,k),0,.18,0),r(T,o(2,.84,.28,.13,k),0,.65,-.31,{r:[-.1,0,0]});for(let W of[-1.02,1.02])r(T,o(.32,.5,.9,.12,k),W,.43,.02);for(let W of[-.43,.43])r(T,o(.84,.2,.68,.075,k),W,.37,.1),r(T,o(.8,.4,.15,.07,k),W,.68,-.13,{r:[-.18,0,0]});for(let W of[-1,1])r(T,u(.4,.36,.17,W<0?ye.cloth(13225172):ye.cloth(3819120)),W*.72,.67,.07,{r:[-.24,-W*.25,-W*.12]});return T},table(){let T=new Ct;return T.add(oe(.72,.72,!0,.55)),r(T,a([[0,0],[.35,0,.01],[.35,.025,.01],[.12,.055,.05],[.052,.09,.03],[.052,.535],[0,.535]],S(),44),0,0,0),r(T,a([[0,.53],[.555,.53,.02],[.57,.57,.02],[.555,.61,.015],[0,.61]],A(),60),0,0,0),T},snack(){let T=new Ct;r(T,a([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],f("#4b4b56",.4)),0,0,0);let k=new Ct;return k.userData.live=!0,q.mug(k),k.position.set(-.1,.018,.03),T.add(k),T.userData.cup=k,$(T,.01,.016,-.01,.22,.022,"#c08a4c"),$(T,.01,.038,-.01,.215,.085,"#fbeed2"),$(T,.01,.122,-.01,.217,.014,"#d9984a"),T},mug(T,k=0){let W=f("#33333c",.35);r(T,a([[0,0],[.066,0,.012],[.07,.135,.006],[.06,.135,.006],[.058,.11],[0,.11]],W,32),0,k,0),r(T,new Rt(new He(.038,.011,8,22),W),.078,k+.068,0);let F=a([[0,.113],[.06,.113]],f("#5b3216",.3),24);F.material.side=be,r(T,F,0,k,0,{ns:1})},shelf(){let T=new Ct,k=.98,W=1.95,F=.4,O=A();T.add(oe(1,.42,!1,.6)),r(T,o(k-.04,W-.04,.03,.01,P()),0,W/2+.08,-F/2+.02);for(let Mt of[-1,1])for(let rt of[-1,1])r(T,o(.07,W,.07,.016,O),Mt*(k/2-.035),W/2+.08,rt*(F/2-.035));for(let Mt of[.12,.76,1.38,W+.05])r(T,o(k,.065,F,.02,O),0,Mt,0);for(let Mt of[-.4,.4])r(T,o(.11,.09,.2,.02,P()),Mt,.045,.05);let ht=-.38;for(let[Mt,rt,vt]of[[.055,.42,"#3a4670"],[.05,.44,"#e9e2d2"],[.06,.41,"#3a4670"],[.05,.43,"#7d8290"],[.055,.42,"#2f3a5e"]])r(T,o(Mt,rt,.25,.008,f(vt,.7)),ht+Mt/2,1.412+rt/2,0),ht+=Mt+.004;r(T,o(.4,.4,.02,.006,f("#e9e2d2",.7)),.19,1.625,-.02,{r:[-.12,0,0]});let dt=new Ct;dt.position.set(.21,1.615,.035),dt.rotation.x=-.12,H(dt,0,0,0,.19,.012,f("#26262d",.28));for(let Mt of[.09,.12,.15])r(dt,new Rt(new He(Mt,.0016,4,48),f("#5b5b68",.3)),0,0,.007,{ns:1});H(dt,0,0,.004,.062,.012,f("#8fc3e0",.5)),H(dt,0,0,.008,.012,.012,U()),T.add(dt);let mt=new Ct;mt.position.set(0,.8,.03),r(mt,new Rt(new He(.185,.024,12,40,fi),O),0,.215,0),r(mt,new Rt(new He(.16,.014,10,40,fi),S()),0,.215,0);for(let Mt of[-1,1]){r(mt,o(.035,.12,.05,.012,S()),Mt*.182,.195,0);let rt=new Ct;rt.position.set(Mt*.175,.125,0),rt.rotation.z=Mt*.12,r(rt,a([[0,-.045],[.092,-.045,.02],[.102,.005,.02],[.08,.045,.02],[0,.045]],O,32),0,0,0,{r:[0,0,-Mt*fi/2]}),r(rt,new Rt(new He(.07,.03,10,32),P()),-Mt*.045,0,0,{r:[0,fi/2,0]}),mt.add(rt)}T.add(mt);for(let Mt of[-1,1]){let rt=new Ct;rt.position.set(Mt*.205,.155,.02),r(rt,o(.33,.5,.27,.025,P()),0,.25,0),H(rt,0,.17,.135,.115,.02,O),H(rt,0,.17,.146,.092,.012,U()),H(rt,0,.17,.154,.04,.022,P()),H(rt,0,.38,.135,.055,.02,O),H(rt,0,.38,.146,.034,.014,S()),r(rt,l(.009,f("#9fe0ff",.3),8),.12,.045,.137,{ns:1}),T.add(rt)}return T},window:T=>y(T,A()),frame:T=>L(T,S()),lamp(){let T=new Ct;T.add(oe(.4,.4,!0,.55,.14)),r(T,a([[0,0],[.2,0,.01],[.2,.035,.015],[.04,.055,.02],[0,.055]],S(),40),0,0,0),r(T,a([[0,.05],[.022,.05],[.022,1.76],[0,1.76]],A(),20),0,0,0);let k=a([[.262,1.385],[.248,1.79]],f("#30303a",.5),44);k.material.side=be,r(T,k,0,0,0,{ns:1});for(let[F,O]of[[.262,1.385],[.248,1.79]])r(T,new Rt(new He(F,.007,8,48),S()),0,O,0,{r:[fi/2,0,0],ns:1});let W=a([[.252,1.39],[.239,1.785]],f("#e8f2f8",.7).clone(),44);return W.material.side=be,r(T,W,0,0,0),W.userData.live=!0,m(T,W,1,16768180),T},plant:()=>v({leaf:()=>d("leafs",()=>({map:x("#77838f","#a9b4bd"),roughness:.55})),pot(T){let k=d("conc",()=>({roughness:.92,map:g(128,128,(W,F,O)=>{W.fillStyle="#b9bcc2",W.fillRect(0,0,F,O);let ht=5,dt=()=>(ht=ht*16807%2147483647)/2147483647;for(let mt=0;mt<160;mt++)W.fillStyle=dt()<.5?"#a2a5ac":"#cdd0d5",W.beginPath(),W.arc(dt()*F,dt()*O,.8+dt()*2.4,0,7),W.fill()})}));r(T,o(.42,.4,.42,.03,k),0,.2,0),r(T,o(.34,.02,.34,.005,f("#4a3b34",1)),0,.402,0,{ns:1})}}),rug(){let T=new Ct,k=g(1024,1024,(ht,dt)=>{ht.fillStyle="#4a4a55",ht.fillRect(0,0,dt,dt);let mt=3,Mt=()=>(mt=mt*16807%2147483647)/2147483647;for(let rt=0;rt<26e3;rt++)ht.fillStyle=Mt()<.5?"#42424c":"#565663",ht.fillRect(Mt()*dt,Mt()*dt,3,3);ht.strokeStyle="#eceef2",ht.lineWidth=15,ht.beginPath(),ht.arc(512,512,440,0,7),ht.stroke()}),W=a([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],d("rugs",()=>({map:k,bumpMap:k,bumpScale:1,roughness:1})),72),F=W.geometry.attributes.uv,O=W.geometry.attributes.position;for(let ht=0;ht<F.count;ht++)F.setXY(ht,.5+O.getX(ht)/2,.5+O.getZ(ht)/2);return r(T,W,0,0,0,{ns:1}),W.scale.set(1.5,1,1.05),T.add(oe(3,2.1,!0,.4,.1)),T},trophy(){let T=new Ct,k=oe(1.5,.16,!1,.34,.12);k.rotation.set(0,0,0),k.position.set(0,-.05,.004),T.add(k),r(T,o(1.55,.085,.3,.025,A()),0,0,.15);for(let F of[-.55,.55])r(T,o(.04,.14,.18,.01,S()),F,-.1,.1);_(T,-.48,1.12,S(),P()),_(T,-.02,.82,S(),P());let W=new Ct;W.position.set(.48,.042,.16),r(W,a([[0,0],[.075,0,.01],[.075,.035,.015],[.02,.055,.01],[.016,.11],[0,.11]],P(),32),0,0,0),r(W,a([[0,.1],[.03,.1],[.075,.135,.04],[.085,.22],[.07,.315,.05],[.02,.35,.02],[0,.35]],S(),36),0,0,0);for(let F of[.165,.2,.235,.27])r(W,o(.115,.013,.03,.005,P()),0,F,.062,{ns:1});r(W,o(.016,.21,.02,.006,S()),0,.225,.083);for(let F of[-1,1])r(W,l(.017,S(),12),F*.09,.19,0);return T.add(W),T},mobile:()=>p(A(),(T,k)=>{r(T,c([[0,0,0],[0,-k+.13,0]],.005,P(),2)),r(T,h(.155,.06,S()),0,-k,0)}),cushion(T){let k=u(.66,.46,.25,d("navy",()=>({roughness:.75,map:g(256,192,(W,F,O)=>{W.fillStyle="#3a4670",W.fillRect(0,0,F,O),W.strokeStyle="#d5d9e2",W.lineWidth=17,W.beginPath(),W.moveTo(-10,O*.92),W.lineTo(F+10,O*.14),W.stroke()})})));D(k),r(T,k,-.24,.145,-.04,{r:[-fi/2,0,.35]})},nook:[13883101,4408142],stool:[4408142,13225172],wall:()=>d("wallst",()=>({roughness:.93,map:g(512,1024,(T,k,W)=>{let F=W*.7;T.fillStyle="#e3e5ea",T.fillRect(0,0,k,W),T.fillStyle="#dadde3",T.fillRect(0,0,k/2,W),T.fillStyle="#b4b9c3",T.fillRect(0,F,k,W-F),T.strokeStyle="#9aa0ac",T.lineWidth=5;for(let O of[0,1])T.beginPath(),T.roundRect(O*256+26,F+52,204,W-F-130,8),T.stroke();T.fillStyle="#4a4e58",T.fillRect(0,F-10,k,22)})})),floor:()=>d("floorst",()=>{let T=g(1024,1024,(k,W,F)=>{let O=11,ht=()=>(O=O*16807%2147483647)/2147483647,dt=12,mt=F/dt;for(let Mt=0;Mt<dt;Mt++){let rt=ht()*W,vt=W*(.4+ht()*.2);for(let[Ut,lt]of[[rt,vt],[rt+vt,W-vt]]){let Dt=134+(ht()*22|0);for(let N of[Ut%W,Ut%W-W])k.fillStyle=`rgb(${Dt},${Dt},${Dt+6})`,k.fillRect(N,Mt*mt,lt,mt),k.strokeStyle="#6d6d75",k.lineWidth=3,k.strokeRect(N,Mt*mt,lt,mt)}for(let Ut=0;Ut<16;Ut++){k.strokeStyle="rgba(90,90,98,.20)",k.lineWidth=1.5;let lt=Mt*mt+ht()*mt,Dt=ht()*W;k.beginPath(),k.moveTo(Dt,lt),k.lineTo(Dt+60+ht()*200,lt),k.stroke()}}});return{map:T,bumpMap:T,bumpScale:.8,roughness:.55}}),skirt:A,stoolLeg:S,desk:()=>t({id:"st",wood:A(),leg:S(),body:f("#30303a",.45),mic:P(),gold:S(),knob:S(),keys:["#24242b","#8fc3e0","#4b4b57"],mug:T=>q.mug(T),screen(T,k,W){T.fillStyle="#1c2440",T.fillRect(0,0,k,W),T.fillStyle="#2a3558",T.fillRect(0,0,k,26),T.fillRect(0,0,58,W),["#8fc3e0","#e9e2d2","#8fc3e0"].forEach((F,O)=>{let ht=62+O*58;T.fillStyle="#243056",T.fillRect(64,ht-24,k-70,48),T.fillStyle=F;for(let dt=0;dt<48;dt++){let mt=4+Math.abs(cc(dt*.55+O*2)*lc(dt*.21+O))*36;T.fillRect(70+dt*6.4,ht-mt/2,3.4,mt)}T.beginPath(),T.arc(29,ht,11,0,7),T.fill()}),T.fillStyle="#ff8f8f",T.fillRect(214,26,3,W),T.beginPath(),T.arc(k-20,13,6,0,7),T.fill()}}),bed(){let T=ye.cloth(15001324);return i({frame:A(),leg:S(),quilt:ye.cloth(4279412),fold:ye.cloth(14277860),linen:T,pillow:T,puff:.006,head(k){r(k,o(1.24,.66,.07,.03,A()),0,.62,-.945);for(let W of[-.405,0,.405])r(k,o(.395,.44,.09,.04,w()),W,.76,-.895);r(k,o(1.24,.018,.09,.006,S()),0,.985,-.935)},extra(k){r(k,u(.46,.3,.15,ye.cloth(4408142)),0,.61,-.43,{r:[-1.02,0,0]})}})},chair(){let T=new Ct,k=w();T.add(oe(.5,.5,!0,.5,.16));for(let W=0;W<5;W++){let F=W/5*2*fi+fi/2,O=cc(F),ht=lc(F);r(T,c([[0,.095,0],[O*.12,.085,ht*.12],[O*.235,.062,ht*.235]],.017,S(),4)),r(T,l(.028,P(),12),O*.235,.028,ht*.235)}return r(T,a([[0,.07],[.034,.07],[.03,.37],[0,.37]],S(),20),0,0,0),r(T,o(.47,.115,.46,.05,k),0,.448,-.01),r(T,o(.43,.4,.085,.04,k),0,.74,.245,{r:[.14,0,0]}),r(T,o(.1,.34,.03,.012,S()),0,.6,.262,{r:[.14,0,0]}),r(T,o(.3,.085,.05,.022,f("#3a4670",.6)),0,.875,.232,{r:[.14,0,0]}),T},chest(){let T=new Ct,k=1.42,W=.5,F=.42,O=A(),ht=.12+W+.04;T.add(oe(k,F,!1,.6));for(let rt of[-1,1])for(let vt of[-1,1])r(T,a([[0,0],[.022,0,.008],[.022,.14],[0,.14]],S(),16),rt*(k/2-.1),0,vt*(F/2-.08));r(T,o(k,.055,F,.02,O),0,.148,0),r(T,o(k+.04,.055,F+.03,.02,O),0,.12+W+.012,0),r(T,o(k-.02,W,.03,.01,P()),0,.12+W/2,-F/2+.02);for(let rt of[-1,0,1])r(T,o(.05,W,F-.01,.014,O),rt*(k/2-.025),.12+W/2,0);let dt=["#3a4670","#e9e2d2","#8a90a0","#26262d","#c9ccd4","#5a6a9c","#e9e2d2","#8fb6d0","#3a4670","#26262d","#c9ccd4","#7d8290","#e9e2d2","#3a4670"];for(let rt of[-1,1])for(let vt=0;vt<13;vt++){let Ut=.36+vt*7%3*.006;r(T,o(.036,Ut,.33,.004,f(dt[(vt+(rt>0?5:0))%14],.75)),rt*.345-.265+vt*.0405,.177+Ut/2,.01,{r:[0,0,vt===12?-.05:0]})}let mt=new Ct;mt.position.set(-.34,ht,0),r(mt,o(.5,.075,.36,.018,P()),0,.04,0),r(mt,a([[0,.078],[.155,.078,.006],[.155,.094,.006],[0,.094]],S(),44),-.055,0,0),r(mt,a([[0,.094],[.148,.094,.004],[.148,.101,.004],[0,.101]],f("#1f1f26",.25),44),-.055,0,0),r(mt,a([[0,.101],[.048,.101],[.048,.104],[0,.104]],f("#8fc3e0",.5),28),-.055,0,0,{ns:1});for(let rt of[.075,.1,.125])r(mt,new Rt(new He(rt,.0014,4,44),f("#565663",.3)),-.055,.1015,0,{r:[fi/2,0,0],ns:1});r(mt,a([[0,.078],[.026,.078,.006],[.024,.135,.006],[0,.135]],S(),20),.175,0,-.105),r(mt,c([[.175,.128,-.105],[.172,.13,0],[.13,.122,.085],[.07,.112,.062]],.0065,S(),12)),r(mt,o(.03,.012,.022,.004,P()),.066,.11,.06);for(let rt of[.06,.115])r(mt,l(.015,S(),12),.2,.082,rt);T.add(mt),r(T,a([[0,0],[.06,0,.02],[.072,.1,.03],[.03,.19,.02],[.036,.225,.008],[.028,.225,.008],[.022,.19],[0,.12]],f("#d8dbe2",.35),30),.2,ht,0),s(T,.19,ht+.16,0,.22,"#f4f6fa",.2,1.2),s(T,.21,ht+.16,.01,.16,"#b9c6e6",.32,4.4);let Mt=new Ct;Mt.position.set(.5,ht,.02),Mt.rotation.y=.3,r(Mt,o(.24,.15,.2,.012,f("#e3e5ea",.7)),0,.075,0),r(Mt,o(.25,.045,.21,.01,f("#d3d6dd",.7)),0,.165,0),r(Mt,o(.045,.19,.214,.006,f("#3a4670",.5)),0,.096,0);for(let rt of[-1,1])r(Mt,new Rt(new He(.034,.011,8,20),f("#3a4670",.5)),rt*.036,.205,0,{r:[.5,0,rt*.5]});return T.add(Mt),T},flowers:()=>e({wood:f("#a9adb6",.85),soil:f("#4a3b34",1),bloom(T){[-.27,0,.27].forEach((k,W)=>{n(T,k,.19,0,8,.21,W%2?"#93a1ac":"#74838f");for(let F=0;F<4;F++)s(T,k+[-.05,.06,.02,-.03][F],.2,[.03,.05,-.05,-.06][F],.19+F*.028+W%2*.02,["#f7f8fb","#aebbe0","#f7f8fb"][W],.3,F*1.6+W)})}}),yarn(){let T=new Ct,k=A();T.add(oe(.44,.4,!1,.55)),r(T,o(.42,.03,.36,.01,k),0,.03,0);for(let W of[-1,1])r(T,o(.42,.17,.022,.008,k),0,.115,W*.17),r(T,o(.022,.17,.34,.008,k),W*.2,.115,0),r(T,o(.13,.022,.012,.005,S()),0,.155,W*.184);return["#3a4670","#e9e2d2","#8a90a0","#8fb6d0","#26262d","#c9ccd4","#5a6a9c"].forEach((W,F)=>{let O=o(.335,.335,.018,.004,f(W,.75));r(T,O,(F%3-1)*.008,.215,-.125+F*.036,{r:[-.13+F*.012,0,0]})}),H(T,0,.225,.118,.135,.006,f("#1f1f26",.25)),H(T,0,.225,.123,.045,.006,f("#8fc3e0",.5)),T}};return q};var{sin:kr,cos:Wd,abs:fc,min:uu,max:uc,PI:Qi,sqrt:F2}=Math,dc=(i,t,e)=>i+(t-i)*e,Ws=i=>(i=uc(0,uu(1,i)),i*i*(3-2*i)),Uo=.44,Yd=.68,Zd=.64,Xd=.555,hc=.905,B2=(i,t)=>{let e=dc(.445,.33,Ws((t-.34)/.26))*(1-Ws((t-.62)/.17)),n=dc(.455,.34,Ws((t-.22)/.32));return e/(1+(fc(i)/n)**5)*(1-Ws((fc(i)-.38)/.15))};function qd(i,t,e,{body:n=!1,lift:s=0,puff:r=.012,side:o=.2,uv:a=[1.5,1.8]}={}){let l=uc(6,Math.round((t-i)/.028)),h=.06,u=[],d=[],f=[];for(let m=0;m<=l;m++)for(let p=0;p<=52;p++){let v=dc(i,t,m/l),x=(p/52*2-1)*(Xd-h+h*Qi/2+o),y=fc(x),L=Xd-h,A=y,P=0,U=v,S=0;if(v>hc-h){let $=uu(Qi/2,(v-hc+h)/h);U=hc-h+h*kr($),S=h*(1-Wd($))+uc(0,v-hc+h-h*Qi/2)}if(y>L){let $=uu(Qi/2,(y-L)/h);A=L+h*kr($),P=-h*(1-Wd($)),y>L+h*Qi/2&&(P-=y-L-h*Qi/2)}let w=1-Ws((y-L+.1)/.12),D=F2(fc(kr(Qi*(x+.11)/.22)*kr(Qi*(U+.03)/.22)));P+=Uo+.05+s+r*D*(w*.8+.2)+.004*kr(x*13+U*5)*w-S,P=uc(P,Uo-.2),n&&(P+=B2(A,U)*(y>L?w*.6:1)),y>L&&(A+=s*.8*Ws((y-L)/h)+r*D*.6+.006*kr(U*17+(x>0?0:2))),u.push(x<0?-A:A,P,U),d.push(x/a[0]+.5,(v+.9)/a[1])}for(let m=0;m<l;m++)for(let p=0;p<52;p++){let v=m*53+p,x=v+52+1;f.push(v,x,v+1,v+1,x,x+1)}let g=new Me;g.setAttribute("position",new _e(new Float32Array(u),3)),g.setAttribute("uv",new _e(new Float32Array(d),2)),g.setIndex(f),g.computeVertexNormals();let _=new Rt(g,e.clone());return _.material.side=be,_}var $d=({put:i,box:t,turn:e,pad:n})=>s=>{let r=new Ct;r.add(oe(1.24,1.92,!1,.6));for(let l of[-1,1])for(let h of[-1,1])i(r,e([[0,0],[.034,0,.01],[.046,.16],[0,.16]],s.leg,18),l*.5,0,h*.84);i(r,t(1.16,.16,1.86,.035,s.frame),0,.22,0),i(r,t(1.1,.2,1.78,.06,s.linen),0,Uo-.1,0),i(r,n(.86,.5,.24,s.pillow),0,Uo+.115,-.64,{r:[-Qi/2+.3,0,0]}),s.head(r),s.foot?.(r);let o=l=>{let h=new Ct;return h.userData.live=!0,i(h,qd(l?.055:-.34,1.06,s.quilt,{body:l,puff:s.puff??.012,uv:s.uv})),i(h,qd(l?.04:-.355,l?.19:-.19,s.fold,{body:l,lift:(s.puff??.012)+.01,puff:.003,side:.185})),r.add(h),h},a=o(!1),c=o(!0);return s.extra&&s.extra(a),c.visible=!1,fu(r,a,c)},fu=(i,t,e)=>(e.visible=!1,i.userData.tuck=(n,s=0)=>{t.visible=!n,e.visible=!!n;let r=n?dc(.35,1,Ws(n))+s*.022:1;e.scale.y=r,e.position.y=(Uo+.05)*(1-r)},i);var Xe=i=>{throw new Error("room.bin："+i)},ys=(i,t=1e4)=>Number.isFinite(i)&&Math.abs(i)<=t?i:Xe("数"),On=(i,t,e)=>Array.isArray(i)&&i.length===t?i.map(n=>ys(n,e)):Xe("ならび"),Vr=(i,t)=>Number.isInteger(i)&&i>=0&&i<t?i:Xe("番号"),jd=["sofa","table","snack","shelf","window","frame","lamp","plant","rug","trophy","mobile","desk","bed","chair","chest","flowers","yarn","cushion","mug"],Kd=["wall","floor","skirt","stoolLeg","hug"],z2=["root","hip","chest","head","armL","armR","legL","legR"],{max:Yv,min:Zv,sin:k2}=Math,pc=(i,t,e)=>i+(t-i)*e;function V2(i){(!(i instanceof ArrayBuffer)||i.byteLength<12)&&Xe("短い");let t=new DataView(i),e=t.getUint32(4,!0),n=t.getUint32(8,!0),s=12+e;(t.getUint32(0)!==1396986417||e>4e6||e%4||s+n!==i.byteLength)&&Xe("形");let r;try{r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,12,e)))}catch{Xe("目次")}(r?.v!==1||r.body!=="jolly-green")&&Xe("版");for(let[u,d]of[["geo",4e3],["mat",1e3],["tex",60]])(!Array.isArray(r[u])||r[u].length>d)&&Xe(u);let o=(u,d)=>((!Number.isInteger(u)||u<0||u%4||u+d>n)&&Xe("場所"),s+u),a=0;for(let u of r.geo){(!Number.isInteger(u?.n)||u.n<3||u.n>4e5)&&Xe("点");let[d,f,g]=On(u.i,3,1e9);(f%3||f<3||g!==2&&g!==4||(a+=f)>12e6)&&Xe("面"),o(d,f*g);let _=g===2?new Uint16Array(i,s+d,f):new Uint32Array(i,s+d,f);for(let p of _)p>=u.n&&Xe("面の番号");let m=(p,v)=>{Array.isArray(p)||Xe("点"),o(p[0],u.n*v*2),On(p[1],v),On(p[2],v)};if(m(u.p,3),o(u.N,u.n*6),u.u&&m(u.u,2),u.m&&(m(u.m,3),o(u.mN,u.n*6)),u.w!==void 0||u.b!==void 0){o(u.b,u.n*4),o(u.w,u.n*4);for(let p of new Uint8Array(i,s+u.b,u.n*4))p>7&&Xe("骨")}}for(let u of r.tex){On(u,2,1e9),o(u[0],u[1]);let d=new Uint8Array(i,s+u[0],12);String.fromCharCode(...d.slice(0,4),...d.slice(8,12))!=="RIFFWEBP"&&Xe("絵")}for(let u of r.mat)Vr(u?.c,16777216),u.m&&Vr(u.m.t,r.tex.length),u.b&&u.b!=="wood"&&u.b!=="cloth"&&Xe("材質");let c=0,l=(u,d=0)=>{(!u||typeof u!="object"||typeof d!="number"||d>12||++c>6e3)&&Xe("部品"),u.p&&On(u.p,3),u.q&&On(u.q,4,1.01),u.s&&On(u.s,3),u.shade&&On([u.shade[0],u.shade[1],u.shade[3],u.shade[4]],4,50),u.light&&On(u.light,4,2**24),u.lit&&On(u.lit,2,2**24),u.g!==void 0&&(Vr(u.g,r.geo.length),Vr(u.m,r.mat.length),u.skin&&r.geo[u.g].b===void 0&&Xe("骨")),u.bone&&!z2.includes(u.bone)&&Xe("骨"),u.pin&&((!Array.isArray(u.pin)||u.pin.length!==2)&&Xe("かざり"),u.pin.forEach(f=>On(f,6))),u.k!==void 0&&!Array.isArray(u.k)&&Xe("部品");for(let f of u.k||[])l(f,d+1)};for(let u of jd)l(r.parts?.[u]);let h=u=>u.lamp&&u.g!==void 0||(u.k||[]).some(h);h(r.parts.lamp)||Xe("ランプの光");for(let u of Kd)Vr(r.mats?.[u],r.mat.length);On(r.nook,2,2**24),On(r.stool,2,2**24),r.wear=r.wear&&typeof r.wear=="object"?r.wear:{};for(let u in r.wear)(!/^[a-z0-9-]{1,24}$/.test(u)||!Array.isArray(r.wear[u])||r.wear[u].length>200)&&Xe("服"),r.wear[u].forEach(d=>l(d));return{h:r,buf:i,B:s}}async function Qd(i,t){let{h:e,B:n}=V2(i),s=await Promise.all(e.tex.map(async([_,m])=>{let p=new Image,v=URL.createObjectURL(new Blob([new Uint8Array(i,n+_,m)],{type:"image/webp"}));try{p.src=v,await p.decode()}finally{URL.revokeObjectURL(v)}return p})),r={},o=({t:_,r:m=[1,1]})=>{var p;return r[p=_+"/"+m]??(r[p]=(()=>{let v=new _n(s[_]);return v.colorSpace=ke,v.wrapS=v.wrapT=Vi,v.repeat.set(...On(m,2)),v.anisotropy=4,v.needsUpdate=!0,v})())},a=[],c=_=>a[_]??(a[_]=(()=>{let m=e.mat[_],p={color:m.c,side:m.s===1||m.s===2?m.s:0};if(m.o!==void 0&&Object.assign(p,{transparent:!0,opacity:ys(m.o,1),depthWrite:!m.nz}),m.m)p.map=o(m.m);else if(m.b){let v=m.b==="wood"?ye.wood():ye.cloth(16777215);p.map=v.map,p.bumpMap=v.bumpMap}return m.basic?new Ie({...p,toneMapped:!1}):(m.mb&&(p.bumpMap=p.map),p.bumpMap&&(p.bumpScale=ys(m.bs??1,10)),Object.assign(p,{roughness:ys(m.ro??.7,1),metalness:ys(m.me??0,1),flatShading:!!m.flat}),m.e&&(p.emissive=m.e,p.emissiveIntensity=ys(m.ei??1,10)),m.me2&&(p.emissiveMap=p.map),new mn(p))})()),l=([_,m,p],v,x)=>{let y=new Uint16Array(i,n+_,v*x),L=new Float32Array(v*x);for(let A=0;A<L.length;A++)L[A]=m[A%x]+y[A]*p[A%x];return new _e(L,x)},h=(_,m)=>new _e(new Int16Array(i,n+_,m*3),3,!0),u=(_,m)=>m[_]??(m[_]=(()=>{let p=e.geo[_],v=new Me;v.setAttribute("position",l(p.p,p.n,3)),v.setAttribute("normal",h(p.N,p.n)),p.u&&v.setAttribute("uv",l(p.u,p.n,2));let[x,y,L]=p.i;return v.setIndex(new _e(L===2?new Uint16Array(i,n+x,y):new Uint32Array(i,n+x,y),1)),p.m&&(v.morphAttributes.position=[l(p.m,p.n,3)],v.morphAttributes.normal=[h(p.mN,p.n)]),p.b!==void 0&&(v.setAttribute("skinIndex",new _e(new Uint8Array(i,n+p.b,p.n*4),4)),v.setAttribute("skinWeight",new _e(new Uint8Array(i,n+p.w,p.n*4),4,!0))),v})()),d=(_,m)=>{let p;if(_.shade){let[v,x,y,L,A]=_.shade;p=oe(v,x,!!y,L,A),p.rotation.set(0,0,0),p.position.set(0,0,0)}else if(_.light){let[v,x,y,L]=_.light;p=new Zi(v,x,y,L),p.visible=!1,m.night.push(A=>{p.visible=!!A,p.intensity=x*(A||0)})}else if(_.glow)p=Do(ys(_.glow,10)),p.visible=!1,m.night.push(v=>{p.visible=!!v,p.material.opacity=v});else if(_.halo)p=G2(),m.halo=p;else if(_.g!==void 0){let v=c(_.m);(_.pic||_.lit||_.scr)&&(v=v.clone());let x=u(_.g,m.geo);if(p=_.skin?new Ns(x,v):new Rt(x,v),_.skin&&(p.bind(m.M.body.skeleton,m.M.body.bindMatrix),p.frustumCulled=!1),p.castShadow=!!_.cs,p.receiveShadow=!_.nr,_.sit&&m.sit.push(p),_.pic==="out"){let y=t.picture(m.pic);v.map=y||t.skyOf(!1),t.view(m.g,p,y)}_.pic==="frame"&&(v.map=t.picture(m.pic)),_.lit&&m.night.push(y=>{v.emissive.set(y?_.lit[0]:0),v.emissiveIntensity=_.lit[1]*(y||0)}),_.scr&&(m.night.push(y=>{v.emissiveIntensity=y===1?.5:.25}),m.g.userData.live2=y=>{v.emissiveIntensity=y}),_.lamp&&(m.lamp=[p,_.lamp===1?void 0:Vr(_.lamp,2**24)])}else p=new Ct;_.p&&p.position.fromArray(_.p),_.q&&p.quaternion.fromArray(_.q),_.s&&p.scale.fromArray(_.s),_.ro&&(p.renderOrder=ys(_.ro,10)),_.live&&(p.userData.live=!0),_.cup&&(m.g.userData.cup=p),_.swing&&m.swing.push(p),_.tuck&&(m[_.tuck==="up"?"up":"flat"]=p),_.bone&&(p.userData.bone=_.bone),_.hang&&(m.hang=p),_.pin&&m.pin.push([p,..._.pin,..._.pin.map(v=>new Je().setFromUnitVectors(new B(0,0,1),new B(...v.slice(3)).normalize()))]);for(let v of _.k||[])p.add(d(v,m));return p},f=(_,m,p=new Ct)=>{let v={g:p,pic:m,geo:{},night:[],swing:[],sit:[],pin:[]},x=d(e.parts[_],v);return p.add(...x.children),v.lamp?t.lampOn(p,v.lamp[0],!0,v.lamp[1]):v.night.length&&(p.userData.night=y=>v.night.forEach(L=>L(y))),v.swing.length===3&&t.swing(p,v.swing),v.flat&&v.up&&fu(p,v.flat,v.up),p},g={nook:e.nook,stool:e.stool,look:H2(e.look),names:Object.keys(e.wear),window:_=>f("window",_),frame:_=>f("frame",_),cushion:_=>f("cushion","",_),mug:(_,m=0)=>{let p=f("mug");p.position.y=m,_.add(p)}};for(let _ of jd)g[_]??(g[_]=()=>f(_));for(let _ of Kd)g[_]=()=>c(e.mats[_]);return g.wear=(_,m)=>{let p={M:m,g:new Ct,geo:{},night:[],swing:[],sit:[],pin:[]},v=e.wear[_].map(P=>d(P,p)),x=new B(0,0,1),y=new Je,L=new Je,A=new Je;for(let P of v){let U=P.userData.bone;(U?m.B[U]:m.g).add(P),U==="head"&&m.K?.wool&&(P.position.y-=.56,P.position.multiplyScalar(1.17),P.position.y+=.56,P.scale.multiplyScalar(1.17)),P.traverse(S=>{S.userData.of=_})}return{step({bed:P,busy:U,night:S=0,t:w=0,s:D}){for(let $ of v)$.visible=!P&&!(p.hang&&U);for(let $ of p.sit)$.morphTargetInfluences[0]=D;for(let[$,H,q,T,k]of p.pin)$.position.set(pc(H[0],q[0],D),pc(H[1],q[1],D),pc(H[2],q[2],D)),$.quaternion.slerpQuaternions(T,k,D);if(p.hang&&!P&&!U){let $=p.hang.parent;$.updateWorldMatrix(!0,!1),p.hang.quaternion.copy($.getWorldQuaternion(y).invert()).multiply(m.g.getWorldQuaternion(L)).multiply(A.setFromAxisAngle(x,k2(w*1.7)*.05)),p.halo&&(p.halo.material.opacity=pc(.45,1,S))}},off(){for(let P of v)P.removeFromParent(),P.traverse(U=>U.geometry?.dispose())}}},g.end=()=>{a.forEach(_=>_?.dispose()),Object.values(r).forEach(_=>_.dispose())},g}var H2=i=>Object.fromEntries(["body","tint","trim","pot","top","leg"].map(t=>[t,Jd(i?.[t])]).concat([["towel",[0,1,2].map(t=>Jd(i?.towel?.[t]))]])),Jd=i=>/^#[0-9a-f]{6}$/i.test(i)?i:"#b0a090";function G2(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);return e.addColorStop(0,"rgba(255,196,110,.85)"),e.addColorStop(.35,"rgba(255,170,80,.30)"),e.addColorStop(1,"rgba(255,150,60,0)"),t.fillStyle=e,t.fillRect(0,0,96,96),new gs(new qi({map:new an(i),transparent:!0,depthWrite:!1,blending:ki,toneMapped:!1}))}var{sin:Hr,cos:Gr,PI:Fn,max:Kv,min:Qv}=Math,mc={"":{body:"#f5ead3",tint:"#a9bd92",trim:"#fff8e8",pot:"#d9785a",towel:["#f3d9a0","#e79a7c","#a9bd92"]},sweets:{body:"#fdeef0",tint:"#f3b3c0",trim:"#fffaf2",pot:"#f08ba0",towel:["#bfe6dc","#f7c3cd","#fbe3a8"]},studio:{body:"#4a4a55",tint:"#33333c",trim:"#c9ccd4",pot:"#3a4670",towel:["#c9ccd4","#3a4670","#8fc3e0"]}},tp=({put:i,box:t,turn:e,tube:n,ball:s,mat:r,col:o,tex:a,wood:c,pad:l,look:h=()=>null})=>{let u=()=>r("kd-steel",()=>({color:12896463,roughness:.28,metalness:.65})),d=()=>o("#fffdf6",.5),f=m=>{let p=mc[m]?null:h(m),v=p||mc[m]||mc[""],x=m==="studio";return{...v,zip:!!p,id:p||mc[m]?m:"",B:o(v.body,.32),T:o(v.tint,.32),R:o(v.trim,.4),top:p?o(p.top,.3):x?o("#26262d",.3):m==="sweets"?o("#e6b06a",.6):c(),grip:x?u():p||m==="sweets"?r("kd-gold",()=>({color:14264668,roughness:.35,metalness:.5})):c(),leg:x?u():p?o(p.leg,.42):c()}},g=(m,p,v,x,y=.09)=>{for(let L of[-1,1])for(let A of[-1,1])i(m,e([[0,0],[.024,0,.008],[.036,y],[0,y]],p.leg,16),L*(v/2-.08),0,A*(x/2-.08))},_=(m,p=0,v=0,x=0)=>{let y=new Ct;return y.userData.live=!0,y.position.set(p,v,x),m.add(y),y};return{fridge(m){let p=f(m),v=new Ct,x=.7,y=.58,L=.09,A=.96,P=1.46,U=y-.08;v.add(oe(x,y,!1,.6)),g(v,p,x,y);let S=-.04,w=r("kd-inn"+p.id,()=>({color:16317434,roughness:.6,emissive:16774096,emissiveIntensity:0}));i(v,t(x,A-L,.05,.02,p.T),0,(L+A)/2,-y/2+.025);for(let q of[-1,1])i(v,t(.05,A-L,U,.022,p.T),q*(x/2-.025),(L+A)/2,S);i(v,t(x,.06,U,.024,p.T),0,L+.03,S),i(v,t(x,P-A,U,.07,p.T),0,(A+P)/2,S),i(v,t(x-.1,A-L-.05,.012,.004,w),0,(L+A)/2+.01,-y/2+.056,{ns:1});for(let q of[-1,1])i(v,t(.012,A-L-.05,U-.06,.004,w),q*(x/2-.056),(L+A)/2+.01,S+.01,{ns:1});i(v,t(x-.1,.012,U-.06,.004,w),0,L+.066,S+.01,{ns:1}),i(v,t(x-.1,.012,U-.06,.004,w),0,A-.006,S+.01,{ns:1});for(let q of[.38,.66])i(v,t(x-.12,.014,U-.09,.004,p.R),0,q,S+.01,{ns:1});i(v,e([[0,0],[.12,0,.01],[.125,.012,.006],[0,.012]],d(),30),-.13,.667,-.02),i(v,e([[0,0],[.095,0,.01],[.095,.075,.015],[0,.075]],o("#fff6e6",.7),30),-.13,.679,-.02),i(v,e([[0,.028],[.0965,.028],[.0965,.044],[0,.044]],o("#ef8296",.6),30),-.13,.679,-.02,{ns:1});for(let q=0;q<5;q++)i(v,s(.019,o("#e2495a",.45),12),-.13+Gr(q*1.257)*.058,.764,-.02+Hr(q*1.257)*.058);for(let q of[.08,.2])i(v,e([[0,0],[.04,0,.008],[.052,.055],[0,.055]],o("#f7d37c",.4),22),q,.667,.02),i(v,e([[0,.052],[.052,.052],[.044,.068,.006],[0,.068]],o("#8a4a22",.35),22),q,.667,.02);i(v,e([[0,0],[.045,0,.01],[.045,.13,.03],[.024,.175,.01],[.026,.2],[0,.2]],d(),24),-.21,.387,-.02),i(v,e([[0,.195],[.029,.195,.004],[.029,.222,.006],[0,.222]],o("#7fb3d9",.5),20),-.21,.387,-.02);for(let[q,T]of[[-.08,"#d9485a"],[.02,"#f0b13c"]])i(v,e([[0,0],[.038,0,.01],[.038,.075,.012],[0,.075]],o(T,.3),20),q,.387,0),i(v,e([[0,.07],[.041,.07,.004],[.041,.096,.006],[0,.096]],p.R,20),q,.387,0);i(v,t(.15,.1,.12,.014,o("#f3dca4",.8)),.19,.44,-.02);for(let[q,T,k]of[[-.2,.02,"#dd4f45"],[-.1,-.05,"#dd4f45"],[-.1,.07,"#f0b13c"]])i(v,s(.052,o(k,.4),18),q,.215,T);i(v,s(.095,o("#a8cc7a",.8),20),.12,.25,-.02).scale.y=.85;let D=(q,T,k,W)=>{let F=T-q-.012,O=x-.004;i(k,t(O,F,.075,.034,p.B),O/2,(q+T)/2,0),i(k,n([[O-.09,(q+T)/2+W*.5,.035],[O-.09,(q+T)/2+W*.5,.075],[O-.09,(q+T)/2-W*.5,.075],[O-.09,(q+T)/2-W*.5,.035]],.013,p.grip,18))},$=_(v,-x/2+.002,0,y/2-.035);D(L,A,$,.26);for(let[q,T]of[[.3,.13],[.62,.13]])i($,t(x-.16,T*.5,.06,.012,p.R),x/2,q,-.065),i($,e([[0,0],[.027,0,.006],[.027,.09,.02],[.014,.13],[0,.13]],o(q<.5?"#f0a24a":"#8fbf6a",.35),18),x/2-.12,q+.01,-.065),i($,e([[0,0],[.03,0,.006],[.03,.1,.01],[0,.1]],o(q<.5?"#d9485a":"#f6ecd6",.4),18),x/2+.02,q+.01,-.065);let H=new Ct;H.position.set(-x/2+.002,0,y/2-.035),D(A,P,H,.14),i(H,t(.13,.15,.004,.001,o("#fff3c4",.9)),.2,1.2,.04,{r:[0,0,.06],ns:1}),i(H,s(.015,o("#d9785a",.4),12),.2,1.262,.043);for(let q=0;q<3;q++)i(H,t([.08,.09,.06][q],.006,.002,5e-4,o("#b9a48a",.9)),.2,1.225-q*.028,.043,{r:[0,0,.06],ns:1});return v.add(H),i(v,t(.3,.13,.22,.02,p.id==="studio"?o("#2b2b33",.5):o("#e9cfa2",.9)),-.12,P+.065,-.05),i(v,e([[0,0],[.055,0,.01],[.062,.1,.01],[.054,.1],[.05,.02],[0,.02]],o(p.pot,.4),24),.18,P,-.05),v.userData.open=q=>{$.rotation.y=-1.95*q,w.emissiveIntensity=q*.55},v},kitchen(m){let p=f(m),v=new Ct,x=1.26,y=.58,L=.74,A=-.32,P=.07;v.add(oe(x,y,!1,.6)),i(v,t(x-.06,.09,y-.1,.01,o(p.id==="studio"?"#26262d":"#8a6a48",.8)),0,.045,-.02),i(v,t(x,L-.13,y-.04,.03,p.B),0,.085+(L-.13)/2,-.02);let U=L,S=.36,w=.36,D=.3,$=.02;i(v,t(S-w/2+x/2+.02,.05,y+.02,.014,p.top),(-x/2-.02+S-w/2)/2,U-.025,0),i(v,t(x/2+.02-S-w/2,.05,y+.02,.014,p.top),(x/2+.02+S+w/2)/2,U-.025,0),i(v,t(w+.01,.05,y/2+.01-$-D/2,.012,p.top),S,U-.025,(y/2+.01+$+D/2)/2),i(v,t(w+.01,.05,y/2+.01+$-D/2,.012,p.top),S,U-.025,(-y/2-.01+$-D/2)/2),i(v,t(w+.02,.012,D+.02,.004,u()),S,U-.115,$);for(let lt of[-1,1])i(v,t(.014,.11,D+.02,.004,u()),S+lt*w/2,U-.06,$),i(v,t(w+.02,.11,.014,.004,u()),S,U-.06,$+lt*D/2);i(v,n([[S,U-.01,-.2],[S,U+.17,-.2],[S,U+.23,-.15],[S,U+.21,-.07],[S,U+.16,-.055]],.014,p.id==="sweets"?p.grip:u(),26));for(let lt of[-1,1])i(v,s(.021,p.R,12),S+lt*.075,U+.018,-.2);i(v,t(x,.15,.03,.01,p.R),0,U+.075,-y/2+.015);let H=.5;i(v,t(H,.4,.03,.02,p.T),A+.01,.34,y/2-.035);let q=r("kd-oven"+p.id,()=>({color:4860956,roughness:.25,emissive:16751164,emissiveIntensity:0}));i(v,t(H-.13,.2,.012,.02,q),A+.01,.32,y/2-.016),i(v,n([[A-.17,.495,y/2-.02],[A-.17,.495,y/2+.02],[A+.19,.495,y/2+.02],[A+.19,.495,y/2-.02]],.011,p.grip,20));for(let lt=0;lt<4;lt++)i(v,e([[0,0],[.024,0,.004],[.021,.026,.006],[0,.026]],p.grip,18),A-.15+lt*.107,.6,y/2-.045,{r:[Fn/2,0,0]});for(let lt of[-1,1])i(v,t(.275,.42,.026,.018,p.T),S-.02+lt*.142,.335,y/2-.035),i(v,s(.018,p.grip,14),S-.02+lt*.035,.4,y/2-.005);i(v,t(.56,.1,.026,.016,p.T),S-.02,.607,y/2-.035),i(v,s(.018,p.grip,14),S-.02,.607,y/2-.005),i(v,t(.17,.23,.012,.004,o(p.towel[1],.95)),S+.1,.44,y/2+.014),i(v,t(.17,.035,.014,.003,o(p.towel[0],.95)),S+.1,.37,y/2+.0145,{ns:1}),i(v,t(.5,.014,.4,.008,o("#33302e",.35)),A,U+.007,0);let T=_(v),k=new Ie({color:16753978,toneMapped:!1});for(let lt of[.075,.092]){let Dt=new Rt(new He(lt,.007,6,30),k);Dt.rotation.x=Fn/2,Dt.position.set(A,U+.026,P),T.add(Dt)}T.visible=!1;for(let lt=0;lt<4;lt++){let Dt=lt*Fn/2+.4;i(v,t(.13,.01,.012,.003,u()),A+Gr(Dt)*.07,U+.034,P+Hr(Dt)*.07,{r:[0,-Dt,0]})}let W=U+.04,F=o(p.pot,.35),O=e([[0,0],[.125,0,.025],[.135,.125,.006],[.123,.125,.004],[.115,.02],[0,.02]],F,40);i(v,O,A,W,P);for(let lt of[-1,1])i(v,n([[A+lt*.128,W+.09,P-.035],[A+lt*.175,W+.095,P-.03],[A+lt*.175,W+.095,P+.03],[A+lt*.128,W+.09,P+.035]],.011,F,16));let ht=_(v,A,W+.088,P);i(ht,e([[0,0],[.121,0]].reverse(),r("kd-soup",()=>({color:15976824,roughness:.35,side:be})),32),0,0,0,{ns:1});for(let[lt,Dt,N]of[[.05,.02,"#ea8a3c"],[-.04,.05,"#9cc06a"],[-.05,-.04,"#ea8a3c"],[.03,-.06,"#fff3d8"],[.075,-.03,"#9cc06a"]])i(ht,s(.017,o(N,.6),10),lt,.002,Dt,{ns:1}).scale.y=.5;let dt=lt=>{i(lt,e([[0,.036],[.05,.034],[.105,.02,.02],[.138,0],[.138,-.008],[0,-.008]].reverse(),F,40)),i(lt,s(.02,p.grip,14),0,.05,0)},mt=_(v,A,W+.128,P),Mt=_(v,.02,U+.135,-.205);dt(mt),dt(Mt),Mt.rotation.x=1.35,Mt.visible=!1;let rt=.13,vt=.045;i(v,t(.2,.016,.26,.008,p.id==="studio"?o("#e9e2d2",.6):o("#edc98a",.7)),vt,U+.008,rt);let Ut=e([[0,0],[.01,.004],[.027,.12,.012],[0,.13]],o("#ea8a3c",.6),16);i(v,Ut,vt-.035,U+.04,rt-.06,{r:[Fn/2,0,.12]});for(let lt=0;lt<3;lt++)i(v,e([[0,0],[.022,0,.004],[.022,.012,.004],[0,.012]],o("#ef9a4c",.6),16),vt+.05,U+.016,rt-.06+lt*.05);for(let[lt,Dt,N]of[[-.58,"#f6ecd6",.1],[-.5,"#cf6f50",.085]])i(v,e([[0,0],[.03,0,.006],[.03,N,.008],[0,N]],o(Dt,.4),18),lt,U,-.21),i(v,e([[0,N],[.026,N,.004],[.024,N+.028,.008],[0,N+.028]],p.grip,18),lt,U,-.21);return v.userData.pot=[A,W+.12,P],v.userData.cook=lt=>{T.visible=lt>0,mt.visible=!lt,Mt.visible=!!lt,q.emissiveIntensity=lt?.8:0},v.userData.stir=lt=>{ht.rotation.y=lt},v},tv(m){let p=f(m),v=p.id==="studio",x=new Ct,y=1.1,L=.4,A=.4;x.add(oe(y,L,!1,.55));for(let O of[-1,1])for(let ht of[-1,1])i(x,e([[0,0],[.017,0,.006],[.028,.14],[0,.14]],p.leg,16),O*(y/2-.09),0,ht*(L/2-.07));i(x,t(y,A-.13,L,.03,v?p.B:p.zip||p.id==="sweets"?p.T:c()),0,.13+(A-.13)/2,0);for(let O of[-1,1])i(x,t(y/2-.06,A-.2,.024,.016,p.id===""?p.B:p.R),O*(y/4-.008),.265,L/2),i(x,s(.017,p.grip,14),O*.055,.265,L/2+.018);let P=.92,U=.6,S=A+.045,w=v?o("#26262d",.3):p.id==="sweets"?p.B:p.T;for(let O of[-1,1])i(x,t(.1,.05,.2,.012,p.leg),O*.28,A+.022,0);i(x,t(P,U,.2,v?.025:.075,w),0,S+U/2,-.02),i(x,t(.56,.4,.1,.05,w),-.03,S+U/2,-.14);let D=v?0:-.085,$=v?.86:.66,H=v?.52:.47;i(x,t($+.035,H+.035,.03,v?.012:.05,p.R),D,S+U/2,.077);let q=a(1280,200,(O,ht,dt)=>{for(let mt=0;mt<4;mt++){O.save(),O.translate(mt*320,0),O.beginPath(),O.rect(0,0,320,200),O.clip();let Mt=O.createLinearGradient(0,0,0,200);Mt.addColorStop(0,"#8fd0ea"),Mt.addColorStop(1,"#fdf0c8"),O.fillStyle=Mt,O.fillRect(0,0,320,200),O.fillStyle="#fff";for(let[Ut,lt,Dt]of[[50+mt*7,44,17],[72+mt*7,38,22],[96+mt*7,46,16],[238-mt*5,62,13],[255-mt*5,57,17]])O.beginPath(),O.arc(Ut,lt,Dt,0,7),O.fill();O.fillStyle="#a5cf7c",O.beginPath(),O.ellipse(80,214,170,66,0,0,7),O.fill(),O.fillStyle="#86b862",O.beginPath(),O.ellipse(260,222,150,62,0,0,7),O.fill();let rt=[0,-14,0,-14][mt],vt=[-.16,0,.16,0][mt];O.translate(160,112+rt),O.rotate(vt),O.fillStyle="#ffd257",O.strokeStyle="#e09a34",O.lineWidth=5,O.lineJoin="round",O.beginPath();for(let Ut=0;Ut<10;Ut++){let lt=Ut%2?33:58,Dt=Ut*Fn/5-Fn/2;O.lineTo(Gr(Dt)*lt,Hr(Dt)*lt)}O.closePath(),O.stroke(),O.fill(),O.fillStyle="#5a3218";for(let Ut of[-13,13])O.beginPath(),O.ellipse(Ut,-5,4.5,6.5,0,0,7),O.fill();O.fillStyle="#f2937f";for(let Ut of[-24,24])O.beginPath(),O.arc(Ut,8,6,0,7),O.fill();O.strokeStyle="#5a3218",O.lineWidth=4,O.beginPath(),O.arc(0,5,8,.2,Fn-.2),O.stroke(),O.restore(),O.save(),O.translate(mt*320,0),O.fillStyle="#ef8296",O.font="700 34px sans-serif";for(let[Ut,lt]of[[60,96],[258,112]])O.fillText("♪",Ut,lt-[0,12,4,16][mt]);O.restore()}});q.repeat.set(.25,1);let T=new mn({map:q,emissiveMap:q,emissive:16777215,emissiveIntensity:.62,roughness:.4}),k=r("kd-off"+p.id,()=>({roughness:.22,map:a(128,80,(O,ht,dt)=>{let mt=O.createLinearGradient(0,0,ht,dt);mt.addColorStop(0,"#5a6468"),mt.addColorStop(.45,"#343b3f"),mt.addColorStop(1,"#23282b"),O.fillStyle=mt,O.fillRect(0,0,ht,dt),O.fillStyle="rgba(255,255,255,.10)",O.beginPath(),O.moveTo(18,0),O.lineTo(52,0),O.lineTo(20,dt),O.lineTo(-14,dt),O.fill()})})),W=_(x,D,S+U/2,.0935),F=new Rt(new je($,H),k);if(F.receiveShadow=!0,W.add(F),!v){for(let O of[0,1])i(x,e([[0,0],[.04,0,.006],[.034,.03,.008],[0,.03]],p.grip,22),P/2-.085,S+U-.13-O*.12,.078,{r:[Fn/2,0,0]});for(let O=0;O<4;O++)i(x,t(.085,.01,.008,.002,p.R),P/2-.085,S+.1+O*.03,.08,{ns:1});i(x,e([[0,0],[.07,0,.01],[.045,.045,.02],[0,.05]],p.grip,24),0,S+U-.01,-.03);for(let O of[-1,1])i(x,n([[O*.02,S+U+.02,-.03],[O*.2,S+U+.27,-.05]],.006,u(),4)),i(x,s(.016,p.R,12),O*.2,S+U+.275,-.05)}return x.userData.play=O=>{F.material=O==null?k:T,O!=null&&(q.offset.x=Math.floor(O*2.6)%4*.25)},x.userData.glow=O=>{T.emissiveIntensity=.62+O*.25},x.userData.off=()=>{q.dispose(),T.dispose()},x},washer(m){let p=f(m),v=new Ct,x=.62,y=.84,L=.56;v.add(oe(x,L,!1,.6)),g(v,p,x,L,.06),i(v,t(x,y-.05,L,.055,p.B),0,.05+(y-.05)/2,0),i(v,t(x-.06,.115,.02,.012,p.T),0,y-.09,L/2),i(v,e([[0,0],[.036,0,.006],[.03,.034,.008],[0,.034]],p.grip,24),-.19,y-.09,L/2+.008,{r:[Fn/2,0,0]});let A=r("kd-led",()=>({color:10477760,emissive:8380592,emissiveIntensity:.5,roughness:.4}));i(v,t(.13,.045,.008,.006,A),.02,y-.09,L/2+.01,{ns:1});for(let D of[.15,.21])i(v,s(.013,p.R,12),D,y-.09,L/2+.01);let P=.4,U=L/2;i(v,new Rt(new He(.205,.03,14,56),p.T),0,P,U+.008),i(v,new Rt(new He(.176,.011,10,56),u()),0,P,U+.026),i(v,e([[0,0],[.19,0],[.19,.006],[0,.006]],o("#7d8d96",.5),44),0,P,U-.002,{r:[Fn/2,0,0],ns:1});let S=_(v,0,P,U+.006);for(let D=0;D<8;D++){let $=D*Fn/4;i(S,s(.008,o("#5a6870",.6),8),Gr($)*.155,Hr($)*.155,.002,{ns:1})}p.towel.concat("#fffdf6","#7fb3d9").forEach((D,$)=>{let H=$*1.257+.3,q=s(.062,o(D,.95),18);i(S,q,Gr(H)*.092,Hr(H)*.092,.012,{r:[0,0,H],ns:1}),q.scale.set(.85,1.15,.42)});for(let D=0;D<9;D++){let $=D*2.4,H=.05+D%3*.045;i(S,s(.012+D%2*.006,d(),10),Gr($)*H,Hr($)*H,.04,{ns:1})}let w=new Rt(new Ke(.185,36,14,0,2*Fn,0,Fn/2),new mn({color:14676730,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1}));return w.scale.y=.32,w.rotation.x=Fn/2,w.position.set(0,P,U+.012),w.renderOrder=2,v.add(w),i(v,t(.028,.09,.026,.01,p.grip),.213,P,U+.036),p.towel.forEach((D,$)=>i(v,t(.25-$*.008,.045,.2-$*.006,.02,o(D,.95)),-.12,y+.022+$*.044,-.04,{r:[0,[.05,-.06,.03][$],0]})),i(v,e([[0,0],[.046,0,.012],[.046,.12,.02],[.02,.15],[0,.15]],o(p.id==="studio"?"#8fc3e0":"#a9d3e6",.35),24),.15,y,-.05),i(v,e([[0,.145],[.026,.145,.005],[.024,.185,.008],[0,.185]],p.R,20),.15,y,-.05),v.userData.spin=D=>{S.rotation.z=-D,A.emissiveIntensity=D?.9:.35},v}}};function np(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Me,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ep(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=ep(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ep(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new _e(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var No=new B;function Qn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;No.copy(t),No[n]=0,No.normalize();let l=.5*o/(o+a),h=1-No.angleTo(i)/c;return Math.sign(No[e])===1?h*l:a/(o+a)+l+l*(1-h)}var gc=class extends Xi{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,c=new B,l=new B(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new B,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=Qn(g,c,"z","y",r,n),d[p+1]=1-Qn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-Qn(g,c,"z","y",r,n),d[p+1]=1-Qn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-Qn(g,c,"x","z",r,t),d[p+1]=Qn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Qn(g,c,"x","z",r,t),d[p+1]=1-Qn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-Qn(g,c,"x","y",r,t),d[p+1]=1-Qn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=Qn(g,c,"x","y",r,t),d[p+1]=1-Qn(g,c,"y","x",r,e);break}}};var ip=7,vs=()=>(ip=ip*16807%2147483647)/2147483647,wn=(i,t,e,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new an(r);return o.colorSpace=ke,o.wrapS=o.wrapT=Vi,o.repeat.set(n,s),o.anisotropy=4,o},yu=(i,t,e,n,s,r)=>{i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle=s;for(let o=0;o<r;o++){let a=vs()*e,c=vs()*6;i.globalAlpha=.1+vs()*.22,i.lineWidth=.8+vs()*2,i.beginPath(),i.moveTo(0,a);for(let l=0;l<=t;l+=16)i.lineTo(l,a+Math.sin(l/t*6.283+c)*4);i.stroke()}i.globalAlpha=1},du=(i,t)=>wn(128,128,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let r=0;r<n;r+=4)for(let o=0;o<s;o+=4)(r+o)/4%2<1&&(e.globalAlpha=.12+vs()*.2,e.fillRect(r,o,4,4))},3,2),Fe=!1,pu={},Qe=(i,t)=>{var e;return pu[e=(Fe?"r:":"")+i]??(pu[e]=(()=>{let{userData:n,...s}=t(),r=new mn({roughness:.68,...s});return n&&(r.userData=n),r})())},Le=()=>Fe?ye.wood():Qe("wood",()=>({map:wn(256,256,(i,t,e)=>yu(i,t,e,"#e2a257","#a8662a",46)),roughness:.5})),vu=()=>Fe?ye.dark():Qe("dark",()=>({map:wn(128,128,(i,t,e)=>yu(i,t,e,"#94602f","#5f3a18",26))})),ce=(i,t=.62)=>Qe(i+t,()=>({color:i,roughness:t})),W2=[];var mu={},X2=(i,t=.012)=>{let e=mu[t]??(mu[t]=(()=>{let s=new Ie({color:5911064,side:$e});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position+normalize(normal)*${t};`)},s.customProgramCacheKey=()=>"ln"+t,s})()),n=new Rt(i.geometry,e);return i.add(n),W2.push(n),i},pt=(i,t,e=0,n=0,s=0,r={})=>{if(t.position.set(e,n,s),t.castShadow=!r.ns,t.receiveShadow=!0,r.r&&t.rotation.set(...r.r),Fe){let o=t.material.userData.uv;o&&(t.geometry=zd(t.geometry,o))}else r.nl||X2(t,r.t);return i.add(t),t},ee=(i,t,e,n,s)=>new Rt(new gc(i,t,e,n<.016?1:n<.031?2:n<.05?3:5,Math.min(n,i/2.01,t/2.01,e/2.01)),s),ge=(i,t,e=40)=>{let n=[];return i.forEach(([s,r,o=0],a)=>{let c=i[a-1],l=i[a+1];if(!o||!c||!l)return n.push(new Pt(s,r));let h=new Pt(s,r),u=new Pt(c[0],c[1]).sub(h),d=new Pt(l[0],l[1]).sub(h);u.setLength(Math.min(o,u.length()/2)),d.setLength(Math.min(o,d.length()/2));for(let f=0;f<=6;f++){let g=f/6,_=(1-g)*(1-g),m=g*g;n.push(new Pt(s+u.x*_+d.x*m,r+u.y*_+d.y*m))}}),new Rt(new Wa(n,e),t)},hn=(i,t,e,n=24)=>new Rt(new ai(new jn(i.map(s=>new B(...s))),n,t,10),e),Oo=(i,t,e,n,s,r=1)=>{let o=ge([[0,0],[.055,0,.02],[.075,.03,.03],[.078,.125,.008],[.066,.125,.008],[.062,.1],[0,.1]].map(c=>c.map(l=>l*r)),ce(s,.4),28);pt(i,o,t,e,n,{t:.007}),pt(i,new Rt(new He(.036*r,.012*r,8,20),ce(s,.4)),t+.083*r,e+.065*r,n,{t:.006});let a=ge([[0,.103*r],[.064*r,.103*r]],ce("#5b3216",.3),24);a.material.side=be,pt(i,a,t,e,n,{nl:1,ns:1})},es=(i,t,e,n)=>{let r=[],o=[];for(let h of[1,-1])for(let u=0;u<=18;u++)for(let d=0;d<=18;d++){let f=u/18*2-1,g=d/18*2-1,_=Math.pow(Math.max(0,(1-f*f)*(1-g*g)),.36),m=1-.07*(1-f*f)*Math.abs(g)**3,p=1-.07*(1-g*g)*Math.abs(f)**3;r.push(f*i/2*p,g*t/2*m,h*e/2*_)}let a=19,c=a*a;for(let h=0;h<2;h++)for(let u=0;u<18;u++)for(let d=0;d<18;d++){let f=h*c+u*a+d;h?o.push(f,f+1,f+a,f+1,f+a+1,f+a):o.push(f,f+a,f+1,f+1,f+a,f+a+1)}let l=new Me;return l.setAttribute("position",new me(r,3)),l.setAttribute("uv",new me(r.length/3*2,2).copyArray(r.filter((h,u)=>u%3<2).map(h=>h*2))),l.setIndex(o),l.computeVertexNormals(),new Rt(l,n)},xu=()=>Fe?ye.plaid():Qe("plaid",()=>({map:wn(128,128,(i,t,e)=>{i.fillStyle="#f3ead3",i.fillRect(0,0,t,e),i.fillStyle="#8a9d5f",i.globalAlpha=.55;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)},2,2)}));function yc(i,t,e,n){let s=i.userData.light=new Zi(n||(e?16757865:16761994),e?10:3.6,12,1.45),r=Do(e?2.1:1.7);s.position.set(0,1.58,.02),r.position.copy(s.position),s.shadow.mapSize.set(1024,1024),s.shadow.radius=6,s.shadow.bias=-.002,s.shadow.normalBias=.03,s.shadow.camera.near=.12,s.castShadow=!0,s.visible=r.visible=!1,i.add(s,r);let o=s.intensity;i.userData.night=a=>{s.visible=r.visible=!!a,s.intensity=o*a,r.material.opacity=a,t.castShadow=!a,t.material.emissive.set(a?16758886:0),t.material.emissiveIntensity=.85*a,t.material.needsUpdate=!0}}var Fo={},_c={},ap=()=>{};function vc(i,t){return i?Fo[i]??(Fo[i]=(()=>{let e=new qa().load(_c[i]?.src||`img/room/${i}.webp`,()=>ap());e.colorSpace=ke,e.anisotropy=8,e.userData={lit:!!_c[i]?.lit};let n=_c[i]?.crop||{"sweets-frame":[.165,.125,.67,.75],"studio-frame":[.105,.085,.79,.83]}[i];return n&&(e.offset.set(n[0],n[1]),e.repeat.set(n[2],n[3])),e})()):null}var cp=(i,t)=>wn(128,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.strokeStyle=t,e.lineWidth=5,e.beginPath(),e.moveTo(64,0),e.lineTo(64,s),e.stroke(),e.lineWidth=2.5;for(let r=30;r<s;r+=30)for(let o of[-1,1])e.beginPath(),e.moveTo(64,r),e.lineTo(64+o*60,r-34),e.stroke()}),Bo=.47,q2=.44,Y2=i=>i*i,gu=i=>$d({put:pt,box:ee,turn:ge,pad:es})(i),In={rug(){let i=new Ct,t=Fe?ye.rug():Qe("rug",()=>({map:wn(512,512,(r,o)=>{r.fillStyle="#d9aa6c",r.fillRect(0,0,o,o),r.strokeStyle="#a87438",r.lineWidth=2,r.globalAlpha=.45;for(let a=10;a<256;a+=9)r.beginPath(),r.arc(256,256,a,0,7),r.stroke();r.globalAlpha=1,r.strokeStyle="#fbefd6",r.lineWidth=9,r.setLineDash([26,18]),r.beginPath(),r.arc(256,256,226,0,7),r.stroke()}),roughness:.95})),e=ge([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],t,64),n=e.geometry.attributes.uv,s=e.geometry.attributes.position;for(let r=0;r<n.count;r++)n.setXY(r,.5+s.getX(r)/2,.5+s.getZ(r)/2);return pt(i,e,0,0,0,{ns:1}),e.scale.set(1.5,1,1.05),Fe&&i.add(oe(3,2.1,!0,.4,.1)),i},sofa(){let i=new Ct,t=Fe?ye.cloth(14725756):Qe("sofa",()=>({map:du("#dfb27a","#b98549"),roughness:.9})),e=Fe?ye.cloth(16445660):Qe("seat",()=>({map:du("#f3e4c8","#d5bd92"),roughness:.9}));pt(i,ee(2.05,.13,.86,.05,Le()),0,.17,0);for(let n of[-.85,.85])for(let s of[-.3,.3])pt(i,ge([[0,0],[.05,0,.02],[.06,.12,.01],[0,.12]],Le(),20),n,0,s);pt(i,ee(1.98,.86,.3,.15,t),0,.66,-.3,{r:[-.1,0,0]});for(let n of[-1.03,1.03])pt(i,ee(.32,.56,.9,.155,t),n,.46,.02);for(let n of[-.44,.44])pt(i,ee(.86,.2,.68,.085,e),n,Bo-.1,.1);for(let n of[-.5,0,.5])pt(i,new Rt(new Ke(.03,14,10),t),n,.86,-.155,{t:.007});return pt(i,es(.46,.42,.2,xu()),-.7,.7,.04,{r:[-.22,.25,.12]}),Fe&&i.add(oe(2.3,.95,!1,.6)),pt(i,es(.44,.4,.2,Fe?ye.cloth(13595730):ce("#d9704a",.85)),.7,.69,.04,{r:[-.22,-.25,-.12]}),i},table(){let i=new Ct;return Fe&&i.add(oe(.68,.68,!0,.55)),pt(i,ge([[0,0],[.34,0,.03],[.34,.06,.04],[.12,.1,.03],[.075,.17,.03],[.1,.3,.05],[.07,.44,.03],[.12,.53,.02],[0,.53]],Le()),0,0,0),pt(i,ge([[0,.53],[.56,.53,.03],[.56,.61,.03],[0,.61]],Le(),56),0,0,0),i},snack(){let i=new Ct;pt(i,ge([[0,0],[.17,0,.02],[.26,.03,.01],[.25,.037,.01],[.16,.015],[0,.015]],ce("#f6ecd6",.4)),0,0,0,{t:.007});let t=new Ct;t.userData.live=!0,Oo(t,0,0,0,"#f7eedb"),t.position.set(-.09,.018,.03),i.add(t),i.userData.cup=t;let e=(n,s,r)=>{let c=[],h=[[0,0]];for(let g=0;g<=8;g++){let _=-.42+.84*g/8;h.push([Math.cos(_)*.23,Math.sin(_)*.23])}for(let g=1;g<h.length-1;g++)c.push(h[0],h[g+1],h[g]);let u=[];for(let g of c)u.push(g[0],s,g[1]);for(let g=0;g<h.length;g++){let _=h[g],m=h[(g+1)%h.length];u.push(_[0],0,_[1],_[0],s,_[1],m[0],0,m[1],m[0],0,m[1],_[0],s,_[1],m[0],s,m[1])}let d=new Me;d.setAttribute("position",new me(u,3)),d.computeVertexNormals();let f=new Rt(d,ce(r,.8));f.material.side=be,pt(i,f,0,.018+n,-.02,{nl:1,r:[0,-.5,0]})};return e(0,.035,"#f2c65c"),e(.035,.03,"#fff6e6"),e(.065,.035,"#f2c65c"),e(.1,.022,"#fff6e6"),pt(i,new Rt(new Ke(.03,16,12),ce("#dc4638",.35)),.13,.168,.05,{t:.006}),i},shelf(){let i=new Ct,t=.98,e=1.95,n=.4;pt(i,ee(t,e,.05,.02,vu()),0,e/2+.08,-n/2+.03);for(let r of[-1,1])pt(i,ee(.08,e,n,.035,Le()),r*(t/2-.04),e/2+.08,0);for(let r of[.12,.76,1.38,e+.04])pt(i,ee(t-.02,.08,n,.035,Le()),0,r,0);for(let r of[-.36,.36])pt(i,ee(.12,.1,.2,.03,Le()),r,.05,.05);let s=-.36;for(let[r,o,a]of[[.1,.36,"#8a9d5f"],[.11,.42,"#d9785a"],[.1,.37,"#f1e4c8"],[.1,.32,"#8a9d5f"],[.07,.28,"#f1e4c8"]])pt(i,ee(r,o,.24,.015,ce(a)),s+r/2,1.42+o/2,.02,{t:.008}),s+=r+.006;return pt(i,ge([[0,0],[.075,0,.02],[.08,.16,.03],[.055,.19,.01],[.06,.23,.01],[0,.23]],ce("#f6ecd6",.45),24),.3,1.42,.02,{t:.008}),Oo(i,-.28,.8,.04,"#f6ecd6",1.35),Oo(i,-.02,.8,.04,"#d9785a",1.35),["#f1e4c8","#e3cfa6","#8a9d5f"].forEach((r,o)=>pt(i,ee(.26,.062,.2,.012,ce(r)),.27,.835+o*.066,.03,{t:.008})),Fe?(i.add(oe(1,.42,!1,.6)),nv(i)):pt(i,ee(.56,.3,.26,.07,Qe("bsk",()=>({map:du("#d49a55","#8f5a26")}))),0,.31,.03),i},window(i,t=Le()){let e=new Ct,n=1.45,s=1.5,r=.13,o=vc(i),a=Fe?new Rt(new je(n-.1,s-.1),new Ie({map:o||zr(!1),toneMapped:!1})):new Rt(new je(n-.1,s-.1),new Ie({map:wn(256,256,(c,l,h)=>{let u=c.createLinearGradient(0,0,0,h);u.addColorStop(0,"#9fd4f3"),u.addColorStop(1,"#dff2fb"),c.fillStyle=u,c.fillRect(0,0,l,h),c.fillStyle="#fff";for(let[d,f,g]of[[60,70,18],[82,62,24],[106,72,18],[170,150,18],[194,142,25],[220,152,17]])c.beginPath(),c.arc(d,f,g,0,7),c.fill()})}));a.position.set(0,s/2,.012),e.add(a),e.userData.night=c=>{tv(e)||a.material.color.set(c?3491196:16777215)},e.userData.real=Fe,Fe&&pi.sweets.view(e,a,o);for(let c of[-1,1])pt(e,ee(r,s,.13,.045,t),c*(n/2-r/2),s/2,.05);for(let c of[r/2,s-r/2])pt(e,ee(n,r,.13,.045,t),0,c,.05);return pt(e,ee(.075,s-.1,.09,.03,t),0,s/2,.05),pt(e,ee(n-.1,.075,.09,.03,t),0,s/2,.052),pt(e,ee(n+.2,.1,.26,.04,t),0,-.03,.1),e},frame(i,t=Le()){let e=new Ct;if(Fe){let a=oe(.8,1,!1,.3,.09);a.rotation.set(0,0,0),a.position.set(.02,-.04,.004),e.add(a)}let n=.8,s=1,r=.11,o=new Rt(new je(n-.1,s-.1),new mn({roughness:.9,map:vc(i)||wn(280,360,(a,c,l)=>{a.fillStyle="#f8edd6",a.fillRect(0,0,c,l),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#f1e6cb",a.beginPath(),a.ellipse(136,272,98,20,0,0,7),a.fill(),a.stroke(),a.beginPath(),a.arc(205,205,30,0,7),a.lineWidth=24,a.stroke(),a.strokeStyle="#d9643f",a.lineWidth=11,a.stroke(),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#d9643f",a.beginPath(),a.moveTo(62,166),a.lineTo(206,166),a.bezierCurveTo(206,240,180,266,134,266),a.bezierCurveTo(88,266,62,240,62,166),a.fill(),a.stroke(),a.fillStyle="#6a3a1c",a.beginPath(),a.ellipse(134,166,72,14,0,0,7),a.fill(),a.stroke(),a.lineWidth=9,a.lineCap="round";for(let h of[112,152])a.beginPath(),a.moveTo(h,132),a.bezierCurveTo(h-22,112,h+22,98,h,76),a.stroke()})}));o.position.z=.02,e.add(o);for(let a of[-1,1])pt(e,ee(r,s,.08,.03,t),a*(n/2-r/2),0,.04);for(let a of[-1,1])pt(e,ee(n,r,.08,.03,t),0,a*(s/2-r/2),.04);return e},lamp(){let i=new Ct;pt(i,ge([[0,0],[.2,0,.03],[.2,.05,.03],[.05,.09,.02],[.03,.13,.02],[.027,1.45],[0,1.45]],Le(),32),0,0,0),Fe&&i.add(oe(.4,.4,!0,.55,.14));let t=ge([[.27,1.38],[.17,1.8],[.155,1.8],[.255,1.38],[.27,1.38]],(Fe?ye.cloth(16510678):ce("#f7e8cc",.85)).clone(),40);return pt(i,t,0,0,0),t.userData.live=!0,t.material.side=be,yc(i,t,Fe),i},plant(i){let t=new Ct;Fe&&t.add(oe(.44,.44,!0,.6)),i?i.pot(t):pt(t,ge([[0,0],[.16,0,.03],[.215,.32],[.25,.32,.02],[.25,.42,.03],[.2,.42,.01],[.19,.38],[0,.38]],ce(Fe?"#bf7a55":"#cd7340",.8),36),0,0,0);let e=i?i.leaf():Qe("leaf",()=>({map:cp("#86a058","#b5c981"),roughness:.55}));for(let[n,s,r,o]of[[0,.1,1,.36],[1.3,.62,.66,.31],[2.9,.6,.7,.31],[4.3,.66,.64,.3],[5.4,.5,.72,.3]]){let l=[],h=[],u=[];for(let _ of[1,-1])for(let m=0;m<=16;m++)for(let p=0;p<=8;p++){let v=m/16,x=p/8*2-1,y=o/2*Math.pow(Math.sin(Math.PI*Math.pow(v,.78)),.85)+.012*(1-v),L=s*(.35+v*.9),A=.01*Math.sqrt(Math.max(0,1-x*x));l.push(y*x,r*v*Math.cos(L*.8),r*v*Math.sin(L)*.9+.1*x*x*y*4*.5+_*A),h.push(p/8,v)}let d=9,f=17*d;for(let _=0;_<2;_++)for(let m=0;m<16;m++)for(let p=0;p<8;p++){let v=_*f+m*d+p;_?u.push(v,v+d,v+1,v+1,v+d,v+d+1):u.push(v,v+1,v+d,v+1,v+d+1,v+d)}let g=new Me;g.setAttribute("position",new me(l,3)),g.setAttribute("uv",new me(h,2)),g.setIndex(u),g.computeVertexNormals(),pt(t,new Rt(g,e),0,.36,0,{r:[0,n,0],t:.009})}return t}},lp=()=>Qe("gold",()=>({color:16171086,roughness:.27,metalness:.22,emissive:8012800,emissiveIntensity:.35})),xc=(i,t,e)=>{let n=i*.52,s=Math.PI/5,r=10,o=60,a=[],c=[];for(let u of[1,-1])for(let d=0;d<=r;d++)for(let f=0;f<=o;f++){let g=f/o*Math.PI*2,_=Math.abs((g/(2*s)+.5)%1-.5)*2*s,m=Math.min(s,Math.sqrt(_*_+.016)),p=i*n*Math.sin(s)/(i*Math.sin(m)+n*Math.sin(s-m)),v=Math.sin(d/r*Math.PI/2);a.push(Math.sin(g)*p*v,Math.cos(g)*p*v,u*t*Math.cos(d/r*Math.PI/2))}let l=(r+1)*(o+1);for(let u=0;u<2;u++)for(let d=0;d<r;d++)for(let f=0;f<o;f++){let g=u*l+d*(o+1)+f,_=g+o+1;u?c.push(g,g+1,_,g+1,_+1,_):c.push(g,_,g+1,g+1,_,_+1)}let h=new Me;return h.setAttribute("position",new me(a,3)),h.setAttribute("uv",new me(new Float32Array(a.length/3*2),2)),h.setIndex(c),h.computeVertexNormals(),new Rt(h,e)},vn=(i,t,e=20)=>new Rt(new Ke(i,e,Math.round(e*.7)),t),bc=(i,t,e,n,s,r,o)=>{for(let a=0;a<s;a++){let c=a/s*6.283+.4,l=a%2?.75:.35,h=vn(1,ce(o,.55),12);h.scale.set(r*.26,r*.5,r*.07);let u=new Ct;h.position.y=r*.5,u.add(h),h.castShadow=h.receiveShadow=!0,u.position.set(t,e,n),u.rotation.set(0,c,0);let d=new Ct;d.rotation.x=l,u.remove(h),d.add(h),u.add(d),i.add(u)}},Wr=(i,t,e,n,s,r,o=.12,a=0)=>{let c=new Ct;c.position.set(t,e,n),c.rotation.set(o*Math.cos(a),0,-o*Math.sin(a)),pt(c,hn([[0,0,0],[.008,s*.5,0],[0,s,0]],.007,ce("#7f9a55"),6));for(let l=0;l<6;l++){let h=l/6*6.283,u=vn(1,ce(r,.7),7);u.scale.set(.034,.012,.022),pt(c,u,Math.cos(h)*.036,s+.008,Math.sin(h)*.036,{r:[0,-h,.25]})}pt(c,vn(.021,ce("#eebb48",.7),8),0,s+.014,0),i.add(c)},Mc=(i,t,e,n=lp(),s=vu())=>{let r=new Ct;r.position.set(t,.042,.16),r.scale.setScalar(e),pt(r,ee(.2,.055,.16,.012,s),0,.028,0),pt(r,ee(.15,.035,.12,.01,s),0,.07,0),pt(r,ge([[0,.085],[.062,.085,.01],[.055,.105,.01],[.018,.135,.02],[.018,.165,.01],[.032,.175,.01],[.03,.19,.01],[.075,.215,.03],[.125,.3,.03],[.133,.4],[.142,.408,.006],[.136,.418,.006],[.122,.41],[.11,.3],[0,.24]],n,36));for(let a of[-1,1])pt(r,hn([[a*.128,.385,0],[a*.185,.4,0],[a*.205,.345,0],[a*.165,.285,0],[a*.1,.262,0]],.0125,n,20));let o=xc(.042,.012,n);pt(r,o,0,.33,.128,{r:[-.12,0,0]}),i.add(r)},_u=(i,t)=>{let e=new Ct;for(let s of[-.42,.42])pt(e,hn([[s,0,0],[s,0,.36]],.018,i,4));pt(e,hn([[-.64,0,.36],[0,0,.36],[.64,0,.36]],.028,i,8));for(let s of[-.64,.64])pt(e,vn(.036,i,14),s,0,.36);let n=[[-.42,.62],[0,.92],[.42,.46]].map(([s,r],o)=>{let a=new Ct;return a.userData.live=!0,a.position.set(s,-.02,.36),t(a,r,o),a.rotation.y=[.35,-.25,.5][o],e.add(a),a});return hp(e,n),e};function hp(i,t){i.userData.wind=0,i.userData.sway=e=>{let n=i.userData.wind;t.forEach((s,r)=>{s.rotation.z=Math.sin(e*.8+r*1.7)*.035+Math.sin(e*4.2+r*.9)*.16*n,s.rotation.y=[.35,-.25,.5][r]+Math.sin(e*.5+r*2.1)*.35+Math.sin(e*2.6+r)*.7*n})}}Object.assign(In,{trophy(){let i=new Ct,t=oe(1.5,.16,!1,.34,.12);t.rotation.set(0,0,0),t.position.set(0,-.05,.004),i.add(t),pt(i,ee(1.55,.085,.3,.04,Le()),0,0,.15);for(let e of[-.55,.55])pt(i,ee(.05,.15,.18,.02,Le()),e,-.1,.1);return Mc(i,-.48,1.12),Mc(i,-.02,.82),pt(i,ge([[0,0],[.075,0,.02],[.095,.13,.02],[.083,.13,.01],[.075,.11],[0,.11]],ce("#f4ead6",.45),28),.48,.042,.16),bc(i,.48,.14,.16,7,.21,"#7f9c58"),i},mobile(){return _u(Le(),(i,t)=>{pt(i,hn([[0,0,0],[0,-t+.12,0]],.006,vu(),2)),pt(i,xc(.155,.052,Qe("star",()=>({color:16763733,roughness:.38,emissive:9064960,emissiveIntensity:.38}))),0,-t,0)})},chest(){let i=new Ct,t=1.42,e=.5,n=.42;i.add(oe(t,n,!1,.6));for(let o of[-1,1])for(let a of[-1,1])pt(i,ge([[0,0],[.028,0,.01],[.04,.13],[0,.13]],Le(),16),o*(t/2-.1),0,a*(n/2-.08));pt(i,ee(t,e,n,.05,Le()),0,.12+e/2,0),pt(i,ee(t+.06,.05,n+.05,.024,Le()),0,.12+e+.015,0);for(let o of[-1,1])for(let a of[0,1])pt(i,ee(t/2-.07,e/2-.055,.03,.014,Le()),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.005),pt(i,vn(.021,ce("#f1e2c4",.4),14),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.035);let s=.12+e+.04;pt(i,ge([[0,0],[.055,0,.02],[.088,.08,.04],[.04,.17,.03],[.05,.21,.01],[.042,.21,.01],[.03,.17],[0,.1]],ce("#8fa7a0",.35),30),-.46,s,.02),Wr(i,-.47,s+.15,.02,.2,"#fbf3e4",.22,1.2),Wr(i,-.45,s+.15,.03,.25,"#e79a7c",.1,3.2),Wr(i,-.46,s+.15,.01,.17,"#fbf3e4",.38,5);let r=new Ct;r.position.set(.42,s,.02),r.rotation.y=.35,pt(r,ee(.24,.15,.2,.014,ce("#f0dcc0",.8)),0,.075,0),pt(r,ee(.25,.045,.21,.012,ce("#e8cfae",.8)),0,.165,0),pt(r,ee(.045,.19,.214,.008,ce("#cf6f50",.6)),0,.096,0);for(let o of[-1,1])pt(r,new Rt(new He(.034,.011,8,20),ce("#cf6f50",.6)),o*.036,.205,0,{r:[.5,0,o*.5]});return i.add(r),i},desk(i={}){let t=i.wood||Le(),e=i.body||ce("#f3ead9",.45),n=i.mic||ce("#6d5140",.45),s=new Ct,r=1.4,o=.62,a=.72;s.add(oe(r,o,!1,.42)),pt(s,ee(r,.06,o,.028,t),0,a,0);for(let m of[-1,1])for(let p of[-1,1])pt(s,ge([[0,0],[.022,0,.008],[.036,a-.03],[0,a-.03]],i.leg||t,18),m*(r/2-.09),0,p*(o/2-.08));pt(s,ee(.42,.17,o-.1,.02,t),.42,a-.11,0),pt(s,ee(.36,.115,.025,.012,t),.42,a-.112,o/2-.045),pt(s,vn(.018,i.knob||ce("#f1e2c4",.4),14),.42,a-.112,o/2-.022);let c=a+.03;pt(s,ee(.25,.018,.17,.008,e),-.06,c+.009,-.15),pt(s,ee(.05,.14,.03,.012,e),-.06,c+.07,-.17),pt(s,ee(.72,.44,.045,.03,e),-.06,c+.3,-.14);let l=Qe("screen"+(i.id||""),()=>({roughness:.35,emissive:16777215,emissiveIntensity:.25,map:wn(384,224,i.screen||((m,p,v)=>{let x=m.createLinearGradient(0,0,0,v);x.addColorStop(0,"#cfe6df"),x.addColorStop(1,"#f8ecd0"),m.fillStyle=x,m.fillRect(0,0,p,v),m.fillStyle="#a9c487",m.beginPath(),m.ellipse(110,250,190,90,0,0,7),m.fill(),m.fillStyle="#8fb06f",m.beginPath(),m.ellipse(300,260,180,80,0,0,7),m.fill(),m.fillStyle="#fff7e2",m.beginPath(),m.arc(292,62,26,0,7),m.fill(),m.fillStyle="rgba(255,255,255,.88)",m.beginPath(),m.roundRect(22,24,112,120,12),m.fill(),m.fillStyle="#d58a68";for(let y=0;y<4;y++)m.beginPath(),m.roundRect(36,42+y*25,[84,60,74,48][y],9,4),m.fill()}))}));l.emissiveMap=l.map,s.userData.live2=m=>{l.emissiveIntensity=m},pt(s,new Rt(new je(.66,.38),l),-.06,c+.3,-.1155,{ns:1}),pt(s,ee(.4,.018,.14,.008,i.body||ce("#f3ead9",.5)),-.08,c+.009,.11);let h=Qe("keys"+(i.id||""),()=>({roughness:.6,map:wn(256,96,(m,p,v)=>{m.fillStyle=i.keys?.[0]||"#e6d9c0",m.fillRect(0,0,p,v);for(let x=0;x<4;x++)for(let y=0;y<12;y++)m.fillStyle=(y*7+x*3)%11===0?i.keys?.[1]||"#a9bd86":i.keys?.[2]||"#fffaf0",m.beginPath(),m.roundRect(5+y*20.7,5+x*22.6,17,18,4),m.fill()})}));pt(s,new Rt(new je(.375,.118),h),-.08,c+.0195,.11,{r:[-Math.PI/2,0,0],ns:1}),pt(s,ee(.055,.026,.085,.013,i.body||ce("#fffaf0",.4)),.2,c+.013,.12),pt(s,ge([[0,0],[.068,0,.01],[.068,.018,.008],[.012,.028,.01],[.009,.17],[0,.17]],n,28),-.5,c,.08);let u=new Ct;if(u.position.set(-.5,c+.235,.08),u.rotation.set(-.3,.5,0),pt(u,ge([[0,-.085],[.034,-.08,.01],[.036,.012],[0,.012]],n,26)),pt(u,ge([[.04,.01],[.042,.022,.004],[.036,.022]],i.gold||lp(),26)),pt(u,ge([[0,.088],[.028,.082,.02],[.039,.05,.02],[.036,.022],[0,.022]].reverse(),Qe("mesh",()=>({color:14273976,roughness:.4,metalness:.4})),26)),s.add(u),i.mug){let m=new Ct;i.mug(m),m.position.set(.34,c,.1),s.add(m)}else Oo(s,.34,c,.1,"#d9785a",.95);let d=ce("#fff3dc",.6).clone();pt(s,ge([[0,0],[.06,0,.01],[.064,.022,.006],[.05,.026]],i.gold||t,28),.54,c,-.12);let f=ge(Array.from({length:19},(m,p)=>{let v=p/18*Math.PI,x=-Math.cos(v);return[Math.sin(v)*.092*(1-.13*x),.125+x*.118]}),d,30);pt(s,f,.54,c+.012,-.12);let g=new Zi(16760954,3.2,6,1.6),_=Do(.95);return g.position.set(.54,c+.3,.12),_.position.set(.54,c+.13,-.12),g.visible=_.visible=!1,s.add(g,_),s.userData.night=m=>{g.visible=_.visible=!!m,g.intensity=3.4*(m||0),_.material.opacity=m,d.emissive.set(m?16761466:0),d.emissiveIntensity=.95*(m||0),l.emissiveIntensity=m===1?.5:.25},s},chair(){let i=new Ct,t=ye.cloth(11911311);i.add(oe(.44,.44,!0,.5,.16));for(let e of[-1,1])for(let n of[-1,1])pt(i,hn([[e*.2,0,n*.2],[e*.15,.42,n*.15]],.021,Le(),4));pt(i,ge([[0,.4],[.235,.4,.02],[.24,.445,.02],[0,.445]],Le(),40)),pt(i,ge([[0,.44],[.2,.44,.02],[.222,.475,.03],[.19,.505,.03],[0,.512]],t,40));for(let e of[-.13,0,.13])pt(i,hn([[e,.43,.19],[e*1.12,.8,.265]],.013,Le(),4));pt(i,hn([[-.215,.8,.2],[-.12,.815,.262],[0,.82,.28],[.12,.815,.262],[.215,.8,.2]],.032,Le(),24));for(let e of[-1,1])pt(i,vn(.032,Le(),12),e*.215,.8,.2);return i},bed(){let i=Le(),t=ye.cloth(16512230);return gu({frame:i,leg:i,quilt:xu(),uv:[1.12,1.12],fold:ye.cloth(16182486),linen:t,pillow:t,head(e){for(let n of[-.55,.55])pt(e,ge([[0,0],[.036,0,.01],[.04,1.04],[0,1.04]],i,22),n,0,-.93),pt(e,vn(.052,i,18),n,1.07,-.93);pt(e,hn([[-.55,.93,-.93],[-.28,1.02,-.93],[0,1.05,-.93],[.28,1.02,-.93],[.55,.93,-.93]],.036,i,30)),pt(e,ee(1.1,.07,.045,.018,i),0,.5,-.93);for(let n=-3;n<=3;n++)pt(e,hn([[n*.138,.5,-.93],[n*.138,1.04-Y2(n)*.013,-.93]],.017,i,4))},foot(e){for(let n of[-.55,.55])pt(e,ge([[0,0],[.034,0,.01],[.036,.55],[0,.55]],i,20),n,0,.93),pt(e,vn(.044,i,16),n,.575,.93);pt(e,ee(1.1,.065,.045,.018,i),0,.5,.93),pt(e,ee(1.1,.055,.04,.016,i),0,.32,.93)},extra(e){pt(e,es(.36,.3,.15,ye.cloth(13595730)),.2,q2+.17,-.43,{r:[-1.02,0,.18]})}})},stool(i=13595730,t=Le()){let e=new Ct;e.add(oe(.4,.4,!0,.55,.16));for(let n=0;n<3;n++){let s=n/3*6.283+.5;pt(e,hn([[Math.cos(s)*.19,0,Math.sin(s)*.19],[Math.cos(s)*.13,.32,Math.sin(s)*.13]],.022,t,4))}return pt(e,ge([[0,.3],[.215,.3,.02],[.22,.335,.02],[0,.335]],t,36)),pt(e,ge([[0,.33],[.2,.33,.03],[.228,.375,.03],[.19,.43,.05],[0,.44]],ye.cloth(i),40)),pt(e,vn(.017,ce("#f1e2c4",.6),12),0,.438,0),e},stool2(){return In.stool(15786694)},nook(i){let t=new Ct,[e,n]=i?.nook||[13620651,16050898];t.add(oe(1.5,1.18,!0,.32,.1));let s=ge([[0,0],[1,0,.01],[1,.022,.01],[0,.022]],ye.cloth(e),64);pt(t,s,0,0,0,{ns:1}),s.scale.set(.76,1,.6);let r=new Rt(new He(1,.022,8,72),ye.cloth(n));if(pt(t,r,0,.02,0,{r:[Math.PI/2,0,0],ns:1}),r.scale.set(.75,.59,1),i)i.cushion(t);else{let u=es(.64,.52,.27,ye.cloth(10334836)),d=u.geometry.attributes.position;for(let f=0;f<d.count;f++){let g=d.getX(f),_=d.getY(f),m=Math.hypot(g,_);d.setZ(f,d.getZ(f)*(1-.45*Math.exp(-m*m/.006))*(1+.05*Math.sin(Math.atan2(_,g)*8)*Math.exp(-m*m/.03)))}u.geometry.computeVertexNormals(),pt(t,u,-.24,.145,-.04,{r:[-Math.PI/2,0,.35]}),pt(t,vn(.027,ce("#f1e2c4",.5),14),-.24,.222,-.04).scale.y=.6}let o=.025;[["#d9785a",.26,.19,.1],["#f1e4c8",.25,.18,-.15],["#8a9d5f",.22,.16,.22]].forEach(([u,d,f,g])=>{let _=new Ct;_.position.set(.42,o,-.18),_.rotation.y=g,pt(_,ee(d,.042,f,.008,ce(u)),0,.021,0),pt(_,ee(d-.012,.03,f-.004,.003,ce("#fbf4e4",.9)),.008,.021,.004),t.add(_),o+=.043});let a=new Ct;a.userData.live=!0,t.userData.book=a,a.position.set(.26,.026,.24),a.rotation.y=-.35;let c=Qe("page",()=>({roughness:.9,side:be,map:wn(256,192,(u,d,f)=>{u.fillStyle="#fdf6e6",u.fillRect(0,0,d,f),u.fillStyle="#bcd3a0",u.beginPath(),u.ellipse(64,170,70,46,0,0,7),u.fill(),u.fillStyle="#f0c14f",u.beginPath(),u.arc(88,56,18,0,7),u.fill(),u.fillStyle="#d9785a",u.fillRect(40,104,34,28),u.beginPath(),u.moveTo(34,106),u.lineTo(57,82),u.lineTo(80,106),u.fill(),u.fillStyle="#b9a48a";for(let g=0;g<6;g++)u.fillRect(150,44+g*20,[80,72,84,60,78,40][g],5)})}));pt(a,ee(.36,.012,.25,.005,ce("#d9785a")),0,.006,0);let l=new je(.34,.235,24,1),h=l.attributes.position;for(let u=0;u<h.count;u++){let d=Math.abs(h.getX(u))/.17;h.setZ(u,.028*Math.sqrt(d)*(1.25-d*.75))}return l.computeVertexNormals(),pt(a,new Rt(l,c),0,.014,0,{r:[-Math.PI/2,0,0]}),t.add(a),t},yarn(){let i=new Ct,t=ye.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=be,i.add(oe(.42,.42,!0,.55,.14)),pt(i,ge([[0,0],[.17,0,.03],[.225,.25],[.205,.25],[.155,.03],[0,.03]],t,44)),pt(i,new Rt(new He(.216,.018,10,52),ye.basket()),0,.252,0,{r:[Math.PI/2,0,0]});let e=n=>Qe("yarn"+n,()=>({color:n,roughness:1,bumpScale:3,bumpMap:wn(128,128,(s,r,o)=>{s.fillStyle="#777",s.fillRect(0,0,r,o),s.lineWidth=3;for(let a=-20;a<40;a++)s.strokeStyle=a&1?"#fff":"#222",s.beginPath(),s.moveTo(a*8,0),s.lineTo(a*8+64,o),s.stroke()},2,2)}));return[[-.075,.235,.05,.115,"#d98a6c"],[.09,.225,.055,.105,"#f3e6cc"],[.01,.24,-.085,.11,"#98ab70"]].forEach(([n,s,r,o,a],c)=>pt(i,vn(o,e(a),24),n,s,r,{r:[c,c*2,.4]})),i},flowers(i={}){let t=i.wood||Le(),e=new Ct,n=.86,s=.32,r=.24;e.add(oe(n,s,!1,.55));for(let o of[-1,1])for(let a of[.06,.175])pt(e,ee(n,.105,.03,.012,t),0,a+.02,o*(s/2-.015));for(let o of[-1,1])for(let a of[.06,.175])pt(e,ee(.03,.105,s-.05,.012,t),o*(n/2-.03),a+.02,0);return pt(e,ee(n-.07,.03,s-.06,.01,i.soil||ce("#6b4a33",1)),0,r-.045,0,{ns:1}),i.bloom?i.bloom(e):[[-.27,"#fbf3e4"],[0,"#e79a7c"],[.27,"#f3d27a"]].forEach(([o,a],c)=>{bc(e,o,.19,0,8,.2,c%2?"#8aa562":"#7a9853");for(let l=0;l<4;l++)Wr(e,o+[-.05,.06,.02,-.03][l],.2,[.03,.05,-.05,-.06][l],.19+l*.028+c%2*.02,a,.3,l*1.6+c)}),e}});var pi={sweets:Hd({bed:gu,pad:es,desk:i=>In.desk(i),flowers:i=>In.flowers(i),sprig:bc,flower:Wr,put:pt,box:ee,turn:ge,tube:hn,ball:vn,star:xc,mat:Qe,col:ce,tex:wn,cup1:Mc,lampOn:yc,hang:_u,picture:vc}),studio:Gd({bed:gu,desk:i=>In.desk(i),flowers:i=>In.flowers(i),sprig:bc,flower:Wr,put:pt,box:ee,turn:ge,tube:hn,ball:vn,star:xc,pad:es,mat:Qe,col:ce,tex:wn,cup1:Mc,lampOn:yc,hang:_u,leafTex:cp,plant:i=>In.plant(i),window:(i,t)=>In.window(i,t),frame:(i,t)=>In.frame(i,t)})},Z2=/^art-(mic|moon)$/,Sc=(i,t)=>{let e=(i?.[t]||"").split("-")[0];return Object.hasOwn(pi,e)?pi[e]:void 0};async function up(i,t,e={}){for(let s in e)_c[s]=e[s],Fo[s]?.dispose(),delete Fo[s];let n=await Qd(t,{lampOn:yc,swing:hp,picture:vc,skyOf:zr,view:(s,r,o)=>pi.sweets.view(s,r,o)});return pi[i]?.end?.(),pi[i]=n,n.names}var fp=i=>{let t={},e="";return{dress(n){let s=n.filter(r=>pi[r.split(":")[0]]?.names?.includes(r.split(":")[1]));if(s.join()!==e){e=s.join();for(let r in t)s.includes(r)||(t[r].off(),delete t[r]);for(let r of s){let[o,a]=r.split(":");t[r]??(t[r]=pi[o].wear(a,i))}}},step(n){let s=Math.max(0,Math.min(1,-(i.B.legL.rotation.x+i.B.legR.rotation.x)/2/1.42)),r=s*s*(3-2*s);for(let o in t)t[o].step({...n,s:r})},get on(){return Object.keys(t)}}},$2={nook:"cushion",yarn:"cushion",stool:"table",stool2:"table",desk:"shelf",chair:"shelf",chest:"trophy",flowers:"plant",bed:"sofa",fridge:"trophy",kitchen:"trophy",tv:"shelf",washer:"plant"},sp=tp({put:pt,box:ee,turn:ge,tube:hn,ball:vn,mat:Qe,col:ce,tex:wn,wood:Le,pad:es,look:i=>pi[i]?.look}),J2=(i,t)=>{let e=$2[i]||i,n=Sc(t,e),s=t?.[e]||"";if(sp[i])return sp[i](n?s.split("-")[0]:"");if(i==="nook")return In.nook(n);if(/^stool/.test(i)){let r=n?.stool;return r?In.stool(r[i==="stool"?0:1],n.stoolLeg()):In[i]()}return i==="window"?(n||In).window(/^(out-\w+|\w+-out)$/.test(t?.out)?t.out:""):i==="frame"?n?n.frame(s):Z2.test(s)?pi.studio.frame(s):In.frame(/^art-/.test(s)?s:""):(n?.[i]||In[i])()},ts=2.95,rp=(i,t,e,n)=>{let s=i/2,r=t/2;return{W:i,D:t,me:[e+.05,.85],place:{rug:[e,0,n,0],sofa:[e-.2,0,-r+.6,0],table:[s-1,0,.45,0],snack:[s-1,.61,.45,.5],shelf:[-s+.23,0,-.35,Math.PI/2],window:[e-.2,1.25,-r,0],frame:[-s,1.75,1.05,Math.PI/2],lamp:[e+1.4,0,-r+.45,0],plant:[-s+.72,0,-r+.6,.4]}}},di={now:{W:4.8,D:4.8,me:[-.05,1],place:{rug:[.25,0,.55,0],sofa:[.45,0,-1.8,0],table:[1.62,0,-.35,0],snack:[1.62,.61,-.35,.5],shelf:[-2.17,0,-.55,Math.PI/2],window:[.45,1.25,-2.4,0],frame:[-2.4,1.75,.95,Math.PI/2],lamp:[2.02,0,-1.95,0],plant:[-1.68,0,-1.88,.4]}},a:rp(6.4,4.8,-.3,.45),b:rp(7.2,5.4,-.3,.45)};di.home={...di.b,place:{...di.b.place,bed:[-2.95,0,-1.64,0],sofa:[-.12,0,-2.1,0],window:[-.12,1.25,-2.7,0],lamp:[1.38,0,-2.25,0],shelf:[-3.37,0,.17,Math.PI/2],frame:[-3.6,1.75,1.3,Math.PI/2],plant:[-1.82,0,-2.11,.4],trophy:[2.5,1.52,-2.7,0],mobile:[-2.05,2.62,-2.7,0],chest:[2.5,0,-2.44,0],desk:[-3.24,0,1.42,Math.PI/2],chair:[-2.6,0,1.4,Math.PI/2],stool:[2.02,0,1.34,0],stool2:[3.2,0,-.44,.6],nook:[.35,0,2.02,.1],yarn:[1.42,0,2.32,.4],flowers:[2.98,0,2.42,0],fridge:[1.71,0,-2.38,0],kitchen:[2.76,0,-2.38,0],tv:[-3.37,0,.06,Math.PI/2],washer:[-1.96,0,-2.38,0]}};di.home.life={out:["shelf","plant","chest"],place:{sofa:[-.44,0,-2.1,0],window:[-.44,1.25,-2.7,0],lamp:[1.05,0,-2.36,0],trophy:[2.68,1.8,-2.7,0]}};var j2=di.now.place;function op(i){let t=new Map,e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=r=>{for(let o of r.children)if(!o.userData.live)if(o.isMesh&&!o.material.transparent&&!o.children.length){let a=o.material.uuid+o.castShadow;(t.get(a)??t.set(a,[]).get(a)).push(o)}else s(o)};s(i);for(let r of t.values()){if(r.length<2)continue;let o=r.map(c=>{let l=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(let h in l.attributes)["position","normal","uv"].includes(h)||l.deleteAttribute(h);return l.applyMatrix4(n.clone().multiply(c.matrixWorld))}),a=new Rt(np(o),r[0].material);a.castShadow=r[0].castShadow,a.receiveShadow=!0,r.forEach(c=>c.removeFromParent()),e.push(a)}e.forEach(r=>i.add(r))}function K2(i,t){let e=new Ct;i?i(e,-.06):Oo(e,0,-.06,0,"#f7eedb");let n=new Ct,s=ce("#d9785a");for(let f of[-1,1]){let g=new Ct;g.rotation.z=f*.22,pt(g,ee(.155,.012,.2,.004,s),f*.078,0,0),pt(g,ee(.146,.016,.188,.004,ce("#fdf6e6",.9)),f*.075,.012,0),n.add(g)}let r=new Ct;pt(r,ee(.142,.003,.184,.001,ce("#fdf6e6",.9)),.073,0,0),r.position.y=.022,n.add(r),n.userData.page=r;let o=new Ct,a=ce("#8fa7a0",.4);pt(o,ge([[0,0],[.078,0,.02],[.085,.11,.02],[.07,.125,.01],[.06,.12],[0,.1]],a,28),0,-.06,0),pt(o,hn([[0,-.03,.07],[0,.02,.15],[0,.09,.21]],.014,a,10)),pt(o,ge([[0,0],[.036,.012,.004],[.034,.02],[0,.02]],a,18),0,.088,.208,{r:[.75,0,0]}),pt(o,hn([[0,.055,.05],[0,.14,.02],[0,.13,-.09],[0,.01,-.082]],.011,a,18)),o.userData.tip=[0,.1,.225];let c=new Ct,l=Qe("ladle",()=>({color:12896463,roughness:.3,metalness:.6}));pt(c,hn([[0,0,-.12],[0,0,.2],[0,-.02,.42],[0,-.16,.56]],.016,l,20)),pt(c,hn([[0,0,-.2],[0,0,.02]],.026,Le(),6));let h=ge([[0,0],[.055,.012,.01],[.075,.055],[.066,.055],[.048,.02],[0,.012]],l,24);h.material.side=be,pt(c,h,0,-.21,.575);let u=new Ct;pt(u,ge([[0,-.1],[.03,-.085,.01],[.085,.02,.04],[.06,.075,.03],[0,.085]],ce("#e2495a",.4),26));for(let f=0;f<5;f++){let g=f*1.257;pt(u,vn(.028,ce("#7fae57",.7),10),Math.cos(g)*.035,.085,Math.sin(g)*.035).scale.set(1.2,.4,.8)}for(let f=0;f<10;f++){let g=f*2.4;pt(u,vn(.007,ce("#fbe3a8",.6),6),Math.cos(g)*.07,-.03+f%4*.022,Math.sin(g)*.07,{ns:1})}let d=new Ct;return pt(d,es(.62,.52,.3,{sweets:()=>ye.cloth(15968696),studio:()=>ye.cloth(3819120)}[t]?.()||pi[t]?.hug?.()||xu())),{cup:e,book:n,can:o,ladle:c,berry:u,cushion:d}}function Q2(i,t,e){let n=new Ct,s=Sc(e,"wall"),r=Sc(e,"floor"),o=r?r.skirt():Le(),a=s?s.wall():Fe?ye.wall():ce("#f4e0be",.95),c=r?r.floor():Fe?ye.floor():Qe("floor",()=>({roughness:.7,map:wn(1024,1024,(_,m,p)=>{let x=p/13;for(let y=0;y<13;y++){let L=-vs()*300;for(;L<m;){let A=300+vs()*200;_.save(),_.beginPath(),_.rect(L,y*x,A,x),_.clip(),_.translate(L,y*x),yu(_,A,x,["#e6b97d","#e0b073","#ebc28a"][vs()*3|0],"#b67e40",7),_.restore(),_.strokeStyle="#a9713a",_.lineWidth=2.5,_.strokeRect(L,y*x,A,x),L+=A}}})})),l=.12,h=ee(i+l,.16,t+l,.03,c);pt(n,h,-l/2,-.08,-l/2);let u=h.geometry.attributes.uv,d=h.geometry.attributes.position;for(let _=0;_<u.count;_++)u.setXY(_,d.getX(_)/5+.5,d.getZ(_)/5+.5);let f=ee(i+l,ts,l,.03,a),g=ee(l,ts,t+l,.03,a);if(pt(n,f,-l/2,ts/2-.001,-t/2-l/2),pt(n,g,-i/2-l/2,ts/2-.001,-l/2),s)for(let[_,m]of[[f,"getX"],[g,"getZ"]]){let p=_.geometry.attributes.uv,v=_.geometry.attributes.position;for(let x=0;x<p.count;x++)p.setXY(x,v[m](x)/1.2,v.getY(x)/ts+.5)}if(pt(n,ee(i,.14,.05,.02,o),0,.07,-t/2+.02,{t:.008}),pt(n,ee(.05,.14,t,.02,o),-i/2+.02,.07,0,{t:.008}),Fe&&ev(n,i,t),Fe){let _=oe(i+.3,t+.3,!1,.34,.9);_.position.set(-.05,-.156,.12),n.add(_)}return n}function dp(i=!1,t=["now"],e=null,n){Fe=i,ap=n||(()=>{});let s=new Ct,r={};for(let l of t)s.add(r[l]=Q2(di[l].W,di[l].D,e));let o={};for(let l in di[t[0]].place)s.add(o[l]=J2(l,e));let a=i?K2(Sc(e,"snack")?.mug,(e?.sofa||"").split("-")[0]):null;if(Fe=!1,i)for(let l in o)op(o[l]);if(i)for(let l in r)op(r[l]);let c=l=>{for(let h in r)r[h].visible=h===l;for(let h in o){let[u,d,f,g]=di[l].place[h];o[h].position.set(u,d,f),o[h].rotation.y=g}};return c(t[0]),{g:s,it:o,sh:r,hand:a,size:c,night(l){for(let h in o)o[h].userData.night?.(h==="window"?+l:Math.max(0,+l))},sway(l){for(let h in o)o[h].userData.sway?.(l)}}}var tv=i=>i.userData.real;function ev(i,t,e){let n=document.createElement("canvas");n.width=4,n.height=64;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,64);r.addColorStop(0,"rgba(60,36,20,0)"),r.addColorStop(.6,"rgba(60,36,20,.10)"),r.addColorStop(1,"rgba(60,36,20,.34)"),s.fillStyle=r,s.fillRect(0,0,4,64);let o=new an(n);o.colorSpace=ke;let a=new Ie({map:o,transparent:!0,depthWrite:!1,side:be}),c=(d,f,g,_)=>{let m=new Rt(new je(d,f),a);m.position.set(...g),m.rotation.set(..._),m.renderOrder=1,i.add(m)},l=.55,h=Math.PI/2,u=.02;c(t,l,[0,.003,-e/2+l/2-u],[h,0,0]),c(e,l,[-t/2+l/2-u,.0035,0],[h,0,h]),c(ts,l,[-t/2+l/2-u,ts/2,-e/2+.003],[0,0,-h]),c(ts,l,[-t/2+.003,ts/2,-e/2+l/2-u],[h,-h,0])}function nv(i){let t=ye.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=be;let e=ge([[0,0],[.2,0,.03],[.255,.27],[.235,.27],[.185,.03],[0,.03]],t,48);pt(i,e,0,.16,.03),e.scale.set(1.12,1,.6);let n=ye.basket(),s=new Rt(new He(.248,.019,10,60),n);pt(i,s,0,.43,.03,{r:[Math.PI/2,0,0]}),s.scale.set(1.12,.6,1);for(let r of[-1,1])pt(i,hn([[r*.285,.42,-.05],[r*.3,.5,-.02],[r*.3,.5,.07],[r*.285,.42,.1]],.014,n),0,0,0)}var bu=2.79;function pp(i,t,e,n){if(!i)return oe(.62,.42,!0,.62,.2);let s=e/bu,r=t.g.position;i.scale.setScalar(s*1.25),i.rotation.z=t.g.rotation.y,i.position.set(r.x,n?Bo+.012:.036,r.z+(n?.12*s:0))}var{sin:Xr,cos:Xs,hypot:zo,max:Wn,min:qr,abs:mp,PI:wc}=Math,xs={rug:"ラグ",sofa:"ソファ",table:"お茶のテーブル",shelf:"本棚",window:"窓",frame:"額の絵",lamp:"フロアランプ",plant:"観葉植物",trophy:"トロフィー棚",mobile:"星のモビール",chest:"チェスト",desk:"配信デスク",chair:"いす",stool:"赤いスツール",stool2:"白いスツール",nook:"絵本コーナー",bed:"ベッド",yarn:"毛糸のかご",flowers:"お花の木箱",fridge:"冷蔵庫",kitchen:"キッチン",tv:"テレビ",washer:"洗濯機"},Ac={fridge:1,kitchen:1,tv:1,washer:1},Ye={window:1,frame:1,trophy:1,mobile:1},qs={rug:1},Tc={rug:1,nook:1},Rc={snack:"table"},Yr={table:[.56,.56],stool:[.23,.22],stool2:[.23,.22],lamp:[.27,.2],plant:[.36,.27],yarn:[.23,.22],chair:[.25,.25]},Ec={rug:[1.5,1.05],nook:[.76,.6]},iv=2.95;function gp(i,{W:t,D:e}){let n={},s=new pe,r=new pe,o=new yn;for(let x in i){let y=i[x],L=n[x]=new yn;y.updateMatrixWorld(!0),s.copy(y.matrixWorld).invert(),y.traverse(A=>{A.isMesh&&!A.material.transparent&&(A.geometry.boundingBox??A.geometry.computeBoundingBox(),L.union(o.copy(A.geometry.boundingBox).applyMatrix4(r.multiplyMatrices(s,A.matrixWorld))))})}let a=(x,y,L)=>Array.from({length:L},(A,P)=>[Xs(P/L*2*wc)*x,Xr(P/L*2*wc)*y]),c=Object.fromEntries(Object.keys(i).map(x=>{let y=n[x];return[x,Yr[x]?a(Yr[x][0],Yr[x][0],16):Ec[x]?a(...Ec[x],24):[[y.min.x,y.min.z],[y.max.x,y.min.z],[y.max.x,y.max.z],[y.min.x,y.max.z]]]})),l=Object.fromEntries(Object.keys(i).map(x=>{let y=n[x];return[x,Yr[x]||Ec[x]?c[x]:[[y.min.x,y.min.z],[y.max.x,y.min.z],[y.max.x,y.max.z],[y.min.x,y.max.z]]]}));l.plant=[[n.plant.min.x,n.plant.min.z],[n.plant.max.x,n.plant.min.z],[n.plant.max.x,n.plant.max.z],[n.plant.min.x,n.plant.max.z]];let h=Object.fromEntries(Object.keys(i).map(x=>[x,[{f:c[x],a:n[x].min.y,b:n[x].max.y}]]));{let x=n.desk;h.desk=[{f:c.desk,a:x.min.y,b:.8},{f:[[x.min.x,-.2],[x.max.x,-.2],[x.max.x,x.max.z],[x.min.x,x.max.z]],a:.8,b:x.max.y}]}let u=(x,[y,,L,A])=>{let P=Xs(A),U=Xr(A);return x.map(([S,w])=>[y+S*P+w*U,L-S*U+w*P])},d=(x,y)=>{for(let[L,A]of[[x,y],[y,x]])for(let P=0;P<L.length;P++){let U=L[P],S=L[(P+1)%L.length],w=U[1]-S[1],D=S[0]-U[0],$=1e9,H=-1e9,q=1e9,T=-1e9;for(let W of L){let F=W[0]*w+W[1]*D;$=qr($,F),H=Wn(H,F)}for(let W of A){let F=W[0]*w+W[1]*D;q=qr(q,F),T=Wn(T,F)}let k=.004*zo(w,D);if(H<=q+k||T<=$+k)return!1}return!0},f=(x,y)=>{if(y=[...y],Ye[x]){let S=n[x],w=mp(y[3])>.1,D=w?e:t,$=Wn(-D/2-(w?-S.max.x:S.min.x)+.03,qr(D/2-(w?-S.min.x:S.max.x)-.03,w?y[2]:y[0]));return y[1]=Wn(.2-S.min.y,qr(iv-.02-S.max.y,y[1])),w?[-t/2,y[1],$,wc/2]:[$,y[1],-e/2,0]}let L=1e9,A=-1e9,P=1e9,U=-1e9;for(let[S,w]of u(l[x],y))L=qr(L,S),A=Wn(A,S),P=qr(P,w),U=Wn(U,w);return y[0]+=Wn(0,-t/2+.02-L)-Wn(0,A-t/2+.01),y[2]+=Wn(0,-e/2+.02-P)-Wn(0,U-e/2+.01),y},g=(x,y)=>{let L=f(x,y);return zo(L[0]-y[0],L[1]-y[1],L[2]-y[2])<1e-6};return{box:n,flat:c,spin:u,cross:d,keep:f,inside:g,hit:(x,y,L,A={})=>{if(qs[x])return null;let P=h[x].map(U=>({f:u(U.f,y),a:y[1]+U.a,b:y[1]+U.b}));for(let U in L){if(U===x||qs[U]||A[U]||Rc[U])continue;let S=L[U];for(let w of h[U]){let D=S[1]+w.a+.01,$=S[1]+w.b-.01,H=null;for(let q of P)if(q.b>D&&$>q.a&&d(q.f,H??(H=u(w.f,S))))return U}}return null},near:(x,y,L,A=1.4)=>{if(y=f(x,y),L(y))return y;for(let P=.05;P<=A;P+=.05){let U=Wn(8,Math.round(P*40));for(let S=0;S<U;S++){let w=S/U*2*wc,D=[...y];if(Ye[x]?(D[1]+=Xr(w)*P,mp(y[3])>.1?D[2]+=Xs(w)*P:D[0]+=Xs(w)*P):(D[0]+=Xs(w)*P,D[2]+=Xr(w)*P),g(x,D)&&L(D))return D}}return null},gap:(x,y,L,A)=>{let P=Xs(y[3]),U=Xr(y[3]),S=L-y[0],w=A-y[2],D=S*P-w*U,$=S*U+w*P;if(Yr[x])return zo(D,$)-Yr[x][1];let H=n[x],q=x==="nook"?.14:0;return zo(Wn(H.min.x+q-D,0,D-H.max.x+q),Wn(H.min.z+q-$,0,$-H.max.z+q))},over:(x,y,L,A)=>{let P=Xs(y[3]),U=Xr(y[3]),S=L-y[0],w=A-y[2],[D,$]=Ec[x];return zo((S*P-w*U)/D,(S*U+w*P)/$)<1}}}var{sin:$t,cos:Xn,abs:Ri,min:Bn,max:ze,PI:we,hypot:ns,atan2:Ys,floor:is,exp:ko}=Math,Qt=(i,t,e)=>i+(t-i)*e,ti=i=>(i=ze(0,Bn(1,i)),i*i*(3-2*i)),xn=(i,t)=>{let e=(t-i)%(2*we);return e>we&&(e-=2*we),e<-we&&(e+=2*we),e},Re=(i,t,e,n=.5)=>ti((i-t)/n)*(1-ti((i-e)/n));function _p(i,t,e,n,s){let o=1.32/bu,{W:a,D:c,me:l}=n.size,h=t.it,u=i.B,d=i.g,f=(C,ot=0,Q=0,nt=0)=>(h[C].updateMatrixWorld(!0),new B(ot,Q,nt).applyMatrix4(h[C].matrixWorld));d.scale.setScalar(o),d.rotation.order="YXZ";let g=t.hand;for(let C in g)g[C].scale.setScalar(1/o),g[C].visible=!1,u.chest.add(g[C]);let _=(C,ot,Q,nt,Et=0,Ot=0,Jt=0)=>{g[C].visible=!0,g[C].position.set(ot,Q-.8,nt),g[C].rotation.set(Et,Ot,Jt)},m={},p=(C,ot)=>m[C]??(m[C]=(()=>{let Q=document.createElement("canvas");Q.width=Q.height=96;let nt=Q.getContext("2d");return ot(nt),Cn(Q)})()),v=(C,ot)=>Q=>{Q.font='700 74px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif',Q.textAlign="center",Q.textBaseline="middle",Q.lineJoin="round",Q.strokeStyle="#fffaf0",Q.lineWidth=12,Q.strokeText(C,48,52),Q.fillStyle=ot,Q.fillText(C,48,52)},x=C=>{C.beginPath(),C.moveTo(48,82),C.bezierCurveTo(-6,44,18,6,48,32),C.bezierCurveTo(78,6,102,44,48,82),C.lineJoin="round",C.strokeStyle="#fffaf0",C.lineWidth=10,C.stroke(),C.fillStyle="#ef8296",C.fill()},y=C=>ot=>{let Q=ot.createRadialGradient(48,48,0,48,48,46);Q.addColorStop(0,`rgba(${C},.9)`),Q.addColorStop(1,`rgba(${C},0)`),ot.fillStyle=Q,ot.fillRect(0,0,96,96)},L={note:[()=>p("note",v("♪","#d9785a")),.24,1.6],zz:[()=>p("zz",v("z","#7f8fc4")),.22,2.6],heart:[()=>p("heart",x),.22,1.5],drop:[()=>p("drop",y("150,205,235")),.055,.55],steam:[()=>p("steam",y("255,255,255")),.16,1.8]},A=Array.from({length:14},()=>{let C=new gs(new qi({transparent:!0,depthWrite:!1,toneMapped:!1}));return C.visible=!1,C.renderOrder=5,t.g.add(C),{s:C,t:9,n:1}}),P=(C,ot,Q)=>{let nt=A.find(I=>!I.s.visible);if(!nt)return;let[Et,Ot,Jt]=L[C];nt.s.material.map=Et(),nt.s.material.needsUpdate=!0,nt.s.scale.setScalar(Ot),nt.z=Ot,nt.s.position.copy(ot),nt.v=Q,nt.t=0,nt.n=Jt,nt.kind=C,nt.s.visible=!0},U=C=>{for(let ot of A)if(ot.s.visible){ot.t+=C;let Q=ot.t/ot.n;if(Q>=1){ot.s.visible=!1;continue}ot.s.position.x+=ot.v[0]*C,ot.s.position.y+=ot.v[1]*C,ot.s.position.z+=ot.v[2]*C,ot.kind==="drop"?ot.v[1]-=3.4*C:ot.s.scale.setScalar(ot.z*(.6+.5*ti(Q*3))),ot.s.material.opacity=(ot.kind==="steam"?.38:1)*Bn(1,Q*6)*(1-ti((Q-.6)/.4))}},S=(C,ot,Q,nt=0)=>is((C+nt)/Q)!==is((C-ot+nt)/Q),w=(C=0,ot=2.5,Q=0)=>new B(C,ot,Q).multiplyScalar(o).applyAxisAngle(new B(0,1,0),d.rotation.y).add(d.position),D=new B,$=.12,H=Math.ceil(a/$),q=Math.ceil(c/$),T=new Uint8Array(H*q),k=new yn,W={},F=C=>-a/2+(C+.5)*$,O=C=>-c/2+(C+.5)*$,ht=C=>ze(0,Bn(H-1,is((C+a/2)/$))),dt=C=>ze(0,Bn(q-1,is((C+c/2)/$))),mt=[];function Mt(){mt.length=0,t.g.updateMatrixWorld(!0);for(let C in W)delete W[C];for(let C in h){if(!s.has(C)||(W[C]=s.pl.box[C].clone().applyMatrix4(h[C].matrixWorld),C==="snack"||qs[C]||Ye[C]))continue;let ot=h[C].position;mt.push({k:C,p:[ot.x,ot.y,ot.z,h[C].rotation.y],m:W[C].max.y>.55?.36:.25})}for(let C=0;C<q;C++)for(let ot=0;ot<H;ot++)T[C*H+ot]=rt(F(ot),O(C))<0?1:0}function rt(C,ot){let Q=Bn(C+a/2-.36,a/2-.28-C,ot+c/2-.36,c/2-.26-ot);for(let nt of mt)Q=Bn(Q,s.pl.gap(nt.k,nt.p,C,ot)-nt.m);return Q}let vt=(C,ot)=>{let[Q,nt]=lt(C,ot),Et=new Uint8Array(H*q),Ot=[dt(nt)*H+ht(Q)];for(Et[Ot[0]]=1;Ot.length;){let Jt=Ot.pop(),I=Jt%H,j=is(Jt/H);for(let[ft,at]of[[1,0],[-1,0],[0,1],[0,-1]]){let Y=I+ft,At=j+at,Lt=At*H+Y;Y<0||At<0||Y>=H||At>=q||Et[Lt]||T[Lt]===1||(Et[Lt]=1,Ot.push(Lt))}}return Et},Ut=(C,ot=.45,Q=vt(D.x,D.z))=>{let nt=null,Et=1e9;return C.forEach((Ot,Jt)=>{let I=ht(Ot.x),j=dt(Ot.z);if(rt(Ot.x,Ot.z)>=0&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([at,Y])=>Q[(j+Y)*H+I+at])){Jt*.05<Et&&(Et=Jt*.05,nt=Ot.clone(),nt.r=Ot.r);return}for(let at=-5;at<=5;at++)for(let Y=-5;Y<=5;Y++){let At=I+Y,Lt=j+at;if(At<0||Lt<0||At>=H||Lt>=q||!Q[Lt*H+At])continue;let kt=ns(F(At)-Ot.x,O(Lt)-Ot.z),Gt=kt*2+Jt*.05;kt<=ot&&Gt<Et&&(Et=Gt,nt=new B(F(At),0,O(Lt)),nt.r=Ot.r)}}),nt},lt=(C,ot)=>{let Q=null,nt=1e9;for(let Et=0;Et<q;Et++)for(let Ot=0;Ot<H;Ot++)if(!T[Et*H+Ot]){let Jt=ns(F(Ot)-C,O(Et)-ot);Jt<nt&&(nt=Jt,Q=[F(Ot),O(Et)])}return rt(C,ot)>=0||!Q?[C,ot]:Q},Dt=(C,ot)=>{let Q=Math.ceil(ns(ot[0]-C[0],ot[1]-C[1])/.05);for(let nt=1;nt<Q;nt++)if(rt(Qt(C[0],ot[0],nt/Q),Qt(C[1],ot[1],nt/Q))<-.015)return!1;return!0};function N(C,ot){if(C=lt(...C),ot=lt(...ot),Dt(C,ot))return[C,ot];let Q=new Float32Array(H*q).fill(1e9),nt=new Int32Array(H*q).fill(-1),Et=dt(C[1])*H+ht(C[0]),Ot=dt(ot[1])*H+ht(ot[0]),Jt=new Set([Et]);Q[Et]=0,T[Et]&&(T[Et]=2);let I=at=>ns(at%H-Ot%H,is(at/H)-is(Ot/H));for(;Jt.size;){let at=-1,Y=1e9;for(let kt of Jt){let Gt=Q[kt]+I(kt);Gt<Y&&(Y=Gt,at=kt)}if(at===Ot)break;Jt.delete(at);let At=at%H,Lt=is(at/H);for(let kt=-1;kt<2;kt++)for(let Gt=-1;Gt<2;Gt++){if(!Gt&&!kt)continue;let ne=At+Gt,se=Lt+kt;if(ne<0||se<0||ne>=H||se>=q)continue;let Yt=se*H+ne;if(T[Yt]===1&&Yt!==Ot||Gt&&kt&&(T[Lt*H+ne]===1||T[se*H+At]===1))continue;let he=Q[at]+ns(Gt,kt);he<Q[Yt]&&(Q[Yt]=he,nt[Yt]=at,Jt.add(Yt))}}if(T[Et]===2&&(T[Et]=1),nt[Ot]<0)return null;let j=[ot];for(let at=nt[Ot];at>=0&&at!==Et;at=nt[at])j.unshift([F(at%H),O(is(at/H))]);j.unshift(C);let ft=[j[0]];for(let at=0;at<j.length-1;){let Y=j.length-1;for(;Y>at+1&&!Dt(j[at],j[Y]);)Y--;ft.push(j[Y]),at=Y}return ft}let K=(C,ot,Q)=>s.has(C)&&s.pl.over(C,s.P[C],ot,Q),J=(C,ot)=>K("nook",C,ot)?s.P.nook[1]+.023:K("rug",C,ot)?.031:0,V=[.298,-.313,.03],G=new Je,E=new $n,tt=[1,-1].map(C=>new B(V[0]*C,V[1],V[2]).normalize()),Z=new B,ut=1,_t=(C,ot)=>{for(let Q of["hip","chest","head","legL","legR"])u[Q].quaternion.slerp(G.setFromEuler(E.set(...C[Q]??[0,0,0])),ot);[["armL",1],["armR",-1]].forEach(([Q,nt],Et)=>{let Ot=C[Q]??V;u[Q].quaternion.slerp(G.setFromUnitVectors(tt[Et],Z.set(Ot[0]*nt,Ot[1],Ot[2]).normalize()),ot)})},Nt=(C,ot=.12)=>({legL:[-1.42+$t(C*2.2)*ot,.16,0],legR:[-1.42-$t(C*2.2)*ot,-.16,0]}),X=C=>C-.25*o,M=C=>C.map((ot,Q)=>[Ri(xn(it,ot.r))+Q*.01,ot]).sort((ot,Q)=>ot[0]-Q[0]).map(ot=>ot[1]),b=0,R=null,st=0,ct=C=>ze(0,$t(C*11)*.55+$t(C*6.3+1)*.35)+.12,it=we/4,wt={sofa:{say:()=>n.night===1?"ソファでうとうとしています":"ソファでひとやすみ中です",dur:14,az:.42,spot:()=>({near:[f("sofa",0,0,1),f("sofa",-.5,0,1),f("sofa",.5,0,1),f("sofa",0,0,.86),f("sofa",-.6,0,.86),f("sofa",.6,0,.86)],seat:f("sofa",0,X(Bo),.19),r:h.sofa.rotation.y+.12}),pose(C,ot){let Q=n.night===1&&C>1.5;return Q&&(Ht=1,S(C,ot,1.7)&&P("zz",w(.45,2.35,.35),[.1,.26,.05])),Q?{...Nt(0,0),armL:[.3,-.3,.18],armR:[.3,-.3,.18],head:[.24+$t(C*1.1)*.06,.1,.16+$t(C*.55)*.03],chest:[.05,0,.03]}:(R=Re(C%7,3.2,5.4,.4)*.7||null,{...Nt(C,.17),armL:[.34,-.28,.12],armR:[.34,-.28,.12],head:[-.03,$t(C*.6)*.3,$t(C*1.1)*.07],chest:[0,0,$t(C*1.1)*.03]})}},tea:{say:()=>"お茶を飲んでいます",dur:16,az:.1,spot(){let C=h.table.position,ot=M(["stool2","stool","chair"].filter(Q=>s.has(Q)&&ns(h[Q].position.x-C.x,h[Q].position.z-C.z)<1.3).map(Q=>{let nt=h[Q].position,Et=Ys(C.x-nt.x,C.z-nt.z);return{seat:new B(nt.x,nt.y+X(Q==="chair"?.51:.44),nt.z),r:Et,near:[-we/2,we/2,-2.2,2.2,we,-1.2,1.2].map(Ot=>new B(nt.x+$t(Et+Ot)*.7,0,nt.z+Xn(Et+Ot)*.7))}})).find(Q=>Ut(Q.near,.3));return ot||{r:0,near:M([.8,-.8,2.4,-2.4,0,we,1.6,-1.6].map(Q=>{let nt=new B(C.x+$t(Q)*1,0,C.z+Xn(Q)*1);return nt.r=Q+we,nt}))}},on(){h.snack.userData.cup.visible=!1},off(){h.snack.userData.cup.visible=!0,g.cup.visible=!1},pose(C,ot){let Q=C%5.2,nt=Re(Q,1.6,3.3,.6),Et=Qt(1.04,1.34,nt);_("cup",0,Et,Qt(.7,.8,nt),-.42*Re(Q,2.1,3.2,.35),we),nt<.2&&S(C,ot,.9)&&P("steam",w(0,1.35,.72),[.01,.16,0]);let Ot=Re(Q,3.9,4.8,.3);return R=Re(Q,1.6,3.3,.3)*.22,Ot>.5&&(b=1,R=.9),{...It.seat?Nt(C,.08):{},armL:[-.12,Qt(-.12,.13,nt),.42],armR:[-.12,Qt(-.12,.13,nt),.42],head:[Qt(.1,-.1,Re(Q,2.1,3.2,.35)),0,Ot*.13*$t(C*7)],chest:[-.02,0,0]}}},desk:{say:()=>"配信をがんばっています",dur:20,az:.3,spot(){let C=s.P.desk,ot=h.chair.position,Q=(ot.x-C[0])*Xn(C[3])-(ot.z-C[2])*$t(C[3]),nt=(ot.x-C[0])*$t(C[3])+(ot.z-C[2])*Xn(C[3]);if(s.has("chair")&&Ri(Q)<.3&&nt<.85&&nt>.4){let Et={near:[f("chair",-.72,0,.22),f("chair",.72,0,.22),f("chair",0,0,.74)],seat:f("chair",0,X(.51),0),r:C[3]+we};if(Ut(Et.near))return Et}return{near:[f("desk",-.05,0,.76)],r:C[3]+we}},on(){this.sit=!!It.seat,this.b=h.chair.rotation.y,h.desk.userData.live2(.75)},off(){this.sit&&(h.chair.rotation.y=this.b),h.desk.userData.live2(n.night?.5:.25)},pose(C,ot){let Q=C%10,nt=Re(Q,5.4,8.7,.8),Et=nt*2.2;this.sit&&(h.chair.rotation.y=this.b+Et),R=nt>.6?.85:Q<.6?0:Q%3.4<2.3?ct(C)*.8:0;let Ot=this.sit?Nt(C,.05):{},Jt=$t(C*13),I=$t(C*13+2);return nt>.95&&S(C,ot,1.1)&&P("note",w(-.5,2.6,0),[-.05,.25,.05]),nt>.05?{turn:Et,...Ot,armL:[.42,.1+$t(C*9)*.1,.1],armR:[.3,-.28,.16],head:[-.04,0,$t(C*4.5)*.08]}:{turn:Et,...Ot,armL:[-.02,-.1+Jt*.05,.42],armR:[-.02,-.1+I*.05,.42],head:[.05,$t(C*.8)*.1,$t(C*1.7)*.04],chest:[.08,0,0]}}},nook:{say:()=>"絵本を読んでいます",dur:18,az:.62,spot:()=>({near:[f("nook",-.42,0,-.8),f("nook",-.24,0,.86),f("nook",-1.05,0,0)],seat:f("nook",-.24,X(.21),-.04),r:h.nook.rotation.y+.55}),on(){h.nook.userData.book.visible=!1},off(){h.nook.userData.book.visible=!0,g.book.visible=!1},pose(C){R=C%8.8>6.8?.5:0;let ot=C%4.4,Q=ti((ot-3.5)/.8);return _("book",0,1,.74,.55),g.book.userData.page.rotation.z=Qt(.22,we-.22,Q),{...Nt(C,.05),armL:[-.02,-.1,.42],armR:[-.02,-.1+Re(ot,3.4,4.1,.25)*.1,.42],head:[.2,Qt(-.12,.12,ti(ot/3.4))*(1-Q),0],chest:[.03,0,0]}}},flowers:{say:()=>"お花に水をあげています",dur:13,az:.45,spot:()=>({r:0,near:M([[-.05,-.66,0],[.05,.66,we],[-.95,0,we/2],[.95,0,-we/2]].map(([C,ot,Q])=>{let nt=f("flowers",C,0,ot).setY(0);return nt.r=h.flowers.rotation.y+Q,nt}))}),off(){g.can.visible=!1},pose(C,ot){let Q=C%6,nt=Re(Q,.9,4.6,.5),Et=$t(C*1.3)*.3;if(_("can",.2,1.08,.66,Qt(-.05,.62,nt)),nt>.9&&S(C,ot,.07)){g.can.updateMatrixWorld(!0);let Ot=new B(...g.can.userData.tip).applyMatrix4(g.can.matrixWorld),Jt=d.rotation.y;P("drop",Ot,[$t(Jt)*.42+(Math.random()-.5)*.12,-.1,Xn(Jt)*.42+(Math.random()-.5)*.12])}return{turn:Et*nt,armL:[-.1,-.02,.42],armR:[-.18,-.04,.42],head:[.2,0,$t(C*1.3)*.06],chest:[.07*nt,0,0]}}},trophy:{say:()=>"トロフィーを見て、よろこんでいます",dur:13,az:.6,spot:()=>({near:[1.18,1.5,.85].flatMap(C=>[-.05,-.5,.5].map(ot=>f("trophy",ot,0,C).setY(0))),r:h.trophy.rotation.y+we}),pose(C,ot){let Q=C%6.5,nt=Re(Q,2.6,5.9,.5),Et=nt>.9?Ri($t(C*6)):0;return nt>.6?(b=1,R=1):R=Re(Q,.8,2.2,.3)*.7,nt>.95&&S(C,ot,.55)&&P("heart",w((Math.random()-.5)*1.6,2.4,.2),[(Math.random()-.5)*.2,.35,.05]),{turn:xn(It.r,it)*nt,lift:Et*.13,armL:[.42,Qt(-.28,.13,nt),.12],armR:[.42,Qt(-.28,.13,nt),.12],head:[Qt(-.34,-.04,nt),0,nt*$t(C*6)*.06]}}},stars:{say:()=>"お星さまと遊んでいます",dur:14,az:.8,spot:()=>({near:[[.25,1.3],[-.25,1.3],[0,1.7],[.6,1.2],[-.6,1.2]].map(([C,ot])=>f("mobile",C,0,ot).setY(0)),r:h.mobile.rotation.y+we-.55}),off(){h.mobile.userData.wind=0},pose(C,ot){let Q=C%5,nt=Re(Q,2.5,4.6,.45),Et=Re(Q,1.5,1.75,.25),Ot=Re(Q,1.2,2.2,.3),Jt=h.mobile.userData;return R=ze(Et,Ot*.6,nt),Et>.4&&(b=1),Jt.wind=Qt(Jt.wind,Q>1.7&&Q<2.1?1:0,1-ko(-ot*(Q>1.7&&Q<2.1?12:1.1))),nt>.9&&S(C,ot,.9)&&P("note",w(.6,2.5,0),[.06,.28,.04]),{turn:xn(It.r,it)*nt,lift:Et*.24,armL:[.38,Qt(-.24,.12,ze(Ot,nt)),.26],armR:[.38,Qt(-.24,.12,ze(Ot,nt)),.26],head:[-.36*(1-nt),$t(C*.9)*.12*(1-nt),$t(C*3)*.1*nt],legL:[Et*.4,0,.1*Et],legR:[Et*.4,0,-.1*Et]}}},shelf:{say:()=>"本をえらんでいます",dur:14,az:.85,spot:()=>({near:[f("shelf",.05,0,.95),f("shelf",-.3,0,.95),f("shelf",.4,0,.95)],r:h.shelf.rotation.y+we}),off(){g.book.visible=!1},pose(C){let ot=ti((C-5)/.8);return ot>.4&&(_("book",0,1.02,.74,.55),g.book.userData.page.rotation.z=Qt(.22,we-.22,ti((C%3.6-2.7)/.8))),ot<.5?{turn:xn(It.r,it)*ot,head:[$t(C*1.2)*.26-.05,$t(C*.8)*.25,0],armL:[.3,-.3,.1],armR:[.02,Qt(-.3,.1,Re(C,2.6,4.7,.5)),.42]}:{turn:xn(It.r,it)*ot,armL:[-.02,-.1,.42],armR:[-.02,-.1,.42],head:[.2,$t(C*1.1)*.1,$t(C*2)*.03]}}},dance:{say:()=>"ごきげんにおどっています",dur:14,az:it,spot:()=>({near:s.has("rug")?[[0,0],[.6,0],[-.6,0],[0,.5],[0,-.5]].map(([C,ot])=>f("rug",C,0,ot).setY(0)):[new B(0,0,.4),new B(0,0,1.2),d.position.clone().setY(0)],r:it}),pose(C,ot){let Q=C*5.2,nt=$t(Q),Et=C%7,Ot=ti((Et-5.4)/1.1);return Et>5.3&&(b=1),R=Et>5.3?1:.35+.65*Ri(Xn(Q)),S(C,ot,.8)&&P("note",w(nt>0?.8:-.8,2.3,.2),[nt*.12,.32,0]),{turn:Ot*2*we,live:Et>5.4&&Et<6.6,side:nt*.1,lift:Ri(Xn(Q))*.055,hip:[0,0,nt*.1],chest:[0,nt*.16,-nt*.13],head:[0,0,nt*.13],armL:[.42,nt*.22-.05,.12],armR:[.42,-nt*.22-.05,.12],legL:[ze(0,nt)*-.35,0,0],legR:[ze(0,-nt)*-.35,0,0]}}},sun:{say:()=>n.morn?"朝日をあびて、のびをしています":n.night===1?"お月さまをながめています":"窓の外をながめています",dur:14,az:.6,spot:()=>({near:[1.5,1.9,1.05,2.3].flatMap(C=>[.2,-.5,.8].map(ot=>f("window",ot,0,C).setY(0))),r:h.window.rotation.y+we}),pose(C,ot){let Q=C%7.5,nt=Re(Q,n.morn?1.6:3.6,6.4,.7),Et=n.morn?Re(Q,2.6,5.4,.6):0,Ot=$t(C*1.5);return Et>.6&&(Ht=1),R=n.morn?Et:nt*.6,!n.morn&&nt>.95&&S(C,ot,1.6)&&P(n.night===1?"heart":"note",w(.6,2.5,0),[.05,.28,.04]),{turn:xn(It.r,it)*nt,lift:Et*.045,side:Ot*.02*Et,armL:[Qt(.3,.36,Et),Qt(-.3,.27,Et)+Ot*.015*Et,Qt(.05,-.04,Et)],armR:[Qt(.3,.36,Et),Qt(-.3,.27,Et)-Ot*.015*Et,Qt(.05,-.04,Et)],head:[Qt(-.24*(1-nt),-.2,Et),0,Ot*.05],chest:[-.07*Et,0,Ot*.05*Et]}}},sleep:{say:()=>n.night===1?"ぐっすりねむっています":n.morn?"もうちょっとだけ、ねむりたいみたいです":"お昼寝をしています",dur:34,az:.5,spot:()=>({near:[[1.02,.3],[1.02,.02],[1.02,.62],[-1.02,.3],[-1.02,.62],[.1,1.42],[-.4,1.42],[.5,1.42]].map(([C,ot])=>f("bed",C,0,ot)),seat:f("bed",0,Yd,Zd),r:h.bed.rotation.y,lie:1}),on(){h.bed.userData.tuck(.01)},off(){h.bed.userData.tuck(0)},pose(C,ot){let Q=$t(C*1.5);return h.bed.userData.tuck(Bn(1,.01+C/.5),Q),!(le>0)&&C>1&&(Ht=1),C>2&&S(C,ot,1.9)&&P("zz",f("bed",.24,1.12,-.42),[.12,.26,.05]),{armL:[.22,-.36,.06],armR:[.22,-.36,.06],head:[.62+Q*.012,.16+$t(C*.23)*.12,$t(C*.17)*.05]}}},fridge:{say:()=>n.night===1?"こっそり夜食をさがしています":"つまみ食いをしています",dur:19,az:.66,spot:()=>({near:[[.16,.98],[.28,1.04],[.02,1.06]].map(([C,ot])=>f("fridge",C,0,ot).setY(0)),r:h.fridge.rotation.y+we}),off(){h.fridge.userData.open(0),g.berry.visible=!1},pose(C,ot){let Q=C%9.6,nt=Re(Q,.5,7.9,.6),Et=Re(Q,1.7,2.7,.4),Ot=Re(Q,3.1,7.3,.5),Jt=Re(Q,3.7,6.7,.3),I=$t(C*13);return R=Jt>.3?.12+.6*ze(0,I):Re(Q,3,3.8,.25),Q>6.8&&Q<7.8&&(b=1),h.fridge.userData.open(nt),g.berry.visible=!1,Q>2.3&&Q<6.6&&(_("berry",.06,Qt(1,1.2,Jt),Qt(.74,.66,Jt),.2,0,.1),g.berry.scale.setScalar((Q<4.3?1:Q<5.4?.78:.55)/o)),Jt>.9&&S(C,ot,1.1)&&P("heart",w((Math.random()-.5)*1.2,2.5,.2),[(Math.random()-.5)*.2,.32,.05]),{turn:xn(It.r,it)*Ot,armL:[Qt(.2,-.06,ze(Et,Ot)),Qt(-.32,.02,ze(Et,Ot)),Qt(.1,.42,ze(Et,Ot))],armR:[Qt(Qt(.3,.02,Re(Q,.2,1.2,.4)),-.06,Ot),Qt(-.3,.02,ze(Ot,Re(Q,.2,1.2,.4))),Qt(.05,.42,ze(Ot,Re(Q,.2,1.2,.4)))],head:[Qt(.1*nt,Jt*(.03+I*.035),Ot),Qt($t(C*1.9)*.16*nt,Re(Q,6.9,7.6,.25)*$t(C*9)*.35,Ot),Ot*$t(C*3)*.05],chest:[.08*Et,0,0]}}},kitchen:{say:()=>n.morn?"朝ごはんを作っています":n.night?"晩ごはんを作っています":"お料理をしています",dur:22,az:1.12,spot(){let[C]=h.kitchen.userData.pot;return{near:[[0,.68],[.1,.7],[-.1,.7]].map(([ot,Q])=>f("kitchen",C+ot,0,Q).setY(0)),r:h.kitchen.rotation.y+we}},on(){h.kitchen.userData.cook(1)},off(){h.kitchen.userData.cook(0),g.ladle.visible=!1},pose(C,ot){let Q=C%11,nt=Re(Q,6.2,8.2,.6),Et=Re(Q,8.3,10.3,.5),Ot=C*3.4;return R=ze(Re(Q,6.6,7.7,.25)*.6,Et),Et>.6&&(b=1),h.kitchen.userData.stir(-Ot*.5),S(C,ot,.45)&&P("steam",f("kitchen",h.kitchen.userData.pot[0]+(Math.random()-.5)*.1,h.kitchen.userData.pot[1]+.04,h.kitchen.userData.pot[2]),[.01,.24,0]),_("ladle",Qt(.1,-.46,Et)+Xn(Ot)*.045*(1-nt),Qt(Qt(1.2,1.3,nt),1.02,Et),Qt(.62,.52,ze(nt,Et))+$t(Ot)*.045*(1-nt),Qt(Qt(.28,-.1,nt),-1.25,Et),Qt(-.08,2.55,nt),0),Et>.95&&S(C,ot,.8)&&P("heart",w((Math.random()-.5)*1.4,2.5,.2),[(Math.random()-.5)*.2,.32,.05]),{turn:xn(It.r,it)*ze(Et,nt*.45),armL:[Qt(.24,.36,Et),Qt(-.26,.1,Et),.2],armR:[Qt(-.02+Xn(Ot)*.03*(1-nt),.3,Et),Qt(.02,.1,nt),Qt(.42,.26,Et)],head:[Qt(.16,-.04,ze(nt,Et)),$t(C*.8)*.06,Et*$t(C*6)*.08],chest:[Qt(.05,0,Et),0,0]}}},tv:{say:()=>"テレビを見ています",dur:24,az:.34,spot(){let C=h.tv.rotation.y+we,ot=[1.45,1.25,1.7,1.95].flatMap(Q=>[0,.3,-.3].map(nt=>f("tv",nt,0,Q).setY(0)));for(let Q of ot){let nt=Ut([Q],.05);if(nt)return{near:[Q],seat:new B(nt.x,J(nt.x,nt.z)+X(.02),nt.z),r:C}}return{near:ot,r:C}},off(){h.tv.userData.play(null),g.cushion.visible=!1},pose(C,ot){let Q=C%8,nt=Re(Q,4.6,7.2,.4),Et=n.night===1;R=nt>.4?.55+.45*$t(C*12):0,nt>.6&&(b=1),h.tv.userData.play(C),_("cushion",0,.74,.6,-.25),nt>.9&&S(C,ot,.7)&&P("note",w(.6,2.4,.2),[.08,.3,.03]);let Ot=Et&&C%16>9;return Ot&&(Ht=1,b=0,R=0),{turn:xn(It.r,it)*nt*.42,...It.seat?Nt(C,.04):{},armL:[.1,-.2,.38],armR:[.1,-.2,.38],head:Ot?[.22+$t(C*1.1)*.06,0,.12]:[-.06+nt*$t(C*12)*.035,$t(C*.5)*.08,$t(C*1.2)*.06],chest:[nt*$t(C*12)*.02,0,$t(C*1.2)*.03]}}},washer:{say:()=>"お洗濯が回るのを見ています",dur:18,az:-.36,spot:()=>({near:[[.42,1.1],[.36,1.14],[-.42,1.06],[.14,.9],[0,.92],[0,1.05]].map(([C,ot])=>{let Q=f("washer",C,0,ot).setY(0);return Q.r=h.washer.rotation.y+Ys(-C,.24-ot),Q}),r:h.washer.rotation.y+we}),on(){this.a=0},off(){h.washer.userData.spin(0)},pose(C,ot){let Q=C%9,nt=Re(Q,6,8.4,.5);R=nt>.5?1:.25,this.a+=ot*Bn(1,C/1.5)*(4+3*$t(C*.35)),h.washer.userData.spin(this.a);let Et=this.a*.5;return nt>.95&&S(C,ot,.8)&&P("note",w(-.5,2.5,0),[-.05,.28,.04]),{turn:(xn(It.r,it)+2*we)%(2*we)*Qt(.24,1,nt),lift:nt*Ri($t(C*5))*.06,armL:[Qt(.16,.42,nt),Qt(-.1,.1,nt),Qt(.36,.12,nt)],armR:[Qt(.16,.42,nt),Qt(-.1,.1,nt),Qt(.36,.12,nt)],head:[(1-nt)*(.14+$t(Et)*.09),(1-nt)*(Xn(Et)*.12-.42),(1-nt)*$t(Et)*.1+nt*$t(C*5)*.08],chest:[.08*(1-nt),0,0]}}},rest:{say:()=>"お部屋でのんびりしています",dur:5,az:it,spot:()=>({near:[(It.seat?It.near:d.position).clone().setY(0)],r:it}),pose:C=>n.watch?{turn:xn(it,Ys(n.watch.x-d.position.x,n.watch.z-d.position.z)),head:[ze(-.3,Bn(.18,(.7-n.watch.y)*.22)),0,$t(C*2.2)*.05],armL:V,armR:V}:{head:[0,$t(C*.9)*.22,$t(C*1.3)*.05],armL:[.298,-.313,.03],armR:[.298,-.313,.03]}}},yt={sofa:"sofa",tea:"table",desk:"desk",nook:"nook",flowers:"flowers",trophy:"trophy",stars:"mobile",shelf:"shelf",sun:"window",sleep:"bed",fridge:"fridge",kitchen:"kitchen",tv:"tv",washer:"washer"},gt="rest",Ft="do",St=0,Vt=0,Zt=[],It={near:d.position,r:it},Ht=0,ie=null,te=null,le=0,et=it,zt=2,xt=0,bt=1;d.position.set(l[0],0,l[1]),d.rotation.y=it,D=d.position.clone(),Mt();{let[C,ot]=lt(...l);d.position.set(C,0,ot),D.copy(d.position)}It={near:d.position.clone(),r:it};let Wt=[],Xt=(C,ot)=>{if(yt[C]&&!s.has(yt[C]))return null;let Q=ot?{near:[ot],r:it}:wt[C].spot(),nt=Ut(Q.near,C==="rest"||C==="dance"?9:.45);return nt&&{...Q,near:nt.setY(0),r:nt.r??Q.r}},re=()=>{gt="rest",It={near:d.position.clone().setY(0),r:it},Ft="do",St=0,bt=1},Ce=(C,ot)=>{D.copy(d.position);let Q=Xt(C,ot),nt=Q&&N([d.position.x,d.position.z],[Q.near.x,Q.near.z]);if(!nt){Wt.push("道なし "+C),re(),n.say?.(wt.rest.say(),gt,Ft);return}gt=C,It=Q,Zt=nt.slice(1),It.seat||(It.near=new B(nt.at(-1)[0],0,nt.at(-1)[1])),Ft="walk",St=0,bt=1,n.say?.("とことこ歩いています",gt,Ft)},Ge=(C,ot)=>{if(Ft==="hop"||Ft==="down")return te=[C,ot],!0;if(!Xt(C,ot))return n.say?.("そこまで行けないみたいです",gt,Ft),!1;if(Ft==="do"&&(wt[gt].off?.(),It.seat)){let Q=It.near,nt=lt(Q.x,Q.z);return ie={a:d.position.clone(),b:new B(nt[0],J(...nt),nt[1]),r0:d.rotation.y,r1:Ys(nt[0]-d.position.x,nt[1]-d.position.z),lie:It.lie},Ft="down",St=0,bt=1,te=[C,ot],n.say?.("よいしょ",gt,Ft),!0}return Ce(C,ot),!0},fe=()=>!!It.lie&&Ft==="do",En=()=>{if(Ft==="hop"||Ft==="down"||Ft==="do"&&It.seat||rt(d.position.x,d.position.z)>-.06)return!1;let C=lt(d.position.x,d.position.z);return ns(C[0]-d.position.x,C[1]-d.position.z)<.03?!1:(Ft==="do"&&wt[gt].off?.(),ie={a:d.position.clone(),b:new B(C[0],J(...C),C[1]),r0:d.rotation.y,r1:d.rotation.y},Ft="down",St=0,bt=1,te=["rest"],n.say?.("おっとっと",gt,Ft),!0)},Ln=()=>{le||(le=2.2),P("heart",fe()?f("bed",0,1.25,-.35):w(0,2.7,.2),[0,.3,.05])};function bs(){Ft="do",St=0,bt=1,wt[gt].on?.(),n.say?.(wt[gt].say(),gt,Ft)}let Ci=C=>{let ot=n.eye,Q=gt==="rest"||gt==="dance";if(!ot)return C;let nt=Ys(ot.x-d.position.x,ot.z-d.position.z),Et=ns(ot.x-d.position.x,ot.z-d.position.z);C={...C},Q&&(C.turn=xn(It.r,nt),C.live=0,C.side=0);let Ot=ze(-.8,Bn(.8,xn(d.rotation.y,nt))),Jt=-Bn(.32,Ys(ot.y-d.position.y-.85,Et)*.55);return Ht=0,b=n.pose==="cheer"&&(Q||gt==="sofa")?1:0,R=n.pose==="cheer"||n.pose==="wave"?1:null,C.head=[Jt,Ot,n.pose==="tilt"?.3:0],(Q||gt==="sofa")&&(n.pose==="wave"&&(C.armL=[.42,.12+$t(St*9)*.1,.12],C.armR=V,C.head[2]=.1),n.pose==="cheer"&&(C.armL=C.armR=[.36,.29+$t(St*6)*.02,.04],C.chest=[-.05,0,0]),n.pose==="tilt"&&(C.armL=C.armR=V,C.chest=[0,0,.05]),gt==="rest"&&n.pose==="look"&&(C.armL=C.armR=V)),C};function Dn(C){St+=C,Ht=0,b=0,R=null;let ot=Ft==="hop"||Ft==="down",Q={},nt=1-ko(-C*11),Et=J(d.position.x,d.position.z),Ot=0,Jt=!1;if(Ft!=="hop"&&!(Ft==="do"&&It.seat)&&!ot&&D.copy(d.position),Ft==="walk"){Vt+=C,Jt=!0;let Y=.92*C;for(;Y>0&&Zt.length;){let[kt,Gt]=Zt[0],ne=kt-d.position.x,se=Gt-d.position.z,Yt=ns(ne,se);if(Yt>1e-4&&(et=Ys(ne,se)),Yt<=Y)d.position.x=kt,d.position.z=Gt,Y-=Yt,Zt.shift();else{let he=ze(.35,Xn(xn(d.rotation.y,et)));d.position.x+=ne/Yt*Y*he,d.position.z+=se/Yt*Y*he,Y=0}}d.rotation.y+=xn(d.rotation.y,et)*(1-ko(-C*9));let At=Vt*11.5,Lt=$t(At);Ot=Ri(Xn(At))*.028,Q={legL:[Lt*.55,0,0],legR:[-Lt*.55,0,0],armL:[.32,-.28,-Lt*.2],armR:[.32,-.28,Lt*.2],hip:[0,0,Lt*.045],head:[.02,0,-Lt*.05],chest:[.04,0,0]},Zt.length||(It.seat?(ie={a:d.position.clone(),b:It.seat,r0:d.rotation.y,r1:It.r,lie:It.lie},Ft="hop",St=0):bs())}else if(Ft==="hop"||Ft==="down"){Jt=!0;let Y=Bn(1,St/.62),At=ti(Y);d.position.lerpVectors(ie.a,ie.b,At),Et=d.position.y,Ot=$t(we*Y)*.26,d.rotation.y=ie.r0+xn(ie.r0,ie.r1)*At;let Lt=Ft==="hop"?ti((Y-.35)/.6):1-ti(Y/.6),kt=ie.lie?0:Lt;if(d.rotation.x=ie.lie?-we/2*Lt:0,R=.6,Q={legL:[-1.42*kt,.1,0],legR:[-1.42*kt,-.1,0],armL:[.42,.02,.12],armR:[.42,.02,.12]},Y>=1)if(Ft==="hop"){if(bs(),te){let Gt=te;te=null,Ge(...Gt)}}else{let Gt=te??["rest"];te=null,Ce(...Gt)}}else{let Y=wt[gt];Q=Y.pose.call(Y,St,C)??{},n.pose&&!It.lie&&(Q=Ci(Q)),d.rotation.x=It.lie?-we/2:0,It.seat&&(Et=It.seat.y),Ot=Q.lift??0,d.rotation.y+=xn(d.rotation.y,It.r+(Q.turn??0))*(1-ko(-C*(Q.live?30:10)));let At=Q.side??0;d.position.x=(It.seat??It.near).x+Xn(It.r)*At,d.position.z=(It.seat??It.near).z-$t(It.r)*At,n.auto&&St>Y.dur&&!te&&Ge(Ze())}le>0&&(le=ze(0,le-C),Ht=0,b=1,R=1,Ft==="do"&&!It.lie&&!Object.keys(g).some(Y=>g[Y].visible)&&(Q={...Q,armL:[.42,.1+$t(St*11)*.11,.12]},It.seat||(Ot+=Ri($t(le*7))*.1*Bn(1,le)))),d.position.y=Qt(d.position.y-xt,Et,ot?1:nt),xt=Ot,d.position.y+=Ot,_t(Q,nt),ut+=C;let I=$t(ut*1.9);u.chest.scale.set(1+I*.008,1+I*.01,1+I*.014),u.head.scale.set(1/(1+I*.008),1/(1+I*.01),1/(1+I*.014)),i.sway(ut,Ot,Ft==="walk"?$t(Vt*11.5):0),i.tail&&(i.tail.visible=!fe()),zt-=C,zt<-.16&&(zt=2+Math.random()*3.2);{st=ze(0,st-C);let Y=st>0&&!Ht?ct(ut):R??(Ht?0:i.base),At=i.open+(Y-i.open)*(1-ko(-C*20));i.say(Ri(At-Y)<.004?Y:At)}i.swap(b?"joy":Ht&&i.eyes[0].scale.y<.022?"nap":0);let j=Ht?.1:zt<0?ze(.09,Ri(zt+.08)/.08):1;i.eyes.forEach(Y=>{Y.scale.y+=(.098*j-Y.scale.y)*(Ht?nt:1)});let ft=It.seat&&Ft==="do"?It.seat.y+.25*o:J(d.position.x,d.position.z);e.position.set(d.position.x,ft+.007,d.position.z),e.rotation.z=d.rotation.y,e.scale.setScalar(o*1.25*(1-Bn(.5,Ot*1.6))),e.visible=!(Ft==="hop"||Ft==="down"||fe()),U(C);let at=bt;return bt=0,{moved:Jt||Ot>.01||!!Q.turn||!!Q.side,bake:at&&(Ft==="do"?"with":"without")}}let gn={morn:{kitchen:4,fridge:1,washer:3,sleep:1,sun:6,tea:4,flowers:4,desk:1,nook:1,shelf:2,dance:2},day:{kitchen:2,fridge:3,tv:3,washer:3,sleep:1,sun:1,sofa:2,tea:3,desk:3,nook:2,flowers:3,trophy:2,stars:2,shelf:2,dance:2},eve:{kitchen:5,fridge:1,tv:4,sun:2,sofa:3,tea:3,desk:2,nook:3,flowers:1,trophy:1,stars:2,shelf:2,dance:2},night:{tv:3,fridge:2,sleep:9,sun:2,sofa:3,tea:2,desk:3,nook:3,stars:2,shelf:1}},Ze=()=>{let C={...gn[n.morn?"morn":n.night===1?"night":n.night?"eve":"day"]};delete C[gt];for(let Q in C)Xt(Q)||delete C[Q];let ot=Math.random()*Object.values(C).reduce((Q,nt)=>Q+nt,0);for(let Q in C)if((ot-=C[Q])<0)return Q;return"rest"};return{get lying(){return fe()},at:f,lost:()=>Object.keys(yt).filter(C=>s.has(yt[C])&&!Xt(C)),dodge:En,find:Xt,NEED:yt,step:Dn,go:Ge,poke:Ln,pick:Ze,survey:Mt,path:N,room:rt,solid:mt,log:Wt,A:wt,OWN:{bed:"sleep",sofa:"sofa",lamp:"sofa",table:"tea",snack:"tea",stool:"tea",stool2:"tea",desk:"desk",chair:"desk",nook:"nook",yarn:"nook",flowers:"flowers",trophy:"trophy",chest:"trophy",mobile:"stars",plant:"stars",window:"sun",shelf:"shelf",frame:"shelf",rug:"dance",fridge:"fridge",kitchen:"kitchen",tv:"tv",washer:"washer"},bx:W,snap:lt,bake(){bt=1},talk(C=1.6){st=C},wink(){Ht||(zt=ze(zt,1),i.eyes.forEach(C=>{C.scale.y=.098}))},get act(){return gt},get phase(){return Ft},get t(){return St},get spot(){return It},say:()=>Ft==="do"?wt[gt].say():null}}var{abs:Vo,hypot:sv,PI:Zs,round:Mu,max:rv,min:Nx}=Math,ov=-500,av=Zs/4,yp={sofa:[-.5,0,-2.1,0],shelf:[-3.37,0,-.35,Zs/2],window:[-.5,1.25,-2.7,0],frame:[-3.6,1.75,1.05,Zs/2],lamp:[1.1,0,-2.25,0],plant:[-2.88,0,-2.1,.4],mobile:[-2.35,2.62,-2.7,0]};function vp(i,t,e){let n=i.it,s=Object.keys(n).filter(X=>!Rc[X]),r=Object.fromEntries(s.map(X=>[X,[...t.place[X]]])),o=gp(n,t),a=structuredClone(r),c=structuredClone(r),l=new Set,h=[],u=[],d=()=>new Set(s.filter(X=>Ac[X]));l=d();let f=()=>JSON.stringify({p:a,last:c,out:[...l]}),g=()=>Object.fromEntries(s.filter(X=>!l.has(X)).map(X=>[X,a[X]])),_=(X,M)=>Ye[X]||X==="rug"||l.has("rug")?M[1]:o.over("rug",a.rug,M[0],M[2])||X==="nook"&&o.cross(o.spin(o.flat.nook,M),o.spin(o.flat.rug,a.rug))?.027:0,m=(X,M,b=0)=>{let R=n[X];if(R.position.set(M[0],M[1]+b,M[2]),R.rotation.y=M[3],X==="table"){let st=n.snack;st.position.set(M[0],M[1]+b+.61,M[2]),st.rotation.y=M[3]+.5}},p=()=>{for(let X of s)l.has(X)?m(X,[0,ov,0,0]):(Ye[X]||(a[X][1]=_(X,a[X])),m(X,a[X]))},v=[],x=X=>{let M=JSON.parse(X),b=R=>Array.isArray(R)&&R.length===4&&R.every(st=>Number.isFinite(st)&&Vo(st)<20);l=new Set((M.out??[]).filter(R=>s.includes(R))),v=[];for(let R of s)!b(M.p?.[R])&&!l.has(R)&&!Ye[R]&&!qs[R]&&v.push(R),a[R]=o.keep(R,b(M.p?.[R])?M.p[R]:r[R]),c[R]=b(M.last?.[R])?M.last[R]:[...a[R]];for(let R of v)l.add(R);p()},y=[],L=X=>{let M=v.length>0;y=v.filter(R=>Ac[R]),v=v.filter(R=>!Ac[R]);let b=[...v];if(v.includes("bed")){let R=X(),st=f(),ct=Nt().length,it=Object.keys(yp).filter(yt=>!l.has(yt)&&yp[yt].every((gt,Ft)=>Vo(gt-a[yt][Ft])<.03)),wt=!0;it.forEach(yt=>l.add(yt));for(let yt of["bed",...it]){let gt=o.near(yt,r[yt],U(yt),.6);if(!gt){wt=!1;break}a[yt]=c[yt]=gt,l.delete(yt)}if(p(),wt&&Nt().length<=ct&&X()<=R)v=v.filter(yt=>yt!=="bed");else{let yt=v;x(st),v=yt}}for(let R of v){let st=X(),ct=t.W/2,it=t.D/2,wt=o.box[R],yt=[r[R]];for(let gt=-ct+.7;gt<ct;gt+=.5)yt.push([gt,0,-it-wt.min.z+.03,0]);for(let gt=-it+.7;gt<it;gt+=.5)yt.push([-ct-wt.min.z+.03,0,gt,Zs/2]);for(let gt of yt){let Ft=o.near(R,gt,U(R),.25);if(Ft){if(l.delete(R),a[R]=c[R]=Ft,p(),X()<=st)break;l.add(R),p()}}}return v=[],X(),M&&P(),b.filter(R=>l.has(R)).map(R=>xs[R])},A=!0,P=()=>{A=e.save(JSON.parse(f()))!==!1},U=(X,M)=>b=>{let R=g();if(o.hit(X,b,R,M?{chair:1}:{}))return!1;if(!M)return!0;let st=$(b,M);return o.inside("chair",st)&&!o.hit("chair",st,{...R,desk:b})};try{let X=e.load();X&&x(JSON.stringify(X))}catch{a=structuredClone(r),l=d()}p();let S=X=>X===f()?!1:(h.push(X),h.length>60&&h.shift(),u=[],P(),!0),w=(X,M)=>X.length?(M.push(f()),x(X.pop()),P(),!0):!1,D=X=>{if(X!=="desk"||l.has("chair"))return null;let M=n.desk.position,b=n.chair.position,R=a.desk[3],st=b.x-M.x,ct=b.z-M.z,it=st*Math.cos(R)-ct*Math.sin(R),wt=st*Math.sin(R)+ct*Math.cos(R);return Vo(it)<.45&&wt>.4&&wt<.95?{u:it,v:wt,r:a.chair[3]-R}:null},$=(X,M)=>[X[0]+M.u*Math.cos(X[3])+M.v*Math.sin(X[3]),0,X[2]-M.u*Math.sin(X[3])+M.v*Math.cos(X[3]),X[3]+M.r],H=(X,M,b)=>{let R=o.near(X,M,U(X,b));return R?(a[X]=R,b&&(a.chair=$(R,b)),!0):!1},q=document.createElement("canvas");q.width=q.height=128;let T=q.getContext("2d");T.fillStyle="rgba(255,255,255,.42)",T.beginPath(),T.roundRect(5,5,118,118,18),T.fill(),T.strokeStyle="#fff",T.lineWidth=6,T.stroke();let k=new Rt(new je(1,1),new Ie({map:new an(q),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}));k.visible=!1,k.renderOrder=4,i.g.add(k);let W=(X,M,b)=>{if(k.visible=!!X,!X)return;let R=o.box[X],st=R.max.x-R.min.x+.14,ct=Ye[X]?R.max.y-R.min.y+.14:R.max.z-R.min.z+.14,it=(R.min.x+R.max.x)/2,wt=(R.min.z+R.max.z)/2,yt=(R.min.y+R.max.y)/2;k.scale.set(st,ct,1),k.material.color.set(b?7319109:14701373);let gt=Math.cos(M[3]),Ft=Math.sin(M[3]);Ye[X]?(k.rotation.set(0,M[3],0),k.position.set(M[0]+it*gt+.012*Ft,M[1]+yt,M[2]-it*Ft+.012*gt)):(k.rotation.set(-Zs/2,0,M[3]),k.position.set(M[0]+it*gt+wt*Ft,qs[X]?.04:.034,M[2]-it*Ft+wt*gt))},F=new Dr,O=new pe,ht=new vi,dt=new yn,mt=new B,Mt=(X,M,b)=>(F.setFromCamera(new Pt(X,M),b),F),rt=(X,M,b)=>{Mt(X,M,b);let R=s.filter(yt=>!l.has(yt)),st=yt=>{let gt=1e9,Ft=null,St=null;for(let Vt of yt){let Zt=F.intersectObjects(Vt==="table"?[n.table,n.snack]:[n[Vt]],!0).find(It=>!It.object.material.transparent);Zt&&Zt.distance<gt&&(gt=Zt.distance,Ft=Vt,St=Zt.point.clone())}return Ft&&{k:Ft,at:St,d:gt}},ct=st(R.filter(yt=>yt!=="rug"));if(ct&&!Tc[ct.k])return ct;let it=ct,wt=ct?.d??1e9;if(!ct||Tc[ct.k]){for(let yt of R)if(!Tc[yt]&&(O.copy(n[yt].matrixWorld).invert(),ht.copy(F.ray).applyMatrix4(O),ht.intersectBox(dt.copy(o.box[yt]).expandByScalar(.05),mt))){let gt=mt.applyMatrix4(n[yt].matrixWorld).distanceTo(F.ray.origin);gt<wt&&(wt=gt,it={k:yt,at:mt.clone(),d:gt})}}return it??st(["rug"].filter(yt=>!l.has(yt)))},vt=null,Ut=new Rn,lt=new B,Dt=t.W,N=t.D,K=X=>{let M=a[X.k];if(vt={k:X.k,b:f(),m:D(X.k),o:[...M],p:[...M],y:X.at.y,dx:M[0]-X.at.x,dy:M[1]-X.at.y,dz:M[2]-X.at.z,left:Vo(M[3])>.1,good:!0},Ye[X.k]){let b=vt.left?X.at.x+Dt/2:X.at.z+N/2;vt.dep=rv(0,b)}},J=(X,M,b)=>{let R=vt;if(!R)return;Mt(X,M,b);let st=[...R.p];if(Ye[R.k]){let ct=F.ray.intersectPlane(Ut.set(mt.set(0,0,1),N/2-R.dep),lt)?lt.clone():null,it=F.ray.intersectPlane(Ut.set(mt.set(1,0,0),Dt/2-R.dep),lt)?lt.clone():null,wt=it&&(!ct||ct.x<-Dt/2+(R.left?.25:0));if(!wt&&!ct)return;let yt=wt===R.left?wt?R.dz:R.dx:0;st=wt?[-Dt/2,it.y+R.dy,it.z+yt,Zs/2]:[ct.x+yt,ct.y+R.dy,-N/2,0],wt!==R.left&&(R.left=wt,R.dx=R.dz=0);for(let gt of[0,1,2])st[gt]=Mu(st[gt]*20)/20}else{if(!F.ray.intersectPlane(Ut.set(mt.set(0,1,0),-R.y),lt))return;st=[Mu((lt.x+R.dx)*20)/20,0,Mu((lt.z+R.dz)*20)/20,st[3]]}R.p=o.keep(R.k,st),R.good=U(R.k,R.m)(R.p),Ye[R.k]||(R.p[1]=_(R.k,R.p)),m(R.k,R.p,Ye[R.k]?0:.07),R.m&&m("chair",$(R.p,R.m),.07),W(R.k,R.p,R.good)},V=X=>{let M=vt;if(vt=null,!M)return null;let b=!X&&H(M.k,M.p,M.m);return p(),W(M.k,a[M.k],!0),{k:M.k,moved:b&&S(M.b),slid:b&&sv(a[M.k][0]-M.p[0],a[M.k][2]-M.p[2],Ye[M.k]?a[M.k][1]-M.p[1]:0)>.02,full:!X&&!b}},G=(X,M=1)=>{if(Ye[X])return null;let b=f(),R=D(X),st=a[X][3];for(let ct=1;ct<8;ct++){let it=[...a[X]];it[3]=(st+M*ct*av)%(2*Zs);let wt=o.near(X,it,U(X,R),ct<2?.8:.3);if(wt)return a[X]=wt,R&&(a.chair=$(wt,R)),p(),S(b),W(X,a[X],!0),!0}return!1},E=(X,M,b)=>{let R=f(),st=D(X),ct=[...a[X]],it=.1;Ye[X]?(ct[1]+=b*it,Vo(ct[3])>.1?ct[2]-=M*it:ct[0]+=M*it):(ct[0]+=M*it,ct[2]-=b*it);let wt=o.keep(X,ct);return U(X,st)(wt)?(a[X]=wt,st&&(a.chair=$(wt,st)),p(),W(X,a[X],!0),S(R)):!1},tt=X=>{let M=f();c[X]=[...a[X]],l.add(X),p(),W(null),S(M)},Z=X=>{let M=f();l.delete(X);for(let b of[c[X],r[X],Ye[X]?r[X]:[0,0,.9,r[X][3]]]){let R=o.near(X,b,U(X),b===c[X]?.6:4);if(R)return a[X]=R,p(),S(M),!0}return l.add(X),!1},ut=()=>{let X=f();return a=structuredClone(r),c=structuredClone(r),l=d(),p(),S(X)},_t=()=>{let X=f(),M=t.life;a=structuredClone(r);for(let b in M.place)a[b]=[...M.place[b]];return c=structuredClone(a),l=new Set(M.out),p(),S(X)},Nt=()=>{let X=g(),M=[];for(let b in X){o.inside(b,X[b])||M.push(b+" はみ出し");let R=o.hit(b,X[b],X);R&&b<R&&M.push(b+"×"+R)}return M};return{pl:o,K:s,NAME:xs,settle:L,get P(){return a},has:X=>!l.has(Rc[X]??X),get out(){return s.filter(X=>l.has(X))},get saved(){return A},get drag(){return vt},pick:rt,grab:K,move:J,drop:V,spin:G,nudge:E,stow:tt,fetch:Z,reset:ut,life:_t,get news(){return y},show:W,check:Nt,apply:p,load:x,copy:f,undo:()=>w(h,u),redo:()=>w(u,h),get canUndo(){return h.length>0},get canRedo(){return u.length>0},first:r}}var cv=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),xp=i=>{let t=cv(i);return`<header><button id="r3-home">ホームへ</button><h1>${t}のお部屋</h1><p id="r3-say" role="status"></p></header>
<div class="st"><canvas aria-label="3Dのお部屋と、${t}。指やマウスで回せます"></canvas><button id="r3-look">眺める</button><button id="r3-photo">写真</button><button id="r3-edit">家具を動かす</button><button id="r3-pick">家具をえらぶ</button><button id="r3-back">もどる</button><p id="r3-hint" hidden>画面を押すと「もどる」が出ます</p><p id="r3-cap" aria-hidden="true" hidden><b></b><span></span></p><i id="r3-flash"></i><p id="r3-msg">${t}を呼んでいます…</p></div>
<footer><p class="tip" id="r3-tip" role="status" data-t="家具・床・${t}を押してみてね。指で回せます。">家具・床・${t}を押してみてね。指で回せます。</p><div class="g tools" role="group" aria-label="もようがえ"><button id="r3-undo">もどす</button><button id="r3-redo">やりなおす</button><button id="r3-done">できた</button><i></i><button id="r3-reset">はじめの配置</button><button id="r3-life">くらしの配置</button></div><div class="g" id="r3-bag" role="group" aria-label="しまった家具"></div><div id="r3-pop" role="group" aria-label="えらんだ家具" hidden><b id="r3-name"></b><button id="r3-turn">回す</button><button id="r3-stow">しまう</button><button id="r3-shut" aria-label="閉じる">✕</button></div><div class="g acts" role="group" aria-label="${t}にお願いする"><button data-act="sofa" aria-pressed="false">ソファ</button><button data-act="sleep" aria-pressed="false">ねる</button><button data-act="tea" aria-pressed="false">お茶</button><button data-act="desk" aria-pressed="false">配信</button><button data-act="nook" aria-pressed="false">絵本</button><button data-act="shelf" aria-pressed="false">本棚</button><button data-act="flowers" aria-pressed="false">お花</button><button data-act="trophy" aria-pressed="false">トロフィー</button><button data-act="stars" aria-pressed="false">お星さま</button><button data-act="kitchen" aria-pressed="false">お料理</button><button data-act="fridge" aria-pressed="false">つまみ食い</button><button data-act="tv" aria-pressed="false">テレビ</button><button data-act="washer" aria-pressed="false">お洗濯</button><button data-act="dance" aria-pressed="false">ダンス</button><button id="r3-auto" aria-pressed="true">おまかせ</button></div><div class="g w"><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕方</button><button data-k="time" data-v="night">夜</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div id="r3-ph" role="group" aria-label="写真"><div class="g top"><button id="r3-px">おわる</button><p class="tip" id="r3-pt" role="status"></p></div>
<div class="g"><div class="g" role="group" aria-label="写真の形"><button data-p="shape" data-v="sq">しかく</button><button data-p="shape" data-v="tate">たて</button><button data-p="shape" data-v="yoko">よこ</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div class="g" role="group" aria-label="${t}のポーズ"><button data-p="pose" data-v="">そのまま</button><button data-p="pose" data-v="look" aria-label="こっちを見る">こっち</button><button data-p="pose" data-v="wave">手をふる</button><button data-p="pose" data-v="cheer">ばんざい</button><button data-p="pose" data-v="tilt" aria-label="首をかしげる">こてん</button></div>
<div class="g" role="group" aria-label="背景の色"><button class="c" data-p="bg" data-v="room" aria-label="背景：お部屋の色"></button><button class="c" data-p="bg" data-v="white" aria-label="背景：白"></button><button class="c" data-p="bg" data-v="pink" aria-label="背景：ピンク"></button><button class="c" data-p="bg" data-v="blue" aria-label="背景：水色"></button><button class="c" data-p="bg" data-v="green" aria-label="背景：みどり"></button><button class="c" data-p="bg" data-v="none" aria-label="背景：なし（透明）"></button><button id="r3-name1" aria-pressed="false" aria-label="名前と日付を入れる">文字</button></div>
<div class="g shot"><button id="r3-shot">撮る</button><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕</button><button data-k="time" data-v="night">夜</button></div></div></div></footer>`};var bp=[[-.6,.14],[.05,.14],[-.6,.79],[.05,.79]].map(([i,t])=>[i,t,i+.55,t+.57]);function Mp(i){let t=i.it.window,e=new Ct,n=new B(.3,-.46,1).normalize(),s=new B(0,.75,.06),r=9;e.visible=!1,t.add(e);let o=new Za(16766876,0,0,.13,0,0);o.position.copy(s).addScaledVector(n,-r),o.target.position.copy(s),e.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.near=4,o.shadow.camera.far=22,o.shadow.radius=3,o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.autoUpdate=!1;let a=document.createElement("canvas");a.width=a.height=192;let c=a.getContext("2d"),l=new sn(o.angle*2*180/Math.PI,1,1,30);c.fillStyle="#000",c.fillRect(0,0,192,192),l.position.copy(o.position),l.lookAt(s),l.updateMatrixWorld(),l.updateProjectionMatrix();let h=new B;for(let[D,$,H,q]of bp)for(let[T,k]of[[.03,.35],[0,.6],[-.03,1]]){c.fillStyle=`rgba(255,255,255,${k})`,c.beginPath();for(let[W,F]of[[D-T,$-T],[H+T,$-T],[H+T,q+T],[D-T,q+T]])h.set(W,F,.06).project(l),c.lineTo((h.x*.5+.5)*192,(.5-h.y*.5)*192);c.fill()}let u=new an(a);u.colorSpace=ke,o.map=u;let d=[],f=[],g=14;for(let[D,$,H,q]of bp)for(let T=0;T<g;T++){let k=D+(H-D)*(T+.5)/g,W=[[k,$],[k,q]].map(([dt,mt])=>new B(dt,mt,.1)),F=W.map(dt=>dt.clone().addScaledVector(n,2.3)),O=[W[0],W[1],F[1],W[0],F[1],F[0]],ht=[1,1,0,1,0,0];O.forEach((dt,mt)=>{d.push(dt.x,dt.y,dt.z);let Mt=ht[mt]*.0062;f.push(Mt,Mt*.84,Mt*.58)})}let _=new Me;_.setAttribute("position",new me(d,3)),_.setAttribute("color",new me(f,3));let m=new Rt(_,new Ie({vertexColors:!0,transparent:!0,blending:ki,depthWrite:!1,side:be,toneMapped:!1}));m.renderOrder=6,m.raycast=()=>{},e.add(m);let p=34,v=Array.from({length:p},(D,$)=>{let H=q=>{let T=Math.sin($*127.1+q*311.7)*43758.5;return T-Math.floor(T)};return[H(1),H(2),H(3),H(4)]}),x=new Me,y=new Float32Array(p*3);x.setAttribute("position",new me(y,3));let L=document.createElement("canvas");L.width=L.height=32;let A=L.getContext("2d"),P=A.createRadialGradient(16,16,0,16,16,16);P.addColorStop(0,"rgba(255,246,214,1)"),P.addColorStop(1,"rgba(255,236,190,0)"),A.fillStyle=P,A.fillRect(0,0,32,32);let U=new Fa(x,new yo({map:new an(L),size:.045,transparent:!0,depthWrite:!1,opacity:.75,blending:ki,toneMapped:!1}));U.frustumCulled=!1,U.renderOrder=7,U.raycast=()=>{},e.add(U);let S=D=>{let $=x.attributes.position;v.forEach(([H,q,T,k],W)=>{let F=.15+2.1*((T+D*.012*(.6+k))%1),O=-.55+H*1.1+Math.sin(D*.35+k*9)*.06,ht=.2+q*1.1+Math.sin(D*.28+H*9)*.07;$.setXYZ(W,O+n.x*F,ht+n.y*F,.1+n.z*F)}),$.needsUpdate=!0};S(0);let w=[];for(let D of[t,...Object.values(i.sh)])D.traverse($=>{$.isMesh&&$.castShadow&&w.push($)});return{light:o,on(D){e.visible=D,o.intensity=D?7.5:0;for(let $ of w)$.castShadow=!D;o.shadow.needsUpdate=!0},drift(D){e.visible&&S(D)}}}var Zr={sq:[1600,1600],tate:[1440,1800],yoko:[1920,1080]},lv={morn:["#eaf1f8","#f6d9b8"],day:["#fbf1e0","#efd2a4"],eve:["#f6d3b4","#e3a477"],night:["#23273a","#171a28"]},Sp={white:"#ffffff",pink:"#fbdfe3",blue:"#d8ebf4",green:"#dfecd0"},Su=(i,t)=>[i==="none"?null:i==="room"?lv[t]:[Sp[i],Sp[i]],i==="room"&&t==="night"?["#fff3df","#171a28"]:["#4a2f1b","#fffaf1"]];function wp(i,t,e,n,s,r){i.r.setPixelRatio(1),i.r.setSize(t,e,!1),i.c.aspect=t/e,i.c.updateProjectionMatrix(),i.r.render(i.s,i.c);let o=document.createElement("canvas"),a=o.getContext("2d");if(o.width=t,o.height=e,n){let c=a.createLinearGradient(0,0,0,e);c.addColorStop(.5,n[0]),c.addColorStop(1,n[1]),a.fillStyle=c,a.fillRect(0,0,t,e)}if(a.drawImage(i.r.domElement,0,0,t,e),r){let c=Math.min(t,e),l=c*.045,h=c*.045,u=e-c*.04,d=getComputedStyle(i.r.domElement).fontFamily;a.fillStyle=s[0],a.shadowColor=s[1],a.textBaseline="alphabetic",a.lineJoin="round";for(let[f,g,_]of[[r[0],l,u-l*1.12],[r[1],l*.72,u-l*.2]]){a.font=`700 ${g}px ${d}`;for(let m of[l*.35,l*.12,0])a.shadowBlur=m,a.fillText(f,h,_,t-h*2)}}return o}function hv(i,t){let e=t.name||"めめ";i.innerHTML=xp(e);let n=z=>i.querySelector(z.replace("#","#r3-")),s=z=>[...i.querySelectorAll(z)],r=n("canvas"),o=n("#say"),a=i,c=new AbortController,l=(z,Tt,Bt)=>window.addEventListener(z,Tt,{signal:c.signal,capture:!!Bt}),h=!1,u=matchMedia("(prefers-reduced-motion: reduce)").matches,d=di.home,f;try{f=bd(r)}catch(z){return console.warn(z),n("#msg").textContent="この端末では、3Dを表示できませんでした。",n("#home").onclick=()=>t.close(),{ok:!1,mini(){},close(){i.replaceChildren()}}}let g=Ld(t.mate,{line:1}),_=dp(!0,["home"],t.deco,()=>Mt?.()),m=pp(),p=new ic(f.c,r),v={time:(z=>z<5||z>=19?"night":z<10?"morn":z<16?"day":"eve")(new Date().getHours()),cam:"all"};g.line.forEach(z=>{z.visible=!1});let x=fp(g);x.dress(t.wear||[]),f.s.add(g.g,_.g,m),Object.assign(p,{enablePan:!1,enableDamping:!0,minDistance:3,maxDistance:60,minPolarAngle:.5,maxPolarAngle:1.52,minAzimuthAngle:-.05,maxAzimuthAngle:Math.PI/2+.05,rotateSpeed:.7});let y={size:d,night:0,auto:!u,say(z,Tt,Bt){o.textContent=e+"："+z,s("[data-act]").forEach(jt=>jt.setAttribute("aria-pressed",jt.dataset.act===Tt)),Bt==="do"&&v.cam==="near"&&!k&&!bt&&(T=V(lt(Tt)))}},L=0,A=z=>{v.cam=z,L=z==="near"?1:0},P=!!t.mini,U=!1,S=0,w=0,D=0,$=0,H=0,q=0,T=null,k=!1,W=0,F=vp(_,d,t),O=_p(g,_,m,y,F),ht=F.settle(()=>(O.survey(),O.lost().length)),dt=_.it.lamp.userData.light,mt=Mp(_),Mt=()=>{$=performance.now()+3e3},rt=(z,Tt,Bt)=>z+(Tt-z)*Bt;f.r.shadowMap.autoUpdate=!1,f.k.shadow.autoUpdate=dt.shadow.autoUpdate=!1;let vt=(z,Tt)=>{z&&(f.k.shadow.needsUpdate=!0),Tt&&(dt.shadow.needsUpdate=mt.light.shadow.needsUpdate=!0),f.r.shadowMap.needsUpdate=!0},Ut={sofa:.12,tea:0,desk:-Math.PI/2,nook:.65,flowers:0,trophy:Math.PI,stars:Math.PI-.55,shelf:Math.PI*1.5,sun:Math.PI,sleep:0,fridge:Math.PI,kitchen:Math.PI,tv:Math.PI*1.5,washer:Math.PI},lt=z=>{let Tt=O.A[z].az;if(!(z in Ut)||!O.spot)return Tt;let Bt=(O.spot.r-Ut[z])%(2*Math.PI);return Bt>Math.PI&&(Bt-=2*Math.PI),Bt<-Math.PI&&(Bt+=2*Math.PI),Math.max(.05,Math.min(1.52,Tt+(z==="tea"?0:Bt)))},Dt=new B,N=!1,K=0,J=()=>N&&v.cam==="near"&&!T&&(k||performance.now()<K),V=z=>L<=0?{t:[0,1.05,0],az:Math.PI/4,el:.47,d:G()}:{follow:!0,t:Z(),az:z??p.getAzimuthalAngle(),el:rt(.47,.27,Math.min(1,L)),d:tt(L)},G=()=>{let z=f.c.aspect,Tt=.2126,Bt=(d.W+d.D)/9.6;return N?Math.max(4.15*Bt/(Tt*z),3.75/Tt):Math.max(3.75*Bt/(Tt*z),(3+(Bt-1)*3.6)/Tt)},E=()=>Math.max(1.55/(.2126*f.c.aspect),1.6/.2126),tt=z=>G()*(E()/G())**z,Z=()=>{let z=ut(),Tt=Math.min(1,L*1.25);return[z[0]*Tt,rt(1.05,z[1]+Math.max(0,L-1)*.22,Tt),z[2]*Tt]},ut=()=>{if(O.lying){let z=O.at("bed",0,.8,-.12);return[z.x+Dt.x,z.y+Dt.y,z.z+Dt.z]}return _t()},_t=()=>[g.g.position.x+Dt.x,.72+Math.min(.45,Math.max(0,g.g.position.y))*.8+Dt.y,g.g.position.z+Dt.z],Nt=z=>{p.target.set(...z.t),f.c.position.set(z.t[0]+Math.sin(z.az)*Math.cos(z.el)*z.d,z.t[1]+Math.sin(z.el)*z.d,z.t[2]+Math.cos(z.az)*Math.cos(z.el)*z.d)},X=()=>({t:p.target.toArray(),az:p.getAzimuthalAngle(),el:Math.PI/2-p.getPolarAngle(),d:f.c.position.distanceTo(p.target)}),M=()=>{let z=y.morn=v.time==="morn";y.night={morn:0,day:0,eve:.4,night:1}[v.time],mt.on(z),f.mood(!0,z?-1:y.night,!0),f.k.shadow.autoUpdate=!1,_.night(z?-1:y.night),a.classList.remove("morn","eve","night"),v.time!=="day"&&a.classList.add(v.time),O.bake(),vt(!0,!0),Mt(),N&&ve()},b=()=>{s("[data-k]").forEach(z=>z.setAttribute("aria-pressed",v[z.dataset.k]===z.dataset.v)),t.zoomed?.(L>.5)},R=()=>!gn&&!N&&!bt,st=()=>{p.enableZoom=!R()},ct=(z,Tt,Bt)=>{L=Math.max(0,Math.min(1.5,z)),L<.04&&(L=0),v.cam=L>.5?"near":"all",T=null,U=!0;let jt=X();Nt({t:Z(),az:jt.az,el:Math.max(.08,Math.min(1.05,Bt-.2*(Math.min(1,L)-Math.min(1,Tt)))),d:tt(L)}),p.update(),b(),Mt()},it=null,wt=z=>Math.hypot(z.touches[0].clientX-z.touches[1].clientX,z.touches[0].clientY-z.touches[1].clientY)||1;r.addEventListener("touchstart",z=>{if(z.touches.length!==2||!R()){it=null;return}z.preventDefault(),it={g:wt(z),z:L,el:X().el}},{passive:!1}),r.addEventListener("touchmove",z=>{!it||z.touches.length!==2||(z.preventDefault(),k=!0,ct(it.z+Math.log(wt(z)/it.g)/Math.log(G()/E())*1.15,it.z,it.el))},{passive:!1});for(let z of["touchend","touchcancel"])r.addEventListener(z,()=>{it&&(it=null,k=!1,Mt())});r.addEventListener("gesturestart",z=>z.preventDefault()),r.addEventListener("wheel",z=>{if(!R()||P&&!z.ctrlKey)return;z.preventDefault();let Tt=Math.max(-60,Math.min(60,z.deltaY*(z.deltaMode?16:1)));ct(L-Tt*(z.ctrlKey?.012:.0022),L,X().el)},{passive:!1});let yt=()=>{let z=r.clientWidth,Tt=r.clientHeight;return!z||!Tt?!1:((z!==w||Tt!==D)&&(w=z,D=Tt,f.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),f.r.setSize(z,Tt,!1),f.c.aspect=z/Tt,f.c.updateProjectionMatrix(),(!q||!U)&&(Nt(bt?Ln(0):V()),T=null),N&&ve(),Mt()),!0)},gt=0;function Ft(z){if(h||(requestAnimationFrame(Ft),document.hidden||f.r.getContext().isContextLost()||q&&t.quiet?.())||z-H<(T||z<$?14:31))return;let Tt=Math.min(.06,(z-H)/1e3);if(H=z,!yt())return;N&&(y.eye=f.c.position,J()&&(Dt.set(0,0,0),Dt.fromArray(ut()).negate().add(p.target)));let Bt=O.step(u&&O.phase==="do"?0:Tt);if(x.step({bed:O.lying,busy:Object.values(_.hand).some(jt=>jt.visible),night:y.night,t:gt}),u||(_.sway(gt+=Tt),mt.drift(gt)),F.drag&&ss&&(ss=!1,F.drag.k!=="rug"&&!Ye[F.drag.k]&&(z-S>110?(S=z,O.survey(),O.dodge()):ss=!0),vt(!0,(y.night&&F.drag.k==="lamp"||y.morn&&F.drag.k==="window")&&q%5===0)),(Bt.moved||++W>4)&&(vt(!0,!1),W=0),Bt.bake&&(y.night||y.morn)){let jt=Bt.bake==="with";g.body.castShadow=jt,vt(!0,!0),St=!0}if(bt&&bs(Tt,z),T){let jt=u?1:1-Math.exp(-Tt*5),Ae=X();T.follow&&(T.t=Z());let fn={t:Ae.t.map((dn,Un)=>rt(dn,T.t[Un],jt)),az:rt(Ae.az,T.az,jt),el:rt(Ae.el,T.el,jt),d:rt(Ae.d,T.d,jt)};Nt(fn),Math.abs(Ae.d-T.d)<.02&&Math.abs(Ae.az-T.az)<.004&&(T=null),$=z+300}else if(L>0&&!bt&&!J()){let jt=1-Math.exp(-Tt*5),Ae=Z(),fn=Ae.map((Un,Ii)=>(Un-p.target.getComponent(Ii))*jt),dn=new B(...fn);p.target.add(dn),f.c.position.add(dn)}N&&p.target.clamp(De,Be),p.update(),f.r.render(f.s,f.c),St&&(g.body.castShadow=!0,vt(!0,!1),St=!1),q++||(n("#msg").hidden=!0,i.dataset.ready="1")}let St=!1,Vt=new Dr,Zt=new Pt,It=new B,Ht=new Rn(new B(0,1,0),0),ie=new yn;function te(z,Tt){if(bt)return Ci();let Bt=r.getBoundingClientRect();Zt.set((z-Bt.left)/Bt.width*2-1,1-(Tt-Bt.top)/Bt.height*2),Vt.setFromCamera(Zt,f.c);let jt=g.g.position,Ae=Ii=>Vt.ray.intersectBox(Ii,It)?It.distanceTo(f.c.position):1e9;if(O.lying){let Ii=O.at("bed",0,.85,-.1);ie.min.copy(Ii).addScalar(-.42),ie.max.copy(Ii).addScalar(.42)}else ie.min.set(jt.x-.36,jt.y,jt.z-.36),ie.max.set(jt.x+.36,jt.y+1.3,jt.z+.36);let fn=Ae(ie),dn="meme",Un=F.pick(Zt.x,Zt.y,f.c);if(Un&&Un.k!=="rug"&&Un.d<fn&&(fn=Un.d,dn=Un.k),dn==="meme"&&fn<1e9)return t.poke?.(),O.poke();if(N&&dn!=="sofa"&&Ee.pose&&Ee.pose!=="look"&&Pi("look"),dn!=="meme"){let Ii=O.OWN[dn];if(F.has(O.NEED[Ii]??dn))return O.go(Ii);let Ho=F.P[dn];return O.go("rest",new B(Ho[0]+Math.sin(Ho[3])*.9,0,Ho[2]+Math.cos(Ho[3])*.9))}!Vt.ray.intersectPlane(Ht,It)||Math.abs(It.x)>d.W/2||Math.abs(It.z)>d.D/2||O.go("rest",It.clone().setY(0))}let le=null;r.addEventListener("pointerdown",z=>{le=le||gn?{no:1}:{x:z.clientX,y:z.clientY,t:z.timeStamp,id:z.pointerId}}),l("pointerup",z=>{let Tt=le;le=null,Tt&&!Tt.no&&z.pointerId===Tt.id&&Math.hypot(z.clientX-Tt.x,z.clientY-Tt.y)<9&&z.timeStamp-Tt.t<450&&te(z.clientX,z.clientY)}),l("pointercancel",()=>{le=null}),p.addEventListener("start",()=>{U=!0,Wt=performance.now()+9e3,T=null,k=!0,Mt()}),p.addEventListener("end",()=>{k=!1,K=performance.now()+700,Wt=performance.now()+9e3,Mt()}),s("[data-k]").forEach(z=>{z.onclick=()=>{let Tt=z.dataset.k;Tt==="time"?v.time=z.dataset.v:A(z.dataset.v),b(),Tt==="time"?M():(Dt.set(0,0,0),U=!1,T=V(O.phase==="do"?lt(O.act):void 0))}}),s("[data-act]").forEach(z=>{z.onclick=()=>O.go(z.dataset.act)});let et=n("#auto");et.onclick=()=>{y.auto=!y.auto,et.setAttribute("aria-pressed",y.auto)},et.setAttribute("aria-pressed",y.auto);let zt=z=>z.preventDefault();r.addEventListener("webglcontextlost",zt),r.addEventListener("webglcontextrestored",()=>{f.env(),f.k.shadow.map?.dispose(),f.k.shadow.map=null;for(let z of[dt,mt.light])z.shadow.map?.dispose(),z.shadow.map=null;O.bake(),vt(!0,!0),w=0,Mt()});let xt=0,bt=!1,Wt=0,Xt=0,re=0,Ce=0,Ge=!0,fe=n("#back"),En=26,Ln=z=>{re+=z;let Tt=Math.floor(re/En)%3,Bt=Math.sin(re*.11),jt=f.c.aspect,Ae=.2126,fn=(()=>{let Un=(d.W+d.D)/9.6;return Math.max(3.75*Un/(Ae*jt),(3+(Un-1)*3.6)/Ae)})(),dn=ut();if(Tt===0){let Un=O.phase==="do"?lt(O.act):Math.PI/4;return{t:dn,az:Math.max(.05,Math.min(1.5,Un+Bt*.16)),el:.22+Math.sin(re*.07)*.04,d:Math.max(1.7/(Ae*jt),1.75/Ae)}}return Tt===1?{t:[dn[0]*.55,1,dn[2]*.55],az:Math.PI/4+Bt*.42,el:.34,d:fn*.56}:{t:[0,1.05,0],az:Math.PI/4+Bt*.3,el:.47+Math.sin(re*.07)*.05,d:fn*1.04}},bs=(z,Tt)=>{if(k||Tt<Wt||u)return;let Bt=Ln(z),jt=X(),Ae=1-Math.exp(-z*1.1);Nt({t:jt.t.map((fn,dn)=>rt(fn,Bt.t[dn],Ae)),az:rt(jt.az,Bt.az,Ae),el:rt(jt.el,Bt.el,Ae),d:rt(jt.d,Bt.d,Ae)}),p.update()},Ci=()=>{fe.classList.add("on"),clearTimeout(Ce),Ce=setTimeout(()=>fe.classList.remove("on"),3500)},Dn=z=>{bt=z,st(),a.classList.toggle("gaze",z),T=null,U=!1,Wt=0,re=0,z?(Ge=y.auto,y.auto=!u,n("#hint").hidden=!1,xt=setTimeout(()=>{n("#hint").hidden=!0},4e3),Ci(),fe.focus({preventScroll:!0})):(y.auto=Ge,A("all"),b(),fe.classList.remove("on"),clearTimeout(Ce),T=V(),n("#look").focus({preventScroll:!0})),Mt()};n("#look").onclick=()=>Dn(!0),fe.onclick=()=>Dn(!1),l("keydown",z=>{bt&&(z.key==="Escape"?(z.preventDefault(),Dn(!1)):Ci())}),l("mousemove",z=>{bt&&Math.abs(z.movementX)+Math.abs(z.movementY)>3&&Ci()});let gn=!1,Ze=null,ss=!1,mi=0,C=null,ot=n(".st"),Q=n("#pop"),nt=n("#bag"),Et=n("#tip"),Ot=new Set,Jt=null,I="つかんで動かす。押すと、回す・しまう。",j=(z,Tt)=>{Et.textContent=z,clearTimeout(mi),Tt||(mi=setTimeout(()=>{Et.textContent=gn?I:Et.dataset.t},4200))},ft={sofa:"ソファ",tea:"お茶のテーブル",desk:"配信デスク",nook:"絵本コーナー",flowers:"お花の木箱",trophy:"トロフィー棚",stars:"星のモビール",shelf:"本棚",sun:"窓",sleep:"ベッド",fridge:"冷蔵庫",kitchen:"キッチン",tv:"テレビ",washer:"洗濯機"},at=()=>{n("#undo").disabled=!F.canUndo,n("#redo").disabled=!F.canRedo,n("#reset").disabled=!1,nt.replaceChildren();let z=F.out,Tt=document.createElement("span");Tt.textContent=z.length?"しまった家具":"しまった家具はありません",nt.append(Tt);for(let Bt of z){let jt=document.createElement("button");jt.textContent=xs[Bt]+"を出す",jt.dataset.fetch=Bt,jt.onclick=()=>{F.fetch(Bt)?(Y(),Lt(Bt),j(xs[Bt]+"を出しました")):j("置ける場所がありません。ほかの家具を動かしてみてください。")},nt.append(jt)}s("[data-act]").forEach(Bt=>{let jt=O.NEED[Bt.dataset.act];Bt.hidden=!!jt&&!F.has(jt)})},Y=()=>{O.survey(),O.dodge(),O.bake(),vt(!0,!0),Mt(),at(),F.has("desk")&&y.night&&_.night(y.night),b()},At=()=>{let z=O.lost();return z.length?e+"が行けない所："+z.map(Tt=>ft[Tt]).join("、"):""},Lt=z=>{Ze=z,y.watch=z?_.it[z].position:null,Q.hidden=!z,nt.hidden=!!z,z?(n("#name").textContent=xs[z],n("#turn").hidden=!!Ye[z],F.show(z,F.P[z],!0)):F.show(null),Mt()},kt=z=>{if(gn=z,st(),a.classList.toggle("edit",z),Jt=null,z)n("#msg").hidden=!0,y.hold=y.auto,y.auto=!1,O.go("rest"),A("all"),b(),U=!1,T=V(),j(I,!0),o.textContent=e+"：模様がえを見ています";else{let Tt=C;Lt(null),y.auto=y.hold,Et.textContent=Et.dataset.t,clearTimeout(mi),Y();let Bt=Tt&&F.has(Tt)&&O.OWN[Tt];Bt&&O.go(Bt)||(o.textContent=e+"："+O.A.rest.say());let jt=At();jt&&j(jt)}C=null,at(),Mt()},Gt=z=>{let Tt=r.getBoundingClientRect();return[(z.clientX-Tt.left)/Tt.width*2-1,1-(z.clientY-Tt.top)/Tt.height*2]};ot.addEventListener("pointerdown",z=>{if(!gn||z.target!==r)return;if(Ot.add(z.pointerId),Ot.size>1){F.drag||(Jt=null);return}if(z.button)return;let Tt=F.pick(...Gt(z),f.c);Jt=Tt?{h:Tt,x:z.clientX,y:z.clientY,id:z.pointerId}:{x:z.clientX,y:z.clientY,id:z.pointerId},Tt&&(p.enableRotate=!1)},!0),l("pointermove",z=>{if(!Jt||z.pointerId!==Jt.id)return;let Tt=Math.hypot(z.clientX-Jt.x,z.clientY-Jt.y);Jt.h&&!F.drag&&Tt>7&&(p.enabled=!1,T=null,F.grab(Jt.h),Ze=Jt.h.k,y.watch=_.it[Ze].position),F.drag?(F.move(...Gt(z),f.c),ss=!0,Mt(),r.style.cursor="grabbing"):Tt>7&&(Jt.far=!0)});let ne=(z,Tt)=>{if(Ot.delete(z.pointerId),!gn){Ot.size||(p.enabled=p.enableRotate=!0);return}if(F.drag&&Jt&&z.pointerId===Jt.id){let Bt=F.drop(Tt);C=Bt.moved?Bt.k:C,Y(),Lt(Bt.k);let jt=At();Tt?j("もとの場所にもどしました"):Bt.full?j("そこには置けないので、もとの場所にもどしました。"):jt?j(jt):Bt.slid?j("ほかの家具と重ならない所に置きました。"):j(I,!0),F.saved||j("この端末には保存できませんでした。"),Jt=null}else Jt&&z.pointerId===Jt.id&&(!Jt.far&&!Tt&&Lt(Jt.h?Jt.h.k===Ze?null:Jt.h.k:null),Jt=null);Ot.size||(p.enabled=p.enableRotate=!0,r.style.cursor="")};l("pointerup",z=>ne(z,!1)),l("pointercancel",z=>ne(z,!0)),n("#edit").onclick=()=>kt(!0),n("#done").onclick=()=>kt(!1);let se=()=>{if(!(!Ze||Ye[Ze]))if(F.spin(Ze)){C=Ze,Y();let z=At();j(z||I,!z)}else j("ここだと回せません。広い所へ動かしてください。")},Yt=()=>{if(!Ze)return;let z=Ze;F.stow(z),Lt(null),Y(),j(xs[z]+"をしまいました")};n("#turn").onclick=se,n("#stow").onclick=Yt,n("#shut").onclick=()=>Lt(null);let he=z=>{if(!z())return;let Tt=Ze;Lt(null),Y(),Tt&&F.has(Tt)&&Lt(Tt)};n("#undo").onclick=()=>he(F.undo),n("#redo").onclick=()=>he(F.redo),n("#reset").onclick=()=>{he(F.reset),j("はじめの配置にしました。「もどす」で戻せます。")},n("#life").onclick=()=>{he(F.life),j("家電を置いて、本棚などをしまいました。")},l("keydown",z=>{if(!gn)return;let Tt=z.key;if((z.ctrlKey||z.metaKey)&&Tt.toLowerCase()==="z")return z.preventDefault(),he(z.shiftKey?F.redo:F.undo);if(Tt==="Escape")return z.preventDefault(),Ze?Lt(null):kt(!1);if(!Ze||z.target.closest?.("button"))return;let jt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[Tt];jt?(z.preventDefault(),F.nudge(Ze,...jt)&&(C=Ze,Y())):Tt==="r"?se():Tt==="Delete"&&Yt()}),at();let De=new B(-4,0,-3.4),Be=new B(4,3,3.4),Ee={shape:"sq",pose:"",bg:"room",name:!1},xe=!0,Kt=!1,qn=()=>{let z=new Date;return[e+"のお部屋",[z.getFullYear(),z.getMonth()+1,z.getDate()].join(".")]},ve=()=>{let[z,Tt]=Su(Ee.bg,v.time);r.style.background=z?`linear-gradient(${z[0]} 50%,${z[1]})`:"repeating-conic-gradient(#fff 0 25%,#dcd6cf 0 50%) 0 0/20px 20px";let Bt=n("#cap"),jt=Math.min(r.clientWidth,r.clientHeight),Ae=r.parentNode;if(Bt.hidden=!Ee.name,Ee.name){let fn=qn();Bt.children[0].textContent=fn[0],Bt.children[1].textContent=fn[1],Bt.style.cssText=`left:${r.offsetLeft+jt*.045}px;bottom:${Ae.clientHeight-r.offsetTop-r.clientHeight+jt*.04}px;font-size:${jt*.045}px;color:${Tt[0]};text-shadow:0 0 .35em ${Tt[1]},0 0 .12em ${Tt[1]}`}},bn=()=>{s("[data-p]").forEach(z=>z.setAttribute("aria-pressed",Ee[z.dataset.p]===z.dataset.v)),n("#name1").setAttribute("aria-pressed",Ee.name)},Pi=z=>{Ee.pose=y.pose=z,y.auto=xe&&!z,z&&z!=="look"&&O.act!=="rest"&&!(O.act==="sofa"&&O.phase==="do")&&O.go("rest"),bn(),Mt()},un=z=>{gn||(N=z,Dt.set(0,0,0),a.classList.toggle("photo",z),p.enablePan=z,p.minDistance=z?2.6:3,U=!1,T=null,A("all"),st(),z?(xe=y.auto,Object.assign(Ee,{pose:"",bg:"room",name:!1}),r.style.setProperty("--ra",Zr[Ee.shape][0]/Zr[Ee.shape][1]),n("#pt").textContent=matchMedia("(pointer:coarse)").matches?"指1本で回す、2本で大きさと位置":"ドラッグで回す、ホイールで大きさ、右ボタンで位置",bn()):(y.pose="",y.auto=xe,y.eye=null,r.style.background="",n("#cap").hidden=!0),b(),w=0,Mt(),n(z?"#shot":"#photo").focus({preventScroll:!0}))};s("[data-p]").forEach(z=>{z.onclick=()=>{let Tt=z.dataset.p,Bt=z.dataset.v;if(Tt==="pose")return Pi(Bt);Ee[Tt]=Bt,Tt==="shape"?r.style.setProperty("--ra",Zr[Bt][0]/Zr[Bt][1]):ve(),bn(),Mt()}}),n("#name1").onclick=()=>{Ee.name=!Ee.name,bn(),ve()},n("#photo").onclick=()=>un(!0),n("#px").onclick=()=>un(!1),n("#shot").onclick=async()=>{if(!(Kt||!q||f.r.getContext().isContextLost())){Kt=!0;try{let[z,Tt]=Zr[Ee.shape];O.wink();let Bt=wp(f,z,Tt,...Su(Ee.bg,v.time),Ee.name?qn():null);f.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),f.r.setSize(w,D,!1),f.c.aspect=w/D,f.c.updateProjectionMatrix(),f.r.render(f.s,f.c),u||(n("#flash").animate([{opacity:.9},{opacity:0}],300),await new Promise(jt=>setTimeout(jt,260))),h||await t.photo?.(Bt)}catch(z){console.warn(z),n("#pt").textContent="うまく撮れませんでした。もう一度ためしてください。"}finally{Kt=!1}}},l("keydown",z=>{if(!(z.key!=="Escape"||z.defaultPrevented||t.quiet?.())){if(N)return z.preventDefault(),un(!1);!P&&!gn&&!bt&&t.close()}},!0),n("#home").onclick=()=>t.close(),o.textContent=e+"："+O.A.rest.say(),b(),M(),ht.length?j("新しい家具「"+ht.join("・")+"」がふえました。置く所が足りないので「しまった家具」に入れてあります。「家具を動かす」から出せます。",!0):F.news.length&&j("冷蔵庫・キッチン・テレビ・洗濯機が使えるようになりました。「家具を動かす」の「くらしの配置」で、まとめて置けます。",!0),requestAnimationFrame(Ft);let Ms=()=>{h||(h=!0,c.abort(),clearTimeout(mi),clearTimeout(Ce),clearTimeout(xt),p.dispose(),r.removeEventListener("webglcontextlost",zt),f.s.traverse(z=>{z.geometry?.dispose(),z.shadow?.dispose?.()}),f.s.environment?.dispose(),f.r.dispose(),f.r.forceContextLoss(),i.replaceChildren(),i.className="",delete i.dataset.ready)},Ue=z=>{P=z,gn&&kt(!1),bt&&Dn(!1),N&&un(!1),a.classList.toggle("r3s",z),A("all"),st(),b(),U=!1,w=0,Mt()};return Ue(P),n("#pick").hidden=!t.pick,n("#pick").onclick=()=>t.pick(),{ok:!0,mini:Ue,close:Ms,talk(z){O.talk(z),Mt()},dress(z){x.dress(z),Mt(),vt(!0,!0)},get wear(){return x.on},near(z=L<=.5){return A(z?"near":"all"),U=!1,Dt.set(0,0,0),T=V(O.phase==="do"?lt(O.act):void 0),b(),Mt(),z},get zoom(){return L},L:O,ar:F,cam:X,at(z){let Tt=O.bx[z].getCenter(new B).project(f.c),Bt=r.getBoundingClientRect();return[Bt.left+(Tt.x+1)/2*Bt.width,Bt.top+(1-Tt.y)/2*Bt.height]},me(){let z=new B(...ut());z.project(f.c);let Tt=r.getBoundingClientRect();return[Tt.left+(z.x+1)/2*Tt.width,Tt.top+(1-z.y)/2*Tt.height]},get edit(){return gn},get gaze(){return bt},get photo(){return N}}}return Pp(uv);})();
