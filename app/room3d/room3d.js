var Room3D=(()=>{var ul=Object.defineProperty;var Kd=Object.getOwnPropertyDescriptor;var jd=Object.getOwnPropertyNames;var Qd=Object.prototype.hasOwnProperty;var tp=(i,t)=>{for(var e in t)ul(i,e,{get:t[e],enumerable:!0})},ep=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of jd(t))!Qd.call(i,s)&&s!==e&&ul(i,s,{get:()=>t[s],enumerable:!(n=Kd(t,s))||n.enumerable});return i};var np=i=>ep(ul({},"__esModule",{value:!0}),i);var Dv={};tp(Dv,{open:()=>Lv,theme:()=>Fd});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ip=0,tu=1,sp=2;var Da=1,rp=2,Ei=3,ts=0,Je=1,Me=2,Qi=0,ir=1,Ri=2,eu=3,nu=4,op=5,ys=100,ap=101,lp=102,cp=103,hp=104,up=200,fp=201,dp=202,pp=203,Zl=204,$l=205,mp=206,gp=207,_p=208,yp=209,vp=210,xp=211,Mp=212,bp=213,Sp=214,Jl=0,Kl=1,jl=2,ar=3,Ql=4,tc=5,ec=6,nc=7,Mf=0,wp=1,Ep=2,ni=0,Ap=1,Tp=2,Rp=3,Cp=4,Pp=5,Ip=6,yh=7,iu="attached",Lp="detached",bf=300,lr=301,cr=302,ic=303,sc=304,Ua=306,Ci=1e3,xs=1001,rc=1002,Hn=1003,Dp=1004;var Eo=1005;var ui=1006,fl=1007;var Ms=1008;var Pi=1009,Sf=1010,wf=1011,Kr=1012,vh=1013,bs=1014,fi=1015,fo=1016,xh=1017,Mh=1018,hr=1020,Ef=35902,Af=1021,Tf=1022,qn=1023,Rf=1024,Cf=1025,sr=1026,ur=1027,Pf=1028,bh=1029,If=1030,Sh=1031;var wh=1033,na=33776,ia=33777,sa=33778,ra=33779,oc=35840,ac=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37808,pc=37809,mc=37810,gc=37811,_c=37812,yc=37813,vc=37814,xc=37815,Mc=37816,bc=37817,Sc=37818,wc=37819,Ec=37820,Ac=37821,oa=36492,Tc=36494,Rc=36495,Lf=36283,Cc=36284,Pc=36285,Ic=36286;var aa=2300,Lc=2301,dl=2302,su=2400,ru=2401,ou=2402;var Up=3200,Np=3201;var Df=0,Op=1,Ki="",qe="srgb",br="srgb-linear",Na="linear",Ue="srgb";var Fs=7680;var au=519,Fp=512,Bp=513,zp=514,Uf=515,kp=516,Vp=517,Hp=518,Gp=519,Dc=35044;var lu="300 es",Ai=2e3,la=2001,Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cu=1234567,Xr=Math.PI/180,fr=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function Eh(i,t){return(i%t+t)%t}function Wp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xp(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function qp(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function Yp(i,t=1){return t-Math.abs(Eh(i,t*2)-t)}function Zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kp(i,t){return i+Math.random()*(t-i)}function jp(i){return i*(.5-Math.random())}function Qp(i){i!==void 0&&(cu=i);let t=cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function t0(i){return i*Xr}function e0(i){return i*fr}function n0(i){return(i&i-1)===0&&i!==0}function i0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function s0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function r0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*f,l*p,a*h);break;case"YZY":i.set(l*p,a*c,l*f,a*h);break;case"ZXZ":i.set(l*f,l*p,a*c,a*h);break;case"XZX":i.set(a*c,l*g,l*d,a*h);break;case"YXY":i.set(l*d,a*c,l*g,a*h);break;case"ZYZ":i.set(l*g,l*d,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nf={DEG2RAD:Xr,RAD2DEG:fr,generateUUID:ii,clamp:nn,euclideanModulo:Eh,mapLinear:Wp,inverseLerp:Xp,lerp:qr,damp:qp,pingpong:Yp,smoothstep:Zp,smootherstep:$p,randInt:Jp,randFloat:Kp,randFloatSpread:jp,seededRandom:Qp,degToRad:t0,radToDeg:e0,isPowerOfTwo:n0,ceilPowerOfTwo:i0,floorPowerOfTwo:s0,setQuaternionFromProperEuler:r0,normalize:Pe,denormalize:ei},Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],f=n[7],p=n[2],d=n[5],g=n[8],y=s[0],m=s[3],u=s[6],v=s[1],x=s[4],_=s[7],I=s[2],E=s[5],C=s[8];return r[0]=o*y+a*v+l*I,r[3]=o*m+a*x+l*E,r[6]=o*u+a*_+l*C,r[1]=h*y+c*v+f*I,r[4]=h*m+c*x+f*E,r[7]=h*u+c*_+f*C,r[2]=p*y+d*v+g*I,r[5]=p*m+d*x+g*E,r[8]=p*u+d*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=c*o-a*h,p=a*l-c*r,d=h*r-o*l,g=e*f+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*h-c*n)*y,t[2]=(a*n-s*o)*y,t[3]=p*y,t[4]=(c*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-h*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pl.makeScale(t,e)),this}rotate(t){return this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pl=new ue;function Of(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o0(){let i=jr("canvas");return i.style.display="block",i}var hu={};function Gr(i){i in hu||(hu[i]=!0,console.warn(i))}function a0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function l0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function c0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var be={enabled:!0,workingColorSpace:br,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?Na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var uu=[.64,.33,.3,.6,.15,.06],fu=[.2126,.7152,.0722],du=[.3127,.329],pu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be.define({[br]:{primaries:uu,whitePoint:du,transfer:Na,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:fu,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:uu,whitePoint:du,transfer:Ue,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:fu,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});var Bs,Uc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bs===void 0&&(Bs=jr("canvas")),Bs.width=t.width,Bs.height=t.height;let n=Bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},h0=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ml(s[o].image)):r.push(ml(s[o]))}else r=ml(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u0=0,gn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xs,s=xs,r=ui,o=Ms,a=qn,l=Pi,h=i.DEFAULT_ANISOTROPY,c=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ii(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=bf;gn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],p=l[1],d=l[5],g=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(c-p)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,_=(d+1)/2,I=(u+1)/2,E=(c+p)/4,C=(f+y)/4,D=(g+m)/4;return x>_&&x>I?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=C/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=D/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=C/r,s=D/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(p-c)*(p-c));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-y)/v,this.z=(p-c)/v,this.w=Math.acos((h+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends Ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(f!==y||l!==p||h!==d||c!==g){let m=1-a,u=l*p+h*d+c*g+f*y,v=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let I=Math.sqrt(x),E=Math.atan2(I,u*v);m=Math.sin(m*E)/I,a=Math.sin(a*E)/I}let _=a*v;if(l=l*m+p*_,h=h*m+d*_,c=c*m+g*_,f=f*m+y*_,m===1-a){let I=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=I,h*=I,c*=I,f*=I}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],f=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+c*f+l*d-h*p,t[e+1]=l*g+c*p+h*f-a*d,t[e+2]=h*g+c*d+a*p-l*f,t[e+3]=c*g-a*f-l*p-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),f=a(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*c*f+h*d*g,this._y=h*d*f-p*c*g,this._z=h*c*g+p*d*f,this._w=h*c*f-p*d*g;break;case"YXZ":this._x=p*c*f+h*d*g,this._y=h*d*f-p*c*g,this._z=h*c*g-p*d*f,this._w=h*c*f+p*d*g;break;case"ZXY":this._x=p*c*f-h*d*g,this._y=h*d*f+p*c*g,this._z=h*c*g+p*d*f,this._w=h*c*f-p*d*g;break;case"ZYX":this._x=p*c*f-h*d*g,this._y=h*d*f+p*c*g,this._z=h*c*g-p*d*f,this._w=h*c*f+p*d*g;break;case"YZX":this._x=p*c*f+h*d*g,this._y=h*d*f+p*c*g,this._z=h*c*g-p*d*f,this._w=h*c*f-p*d*g;break;case"XZY":this._x=p*c*f-h*d*g,this._y=h*d*f-p*c*g,this._z=h*c*g+p*d*f,this._w=h*c*f+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],f=e[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),f=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*h+o*f-a*c,this.y=n+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new k,gu=new Ke,_n=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),To.subVectors(this.max,Nr),zs.subVectors(t.a,Nr),ks.subVectors(t.b,Nr),Vs.subVectors(t.c,Nr),Xi.subVectors(ks,zs),qi.subVectors(Vs,ks),us.subVectors(zs,Vs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-us.z,us.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,us.z,0,-us.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-us.y,us.x,0];return!_l(e,zs,ks,Vs,To)||(e=[1,0,0,0,1,0,0,0,1],!_l(e,zs,ks,Vs,To))?!1:(Ro.crossVectors(Xi,qi),e=[Ro.x,Ro.y,Ro.z],_l(e,zs,ks,Vs,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},xi=[new k,new k,new k,new k,new k,new k,new k,new k],jn=new k,Ao=new _n,zs=new k,ks=new k,Vs=new k,Xi=new k,qi=new k,us=new k,Nr=new k,To=new k,Ro=new k,fs=new k;function _l(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),h=e.dot(fs),c=n.dot(fs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var f0=new _n,Or=new k,yl=new k,es=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):f0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(yl)),this.expandByPoint(Or.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new k,vl=new k,Co=new k,Yi=new k,xl=new k,Po=new k,Ml=new k,di=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vl.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Yi.dot(this.direction),l=-Yi.dot(Co),h=Yi.lengthSq(),c=Math.abs(1-o*o),f,p,d,g;if(c>0)if(f=o*l-a,p=o*a-l,g=r*c,f>=0)if(p>=-g)if(p<=g){let y=1/c;f*=y,p*=y,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+h}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+h;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+h;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+h):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+h):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+h);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vl).addScaledVector(Co,p),d}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,o=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,o=(t.min.y-p.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){xl.subVectors(e,t),Po.subVectors(n,t),Ml.crossVectors(xl,Po);let o=this.direction.dot(Ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);let l=a*this.direction.dot(Po.crossVectors(Yi,Po));if(l<0)return null;let h=a*this.direction.dot(xl.cross(Yi));if(h<0||l+h>o)return null;let c=-a*Yi.dot(Ml);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,l,h,c,f,p,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,f,p,d,g,y,m)}set(t,e,n,s,r,o,a,l,h,c,f,p,d,g,y,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=h,u[6]=c,u[10]=f,u[14]=p,u[3]=d,u[7]=g,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*c,d=o*f,g=a*c,y=a*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+g*h,e[5]=p-y*h,e[9]=-a*l,e[2]=y-p*h,e[6]=g+d*h,e[10]=o*l}else if(t.order==="YXZ"){let p=l*c,d=l*f,g=h*c,y=h*f;e[0]=p+y*a,e[4]=g*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=d*a-g,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*c,d=l*f,g=h*c,y=h*f;e[0]=p-y*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*c,e[9]=y-p*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*c,d=o*f,g=a*c,y=a*f;e[0]=l*c,e[4]=g*h-d,e[8]=p*h+y,e[1]=l*f,e[5]=y*h+p,e[9]=d*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*h,g=a*l,y=a*h;e[0]=l*c,e[4]=y-p*f,e[8]=g*f+d,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*f+g,e[10]=p-y*f}else if(t.order==="XZY"){let p=o*l,d=o*h,g=a*l,y=a*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=p*f+y,e[5]=o*c,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*c,e[10]=y*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d0,t,p0)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Zi.crossVectors(n,kn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Zi.crossVectors(n,kn)),Zi.normalize(),Io.crossVectors(kn,Zi),s[0]=Zi.x,s[4]=Io.x,s[8]=kn.x,s[1]=Zi.y,s[5]=Io.y,s[9]=kn.y,s[2]=Zi.z,s[6]=Io.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],f=n[5],p=n[9],d=n[13],g=n[2],y=n[6],m=n[10],u=n[14],v=n[3],x=n[7],_=n[11],I=n[15],E=s[0],C=s[4],D=s[8],M=s[12],S=s[1],L=s[5],Y=s[9],W=s[13],V=s[2],w=s[6],B=s[10],G=s[14],N=s[3],U=s[7],ut=s[11],mt=s[15];return r[0]=o*E+a*S+l*V+h*N,r[4]=o*C+a*L+l*w+h*U,r[8]=o*D+a*Y+l*B+h*ut,r[12]=o*M+a*W+l*G+h*mt,r[1]=c*E+f*S+p*V+d*N,r[5]=c*C+f*L+p*w+d*U,r[9]=c*D+f*Y+p*B+d*ut,r[13]=c*M+f*W+p*G+d*mt,r[2]=g*E+y*S+m*V+u*N,r[6]=g*C+y*L+m*w+u*U,r[10]=g*D+y*Y+m*B+u*ut,r[14]=g*M+y*W+m*G+u*mt,r[3]=v*E+x*S+_*V+I*N,r[7]=v*C+x*L+_*w+I*U,r[11]=v*D+x*Y+_*B+I*ut,r[15]=v*M+x*W+_*G+I*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],f=t[6],p=t[10],d=t[14],g=t[3],y=t[7],m=t[11],u=t[15];return g*(+r*l*f-s*h*f-r*a*p+n*h*p+s*a*d-n*l*d)+y*(+e*l*d-e*h*p+r*o*p-s*o*d+s*h*c-r*l*c)+m*(+e*h*f-e*a*d-r*o*f+n*o*d+r*a*c-n*h*c)+u*(-s*a*c-e*l*f+e*a*p+s*o*f-n*o*p+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=t[9],p=t[10],d=t[11],g=t[12],y=t[13],m=t[14],u=t[15],v=f*m*h-y*p*h+y*l*d-a*m*d-f*l*u+a*p*u,x=g*p*h-c*m*h-g*l*d+o*m*d+c*l*u-o*p*u,_=c*y*h-g*f*h+g*a*d-o*y*d-c*a*u+o*f*u,I=g*f*l-c*y*l-g*a*p+o*y*p+c*a*m-o*f*m,E=e*v+n*x+s*_+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=v*C,t[1]=(y*p*r-f*m*r-y*s*d+n*m*d+f*s*u-n*p*u)*C,t[2]=(a*m*r-y*l*r+y*s*h-n*m*h-a*s*u+n*l*u)*C,t[3]=(f*l*r-a*p*r-f*s*h+n*p*h+a*s*d-n*l*d)*C,t[4]=x*C,t[5]=(c*m*r-g*p*r+g*s*d-e*m*d-c*s*u+e*p*u)*C,t[6]=(g*l*r-o*m*r-g*s*h+e*m*h+o*s*u-e*l*u)*C,t[7]=(o*p*r-c*l*r+c*s*h-e*p*h-o*s*d+e*l*d)*C,t[8]=_*C,t[9]=(g*f*r-c*y*r-g*n*d+e*y*d+c*n*u-e*f*u)*C,t[10]=(o*y*r-g*a*r+g*n*h-e*y*h-o*n*u+e*a*u)*C,t[11]=(c*a*r-o*f*r-c*n*h+e*f*h+o*n*d-e*a*d)*C,t[12]=I*C,t[13]=(c*y*s-g*f*s+g*n*p-e*y*p-c*n*m+e*f*m)*C,t[14]=(g*a*s-o*y*s-g*n*l+e*y*l+o*n*m-e*a*m)*C,t[15]=(o*f*s-c*a*s+c*n*l-e*f*l-o*n*p+e*a*p)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,f=a+a,p=r*h,d=r*c,g=r*f,y=o*c,m=o*f,u=a*f,v=l*h,x=l*c,_=l*f,I=n.x,E=n.y,C=n.z;return s[0]=(1-(y+u))*I,s[1]=(d+_)*I,s[2]=(g-x)*I,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(p+u))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+x)*C,s[9]=(m-v)*C,s[10]=(1-(p+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let h=1/r,c=1/o,f=1/a;return Qn.elements[0]*=h,Qn.elements[1]*=h,Qn.elements[2]*=h,Qn.elements[4]*=c,Qn.elements[5]*=c,Qn.elements[6]*=c,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,g;if(a===Ai)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===la)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){let l=this.elements,h=1/(e-t),c=1/(n-s),f=1/(o-r),p=(e+t)*h,d=(n+s)*c,g,y;if(a===Ai)g=(o+r)*f,y=-2*f;else if(a===la)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new k,Qn=new de,d0=new k(0,0,0),p0=new k(1,1,1),Zi=new k,Io=new k,kn=new k,_u=new de,yu=new Ke,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m0=0,vu=new k,Gs=new Ke,bi=new de,Lo=new k,Fr=new k,g0=new k,_0=new Ke,xu=new k(1,0,0),Mu=new k(0,1,0),bu=new k(0,0,1),Su={type:"added"},y0={type:"removed"},Ws={type:"childadded",child:null},bl={type:"childremoved",child:null},sn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Yn,n=new Ke,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ue}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(bu,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Fr,Lo,this.up):bi.lookAt(Lo,Fr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(bi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Su),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(y0),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Su),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,g0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new k(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new k,Si=new k,Sl=new k,wi=new k,Xs=new k,qs=new k,wu=new k,wl=new k,El=new k,Al=new k,Tl=new Te,Rl=new Te,Cl=new Te,ji=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Si.subVectors(n,e),Sl.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Si),l=ti.dot(Sl),h=Si.dot(Si),c=Si.dot(Sl),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(h*l-a*c)*p,g=(o*c-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Tl.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Tl.fromBufferAttribute(t,e),Rl.fromBufferAttribute(t,n),Cl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Tl,r.x),o.addScaledVector(Rl,r.y),o.addScaledVector(Cl,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Si.subVectors(t,e),ti.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ti.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),wl.subVectors(t,n);let l=Xs.dot(wl),h=qs.dot(wl);if(l<=0&&h<=0)return e.copy(n);El.subVectors(t,s);let c=Xs.dot(El),f=qs.dot(El);if(c>=0&&f<=c)return e.copy(s);let p=l*f-c*h;if(p<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(Xs,o);Al.subVectors(t,r);let d=Xs.dot(Al),g=qs.dot(Al);if(g>=0&&d<=g)return e.copy(r);let y=d*h-l*g;if(y<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(qs,a);let m=c*g-d*f;if(m<=0&&f-c>=0&&d-g>=0)return wu.subVectors(r,s),a=(f-c)/(f-c+(d-g)),e.copy(s).addScaledVector(wu,a);let u=1/(m+y+p);return o=y*u,a=p*u,e.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Eh(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pl(o,r,t+1/3),this.g=Pl(o,r,t),this.b=Pl(o,r,t-1/3)}return be.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return be.fromWorkingColorSpace(bn.copy(this),t),Math.round(nn(bn.r*255,0,255))*65536+Math.round(nn(bn.g*255,0,255))*256+Math.round(nn(bn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=qe){be.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Do);let n=qr($i.h,Do.h,e),s=qr($i.s,Do.s,e),r=qr($i.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new oe;oe.NAMES=Ff;var v0=0,pi=class extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=ii(),this.name="",this.blending=ir,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=$l,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==$l&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ne=class extends pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new k,Uo=new Tt,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}};var dr=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},x0=0,Xn=new de,Il=new sn,Ys=new k,Vn=new _n,Br=new _n,pn=new k,Se=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?ua:dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Vn.min,Br.min),Vn.expandByPoint(pn),pn.addVectors(Vn.max,Br.max),Vn.expandByPoint(pn)):(Vn.expandByPoint(Br.min),Vn.expandByPoint(Br.max))}Vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)pn.fromBufferAttribute(a,h),l&&(Ys.fromBufferAttribute(t,h),pn.add(Ys)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new k,l[D]=new k;let h=new k,c=new k,f=new k,p=new Tt,d=new Tt,g=new Tt,y=new k,m=new k;function u(D,M,S){h.fromBufferAttribute(n,D),c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,S),p.fromBufferAttribute(r,D),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),c.sub(h),f.sub(h),d.sub(p),g.sub(p);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(y.copy(c).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(L),m.copy(f).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(L),a[D].add(y),a[M].add(y),a[S].add(y),l[D].add(m),l[M].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,M=v.length;D<M;++D){let S=v[D],L=S.start,Y=S.count;for(let W=L,V=L+Y;W<V;W+=3)u(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let x=new k,_=new k,I=new k,E=new k;function C(D){I.fromBufferAttribute(s,D),E.copy(I);let M=a[D];x.copy(M),x.sub(I.multiplyScalar(I.dot(M))).normalize(),_.crossVectors(E,M);let L=_.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,L)}for(let D=0,M=v.length;D<M;++D){let S=v[D],L=S.start,Y=S.count;for(let W=L,V=L+Y;W<V;W+=3)C(t.getX(W+0)),C(t.getX(W+1)),C(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,h=new k,c=new k,f=new k;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,m),a.add(c),l.add(c),h.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,f=a.normalized,p=new h.constructor(l.length*c),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*c;for(let u=0;u<c;u++)p[g++]=h[d++]}return new Re(p,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let p=h[c],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,p=h.length;f<p;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let p=0,d=f.length;p<d;p++)c.push(f[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new de,ds=new di,No=new es,Au=new k,Oo=new k,Fo=new k,Bo=new k,Ll=new k,zo=new k,Tu=new k,ko=new k,Ut=class extends sn{constructor(t=new Se,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],f=r[l];c!==0&&(Ll.fromBufferAttribute(f,t),o?zo.addScaledVector(Ll,c):zo.addScaledVector(Ll.sub(e),c))}e.add(zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(No.containsPoint(ds.origin)===!1&&(ds.intersectSphere(No,Au)===null||ds.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,I=x;_<I;_+=3){let E=a.getX(_),C=a.getX(_+1),D=a.getX(_+2);s=Vo(this,u,t,n,h,c,f,E,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,u=y;m<u;m+=3){let v=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Vo(this,o,t,n,h,c,f,v,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,I=x;_<I;_+=3){let E=_,C=_+1,D=_+2;s=Vo(this,u,t,n,h,c,f,E,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,u=y;m<u;m+=3){let v=m,x=m+1,_=m+2;s=Vo(this,o,t,n,h,c,f,v,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function M0(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ko);return h<e.near||h>e.far?null:{distance:h,point:ko.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Oo),i.getVertexPosition(l,Fo),i.getVertexPosition(h,Bo);let c=M0(i,t,e,n,Oo,Fo,Bo,Tu);if(c){let f=new k;ji.getBarycoord(Tu,Oo,Fo,Bo,f),s&&(c.uv=ji.getInterpolatedAttribute(s,a,l,h,f,new Tt)),r&&(c.uv1=ji.getInterpolatedAttribute(r,a,l,h,f,new Tt)),o&&(c.normal=ji.getInterpolatedAttribute(o,a,l,h,f,new k),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new k,materialIndex:0};ji.getNormal(Oo,Fo,Bo,p.normal),c.face=p,c.barycoord=f}return c}var Di=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],p=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(f,2));function g(y,m,u,v,x,_,I,E,C,D,M){let S=_/C,L=I/D,Y=_/2,W=I/2,V=E/2,w=C+1,B=D+1,G=0,N=0,U=new k;for(let ut=0;ut<B;ut++){let mt=ut*L-W;for(let pt=0;pt<w;pt++){let Mt=pt*S-Y;U[y]=Mt*v,U[m]=mt*x,U[u]=V,h.push(U.x,U.y,U.z),U[y]=0,U[m]=0,U[u]=E>0?1:-1,c.push(U.x,U.y,U.z),f.push(pt/C),f.push(1-ut/D),G+=1}}for(let ut=0;ut<D;ut++)for(let mt=0;mt<C;mt++){let pt=p+mt+w*ut,Mt=p+mt+w*(ut+1),rt=p+(mt+1)+w*(ut+1),yt=p+(mt+1)+w*ut;l.push(pt,Mt,yt),l.push(Mt,rt,yt),N+=6}a.addGroup(d,N,M),d+=N,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let s in n)t[s]=n[s]}return t}function b0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var S0={clone:pr,merge:Rn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=b0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fa=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new k,Ru=new Tt,Cu=new Tt,rn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Ru,Cu),e.subVectors(Cu,Ru)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,$s=1,Fc=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Zs,$s,t,e);s.layers=this.layers,this.add(s);let r=new rn(Zs,$s,t,e);r.layers=this.layers,this.add(r);let o=new rn(Zs,$s,t,e);o.layers=this.layers,this.add(o);let a=new rn(Zs,$s,t,e);a.layers=this.layers,this.add(a);let l=new rn(Zs,$s,t,e);l.layers=this.layers,this.add(l);let h=new rn(Zs,$s,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(f,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},da=class extends gn{constructor(t,e,n,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:lr,super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Qi});r.uniforms.tEquirect.value=e;let o=new Ut(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=ui),new Fc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Dl=new k,A0=new k,T0=new ue,Cn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dl.subVectors(n,e).cross(A0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||T0.getNormalMatrix(t),s=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new es,Ho=new k,to=class{constructor(t=new Cn,e=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],f=s[6],p=s[7],d=s[8],g=s[9],y=s[10],m=s[11],u=s[12],v=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,p-h,m-d,_-u).normalize(),n[1].setComponents(l+r,p+h,m+d,_+u).normalize(),n[2].setComponents(l+o,p+c,m+g,_+v).normalize(),n[3].setComponents(l-o,p-c,m-g,_-v).normalize(),n[4].setComponents(l-a,p-f,m-y,_-x).normalize(),e===Ai)n[5].setComponents(l+a,p+f,m+y,_+x).normalize();else if(e===la)n[5].setComponents(a,f,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function R0(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,c),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,h){let c=l.array,f=l.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,c);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){let g=f[p],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,f[p]=y)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var je=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,f=t/a,p=e/l,d=[],g=[],y=[],m=[];for(let u=0;u<c;u++){let v=u*p-o;for(let x=0;x<h;x++){let _=x*f-r;g.push(_,-v,0),y.push(0,0,1),m.push(x/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){let x=v+h*u,_=v+h*(u+1),I=v+1+h*(u+1),E=v+1+h*u;d.push(x,_,E),d.push(_,I,E)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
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
#endif`,Tm=`struct PhysicalMaterial {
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
}`,Rm=`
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Km=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,t1=`#define TOON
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
}`,e1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:C0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:U0,aomap_fragment:N0,aomap_pars_fragment:O0,batching_pars_vertex:F0,batching_vertex:B0,begin_vertex:z0,beginnormal_vertex:k0,bsdfs:V0,iridescence_fragment:H0,bumpmap_pars_fragment:G0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:Z0,color_pars_fragment:$0,color_pars_vertex:J0,color_vertex:K0,common:j0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:tm,displacementmap_pars_vertex:em,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:sm,colorspace_fragment:rm,colorspace_pars_fragment:om,envmap_fragment:am,envmap_common_pars_fragment:lm,envmap_pars_fragment:cm,envmap_pars_vertex:hm,envmap_physical_pars_fragment:Mm,envmap_vertex:um,fog_vertex:fm,fog_pars_vertex:dm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:_m,lights_lambert_fragment:ym,lights_lambert_pars_fragment:vm,lights_pars_begin:xm,lights_toon_fragment:bm,lights_toon_pars_fragment:Sm,lights_phong_fragment:wm,lights_phong_pars_fragment:Em,lights_physical_fragment:Am,lights_physical_pars_fragment:Tm,lights_fragment_begin:Rm,lights_fragment_maps:Cm,lights_fragment_end:Pm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Lm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Um,map_fragment:Nm,map_pars_fragment:Om,map_particle_fragment:Fm,map_particle_pars_fragment:Bm,metalnessmap_fragment:zm,metalnessmap_pars_fragment:km,morphinstance_vertex:Vm,morphcolor_vertex:Hm,morphnormal_vertex:Gm,morphtarget_pars_vertex:Wm,morphtarget_vertex:Xm,normal_fragment_begin:qm,normal_fragment_maps:Ym,normal_pars_fragment:Zm,normal_pars_vertex:$m,normal_vertex:Jm,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:tg,iridescence_pars_fragment:eg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:og,dithering_pars_fragment:ag,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:fg,shadowmask_pars_fragment:dg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:_g,specularmap_fragment:yg,specularmap_pars_fragment:vg,tonemapping_fragment:xg,tonemapping_pars_fragment:Mg,transmission_fragment:bg,transmission_pars_fragment:Sg,uv_pars_fragment:wg,uv_pars_vertex:Eg,uv_vertex:Ag,worldpos_vertex:Tg,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Pg,backgroundCube_frag:Ig,cube_vert:Lg,cube_frag:Dg,depth_vert:Ug,depth_frag:Ng,distanceRGBA_vert:Og,distanceRGBA_frag:Fg,equirect_vert:Bg,equirect_frag:zg,linedashed_vert:kg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Gg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:$g,meshphong_vert:Jg,meshphong_frag:Kg,meshphysical_vert:jg,meshphysical_frag:Qg,meshtoon_vert:t1,meshtoon_frag:e1,points_vert:n1,points_frag:i1,shadow_vert:s1,shadow_frag:r1,sprite_vert:o1,sprite_frag:a1},Gt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},hi={basic:{uniforms:Rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new oe(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Rn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Rn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Rn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new oe(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Rn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Rn([Gt.points,Gt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Rn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Rn([Gt.common,Gt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Rn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Rn([Gt.sprite,Gt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Rn([Gt.common,Gt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Rn([Gt.lights,Gt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};hi.physical={uniforms:Rn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Go={r:0,b:0,g:0},ms=new Yn,l1=new de;function c1(i,t,e,n,s,r,o){let a=new oe(0),l=r===!0?0:1,h,c,f=null,p=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function y(v){let x=!1,_=g(v);_===null?u(a,l):_&&_.isColor&&(u(_,1),x=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===Ua)?(c===void 0&&(c=new Ut(new Di(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:pr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ms.copy(x.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(ms)),c.material.toneMapped=be.getTransfer(_.colorSpace)!==Ue,(f!==_||p!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,p=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Ut(new je(2,2),new mi({name:"BackgroundMaterial",uniforms:pr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=be.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||p!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,p=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function u(v,x){v.getRGB(Go,Bf(i)),n.buffers.color.setClear(Go.r,Go.g,Go.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,u(a,l)},render:y,addToRenderList:m}}function h1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(S,L,Y,W,V){let w=!1,B=f(W,Y,L);r!==B&&(r=B,h(r.object)),w=d(S,W,Y,V),w&&g(S,W,Y,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(w||o)&&(o=!1,_(S,L,Y,W),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function h(S){return i.bindVertexArray(S)}function c(S){return i.deleteVertexArray(S)}function f(S,L,Y){let W=Y.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let w=V[L.id];w===void 0&&(w={},V[L.id]=w);let B=w[W];return B===void 0&&(B=p(l()),w[W]=B),B}function p(S){let L=[],Y=[],W=[];for(let V=0;V<e;V++)L[V]=0,Y[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:Y,attributeDivisors:W,object:S,attributes:{},index:null}}function d(S,L,Y,W){let V=r.attributes,w=L.attributes,B=0,G=Y.getAttributes();for(let N in G)if(G[N].location>=0){let ut=V[N],mt=w[N];if(mt===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor)),ut===void 0||ut.attribute!==mt||mt&&ut.data!==mt.data)return!0;B++}return r.attributesNum!==B||r.index!==W}function g(S,L,Y,W){let V={},w=L.attributes,B=0,G=Y.getAttributes();for(let N in G)if(G[N].location>=0){let ut=w[N];ut===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor));let mt={};mt.attribute=ut,ut&&ut.data&&(mt.data=ut.data),V[N]=mt,B++}r.attributes=V,r.attributesNum=B,r.index=W}function y(){let S=r.newAttributes;for(let L=0,Y=S.length;L<Y;L++)S[L]=0}function m(S){u(S,0)}function u(S,L){let Y=r.newAttributes,W=r.enabledAttributes,V=r.attributeDivisors;Y[S]=1,W[S]===0&&(i.enableVertexAttribArray(S),W[S]=1),V[S]!==L&&(i.vertexAttribDivisor(S,L),V[S]=L)}function v(){let S=r.newAttributes,L=r.enabledAttributes;for(let Y=0,W=L.length;Y<W;Y++)L[Y]!==S[Y]&&(i.disableVertexAttribArray(Y),L[Y]=0)}function x(S,L,Y,W,V,w,B){B===!0?i.vertexAttribIPointer(S,L,Y,V,w):i.vertexAttribPointer(S,L,Y,W,V,w)}function _(S,L,Y,W){y();let V=W.attributes,w=Y.getAttributes(),B=L.defaultAttributeValues;for(let G in w){let N=w[G];if(N.location>=0){let U=V[G];if(U===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(U=S.instanceColor)),U!==void 0){let ut=U.normalized,mt=U.itemSize,pt=t.get(U);if(pt===void 0)continue;let Mt=pt.buffer,rt=pt.type,yt=pt.bytesPerElement,It=rt===i.INT||rt===i.UNSIGNED_INT||U.gpuType===vh;if(U.isInterleavedBufferAttribute){let ht=U.data,Pt=ht.stride,O=U.offset;if(ht.isInstancedInterleavedBuffer){for(let K=0;K<N.locationSize;K++)u(N.location+K,ht.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let K=0;K<N.locationSize;K++)m(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let K=0;K<N.locationSize;K++)x(N.location+K,mt/N.locationSize,rt,ut,Pt*yt,(O+mt/N.locationSize*K)*yt,It)}else{if(U.isInstancedBufferAttribute){for(let ht=0;ht<N.locationSize;ht++)u(N.location+ht,U.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ht=0;ht<N.locationSize;ht++)m(N.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let ht=0;ht<N.locationSize;ht++)x(N.location+ht,mt/N.locationSize,rt,ut,mt*yt,mt/N.locationSize*ht*yt,It)}}else if(B!==void 0){let ut=B[G];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(N.location,ut);break;case 3:i.vertexAttrib3fv(N.location,ut);break;case 4:i.vertexAttrib4fv(N.location,ut);break;default:i.vertexAttrib1fv(N.location,ut)}}}}v()}function I(){D();for(let S in n){let L=n[S];for(let Y in L){let W=L[Y];for(let V in W)c(W[V].object),delete W[V];delete L[Y]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let Y in L){let W=L[Y];for(let V in W)c(W[V].object),delete W[V];delete L[Y]}delete n[S.id]}function C(S){for(let L in n){let Y=n[L];if(Y[S.id]===void 0)continue;let W=Y[S.id];for(let V in W)c(W[V].object),delete W[V];delete Y[S.id]}}function D(){M(),o=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function u1(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),e.update(c,n,f))}function a(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let d=0;for(let g=0;g<f;g++)d+=c[g];e.update(d,n,1)}function l(h,c,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)o(h[g],c[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,f);let g=0;for(let y=0;y<f;y++)g+=c[y]*p[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function f1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==qn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Pi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==fi&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:I,maxSamples:E}}function d1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Cn,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=c(f,p,0)},this.setState=function(f,p,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let v=r?0:n,x=v*4,_=u.clippingState||null;l.value=_,_=c(g,p,x,d);for(let I=0;I!==x;++I)_[I]=e[I];u.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,p,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let u=d+y*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let x=0,_=d;x!==y;++x,_+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function p1(i){let t=new WeakMap;function e(o,a){return a===ic?o.mapping=lr:a===sc&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ic||a===sc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Bc(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pa=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},er=4,Pu=[.125,.215,.35,.446,.526,.582],vs=20,Ul=new pa,Iu=new oe,Nl=null,Ol=0,Fl=0,Bl=!1,_s=(1+Math.sqrt(5))/2,Js=1/_s,Lu=[new k(-_s,Js,0),new k(_s,Js,0),new k(-Js,0,_s),new k(Js,0,_s),new k(0,_s,-Js),new k(0,_s,Js),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nl,Ol,Fl),this._renderer.xr.enabled=Bl,t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:fo,format:qn,colorSpace:br,depthBuffer:!1},s=Du(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m1(r)),this._blurMaterial=g1(r,t,e)}return s}_compileMaterial(t){let e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,Ul)}_sceneToCubeUV(t,e,n,s){let a=new rn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,p=c.toneMapping;c.getClearColor(Iu),c.toneMapping=ni,c.autoClear=!1;let d=new Ne({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Ut(new Di,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(Iu),y=!0);for(let u=0;u<6;u++){let v=u%3;v===0?(a.up.set(0,l[u],0),a.lookAt(h[u],0,0)):v===1?(a.up.set(0,0,l[u]),a.lookAt(0,h[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,h[u]));let x=this._cubeSize;Wo(s,v*x,u>2?x:0,x,x),c.setRenderTarget(s),y&&c.render(g,a),c.render(t,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=p,c.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Wo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ul)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(s-r-1)%Lu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new Ut(this._lodPlanes[s],h),p=h.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),y=r/g,m=isFinite(r)?1+Math.floor(c*y):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let u=[],v=0;for(let C=0;C<vs;++C){let D=C/y,M=Math.exp(-D*D/2);u.push(M),C===0?v+=M:C<m&&(v+=2*M)}for(let C=0;C<u.length;C++)u[C]=u[C]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;let _=this._sizeLods[s],I=3*_*(s>x-er?s-x+er:0),E=4*(this._cubeSize-_);Wo(e,I,E,3*_,2*_),l.setRenderTarget(e),l.render(f,Ul)}};function m1(i){let t=[],e=[],n=[],s=i,r=i-er+1+Pu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-er?l=Pu[o-i+er-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,f=1+h,p=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,g=6,y=3,m=2,u=1,v=new Float32Array(y*g*d),x=new Float32Array(m*g*d),_=new Float32Array(u*g*d);for(let E=0;E<d;E++){let C=E%3*2/3-1,D=E>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];v.set(M,y*g*E),x.set(p,m*g*E);let S=[E,E,E,E,E,E];_.set(S,u*g*E)}let I=new Se;I.setAttribute("position",new Re(v,y)),I.setAttribute("uv",new Re(x,m)),I.setAttribute("faceIndex",new Re(_,u)),t.push(I),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Du(i,t,e){let n=new Li(i,t,e);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function g1(i,t,e){let n=new Float32Array(vs),s=new k(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Uu(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Nu(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function _1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===ic||l===sc,c=l===lr||l===cr;if(h||c){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new mr(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return h&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new mr(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function y1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v1(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let y=p.morphAttributes[g];for(let m=0,u=y.length;m<u;m++)t.remove(y[m])}p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let y=d[g];for(let m=0,u=y.length;m<u;m++)t.update(y[m],i.ARRAY_BUFFER)}}function h(f){let p=[],d=f.index,g=f.attributes.position,y=0;if(d!==null){let v=d.array;y=d.version;for(let x=0,_=v.length;x<_;x+=3){let I=v[x+0],E=v[x+1],C=v[x+2];p.push(I,E,E,C,C,I)}}else if(g!==void 0){let v=g.array;y=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let I=x+0,E=x+1,C=x+2;p.push(I,E,E,C,C,I)}}else return;let m=new(Of(p)?ua:dr)(p,1);m.version=y;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function c(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function x1(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function h(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),e.update(d,n,g))}function c(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=d[u];e.update(m,n,1)}function f(p,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)h(p[u]/o,d[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,y,0,g);let u=0;for(let v=0;v<g;v++)u+=d[v]*y[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function M1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,p=n.get(a);if(p===void 0||p.count!==f){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*I*4*f),C=new ha(E,_,I,f);C.type=fi,C.needsUpdate=!0;let D=x*4;for(let S=0;S<f;S++){let L=m[S],Y=u[S],W=v[S],V=_*I*4*S;for(let w=0;w<L.count;w++){let B=w*D;d===!0&&(s.fromBufferAttribute(L,w),E[V+B+0]=s.x,E[V+B+1]=s.y,E[V+B+2]=s.z,E[V+B+3]=0),g===!0&&(s.fromBufferAttribute(Y,w),E[V+B+4]=s.x,E[V+B+5]=s.y,E[V+B+6]=s.z,E[V+B+7]=0),y===!0&&(s.fromBufferAttribute(W,w),E[V+B+8]=s.x,E[V+B+9]=s.y,E[V+B+10]=s.z,E[V+B+11]=W.itemSize===4?s.w:1)}}p={count:f,texture:C,size:new Tt(_,I)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<h.length;y++)d+=h[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function S1(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,f=t.get(l,c);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var ma=class extends gn{constructor(t,e,n,s,r,o,a,l,h,c=sr){if(c!==sr&&c!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===sr&&(n=bs),n===void 0&&c===ur&&(n=hr),super(null,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Hn,this.minFilter=l!==void 0?l:Hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kf=new gn,Ou=new ma(1,1),Vf=new ha,Hf=new Oc,Gf=new da,Fu=[],Bu=[],zu=new Float32Array(16),ku=new Float32Array(9),Vu=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oa(i,t){let e=Bu[t];e===void 0&&(e=new Int32Array(t),Bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function R1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),an(e,n)}}function C1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;ku.set(n),i.uniformMatrix3fv(this.addr,!1,ku),an(e,n)}}function P1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),an(e,n)}}function I1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function N1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=Uf,r=Ou):r=kf,e.setTexture2D(t||r,s)}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hf,s)}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gf,s)}function H1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vf,s)}function G1(i){switch(i){case 5126:return w1;case 35664:return E1;case 35665:return A1;case 35666:return T1;case 35674:return R1;case 35675:return C1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return U1;case 5125:return N1;case 36294:return O1;case 36295:return F1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return H1}}function W1(i,t){i.uniform1fv(this.addr,t)}function X1(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function q1(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Y1(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Z1(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $1(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J1(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K1(i,t){i.uniform1iv(this.addr,t)}function j1(i,t){i.uniform2iv(this.addr,t)}function Q1(i,t){i.uniform3iv(this.addr,t)}function t_(i,t){i.uniform4iv(this.addr,t)}function e_(i,t){i.uniform1uiv(this.addr,t)}function n_(i,t){i.uniform2uiv(this.addr,t)}function i_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function r_(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||kf,r[o])}function o_(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hf,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gf,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vf,r[o])}function c_(i){switch(i){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return Z1;case 35675:return $1;case 35676:return J1;case 5124:case 35670:return K1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G1(e.type)}},kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},zl=/(\w+)(\])?(\[|\.)?/g;function Hu(i,t){i.seq.push(t),i.map[t.id]=t}function h_(i,t,e){let n=i.name,s=n.length;for(zl.lastIndex=0;;){let r=zl.exec(n),o=zl.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Hu(e,h===void 0?new zc(a,i,t):new kc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Vc(a),Hu(e,f)),e=f}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);h_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var u_=37297,f_=0;function d_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Wu=new ue;function p_(i){be._getMatrix(Wu,be.workingColorSpace,i);let t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Na:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+d_(i.getShaderSource(t),o)}else return s}function m_(i,t){let e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function g_(i,t){let e;switch(t){case Ap:e="Linear";break;case Tp:e="Reinhard";break;case Rp:e="Cineon";break;case Cp:e="ACESFilmic";break;case Ip:e="AgX";break;case yh:e="Neutral";break;case Pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xo=new k;function __(){be.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function v_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wr(i){return i!==""}function qu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(M_,S_)}var b_=new Map;function S_(i,t){let e=fe[t];if(e===void 0){let n=b_.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(w_,E_)}function E_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $u(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function A_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Da?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function T_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cr&&(t="ENVMAP_MODE_REFRACTION"),t}function C_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mf:t="ENVMAP_BLENDING_MULTIPLY";break;case wp:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function P_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function I_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=A_(e),h=T_(e),c=R_(e),f=C_(e),p=P_(e),d=y_(e),g=v_(r),y=s.createProgram(),m,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wr).join(`
`),u.length>0&&(u+=`
`)):(m=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),u=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?fe.tonemapping_pars_fragment:"",e.toneMapping!==ni?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),o=Hc(o),o=qu(o,e),o=Yu(o,e),a=Hc(a),a=qu(a,e),a=Yu(a,e),o=Zu(o),a=Zu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=v+m+o,_=v+u+a,I=Gu(s,s.VERTEX_SHADER,x),E=Gu(s,s.FRAGMENT_SHADER,_);s.attachShader(y,I),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(L){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(y).trim(),W=s.getShaderInfoLog(I).trim(),V=s.getShaderInfoLog(E).trim(),w=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(w=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,E);else{let G=Xu(s,I,"vertex"),N=Xu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+G+`
`+N)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||V==="")&&(B=!1);B&&(L.diagnostics={runnable:w,programLog:Y,vertexShader:{log:W,prefix:m},fragmentShader:{log:V,prefix:u}})}s.deleteShader(I),s.deleteShader(E),D=new or(s,y),M=x_(s,y)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,u_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=E,this}var L_=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wc(t),e.set(t,n)),n}},Wc=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function D_(i,t,e,n,s,r,o){let a=new Qr,l=new Gc,h=new Set,c=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return h.add(M),M===0?"uv":`uv${M}`}function m(M,S,L,Y,W){let V=Y.fog,w=W.geometry,B=M.isMeshStandardMaterial?Y.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),N=G&&G.mapping===Ua?G.image.height:null,U=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ut=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,mt=ut!==void 0?ut.length:0,pt=0;w.morphAttributes.position!==void 0&&(pt=1),w.morphAttributes.normal!==void 0&&(pt=2),w.morphAttributes.color!==void 0&&(pt=3);let Mt,rt,yt,It;if(U){let _e=hi[U];Mt=_e.vertexShader,rt=_e.fragmentShader}else Mt=M.vertexShader,rt=M.fragmentShader,l.update(M),yt=l.getVertexShaderID(M),It=l.getFragmentShaderID(M);let ht=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),O=W.isInstancedMesh===!0,K=W.isBatchedMesh===!0,J=!!M.map,H=!!M.matcap,X=!!G,T=!!M.aoMap,nt=!!M.lightMap,Z=!!M.bumpMap,ft=!!M.normalMap,gt=!!M.displacementMap,Lt=!!M.emissiveMap,q=!!M.metalnessMap,A=!!M.roughnessMap,b=M.anisotropy>0,F=M.clearcoat>0,at=M.dispersion>0,ot=M.iridescence>0,tt=M.sheen>0,St=M.transmission>0,vt=b&&!!M.anisotropyMap,Et=F&&!!M.clearcoatMap,Rt=F&&!!M.clearcoatNormalMap,bt=F&&!!M.clearcoatRoughnessMap,Ft=ot&&!!M.iridescenceMap,Wt=ot&&!!M.iridescenceThicknessMap,Yt=tt&&!!M.sheenColorMap,Xt=tt&&!!M.sheenRoughnessMap,ee=!!M.specularMap,ne=!!M.specularColorMap,le=!!M.specularIntensityMap,it=St&&!!M.transmissionMap,zt=St&&!!M.thicknessMap,_t=!!M.gradientMap,xt=!!M.alphaMap,kt=M.alphaTest>0,Ht=!!M.alphaHash,ie=!!M.extensions,Ce=ni;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Xe={shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:Mt,fragmentShader:rt,defines:M.defines,customVertexShaderID:yt,customFragmentShaderID:It,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:K,batchingColor:K&&W._colorsTexture!==null,instancing:O,instancingColor:O&&W.instanceColor!==null,instancingMorph:O&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:br,alphaToCoverage:!!M.alphaToCoverage,map:J,matcap:H,envMap:X,envMapMode:X&&G.mapping,envMapCubeUVHeight:N,aoMap:T,lightMap:nt,bumpMap:Z,normalMap:ft,displacementMap:p&&gt,emissiveMap:Lt,normalMapObjectSpace:ft&&M.normalMapType===Op,normalMapTangentSpace:ft&&M.normalMapType===Df,metalnessMap:q,roughnessMap:A,anisotropy:b,anisotropyMap:vt,clearcoat:F,clearcoatMap:Et,clearcoatNormalMap:Rt,clearcoatRoughnessMap:bt,dispersion:at,iridescence:ot,iridescenceMap:Ft,iridescenceThicknessMap:Wt,sheen:tt,sheenColorMap:Yt,sheenRoughnessMap:Xt,specularMap:ee,specularColorMap:ne,specularIntensityMap:le,transmission:St,transmissionMap:it,thicknessMap:zt,gradientMap:_t,opaque:M.transparent===!1&&M.blending===ir&&M.alphaToCoverage===!1,alphaMap:xt,alphaTest:kt,alphaHash:Ht,combine:M.combine,mapUv:J&&y(M.map.channel),aoMapUv:T&&y(M.aoMap.channel),lightMapUv:nt&&y(M.lightMap.channel),bumpMapUv:Z&&y(M.bumpMap.channel),normalMapUv:ft&&y(M.normalMap.channel),displacementMapUv:gt&&y(M.displacementMap.channel),emissiveMapUv:Lt&&y(M.emissiveMap.channel),metalnessMapUv:q&&y(M.metalnessMap.channel),roughnessMapUv:A&&y(M.roughnessMap.channel),anisotropyMapUv:vt&&y(M.anisotropyMap.channel),clearcoatMapUv:Et&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&y(M.sheenRoughnessMap.channel),specularMapUv:ee&&y(M.specularMap.channel),specularColorMapUv:ne&&y(M.specularColorMap.channel),specularIntensityMapUv:le&&y(M.specularIntensityMap.channel),transmissionMapUv:it&&y(M.transmissionMap.channel),thicknessMapUv:zt&&y(M.thicknessMap.channel),alphaMapUv:xt&&y(M.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(ft||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!w.attributes.uv&&(J||xt),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Pt,skinning:W.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:pt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:J&&M.map.isVideoTexture===!0&&be.getTransfer(M.map.colorSpace)===Ue,decodeVideoTextureEmissive:Lt&&M.emissiveMap.isVideoTexture===!0&&be.getTransfer(M.emissiveMap.colorSpace)===Ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Me,flipSided:M.side===Je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ie&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&M.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xe.vertexUv1s=h.has(1),Xe.vertexUv2s=h.has(2),Xe.vertexUv3s=h.has(3),h.clear(),Xe}function u(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(S,M),x(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=g[M.type],L;if(S){let Y=hi[S];L=S0.clone(Y.uniforms)}else L=M.uniforms;return L}function I(M,S){let L;for(let Y=0,W=c.length;Y<W;Y++){let V=c[Y];if(V.cacheKey===S){L=V,++L.usedTimes;break}}return L===void 0&&(L=new I_(i,S,M,r),c.push(L)),L}function E(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:_,acquireProgram:I,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:D}}function U_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,d,g,y,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=y,u.group=m),t++,u}function a(f,p,d,g,y,m){let u=o(f,p,d,g,y,m);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function l(f,p,d,g,y,m){let u=o(f,p,d,g,y,m);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function h(f,p){e.length>1&&e.sort(f||N_),n.length>1&&n.sort(p||Ju),s.length>1&&s.sort(p||Ju)}function c(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function O_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ku,i.set(n,[o])):s>=r.length?(o=new Ku,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function F_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new oe};break;case"SpotLight":e={position:new k,direction:new k,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z_=0;function k_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V_(i){let t=new F_,e=B_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new k);let s=new k,r=new de,o=new de;function a(h){let c=0,f=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,y=0,m=0,u=0,v=0,x=0,_=0,I=0,E=0,C=0;h.sort(k_);for(let M=0,S=h.length;M<S;M++){let L=h[M],Y=L.color,W=L.intensity,V=L.distance,w=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=Y.r*W,f+=Y.g*W,p+=Y.b*W;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],W);C++}else if(L.isDirectionalLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,N=e.get(L);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=w,n.directionalShadowMatrix[d]=L.shadow.matrix,v++}n.directional[d]=B,d++}else if(L.isSpotLight){let B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(Y).multiplyScalar(W),B.distance=V,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[y]=B;let G=L.shadow;if(L.map&&(n.spotLightMap[I]=L.map,I++,G.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[y]=G.matrix,L.castShadow){let N=e.get(L);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.spotShadow[y]=N,n.spotShadowMap[y]=w,_++}y++}else if(L.isRectAreaLight){let B=t.get(L);B.color.copy(Y).multiplyScalar(W),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=B,m++}else if(L.isPointLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let G=L.shadow,N=e.get(L);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=w,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=B,g++}else if(L.isHemisphereLight){let B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(W),B.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[u]=B,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=p;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==m||D.hemiLength!==u||D.numDirectionalShadows!==v||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==I||D.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,D.directionalLength=d,D.pointLength=g,D.spotLength=y,D.rectAreaLength=m,D.hemiLength=u,D.numDirectionalShadows=v,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=I,D.numLightProbes=C,n.version=z_++)}function l(h,c){let f=0,p=0,d=0,g=0,y=0,m=c.matrixWorldInverse;for(let u=0,v=h.length;u<v;u++){let x=h[u];if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function ju(i){let t=new V_(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function H_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ju(i),t.set(s,[a])):r>=o.length?(a=new ju(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xc=class extends pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qc=class extends pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`;function X_(i,t,e){let n=new to,s=new Tt,r=new Tt,o=new Te,a=new Xc({depthPacking:Np}),l=new qc,h={},c=e.maxTextureSize,f={[ts]:Je,[Je]:ts,[Me]:Me},p=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:G_,fragmentShader:W_}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ut(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let u=this.type;this.render=function(E,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Qi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let W=u!==Ei&&this.type===Ei,V=u===Ei&&this.type!==Ei;for(let w=0,B=E.length;w<B;w++){let G=E[w],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let U=N.getFrameExtents();if(s.multiply(U),r.copy(N.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/U.x),s.x=r.x*U.x,N.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/U.y),s.y=r.y*U.y,N.mapSize.y=r.y)),N.map===null||W===!0||V===!0){let mt=this.type!==Ei?{minFilter:Hn,magFilter:Hn}:{};N.map!==null&&N.map.dispose(),N.map=new Li(s.x,s.y,mt),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let ut=N.getViewportCount();for(let mt=0;mt<ut;mt++){let pt=N.getViewport(mt);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),Y.viewport(o),N.updateMatrices(G,mt),n=N.getFrustum(),_(C,D,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===Ei&&v(N,D),N.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,L)};function v(E,C){let D=t.update(y);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Li(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,D,p,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,D,d,y,null)}function x(E,C,D,M){let S=null,L=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Y=S.uuid,W=C.uuid,V=h[Y];V===void 0&&(V={},h[Y]=V);let w=V[W];w===void 0&&(w=S.clone(),V[W]=w,C.addEventListener("dispose",I)),S=w}if(S.visible=C.visible,S.wireframe=C.wireframe,M===Ei?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Y=i.properties.get(S);Y.light=D}return S}function _(E,C,D,M,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Ei)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let W=t.update(E),V=E.material;if(Array.isArray(V)){let w=W.groups;for(let B=0,G=w.length;B<G;B++){let N=w[B],U=V[N.materialIndex];if(U&&U.visible){let ut=x(E,U,M,S);E.onBeforeShadow(i,E,C,D,W,ut,N),i.renderBufferDirect(D,null,W,ut,E,N),E.onAfterShadow(i,E,C,D,W,ut,N)}}}else if(V.visible){let w=x(E,V,M,S);E.onBeforeShadow(i,E,C,D,W,w,null),i.renderBufferDirect(D,null,W,w,E,null),E.onAfterShadow(i,E,C,D,W,w,null)}}let Y=E.children;for(let W=0,V=Y.length;W<V;W++)_(Y[W],C,D,M,S)}function I(E){E.target.removeEventListener("dispose",I);for(let D in h){let M=h[D],S=E.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var q_={[Jl]:Kl,[jl]:ec,[Ql]:nc,[ar]:tc,[Kl]:Jl,[ec]:jl,[nc]:Ql,[tc]:ar};function Y_(i,t){function e(){let it=!1,zt=new Te,_t=null,xt=new Te(0,0,0,0);return{setMask:function(kt){_t!==kt&&!it&&(i.colorMask(kt,kt,kt,kt),_t=kt)},setLocked:function(kt){it=kt},setClear:function(kt,Ht,ie,Ce,Xe){Xe===!0&&(kt*=Ce,Ht*=Ce,ie*=Ce),zt.set(kt,Ht,ie,Ce),xt.equals(zt)===!1&&(i.clearColor(kt,Ht,ie,Ce),xt.copy(zt))},reset:function(){it=!1,_t=null,xt.set(-1,0,0,0)}}}function n(){let it=!1,zt=!1,_t=null,xt=null,kt=null;return{setReversed:function(Ht){if(zt!==Ht){let ie=t.get("EXT_clip_control");zt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let Ce=kt;kt=null,this.setClear(Ce)}zt=Ht},getReversed:function(){return zt},setTest:function(Ht){Ht?ht(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(Ht){_t!==Ht&&!it&&(i.depthMask(Ht),_t=Ht)},setFunc:function(Ht){if(zt&&(Ht=q_[Ht]),xt!==Ht){switch(Ht){case Jl:i.depthFunc(i.NEVER);break;case Kl:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Ql:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case ec:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ht}},setLocked:function(Ht){it=Ht},setClear:function(Ht){kt!==Ht&&(zt&&(Ht=1-Ht),i.clearDepth(Ht),kt=Ht)},reset:function(){it=!1,_t=null,xt=null,kt=null,zt=!1}}}function s(){let it=!1,zt=null,_t=null,xt=null,kt=null,Ht=null,ie=null,Ce=null,Xe=null;return{setTest:function(_e){it||(_e?ht(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(_e){zt!==_e&&!it&&(i.stencilMask(_e),zt=_e)},setFunc:function(_e,En,Dn){(_t!==_e||xt!==En||kt!==Dn)&&(i.stencilFunc(_e,En,Dn),_t=_e,xt=En,kt=Dn)},setOp:function(_e,En,Dn){(Ht!==_e||ie!==En||Ce!==Dn)&&(i.stencilOp(_e,En,Dn),Ht=_e,ie=En,Ce=Dn)},setLocked:function(_e){it=_e},setClear:function(_e){Xe!==_e&&(i.clearStencil(_e),Xe=_e)},reset:function(){it=!1,zt=null,_t=null,xt=null,kt=null,Ht=null,ie=null,Ce=null,Xe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap,c={},f={},p=new WeakMap,d=[],g=null,y=!1,m=null,u=null,v=null,x=null,_=null,I=null,E=null,C=new oe(0,0,0),D=0,M=!1,S=null,L=null,Y=null,W=null,V=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,G=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=G>=2);let U=null,ut={},mt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Mt=new Te().fromArray(mt),rt=new Te().fromArray(pt);function yt(it,zt,_t,xt){let kt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(it,Ht),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<_t;ie++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D(zt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(zt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Ht}let It={};It[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(ar),Z(!1),ft(tu),ht(i.CULL_FACE),T(Qi);function ht(it){c[it]!==!0&&(i.enable(it),c[it]=!0)}function Pt(it){c[it]!==!1&&(i.disable(it),c[it]=!1)}function O(it,zt){return f[it]!==zt?(i.bindFramebuffer(it,zt),f[it]=zt,it===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=zt),it===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=zt),!0):!1}function K(it,zt){let _t=d,xt=!1;if(it){_t=p.get(zt),_t===void 0&&(_t=[],p.set(zt,_t));let kt=it.textures;if(_t.length!==kt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,ie=kt.length;Ht<ie;Ht++)_t[Ht]=i.COLOR_ATTACHMENT0+Ht;_t.length=kt.length,xt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,xt=!0);xt&&i.drawBuffers(_t)}function J(it){return g!==it?(i.useProgram(it),g=it,!0):!1}let H={[ys]:i.FUNC_ADD,[ap]:i.FUNC_SUBTRACT,[lp]:i.FUNC_REVERSE_SUBTRACT};H[cp]=i.MIN,H[hp]=i.MAX;let X={[up]:i.ZERO,[fp]:i.ONE,[dp]:i.SRC_COLOR,[Zl]:i.SRC_ALPHA,[vp]:i.SRC_ALPHA_SATURATE,[_p]:i.DST_COLOR,[mp]:i.DST_ALPHA,[pp]:i.ONE_MINUS_SRC_COLOR,[$l]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[gp]:i.ONE_MINUS_DST_ALPHA,[xp]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[bp]:i.CONSTANT_ALPHA,[Sp]:i.ONE_MINUS_CONSTANT_ALPHA};function T(it,zt,_t,xt,kt,Ht,ie,Ce,Xe,_e){if(it===Qi){y===!0&&(Pt(i.BLEND),y=!1);return}if(y===!1&&(ht(i.BLEND),y=!0),it!==op){if(it!==m||_e!==M){if((u!==ys||_!==ys)&&(i.blendEquation(i.FUNC_ADD),u=ys,_=ys),_e)switch(it){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}else switch(it){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}v=null,x=null,I=null,E=null,C.set(0,0,0),D=0,m=it,M=_e}return}kt=kt||zt,Ht=Ht||_t,ie=ie||xt,(zt!==u||kt!==_)&&(i.blendEquationSeparate(H[zt],H[kt]),u=zt,_=kt),(_t!==v||xt!==x||Ht!==I||ie!==E)&&(i.blendFuncSeparate(X[_t],X[xt],X[Ht],X[ie]),v=_t,x=xt,I=Ht,E=ie),(Ce.equals(C)===!1||Xe!==D)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Xe),C.copy(Ce),D=Xe),m=it,M=!1}function nt(it,zt){it.side===Me?Pt(i.CULL_FACE):ht(i.CULL_FACE);let _t=it.side===Je;zt&&(_t=!_t),Z(_t),it.blending===ir&&it.transparent===!1?T(Qi):T(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),o.setFunc(it.depthFunc),o.setTest(it.depthTest),o.setMask(it.depthWrite),r.setMask(it.colorWrite);let xt=it.stencilWrite;a.setTest(xt),xt&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),Lt(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(it){S!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),S=it)}function ft(it){it!==ip?(ht(i.CULL_FACE),it!==L&&(it===tu?i.cullFace(i.BACK):it===sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),L=it}function gt(it){it!==Y&&(B&&i.lineWidth(it),Y=it)}function Lt(it,zt,_t){it?(ht(i.POLYGON_OFFSET_FILL),(W!==zt||V!==_t)&&(i.polygonOffset(zt,_t),W=zt,V=_t)):Pt(i.POLYGON_OFFSET_FILL)}function q(it){it?ht(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function A(it){it===void 0&&(it=i.TEXTURE0+w-1),U!==it&&(i.activeTexture(it),U=it)}function b(it,zt,_t){_t===void 0&&(U===null?_t=i.TEXTURE0+w-1:_t=U);let xt=ut[_t];xt===void 0&&(xt={type:void 0,texture:void 0},ut[_t]=xt),(xt.type!==it||xt.texture!==zt)&&(U!==_t&&(i.activeTexture(_t),U=_t),i.bindTexture(it,zt||It[it]),xt.type=it,xt.texture=zt)}function F(){let it=ut[U];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Rt(){try{i.texStorage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Ft(){try{i.texImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Yt(it){Mt.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),Mt.copy(it))}function Xt(it){rt.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),rt.copy(it))}function ee(it,zt){let _t=h.get(zt);_t===void 0&&(_t=new WeakMap,h.set(zt,_t));let xt=_t.get(it);xt===void 0&&(xt=i.getUniformBlockIndex(zt,it.name),_t.set(it,xt))}function ne(it,zt){let xt=h.get(zt).get(it);l.get(zt)!==xt&&(i.uniformBlockBinding(zt,xt,it.__bindingPointIndex),l.set(zt,xt))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},U=null,ut={},f={},p=new WeakMap,d=[],g=null,y=!1,m=null,u=null,v=null,x=null,_=null,I=null,E=null,C=new oe(0,0,0),D=0,M=!1,S=null,L=null,Y=null,W=null,V=null,Mt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Pt,bindFramebuffer:O,drawBuffers:K,useProgram:J,setBlending:T,setMaterial:nt,setFlipSided:Z,setCullFace:ft,setLineWidth:gt,setPolygonOffset:Lt,setScissorTest:q,activeTexture:A,bindTexture:b,unbindTexture:F,compressedTexImage2D:at,compressedTexImage3D:ot,texImage2D:Ft,texImage3D:Wt,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Rt,texStorage3D:bt,texSubImage2D:tt,texSubImage3D:St,compressedTexSubImage2D:vt,compressedTexSubImage3D:Et,scissor:Yt,viewport:Xt,reset:le}}function Qu(i,t,e,n){let s=Z_(n);switch(e){case Af:return i*t;case Rf:return i*t;case Cf:return i*t*2;case Pf:return i*t/s.components*s.byteLength;case bh:return i*t/s.components*s.byteLength;case If:return i*t*2/s.components*s.byteLength;case Sh:return i*t*2/s.components*s.byteLength;case Tf:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case wh:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:case cc:return Math.max(i,16)*Math.max(t,8)/4;case oc:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oa:case Tc:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lf:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z_(i){switch(i){case Pi:case Sf:return{byteLength:1,components:1};case Kr:case wf:case fo:return{byteLength:2,components:1};case xh:case Mh:return{byteLength:2,components:4};case bs:case vh:case fi:return{byteLength:4,components:1};case Ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function $_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Tt,c=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):jr("canvas")}function y(A,b,F){let at=1,ot=q(A);if((ot.width>F||ot.height>F)&&(at=F/Math.max(ot.width,ot.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let tt=Math.floor(at*ot.width),St=Math.floor(at*ot.height);f===void 0&&(f=g(tt,St));let vt=b?g(tt,St):f;return vt.width=tt,vt.height=St,vt.getContext("2d").drawImage(A,0,0,tt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+St+")."),vt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),A;return A}function m(A){return A.generateMipmaps}function u(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,b,F,at,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let tt=b;if(b===i.RED&&(F===i.FLOAT&&(tt=i.R32F),F===i.HALF_FLOAT&&(tt=i.R16F),F===i.UNSIGNED_BYTE&&(tt=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.R8UI),F===i.UNSIGNED_SHORT&&(tt=i.R16UI),F===i.UNSIGNED_INT&&(tt=i.R32UI),F===i.BYTE&&(tt=i.R8I),F===i.SHORT&&(tt=i.R16I),F===i.INT&&(tt=i.R32I)),b===i.RG&&(F===i.FLOAT&&(tt=i.RG32F),F===i.HALF_FLOAT&&(tt=i.RG16F),F===i.UNSIGNED_BYTE&&(tt=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RG8UI),F===i.UNSIGNED_SHORT&&(tt=i.RG16UI),F===i.UNSIGNED_INT&&(tt=i.RG32UI),F===i.BYTE&&(tt=i.RG8I),F===i.SHORT&&(tt=i.RG16I),F===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),F===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),F===i.UNSIGNED_INT&&(tt=i.RGB32UI),F===i.BYTE&&(tt=i.RGB8I),F===i.SHORT&&(tt=i.RGB16I),F===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),F===i.UNSIGNED_INT&&(tt=i.RGBA32UI),F===i.BYTE&&(tt=i.RGBA8I),F===i.SHORT&&(tt=i.RGBA16I),F===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),b===i.RGBA){let St=ot?Na:be.getTransfer(at);F===i.FLOAT&&(tt=i.RGBA32F),F===i.HALF_FLOAT&&(tt=i.RGBA16F),F===i.UNSIGNED_BYTE&&(tt=St===Ue?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(A,b){let F;return A?b===null||b===bs||b===hr?F=i.DEPTH24_STENCIL8:b===fi?F=i.DEPTH32F_STENCIL8:b===Kr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bs||b===hr?F=i.DEPTH_COMPONENT24:b===fi?F=i.DEPTH_COMPONENT32F:b===Kr&&(F=i.DEPTH_COMPONENT16),F}function I(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Hn&&A.minFilter!==ui?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){let b=A.target;b.removeEventListener("dispose",E),D(b),b.isVideoTexture&&c.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),S(b)}function D(A){let b=n.get(A);if(b.__webglInit===void 0)return;let F=A.source,at=p.get(F);if(at){let ot=at[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&M(A),Object.keys(at).length===0&&p.delete(F)}n.remove(A)}function M(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let F=A.source,at=p.get(F);delete at[b.__cacheKey],o.memory.textures--}function S(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(b.__webglFramebuffer[at]))for(let ot=0;ot<b.__webglFramebuffer[at].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[at][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[at]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[at])}else{if(Array.isArray(b.__webglFramebuffer))for(let at=0;at<b.__webglFramebuffer.length;at++)i.deleteFramebuffer(b.__webglFramebuffer[at]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let at=0;at<b.__webglColorRenderbuffer.length;at++)b.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[at]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let F=A.textures;for(let at=0,ot=F.length;at<ot;at++){let tt=n.get(F[at]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(F[at])}n.remove(A)}let L=0;function Y(){L=0}function W(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function V(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function w(A,b){let F=n.get(A);if(A.isVideoTexture&&gt(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){let at=A.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(F,A,b);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function B(A,b){let F=n.get(A);if(A.version>0&&F.__version!==A.version){rt(F,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function G(A,b){let F=n.get(A);if(A.version>0&&F.__version!==A.version){rt(F,A,b);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function N(A,b){let F=n.get(A);if(A.version>0&&F.__version!==A.version){yt(F,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}let U={[Ci]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[rc]:i.MIRRORED_REPEAT},ut={[Hn]:i.NEAREST,[Dp]:i.NEAREST_MIPMAP_NEAREST,[Eo]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[fl]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},mt={[Fp]:i.NEVER,[Gp]:i.ALWAYS,[Bp]:i.LESS,[Uf]:i.LEQUAL,[zp]:i.EQUAL,[Hp]:i.GEQUAL,[kp]:i.GREATER,[Vp]:i.NOTEQUAL};function pt(A,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ui||b.magFilter===fl||b.magFilter===Eo||b.magFilter===Ms||b.minFilter===ui||b.minFilter===fl||b.minFilter===Eo||b.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,U[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,U[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,U[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ut[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ut[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Hn||b.minFilter!==Eo&&b.minFilter!==Ms||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Mt(A,b){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));let at=b.source,ot=p.get(at);ot===void 0&&(ot={},p.set(at,ot));let tt=V(b);if(tt!==A.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ot[tt].usedTimes++;let St=ot[A.__cacheKey];St!==void 0&&(ot[A.__cacheKey].usedTimes--,St.usedTimes===0&&M(b)),A.__cacheKey=tt,A.__webglTexture=ot[tt].texture}return F}function rt(A,b,F){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);let ot=Mt(A,b),tt=b.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+F);let St=n.get(tt);if(tt.version!==St.__version||ot===!0){e.activeTexture(i.TEXTURE0+F);let vt=be.getPrimaries(be.workingColorSpace),Et=b.colorSpace===Ki?null:be.getPrimaries(b.colorSpace),Rt=b.colorSpace===Ki||vt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let bt=y(b.image,!1,s.maxTextureSize);bt=Lt(b,bt);let Ft=r.convert(b.format,b.colorSpace),Wt=r.convert(b.type),Yt=x(b.internalFormat,Ft,Wt,b.colorSpace,b.isVideoTexture);pt(at,b);let Xt,ee=b.mipmaps,ne=b.isVideoTexture!==!0,le=St.__version===void 0||ot===!0,it=tt.dataReady,zt=I(b,bt);if(b.isDepthTexture)Yt=_(b.format===ur,b.type),le&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Yt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,Yt,bt.width,bt.height,0,Ft,Wt,null));else if(b.isDataTexture)if(ee.length>0){ne&&le&&e.texStorage2D(i.TEXTURE_2D,zt,Yt,ee[0].width,ee[0].height);for(let _t=0,xt=ee.length;_t<xt;_t++)Xt=ee[_t],ne?it&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Xt.width,Xt.height,Ft,Wt,Xt.data):e.texImage2D(i.TEXTURE_2D,_t,Yt,Xt.width,Xt.height,0,Ft,Wt,Xt.data);b.generateMipmaps=!1}else ne?(le&&e.texStorage2D(i.TEXTURE_2D,zt,Yt,bt.width,bt.height),it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,Ft,Wt,bt.data)):e.texImage2D(i.TEXTURE_2D,0,Yt,bt.width,bt.height,0,Ft,Wt,bt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ne&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Yt,ee[0].width,ee[0].height,bt.depth);for(let _t=0,xt=ee.length;_t<xt;_t++)if(Xt=ee[_t],b.format!==qn)if(Ft!==null)if(ne){if(it)if(b.layerUpdates.size>0){let kt=Qu(Xt.width,Xt.height,b.format,b.type);for(let Ht of b.layerUpdates){let ie=Xt.data.subarray(Ht*kt/Xt.data.BYTES_PER_ELEMENT,(Ht+1)*kt/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Ht,Xt.width,Xt.height,1,Ft,ie)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Xt.width,Xt.height,bt.depth,Ft,Xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Yt,Xt.width,Xt.height,bt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?it&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Xt.width,Xt.height,bt.depth,Ft,Wt,Xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Yt,Xt.width,Xt.height,bt.depth,0,Ft,Wt,Xt.data)}else{ne&&le&&e.texStorage2D(i.TEXTURE_2D,zt,Yt,ee[0].width,ee[0].height);for(let _t=0,xt=ee.length;_t<xt;_t++)Xt=ee[_t],b.format!==qn?Ft!==null?ne?it&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Xt.width,Xt.height,Ft,Xt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Yt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?it&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Xt.width,Xt.height,Ft,Wt,Xt.data):e.texImage2D(i.TEXTURE_2D,_t,Yt,Xt.width,Xt.height,0,Ft,Wt,Xt.data)}else if(b.isDataArrayTexture)if(ne){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Yt,bt.width,bt.height,bt.depth),it)if(b.layerUpdates.size>0){let _t=Qu(bt.width,bt.height,b.format,b.type);for(let xt of b.layerUpdates){let kt=bt.data.subarray(xt*_t/bt.data.BYTES_PER_ELEMENT,(xt+1)*_t/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,bt.width,bt.height,1,Ft,Wt,kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Ft,Wt,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Yt,bt.width,bt.height,bt.depth,0,Ft,Wt,bt.data);else if(b.isData3DTexture)ne?(le&&e.texStorage3D(i.TEXTURE_3D,zt,Yt,bt.width,bt.height,bt.depth),it&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Ft,Wt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,Yt,bt.width,bt.height,bt.depth,0,Ft,Wt,bt.data);else if(b.isFramebufferTexture){if(le)if(ne)e.texStorage2D(i.TEXTURE_2D,zt,Yt,bt.width,bt.height);else{let _t=bt.width,xt=bt.height;for(let kt=0;kt<zt;kt++)e.texImage2D(i.TEXTURE_2D,kt,Yt,_t,xt,0,Ft,Wt,null),_t>>=1,xt>>=1}}else if(ee.length>0){if(ne&&le){let _t=q(ee[0]);e.texStorage2D(i.TEXTURE_2D,zt,Yt,_t.width,_t.height)}for(let _t=0,xt=ee.length;_t<xt;_t++)Xt=ee[_t],ne?it&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Ft,Wt,Xt):e.texImage2D(i.TEXTURE_2D,_t,Yt,Ft,Wt,Xt);b.generateMipmaps=!1}else if(ne){if(le){let _t=q(bt);e.texStorage2D(i.TEXTURE_2D,zt,Yt,_t.width,_t.height)}it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Wt,bt)}else e.texImage2D(i.TEXTURE_2D,0,Yt,Ft,Wt,bt);m(b)&&u(at),St.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function yt(A,b,F){if(b.image.length!==6)return;let at=Mt(A,b),ot=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);let tt=n.get(ot);if(ot.version!==tt.__version||at===!0){e.activeTexture(i.TEXTURE0+F);let St=be.getPrimaries(be.workingColorSpace),vt=b.colorSpace===Ki?null:be.getPrimaries(b.colorSpace),Et=b.colorSpace===Ki||St===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,bt=b.image[0]&&b.image[0].isDataTexture,Ft=[];for(let xt=0;xt<6;xt++)!Rt&&!bt?Ft[xt]=y(b.image[xt],!0,s.maxCubemapSize):Ft[xt]=bt?b.image[xt].image:b.image[xt],Ft[xt]=Lt(b,Ft[xt]);let Wt=Ft[0],Yt=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type),ee=x(b.internalFormat,Yt,Xt,b.colorSpace),ne=b.isVideoTexture!==!0,le=tt.__version===void 0||at===!0,it=ot.dataReady,zt=I(b,Wt);pt(i.TEXTURE_CUBE_MAP,b);let _t;if(Rt){ne&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ee,Wt.width,Wt.height);for(let xt=0;xt<6;xt++){_t=Ft[xt].mipmaps;for(let kt=0;kt<_t.length;kt++){let Ht=_t[kt];b.format!==qn?Yt!==null?ne?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,0,0,Ht.width,Ht.height,Yt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,ee,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,0,0,Ht.width,Ht.height,Yt,Xt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,ee,Ht.width,Ht.height,0,Yt,Xt,Ht.data)}}}else{if(_t=b.mipmaps,ne&&le){_t.length>0&&zt++;let xt=q(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ee,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){ne?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Ft[xt].width,Ft[xt].height,Yt,Xt,Ft[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ee,Ft[xt].width,Ft[xt].height,0,Yt,Xt,Ft[xt].data);for(let kt=0;kt<_t.length;kt++){let ie=_t[kt].image[xt].image;ne?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,0,0,ie.width,ie.height,Yt,Xt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,ee,ie.width,ie.height,0,Yt,Xt,ie.data)}}else{ne?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Yt,Xt,Ft[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ee,Yt,Xt,Ft[xt]);for(let kt=0;kt<_t.length;kt++){let Ht=_t[kt];ne?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,0,0,Yt,Xt,Ht.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,ee,Yt,Xt,Ht.image[xt])}}}m(b)&&u(i.TEXTURE_CUBE_MAP),tt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function It(A,b,F,at,ot,tt){let St=r.convert(F.format,F.colorSpace),vt=r.convert(F.type),Et=x(F.internalFormat,St,vt,F.colorSpace),Rt=n.get(b),bt=n.get(F);if(bt.__renderTarget=b,!Rt.__hasExternalTextures){let Ft=Math.max(1,b.width>>tt),Wt=Math.max(1,b.height>>tt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,Et,Ft,Wt,b.depth,0,St,vt,null):e.texImage2D(ot,tt,Et,Ft,Wt,0,St,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ot,bt.__webglTexture,0,Z(b)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ot,bt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let at=b.depthTexture,ot=at&&at.isDepthTexture?at.type:null,tt=_(b.stencilBuffer,ot),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Z(b);ft(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,tt,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,A)}else{let at=b.textures;for(let ot=0;ot<at.length;ot++){let tt=at[ot],St=r.convert(tt.format,tt.colorSpace),vt=r.convert(tt.type),Et=x(tt.internalFormat,St,vt,tt.colorSpace),Rt=Z(b);F&&ft(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Et,b.width,b.height):ft(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(b.depthTexture);at.__renderTarget=b,(!at.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),w(b.depthTexture,0);let ot=at.__webglTexture,tt=Z(b);if(b.depthTexture.format===sr)ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(b.depthTexture.format===ur)ft(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function O(A){let b=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){let ot=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",ot)};at.addEventListener("dispose",ot),b.__depthDisposeCallback=ot}b.__boundDepthTexture=at}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,A)}else if(F){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=i.createRenderbuffer(),ht(b.__webglDepthbuffer[at],A,!1);else{let ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ht(b.__webglDepthbuffer,A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(A,b,F){let at=n.get(A);b!==void 0&&It(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&O(A)}function J(A){let b=A.texture,F=n.get(A),at=n.get(b);A.addEventListener("dispose",C);let ot=A.textures,tt=A.isWebGLCubeRenderTarget===!0,St=ot.length>1;if(St||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,o.memory.textures++),tt){F.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[vt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)F.__webglFramebuffer[vt][Et]=i.createFramebuffer()}else F.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)F.__webglFramebuffer[vt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(St)for(let vt=0,Et=ot.length;vt<Et;vt++){let Rt=n.get(ot[vt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ft(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let vt=0;vt<ot.length;vt++){let Et=ot[vt];F.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[vt]);let Rt=r.convert(Et.format,Et.colorSpace),bt=r.convert(Et.type),Ft=x(Et.internalFormat,Rt,bt,Et.colorSpace,A.isXRRenderTarget===!0),Wt=Z(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Ft,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,F.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),pt(i.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)It(F.__webglFramebuffer[vt][Et],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Et);else It(F.__webglFramebuffer[vt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(b)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let vt=0,Et=ot.length;vt<Et;vt++){let Rt=ot[vt],bt=n.get(Rt);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),pt(i.TEXTURE_2D,Rt),It(F.__webglFramebuffer,A,Rt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),m(Rt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(vt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,at.__webglTexture),pt(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)It(F.__webglFramebuffer[Et],A,b,i.COLOR_ATTACHMENT0,vt,Et);else It(F.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,vt,0);m(b)&&u(vt),e.unbindTexture()}A.depthBuffer&&O(A)}function H(A){let b=A.textures;for(let F=0,at=b.length;F<at;F++){let ot=b[F];if(m(ot)){let tt=v(A),St=n.get(ot).__webglTexture;e.bindTexture(tt,St),u(tt),e.unbindTexture()}}}let X=[],T=[];function nt(A){if(A.samples>0){if(ft(A)===!1){let b=A.textures,F=A.width,at=A.height,ot=i.COLOR_BUFFER_BIT,tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(A),vt=b.length>1;if(vt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Rt=n.get(b[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,F,at,0,0,F,at,ot,i.NEAREST),l===!0&&(X.length=0,T.length=0,X.push(i.COLOR_ATTACHMENT0+Et),A.depthBuffer&&A.resolveDepthBuffer===!1&&(X.push(tt),T.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Rt=n.get(b[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Z(A){return Math.min(s.maxSamples,A.samples)}function ft(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(A){let b=o.render.frame;c.get(A)!==b&&(c.set(A,b),A.update())}function Lt(A,b){let F=A.colorSpace,at=A.format,ot=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==br&&F!==Ki&&(be.getTransfer(F)===Ue?(at!==qn||ot!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function q(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=Y,this.setTexture2D=w,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=K,this.setupRenderTarget=J,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ft}function J_(i,t){function e(n,s=Ki){let r,o=be.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ef)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sf)return i.BYTE;if(n===wf)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===vh)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===fo)return i.HALF_FLOAT;if(n===Af)return i.ALPHA;if(n===Tf)return i.RGB;if(n===qn)return i.RGBA;if(n===Rf)return i.LUMINANCE;if(n===Cf)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===Pf)return i.RED;if(n===bh)return i.RED_INTEGER;if(n===If)return i.RG;if(n===Sh)return i.RG_INTEGER;if(n===wh)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===ac||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===_c||n===yc||n===vc||n===xc||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===Tc||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lf||n===Cc||n===Pc||n===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ct=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},K_={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),u=this._getHandJoint(h,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=c.position.distanceTo(f.position),d=.02,g=.005;h.inputState.pinching&&p>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mi({vertexShader:j_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,p=null,d=null,g=null,y=new Zc,m=e.getContextAttributes(),u=null,v=null,x=[],_=[],I=new Tt,E=null,C=new rn;C.viewport=new Te;let D=new rn;D.viewport=new Te;let M=[C,D],S=new Yc,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let yt=x[rt];return yt===void 0&&(yt=new Yr,x[rt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(rt){let yt=x[rt];return yt===void 0&&(yt=new Yr,x[rt]=yt),yt.getGripSpace()},this.getHand=function(rt){let yt=x[rt];return yt===void 0&&(yt=new Yr,x[rt]=yt),yt.getHandSpace()};function W(rt){let yt=_.indexOf(rt.inputSource);if(yt===-1)return;let It=x[yt];It!==void 0&&(It.update(rt.inputSource,rt.frame,h||o),It.dispatchEvent({type:rt.type,data:rt.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",w);for(let rt=0;rt<x.length;rt++){let yt=_[rt];yt!==null&&(_[rt]=null,x[rt].disconnect(yt))}L=null,Y=null,y.reset(),t.setRenderTarget(u),d=null,p=null,f=null,s=null,v=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(rt){h=rt},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",w),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Li(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let yt=null,It=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?ur:sr,It=m.stencil?hr:bs);let Pt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(Pt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Li(p.textureWidth,p.textureHeight,{format:qn,type:Pi,depthTexture:new ma(p.textureWidth,p.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function w(rt){for(let yt=0;yt<rt.removed.length;yt++){let It=rt.removed[yt],ht=_.indexOf(It);ht>=0&&(_[ht]=null,x[ht].disconnect(It))}for(let yt=0;yt<rt.added.length;yt++){let It=rt.added[yt],ht=_.indexOf(It);if(ht===-1){for(let O=0;O<x.length;O++)if(O>=_.length){_.push(It),ht=O;break}else if(_[O]===null){_[O]=It,ht=O;break}if(ht===-1)break}let Pt=x[ht];Pt&&Pt.connect(It)}}let B=new k,G=new k;function N(rt,yt,It){B.setFromMatrixPosition(yt.matrixWorld),G.setFromMatrixPosition(It.matrixWorld);let ht=B.distanceTo(G),Pt=yt.projectionMatrix.elements,O=It.projectionMatrix.elements,K=Pt[14]/(Pt[10]-1),J=Pt[14]/(Pt[10]+1),H=(Pt[9]+1)/Pt[5],X=(Pt[9]-1)/Pt[5],T=(Pt[8]-1)/Pt[0],nt=(O[8]+1)/O[0],Z=K*T,ft=K*nt,gt=ht/(-T+nt),Lt=gt*-T;if(yt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Lt),rt.translateZ(gt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Pt[10]===-1)rt.projectionMatrix.copy(yt.projectionMatrix),rt.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{let q=K+gt,A=J+gt,b=Z-Lt,F=ft+(ht-Lt),at=H*J/A*q,ot=X*J/A*q;rt.projectionMatrix.makePerspective(b,F,at,ot,q,A),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function U(rt,yt){yt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(yt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let yt=rt.near,It=rt.far;y.texture!==null&&(y.depthNear>0&&(yt=y.depthNear),y.depthFar>0&&(It=y.depthFar)),S.near=D.near=C.near=yt,S.far=D.far=C.far=It,(L!==S.near||Y!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,Y=S.far),C.layers.mask=rt.layers.mask|2,D.layers.mask=rt.layers.mask|4,S.layers.mask=C.layers.mask|D.layers.mask;let ht=rt.parent,Pt=S.cameras;U(S,ht);for(let O=0;O<Pt.length;O++)U(Pt[O],ht);Pt.length===2?N(S,C,D):S.projectionMatrix.copy(C.projectionMatrix),ut(rt,S,ht)};function ut(rt,yt,It){It===null?rt.matrix.copy(yt.matrixWorld):(rt.matrix.copy(It.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(yt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(yt.projectionMatrix),rt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=fr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(rt){l=rt,p!==null&&(p.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let mt=null;function pt(rt,yt){if(c=yt.getViewerPose(h||o),g=yt,c!==null){let It=c.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ht=!1;It.length!==S.cameras.length&&(S.cameras.length=0,ht=!0);for(let O=0;O<It.length;O++){let K=It[O],J=null;if(d!==null)J=d.getViewport(K);else{let X=f.getViewSubImage(p,K);J=X.viewport,O===0&&(t.setRenderTargetTextures(v,X.colorTexture,p.ignoreDepthValues?void 0:X.depthStencilTexture),t.setRenderTarget(v))}let H=M[O];H===void 0&&(H=new rn,H.layers.enable(O),H.viewport=new Te,M[O]=H),H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(K.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(J.x,J.y,J.width,J.height),O===0&&(S.matrix.copy(H.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ht===!0&&S.cameras.push(H)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let O=f.getDepthInformation(It[0]);O&&O.isValid&&O.texture&&y.init(t,O,s.renderState)}}for(let It=0;It<x.length;It++){let ht=_[It],Pt=x[It];ht!==null&&Pt!==void 0&&Pt.update(ht,yt,h||o)}mt&&mt(rt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),g=null}let Mt=new zf;Mt.setAnimationLoop(pt),this.setAnimationLoop=function(rt){mt=rt},this.dispose=function(){}}},gs=new Yn,ty=new de;function ey(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Bf(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,x,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),c(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,v,x):u.isSpriteMaterial?h(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Je&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Je&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let v=t.get(u),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,gs.copy(_),gs.x*=-1,gs.y*=-1,gs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(gs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,v,x){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=x*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Je&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let v=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function h(v,x){let _=s[v.id];_===void 0&&(g(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));let I=x.program;n.updateUBOMapping(v,I);let E=t.render.frame;r[v.id]!==E&&(p(v),r[v.id]=E)}function c(v){let x=f();v.__bindingPointIndex=x;let _=i.createBuffer(),I=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let x=s[v.id],_=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,C=_.length;E<C;E++){let D=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,S=D.length;M<S;M++){let L=D[M];if(d(L,E,M,I)===!0){let Y=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],V=0;for(let w=0;w<W.length;w++){let B=W[w],G=y(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,Y+V,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,_,I){let E=v.value,C=x+"_"+_;if(I[C]===void 0)return typeof E=="number"||typeof E=="boolean"?I[C]=E:I[C]=E.clone(),!0;{let D=I[C];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return I[C]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(v){let x=v.uniforms,_=0,I=16;for(let C=0,D=x.length;C<D;C++){let M=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,L=M.length;S<L;S++){let Y=M[S],W=Array.isArray(Y.value)?Y.value:[Y.value];for(let V=0,w=W.length;V<w;V++){let B=W[V],G=y(B),N=_%I,U=N%G.boundary,ut=N+U;_+=U,ut!==0&&I-ut<G.storage&&(_+=I-ut),Y.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=_,_+=G.storage}}}let E=_%I;return E>0&&(_+=I-E),v.__size=_,v.__cache={},this}function y(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:h,dispose:u}}var ga=class{constructor(t={}){let{canvas:e=o0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,u=null,v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=ni,this.toneMappingExposure=1;let _=this,I=!1,E=0,C=0,D=null,M=-1,S=null,L=new Te,Y=new Te,W=null,V=new oe(0),w=0,B=e.width,G=e.height,N=1,U=null,ut=null,mt=new Te(0,0,B,G),pt=new Te(0,0,B,G),Mt=!1,rt=new to,yt=!1,It=!1,ht=new de,Pt=new de,O=new k,K=new Te,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function X(){return D===null?N:1}let T=n;function nt(R,$){return e.getContext(R,$)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),T===null){let $="webgl2";if(T=nt($,R),T===null)throw nt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Z,ft,gt,Lt,q,A,b,F,at,ot,tt,St,vt,Et,Rt,bt,Ft,Wt,Yt,Xt,ee,ne,le,it;function zt(){Z=new y1(T),Z.init(),ne=new J_(T,Z),ft=new f1(T,Z,t,ne),gt=new Y_(T,Z),ft.reverseDepthBuffer&&p&&gt.buffers.depth.setReversed(!0),Lt=new M1(T),q=new U_,A=new $_(T,Z,gt,q,ft,ne,Lt),b=new p1(_),F=new _1(_),at=new R0(T),le=new h1(T,at),ot=new v1(T,at,Lt,le),tt=new S1(T,ot,at,Lt),Yt=new b1(T,ft,A),bt=new d1(q),St=new D_(_,b,F,Z,ft,le,bt),vt=new ey(_,q),Et=new O_,Rt=new H_(Z),Wt=new c1(_,b,F,gt,tt,d,l),Ft=new X_(_,tt,ft),it=new ny(T,Lt,ft,gt),Xt=new u1(T,Z,Lt),ee=new x1(T,Z,Lt),Lt.programs=St.programs,_.capabilities=ft,_.extensions=Z,_.properties=q,_.renderLists=Et,_.shadowMap=Ft,_.state=gt,_.info=Lt}zt();let _t=new $c(_,T);this.xr=_t,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let R=Z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(B,G,!1))},this.getSize=function(R){return R.set(B,G)},this.setSize=function(R,$,lt=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,G=$,e.width=Math.floor(R*N),e.height=Math.floor($*N),lt===!0&&(e.style.width=R+"px",e.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(B*N,G*N).floor()},this.setDrawingBufferSize=function(R,$,lt){B=R,G=$,N=lt,e.width=Math.floor(R*lt),e.height=Math.floor($*lt),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(mt)},this.setViewport=function(R,$,lt,ct){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,$,lt,ct),gt.viewport(L.copy(mt).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,$,lt,ct){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,$,lt,ct),gt.scissor(Y.copy(pt).multiplyScalar(N).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(R){gt.setScissorTest(Mt=R)},this.setOpaqueSort=function(R){U=R},this.setTransparentSort=function(R){ut=R},this.getClearColor=function(R){return R.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(R=!0,$=!0,lt=!0){let ct=0;if(R){let j=!1;if(D!==null){let Dt=D.texture.format;j=Dt===wh||Dt===Sh||Dt===bh}if(j){let Dt=D.texture.type,Ot=Dt===Pi||Dt===bs||Dt===Kr||Dt===hr||Dt===xh||Dt===Mh,Vt=Wt.getClearColor(),qt=Wt.getClearAlpha(),re=Vt.r,ce=Vt.g,Jt=Vt.b;Ot?(g[0]=re,g[1]=ce,g[2]=Jt,g[3]=qt,T.clearBufferuiv(T.COLOR,0,g)):(y[0]=re,y[1]=ce,y[2]=Jt,y[3]=qt,T.clearBufferiv(T.COLOR,0,y))}else ct|=T.COLOR_BUFFER_BIT}$&&(ct|=T.DEPTH_BUFFER_BIT),lt&&(ct|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Et.dispose(),Rt.dispose(),q.dispose(),b.dispose(),F.dispose(),tt.dispose(),le.dispose(),it.dispose(),St.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",cs),_t.removeEventListener("sessionend",Wi),zn.stop()};function xt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=Lt.autoReset,$=Ft.enabled,lt=Ft.autoUpdate,ct=Ft.needsUpdate,j=Ft.type;zt(),Lt.autoReset=R,Ft.enabled=$,Ft.autoUpdate=lt,Ft.needsUpdate=ct,Ft.type=j}function Ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){let $=R.target;$.removeEventListener("dispose",ie),Ce($)}function Ce(R){Xe(R),q.remove(R)}function Xe(R){let $=q.get(R).programs;$!==void 0&&($.forEach(function(lt){St.releaseProgram(lt)}),R.isShaderMaterial&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,lt,ct,j,Dt){$===null&&($=J);let Ot=j.isMesh&&j.matrixWorld.determinant()<0,Vt=Ge(R,$,lt,ct,j);gt.setMaterial(ct,Ot);let qt=lt.index,re=1;if(ct.wireframe===!0){if(qt=ot.getWireframeAttribute(lt),qt===void 0)return;re=2}let ce=lt.drawRange,Jt=lt.attributes.position,ge=ce.start*re,Le=(ce.start+ce.count)*re;Dt!==null&&(ge=Math.max(ge,Dt.start*re),Le=Math.min(Le,(Dt.start+Dt.count)*re)),qt!==null?(ge=Math.max(ge,0),Le=Math.min(Le,qt.count)):Jt!=null&&(ge=Math.max(ge,0),Le=Math.min(Le,Jt.count));let ze=Le-ge;if(ze<0||ze===1/0)return;le.setup(j,ct,Vt,lt,qt);let Ee,xe=Xt;if(qt!==null&&(Ee=at.get(qt),xe=ee,xe.setIndex(Ee)),j.isMesh)ct.wireframe===!0?(gt.setLineWidth(ct.wireframeLinewidth*X()),xe.setMode(T.LINES)):xe.setMode(T.TRIANGLES);else if(j.isLine){let Kt=ct.linewidth;Kt===void 0&&(Kt=1),gt.setLineWidth(Kt*X()),j.isLineSegments?xe.setMode(T.LINES):j.isLineLoop?xe.setMode(T.LINE_LOOP):xe.setMode(T.LINE_STRIP)}else j.isPoints?xe.setMode(T.POINTS):j.isSprite&&xe.setMode(T.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)xe.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))xe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Kt=j._multiDrawStarts,Wn=j._multiDrawCounts,ve=j._multiDrawCount,xn=qt?at.get(qt).bytesPerElement:1,yi=q.get(ct).currentProgram.getUniforms();for(let un=0;un<ve;un++)yi.setValue(T,"_gl_DrawID",un),xe.render(Kt[un]/xn,Wn[un])}else if(j.isInstancedMesh)xe.renderInstances(ge,ze,j.count);else if(lt.isInstancedBufferGeometry){let Kt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Wn=Math.min(lt.instanceCount,Kt);xe.renderInstances(ge,ze,Wn)}else xe.render(ge,ze)};function _e(R,$,lt){R.transparent===!0&&R.side===Me&&R.forceSinglePass===!1?(R.side=Je,R.needsUpdate=!0,Nt(R,$,lt),R.side=ts,R.needsUpdate=!0,Nt(R,$,lt),R.side=Me):Nt(R,$,lt)}this.compile=function(R,$,lt=null){lt===null&&(lt=R),u=Rt.get(lt),u.init($),x.push(u),lt.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),R!==lt&&R.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),u.setupLights();let ct=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Dt=j.material;if(Dt)if(Array.isArray(Dt))for(let Ot=0;Ot<Dt.length;Ot++){let Vt=Dt[Ot];_e(Vt,lt,j),ct.add(Vt)}else _e(Dt,lt,j),ct.add(Dt)}),x.pop(),u=null,ct},this.compileAsync=function(R,$,lt=null){let ct=this.compile(R,$,lt);return new Promise(j=>{function Dt(){if(ct.forEach(function(Ot){q.get(Ot).currentProgram.isReady()&&ct.delete(Ot)}),ct.size===0){j(R);return}setTimeout(Dt,10)}Z.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let En=null;function Dn(R){En&&En(R)}function cs(){zn.stop()}function Wi(){zn.start()}let zn=new zf;zn.setAnimationLoop(Dn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(R){En=R,_t.setAnimationLoop(R),R===null?zn.stop():zn.start()},_t.addEventListener("sessionstart",cs),_t.addEventListener("sessionend",Wi),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera($),$=_t.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,$,D),u=Rt.get(R,x.length),u.init($),x.push(u),Pt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),rt.setFromProjectionMatrix(Pt),It=this.localClippingEnabled,yt=bt.init(this.clippingPlanes,It),m=Et.get(R,v.length),m.init(),v.push(m),_t.enabled===!0&&_t.isPresenting===!0){let Dt=_.xr.getDepthSensingMesh();Dt!==null&&P(Dt,$,-1/0,_.sortObjects)}P(R,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(U,ut),H=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,H&&Wt.addToRenderList(m,R),this.info.render.frame++,yt===!0&&bt.beginShadows();let lt=u.state.shadowsArray;Ft.render(lt,R,$),yt===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=m.opaque,j=m.transmissive;if(u.setupLights(),$.isArrayCamera){let Dt=$.cameras;if(j.length>0)for(let Ot=0,Vt=Dt.length;Ot<Vt;Ot++){let qt=Dt[Ot];et(ct,j,R,qt)}H&&Wt.render(R);for(let Ot=0,Vt=Dt.length;Ot<Vt;Ot++){let qt=Dt[Ot];Q(m,R,qt,qt.viewport)}}else j.length>0&&et(ct,j,R,$),H&&Wt.render(R),Q(m,R,$);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),R.isScene===!0&&R.onAfterRender(_,R,$),le.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(u=x[x.length-1],yt===!0&&bt.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function P(R,$,lt,ct){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||rt.intersectsSprite(R)){ct&&K.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pt);let Ot=tt.update(R),Vt=R.material;Vt.visible&&m.push(R,Ot,Vt,lt,K.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||rt.intersectsObject(R))){let Ot=tt.update(R),Vt=R.material;if(ct&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),K.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),K.copy(Ot.boundingSphere.center)),K.applyMatrix4(R.matrixWorld).applyMatrix4(Pt)),Array.isArray(Vt)){let qt=Ot.groups;for(let re=0,ce=qt.length;re<ce;re++){let Jt=qt[re],ge=Vt[Jt.materialIndex];ge&&ge.visible&&m.push(R,Ot,ge,lt,K.z,Jt)}}else Vt.visible&&m.push(R,Ot,Vt,lt,K.z,null)}}let Dt=R.children;for(let Ot=0,Vt=Dt.length;Ot<Vt;Ot++)P(Dt[Ot],$,lt,ct)}function Q(R,$,lt,ct){let j=R.opaque,Dt=R.transmissive,Ot=R.transparent;u.setupLightsView(lt),yt===!0&&bt.setGlobalState(_.clippingPlanes,lt),ct&&gt.viewport(L.copy(ct)),j.length>0&&st(j,$,lt),Dt.length>0&&st(Dt,$,lt),Ot.length>0&&st(Ot,$,lt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function et(R,$,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ct.id]===void 0&&(u.state.transmissionRenderTarget[ct.id]=new Li(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?fo:Pi,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let Dt=u.state.transmissionRenderTarget[ct.id],Ot=ct.viewport||L;Dt.setSize(Ot.z,Ot.w);let Vt=_.getRenderTarget();_.setRenderTarget(Dt),_.getClearColor(V),w=_.getClearAlpha(),w<1&&_.setClearColor(16777215,.5),_.clear(),H&&Wt.render(lt);let qt=_.toneMapping;_.toneMapping=ni;let re=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),u.setupLightsView(ct),yt===!0&&bt.setGlobalState(_.clippingPlanes,ct),st(R,lt,ct),A.updateMultisampleRenderTarget(Dt),A.updateRenderTargetMipmap(Dt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Jt=0,ge=$.length;Jt<ge;Jt++){let Le=$[Jt],ze=Le.object,Ee=Le.geometry,xe=Le.material,Kt=Le.group;if(xe.side===Me&&ze.layers.test(ct.layers)){let Wn=xe.side;xe.side=Je,xe.needsUpdate=!0,At(ze,lt,ct,Ee,xe,Kt),xe.side=Wn,xe.needsUpdate=!0,ce=!0}}ce===!0&&(A.updateMultisampleRenderTarget(Dt),A.updateRenderTargetMipmap(Dt))}_.setRenderTarget(Vt),_.setClearColor(V,w),re!==void 0&&(ct.viewport=re),_.toneMapping=qt}function st(R,$,lt){let ct=$.isScene===!0?$.overrideMaterial:null;for(let j=0,Dt=R.length;j<Dt;j++){let Ot=R[j],Vt=Ot.object,qt=Ot.geometry,re=ct===null?Ot.material:ct,ce=Ot.group;Vt.layers.test(lt.layers)&&At(Vt,$,lt,qt,re,ce)}}function At(R,$,lt,ct,j,Dt){R.onBeforeRender(_,$,lt,ct,j,Dt),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(_,$,lt,ct,R,Dt),j.transparent===!0&&j.side===Me&&j.forceSinglePass===!1?(j.side=Je,j.needsUpdate=!0,_.renderBufferDirect(lt,$,ct,j,R,Dt),j.side=ts,j.needsUpdate=!0,_.renderBufferDirect(lt,$,ct,j,R,Dt),j.side=Me):_.renderBufferDirect(lt,$,ct,j,R,Dt),R.onAfterRender(_,$,lt,ct,j,Dt)}function Nt(R,$,lt){$.isScene!==!0&&($=J);let ct=q.get(R),j=u.state.lights,Dt=u.state.shadowsArray,Ot=j.state.version,Vt=St.getParameters(R,j.state,Dt,$,lt),qt=St.getProgramCacheKey(Vt),re=ct.programs;ct.environment=R.isMeshStandardMaterial?$.environment:null,ct.fog=$.fog,ct.envMap=(R.isMeshStandardMaterial?F:b).get(R.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,re===void 0&&(R.addEventListener("dispose",ie),re=new Map,ct.programs=re);let ce=re.get(qt);if(ce!==void 0){if(ct.currentProgram===ce&&ct.lightsStateVersion===Ot)return Be(R,Vt),ce}else Vt.uniforms=St.getUniforms(R),R.onBeforeCompile(Vt,_),ce=St.acquireProgram(Vt,qt),re.set(qt,ce),ct.uniforms=Vt.uniforms;let Jt=ct.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Jt.clippingPlanes=bt.uniform),Be(R,Vt),ct.needsLights=te(R),ct.lightsStateVersion=Ot,ct.needsLights&&(Jt.ambientLightColor.value=j.state.ambient,Jt.lightProbe.value=j.state.probe,Jt.directionalLights.value=j.state.directional,Jt.directionalLightShadows.value=j.state.directionalShadow,Jt.spotLights.value=j.state.spot,Jt.spotLightShadows.value=j.state.spotShadow,Jt.rectAreaLights.value=j.state.rectArea,Jt.ltc_1.value=j.state.rectAreaLTC1,Jt.ltc_2.value=j.state.rectAreaLTC2,Jt.pointLights.value=j.state.point,Jt.pointLightShadows.value=j.state.pointShadow,Jt.hemisphereLights.value=j.state.hemi,Jt.directionalShadowMap.value=j.state.directionalShadowMap,Jt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Jt.spotShadowMap.value=j.state.spotShadowMap,Jt.spotLightMatrix.value=j.state.spotLightMatrix,Jt.spotLightMap.value=j.state.spotLightMap,Jt.pointShadowMap.value=j.state.pointShadowMap,Jt.pointShadowMatrix.value=j.state.pointShadowMatrix),ct.currentProgram=ce,ct.uniformsList=null,ce}function he(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=or.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Be(R,$){let lt=q.get(R);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function Ge(R,$,lt,ct,j){$.isScene!==!0&&($=J),A.resetTextureUnits();let Dt=$.fog,Ot=ct.isMeshStandardMaterial?$.environment:null,Vt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:br,qt=(ct.isMeshStandardMaterial?F:b).get(ct.envMap||Ot),re=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ce=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Jt=!!lt.morphAttributes.position,ge=!!lt.morphAttributes.normal,Le=!!lt.morphAttributes.color,ze=ni;ct.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ze=_.toneMapping);let Ee=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,xe=Ee!==void 0?Ee.length:0,Kt=q.get(ct),Wn=u.state.lights;if(yt===!0&&(It===!0||R!==S)){let Bt=R===S&&ct.id===M;bt.setState(ct,R,Bt)}let ve=!1;ct.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Wn.state.version||Kt.outputColorSpace!==Vt||j.isBatchedMesh&&Kt.batching===!1||!j.isBatchedMesh&&Kt.batching===!0||j.isBatchedMesh&&Kt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Kt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Kt.instancing===!1||!j.isInstancedMesh&&Kt.instancing===!0||j.isSkinnedMesh&&Kt.skinning===!1||!j.isSkinnedMesh&&Kt.skinning===!0||j.isInstancedMesh&&Kt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Kt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Kt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Kt.instancingMorph===!1&&j.morphTexture!==null||Kt.envMap!==qt||ct.fog===!0&&Kt.fog!==Dt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==bt.numPlanes||Kt.numIntersection!==bt.numIntersection)||Kt.vertexAlphas!==re||Kt.vertexTangents!==ce||Kt.morphTargets!==Jt||Kt.morphNormals!==ge||Kt.morphColors!==Le||Kt.toneMapping!==ze||Kt.morphTargetsCount!==xe)&&(ve=!0):(ve=!0,Kt.__version=ct.version);let xn=Kt.currentProgram;ve===!0&&(xn=Nt(ct,$,j));let yi=!1,un=!1,hs=!1,De=xn.getUniforms(),z=Kt.uniforms;if(gt.useProgram(xn.program)&&(yi=!0,un=!0,hs=!0),ct.id!==M&&(M=ct.id,un=!0),yi||S!==R){gt.buffers.depth.getReversed()?(ht.copy(R.projectionMatrix),l0(ht),c0(ht),De.setValue(T,"projectionMatrix",ht)):De.setValue(T,"projectionMatrix",R.projectionMatrix),De.setValue(T,"viewMatrix",R.matrixWorldInverse);let $t=De.map.cameraPosition;$t!==void 0&&$t.setValue(T,O.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&De.setValue(T,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&De.setValue(T,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,un=!0,hs=!0)}if(j.isSkinnedMesh){De.setOptional(T,j,"bindMatrix"),De.setOptional(T,j,"bindMatrixInverse");let Bt=j.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),De.setValue(T,"boneTexture",Bt.boneTexture,A))}j.isBatchedMesh&&(De.setOptional(T,j,"batchingTexture"),De.setValue(T,"batchingTexture",j._matricesTexture,A),De.setOptional(T,j,"batchingIdTexture"),De.setValue(T,"batchingIdTexture",j._indirectTexture,A),De.setOptional(T,j,"batchingColorTexture"),j._colorsTexture!==null&&De.setValue(T,"batchingColorTexture",j._colorsTexture,A));let wt=lt.morphAttributes;if((wt.position!==void 0||wt.normal!==void 0||wt.color!==void 0)&&Yt.update(j,lt,xn),(un||Kt.receiveShadow!==j.receiveShadow)&&(Kt.receiveShadow=j.receiveShadow,De.setValue(T,"receiveShadow",j.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(z.envMap.value=qt,z.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&$.environment!==null&&(z.envMapIntensity.value=$.environmentIntensity),un&&(De.setValue(T,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&An(z,hs),Dt&&ct.fog===!0&&vt.refreshFogUniforms(z,Dt),vt.refreshMaterialUniforms(z,ct,N,G,u.state.transmissionRenderTarget[R.id]),or.upload(T,he(Kt),z,A)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(or.upload(T,he(Kt),z,A),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&De.setValue(T,"center",j.center),De.setValue(T,"modelViewMatrix",j.modelViewMatrix),De.setValue(T,"normalMatrix",j.normalMatrix),De.setValue(T,"modelMatrix",j.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let Bt=ct.uniformsGroups;for(let $t=0,Ae=Bt.length;$t<Ae;$t++){let fn=Bt[$t];it.update(fn,xn),it.bind(fn,xn)}}return xn}function An(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function te(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(R,$,lt){q.get(R.texture).__webglTexture=$,q.get(R.depthTexture).__webglTexture=lt;let ct=q.get(R);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=lt===void 0,ct.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,$){let lt=q.get(R);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,lt=0){D=R,E=$,C=lt;let ct=!0,j=null,Dt=!1,Ot=!1;if(R){let qt=q.get(R);if(qt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(T.FRAMEBUFFER,null),ct=!1;else if(qt.__webglFramebuffer===void 0)A.setupRenderTarget(R);else if(qt.__hasExternalTextures)A.rebindTextures(R,q.get(R.texture).__webglTexture,q.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Jt=R.depthTexture;if(qt.__boundDepthTexture!==Jt){if(Jt!==null&&q.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(R)}}let re=R.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ot=!0);let ce=q.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ce[$])?j=ce[$][lt]:j=ce[$],Dt=!0):R.samples>0&&A.useMultisampledRTT(R)===!1?j=q.get(R).__webglMultisampledFramebuffer:Array.isArray(ce)?j=ce[lt]:j=ce,L.copy(R.viewport),Y.copy(R.scissor),W=R.scissorTest}else L.copy(mt).multiplyScalar(N).floor(),Y.copy(pt).multiplyScalar(N).floor(),W=Mt;if(gt.bindFramebuffer(T.FRAMEBUFFER,j)&&ct&&gt.drawBuffers(R,j),gt.viewport(L),gt.scissor(Y),gt.setScissorTest(W),Dt){let qt=q.get(R.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+$,qt.__webglTexture,lt)}else if(Ot){let qt=q.get(R.texture),re=$||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,qt.__webglTexture,lt||0,re)}M=-1},this.readRenderTargetPixels=function(R,$,lt,ct,j,Dt,Ot){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt){gt.bindFramebuffer(T.FRAMEBUFFER,Vt);try{let qt=R.texture,re=qt.format,ce=qt.type;if(!ft.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ct&&lt>=0&&lt<=R.height-j&&T.readPixels($,lt,ct,j,ne.convert(re),ne.convert(ce),Dt)}finally{let qt=D!==null?q.get(D).__webglFramebuffer:null;gt.bindFramebuffer(T.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,$,lt,ct,j,Dt,Ot){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt){let qt=R.texture,re=qt.format,ce=qt.type;if(!ft.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=R.width-ct&&lt>=0&&lt<=R.height-j){gt.bindFramebuffer(T.FRAMEBUFFER,Vt);let Jt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Jt),T.bufferData(T.PIXEL_PACK_BUFFER,Dt.byteLength,T.STREAM_READ),T.readPixels($,lt,ct,j,ne.convert(re),ne.convert(ce),0);let ge=D!==null?q.get(D).__webglFramebuffer:null;gt.bindFramebuffer(T.FRAMEBUFFER,ge);let Le=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await a0(T,Le,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Jt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Dt),T.deleteBuffer(Jt),T.deleteSync(Le),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,$=null,lt=0){R.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1]);let ct=Math.pow(2,-lt),j=Math.floor(R.image.width*ct),Dt=Math.floor(R.image.height*ct),Ot=$!==null?$.x:0,Vt=$!==null?$.y:0;A.setTexture2D(R,0),T.copyTexSubImage2D(T.TEXTURE_2D,lt,0,0,Ot,Vt,j,Dt),gt.unbindTexture()},this.copyTextureToTexture=function(R,$,lt=null,ct=null,j=0){R.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,R=arguments[1],$=arguments[2],j=arguments[3]||0,lt=null);let Dt,Ot,Vt,qt,re,ce,Jt,ge,Le,ze=R.isCompressedTexture?R.mipmaps[j]:R.image;lt!==null?(Dt=lt.max.x-lt.min.x,Ot=lt.max.y-lt.min.y,Vt=lt.isBox3?lt.max.z-lt.min.z:1,qt=lt.min.x,re=lt.min.y,ce=lt.isBox3?lt.min.z:0):(Dt=ze.width,Ot=ze.height,Vt=ze.depth||1,qt=0,re=0,ce=0),ct!==null?(Jt=ct.x,ge=ct.y,Le=ct.z):(Jt=0,ge=0,Le=0);let Ee=ne.convert($.format),xe=ne.convert($.type),Kt;$.isData3DTexture?(A.setTexture3D($,0),Kt=T.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(A.setTexture2DArray($,0),Kt=T.TEXTURE_2D_ARRAY):(A.setTexture2D($,0),Kt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,$.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,$.unpackAlignment);let Wn=T.getParameter(T.UNPACK_ROW_LENGTH),ve=T.getParameter(T.UNPACK_IMAGE_HEIGHT),xn=T.getParameter(T.UNPACK_SKIP_PIXELS),yi=T.getParameter(T.UNPACK_SKIP_ROWS),un=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ze.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ze.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,qt),T.pixelStorei(T.UNPACK_SKIP_ROWS,re),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ce);let hs=R.isDataArrayTexture||R.isData3DTexture,De=$.isDataArrayTexture||$.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let z=q.get(R),wt=q.get($),Bt=q.get(z.__renderTarget),$t=q.get(wt.__renderTarget);gt.bindFramebuffer(T.READ_FRAMEBUFFER,Bt.__webglFramebuffer),gt.bindFramebuffer(T.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Ae=0;Ae<Vt;Ae++)hs&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,q.get(R).__webglTexture,j,ce+Ae),R.isDepthTexture?(De&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,q.get($).__webglTexture,j,Le+Ae),T.blitFramebuffer(qt,re,Dt,Ot,Jt,ge,Dt,Ot,T.DEPTH_BUFFER_BIT,T.NEAREST)):De?T.copyTexSubImage3D(Kt,j,Jt,ge,Le+Ae,qt,re,Dt,Ot):T.copyTexSubImage2D(Kt,j,Jt,ge,Le+Ae,qt,re,Dt,Ot);gt.bindFramebuffer(T.READ_FRAMEBUFFER,null),gt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else De?R.isDataTexture||R.isData3DTexture?T.texSubImage3D(Kt,j,Jt,ge,Le,Dt,Ot,Vt,Ee,xe,ze.data):$.isCompressedArrayTexture?T.compressedTexSubImage3D(Kt,j,Jt,ge,Le,Dt,Ot,Vt,Ee,ze.data):T.texSubImage3D(Kt,j,Jt,ge,Le,Dt,Ot,Vt,Ee,xe,ze):R.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,j,Jt,ge,Dt,Ot,Ee,xe,ze.data):R.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,j,Jt,ge,ze.width,ze.height,Ee,ze.data):T.texSubImage2D(T.TEXTURE_2D,j,Jt,ge,Dt,Ot,Ee,xe,ze);T.pixelStorei(T.UNPACK_ROW_LENGTH,Wn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ve),T.pixelStorei(T.UNPACK_SKIP_PIXELS,xn),T.pixelStorei(T.UNPACK_SKIP_ROWS,yi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,un),j===0&&$.generateMipmaps&&T.generateMipmap(Kt),gt.unbindTexture()},this.copyTextureToTexture3D=function(R,$,lt=null,ct=null,j=0){return R.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ct=arguments[1]||null,R=arguments[2],$=arguments[3],j=arguments[4]||0),Gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,lt,ct,j)},this.initRenderTarget=function(R){q.get(R).__webglFramebuffer===void 0&&A.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),gt.unbindTexture()},this.resetState=function(){E=0,C=0,D=null,gt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var gr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},_a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new k,eo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ui=class extends pi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks,zr=new k,js=new k,Qs=new k,tr=new Tt,kr=new Tt,Wf=new de,qo=new k,Vr=new k,Yo=new k,tf=new Tt,kl=new Tt,ef=new Tt,ns=class extends sn{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _a(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new eo(n,3,0,!1)),Ks.setAttribute("uv",new eo(n,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new Tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Zo(qo.set(-.5,-.5,0),Qs,o,js,s,r),Zo(Vr.set(.5,-.5,0),Qs,o,js,s,r),Zo(Yo.set(.5,.5,0),Qs,o,js,s,r),tf.set(0,0),kl.set(1,0),ef.set(1,1);let a=t.ray.intersectTriangle(qo,Vr,Yo,!1,zr);if(a===null&&(Zo(Vr.set(-.5,.5,0),Qs,o,js,s,r),kl.set(0,1),a=t.ray.intersectTriangle(qo,Yo,Vr,!1,zr),a===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:ji.getInterpolation(zr,qo,Vr,Yo,tf,kl,ef,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Zo(i,t,e,n,s,r){tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(kr.x=r*tr.x-s*tr.y,kr.y=s*tr.x+r*tr.y):kr.copy(tr),i.copy(t),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(Wf)}var nf=new k,sf=new Te,rf=new Te,iy=new k,of=new de,$o=new k,Vl=new es,af=new de,Hl=new di,Ss=class extends Ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=iu,this.bindMatrix=new de,this.bindMatrixInverse=new de,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new es),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$o),this.boundingSphere.expandByPoint($o)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(s),t.ray.intersectsSphere(Vl)!==!1&&(af.copy(s).invert(),Hl.copy(t.ray).applyMatrix4(af),!(this.boundingBox!==null&&Hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;sf.fromBufferAttribute(s.attributes.skinIndex,t),rf.fromBufferAttribute(s.attributes.skinWeight,t),nf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=rf.getComponent(r);if(o!==0){let a=sf.getComponent(r);of.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(iy.copy(nf).applyMatrix4(of),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},no=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jc=class extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=Hn,c=Hn,f,p){super(null,o,a,l,h,c,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lf=new de,sy=new de,ya=class i{constructor(t=[],e=[]){this.uuid=ii(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new de;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:sy;lf.multiplyMatrices(a,e[r]),lf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Jc(e,t,t,qn,fi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new no),this.bones.push(o),this.boneInverses.push(new de().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var io=class extends pi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cf=new de,Kc=new di,Jo=new es,Ko=new k,va=class extends sn{constructor(t=new Se,e=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;cf.copy(s).invert(),Kc.copy(t.ray).applyMatrix4(cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=p,y=d;g<y;g++){let m=h.getX(g);Ko.fromBufferAttribute(f,m),hf(Ko,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=p,y=d;g<y;g++)Ko.fromBufferAttribute(f,g),hf(Ko,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hf(i,t,e,n,s,r,o){let a=Kc.distanceSqToPoint(i);if(a<e){let l=new k;Kc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sn=class extends gn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],p=n[s+1]-c,d=(o-c)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],o=[],a=new k,l=new de;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(nn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},so=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=h-this.aY;l=p*c-d*f+this.aX,h=p*f+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jc=class extends so{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,f){let p=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+f)+(l-a)/f;p*=c,d*=c,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jo=new k,Gl=new Th,Wl=new Th,Xl=new Th,is=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),h=jo);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(c),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Gl.initNonuniformCatmullRom(h.x,f.x,p.x,c.x,g,y,m),Wl.initNonuniformCatmullRom(h.y,f.y,p.y,c.y,g,y,m),Xl.initNonuniformCatmullRom(h.z,f.z,p.z,c.z,g,y,m)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(h.x,f.x,p.x,c.x,this.tension),Wl.initCatmullRom(h.y,f.y,p.y,c.y,this.tension),Xl.initCatmullRom(h.z,f.z,p.z,c.z,this.tension));return n.set(Gl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ry(i,t){let e=1-i;return e*e*t}function oy(i,t){return 2*(1-i)*i*t}function ay(i,t){return i*i*t}function Zr(i,t,e,n){return ry(i,t)+oy(i,e)+ay(i,n)}function ly(i,t){let e=1-i;return e*e*e*t}function cy(i,t){let e=1-i;return 3*e*e*i*t}function hy(i,t){return 3*(1-i)*i*i*t}function uy(i,t){return i*i*i*t}function $r(i,t,e,n,s){return ly(i,t)+cy(i,e)+hy(i,n)+uy(i,s)}var xa=class extends Zn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qc=class extends Zn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y),$r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Zn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},th=class extends Zn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Zn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Zn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(uf(a,l.x,h.x,c.x,f.x),uf(a,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:is,CubicBezierCurve:xa,CubicBezierCurve3:Qc,EllipseCurve:so,LineCurve:Ma,LineCurve3:th,QuadraticBezierCurve:ba,QuadraticBezierCurve3:Sa,SplineCurve:wa}),eh=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ea[s.type]().fromJSON(s))}return this}},_r=class extends eh{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ma(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ba(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new so(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Aa=class i extends Se{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,f=new k,p=new Tt,d=new k,g=new k,y=new k,m=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,d.x=u*1,d.y=-m,d.z=u*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,d.x=u*1,d.y=-m,d.z=u*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let v=0;v<=e;v++){let x=n+v*c*s,_=Math.sin(x),I=Math.cos(x);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*_,f.y=t[E].y,f.z=t[E].x*I,o.push(f.x,f.y,f.z),p.x=v/e,p.y=E/(t.length-1),a.push(p.x,p.y);let C=l[3*E+0]*_,D=l[3*E+1],M=l[3*E+0]*I;h.push(C,D,M)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let _=x+v*t.length,I=_,E=_+t.length,C=_+t.length+1,D=_+1;r.push(I,E,D),r.push(C,D,E)}this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yr=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new k,c=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=n+f/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[p]/t+1)/2,c.y=(o[p+1]/t+1)/2,l.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var gi=class extends _r{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _r().fromJSON(s))}return this}},fy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,f,p,d;if(n&&(r=_y(i,t,r,e)),i.length>80*e){a=h=i[0],l=c=i[1];for(let g=e;g<s;g+=e)f=i[g],p=i[g+1],f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>c&&(c=p);d=Math.max(h-a,c-l),d=d!==0?32767/d:0}return ro(r,o,e,a,l,d,0),o}};function Xf(i,t,e,n,s){let r,o;if(s===Ry(i,t,e,n)>0)for(r=t;r<e;r+=n)o=ff(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=ff(r,i[r],i[r+1],o);return o&&Fa(o,o.next)&&(ao(o),o=o.next),o}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fa(e,e.next)||We(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ro(i,t,e,n,s,r,o){if(!i)return;!o&&r&&by(i,n,s,r);let a=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?py(i,n,s,r):dy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),ao(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=my(ws(i),t,e),ro(i,t,e,n,s,r,2)):o===2&&gy(i,t,e,n,s,r):ro(ws(i),t,e,n,s,r,1);break}}}function dy(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=s<r?s<o?s:o:r<o?r:o,f=a<l?a<h?a:h:l<h?l:h,p=s>r?s>o?s:o:r>o?r:o,d=a>l?a>h?a:h:l>h?l:h,g=n.next;for(;g!==t;){if(g.x>=c&&g.x<=p&&g.y>=f&&g.y<=d&&nr(s,a,r,l,o,h,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function py(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,f=r.y,p=o.y,d=a<l?a<h?a:h:l<h?l:h,g=c<f?c<p?c:p:f<p?f:p,y=a>l?a>h?a:h:l>h?l:h,m=c>f?c>p?c:p:f>p?f:p,u=nh(d,g,t,e,n),v=nh(y,m,t,e,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=u&&_&&_.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&nr(a,c,l,f,h,p,x.x,x.y)&&We(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&nr(a,c,l,f,h,p,_.x,_.y)&&We(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=u;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&nr(a,c,l,f,h,p,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&nr(a,c,l,f,h,p,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function my(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Fa(s,r)&&qf(s,n,n.next,r)&&oo(s,r)&&oo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ao(n),ao(n.next),n=i=r),n=n.next}while(n!==i);return ws(n)}function gy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ey(o,a)){let l=Yf(o,a);o=ws(o,o.next),l=ws(l,l.next),ro(o,t,e,n,s,r,0),ro(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _y(i,t,e,n){let s=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=Xf(i,a,l,n,!1),h===h.next&&(h.steiner=!0),s.push(wy(h));for(s.sort(yy),r=0;r<s.length;r++)e=vy(s[r],e);return e}function yy(i,t){return i.x-t.x}function vy(i,t){let e=xy(i,t);if(!e)return t;let n=Yf(e,i);return ws(n,n.next),ws(e,e.next)}function xy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&nr(o<h?r:n,o,l,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),oo(e,i)&&(f<c||f===c&&(e.x>s.x||e.x===s.x&&My(s,e)))&&(s=e,c=f)),e=e.next;while(e!==a);return s}function My(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function by(i,t,e,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sy(s)}function Sy(i){let t,e,n,s,r,o,a,l,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(l=h;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ey(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ay(i,t)&&(oo(i,t)&&oo(t,i)&&Ty(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Fa(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fa(i,t){return i.x===t.x&&i.y===t.y}function qf(i,t,e,n){let s=ta(We(i,t,e)),r=ta(We(i,t,n)),o=ta(We(e,n,i)),a=ta(We(e,n,t));return!!(s!==r&&o!==a||s===0&&Qo(i,e,t)||r===0&&Qo(i,n,t)||o===0&&Qo(e,i,n)||a===0&&Qo(e,t,n))}function Qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ta(i){return i>0?1:i<0?-1:0}function Ay(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oo(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Ty(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yf(i,t){let e=new ih(i.i,i.x,i.y),n=new ih(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ff(i,t,e,n){let s=new ih(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ry(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];df(t),pf(n,t);let o=t.length;e.forEach(df);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,pf(n,e[l]);let a=fy.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function df(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ni=class i extends Se{constructor(t=new gi([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Cy,x,_=!1,I,E,C,D;u&&(x=u.getSpacedPoints(c),_=!0,p=!1,I=u.computeFrenetFrames(c,!1),E=new k,C=new k,D=new k),p||(m=0,d=0,g=0,y=0);let M=a.extractPoints(h),S=M.shape,L=M.holes;if(!Jr.isClockWise(S)){S=S.reverse();for(let H=0,X=L.length;H<X;H++){let T=L[H];Jr.isClockWise(T)&&(L[H]=T.reverse())}}let W=Jr.triangulateShape(S,L),V=S;for(let H=0,X=L.length;H<X;H++){let T=L[H];S=S.concat(T)}function w(H,X,T){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(X,T)}let B=S.length,G=W.length;function N(H,X,T){let nt,Z,ft,gt=H.x-X.x,Lt=H.y-X.y,q=T.x-H.x,A=T.y-H.y,b=gt*gt+Lt*Lt,F=gt*A-Lt*q;if(Math.abs(F)>Number.EPSILON){let at=Math.sqrt(b),ot=Math.sqrt(q*q+A*A),tt=X.x-Lt/at,St=X.y+gt/at,vt=T.x-A/ot,Et=T.y+q/ot,Rt=((vt-tt)*A-(Et-St)*q)/(gt*A-Lt*q);nt=tt+gt*Rt-H.x,Z=St+Lt*Rt-H.y;let bt=nt*nt+Z*Z;if(bt<=2)return new Tt(nt,Z);ft=Math.sqrt(bt/2)}else{let at=!1;gt>Number.EPSILON?q>Number.EPSILON&&(at=!0):gt<-Number.EPSILON?q<-Number.EPSILON&&(at=!0):Math.sign(Lt)===Math.sign(A)&&(at=!0),at?(nt=-Lt,Z=gt,ft=Math.sqrt(b)):(nt=gt,Z=Lt,ft=Math.sqrt(b/2))}return new Tt(nt/ft,Z/ft)}let U=[];for(let H=0,X=V.length,T=X-1,nt=H+1;H<X;H++,T++,nt++)T===X&&(T=0),nt===X&&(nt=0),U[H]=N(V[H],V[T],V[nt]);let ut=[],mt,pt=U.concat();for(let H=0,X=L.length;H<X;H++){let T=L[H];mt=[];for(let nt=0,Z=T.length,ft=Z-1,gt=nt+1;nt<Z;nt++,ft++,gt++)ft===Z&&(ft=0),gt===Z&&(gt=0),mt[nt]=N(T[nt],T[ft],T[gt]);ut.push(mt),pt=pt.concat(mt)}for(let H=0;H<m;H++){let X=H/m,T=d*Math.cos(X*Math.PI/2),nt=g*Math.sin(X*Math.PI/2)+y;for(let Z=0,ft=V.length;Z<ft;Z++){let gt=w(V[Z],U[Z],nt);ht(gt.x,gt.y,-T)}for(let Z=0,ft=L.length;Z<ft;Z++){let gt=L[Z];mt=ut[Z];for(let Lt=0,q=gt.length;Lt<q;Lt++){let A=w(gt[Lt],mt[Lt],nt);ht(A.x,A.y,-T)}}}let Mt=g+y;for(let H=0;H<B;H++){let X=p?w(S[H],pt[H],Mt):S[H];_?(C.copy(I.normals[0]).multiplyScalar(X.x),E.copy(I.binormals[0]).multiplyScalar(X.y),D.copy(x[0]).add(C).add(E),ht(D.x,D.y,D.z)):ht(X.x,X.y,0)}for(let H=1;H<=c;H++)for(let X=0;X<B;X++){let T=p?w(S[X],pt[X],Mt):S[X];_?(C.copy(I.normals[H]).multiplyScalar(T.x),E.copy(I.binormals[H]).multiplyScalar(T.y),D.copy(x[H]).add(C).add(E),ht(D.x,D.y,D.z)):ht(T.x,T.y,f/c*H)}for(let H=m-1;H>=0;H--){let X=H/m,T=d*Math.cos(X*Math.PI/2),nt=g*Math.sin(X*Math.PI/2)+y;for(let Z=0,ft=V.length;Z<ft;Z++){let gt=w(V[Z],U[Z],nt);ht(gt.x,gt.y,f+T)}for(let Z=0,ft=L.length;Z<ft;Z++){let gt=L[Z];mt=ut[Z];for(let Lt=0,q=gt.length;Lt<q;Lt++){let A=w(gt[Lt],mt[Lt],nt);_?ht(A.x,A.y+x[c-1].y,x[c-1].x+T):ht(A.x,A.y,f+T)}}}rt(),yt();function rt(){let H=s.length/3;if(p){let X=0,T=B*X;for(let nt=0;nt<G;nt++){let Z=W[nt];Pt(Z[2]+T,Z[1]+T,Z[0]+T)}X=c+m*2,T=B*X;for(let nt=0;nt<G;nt++){let Z=W[nt];Pt(Z[0]+T,Z[1]+T,Z[2]+T)}}else{for(let X=0;X<G;X++){let T=W[X];Pt(T[2],T[1],T[0])}for(let X=0;X<G;X++){let T=W[X];Pt(T[0]+B*c,T[1]+B*c,T[2]+B*c)}}n.addGroup(H,s.length/3-H,0)}function yt(){let H=s.length/3,X=0;It(V,X),X+=V.length;for(let T=0,nt=L.length;T<nt;T++){let Z=L[T];It(Z,X),X+=Z.length}n.addGroup(H,s.length/3-H,1)}function It(H,X){let T=H.length;for(;--T>=0;){let nt=T,Z=T-1;Z<0&&(Z=H.length-1);for(let ft=0,gt=c+m*2;ft<gt;ft++){let Lt=B*ft,q=B*(ft+1),A=X+nt+Lt,b=X+Z+Lt,F=X+Z+q,at=X+nt+q;O(A,b,F,at)}}}function ht(H,X,T){l.push(H),l.push(X),l.push(T)}function Pt(H,X,T){K(H),K(X),K(T);let nt=s.length/3,Z=v.generateTopUV(n,s,nt-3,nt-2,nt-1);J(Z[0]),J(Z[1]),J(Z[2])}function O(H,X,T,nt){K(H),K(X),K(nt),K(X),K(T),K(nt);let Z=s.length/3,ft=v.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);J(ft[0]),J(ft[1]),J(ft[3]),J(ft[1]),J(ft[2]),J(ft[3])}function K(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function J(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Py(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ea[s.type]().fromJSON(s)),new i(n,t.options)}},Cy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],f=t[n*3+2],p=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new Tt(o,1-l),new Tt(h,1-f),new Tt(p,1-g),new Tt(y,1-u)]:[new Tt(a,1-l),new Tt(c,1-f),new Tt(d,1-g),new Tt(m,1-u)]}};function Py(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var si=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],f=new k,p=new k,d=[],g=[],y=[],m=[];for(let u=0;u<=n;u++){let v=[],x=u/n,_=0;u===0&&o===0?_=.5/e:u===n&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let E=I/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),m.push(E+_,1-x),v.push(h++)}c.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let x=c[u][v+1],_=c[u][v],I=c[u+1][v],E=c[u+1][v+1];(u!==0||o>0)&&d.push(x,_,E),(u!==n-1||l<Math.PI)&&d.push(_,I,E)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new k,f=new k,p=new k;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),c.x=t*Math.cos(y),c.y=t*Math.sin(y),p.subVectors(f,c).normalize(),l.push(p.x,p.y,p.z),h.push(g/s),h.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,u=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(y,m,v),o.push(m,u,v)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Es=class i extends Se{constructor(t=new Sa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,h=new Tt,c=new k,f=[],p=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(d,2));function y(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),u()}function m(x){c=t.getPointAt(x/e,c);let _=o.normals[x],I=o.binormals[x];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,D=Math.sin(C),M=-Math.cos(C);l.x=M*_.x+D*I.x,l.y=M*_.y+D*I.y,l.z=M*_.z+D*I.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,f.push(a.x,a.y,a.z)}}function u(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){let I=(s+1)*(x-1)+(_-1),E=(s+1)*x+(_-1),C=(s+1)*x+_,D=(s+1)*(x-1)+_;g.push(I,E,D),g.push(E,C,D)}}function v(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)h.x=x/e,h.y=_/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var lo=class extends pi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new oe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var mn=class extends pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Df,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},As=class extends mn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ea(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Iy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends vr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ru:r=t,a=2*e-n;break;case ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:o=t,l=2*n-e;break;case ou:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,u=-p*m+2*p*y-p*g,v=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,x=(-1-d)*m+(1.5+d)*y+.5*g,_=d*m-d*y;for(let I=0;I!==a;++I)r[I]=u*o[c+I]+v*o[h+I]+x*o[l+I]+_*o[f+I];return r}},rh=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),f=1-c;for(let p=0;p!==a;++p)r[p]=o[h+p]*f+o[l+p]*c;return r}},oh=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case Lc:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Iy(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*n,p=f-n,d=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[p+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Lc;var Ts=class extends ri{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=aa;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends ri{};ah.prototype.ValueTypeName="color";var lh=class extends ri{};lh.prototype.ValueTypeName="number";var ch=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Ke.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ta=class extends ri{InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ri{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=aa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends ri{};hh.prototype.ValueTypeName="vector";var mf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},uh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,p=h.length;f<p;f+=2){let d=h[f],g=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}},Ly=new uh,co=class{constructor(t){this.manager=t!==void 0?t:Ly,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var fh=class extends co{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=mf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=jr("img");function l(){c(),mf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(f){c(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ra=class extends co{constructor(t){super(t)}load(t,e,n,s){let r=new gn,o=new fh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},xr=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ca=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ql=new de,gf=new k,_f=new k,ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dh=class extends ho{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=fr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Pa=class extends xr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},yf=new de,Hr=new k,Yl=new k,ph=class extends ho{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hr),Yl.copy(n.position),Yl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Yl),n.updateMatrixWorld(),s.makeTranslation(-Hr.x,-Hr.y,-Hr.z),yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf)}},Oi=class extends xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},mh=class extends ho{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rh="\\[\\]\\.:\\/",Dy=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",Uy="[^"+Rh.replace("\\.","")+"]",Ny=/((?:WC+[\/:])*)/.source.replace("WC",Ch),Oy=/(WCOD+)?/.source.replace("WCOD",Uy),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),zy=new RegExp("^"+Ny+Oy+Fy+By+"$"),ky=["material","materials","bones","map"],gh=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dy,"")}static parseTrackName(t){let e=zy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ky.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=gh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var vf=new de,Mr=class{constructor(t,e,n=0,s=1/0){this.ray=new di(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vf),this}intersectObject(t,e=!0,n=[]){return _h(t,this,n,e),n.sort(xf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_h(t[s],this,n,e);return n.sort(xf),n}};function xf(i,t){return i.distance-t.distance}function _h(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_h(r[o],t,e,!0)}}var uo=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(nn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var La=class extends Ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Zf={type:"change"},Ih={type:"start"},Jf={type:"end"},Ba=new di,$f=new Cn,Vy=Math.cos(70*Nf.DEG2RAD),ln=new k,Nn=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ph=1e-6,za=class extends La{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Ps.ROTATE,TWO:Ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Ke,this._lastTargetPosition=new k,this._quat=new Ke().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uo,this._sphericalDelta=new uo,this._scale=1,this._panOffset=new k,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new k,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gy.bind(this),this._onPointerDown=Hy.bind(this),this._onPointerUp=Wy.bind(this),this._onContextMenu=Ky.bind(this),this._onMouseWheel=Yy.bind(this),this._onKeyDown=Zy.bind(this),this._onTouchStart=$y.bind(this),this._onTouchMove=Jy.bind(this),this._onMouseDown=Xy.bind(this),this._onMouseMove=qy.bind(this),this._interceptControlDown=jy.bind(this),this._interceptControlUp=Qy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zf),this.update(),this.state=Oe.NONE}update(t=null){let e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ln.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new k(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ba.origin.copy(this.object.position),Ba.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ba.direction))<Vy?this.object.lookAt(this.target):($f.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ba.intersectPlane($f,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ph||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ph||this._lastTargetPosition.distanceToSquared(this.target)>Ph?(this.dispatchEvent(Zf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Nn/60*this.autoRotateSpeed*t:Nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Hy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Gy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Wy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jf),this.state=Oe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Xy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Oe.DOLLY;break;case Cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Oe.ROTATE}break;case Cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(Ih)}function qy(i){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(i.preventDefault(),this.dispatchEvent(Ih),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jf))}function Zy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function $y(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ps.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Oe.TOUCH_ROTATE;break;case Ps.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case Ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Oe.TOUCH_DOLLY_PAN;break;case Ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(Ih)}function Jy(i){switch(this._trackPointer(i),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Oe.NONE}}function Ky(i){this.enabled!==!1&&i.preventDefault()}function jy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ka=class extends gr{constructor(){super();let t=new Di;t.deleteAttribute("uv");let e=new mn({side:Je}),n=new mn,s=new Oi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ut(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ut(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ut(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ut(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new Ut(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let c=new Ut(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let f=new Ut(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let p=new Ut(t,wr(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let d=new Ut(t,wr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Ut(t,wr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new Ut(t,wr(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new Ut(t,wr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new Ut(t,wr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function wr(i){let t=new Ne;return t.color.setScalar(i),t}function Kf(i){let t=new ga({canvas:i,antialias:!0,alpha:!0});t.shadowMap.enabled=!0,t.shadowMap.type=Da,t.toneMapping=ni;let e=new gr,n=new rn(24,1,.8,60),s=()=>{let h=new mr(t);e.environment?.dispose(),e.environment=h.fromScene(new ka,.04).texture,h.dispose()};s(),e.environmentIntensity=.3;let r=new Ia(16775924,.8);r.position.set(-1.9,6.2,3.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-2.2,near:1,far:14}),r.shadow.radius=9,r.shadow.bias=-4e-4,r.shadow.normalBias=.02,r.target.position.set(0,1.1,0);let o=new Ut(new yr(6,48),new lo({color:8016432,opacity:.15}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0;let a=new Ut(new yr(16,48),new lo({color:5912600,opacity:.24}));a.rotation.x=-Math.PI/2,a.position.y=-.162,a.receiveShadow=!0,a.visible=!1,e.add(a);let l=new Ca(16777215,15527640,1.84);return e.add(r,r.target,l,o,tv()),{r:t,s:e,c:n,k:r,f:o,env:s,big(){o.visible=!1,e.children.at(-1).visible=!1,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.position.set(1.6,7.5,6),r.target.position.set(0,.6,0),r.shadow.radius=5,r.intensity=1,l.intensity=1.5,l.color.set(16776178),l.groundColor.set(15785144),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0},mood(h,c,f){this.big();let p=r.shadow.camera;if(t.toneMapping=h?yh:ni,t.toneMappingExposure=h?1.02:1,h){let d=c<0,g=c>0&&c<1,y=(m,u,v,x)=>d?x:g?u:c?v:m;Object.assign(p,{left:-6.4,right:6.4,top:6.4,bottom:-6.4,near:1,far:26}),p.updateProjectionMatrix(),r.position.set(...y([8.4,7.6,3.3],[9.8,5.4,2.4],[6.2,8.2,6.6],[6.4,7.4,7.6])),r.target.position.set(0,.4,0),r.color.set(y(16773334,16754792,9348840,16769988)),r.intensity=y(3.1,2.7,.3,1.75),r.shadow.radius=4,l.color.set(y(15331327,15123407,9410500,14673658)),l.groundColor.set(y(13806460,11959640,7033160,14464140)),l.intensity=y(.86,.74,f?1.12:.8,1.3),e.environmentIntensity=y(.34,.22,.16,.36)}else r.color.set(c?12174578:16775924),r.intensity=c?.22:1,l.intensity=c?.62:1.5,c&&(l.color.set(11187430),l.groundColor.set(9072496)),e.environmentIntensity=c?.12:.3;r.shadow.map?.dispose(),r.shadow.map=null,a.visible=!1,a.material.opacity=c===1||c===!0?.1:.24}}}function tv(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(110,70,40,.42)"),e.addColorStop(.5,"rgba(110,70,40,.2)"),e.addColorStop(1,"rgba(110,70,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Ut(new yr(.62,40),new Ne({map:new Sn(i),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.004,n.scale.y=.62,n}var{hypot:Dh,min:Ha,max:Va,abs:Uh,exp:ev}=Math,td={head:{y:1.8,rx:.795,up:.75,dn:.675,rz:.7},torso:{y:.65,rx:.47,up:.64,dn:.4,rz:.355},arm:{a:[.29,1.075,0],b:[.628,.757,.03],ra:.155,rb:.128},leg:{a:[.25,.44,0],b:[.262,.178,.025],ra:.195,rb:.172}},jf=(i,t,e,n,s,r)=>{let o=Dh(i/n,t/s,e/r),a=Dh(i/n/n,t/s/s,e/r/r);return a<1e-6?-Ha(n,s,r):o*(o-1)/a},Qf=(i,t,e,{a:n,b:s,ra:r,rb:o})=>{let a=s[0]-n[0],l=s[1]-n[1],h=s[2]-n[2],c=i-n[0],f=t-n[1],p=e-n[2],d=Va(0,Ha(1,(c*a+f*l+p*h)/(a*a+l*l+h*h)));return Dh(c-a*d,f-l*d,p-h*d)-(r+(o-r)*d)},Lh=(i,t,e)=>{let n=Va(e-Uh(i-t),0)/e;return Ha(i,t)-n*n*e*.25};function ed(i,t,e,n){let s=i.head,r=i.torso,o=Uh(t);return[jf(t,e-s.y,n,s.rx,e>s.y?s.up:s.dn,s.rz),jf(t,e-r.y,n,r.rx,e>r.y?r.up:r.dn,r.rz),Qf(o,e,n,i.arm),Qf(o,e,n,i.leg)]}function Fi(i,t,e,n){let[s,r,o,a]=ed(i,t,e,n);return Lh(Lh(Lh(r,a,.09),o,.12),s,.085)}function po(i,t,e,n,s){return s.set(Fi(i,t+.0015,e,n)-Fi(i,t-.0015,e,n),Fi(i,t,e+.0015,n)-Fi(i,t,e-.0015,n),Fi(i,t,e,n+.0015)-Fi(i,t,e,n-.0015)),s.normalize()}function nd(i,t,e){let n=1.2;for(let s=0;s<60;s++){let r=Fi(i,t,e,n);if(n-=r*.8,Uh(r)<1e-5)break}return n}var Nh=[["root",null,[0,0,0]],["hip","root",[0,.46,0]],["chest","hip",[0,.8,0]],["head","chest",[0,1.24,0]],["armL","chest",[.33,1.07,0]],["armR","chest",[-.33,1.07,0]],["legL","hip",[.245,.42,0]],["legR","hip",[-.245,.42,0]]];function id(i,t=.03){let e=[-.95,-.06,-.8],n=[Math.ceil(1.9/t),Math.ceil(2.68/t),Math.ceil(1.6/t)],s=n[0]+1,r=n[1]+1,o=new Float32Array(s*r*(n[2]+1)),a=(_,I,E)=>_+s*(I+r*E);for(let _=0;_<=n[2];_++)for(let I=0;I<r;I++)for(let E=0;E<s;E++)o[a(E,I,_)]=Fi(i,e[0]+E*t,e[1]+I*t,e[2]+_*t);let l=new Int32Array(o.length).fill(-1),h=[],c=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let _=0;_<n[2];_++)for(let I=0;I<n[1];I++)for(let E=0;E<n[0];E++){let C=[];for(let Y=0;Y<8;Y++)C.push(o[a(E+(Y&1),I+(Y>>1&1),_+(Y>>2))]);let D=0,M=0,S=0,L=0;for(let[Y,W]of c)if(C[Y]<0!=C[W]<0){let V=C[Y]/(C[Y]-C[W]);M+=(Y&1)+((W&1)-(Y&1))*V,S+=(Y>>1&1)+((W>>1&1)-(Y>>1&1))*V,L+=(Y>>2)+((W>>2)-(Y>>2))*V,D++}D&&(l[a(E,I,_)]=h.length/3,h.push(e[0]+(E+M/D)*t,e[1]+(I+S/D)*t,e[2]+(_+L/D)*t))}let f=[],p=(_,I,E,C,D)=>D?f.push(_,E,I,I,E,C):f.push(_,I,E,I,C,E);for(let _=1;_<n[2];_++)for(let I=1;I<n[1];I++)for(let E=1;E<n[0];E++){let C=o[a(E,I,_)]<0;C!==o[a(E+1,I,_)]<0&&p(l[a(E,I-1,_-1)],l[a(E,I,_-1)],l[a(E,I-1,_)],l[a(E,I,_)],!C),C!==o[a(E,I+1,_)]<0&&p(l[a(E-1,I,_-1)],l[a(E,I,_-1)],l[a(E-1,I,_)],l[a(E,I,_)],C),C!==o[a(E,I,_+1)]<0&&p(l[a(E-1,I-1,_)],l[a(E,I-1,_)],l[a(E-1,I,_)],l[a(E,I,_)],!C)}let d=h.length/3,g=new Float32Array(d*3),y=new Uint16Array(d*4),m=new Float32Array(d*4),u=new k,v=new Float64Array(8);for(let _=0;_<d;_++){let I=h[_*3],E=h[_*3+1],C=h[_*3+2];for(let N=0;N<4;N++){let U=Fi(i,I,E,C);po(i,I,E,C,u),I-=u.x*U,E-=u.y*U,C-=u.z*U}h[_*3]=I,h[_*3+1]=E,h[_*3+2]=C,po(i,I,E,C,u),g.set([u.x,u.y,u.z],_*3);let[D,M,S,L]=ed(i,I,E,C),Y=N=>ev(-Va(N,0)/.045),W=Va(0,Ha(1,(E-.42)/.45)),V=Y(M),w=I>0;v.fill(0),v[3]=Y(D),v[1]=V*(1-W),v[2]=V*W,v[w?4:5]=Y(S),v[w?6:7]=Y(L);let B=[...v.keys()].sort((N,U)=>v[U]-v[N]).slice(0,4),G=B.reduce((N,U)=>N+v[U],0);B.forEach((N,U)=>{y[_*4+U]=N,m[_*4+U]=v[N]/G})}let x=new Se;return x.setAttribute("position",new Re(new Float32Array(h),3)),x.setAttribute("normal",new Re(g,3)),x.setAttribute("skinIndex",new dr(y,4)),x.setAttribute("skinWeight",new Re(m,4)),x.setIndex(f),x}var nv=(i,t)=>[(i-83)/100,(279-t)/100],iv=3350543;function sd(i={}){let t=td,e=new Ct,n=id(t,i.cell),s={},r=Nh.map(([V,w,B])=>{let G=new no;G.name=V;let N=w?Nh.find(U=>U[0]===w)[2]:[0,0,0];return G.position.set(B[0]-N[0],B[1]-N[1],B[2]-N[2]),s[V]=G,w&&s[w].add(G),G}),o=(V,w)=>new k(V,w,nd(t,V,w)),a=V=>`vec3(${V.toArray().map(w=>w.toFixed(4))})`,l=[-1,1].map(V=>o(.47*V,1.56)),h=[];for(let V of[-1,1])for(let[w,B]of[[.541,.024],[.481,.012],[.426,.023]])h.push([o(w*V,1.572),B]);let c=new As({color:12705686,roughness:.52,clearcoat:.22,clearcoatRoughness:.36});c.onBeforeCompile=V=>{V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;
float ck(vec3 c){return 1.-smoothstep(.05,.205,length((vB-c)*vec3(.86,1.08,.86)));}
float dt(vec3 c,float r){return 1.-smoothstep(r-.004,r+.004,length(vB-c));}`).replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new oe(10474071).toArray().map(w=>w.toFixed(4))}),(1.-smoothstep(.0,.17,length(vB-vec3(0.,2.545,0.))))*.75);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new oe(15962789).toArray().map(w=>w.toFixed(4))}),.95*max(${l.map(w=>`ck(${a(w)})`).join()}));
      float w=0.;${h.map(([w,B])=>`w=max(w,dt(${a(w)},${B}));`).join("")}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.95),w);`)};let f=new Ss(n,c),p=new ya(r);f.add(s.root),f.bind(p),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,e.add(f),e.updateMatrixWorld(!0);let d=s.head,g=new k(0,1.24,0),y=V=>(V.position.sub(g),d.add(V),V),m=[];if(i.line){let V=new Ne({color:4927259,side:Je});V.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.0115;")};let w=new Ss(n,V);w.bind(p,f.bindMatrix),w.frustumCulled=!1,e.add(w),m.push(w)}let u=new As({color:iv,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),v=new Ke,x=new k,_=new k(0,0,1),I=[-1,1].map(V=>{let w=o(.328*V,1.724),B=new Ut(new si(1,28,20),u);return po(t,w.x,w.y,w.z,x),B.quaternion.copy(v.setFromUnitVectors(_,x)),B.position.copy(w).addScaledVector(x,-.006),B.scale.set(.051,.098,.026),y(B)}),E=[];for(let V=0;V<=40;V++){let w=V/20,B=w<1?0:1,G=(w-B)*Math.PI,N=(B?6.3:-6.3)-Math.cos(G)*6.3*1,U=115.2+Math.sin(G)*5,[ut,mt]=nv(83+N,U),pt=o(ut,mt);po(t,pt.x,pt.y,pt.z,x),E.push(pt.addScaledVector(x,.002))}let C=new is(E,!1,"centripetal"),D=y(new Ut(new Es(C,90,.0125,10),u));for(let V of[E[0],E.at(-1)]){let w=new Ut(new si(.0125,12,10),u);w.position.copy(V),D.add(w)}let M=new Ne({color:4927259,side:Je});M.onBeforeCompile=V=>{V.vertexShader=V.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.009;")};let S=new As({color:16777215,vertexColors:!0,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:Me}),L=new Ct;L.position.set(0,2.53,0);let Y=new Ut(new Es(new is([new k(0,-.02,0),new k(.004,.05,.004),new k(0,.115,0)]),16,.0135,10),new As({color:8830793,roughness:.5}));Y.castShadow=!0,L.add(Y);let W=[-1,1].map(V=>{let w=new Ut(sv(),S);if(w.position.set(0,.105,0),V<0&&(w.rotation.y=Math.PI),w.quaternion.premultiply(new Ke().setFromAxisAngle(new k(.87*V,.49,0),V*.95)),w.castShadow=!0,L.add(w),i.line){let B=new Ut(w.geometry,M);w.add(B),m.push(B)}return w});return y(L),{g:e,B:s,body:f,eyes:I,mouth:D,sprout:L,leaves:W,skin:c,ink:u,leafM:S,line:m,tris:n.index.count/3}}function sv(){let e=[],n=[],s=[],r=new oe(9949010),o=new oe(6925621),a=new oe;for(let f of[1,-1])for(let p=0;p<=26;p++)for(let d=0;d<=14;d++){let g=p/26,y=d/14*2-1,m=.08*Math.pow(Math.sin(Math.PI*Math.pow(g,.86)),.8)*(1-.25*g),u=Math.sqrt(Math.max(0,1-y*y)),v=.013*u*Math.min(1,Math.sin(Math.PI*Math.min(.98,g+.02))*2),x=.192*g,_=.108*Math.pow(g,.75)+.035*y*y*Math.sin(Math.PI*g),I=m*y;e.push(x-f*v*.5,_+f*v,I),a.copy(o).lerp(r,Math.min(1,Math.abs(y)*3.2+Math.max(0,g-.72)*4)),n.push(a.r,a.g,a.b)}let l=15,h=27*l;for(let f=0;f<2;f++)for(let p=0;p<26;p++)for(let d=0;d<14;d++){let g=f*h+p*l+d;f?s.push(g,g+l,g+1,g+1,g+l,g+l+1):s.push(g,g+1,g+l,g+1,g+l+1,g+l)}let c=new Se;return c.setAttribute("position",new Re(new Float32Array(e),3)),c.setAttribute("color",new Re(new Float32Array(n),3)),c.setIndex(s),c.computeVertexNormals(),c}var rd=41,Ye=()=>(rd=rd*16807%2147483647)/2147483647,Is=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Pn=(i,t=!0)=>{let e=new Sn(i);return t&&(e.colorSpace=qe),e.wrapS=e.wrapT=Ci,e.anisotropy=8,e},_i=(i,t)=>{let e=Float32Array.from({length:i*t},Ye),n=s=>s*s*(3-2*s);return(s,r)=>{let o=s*i,a=r*t,l=Math.floor(o),h=Math.floor(a),c=n(o-l),f=n(a-h),p=l%i,d=h%t,g=(p+1)%i,y=(d+1)%t;return(e[d*i+p]*(1-c)+e[d*i+g]*c)*(1-f)+(e[y*i+p]*(1-c)+e[y*i+g]*c)*f}},mo=(i,t,e)=>Is(i,t,n=>{let s=n.createImageData(i,t),r=s.data;for(let o=0,a=0;o<t;o++)for(let l=0;l<i;l++,a+=4){let h=e(l/i,o/t,l,o);r[a]=h[0],r[a+1]=h[1],r[a+2]=h[2],r[a+3]=255}n.putImageData(s,0,0)}),hd=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Oh,od,ad,Fh=()=>{if(Oh)return Oh;let i=_i(3,5),t=_i(6,60),e=_i(20,128),n=[222,176,122],s=[158,104,58];return Oh=mo(512,256,(r,o)=>{let a=.5+.5*Math.sin(6.28318*(7*o+1.7*i(r,o))),l=.42*Math.pow(a,2.2)+.34*t(r,o)+.3*e(r,o)-.1;return hd(n,s,Math.max(0,Math.min(1,l)))})},Bh=()=>od??(od=(()=>{let i=_i(9,9);return Pn(mo(256,256,(t,e,n,s)=>{let r=n>>2,o=s>>2,a=r+o&1,l=Math.sin(a?(n%4+.5)/4*Math.PI:(s%4+.5)/4*Math.PI),h=210+34*l+8*i(t,e)-4;return[h,h,h]}))})()),ld=()=>ad??(ad=(()=>{let i=_i(7,7),t=_i(40,40),e=_i(128,128);return Pn(mo(256,256,(n,s)=>{let r=228+12*i(n,s)+8*t(n,s)+7*e(n,s);return[r,r,r]}))})()),cd,kh=()=>cd??(cd=(()=>{let i=_i(4,4),t=_i(24,24),e=_i(110,110);return mo(256,256,(n,s)=>hd([240,186,112],[204,134,62],Math.max(0,Math.min(1,.55*i(n,s)+.25*t(n,s)+.3*e(n,s)-.08))))})()),zh={},Bi=(i,t)=>zh[i]??(zh[i]=t()),ss=(i,t)=>{let e=new mn(i);return e.userData.uv=t,e},ye={wood:()=>Bi("wood",()=>{let i=Pn(Fh());return ss({map:i,bumpMap:i,bumpScale:.7,roughness:.55},[1.3,.55])}),dark:()=>Bi("dark",()=>{let i=Pn(Fh());return ss({map:i,bumpMap:i,bumpScale:.7,roughness:.65,color:9662810},[1.3,.55])}),cloth:i=>Bi("cloth"+i,()=>ss({map:Bh(),bumpMap:Bh(),bumpScale:.8,roughness:.96,color:i},[.42,.42])),plaid:()=>Bi("plaid",()=>ss({map:Pn(Is(128,128,(i,t,e)=>{i.fillStyle="#efe5cd",i.fillRect(0,0,t,e),i.fillStyle="#7f9159",i.globalAlpha=.5;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)})),bumpMap:Bh(),bumpScale:.7,roughness:.96},[.3,.3])),wall:()=>Bi("wall",()=>ss({map:ld(),bumpMap:ld(),bumpScale:.8,roughness:.95,color:15983302},[1.7,1.7])),floor:()=>Bi("floor",()=>{let i=Pn(Is(2048,2048,(t,e,n)=>{let r=n/13,o=Fh();for(let a=0;a<13;a++){let l=Ye()*e,h=560+Ye()*240,c=560+Ye()*240,f=[[0,h],[h,c],[h+c,e-h-c]].map(([p,d])=>[(p+l)%e,d]);for(let[p,d]of f){let g=Ye()*160,y=Ye()*120,m=["#7a4b22","#f7dcae","#a4683a","#5e3a1e"][Ye()*4|0],u=.06+Ye()*.13;for(let v of p+d>e?[p,p-e]:[p])t.save(),t.beginPath(),t.rect(v,a*r,d,r),t.clip(),t.drawImage(o,y,g,390,90,v,a*r,d,r),t.fillStyle=m,t.globalAlpha=u,t.fillRect(v,a*r,d,r),t.restore(),t.strokeStyle="#4d2e16",t.globalAlpha=.75,t.lineWidth=3,t.strokeRect(v,a*r,d,r),t.globalAlpha=1}}}));return ss({map:i,bumpMap:i,bumpScale:1.1,roughness:.5})}),rug:()=>Bi("rug",()=>{let i=Pn(Is(1024,1024,(t,e)=>{t.fillStyle="#8d6537",t.fillRect(0,0,e,e),t.lineCap="round";for(let n=6;n<512;n+=12){let s=Math.max(6,Math.round(n*6.283/17)),r=n>424&&n<452;for(let o=0;o<s;o++){let a=o/s*6.283+n*.31,l=Ye();t.strokeStyle=r?l<.5?"#f3e6ca":"#e6d5b2":["#cfa066","#c4935a","#d8ad76","#bb8a50"][l*4|0],t.lineWidth=9,t.beginPath(),t.moveTo(512+Math.cos(a)*(n-3),512+Math.sin(a)*(n-3));let h=a+6.283/s*.72;t.lineTo(512+Math.cos(h)*(n+3),512+Math.sin(h)*(n+3)),t.stroke()}}}));return ss({map:i,bumpMap:i,bumpScale:1.4,roughness:1})}),basket:()=>Bi("basket",()=>{let i=Pn(Is(256,256,(t,e,n)=>{t.fillStyle="#7a4c20",t.fillRect(0,0,e,n);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=(s&1)*16,a=t.createLinearGradient(0,s*32,0,s*32+32);a.addColorStop(0,"#a8743a"),a.addColorStop(.45,"#dcae70"),a.addColorStop(1,"#96642f"),t.fillStyle=a,t.beginPath(),t.ellipse(r*32+o+(o?0:16),s*32+16,17,13,0,0,7),t.fill()}}));return ss({map:i,bumpMap:i,bumpScale:2.5,roughness:.85})})};function ud(i,[t,e]){i=i.index?i.toNonIndexed():i,i.computeBoundingBox();let n=i.boundingBox,s=[n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z],r=i.attributes.position,o=i.attributes.normal,a=i.attributes.uv,l=Ye(),h=Ye();if(!a)return i;let c=f=>[r.getX(f),r.getY(f),r.getZ(f)];for(let f=0;f<r.count;f+=3){let p=[0,0,0];for(let u=0;u<3;u++)p[0]+=o.getX(f+u),p[1]+=o.getY(f+u),p[2]+=o.getZ(f+u);let d=p.map(Math.abs),g=d[0]>d[1]&&d[0]>d[2]?0:d[1]>d[2]?1:2,[y,m]=[[2,1],[0,2],[0,1]][g];s[m]>s[y]&&([y,m]=[m,y]);for(let u=0;u<3;u++){let v=c(f+u);a.setXY(f+u,v[y]/t+l,v[m]/e+h)}}return i}function se(i,t,e=!1,n=.42,s=.22){let r=i+s*2,o=t+s*2,a=mo(64,64,()=>[0,0,0]),l=a.getContext("2d"),h=l.getImageData(0,0,64,64);for(let f=0,p=0;f<64;f++)for(let d=0;d<64;d++,p+=4){let g=Math.abs((d+.5)/64-.5)*r,y=Math.abs((f+.5)/64-.5)*o,m=e?(Math.hypot(g/(i/2),y/(t/2))-1)*Math.min(i,t)/2:Math.hypot(Math.max(0,g-i/2+.06),Math.max(0,y-t/2+.06))-.06,u=Math.max(0,Math.min(1,1-(m+.05)/(s+.05)));h.data[p]=52,h.data[p+1]=30,h.data[p+2]=16,h.data[p+3]=255*n*u*u*(3-2*u)}l.putImageData(h,0,0);let c=new Ut(new je(r,o),new Ne({map:Pn(a),transparent:!0,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.y=.005,c.renderOrder=2,c}var Er=i=>Bi("sky"+ +i,()=>{let t=+i==1,e=i<0,n=!t&&i>0;return Pn(Is(384,384,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o),l=(h,c,f,p,d)=>{let g=s.createRadialGradient(h,c,0,h,c,f);g.addColorStop(0,`rgba(${p},${d})`),g.addColorStop(.55,`rgba(${p},${d*.55})`),g.addColorStop(1,`rgba(${p},0)`),s.fillStyle=g,s.fillRect(h-f,c-f,f*2,f*2)};if((t?["#141d3b","#2f3c66","#4b4f78"]:n?["#8f8fc0","#f0a98a","#ffd699"]:e?["#a9cfee","#f3dcd0","#ffeec2"]:["#6fb4e6","#a9d6f0","#e6f3f6"]).forEach((h,c)=>a.addColorStop(c/2,h)),s.fillStyle=a,s.fillRect(0,0,r,o),t){for(let h=0;h<46;h++)l(Ye()*r,Ye()*o*.7,1.5+Ye()*2.5,"255,246,220",.5+Ye()*.5);l(270,86,70,"255,240,200",.35),s.fillStyle="#fff3cf",s.beginPath(),s.arc(270,86,20,0,7),s.fill()}else if(n){l(268,250,120,"255,236,180",.75),l(268,250,34,"255,250,225",1);for(let[h,c,f]of[[70,110,40],[120,100,52],[176,112,36],[290,70,34],[330,78,42]])l(h,c,f,"255,196,170",.7)}else if(e){l(120,196,150,"255,240,190",.9),l(120,196,40,"255,253,236",1);for(let[h,c,f]of[[236,92,38],[278,82,48],[326,96,36],[60,70,30],[96,62,34]])l(h,c,f,"255,246,240",.8)}else for(let[h,c,f]of[[70,96,46],[112,84,58],[158,100,44],[250,176,40],[292,166,54],[336,180,40]])l(h,c,f,"255,255,255",.85);for(let h=0;h<70;h++)l(Ye()*r,o-Ye()*Ye()*120+6,14+Ye()*22,t?"24,38,44":e?["142,168,104","168,186,120","120,150,92"][Ye()*3|0]:n?["120,92,72","142,108,74","98,82,74"][Ye()*3|0]:["108,140,78","134,164,92","88,122,66"][Ye()*3|0],.5)}))});function go(i){let t=Is(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,205,130,.55)"),s.addColorStop(.35,"rgba(255,180,95,.2)"),s.addColorStop(1,"rgba(255,170,80,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}),e=new ns(new Ui({map:Pn(t),blending:Ri,depthWrite:!1,transparent:!0}));return e.scale.setScalar(i),e}var{sin:oi,cos:In,PI:cn,round:fd,max:dd}=Math,pd=({bed:i,pad:t,desk:e,flowers:n,put:s,box:r,turn:o,tube:a,ball:l,star:h,mat:c,col:f,tex:p,cup1:d,lampOn:g,hang:y,picture:m})=>{let u=O=>ye.cloth(O),v="#f2a3ae",x="#fff3dd",_="#a5d6cb",I="#834e34",E=()=>c("bis",()=>{let O=Pn(kh());return{map:O,bumpMap:O,bumpScale:1.2,roughness:.82,userData:{uv:[1.1,1.1]}}}),C=()=>f(I,.36),D=()=>f("#653b28",.6),M=()=>f(v,.7),S=()=>f(x,.55),L=()=>f(_,.5),Y=()=>f("#a8662f",.95),W=(O,K,J,H,X=.17,T=[],nt=.022)=>{let Z=new gi,ft=O/2-nt,gt=K/2-nt,Lt=dd(2,fd(O/X)),q=dd(2,fd(K/X)),A=X*.16,b=0,F=(St,vt,Et,Rt,bt)=>{let Ft=(Et-St)/bt,Wt=(Rt-vt)/bt,Yt=Math.hypot(Ft,Wt),Xt=Wt/Yt*A*2,ee=-Ft/Yt*A*2;for(let ne=0;ne<bt;ne++){let le=St+Ft*ne,it=vt+Wt*ne;b++||Z.moveTo(le,it),Z.quadraticCurveTo(le+Ft/2+Xt,it+Wt/2+ee,le+Ft,it+Wt)}},at=ft-A,ot=gt-A;F(-at,-ot,at,-ot,Lt),F(at,-ot,at,ot,q),F(at,ot,-at,ot,Lt),F(-at,ot,-at,-ot,q);for(let[St,vt,Et,Rt]of T){let bt=new _r;bt.moveTo(St,vt),bt.lineTo(St,Rt),bt.lineTo(Et,Rt),bt.lineTo(Et,vt),bt.closePath(),Z.holes.push(bt)}let tt=new Ni(Z,{depth:J-nt*2,bevelEnabled:!0,bevelSize:nt,bevelThickness:nt,bevelSegments:3,curveSegments:6});return tt.translate(0,0,-(J-nt*2)/2),new Ut(tt,H)},V=(O,K,J,H=22,X=.02)=>{let T=new gi,nt=H*8;for(let ft=0;ft<=nt;ft++){let gt=ft/nt*2*cn,Lt=(O-X)*(1-.035*(1-Math.abs(In(gt*H/2))));ft?T.lineTo(In(gt)*Lt,oi(gt)*Lt):T.moveTo(In(gt)*Lt,oi(gt)*Lt)}let Z=new Ni(T,{depth:K-X*2,bevelEnabled:!0,bevelSize:X,bevelThickness:X,bevelSegments:3});return Z.translate(0,0,X),Z.rotateX(-cn/2),new Ut(Z,J)},w=(O,K,J,H=.013)=>{for(let X of K){let T=l(H,Y(),8);T.scale.set(...J),s(O,T,...X,{ns:1})}},B=(O,K,J=S(),H=7,X=.13)=>{let T=o([[0,0],[O*.82,0,O*.1],[O,K*.13,O*.2],[O*.86,K*.36,O*.2],[O*.58,K*.6,O*.1],[O*.24,K*.86,O*.1],[O*.05,K,O*.02],[0,K]],J,56),nt=T.geometry.attributes.position;for(let Z=0;Z<nt.count;Z++){let ft=nt.getX(Z),gt=nt.getY(Z),Lt=nt.getZ(Z),q=gt/K,A=1+X*Math.min(1,q*6)*In(H*(Math.atan2(Lt,ft)+q*2.1));nt.setXYZ(Z,ft*A,gt,Lt*A)}return T.geometry.computeVertexNormals(),T},G=(O,K,J=22,H=.045)=>{let X=o(O,K,J*4),T=X.geometry.attributes.position;for(let nt=0;nt<T.count;nt++){let Z=T.getX(nt),ft=T.getZ(nt),gt=1+H*In(J*Math.atan2(ft,Z));T.setX(nt,Z*gt),T.setZ(nt,ft*gt)}return X.geometry.computeVertexNormals(),X},N=(O,K,J,H,X)=>c("st"+O,()=>({roughness:.35,map:p(128,128,(T,nt,Z)=>{T.fillStyle=K,T.fillRect(0,0,nt,Z),T.fillStyle=J;for(let ft of[-nt,0,nt])T.beginPath(),T.moveTo(ft,0),T.lineTo(ft+nt/2,0),T.lineTo(ft+nt*1.5,Z),T.lineTo(ft+nt,Z),T.fill()},H,X)})),U=(O,K,J,H,X)=>c("sw"+O,()=>({roughness:.32,map:p(256,256,(T,nt)=>{T.fillStyle=K,T.fillRect(0,0,nt,nt),T.fillStyle=J;for(let Z=0;Z<H;Z++){T.beginPath();for(let ft of[0,1])for(let gt=0;gt<=60;gt++){let Lt=(ft?60-gt:gt)/60,q=(Z+ft*.5)/H*2*cn+Lt*X*2*cn;T.lineTo(128+In(q)*Lt*132,128+oi(q)*Lt*132)}T.fill()}})})),ut=O=>{let K=O.geometry.attributes.uv,J=O.geometry.attributes.position;O.geometry.computeBoundingBox();let H=O.geometry.boundingBox,X=H.max.x-H.min.x,T=H.max.z-H.min.z;for(let nt=0;nt<K.count;nt++)K.setXY(nt,(J.getX(nt)-H.min.x)/X,(J.getZ(nt)-H.min.z)/T);return O},mt=(O,K,J,H,X,T,nt=0)=>{let Z=new Ct;Z.position.set(K,J,H),Z.rotation.y=nt,Z.scale.setScalar(X);for(let gt of[-1,1]){let Lt=l(1,T,14);Lt.scale.set(.52,.34,.17),s(Z,Lt,gt*.5,.06,0,{r:[0,0,gt*.35]});let q=r(.17,.62,.08,.04,T);s(Z,q,gt*.24,-.42,0,{r:[0,0,gt*.36]})}let ft=l(.2,T,12);s(Z,ft,0,0,.06),O.add(Z)},pt=(O,K,J,H,X,T,nt,Z=S())=>{let ft=f(nt,.7);s(O,o([[0,0],[X*.8,0,X*.2],[X,T*.2,X*.12],[X*.96,T*.36],[0,T*.36]],ft,36),K,J,H),s(O,o([[0,T*.34],[X*.93,T*.34,X*.03],[X*.93,T*.6,X*.03],[0,T*.6]],Z,36),K,J,H),s(O,o([[0,T*.58],[X*.96,T*.58],[X,T*.74,X*.12],[X*.8,T,X*.3],[0,T]],ft,36),K,J,H)},Mt=(O,K,J,H,X,T)=>{s(O,G([[0,0],[X*.62,0,X*.05],[X*.86,X*.95],[0,X*.95]],f(T,.7),16,.06),K,J,H),s(O,B(X*.98,X*1.25),K,J+X*.88,H),[["#e8697f",.5,.9],[_,.45,3],["#f4c65a",.75,5]].forEach(([nt,Z,ft])=>s(O,l(X*.07,f(nt,.4),8),K+In(ft)*X*(1.02-Z),J+X*(.95+Z),H+oi(ft)*X*(1.02-Z),{ns:1}))},rt=()=>c("glass",()=>({color:16777215,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1,side:Me})),yt=(O,K,J,H,X)=>{[[-.05,.045,.02,"#f4a7b4"],[.05,.045,.03,"#f8d774"],[0,.045,-.05,_],[0,.115,.045,"#f8d774"],[-.055,.115,-.02,_],[.055,.12,-.02,"#f4a7b4"],[0,.05,.075,"#fbeedd"]].forEach(([nt,Z,ft,gt],Lt)=>{let q=h(.047,.022,f(gt,.45));s(O,q,K+nt*X,J+Z*X,H+ft*X,{r:[Lt*.7,Lt*1.1,Lt*.5],ns:1}),q.scale.setScalar(X)});let T=o([[.085,0,.02],[.125,.05,.05],[.125,.15,.05],[.088,.195,.01],[.095,.21]].map(nt=>nt.map(Z=>Z*X)),rt(),32);s(O,T,K,J,H,{ns:1}),T.receiveShadow=!1,T.renderOrder=3,s(O,o([[0,.2],[.102,.2,.006],[.102,.222,.01],[.05,.245,.01],[0,.247]].map(nt=>nt.map(Z=>Z*X)),f("#dfe7e6",.25),28),K,J,H),s(O,l(.026*X,f("#dfe7e6",.25),12),K,J+.265*X,H)},It=(O,K,J,H,X)=>{let T=l(1,f("#d9363c",.3),14);T.scale.set(X*.82,X*1.05,X*.82),s(O,T,K,J,H)},ht=(O,K,J,H,X,T,nt,Z)=>{s(O,r(K,J,H,.014,C()),X,T,nt);let ft=J>K,gt=(ft?J:K)/Z;for(let Lt=0;Lt<Z;Lt++){let q=-(ft?J:K)/2+gt*(Lt+.5);s(O,r((ft?K:gt)-.026,(ft?gt:J)-.026,.03,.014,C()),X+(ft?0:q),T+(ft?q:0),nt+H/2)}},Pt={sofa(){let O=new Ct;O.add(se(2.3,.95,!1,.6));for(let H of[-.85,.85])for(let X of[-.3,.3])s(O,r(.15,.13,.15,.03,C()),H,.065,X);s(O,r(2.1,.12,.88,.045,E()),0,.17,0);let K=W(2,.9,.24,E(),.19);s(O,K,0,.68,-.3,{r:[-.1,0,0]});let J=new Ct;J.position.set(0,.68,-.3),J.rotation.x=-.1;for(let H of[.2,.32])for(let X=-3;X<=3;X++)w(J,[[X*.24+(H>.3?0:.12)*(X<3?1:0),H,.118]],[1,1,.35],.016);O.add(J);for(let H of[-1,1]){let X=o([[0,-.45],[.2,-.45,.03],[.2,.45,.03],[0,.45]],M(),40);X.scale.set(1,1,1.24),s(O,X,H*1,.475,.02,{r:[cn/2,0,0]});for(let T of[-1,1]){let nt=o([[0,0],[.178,0],[.17,.012],[0,.016]],U("roll",v,x,1,2.1),40);ut(nt),nt.scale.set(1,1,1.24),s(O,nt,H*1,.475,.02+T*.449,{r:[T*cn/2,0,0],ns:1})}}for(let H of[-.4,.4])s(O,r(.79,.2,.68,.085,M()),H,.37,.1);s(O,r(1.56,.05,.6,.02,S()),0,.265,.12);for(let H of[-1,1]){let X=B(.235,.33);X.scale.z=.72,s(O,X,H*.56,.455,-0,{r:[-.1,H*.4,0]})}return O},table(){let O=new Ct;O.add(se(.68,.68,!0,.55));let K=o([[0,0],[.32,0,.03],[.34,.045,.03],[.29,.1,.05],[0,.115]],c("mintw",()=>({roughness:.4,map:p(256,256,(J,H)=>{for(let X=0;X<12;X++)J.fillStyle=X&1?x:_,J.beginPath(),J.moveTo(128,128),J.arc(128,128,190,X/12*2*cn,(X+1)/12*2*cn),J.fill()})})),56);return ut(K),s(O,K,0,0,0),s(O,o([[0,.1],[.088,.1],[.088,.54],[0,.54]],N("cane",x,"#ee8d9b",2,1.6),36),0,0,0),s(O,V(.57,.075,E(),26),0,.535,0),w(O,[[0,0],...Array.from({length:6},(J,H)=>[In(H*cn/3)*.21,oi(H*cn/3)*.21]),...Array.from({length:10},(J,H)=>[In(H*cn/5+.3)*.41,oi(H*cn/5+.3)*.41])].map(([J,H])=>[J,.609,H]),[1,.35,1],.014),O},snack(){let O=new Ct;s(O,o([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],L()),0,0,0);let K=new Ct;K.userData.live=!0,Pt.mug(K),K.position.set(-.1,.018,.02),O.add(K),O.userData.cup=K,s(O,G([[0,0],[.074,0,.01],[.104,.062,.006],[.094,.066],[0,.055]],E(),20,.05),.115,.018,0),s(O,o([[0,0],[.088,0,.01],[.06,.03,.02],[0,.035]],S(),28),.115,.072,0);for(let J=0;J<5;J++){let H=J/5*2*cn+.3;It(O,.115+In(H)*.052,.115,oi(H)*.052,.036)}return s(O,B(.036,.06,S(),6),.115,.125,0),O},mug(O,K=0){s(O,o([[0,0],[.058,0,.015],[.08,.03,.03],[.08,.125,.008],[.069,.125,.008],[.064,.1],[0,.1]],L(),32),0,K,0),s(O,new Ut(new He(.037,.012,8,20),L()),.085,K+.065,0);let J=o([[0,.103],[.066,.103]],f("#5b3216",.3),24);J.material.side=Me,s(O,J,0,K,0,{ns:1});for(let[X,T,nt]of[[-.02,.01,.4],[.024,-.012,1.2],[.012,.032,2]])s(O,r(.03,.022,.03,.009,f("#fffaf0",.8)),X,K+.108,T,{r:[0,nt,0],ns:1});let H=new gi;H.moveTo(0,-.022),H.bezierCurveTo(-.045,.008,-.022,.036,0,.014),H.bezierCurveTo(.022,.036,.045,.008,0,-.022),s(O,new Ut(new Ni(H,{depth:.004,bevelEnabled:!1}),S()),0,K+.068,.0785,{ns:1})},shelf(){let O=new Ct,K=.98,J=1.95,H=.4;O.add(se(1,.42,!1,.6)),s(O,r(K,J,.05,.02,D()),0,J/2+.08,-H/2+.03);for(let X of[-1,1])ht(O,.09,J,H-.02,X*(K/2-.045),J/2+.08,-.01,6);for(let X of[.13,.76,1.38,J+.04])ht(O,K-.18,.085,H-.02,0,X,-.01,3);for(let X of[-.36,.36])s(O,r(.13,.1,.22,.03,C()),X,.05,.03);return yt(O,-.19,1.425,.02,1.35),yt(O,.19,1.425,.02,1.35),[[-.27,[v,v,v]],[0,["#f8e3ae","#f8e3ae"]],[.27,[_,_,_]]].forEach(([X,T])=>T.forEach((nt,Z)=>pt(O,X+(Z&1?.008:-.006),.805+Z*.108,.02,.115,.105,nt))),Mt(O,-.2,.175,.02,.155,v),Mt(O,.2,.175,.02,.155,_),O},window(O){let K=new Ct,J=1.45,H=1.5,X=m(O,1)||null,T=new Ut(new je(J-.1,H-.1),new Ne({map:X||Er(!1),toneMapped:!1}));T.position.set(0,H/2,.012),K.add(T),Pt.view(K,T,X),s(K,W(J+.1,H+.1,.13,E(),.15,[[-.595,-.61,-.035,-.035],[.035,-.61,.595,-.035],[-.595,.035,-.035,.61],[.035,.035,.595,.61]]),0,H/2,.055);for(let nt=0;nt<9;nt++){let Z=-.62+nt*.155;w(K,[[Z,.075,.122],[Z,H-.075,.122]],[1,1,.4],.012),nt&&nt<8&&w(K,[[-.66,H/2+Z,.122],[.66,H/2+Z,.122]],[1,1,.4],.012)}return s(K,r(J+.22,.045,.26,.018,E()),0,-.075,.1),s(K,r(J+.19,.035,.24,.014,M()),0,-.04,.1),s(K,r(J+.22,.045,.26,.018,E()),0,-.005,.1),K},view(O,K,J){O.userData.real=!0;let H=J?.userData.lit;O.userData.night=X=>{H?K.material.color.set(X===1?16777215:X>0?16772852:15922431):J?K.material.color.set(X===1?4872844:X>0?16763296:X<0?16772829:16777215):K.material.map=Er(X)}},frame(O){let K=new Ct,J=se(.8,1,!1,.3,.09);J.rotation.set(0,0,0),J.position.set(.02,-.04,.004),K.add(J);let H=new Ut(new je(.62,.82),new mn({roughness:.9,map:m(O)}));H.position.z=.03,H.receiveShadow=!0,K.add(H);for(let X of[-1,1])ht(K,.115,1,.06,X*.3425,0,.035,4);for(let X of[-1,1])ht(K,.57,.115,.06,0,X*.4425,.035,3);return K},lamp(){let O=new Ct,K=f("#e9b04c",.35);O.add(se(.4,.4,!0,.55,.14)),s(O,V(.215,.05,E(),14),0,0,0),w(O,[0,1,2,3,4,5].map(X=>[In(X*1.047)*.13,.049,oi(X*1.047)*.13]),[1,.35,1],.011),s(O,o([[0,.05],[.05,.05,.01],[.05,.1,.01],[.03,.12],[0,.12]],K,24),0,0,0),s(O,o([[0,.1],[.027,.1],[.027,1.42],[0,1.42]],C(),20),0,0,0);let J=G([[.275,1.37],[.255,1.41,.01],[.165,1.74,.02],[.15,1.74],[.24,1.41],[.262,1.37],[.275,1.37]],f("#f7a9b4",.8).clone(),18,.05);s(O,J,0,0,0),J.userData.live=!0,J.material.side=Me;let H=new Ut(new He(.272,.016,8,48),E());return s(O,H,0,1.375,0,{r:[cn/2,0,0],ns:1}),s(O,B(.185,.19,S(),6,.1),0,1.715,0,{ns:1}),s(O,l(.05,f("#d9363c",.25),18),0,1.925,0,{ns:1}),s(O,a([[0,1.965,0],[.012,2.02,0],[.05,2.06,0]],.0065,D(),8),0,0,0,{ns:1}),s(O,a([[.16,1.4,.12],[.16,1.24,.12]],.005,K,2),0,0,0,{ns:1}),s(O,l(.02,K,12),.16,1.225,.12,{ns:1}),g(O,J,1),O},plant(){let O=new Ct;O.add(se(.44,.44,!0,.6)),s(O,G([[0,0],[.155,0,.02],[.225,.36],[.2,.36],[0,.34]],M(),20,.05),0,0,0);for(let K=0;K<13;K++){let J=K/13*2*cn,H=l(.052,S(),12);H.scale.y=.85,s(O,H,In(J)*.195,.375,oi(J)*.195)}s(O,o([[0,.36],[.17,.36],[.1,.385],[0,.39]],D(),28),0,0,0),mt(O,0,.25,.235,.105,L());for(let[K,J,H,X,T,nt,Z]of[[0,1.24,0,.215,v,x,"p"],[-.21,.92,.05,.145,_,x,"m"],[.21,.92,.05,.145,"#f3b25e",x,"o"]]){s(O,a([[K*.15,.36,H*.4],[K*.5,.36+(J-.36)*.5,H],[K,J,H]],.013,C(),12));let ft=o([[0,-.032],[X*.8,-.03,.02],[X,0,.03],[X*.8,.03,.02],[0,.032]],U(Z,T,nt,Z==="p"?5:4,.55),44);ut(ft),s(O,ft,K,J,H,{r:[cn/2,0,0]})}for(let K of[-1,1]){let J=l(1,L(),18);J.scale.set(.155,.022,.072),s(O,J,K*.165,.53,.07,{r:[.35,0,K*.55]})}return O},rug(){let O=new Ct,K=p(1024,1024,(T,nt)=>{T.fillStyle="#fff4e6",T.fillRect(0,0,nt,nt);let Z=512;T.strokeStyle="#efa5ae",T.lineWidth=7,T.setLineDash([26,16]),T.beginPath(),T.arc(Z,Z,462,0,7),T.stroke(),T.setLineDash([]),T.save(),T.beginPath(),T.arc(Z,Z,428,0,7),T.clip(),T.fillStyle="#efb96f",T.fillRect(0,0,nt,nt);for(let ft=0;ft<14;ft++)for(let gt=0;gt<14;gt++){let Lt=ft*76-20,q=gt*76-20,A=T.createLinearGradient(Lt,q,Lt+64,q+64);A.addColorStop(0,"#c98645"),A.addColorStop(.35,"#dda058"),A.addColorStop(1,"#e8b06a"),T.fillStyle=A,T.beginPath(),T.roundRect(Lt+8,q+8,60,60,10),T.fill()}T.restore(),T.strokeStyle="#c88543",T.lineWidth=10,T.beginPath(),T.arc(Z,Z,428,0,7),T.stroke()}),J=c("waffle",()=>({map:K,bumpMap:K,bumpScale:2.2,roughness:.9})),H=o([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],J,176);ut(H);let X=H.geometry.attributes.position;for(let T=0;T<X.count;T++){let nt=X.getX(T),Z=X.getZ(T);if(Math.hypot(nt,Z)>.5){let gt=1-.022*(1-Math.abs(In(Math.atan2(Z,nt)*22)));X.setX(T,nt*gt),X.setZ(T,Z*gt)}}return H.geometry.computeVertexNormals(),s(O,H,0,0,0,{ns:1}),H.scale.set(1.5,1,1.05),O.add(se(3,2.1,!0,.4,.1)),O},trophy(){let O=new Ct,K=se(1.5,.16,!1,.34,.12);K.rotation.set(0,0,0),K.position.set(0,-.05,.004),O.add(K),s(O,r(1.55,.034,.3,.012,E()),0,.026,.15),s(O,r(1.52,.03,.285,.012,M()),0,-.004,.15),s(O,r(1.55,.034,.3,.012,E()),0,-.034,.15);for(let J of[-.55,.55])s(O,r(.06,.14,.18,.02,C()),J,-.11,.1);return d(O,-.48,1.12),d(O,-.02,.82),yt(O,.48,.042,.16,1.25),O},mobile(){let O=N("bar",x,I,7,1),K=[[v,0],[x,1],[_,2]];return y(O,(J,H,X)=>{let T=K[X][0],nt=f(T,.6);s(J,r(.052,H-.14,.01,.004,nt),0,-(H-.14)/2,0),mt(J,0,-H+.17,.028,.075,nt),s(J,h(.155,.046,E()),0,-H,0),s(J,h(.128,.052,nt),0,-H,.004);for(let Z=0;Z<5;Z++){let ft=Z/5*2*cn;s(J,l(.0095,f("#fffaf0",.5),8),oi(ft)*.082,-H+In(ft)*.082,.044,{ns:1})}})},cushion(O){pt(O,-.24,.024,-.04,.31,.205,v),mt(O,-.03999999999999998,.115,.19499999999999998,.085,L(),.7)},nook:["#f7d3d2","#fff4e6"],stool:[15901614,10868427],wall:()=>c("wallsw",()=>({roughness:.93,map:p(512,1024,(O,K,J)=>{let H=J*.7;O.fillStyle="#fdeeeb",O.fillRect(0,0,K,J),O.fillStyle="#fbe6e3",O.fillRect(0,0,K/2,J),O.fillStyle="#f1cdc7",O.fillRect(0,H,K,J-H),O.strokeStyle="#e2b2aa",O.lineWidth=5;for(let T of[0,1])O.beginPath(),O.roundRect(T*256+26,H+72,204,J-H-150,10),O.stroke();let X=(T,nt)=>{O.fillStyle=nt,O.beginPath(),O.moveTo(0,H-20+T),O.lineTo(K,H-20+T),O.lineTo(K,H+14+T);for(let Z=7;Z>=0;Z--)O.arc(Z*64+32,H+14+T,32,0,cn);O.fill()};X(7,"rgba(150,80,70,.22)"),X(0,"#fff9ef")})})),floor:()=>c("floorsw",()=>{let O=kh(),K=p(1024,1024,(J,H,X)=>{let nt=H/8;for(let Z=0;Z<8;Z++)for(let ft=0;ft<8;ft++){let gt=(Z*37+ft*61)%7/7;J.drawImage(O,Z*53%116,ft*71%116,140,140,Z*nt,ft*nt,nt,nt),J.fillStyle="#fff0cc",J.globalAlpha=.3+gt*.16,J.fillRect(Z*nt,ft*nt,nt,nt),J.globalAlpha=1,J.strokeStyle="#c08345",J.lineWidth=5,J.strokeRect(Z*nt,ft*nt,nt,nt),J.strokeStyle="rgba(255,236,190,.55)",J.lineWidth=2,J.strokeRect(Z*nt+5,ft*nt+5,nt-10,nt-10),J.fillStyle="#b06f36";for(let Lt of[.3,.7])for(let q of[.3,.7])J.beginPath(),J.arc((Z+Lt)*nt,(ft+q)*nt,4.5,0,7),J.fill()}});return{map:K,bumpMap:K,bumpScale:1,roughness:.72}}),skirt:C,stoolLeg:S,desk:()=>e({id:"sw",wood:E(),leg:N("cane",x,"#ee8d9b",2,1.6),body:f("#fbdfe2",.45),mic:L(),gold:M(),knob:f("#d9363c",.3),keys:["#f2b9c1","#fff3dd","#fffaf4"],mug:O=>Pt.mug(O),screen(O,K,J){let H=O.createLinearGradient(0,0,0,J);H.addColorStop(0,"#fbd3dc"),H.addColorStop(1,"#fff3dd"),O.fillStyle=H,O.fillRect(0,0,K,J);let X=(T,nt,Z,ft,gt)=>{O.fillStyle=T,O.beginPath(),O.ellipse(nt,Z,ft,gt,0,0,7),O.fill()};X("#a5d6cb",110,250,190,84),X("#f2a3ae",310,256,170,74);for(let[T,nt,Z]of[[250,62,1],[322,40,.7]])X("#fff",T,nt,28*Z,18*Z),X("#fff",T+24*Z,nt+5*Z,20*Z,13*Z),X("#fff",T-24*Z,nt+6*Z,18*Z,12*Z);O.fillStyle="rgba(255,255,255,.9)",O.beginPath(),O.roundRect(22,24,112,120,12),O.fill(),["#f2a3ae","#7cc3b4","#f4c65a","#f2a3ae"].forEach((T,nt)=>{O.fillStyle=T,O.beginPath(),O.roundRect(36,42+nt*25,[84,60,74,48][nt],9,4),O.fill()})}}),bed(){let O=u(16775922);return i({frame:C(),leg:M(),quilt:u(16035515),fold:u(16774112),linen:O,pillow:O,puff:.02,head(K){s(K,W(1.24,.74,.1,E(),.155),0,.7,-.93),w(K,[-.42,-.21,0,.21,.42].flatMap(J=>[[J,.92,-.876],[J,.72,-.876]]),[1,1,.35],.016);for(let J=0;J<7;J++)s(K,B(.095,.125),-.51+J*.17,1.045,-.93);for(let J of[1,3,5])It(K,-.51+J*.17,1.185,-.93,.045)},foot(K){s(K,W(1.22,.3,.08,E(),.152),0,.42,.94)},extra(K){pt(K,.2,.56,-.44,.17,.12,_);let J=t(.34,.28,.14,u(16774112));s(K,J,-.22,.61,-.44,{r:[-1.05,0,-.15]})}})},chair(){let O=new Ct,K=S();O.add(se(.44,.44,!0,.5,.16));for(let X of[-1,1])for(let T of[-1,1])s(O,a([[X*.2,0,T*.2],[X*.15,.36,T*.15]],.023,K,4));pt(O,0,.335,0,.238,.177,v);for(let X of[-.1,.1])s(O,a([[X,.42,.19],[X*1.1,.66,.245]],.018,K,4));let J=new gi;J.moveTo(0,-.15),J.bezierCurveTo(-.1,-.07,-.215,0,-.215,.095),J.bezierCurveTo(-.215,.2,-.06,.215,0,.115),J.bezierCurveTo(.06,.215,.215,.2,.215,.095),J.bezierCurveTo(.215,0,.1,-.07,0,-.15);let H=new Ni(J,{depth:.03,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:4,curveSegments:16});return H.translate(0,0,-.015),s(O,new Ut(H,M()),0,.735,.255,{r:[.16,0,0]}),O},chest(){let O=new Ct,K=1.42,J=.5,H=.42;O.add(se(K,H,!1,.6));for(let nt of[-1,1])for(let Z of[-1,1])s(O,o([[0,0],[.036,0,.01],[.05,.13],[0,.13]],M(),16),nt*(K/2-.1),0,Z*(H/2-.08));s(O,r(K,J,H,.05,D()),0,.12+J/2,0),s(O,r(K+.05,.075,H+.05,.035,S()),0,.12+J+.002,0);for(let nt=0;nt<9;nt++){let Z=[.05,.085,.06,.1,.055,.08,.11,.06,.09][nt],ft=l(1,S(),14);ft.scale.set(.07,Z,.028),s(O,ft,-.62+nt*.155,.12+J-.03,H/2+.012)}for(let nt of[-1,1])for(let Z of[0,1]){let ft=nt*(K/4-.005),gt=.12+J*(.24+Z*.42);for(let Lt of[-1,0,1])s(O,r(.198,.165,.03,.016,C()),ft+Lt*.206,gt,H/2+.004);s(O,l(.03,f("#d9363c",.3),14),ft,gt,H/2+.04)}let X=.12+J+.04;yt(O,-.46,X,.02,1.15),Mt(O,-.18,X,.05,.075,_);let T=new Ct;return T.position.set(.42,X,.02),T.rotation.y=.35,s(T,r(.26,.15,.22,.016,M()),0,.075,0),s(T,r(.045,.156,.226,.008,S()),0,.077,0),s(T,r(.266,.156,.045,.008,S()),0,.077,0),mt(T,0,.185,0,.075,S()),O.add(T),O},flowers:()=>n({wood:E(),soil:D(),bloom(O){[[-.33,.02,.36,v,0],[-.22,-.06,.47,"#f8d774",.5],[-.12,.05,.31,_,.2],[0,-.04,.44,v,.9],[.11,.05,.33,"#f8d774",.4],[.22,-.05,.48,_,.7],[.33,.03,.35,v,.1]].forEach(([K,J,H,X,T],nt)=>{let Z=H*.74,ft=new Ct;ft.position.set(K,.19,J),ft.rotation.set(.05*In(nt*2),T*.5-.2,.06*oi(nt*3)),s(ft,a([[0,0,0],[0,Z*.5,0],[0,Z,0]],.009,f("#fffaf0",.4),3));let gt=o([[0,-.018],[.082,-.018,.016],[.082,.018,.016],[0,.018]],U("lol"+X.slice(1),X,x,1,2.4),34);ut(gt),s(ft,gt,0,Z+.05,0,{r:[cn/2,0,0]}),O.add(ft)});for(let[K,J]of[[-.27,.08],[.05,.09],[.28,.09],[-.05,-.09]])s(O,B(.05,.062),K,.2,J)}}),yarn(){let O=new Ct,K=[[-.075,.075,.05,v],[.085,.075,.03,"#f8d774"],[0,.075,-.09,_],[-.02,.075,.11,x],[-.09,.175,-.03,"#f8d774"],[.05,.18,.08,v],[.07,.185,-.06,x],[-.04,.19,.075,_],[0,.275,0,v],[.09,.28,.03,_],[-.085,.275,.03,x]];return O.add(se(.42,.42,!0,.55,.14)),K.forEach(([J,H,X,T],nt)=>{let Z=l(.056,U("cd"+T.slice(1),T,"#fffaf0",5,.35),20);s(O,Z,J,H,X,{r:[nt,nt*.7,nt*1.3]})}),s(O,o([[0,.004],[.165,.004,.03],[.195,.06,.04],[.195,.28,.05],[.145,.345,.03],[.145,.37]],rt(),44),0,0,0,{ns:1}),s(O,o([[0,.36],[.165,.36,.012],[.165,.41,.02],[0,.42]],M(),40),0,0,0),s(O,l(.034,S(),16),0,.445,0),mt(O,0,.335,.155,.085,L()),O}};return Pt};var{sin:Ga,cos:Wa,PI:ai}=Math,md=({bed:i,desk:t,flowers:e,sprig:n,flower:s,put:r,box:o,turn:a,tube:l,ball:h,star:c,pad:f,mat:p,col:d,tex:g,cup1:y,lampOn:m,hang:u,plant:v,leafTex:x,window:_,frame:I})=>{let E=()=>d("#3a3a44",.46),C=()=>d("#2b2b33",.6),D=()=>d("#d8dbe2",.6),M=()=>p("steel",()=>({color:14014946,roughness:.3,metalness:.45,emissive:3949136,emissiveIntensity:.25})),S=()=>p("skin",()=>({color:4408142,roughness:.4,bumpScale:.5,bumpMap:g(256,256,(w,B,G)=>{w.fillStyle="#808080",w.fillRect(0,0,B,G);let N=9,U=()=>(N=N*16807%2147483647)/2147483647;for(let ut=0;ut<900;ut++){w.strokeStyle=U()<.5?"#6a6a6a":"#989898",w.lineWidth=1.2,w.beginPath();let mt=U()*B,pt=U()*G,Mt=U()*7;w.moveTo(mt,pt),w.quadraticCurveTo(mt+Wa(Mt)*8,pt+Ga(Mt)*8,mt+Wa(Mt+.8)*16,pt+Ga(Mt+.8)*16),w.stroke()}}),userData:{uv:[.5,.5]}})),L=w=>{let B=w.geometry.attributes.position,G=w.geometry.attributes.uv;w.geometry.computeBoundingBox();let N=w.geometry.boundingBox;for(let U=0;U<G.count;U++)G.setXY(U,(B.getX(U)-N.min.x)/(N.max.x-N.min.x),(B.getY(U)-N.min.y)/(N.max.y-N.min.y));return w},Y=(w,B,G,N,U,ut,mt)=>{let pt=new gi;pt.moveTo(0,0),pt.absarc(0,0,U,-.42,.42,!1),pt.closePath();let Mt=new Ni(pt,{depth:ut-.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2});Mt.rotateX(-ai/2),r(w,new Ut(Mt,d(mt,.75)),B,G+.004,N,{r:[0,-.5,0]})},W=(w,B,G,N,U,ut,mt)=>r(w,a([[0,-ut/2],[U,-ut/2,ut*.3],[U,ut/2,ut*.3],[0,ut/2]],mt,40),B,G,N,{r:[ai/2,0,0]}),V={sofa(){let w=new Ct,B=S();w.add(se(2.3,.95,!1,.6));for(let G of[-.86,.86])for(let N of[-.3,.3])r(w,a([[0,0],[.045,0,.01],[.045,.13],[0,.13]],M(),20),G,0,N);r(w,o(2.08,.13,.88,.05,B),0,.18,0),r(w,o(2,.84,.28,.13,B),0,.65,-.31,{r:[-.1,0,0]});for(let G of[-1.02,1.02])r(w,o(.32,.5,.9,.12,B),G,.43,.02);for(let G of[-.43,.43])r(w,o(.84,.2,.68,.075,B),G,.37,.1),r(w,o(.8,.4,.15,.07,B),G,.68,-.13,{r:[-.18,0,0]});for(let G of[-1,1])r(w,f(.4,.36,.17,G<0?ye.cloth(13225172):ye.cloth(3819120)),G*.72,.67,.07,{r:[-.24,-G*.25,-G*.12]});return w},table(){let w=new Ct;return w.add(se(.72,.72,!0,.55)),r(w,a([[0,0],[.35,0,.01],[.35,.025,.01],[.12,.055,.05],[.052,.09,.03],[.052,.535],[0,.535]],M(),44),0,0,0),r(w,a([[0,.53],[.555,.53,.02],[.57,.57,.02],[.555,.61,.015],[0,.61]],E(),60),0,0,0),w},snack(){let w=new Ct;r(w,a([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],d("#4b4b56",.4)),0,0,0);let B=new Ct;return B.userData.live=!0,V.mug(B),B.position.set(-.1,.018,.03),w.add(B),w.userData.cup=B,Y(w,.01,.016,-.01,.22,.022,"#c08a4c"),Y(w,.01,.038,-.01,.215,.085,"#fbeed2"),Y(w,.01,.122,-.01,.217,.014,"#d9984a"),w},mug(w,B=0){let G=d("#33333c",.35);r(w,a([[0,0],[.066,0,.012],[.07,.135,.006],[.06,.135,.006],[.058,.11],[0,.11]],G,32),0,B,0),r(w,new Ut(new He(.038,.011,8,22),G),.078,B+.068,0);let N=a([[0,.113],[.06,.113]],d("#5b3216",.3),24);N.material.side=Me,r(w,N,0,B,0,{ns:1})},shelf(){let w=new Ct,B=.98,G=1.95,N=.4,U=E();w.add(se(1,.42,!1,.6)),r(w,o(B-.04,G-.04,.03,.01,C()),0,G/2+.08,-N/2+.02);for(let Mt of[-1,1])for(let rt of[-1,1])r(w,o(.07,G,.07,.016,U),Mt*(B/2-.035),G/2+.08,rt*(N/2-.035));for(let Mt of[.12,.76,1.38,G+.05])r(w,o(B,.065,N,.02,U),0,Mt,0);for(let Mt of[-.4,.4])r(w,o(.11,.09,.2,.02,C()),Mt,.045,.05);let ut=-.38;for(let[Mt,rt,yt]of[[.055,.42,"#3a4670"],[.05,.44,"#e9e2d2"],[.06,.41,"#3a4670"],[.05,.43,"#7d8290"],[.055,.42,"#2f3a5e"]])r(w,o(Mt,rt,.25,.008,d(yt,.7)),ut+Mt/2,1.412+rt/2,0),ut+=Mt+.004;r(w,o(.4,.4,.02,.006,d("#e9e2d2",.7)),.19,1.625,-.02,{r:[-.12,0,0]});let mt=new Ct;mt.position.set(.21,1.615,.035),mt.rotation.x=-.12,W(mt,0,0,0,.19,.012,d("#26262d",.28));for(let Mt of[.09,.12,.15])r(mt,new Ut(new He(Mt,.0016,4,48),d("#5b5b68",.3)),0,0,.007,{ns:1});W(mt,0,0,.004,.062,.012,d("#8fc3e0",.5)),W(mt,0,0,.008,.012,.012,D()),w.add(mt);let pt=new Ct;pt.position.set(0,.8,.03),r(pt,new Ut(new He(.185,.024,12,40,ai),U),0,.215,0),r(pt,new Ut(new He(.16,.014,10,40,ai),M()),0,.215,0);for(let Mt of[-1,1]){r(pt,o(.035,.12,.05,.012,M()),Mt*.182,.195,0);let rt=new Ct;rt.position.set(Mt*.175,.125,0),rt.rotation.z=Mt*.12,r(rt,a([[0,-.045],[.092,-.045,.02],[.102,.005,.02],[.08,.045,.02],[0,.045]],U,32),0,0,0,{r:[0,0,-Mt*ai/2]}),r(rt,new Ut(new He(.07,.03,10,32),C()),-Mt*.045,0,0,{r:[0,ai/2,0]}),pt.add(rt)}w.add(pt);for(let Mt of[-1,1]){let rt=new Ct;rt.position.set(Mt*.205,.155,.02),r(rt,o(.33,.5,.27,.025,C()),0,.25,0),W(rt,0,.17,.135,.115,.02,U),W(rt,0,.17,.146,.092,.012,D()),W(rt,0,.17,.154,.04,.022,C()),W(rt,0,.38,.135,.055,.02,U),W(rt,0,.38,.146,.034,.014,M()),r(rt,h(.009,d("#9fe0ff",.3),8),.12,.045,.137,{ns:1}),w.add(rt)}return w},window:w=>_(w,E()),frame:w=>I(w,M()),lamp(){let w=new Ct;w.add(se(.4,.4,!0,.55,.14)),r(w,a([[0,0],[.2,0,.01],[.2,.035,.015],[.04,.055,.02],[0,.055]],M(),40),0,0,0),r(w,a([[0,.05],[.022,.05],[.022,1.76],[0,1.76]],E(),20),0,0,0);let B=a([[.262,1.385],[.248,1.79]],d("#30303a",.5),44);B.material.side=Me,r(w,B,0,0,0,{ns:1});for(let[N,U]of[[.262,1.385],[.248,1.79]])r(w,new Ut(new He(N,.007,8,48),M()),0,U,0,{r:[ai/2,0,0],ns:1});let G=a([[.252,1.39],[.239,1.785]],d("#e8f2f8",.7).clone(),44);return G.material.side=Me,r(w,G,0,0,0),G.userData.live=!0,m(w,G,1,16768180),w},plant:()=>v({leaf:()=>p("leafs",()=>({map:x("#77838f","#a9b4bd"),roughness:.55})),pot(w){let B=p("conc",()=>({roughness:.92,map:g(128,128,(G,N,U)=>{G.fillStyle="#b9bcc2",G.fillRect(0,0,N,U);let ut=5,mt=()=>(ut=ut*16807%2147483647)/2147483647;for(let pt=0;pt<160;pt++)G.fillStyle=mt()<.5?"#a2a5ac":"#cdd0d5",G.beginPath(),G.arc(mt()*N,mt()*U,.8+mt()*2.4,0,7),G.fill()})}));r(w,o(.42,.4,.42,.03,B),0,.2,0),r(w,o(.34,.02,.34,.005,d("#4a3b34",1)),0,.402,0,{ns:1})}}),rug(){let w=new Ct,B=g(1024,1024,(ut,mt)=>{ut.fillStyle="#4a4a55",ut.fillRect(0,0,mt,mt);let pt=3,Mt=()=>(pt=pt*16807%2147483647)/2147483647;for(let rt=0;rt<26e3;rt++)ut.fillStyle=Mt()<.5?"#42424c":"#565663",ut.fillRect(Mt()*mt,Mt()*mt,3,3);ut.strokeStyle="#eceef2",ut.lineWidth=15,ut.beginPath(),ut.arc(512,512,440,0,7),ut.stroke()}),G=a([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],p("rugs",()=>({map:B,bumpMap:B,bumpScale:1,roughness:1})),72),N=G.geometry.attributes.uv,U=G.geometry.attributes.position;for(let ut=0;ut<N.count;ut++)N.setXY(ut,.5+U.getX(ut)/2,.5+U.getZ(ut)/2);return r(w,G,0,0,0,{ns:1}),G.scale.set(1.5,1,1.05),w.add(se(3,2.1,!0,.4,.1)),w},trophy(){let w=new Ct,B=se(1.5,.16,!1,.34,.12);B.rotation.set(0,0,0),B.position.set(0,-.05,.004),w.add(B),r(w,o(1.55,.085,.3,.025,E()),0,0,.15);for(let N of[-.55,.55])r(w,o(.04,.14,.18,.01,M()),N,-.1,.1);y(w,-.48,1.12,M(),C()),y(w,-.02,.82,M(),C());let G=new Ct;G.position.set(.48,.042,.16),r(G,a([[0,0],[.075,0,.01],[.075,.035,.015],[.02,.055,.01],[.016,.11],[0,.11]],C(),32),0,0,0),r(G,a([[0,.1],[.03,.1],[.075,.135,.04],[.085,.22],[.07,.315,.05],[.02,.35,.02],[0,.35]],M(),36),0,0,0);for(let N of[.165,.2,.235,.27])r(G,o(.115,.013,.03,.005,C()),0,N,.062,{ns:1});r(G,o(.016,.21,.02,.006,M()),0,.225,.083);for(let N of[-1,1])r(G,h(.017,M(),12),N*.09,.19,0);return w.add(G),w},mobile:()=>u(E(),(w,B)=>{r(w,l([[0,0,0],[0,-B+.13,0]],.005,C(),2)),r(w,c(.155,.06,M()),0,-B,0)}),cushion(w){let B=f(.66,.46,.25,p("navy",()=>({roughness:.75,map:g(256,192,(G,N,U)=>{G.fillStyle="#3a4670",G.fillRect(0,0,N,U),G.strokeStyle="#d5d9e2",G.lineWidth=17,G.beginPath(),G.moveTo(-10,U*.92),G.lineTo(N+10,U*.14),G.stroke()})})));L(B),r(w,B,-.24,.145,-.04,{r:[-ai/2,0,.35]})},nook:[13883101,4408142],stool:[4408142,13225172],wall:()=>p("wallst",()=>({roughness:.93,map:g(512,1024,(w,B,G)=>{let N=G*.7;w.fillStyle="#e3e5ea",w.fillRect(0,0,B,G),w.fillStyle="#dadde3",w.fillRect(0,0,B/2,G),w.fillStyle="#b4b9c3",w.fillRect(0,N,B,G-N),w.strokeStyle="#9aa0ac",w.lineWidth=5;for(let U of[0,1])w.beginPath(),w.roundRect(U*256+26,N+52,204,G-N-130,8),w.stroke();w.fillStyle="#4a4e58",w.fillRect(0,N-10,B,22)})})),floor:()=>p("floorst",()=>{let w=g(1024,1024,(B,G,N)=>{let U=11,ut=()=>(U=U*16807%2147483647)/2147483647,mt=12,pt=N/mt;for(let Mt=0;Mt<mt;Mt++){let rt=ut()*G,yt=G*(.4+ut()*.2);for(let[It,ht]of[[rt,yt],[rt+yt,G-yt]]){let Pt=134+(ut()*22|0);for(let O of[It%G,It%G-G])B.fillStyle=`rgb(${Pt},${Pt},${Pt+6})`,B.fillRect(O,Mt*pt,ht,pt),B.strokeStyle="#6d6d75",B.lineWidth=3,B.strokeRect(O,Mt*pt,ht,pt)}for(let It=0;It<16;It++){B.strokeStyle="rgba(90,90,98,.20)",B.lineWidth=1.5;let ht=Mt*pt+ut()*pt,Pt=ut()*G;B.beginPath(),B.moveTo(Pt,ht),B.lineTo(Pt+60+ut()*200,ht),B.stroke()}}});return{map:w,bumpMap:w,bumpScale:.8,roughness:.55}}),skirt:E,stoolLeg:M,desk:()=>t({id:"st",wood:E(),leg:M(),body:d("#30303a",.45),mic:C(),gold:M(),knob:M(),keys:["#24242b","#8fc3e0","#4b4b57"],mug:w=>V.mug(w),screen(w,B,G){w.fillStyle="#1c2440",w.fillRect(0,0,B,G),w.fillStyle="#2a3558",w.fillRect(0,0,B,26),w.fillRect(0,0,58,G),["#8fc3e0","#e9e2d2","#8fc3e0"].forEach((N,U)=>{let ut=62+U*58;w.fillStyle="#243056",w.fillRect(64,ut-24,B-70,48),w.fillStyle=N;for(let mt=0;mt<48;mt++){let pt=4+Math.abs(Ga(mt*.55+U*2)*Wa(mt*.21+U))*36;w.fillRect(70+mt*6.4,ut-pt/2,3.4,pt)}w.beginPath(),w.arc(29,ut,11,0,7),w.fill()}),w.fillStyle="#ff8f8f",w.fillRect(214,26,3,G),w.beginPath(),w.arc(B-20,13,6,0,7),w.fill()}}),bed(){let w=ye.cloth(15001324);return i({frame:E(),leg:M(),quilt:ye.cloth(4279412),fold:ye.cloth(14277860),linen:w,pillow:w,puff:.006,head(B){r(B,o(1.24,.66,.07,.03,E()),0,.62,-.945);for(let G of[-.405,0,.405])r(B,o(.395,.44,.09,.04,S()),G,.76,-.895);r(B,o(1.24,.018,.09,.006,M()),0,.985,-.935)},extra(B){r(B,f(.46,.3,.15,ye.cloth(4408142)),0,.61,-.43,{r:[-1.02,0,0]})}})},chair(){let w=new Ct,B=S();w.add(se(.5,.5,!0,.5,.16));for(let G=0;G<5;G++){let N=G/5*2*ai+ai/2,U=Ga(N),ut=Wa(N);r(w,l([[0,.095,0],[U*.12,.085,ut*.12],[U*.235,.062,ut*.235]],.017,M(),4)),r(w,h(.028,C(),12),U*.235,.028,ut*.235)}return r(w,a([[0,.07],[.034,.07],[.03,.37],[0,.37]],M(),20),0,0,0),r(w,o(.47,.115,.46,.05,B),0,.448,-.01),r(w,o(.43,.4,.085,.04,B),0,.74,.245,{r:[.14,0,0]}),r(w,o(.1,.34,.03,.012,M()),0,.6,.262,{r:[.14,0,0]}),r(w,o(.3,.085,.05,.022,d("#3a4670",.6)),0,.875,.232,{r:[.14,0,0]}),w},chest(){let w=new Ct,B=1.42,G=.5,N=.42,U=E(),ut=.12+G+.04;w.add(se(B,N,!1,.6));for(let rt of[-1,1])for(let yt of[-1,1])r(w,a([[0,0],[.022,0,.008],[.022,.14],[0,.14]],M(),16),rt*(B/2-.1),0,yt*(N/2-.08));r(w,o(B,.055,N,.02,U),0,.148,0),r(w,o(B+.04,.055,N+.03,.02,U),0,.12+G+.012,0),r(w,o(B-.02,G,.03,.01,C()),0,.12+G/2,-N/2+.02);for(let rt of[-1,0,1])r(w,o(.05,G,N-.01,.014,U),rt*(B/2-.025),.12+G/2,0);let mt=["#3a4670","#e9e2d2","#8a90a0","#26262d","#c9ccd4","#5a6a9c","#e9e2d2","#8fb6d0","#3a4670","#26262d","#c9ccd4","#7d8290","#e9e2d2","#3a4670"];for(let rt of[-1,1])for(let yt=0;yt<13;yt++){let It=.36+yt*7%3*.006;r(w,o(.036,It,.33,.004,d(mt[(yt+(rt>0?5:0))%14],.75)),rt*.345-.265+yt*.0405,.177+It/2,.01,{r:[0,0,yt===12?-.05:0]})}let pt=new Ct;pt.position.set(-.34,ut,0),r(pt,o(.5,.075,.36,.018,C()),0,.04,0),r(pt,a([[0,.078],[.155,.078,.006],[.155,.094,.006],[0,.094]],M(),44),-.055,0,0),r(pt,a([[0,.094],[.148,.094,.004],[.148,.101,.004],[0,.101]],d("#1f1f26",.25),44),-.055,0,0),r(pt,a([[0,.101],[.048,.101],[.048,.104],[0,.104]],d("#8fc3e0",.5),28),-.055,0,0,{ns:1});for(let rt of[.075,.1,.125])r(pt,new Ut(new He(rt,.0014,4,44),d("#565663",.3)),-.055,.1015,0,{r:[ai/2,0,0],ns:1});r(pt,a([[0,.078],[.026,.078,.006],[.024,.135,.006],[0,.135]],M(),20),.175,0,-.105),r(pt,l([[.175,.128,-.105],[.172,.13,0],[.13,.122,.085],[.07,.112,.062]],.0065,M(),12)),r(pt,o(.03,.012,.022,.004,C()),.066,.11,.06);for(let rt of[.06,.115])r(pt,h(.015,M(),12),.2,.082,rt);w.add(pt),r(w,a([[0,0],[.06,0,.02],[.072,.1,.03],[.03,.19,.02],[.036,.225,.008],[.028,.225,.008],[.022,.19],[0,.12]],d("#d8dbe2",.35),30),.2,ut,0),s(w,.19,ut+.16,0,.22,"#f4f6fa",.2,1.2),s(w,.21,ut+.16,.01,.16,"#b9c6e6",.32,4.4);let Mt=new Ct;Mt.position.set(.5,ut,.02),Mt.rotation.y=.3,r(Mt,o(.24,.15,.2,.012,d("#e3e5ea",.7)),0,.075,0),r(Mt,o(.25,.045,.21,.01,d("#d3d6dd",.7)),0,.165,0),r(Mt,o(.045,.19,.214,.006,d("#3a4670",.5)),0,.096,0);for(let rt of[-1,1])r(Mt,new Ut(new He(.034,.011,8,20),d("#3a4670",.5)),rt*.036,.205,0,{r:[.5,0,rt*.5]});return w.add(Mt),w},flowers:()=>e({wood:d("#a9adb6",.85),soil:d("#4a3b34",1),bloom(w){[-.27,0,.27].forEach((B,G)=>{n(w,B,.19,0,8,.21,G%2?"#93a1ac":"#74838f");for(let N=0;N<4;N++)s(w,B+[-.05,.06,.02,-.03][N],.2,[.03,.05,-.05,-.06][N],.19+N*.028+G%2*.02,["#f7f8fb","#aebbe0","#f7f8fb"][G],.3,N*1.6+G)})}}),yarn(){let w=new Ct,B=E();w.add(se(.44,.4,!1,.55)),r(w,o(.42,.03,.36,.01,B),0,.03,0);for(let G of[-1,1])r(w,o(.42,.17,.022,.008,B),0,.115,G*.17),r(w,o(.022,.17,.34,.008,B),G*.2,.115,0),r(w,o(.13,.022,.012,.005,M()),0,.155,G*.184);return["#3a4670","#e9e2d2","#8a90a0","#8fb6d0","#26262d","#c9ccd4","#5a6a9c"].forEach((G,N)=>{let U=o(.335,.335,.018,.004,d(G,.75));r(w,U,(N%3-1)*.008,.215,-.125+N*.036,{r:[-.13+N*.012,0,0]})}),W(w,0,.225,.118,.135,.006,d("#1f1f26",.25)),W(w,0,.225,.123,.045,.006,d("#8fc3e0",.5)),w}};return V};var{sin:Ar,cos:gd,abs:Ya,min:Vh,max:qa,PI:zi,sqrt:rv}=Math,Za=(i,t,e)=>i+(t-i)*e,Ls=i=>(i=qa(0,Vh(1,i)),i*i*(3-2*i)),_o=.44,vd=.68,xd=.64,_d=.555,Xa=.905,ov=(i,t)=>{let e=Za(.445,.33,Ls((t-.34)/.26))*(1-Ls((t-.62)/.17)),n=Za(.455,.34,Ls((t-.22)/.32));return e/(1+(Ya(i)/n)**5)*(1-Ls((Ya(i)-.38)/.15))};function yd(i,t,e,{body:n=!1,lift:s=0,puff:r=.012,side:o=.2,uv:a=[1.5,1.8]}={}){let h=qa(6,Math.round((t-i)/.028)),c=.06,f=[],p=[],d=[];for(let m=0;m<=h;m++)for(let u=0;u<=52;u++){let v=Za(i,t,m/h),x=(u/52*2-1)*(_d-c+c*zi/2+o),_=Ya(x),I=_d-c,E=_,C=0,D=v,M=0;if(v>Xa-c){let Y=Vh(zi/2,(v-Xa+c)/c);D=Xa-c+c*Ar(Y),M=c*(1-gd(Y))+qa(0,v-Xa+c-c*zi/2)}if(_>I){let Y=Vh(zi/2,(_-I)/c);E=I+c*Ar(Y),C=-c*(1-gd(Y)),_>I+c*zi/2&&(C-=_-I-c*zi/2)}let S=1-Ls((_-I+.1)/.12),L=rv(Ya(Ar(zi*(x+.11)/.22)*Ar(zi*(D+.03)/.22)));C+=_o+.05+s+r*L*(S*.8+.2)+.004*Ar(x*13+D*5)*S-M,C=qa(C,_o-.2),n&&(C+=ov(E,D)*(_>I?S*.6:1)),_>I&&(E+=s*.8*Ls((_-I)/c)+r*L*.6+.006*Ar(D*17+(x>0?0:2))),f.push(x<0?-E:E,C,D),p.push(x/a[0]+.5,(v+.9)/a[1])}for(let m=0;m<h;m++)for(let u=0;u<52;u++){let v=m*53+u,x=v+52+1;d.push(v,x,v+1,v+1,x,x+1)}let g=new Se;g.setAttribute("position",new Re(new Float32Array(f),3)),g.setAttribute("uv",new Re(new Float32Array(p),2)),g.setIndex(d),g.computeVertexNormals();let y=new Ut(g,e.clone());return y.material.side=Me,y}var Md=({put:i,box:t,turn:e,pad:n})=>s=>{let r=new Ct;r.add(se(1.24,1.92,!1,.6));for(let h of[-1,1])for(let c of[-1,1])i(r,e([[0,0],[.034,0,.01],[.046,.16],[0,.16]],s.leg,18),h*.5,0,c*.84);i(r,t(1.16,.16,1.86,.035,s.frame),0,.22,0),i(r,t(1.1,.2,1.78,.06,s.linen),0,_o-.1,0),i(r,n(.86,.5,.24,s.pillow),0,_o+.115,-.64,{r:[-zi/2+.3,0,0]}),s.head(r),s.foot?.(r);let o=h=>{let c=new Ct;return c.userData.live=!0,i(c,yd(h?.055:-.34,1.06,s.quilt,{body:h,puff:s.puff??.012,uv:s.uv})),i(c,yd(h?.04:-.355,h?.19:-.19,s.fold,{body:h,lift:(s.puff??.012)+.01,puff:.003,side:.185})),r.add(c),c},a=o(!1),l=o(!0);return s.extra&&s.extra(a),l.visible=!1,Hh(r,a,l)},Hh=(i,t,e)=>(e.visible=!1,i.userData.tuck=(n,s=0)=>{t.visible=!n,e.visible=!!n;let r=n?Za(.35,1,Ls(n))+s*.022:1;e.scale.y=r,e.position.y=(_o+.05)*(1-r)},i);var Ze=i=>{throw new Error("room.bin："+i)},rs=(i,t=1e4)=>Number.isFinite(i)&&Math.abs(i)<=t?i:Ze("数"),On=(i,t,e)=>Array.isArray(i)&&i.length===t?i.map(n=>rs(n,e)):Ze("ならび"),Tr=(i,t)=>Number.isInteger(i)&&i>=0&&i<t?i:Ze("番号"),Sd=["sofa","table","snack","shelf","window","frame","lamp","plant","rug","trophy","mobile","desk","bed","chair","chest","flowers","yarn","cushion","mug"],wd=["wall","floor","skirt","stoolLeg","hug"],av=["root","hip","chest","head","armL","armR","legL","legR"],{max:hx,min:ux,sin:lv}=Math,$a=(i,t,e)=>i+(t-i)*e;function cv(i){(!(i instanceof ArrayBuffer)||i.byteLength<12)&&Ze("短い");let t=new DataView(i),e=t.getUint32(4,!0),n=t.getUint32(8,!0),s=12+e;(t.getUint32(0)!==1396986417||e>4e6||e%4||s+n!==i.byteLength)&&Ze("形");let r;try{r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,12,e)))}catch{Ze("目次")}(r?.v!==1||r.body!=="jolly-green")&&Ze("版");for(let[c,f]of[["geo",4e3],["mat",1e3],["tex",60]])(!Array.isArray(r[c])||r[c].length>f)&&Ze(c);let o=(c,f)=>((!Number.isInteger(c)||c<0||c%4||c+f>n)&&Ze("場所"),s+c),a=0;for(let c of r.geo){(!Number.isInteger(c?.n)||c.n<3||c.n>4e5)&&Ze("点");let[f,p,d]=On(c.i,3,1e9);(p%3||p<3||d!==2&&d!==4||(a+=p)>12e6)&&Ze("面"),o(f,p*d);let g=d===2?new Uint16Array(i,s+f,p):new Uint32Array(i,s+f,p);for(let m of g)m>=c.n&&Ze("面の番号");let y=(m,u)=>{Array.isArray(m)||Ze("点"),o(m[0],c.n*u*2),On(m[1],u),On(m[2],u)};if(y(c.p,3),o(c.N,c.n*6),c.u&&y(c.u,2),c.m&&(y(c.m,3),o(c.mN,c.n*6)),c.w!==void 0||c.b!==void 0){o(c.b,c.n*4),o(c.w,c.n*4);for(let m of new Uint8Array(i,s+c.b,c.n*4))m>7&&Ze("骨")}}for(let c of r.tex){On(c,2,1e9),o(c[0],c[1]);let f=new Uint8Array(i,s+c[0],12);String.fromCharCode(...f.slice(0,4),...f.slice(8,12))!=="RIFFWEBP"&&Ze("絵")}for(let c of r.mat)Tr(c?.c,16777216),c.m&&Tr(c.m.t,r.tex.length),c.b&&c.b!=="wood"&&c.b!=="cloth"&&Ze("材質");let l=0,h=(c,f=0)=>{(!c||typeof c!="object"||typeof f!="number"||f>12||++l>6e3)&&Ze("部品"),c.p&&On(c.p,3),c.q&&On(c.q,4,1.01),c.s&&On(c.s,3),c.shade&&On([c.shade[0],c.shade[1],c.shade[3],c.shade[4]],4,50),c.light&&On(c.light,4,2**24),c.lit&&On(c.lit,2,2**24),c.g!==void 0&&(Tr(c.g,r.geo.length),Tr(c.m,r.mat.length),c.skin&&r.geo[c.g].b===void 0&&Ze("骨")),c.bone&&!av.includes(c.bone)&&Ze("骨"),c.pin&&((!Array.isArray(c.pin)||c.pin.length!==2)&&Ze("かざり"),c.pin.forEach(p=>On(p,6))),c.k!==void 0&&!Array.isArray(c.k)&&Ze("部品");for(let p of c.k||[])h(p,f+1)};for(let c of Sd)h(r.parts?.[c]);for(let c of wd)Tr(r.mats?.[c],r.mat.length);On(r.nook,2,2**24),On(r.stool,2,2**24),r.wear=r.wear&&typeof r.wear=="object"?r.wear:{};for(let c in r.wear)(!/^[a-z0-9-]{1,24}$/.test(c)||!Array.isArray(r.wear[c])||r.wear[c].length>200)&&Ze("服"),r.wear[c].forEach(f=>h(f));return{h:r,buf:i,B:s}}async function Ed(i,t){let{h:e,B:n}=cv(i),s=await Promise.all(e.tex.map(async([y,m])=>{let u=new Image,v=URL.createObjectURL(new Blob([new Uint8Array(i,n+y,m)],{type:"image/webp"}));try{u.src=v,await u.decode()}finally{URL.revokeObjectURL(v)}return u})),r={},o=({t:y,r:m=[1,1]})=>{var u;return r[u=y+"/"+m]??(r[u]=(()=>{let v=new gn(s[y]);return v.colorSpace=qe,v.wrapS=v.wrapT=Ci,v.repeat.set(...On(m,2)),v.anisotropy=4,v.needsUpdate=!0,v})())},a=[],l=y=>a[y]??(a[y]=(()=>{let m=e.mat[y],u={color:m.c,side:m.s===1||m.s===2?m.s:0};if(m.o!==void 0&&Object.assign(u,{transparent:!0,opacity:rs(m.o,1),depthWrite:!m.nz}),m.m)u.map=o(m.m);else if(m.b){let v=m.b==="wood"?ye.wood():ye.cloth(16777215);u.map=v.map,u.bumpMap=v.bumpMap}return m.basic?new Ne({...u,toneMapped:!1}):(m.mb&&(u.bumpMap=u.map),u.bumpMap&&(u.bumpScale=rs(m.bs??1,10)),Object.assign(u,{roughness:rs(m.ro??.7,1),metalness:rs(m.me??0,1),flatShading:!!m.flat}),m.e&&(u.emissive=m.e,u.emissiveIntensity=rs(m.ei??1,10)),m.me2&&(u.emissiveMap=u.map),new mn(u))})()),h=([y,m,u],v,x)=>{let _=new Uint16Array(i,n+y,v*x),I=new Float32Array(v*x);for(let E=0;E<I.length;E++)I[E]=m[E%x]+_[E]*u[E%x];return new Re(I,x)},c=(y,m)=>new Re(new Int16Array(i,n+y,m*3),3,!0),f=(y,m)=>m[y]??(m[y]=(()=>{let u=e.geo[y],v=new Se;v.setAttribute("position",h(u.p,u.n,3)),v.setAttribute("normal",c(u.N,u.n)),u.u&&v.setAttribute("uv",h(u.u,u.n,2));let[x,_,I]=u.i;return v.setIndex(new Re(I===2?new Uint16Array(i,n+x,_):new Uint32Array(i,n+x,_),1)),u.m&&(v.morphAttributes.position=[h(u.m,u.n,3)],v.morphAttributes.normal=[c(u.mN,u.n)]),u.b!==void 0&&(v.setAttribute("skinIndex",new Re(new Uint8Array(i,n+u.b,u.n*4),4)),v.setAttribute("skinWeight",new Re(new Uint8Array(i,n+u.w,u.n*4),4,!0))),v})()),p=(y,m)=>{let u;if(y.shade){let[v,x,_,I,E]=y.shade;u=se(v,x,!!_,I,E),u.rotation.set(0,0,0),u.position.set(0,0,0)}else if(y.light){let[v,x,_,I]=y.light;u=new Oi(v,x,_,I),u.visible=!1,m.night.push(E=>{u.visible=!!E,u.intensity=x*(E||0)})}else if(y.glow)u=go(rs(y.glow,10)),u.visible=!1,m.night.push(v=>{u.visible=!!v,u.material.opacity=v});else if(y.halo)u=uv(),m.halo=u;else if(y.g!==void 0){let v=l(y.m);(y.pic||y.lit||y.scr)&&(v=v.clone());let x=f(y.g,m.geo);if(u=y.skin?new Ss(x,v):new Ut(x,v),y.skin&&(u.bind(m.M.body.skeleton,m.M.body.bindMatrix),u.frustumCulled=!1),u.castShadow=!!y.cs,u.receiveShadow=!y.nr,y.sit&&m.sit.push(u),y.pic==="out"){let _=t.picture(m.pic);v.map=_||t.skyOf(!1),t.view(m.g,u,_)}y.pic==="frame"&&(v.map=t.picture(m.pic)),y.lit&&m.night.push(_=>{v.emissive.set(_?y.lit[0]:0),v.emissiveIntensity=y.lit[1]*(_||0)}),y.scr&&(m.night.push(_=>{v.emissiveIntensity=_===1?.5:.25}),m.g.userData.live2=_=>{v.emissiveIntensity=_}),y.lamp&&(m.lamp=[u,y.lamp===1?void 0:Tr(y.lamp,2**24)])}else u=new Ct;y.p&&u.position.fromArray(y.p),y.q&&u.quaternion.fromArray(y.q),y.s&&u.scale.fromArray(y.s),y.ro&&(u.renderOrder=rs(y.ro,10)),y.live&&(u.userData.live=!0),y.cup&&(m.g.userData.cup=u),y.swing&&m.swing.push(u),y.tuck&&(m[y.tuck==="up"?"up":"flat"]=u),y.bone&&(u.userData.bone=y.bone),y.hang&&(m.hang=u),y.pin&&m.pin.push([u,...y.pin,...y.pin.map(v=>new Ke().setFromUnitVectors(new k(0,0,1),new k(...v.slice(3)).normalize()))]);for(let v of y.k||[])u.add(p(v,m));return u},d=(y,m,u=new Ct)=>{let v={g:u,pic:m,geo:{},night:[],swing:[],sit:[],pin:[]},x=p(e.parts[y],v);return u.add(...x.children),v.lamp?t.lampOn(u,v.lamp[0],!0,v.lamp[1]):v.night.length&&(u.userData.night=_=>v.night.forEach(I=>I(_))),v.swing.length===3&&t.swing(u,v.swing),v.flat&&v.up&&Hh(u,v.flat,v.up),u},g={nook:e.nook,stool:e.stool,look:hv(e.look),names:Object.keys(e.wear),window:y=>d("window",y),frame:y=>d("frame",y),cushion:y=>d("cushion","",y),mug:(y,m=0)=>{let u=d("mug");u.position.y=m,y.add(u)}};for(let y of Sd)g[y]??(g[y]=()=>d(y));for(let y of wd)g[y]=()=>l(e.mats[y]);return g.wear=(y,m)=>{let u={M:m,g:new Ct,geo:{},night:[],swing:[],sit:[],pin:[]},v=e.wear[y].map(C=>p(C,u)),x=new k(0,0,1),_=new Ke,I=new Ke,E=new Ke;for(let C of v){let D=C.userData.bone;(D?m.B[D]:m.g).add(C),C.traverse(M=>{M.userData.of=y})}return{step({bed:C,busy:D,night:M=0,t:S=0,s:L}){for(let Y of v)Y.visible=!C&&!(u.hang&&D);for(let Y of u.sit)Y.morphTargetInfluences[0]=L;for(let[Y,W,V,w,B]of u.pin)Y.position.set($a(W[0],V[0],L),$a(W[1],V[1],L),$a(W[2],V[2],L)),Y.quaternion.slerpQuaternions(w,B,L);if(u.hang&&!C&&!D){let Y=u.hang.parent;Y.updateWorldMatrix(!0,!1),u.hang.quaternion.copy(Y.getWorldQuaternion(_).invert()).multiply(m.g.getWorldQuaternion(I)).multiply(E.setFromAxisAngle(x,lv(S*1.7)*.05)),u.halo&&(u.halo.material.opacity=$a(.45,1,M))}},off(){for(let C of v)C.removeFromParent(),C.traverse(D=>D.geometry?.dispose())}}},g.end=()=>{a.forEach(y=>y?.dispose()),Object.values(r).forEach(y=>y.dispose())},g}var hv=i=>Object.fromEntries(["body","tint","trim","pot","top","leg"].map(t=>[t,bd(i?.[t])]).concat([["towel",[0,1,2].map(t=>bd(i?.towel?.[t]))]])),bd=i=>/^#[0-9a-f]{6}$/i.test(i)?i:"#b0a090";function uv(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);return e.addColorStop(0,"rgba(255,196,110,.85)"),e.addColorStop(.35,"rgba(255,170,80,.30)"),e.addColorStop(1,"rgba(255,150,60,0)"),t.fillStyle=e,t.fillRect(0,0,96,96),new ns(new Ui({map:new Sn(i),transparent:!0,depthWrite:!1,blending:Ri,toneMapped:!1}))}var{sin:Rr,cos:Cr,PI:Fn,max:mx,min:gx}=Math,Ja={"":{body:"#f5ead3",tint:"#a9bd92",trim:"#fff8e8",pot:"#d9785a",towel:["#f3d9a0","#e79a7c","#a9bd92"]},sweets:{body:"#fdeef0",tint:"#f3b3c0",trim:"#fffaf2",pot:"#f08ba0",towel:["#bfe6dc","#f7c3cd","#fbe3a8"]},studio:{body:"#4a4a55",tint:"#33333c",trim:"#c9ccd4",pot:"#3a4670",towel:["#c9ccd4","#3a4670","#8fc3e0"]}},Ad=({put:i,box:t,turn:e,tube:n,ball:s,mat:r,col:o,tex:a,wood:l,pad:h,look:c=()=>null})=>{let f=()=>r("kd-steel",()=>({color:12896463,roughness:.28,metalness:.65})),p=()=>o("#fffdf6",.5),d=m=>{let u=Ja[m]?null:c(m),v=u||Ja[m]||Ja[""],x=m==="studio";return{...v,zip:!!u,id:u||Ja[m]?m:"",B:o(v.body,.32),T:o(v.tint,.32),R:o(v.trim,.4),top:u?o(u.top,.3):x?o("#26262d",.3):m==="sweets"?o("#e6b06a",.6):l(),grip:x?f():u||m==="sweets"?r("kd-gold",()=>({color:14264668,roughness:.35,metalness:.5})):l(),leg:x?f():u?o(u.leg,.42):l()}},g=(m,u,v,x,_=.09)=>{for(let I of[-1,1])for(let E of[-1,1])i(m,e([[0,0],[.024,0,.008],[.036,_],[0,_]],u.leg,16),I*(v/2-.08),0,E*(x/2-.08))},y=(m,u=0,v=0,x=0)=>{let _=new Ct;return _.userData.live=!0,_.position.set(u,v,x),m.add(_),_};return{fridge(m){let u=d(m),v=new Ct,x=.7,_=.58,I=.09,E=.96,C=1.46,D=_-.08;v.add(se(x,_,!1,.6)),g(v,u,x,_);let M=-.04,S=r("kd-inn"+u.id,()=>({color:16317434,roughness:.6,emissive:16774096,emissiveIntensity:0}));i(v,t(x,E-I,.05,.02,u.T),0,(I+E)/2,-_/2+.025);for(let V of[-1,1])i(v,t(.05,E-I,D,.022,u.T),V*(x/2-.025),(I+E)/2,M);i(v,t(x,.06,D,.024,u.T),0,I+.03,M),i(v,t(x,C-E,D,.07,u.T),0,(E+C)/2,M),i(v,t(x-.1,E-I-.05,.012,.004,S),0,(I+E)/2+.01,-_/2+.056,{ns:1});for(let V of[-1,1])i(v,t(.012,E-I-.05,D-.06,.004,S),V*(x/2-.056),(I+E)/2+.01,M+.01,{ns:1});i(v,t(x-.1,.012,D-.06,.004,S),0,I+.066,M+.01,{ns:1}),i(v,t(x-.1,.012,D-.06,.004,S),0,E-.006,M+.01,{ns:1});for(let V of[.38,.66])i(v,t(x-.12,.014,D-.09,.004,u.R),0,V,M+.01,{ns:1});i(v,e([[0,0],[.12,0,.01],[.125,.012,.006],[0,.012]],p(),30),-.13,.667,-.02),i(v,e([[0,0],[.095,0,.01],[.095,.075,.015],[0,.075]],o("#fff6e6",.7),30),-.13,.679,-.02),i(v,e([[0,.028],[.0965,.028],[.0965,.044],[0,.044]],o("#ef8296",.6),30),-.13,.679,-.02,{ns:1});for(let V=0;V<5;V++)i(v,s(.019,o("#e2495a",.45),12),-.13+Cr(V*1.257)*.058,.764,-.02+Rr(V*1.257)*.058);for(let V of[.08,.2])i(v,e([[0,0],[.04,0,.008],[.052,.055],[0,.055]],o("#f7d37c",.4),22),V,.667,.02),i(v,e([[0,.052],[.052,.052],[.044,.068,.006],[0,.068]],o("#8a4a22",.35),22),V,.667,.02);i(v,e([[0,0],[.045,0,.01],[.045,.13,.03],[.024,.175,.01],[.026,.2],[0,.2]],p(),24),-.21,.387,-.02),i(v,e([[0,.195],[.029,.195,.004],[.029,.222,.006],[0,.222]],o("#7fb3d9",.5),20),-.21,.387,-.02);for(let[V,w]of[[-.08,"#d9485a"],[.02,"#f0b13c"]])i(v,e([[0,0],[.038,0,.01],[.038,.075,.012],[0,.075]],o(w,.3),20),V,.387,0),i(v,e([[0,.07],[.041,.07,.004],[.041,.096,.006],[0,.096]],u.R,20),V,.387,0);i(v,t(.15,.1,.12,.014,o("#f3dca4",.8)),.19,.44,-.02);for(let[V,w,B]of[[-.2,.02,"#dd4f45"],[-.1,-.05,"#dd4f45"],[-.1,.07,"#f0b13c"]])i(v,s(.052,o(B,.4),18),V,.215,w);i(v,s(.095,o("#a8cc7a",.8),20),.12,.25,-.02).scale.y=.85;let L=(V,w,B,G)=>{let N=w-V-.012,U=x-.004;i(B,t(U,N,.075,.034,u.B),U/2,(V+w)/2,0),i(B,n([[U-.09,(V+w)/2+G*.5,.035],[U-.09,(V+w)/2+G*.5,.075],[U-.09,(V+w)/2-G*.5,.075],[U-.09,(V+w)/2-G*.5,.035]],.013,u.grip,18))},Y=y(v,-x/2+.002,0,_/2-.035);L(I,E,Y,.26);for(let[V,w]of[[.3,.13],[.62,.13]])i(Y,t(x-.16,w*.5,.06,.012,u.R),x/2,V,-.065),i(Y,e([[0,0],[.027,0,.006],[.027,.09,.02],[.014,.13],[0,.13]],o(V<.5?"#f0a24a":"#8fbf6a",.35),18),x/2-.12,V+.01,-.065),i(Y,e([[0,0],[.03,0,.006],[.03,.1,.01],[0,.1]],o(V<.5?"#d9485a":"#f6ecd6",.4),18),x/2+.02,V+.01,-.065);let W=new Ct;W.position.set(-x/2+.002,0,_/2-.035),L(E,C,W,.14),i(W,t(.13,.15,.004,.001,o("#fff3c4",.9)),.2,1.2,.04,{r:[0,0,.06],ns:1}),i(W,s(.015,o("#d9785a",.4),12),.2,1.262,.043);for(let V=0;V<3;V++)i(W,t([.08,.09,.06][V],.006,.002,5e-4,o("#b9a48a",.9)),.2,1.225-V*.028,.043,{r:[0,0,.06],ns:1});return v.add(W),i(v,t(.3,.13,.22,.02,u.id==="studio"?o("#2b2b33",.5):o("#e9cfa2",.9)),-.12,C+.065,-.05),i(v,e([[0,0],[.055,0,.01],[.062,.1,.01],[.054,.1],[.05,.02],[0,.02]],o(u.pot,.4),24),.18,C,-.05),v.userData.open=V=>{Y.rotation.y=-1.95*V,S.emissiveIntensity=V*.55},v},kitchen(m){let u=d(m),v=new Ct,x=1.26,_=.58,I=.74,E=-.32,C=.07;v.add(se(x,_,!1,.6)),i(v,t(x-.06,.09,_-.1,.01,o(u.id==="studio"?"#26262d":"#8a6a48",.8)),0,.045,-.02),i(v,t(x,I-.13,_-.04,.03,u.B),0,.085+(I-.13)/2,-.02);let D=I,M=.36,S=.36,L=.3,Y=.02;i(v,t(M-S/2+x/2+.02,.05,_+.02,.014,u.top),(-x/2-.02+M-S/2)/2,D-.025,0),i(v,t(x/2+.02-M-S/2,.05,_+.02,.014,u.top),(x/2+.02+M+S/2)/2,D-.025,0),i(v,t(S+.01,.05,_/2+.01-Y-L/2,.012,u.top),M,D-.025,(_/2+.01+Y+L/2)/2),i(v,t(S+.01,.05,_/2+.01+Y-L/2,.012,u.top),M,D-.025,(-_/2-.01+Y-L/2)/2),i(v,t(S+.02,.012,L+.02,.004,f()),M,D-.115,Y);for(let ht of[-1,1])i(v,t(.014,.11,L+.02,.004,f()),M+ht*S/2,D-.06,Y),i(v,t(S+.02,.11,.014,.004,f()),M,D-.06,Y+ht*L/2);i(v,n([[M,D-.01,-.2],[M,D+.17,-.2],[M,D+.23,-.15],[M,D+.21,-.07],[M,D+.16,-.055]],.014,u.id==="sweets"?u.grip:f(),26));for(let ht of[-1,1])i(v,s(.021,u.R,12),M+ht*.075,D+.018,-.2);i(v,t(x,.15,.03,.01,u.R),0,D+.075,-_/2+.015);let W=.5;i(v,t(W,.4,.03,.02,u.T),E+.01,.34,_/2-.035);let V=r("kd-oven"+u.id,()=>({color:4860956,roughness:.25,emissive:16751164,emissiveIntensity:0}));i(v,t(W-.13,.2,.012,.02,V),E+.01,.32,_/2-.016),i(v,n([[E-.17,.495,_/2-.02],[E-.17,.495,_/2+.02],[E+.19,.495,_/2+.02],[E+.19,.495,_/2-.02]],.011,u.grip,20));for(let ht=0;ht<4;ht++)i(v,e([[0,0],[.024,0,.004],[.021,.026,.006],[0,.026]],u.grip,18),E-.15+ht*.107,.6,_/2-.045,{r:[Fn/2,0,0]});for(let ht of[-1,1])i(v,t(.275,.42,.026,.018,u.T),M-.02+ht*.142,.335,_/2-.035),i(v,s(.018,u.grip,14),M-.02+ht*.035,.4,_/2-.005);i(v,t(.56,.1,.026,.016,u.T),M-.02,.607,_/2-.035),i(v,s(.018,u.grip,14),M-.02,.607,_/2-.005),i(v,t(.17,.23,.012,.004,o(u.towel[1],.95)),M+.1,.44,_/2+.014),i(v,t(.17,.035,.014,.003,o(u.towel[0],.95)),M+.1,.37,_/2+.0145,{ns:1}),i(v,t(.5,.014,.4,.008,o("#33302e",.35)),E,D+.007,0);let w=y(v),B=new Ne({color:16753978,toneMapped:!1});for(let ht of[.075,.092]){let Pt=new Ut(new He(ht,.007,6,30),B);Pt.rotation.x=Fn/2,Pt.position.set(E,D+.026,C),w.add(Pt)}w.visible=!1;for(let ht=0;ht<4;ht++){let Pt=ht*Fn/2+.4;i(v,t(.13,.01,.012,.003,f()),E+Cr(Pt)*.07,D+.034,C+Rr(Pt)*.07,{r:[0,-Pt,0]})}let G=D+.04,N=o(u.pot,.35),U=e([[0,0],[.125,0,.025],[.135,.125,.006],[.123,.125,.004],[.115,.02],[0,.02]],N,40);i(v,U,E,G,C);for(let ht of[-1,1])i(v,n([[E+ht*.128,G+.09,C-.035],[E+ht*.175,G+.095,C-.03],[E+ht*.175,G+.095,C+.03],[E+ht*.128,G+.09,C+.035]],.011,N,16));let ut=y(v,E,G+.088,C);i(ut,e([[0,0],[.121,0]].reverse(),r("kd-soup",()=>({color:15976824,roughness:.35,side:Me})),32),0,0,0,{ns:1});for(let[ht,Pt,O]of[[.05,.02,"#ea8a3c"],[-.04,.05,"#9cc06a"],[-.05,-.04,"#ea8a3c"],[.03,-.06,"#fff3d8"],[.075,-.03,"#9cc06a"]])i(ut,s(.017,o(O,.6),10),ht,.002,Pt,{ns:1}).scale.y=.5;let mt=ht=>{i(ht,e([[0,.036],[.05,.034],[.105,.02,.02],[.138,0],[.138,-.008],[0,-.008]].reverse(),N,40)),i(ht,s(.02,u.grip,14),0,.05,0)},pt=y(v,E,G+.128,C),Mt=y(v,.02,D+.135,-.205);mt(pt),mt(Mt),Mt.rotation.x=1.35,Mt.visible=!1;let rt=.13,yt=.045;i(v,t(.2,.016,.26,.008,u.id==="studio"?o("#e9e2d2",.6):o("#edc98a",.7)),yt,D+.008,rt);let It=e([[0,0],[.01,.004],[.027,.12,.012],[0,.13]],o("#ea8a3c",.6),16);i(v,It,yt-.035,D+.04,rt-.06,{r:[Fn/2,0,.12]});for(let ht=0;ht<3;ht++)i(v,e([[0,0],[.022,0,.004],[.022,.012,.004],[0,.012]],o("#ef9a4c",.6),16),yt+.05,D+.016,rt-.06+ht*.05);for(let[ht,Pt,O]of[[-.58,"#f6ecd6",.1],[-.5,"#cf6f50",.085]])i(v,e([[0,0],[.03,0,.006],[.03,O,.008],[0,O]],o(Pt,.4),18),ht,D,-.21),i(v,e([[0,O],[.026,O,.004],[.024,O+.028,.008],[0,O+.028]],u.grip,18),ht,D,-.21);return v.userData.pot=[E,G+.12,C],v.userData.cook=ht=>{w.visible=ht>0,pt.visible=!ht,Mt.visible=!!ht,V.emissiveIntensity=ht?.8:0},v.userData.stir=ht=>{ut.rotation.y=ht},v},tv(m){let u=d(m),v=u.id==="studio",x=new Ct,_=1.1,I=.4,E=.4;x.add(se(_,I,!1,.55));for(let U of[-1,1])for(let ut of[-1,1])i(x,e([[0,0],[.017,0,.006],[.028,.14],[0,.14]],u.leg,16),U*(_/2-.09),0,ut*(I/2-.07));i(x,t(_,E-.13,I,.03,v?u.B:u.zip||u.id==="sweets"?u.T:l()),0,.13+(E-.13)/2,0);for(let U of[-1,1])i(x,t(_/2-.06,E-.2,.024,.016,u.id===""?u.B:u.R),U*(_/4-.008),.265,I/2),i(x,s(.017,u.grip,14),U*.055,.265,I/2+.018);let C=.92,D=.6,M=E+.045,S=v?o("#26262d",.3):u.id==="sweets"?u.B:u.T;for(let U of[-1,1])i(x,t(.1,.05,.2,.012,u.leg),U*.28,E+.022,0);i(x,t(C,D,.2,v?.025:.075,S),0,M+D/2,-.02),i(x,t(.56,.4,.1,.05,S),-.03,M+D/2,-.14);let L=v?0:-.085,Y=v?.86:.66,W=v?.52:.47;i(x,t(Y+.035,W+.035,.03,v?.012:.05,u.R),L,M+D/2,.077);let V=a(1280,200,(U,ut,mt)=>{for(let pt=0;pt<4;pt++){U.save(),U.translate(pt*320,0),U.beginPath(),U.rect(0,0,320,200),U.clip();let Mt=U.createLinearGradient(0,0,0,200);Mt.addColorStop(0,"#8fd0ea"),Mt.addColorStop(1,"#fdf0c8"),U.fillStyle=Mt,U.fillRect(0,0,320,200),U.fillStyle="#fff";for(let[It,ht,Pt]of[[50+pt*7,44,17],[72+pt*7,38,22],[96+pt*7,46,16],[238-pt*5,62,13],[255-pt*5,57,17]])U.beginPath(),U.arc(It,ht,Pt,0,7),U.fill();U.fillStyle="#a5cf7c",U.beginPath(),U.ellipse(80,214,170,66,0,0,7),U.fill(),U.fillStyle="#86b862",U.beginPath(),U.ellipse(260,222,150,62,0,0,7),U.fill();let rt=[0,-14,0,-14][pt],yt=[-.16,0,.16,0][pt];U.translate(160,112+rt),U.rotate(yt),U.fillStyle="#ffd257",U.strokeStyle="#e09a34",U.lineWidth=5,U.lineJoin="round",U.beginPath();for(let It=0;It<10;It++){let ht=It%2?33:58,Pt=It*Fn/5-Fn/2;U.lineTo(Cr(Pt)*ht,Rr(Pt)*ht)}U.closePath(),U.stroke(),U.fill(),U.fillStyle="#5a3218";for(let It of[-13,13])U.beginPath(),U.ellipse(It,-5,4.5,6.5,0,0,7),U.fill();U.fillStyle="#f2937f";for(let It of[-24,24])U.beginPath(),U.arc(It,8,6,0,7),U.fill();U.strokeStyle="#5a3218",U.lineWidth=4,U.beginPath(),U.arc(0,5,8,.2,Fn-.2),U.stroke(),U.restore(),U.save(),U.translate(pt*320,0),U.fillStyle="#ef8296",U.font="700 34px sans-serif";for(let[It,ht]of[[60,96],[258,112]])U.fillText("♪",It,ht-[0,12,4,16][pt]);U.restore()}});V.repeat.set(.25,1);let w=new mn({map:V,emissiveMap:V,emissive:16777215,emissiveIntensity:.62,roughness:.4}),B=r("kd-off"+u.id,()=>({roughness:.22,map:a(128,80,(U,ut,mt)=>{let pt=U.createLinearGradient(0,0,ut,mt);pt.addColorStop(0,"#5a6468"),pt.addColorStop(.45,"#343b3f"),pt.addColorStop(1,"#23282b"),U.fillStyle=pt,U.fillRect(0,0,ut,mt),U.fillStyle="rgba(255,255,255,.10)",U.beginPath(),U.moveTo(18,0),U.lineTo(52,0),U.lineTo(20,mt),U.lineTo(-14,mt),U.fill()})})),G=y(x,L,M+D/2,.0935),N=new Ut(new je(Y,W),B);if(N.receiveShadow=!0,G.add(N),!v){for(let U of[0,1])i(x,e([[0,0],[.04,0,.006],[.034,.03,.008],[0,.03]],u.grip,22),C/2-.085,M+D-.13-U*.12,.078,{r:[Fn/2,0,0]});for(let U=0;U<4;U++)i(x,t(.085,.01,.008,.002,u.R),C/2-.085,M+.1+U*.03,.08,{ns:1});i(x,e([[0,0],[.07,0,.01],[.045,.045,.02],[0,.05]],u.grip,24),0,M+D-.01,-.03);for(let U of[-1,1])i(x,n([[U*.02,M+D+.02,-.03],[U*.2,M+D+.27,-.05]],.006,f(),4)),i(x,s(.016,u.R,12),U*.2,M+D+.275,-.05)}return x.userData.play=U=>{N.material=U==null?B:w,U!=null&&(V.offset.x=Math.floor(U*2.6)%4*.25)},x.userData.glow=U=>{w.emissiveIntensity=.62+U*.25},x.userData.off=()=>{V.dispose(),w.dispose()},x},washer(m){let u=d(m),v=new Ct,x=.62,_=.84,I=.56;v.add(se(x,I,!1,.6)),g(v,u,x,I,.06),i(v,t(x,_-.05,I,.055,u.B),0,.05+(_-.05)/2,0),i(v,t(x-.06,.115,.02,.012,u.T),0,_-.09,I/2),i(v,e([[0,0],[.036,0,.006],[.03,.034,.008],[0,.034]],u.grip,24),-.19,_-.09,I/2+.008,{r:[Fn/2,0,0]});let E=r("kd-led",()=>({color:10477760,emissive:8380592,emissiveIntensity:.5,roughness:.4}));i(v,t(.13,.045,.008,.006,E),.02,_-.09,I/2+.01,{ns:1});for(let L of[.15,.21])i(v,s(.013,u.R,12),L,_-.09,I/2+.01);let C=.4,D=I/2;i(v,new Ut(new He(.205,.03,14,56),u.T),0,C,D+.008),i(v,new Ut(new He(.176,.011,10,56),f()),0,C,D+.026),i(v,e([[0,0],[.19,0],[.19,.006],[0,.006]],o("#7d8d96",.5),44),0,C,D-.002,{r:[Fn/2,0,0],ns:1});let M=y(v,0,C,D+.006);for(let L=0;L<8;L++){let Y=L*Fn/4;i(M,s(.008,o("#5a6870",.6),8),Cr(Y)*.155,Rr(Y)*.155,.002,{ns:1})}u.towel.concat("#fffdf6","#7fb3d9").forEach((L,Y)=>{let W=Y*1.257+.3,V=s(.062,o(L,.95),18);i(M,V,Cr(W)*.092,Rr(W)*.092,.012,{r:[0,0,W],ns:1}),V.scale.set(.85,1.15,.42)});for(let L=0;L<9;L++){let Y=L*2.4,W=.05+L%3*.045;i(M,s(.012+L%2*.006,p(),10),Cr(Y)*W,Rr(Y)*W,.04,{ns:1})}let S=new Ut(new si(.185,36,14,0,2*Fn,0,Fn/2),new mn({color:14676730,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1}));return S.scale.y=.32,S.rotation.x=Fn/2,S.position.set(0,C,D+.012),S.renderOrder=2,v.add(S),i(v,t(.028,.09,.026,.01,u.grip),.213,C,D+.036),u.towel.forEach((L,Y)=>i(v,t(.25-Y*.008,.045,.2-Y*.006,.02,o(L,.95)),-.12,_+.022+Y*.044,-.04,{r:[0,[.05,-.06,.03][Y],0]})),i(v,e([[0,0],[.046,0,.012],[.046,.12,.02],[.02,.15],[0,.15]],o(u.id==="studio"?"#8fc3e0":"#a9d3e6",.35),24),.15,_,-.05),i(v,e([[0,.145],[.026,.145,.005],[.024,.185,.008],[0,.185]],u.R,20),.15,_,-.05),v.userData.spin=L=>{M.rotation.z=-L,E.emissiveIntensity=L?.9:.35},v}}};function Rd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se,h=0;for(let c=0;c<i.length;++c){let f=i[c],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+c);c+=i[p].attributes.position.count}l.setIndex(f)}for(let c in r){let f=Td(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in o){let f=o[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<f;++p){let d=[];for(let y=0;y<o[c].length;++y)d.push(o[c][y][p]);let g=Td(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Td(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Re(o,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let f=l/e;for(let p=0,d=c.count;p<d;p++)for(let g=0;g<e;g++){let y=c.getComponent(p,g);a.setComponent(p+f,g,y)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var yo=new k;function $n(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let h=.5*o/(o+a),c=1-yo.angleTo(i)/l;return Math.sign(yo[e])===1?c*h:a/(o+a)+h+h*(1-c)}var Ka=class extends Di{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=c.length/6,g=new k,y=.5/s;for(let m=0,u=0;m<c.length;m+=3,u+=2)switch(a.fromArray(c,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),c[m+0]=h.x*Math.sign(a.x)+l.x*r,c[m+1]=h.y*Math.sign(a.y)+l.y*r,c[m+2]=h.z*Math.sign(a.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),p[u+0]=$n(g,l,"z","y",r,n),p[u+1]=1-$n(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),p[u+0]=1-$n(g,l,"z","y",r,n),p[u+1]=1-$n(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),p[u+0]=1-$n(g,l,"x","z",r,t),p[u+1]=$n(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),p[u+0]=1-$n(g,l,"x","z",r,t),p[u+1]=1-$n(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),p[u+0]=1-$n(g,l,"x","y",r,t),p[u+1]=1-$n(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),p[u+0]=$n(g,l,"x","y",r,t),p[u+1]=1-$n(g,l,"y","x",r,e);break}}};var Cd=7,os=()=>(Cd=Cd*16807%2147483647)/2147483647,wn=(i,t,e,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new Sn(r);return o.colorSpace=qe,o.wrapS=o.wrapT=Ci,o.repeat.set(n,s),o.anisotropy=4,o},Zh=(i,t,e,n,s,r)=>{i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle=s;for(let o=0;o<r;o++){let a=os()*e,l=os()*6;i.globalAlpha=.1+os()*.22,i.lineWidth=.8+os()*2,i.beginPath(),i.moveTo(0,a);for(let h=0;h<=t;h+=16)i.lineTo(h,a+Math.sin(h/t*6.283+l)*4);i.stroke()}i.globalAlpha=1},Gh=(i,t)=>wn(128,128,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let r=0;r<n;r+=4)for(let o=0;o<s;o+=4)(r+o)/4%2<1&&(e.globalAlpha=.12+os()*.2,e.fillRect(r,o,4,4))},3,2),Fe=!1,Wh={},Qe=(i,t)=>{var e;return Wh[e=(Fe?"r:":"")+i]??(Wh[e]=(()=>{let{userData:n,...s}=t(),r=new mn({roughness:.68,...s});return n&&(r.userData=n),r})())},Ie=()=>Fe?ye.wood():Qe("wood",()=>({map:wn(256,256,(i,t,e)=>Zh(i,t,e,"#e2a257","#a8662a",46)),roughness:.5})),$h=()=>Fe?ye.dark():Qe("dark",()=>({map:wn(128,128,(i,t,e)=>Zh(i,t,e,"#94602f","#5f3a18",26))})),ae=(i,t=.62)=>Qe(i+t,()=>({color:i,roughness:t})),fv=[];var Xh={},dv=(i,t=.012)=>{let e=Xh[t]??(Xh[t]=(()=>{let s=new Ne({color:5911064,side:Je});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position+normalize(normal)*${t};`)},s.customProgramCacheKey=()=>"ln"+t,s})()),n=new Ut(i.geometry,e);return i.add(n),fv.push(n),i},dt=(i,t,e=0,n=0,s=0,r={})=>{if(t.position.set(e,n,s),t.castShadow=!r.ns,t.receiveShadow=!0,r.r&&t.rotation.set(...r.r),Fe){let o=t.material.userData.uv;o&&(t.geometry=ud(t.geometry,o))}else r.nl||dv(t,r.t);return i.add(t),t},Qt=(i,t,e,n,s)=>new Ut(new Ka(i,t,e,n<.016?1:n<.031?2:n<.05?3:5,Math.min(n,i/2.01,t/2.01,e/2.01)),s),me=(i,t,e=40)=>{let n=[];return i.forEach(([s,r,o=0],a)=>{let l=i[a-1],h=i[a+1];if(!o||!l||!h)return n.push(new Tt(s,r));let c=new Tt(s,r),f=new Tt(l[0],l[1]).sub(c),p=new Tt(h[0],h[1]).sub(c);f.setLength(Math.min(o,f.length()/2)),p.setLength(Math.min(o,p.length()/2));for(let d=0;d<=6;d++){let g=d/6,y=(1-g)*(1-g),m=g*g;n.push(new Tt(s+f.x*y+p.x*m,r+f.y*y+p.y*m))}}),new Ut(new Aa(n,e),t)},hn=(i,t,e,n=24)=>new Ut(new Es(new is(i.map(s=>new k(...s))),n,t,10),e),vo=(i,t,e,n,s,r=1)=>{let o=me([[0,0],[.055,0,.02],[.075,.03,.03],[.078,.125,.008],[.066,.125,.008],[.062,.1],[0,.1]].map(l=>l.map(h=>h*r)),ae(s,.4),28);dt(i,o,t,e,n,{t:.007}),dt(i,new Ut(new He(.036*r,.012*r,8,20),ae(s,.4)),t+.083*r,e+.065*r,n,{t:.006});let a=me([[0,.103*r],[.064*r,.103*r]],ae("#5b3216",.3),24);a.material.side=Me,dt(i,a,t,e,n,{nl:1,ns:1})},Vi=(i,t,e,n)=>{let r=[],o=[];for(let c of[1,-1])for(let f=0;f<=18;f++)for(let p=0;p<=18;p++){let d=f/18*2-1,g=p/18*2-1,y=Math.pow(Math.max(0,(1-d*d)*(1-g*g)),.36),m=1-.07*(1-d*d)*Math.abs(g)**3,u=1-.07*(1-g*g)*Math.abs(d)**3;r.push(d*i/2*u,g*t/2*m,c*e/2*y)}let a=19,l=a*a;for(let c=0;c<2;c++)for(let f=0;f<18;f++)for(let p=0;p<18;p++){let d=c*l+f*a+p;c?o.push(d,d+1,d+a,d+1,d+a+1,d+a):o.push(d,d+a,d+1,d+1,d+a,d+a+1)}let h=new Se;return h.setAttribute("position",new pe(r,3)),h.setAttribute("uv",new pe(r.length/3*2,2).copyArray(r.filter((c,f)=>f%3<2).map(c=>c*2))),h.setIndex(o),h.computeVertexNormals(),new Ut(h,n)},Jh=()=>Fe?ye.plaid():Qe("plaid",()=>({map:wn(128,128,(i,t,e)=>{i.fillStyle="#f3ead3",i.fillRect(0,0,t,e),i.fillStyle="#8a9d5f",i.globalAlpha=.55;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)},2,2)}));function Qa(i,t,e,n){let s=i.userData.light=new Oi(n||(e?16757865:16761994),e?10:3.6,12,1.45),r=go(e?2.1:1.7);s.position.set(0,1.58,.02),r.position.copy(s.position),s.shadow.mapSize.set(1024,1024),s.shadow.radius=6,s.shadow.bias=-.002,s.shadow.normalBias=.03,s.shadow.camera.near=.12,s.castShadow=!0,s.visible=r.visible=!1,i.add(s,r);let o=s.intensity;i.userData.night=a=>{s.visible=r.visible=!!a,s.intensity=o*a,r.material.opacity=a,t.castShadow=!a,t.material.emissive.set(a?16758886:0),t.material.emissiveIntensity=.85*a,t.material.needsUpdate=!0}}var xo={},ja={},Dd=()=>{};function tl(i,t){return i?xo[i]??(xo[i]=(()=>{let e=new Ra().load(ja[i]?.src||`img/room/${i}.webp`,()=>Dd());e.colorSpace=qe,e.anisotropy=8,e.userData={lit:!!ja[i]?.lit};let n=ja[i]?.crop||{"sweets-frame":[.165,.125,.67,.75],"studio-frame":[.105,.085,.79,.83]}[i];return n&&(e.offset.set(n[0],n[1]),e.repeat.set(n[2],n[3])),e})()):null}var Ud=(i,t)=>wn(128,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.strokeStyle=t,e.lineWidth=5,e.beginPath(),e.moveTo(64,0),e.lineTo(64,s),e.stroke(),e.lineWidth=2.5;for(let r=30;r<s;r+=30)for(let o of[-1,1])e.beginPath(),e.moveTo(64,r),e.lineTo(64+o*60,r-34),e.stroke()}),Mo=.47,pv=.44,mv=i=>i*i,qh=i=>Md({put:dt,box:Qt,turn:me,pad:Vi})(i),Ln={rug(){let i=new Ct,t=Fe?ye.rug():Qe("rug",()=>({map:wn(512,512,(r,o)=>{r.fillStyle="#d9aa6c",r.fillRect(0,0,o,o),r.strokeStyle="#a87438",r.lineWidth=2,r.globalAlpha=.45;for(let a=10;a<256;a+=9)r.beginPath(),r.arc(256,256,a,0,7),r.stroke();r.globalAlpha=1,r.strokeStyle="#fbefd6",r.lineWidth=9,r.setLineDash([26,18]),r.beginPath(),r.arc(256,256,226,0,7),r.stroke()}),roughness:.95})),e=me([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],t,64),n=e.geometry.attributes.uv,s=e.geometry.attributes.position;for(let r=0;r<n.count;r++)n.setXY(r,.5+s.getX(r)/2,.5+s.getZ(r)/2);return dt(i,e,0,0,0,{ns:1}),e.scale.set(1.5,1,1.05),Fe&&i.add(se(3,2.1,!0,.4,.1)),i},sofa(){let i=new Ct,t=Fe?ye.cloth(14725756):Qe("sofa",()=>({map:Gh("#dfb27a","#b98549"),roughness:.9})),e=Fe?ye.cloth(16445660):Qe("seat",()=>({map:Gh("#f3e4c8","#d5bd92"),roughness:.9}));dt(i,Qt(2.05,.13,.86,.05,Ie()),0,.17,0);for(let n of[-.85,.85])for(let s of[-.3,.3])dt(i,me([[0,0],[.05,0,.02],[.06,.12,.01],[0,.12]],Ie(),20),n,0,s);dt(i,Qt(1.98,.86,.3,.15,t),0,.66,-.3,{r:[-.1,0,0]});for(let n of[-1.03,1.03])dt(i,Qt(.32,.56,.9,.155,t),n,.46,.02);for(let n of[-.44,.44])dt(i,Qt(.86,.2,.68,.085,e),n,Mo-.1,.1);for(let n of[-.5,0,.5])dt(i,new Ut(new si(.03,14,10),t),n,.86,-.155,{t:.007});return dt(i,Vi(.46,.42,.2,Jh()),-.7,.7,.04,{r:[-.22,.25,.12]}),Fe&&i.add(se(2.3,.95,!1,.6)),dt(i,Vi(.44,.4,.2,Fe?ye.cloth(13595730):ae("#d9704a",.85)),.7,.69,.04,{r:[-.22,-.25,-.12]}),i},table(){let i=new Ct;return Fe&&i.add(se(.68,.68,!0,.55)),dt(i,me([[0,0],[.34,0,.03],[.34,.06,.04],[.12,.1,.03],[.075,.17,.03],[.1,.3,.05],[.07,.44,.03],[.12,.53,.02],[0,.53]],Ie()),0,0,0),dt(i,me([[0,.53],[.56,.53,.03],[.56,.61,.03],[0,.61]],Ie(),56),0,0,0),i},snack(){let i=new Ct;dt(i,me([[0,0],[.17,0,.02],[.26,.03,.01],[.25,.037,.01],[.16,.015],[0,.015]],ae("#f6ecd6",.4)),0,0,0,{t:.007});let t=new Ct;t.userData.live=!0,vo(t,0,0,0,"#f7eedb"),t.position.set(-.09,.018,.03),i.add(t),i.userData.cup=t;let e=(n,s,r)=>{let l=[],c=[[0,0]];for(let g=0;g<=8;g++){let y=-.42+.84*g/8;c.push([Math.cos(y)*.23,Math.sin(y)*.23])}for(let g=1;g<c.length-1;g++)l.push(c[0],c[g+1],c[g]);let f=[];for(let g of l)f.push(g[0],s,g[1]);for(let g=0;g<c.length;g++){let y=c[g],m=c[(g+1)%c.length];f.push(y[0],0,y[1],y[0],s,y[1],m[0],0,m[1],m[0],0,m[1],y[0],s,y[1],m[0],s,m[1])}let p=new Se;p.setAttribute("position",new pe(f,3)),p.computeVertexNormals();let d=new Ut(p,ae(r,.8));d.material.side=Me,dt(i,d,0,.018+n,-.02,{nl:1,r:[0,-.5,0]})};return e(0,.035,"#f2c65c"),e(.035,.03,"#fff6e6"),e(.065,.035,"#f2c65c"),e(.1,.022,"#fff6e6"),dt(i,new Ut(new si(.03,16,12),ae("#dc4638",.35)),.13,.168,.05,{t:.006}),i},shelf(){let i=new Ct,t=.98,e=1.95,n=.4;dt(i,Qt(t,e,.05,.02,$h()),0,e/2+.08,-n/2+.03);for(let r of[-1,1])dt(i,Qt(.08,e,n,.035,Ie()),r*(t/2-.04),e/2+.08,0);for(let r of[.12,.76,1.38,e+.04])dt(i,Qt(t-.02,.08,n,.035,Ie()),0,r,0);for(let r of[-.36,.36])dt(i,Qt(.12,.1,.2,.03,Ie()),r,.05,.05);let s=-.36;for(let[r,o,a]of[[.1,.36,"#8a9d5f"],[.11,.42,"#d9785a"],[.1,.37,"#f1e4c8"],[.1,.32,"#8a9d5f"],[.07,.28,"#f1e4c8"]])dt(i,Qt(r,o,.24,.015,ae(a)),s+r/2,1.42+o/2,.02,{t:.008}),s+=r+.006;return dt(i,me([[0,0],[.075,0,.02],[.08,.16,.03],[.055,.19,.01],[.06,.23,.01],[0,.23]],ae("#f6ecd6",.45),24),.3,1.42,.02,{t:.008}),vo(i,-.28,.8,.04,"#f6ecd6",1.35),vo(i,-.02,.8,.04,"#d9785a",1.35),["#f1e4c8","#e3cfa6","#8a9d5f"].forEach((r,o)=>dt(i,Qt(.26,.062,.2,.012,ae(r)),.27,.835+o*.066,.03,{t:.008})),Fe?(i.add(se(1,.42,!1,.6)),wv(i)):dt(i,Qt(.56,.3,.26,.07,Qe("bsk",()=>({map:Gh("#d49a55","#8f5a26")}))),0,.31,.03),i},window(i,t=Ie()){let e=new Ct,n=1.45,s=1.5,r=.13,o=tl(i),a=Fe?new Ut(new je(n-.1,s-.1),new Ne({map:o||Er(!1),toneMapped:!1})):new Ut(new je(n-.1,s-.1),new Ne({map:wn(256,256,(l,h,c)=>{let f=l.createLinearGradient(0,0,0,c);f.addColorStop(0,"#9fd4f3"),f.addColorStop(1,"#dff2fb"),l.fillStyle=f,l.fillRect(0,0,h,c),l.fillStyle="#fff";for(let[p,d,g]of[[60,70,18],[82,62,24],[106,72,18],[170,150,18],[194,142,25],[220,152,17]])l.beginPath(),l.arc(p,d,g,0,7),l.fill()})}));a.position.set(0,s/2,.012),e.add(a),e.userData.night=l=>{bv(e)||a.material.color.set(l?3491196:16777215)},e.userData.real=Fe,Fe&&ci.sweets.view(e,a,o);for(let l of[-1,1])dt(e,Qt(r,s,.13,.045,t),l*(n/2-r/2),s/2,.05);for(let l of[r/2,s-r/2])dt(e,Qt(n,r,.13,.045,t),0,l,.05);return dt(e,Qt(.075,s-.1,.09,.03,t),0,s/2,.05),dt(e,Qt(n-.1,.075,.09,.03,t),0,s/2,.052),dt(e,Qt(n+.2,.1,.26,.04,t),0,-.03,.1),e},frame(i,t=Ie()){let e=new Ct;if(Fe){let a=se(.8,1,!1,.3,.09);a.rotation.set(0,0,0),a.position.set(.02,-.04,.004),e.add(a)}let n=.8,s=1,r=.11,o=new Ut(new je(n-.1,s-.1),new mn({roughness:.9,map:tl(i)||wn(280,360,(a,l,h)=>{a.fillStyle="#f8edd6",a.fillRect(0,0,l,h),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#f1e6cb",a.beginPath(),a.ellipse(136,272,98,20,0,0,7),a.fill(),a.stroke(),a.beginPath(),a.arc(205,205,30,0,7),a.lineWidth=24,a.stroke(),a.strokeStyle="#d9643f",a.lineWidth=11,a.stroke(),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#d9643f",a.beginPath(),a.moveTo(62,166),a.lineTo(206,166),a.bezierCurveTo(206,240,180,266,134,266),a.bezierCurveTo(88,266,62,240,62,166),a.fill(),a.stroke(),a.fillStyle="#6a3a1c",a.beginPath(),a.ellipse(134,166,72,14,0,0,7),a.fill(),a.stroke(),a.lineWidth=9,a.lineCap="round";for(let c of[112,152])a.beginPath(),a.moveTo(c,132),a.bezierCurveTo(c-22,112,c+22,98,c,76),a.stroke()})}));o.position.z=.02,e.add(o);for(let a of[-1,1])dt(e,Qt(r,s,.08,.03,t),a*(n/2-r/2),0,.04);for(let a of[-1,1])dt(e,Qt(n,r,.08,.03,t),0,a*(s/2-r/2),.04);return e},lamp(){let i=new Ct;dt(i,me([[0,0],[.2,0,.03],[.2,.05,.03],[.05,.09,.02],[.03,.13,.02],[.027,1.45],[0,1.45]],Ie(),32),0,0,0),Fe&&i.add(se(.4,.4,!0,.55,.14));let t=me([[.27,1.38],[.17,1.8],[.155,1.8],[.255,1.38],[.27,1.38]],(Fe?ye.cloth(16510678):ae("#f7e8cc",.85)).clone(),40);return dt(i,t,0,0,0),t.userData.live=!0,t.material.side=Me,Qa(i,t,Fe),i},plant(i){let t=new Ct;Fe&&t.add(se(.44,.44,!0,.6)),i?i.pot(t):dt(t,me([[0,0],[.16,0,.03],[.215,.32],[.25,.32,.02],[.25,.42,.03],[.2,.42,.01],[.19,.38],[0,.38]],ae(Fe?"#bf7a55":"#cd7340",.8),36),0,0,0);let e=i?i.leaf():Qe("leaf",()=>({map:Ud("#86a058","#b5c981"),roughness:.55}));for(let[n,s,r,o]of[[0,.1,1,.36],[1.3,.62,.66,.31],[2.9,.6,.7,.31],[4.3,.66,.64,.3],[5.4,.5,.72,.3]]){let h=[],c=[],f=[];for(let y of[1,-1])for(let m=0;m<=16;m++)for(let u=0;u<=8;u++){let v=m/16,x=u/8*2-1,_=o/2*Math.pow(Math.sin(Math.PI*Math.pow(v,.78)),.85)+.012*(1-v),I=s*(.35+v*.9),E=.01*Math.sqrt(Math.max(0,1-x*x));h.push(_*x,r*v*Math.cos(I*.8),r*v*Math.sin(I)*.9+.1*x*x*_*4*.5+y*E),c.push(u/8,v)}let p=9,d=17*p;for(let y=0;y<2;y++)for(let m=0;m<16;m++)for(let u=0;u<8;u++){let v=y*d+m*p+u;y?f.push(v,v+p,v+1,v+1,v+p,v+p+1):f.push(v,v+1,v+p,v+1,v+p+1,v+p)}let g=new Se;g.setAttribute("position",new pe(h,3)),g.setAttribute("uv",new pe(c,2)),g.setIndex(f),g.computeVertexNormals(),dt(t,new Ut(g,e),0,.36,0,{r:[0,n,0],t:.009})}return t}},Nd=()=>Qe("gold",()=>({color:16171086,roughness:.27,metalness:.22,emissive:8012800,emissiveIntensity:.35})),el=(i,t,e)=>{let n=i*.52,s=Math.PI/5,r=10,o=60,a=[],l=[];for(let f of[1,-1])for(let p=0;p<=r;p++)for(let d=0;d<=o;d++){let g=d/o*Math.PI*2,y=Math.abs((g/(2*s)+.5)%1-.5)*2*s,m=Math.min(s,Math.sqrt(y*y+.016)),u=i*n*Math.sin(s)/(i*Math.sin(m)+n*Math.sin(s-m)),v=Math.sin(p/r*Math.PI/2);a.push(Math.sin(g)*u*v,Math.cos(g)*u*v,f*t*Math.cos(p/r*Math.PI/2))}let h=(r+1)*(o+1);for(let f=0;f<2;f++)for(let p=0;p<r;p++)for(let d=0;d<o;d++){let g=f*h+p*(o+1)+d,y=g+o+1;f?l.push(g,g+1,y,g+1,y+1,y):l.push(g,y,g+1,g+1,y,y+1)}let c=new Se;return c.setAttribute("position",new pe(a,3)),c.setAttribute("uv",new pe(new Float32Array(a.length/3*2),2)),c.setIndex(l),c.computeVertexNormals(),new Ut(c,e)},yn=(i,t,e=20)=>new Ut(new si(i,e,Math.round(e*.7)),t),nl=(i,t,e,n,s,r,o)=>{for(let a=0;a<s;a++){let l=a/s*6.283+.4,h=a%2?.75:.35,c=yn(1,ae(o,.55),12);c.scale.set(r*.26,r*.5,r*.07);let f=new Ct;c.position.y=r*.5,f.add(c),c.castShadow=c.receiveShadow=!0,f.position.set(t,e,n),f.rotation.set(0,l,0);let p=new Ct;p.rotation.x=h,f.remove(c),p.add(c),f.add(p),i.add(f)}},Pr=(i,t,e,n,s,r,o=.12,a=0)=>{let l=new Ct;l.position.set(t,e,n),l.rotation.set(o*Math.cos(a),0,-o*Math.sin(a)),dt(l,hn([[0,0,0],[.008,s*.5,0],[0,s,0]],.007,ae("#7f9a55"),6));for(let h=0;h<6;h++){let c=h/6*6.283,f=yn(1,ae(r,.7),7);f.scale.set(.034,.012,.022),dt(l,f,Math.cos(c)*.036,s+.008,Math.sin(c)*.036,{r:[0,-c,.25]})}dt(l,yn(.021,ae("#eebb48",.7),8),0,s+.014,0),i.add(l)},il=(i,t,e,n=Nd(),s=$h())=>{let r=new Ct;r.position.set(t,.042,.16),r.scale.setScalar(e),dt(r,Qt(.2,.055,.16,.012,s),0,.028,0),dt(r,Qt(.15,.035,.12,.01,s),0,.07,0),dt(r,me([[0,.085],[.062,.085,.01],[.055,.105,.01],[.018,.135,.02],[.018,.165,.01],[.032,.175,.01],[.03,.19,.01],[.075,.215,.03],[.125,.3,.03],[.133,.4],[.142,.408,.006],[.136,.418,.006],[.122,.41],[.11,.3],[0,.24]],n,36));for(let a of[-1,1])dt(r,hn([[a*.128,.385,0],[a*.185,.4,0],[a*.205,.345,0],[a*.165,.285,0],[a*.1,.262,0]],.0125,n,20));let o=el(.042,.012,n);dt(r,o,0,.33,.128,{r:[-.12,0,0]}),i.add(r)},Yh=(i,t)=>{let e=new Ct;for(let s of[-.42,.42])dt(e,hn([[s,0,0],[s,0,.36]],.018,i,4));dt(e,hn([[-.64,0,.36],[0,0,.36],[.64,0,.36]],.028,i,8));for(let s of[-.64,.64])dt(e,yn(.036,i,14),s,0,.36);let n=[[-.42,.62],[0,.92],[.42,.46]].map(([s,r],o)=>{let a=new Ct;return a.userData.live=!0,a.position.set(s,-.02,.36),t(a,r,o),a.rotation.y=[.35,-.25,.5][o],e.add(a),a});return Od(e,n),e};function Od(i,t){i.userData.wind=0,i.userData.sway=e=>{let n=i.userData.wind;t.forEach((s,r)=>{s.rotation.z=Math.sin(e*.8+r*1.7)*.035+Math.sin(e*4.2+r*.9)*.16*n,s.rotation.y=[.35,-.25,.5][r]+Math.sin(e*.5+r*2.1)*.35+Math.sin(e*2.6+r)*.7*n})}}Object.assign(Ln,{trophy(){let i=new Ct,t=se(1.5,.16,!1,.34,.12);t.rotation.set(0,0,0),t.position.set(0,-.05,.004),i.add(t),dt(i,Qt(1.55,.085,.3,.04,Ie()),0,0,.15);for(let e of[-.55,.55])dt(i,Qt(.05,.15,.18,.02,Ie()),e,-.1,.1);return il(i,-.48,1.12),il(i,-.02,.82),dt(i,me([[0,0],[.075,0,.02],[.095,.13,.02],[.083,.13,.01],[.075,.11],[0,.11]],ae("#f4ead6",.45),28),.48,.042,.16),nl(i,.48,.14,.16,7,.21,"#7f9c58"),i},mobile(){return Yh(Ie(),(i,t)=>{dt(i,hn([[0,0,0],[0,-t+.12,0]],.006,$h(),2)),dt(i,el(.155,.052,Qe("star",()=>({color:16763733,roughness:.38,emissive:9064960,emissiveIntensity:.38}))),0,-t,0)})},chest(){let i=new Ct,t=1.42,e=.5,n=.42;i.add(se(t,n,!1,.6));for(let o of[-1,1])for(let a of[-1,1])dt(i,me([[0,0],[.028,0,.01],[.04,.13],[0,.13]],Ie(),16),o*(t/2-.1),0,a*(n/2-.08));dt(i,Qt(t,e,n,.05,Ie()),0,.12+e/2,0),dt(i,Qt(t+.06,.05,n+.05,.024,Ie()),0,.12+e+.015,0);for(let o of[-1,1])for(let a of[0,1])dt(i,Qt(t/2-.07,e/2-.055,.03,.014,Ie()),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.005),dt(i,yn(.021,ae("#f1e2c4",.4),14),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.035);let s=.12+e+.04;dt(i,me([[0,0],[.055,0,.02],[.088,.08,.04],[.04,.17,.03],[.05,.21,.01],[.042,.21,.01],[.03,.17],[0,.1]],ae("#8fa7a0",.35),30),-.46,s,.02),Pr(i,-.47,s+.15,.02,.2,"#fbf3e4",.22,1.2),Pr(i,-.45,s+.15,.03,.25,"#e79a7c",.1,3.2),Pr(i,-.46,s+.15,.01,.17,"#fbf3e4",.38,5);let r=new Ct;r.position.set(.42,s,.02),r.rotation.y=.35,dt(r,Qt(.24,.15,.2,.014,ae("#f0dcc0",.8)),0,.075,0),dt(r,Qt(.25,.045,.21,.012,ae("#e8cfae",.8)),0,.165,0),dt(r,Qt(.045,.19,.214,.008,ae("#cf6f50",.6)),0,.096,0);for(let o of[-1,1])dt(r,new Ut(new He(.034,.011,8,20),ae("#cf6f50",.6)),o*.036,.205,0,{r:[.5,0,o*.5]});return i.add(r),i},desk(i={}){let t=i.wood||Ie(),e=i.body||ae("#f3ead9",.45),n=i.mic||ae("#6d5140",.45),s=new Ct,r=1.4,o=.62,a=.72;s.add(se(r,o,!1,.42)),dt(s,Qt(r,.06,o,.028,t),0,a,0);for(let m of[-1,1])for(let u of[-1,1])dt(s,me([[0,0],[.022,0,.008],[.036,a-.03],[0,a-.03]],i.leg||t,18),m*(r/2-.09),0,u*(o/2-.08));dt(s,Qt(.42,.17,o-.1,.02,t),.42,a-.11,0),dt(s,Qt(.36,.115,.025,.012,t),.42,a-.112,o/2-.045),dt(s,yn(.018,i.knob||ae("#f1e2c4",.4),14),.42,a-.112,o/2-.022);let l=a+.03;dt(s,Qt(.25,.018,.17,.008,e),-.06,l+.009,-.15),dt(s,Qt(.05,.14,.03,.012,e),-.06,l+.07,-.17),dt(s,Qt(.72,.44,.045,.03,e),-.06,l+.3,-.14);let h=Qe("screen"+(i.id||""),()=>({roughness:.35,emissive:16777215,emissiveIntensity:.25,map:wn(384,224,i.screen||((m,u,v)=>{let x=m.createLinearGradient(0,0,0,v);x.addColorStop(0,"#cfe6df"),x.addColorStop(1,"#f8ecd0"),m.fillStyle=x,m.fillRect(0,0,u,v),m.fillStyle="#a9c487",m.beginPath(),m.ellipse(110,250,190,90,0,0,7),m.fill(),m.fillStyle="#8fb06f",m.beginPath(),m.ellipse(300,260,180,80,0,0,7),m.fill(),m.fillStyle="#fff7e2",m.beginPath(),m.arc(292,62,26,0,7),m.fill(),m.fillStyle="rgba(255,255,255,.88)",m.beginPath(),m.roundRect(22,24,112,120,12),m.fill(),m.fillStyle="#d58a68";for(let _=0;_<4;_++)m.beginPath(),m.roundRect(36,42+_*25,[84,60,74,48][_],9,4),m.fill()}))}));h.emissiveMap=h.map,s.userData.live2=m=>{h.emissiveIntensity=m},dt(s,new Ut(new je(.66,.38),h),-.06,l+.3,-.1155,{ns:1}),dt(s,Qt(.4,.018,.14,.008,i.body||ae("#f3ead9",.5)),-.08,l+.009,.11);let c=Qe("keys"+(i.id||""),()=>({roughness:.6,map:wn(256,96,(m,u,v)=>{m.fillStyle=i.keys?.[0]||"#e6d9c0",m.fillRect(0,0,u,v);for(let x=0;x<4;x++)for(let _=0;_<12;_++)m.fillStyle=(_*7+x*3)%11===0?i.keys?.[1]||"#a9bd86":i.keys?.[2]||"#fffaf0",m.beginPath(),m.roundRect(5+_*20.7,5+x*22.6,17,18,4),m.fill()})}));dt(s,new Ut(new je(.375,.118),c),-.08,l+.0195,.11,{r:[-Math.PI/2,0,0],ns:1}),dt(s,Qt(.055,.026,.085,.013,i.body||ae("#fffaf0",.4)),.2,l+.013,.12),dt(s,me([[0,0],[.068,0,.01],[.068,.018,.008],[.012,.028,.01],[.009,.17],[0,.17]],n,28),-.5,l,.08);let f=new Ct;if(f.position.set(-.5,l+.235,.08),f.rotation.set(-.3,.5,0),dt(f,me([[0,-.085],[.034,-.08,.01],[.036,.012],[0,.012]],n,26)),dt(f,me([[.04,.01],[.042,.022,.004],[.036,.022]],i.gold||Nd(),26)),dt(f,me([[0,.088],[.028,.082,.02],[.039,.05,.02],[.036,.022],[0,.022]].reverse(),Qe("mesh",()=>({color:14273976,roughness:.4,metalness:.4})),26)),s.add(f),i.mug){let m=new Ct;i.mug(m),m.position.set(.34,l,.1),s.add(m)}else vo(s,.34,l,.1,"#d9785a",.95);let p=ae("#fff3dc",.6).clone();dt(s,me([[0,0],[.06,0,.01],[.064,.022,.006],[.05,.026]],i.gold||t,28),.54,l,-.12);let d=me(Array.from({length:19},(m,u)=>{let v=u/18*Math.PI,x=-Math.cos(v);return[Math.sin(v)*.092*(1-.13*x),.125+x*.118]}),p,30);dt(s,d,.54,l+.012,-.12);let g=new Oi(16760954,3.2,6,1.6),y=go(.95);return g.position.set(.54,l+.3,.12),y.position.set(.54,l+.13,-.12),g.visible=y.visible=!1,s.add(g,y),s.userData.night=m=>{g.visible=y.visible=!!m,g.intensity=3.4*(m||0),y.material.opacity=m,p.emissive.set(m?16761466:0),p.emissiveIntensity=.95*(m||0),h.emissiveIntensity=m===1?.5:.25},s},chair(){let i=new Ct,t=ye.cloth(11911311);i.add(se(.44,.44,!0,.5,.16));for(let e of[-1,1])for(let n of[-1,1])dt(i,hn([[e*.2,0,n*.2],[e*.15,.42,n*.15]],.021,Ie(),4));dt(i,me([[0,.4],[.235,.4,.02],[.24,.445,.02],[0,.445]],Ie(),40)),dt(i,me([[0,.44],[.2,.44,.02],[.222,.475,.03],[.19,.505,.03],[0,.512]],t,40));for(let e of[-.13,0,.13])dt(i,hn([[e,.43,.19],[e*1.12,.8,.265]],.013,Ie(),4));dt(i,hn([[-.215,.8,.2],[-.12,.815,.262],[0,.82,.28],[.12,.815,.262],[.215,.8,.2]],.032,Ie(),24));for(let e of[-1,1])dt(i,yn(.032,Ie(),12),e*.215,.8,.2);return i},bed(){let i=Ie(),t=ye.cloth(16512230);return qh({frame:i,leg:i,quilt:Jh(),uv:[1.12,1.12],fold:ye.cloth(16182486),linen:t,pillow:t,head(e){for(let n of[-.55,.55])dt(e,me([[0,0],[.036,0,.01],[.04,1.04],[0,1.04]],i,22),n,0,-.93),dt(e,yn(.052,i,18),n,1.07,-.93);dt(e,hn([[-.55,.93,-.93],[-.28,1.02,-.93],[0,1.05,-.93],[.28,1.02,-.93],[.55,.93,-.93]],.036,i,30)),dt(e,Qt(1.1,.07,.045,.018,i),0,.5,-.93);for(let n=-3;n<=3;n++)dt(e,hn([[n*.138,.5,-.93],[n*.138,1.04-mv(n)*.013,-.93]],.017,i,4))},foot(e){for(let n of[-.55,.55])dt(e,me([[0,0],[.034,0,.01],[.036,.55],[0,.55]],i,20),n,0,.93),dt(e,yn(.044,i,16),n,.575,.93);dt(e,Qt(1.1,.065,.045,.018,i),0,.5,.93),dt(e,Qt(1.1,.055,.04,.016,i),0,.32,.93)},extra(e){dt(e,Vi(.36,.3,.15,ye.cloth(13595730)),.2,pv+.17,-.43,{r:[-1.02,0,.18]})}})},stool(i=13595730,t=Ie()){let e=new Ct;e.add(se(.4,.4,!0,.55,.16));for(let n=0;n<3;n++){let s=n/3*6.283+.5;dt(e,hn([[Math.cos(s)*.19,0,Math.sin(s)*.19],[Math.cos(s)*.13,.32,Math.sin(s)*.13]],.022,t,4))}return dt(e,me([[0,.3],[.215,.3,.02],[.22,.335,.02],[0,.335]],t,36)),dt(e,me([[0,.33],[.2,.33,.03],[.228,.375,.03],[.19,.43,.05],[0,.44]],ye.cloth(i),40)),dt(e,yn(.017,ae("#f1e2c4",.6),12),0,.438,0),e},stool2(){return Ln.stool(15786694)},nook(i){let t=new Ct,[e,n]=i?.nook||[13620651,16050898];t.add(se(1.5,1.18,!0,.32,.1));let s=me([[0,0],[1,0,.01],[1,.022,.01],[0,.022]],ye.cloth(e),64);dt(t,s,0,0,0,{ns:1}),s.scale.set(.76,1,.6);let r=new Ut(new He(1,.022,8,72),ye.cloth(n));if(dt(t,r,0,.02,0,{r:[Math.PI/2,0,0],ns:1}),r.scale.set(.75,.59,1),i)i.cushion(t);else{let f=Vi(.64,.52,.27,ye.cloth(10334836)),p=f.geometry.attributes.position;for(let d=0;d<p.count;d++){let g=p.getX(d),y=p.getY(d),m=Math.hypot(g,y);p.setZ(d,p.getZ(d)*(1-.45*Math.exp(-m*m/.006))*(1+.05*Math.sin(Math.atan2(y,g)*8)*Math.exp(-m*m/.03)))}f.geometry.computeVertexNormals(),dt(t,f,-.24,.145,-.04,{r:[-Math.PI/2,0,.35]}),dt(t,yn(.027,ae("#f1e2c4",.5),14),-.24,.222,-.04).scale.y=.6}let o=.025;[["#d9785a",.26,.19,.1],["#f1e4c8",.25,.18,-.15],["#8a9d5f",.22,.16,.22]].forEach(([f,p,d,g])=>{let y=new Ct;y.position.set(.42,o,-.18),y.rotation.y=g,dt(y,Qt(p,.042,d,.008,ae(f)),0,.021,0),dt(y,Qt(p-.012,.03,d-.004,.003,ae("#fbf4e4",.9)),.008,.021,.004),t.add(y),o+=.043});let a=new Ct;a.userData.live=!0,t.userData.book=a,a.position.set(.26,.026,.24),a.rotation.y=-.35;let l=Qe("page",()=>({roughness:.9,side:Me,map:wn(256,192,(f,p,d)=>{f.fillStyle="#fdf6e6",f.fillRect(0,0,p,d),f.fillStyle="#bcd3a0",f.beginPath(),f.ellipse(64,170,70,46,0,0,7),f.fill(),f.fillStyle="#f0c14f",f.beginPath(),f.arc(88,56,18,0,7),f.fill(),f.fillStyle="#d9785a",f.fillRect(40,104,34,28),f.beginPath(),f.moveTo(34,106),f.lineTo(57,82),f.lineTo(80,106),f.fill(),f.fillStyle="#b9a48a";for(let g=0;g<6;g++)f.fillRect(150,44+g*20,[80,72,84,60,78,40][g],5)})}));dt(a,Qt(.36,.012,.25,.005,ae("#d9785a")),0,.006,0);let h=new je(.34,.235,24,1),c=h.attributes.position;for(let f=0;f<c.count;f++){let p=Math.abs(c.getX(f))/.17;c.setZ(f,.028*Math.sqrt(p)*(1.25-p*.75))}return h.computeVertexNormals(),dt(a,new Ut(h,l),0,.014,0,{r:[-Math.PI/2,0,0]}),t.add(a),t},yarn(){let i=new Ct,t=ye.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=Me,i.add(se(.42,.42,!0,.55,.14)),dt(i,me([[0,0],[.17,0,.03],[.225,.25],[.205,.25],[.155,.03],[0,.03]],t,44)),dt(i,new Ut(new He(.216,.018,10,52),ye.basket()),0,.252,0,{r:[Math.PI/2,0,0]});let e=n=>Qe("yarn"+n,()=>({color:n,roughness:1,bumpScale:3,bumpMap:wn(128,128,(s,r,o)=>{s.fillStyle="#777",s.fillRect(0,0,r,o),s.lineWidth=3;for(let a=-20;a<40;a++)s.strokeStyle=a&1?"#fff":"#222",s.beginPath(),s.moveTo(a*8,0),s.lineTo(a*8+64,o),s.stroke()},2,2)}));return[[-.075,.235,.05,.115,"#d98a6c"],[.09,.225,.055,.105,"#f3e6cc"],[.01,.24,-.085,.11,"#98ab70"]].forEach(([n,s,r,o,a],l)=>dt(i,yn(o,e(a),24),n,s,r,{r:[l,l*2,.4]})),i},flowers(i={}){let t=i.wood||Ie(),e=new Ct,n=.86,s=.32,r=.24;e.add(se(n,s,!1,.55));for(let o of[-1,1])for(let a of[.06,.175])dt(e,Qt(n,.105,.03,.012,t),0,a+.02,o*(s/2-.015));for(let o of[-1,1])for(let a of[.06,.175])dt(e,Qt(.03,.105,s-.05,.012,t),o*(n/2-.03),a+.02,0);return dt(e,Qt(n-.07,.03,s-.06,.01,i.soil||ae("#6b4a33",1)),0,r-.045,0,{ns:1}),i.bloom?i.bloom(e):[[-.27,"#fbf3e4"],[0,"#e79a7c"],[.27,"#f3d27a"]].forEach(([o,a],l)=>{nl(e,o,.19,0,8,.2,l%2?"#8aa562":"#7a9853");for(let h=0;h<4;h++)Pr(e,o+[-.05,.06,.02,-.03][h],.2,[.03,.05,-.05,-.06][h],.19+h*.028+l%2*.02,a,.3,h*1.6+l)}),e}});var ci={sweets:pd({bed:qh,pad:Vi,desk:i=>Ln.desk(i),flowers:i=>Ln.flowers(i),sprig:nl,flower:Pr,put:dt,box:Qt,turn:me,tube:hn,ball:yn,star:el,mat:Qe,col:ae,tex:wn,cup1:il,lampOn:Qa,hang:Yh,picture:tl}),studio:md({bed:qh,desk:i=>Ln.desk(i),flowers:i=>Ln.flowers(i),sprig:nl,flower:Pr,put:dt,box:Qt,turn:me,tube:hn,ball:yn,star:el,pad:Vi,mat:Qe,col:ae,tex:wn,cup1:il,lampOn:Qa,hang:Yh,leafTex:Ud,plant:i=>Ln.plant(i),window:(i,t)=>Ln.window(i,t),frame:(i,t)=>Ln.frame(i,t)})},gv=/^art-(mic|moon)$/,sl=(i,t)=>{let e=(i?.[t]||"").split("-")[0];return Object.hasOwn(ci,e)?ci[e]:void 0};async function Fd(i,t,e={}){for(let s in e)ja[s]=e[s],xo[s]?.dispose(),delete xo[s];let n=await Ed(t,{lampOn:Qa,swing:Od,picture:tl,skyOf:Er,view:(s,r,o)=>ci.sweets.view(s,r,o)});return ci[i]?.end?.(),ci[i]=n,n.names}var Bd=i=>{let t={},e="";return{dress(n){let s=n.filter(r=>ci[r.split(":")[0]]?.names?.includes(r.split(":")[1]));if(s.join()!==e){e=s.join();for(let r in t)s.includes(r)||(t[r].off(),delete t[r]);for(let r of s){let[o,a]=r.split(":");t[r]??(t[r]=ci[o].wear(a,i))}}},step(n){let s=Math.max(0,Math.min(1,-(i.B.legL.rotation.x+i.B.legR.rotation.x)/2/1.42)),r=s*s*(3-2*s);for(let o in t)t[o].step({...n,s:r})},get on(){return Object.keys(t)}}},_v={nook:"cushion",yarn:"cushion",stool:"table",stool2:"table",desk:"shelf",chair:"shelf",chest:"trophy",flowers:"plant",bed:"sofa",fridge:"trophy",kitchen:"trophy",tv:"shelf",washer:"plant"},Pd=Ad({put:dt,box:Qt,turn:me,tube:hn,ball:yn,mat:Qe,col:ae,tex:wn,wood:Ie,pad:Vi,look:i=>ci[i]?.look}),yv=(i,t)=>{let e=_v[i]||i,n=sl(t,e),s=t?.[e]||"";if(Pd[i])return Pd[i](n?s.split("-")[0]:"");if(i==="nook")return Ln.nook(n);if(/^stool/.test(i)){let r=n?.stool;return r?Ln.stool(r[i==="stool"?0:1],n.stoolLeg()):Ln[i]()}return i==="window"?(n||Ln).window(/^(out-\w+|\w+-out)$/.test(t?.out)?t.out:""):i==="frame"?n?n.frame(s):gv.test(s)?ci.studio.frame(s):Ln.frame(/^art-/.test(s)?s:""):(n?.[i]||Ln[i])()},ki=2.95,Id=(i,t,e,n)=>{let s=i/2,r=t/2;return{W:i,D:t,me:[e+.05,.85],place:{rug:[e,0,n,0],sofa:[e-.2,0,-r+.6,0],table:[s-1,0,.45,0],snack:[s-1,.61,.45,.5],shelf:[-s+.23,0,-.35,Math.PI/2],window:[e-.2,1.25,-r,0],frame:[-s,1.75,1.05,Math.PI/2],lamp:[e+1.4,0,-r+.45,0],plant:[-s+.72,0,-r+.6,.4]}}},li={now:{W:4.8,D:4.8,me:[-.05,1],place:{rug:[.25,0,.55,0],sofa:[.45,0,-1.8,0],table:[1.62,0,-.35,0],snack:[1.62,.61,-.35,.5],shelf:[-2.17,0,-.55,Math.PI/2],window:[.45,1.25,-2.4,0],frame:[-2.4,1.75,.95,Math.PI/2],lamp:[2.02,0,-1.95,0],plant:[-1.68,0,-1.88,.4]}},a:Id(6.4,4.8,-.3,.45),b:Id(7.2,5.4,-.3,.45)};li.home={...li.b,place:{...li.b.place,bed:[-2.95,0,-1.64,0],sofa:[-.12,0,-2.1,0],window:[-.12,1.25,-2.7,0],lamp:[1.38,0,-2.25,0],shelf:[-3.37,0,.17,Math.PI/2],frame:[-3.6,1.75,1.3,Math.PI/2],plant:[-1.82,0,-2.11,.4],trophy:[2.5,1.52,-2.7,0],mobile:[-2.05,2.62,-2.7,0],chest:[2.5,0,-2.44,0],desk:[-3.24,0,1.42,Math.PI/2],chair:[-2.6,0,1.4,Math.PI/2],stool:[2.02,0,1.34,0],stool2:[3.2,0,-.44,.6],nook:[.35,0,2.02,.1],yarn:[1.42,0,2.32,.4],flowers:[2.98,0,2.42,0],fridge:[1.71,0,-2.38,0],kitchen:[2.76,0,-2.38,0],tv:[-3.37,0,.06,Math.PI/2],washer:[-1.96,0,-2.38,0]}};li.home.life={out:["shelf","plant","chest"],place:{sofa:[-.44,0,-2.1,0],window:[-.44,1.25,-2.7,0],lamp:[1.05,0,-2.36,0],trophy:[2.68,1.8,-2.7,0]}};var vv=li.now.place;function Ld(i){let t=new Map,e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=r=>{for(let o of r.children)if(!o.userData.live)if(o.isMesh&&!o.material.transparent&&!o.children.length){let a=o.material.uuid+o.castShadow;(t.get(a)??t.set(a,[]).get(a)).push(o)}else s(o)};s(i);for(let r of t.values()){if(r.length<2)continue;let o=r.map(l=>{let h=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let c in h.attributes)["position","normal","uv"].includes(c)||h.deleteAttribute(c);return h.applyMatrix4(n.clone().multiply(l.matrixWorld))}),a=new Ut(Rd(o),r[0].material);a.castShadow=r[0].castShadow,a.receiveShadow=!0,r.forEach(l=>l.removeFromParent()),e.push(a)}e.forEach(r=>i.add(r))}function xv(i,t){let e=new Ct;i?i(e,-.06):vo(e,0,-.06,0,"#f7eedb");let n=new Ct,s=ae("#d9785a");for(let d of[-1,1]){let g=new Ct;g.rotation.z=d*.22,dt(g,Qt(.155,.012,.2,.004,s),d*.078,0,0),dt(g,Qt(.146,.016,.188,.004,ae("#fdf6e6",.9)),d*.075,.012,0),n.add(g)}let r=new Ct;dt(r,Qt(.142,.003,.184,.001,ae("#fdf6e6",.9)),.073,0,0),r.position.y=.022,n.add(r),n.userData.page=r;let o=new Ct,a=ae("#8fa7a0",.4);dt(o,me([[0,0],[.078,0,.02],[.085,.11,.02],[.07,.125,.01],[.06,.12],[0,.1]],a,28),0,-.06,0),dt(o,hn([[0,-.03,.07],[0,.02,.15],[0,.09,.21]],.014,a,10)),dt(o,me([[0,0],[.036,.012,.004],[.034,.02],[0,.02]],a,18),0,.088,.208,{r:[.75,0,0]}),dt(o,hn([[0,.055,.05],[0,.14,.02],[0,.13,-.09],[0,.01,-.082]],.011,a,18)),o.userData.tip=[0,.1,.225];let l=new Ct,h=Qe("ladle",()=>({color:12896463,roughness:.3,metalness:.6}));dt(l,hn([[0,0,-.12],[0,0,.2],[0,-.02,.42],[0,-.16,.56]],.016,h,20)),dt(l,hn([[0,0,-.2],[0,0,.02]],.026,Ie(),6));let c=me([[0,0],[.055,.012,.01],[.075,.055],[.066,.055],[.048,.02],[0,.012]],h,24);c.material.side=Me,dt(l,c,0,-.21,.575);let f=new Ct;dt(f,me([[0,-.1],[.03,-.085,.01],[.085,.02,.04],[.06,.075,.03],[0,.085]],ae("#e2495a",.4),26));for(let d=0;d<5;d++){let g=d*1.257;dt(f,yn(.028,ae("#7fae57",.7),10),Math.cos(g)*.035,.085,Math.sin(g)*.035).scale.set(1.2,.4,.8)}for(let d=0;d<10;d++){let g=d*2.4;dt(f,yn(.007,ae("#fbe3a8",.6),6),Math.cos(g)*.07,-.03+d%4*.022,Math.sin(g)*.07,{ns:1})}let p=new Ct;return dt(p,Vi(.62,.52,.3,{sweets:()=>ye.cloth(15968696),studio:()=>ye.cloth(3819120)}[t]?.()||ci[t]?.hug?.()||Jh())),{cup:e,book:n,can:o,ladle:l,berry:f,cushion:p}}function Mv(i,t,e){let n=new Ct,s=sl(e,"wall"),r=sl(e,"floor"),o=r?r.skirt():Ie(),a=s?s.wall():Fe?ye.wall():ae("#f4e0be",.95),l=r?r.floor():Fe?ye.floor():Qe("floor",()=>({roughness:.7,map:wn(1024,1024,(y,m,u)=>{let x=u/13;for(let _=0;_<13;_++){let I=-os()*300;for(;I<m;){let E=300+os()*200;y.save(),y.beginPath(),y.rect(I,_*x,E,x),y.clip(),y.translate(I,_*x),Zh(y,E,x,["#e6b97d","#e0b073","#ebc28a"][os()*3|0],"#b67e40",7),y.restore(),y.strokeStyle="#a9713a",y.lineWidth=2.5,y.strokeRect(I,_*x,E,x),I+=E}}})})),h=.12,c=Qt(i+h,.16,t+h,.03,l);dt(n,c,-h/2,-.08,-h/2);let f=c.geometry.attributes.uv,p=c.geometry.attributes.position;for(let y=0;y<f.count;y++)f.setXY(y,p.getX(y)/5+.5,p.getZ(y)/5+.5);let d=Qt(i+h,ki,h,.03,a),g=Qt(h,ki,t+h,.03,a);if(dt(n,d,-h/2,ki/2-.001,-t/2-h/2),dt(n,g,-i/2-h/2,ki/2-.001,-h/2),s)for(let[y,m]of[[d,"getX"],[g,"getZ"]]){let u=y.geometry.attributes.uv,v=y.geometry.attributes.position;for(let x=0;x<u.count;x++)u.setXY(x,v[m](x)/1.2,v.getY(x)/ki+.5)}if(dt(n,Qt(i,.14,.05,.02,o),0,.07,-t/2+.02,{t:.008}),dt(n,Qt(.05,.14,t,.02,o),-i/2+.02,.07,0,{t:.008}),Fe&&Sv(n,i,t),Fe){let y=se(i+.3,t+.3,!1,.34,.9);y.position.set(-.05,-.156,.12),n.add(y)}return n}function zd(i=!1,t=["now"],e=null,n){Fe=i,Dd=n||(()=>{});let s=new Ct,r={};for(let h of t)s.add(r[h]=Mv(li[h].W,li[h].D,e));let o={};for(let h in li[t[0]].place)s.add(o[h]=yv(h,e));let a=i?xv(sl(e,"snack")?.mug,(e?.sofa||"").split("-")[0]):null;if(Fe=!1,i)for(let h in o)Ld(o[h]);if(i)for(let h in r)Ld(r[h]);let l=h=>{for(let c in r)r[c].visible=c===h;for(let c in o){let[f,p,d,g]=li[h].place[c];o[c].position.set(f,p,d),o[c].rotation.y=g}};return l(t[0]),{g:s,it:o,sh:r,hand:a,size:l,night(h){for(let c in o)o[c].userData.night?.(c==="window"?+h:Math.max(0,+h))},sway(h){for(let c in o)o[c].userData.sway?.(h)}}}var bv=i=>i.userData.real;function Sv(i,t,e){let n=document.createElement("canvas");n.width=4,n.height=64;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,64);r.addColorStop(0,"rgba(60,36,20,0)"),r.addColorStop(.6,"rgba(60,36,20,.10)"),r.addColorStop(1,"rgba(60,36,20,.34)"),s.fillStyle=r,s.fillRect(0,0,4,64);let o=new Sn(n);o.colorSpace=qe;let a=new Ne({map:o,transparent:!0,depthWrite:!1,side:Me}),l=(p,d,g,y)=>{let m=new Ut(new je(p,d),a);m.position.set(...g),m.rotation.set(...y),m.renderOrder=1,i.add(m)},h=.55,c=Math.PI/2,f=.02;l(t,h,[0,.003,-e/2+h/2-f],[c,0,0]),l(e,h,[-t/2+h/2-f,.0035,0],[c,0,c]),l(ki,h,[-t/2+h/2-f,ki/2,-e/2+.003],[0,0,-c]),l(ki,h,[-t/2+.003,ki/2,-e/2+h/2-f],[c,-c,0])}function wv(i){let t=ye.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=Me;let e=me([[0,0],[.2,0,.03],[.255,.27],[.235,.27],[.185,.03],[0,.03]],t,48);dt(i,e,0,.16,.03),e.scale.set(1.12,1,.6);let n=ye.basket(),s=new Ut(new He(.248,.019,10,60),n);dt(i,s,0,.43,.03,{r:[Math.PI/2,0,0]}),s.scale.set(1.12,.6,1);for(let r of[-1,1])dt(i,hn([[r*.285,.42,-.05],[r*.3,.5,-.02],[r*.3,.5,.07],[r*.285,.42,.1]],.014,n),0,0,0)}var Kh=2.79;function kd(i,t,e,n){if(!i)return se(.62,.42,!0,.62,.2);let s=e/Kh,r=t.g.position;i.scale.setScalar(s*1.25),i.rotation.z=t.g.rotation.y,i.position.set(r.x,n?Mo+.012:.036,r.z+(n?.12*s:0))}var{sin:Ir,cos:Ds,hypot:bo,max:Gn,min:Lr,abs:Vd,PI:rl}=Math,as={rug:"ラグ",sofa:"ソファ",table:"お茶のテーブル",shelf:"本棚",window:"窓",frame:"額の絵",lamp:"フロアランプ",plant:"観葉植物",trophy:"トロフィー棚",mobile:"星のモビール",chest:"チェスト",desk:"配信デスク",chair:"いす",stool:"赤いスツール",stool2:"白いスツール",nook:"絵本コーナー",bed:"ベッド",yarn:"毛糸のかご",flowers:"お花の木箱",fridge:"冷蔵庫",kitchen:"キッチン",tv:"テレビ",washer:"洗濯機"},al={fridge:1,kitchen:1,tv:1,washer:1},$e={window:1,frame:1,trophy:1,mobile:1},Us={rug:1},ll={rug:1,nook:1},cl={snack:"table"},Dr={table:[.56,.56],stool:[.23,.22],stool2:[.23,.22],lamp:[.27,.2],plant:[.36,.27],yarn:[.23,.22],chair:[.25,.25]},ol={rug:[1.5,1.05],nook:[.76,.6]},Ev=2.95;function Hd(i,{W:t,D:e}){let n={},s=new de,r=new de,o=new _n;for(let x in i){let _=i[x],I=n[x]=new _n;_.updateMatrixWorld(!0),s.copy(_.matrixWorld).invert(),_.traverse(E=>{E.isMesh&&!E.material.transparent&&(E.geometry.boundingBox??E.geometry.computeBoundingBox(),I.union(o.copy(E.geometry.boundingBox).applyMatrix4(r.multiplyMatrices(s,E.matrixWorld))))})}let a=(x,_,I)=>Array.from({length:I},(E,C)=>[Ds(C/I*2*rl)*x,Ir(C/I*2*rl)*_]),l=Object.fromEntries(Object.keys(i).map(x=>{let _=n[x];return[x,Dr[x]?a(Dr[x][0],Dr[x][0],16):ol[x]?a(...ol[x],24):[[_.min.x,_.min.z],[_.max.x,_.min.z],[_.max.x,_.max.z],[_.min.x,_.max.z]]]})),h=Object.fromEntries(Object.keys(i).map(x=>{let _=n[x];return[x,Dr[x]||ol[x]?l[x]:[[_.min.x,_.min.z],[_.max.x,_.min.z],[_.max.x,_.max.z],[_.min.x,_.max.z]]]}));h.plant=[[n.plant.min.x,n.plant.min.z],[n.plant.max.x,n.plant.min.z],[n.plant.max.x,n.plant.max.z],[n.plant.min.x,n.plant.max.z]];let c=Object.fromEntries(Object.keys(i).map(x=>[x,[{f:l[x],a:n[x].min.y,b:n[x].max.y}]]));{let x=n.desk;c.desk=[{f:l.desk,a:x.min.y,b:.8},{f:[[x.min.x,-.2],[x.max.x,-.2],[x.max.x,x.max.z],[x.min.x,x.max.z]],a:.8,b:x.max.y}]}let f=(x,[_,,I,E])=>{let C=Ds(E),D=Ir(E);return x.map(([M,S])=>[_+M*C+S*D,I-M*D+S*C])},p=(x,_)=>{for(let[I,E]of[[x,_],[_,x]])for(let C=0;C<I.length;C++){let D=I[C],M=I[(C+1)%I.length],S=D[1]-M[1],L=M[0]-D[0],Y=1e9,W=-1e9,V=1e9,w=-1e9;for(let G of I){let N=G[0]*S+G[1]*L;Y=Lr(Y,N),W=Gn(W,N)}for(let G of E){let N=G[0]*S+G[1]*L;V=Lr(V,N),w=Gn(w,N)}let B=.004*bo(S,L);if(W<=V+B||w<=Y+B)return!1}return!0},d=(x,_)=>{if(_=[..._],$e[x]){let M=n[x],S=Vd(_[3])>.1,L=S?e:t,Y=Gn(-L/2-(S?-M.max.x:M.min.x)+.03,Lr(L/2-(S?-M.min.x:M.max.x)-.03,S?_[2]:_[0]));return _[1]=Gn(.2-M.min.y,Lr(Ev-.02-M.max.y,_[1])),S?[-t/2,_[1],Y,rl/2]:[Y,_[1],-e/2,0]}let I=1e9,E=-1e9,C=1e9,D=-1e9;for(let[M,S]of f(h[x],_))I=Lr(I,M),E=Gn(E,M),C=Lr(C,S),D=Gn(D,S);return _[0]+=Gn(0,-t/2+.02-I)-Gn(0,E-t/2+.01),_[2]+=Gn(0,-e/2+.02-C)-Gn(0,D-e/2+.01),_},g=(x,_)=>{let I=d(x,_);return bo(I[0]-_[0],I[1]-_[1],I[2]-_[2])<1e-6};return{box:n,flat:l,spin:f,cross:p,keep:d,inside:g,hit:(x,_,I,E={})=>{if(Us[x])return null;let C=c[x].map(D=>({f:f(D.f,_),a:_[1]+D.a,b:_[1]+D.b}));for(let D in I){if(D===x||Us[D]||E[D]||cl[D])continue;let M=I[D];for(let S of c[D]){let L=M[1]+S.a+.01,Y=M[1]+S.b-.01,W=null;for(let V of C)if(V.b>L&&Y>V.a&&p(V.f,W??(W=f(S.f,M))))return D}}return null},near:(x,_,I,E=1.4)=>{if(_=d(x,_),I(_))return _;for(let C=.05;C<=E;C+=.05){let D=Gn(8,Math.round(C*40));for(let M=0;M<D;M++){let S=M/D*2*rl,L=[..._];if($e[x]?(L[1]+=Ir(S)*C,Vd(_[3])>.1?L[2]+=Ds(S)*C:L[0]+=Ds(S)*C):(L[0]+=Ds(S)*C,L[2]+=Ir(S)*C),g(x,L)&&I(L))return L}}return null},gap:(x,_,I,E)=>{let C=Ds(_[3]),D=Ir(_[3]),M=I-_[0],S=E-_[2],L=M*C-S*D,Y=M*D+S*C;if(Dr[x])return bo(L,Y)-Dr[x][1];let W=n[x],V=x==="nook"?.14:0;return bo(Gn(W.min.x+V-L,0,L-W.max.x+V),Gn(W.min.z+V-Y,0,Y-W.max.z+V))},over:(x,_,I,E)=>{let C=Ds(_[3]),D=Ir(_[3]),M=I-_[0],S=E-_[2],[L,Y]=ol[x];return bo((M*C-S*D)/L,(M*D+S*C)/Y)<1}}}var{sin:Zt,cos:Jn,abs:ls,min:Bn,max:tn,PI:we,hypot:Hi,atan2:Ns,floor:Gi,exp:hl}=Math,jt=(i,t,e)=>i+(t-i)*e,Kn=i=>(i=tn(0,Bn(1,i)),i*i*(3-2*i)),vn=(i,t)=>{let e=(t-i)%(2*we);return e>we&&(e-=2*we),e<-we&&(e+=2*we),e},ke=(i,t,e,n=.5)=>Kn((i-t)/n)*(1-Kn((i-e)/n));function Gd(i,t,e,n,s){let o=1.32/Kh,{W:a,D:l,me:h}=n.size,c=t.it,f=i.B,p=i.g,d=(P,Q=0,et=0,st=0)=>(c[P].updateMatrixWorld(!0),new k(Q,et,st).applyMatrix4(c[P].matrixWorld));p.scale.setScalar(o),p.rotation.order="YXZ";let g=t.hand;for(let P in g)g[P].scale.setScalar(1/o),g[P].visible=!1,f.chest.add(g[P]);let y=(P,Q,et,st,At=0,Nt=0,he=0)=>{g[P].visible=!0,g[P].position.set(Q,et-.8,st),g[P].rotation.set(At,Nt,he)},m={},u=(P,Q)=>m[P]??(m[P]=(()=>{let et=document.createElement("canvas");et.width=et.height=96;let st=et.getContext("2d");return Q(st),Pn(et)})()),v=(P,Q)=>et=>{et.font='700 74px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif',et.textAlign="center",et.textBaseline="middle",et.lineJoin="round",et.strokeStyle="#fffaf0",et.lineWidth=12,et.strokeText(P,48,52),et.fillStyle=Q,et.fillText(P,48,52)},x=P=>{P.beginPath(),P.moveTo(48,82),P.bezierCurveTo(-6,44,18,6,48,32),P.bezierCurveTo(78,6,102,44,48,82),P.lineJoin="round",P.strokeStyle="#fffaf0",P.lineWidth=10,P.stroke(),P.fillStyle="#ef8296",P.fill()},_=P=>Q=>{let et=Q.createRadialGradient(48,48,0,48,48,46);et.addColorStop(0,`rgba(${P},.9)`),et.addColorStop(1,`rgba(${P},0)`),Q.fillStyle=et,Q.fillRect(0,0,96,96)},I={note:[()=>u("note",v("♪","#d9785a")),.24,1.6],zz:[()=>u("zz",v("z","#7f8fc4")),.22,2.6],heart:[()=>u("heart",x),.22,1.5],drop:[()=>u("drop",_("150,205,235")),.055,.55],steam:[()=>u("steam",_("255,255,255")),.16,1.8]},E=Array.from({length:14},()=>{let P=new ns(new Ui({transparent:!0,depthWrite:!1,toneMapped:!1}));return P.visible=!1,P.renderOrder=5,t.g.add(P),{s:P,t:9,n:1}}),C=(P,Q,et)=>{let st=E.find(Be=>!Be.s.visible);if(!st)return;let[At,Nt,he]=I[P];st.s.material.map=At(),st.s.material.needsUpdate=!0,st.s.scale.setScalar(Nt),st.z=Nt,st.s.position.copy(Q),st.v=et,st.t=0,st.n=he,st.kind=P,st.s.visible=!0},D=P=>{for(let Q of E)if(Q.s.visible){Q.t+=P;let et=Q.t/Q.n;if(et>=1){Q.s.visible=!1;continue}Q.s.position.x+=Q.v[0]*P,Q.s.position.y+=Q.v[1]*P,Q.s.position.z+=Q.v[2]*P,Q.kind==="drop"?Q.v[1]-=3.4*P:Q.s.scale.setScalar(Q.z*(.6+.5*Kn(et*3))),Q.s.material.opacity=(Q.kind==="steam"?.38:1)*Bn(1,et*6)*(1-Kn((et-.6)/.4))}},M=(P,Q,et,st=0)=>Gi((P+st)/et)!==Gi((P-Q+st)/et),S=(P=0,Q=2.5,et=0)=>new k(P,Q,et).multiplyScalar(o).applyAxisAngle(new k(0,1,0),p.rotation.y).add(p.position),L=new k,Y=.12,W=Math.ceil(a/Y),V=Math.ceil(l/Y),w=new Uint8Array(W*V),B=new _n,G={},N=P=>-a/2+(P+.5)*Y,U=P=>-l/2+(P+.5)*Y,ut=P=>tn(0,Bn(W-1,Gi((P+a/2)/Y))),mt=P=>tn(0,Bn(V-1,Gi((P+l/2)/Y))),pt=[];function Mt(){pt.length=0,t.g.updateMatrixWorld(!0);for(let P in G)delete G[P];for(let P in c){if(!s.has(P)||(G[P]=s.pl.box[P].clone().applyMatrix4(c[P].matrixWorld),P==="snack"||Us[P]||$e[P]))continue;let Q=c[P].position;pt.push({k:P,p:[Q.x,Q.y,Q.z,c[P].rotation.y],m:G[P].max.y>.55?.36:.25})}for(let P=0;P<V;P++)for(let Q=0;Q<W;Q++)w[P*W+Q]=rt(N(Q),U(P))<0?1:0}function rt(P,Q){let et=Bn(P+a/2-.36,a/2-.28-P,Q+l/2-.36,l/2-.26-Q);for(let st of pt)et=Bn(et,s.pl.gap(st.k,st.p,P,Q)-st.m);return et}let yt=(P,Q)=>{let[et,st]=ht(P,Q),At=new Uint8Array(W*V),Nt=[mt(st)*W+ut(et)];for(At[Nt[0]]=1;Nt.length;){let he=Nt.pop(),Be=he%W,Ge=Gi(he/W);for(let[An,te]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=Be+An,$=Ge+te,lt=$*W+R;R<0||$<0||R>=W||$>=V||At[lt]||w[lt]===1||(At[lt]=1,Nt.push(lt))}}return At},It=(P,Q=.45,et=yt(L.x,L.z))=>{let st=null,At=1e9;return P.forEach((Nt,he)=>{let Be=ut(Nt.x),Ge=mt(Nt.z);if(rt(Nt.x,Nt.z)>=0&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([te,R])=>et[(Ge+R)*W+Be+te])){he*.05<At&&(At=he*.05,st=Nt.clone(),st.r=Nt.r);return}for(let te=-5;te<=5;te++)for(let R=-5;R<=5;R++){let $=Be+R,lt=Ge+te;if($<0||lt<0||$>=W||lt>=V||!et[lt*W+$])continue;let ct=Hi(N($)-Nt.x,U(lt)-Nt.z),j=ct*2+he*.05;ct<=Q&&j<At&&(At=j,st=new k(N($),0,U(lt)),st.r=Nt.r)}}),st},ht=(P,Q)=>{let et=null,st=1e9;for(let At=0;At<V;At++)for(let Nt=0;Nt<W;Nt++)if(!w[At*W+Nt]){let he=Hi(N(Nt)-P,U(At)-Q);he<st&&(st=he,et=[N(Nt),U(At)])}return rt(P,Q)>=0||!et?[P,Q]:et},Pt=(P,Q)=>{let et=Math.ceil(Hi(Q[0]-P[0],Q[1]-P[1])/.05);for(let st=1;st<et;st++)if(rt(jt(P[0],Q[0],st/et),jt(P[1],Q[1],st/et))<-.015)return!1;return!0};function O(P,Q){if(P=ht(...P),Q=ht(...Q),Pt(P,Q))return[P,Q];let et=new Float32Array(W*V).fill(1e9),st=new Int32Array(W*V).fill(-1),At=mt(P[1])*W+ut(P[0]),Nt=mt(Q[1])*W+ut(Q[0]),he=new Set([At]);et[At]=0,w[At]&&(w[At]=2);let Be=te=>Hi(te%W-Nt%W,Gi(te/W)-Gi(Nt/W));for(;he.size;){let te=-1,R=1e9;for(let ct of he){let j=et[ct]+Be(ct);j<R&&(R=j,te=ct)}if(te===Nt)break;he.delete(te);let $=te%W,lt=Gi(te/W);for(let ct=-1;ct<2;ct++)for(let j=-1;j<2;j++){if(!j&&!ct)continue;let Dt=$+j,Ot=lt+ct;if(Dt<0||Ot<0||Dt>=W||Ot>=V)continue;let Vt=Ot*W+Dt;if(w[Vt]===1&&Vt!==Nt||j&&ct&&(w[lt*W+Dt]===1||w[Ot*W+$]===1))continue;let qt=et[te]+Hi(j,ct);qt<et[Vt]&&(et[Vt]=qt,st[Vt]=te,he.add(Vt))}}if(w[At]===2&&(w[At]=1),st[Nt]<0)return null;let Ge=[Q];for(let te=st[Nt];te>=0&&te!==At;te=st[te])Ge.unshift([N(te%W),U(Gi(te/W))]);Ge.unshift(P);let An=[Ge[0]];for(let te=0;te<Ge.length-1;){let R=Ge.length-1;for(;R>te+1&&!Pt(Ge[te],Ge[R]);)R--;An.push(Ge[R]),te=R}return An}let K=(P,Q,et)=>s.has(P)&&s.pl.over(P,s.P[P],Q,et),J=(P,Q)=>K("nook",P,Q)?s.P.nook[1]+.023:K("rug",P,Q)?.031:0,H=[.298,-.313,.03],X=new Ke,T=new Yn,nt=[1,-1].map(P=>new k(H[0]*P,H[1],H[2]).normalize()),Z=new k,ft=1,gt=(P,Q)=>{for(let et of["hip","chest","head","legL","legR"])f[et].quaternion.slerp(X.setFromEuler(T.set(...P[et]??[0,0,0])),Q);[["armL",1],["armR",-1]].forEach(([et,st],At)=>{let Nt=P[et]??H;f[et].quaternion.slerp(X.setFromUnitVectors(nt[At],Z.set(Nt[0]*st,Nt[1],Nt[2]).normalize()),Q)})},Lt=(P,Q=.12)=>({legL:[-1.42+Zt(P*2.2)*Q,.16,0],legR:[-1.42-Zt(P*2.2)*Q,-.16,0]}),q=P=>P-.25*o,A=P=>P.map((Q,et)=>[ls(vn(b,Q.r))+et*.01,Q]).sort((Q,et)=>Q[0]-et[0]).map(Q=>Q[1]),b=we/4,F={sofa:{say:()=>n.night===1?"ソファでうとうとしています":"ソファでひとやすみ中です",dur:14,az:.42,spot:()=>({near:[d("sofa",0,0,1),d("sofa",-.5,0,1),d("sofa",.5,0,1),d("sofa",0,0,.86),d("sofa",-.6,0,.86),d("sofa",.6,0,.86)],seat:d("sofa",0,q(Mo),.19),r:c.sofa.rotation.y+.12}),pose(P,Q){let et=n.night===1&&P>1.5;return et&&(bt=1,M(P,Q,1.7)&&C("zz",S(.45,2.35,.35),[.1,.26,.05])),et?{...Lt(0,0),armL:[.3,-.3,.18],armR:[.3,-.3,.18],head:[.24+Zt(P*1.1)*.06,.1,.16+Zt(P*.55)*.03],chest:[.05,0,.03]}:{...Lt(P,.17),armL:[.34,-.28,.12],armR:[.34,-.28,.12],head:[-.03,Zt(P*.6)*.3,Zt(P*1.1)*.07],chest:[0,0,Zt(P*1.1)*.03]}}},tea:{say:()=>"お茶を飲んでいます",dur:16,az:.1,spot(){let P=c.table.position,Q=A(["stool2","stool","chair"].filter(et=>s.has(et)&&Hi(c[et].position.x-P.x,c[et].position.z-P.z)<1.3).map(et=>{let st=c[et].position,At=Ns(P.x-st.x,P.z-st.z);return{seat:new k(st.x,st.y+q(et==="chair"?.51:.44),st.z),r:At,near:[-we/2,we/2,-2.2,2.2,we,-1.2,1.2].map(Nt=>new k(st.x+Zt(At+Nt)*.7,0,st.z+Jn(At+Nt)*.7))}})).find(et=>It(et.near,.3));return Q||{r:0,near:A([.8,-.8,2.4,-2.4,0,we,1.6,-1.6].map(et=>{let st=new k(P.x+Zt(et)*1,0,P.z+Jn(et)*1);return st.r=et+we,st}))}},on(){c.snack.userData.cup.visible=!1},off(){c.snack.userData.cup.visible=!0,g.cup.visible=!1},pose(P,Q){let et=P%5.2,st=ke(et,1.6,3.3,.6),At=jt(1.04,1.34,st);y("cup",0,At,jt(.7,.8,st),-.42*ke(et,2.1,3.2,.35),we),st<.2&&M(P,Q,.9)&&C("steam",S(0,1.35,.72),[.01,.16,0]);let Nt=ke(et,3.9,4.8,.3);return{...Rt.seat?Lt(P,.08):{},armL:[-.12,jt(-.12,.13,st),.42],armR:[-.12,jt(-.12,.13,st),.42],head:[jt(.1,-.1,ke(et,2.1,3.2,.35)),0,Nt*.13*Zt(P*7)],chest:[-.02,0,0]}}},desk:{say:()=>"配信をがんばっています",dur:20,az:.3,spot(){let P=s.P.desk,Q=c.chair.position,et=(Q.x-P[0])*Jn(P[3])-(Q.z-P[2])*Zt(P[3]),st=(Q.x-P[0])*Zt(P[3])+(Q.z-P[2])*Jn(P[3]);if(s.has("chair")&&ls(et)<.3&&st<.85&&st>.4){let At={near:[d("chair",-.72,0,.22),d("chair",.72,0,.22),d("chair",0,0,.74)],seat:d("chair",0,q(.51),0),r:P[3]+we};if(It(At.near))return At}return{near:[d("desk",-.05,0,.76)],r:P[3]+we}},on(){this.sit=!!Rt.seat,this.b=c.chair.rotation.y,c.desk.userData.live2(.75)},off(){this.sit&&(c.chair.rotation.y=this.b),c.desk.userData.live2(n.night?.5:.25)},pose(P,Q){let et=P%10,st=ke(et,5.4,8.7,.8),At=st*2.2;this.sit&&(c.chair.rotation.y=this.b+At);let Nt=this.sit?Lt(P,.05):{},he=Zt(P*13),Be=Zt(P*13+2);return st>.95&&M(P,Q,1.1)&&C("note",S(-.5,2.6,0),[-.05,.25,.05]),st>.05?{turn:At,...Nt,armL:[.42,.1+Zt(P*9)*.1,.1],armR:[.3,-.28,.16],head:[-.04,0,Zt(P*4.5)*.08]}:{turn:At,...Nt,armL:[-.02,-.1+he*.05,.42],armR:[-.02,-.1+Be*.05,.42],head:[.05,Zt(P*.8)*.1,Zt(P*1.7)*.04],chest:[.08,0,0]}}},nook:{say:()=>"絵本を読んでいます",dur:18,az:.62,spot:()=>({near:[d("nook",-.42,0,-.8),d("nook",-.24,0,.86),d("nook",-1.05,0,0)],seat:d("nook",-.24,q(.21),-.04),r:c.nook.rotation.y+.55}),on(){c.nook.userData.book.visible=!1},off(){c.nook.userData.book.visible=!0,g.book.visible=!1},pose(P){let Q=P%4.4,et=Kn((Q-3.5)/.8);return y("book",0,1,.74,.55),g.book.userData.page.rotation.z=jt(.22,we-.22,et),{...Lt(P,.05),armL:[-.02,-.1,.42],armR:[-.02,-.1+ke(Q,3.4,4.1,.25)*.1,.42],head:[.2,jt(-.12,.12,Kn(Q/3.4))*(1-et),0],chest:[.03,0,0]}}},flowers:{say:()=>"お花に水をあげています",dur:13,az:.45,spot:()=>({r:0,near:A([[-.05,-.66,0],[.05,.66,we],[-.95,0,we/2],[.95,0,-we/2]].map(([P,Q,et])=>{let st=d("flowers",P,0,Q).setY(0);return st.r=c.flowers.rotation.y+et,st}))}),off(){g.can.visible=!1},pose(P,Q){let et=P%6,st=ke(et,.9,4.6,.5),At=Zt(P*1.3)*.3;if(y("can",.2,1.08,.66,jt(-.05,.62,st)),st>.9&&M(P,Q,.07)){g.can.updateMatrixWorld(!0);let Nt=new k(...g.can.userData.tip).applyMatrix4(g.can.matrixWorld),he=p.rotation.y;C("drop",Nt,[Zt(he)*.42+(Math.random()-.5)*.12,-.1,Jn(he)*.42+(Math.random()-.5)*.12])}return{turn:At*st,armL:[-.1,-.02,.42],armR:[-.18,-.04,.42],head:[.2,0,Zt(P*1.3)*.06],chest:[.07*st,0,0]}}},trophy:{say:()=>"トロフィーを見て、よろこんでいます",dur:13,az:.6,spot:()=>({near:[1.18,1.5,.85].flatMap(P=>[-.05,-.5,.5].map(Q=>d("trophy",Q,0,P).setY(0))),r:c.trophy.rotation.y+we}),pose(P,Q){let et=P%6.5,st=ke(et,2.6,5.9,.5),At=st>.9?ls(Zt(P*6)):0;return st>.95&&M(P,Q,.55)&&C("heart",S((Math.random()-.5)*1.6,2.4,.2),[(Math.random()-.5)*.2,.35,.05]),{turn:vn(Rt.r,b)*st,lift:At*.13,armL:[.42,jt(-.28,.13,st),.12],armR:[.42,jt(-.28,.13,st),.12],head:[jt(-.34,-.04,st),0,st*Zt(P*6)*.06]}}},stars:{say:()=>"お星さまと遊んでいます",dur:14,az:.8,spot:()=>({near:[[.25,1.3],[-.25,1.3],[0,1.7],[.6,1.2],[-.6,1.2]].map(([P,Q])=>d("mobile",P,0,Q).setY(0)),r:c.mobile.rotation.y+we-.55}),off(){c.mobile.userData.wind=0},pose(P,Q){let et=P%5,st=ke(et,2.5,4.6,.45),At=ke(et,1.5,1.75,.25),Nt=ke(et,1.2,2.2,.3),he=c.mobile.userData;return he.wind=jt(he.wind,et>1.7&&et<2.1?1:0,1-hl(-Q*(et>1.7&&et<2.1?12:1.1))),st>.9&&M(P,Q,.9)&&C("note",S(.6,2.5,0),[.06,.28,.04]),{turn:vn(Rt.r,b)*st,lift:At*.24,armL:[.38,jt(-.24,.12,tn(Nt,st)),.26],armR:[.38,jt(-.24,.12,tn(Nt,st)),.26],head:[-.36*(1-st),Zt(P*.9)*.12*(1-st),Zt(P*3)*.1*st],legL:[At*.4,0,.1*At],legR:[At*.4,0,-.1*At]}}},shelf:{say:()=>"本をえらんでいます",dur:14,az:.85,spot:()=>({near:[d("shelf",.05,0,.95),d("shelf",-.3,0,.95),d("shelf",.4,0,.95)],r:c.shelf.rotation.y+we}),off(){g.book.visible=!1},pose(P){let Q=Kn((P-5)/.8);return Q>.4&&(y("book",0,1.02,.74,.55),g.book.userData.page.rotation.z=jt(.22,we-.22,Kn((P%3.6-2.7)/.8))),Q<.5?{turn:vn(Rt.r,b)*Q,head:[Zt(P*1.2)*.26-.05,Zt(P*.8)*.25,0],armL:[.3,-.3,.1],armR:[.02,jt(-.3,.1,ke(P,2.6,4.7,.5)),.42]}:{turn:vn(Rt.r,b)*Q,armL:[-.02,-.1,.42],armR:[-.02,-.1,.42],head:[.2,Zt(P*1.1)*.1,Zt(P*2)*.03]}}},dance:{say:()=>"ごきげんにおどっています",dur:14,az:b,spot:()=>({near:s.has("rug")?[[0,0],[.6,0],[-.6,0],[0,.5],[0,-.5]].map(([P,Q])=>d("rug",P,0,Q).setY(0)):[new k(0,0,.4),new k(0,0,1.2),p.position.clone().setY(0)],r:b}),pose(P,Q){let et=P*5.2,st=Zt(et),At=P%7,Nt=Kn((At-5.4)/1.1);return M(P,Q,.8)&&C("note",S(st>0?.8:-.8,2.3,.2),[st*.12,.32,0]),{turn:Nt*2*we,live:At>5.4&&At<6.6,side:st*.1,lift:ls(Jn(et))*.055,hip:[0,0,st*.1],chest:[0,st*.16,-st*.13],head:[0,0,st*.13],armL:[.42,st*.22-.05,.12],armR:[.42,-st*.22-.05,.12],legL:[tn(0,st)*-.35,0,0],legR:[tn(0,-st)*-.35,0,0]}}},sun:{say:()=>n.morn?"朝日をあびて、のびをしています":n.night===1?"お月さまをながめています":"窓の外をながめています",dur:14,az:.6,spot:()=>({near:[1.5,1.9,1.05,2.3].flatMap(P=>[.2,-.5,.8].map(Q=>d("window",Q,0,P).setY(0))),r:c.window.rotation.y+we}),pose(P,Q){let et=P%7.5,st=ke(et,n.morn?1.6:3.6,6.4,.7),At=n.morn?ke(et,2.6,5.4,.6):0,Nt=Zt(P*1.5);return At>.6&&(bt=1),!n.morn&&st>.95&&M(P,Q,1.6)&&C(n.night===1?"heart":"note",S(.6,2.5,0),[.05,.28,.04]),{turn:vn(Rt.r,b)*st,lift:At*.045,side:Nt*.02*At,armL:[jt(.3,.36,At),jt(-.3,.27,At)+Nt*.015*At,jt(.05,-.04,At)],armR:[jt(.3,.36,At),jt(-.3,.27,At)-Nt*.015*At,jt(.05,-.04,At)],head:[jt(-.24*(1-st),-.2,At),0,Nt*.05],chest:[-.07*At,0,Nt*.05*At]}}},sleep:{say:()=>n.night===1?"ぐっすりねむっています":n.morn?"もうちょっとだけ、ねむりたいみたいです":"お昼寝をしています",dur:34,az:.5,spot:()=>({near:[[1.02,.3],[1.02,.02],[1.02,.62],[-1.02,.3],[-1.02,.62],[.1,1.42],[-.4,1.42],[.5,1.42]].map(([P,Q])=>d("bed",P,0,Q)),seat:d("bed",0,vd,xd),r:c.bed.rotation.y,lie:1}),on(){c.bed.userData.tuck(.01)},off(){c.bed.userData.tuck(0)},pose(P,Q){let et=Zt(P*1.5);return c.bed.userData.tuck(Bn(1,.01+P/.5),et),!(Yt>0)&&P>1&&(bt=1),P>2&&M(P,Q,1.9)&&C("zz",d("bed",.24,1.12,-.42),[.12,.26,.05]),{armL:[.22,-.36,.06],armR:[.22,-.36,.06],head:[.62+et*.012,.16+Zt(P*.23)*.12,Zt(P*.17)*.05]}}},fridge:{say:()=>n.night===1?"こっそり夜食をさがしています":"つまみ食いをしています",dur:19,az:.66,spot:()=>({near:[[.16,.98],[.28,1.04],[.02,1.06]].map(([P,Q])=>d("fridge",P,0,Q).setY(0)),r:c.fridge.rotation.y+we}),off(){c.fridge.userData.open(0),g.berry.visible=!1},pose(P,Q){let et=P%9.6,st=ke(et,.5,7.9,.6),At=ke(et,1.7,2.7,.4),Nt=ke(et,3.1,7.3,.5),he=ke(et,3.7,6.7,.3),Be=Zt(P*13);return c.fridge.userData.open(st),g.berry.visible=!1,et>2.3&&et<6.6&&(y("berry",.06,jt(1,1.2,he),jt(.74,.66,he),.2,0,.1),g.berry.scale.setScalar((et<4.3?1:et<5.4?.78:.55)/o)),he>.9&&M(P,Q,1.1)&&C("heart",S((Math.random()-.5)*1.2,2.5,.2),[(Math.random()-.5)*.2,.32,.05]),{turn:vn(Rt.r,b)*Nt,armL:[jt(.2,-.06,tn(At,Nt)),jt(-.32,.02,tn(At,Nt)),jt(.1,.42,tn(At,Nt))],armR:[jt(jt(.3,.02,ke(et,.2,1.2,.4)),-.06,Nt),jt(-.3,.02,tn(Nt,ke(et,.2,1.2,.4))),jt(.05,.42,tn(Nt,ke(et,.2,1.2,.4)))],head:[jt(.1*st,he*(.03+Be*.035),Nt),jt(Zt(P*1.9)*.16*st,ke(et,6.9,7.6,.25)*Zt(P*9)*.35,Nt),Nt*Zt(P*3)*.05],chest:[.08*At,0,0]}}},kitchen:{say:()=>n.morn?"朝ごはんを作っています":n.night?"晩ごはんを作っています":"お料理をしています",dur:22,az:1.12,spot(){let[P]=c.kitchen.userData.pot;return{near:[[0,.68],[.1,.7],[-.1,.7]].map(([Q,et])=>d("kitchen",P+Q,0,et).setY(0)),r:c.kitchen.rotation.y+we}},on(){c.kitchen.userData.cook(1)},off(){c.kitchen.userData.cook(0),g.ladle.visible=!1},pose(P,Q){let et=P%11,st=ke(et,6.2,8.2,.6),At=ke(et,8.3,10.3,.5),Nt=P*3.4;return c.kitchen.userData.stir(-Nt*.5),M(P,Q,.45)&&C("steam",d("kitchen",c.kitchen.userData.pot[0]+(Math.random()-.5)*.1,c.kitchen.userData.pot[1]+.04,c.kitchen.userData.pot[2]),[.01,.24,0]),y("ladle",jt(.1,-.46,At)+Jn(Nt)*.045*(1-st),jt(jt(1.2,1.3,st),1.02,At),jt(.62,.52,tn(st,At))+Zt(Nt)*.045*(1-st),jt(jt(.28,-.1,st),-1.25,At),jt(-.08,2.55,st),0),At>.95&&M(P,Q,.8)&&C("heart",S((Math.random()-.5)*1.4,2.5,.2),[(Math.random()-.5)*.2,.32,.05]),{turn:vn(Rt.r,b)*tn(At,st*.45),armL:[jt(.24,.36,At),jt(-.26,.1,At),.2],armR:[jt(-.02+Jn(Nt)*.03*(1-st),.3,At),jt(.02,.1,st),jt(.42,.26,At)],head:[jt(.16,-.04,tn(st,At)),Zt(P*.8)*.06,At*Zt(P*6)*.08],chest:[jt(.05,0,At),0,0]}}},tv:{say:()=>"テレビを見ています",dur:24,az:.34,spot(){let P=c.tv.rotation.y+we,Q=[1.45,1.25,1.7,1.95].flatMap(et=>[0,.3,-.3].map(st=>d("tv",st,0,et).setY(0)));for(let et of Q){let st=It([et],.05);if(st)return{near:[et],seat:new k(st.x,J(st.x,st.z)+q(.02),st.z),r:P}}return{near:Q,r:P}},off(){c.tv.userData.play(null),g.cushion.visible=!1},pose(P,Q){let et=P%8,st=ke(et,4.6,7.2,.4),At=n.night===1;c.tv.userData.play(P),y("cushion",0,.74,.6,-.25),st>.9&&M(P,Q,.7)&&C("note",S(.6,2.4,.2),[.08,.3,.03]);let Nt=At&&P%16>9;return Nt&&(bt=1),{turn:vn(Rt.r,b)*st*.42,...Rt.seat?Lt(P,.04):{},armL:[.1,-.2,.38],armR:[.1,-.2,.38],head:Nt?[.22+Zt(P*1.1)*.06,0,.12]:[-.06+st*Zt(P*12)*.035,Zt(P*.5)*.08,Zt(P*1.2)*.06],chest:[st*Zt(P*12)*.02,0,Zt(P*1.2)*.03]}}},washer:{say:()=>"お洗濯が回るのを見ています",dur:18,az:-.36,spot:()=>({near:[[.42,1.1],[.36,1.14],[-.42,1.06],[.14,.9],[0,.92],[0,1.05]].map(([P,Q])=>{let et=d("washer",P,0,Q).setY(0);return et.r=c.washer.rotation.y+Ns(-P,.24-Q),et}),r:c.washer.rotation.y+we}),on(){this.a=0},off(){c.washer.userData.spin(0)},pose(P,Q){let et=P%9,st=ke(et,6,8.4,.5);this.a+=Q*Bn(1,P/1.5)*(4+3*Zt(P*.35)),c.washer.userData.spin(this.a);let At=this.a*.5;return st>.95&&M(P,Q,.8)&&C("note",S(-.5,2.5,0),[-.05,.28,.04]),{turn:(vn(Rt.r,b)+2*we)%(2*we)*jt(.24,1,st),lift:st*ls(Zt(P*5))*.06,armL:[jt(.16,.42,st),jt(-.1,.1,st),jt(.36,.12,st)],armR:[jt(.16,.42,st),jt(-.1,.1,st),jt(.36,.12,st)],head:[(1-st)*(.14+Zt(At)*.09),(1-st)*(Jn(At)*.12-.42),(1-st)*Zt(At)*.1+st*Zt(P*5)*.08],chest:[.08*(1-st),0,0]}}},rest:{say:()=>"お部屋でのんびりしています",dur:5,az:b,spot:()=>({near:[p.position.clone().setY(0)],r:b}),pose:P=>n.watch?{turn:vn(b,Ns(n.watch.x-p.position.x,n.watch.z-p.position.z)),head:[tn(-.3,Bn(.18,(.7-n.watch.y)*.22)),0,Zt(P*2.2)*.05],armL:H,armR:H}:{head:[0,Zt(P*.9)*.22,Zt(P*1.3)*.05],armL:[.298,-.313,.03],armR:[.298,-.313,.03]}}},at={sofa:"sofa",tea:"table",desk:"desk",nook:"nook",flowers:"flowers",trophy:"trophy",stars:"mobile",shelf:"shelf",sun:"window",sleep:"bed",fridge:"fridge",kitchen:"kitchen",tv:"tv",washer:"washer"},ot="rest",tt="do",St=0,vt=0,Et=[],Rt={near:p.position,r:b},bt=0,Ft=null,Wt=null,Yt=0,Xt=b,ee=2,ne=0,le=1;p.position.set(h[0],0,h[1]),p.rotation.y=b,L=p.position.clone(),Mt();{let[P,Q]=ht(...h);p.position.set(P,0,Q),L.copy(p.position)}Rt={near:p.position.clone(),r:b};let it=[],zt=(P,Q)=>{if(at[P]&&!s.has(at[P]))return null;let et=Q?{near:[Q],r:b}:F[P].spot(),st=It(et.near,P==="rest"||P==="dance"?9:.45);return st&&{...et,near:st.setY(0),r:st.r??et.r}},_t=()=>{ot="rest",Rt={near:p.position.clone().setY(0),r:b},tt="do",St=0,le=1},xt=(P,Q)=>{L.copy(p.position);let et=zt(P,Q),st=et&&O([p.position.x,p.position.z],[et.near.x,et.near.z]);if(!st){it.push("道なし "+P),_t(),n.say?.(F.rest.say(),ot,tt);return}ot=P,Rt=et,Et=st.slice(1),Rt.seat||(Rt.near=new k(st.at(-1)[0],0,st.at(-1)[1])),tt="walk",St=0,le=1,n.say?.("とことこ歩いています",ot,tt)},kt=(P,Q)=>{if(tt==="hop"||tt==="down")return Wt=[P,Q],!0;if(!zt(P,Q))return n.say?.("そこまで行けないみたいです",ot,tt),!1;if(tt==="do"&&(F[ot].off?.(),Rt.seat)){let et=Rt.near,st=ht(et.x,et.z);return Ft={a:p.position.clone(),b:new k(st[0],J(...st),st[1]),r0:p.rotation.y,r1:Ns(st[0]-p.position.x,st[1]-p.position.z),lie:Rt.lie},tt="down",St=0,le=1,Wt=[P,Q],n.say?.("よいしょ",ot,tt),!0}return xt(P,Q),!0},Ht=()=>!!Rt.lie&&tt==="do",ie=()=>{if(tt==="hop"||tt==="down"||tt==="do"&&Rt.seat||rt(p.position.x,p.position.z)>-.06)return!1;let P=ht(p.position.x,p.position.z);return Hi(P[0]-p.position.x,P[1]-p.position.z)<.03?!1:(tt==="do"&&F[ot].off?.(),Ft={a:p.position.clone(),b:new k(P[0],J(...P),P[1]),r0:p.rotation.y,r1:p.rotation.y},tt="down",St=0,le=1,Wt=["rest"],n.say?.("おっとっと",ot,tt),!0)},Ce=()=>{Yt||(Yt=2.2),C("heart",Ht()?d("bed",0,1.25,-.35):S(0,2.7,.2),[0,.3,.05])};function Xe(){tt="do",St=0,le=1,F[ot].on?.(),n.say?.(F[ot].say(),ot,tt)}let _e=P=>{let Q=n.eye,et=ot==="rest"||ot==="dance";if(!Q)return P;let st=Ns(Q.x-p.position.x,Q.z-p.position.z),At=Hi(Q.x-p.position.x,Q.z-p.position.z);P={...P},et&&(P.turn=vn(Rt.r,st),P.live=0,P.side=0);let Nt=tn(-.8,Bn(.8,vn(p.rotation.y,st))),he=-Bn(.32,Ns(Q.y-p.position.y-.85,At)*.55);return bt=0,P.head=[he,Nt,n.pose==="tilt"?.3:0],(et||ot==="sofa")&&(n.pose==="wave"&&(P.armL=[.42,.12+Zt(St*9)*.1,.12],P.armR=H,P.head[2]=.1),n.pose==="cheer"&&(P.armL=P.armR=[.36,.29+Zt(St*6)*.02,.04],P.chest=[-.05,0,0]),n.pose==="tilt"&&(P.armL=P.armR=H,P.chest=[0,0,.05]),ot==="rest"&&n.pose==="look"&&(P.armL=P.armR=H)),P};function En(P){St+=P,bt=0;let Q=tt==="hop"||tt==="down",et={},st=1-hl(-P*11),At=J(p.position.x,p.position.z),Nt=0,he=!1;if(tt!=="hop"&&!(tt==="do"&&Rt.seat)&&!Q&&L.copy(p.position),tt==="walk"){vt+=P,he=!0;let R=.92*P;for(;R>0&&Et.length;){let[ct,j]=Et[0],Dt=ct-p.position.x,Ot=j-p.position.z,Vt=Hi(Dt,Ot);if(Vt>1e-4&&(Xt=Ns(Dt,Ot)),Vt<=R)p.position.x=ct,p.position.z=j,R-=Vt,Et.shift();else{let qt=tn(.35,Jn(vn(p.rotation.y,Xt)));p.position.x+=Dt/Vt*R*qt,p.position.z+=Ot/Vt*R*qt,R=0}}p.rotation.y+=vn(p.rotation.y,Xt)*(1-hl(-P*9));let $=vt*11.5,lt=Zt($);Nt=ls(Jn($))*.028,et={legL:[lt*.55,0,0],legR:[-lt*.55,0,0],armL:[.32,-.28,-lt*.2],armR:[.32,-.28,lt*.2],hip:[0,0,lt*.045],head:[.02,0,-lt*.05],chest:[.04,0,0]},Et.length||(Rt.seat?(Ft={a:p.position.clone(),b:Rt.seat,r0:p.rotation.y,r1:Rt.r,lie:Rt.lie},tt="hop",St=0):Xe())}else if(tt==="hop"||tt==="down"){he=!0;let R=Bn(1,St/.62),$=Kn(R);p.position.lerpVectors(Ft.a,Ft.b,$),At=p.position.y,Nt=Zt(we*R)*.26,p.rotation.y=Ft.r0+vn(Ft.r0,Ft.r1)*$;let lt=tt==="hop"?Kn((R-.35)/.6):1-Kn(R/.6),ct=Ft.lie?0:lt;if(p.rotation.x=Ft.lie?-we/2*lt:0,et={legL:[-1.42*ct,.1,0],legR:[-1.42*ct,-.1,0],armL:[.42,.02,.12],armR:[.42,.02,.12]},R>=1)if(tt==="hop"){if(Xe(),Wt){let j=Wt;Wt=null,kt(...j)}}else{let j=Wt??["rest"];Wt=null,xt(...j)}}else{let R=F[ot];et=R.pose.call(R,St,P)??{},n.pose&&!Rt.lie&&(et=_e(et)),p.rotation.x=Rt.lie?-we/2:0,Rt.seat&&(At=Rt.seat.y),Nt=et.lift??0,p.rotation.y+=vn(p.rotation.y,Rt.r+(et.turn??0))*(1-hl(-P*(et.live?30:10)));let $=et.side??0;p.position.x=(Rt.seat??Rt.near).x+Jn(Rt.r)*$,p.position.z=(Rt.seat??Rt.near).z-Zt(Rt.r)*$,n.auto&&St>R.dur&&!Wt&&kt(cs())}Yt>0&&(Yt=tn(0,Yt-P),tt==="do"&&!Rt.lie&&!Object.keys(g).some(R=>g[R].visible)&&(et={...et,armL:[.42,.1+Zt(St*11)*.11,.12]},Rt.seat||(Nt+=ls(Zt(Yt*7))*.1*Bn(1,Yt)))),p.position.y=jt(p.position.y-ne,At,Q?1:st),ne=Nt,p.position.y+=Nt,gt(et,st),ft+=P;let Be=Zt(ft*1.9);f.chest.scale.set(1+Be*.008,1+Be*.01,1+Be*.014),f.head.scale.set(1/(1+Be*.008),1/(1+Be*.01),1/(1+Be*.014)),i.sprout.rotation.set(Zt(ft*1.3)*.05-Nt*.6,0,Zt(ft*1.7+.6)*.08+(tt==="walk"?Zt(vt*11.5)*.14:0)),ee-=P,ee<-.16&&(ee=2+Math.random()*3.2);let Ge=bt?.1:ee<0?tn(.09,ls(ee+.08)/.08):1;i.eyes.forEach(R=>{R.scale.y+=(.098*Ge-R.scale.y)*(bt?st:1)});let An=Rt.seat&&tt==="do"?Rt.seat.y+.25*o:J(p.position.x,p.position.z);e.position.set(p.position.x,An+.007,p.position.z),e.rotation.z=p.rotation.y,e.scale.setScalar(o*1.25*(1-Bn(.5,Nt*1.6))),e.visible=!(tt==="hop"||tt==="down"||Ht()),D(P);let te=le;return le=0,{moved:he||Nt>.01||!!et.turn||!!et.side,bake:te&&(tt==="do"?"with":"without")}}let Dn={morn:{kitchen:4,fridge:1,washer:3,sleep:1,sun:6,tea:4,flowers:4,desk:1,nook:1,shelf:2,dance:2},day:{kitchen:2,fridge:3,tv:3,washer:3,sleep:1,sun:1,sofa:2,tea:3,desk:3,nook:2,flowers:3,trophy:2,stars:2,shelf:2,dance:2},eve:{kitchen:5,fridge:1,tv:4,sun:2,sofa:3,tea:3,desk:2,nook:3,flowers:1,trophy:1,stars:2,shelf:2,dance:2},night:{tv:3,fridge:2,sleep:9,sun:2,sofa:3,tea:2,desk:3,nook:3,stars:2,shelf:1}},cs=()=>{let P={...Dn[n.morn?"morn":n.night===1?"night":n.night?"eve":"day"]};delete P[ot];for(let et in P)zt(et)||delete P[et];let Q=Math.random()*Object.values(P).reduce((et,st)=>et+st,0);for(let et in P)if((Q-=P[et])<0)return et;return"rest"};return{get lying(){return Ht()},at:d,lost:()=>Object.keys(at).filter(P=>s.has(at[P])&&!zt(P)),dodge:ie,find:zt,NEED:at,step:En,go:kt,poke:Ce,pick:cs,survey:Mt,path:O,room:rt,solid:pt,log:it,A:F,OWN:{bed:"sleep",sofa:"sofa",lamp:"sofa",table:"tea",snack:"tea",stool:"tea",stool2:"tea",desk:"desk",chair:"desk",nook:"nook",yarn:"nook",flowers:"flowers",trophy:"trophy",chest:"trophy",mobile:"stars",plant:"stars",window:"sun",shelf:"shelf",frame:"shelf",rug:"dance",fridge:"fridge",kitchen:"kitchen",tv:"tv",washer:"washer"},bx:G,snap:ht,bake(){le=1},wink(){bt||(ee=tn(ee,1),i.eyes.forEach(P=>{P.scale.y=.098}))},get act(){return ot},get phase(){return tt},get t(){return St},get spot(){return Rt},say:()=>tt==="do"?F[ot].say():null}}var{abs:So,hypot:Av,PI:Os,round:jh,max:Tv,min:jx}=Math,Rv=-500,Cv=Os/4,Wd={sofa:[-.5,0,-2.1,0],shelf:[-3.37,0,-.35,Os/2],window:[-.5,1.25,-2.7,0],frame:[-3.6,1.75,1.05,Os/2],lamp:[1.1,0,-2.25,0],plant:[-2.88,0,-2.1,.4],mobile:[-2.35,2.62,-2.7,0]};function Xd(i,t,e){let n=i.it,s=Object.keys(n).filter(q=>!cl[q]),r=Object.fromEntries(s.map(q=>[q,[...t.place[q]]])),o=Hd(n,t),a=structuredClone(r),l=structuredClone(r),h=new Set,c=[],f=[],p=()=>new Set(s.filter(q=>al[q]));h=p();let d=()=>JSON.stringify({p:a,last:l,out:[...h]}),g=()=>Object.fromEntries(s.filter(q=>!h.has(q)).map(q=>[q,a[q]])),y=(q,A)=>$e[q]||q==="rug"||h.has("rug")?A[1]:o.over("rug",a.rug,A[0],A[2])||q==="nook"&&o.cross(o.spin(o.flat.nook,A),o.spin(o.flat.rug,a.rug))?.027:0,m=(q,A,b=0)=>{let F=n[q];if(F.position.set(A[0],A[1]+b,A[2]),F.rotation.y=A[3],q==="table"){let at=n.snack;at.position.set(A[0],A[1]+b+.61,A[2]),at.rotation.y=A[3]+.5}},u=()=>{for(let q of s)h.has(q)?m(q,[0,Rv,0,0]):($e[q]||(a[q][1]=y(q,a[q])),m(q,a[q]))},v=[],x=q=>{let A=JSON.parse(q),b=F=>Array.isArray(F)&&F.length===4&&F.every(at=>Number.isFinite(at)&&So(at)<20);h=new Set((A.out??[]).filter(F=>s.includes(F))),v=[];for(let F of s)!b(A.p?.[F])&&!h.has(F)&&!$e[F]&&!Us[F]&&v.push(F),a[F]=o.keep(F,b(A.p?.[F])?A.p[F]:r[F]),l[F]=b(A.last?.[F])?A.last[F]:[...a[F]];for(let F of v)h.add(F);u()},_=[],I=q=>{let A=v.length>0;_=v.filter(F=>al[F]),v=v.filter(F=>!al[F]);let b=[...v];if(v.includes("bed")){let F=q(),at=d(),ot=Lt().length,tt=Object.keys(Wd).filter(vt=>!h.has(vt)&&Wd[vt].every((Et,Rt)=>So(Et-a[vt][Rt])<.03)),St=!0;tt.forEach(vt=>h.add(vt));for(let vt of["bed",...tt]){let Et=o.near(vt,r[vt],D(vt),.6);if(!Et){St=!1;break}a[vt]=l[vt]=Et,h.delete(vt)}if(u(),St&&Lt().length<=ot&&q()<=F)v=v.filter(vt=>vt!=="bed");else{let vt=v;x(at),v=vt}}for(let F of v){let at=q(),ot=t.W/2,tt=t.D/2,St=o.box[F],vt=[r[F]];for(let Et=-ot+.7;Et<ot;Et+=.5)vt.push([Et,0,-tt-St.min.z+.03,0]);for(let Et=-tt+.7;Et<tt;Et+=.5)vt.push([-ot-St.min.z+.03,0,Et,Os/2]);for(let Et of vt){let Rt=o.near(F,Et,D(F),.25);if(Rt){if(h.delete(F),a[F]=l[F]=Rt,u(),q()<=at)break;h.add(F),u()}}}return v=[],q(),A&&C(),b.filter(F=>h.has(F)).map(F=>as[F])},E=!0,C=()=>{E=e.save(JSON.parse(d()))!==!1},D=(q,A)=>b=>{let F=g();if(o.hit(q,b,F,A?{chair:1}:{}))return!1;if(!A)return!0;let at=Y(b,A);return o.inside("chair",at)&&!o.hit("chair",at,{...F,desk:b})};try{let q=e.load();q&&x(JSON.stringify(q))}catch{a=structuredClone(r),h=p()}u();let M=q=>q===d()?!1:(c.push(q),c.length>60&&c.shift(),f=[],C(),!0),S=(q,A)=>q.length?(A.push(d()),x(q.pop()),C(),!0):!1,L=q=>{if(q!=="desk"||h.has("chair"))return null;let A=n.desk.position,b=n.chair.position,F=a.desk[3],at=b.x-A.x,ot=b.z-A.z,tt=at*Math.cos(F)-ot*Math.sin(F),St=at*Math.sin(F)+ot*Math.cos(F);return So(tt)<.45&&St>.4&&St<.95?{u:tt,v:St,r:a.chair[3]-F}:null},Y=(q,A)=>[q[0]+A.u*Math.cos(q[3])+A.v*Math.sin(q[3]),0,q[2]-A.u*Math.sin(q[3])+A.v*Math.cos(q[3]),q[3]+A.r],W=(q,A,b)=>{let F=o.near(q,A,D(q,b));return F?(a[q]=F,b&&(a.chair=Y(F,b)),!0):!1},V=document.createElement("canvas");V.width=V.height=128;let w=V.getContext("2d");w.fillStyle="rgba(255,255,255,.42)",w.beginPath(),w.roundRect(5,5,118,118,18),w.fill(),w.strokeStyle="#fff",w.lineWidth=6,w.stroke();let B=new Ut(new je(1,1),new Ne({map:new Sn(V),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}));B.visible=!1,B.renderOrder=4,i.g.add(B);let G=(q,A,b)=>{if(B.visible=!!q,!q)return;let F=o.box[q],at=F.max.x-F.min.x+.14,ot=$e[q]?F.max.y-F.min.y+.14:F.max.z-F.min.z+.14,tt=(F.min.x+F.max.x)/2,St=(F.min.z+F.max.z)/2,vt=(F.min.y+F.max.y)/2;B.scale.set(at,ot,1),B.material.color.set(b?7319109:14701373);let Et=Math.cos(A[3]),Rt=Math.sin(A[3]);$e[q]?(B.rotation.set(0,A[3],0),B.position.set(A[0]+tt*Et+.012*Rt,A[1]+vt,A[2]-tt*Rt+.012*Et)):(B.rotation.set(-Os/2,0,A[3]),B.position.set(A[0]+tt*Et+St*Rt,Us[q]?.04:.034,A[2]-tt*Rt+St*Et))},N=new Mr,U=new de,ut=new di,mt=new _n,pt=new k,Mt=(q,A,b)=>(N.setFromCamera(new Tt(q,A),b),N),rt=(q,A,b)=>{Mt(q,A,b);let F=s.filter(vt=>!h.has(vt)),at=vt=>{let Et=1e9,Rt=null,bt=null;for(let Ft of vt){let Wt=N.intersectObjects(Ft==="table"?[n.table,n.snack]:[n[Ft]],!0).find(Yt=>!Yt.object.material.transparent);Wt&&Wt.distance<Et&&(Et=Wt.distance,Rt=Ft,bt=Wt.point.clone())}return Rt&&{k:Rt,at:bt,d:Et}},ot=at(F.filter(vt=>vt!=="rug"));if(ot&&!ll[ot.k])return ot;let tt=ot,St=ot?.d??1e9;if(!ot||ll[ot.k]){for(let vt of F)if(!ll[vt]&&(U.copy(n[vt].matrixWorld).invert(),ut.copy(N.ray).applyMatrix4(U),ut.intersectBox(mt.copy(o.box[vt]).expandByScalar(.05),pt))){let Et=pt.applyMatrix4(n[vt].matrixWorld).distanceTo(N.ray.origin);Et<St&&(St=Et,tt={k:vt,at:pt.clone(),d:Et})}}return tt??at(["rug"].filter(vt=>!h.has(vt)))},yt=null,It=new Cn,ht=new k,Pt=t.W,O=t.D,K=q=>{let A=a[q.k];if(yt={k:q.k,b:d(),m:L(q.k),o:[...A],p:[...A],y:q.at.y,dx:A[0]-q.at.x,dy:A[1]-q.at.y,dz:A[2]-q.at.z,left:So(A[3])>.1,good:!0},$e[q.k]){let b=yt.left?q.at.x+Pt/2:q.at.z+O/2;yt.dep=Tv(0,b)}},J=(q,A,b)=>{let F=yt;if(!F)return;Mt(q,A,b);let at=[...F.p];if($e[F.k]){let ot=N.ray.intersectPlane(It.set(pt.set(0,0,1),O/2-F.dep),ht)?ht.clone():null,tt=N.ray.intersectPlane(It.set(pt.set(1,0,0),Pt/2-F.dep),ht)?ht.clone():null,St=tt&&(!ot||ot.x<-Pt/2+(F.left?.25:0));if(!St&&!ot)return;let vt=St===F.left?St?F.dz:F.dx:0;at=St?[-Pt/2,tt.y+F.dy,tt.z+vt,Os/2]:[ot.x+vt,ot.y+F.dy,-O/2,0],St!==F.left&&(F.left=St,F.dx=F.dz=0);for(let Et of[0,1,2])at[Et]=jh(at[Et]*20)/20}else{if(!N.ray.intersectPlane(It.set(pt.set(0,1,0),-F.y),ht))return;at=[jh((ht.x+F.dx)*20)/20,0,jh((ht.z+F.dz)*20)/20,at[3]]}F.p=o.keep(F.k,at),F.good=D(F.k,F.m)(F.p),$e[F.k]||(F.p[1]=y(F.k,F.p)),m(F.k,F.p,$e[F.k]?0:.07),F.m&&m("chair",Y(F.p,F.m),.07),G(F.k,F.p,F.good)},H=q=>{let A=yt;if(yt=null,!A)return null;let b=!q&&W(A.k,A.p,A.m);return u(),G(A.k,a[A.k],!0),{k:A.k,moved:b&&M(A.b),slid:b&&Av(a[A.k][0]-A.p[0],a[A.k][2]-A.p[2],$e[A.k]?a[A.k][1]-A.p[1]:0)>.02,full:!q&&!b}},X=(q,A=1)=>{if($e[q])return null;let b=d(),F=L(q),at=a[q][3];for(let ot=1;ot<8;ot++){let tt=[...a[q]];tt[3]=(at+A*ot*Cv)%(2*Os);let St=o.near(q,tt,D(q,F),ot<2?.8:.3);if(St)return a[q]=St,F&&(a.chair=Y(St,F)),u(),M(b),G(q,a[q],!0),!0}return!1},T=(q,A,b)=>{let F=d(),at=L(q),ot=[...a[q]],tt=.1;$e[q]?(ot[1]+=b*tt,So(ot[3])>.1?ot[2]-=A*tt:ot[0]+=A*tt):(ot[0]+=A*tt,ot[2]-=b*tt);let St=o.keep(q,ot);return D(q,at)(St)?(a[q]=St,at&&(a.chair=Y(St,at)),u(),G(q,a[q],!0),M(F)):!1},nt=q=>{let A=d();l[q]=[...a[q]],h.add(q),u(),G(null),M(A)},Z=q=>{let A=d();h.delete(q);for(let b of[l[q],r[q],$e[q]?r[q]:[0,0,.9,r[q][3]]]){let F=o.near(q,b,D(q),b===l[q]?.6:4);if(F)return a[q]=F,u(),M(A),!0}return h.add(q),!1},ft=()=>{let q=d();return a=structuredClone(r),l=structuredClone(r),h=p(),u(),M(q)},gt=()=>{let q=d(),A=t.life;a=structuredClone(r);for(let b in A.place)a[b]=[...A.place[b]];return l=structuredClone(a),h=new Set(A.out),u(),M(q)},Lt=()=>{let q=g(),A=[];for(let b in q){o.inside(b,q[b])||A.push(b+" はみ出し");let F=o.hit(b,q[b],q);F&&b<F&&A.push(b+"×"+F)}return A};return{pl:o,K:s,NAME:as,settle:I,get P(){return a},has:q=>!h.has(cl[q]??q),get out(){return s.filter(q=>h.has(q))},get saved(){return E},get drag(){return yt},pick:rt,grab:K,move:J,drop:H,spin:X,nudge:T,stow:nt,fetch:Z,reset:ft,life:gt,get news(){return _},show:G,check:Lt,apply:u,load:x,copy:d,undo:()=>S(c,f),redo:()=>S(f,c),get canUndo(){return c.length>0},get canRedo(){return f.length>0},first:r}}var Pv=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),qd=i=>{let t=Pv(i);return`<header><button id="r3-home">ホームへ</button><h1>${t}のお部屋</h1><p id="r3-say" role="status"></p></header>
<div class="st"><canvas aria-label="3Dのお部屋と、${t}。指やマウスで回せます"></canvas><button id="r3-look">眺める</button><button id="r3-photo">写真</button><button id="r3-edit">家具を動かす</button><button id="r3-pick">家具をえらぶ</button><button id="r3-back">もどる</button><p id="r3-hint" hidden>画面を押すと「もどる」が出ます</p><p id="r3-cap" aria-hidden="true" hidden><b></b><span></span></p><i id="r3-flash"></i><p id="r3-msg">${t}を呼んでいます…</p></div>
<footer><p class="tip" id="r3-tip" role="status" data-t="家具・床・${t}を押してみてね。指で回せます。">家具・床・${t}を押してみてね。指で回せます。</p><div class="g tools" role="group" aria-label="もようがえ"><button id="r3-undo">もどす</button><button id="r3-redo">やりなおす</button><button id="r3-done">できた</button><i></i><button id="r3-reset">はじめの配置</button><button id="r3-life">くらしの配置</button></div><div class="g" id="r3-bag" role="group" aria-label="しまった家具"></div><div id="r3-pop" role="group" aria-label="えらんだ家具" hidden><b id="r3-name"></b><button id="r3-turn">回す</button><button id="r3-stow">しまう</button><button id="r3-shut" aria-label="閉じる">✕</button></div><div class="g acts" role="group" aria-label="${t}にお願いする"><button data-act="sofa" aria-pressed="false">ソファ</button><button data-act="sleep" aria-pressed="false">ねる</button><button data-act="tea" aria-pressed="false">お茶</button><button data-act="desk" aria-pressed="false">配信</button><button data-act="nook" aria-pressed="false">絵本</button><button data-act="shelf" aria-pressed="false">本棚</button><button data-act="flowers" aria-pressed="false">お花</button><button data-act="trophy" aria-pressed="false">トロフィー</button><button data-act="stars" aria-pressed="false">お星さま</button><button data-act="kitchen" aria-pressed="false">お料理</button><button data-act="fridge" aria-pressed="false">つまみ食い</button><button data-act="tv" aria-pressed="false">テレビ</button><button data-act="washer" aria-pressed="false">お洗濯</button><button data-act="dance" aria-pressed="false">ダンス</button><button id="r3-auto" aria-pressed="true">おまかせ</button></div><div class="g w"><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕方</button><button data-k="time" data-v="night">夜</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div id="r3-ph" role="group" aria-label="写真"><div class="g top"><button id="r3-px">おわる</button><p class="tip" id="r3-pt" role="status"></p></div>
<div class="g"><div class="g" role="group" aria-label="写真の形"><button data-p="shape" data-v="sq">しかく</button><button data-p="shape" data-v="tate">たて</button><button data-p="shape" data-v="yoko">よこ</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div class="g" role="group" aria-label="${t}のポーズ"><button data-p="pose" data-v="">そのまま</button><button data-p="pose" data-v="look" aria-label="こっちを見る">こっち</button><button data-p="pose" data-v="wave">手をふる</button><button data-p="pose" data-v="cheer">ばんざい</button><button data-p="pose" data-v="tilt" aria-label="首をかしげる">こてん</button></div>
<div class="g" role="group" aria-label="背景の色"><button class="c" data-p="bg" data-v="room" aria-label="背景：お部屋の色"></button><button class="c" data-p="bg" data-v="white" aria-label="背景：白"></button><button class="c" data-p="bg" data-v="pink" aria-label="背景：ピンク"></button><button class="c" data-p="bg" data-v="blue" aria-label="背景：水色"></button><button class="c" data-p="bg" data-v="green" aria-label="背景：みどり"></button><button class="c" data-p="bg" data-v="none" aria-label="背景：なし（透明）"></button><button id="r3-name1" aria-pressed="false" aria-label="名前と日付を入れる">文字</button></div>
<div class="g shot"><button id="r3-shot">撮る</button><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕</button><button data-k="time" data-v="night">夜</button></div></div></div></footer>`};var Yd=[[-.6,.14],[.05,.14],[-.6,.79],[.05,.79]].map(([i,t])=>[i,t,i+.55,t+.57]);function Zd(i){let t=i.it.window,e=new Ct,n=new k(.3,-.46,1).normalize(),s=new k(0,.75,.06),r=9;e.visible=!1,t.add(e);let o=new Pa(16766876,0,0,.13,0,0);o.position.copy(s).addScaledVector(n,-r),o.target.position.copy(s),e.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.near=4,o.shadow.camera.far=22,o.shadow.radius=3,o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.autoUpdate=!1;let a=document.createElement("canvas");a.width=a.height=192;let l=a.getContext("2d"),h=new rn(o.angle*2*180/Math.PI,1,1,30);l.fillStyle="#000",l.fillRect(0,0,192,192),h.position.copy(o.position),h.lookAt(s),h.updateMatrixWorld(),h.updateProjectionMatrix();let c=new k;for(let[L,Y,W,V]of Yd)for(let[w,B]of[[.03,.35],[0,.6],[-.03,1]]){l.fillStyle=`rgba(255,255,255,${B})`,l.beginPath();for(let[G,N]of[[L-w,Y-w],[W+w,Y-w],[W+w,V+w],[L-w,V+w]])c.set(G,N,.06).project(h),l.lineTo((c.x*.5+.5)*192,(.5-c.y*.5)*192);l.fill()}let f=new Sn(a);f.colorSpace=qe,o.map=f;let p=[],d=[],g=14;for(let[L,Y,W,V]of Yd)for(let w=0;w<g;w++){let B=L+(W-L)*(w+.5)/g,G=[[B,Y],[B,V]].map(([mt,pt])=>new k(mt,pt,.1)),N=G.map(mt=>mt.clone().addScaledVector(n,2.3)),U=[G[0],G[1],N[1],G[0],N[1],N[0]],ut=[1,1,0,1,0,0];U.forEach((mt,pt)=>{p.push(mt.x,mt.y,mt.z);let Mt=ut[pt]*.0062;d.push(Mt,Mt*.84,Mt*.58)})}let y=new Se;y.setAttribute("position",new pe(p,3)),y.setAttribute("color",new pe(d,3));let m=new Ut(y,new Ne({vertexColors:!0,transparent:!0,blending:Ri,depthWrite:!1,side:Me,toneMapped:!1}));m.renderOrder=6,m.raycast=()=>{},e.add(m);let u=34,v=Array.from({length:u},(L,Y)=>{let W=V=>{let w=Math.sin(Y*127.1+V*311.7)*43758.5;return w-Math.floor(w)};return[W(1),W(2),W(3),W(4)]}),x=new Se,_=new Float32Array(u*3);x.setAttribute("position",new pe(_,3));let I=document.createElement("canvas");I.width=I.height=32;let E=I.getContext("2d"),C=E.createRadialGradient(16,16,0,16,16,16);C.addColorStop(0,"rgba(255,246,214,1)"),C.addColorStop(1,"rgba(255,236,190,0)"),E.fillStyle=C,E.fillRect(0,0,32,32);let D=new va(x,new io({map:new Sn(I),size:.045,transparent:!0,depthWrite:!1,opacity:.75,blending:Ri,toneMapped:!1}));D.frustumCulled=!1,D.renderOrder=7,D.raycast=()=>{},e.add(D);let M=L=>{let Y=x.attributes.position;v.forEach(([W,V,w,B],G)=>{let N=.15+2.1*((w+L*.012*(.6+B))%1),U=-.55+W*1.1+Math.sin(L*.35+B*9)*.06,ut=.2+V*1.1+Math.sin(L*.28+W*9)*.07;Y.setXYZ(G,U+n.x*N,ut+n.y*N,.1+n.z*N)}),Y.needsUpdate=!0};M(0);let S=[];for(let L of[t,...Object.values(i.sh)])L.traverse(Y=>{Y.isMesh&&Y.castShadow&&S.push(Y)});return{light:o,on(L){e.visible=L,o.intensity=L?7.5:0;for(let Y of S)Y.castShadow=!L;o.shadow.needsUpdate=!0},drift(L){e.visible&&M(L)}}}var Ur={sq:[1600,1600],tate:[1440,1800],yoko:[1920,1080]},Iv={morn:["#eaf1f8","#f6d9b8"],day:["#fbf1e0","#efd2a4"],eve:["#f6d3b4","#e3a477"],night:["#23273a","#171a28"]},$d={white:"#ffffff",pink:"#fbdfe3",blue:"#d8ebf4",green:"#dfecd0"},Qh=(i,t)=>[i==="none"?null:i==="room"?Iv[t]:[$d[i],$d[i]],i==="room"&&t==="night"?["#fff3df","#171a28"]:["#4a2f1b","#fffaf1"]];function Jd(i,t,e,n,s,r){i.r.setPixelRatio(1),i.r.setSize(t,e,!1),i.c.aspect=t/e,i.c.updateProjectionMatrix(),i.r.render(i.s,i.c);let o=document.createElement("canvas"),a=o.getContext("2d");if(o.width=t,o.height=e,n){let l=a.createLinearGradient(0,0,0,e);l.addColorStop(.5,n[0]),l.addColorStop(1,n[1]),a.fillStyle=l,a.fillRect(0,0,t,e)}if(a.drawImage(i.r.domElement,0,0,t,e),r){let l=Math.min(t,e),h=l*.045,c=l*.045,f=e-l*.04,p=getComputedStyle(i.r.domElement).fontFamily;a.fillStyle=s[0],a.shadowColor=s[1],a.textBaseline="alphabetic",a.lineJoin="round";for(let[d,g,y]of[[r[0],h,f-h*1.12],[r[1],h*.72,f-h*.2]]){a.font=`700 ${g}px ${p}`;for(let m of[h*.35,h*.12,0])a.shadowBlur=m,a.fillText(d,c,y,t-c*2)}}return o}function Lv(i,t){let e=t.name||"めめ";i.innerHTML=qd(e);let n=z=>i.querySelector(z.replace("#","#r3-")),s=z=>[...i.querySelectorAll(z)],r=n("canvas"),o=n("#say"),a=i,l=new AbortController,h=(z,wt,Bt)=>window.addEventListener(z,wt,{signal:l.signal,capture:!!Bt}),c=!1,f=matchMedia("(prefers-reduced-motion: reduce)").matches,p=li.home,d;try{d=Kf(r)}catch(z){return console.warn(z),n("#msg").textContent="この端末では、3Dを表示できませんでした。",n("#home").onclick=()=>t.close(),{ok:!1,mini(){},close(){i.replaceChildren()}}}let g=sd({line:1}),y=zd(!0,["home"],t.deco,()=>Mt?.()),m=kd(),u=new za(d.c,r),v={time:(z=>z<5||z>=19?"night":z<10?"morn":z<16?"day":"eve")(new Date().getHours()),cam:"all"};g.line.forEach(z=>{z.visible=!1});let x=Bd(g);x.dress(t.wear||[]),d.s.add(g.g,y.g,m),Object.assign(u,{enablePan:!1,enableDamping:!0,minDistance:3,maxDistance:60,minPolarAngle:.5,maxPolarAngle:1.52,minAzimuthAngle:-.05,maxAzimuthAngle:Math.PI/2+.05,rotateSpeed:.7});let _={size:p,night:0,auto:!f,say(z,wt,Bt){o.textContent=e+"："+z,s("[data-act]").forEach($t=>$t.setAttribute("aria-pressed",$t.dataset.act===wt)),Bt==="do"&&v.cam==="near"&&!B&&!xt&&(w=H(ht(wt)))}},I=0,E=z=>{v.cam=z,I=z==="near"?1:0},C=!!t.mini,D=!1,M=0,S=0,L=0,Y=0,W=0,V=0,w=null,B=!1,G=0,N=Xd(y,p,t),U=Gd(g,y,m,_,N),ut=N.settle(()=>(U.survey(),U.lost().length)),mt=y.it.lamp.userData.light,pt=Zd(y),Mt=()=>{Y=performance.now()+3e3},rt=(z,wt,Bt)=>z+(wt-z)*Bt;d.r.shadowMap.autoUpdate=!1,d.k.shadow.autoUpdate=mt.shadow.autoUpdate=!1;let yt=(z,wt)=>{z&&(d.k.shadow.needsUpdate=!0),wt&&(mt.shadow.needsUpdate=pt.light.shadow.needsUpdate=!0),d.r.shadowMap.needsUpdate=!0},It={sofa:.12,tea:0,desk:-Math.PI/2,nook:.65,flowers:0,trophy:Math.PI,stars:Math.PI-.55,shelf:Math.PI*1.5,sun:Math.PI,sleep:0,fridge:Math.PI,kitchen:Math.PI,tv:Math.PI*1.5,washer:Math.PI},ht=z=>{let wt=U.A[z].az;if(!(z in It)||!U.spot)return wt;let Bt=(U.spot.r-It[z])%(2*Math.PI);return Bt>Math.PI&&(Bt-=2*Math.PI),Bt<-Math.PI&&(Bt+=2*Math.PI),Math.max(.05,Math.min(1.52,wt+(z==="tea"?0:Bt)))},Pt=new k,O=!1,K=0,J=()=>O&&v.cam==="near"&&!w&&(B||performance.now()<K),H=z=>I<=0?{t:[0,1.05,0],az:Math.PI/4,el:.47,d:X()}:{follow:!0,t:Z(),az:z??u.getAzimuthalAngle(),el:rt(.47,.27,Math.min(1,I)),d:nt(I)},X=()=>{let z=d.c.aspect,wt=.2126,Bt=(p.W+p.D)/9.6;return O?Math.max(4.15*Bt/(wt*z),3.75/wt):Math.max(3.75*Bt/(wt*z),(3+(Bt-1)*3.6)/wt)},T=()=>Math.max(1.55/(.2126*d.c.aspect),1.6/.2126),nt=z=>X()*(T()/X())**z,Z=()=>{let z=ft(),wt=Math.min(1,I*1.25);return[z[0]*wt,rt(1.05,z[1]+Math.max(0,I-1)*.22,wt),z[2]*wt]},ft=()=>{if(U.lying){let z=U.at("bed",0,.8,-.12);return[z.x+Pt.x,z.y+Pt.y,z.z+Pt.z]}return gt()},gt=()=>[g.g.position.x+Pt.x,.72+Math.min(.45,Math.max(0,g.g.position.y))*.8+Pt.y,g.g.position.z+Pt.z],Lt=z=>{u.target.set(...z.t),d.c.position.set(z.t[0]+Math.sin(z.az)*Math.cos(z.el)*z.d,z.t[1]+Math.sin(z.el)*z.d,z.t[2]+Math.cos(z.az)*Math.cos(z.el)*z.d)},q=()=>({t:u.target.toArray(),az:u.getAzimuthalAngle(),el:Math.PI/2-u.getPolarAngle(),d:d.c.position.distanceTo(u.target)}),A=()=>{let z=_.morn=v.time==="morn";_.night={morn:0,day:0,eve:.4,night:1}[v.time],pt.on(z),d.mood(!0,z?-1:_.night,!0),d.k.shadow.autoUpdate=!1,y.night(z?-1:_.night),a.classList.remove("morn","eve","night"),v.time!=="day"&&a.classList.add(v.time),U.bake(),yt(!0,!0),Mt(),O&&ve()},b=()=>{s("[data-k]").forEach(z=>z.setAttribute("aria-pressed",v[z.dataset.k]===z.dataset.v)),t.zoomed?.(I>.5)},F=()=>!P&&!O&&!xt,at=()=>{u.enableZoom=!F()},ot=(z,wt,Bt)=>{I=Math.max(0,Math.min(1.5,z)),I<.04&&(I=0),v.cam=I>.5?"near":"all",w=null,D=!0;let $t=q();Lt({t:Z(),az:$t.az,el:Math.max(.08,Math.min(1.05,Bt-.2*(Math.min(1,I)-Math.min(1,wt)))),d:nt(I)}),u.update(),b(),Mt()},tt=null,St=z=>Math.hypot(z.touches[0].clientX-z.touches[1].clientX,z.touches[0].clientY-z.touches[1].clientY)||1;r.addEventListener("touchstart",z=>{if(z.touches.length!==2||!F()){tt=null;return}z.preventDefault(),tt={g:St(z),z:I,el:q().el}},{passive:!1}),r.addEventListener("touchmove",z=>{!tt||z.touches.length!==2||(z.preventDefault(),B=!0,ot(tt.z+Math.log(St(z)/tt.g)/Math.log(X()/T())*1.15,tt.z,tt.el))},{passive:!1});for(let z of["touchend","touchcancel"])r.addEventListener(z,()=>{tt&&(tt=null,B=!1,Mt())});r.addEventListener("gesturestart",z=>z.preventDefault()),r.addEventListener("wheel",z=>{if(!F()||C&&!z.ctrlKey)return;z.preventDefault();let wt=Math.max(-60,Math.min(60,z.deltaY*(z.deltaMode?16:1)));ot(I-wt*(z.ctrlKey?.012:.0022),I,q().el)},{passive:!1});let vt=()=>{let z=r.clientWidth,wt=r.clientHeight;return!z||!wt?!1:((z!==S||wt!==L)&&(S=z,L=wt,d.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),d.r.setSize(z,wt,!1),d.c.aspect=z/wt,d.c.updateProjectionMatrix(),(!V||!D)&&(Lt(xt?Dn(0):H()),w=null),O&&ve(),Mt()),!0)},Et=0;function Rt(z){if(c||(requestAnimationFrame(Rt),document.hidden||d.r.getContext().isContextLost()||V&&t.quiet?.())||z-W<(w||z<Y?14:31))return;let wt=Math.min(.06,(z-W)/1e3);if(W=z,!vt())return;O&&(_.eye=d.c.position,J()&&(Pt.set(0,0,0),Pt.fromArray(ft()).negate().add(u.target)));let Bt=U.step(f&&U.phase==="do"?0:wt);if(x.step({bed:U.lying,busy:Object.values(y.hand).some($t=>$t.visible),night:_.night,t:Et}),f||(y.sway(Et+=wt),pt.drift(Et)),N.drag&&et&&(et=!1,N.drag.k!=="rug"&&!$e[N.drag.k]&&(z-M>110?(M=z,U.survey(),U.dodge()):et=!0),yt(!0,(_.night&&N.drag.k==="lamp"||_.morn&&N.drag.k==="window")&&V%5===0)),(Bt.moved||++G>4)&&(yt(!0,!1),G=0),Bt.bake&&(_.night||_.morn)){let $t=Bt.bake==="with";g.body.castShadow=$t,yt(!0,!0),bt=!0}if(xt&&cs(wt,z),w){let $t=f?1:1-Math.exp(-wt*5),Ae=q();w.follow&&(w.t=Z());let fn={t:Ae.t.map((dn,Un)=>rt(dn,w.t[Un],$t)),az:rt(Ae.az,w.az,$t),el:rt(Ae.el,w.el,$t),d:rt(Ae.d,w.d,$t)};Lt(fn),Math.abs(Ae.d-w.d)<.02&&Math.abs(Ae.az-w.az)<.004&&(w=null),Y=z+300}else if(I>0&&!xt&&!J()){let $t=1-Math.exp(-wt*5),Ae=Z(),fn=Ae.map((Un,vi)=>(Un-u.target.getComponent(vi))*$t),dn=new k(...fn);u.target.add(dn),d.c.position.add(dn)}O&&u.target.clamp(Le,ze),u.update(),d.r.render(d.s,d.c),bt&&(g.body.castShadow=!0,yt(!0,!1),bt=!1),V++||(n("#msg").hidden=!0,i.dataset.ready="1")}let bt=!1,Ft=new Mr,Wt=new Tt,Yt=new k,Xt=new Cn(new k(0,1,0),0),ee=new _n;function ne(z,wt){if(xt)return Wi();let Bt=r.getBoundingClientRect();Wt.set((z-Bt.left)/Bt.width*2-1,1-(wt-Bt.top)/Bt.height*2),Ft.setFromCamera(Wt,d.c);let $t=g.g.position,Ae=vi=>Ft.ray.intersectBox(vi,Yt)?Yt.distanceTo(d.c.position):1e9;if(U.lying){let vi=U.at("bed",0,.85,-.1);ee.min.copy(vi).addScalar(-.42),ee.max.copy(vi).addScalar(.42)}else ee.min.set($t.x-.36,$t.y,$t.z-.36),ee.max.set($t.x+.36,$t.y+1.3,$t.z+.36);let fn=Ae(ee),dn="meme",Un=N.pick(Wt.x,Wt.y,d.c);if(Un&&Un.k!=="rug"&&Un.d<fn&&(fn=Un.d,dn=Un.k),dn==="meme"&&fn<1e9)return t.poke?.(),U.poke();if(O&&dn!=="sofa"&&Ee.pose&&Ee.pose!=="look"&&yi("look"),dn!=="meme"){let vi=U.OWN[dn];if(N.has(U.NEED[vi]??dn))return U.go(vi);let wo=N.P[dn];return U.go("rest",new k(wo[0]+Math.sin(wo[3])*.9,0,wo[2]+Math.cos(wo[3])*.9))}!Ft.ray.intersectPlane(Xt,Yt)||Math.abs(Yt.x)>p.W/2||Math.abs(Yt.z)>p.D/2||U.go("rest",Yt.clone().setY(0))}let le=null;r.addEventListener("pointerdown",z=>{le=le||P?{no:1}:{x:z.clientX,y:z.clientY,t:z.timeStamp,id:z.pointerId}}),h("pointerup",z=>{let wt=le;le=null,wt&&!wt.no&&z.pointerId===wt.id&&Math.hypot(z.clientX-wt.x,z.clientY-wt.y)<9&&z.timeStamp-wt.t<450&&ne(z.clientX,z.clientY)}),h("pointercancel",()=>{le=null}),u.addEventListener("start",()=>{D=!0,kt=performance.now()+9e3,w=null,B=!0,Mt()}),u.addEventListener("end",()=>{B=!1,K=performance.now()+700,kt=performance.now()+9e3,Mt()}),s("[data-k]").forEach(z=>{z.onclick=()=>{let wt=z.dataset.k;wt==="time"?v.time=z.dataset.v:E(z.dataset.v),b(),wt==="time"?A():(Pt.set(0,0,0),D=!1,w=H(U.phase==="do"?ht(U.act):void 0))}}),s("[data-act]").forEach(z=>{z.onclick=()=>U.go(z.dataset.act)});let it=n("#auto");it.onclick=()=>{_.auto=!_.auto,it.setAttribute("aria-pressed",_.auto)},it.setAttribute("aria-pressed",_.auto);let zt=z=>z.preventDefault();r.addEventListener("webglcontextlost",zt),r.addEventListener("webglcontextrestored",()=>{d.env(),d.k.shadow.map?.dispose(),d.k.shadow.map=null;for(let z of[mt,pt.light])z.shadow.map?.dispose(),z.shadow.map=null;U.bake(),yt(!0,!0),S=0,Mt()});let _t=0,xt=!1,kt=0,Ht=0,ie=0,Ce=0,Xe=!0,_e=n("#back"),En=26,Dn=z=>{ie+=z;let wt=Math.floor(ie/En)%3,Bt=Math.sin(ie*.11),$t=d.c.aspect,Ae=.2126,fn=(()=>{let Un=(p.W+p.D)/9.6;return Math.max(3.75*Un/(Ae*$t),(3+(Un-1)*3.6)/Ae)})(),dn=ft();if(wt===0){let Un=U.phase==="do"?ht(U.act):Math.PI/4;return{t:dn,az:Math.max(.05,Math.min(1.5,Un+Bt*.16)),el:.22+Math.sin(ie*.07)*.04,d:Math.max(1.7/(Ae*$t),1.75/Ae)}}return wt===1?{t:[dn[0]*.55,1,dn[2]*.55],az:Math.PI/4+Bt*.42,el:.34,d:fn*.56}:{t:[0,1.05,0],az:Math.PI/4+Bt*.3,el:.47+Math.sin(ie*.07)*.05,d:fn*1.04}},cs=(z,wt)=>{if(B||wt<kt||f)return;let Bt=Dn(z),$t=q(),Ae=1-Math.exp(-z*1.1);Lt({t:$t.t.map((fn,dn)=>rt(fn,Bt.t[dn],Ae)),az:rt($t.az,Bt.az,Ae),el:rt($t.el,Bt.el,Ae),d:rt($t.d,Bt.d,Ae)}),u.update()},Wi=()=>{_e.classList.add("on"),clearTimeout(Ce),Ce=setTimeout(()=>_e.classList.remove("on"),3500)},zn=z=>{xt=z,at(),a.classList.toggle("gaze",z),w=null,D=!1,kt=0,ie=0,z?(Xe=_.auto,_.auto=!f,n("#hint").hidden=!1,_t=setTimeout(()=>{n("#hint").hidden=!0},4e3),Wi(),_e.focus({preventScroll:!0})):(_.auto=Xe,E("all"),b(),_e.classList.remove("on"),clearTimeout(Ce),w=H(),n("#look").focus({preventScroll:!0})),Mt()};n("#look").onclick=()=>zn(!0),_e.onclick=()=>zn(!1),h("keydown",z=>{xt&&(z.key==="Escape"?(z.preventDefault(),zn(!1)):Wi())}),h("mousemove",z=>{xt&&Math.abs(z.movementX)+Math.abs(z.movementY)>3&&Wi()});let P=!1,Q=null,et=!1,st=0,At=null,Nt=n(".st"),he=n("#pop"),Be=n("#bag"),Ge=n("#tip"),An=new Set,te=null,R="つかんで動かす。押すと、回す・しまう。",$=(z,wt)=>{Ge.textContent=z,clearTimeout(st),wt||(st=setTimeout(()=>{Ge.textContent=P?R:Ge.dataset.t},4200))},lt={sofa:"ソファ",tea:"お茶のテーブル",desk:"配信デスク",nook:"絵本コーナー",flowers:"お花の木箱",trophy:"トロフィー棚",stars:"星のモビール",shelf:"本棚",sun:"窓",sleep:"ベッド",fridge:"冷蔵庫",kitchen:"キッチン",tv:"テレビ",washer:"洗濯機"},ct=()=>{n("#undo").disabled=!N.canUndo,n("#redo").disabled=!N.canRedo,n("#reset").disabled=!1,Be.replaceChildren();let z=N.out,wt=document.createElement("span");wt.textContent=z.length?"しまった家具":"しまった家具はありません",Be.append(wt);for(let Bt of z){let $t=document.createElement("button");$t.textContent=as[Bt]+"を出す",$t.dataset.fetch=Bt,$t.onclick=()=>{N.fetch(Bt)?(j(),Ot(Bt),$(as[Bt]+"を出しました")):$("置ける場所がありません。ほかの家具を動かしてみてください。")},Be.append($t)}s("[data-act]").forEach(Bt=>{let $t=U.NEED[Bt.dataset.act];Bt.hidden=!!$t&&!N.has($t)})},j=()=>{U.survey(),U.dodge(),U.bake(),yt(!0,!0),Mt(),ct(),N.has("desk")&&_.night&&y.night(_.night),b()},Dt=()=>{let z=U.lost();return z.length?e+"が行けない所："+z.map(wt=>lt[wt]).join("、"):""},Ot=z=>{Q=z,_.watch=z?y.it[z].position:null,he.hidden=!z,Be.hidden=!!z,z?(n("#name").textContent=as[z],n("#turn").hidden=!!$e[z],N.show(z,N.P[z],!0)):N.show(null),Mt()},Vt=z=>{if(P=z,at(),a.classList.toggle("edit",z),te=null,z)n("#msg").hidden=!0,_.hold=_.auto,_.auto=!1,U.go("rest"),E("all"),b(),D=!1,w=H(),$(R,!0),o.textContent=e+"：模様がえを見ています";else{let wt=At;Ot(null),_.auto=_.hold,Ge.textContent=Ge.dataset.t,clearTimeout(st),j();let Bt=wt&&N.has(wt)&&U.OWN[wt];Bt&&U.go(Bt)||(o.textContent=e+"："+U.A.rest.say());let $t=Dt();$t&&$($t)}At=null,ct(),Mt()},qt=z=>{let wt=r.getBoundingClientRect();return[(z.clientX-wt.left)/wt.width*2-1,1-(z.clientY-wt.top)/wt.height*2]};Nt.addEventListener("pointerdown",z=>{if(!P||z.target!==r)return;if(An.add(z.pointerId),An.size>1){N.drag||(te=null);return}if(z.button)return;let wt=N.pick(...qt(z),d.c);te=wt?{h:wt,x:z.clientX,y:z.clientY,id:z.pointerId}:{x:z.clientX,y:z.clientY,id:z.pointerId},wt&&(u.enableRotate=!1)},!0),h("pointermove",z=>{if(!te||z.pointerId!==te.id)return;let wt=Math.hypot(z.clientX-te.x,z.clientY-te.y);te.h&&!N.drag&&wt>7&&(u.enabled=!1,w=null,N.grab(te.h),Q=te.h.k,_.watch=y.it[Q].position),N.drag?(N.move(...qt(z),d.c),et=!0,Mt(),r.style.cursor="grabbing"):wt>7&&(te.far=!0)});let re=(z,wt)=>{if(An.delete(z.pointerId),!P){An.size||(u.enabled=u.enableRotate=!0);return}if(N.drag&&te&&z.pointerId===te.id){let Bt=N.drop(wt);At=Bt.moved?Bt.k:At,j(),Ot(Bt.k);let $t=Dt();wt?$("もとの場所にもどしました"):Bt.full?$("そこには置けないので、もとの場所にもどしました。"):$t?$($t):Bt.slid?$("ほかの家具と重ならない所に置きました。"):$(R,!0),N.saved||$("この端末には保存できませんでした。"),te=null}else te&&z.pointerId===te.id&&(!te.far&&!wt&&Ot(te.h?te.h.k===Q?null:te.h.k:null),te=null);An.size||(u.enabled=u.enableRotate=!0,r.style.cursor="")};h("pointerup",z=>re(z,!1)),h("pointercancel",z=>re(z,!0)),n("#edit").onclick=()=>Vt(!0),n("#done").onclick=()=>Vt(!1);let ce=()=>{if(!(!Q||$e[Q]))if(N.spin(Q)){At=Q,j();let z=Dt();$(z||R,!z)}else $("ここだと回せません。広い所へ動かしてください。")},Jt=()=>{if(!Q)return;let z=Q;N.stow(z),Ot(null),j(),$(as[z]+"をしまいました")};n("#turn").onclick=ce,n("#stow").onclick=Jt,n("#shut").onclick=()=>Ot(null);let ge=z=>{if(!z())return;let wt=Q;Ot(null),j(),wt&&N.has(wt)&&Ot(wt)};n("#undo").onclick=()=>ge(N.undo),n("#redo").onclick=()=>ge(N.redo),n("#reset").onclick=()=>{ge(N.reset),$("はじめの配置にしました。「もどす」で戻せます。")},n("#life").onclick=()=>{ge(N.life),$("家電を置いて、本棚などをしまいました。")},h("keydown",z=>{if(!P)return;let wt=z.key;if((z.ctrlKey||z.metaKey)&&wt.toLowerCase()==="z")return z.preventDefault(),ge(z.shiftKey?N.redo:N.undo);if(wt==="Escape")return z.preventDefault(),Q?Ot(null):Vt(!1);if(!Q||z.target.closest?.("button"))return;let $t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[wt];$t?(z.preventDefault(),N.nudge(Q,...$t)&&(At=Q,j())):wt==="r"?ce():wt==="Delete"&&Jt()}),ct();let Le=new k(-4,0,-3.4),ze=new k(4,3,3.4),Ee={shape:"sq",pose:"",bg:"room",name:!1},xe=!0,Kt=!1,Wn=()=>{let z=new Date;return[e+"のお部屋",[z.getFullYear(),z.getMonth()+1,z.getDate()].join(".")]},ve=()=>{let[z,wt]=Qh(Ee.bg,v.time);r.style.background=z?`linear-gradient(${z[0]} 50%,${z[1]})`:"repeating-conic-gradient(#fff 0 25%,#dcd6cf 0 50%) 0 0/20px 20px";let Bt=n("#cap"),$t=Math.min(r.clientWidth,r.clientHeight),Ae=r.parentNode;if(Bt.hidden=!Ee.name,Ee.name){let fn=Wn();Bt.children[0].textContent=fn[0],Bt.children[1].textContent=fn[1],Bt.style.cssText=`left:${r.offsetLeft+$t*.045}px;bottom:${Ae.clientHeight-r.offsetTop-r.clientHeight+$t*.04}px;font-size:${$t*.045}px;color:${wt[0]};text-shadow:0 0 .35em ${wt[1]},0 0 .12em ${wt[1]}`}},xn=()=>{s("[data-p]").forEach(z=>z.setAttribute("aria-pressed",Ee[z.dataset.p]===z.dataset.v)),n("#name1").setAttribute("aria-pressed",Ee.name)},yi=z=>{Ee.pose=_.pose=z,_.auto=xe&&!z,z&&z!=="look"&&U.act!=="rest"&&!(U.act==="sofa"&&U.phase==="do")&&U.go("rest"),xn(),Mt()},un=z=>{P||(O=z,Pt.set(0,0,0),a.classList.toggle("photo",z),u.enablePan=z,u.minDistance=z?2.6:3,D=!1,w=null,E("all"),at(),z?(xe=_.auto,Object.assign(Ee,{pose:"",bg:"room",name:!1}),r.style.setProperty("--ra",Ur[Ee.shape][0]/Ur[Ee.shape][1]),n("#pt").textContent=matchMedia("(pointer:coarse)").matches?"指1本で回す、2本で大きさと位置":"ドラッグで回す、ホイールで大きさ、右ボタンで位置",xn()):(_.pose="",_.auto=xe,_.eye=null,r.style.background="",n("#cap").hidden=!0),b(),S=0,Mt(),n(z?"#shot":"#photo").focus({preventScroll:!0}))};s("[data-p]").forEach(z=>{z.onclick=()=>{let wt=z.dataset.p,Bt=z.dataset.v;if(wt==="pose")return yi(Bt);Ee[wt]=Bt,wt==="shape"?r.style.setProperty("--ra",Ur[Bt][0]/Ur[Bt][1]):ve(),xn(),Mt()}}),n("#name1").onclick=()=>{Ee.name=!Ee.name,xn(),ve()},n("#photo").onclick=()=>un(!0),n("#px").onclick=()=>un(!1),n("#shot").onclick=async()=>{if(!(Kt||!V||d.r.getContext().isContextLost())){Kt=!0;try{let[z,wt]=Ur[Ee.shape];U.wink();let Bt=Jd(d,z,wt,...Qh(Ee.bg,v.time),Ee.name?Wn():null);d.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),d.r.setSize(S,L,!1),d.c.aspect=S/L,d.c.updateProjectionMatrix(),d.r.render(d.s,d.c),f||(n("#flash").animate([{opacity:.9},{opacity:0}],300),await new Promise($t=>setTimeout($t,260))),c||await t.photo?.(Bt)}catch(z){console.warn(z),n("#pt").textContent="うまく撮れませんでした。もう一度ためしてください。"}finally{Kt=!1}}},h("keydown",z=>{if(!(z.key!=="Escape"||z.defaultPrevented||t.quiet?.())){if(O)return z.preventDefault(),un(!1);!C&&!P&&!xt&&t.close()}},!0),n("#home").onclick=()=>t.close(),o.textContent=e+"："+U.A.rest.say(),b(),A(),ut.length?$("新しい家具「"+ut.join("・")+"」がふえました。置く所が足りないので「しまった家具」に入れてあります。「家具を動かす」から出せます。",!0):N.news.length&&$("冷蔵庫・キッチン・テレビ・洗濯機が使えるようになりました。「家具を動かす」の「くらしの配置」で、まとめて置けます。",!0),requestAnimationFrame(Rt);let hs=()=>{c||(c=!0,l.abort(),clearTimeout(st),clearTimeout(Ce),clearTimeout(_t),u.dispose(),r.removeEventListener("webglcontextlost",zt),d.s.traverse(z=>{z.geometry?.dispose(),z.shadow?.dispose?.()}),d.s.environment?.dispose(),d.r.dispose(),d.r.forceContextLoss(),i.replaceChildren(),i.className="",delete i.dataset.ready)},De=z=>{C=z,P&&Vt(!1),xt&&zn(!1),O&&un(!1),a.classList.toggle("r3s",z),E("all"),at(),b(),D=!1,S=0,Mt()};return De(C),n("#pick").hidden=!t.pick,n("#pick").onclick=()=>t.pick(),{ok:!0,mini:De,close:hs,dress(z){x.dress(z),Mt(),yt(!0,!0)},get wear(){return x.on},near(z=I<=.5){return E(z?"near":"all"),D=!1,Pt.set(0,0,0),w=H(U.phase==="do"?ht(U.act):void 0),b(),Mt(),z},get zoom(){return I},L:U,ar:N,cam:q,at(z){let wt=U.bx[z].getCenter(new k).project(d.c),Bt=r.getBoundingClientRect();return[Bt.left+(wt.x+1)/2*Bt.width,Bt.top+(1-wt.y)/2*Bt.height]},me(){let z=new k(...ft());z.project(d.c);let wt=r.getBoundingClientRect();return[wt.left+(z.x+1)/2*wt.width,wt.top+(1-z.y)/2*wt.height]},get edit(){return P},get gaze(){return xt},get photo(){return O}}}return np(Dv);})();
