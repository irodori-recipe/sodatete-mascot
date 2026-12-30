var Room3D=(()=>{var Ba=Object.defineProperty;var cd=Object.getOwnPropertyDescriptor;var hd=Object.getOwnPropertyNames;var ud=Object.prototype.hasOwnProperty;var fd=(i,t)=>{for(var e in t)Ba(i,e,{get:t[e],enumerable:!0})},dd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of hd(t))!ud.call(i,s)&&s!==e&&Ba(i,s,{get:()=>t[s],enumerable:!(n=cd(t,s))||n.enumerable});return i};var pd=i=>dd(Ba({},"__esModule",{value:!0}),i);var Fy={};fd(Fy,{open:()=>Oy});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},md=0,Ch=1,gd=2;var da=1,_d=2,xi=3,Gi=0,Ye=1,Te=2,Hi=0,Vs=1,rs=2,Rh=3,Ph=4,yd=5,es=100,xd=101,vd=102,Md=103,bd=104,Sd=200,wd=201,Ed=202,Td=203,Ml=204,bl=205,Ad=206,Cd=207,Rd=208,Pd=209,Id=210,Ld=211,Dd=212,Ud=213,Nd=214,Sl=0,wl=1,El=2,Xs=3,Tl=4,Al=5,Cl=6,Rl=7,Zu=0,Od=1,Fd=2,jn=0,Bd=1,zd=2,kd=3,Vd=4,Hd=5,Gd=6,Xc=7,Ih="attached",Wd="detached",$u=300,qs=301,Ys=302,Pl=303,Il=304,pa=306,os=1e3,is=1001,Ll=1002,Un=1003,Xd=1004;var so=1005;var si=1006,za=1007;var ss=1008;var bi=1009,Ju=1010,Ku=1011,Dr=1012,qc=1013,as=1014,ri=1015,$r=1016,Yc=1017,Zc=1018,Zs=1020,ju=35902,Qu=1021,tf=1022,Vn=1023,ef=1024,nf=1025,Hs=1026,$s=1027,sf=1028,$c=1029,rf=1030,Jc=1031;var Kc=1033,Oo=33776,Fo=33777,Bo=33778,zo=33779,Dl=35840,Ul=35841,Nl=35842,Ol=35843,Fl=36196,Bl=37492,zl=37496,kl=37808,Vl=37809,Hl=37810,Gl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,$l=37817,Jl=37818,Kl=37819,jl=37820,Ql=37821,ko=36492,tc=36494,ec=36495,of=36283,nc=36284,ic=36285,sc=36286;var Vo=2300,rc=2301,ka=2302,Lh=2400,Dh=2401,Uh=2402;var qd=3200,Yd=3201;var af=0,Zd=1,ki="",Je="srgb",ar="srgb-linear",ma="linear",Pe="srgb";var Ms=7680;var Nh=519,$d=512,Jd=513,Kd=514,lf=515,jd=516,Qd=517,tp=518,ep=519,oc=35044;var Oh="300 es",vi=2e3,Ho=2001,Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=1234567,Ar=Math.PI/180,Js=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function jc(i,t){return(i%t+t)%t}function np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ip(i,t,e){return i!==t?(e-i)/(t-i):0}function Cr(i,t,e){return(1-e)*i+e*t}function sp(i,t,e,n){return Cr(i,t,1-Math.exp(-e*n))}function rp(i,t=1){return t-Math.abs(jc(i,t*2)-t)}function op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cp(i,t){return i+Math.random()*(t-i)}function hp(i){return i*(.5-Math.random())}function up(i){i!==void 0&&(Fh=i);let t=Fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fp(i){return i*Ar}function dp(i){return i*Js}function pp(i){return(i&i-1)===0&&i!==0}function mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _p(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cf={DEG2RAD:Ar,RAD2DEG:Js,generateUUID:Qn,clamp:Ke,euclideanModulo:jc,mapLinear:np,inverseLerp:ip,lerp:Cr,damp:sp,pingpong:rp,smoothstep:op,smootherstep:ap,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:up,degToRad:fp,radToDeg:dp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:gp,setQuaternionFromProperEuler:_p,normalize:Ee,denormalize:Kn},St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],w=s[1],x=s[4],_=s[7],L=s[2],E=s[5],R=s[8];return r[0]=o*y+a*w+l*L,r[3]=o*m+a*x+l*E,r[6]=o*p+a*_+l*R,r[1]=c*y+h*w+f*L,r[4]=c*m+h*x+f*E,r[7]=c*p+h*_+f*R,r[2]=u*y+d*w+g*L,r[5]=u*m+d*x+g*E,r[8]=u*p+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Va=new he;function hf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yp(){let i=Ur("canvas");return i.style.display="block",i}var Bh={};function Er(i){i in Bh||(Bh[i]=!0,console.warn(i))}function xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function vp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Pe&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Pe&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?ma:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zh=[.64,.33,.3,.6,.15,.06],kh=[.2126,.7152,.0722],Vh=[.3127,.329],Hh=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[ar]:{primaries:zh,whitePoint:Vh,transfer:ma,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:kh,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:zh,whitePoint:Vh,transfer:Pe,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:kh,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var bs,ac=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=Ur("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sp=0,Mn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=is,s=is,r=si,o=ss,a=Vn,l=bi,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Qn(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=$u;Mn.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(d+1)/2,L=(p+1)/2,E=(h+u)/4,R=(f+y)/4,z=(g+m)/4;return x>_&&x>L?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=R/n):_>L?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=z/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=z/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-y)/w,this.z=(u-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends Si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends lc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wo=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(f!==y||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*y,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let L=Math.sqrt(x),E=Math.atan2(L,p*w);m=Math.sin(m*E)/L,a=Math.sin(a*E)/L}let _=a*w;if(l=l*m+u*_,c=c*m+d*_,h=h*m+g*_,f=f*m+y*_,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ga=new B,Wh=new gn,dn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),oo.subVectors(this.max,_r),Ss.subVectors(t.a,_r),ws.subVectors(t.b,_r),Es.subVectors(t.c,_r),Ui.subVectors(ws,Ss),Ni.subVectors(Es,ws),Zi.subVectors(Ss,Es);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-Zi.z,Zi.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,Zi.z,0,-Zi.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-Zi.y,Zi.x,0];return!Wa(e,Ss,ws,Es,oo)||(e=[1,0,0,0,1,0,0,0,1],!Wa(e,Ss,ws,Es,oo))?!1:(ao.crossVectors(Ui,Ni),e=[ao.x,ao.y,ao.z],Wa(e,Ss,ws,Es,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pi=[new B,new B,new B,new B,new B,new B,new B,new B],Zn=new B,ro=new dn,Ss=new B,ws=new B,Es=new B,Ui=new B,Ni=new B,Zi=new B,_r=new B,oo=new B,ao=new B,$i=new B;function Wa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wp=new dn,yr=new B,Xa=new B,Wi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Xa)),this.expandByPoint(yr.copy(t.center).sub(Xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new B,qa=new B,lo=new B,Oi=new B,Ya=new B,co=new B,Za=new B,oi=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qa.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(qa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=Oi.dot(this.direction),l=-Oi.dot(lo),c=Oi.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qa).addScaledVector(lo,u),d}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){Ya.subVectors(e,t),co.subVectors(n,t),Za.crossVectors(Ya,co);let o=this.direction.dot(Za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,t);let l=a*this.direction.dot(co.crossVectors(Oi,co));if(l<0)return null;let c=a*this.direction.dot(Ya.cross(Oi));if(c<0||l+c>o)return null;let h=-a*Oi.dot(Za);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,y,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u+y*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Tp)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(n,Ln),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(n,Ln)),Fi.normalize(),ho.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=ho.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=ho.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=ho.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],w=n[3],x=n[7],_=n[11],L=n[15],E=s[0],R=s[4],z=s[8],T=s[12],b=s[1],U=s[5],$=s[9],W=s[13],v=s[2],D=s[6],N=s[10],H=s[14],F=s[3],it=s[7],gt=s[11],ct=s[15];return r[0]=o*E+a*b+l*v+c*F,r[4]=o*R+a*U+l*D+c*it,r[8]=o*z+a*$+l*N+c*gt,r[12]=o*T+a*W+l*H+c*ct,r[1]=h*E+f*b+u*v+d*F,r[5]=h*R+f*U+u*D+d*it,r[9]=h*z+f*$+u*N+d*gt,r[13]=h*T+f*W+u*H+d*ct,r[2]=g*E+y*b+m*v+p*F,r[6]=g*R+y*U+m*D+p*it,r[10]=g*z+y*$+m*N+p*gt,r[14]=g*T+y*W+m*H+p*ct,r[3]=w*E+x*b+_*v+L*F,r[7]=w*R+x*U+_*D+L*it,r[11]=w*z+x*$+_*N+L*gt,r[15]=w*T+x*W+_*H+L*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+y*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],w=f*m*c-y*u*c+y*l*d-a*m*d-f*l*p+a*u*p,x=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,_=h*y*c-g*f*c+g*a*d-o*y*d-h*a*p+o*f*p,L=g*f*l-h*y*l-g*a*u+o*y*u+h*a*m-o*f*m,E=e*w+n*x+s*_+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=w*R,t[1]=(y*u*r-f*m*r-y*s*d+n*m*d+f*s*p-n*u*p)*R,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*R,t[4]=x*R,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*R,t[8]=_*R,t[9]=(g*f*r-h*y*r-g*n*d+e*y*d+h*n*p-e*f*p)*R,t[10]=(o*y*r-g*a*r+g*n*c-e*y*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*R,t[12]=L*R,t[13]=(h*y*s-g*f*s+g*n*u-e*y*u-h*n*m+e*f*m)*R,t[14]=(g*a*s-o*y*s-g*n*l+e*y*l+o*n*m-e*a*m)*R,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,y=o*h,m=o*f,p=a*f,w=l*c,x=l*h,_=l*f,L=n.x,E=n.y,R=n.z;return s[0]=(1-(y+p))*L,s[1]=(d+_)*L,s[2]=(g-x)*L,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(u+p))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+x)*R,s[9]=(m-w)*R,s[10]=(1-(u+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),a=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let c=1/r,h=1/o,f=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===vi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,g,y;if(a===vi)g=(o+r)*f,y=-2*f;else if(a===Ho)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new B,$n=new pe,Ep=new B(0,0,0),Tp=new B(1,1,1),Fi=new B,ho=new B,Ln=new B,Xh=new pe,qh=new gn,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,Yh=new B,As=new gn,gi=new pe,uo=new B,xr=new B,Cp=new B,Rp=new gn,Zh=new B(1,0,0),$h=new B(0,1,0),Jh=new B(0,0,1),Kh={type:"added"},Pp={type:"removed"},Cs={type:"childadded",child:null},$a={type:"childremoved",child:null},je=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Hn,n=new gn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new he}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(xr,uo,this.up):gi.lookAt(uo,xr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(gi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new B(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new B,_i=new B,Ja=new B,yi=new B,Rs=new B,Ps=new B,jh=new B,Ka=new B,ja=new B,Qa=new B,tl=new be,el=new be,nl=new be,Vi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),_i.subVectors(n,e),Ja.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(_i),l=Jn.dot(Ja),c=_i.dot(_i),h=_i.dot(Ja),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,n),nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tl,r.x),o.addScaledVector(el,r.y),o.addScaledVector(nl,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),_i.subVectors(t,e),Jn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Jn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Rs.subVectors(s,n),Ps.subVectors(r,n),Ka.subVectors(t,n);let l=Rs.dot(Ka),c=Ps.dot(Ka);if(l<=0&&c<=0)return e.copy(n);ja.subVectors(t,s);let h=Rs.dot(ja),f=Ps.dot(ja);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Rs,o);Qa.subVectors(t,r);let d=Rs.dot(Qa),g=Ps.dot(Qa);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ps,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return jh.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(jh,a);let p=1/(m+y+u);return o=y*p,a=u*p,e.copy(n).addScaledVector(Rs,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=jc(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=il(o,r,t+1/3),this.g=il(o,r,t),this.b=il(o,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ve.fromWorkingColorSpace(mn.copy(this),t),Math.round(Ke(mn.r*255,0,255))*65536+Math.round(Ke(mn.g*255,0,255))*256+Math.round(Ke(mn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=Je){ve.fromWorkingColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(fo);let n=Cr(Bi.h,fo.h,e),s=Cr(Bi.s,fo.s,e),r=Cr(Bi.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new se;se.NAMES=uf;var Ip=0,ai=class extends Si{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Qn(),this.name="",this.blending=Vs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=bl,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==bl&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ke=class extends ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new B,po=new St,We=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}};var Ks=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xo=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lp=0,kn=new pe,sl=new je,Is=new B,Dn=new dn,vr=new dn,hn=new B,Ae=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hf(t)?Xo:Ks)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Dn.min,vr.min),Dn.expandByPoint(hn),hn.addVectors(Dn.max,vr.max),Dn.expandByPoint(hn)):(Dn.expandByPoint(vr.min),Dn.expandByPoint(vr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Is.fromBufferAttribute(t,c),hn.add(Is)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let z=0;z<n.count;z++)a[z]=new B,l[z]=new B;let c=new B,h=new B,f=new B,u=new St,d=new St,g=new St,y=new B,m=new B;function p(z,T,b){c.fromBufferAttribute(n,z),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,z),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(U),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(U),a[z].add(y),a[T].add(y),a[b].add(y),l[z].add(m),l[T].add(m),l[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let z=0,T=w.length;z<T;++z){let b=w[z],U=b.start,$=b.count;for(let W=U,v=U+$;W<v;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let x=new B,_=new B,L=new B,E=new B;function R(z){L.fromBufferAttribute(s,z),E.copy(L);let T=a[z];x.copy(T),x.sub(L.multiplyScalar(L.dot(T))).normalize(),_.crossVectors(E,T);let U=_.dot(l[z])<0?-1:1;o.setXYZW(z,x.x,x.y,x.z,U)}for(let z=0,T=w.length;z<T;++z){let b=w[z],U=b.start,$=b.count;for(let W=U,v=U+$;W<v;W+=3)R(t.getX(W+0)),R(t.getX(W+1)),R(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new We(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new pe,Ji=new oi,mo=new Wi,tu=new B,go=new B,_o=new B,yo=new B,rl=new B,xo=new B,eu=new B,vo=new B,Pt=class extends je{constructor(t=new Ae,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(rl.fromBufferAttribute(f,t),o?xo.addScaledVector(rl,h):xo.addScaledVector(rl.sub(e),h))}e.add(xo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(mo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(mo,tu)===null||Ji.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(Qh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=w,L=x;_<L;_+=3){let E=a.getX(_),R=a.getX(_+1),z=a.getX(_+2);s=Mo(this,p,t,n,c,h,f,E,R,z),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let w=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Mo(this,o,t,n,c,h,f,w,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=w,L=x;_<L;_+=3){let E=_,R=_+1,z=_+2;s=Mo(this,p,t,n,c,h,f,E,R,z),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let w=m,x=m+1,_=m+2;s=Mo(this,o,t,n,c,h,f,w,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dp(i,t,e,n,s,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Gi,a),l===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:i}}function Mo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,go),i.getVertexPosition(l,_o),i.getVertexPosition(c,yo);let h=Dp(i,t,e,n,go,_o,yo,eu);if(h){let f=new B;Vi.getBarycoord(eu,go,_o,yo,f),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,l,c,f,new St)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,l,c,f,new St)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};Vi.getNormal(go,_o,yo,u.normal),h.face=u,h.barycoord=f}return h}var Ei=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function g(y,m,p,w,x,_,L,E,R,z,T){let b=_/R,U=L/z,$=_/2,W=L/2,v=E/2,D=R+1,N=z+1,H=0,F=0,it=new B;for(let gt=0;gt<N;gt++){let ct=gt*U-W;for(let _t=0;_t<D;_t++){let Ct=_t*b-$;it[y]=Ct*w,it[m]=ct*x,it[p]=v,c.push(it.x,it.y,it.z),it[y]=0,it[m]=0,it[p]=E>0?1:-1,h.push(it.x,it.y,it.z),f.push(_t/R),f.push(1-gt/z),H+=1}}for(let gt=0;gt<z;gt++)for(let ct=0;ct<R;ct++){let _t=u+ct+D*gt,Ct=u+ct+D*(gt+1),ht=u+(ct+1)+D*(gt+1),bt=u+(ct+1)+D*gt;l.push(_t,Ct,bt),l.push(Ct,ht,bt),F+=6}a.addGroup(d,F,T),d+=F,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function Up(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ff(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Np={clone:js,merge:xn},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new B,nu=new St,iu=new St,en=class extends qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Ds=1,hc=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new en(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let o=new en(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let a=new en(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let l=new en(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new en(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends Mn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uc=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Hi});r.uniforms.tEquirect.value=e;let o=new Pt(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=si),new hc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ol=new B,Bp=new B,zp=new he,vn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ol.subVectors(n,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zp.getNormalMatrix(t),s=this.coplanarPoint(ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Wi,bo=new B,Or=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],w=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,m-d,_-p).normalize(),n[1].setComponents(l+r,u+c,m+d,_+p).normalize(),n[2].setComponents(l+o,u+h,m+g,_+w).normalize(),n[3].setComponents(l-o,u-h,m-g,_-w).normalize(),n[4].setComponents(l-a,u-f,m-y,_-x).normalize(),e===vi)n[5].setComponents(l+a,u+f,m+y,_+x).normalize();else if(e===Ho)n[5].setComponents(a,f,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function df(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var nn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let w=p*u-o;for(let x=0;x<c;x++){let _=x*f-r;g.push(_,-w,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let x=w+c*p,_=w+c*(p+1),L=w+1+c*(p+1),E=w+1+c*p;d.push(x,_,E),d.push(_,L,E)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(y,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,zm=`struct PhysicalMaterial {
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
}`,km=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,dg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Gp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:Yp,aomap_pars_fragment:Zp,batching_pars_vertex:$p,batching_vertex:Jp,begin_vertex:Kp,beginnormal_vertex:jp,bsdfs:Qp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:lm,color_vertex:cm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:_m,colorspace_pars_fragment:ym,envmap_fragment:xm,envmap_common_pars_fragment:vm,envmap_pars_fragment:Mm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:wm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Lm,lights_toon_fragment:Um,lights_toon_pars_fragment:Nm,lights_phong_fragment:Om,lights_phong_pars_fragment:Fm,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:km,lights_fragment_maps:Vm,lights_fragment_end:Hm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:Zm,map_particle_fragment:$m,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:o0,normal_pars_vertex:a0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:d0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:_0,dithering_fragment:y0,dithering_pars_fragment:x0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:S0,shadowmap_vertex:w0,shadowmask_pars_fragment:E0,skinbase_vertex:T0,skinning_pars_vertex:A0,skinning_vertex:C0,skinnormal_vertex:R0,specularmap_fragment:P0,specularmap_pars_fragment:I0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:U0,transmission_pars_fragment:N0,uv_pars_fragment:O0,uv_pars_vertex:F0,uv_vertex:B0,worldpos_vertex:z0,background_vert:k0,background_frag:V0,backgroundCube_vert:H0,backgroundCube_frag:G0,cube_vert:W0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distanceRGBA_vert:Z0,distanceRGBA_frag:$0,equirect_vert:J0,equirect_frag:K0,linedashed_vert:j0,linedashed_frag:Q0,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:_g,sprite_vert:yg,sprite_frag:xg},Gt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ii={basic:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:xn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:xn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:xn([Gt.points,Gt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:xn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:xn([Gt.common,Gt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:xn([Gt.sprite,Gt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:xn([Gt.common,Gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:xn([Gt.lights,Gt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};ii.physical={uniforms:xn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var So={r:0,b:0,g:0},ji=new Hn,vg=new pe;function Mg(i,t,e,n,s,r,o){let a=new se(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function y(w){let x=!1,_=g(w);_===null?p(a,l):_&&_.isColor&&(p(_,1),x=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===pa)?(h===void 0&&(h=new Pt(new Ei(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:js(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(x.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(ji)),h.material.toneMapped=ve.getTransfer(_.colorSpace)!==Pe,(f!==_||u!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Pt(new nn(2,2),new li({name:"BackgroundMaterial",uniforms:js(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ve.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(So,ff(i)),n.buffers.color.setClear(So.r,So.g,So.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:y,addToRenderList:m}}function bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,U,$,W,v){let D=!1,N=f(W,$,U);r!==N&&(r=N,c(r.object)),D=d(b,W,$,v),D&&g(b,W,$,v),v!==null&&t.update(v,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(b,U,$,W),v!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(v).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,U,$){let W=$.wireframe===!0,v=n[b.id];v===void 0&&(v={},n[b.id]=v);let D=v[U.id];D===void 0&&(D={},v[U.id]=D);let N=D[W];return N===void 0&&(N=u(l()),D[W]=N),N}function u(b){let U=[],$=[],W=[];for(let v=0;v<e;v++)U[v]=0,$[v]=0,W[v]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:$,attributeDivisors:W,object:b,attributes:{},index:null}}function d(b,U,$,W){let v=r.attributes,D=U.attributes,N=0,H=$.getAttributes();for(let F in H)if(H[F].location>=0){let gt=v[F],ct=D[F];if(ct===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),gt===void 0||gt.attribute!==ct||ct&&gt.data!==ct.data)return!0;N++}return r.attributesNum!==N||r.index!==W}function g(b,U,$,W){let v={},D=U.attributes,N=0,H=$.getAttributes();for(let F in H)if(H[F].location>=0){let gt=D[F];gt===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor));let ct={};ct.attribute=gt,gt&&gt.data&&(ct.data=gt.data),v[F]=ct,N++}r.attributes=v,r.attributesNum=N,r.index=W}function y(){let b=r.newAttributes;for(let U=0,$=b.length;U<$;U++)b[U]=0}function m(b){p(b,0)}function p(b,U){let $=r.newAttributes,W=r.enabledAttributes,v=r.attributeDivisors;$[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),v[b]!==U&&(i.vertexAttribDivisor(b,U),v[b]=U)}function w(){let b=r.newAttributes,U=r.enabledAttributes;for(let $=0,W=U.length;$<W;$++)U[$]!==b[$]&&(i.disableVertexAttribArray($),U[$]=0)}function x(b,U,$,W,v,D,N){N===!0?i.vertexAttribIPointer(b,U,$,v,D):i.vertexAttribPointer(b,U,$,W,v,D)}function _(b,U,$,W){y();let v=W.attributes,D=$.getAttributes(),N=U.defaultAttributeValues;for(let H in D){let F=D[H];if(F.location>=0){let it=v[H];if(it===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),it!==void 0){let gt=it.normalized,ct=it.itemSize,_t=t.get(it);if(_t===void 0)continue;let Ct=_t.buffer,ht=_t.type,bt=_t.bytesPerElement,P=ht===i.INT||ht===i.UNSIGNED_INT||it.gpuType===qc;if(it.isInterleavedBufferAttribute){let k=it.data,q=k.stride,K=it.offset;if(k.isInstancedInterleavedBuffer){for(let J=0;J<F.locationSize;J++)p(F.location+J,k.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let J=0;J<F.locationSize;J++)m(F.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let J=0;J<F.locationSize;J++)x(F.location+J,ct/F.locationSize,ht,gt,q*bt,(K+ct/F.locationSize*J)*bt,P)}else{if(it.isInstancedBufferAttribute){for(let k=0;k<F.locationSize;k++)p(F.location+k,it.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let k=0;k<F.locationSize;k++)m(F.location+k);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let k=0;k<F.locationSize;k++)x(F.location+k,ct/F.locationSize,ht,gt,ct*bt,ct/F.locationSize*k*bt,P)}}else if(N!==void 0){let gt=N[H];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(F.location,gt);break;case 3:i.vertexAttrib3fv(F.location,gt);break;case 4:i.vertexAttrib4fv(F.location,gt);break;default:i.vertexAttrib1fv(F.location,gt)}}}}w()}function L(){z();for(let b in n){let U=n[b];for(let $ in U){let W=U[$];for(let v in W)h(W[v].object),delete W[v];delete U[$]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let U=n[b.id];for(let $ in U){let W=U[$];for(let v in W)h(W[v].object),delete W[v];delete U[$]}delete n[b.id]}function R(b){for(let U in n){let $=n[U];if($[b.id]===void 0)continue;let W=$[b.id];for(let v in W)h(W[v].object),delete W[v];delete $[b.id]}}function z(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function Sg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y]*u[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let z=R===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==bi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ri&&!z)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:L,maxSamples:E}}function Eg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vn,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,x=w*4,_=p.clippingState||null;l.value=_,_=h(g,u,x,d);for(let L=0;L!==x;++L)_[L]=e[L];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==y;++x,_+=4)o.copy(f[x]).applyMatrix4(w,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Tg(i){let t=new WeakMap;function e(o,a){return a===Pl?o.mapping=qs:a===Il&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pl||a===Il)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new uc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zo=class extends qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zs=4,su=[.125,.215,.35,.446,.526,.582],ns=20,al=new Zo,ru=new se,ll=null,cl=0,hl=0,ul=!1,ts=(1+Math.sqrt(5))/2,Us=1/ts,ou=[new B(-ts,Us,0),new B(ts,Us,0),new B(-Us,0,ts),new B(Us,0,ts),new B(0,ts,-Us),new B(0,ts,Us),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Qs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,cl,hl),this._renderer.xr.enabled=ul,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:$r,format:Vn,colorSpace:ar,depthBuffer:!1},s=au(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ag(r)),this._blurMaterial=Cg(r,t,e)}return s}_compileMaterial(t){let e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,al)}_sceneToCubeUV(t,e,n,s){let a=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(ru),h.toneMapping=jn,h.autoClear=!1;let d=new ke({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new Pt(new Ei,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(ru),y=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;wo(s,w*x,p>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;wo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,al)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ou[(s-r-1)%ou.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Pt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ns-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):ns;m>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let p=[],w=0;for(let R=0;R<ns;++R){let z=R/y,T=Math.exp(-z*z/2);p.push(T),R===0?w+=T:R<m&&(w+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let _=this._sizeLods[s],L=3*_*(s>x-zs?s-x+zs:0),E=4*(this._cubeSize-_);wo(e,L,E,3*_,2*_),l.setRenderTarget(e),l.render(f,al)}};function Ag(i){let t=[],e=[],n=[],s=i,r=i-zs+1+su.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-zs?l=su[o-i+zs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,y=3,m=2,p=1,w=new Float32Array(y*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,z=E>2?0:-1,T=[R,z,0,R+2/3,z,0,R+2/3,z+1,0,R,z,0,R+2/3,z+1,0,R,z+1,0];w.set(T,y*g*E),x.set(u,m*g*E);let b=[E,E,E,E,E,E];_.set(b,p*g*E)}let L=new Ae;L.setAttribute("position",new We(w,y)),L.setAttribute("uv",new We(x,m)),L.setAttribute("faceIndex",new We(_,p)),t.push(L),s>zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function au(i,t,e){let n=new wi(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cg(i,t,e){let n=new Float32Array(ns),s=new B(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function lu(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function cu(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function Rg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pl||l===Il,h=l===qs||l===Ys;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Qs(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Qs(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,g=f.attributes.position,y=0;if(d!==null){let w=d.array;y=d.version;for(let x=0,_=w.length;x<_;x+=3){let L=w[x+0],E=w[x+1],R=w[x+2];u.push(L,E,E,R,R,L)}}else if(g!==void 0){let w=g.array;y=g.version;for(let x=0,_=w.length/3-1;x<_;x+=3){let L=x+0,E=x+1,R=x+2;u.push(L,E,E,R,R,L)}}else return;let m=new(hf(u)?Xo:Ks)(u,1);m.version=y;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Lg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,y,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*y[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Dg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ug(i,t,e){let n=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let T=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,L=1;_>t.maxTextureSize&&(L=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*L*4*f),R=new Wo(E,_,L,f);R.type=ri,R.needsUpdate=!0;let z=x*4;for(let b=0;b<f;b++){let U=m[b],$=p[b],W=w[b],v=_*L*4*b;for(let D=0;D<U.count;D++){let N=D*z;d===!0&&(s.fromBufferAttribute(U,D),E[v+N+0]=s.x,E[v+N+1]=s.y,E[v+N+2]=s.z,E[v+N+3]=0),g===!0&&(s.fromBufferAttribute($,D),E[v+N+4]=s.x,E[v+N+5]=s.y,E[v+N+6]=s.z,E[v+N+7]=0),y===!0&&(s.fromBufferAttribute(W,D),E[v+N+8]=s.x,E[v+N+9]=s.y,E[v+N+10]=s.z,E[v+N+11]=W.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new St(_,L)},n.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ng(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var $o=class extends Mn{constructor(t,e,n,s,r,o,a,l,c,h=Hs){if(h!==Hs&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=as),n===void 0&&h===$s&&(n=Zs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Un,this.minFilter=l!==void 0?l:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pf=new Mn,hu=new $o(1,1),mf=new Wo,gf=new cc,_f=new Yo,uu=[],fu=[],du=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=fu[t];e===void 0&&(e=new Int32Array(t),fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),rn(e,n)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),rn(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;du.set(n),i.uniformMatrix4fv(this.addr,!1,du),rn(e,n)}}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hu.compareFunction=lf,r=hu):r=pf,e.setTexture2D(t||r,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_f,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function e_(i){switch(i){case 5126:return Og;case 35664:return Fg;case 35665:return Bg;case 35666:return zg;case 35674:return kg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return $g;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t_}}function n_(i,t){i.uniform1fv(this.addr,t)}function i_(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function s_(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function r_(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function o_(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a_(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function l_(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function c_(i,t){i.uniform1iv(this.addr,t)}function h_(i,t){i.uniform2iv(this.addr,t)}function u_(i,t){i.uniform3iv(this.addr,t)}function f_(i,t){i.uniform4iv(this.addr,t)}function d_(i,t){i.uniform1uiv(this.addr,t)}function p_(i,t){i.uniform2uiv(this.addr,t)}function m_(i,t){i.uniform3uiv(this.addr,t)}function g_(i,t){i.uniform4uiv(this.addr,t)}function __(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pf,r[o])}function y_(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gf,r[o])}function x_(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_f,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mf,r[o])}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}var fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}},dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M_(e.type)}},pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function gu(i,t){i.seq.push(t),i.map[t.id]=t}function b_(i,t,e){let n=i.name,s=n.length;for(fl.lastIndex=0;;){let r=fl.exec(n),o=fl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gu(e,c===void 0?new fc(a,i,t):new dc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new pc(a),gu(e,f)),e=f}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);b_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _u(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S_=37297,w_=0;function E_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yu=new he;function T_(i){ve._getMatrix(yu,ve.workingColorSpace,i);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+E_(i.getShaderSource(t),o)}else return s}function A_(i,t){let e=T_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C_(i,t){let e;switch(t){case Bd:e="Linear";break;case zd:e="Reinhard";break;case kd:e="Cineon";break;case Vd:e="ACESFilmic";break;case Gd:e="AgX";break;case Xc:e="Neutral";break;case Hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eo=new B;function R_(){ve.getLuminanceCoefficients(Eo);let i=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function I_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Tr(i){return i!==""}function vu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(i){return i.replace(D_,N_)}var U_=new Map;function N_(i,t){let e=de[t];if(e===void 0){let n=U_.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mc(e)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(i){return i.replace(O_,F_)}function F_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Su(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===da?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function z_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function k_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function V_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zu:t="ENVMAP_BLENDING_MULTIPLY";break;case Od:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function H_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function G_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B_(e),c=z_(e),h=k_(e),f=V_(e),u=H_(e),d=P_(e),g=I_(r),y=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(m=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?de.tonemapping_pars_fragment:"",e.toneMapping!==jn?C_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,A_("linearToOutputTexel",e.outputColorSpace),R_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=mc(o),o=vu(o,e),o=Mu(o,e),a=mc(a),a=vu(a,e),a=Mu(a,e),o=bu(o),a=bu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=w+m+o,_=w+p+a,L=_u(s,s.VERTEX_SHADER,x),E=_u(s,s.FRAGMENT_SHADER,_);s.attachShader(y,L),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(U){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(y).trim(),W=s.getShaderInfoLog(L).trim(),v=s.getShaderInfoLog(E).trim(),D=!0,N=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,L,E);else{let H=xu(s,L,"vertex"),F=xu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+$+`
`+H+`
`+F)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(W===""||v==="")&&(N=!1);N&&(U.diagnostics={runnable:D,programLog:$,vertexShader:{log:W,prefix:m},fragmentShader:{log:v,prefix:p}})}s.deleteShader(L),s.deleteShader(E),z=new Ws(s,y),T=L_(s,y)}let z;this.getUniforms=function(){return z===void 0&&R(this),z};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,S_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=E,this}var W_=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _c(t),e.set(t,n)),n}},_c=class{constructor(t){this.id=W_++,this.code=t,this.usedTimes=0}};function X_(i,t,e,n,s,r,o){let a=new Nr,l=new gc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,U,$,W){let v=$.fog,D=W.geometry,N=T.isMeshStandardMaterial?$.environment:null,H=(T.isMeshStandardMaterial?e:t).get(T.envMap||N),F=H&&H.mapping===pa?H.image.height:null,it=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let gt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=gt!==void 0?gt.length:0,_t=0;D.morphAttributes.position!==void 0&&(_t=1),D.morphAttributes.normal!==void 0&&(_t=2),D.morphAttributes.color!==void 0&&(_t=3);let Ct,ht,bt,P;if(it){let xe=ii[it];Ct=xe.vertexShader,ht=xe.fragmentShader}else Ct=T.vertexShader,ht=T.fragmentShader,l.update(T),bt=l.getVertexShaderID(T),P=l.getFragmentShaderID(T);let k=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),K=W.isInstancedMesh===!0,J=W.isBatchedMesh===!0,et=!!T.map,V=!!T.matcap,Y=!!H,C=!!T.aoMap,G=!!T.lightMap,X=!!T.bumpMap,ut=!!T.normalMap,Q=!!T.displacementMap,Rt=!!T.emissiveMap,Mt=!!T.metalnessMap,A=!!T.roughnessMap,M=T.anisotropy>0,tt=T.clearcoat>0,ft=T.dispersion>0,pt=T.iridescence>0,lt=T.sheen>0,It=T.transmission>0,Et=M&&!!T.anisotropyMap,Ut=tt&&!!T.clearcoatMap,Ft=tt&&!!T.clearcoatNormalMap,wt=tt&&!!T.clearcoatRoughnessMap,Vt=pt&&!!T.iridescenceMap,Xt=pt&&!!T.iridescenceThicknessMap,$t=lt&&!!T.sheenColorMap,zt=lt&&!!T.sheenRoughnessMap,jt=!!T.specularMap,ie=!!T.specularColorMap,ge=!!T.specularIntensityMap,j=It&&!!T.transmissionMap,Ot=It&&!!T.thicknessMap,mt=!!T.gradientMap,xt=!!T.alphaMap,Bt=T.alphaTest>0,Ht=!!T.alphaHash,te=!!T.extensions,De=jn;T.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(De=i.toneMapping);let qe={shaderID:it,shaderType:T.type,shaderName:T.name,vertexShader:Ct,fragmentShader:ht,defines:T.defines,customVertexShaderID:bt,customFragmentShaderID:P,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:J,batchingColor:J&&W._colorsTexture!==null,instancing:K,instancingColor:K&&W.instanceColor!==null,instancingMorph:K&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ar,alphaToCoverage:!!T.alphaToCoverage,map:et,matcap:V,envMap:Y,envMapMode:Y&&H.mapping,envMapCubeUVHeight:F,aoMap:C,lightMap:G,bumpMap:X,normalMap:ut,displacementMap:u&&Q,emissiveMap:Rt,normalMapObjectSpace:ut&&T.normalMapType===Zd,normalMapTangentSpace:ut&&T.normalMapType===af,metalnessMap:Mt,roughnessMap:A,anisotropy:M,anisotropyMap:Et,clearcoat:tt,clearcoatMap:Ut,clearcoatNormalMap:Ft,clearcoatRoughnessMap:wt,dispersion:ft,iridescence:pt,iridescenceMap:Vt,iridescenceThicknessMap:Xt,sheen:lt,sheenColorMap:$t,sheenRoughnessMap:zt,specularMap:jt,specularColorMap:ie,specularIntensityMap:ge,transmission:It,transmissionMap:j,thicknessMap:Ot,gradientMap:mt,opaque:T.transparent===!1&&T.blending===Vs&&T.alphaToCoverage===!1,alphaMap:xt,alphaTest:Bt,alphaHash:Ht,combine:T.combine,mapUv:et&&y(T.map.channel),aoMapUv:C&&y(T.aoMap.channel),lightMapUv:G&&y(T.lightMap.channel),bumpMapUv:X&&y(T.bumpMap.channel),normalMapUv:ut&&y(T.normalMap.channel),displacementMapUv:Q&&y(T.displacementMap.channel),emissiveMapUv:Rt&&y(T.emissiveMap.channel),metalnessMapUv:Mt&&y(T.metalnessMap.channel),roughnessMapUv:A&&y(T.roughnessMap.channel),anisotropyMapUv:Et&&y(T.anisotropyMap.channel),clearcoatMapUv:Ut&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:zt&&y(T.sheenRoughnessMap.channel),specularMapUv:jt&&y(T.specularMap.channel),specularColorMapUv:ie&&y(T.specularColorMap.channel),specularIntensityMapUv:ge&&y(T.specularIntensityMap.channel),transmissionMapUv:j&&y(T.transmissionMap.channel),thicknessMapUv:Ot&&y(T.thicknessMap.channel),alphaMapUv:xt&&y(T.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ut||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!D.attributes.uv&&(et||xt),fog:!!v,useFog:T.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:q,skinning:W.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:_t,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:et&&T.map.isVideoTexture===!0&&ve.getTransfer(T.map.colorSpace)===Pe,decodeVideoTextureEmissive:Rt&&T.emissiveMap.isVideoTexture===!0&&ve.getTransfer(T.emissiveMap.colorSpace)===Pe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Te,flipSided:T.side===Ye,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:te&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&T.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function p(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let U in T.defines)b.push(U),b.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(w(b,T),x(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function w(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function x(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){let b=g[T.type],U;if(b){let $=ii[b];U=Np.clone($.uniforms)}else U=T.uniforms;return U}function L(T,b){let U;for(let $=0,W=h.length;$<W;$++){let v=h[$];if(v.cacheKey===b){U=v,++U.usedTimes;break}}return U===void 0&&(U=new G_(i,b,T,r),h.push(U)),U}function E(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function R(T){l.remove(T)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:z}}function q_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Eu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,y,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=y,p.group=m),t++,p}function a(f,u,d,g,y,m){let p=o(f,u,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,y,m){let p=o(f,u,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Y_),n.length>1&&n.sort(u||wu),s.length>1&&s.sort(u||wu)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Z_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Eu,i.set(n,[o])):s>=r.length?(o=new Eu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new se};break;case"SpotLight":e={position:new B,direction:new B,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function J_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var K_=0;function j_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q_(i){let t=new $_,e=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new pe,o=new pe;function a(c){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,w=0,x=0,_=0,L=0,E=0,R=0;c.sort(j_);for(let T=0,b=c.length;T<b;T++){let U=c[T],$=U.color,W=U.intensity,v=U.distance,D=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=$.r*W,f+=$.g*W,u+=$.b*W;else if(U.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(U.sh.coefficients[N],W);R++}else if(U.isDirectionalLight){let N=t.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,F=e.get(U);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=U.shadow.matrix,w++}n.directional[d]=N,d++}else if(U.isSpotLight){let N=t.get(U);N.position.setFromMatrixPosition(U.matrixWorld),N.color.copy($).multiplyScalar(W),N.distance=v,N.coneCos=Math.cos(U.angle),N.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),N.decay=U.decay,n.spot[y]=N;let H=U.shadow;if(U.map&&(n.spotLightMap[L]=U.map,L++,H.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[y]=H.matrix,U.castShadow){let F=e.get(U);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=D,_++}y++}else if(U.isRectAreaLight){let N=t.get(U);N.color.copy($).multiplyScalar(W),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=N,m++}else if(U.isPointLight){let N=t.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),N.distance=U.distance,N.decay=U.decay,U.castShadow){let H=U.shadow,F=e.get(U);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=U.shadow.matrix,x++}n.point[g]=N,g++}else if(U.isHemisphereLight){let N=t.get(U);N.skyColor.copy(U.color).multiplyScalar(W),N.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let z=n.hash;(z.directionalLength!==d||z.pointLength!==g||z.spotLength!==y||z.rectAreaLength!==m||z.hemiLength!==p||z.numDirectionalShadows!==w||z.numPointShadows!==x||z.numSpotShadows!==_||z.numSpotMaps!==L||z.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,z.directionalLength=d,z.pointLength=g,z.spotLength=y,z.rectAreaLength=m,z.hemiLength=p,z.numDirectionalShadows=w,z.numPointShadows=x,z.numSpotShadows=_,z.numSpotMaps=L,z.numLightProbes=R,n.version=K_++)}function l(c,h){let f=0,u=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let x=c[p];if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Tu(i){let t=new Q_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function t1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Tu(i),t.set(s,[a])):r>=o.length?(a=new Tu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yc=class extends ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xc=class extends ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`;function i1(i,t,e){let n=new Or,s=new St,r=new St,o=new be,a=new yc({depthPacking:Yd}),l=new xc,c={},h=e.maxTextureSize,f={[Gi]:Ye,[Ye]:Gi,[Te]:Te},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:e1,fragmentShader:n1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let p=this.type;this.render=function(E,R,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Hi),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let W=p!==xi&&this.type===xi,v=p===xi&&this.type!==xi;for(let D=0,N=E.length;D<N;D++){let H=E[D],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let it=F.getFrameExtents();if(s.multiply(it),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,F.mapSize.y=r.y)),F.map===null||W===!0||v===!0){let ct=this.type!==xi?{minFilter:Un,magFilter:Un}:{};F.map!==null&&F.map.dispose(),F.map=new wi(s.x,s.y,ct),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let gt=F.getViewportCount();for(let ct=0;ct<gt;ct++){let _t=F.getViewport(ct);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),$.viewport(o),F.updateMatrices(H,ct),n=F.getFrustum(),_(R,z,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===xi&&w(F,z),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,b,U)};function w(E,R){let z=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new wi(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,z,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,z,d,y,null)}function x(E,R,z,T){let b=null,U=z.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)b=U;else if(b=z.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let $=b.uuid,W=R.uuid,v=c[$];v===void 0&&(v={},c[$]=v);let D=v[W];D===void 0&&(D=b.clone(),v[W]=D,R.addEventListener("dispose",L)),b=D}if(b.visible=R.visible,b.wireframe=R.wireframe,T===xi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let $=i.properties.get(b);$.light=z}return b}function _(E,R,z,T,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===xi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld);let W=t.update(E),v=E.material;if(Array.isArray(v)){let D=W.groups;for(let N=0,H=D.length;N<H;N++){let F=D[N],it=v[F.materialIndex];if(it&&it.visible){let gt=x(E,it,T,b);E.onBeforeShadow(i,E,R,z,W,gt,F),i.renderBufferDirect(z,null,W,gt,E,F),E.onAfterShadow(i,E,R,z,W,gt,F)}}}else if(v.visible){let D=x(E,v,T,b);E.onBeforeShadow(i,E,R,z,W,D,null),i.renderBufferDirect(z,null,W,D,E,null),E.onAfterShadow(i,E,R,z,W,D,null)}}let $=E.children;for(let W=0,v=$.length;W<v;W++)_($[W],R,z,T,b)}function L(E){E.target.removeEventListener("dispose",L);for(let z in c){let T=c[z],b=E.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var s1={[Sl]:wl,[El]:Cl,[Tl]:Rl,[Xs]:Al,[wl]:Sl,[Cl]:El,[Rl]:Tl,[Al]:Xs};function r1(i,t){function e(){let j=!1,Ot=new be,mt=null,xt=new be(0,0,0,0);return{setMask:function(Bt){mt!==Bt&&!j&&(i.colorMask(Bt,Bt,Bt,Bt),mt=Bt)},setLocked:function(Bt){j=Bt},setClear:function(Bt,Ht,te,De,qe){qe===!0&&(Bt*=De,Ht*=De,te*=De),Ot.set(Bt,Ht,te,De),xt.equals(Ot)===!1&&(i.clearColor(Bt,Ht,te,De),xt.copy(Ot))},reset:function(){j=!1,mt=null,xt.set(-1,0,0,0)}}}function n(){let j=!1,Ot=!1,mt=null,xt=null,Bt=null;return{setReversed:function(Ht){if(Ot!==Ht){let te=t.get("EXT_clip_control");Ot?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let De=Bt;Bt=null,this.setClear(De)}Ot=Ht},getReversed:function(){return Ot},setTest:function(Ht){Ht?k(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Ht){mt!==Ht&&!j&&(i.depthMask(Ht),mt=Ht)},setFunc:function(Ht){if(Ot&&(Ht=s1[Ht]),xt!==Ht){switch(Ht){case Sl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ht}},setLocked:function(Ht){j=Ht},setClear:function(Ht){Bt!==Ht&&(Ot&&(Ht=1-Ht),i.clearDepth(Ht),Bt=Ht)},reset:function(){j=!1,mt=null,xt=null,Bt=null,Ot=!1}}}function s(){let j=!1,Ot=null,mt=null,xt=null,Bt=null,Ht=null,te=null,De=null,qe=null;return{setTest:function(xe){j||(xe?k(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(xe){Ot!==xe&&!j&&(i.stencilMask(xe),Ot=xe)},setFunc:function(xe,cn,un){(mt!==xe||xt!==cn||Bt!==un)&&(i.stencilFunc(xe,cn,un),mt=xe,xt=cn,Bt=un)},setOp:function(xe,cn,un){(Ht!==xe||te!==cn||De!==un)&&(i.stencilOp(xe,cn,un),Ht=xe,te=cn,De=un)},setLocked:function(xe){j=xe},setClear:function(xe){qe!==xe&&(i.clearStencil(xe),qe=xe)},reset:function(){j=!1,Ot=null,mt=null,xt=null,Bt=null,Ht=null,te=null,De=null,qe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,y=!1,m=null,p=null,w=null,x=null,_=null,L=null,E=null,R=new se(0,0,0),z=0,T=!1,b=null,U=null,$=null,W=null,v=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=H>=2);let it=null,gt={},ct=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),Ct=new be().fromArray(ct),ht=new be().fromArray(_t);function bt(j,Ot,mt,xt){let Bt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(j,Ht),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<mt;te++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Ot+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ht}let P={};P[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),P[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),P[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(Xs),X(!1),ut(Ch),k(i.CULL_FACE),C(Hi);function k(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function q(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function K(j,Ot){return f[j]!==Ot?(i.bindFramebuffer(j,Ot),f[j]=Ot,j===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ot),j===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function J(j,Ot){let mt=d,xt=!1;if(j){mt=u.get(Ot),mt===void 0&&(mt=[],u.set(Ot,mt));let Bt=j.textures;if(mt.length!==Bt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,te=Bt.length;Ht<te;Ht++)mt[Ht]=i.COLOR_ATTACHMENT0+Ht;mt.length=Bt.length,xt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(mt)}function et(j){return g!==j?(i.useProgram(j),g=j,!0):!1}let V={[es]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};V[Md]=i.MIN,V[bd]=i.MAX;let Y={[Sd]:i.ZERO,[wd]:i.ONE,[Ed]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[bl]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Ud]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(j,Ot,mt,xt,Bt,Ht,te,De,qe,xe){if(j===Hi){y===!0&&(q(i.BLEND),y=!1);return}if(y===!1&&(k(i.BLEND),y=!0),j!==yd){if(j!==m||xe!==T){if((p!==es||_!==es)&&(i.blendEquation(i.FUNC_ADD),p=es,_=es),xe)switch(j){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}w=null,x=null,L=null,E=null,R.set(0,0,0),z=0,m=j,T=xe}return}Bt=Bt||Ot,Ht=Ht||mt,te=te||xt,(Ot!==p||Bt!==_)&&(i.blendEquationSeparate(V[Ot],V[Bt]),p=Ot,_=Bt),(mt!==w||xt!==x||Ht!==L||te!==E)&&(i.blendFuncSeparate(Y[mt],Y[xt],Y[Ht],Y[te]),w=mt,x=xt,L=Ht,E=te),(De.equals(R)===!1||qe!==z)&&(i.blendColor(De.r,De.g,De.b,qe),R.copy(De),z=qe),m=j,T=!1}function G(j,Ot){j.side===Te?q(i.CULL_FACE):k(i.CULL_FACE);let mt=j.side===Ye;Ot&&(mt=!mt),X(mt),j.blending===Vs&&j.transparent===!1?C(Hi):C(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let xt=j.stencilWrite;a.setTest(xt),xt&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Rt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(j){b!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),b=j)}function ut(j){j!==md?(k(i.CULL_FACE),j!==U&&(j===Ch?i.cullFace(i.BACK):j===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),U=j}function Q(j){j!==$&&(N&&i.lineWidth(j),$=j)}function Rt(j,Ot,mt){j?(k(i.POLYGON_OFFSET_FILL),(W!==Ot||v!==mt)&&(i.polygonOffset(Ot,mt),W=Ot,v=mt)):q(i.POLYGON_OFFSET_FILL)}function Mt(j){j?k(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function A(j){j===void 0&&(j=i.TEXTURE0+D-1),it!==j&&(i.activeTexture(j),it=j)}function M(j,Ot,mt){mt===void 0&&(it===null?mt=i.TEXTURE0+D-1:mt=it);let xt=gt[mt];xt===void 0&&(xt={type:void 0,texture:void 0},gt[mt]=xt),(xt.type!==j||xt.texture!==Ot)&&(it!==mt&&(i.activeTexture(mt),it=mt),i.bindTexture(j,Ot||P[j]),xt.type=j,xt.texture=Ot)}function tt(){let j=gt[it];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ft(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function wt(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $t(j){Ct.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),Ct.copy(j))}function zt(j){ht.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),ht.copy(j))}function jt(j,Ot){let mt=c.get(Ot);mt===void 0&&(mt=new WeakMap,c.set(Ot,mt));let xt=mt.get(j);xt===void 0&&(xt=i.getUniformBlockIndex(Ot,j.name),mt.set(j,xt))}function ie(j,Ot){let xt=c.get(Ot).get(j);l.get(Ot)!==xt&&(i.uniformBlockBinding(Ot,xt,j.__bindingPointIndex),l.set(Ot,xt))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,gt={},f={},u=new WeakMap,d=[],g=null,y=!1,m=null,p=null,w=null,x=null,_=null,L=null,E=null,R=new se(0,0,0),z=0,T=!1,b=null,U=null,$=null,W=null,v=null,Ct.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:q,bindFramebuffer:K,drawBuffers:J,useProgram:et,setBlending:C,setMaterial:G,setFlipSided:X,setCullFace:ut,setLineWidth:Q,setPolygonOffset:Rt,setScissorTest:Mt,activeTexture:A,bindTexture:M,unbindTexture:tt,compressedTexImage2D:ft,compressedTexImage3D:pt,texImage2D:Vt,texImage3D:Xt,updateUBOMapping:jt,uniformBlockBinding:ie,texStorage2D:Ft,texStorage3D:wt,texSubImage2D:lt,texSubImage3D:It,compressedTexSubImage2D:Et,compressedTexSubImage3D:Ut,scissor:$t,viewport:zt,reset:ge}}function Au(i,t,e,n){let s=o1(n);switch(e){case Qu:return i*t;case ef:return i*t;case nf:return i*t*2;case sf:return i*t/s.components*s.byteLength;case $c:return i*t/s.components*s.byteLength;case rf:return i*t*2/s.components*s.byteLength;case Jc:return i*t*2/s.components*s.byteLength;case tf:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Kc:return i*t*4/s.components*s.byteLength;case Oo:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Dl:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case of:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o1(i){switch(i){case bi:case Ju:return{byteLength:1,components:1};case Dr:case Ku:case $r:return{byteLength:2,components:1};case Yc:case Zc:return{byteLength:2,components:4};case as:case qc:case ri:return{byteLength:4,components:1};case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function a1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):Ur("canvas")}function y(A,M,tt){let ft=1,pt=Mt(A);if((pt.width>tt||pt.height>tt)&&(ft=tt/Math.max(pt.width,pt.height)),ft<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(ft*pt.width),It=Math.floor(ft*pt.height);f===void 0&&(f=g(lt,It));let Et=M?g(lt,It):f;return Et.width=lt,Et.height=It,Et.getContext("2d").drawImage(A,0,0,lt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+lt+"x"+It+")."),Et}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,M,tt,ft,pt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt=M;if(M===i.RED&&(tt===i.FLOAT&&(lt=i.R32F),tt===i.HALF_FLOAT&&(lt=i.R16F),tt===i.UNSIGNED_BYTE&&(lt=i.R8)),M===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(lt=i.R8UI),tt===i.UNSIGNED_SHORT&&(lt=i.R16UI),tt===i.UNSIGNED_INT&&(lt=i.R32UI),tt===i.BYTE&&(lt=i.R8I),tt===i.SHORT&&(lt=i.R16I),tt===i.INT&&(lt=i.R32I)),M===i.RG&&(tt===i.FLOAT&&(lt=i.RG32F),tt===i.HALF_FLOAT&&(lt=i.RG16F),tt===i.UNSIGNED_BYTE&&(lt=i.RG8)),M===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(lt=i.RG8UI),tt===i.UNSIGNED_SHORT&&(lt=i.RG16UI),tt===i.UNSIGNED_INT&&(lt=i.RG32UI),tt===i.BYTE&&(lt=i.RG8I),tt===i.SHORT&&(lt=i.RG16I),tt===i.INT&&(lt=i.RG32I)),M===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),tt===i.UNSIGNED_INT&&(lt=i.RGB32UI),tt===i.BYTE&&(lt=i.RGB8I),tt===i.SHORT&&(lt=i.RGB16I),tt===i.INT&&(lt=i.RGB32I)),M===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),tt===i.UNSIGNED_INT&&(lt=i.RGBA32UI),tt===i.BYTE&&(lt=i.RGBA8I),tt===i.SHORT&&(lt=i.RGBA16I),tt===i.INT&&(lt=i.RGBA32I)),M===i.RGB&&tt===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),M===i.RGBA){let It=pt?ma:ve.getTransfer(ft);tt===i.FLOAT&&(lt=i.RGBA32F),tt===i.HALF_FLOAT&&(lt=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(lt=It===Pe?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(A,M){let tt;return A?M===null||M===as||M===Zs?tt=i.DEPTH24_STENCIL8:M===ri?tt=i.DEPTH32F_STENCIL8:M===Dr&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===as||M===Zs?tt=i.DEPTH_COMPONENT24:M===ri?tt=i.DEPTH_COMPONENT32F:M===Dr&&(tt=i.DEPTH_COMPONENT16),tt}function L(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Un&&A.minFilter!==si?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function E(A){let M=A.target;M.removeEventListener("dispose",E),z(M),M.isVideoTexture&&h.delete(M)}function R(A){let M=A.target;M.removeEventListener("dispose",R),b(M)}function z(A){let M=n.get(A);if(M.__webglInit===void 0)return;let tt=A.source,ft=u.get(tt);if(ft){let pt=ft[M.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&T(A),Object.keys(ft).length===0&&u.delete(tt)}n.remove(A)}function T(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let tt=A.source,ft=u.get(tt);delete ft[M.__cacheKey],o.memory.textures--}function b(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(M.__webglFramebuffer[ft]))for(let pt=0;pt<M.__webglFramebuffer[ft].length;pt++)i.deleteFramebuffer(M.__webglFramebuffer[ft][pt]);else i.deleteFramebuffer(M.__webglFramebuffer[ft]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ft])}else{if(Array.isArray(M.__webglFramebuffer))for(let ft=0;ft<M.__webglFramebuffer.length;ft++)i.deleteFramebuffer(M.__webglFramebuffer[ft]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ft=0;ft<M.__webglColorRenderbuffer.length;ft++)M.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ft]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let tt=A.textures;for(let ft=0,pt=tt.length;ft<pt;ft++){let lt=n.get(tt[ft]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(tt[ft])}n.remove(A)}let U=0;function $(){U=0}function W(){let A=U;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function v(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function D(A,M){let tt=n.get(A);if(A.isVideoTexture&&Q(A),A.isRenderTargetTexture===!1&&A.version>0&&tt.__version!==A.version){let ft=A.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(tt,A,M);return}}e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+M)}function N(A,M){let tt=n.get(A);if(A.version>0&&tt.__version!==A.version){ht(tt,A,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+M)}function H(A,M){let tt=n.get(A);if(A.version>0&&tt.__version!==A.version){ht(tt,A,M);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+M)}function F(A,M){let tt=n.get(A);if(A.version>0&&tt.__version!==A.version){bt(tt,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+M)}let it={[os]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},gt={[Un]:i.NEAREST,[Xd]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},ct={[$d]:i.NEVER,[ep]:i.ALWAYS,[Jd]:i.LESS,[lf]:i.LEQUAL,[Kd]:i.EQUAL,[tp]:i.GEQUAL,[jd]:i.GREATER,[Qd]:i.NOTEQUAL};function _t(A,M){if(M.type===ri&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===si||M.magFilter===za||M.magFilter===so||M.magFilter===ss||M.minFilter===si||M.minFilter===za||M.minFilter===so||M.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,it[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,it[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,it[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,gt[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Un||M.minFilter!==so&&M.minFilter!==ss||M.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ct(A,M){let tt=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",E));let ft=M.source,pt=u.get(ft);pt===void 0&&(pt={},u.set(ft,pt));let lt=v(M);if(lt!==A.__cacheKey){pt[lt]===void 0&&(pt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),pt[lt].usedTimes++;let It=pt[A.__cacheKey];It!==void 0&&(pt[A.__cacheKey].usedTimes--,It.usedTimes===0&&T(M)),A.__cacheKey=lt,A.__webglTexture=pt[lt].texture}return tt}function ht(A,M,tt){let ft=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ft=i.TEXTURE_3D);let pt=Ct(A,M),lt=M.source;e.bindTexture(ft,A.__webglTexture,i.TEXTURE0+tt);let It=n.get(lt);if(lt.version!==It.__version||pt===!0){e.activeTexture(i.TEXTURE0+tt);let Et=ve.getPrimaries(ve.workingColorSpace),Ut=M.colorSpace===ki?null:ve.getPrimaries(M.colorSpace),Ft=M.colorSpace===ki||Et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let wt=y(M.image,!1,s.maxTextureSize);wt=Rt(M,wt);let Vt=r.convert(M.format,M.colorSpace),Xt=r.convert(M.type),$t=x(M.internalFormat,Vt,Xt,M.colorSpace,M.isVideoTexture);_t(ft,M);let zt,jt=M.mipmaps,ie=M.isVideoTexture!==!0,ge=It.__version===void 0||pt===!0,j=lt.dataReady,Ot=L(M,wt);if(M.isDepthTexture)$t=_(M.format===$s,M.type),ge&&(ie?e.texStorage2D(i.TEXTURE_2D,1,$t,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,$t,wt.width,wt.height,0,Vt,Xt,null));else if(M.isDataTexture)if(jt.length>0){ie&&ge&&e.texStorage2D(i.TEXTURE_2D,Ot,$t,jt[0].width,jt[0].height);for(let mt=0,xt=jt.length;mt<xt;mt++)zt=jt[mt],ie?j&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,zt.width,zt.height,Vt,Xt,zt.data):e.texImage2D(i.TEXTURE_2D,mt,$t,zt.width,zt.height,0,Vt,Xt,zt.data);M.generateMipmaps=!1}else ie?(ge&&e.texStorage2D(i.TEXTURE_2D,Ot,$t,wt.width,wt.height),j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,Vt,Xt,wt.data)):e.texImage2D(i.TEXTURE_2D,0,$t,wt.width,wt.height,0,Vt,Xt,wt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ie&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,$t,jt[0].width,jt[0].height,wt.depth);for(let mt=0,xt=jt.length;mt<xt;mt++)if(zt=jt[mt],M.format!==Vn)if(Vt!==null)if(ie){if(j)if(M.layerUpdates.size>0){let Bt=Au(zt.width,zt.height,M.format,M.type);for(let Ht of M.layerUpdates){let te=zt.data.subarray(Ht*Bt/zt.data.BYTES_PER_ELEMENT,(Ht+1)*Bt/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ht,zt.width,zt.height,1,Vt,te)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,zt.width,zt.height,wt.depth,Vt,zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,$t,zt.width,zt.height,wt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?j&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,zt.width,zt.height,wt.depth,Vt,Xt,zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,$t,zt.width,zt.height,wt.depth,0,Vt,Xt,zt.data)}else{ie&&ge&&e.texStorage2D(i.TEXTURE_2D,Ot,$t,jt[0].width,jt[0].height);for(let mt=0,xt=jt.length;mt<xt;mt++)zt=jt[mt],M.format!==Vn?Vt!==null?ie?j&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,zt.width,zt.height,Vt,zt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,$t,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?j&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,zt.width,zt.height,Vt,Xt,zt.data):e.texImage2D(i.TEXTURE_2D,mt,$t,zt.width,zt.height,0,Vt,Xt,zt.data)}else if(M.isDataArrayTexture)if(ie){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,$t,wt.width,wt.height,wt.depth),j)if(M.layerUpdates.size>0){let mt=Au(wt.width,wt.height,M.format,M.type);for(let xt of M.layerUpdates){let Bt=wt.data.subarray(xt*mt/wt.data.BYTES_PER_ELEMENT,(xt+1)*mt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,wt.width,wt.height,1,Vt,Xt,Bt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Vt,Xt,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,wt.width,wt.height,wt.depth,0,Vt,Xt,wt.data);else if(M.isData3DTexture)ie?(ge&&e.texStorage3D(i.TEXTURE_3D,Ot,$t,wt.width,wt.height,wt.depth),j&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Vt,Xt,wt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,wt.width,wt.height,wt.depth,0,Vt,Xt,wt.data);else if(M.isFramebufferTexture){if(ge)if(ie)e.texStorage2D(i.TEXTURE_2D,Ot,$t,wt.width,wt.height);else{let mt=wt.width,xt=wt.height;for(let Bt=0;Bt<Ot;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,$t,mt,xt,0,Vt,Xt,null),mt>>=1,xt>>=1}}else if(jt.length>0){if(ie&&ge){let mt=Mt(jt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,$t,mt.width,mt.height)}for(let mt=0,xt=jt.length;mt<xt;mt++)zt=jt[mt],ie?j&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Vt,Xt,zt):e.texImage2D(i.TEXTURE_2D,mt,$t,Vt,Xt,zt);M.generateMipmaps=!1}else if(ie){if(ge){let mt=Mt(wt);e.texStorage2D(i.TEXTURE_2D,Ot,$t,mt.width,mt.height)}j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,Xt,wt)}else e.texImage2D(i.TEXTURE_2D,0,$t,Vt,Xt,wt);m(M)&&p(ft),It.__version=lt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function bt(A,M,tt){if(M.image.length!==6)return;let ft=Ct(A,M),pt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+tt);let lt=n.get(pt);if(pt.version!==lt.__version||ft===!0){e.activeTexture(i.TEXTURE0+tt);let It=ve.getPrimaries(ve.workingColorSpace),Et=M.colorSpace===ki?null:ve.getPrimaries(M.colorSpace),Ut=M.colorSpace===ki||It===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Ft=M.isCompressedTexture||M.image[0].isCompressedTexture,wt=M.image[0]&&M.image[0].isDataTexture,Vt=[];for(let xt=0;xt<6;xt++)!Ft&&!wt?Vt[xt]=y(M.image[xt],!0,s.maxCubemapSize):Vt[xt]=wt?M.image[xt].image:M.image[xt],Vt[xt]=Rt(M,Vt[xt]);let Xt=Vt[0],$t=r.convert(M.format,M.colorSpace),zt=r.convert(M.type),jt=x(M.internalFormat,$t,zt,M.colorSpace),ie=M.isVideoTexture!==!0,ge=lt.__version===void 0||ft===!0,j=pt.dataReady,Ot=L(M,Xt);_t(i.TEXTURE_CUBE_MAP,M);let mt;if(Ft){ie&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,jt,Xt.width,Xt.height);for(let xt=0;xt<6;xt++){mt=Vt[xt].mipmaps;for(let Bt=0;Bt<mt.length;Bt++){let Ht=mt[Bt];M.format!==Vn?$t!==null?ie?j&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,0,0,Ht.width,Ht.height,$t,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,jt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,0,0,Ht.width,Ht.height,$t,zt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,jt,Ht.width,Ht.height,0,$t,zt,Ht.data)}}}else{if(mt=M.mipmaps,ie&&ge){mt.length>0&&Ot++;let xt=Mt(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,jt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(wt){ie?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Vt[xt].width,Vt[xt].height,$t,zt,Vt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,jt,Vt[xt].width,Vt[xt].height,0,$t,zt,Vt[xt].data);for(let Bt=0;Bt<mt.length;Bt++){let te=mt[Bt].image[xt].image;ie?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,0,0,te.width,te.height,$t,zt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,jt,te.width,te.height,0,$t,zt,te.data)}}else{ie?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,$t,zt,Vt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,jt,$t,zt,Vt[xt]);for(let Bt=0;Bt<mt.length;Bt++){let Ht=mt[Bt];ie?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,0,0,$t,zt,Ht.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,jt,$t,zt,Ht.image[xt])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),lt.__version=pt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function P(A,M,tt,ft,pt,lt){let It=r.convert(tt.format,tt.colorSpace),Et=r.convert(tt.type),Ut=x(tt.internalFormat,It,Et,tt.colorSpace),Ft=n.get(M),wt=n.get(tt);if(wt.__renderTarget=M,!Ft.__hasExternalTextures){let Vt=Math.max(1,M.width>>lt),Xt=Math.max(1,M.height>>lt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,lt,Ut,Vt,Xt,M.depth,0,It,Et,null):e.texImage2D(pt,lt,Ut,Vt,Xt,0,It,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ut(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,pt,wt.__webglTexture,0,X(M)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,pt,wt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function k(A,M,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let ft=M.depthTexture,pt=ft&&ft.isDepthTexture?ft.type:null,lt=_(M.stencilBuffer,pt),It=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=X(M);ut(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,lt,M.width,M.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,A)}else{let ft=M.textures;for(let pt=0;pt<ft.length;pt++){let lt=ft[pt],It=r.convert(lt.format,lt.colorSpace),Et=r.convert(lt.type),Ut=x(lt.internalFormat,It,Et,lt.colorSpace),Ft=X(M);tt&&ut(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Ut,M.width,M.height):ut(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,Ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(M.depthTexture);ft.__renderTarget=M,(!ft.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),D(M.depthTexture,0);let pt=ft.__webglTexture,lt=X(M);if(M.depthTexture.format===Hs)ut(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(M.depthTexture.format===$s)ut(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function K(A){let M=n.get(A),tt=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ft=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ft){let pt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ft.removeEventListener("dispose",pt)};ft.addEventListener("dispose",pt),M.__depthDisposeCallback=pt}M.__boundDepthTexture=ft}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");q(M.__webglFramebuffer,A)}else if(tt){M.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ft]),M.__webglDepthbuffer[ft]===void 0)M.__webglDepthbuffer[ft]=i.createRenderbuffer(),k(M.__webglDepthbuffer[ft],A,!1);else{let pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),k(M.__webglDepthbuffer,A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(A,M,tt){let ft=n.get(A);M!==void 0&&P(ft.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&K(A)}function et(A){let M=A.texture,tt=n.get(A),ft=n.get(M);A.addEventListener("dispose",R);let pt=A.textures,lt=A.isWebGLCubeRenderTarget===!0,It=pt.length>1;if(It||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=M.version,o.memory.textures++),lt){tt.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(M.mipmaps&&M.mipmaps.length>0){tt.__webglFramebuffer[Et]=[];for(let Ut=0;Ut<M.mipmaps.length;Ut++)tt.__webglFramebuffer[Et][Ut]=i.createFramebuffer()}else tt.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Et=0;Et<M.mipmaps.length;Et++)tt.__webglFramebuffer[Et]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(It)for(let Et=0,Ut=pt.length;Et<Ut;Et++){let Ft=n.get(pt[Et]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ut(A)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Et=0;Et<pt.length;Et++){let Ut=pt[Et];tt.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[Et]);let Ft=r.convert(Ut.format,Ut.colorSpace),wt=r.convert(Ut.type),Vt=x(Ut.internalFormat,Ft,wt,Ut.colorSpace,A.isXRRenderTarget===!0),Xt=X(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Vt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,tt.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),k(tt.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),_t(i.TEXTURE_CUBE_MAP,M);for(let Et=0;Et<6;Et++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ut=0;Ut<M.mipmaps.length;Ut++)P(tt.__webglFramebuffer[Et][Ut],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut);else P(tt.__webglFramebuffer[Et],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Et=0,Ut=pt.length;Et<Ut;Et++){let Ft=pt[Et],wt=n.get(Ft);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),_t(i.TEXTURE_2D,Ft),P(tt.__webglFramebuffer,A,Ft,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),m(Ft)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Et=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ft.__webglTexture),_t(Et,M),M.mipmaps&&M.mipmaps.length>0)for(let Ut=0;Ut<M.mipmaps.length;Ut++)P(tt.__webglFramebuffer[Ut],A,M,i.COLOR_ATTACHMENT0,Et,Ut);else P(tt.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Et,0);m(M)&&p(Et),e.unbindTexture()}A.depthBuffer&&K(A)}function V(A){let M=A.textures;for(let tt=0,ft=M.length;tt<ft;tt++){let pt=M[tt];if(m(pt)){let lt=w(A),It=n.get(pt).__webglTexture;e.bindTexture(lt,It),p(lt),e.unbindTexture()}}}let Y=[],C=[];function G(A){if(A.samples>0){if(ut(A)===!1){let M=A.textures,tt=A.width,ft=A.height,pt=i.COLOR_BUFFER_BIT,lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(A),Et=M.length>1;if(Et)for(let Ut=0;Ut<M.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ut=0;Ut<M.length;Ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ut]);let Ft=n.get(M[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,tt,ft,0,0,tt,ft,pt,i.NEAREST),l===!0&&(Y.length=0,C.length=0,Y.push(i.COLOR_ATTACHMENT0+Ut),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Y.push(lt),C.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Ut=0;Ut<M.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ut]);let Ft=n.get(M[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function X(A){return Math.min(s.maxSamples,A.samples)}function ut(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Q(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Rt(A,M){let tt=A.colorSpace,ft=A.format,pt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||tt!==ar&&tt!==ki&&(ve.getTransfer(tt)===Pe?(ft!==Vn||pt!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),M}function Mt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=$,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=J,this.setupRenderTarget=et,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=P,this.useMultisampledRTT=ut}function l1(i,t){function e(n,s=ki){let r,o=ve.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===Yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.BYTE;if(n===Ku)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===qc)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===tf)return i.RGB;if(n===Vn)return i.RGBA;if(n===ef)return i.LUMINANCE;if(n===nf)return i.LUMINANCE_ALPHA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===sf)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===rf)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===Oo||n===Fo||n===Bo||n===zo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Ul||n===Nl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Bl)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===of||n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vc=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Dt=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new li({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,y=new Mc,m=e.getContextAttributes(),p=null,w=null,x=[],_=[],L=new St,E=null,R=new en;R.viewport=new be;let z=new en;z.viewport=new be;let T=[R,z],b=new vc,U=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let bt=x[ht];return bt===void 0&&(bt=new Rr,x[ht]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(ht){let bt=x[ht];return bt===void 0&&(bt=new Rr,x[ht]=bt),bt.getGripSpace()},this.getHand=function(ht){let bt=x[ht];return bt===void 0&&(bt=new Rr,x[ht]=bt),bt.getHandSpace()};function W(ht){let bt=_.indexOf(ht.inputSource);if(bt===-1)return;let P=x[bt];P!==void 0&&(P.update(ht.inputSource,ht.frame,c||o),P.dispatchEvent({type:ht.type,data:ht.inputSource}))}function v(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",v),s.removeEventListener("inputsourceschange",D);for(let ht=0;ht<x.length;ht++){let bt=_[ht];bt!==null&&(_[ht]=null,x[ht].disconnect(bt))}U=null,$=null,y.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,w=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",v),s.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let bt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new wi(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let bt=null,P=null,k=null;m.depth&&(k=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=m.stencil?$s:Hs,P=m.stencil?Zs:as);let q={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(q),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new wi(u.textureWidth,u.textureHeight,{format:Vn,type:bi,depthTexture:new $o(u.textureWidth,u.textureHeight,P,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function D(ht){for(let bt=0;bt<ht.removed.length;bt++){let P=ht.removed[bt],k=_.indexOf(P);k>=0&&(_[k]=null,x[k].disconnect(P))}for(let bt=0;bt<ht.added.length;bt++){let P=ht.added[bt],k=_.indexOf(P);if(k===-1){for(let K=0;K<x.length;K++)if(K>=_.length){_.push(P),k=K;break}else if(_[K]===null){_[K]=P,k=K;break}if(k===-1)break}let q=x[k];q&&q.connect(P)}}let N=new B,H=new B;function F(ht,bt,P){N.setFromMatrixPosition(bt.matrixWorld),H.setFromMatrixPosition(P.matrixWorld);let k=N.distanceTo(H),q=bt.projectionMatrix.elements,K=P.projectionMatrix.elements,J=q[14]/(q[10]-1),et=q[14]/(q[10]+1),V=(q[9]+1)/q[5],Y=(q[9]-1)/q[5],C=(q[8]-1)/q[0],G=(K[8]+1)/K[0],X=J*C,ut=J*G,Q=k/(-C+G),Rt=Q*-C;if(bt.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(Rt),ht.translateZ(Q),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),q[10]===-1)ht.projectionMatrix.copy(bt.projectionMatrix),ht.projectionMatrixInverse.copy(bt.projectionMatrixInverse);else{let Mt=J+Q,A=et+Q,M=X-Rt,tt=ut+(k-Rt),ft=V*et/A*Mt,pt=Y*et/A*Mt;ht.projectionMatrix.makePerspective(M,tt,ft,pt,Mt,A),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function it(ht,bt){bt===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(bt.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let bt=ht.near,P=ht.far;y.texture!==null&&(y.depthNear>0&&(bt=y.depthNear),y.depthFar>0&&(P=y.depthFar)),b.near=z.near=R.near=bt,b.far=z.far=R.far=P,(U!==b.near||$!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,$=b.far),R.layers.mask=ht.layers.mask|2,z.layers.mask=ht.layers.mask|4,b.layers.mask=R.layers.mask|z.layers.mask;let k=ht.parent,q=b.cameras;it(b,k);for(let K=0;K<q.length;K++)it(q[K],k);q.length===2?F(b,R,z):b.projectionMatrix.copy(R.projectionMatrix),gt(ht,b,k)};function gt(ht,bt,P){P===null?ht.matrix.copy(bt.matrixWorld):(ht.matrix.copy(P.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(bt.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(bt.projectionMatrix),ht.projectionMatrixInverse.copy(bt.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Js*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ht){l=ht,u!==null&&(u.fixedFoveation=ht),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ht)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let ct=null;function _t(ht,bt){if(h=bt.getViewerPose(c||o),g=bt,h!==null){let P=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let k=!1;P.length!==b.cameras.length&&(b.cameras.length=0,k=!0);for(let K=0;K<P.length;K++){let J=P[K],et=null;if(d!==null)et=d.getViewport(J);else{let Y=f.getViewSubImage(u,J);et=Y.viewport,K===0&&(t.setRenderTargetTextures(w,Y.colorTexture,u.ignoreDepthValues?void 0:Y.depthStencilTexture),t.setRenderTarget(w))}let V=T[K];V===void 0&&(V=new en,V.layers.enable(K),V.viewport=new be,T[K]=V),V.matrix.fromArray(J.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(J.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(et.x,et.y,et.width,et.height),K===0&&(b.matrix.copy(V.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),k===!0&&b.cameras.push(V)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")){let K=f.getDepthInformation(P[0]);K&&K.isValid&&K.texture&&y.init(t,K,s.renderState)}}for(let P=0;P<x.length;P++){let k=_[P],q=x[P];k!==null&&q!==void 0&&q.update(k,bt,c||o)}ct&&ct(ht,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),g=null}let Ct=new df;Ct.setAnimationLoop(_t),this.setAnimationLoop=function(ht){ct=ht},this.dispose=function(){}}},Qi=new Hn,f1=new pe;function d1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ff(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),x=w.envMap,_=w.envMapRotation;x&&(m.envMap.value=x,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(Qi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){let _=x.program;n.uniformBlockBinding(w,_)}function c(w,x){let _=s[w.id];_===void 0&&(g(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",m));let L=x.program;n.updateUBOMapping(w,L);let E=t.render.frame;r[w.id]!==E&&(u(w),r[w.id]=E)}function h(w){let x=f();w.__bindingPointIndex=x;let _=i.createBuffer(),L=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let x=s[w.id],_=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,R=_.length;E<R;E++){let z=Array.isArray(_[E])?_[E]:[_[E]];for(let T=0,b=z.length;T<b;T++){let U=z[T];if(d(U,E,T,L)===!0){let $=U.__offset,W=Array.isArray(U.value)?U.value:[U.value],v=0;for(let D=0;D<W.length;D++){let N=W[D],H=y(N);typeof N=="number"||typeof N=="boolean"?(U.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,$+v,U.__data)):N.isMatrix3?(U.__data[0]=N.elements[0],U.__data[1]=N.elements[1],U.__data[2]=N.elements[2],U.__data[3]=0,U.__data[4]=N.elements[3],U.__data[5]=N.elements[4],U.__data[6]=N.elements[5],U.__data[7]=0,U.__data[8]=N.elements[6],U.__data[9]=N.elements[7],U.__data[10]=N.elements[8],U.__data[11]=0):(N.toArray(U.__data,v),v+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,x,_,L){let E=w.value,R=x+"_"+_;if(L[R]===void 0)return typeof E=="number"||typeof E=="boolean"?L[R]=E:L[R]=E.clone(),!0;{let z=L[R];if(typeof E=="number"||typeof E=="boolean"){if(z!==E)return L[R]=E,!0}else if(z.equals(E)===!1)return z.copy(E),!0}return!1}function g(w){let x=w.uniforms,_=0,L=16;for(let R=0,z=x.length;R<z;R++){let T=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,U=T.length;b<U;b++){let $=T[b],W=Array.isArray($.value)?$.value:[$.value];for(let v=0,D=W.length;v<D;v++){let N=W[v],H=y(N),F=_%L,it=F%H.boundary,gt=F+it;_+=it,gt!==0&&L-gt<H.storage&&(_+=L-gt),$.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=_,_+=H.storage}}}let E=_%L;return E>0&&(_+=L-E),w.__size=_,w.__cache={},this}function y(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){let x=w.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Jo=class{constructor(t={}){let{canvas:e=yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=jn,this.toneMappingExposure=1;let _=this,L=!1,E=0,R=0,z=null,T=-1,b=null,U=new be,$=new be,W=null,v=new se(0),D=0,N=e.width,H=e.height,F=1,it=null,gt=null,ct=new be(0,0,N,H),_t=new be(0,0,N,H),Ct=!1,ht=new Or,bt=!1,P=!1,k=new pe,q=new pe,K=new B,J=new be,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function Y(){return z===null?F:1}let C=n;function G(S,Z){return e.getContext(S,Z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),C===null){let Z="webgl2";if(C=G(Z,S),C===null)throw G(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let X,ut,Q,Rt,Mt,A,M,tt,ft,pt,lt,It,Et,Ut,Ft,wt,Vt,Xt,$t,zt,jt,ie,ge,j;function Ot(){X=new Pg(C),X.init(),ie=new l1(C,X),ut=new wg(C,X,t,ie),Q=new r1(C,X),ut.reverseDepthBuffer&&u&&Q.buffers.depth.setReversed(!0),Rt=new Dg(C),Mt=new q_,A=new a1(C,X,Q,Mt,ut,ie,Rt),M=new Tg(_),tt=new Rg(_),ft=new kp(C),ge=new bg(C,ft),pt=new Ig(C,ft,Rt,ge),lt=new Ng(C,pt,ft,Rt),$t=new Ug(C,ut,A),wt=new Eg(Mt),It=new X_(_,M,tt,X,ut,ge,wt),Et=new d1(_,Mt),Ut=new Z_,Ft=new t1(X),Xt=new Mg(_,M,tt,Q,lt,d,l),Vt=new i1(_,lt,ut),j=new p1(C,Rt,ut,Q),zt=new Sg(C,X,Rt),jt=new Lg(C,X,Rt),Rt.programs=It.programs,_.capabilities=ut,_.extensions=X,_.properties=Mt,_.renderLists=Ut,_.shadowMap=Vt,_.state=Q,_.info=Rt}Ot();let mt=new bc(_,C);this.xr=mt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=X.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=X.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(S){S!==void 0&&(F=S,this.setSize(N,H,!1))},this.getSize=function(S){return S.set(N,H)},this.setSize=function(S,Z,st=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=S,H=Z,e.width=Math.floor(S*F),e.height=Math.floor(Z*F),st===!0&&(e.style.width=S+"px",e.style.height=Z+"px"),this.setViewport(0,0,S,Z)},this.getDrawingBufferSize=function(S){return S.set(N*F,H*F).floor()},this.setDrawingBufferSize=function(S,Z,st){N=S,H=Z,F=st,e.width=Math.floor(S*st),e.height=Math.floor(Z*st),this.setViewport(0,0,S,Z)},this.getCurrentViewport=function(S){return S.copy(U)},this.getViewport=function(S){return S.copy(ct)},this.setViewport=function(S,Z,st,rt){S.isVector4?ct.set(S.x,S.y,S.z,S.w):ct.set(S,Z,st,rt),Q.viewport(U.copy(ct).multiplyScalar(F).round())},this.getScissor=function(S){return S.copy(_t)},this.setScissor=function(S,Z,st,rt){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,Z,st,rt),Q.scissor($.copy(_t).multiplyScalar(F).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(S){Q.setScissorTest(Ct=S)},this.setOpaqueSort=function(S){it=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(S=!0,Z=!0,st=!0){let rt=0;if(S){let nt=!1;if(z!==null){let Tt=z.texture.format;nt=Tt===Kc||Tt===Jc||Tt===$c}if(nt){let Tt=z.texture.type,Lt=Tt===bi||Tt===as||Tt===Dr||Tt===Zs||Tt===Yc||Tt===Zc,Wt=Xt.getClearColor(),Yt=Xt.getClearAlpha(),ne=Wt.r,le=Wt.g,Jt=Wt.b;Lt?(g[0]=ne,g[1]=le,g[2]=Jt,g[3]=Yt,C.clearBufferuiv(C.COLOR,0,g)):(y[0]=ne,y[1]=le,y[2]=Jt,y[3]=Yt,C.clearBufferiv(C.COLOR,0,y))}else rt|=C.COLOR_BUFFER_BIT}Z&&(rt|=C.DEPTH_BUFFER_BIT),st&&(rt|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Ut.dispose(),Ft.dispose(),Mt.dispose(),M.dispose(),tt.dispose(),lt.dispose(),ge.dispose(),j.dispose(),It.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",_n),mt.removeEventListener("sessionend",tn),I.stop()};function xt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let S=Rt.autoReset,Z=Vt.enabled,st=Vt.autoUpdate,rt=Vt.needsUpdate,nt=Vt.type;Ot(),Rt.autoReset=S,Vt.enabled=Z,Vt.autoUpdate=st,Vt.needsUpdate=rt,Vt.type=nt}function Ht(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){let Z=S.target;Z.removeEventListener("dispose",te),De(Z)}function De(S){qe(S),Mt.remove(S)}function qe(S){let Z=Mt.get(S).programs;Z!==void 0&&(Z.forEach(function(st){It.releaseProgram(st)}),S.isShaderMaterial&&It.releaseShaderCache(S))}this.renderBufferDirect=function(S,Z,st,rt,nt,Tt){Z===null&&(Z=et);let Lt=nt.isMesh&&nt.matrixWorld.determinant()<0,Wt=Tn(S,Z,st,rt,nt);Q.setMaterial(rt,Lt);let Yt=st.index,ne=1;if(rt.wireframe===!0){if(Yt=pt.getWireframeAttribute(st),Yt===void 0)return;ne=2}let le=st.drawRange,Jt=st.attributes.position,Qt=le.start*ne,Se=(le.start+le.count)*ne;Tt!==null&&(Qt=Math.max(Qt,Tt.start*ne),Se=Math.min(Se,(Tt.start+Tt.count)*ne)),Yt!==null?(Qt=Math.max(Qt,0),Se=Math.min(Se,Yt.count)):Jt!=null&&(Qt=Math.max(Qt,0),Se=Math.min(Se,Jt.count));let we=Se-Qt;if(we<0||we===1/0)return;ge.setup(nt,rt,Wt,st,Yt);let fn,_e=zt;if(Yt!==null&&(fn=ft.get(Yt),_e=jt,_e.setIndex(fn)),nt.isMesh)rt.wireframe===!0?(Q.setLineWidth(rt.wireframeLinewidth*Y()),_e.setMode(C.LINES)):_e.setMode(C.TRIANGLES);else if(nt.isLine){let Zt=rt.linewidth;Zt===void 0&&(Zt=1),Q.setLineWidth(Zt*Y()),nt.isLineSegments?_e.setMode(C.LINES):nt.isLineLoop?_e.setMode(C.LINE_LOOP):_e.setMode(C.LINE_STRIP)}else nt.isPoints?_e.setMode(C.POINTS):nt.isSprite&&_e.setMode(C.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)_e.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))_e.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Zt=nt._multiDrawStarts,zn=nt._multiDrawCounts,ye=nt._multiDrawCount,In=Yt?ft.get(Yt).bytesPerElement:1,fi=Mt.get(rt).currentProgram.getUniforms();for(let O=0;O<ye;O++)fi.setValue(C,"_gl_DrawID",O),_e.render(Zt[O]/In,zn[O])}else if(nt.isInstancedMesh)_e.renderInstances(Qt,we,nt.count);else if(st.isInstancedBufferGeometry){let Zt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,zn=Math.min(st.instanceCount,Zt);_e.renderInstances(Qt,we,zn)}else _e.render(Qt,we)};function xe(S,Z,st){S.transparent===!0&&S.side===Te&&S.forceSinglePass===!1?(S.side=Ye,S.needsUpdate=!0,ae(S,Z,st),S.side=Gi,S.needsUpdate=!0,ae(S,Z,st),S.side=Te):ae(S,Z,st)}this.compile=function(S,Z,st=null){st===null&&(st=S),p=Ft.get(st),p.init(Z),x.push(p),st.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),S!==st&&S.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),p.setupLights();let rt=new Set;return S.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Tt=nt.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){let Wt=Tt[Lt];xe(Wt,st,nt),rt.add(Wt)}else xe(Tt,st,nt),rt.add(Tt)}),x.pop(),p=null,rt},this.compileAsync=function(S,Z,st=null){let rt=this.compile(S,Z,st);return new Promise(nt=>{function Tt(){if(rt.forEach(function(Lt){Mt.get(Lt).currentProgram.isReady()&&rt.delete(Lt)}),rt.size===0){nt(S);return}setTimeout(Tt,10)}X.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let cn=null;function un(S){cn&&cn(S)}function _n(){I.stop()}function tn(){I.start()}let I=new df;I.setAnimationLoop(un),typeof self<"u"&&I.setContext(self),this.setAnimationLoop=function(S){cn=S,mt.setAnimationLoop(S),S===null?I.stop():I.start()},mt.addEventListener("sessionstart",_n),mt.addEventListener("sessionend",tn),this.render=function(S,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(Z),Z=mt.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,Z,z),p=Ft.get(S,x.length),p.init(Z),x.push(p),q.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ht.setFromProjectionMatrix(q),P=this.localClippingEnabled,bt=wt.init(this.clippingPlanes,P),m=Ut.get(S,w.length),m.init(),w.push(m),mt.enabled===!0&&mt.isPresenting===!0){let Tt=_.xr.getDepthSensingMesh();Tt!==null&&at(Tt,Z,-1/0,_.sortObjects)}at(S,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,gt),V=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,V&&Xt.addToRenderList(m,S),this.info.render.frame++,bt===!0&&wt.beginShadows();let st=p.state.shadowsArray;Vt.render(st,S,Z),bt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=m.opaque,nt=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let Tt=Z.cameras;if(nt.length>0)for(let Lt=0,Wt=Tt.length;Lt<Wt;Lt++){let Yt=Tt[Lt];dt(rt,nt,S,Yt)}V&&Xt.render(S);for(let Lt=0,Wt=Tt.length;Lt<Wt;Lt++){let Yt=Tt[Lt];ot(m,S,Yt,Yt.viewport)}}else nt.length>0&&dt(rt,nt,S,Z),V&&Xt.render(S),ot(m,S,Z);z!==null&&(A.updateMultisampleRenderTarget(z),A.updateRenderTargetMipmap(z)),S.isScene===!0&&S.onAfterRender(_,S,Z),ge.resetDefaultState(),T=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],bt===!0&&wt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function at(S,Z,st,rt){if(S.visible===!1)return;if(S.layers.test(Z.layers)){if(S.isGroup)st=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(Z);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ht.intersectsSprite(S)){rt&&J.setFromMatrixPosition(S.matrixWorld).applyMatrix4(q);let Lt=lt.update(S),Wt=S.material;Wt.visible&&m.push(S,Lt,Wt,st,J.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ht.intersectsObject(S))){let Lt=lt.update(S),Wt=S.material;if(rt&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),J.copy(S.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),J.copy(Lt.boundingSphere.center)),J.applyMatrix4(S.matrixWorld).applyMatrix4(q)),Array.isArray(Wt)){let Yt=Lt.groups;for(let ne=0,le=Yt.length;ne<le;ne++){let Jt=Yt[ne],Qt=Wt[Jt.materialIndex];Qt&&Qt.visible&&m.push(S,Lt,Qt,st,J.z,Jt)}}else Wt.visible&&m.push(S,Lt,Wt,st,J.z,null)}}let Tt=S.children;for(let Lt=0,Wt=Tt.length;Lt<Wt;Lt++)at(Tt[Lt],Z,st,rt)}function ot(S,Z,st,rt){let nt=S.opaque,Tt=S.transmissive,Lt=S.transparent;p.setupLightsView(st),bt===!0&&wt.setGlobalState(_.clippingPlanes,st),rt&&Q.viewport(U.copy(rt)),nt.length>0&&Nt(nt,Z,st),Tt.length>0&&Nt(Tt,Z,st),Lt.length>0&&Nt(Lt,Z,st),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function dt(S,Z,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new wi(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?$r:bi,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[rt.id],Lt=rt.viewport||U;Tt.setSize(Lt.z,Lt.w);let Wt=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(v),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),V&&Xt.render(st);let Yt=_.toneMapping;_.toneMapping=jn;let ne=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),bt===!0&&wt.setGlobalState(_.clippingPlanes,rt),Nt(S,st,rt),A.updateMultisampleRenderTarget(Tt),A.updateRenderTargetMipmap(Tt),X.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Jt=0,Qt=Z.length;Jt<Qt;Jt++){let Se=Z[Jt],we=Se.object,fn=Se.geometry,_e=Se.material,Zt=Se.group;if(_e.side===Te&&we.layers.test(rt.layers)){let zn=_e.side;_e.side=Ye,_e.needsUpdate=!0,kt(we,st,rt,fn,_e,Zt),_e.side=zn,_e.needsUpdate=!0,le=!0}}le===!0&&(A.updateMultisampleRenderTarget(Tt),A.updateRenderTargetMipmap(Tt))}_.setRenderTarget(Wt),_.setClearColor(v,D),ne!==void 0&&(rt.viewport=ne),_.toneMapping=Yt}function Nt(S,Z,st){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let nt=0,Tt=S.length;nt<Tt;nt++){let Lt=S[nt],Wt=Lt.object,Yt=Lt.geometry,ne=rt===null?Lt.material:rt,le=Lt.group;Wt.layers.test(st.layers)&&kt(Wt,Z,st,Yt,ne,le)}}function kt(S,Z,st,rt,nt,Tt){S.onBeforeRender(_,Z,st,rt,nt,Tt),S.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),nt.onBeforeRender(_,Z,st,rt,S,Tt),nt.transparent===!0&&nt.side===Te&&nt.forceSinglePass===!1?(nt.side=Ye,nt.needsUpdate=!0,_.renderBufferDirect(st,Z,rt,nt,S,Tt),nt.side=Gi,nt.needsUpdate=!0,_.renderBufferDirect(st,Z,rt,nt,S,Tt),nt.side=Te):_.renderBufferDirect(st,Z,rt,nt,S,Tt),S.onAfterRender(_,Z,st,rt,nt,Tt)}function ae(S,Z,st){Z.isScene!==!0&&(Z=et);let rt=Mt.get(S),nt=p.state.lights,Tt=p.state.shadowsArray,Lt=nt.state.version,Wt=It.getParameters(S,nt.state,Tt,Z,st),Yt=It.getProgramCacheKey(Wt),ne=rt.programs;rt.environment=S.isMeshStandardMaterial?Z.environment:null,rt.fog=Z.fog,rt.envMap=(S.isMeshStandardMaterial?tt:M).get(S.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&S.envMap===null?Z.environmentRotation:S.envMapRotation,ne===void 0&&(S.addEventListener("dispose",te),ne=new Map,rt.programs=ne);let le=ne.get(Yt);if(le!==void 0){if(rt.currentProgram===le&&rt.lightsStateVersion===Lt)return fe(S,Wt),le}else Wt.uniforms=It.getUniforms(S),S.onBeforeCompile(Wt,_),le=It.acquireProgram(Wt,Yt),ne.set(Yt,le),rt.uniforms=Wt.uniforms;let Jt=rt.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Jt.clippingPlanes=wt.uniform),fe(S,Wt),rt.needsLights=oe(S),rt.lightsStateVersion=Lt,rt.needsLights&&(Jt.ambientLightColor.value=nt.state.ambient,Jt.lightProbe.value=nt.state.probe,Jt.directionalLights.value=nt.state.directional,Jt.directionalLightShadows.value=nt.state.directionalShadow,Jt.spotLights.value=nt.state.spot,Jt.spotLightShadows.value=nt.state.spotShadow,Jt.rectAreaLights.value=nt.state.rectArea,Jt.ltc_1.value=nt.state.rectAreaLTC1,Jt.ltc_2.value=nt.state.rectAreaLTC2,Jt.pointLights.value=nt.state.point,Jt.pointLightShadows.value=nt.state.pointShadow,Jt.hemisphereLights.value=nt.state.hemi,Jt.directionalShadowMap.value=nt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Jt.spotShadowMap.value=nt.state.spotShadowMap,Jt.spotLightMatrix.value=nt.state.spotLightMatrix,Jt.spotLightMap.value=nt.state.spotLightMap,Jt.pointShadowMap.value=nt.state.pointShadowMap,Jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),rt.currentProgram=le,rt.uniformsList=null,le}function Ne(S){if(S.uniformsList===null){let Z=S.currentProgram.getUniforms();S.uniformsList=Ws.seqWithValue(Z.seq,S.uniforms)}return S.uniformsList}function fe(S,Z){let st=Mt.get(S);st.outputColorSpace=Z.outputColorSpace,st.batching=Z.batching,st.batchingColor=Z.batchingColor,st.instancing=Z.instancing,st.instancingColor=Z.instancingColor,st.instancingMorph=Z.instancingMorph,st.skinning=Z.skinning,st.morphTargets=Z.morphTargets,st.morphNormals=Z.morphNormals,st.morphColors=Z.morphColors,st.morphTargetsCount=Z.morphTargetsCount,st.numClippingPlanes=Z.numClippingPlanes,st.numIntersection=Z.numClipIntersection,st.vertexAlphas=Z.vertexAlphas,st.vertexTangents=Z.vertexTangents,st.toneMapping=Z.toneMapping}function Tn(S,Z,st,rt,nt){Z.isScene!==!0&&(Z=et),A.resetTextureUnits();let Tt=Z.fog,Lt=rt.isMeshStandardMaterial?Z.environment:null,Wt=z===null?_.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ar,Yt=(rt.isMeshStandardMaterial?tt:M).get(rt.envMap||Lt),ne=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,le=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Jt=!!st.morphAttributes.position,Qt=!!st.morphAttributes.normal,Se=!!st.morphAttributes.color,we=jn;rt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(we=_.toneMapping);let fn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,_e=fn!==void 0?fn.length:0,Zt=Mt.get(rt),zn=p.state.lights;if(bt===!0&&(P===!0||S!==b)){let Re=S===b&&rt.id===T;wt.setState(rt,S,Re)}let ye=!1;rt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==zn.state.version||Zt.outputColorSpace!==Wt||nt.isBatchedMesh&&Zt.batching===!1||!nt.isBatchedMesh&&Zt.batching===!0||nt.isBatchedMesh&&Zt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Zt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Zt.instancing===!1||!nt.isInstancedMesh&&Zt.instancing===!0||nt.isSkinnedMesh&&Zt.skinning===!1||!nt.isSkinnedMesh&&Zt.skinning===!0||nt.isInstancedMesh&&Zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Zt.instancingMorph===!1&&nt.morphTexture!==null||Zt.envMap!==Yt||rt.fog===!0&&Zt.fog!==Tt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==wt.numPlanes||Zt.numIntersection!==wt.numIntersection)||Zt.vertexAlphas!==ne||Zt.vertexTangents!==le||Zt.morphTargets!==Jt||Zt.morphNormals!==Qt||Zt.morphColors!==Se||Zt.toneMapping!==we||Zt.morphTargetsCount!==_e)&&(ye=!0):(ye=!0,Zt.__version=rt.version);let In=Zt.currentProgram;ye===!0&&(In=ae(rt,Z,nt));let fi=!1,O=!1,vt=!1,At=In.getUniforms(),qt=Zt.uniforms;if(Q.useProgram(In.program)&&(fi=!0,O=!0,vt=!0),rt.id!==T&&(T=rt.id,O=!0),fi||b!==S){Q.buffers.depth.getReversed()?(k.copy(S.projectionMatrix),vp(k),Mp(k),At.setValue(C,"projectionMatrix",k)):At.setValue(C,"projectionMatrix",S.projectionMatrix),At.setValue(C,"viewMatrix",S.matrixWorldInverse);let Ue=At.map.cameraPosition;Ue!==void 0&&Ue.setValue(C,K.setFromMatrixPosition(S.matrixWorld)),ut.logarithmicDepthBuffer&&At.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&At.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,O=!0,vt=!0)}if(nt.isSkinnedMesh){At.setOptional(C,nt,"bindMatrix"),At.setOptional(C,nt,"bindMatrixInverse");let Re=nt.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),At.setValue(C,"boneTexture",Re.boneTexture,A))}nt.isBatchedMesh&&(At.setOptional(C,nt,"batchingTexture"),At.setValue(C,"batchingTexture",nt._matricesTexture,A),At.setOptional(C,nt,"batchingIdTexture"),At.setValue(C,"batchingIdTexture",nt._indirectTexture,A),At.setOptional(C,nt,"batchingColorTexture"),nt._colorsTexture!==null&&At.setValue(C,"batchingColorTexture",nt._colorsTexture,A));let Ce=st.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&$t.update(nt,st,In),(O||Zt.receiveShadow!==nt.receiveShadow)&&(Zt.receiveShadow=nt.receiveShadow,At.setValue(C,"receiveShadow",nt.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(qt.envMap.value=Yt,qt.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Z.environment!==null&&(qt.envMapIntensity.value=Z.environmentIntensity),O&&(At.setValue(C,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&ee(qt,vt),Tt&&rt.fog===!0&&Et.refreshFogUniforms(qt,Tt),Et.refreshMaterialUniforms(qt,rt,F,H,p.state.transmissionRenderTarget[S.id]),Ws.upload(C,Ne(Zt),qt,A)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Ws.upload(C,Ne(Zt),qt,A),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&At.setValue(C,"center",nt.center),At.setValue(C,"modelViewMatrix",nt.modelViewMatrix),At.setValue(C,"normalMatrix",nt.normalMatrix),At.setValue(C,"modelMatrix",nt.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let Re=rt.uniformsGroups;for(let Ue=0,Ve=Re.length;Ue<Ve;Ue++){let di=Re[Ue];j.update(di,In),j.bind(di,In)}}return In}function ee(S,Z){S.ambientLightColor.needsUpdate=Z,S.lightProbe.needsUpdate=Z,S.directionalLights.needsUpdate=Z,S.directionalLightShadows.needsUpdate=Z,S.pointLights.needsUpdate=Z,S.pointLightShadows.needsUpdate=Z,S.spotLights.needsUpdate=Z,S.spotLightShadows.needsUpdate=Z,S.rectAreaLights.needsUpdate=Z,S.hemisphereLights.needsUpdate=Z}function oe(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(S,Z,st){Mt.get(S.texture).__webglTexture=Z,Mt.get(S.depthTexture).__webglTexture=st;let rt=Mt.get(S);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,Z){let st=Mt.get(S);st.__webglFramebuffer=Z,st.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(S,Z=0,st=0){z=S,E=Z,R=st;let rt=!0,nt=null,Tt=!1,Lt=!1;if(S){let Yt=Mt.get(S);if(Yt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(C.FRAMEBUFFER,null),rt=!1;else if(Yt.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Yt.__hasExternalTextures)A.rebindTextures(S,Mt.get(S.texture).__webglTexture,Mt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Jt=S.depthTexture;if(Yt.__boundDepthTexture!==Jt){if(Jt!==null&&Mt.has(Jt)&&(S.width!==Jt.image.width||S.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let ne=S.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Lt=!0);let le=Mt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(le[Z])?nt=le[Z][st]:nt=le[Z],Tt=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?nt=Mt.get(S).__webglMultisampledFramebuffer:Array.isArray(le)?nt=le[st]:nt=le,U.copy(S.viewport),$.copy(S.scissor),W=S.scissorTest}else U.copy(ct).multiplyScalar(F).floor(),$.copy(_t).multiplyScalar(F).floor(),W=Ct;if(Q.bindFramebuffer(C.FRAMEBUFFER,nt)&&rt&&Q.drawBuffers(S,nt),Q.viewport(U),Q.scissor($),Q.setScissorTest(W),Tt){let Yt=Mt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Yt.__webglTexture,st)}else if(Lt){let Yt=Mt.get(S.texture),ne=Z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,st||0,ne)}T=-1},this.readRenderTargetPixels=function(S,Z,st,rt,nt,Tt,Lt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Mt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Lt!==void 0&&(Wt=Wt[Lt]),Wt){Q.bindFramebuffer(C.FRAMEBUFFER,Wt);try{let Yt=S.texture,ne=Yt.format,le=Yt.type;if(!ut.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=S.width-rt&&st>=0&&st<=S.height-nt&&C.readPixels(Z,st,rt,nt,ie.convert(ne),ie.convert(le),Tt)}finally{let Yt=z!==null?Mt.get(z).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(S,Z,st,rt,nt,Tt,Lt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Mt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Lt!==void 0&&(Wt=Wt[Lt]),Wt){let Yt=S.texture,ne=Yt.format,le=Yt.type;if(!ut.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=S.width-rt&&st>=0&&st<=S.height-nt){Q.bindFramebuffer(C.FRAMEBUFFER,Wt);let Jt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Jt),C.bufferData(C.PIXEL_PACK_BUFFER,Tt.byteLength,C.STREAM_READ),C.readPixels(Z,st,rt,nt,ie.convert(ne),ie.convert(le),0);let Qt=z!==null?Mt.get(z).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,Qt);let Se=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await xp(C,Se,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Jt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Tt),C.deleteBuffer(Jt),C.deleteSync(Se),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,Z=null,st=0){S.isTexture!==!0&&(Er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,S=arguments[1]);let rt=Math.pow(2,-st),nt=Math.floor(S.image.width*rt),Tt=Math.floor(S.image.height*rt),Lt=Z!==null?Z.x:0,Wt=Z!==null?Z.y:0;A.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,st,0,0,Lt,Wt,nt,Tt),Q.unbindTexture()},this.copyTextureToTexture=function(S,Z,st=null,rt=null,nt=0){S.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,S=arguments[1],Z=arguments[2],nt=arguments[3]||0,st=null);let Tt,Lt,Wt,Yt,ne,le,Jt,Qt,Se,we=S.isCompressedTexture?S.mipmaps[nt]:S.image;st!==null?(Tt=st.max.x-st.min.x,Lt=st.max.y-st.min.y,Wt=st.isBox3?st.max.z-st.min.z:1,Yt=st.min.x,ne=st.min.y,le=st.isBox3?st.min.z:0):(Tt=we.width,Lt=we.height,Wt=we.depth||1,Yt=0,ne=0,le=0),rt!==null?(Jt=rt.x,Qt=rt.y,Se=rt.z):(Jt=0,Qt=0,Se=0);let fn=ie.convert(Z.format),_e=ie.convert(Z.type),Zt;Z.isData3DTexture?(A.setTexture3D(Z,0),Zt=C.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(A.setTexture2DArray(Z,0),Zt=C.TEXTURE_2D_ARRAY):(A.setTexture2D(Z,0),Zt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,Z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,Z.unpackAlignment);let zn=C.getParameter(C.UNPACK_ROW_LENGTH),ye=C.getParameter(C.UNPACK_IMAGE_HEIGHT),In=C.getParameter(C.UNPACK_SKIP_PIXELS),fi=C.getParameter(C.UNPACK_SKIP_ROWS),O=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,we.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,we.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Yt),C.pixelStorei(C.UNPACK_SKIP_ROWS,ne),C.pixelStorei(C.UNPACK_SKIP_IMAGES,le);let vt=S.isDataArrayTexture||S.isData3DTexture,At=Z.isDataArrayTexture||Z.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let qt=Mt.get(S),Ce=Mt.get(Z),Re=Mt.get(qt.__renderTarget),Ue=Mt.get(Ce.__renderTarget);Q.bindFramebuffer(C.READ_FRAMEBUFFER,Re.__webglFramebuffer),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ve=0;Ve<Wt;Ve++)vt&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.get(S).__webglTexture,nt,le+Ve),S.isDepthTexture?(At&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.get(Z).__webglTexture,nt,Se+Ve),C.blitFramebuffer(Yt,ne,Tt,Lt,Jt,Qt,Tt,Lt,C.DEPTH_BUFFER_BIT,C.NEAREST)):At?C.copyTexSubImage3D(Zt,nt,Jt,Qt,Se+Ve,Yt,ne,Tt,Lt):C.copyTexSubImage2D(Zt,nt,Jt,Qt,Se+Ve,Yt,ne,Tt,Lt);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else At?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Zt,nt,Jt,Qt,Se,Tt,Lt,Wt,fn,_e,we.data):Z.isCompressedArrayTexture?C.compressedTexSubImage3D(Zt,nt,Jt,Qt,Se,Tt,Lt,Wt,fn,we.data):C.texSubImage3D(Zt,nt,Jt,Qt,Se,Tt,Lt,Wt,fn,_e,we):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,nt,Jt,Qt,Tt,Lt,fn,_e,we.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,nt,Jt,Qt,we.width,we.height,fn,we.data):C.texSubImage2D(C.TEXTURE_2D,nt,Jt,Qt,Tt,Lt,fn,_e,we);C.pixelStorei(C.UNPACK_ROW_LENGTH,zn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ye),C.pixelStorei(C.UNPACK_SKIP_PIXELS,In),C.pixelStorei(C.UNPACK_SKIP_ROWS,fi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,O),nt===0&&Z.generateMipmaps&&C.generateMipmap(Zt),Q.unbindTexture()},this.copyTextureToTexture3D=function(S,Z,st=null,rt=null,nt=0){return S.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,S=arguments[2],Z=arguments[3],nt=arguments[4]||0),Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,Z,st,rt,nt)},this.initRenderTarget=function(S){Mt.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Q.unbindTexture()},this.resetState=function(){E=0,R=0,z=null,Q.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var tr=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ko=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new B,Fr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ls=class extends ai{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,Mr=new B,Os=new B,Fs=new B,Bs=new St,br=new St,yf=new pe,To=new B,Sr=new B,Ao=new B,Cu=new St,dl=new St,Ru=new St,er=class extends je{constructor(t=new ls){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ko(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Fr(n,3,0,!1)),Ns.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),yf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Co(To.set(-.5,-.5,0),Fs,o,Os,s,r),Co(Sr.set(.5,-.5,0),Fs,o,Os,s,r),Co(Ao.set(.5,.5,0),Fs,o,Os,s,r),Cu.set(0,0),dl.set(1,0),Ru.set(1,1);let a=t.ray.intersectTriangle(To,Sr,Ao,!1,Mr);if(a===null&&(Co(Sr.set(-.5,.5,0),Fs,o,Os,s,r),dl.set(0,1),a=t.ray.intersectTriangle(To,Ao,Sr,!1,Mr),a===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:Vi.getInterpolation(Mr,To,Sr,Ao,Cu,dl,Ru,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Co(i,t,e,n,s,r){Bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(br.x=r*Bs.x-s*Bs.y,br.y=s*Bs.x+r*Bs.y):br.copy(Bs),i.copy(t),i.x+=br.x,i.y+=br.y,i.applyMatrix4(yf)}var Pu=new B,Iu=new be,Lu=new be,m1=new B,Du=new pe,Ro=new B,pl=new Wi,Uu=new pe,ml=new oi,Br=class extends Pt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(s),t.ray.intersectsSphere(pl)!==!1&&(Uu.copy(s).invert(),ml.copy(t.ray).applyMatrix4(Uu),!(this.boundingBox!==null&&ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ml)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Iu.fromBufferAttribute(s.attributes.skinIndex,t),Lu.fromBufferAttribute(s.attributes.skinWeight,t),Pu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Lu.getComponent(r);if(o!==0){let a=Iu.getComponent(r);Du.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(m1.copy(Pu).applyMatrix4(Du),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},zr=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sc=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Un,h=Un,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=new pe,g1=new pe,jo=class i{constructor(t=[],e=[]){this.uuid=Qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:g1;Nu.multiplyMatrices(a,e[r]),Nu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Sc(e,t,t,Vn,ri);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zr),this.bones.push(o),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var kr=class extends ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new pe,wc=new oi,Po=new Wi,Io=new B,Qo=class extends je{constructor(t=new Ae,e=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;Ou.copy(s).invert(),wc.copy(t.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,y=d;g<y;g++){let m=c.getX(g);Io.fromBufferAttribute(f,m),Fu(Io,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,y=d;g<y;g++)Io.fromBufferAttribute(f,g),Fu(Io,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fu(i,t,e,n,s,r,o){let a=wc.distanceSqToPoint(i);if(a<e){let l=new B;wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var An=class extends Mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],o=[],a=new B,l=new pe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ec=class extends Vr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lo=new B,gl=new th,_l=new th,yl=new th,Xi=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lo.subVectors(s[0],s[1]).add(s[0]),c=Lo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),gl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,m),_l.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,m),yl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),_l.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),yl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(gl.calc(l),_l.calc(l),yl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function _1(i,t){let e=1-i;return e*e*t}function y1(i,t){return 2*(1-i)*i*t}function x1(i,t){return i*i*t}function Pr(i,t,e,n){return _1(i,t)+y1(i,e)+x1(i,n)}function v1(i,t){let e=1-i;return e*e*e*t}function M1(i,t){let e=1-i;return 3*e*e*i*t}function b1(i,t){return 3*(1-i)*i*i*t}function S1(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return v1(i,t)+M1(i,e)+b1(i,n)+S1(i,s)}var ta=class extends Gn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends Gn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends Gn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends Gn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Gn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Gn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y),Pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Bu(a,l.x,c.x,h.x,f.x),Bu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},ra=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:Xi,CubicBezierCurve:ta,CubicBezierCurve3:Tc,EllipseCurve:Vr,LineCurve:ea,LineCurve3:Ac,QuadraticBezierCurve:na,QuadraticBezierCurve3:ia,SplineCurve:sa}),Cc=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ra[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ra[s.type]().fromJSON(s))}return this}},nr=class extends Cc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ea(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new na(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ta(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Vr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oa=class i extends Ae{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new B,u=new St,d=new B,g=new B,y=new B,m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let w=0;w<=e;w++){let x=n+w*h*s,_=Math.sin(x),L=Math.cos(x);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*_,f.y=t[E].y,f.z=t[E].x*L,o.push(f.x,f.y,f.z),u.x=w/e,u.y=E/(t.length-1),a.push(u.x,u.y);let R=l[3*E+0]*_,z=l[3*E+1],T=l[3*E+0]*L;c.push(R,z,T)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){let _=x+w*t.length,L=_,E=_+t.length,R=_+t.length+1,z=_+1;r.push(L,E,z),r.push(R,z,E)}this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("uv",new me(a,2)),this.setAttribute("normal",new me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ir=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ci=class extends nr{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new nr().fromJSON(s))}return this}},w1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=R1(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Hr(r,o,e,a,l,d,0),o}};function xf(i,t,e,n,s){let r,o;if(s===k1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=zu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=zu(r,i[r],i[r+1],o);return o&&_a(o,o.next)&&(Wr(o),o=o.next),o}function cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_a(e,e.next)||He(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&U1(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?T1(i,n,s,r):E1(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Wr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=A1(cs(i),t,e),Hr(i,t,e,n,s,r,2)):o===2&&C1(i,t,e,n,s,r):Hr(cs(i),t,e,n,s,r,1);break}}}function E1(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&ks(s,a,r,l,o,c,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function T1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(He(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,y=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=Rc(d,g,t,e,n),w=Rc(y,m,t,e,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=w;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ks(a,h,l,f,c,u,x.x,x.y)&&He(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ks(a,h,l,f,c,u,_.x,_.y)&&He(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ks(a,h,l,f,c,u,x.x,x.y)&&He(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ks(a,h,l,f,c,u,_.x,_.y)&&He(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function A1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!_a(s,r)&&vf(s,n,n.next,r)&&Gr(s,r)&&Gr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Wr(n),Wr(n.next),n=i=r),n=n.next}while(n!==i);return cs(n)}function C1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&F1(o,a)){let l=Mf(o,a);o=cs(o,o.next),l=cs(l,l.next),Hr(o,t,e,n,s,r,0),Hr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function R1(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(O1(c));for(s.sort(P1),r=0;r<s.length;r++)e=I1(s[r],e);return e}function P1(i,t){return i.x-t.x}function I1(i,t){let e=L1(i,t);if(!e)return t;let n=Mf(e,i);return cs(n,n.next),cs(e,e.next)}function L1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ks(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Gr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&D1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function D1(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function U1(i,t,e,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,N1(s)}function N1(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function O1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ks(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function F1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!B1(i,t)&&(Gr(i,t)&&Gr(t,i)&&z1(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||_a(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _a(i,t){return i.x===t.x&&i.y===t.y}function vf(i,t,e,n){let s=Uo(He(i,t,e)),r=Uo(He(i,t,n)),o=Uo(He(e,n,i)),a=Uo(He(e,n,t));return!!(s!==r&&o!==a||s===0&&Do(i,e,t)||r===0&&Do(i,n,t)||o===0&&Do(e,i,n)||a===0&&Do(e,t,n))}function Do(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Uo(i){return i>0?1:i<0?-1:0}function B1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gr(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function z1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mf(i,t){let e=new Pc(i.i,i.x,i.y),n=new Pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(i,t,e,n){let s=new Pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function k1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ku(t),Vu(n,t);let o=t.length;e.forEach(ku);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vu(n,e[l]);let a=w1.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ti=class i extends Ae{constructor(t=new ci([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:V1,x,_=!1,L,E,R,z;p&&(x=p.getSpacedPoints(h),_=!0,u=!1,L=p.computeFrenetFrames(h,!1),E=new B,R=new B,z=new B),u||(m=0,d=0,g=0,y=0);let T=a.extractPoints(c),b=T.shape,U=T.holes;if(!Lr.isClockWise(b)){b=b.reverse();for(let V=0,Y=U.length;V<Y;V++){let C=U[V];Lr.isClockWise(C)&&(U[V]=C.reverse())}}let W=Lr.triangulateShape(b,U),v=b;for(let V=0,Y=U.length;V<Y;V++){let C=U[V];b=b.concat(C)}function D(V,Y,C){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Y,C)}let N=b.length,H=W.length;function F(V,Y,C){let G,X,ut,Q=V.x-Y.x,Rt=V.y-Y.y,Mt=C.x-V.x,A=C.y-V.y,M=Q*Q+Rt*Rt,tt=Q*A-Rt*Mt;if(Math.abs(tt)>Number.EPSILON){let ft=Math.sqrt(M),pt=Math.sqrt(Mt*Mt+A*A),lt=Y.x-Rt/ft,It=Y.y+Q/ft,Et=C.x-A/pt,Ut=C.y+Mt/pt,Ft=((Et-lt)*A-(Ut-It)*Mt)/(Q*A-Rt*Mt);G=lt+Q*Ft-V.x,X=It+Rt*Ft-V.y;let wt=G*G+X*X;if(wt<=2)return new St(G,X);ut=Math.sqrt(wt/2)}else{let ft=!1;Q>Number.EPSILON?Mt>Number.EPSILON&&(ft=!0):Q<-Number.EPSILON?Mt<-Number.EPSILON&&(ft=!0):Math.sign(Rt)===Math.sign(A)&&(ft=!0),ft?(G=-Rt,X=Q,ut=Math.sqrt(M)):(G=Q,X=Rt,ut=Math.sqrt(M/2))}return new St(G/ut,X/ut)}let it=[];for(let V=0,Y=v.length,C=Y-1,G=V+1;V<Y;V++,C++,G++)C===Y&&(C=0),G===Y&&(G=0),it[V]=F(v[V],v[C],v[G]);let gt=[],ct,_t=it.concat();for(let V=0,Y=U.length;V<Y;V++){let C=U[V];ct=[];for(let G=0,X=C.length,ut=X-1,Q=G+1;G<X;G++,ut++,Q++)ut===X&&(ut=0),Q===X&&(Q=0),ct[G]=F(C[G],C[ut],C[Q]);gt.push(ct),_t=_t.concat(ct)}for(let V=0;V<m;V++){let Y=V/m,C=d*Math.cos(Y*Math.PI/2),G=g*Math.sin(Y*Math.PI/2)+y;for(let X=0,ut=v.length;X<ut;X++){let Q=D(v[X],it[X],G);k(Q.x,Q.y,-C)}for(let X=0,ut=U.length;X<ut;X++){let Q=U[X];ct=gt[X];for(let Rt=0,Mt=Q.length;Rt<Mt;Rt++){let A=D(Q[Rt],ct[Rt],G);k(A.x,A.y,-C)}}}let Ct=g+y;for(let V=0;V<N;V++){let Y=u?D(b[V],_t[V],Ct):b[V];_?(R.copy(L.normals[0]).multiplyScalar(Y.x),E.copy(L.binormals[0]).multiplyScalar(Y.y),z.copy(x[0]).add(R).add(E),k(z.x,z.y,z.z)):k(Y.x,Y.y,0)}for(let V=1;V<=h;V++)for(let Y=0;Y<N;Y++){let C=u?D(b[Y],_t[Y],Ct):b[Y];_?(R.copy(L.normals[V]).multiplyScalar(C.x),E.copy(L.binormals[V]).multiplyScalar(C.y),z.copy(x[V]).add(R).add(E),k(z.x,z.y,z.z)):k(C.x,C.y,f/h*V)}for(let V=m-1;V>=0;V--){let Y=V/m,C=d*Math.cos(Y*Math.PI/2),G=g*Math.sin(Y*Math.PI/2)+y;for(let X=0,ut=v.length;X<ut;X++){let Q=D(v[X],it[X],G);k(Q.x,Q.y,f+C)}for(let X=0,ut=U.length;X<ut;X++){let Q=U[X];ct=gt[X];for(let Rt=0,Mt=Q.length;Rt<Mt;Rt++){let A=D(Q[Rt],ct[Rt],G);_?k(A.x,A.y+x[h-1].y,x[h-1].x+C):k(A.x,A.y,f+C)}}}ht(),bt();function ht(){let V=s.length/3;if(u){let Y=0,C=N*Y;for(let G=0;G<H;G++){let X=W[G];q(X[2]+C,X[1]+C,X[0]+C)}Y=h+m*2,C=N*Y;for(let G=0;G<H;G++){let X=W[G];q(X[0]+C,X[1]+C,X[2]+C)}}else{for(let Y=0;Y<H;Y++){let C=W[Y];q(C[2],C[1],C[0])}for(let Y=0;Y<H;Y++){let C=W[Y];q(C[0]+N*h,C[1]+N*h,C[2]+N*h)}}n.addGroup(V,s.length/3-V,0)}function bt(){let V=s.length/3,Y=0;P(v,Y),Y+=v.length;for(let C=0,G=U.length;C<G;C++){let X=U[C];P(X,Y),Y+=X.length}n.addGroup(V,s.length/3-V,1)}function P(V,Y){let C=V.length;for(;--C>=0;){let G=C,X=C-1;X<0&&(X=V.length-1);for(let ut=0,Q=h+m*2;ut<Q;ut++){let Rt=N*ut,Mt=N*(ut+1),A=Y+G+Rt,M=Y+X+Rt,tt=Y+X+Mt,ft=Y+G+Mt;K(A,M,tt,ft)}}}function k(V,Y,C){l.push(V),l.push(Y),l.push(C)}function q(V,Y,C){J(V),J(Y),J(C);let G=s.length/3,X=w.generateTopUV(n,s,G-3,G-2,G-1);et(X[0]),et(X[1]),et(X[2])}function K(V,Y,C,G){J(V),J(Y),J(G),J(Y),J(C),J(G);let X=s.length/3,ut=w.generateSideWallUV(n,s,X-6,X-3,X-2,X-1);et(ut[0]),et(ut[1]),et(ut[3]),et(ut[1]),et(ut[2]),et(ut[3])}function J(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function et(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return H1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ra[s.type]().fromJSON(s)),new i(n,t.options)}},V1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-f),new St(u,1-g),new St(y,1-p)]:[new St(a,1-l),new St(h,1-f),new St(d,1-g),new St(m,1-p)]}};function H1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ai=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new B,u=new B,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let w=[],x=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){let E=L/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(E+_,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let x=h[p][w+1],_=h[p][w],L=h[p+1][w],E=h[p+1][w+1];(p!==0||o>0)&&d.push(x,_,E),(p!==n-1||l<Math.PI)&&d.push(_,L,E)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(y,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qe=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,f=new B,u=new B;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,w=(s+1)*d+g;o.push(y,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var hs=class i extends Ae{constructor(t=new ia(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new St,h=new B,f=[],u=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function y(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),w(),p()}function m(x){h=t.getPointAt(x/e,h);let _=o.normals[x],L=o.binormals[x];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,z=Math.sin(R),T=-Math.cos(R);l.x=T*_.x+z*L.x,l.y=T*_.y+z*L.y,l.z=T*_.z+z*L.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){let L=(s+1)*(x-1)+(_-1),E=(s+1)*x+(_-1),R=(s+1)*x+_,z=(s+1)*(x-1)+_;g.push(L,E,z),g.push(E,R,z)}}function w(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)c.x=x/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Xr=class extends ai{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new se(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Nn=class extends ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=af,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},us=class extends Nn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function No(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function G1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ic=class extends sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,a=2*e-n;break;case Uh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,l=2*n-e;break;case Uh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,w=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,x=(-1-d)*m+(1.5+d)*y+.5*g,_=d*m-d*y;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+w*o[c+L]+x*o[l+L]+_*o[f+L];return r}},Lc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Dc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ic(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case rc:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&G1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=rc;var fs=class extends ti{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Vo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends ti{};Uc.prototype.ValueTypeName="color";var Nc=class extends ti{};Nc.prototype.ValueTypeName="number";var Oc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},aa=class extends ti{InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends ti{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Vo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends ti{};Fc.prototype.ValueTypeName="vector";var Hu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Bc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},W1=new Bc,qr=class{constructor(t){this.manager=t!==void 0?t:W1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var zc=class extends qr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Hu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ur("img");function l(){h(),Hu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var la=class extends qr{constructor(t){super(t)}load(t,e,n,s){let r=new Mn,o=new zc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},rr=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ca=class extends rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xl=new pe,Gu=new B,Wu=new B,Yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kc=class extends Yr{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ha=class extends rr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Xu=new pe,wr=new B,vl=new B,Vc=class extends Yr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(t.matrixWorld),n.position.copy(wr),vl.copy(n.position),vl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vl),n.updateMatrixWorld(),s.makeTranslation(-wr.x,-wr.y,-wr.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu)}},ps=class extends rr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Hc=class extends Yr{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var eh="\\[\\]\\.:\\/",X1=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",q1="[^"+eh.replace("\\.","")+"]",Y1=/((?:WC+[\/:])*)/.source.replace("WC",nh),Z1=/(WCOD+)?/.source.replace("WCOD",q1),$1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),J1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),K1=new RegExp("^"+Y1+Z1+$1+J1+"$"),j1=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X1,"")}static parseTrackName(t){let e=K1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);j1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Gc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);var qu=new pe,or=class{constructor(t,e,n=0,s=1/0){this.ray=new oi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(Yu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort(Yu),n}};function Yu(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wc(r[o],t,e,!0)}}var Zr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fa=class extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var bf={type:"change"},sh={type:"start"},wf={type:"end"},ya=new oi,Sf=new vn,Q1=Math.cos(70*cf.DEG2RAD),on=new B,Cn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ih=1e-6,xa=class extends fa{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new gn,this._lastTargetPosition=new B,this._quat=new gn().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zr,this._sphericalDelta=new Zr,this._scale=1,this._panOffset=new B,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new B,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ey.bind(this),this._onPointerDown=ty.bind(this),this._onPointerUp=ny.bind(this),this._onContextMenu=cy.bind(this),this._onMouseWheel=ry.bind(this),this._onKeyDown=oy.bind(this),this._onTouchStart=ay.bind(this),this._onTouchMove=ly.bind(this),this._onMouseDown=iy.bind(this),this._onMouseMove=sy.bind(this),this._interceptControlDown=hy.bind(this),this._interceptControlUp=uy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bf),this.update(),this.state=Ie.NONE}update(t=null){let e=this.object.position;on.copy(e).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),e.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=on.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<Q1?this.object.lookAt(this.target):(Sf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(Sf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ih||this._lastTargetPosition.distanceToSquared(this.target)>ih?(this.dispatchEvent(bf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){on.setFromMatrixColumn(e,0),on.multiplyScalar(-t),this._panOffset.add(on)}_panUp(t,e){this.screenSpacePanning===!0?on.setFromMatrixColumn(e,1):(on.setFromMatrixColumn(e,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(t),this._panOffset.add(on)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;on.copy(s).sub(this.target);let r=on.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ty(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ey(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ny(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wf),this.state=Ie.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function iy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ie.DOLLY;break;case ms.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}break;case ms.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(sh)}function sy(i){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ry(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(i.preventDefault(),this.dispatchEvent(sh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(wf))}function oy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function ay(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ie.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ie.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(sh)}function ly(i){switch(this._trackPointer(i),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ie.NONE}}function cy(i){this.enabled!==!1&&i.preventDefault()}function hy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function uy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var va=class extends tr{constructor(){super();let t=new Ei;t.deleteAttribute("uv");let e=new Nn({side:Ye}),n=new Nn,s=new ps(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Pt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Pt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Pt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Pt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Pt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Pt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new Pt(t,cr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Pt(t,cr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Pt(t,cr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new Pt(t,cr(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new Pt(t,cr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Pt(t,cr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function cr(i){let t=new ke;return t.color.setScalar(i),t}function Ef(i){let t=new Jo({canvas:i,antialias:!0,alpha:!0});t.shadowMap.enabled=!0,t.shadowMap.type=da,t.toneMapping=jn;let e=new tr,n=new en(24,1,.8,60),s=()=>{let c=new Qs(t);e.environment?.dispose(),e.environment=c.fromScene(new va,.04).texture,c.dispose()};s(),e.environmentIntensity=.3;let r=new ua(16775924,.8);r.position.set(-1.9,6.2,3.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-2.2,near:1,far:14}),r.shadow.radius=9,r.shadow.bias=-4e-4,r.shadow.normalBias=.02,r.target.position.set(0,1.1,0);let o=new Pt(new ir(6,48),new Xr({color:8016432,opacity:.15}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0;let a=new Pt(new ir(16,48),new Xr({color:5912600,opacity:.24}));a.rotation.x=-Math.PI/2,a.position.y=-.162,a.receiveShadow=!0,a.visible=!1,e.add(a);let l=new ca(16777215,15527640,1.84);return e.add(r,r.target,l,o,fy()),{r:t,s:e,c:n,k:r,f:o,env:s,big(){o.visible=!1,e.children.at(-1).visible=!1,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.position.set(1.6,7.5,6),r.target.position.set(0,.6,0),r.shadow.radius=5,r.intensity=1,l.intensity=1.5,l.color.set(16776178),l.groundColor.set(15785144),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0},mood(c,h,f){this.big();let u=r.shadow.camera;if(t.toneMapping=c?Xc:jn,t.toneMappingExposure=c?1.02:1,c){let d=h<0,g=h>0&&h<1,y=(m,p,w,x)=>d?x:g?p:h?w:m;Object.assign(u,{left:-6.4,right:6.4,top:6.4,bottom:-6.4,near:1,far:26}),u.updateProjectionMatrix(),r.position.set(...y([8.4,7.6,3.3],[9.8,5.4,2.4],[6.2,8.2,6.6],[6.4,7.4,7.6])),r.target.position.set(0,.4,0),r.color.set(y(16773334,16754792,9348840,16769988)),r.intensity=y(3.1,2.7,.3,1.75),r.shadow.radius=4,l.color.set(y(15331327,15123407,9410500,14673658)),l.groundColor.set(y(13806460,11959640,7033160,14464140)),l.intensity=y(.86,.74,f?1.12:.8,1.3),e.environmentIntensity=y(.34,.22,.16,.36)}else r.color.set(h?12174578:16775924),r.intensity=h?.22:1,l.intensity=h?.62:1.5,h&&(l.color.set(11187430),l.groundColor.set(9072496)),e.environmentIntensity=h?.12:.3;r.shadow.map?.dispose(),r.shadow.map=null,a.visible=!1,a.material.opacity=h===1||h===!0?.1:.24}}}function fy(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(110,70,40,.42)"),e.addColorStop(.5,"rgba(110,70,40,.2)"),e.addColorStop(1,"rgba(110,70,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Pt(new ir(.62,40),new ke({map:new An(i),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.004,n.scale.y=.62,n}var{hypot:oh,min:ba,max:Ma,abs:ah,exp:dy}=Math,Cf={head:{y:1.8,rx:.795,up:.75,dn:.675,rz:.7},torso:{y:.65,rx:.47,up:.64,dn:.4,rz:.355},arm:{a:[.29,1.075,0],b:[.628,.757,.03],ra:.155,rb:.128},leg:{a:[.25,.44,0],b:[.262,.178,.025],ra:.195,rb:.172}},Tf=(i,t,e,n,s,r)=>{let o=oh(i/n,t/s,e/r),a=oh(i/n/n,t/s/s,e/r/r);return a<1e-6?-ba(n,s,r):o*(o-1)/a},Af=(i,t,e,{a:n,b:s,ra:r,rb:o})=>{let a=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],h=i-n[0],f=t-n[1],u=e-n[2],d=Ma(0,ba(1,(h*a+f*l+u*c)/(a*a+l*l+c*c)));return oh(h-a*d,f-l*d,u-c*d)-(r+(o-r)*d)},rh=(i,t,e)=>{let n=Ma(e-ah(i-t),0)/e;return ba(i,t)-n*n*e*.25};function Rf(i,t,e,n){let s=i.head,r=i.torso,o=ah(t);return[Tf(t,e-s.y,n,s.rx,e>s.y?s.up:s.dn,s.rz),Tf(t,e-r.y,n,r.rx,e>r.y?r.up:r.dn,r.rz),Af(o,e,n,i.arm),Af(o,e,n,i.leg)]}function Ci(i,t,e,n){let[s,r,o,a]=Rf(i,t,e,n);return rh(rh(rh(r,a,.09),o,.12),s,.085)}function Jr(i,t,e,n,s){return s.set(Ci(i,t+.0015,e,n)-Ci(i,t-.0015,e,n),Ci(i,t,e+.0015,n)-Ci(i,t,e-.0015,n),Ci(i,t,e,n+.0015)-Ci(i,t,e,n-.0015)),s.normalize()}function Pf(i,t,e){let n=1.2;for(let s=0;s<60;s++){let r=Ci(i,t,e,n);if(n-=r*.8,ah(r)<1e-5)break}return n}var lh=[["root",null,[0,0,0]],["hip","root",[0,.46,0]],["chest","hip",[0,.8,0]],["head","chest",[0,1.24,0]],["armL","chest",[.33,1.07,0]],["armR","chest",[-.33,1.07,0]],["legL","hip",[.245,.42,0]],["legR","hip",[-.245,.42,0]]];function If(i,t=.03){let e=[-.95,-.06,-.8],n=[Math.ceil(1.9/t),Math.ceil(2.68/t),Math.ceil(1.6/t)],s=n[0]+1,r=n[1]+1,o=new Float32Array(s*r*(n[2]+1)),a=(_,L,E)=>_+s*(L+r*E);for(let _=0;_<=n[2];_++)for(let L=0;L<r;L++)for(let E=0;E<s;E++)o[a(E,L,_)]=Ci(i,e[0]+E*t,e[1]+L*t,e[2]+_*t);let l=new Int32Array(o.length).fill(-1),c=[],h=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let _=0;_<n[2];_++)for(let L=0;L<n[1];L++)for(let E=0;E<n[0];E++){let R=[];for(let $=0;$<8;$++)R.push(o[a(E+($&1),L+($>>1&1),_+($>>2))]);let z=0,T=0,b=0,U=0;for(let[$,W]of h)if(R[$]<0!=R[W]<0){let v=R[$]/(R[$]-R[W]);T+=($&1)+((W&1)-($&1))*v,b+=($>>1&1)+((W>>1&1)-($>>1&1))*v,U+=($>>2)+((W>>2)-($>>2))*v,z++}z&&(l[a(E,L,_)]=c.length/3,c.push(e[0]+(E+T/z)*t,e[1]+(L+b/z)*t,e[2]+(_+U/z)*t))}let f=[],u=(_,L,E,R,z)=>z?f.push(_,E,L,L,E,R):f.push(_,L,E,L,R,E);for(let _=1;_<n[2];_++)for(let L=1;L<n[1];L++)for(let E=1;E<n[0];E++){let R=o[a(E,L,_)]<0;R!==o[a(E+1,L,_)]<0&&u(l[a(E,L-1,_-1)],l[a(E,L,_-1)],l[a(E,L-1,_)],l[a(E,L,_)],!R),R!==o[a(E,L+1,_)]<0&&u(l[a(E-1,L,_-1)],l[a(E,L,_-1)],l[a(E-1,L,_)],l[a(E,L,_)],R),R!==o[a(E,L,_+1)]<0&&u(l[a(E-1,L-1,_)],l[a(E,L-1,_)],l[a(E-1,L,_)],l[a(E,L,_)],!R)}let d=c.length/3,g=new Float32Array(d*3),y=new Uint16Array(d*4),m=new Float32Array(d*4),p=new B,w=new Float64Array(8);for(let _=0;_<d;_++){let L=c[_*3],E=c[_*3+1],R=c[_*3+2];for(let F=0;F<4;F++){let it=Ci(i,L,E,R);Jr(i,L,E,R,p),L-=p.x*it,E-=p.y*it,R-=p.z*it}c[_*3]=L,c[_*3+1]=E,c[_*3+2]=R,Jr(i,L,E,R,p),g.set([p.x,p.y,p.z],_*3);let[z,T,b,U]=Rf(i,L,E,R),$=F=>dy(-Ma(F,0)/.045),W=Ma(0,ba(1,(E-.42)/.45)),v=$(T),D=L>0;w.fill(0),w[3]=$(z),w[1]=v*(1-W),w[2]=v*W,w[D?4:5]=$(b),w[D?6:7]=$(U);let N=[...w.keys()].sort((F,it)=>w[it]-w[F]).slice(0,4),H=N.reduce((F,it)=>F+w[it],0);N.forEach((F,it)=>{y[_*4+it]=F,m[_*4+it]=w[F]/H})}let x=new Ae;return x.setAttribute("position",new We(new Float32Array(c),3)),x.setAttribute("normal",new We(g,3)),x.setAttribute("skinIndex",new Ks(y,4)),x.setAttribute("skinWeight",new We(m,4)),x.setIndex(f),x}var py=(i,t)=>[(i-83)/100,(279-t)/100],my=3350543;function Lf(i={}){let t=Cf,e=new Dt,n=If(t,i.cell),s={},r=lh.map(([v,D,N])=>{let H=new zr;H.name=v;let F=D?lh.find(it=>it[0]===D)[2]:[0,0,0];return H.position.set(N[0]-F[0],N[1]-F[1],N[2]-F[2]),s[v]=H,D&&s[D].add(H),H}),o=(v,D)=>new B(v,D,Pf(t,v,D)),a=v=>`vec3(${v.toArray().map(D=>D.toFixed(4))})`,l=[-1,1].map(v=>o(.47*v,1.56)),c=[];for(let v of[-1,1])for(let[D,N]of[[.541,.024],[.481,.012],[.426,.023]])c.push([o(D*v,1.572),N]);let h=new us({color:12705686,roughness:.52,clearcoat:.22,clearcoatRoughness:.36});h.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;
float ck(vec3 c){return 1.-smoothstep(.05,.205,length((vB-c)*vec3(.86,1.08,.86)));}
float dt(vec3 c,float r){return 1.-smoothstep(r-.004,r+.004,length(vB-c));}`).replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new se(10474071).toArray().map(D=>D.toFixed(4))}),(1.-smoothstep(.0,.17,length(vB-vec3(0.,2.545,0.))))*.75);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new se(15962789).toArray().map(D=>D.toFixed(4))}),.95*max(${l.map(D=>`ck(${a(D)})`).join()}));
      float w=0.;${c.map(([D,N])=>`w=max(w,dt(${a(D)},${N}));`).join("")}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.95),w);`)};let f=new Br(n,h),u=new jo(r);f.add(s.root),f.bind(u),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,e.add(f),e.updateMatrixWorld(!0);let d=s.head,g=new B(0,1.24,0),y=v=>(v.position.sub(g),d.add(v),v),m=[];if(i.line){let v=new ke({color:4927259,side:Ye});v.onBeforeCompile=N=>{N.vertexShader=N.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.0115;")};let D=new Br(n,v);D.bind(u,f.bindMatrix),D.frustumCulled=!1,e.add(D),m.push(D)}let p=new us({color:my,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),w=new gn,x=new B,_=new B(0,0,1),L=[-1,1].map(v=>{let D=o(.328*v,1.724),N=new Pt(new Ai(1,28,20),p);return Jr(t,D.x,D.y,D.z,x),N.quaternion.copy(w.setFromUnitVectors(_,x)),N.position.copy(D).addScaledVector(x,-.006),N.scale.set(.051,.098,.026),y(N)}),E=[];for(let v=0;v<=40;v++){let D=v/20,N=D<1?0:1,H=(D-N)*Math.PI,F=(N?6.3:-6.3)-Math.cos(H)*6.3*1,it=115.2+Math.sin(H)*5,[gt,ct]=py(83+F,it),_t=o(gt,ct);Jr(t,_t.x,_t.y,_t.z,x),E.push(_t.addScaledVector(x,.002))}let R=new Xi(E,!1,"centripetal"),z=y(new Pt(new hs(R,90,.0125,10),p));for(let v of[E[0],E.at(-1)]){let D=new Pt(new Ai(.0125,12,10),p);D.position.copy(v),z.add(D)}let T=new ke({color:4927259,side:Ye});T.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*.009;")};let b=new us({color:16777215,vertexColors:!0,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:Te}),U=new Dt;U.position.set(0,2.53,0);let $=new Pt(new hs(new Xi([new B(0,-.02,0),new B(.004,.05,.004),new B(0,.115,0)]),16,.0135,10),new us({color:8830793,roughness:.5}));$.castShadow=!0,U.add($);let W=[-1,1].map(v=>{let D=new Pt(gy(),b);if(D.position.set(0,.105,0),v<0&&(D.rotation.y=Math.PI),D.quaternion.premultiply(new gn().setFromAxisAngle(new B(.87*v,.49,0),v*.95)),D.castShadow=!0,U.add(D),i.line){let N=new Pt(D.geometry,T);D.add(N),m.push(N)}return D});return y(U),{g:e,B:s,body:f,eyes:L,mouth:z,sprout:U,leaves:W,skin:h,ink:p,leafM:b,line:m,tris:n.index.count/3}}function gy(){let e=[],n=[],s=[],r=new se(9949010),o=new se(6925621),a=new se;for(let f of[1,-1])for(let u=0;u<=26;u++)for(let d=0;d<=14;d++){let g=u/26,y=d/14*2-1,m=.08*Math.pow(Math.sin(Math.PI*Math.pow(g,.86)),.8)*(1-.25*g),p=Math.sqrt(Math.max(0,1-y*y)),w=.013*p*Math.min(1,Math.sin(Math.PI*Math.min(.98,g+.02))*2),x=.192*g,_=.108*Math.pow(g,.75)+.035*y*y*Math.sin(Math.PI*g),L=m*y;e.push(x-f*w*.5,_+f*w,L),a.copy(o).lerp(r,Math.min(1,Math.abs(y)*3.2+Math.max(0,g-.72)*4)),n.push(a.r,a.g,a.b)}let l=15,c=27*l;for(let f=0;f<2;f++)for(let u=0;u<26;u++)for(let d=0;d<14;d++){let g=f*c+u*l+d;f?s.push(g,g+l,g+1,g+1,g+l,g+l+1):s.push(g,g+1,g+l,g+1,g+l+1,g+l)}let h=new Ae;return h.setAttribute("position",new We(new Float32Array(e),3)),h.setAttribute("color",new We(new Float32Array(n),3)),h.setIndex(s),h.computeVertexNormals(),h}var Df=41,Xe=()=>(Df=Df*16807%2147483647)/2147483647,_s=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},bn=(i,t=!0)=>{let e=new An(i);return t&&(e.colorSpace=Je),e.wrapS=e.wrapT=os,e.anisotropy=8,e},hi=(i,t)=>{let e=Float32Array.from({length:i*t},Xe),n=s=>s*s*(3-2*s);return(s,r)=>{let o=s*i,a=r*t,l=Math.floor(o),c=Math.floor(a),h=n(o-l),f=n(a-c),u=l%i,d=c%t,g=(u+1)%i,y=(d+1)%t;return(e[d*i+u]*(1-h)+e[d*i+g]*h)*(1-f)+(e[y*i+u]*(1-h)+e[y*i+g]*h)*f}},Kr=(i,t,e)=>_s(i,t,n=>{let s=n.createImageData(i,t),r=s.data;for(let o=0,a=0;o<t;o++)for(let l=0;l<i;l++,a+=4){let c=e(l/i,o/t,l,o);r[a]=c[0],r[a+1]=c[1],r[a+2]=c[2],r[a+3]=255}n.putImageData(s,0,0)}),Bf=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],ch,Uf,Nf,hh=()=>{if(ch)return ch;let i=hi(3,5),t=hi(6,60),e=hi(20,128),n=[222,176,122],s=[158,104,58];return ch=Kr(512,256,(r,o)=>{let a=.5+.5*Math.sin(6.28318*(7*o+1.7*i(r,o))),l=.42*Math.pow(a,2.2)+.34*t(r,o)+.3*e(r,o)-.1;return Bf(n,s,Math.max(0,Math.min(1,l)))})},uh=()=>Uf??(Uf=(()=>{let i=hi(9,9);return bn(Kr(256,256,(t,e,n,s)=>{let r=n>>2,o=s>>2,a=r+o&1,l=Math.sin(a?(n%4+.5)/4*Math.PI:(s%4+.5)/4*Math.PI),c=210+34*l+8*i(t,e)-4;return[c,c,c]}))})()),Of=()=>Nf??(Nf=(()=>{let i=hi(7,7),t=hi(40,40),e=hi(128,128);return bn(Kr(256,256,(n,s)=>{let r=228+12*i(n,s)+8*t(n,s)+7*e(n,s);return[r,r,r]}))})()),Ff,dh=()=>Ff??(Ff=(()=>{let i=hi(4,4),t=hi(24,24),e=hi(110,110);return Kr(256,256,(n,s)=>Bf([240,186,112],[204,134,62],Math.max(0,Math.min(1,.55*i(n,s)+.25*t(n,s)+.3*e(n,s)-.08))))})()),fh={},Ri=(i,t)=>fh[i]??(fh[i]=t()),qi=(i,t)=>{let e=new Nn(i);return e.userData.uv=t,e},Ge={wood:()=>Ri("wood",()=>{let i=bn(hh());return qi({map:i,bumpMap:i,bumpScale:.7,roughness:.55},[1.3,.55])}),dark:()=>Ri("dark",()=>{let i=bn(hh());return qi({map:i,bumpMap:i,bumpScale:.7,roughness:.65,color:9662810},[1.3,.55])}),cloth:i=>Ri("cloth"+i,()=>qi({map:uh(),bumpMap:uh(),bumpScale:.8,roughness:.96,color:i},[.42,.42])),plaid:()=>Ri("plaid",()=>qi({map:bn(_s(128,128,(i,t,e)=>{i.fillStyle="#efe5cd",i.fillRect(0,0,t,e),i.fillStyle="#7f9159",i.globalAlpha=.5;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)})),bumpMap:uh(),bumpScale:.7,roughness:.96},[.3,.3])),wall:()=>Ri("wall",()=>qi({map:Of(),bumpMap:Of(),bumpScale:.8,roughness:.95,color:15983302},[1.7,1.7])),floor:()=>Ri("floor",()=>{let i=bn(_s(2048,2048,(t,e,n)=>{let r=n/13,o=hh();for(let a=0;a<13;a++){let l=Xe()*e,c=560+Xe()*240,h=560+Xe()*240,f=[[0,c],[c,h],[c+h,e-c-h]].map(([u,d])=>[(u+l)%e,d]);for(let[u,d]of f){let g=Xe()*160,y=Xe()*120,m=["#7a4b22","#f7dcae","#a4683a","#5e3a1e"][Xe()*4|0],p=.06+Xe()*.13;for(let w of u+d>e?[u,u-e]:[u])t.save(),t.beginPath(),t.rect(w,a*r,d,r),t.clip(),t.drawImage(o,y,g,390,90,w,a*r,d,r),t.fillStyle=m,t.globalAlpha=p,t.fillRect(w,a*r,d,r),t.restore(),t.strokeStyle="#4d2e16",t.globalAlpha=.75,t.lineWidth=3,t.strokeRect(w,a*r,d,r),t.globalAlpha=1}}}));return qi({map:i,bumpMap:i,bumpScale:1.1,roughness:.5})}),rug:()=>Ri("rug",()=>{let i=bn(_s(1024,1024,(t,e)=>{t.fillStyle="#8d6537",t.fillRect(0,0,e,e),t.lineCap="round";for(let n=6;n<512;n+=12){let s=Math.max(6,Math.round(n*6.283/17)),r=n>424&&n<452;for(let o=0;o<s;o++){let a=o/s*6.283+n*.31,l=Xe();t.strokeStyle=r?l<.5?"#f3e6ca":"#e6d5b2":["#cfa066","#c4935a","#d8ad76","#bb8a50"][l*4|0],t.lineWidth=9,t.beginPath(),t.moveTo(512+Math.cos(a)*(n-3),512+Math.sin(a)*(n-3));let c=a+6.283/s*.72;t.lineTo(512+Math.cos(c)*(n+3),512+Math.sin(c)*(n+3)),t.stroke()}}}));return qi({map:i,bumpMap:i,bumpScale:1.4,roughness:1})}),basket:()=>Ri("basket",()=>{let i=bn(_s(256,256,(t,e,n)=>{t.fillStyle="#7a4c20",t.fillRect(0,0,e,n);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=(s&1)*16,a=t.createLinearGradient(0,s*32,0,s*32+32);a.addColorStop(0,"#a8743a"),a.addColorStop(.45,"#dcae70"),a.addColorStop(1,"#96642f"),t.fillStyle=a,t.beginPath(),t.ellipse(r*32+o+(o?0:16),s*32+16,17,13,0,0,7),t.fill()}}));return qi({map:i,bumpMap:i,bumpScale:2.5,roughness:.85})})};function zf(i,[t,e]){i=i.index?i.toNonIndexed():i,i.computeBoundingBox();let n=i.boundingBox,s=[n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z],r=i.attributes.position,o=i.attributes.normal,a=i.attributes.uv,l=Xe(),c=Xe();if(!a)return i;let h=f=>[r.getX(f),r.getY(f),r.getZ(f)];for(let f=0;f<r.count;f+=3){let u=[0,0,0];for(let p=0;p<3;p++)u[0]+=o.getX(f+p),u[1]+=o.getY(f+p),u[2]+=o.getZ(f+p);let d=u.map(Math.abs),g=d[0]>d[1]&&d[0]>d[2]?0:d[1]>d[2]?1:2,[y,m]=[[2,1],[0,2],[0,1]][g];s[m]>s[y]&&([y,m]=[m,y]);for(let p=0;p<3;p++){let w=h(f+p);a.setXY(f+p,w[y]/t+l,w[m]/e+c)}}return i}function ue(i,t,e=!1,n=.42,s=.22){let r=i+s*2,o=t+s*2,a=Kr(64,64,()=>[0,0,0]),l=a.getContext("2d"),c=l.getImageData(0,0,64,64);for(let f=0,u=0;f<64;f++)for(let d=0;d<64;d++,u+=4){let g=Math.abs((d+.5)/64-.5)*r,y=Math.abs((f+.5)/64-.5)*o,m=e?(Math.hypot(g/(i/2),y/(t/2))-1)*Math.min(i,t)/2:Math.hypot(Math.max(0,g-i/2+.06),Math.max(0,y-t/2+.06))-.06,p=Math.max(0,Math.min(1,1-(m+.05)/(s+.05)));c.data[u]=52,c.data[u+1]=30,c.data[u+2]=16,c.data[u+3]=255*n*p*p*(3-2*p)}l.putImageData(c,0,0);let h=new Pt(new nn(r,o),new ke({map:bn(a),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.005,h.renderOrder=2,h}var jr=i=>Ri("sky"+ +i,()=>{let t=+i==1,e=i<0,n=!t&&i>0;return bn(_s(384,384,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o),l=(c,h,f,u,d)=>{let g=s.createRadialGradient(c,h,0,c,h,f);g.addColorStop(0,`rgba(${u},${d})`),g.addColorStop(.55,`rgba(${u},${d*.55})`),g.addColorStop(1,`rgba(${u},0)`),s.fillStyle=g,s.fillRect(c-f,h-f,f*2,f*2)};if((t?["#141d3b","#2f3c66","#4b4f78"]:n?["#8f8fc0","#f0a98a","#ffd699"]:e?["#a9cfee","#f3dcd0","#ffeec2"]:["#6fb4e6","#a9d6f0","#e6f3f6"]).forEach((c,h)=>a.addColorStop(h/2,c)),s.fillStyle=a,s.fillRect(0,0,r,o),t){for(let c=0;c<46;c++)l(Xe()*r,Xe()*o*.7,1.5+Xe()*2.5,"255,246,220",.5+Xe()*.5);l(270,86,70,"255,240,200",.35),s.fillStyle="#fff3cf",s.beginPath(),s.arc(270,86,20,0,7),s.fill()}else if(n){l(268,250,120,"255,236,180",.75),l(268,250,34,"255,250,225",1);for(let[c,h,f]of[[70,110,40],[120,100,52],[176,112,36],[290,70,34],[330,78,42]])l(c,h,f,"255,196,170",.7)}else if(e){l(120,196,150,"255,240,190",.9),l(120,196,40,"255,253,236",1);for(let[c,h,f]of[[236,92,38],[278,82,48],[326,96,36],[60,70,30],[96,62,34]])l(c,h,f,"255,246,240",.8)}else for(let[c,h,f]of[[70,96,46],[112,84,58],[158,100,44],[250,176,40],[292,166,54],[336,180,40]])l(c,h,f,"255,255,255",.85);for(let c=0;c<70;c++)l(Xe()*r,o-Xe()*Xe()*120+6,14+Xe()*22,t?"24,38,44":e?["142,168,104","168,186,120","120,150,92"][Xe()*3|0]:n?["120,92,72","142,108,74","98,82,74"][Xe()*3|0]:["108,140,78","134,164,92","88,122,66"][Xe()*3|0],.5)}))});function ph(i){let t=_s(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,205,130,.55)"),s.addColorStop(.35,"rgba(255,180,95,.2)"),s.addColorStop(1,"rgba(255,170,80,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}),e=new er(new ls({map:bn(t),blending:rs,depthWrite:!1,transparent:!0}));return e.scale.setScalar(i),e}var{sin:ei,cos:Sn,PI:an,round:kf,max:Vf}=Math,Hf=({desk:i,flowers:t,put:e,box:n,turn:s,tube:r,ball:o,star:a,mat:l,col:c,tex:h,cup1:f,lampOn:u,hang:d,picture:g})=>{let y="#f2a3ae",m="#fff3dd",p="#a5d6cb",w="#834e34",x=()=>l("bis",()=>{let P=bn(dh());return{map:P,bumpMap:P,bumpScale:1.2,roughness:.82,userData:{uv:[1.1,1.1]}}}),_=()=>c(w,.36),L=()=>c("#653b28",.6),E=()=>c(y,.7),R=()=>c(m,.55),z=()=>c(p,.5),T=()=>c("#a8662f",.95),b=(P,k,q,K,J=.17,et=[],V=.022)=>{let Y=new ci,C=P/2-V,G=k/2-V,X=Vf(2,kf(P/J)),ut=Vf(2,kf(k/J)),Q=J*.16,Rt=0,Mt=(ft,pt,lt,It,Et)=>{let Ut=(lt-ft)/Et,Ft=(It-pt)/Et,wt=Math.hypot(Ut,Ft),Vt=Ft/wt*Q*2,Xt=-Ut/wt*Q*2;for(let $t=0;$t<Et;$t++){let zt=ft+Ut*$t,jt=pt+Ft*$t;Rt++||Y.moveTo(zt,jt),Y.quadraticCurveTo(zt+Ut/2+Vt,jt+Ft/2+Xt,zt+Ut,jt+Ft)}},A=C-Q,M=G-Q;Mt(-A,-M,A,-M,X),Mt(A,-M,A,M,ut),Mt(A,M,-A,M,X),Mt(-A,M,-A,-M,ut);for(let[ft,pt,lt,It]of et){let Et=new nr;Et.moveTo(ft,pt),Et.lineTo(ft,It),Et.lineTo(lt,It),Et.lineTo(lt,pt),Et.closePath(),Y.holes.push(Et)}let tt=new Ti(Y,{depth:q-V*2,bevelEnabled:!0,bevelSize:V,bevelThickness:V,bevelSegments:3,curveSegments:6});return tt.translate(0,0,-(q-V*2)/2),new Pt(tt,K)},U=(P,k,q,K=22,J=.02)=>{let et=new ci,V=K*8;for(let C=0;C<=V;C++){let G=C/V*2*an,X=(P-J)*(1-.035*(1-Math.abs(Sn(G*K/2))));C?et.lineTo(Sn(G)*X,ei(G)*X):et.moveTo(Sn(G)*X,ei(G)*X)}let Y=new Ti(et,{depth:k-J*2,bevelEnabled:!0,bevelSize:J,bevelThickness:J,bevelSegments:3});return Y.translate(0,0,J),Y.rotateX(-an/2),new Pt(Y,q)},$=(P,k,q,K=.013)=>{for(let J of k){let et=o(K,T(),8);et.scale.set(...q),e(P,et,...J,{ns:1})}},W=(P,k,q=R(),K=7,J=.13)=>{let et=s([[0,0],[P*.82,0,P*.1],[P,k*.13,P*.2],[P*.86,k*.36,P*.2],[P*.58,k*.6,P*.1],[P*.24,k*.86,P*.1],[P*.05,k,P*.02],[0,k]],q,56),V=et.geometry.attributes.position;for(let Y=0;Y<V.count;Y++){let C=V.getX(Y),G=V.getY(Y),X=V.getZ(Y),ut=G/k,Q=1+J*Math.min(1,ut*6)*Sn(K*(Math.atan2(X,C)+ut*2.1));V.setXYZ(Y,C*Q,G,X*Q)}return et.geometry.computeVertexNormals(),et},v=(P,k,q=22,K=.045)=>{let J=s(P,k,q*4),et=J.geometry.attributes.position;for(let V=0;V<et.count;V++){let Y=et.getX(V),C=et.getZ(V),G=1+K*Sn(q*Math.atan2(C,Y));et.setX(V,Y*G),et.setZ(V,C*G)}return J.geometry.computeVertexNormals(),J},D=(P,k,q,K,J)=>l("st"+P,()=>({roughness:.35,map:h(128,128,(et,V,Y)=>{et.fillStyle=k,et.fillRect(0,0,V,Y),et.fillStyle=q;for(let C of[-V,0,V])et.beginPath(),et.moveTo(C,0),et.lineTo(C+V/2,0),et.lineTo(C+V*1.5,Y),et.lineTo(C+V,Y),et.fill()},K,J)})),N=(P,k,q,K,J)=>l("sw"+P,()=>({roughness:.32,map:h(256,256,(et,V)=>{et.fillStyle=k,et.fillRect(0,0,V,V),et.fillStyle=q;for(let Y=0;Y<K;Y++){et.beginPath();for(let C of[0,1])for(let G=0;G<=60;G++){let X=(C?60-G:G)/60,ut=(Y+C*.5)/K*2*an+X*J*2*an;et.lineTo(128+Sn(ut)*X*132,128+ei(ut)*X*132)}et.fill()}})})),H=P=>{let k=P.geometry.attributes.uv,q=P.geometry.attributes.position;P.geometry.computeBoundingBox();let K=P.geometry.boundingBox,J=K.max.x-K.min.x,et=K.max.z-K.min.z;for(let V=0;V<k.count;V++)k.setXY(V,(q.getX(V)-K.min.x)/J,(q.getZ(V)-K.min.z)/et);return P},F=(P,k,q,K,J,et,V=0)=>{let Y=new Dt;Y.position.set(k,q,K),Y.rotation.y=V,Y.scale.setScalar(J);for(let G of[-1,1]){let X=o(1,et,14);X.scale.set(.52,.34,.17),e(Y,X,G*.5,.06,0,{r:[0,0,G*.35]});let ut=n(.17,.62,.08,.04,et);e(Y,ut,G*.24,-.42,0,{r:[0,0,G*.36]})}let C=o(.2,et,12);e(Y,C,0,0,.06),P.add(Y)},it=(P,k,q,K,J,et,V,Y=R())=>{let C=c(V,.7);e(P,s([[0,0],[J*.8,0,J*.2],[J,et*.2,J*.12],[J*.96,et*.36],[0,et*.36]],C,36),k,q,K),e(P,s([[0,et*.34],[J*.93,et*.34,J*.03],[J*.93,et*.6,J*.03],[0,et*.6]],Y,36),k,q,K),e(P,s([[0,et*.58],[J*.96,et*.58],[J,et*.74,J*.12],[J*.8,et,J*.3],[0,et]],C,36),k,q,K)},gt=(P,k,q,K,J,et)=>{e(P,v([[0,0],[J*.62,0,J*.05],[J*.86,J*.95],[0,J*.95]],c(et,.7),16,.06),k,q,K),e(P,W(J*.98,J*1.25),k,q+J*.88,K),[["#e8697f",.5,.9],[p,.45,3],["#f4c65a",.75,5]].forEach(([V,Y,C])=>e(P,o(J*.07,c(V,.4),8),k+Sn(C)*J*(1.02-Y),q+J*(.95+Y),K+ei(C)*J*(1.02-Y),{ns:1}))},ct=()=>l("glass",()=>({color:16777215,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1,side:Te})),_t=(P,k,q,K,J)=>{[[-.05,.045,.02,"#f4a7b4"],[.05,.045,.03,"#f8d774"],[0,.045,-.05,p],[0,.115,.045,"#f8d774"],[-.055,.115,-.02,p],[.055,.12,-.02,"#f4a7b4"],[0,.05,.075,"#fbeedd"]].forEach(([V,Y,C,G],X)=>{let ut=a(.047,.022,c(G,.45));e(P,ut,k+V*J,q+Y*J,K+C*J,{r:[X*.7,X*1.1,X*.5],ns:1}),ut.scale.setScalar(J)});let et=s([[.085,0,.02],[.125,.05,.05],[.125,.15,.05],[.088,.195,.01],[.095,.21]].map(V=>V.map(Y=>Y*J)),ct(),32);e(P,et,k,q,K,{ns:1}),et.receiveShadow=!1,et.renderOrder=3,e(P,s([[0,.2],[.102,.2,.006],[.102,.222,.01],[.05,.245,.01],[0,.247]].map(V=>V.map(Y=>Y*J)),c("#dfe7e6",.25),28),k,q,K),e(P,o(.026*J,c("#dfe7e6",.25),12),k,q+.265*J,K)},Ct=(P,k,q,K,J)=>{let et=o(1,c("#d9363c",.3),14);et.scale.set(J*.82,J*1.05,J*.82),e(P,et,k,q,K)},ht=(P,k,q,K,J,et,V,Y)=>{e(P,n(k,q,K,.014,_()),J,et,V);let C=q>k,G=(C?q:k)/Y;for(let X=0;X<Y;X++){let ut=-(C?q:k)/2+G*(X+.5);e(P,n((C?k:G)-.026,(C?G:q)-.026,.03,.014,_()),J+(C?0:ut),et+(C?ut:0),V+K/2)}},bt={sofa(){let P=new Dt;P.add(ue(2.3,.95,!1,.6));for(let K of[-.85,.85])for(let J of[-.3,.3])e(P,n(.15,.13,.15,.03,_()),K,.065,J);e(P,n(2.1,.12,.88,.045,x()),0,.17,0);let k=b(2,.9,.24,x(),.19);e(P,k,0,.68,-.3,{r:[-.1,0,0]});let q=new Dt;q.position.set(0,.68,-.3),q.rotation.x=-.1;for(let K of[.2,.32])for(let J=-3;J<=3;J++)$(q,[[J*.24+(K>.3?0:.12)*(J<3?1:0),K,.118]],[1,1,.35],.016);P.add(q);for(let K of[-1,1]){let J=s([[0,-.45],[.2,-.45,.03],[.2,.45,.03],[0,.45]],E(),40);J.scale.set(1,1,1.24),e(P,J,K*1,.475,.02,{r:[an/2,0,0]});for(let et of[-1,1]){let V=s([[0,0],[.178,0],[.17,.012],[0,.016]],N("roll",y,m,1,2.1),40);H(V),V.scale.set(1,1,1.24),e(P,V,K*1,.475,.02+et*.449,{r:[et*an/2,0,0],ns:1})}}for(let K of[-.4,.4])e(P,n(.79,.2,.68,.085,E()),K,.37,.1);e(P,n(1.56,.05,.6,.02,R()),0,.265,.12);for(let K of[-1,1]){let J=W(.235,.33);J.scale.z=.72,e(P,J,K*.56,.455,-0,{r:[-.1,K*.4,0]})}return P},table(){let P=new Dt;P.add(ue(.68,.68,!0,.55));let k=s([[0,0],[.32,0,.03],[.34,.045,.03],[.29,.1,.05],[0,.115]],l("mintw",()=>({roughness:.4,map:h(256,256,(q,K)=>{for(let J=0;J<12;J++)q.fillStyle=J&1?m:p,q.beginPath(),q.moveTo(128,128),q.arc(128,128,190,J/12*2*an,(J+1)/12*2*an),q.fill()})})),56);return H(k),e(P,k,0,0,0),e(P,s([[0,.1],[.088,.1],[.088,.54],[0,.54]],D("cane",m,"#ee8d9b",2,1.6),36),0,0,0),e(P,U(.57,.075,x(),26),0,.535,0),$(P,[[0,0],...Array.from({length:6},(q,K)=>[Sn(K*an/3)*.21,ei(K*an/3)*.21]),...Array.from({length:10},(q,K)=>[Sn(K*an/5+.3)*.41,ei(K*an/5+.3)*.41])].map(([q,K])=>[q,.609,K]),[1,.35,1],.014),P},snack(){let P=new Dt;e(P,s([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],z()),0,0,0);let k=new Dt;k.userData.live=!0,bt.mug(k),k.position.set(-.1,.018,.02),P.add(k),P.userData.cup=k,e(P,v([[0,0],[.074,0,.01],[.104,.062,.006],[.094,.066],[0,.055]],x(),20,.05),.115,.018,0),e(P,s([[0,0],[.088,0,.01],[.06,.03,.02],[0,.035]],R(),28),.115,.072,0);for(let q=0;q<5;q++){let K=q/5*2*an+.3;Ct(P,.115+Sn(K)*.052,.115,ei(K)*.052,.036)}return e(P,W(.036,.06,R(),6),.115,.125,0),P},mug(P,k=0){e(P,s([[0,0],[.058,0,.015],[.08,.03,.03],[.08,.125,.008],[.069,.125,.008],[.064,.1],[0,.1]],z(),32),0,k,0),e(P,new Pt(new Qe(.037,.012,8,20),z()),.085,k+.065,0);let q=s([[0,.103],[.066,.103]],c("#5b3216",.3),24);q.material.side=Te,e(P,q,0,k,0,{ns:1});for(let[J,et,V]of[[-.02,.01,.4],[.024,-.012,1.2],[.012,.032,2]])e(P,n(.03,.022,.03,.009,c("#fffaf0",.8)),J,k+.108,et,{r:[0,V,0],ns:1});let K=new ci;K.moveTo(0,-.022),K.bezierCurveTo(-.045,.008,-.022,.036,0,.014),K.bezierCurveTo(.022,.036,.045,.008,0,-.022),e(P,new Pt(new Ti(K,{depth:.004,bevelEnabled:!1}),R()),0,k+.068,.0785,{ns:1})},shelf(){let P=new Dt,k=.98,q=1.95,K=.4;P.add(ue(1,.42,!1,.6)),e(P,n(k,q,.05,.02,L()),0,q/2+.08,-K/2+.03);for(let J of[-1,1])ht(P,.09,q,K-.02,J*(k/2-.045),q/2+.08,-.01,6);for(let J of[.13,.76,1.38,q+.04])ht(P,k-.18,.085,K-.02,0,J,-.01,3);for(let J of[-.36,.36])e(P,n(.13,.1,.22,.03,_()),J,.05,.03);return _t(P,-.19,1.425,.02,1.35),_t(P,.19,1.425,.02,1.35),[[-.27,[y,y,y]],[0,["#f8e3ae","#f8e3ae"]],[.27,[p,p,p]]].forEach(([J,et])=>et.forEach((V,Y)=>it(P,J+(Y&1?.008:-.006),.805+Y*.108,.02,.115,.105,V))),gt(P,-.2,.175,.02,.155,y),gt(P,.2,.175,.02,.155,p),P},window(P){let k=new Dt,q=1.45,K=1.5,J=g(P,1)||null,et=new Pt(new nn(q-.1,K-.1),new ke({map:J||jr(!1),toneMapped:!1}));et.position.set(0,K/2,.012),k.add(et),bt.view(k,et,J),e(k,b(q+.1,K+.1,.13,x(),.15,[[-.595,-.61,-.035,-.035],[.035,-.61,.595,-.035],[-.595,.035,-.035,.61],[.035,.035,.595,.61]]),0,K/2,.055);for(let V=0;V<9;V++){let Y=-.62+V*.155;$(k,[[Y,.075,.122],[Y,K-.075,.122]],[1,1,.4],.012),V&&V<8&&$(k,[[-.66,K/2+Y,.122],[.66,K/2+Y,.122]],[1,1,.4],.012)}return e(k,n(q+.22,.045,.26,.018,x()),0,-.075,.1),e(k,n(q+.19,.035,.24,.014,E()),0,-.04,.1),e(k,n(q+.22,.045,.26,.018,x()),0,-.005,.1),k},view(P,k,q){P.userData.real=!0,P.userData.night=K=>{q?k.material.color.set(K===1?4872844:K>0?16763296:K<0?16772829:16777215):k.material.map=jr(K)}},frame(P){let k=new Dt,q=ue(.8,1,!1,.3,.09);q.rotation.set(0,0,0),q.position.set(.02,-.04,.004),k.add(q);let K=new Pt(new nn(.62,.82),new Nn({roughness:.9,map:g(P)}));K.position.z=.03,K.receiveShadow=!0,k.add(K);for(let J of[-1,1])ht(k,.115,1,.06,J*.3425,0,.035,4);for(let J of[-1,1])ht(k,.57,.115,.06,0,J*.4425,.035,3);return k},lamp(){let P=new Dt,k=c("#e9b04c",.35);P.add(ue(.4,.4,!0,.55,.14)),e(P,U(.215,.05,x(),14),0,0,0),$(P,[0,1,2,3,4,5].map(J=>[Sn(J*1.047)*.13,.049,ei(J*1.047)*.13]),[1,.35,1],.011),e(P,s([[0,.05],[.05,.05,.01],[.05,.1,.01],[.03,.12],[0,.12]],k,24),0,0,0),e(P,s([[0,.1],[.027,.1],[.027,1.42],[0,1.42]],_(),20),0,0,0);let q=v([[.275,1.37],[.255,1.41,.01],[.165,1.74,.02],[.15,1.74],[.24,1.41],[.262,1.37],[.275,1.37]],c("#f7a9b4",.8).clone(),18,.05);e(P,q,0,0,0),q.userData.live=!0,q.material.side=Te;let K=new Pt(new Qe(.272,.016,8,48),x());return e(P,K,0,1.375,0,{r:[an/2,0,0],ns:1}),e(P,W(.185,.19,R(),6,.1),0,1.715,0,{ns:1}),e(P,o(.05,c("#d9363c",.25),18),0,1.925,0,{ns:1}),e(P,r([[0,1.965,0],[.012,2.02,0],[.05,2.06,0]],.0065,L(),8),0,0,0,{ns:1}),e(P,r([[.16,1.4,.12],[.16,1.24,.12]],.005,k,2),0,0,0,{ns:1}),e(P,o(.02,k,12),.16,1.225,.12,{ns:1}),u(P,q,1),P},plant(){let P=new Dt;P.add(ue(.44,.44,!0,.6)),e(P,v([[0,0],[.155,0,.02],[.225,.36],[.2,.36],[0,.34]],E(),20,.05),0,0,0);for(let k=0;k<13;k++){let q=k/13*2*an,K=o(.052,R(),12);K.scale.y=.85,e(P,K,Sn(q)*.195,.375,ei(q)*.195)}e(P,s([[0,.36],[.17,.36],[.1,.385],[0,.39]],L(),28),0,0,0),F(P,0,.25,.235,.105,z());for(let[k,q,K,J,et,V,Y]of[[0,1.24,0,.215,y,m,"p"],[-.21,.92,.05,.145,p,m,"m"],[.21,.92,.05,.145,"#f3b25e",m,"o"]]){e(P,r([[k*.15,.36,K*.4],[k*.5,.36+(q-.36)*.5,K],[k,q,K]],.013,_(),12));let C=s([[0,-.032],[J*.8,-.03,.02],[J,0,.03],[J*.8,.03,.02],[0,.032]],N(Y,et,V,Y==="p"?5:4,.55),44);H(C),e(P,C,k,q,K,{r:[an/2,0,0]})}for(let k of[-1,1]){let q=o(1,z(),18);q.scale.set(.155,.022,.072),e(P,q,k*.165,.53,.07,{r:[.35,0,k*.55]})}return P},rug(){let P=new Dt,k=h(1024,1024,(et,V)=>{et.fillStyle="#fff4e6",et.fillRect(0,0,V,V);let Y=512;et.strokeStyle="#efa5ae",et.lineWidth=7,et.setLineDash([26,16]),et.beginPath(),et.arc(Y,Y,462,0,7),et.stroke(),et.setLineDash([]),et.save(),et.beginPath(),et.arc(Y,Y,428,0,7),et.clip(),et.fillStyle="#efb96f",et.fillRect(0,0,V,V);for(let C=0;C<14;C++)for(let G=0;G<14;G++){let X=C*76-20,ut=G*76-20,Q=et.createLinearGradient(X,ut,X+64,ut+64);Q.addColorStop(0,"#c98645"),Q.addColorStop(.35,"#dda058"),Q.addColorStop(1,"#e8b06a"),et.fillStyle=Q,et.beginPath(),et.roundRect(X+8,ut+8,60,60,10),et.fill()}et.restore(),et.strokeStyle="#c88543",et.lineWidth=10,et.beginPath(),et.arc(Y,Y,428,0,7),et.stroke()}),q=l("waffle",()=>({map:k,bumpMap:k,bumpScale:2.2,roughness:.9})),K=s([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],q,176);H(K);let J=K.geometry.attributes.position;for(let et=0;et<J.count;et++){let V=J.getX(et),Y=J.getZ(et);if(Math.hypot(V,Y)>.5){let G=1-.022*(1-Math.abs(Sn(Math.atan2(Y,V)*22)));J.setX(et,V*G),J.setZ(et,Y*G)}}return K.geometry.computeVertexNormals(),e(P,K,0,0,0,{ns:1}),K.scale.set(1.5,1,1.05),P.add(ue(3,2.1,!0,.4,.1)),P},trophy(){let P=new Dt,k=ue(1.5,.16,!1,.34,.12);k.rotation.set(0,0,0),k.position.set(0,-.05,.004),P.add(k),e(P,n(1.55,.034,.3,.012,x()),0,.026,.15),e(P,n(1.52,.03,.285,.012,E()),0,-.004,.15),e(P,n(1.55,.034,.3,.012,x()),0,-.034,.15);for(let q of[-.55,.55])e(P,n(.06,.14,.18,.02,_()),q,-.11,.1);return f(P,-.48,1.12),f(P,-.02,.82),_t(P,.48,.042,.16,1.25),P},mobile(){let P=D("bar",m,w,7,1),k=[[y,0],[m,1],[p,2]];return d(P,(q,K,J)=>{let et=k[J][0],V=c(et,.6);e(q,n(.052,K-.14,.01,.004,V),0,-(K-.14)/2,0),F(q,0,-K+.17,.028,.075,V),e(q,a(.155,.046,x()),0,-K,0),e(q,a(.128,.052,V),0,-K,.004);for(let Y=0;Y<5;Y++){let C=Y/5*2*an;e(q,o(.0095,c("#fffaf0",.5),8),ei(C)*.082,-K+Sn(C)*.082,.044,{ns:1})}})},cushion(P){it(P,-.24,.024,-.04,.31,.205,y),F(P,-.03999999999999998,.115,.19499999999999998,.085,z(),.7)},nook:["#f7d3d2","#fff4e6"],stool:[15901614,10868427],wall:()=>l("wallsw",()=>({roughness:.93,map:h(512,1024,(P,k,q)=>{let K=q*.7;P.fillStyle="#fdeeeb",P.fillRect(0,0,k,q),P.fillStyle="#fbe6e3",P.fillRect(0,0,k/2,q),P.fillStyle="#f1cdc7",P.fillRect(0,K,k,q-K),P.strokeStyle="#e2b2aa",P.lineWidth=5;for(let et of[0,1])P.beginPath(),P.roundRect(et*256+26,K+72,204,q-K-150,10),P.stroke();let J=(et,V)=>{P.fillStyle=V,P.beginPath(),P.moveTo(0,K-20+et),P.lineTo(k,K-20+et),P.lineTo(k,K+14+et);for(let Y=7;Y>=0;Y--)P.arc(Y*64+32,K+14+et,32,0,an);P.fill()};J(7,"rgba(150,80,70,.22)"),J(0,"#fff9ef")})})),floor:()=>l("floorsw",()=>{let P=dh(),k=h(1024,1024,(q,K,J)=>{let V=K/8;for(let Y=0;Y<8;Y++)for(let C=0;C<8;C++){let G=(Y*37+C*61)%7/7;q.drawImage(P,Y*53%116,C*71%116,140,140,Y*V,C*V,V,V),q.fillStyle="#fff0cc",q.globalAlpha=.3+G*.16,q.fillRect(Y*V,C*V,V,V),q.globalAlpha=1,q.strokeStyle="#c08345",q.lineWidth=5,q.strokeRect(Y*V,C*V,V,V),q.strokeStyle="rgba(255,236,190,.55)",q.lineWidth=2,q.strokeRect(Y*V+5,C*V+5,V-10,V-10),q.fillStyle="#b06f36";for(let X of[.3,.7])for(let ut of[.3,.7])q.beginPath(),q.arc((Y+X)*V,(C+ut)*V,4.5,0,7),q.fill()}});return{map:k,bumpMap:k,bumpScale:1,roughness:.72}}),skirt:_,stoolLeg:R,desk:()=>i({id:"sw",wood:x(),leg:D("cane",m,"#ee8d9b",2,1.6),body:c("#fbdfe2",.45),mic:z(),gold:E(),knob:c("#d9363c",.3),keys:["#f2b9c1","#fff3dd","#fffaf4"],mug:P=>bt.mug(P),screen(P,k,q){let K=P.createLinearGradient(0,0,0,q);K.addColorStop(0,"#fbd3dc"),K.addColorStop(1,"#fff3dd"),P.fillStyle=K,P.fillRect(0,0,k,q);let J=(et,V,Y,C,G)=>{P.fillStyle=et,P.beginPath(),P.ellipse(V,Y,C,G,0,0,7),P.fill()};J("#a5d6cb",110,250,190,84),J("#f2a3ae",310,256,170,74);for(let[et,V,Y]of[[250,62,1],[322,40,.7]])J("#fff",et,V,28*Y,18*Y),J("#fff",et+24*Y,V+5*Y,20*Y,13*Y),J("#fff",et-24*Y,V+6*Y,18*Y,12*Y);P.fillStyle="rgba(255,255,255,.9)",P.beginPath(),P.roundRect(22,24,112,120,12),P.fill(),["#f2a3ae","#7cc3b4","#f4c65a","#f2a3ae"].forEach((et,V)=>{P.fillStyle=et,P.beginPath(),P.roundRect(36,42+V*25,[84,60,74,48][V],9,4),P.fill()})}}),chair(){let P=new Dt,k=R();P.add(ue(.44,.44,!0,.5,.16));for(let J of[-1,1])for(let et of[-1,1])e(P,r([[J*.2,0,et*.2],[J*.15,.36,et*.15]],.023,k,4));it(P,0,.335,0,.238,.177,y);for(let J of[-.1,.1])e(P,r([[J,.42,.19],[J*1.1,.66,.245]],.018,k,4));let q=new ci;q.moveTo(0,-.15),q.bezierCurveTo(-.1,-.07,-.215,0,-.215,.095),q.bezierCurveTo(-.215,.2,-.06,.215,0,.115),q.bezierCurveTo(.06,.215,.215,.2,.215,.095),q.bezierCurveTo(.215,0,.1,-.07,0,-.15);let K=new Ti(q,{depth:.03,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:4,curveSegments:16});return K.translate(0,0,-.015),e(P,new Pt(K,E()),0,.735,.255,{r:[.16,0,0]}),P},chest(){let P=new Dt,k=1.42,q=.5,K=.42;P.add(ue(k,K,!1,.6));for(let V of[-1,1])for(let Y of[-1,1])e(P,s([[0,0],[.036,0,.01],[.05,.13],[0,.13]],E(),16),V*(k/2-.1),0,Y*(K/2-.08));e(P,n(k,q,K,.05,L()),0,.12+q/2,0),e(P,n(k+.05,.075,K+.05,.035,R()),0,.12+q+.002,0);for(let V=0;V<9;V++){let Y=[.05,.085,.06,.1,.055,.08,.11,.06,.09][V],C=o(1,R(),14);C.scale.set(.07,Y,.028),e(P,C,-.62+V*.155,.12+q-.03,K/2+.012)}for(let V of[-1,1])for(let Y of[0,1]){let C=V*(k/4-.005),G=.12+q*(.24+Y*.42);for(let X of[-1,0,1])e(P,n(.198,.165,.03,.016,_()),C+X*.206,G,K/2+.004);e(P,o(.03,c("#d9363c",.3),14),C,G,K/2+.04)}let J=.12+q+.04;_t(P,-.46,J,.02,1.15),gt(P,-.18,J,.05,.075,p);let et=new Dt;return et.position.set(.42,J,.02),et.rotation.y=.35,e(et,n(.26,.15,.22,.016,E()),0,.075,0),e(et,n(.045,.156,.226,.008,R()),0,.077,0),e(et,n(.266,.156,.045,.008,R()),0,.077,0),F(et,0,.185,0,.075,R()),P.add(et),P},flowers:()=>t({wood:x(),soil:L(),bloom(P){[[-.33,.02,.36,y,0],[-.22,-.06,.47,"#f8d774",.5],[-.12,.05,.31,p,.2],[0,-.04,.44,y,.9],[.11,.05,.33,"#f8d774",.4],[.22,-.05,.48,p,.7],[.33,.03,.35,y,.1]].forEach(([k,q,K,J,et],V)=>{let Y=K*.74,C=new Dt;C.position.set(k,.19,q),C.rotation.set(.05*Sn(V*2),et*.5-.2,.06*ei(V*3)),e(C,r([[0,0,0],[0,Y*.5,0],[0,Y,0]],.009,c("#fffaf0",.4),3));let G=s([[0,-.018],[.082,-.018,.016],[.082,.018,.016],[0,.018]],N("lol"+J.slice(1),J,m,1,2.4),34);H(G),e(C,G,0,Y+.05,0,{r:[an/2,0,0]}),P.add(C)});for(let[k,q]of[[-.27,.08],[.05,.09],[.28,.09],[-.05,-.09]])e(P,W(.05,.062),k,.2,q)}}),yarn(){let P=new Dt,k=[[-.075,.075,.05,y],[.085,.075,.03,"#f8d774"],[0,.075,-.09,p],[-.02,.075,.11,m],[-.09,.175,-.03,"#f8d774"],[.05,.18,.08,y],[.07,.185,-.06,m],[-.04,.19,.075,p],[0,.275,0,y],[.09,.28,.03,p],[-.085,.275,.03,m]];return P.add(ue(.42,.42,!0,.55,.14)),k.forEach(([q,K,J,et],V)=>{let Y=o(.056,N("cd"+et.slice(1),et,"#fffaf0",5,.35),20);e(P,Y,q,K,J,{r:[V,V*.7,V*1.3]})}),e(P,s([[0,.004],[.165,.004,.03],[.195,.06,.04],[.195,.28,.05],[.145,.345,.03],[.145,.37]],ct(),44),0,0,0,{ns:1}),e(P,s([[0,.36],[.165,.36,.012],[.165,.41,.02],[0,.42]],E(),40),0,0,0),e(P,o(.034,R(),16),0,.445,0),F(P,0,.335,.155,.085,z()),P}};return bt};var{sin:Sa,cos:wa,PI:ni}=Math,Gf=({desk:i,flowers:t,sprig:e,flower:n,put:s,box:r,turn:o,tube:a,ball:l,star:c,pad:h,mat:f,col:u,tex:d,cup1:g,lampOn:y,hang:m,plant:p,leafTex:w,window:x,frame:_})=>{let L=()=>u("#3a3a44",.46),E=()=>u("#2b2b33",.6),R=()=>u("#d8dbe2",.6),z=()=>f("steel",()=>({color:14014946,roughness:.3,metalness:.45,emissive:3949136,emissiveIntensity:.25})),T=()=>f("skin",()=>({color:4408142,roughness:.4,bumpScale:.5,bumpMap:d(256,256,(v,D,N)=>{v.fillStyle="#808080",v.fillRect(0,0,D,N);let H=9,F=()=>(H=H*16807%2147483647)/2147483647;for(let it=0;it<900;it++){v.strokeStyle=F()<.5?"#6a6a6a":"#989898",v.lineWidth=1.2,v.beginPath();let gt=F()*D,ct=F()*N,_t=F()*7;v.moveTo(gt,ct),v.quadraticCurveTo(gt+wa(_t)*8,ct+Sa(_t)*8,gt+wa(_t+.8)*16,ct+Sa(_t+.8)*16),v.stroke()}}),userData:{uv:[.5,.5]}})),b=v=>{let D=v.geometry.attributes.position,N=v.geometry.attributes.uv;v.geometry.computeBoundingBox();let H=v.geometry.boundingBox;for(let F=0;F<N.count;F++)N.setXY(F,(D.getX(F)-H.min.x)/(H.max.x-H.min.x),(D.getY(F)-H.min.y)/(H.max.y-H.min.y));return v},U=(v,D,N,H,F,it,gt)=>{let ct=new ci;ct.moveTo(0,0),ct.absarc(0,0,F,-.42,.42,!1),ct.closePath();let _t=new Ti(ct,{depth:it-.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2});_t.rotateX(-ni/2),s(v,new Pt(_t,u(gt,.75)),D,N+.004,H,{r:[0,-.5,0]})},$=(v,D,N,H,F,it,gt)=>s(v,o([[0,-it/2],[F,-it/2,it*.3],[F,it/2,it*.3],[0,it/2]],gt,40),D,N,H,{r:[ni/2,0,0]}),W={sofa(){let v=new Dt,D=T();v.add(ue(2.3,.95,!1,.6));for(let N of[-.86,.86])for(let H of[-.3,.3])s(v,o([[0,0],[.045,0,.01],[.045,.13],[0,.13]],z(),20),N,0,H);s(v,r(2.08,.13,.88,.05,D),0,.18,0),s(v,r(2,.84,.28,.13,D),0,.65,-.31,{r:[-.1,0,0]});for(let N of[-1.02,1.02])s(v,r(.32,.5,.9,.12,D),N,.43,.02);for(let N of[-.43,.43])s(v,r(.84,.2,.68,.075,D),N,.37,.1),s(v,r(.8,.4,.15,.07,D),N,.68,-.13,{r:[-.18,0,0]});for(let N of[-1,1])s(v,h(.4,.36,.17,N<0?Ge.cloth(13225172):Ge.cloth(3819120)),N*.72,.67,.07,{r:[-.24,-N*.25,-N*.12]});return v},table(){let v=new Dt;return v.add(ue(.72,.72,!0,.55)),s(v,o([[0,0],[.35,0,.01],[.35,.025,.01],[.12,.055,.05],[.052,.09,.03],[.052,.535],[0,.535]],z(),44),0,0,0),s(v,o([[0,.53],[.555,.53,.02],[.57,.57,.02],[.555,.61,.015],[0,.61]],L(),60),0,0,0),v},snack(){let v=new Dt;s(v,o([[0,0],[.17,0,.02],[.27,.03,.01],[.26,.037,.01],[.16,.015],[0,.015]],u("#4b4b56",.4)),0,0,0);let D=new Dt;return D.userData.live=!0,W.mug(D),D.position.set(-.1,.018,.03),v.add(D),v.userData.cup=D,U(v,.01,.016,-.01,.22,.022,"#c08a4c"),U(v,.01,.038,-.01,.215,.085,"#fbeed2"),U(v,.01,.122,-.01,.217,.014,"#d9984a"),v},mug(v,D=0){let N=u("#33333c",.35);s(v,o([[0,0],[.066,0,.012],[.07,.135,.006],[.06,.135,.006],[.058,.11],[0,.11]],N,32),0,D,0),s(v,new Pt(new Qe(.038,.011,8,22),N),.078,D+.068,0);let H=o([[0,.113],[.06,.113]],u("#5b3216",.3),24);H.material.side=Te,s(v,H,0,D,0,{ns:1})},shelf(){let v=new Dt,D=.98,N=1.95,H=.4,F=L();v.add(ue(1,.42,!1,.6)),s(v,r(D-.04,N-.04,.03,.01,E()),0,N/2+.08,-H/2+.02);for(let _t of[-1,1])for(let Ct of[-1,1])s(v,r(.07,N,.07,.016,F),_t*(D/2-.035),N/2+.08,Ct*(H/2-.035));for(let _t of[.12,.76,1.38,N+.05])s(v,r(D,.065,H,.02,F),0,_t,0);for(let _t of[-.4,.4])s(v,r(.11,.09,.2,.02,E()),_t,.045,.05);let it=-.38;for(let[_t,Ct,ht]of[[.055,.42,"#3a4670"],[.05,.44,"#e9e2d2"],[.06,.41,"#3a4670"],[.05,.43,"#7d8290"],[.055,.42,"#2f3a5e"]])s(v,r(_t,Ct,.25,.008,u(ht,.7)),it+_t/2,1.412+Ct/2,0),it+=_t+.004;s(v,r(.4,.4,.02,.006,u("#e9e2d2",.7)),.19,1.625,-.02,{r:[-.12,0,0]});let gt=new Dt;gt.position.set(.21,1.615,.035),gt.rotation.x=-.12,$(gt,0,0,0,.19,.012,u("#26262d",.28));for(let _t of[.09,.12,.15])s(gt,new Pt(new Qe(_t,.0016,4,48),u("#5b5b68",.3)),0,0,.007,{ns:1});$(gt,0,0,.004,.062,.012,u("#8fc3e0",.5)),$(gt,0,0,.008,.012,.012,R()),v.add(gt);let ct=new Dt;ct.position.set(0,.8,.03),s(ct,new Pt(new Qe(.185,.024,12,40,ni),F),0,.215,0),s(ct,new Pt(new Qe(.16,.014,10,40,ni),z()),0,.215,0);for(let _t of[-1,1]){s(ct,r(.035,.12,.05,.012,z()),_t*.182,.195,0);let Ct=new Dt;Ct.position.set(_t*.175,.125,0),Ct.rotation.z=_t*.12,s(Ct,o([[0,-.045],[.092,-.045,.02],[.102,.005,.02],[.08,.045,.02],[0,.045]],F,32),0,0,0,{r:[0,0,-_t*ni/2]}),s(Ct,new Pt(new Qe(.07,.03,10,32),E()),-_t*.045,0,0,{r:[0,ni/2,0]}),ct.add(Ct)}v.add(ct);for(let _t of[-1,1]){let Ct=new Dt;Ct.position.set(_t*.205,.155,.02),s(Ct,r(.33,.5,.27,.025,E()),0,.25,0),$(Ct,0,.17,.135,.115,.02,F),$(Ct,0,.17,.146,.092,.012,R()),$(Ct,0,.17,.154,.04,.022,E()),$(Ct,0,.38,.135,.055,.02,F),$(Ct,0,.38,.146,.034,.014,z()),s(Ct,l(.009,u("#9fe0ff",.3),8),.12,.045,.137,{ns:1}),v.add(Ct)}return v},window:v=>x(v,L()),frame:v=>_(v,z()),lamp(){let v=new Dt;v.add(ue(.4,.4,!0,.55,.14)),s(v,o([[0,0],[.2,0,.01],[.2,.035,.015],[.04,.055,.02],[0,.055]],z(),40),0,0,0),s(v,o([[0,.05],[.022,.05],[.022,1.76],[0,1.76]],L(),20),0,0,0);let D=o([[.262,1.385],[.248,1.79]],u("#30303a",.5),44);D.material.side=Te,s(v,D,0,0,0,{ns:1});for(let[H,F]of[[.262,1.385],[.248,1.79]])s(v,new Pt(new Qe(H,.007,8,48),z()),0,F,0,{r:[ni/2,0,0],ns:1});let N=o([[.252,1.39],[.239,1.785]],u("#e8f2f8",.7).clone(),44);return N.material.side=Te,s(v,N,0,0,0),N.userData.live=!0,y(v,N,1,16768180),v},plant:()=>p({leaf:()=>f("leafs",()=>({map:w("#77838f","#a9b4bd"),roughness:.55})),pot(v){let D=f("conc",()=>({roughness:.92,map:d(128,128,(N,H,F)=>{N.fillStyle="#b9bcc2",N.fillRect(0,0,H,F);let it=5,gt=()=>(it=it*16807%2147483647)/2147483647;for(let ct=0;ct<160;ct++)N.fillStyle=gt()<.5?"#a2a5ac":"#cdd0d5",N.beginPath(),N.arc(gt()*H,gt()*F,.8+gt()*2.4,0,7),N.fill()})}));s(v,r(.42,.4,.42,.03,D),0,.2,0),s(v,r(.34,.02,.34,.005,u("#4a3b34",1)),0,.402,0,{ns:1})}}),rug(){let v=new Dt,D=d(1024,1024,(it,gt)=>{it.fillStyle="#4a4a55",it.fillRect(0,0,gt,gt);let ct=3,_t=()=>(ct=ct*16807%2147483647)/2147483647;for(let Ct=0;Ct<26e3;Ct++)it.fillStyle=_t()<.5?"#42424c":"#565663",it.fillRect(_t()*gt,_t()*gt,3,3);it.strokeStyle="#eceef2",it.lineWidth=15,it.beginPath(),it.arc(512,512,440,0,7),it.stroke()}),N=o([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],f("rugs",()=>({map:D,bumpMap:D,bumpScale:1,roughness:1})),72),H=N.geometry.attributes.uv,F=N.geometry.attributes.position;for(let it=0;it<H.count;it++)H.setXY(it,.5+F.getX(it)/2,.5+F.getZ(it)/2);return s(v,N,0,0,0,{ns:1}),N.scale.set(1.5,1,1.05),v.add(ue(3,2.1,!0,.4,.1)),v},trophy(){let v=new Dt,D=ue(1.5,.16,!1,.34,.12);D.rotation.set(0,0,0),D.position.set(0,-.05,.004),v.add(D),s(v,r(1.55,.085,.3,.025,L()),0,0,.15);for(let H of[-.55,.55])s(v,r(.04,.14,.18,.01,z()),H,-.1,.1);g(v,-.48,1.12,z(),E()),g(v,-.02,.82,z(),E());let N=new Dt;N.position.set(.48,.042,.16),s(N,o([[0,0],[.075,0,.01],[.075,.035,.015],[.02,.055,.01],[.016,.11],[0,.11]],E(),32),0,0,0),s(N,o([[0,.1],[.03,.1],[.075,.135,.04],[.085,.22],[.07,.315,.05],[.02,.35,.02],[0,.35]],z(),36),0,0,0);for(let H of[.165,.2,.235,.27])s(N,r(.115,.013,.03,.005,E()),0,H,.062,{ns:1});s(N,r(.016,.21,.02,.006,z()),0,.225,.083);for(let H of[-1,1])s(N,l(.017,z(),12),H*.09,.19,0);return v.add(N),v},mobile:()=>m(L(),(v,D)=>{s(v,a([[0,0,0],[0,-D+.13,0]],.005,E(),2)),s(v,c(.155,.06,z()),0,-D,0)}),cushion(v){let D=h(.66,.46,.25,f("navy",()=>({roughness:.75,map:d(256,192,(N,H,F)=>{N.fillStyle="#3a4670",N.fillRect(0,0,H,F),N.strokeStyle="#d5d9e2",N.lineWidth=17,N.beginPath(),N.moveTo(-10,F*.92),N.lineTo(H+10,F*.14),N.stroke()})})));b(D),s(v,D,-.24,.145,-.04,{r:[-ni/2,0,.35]})},nook:[13883101,4408142],stool:[4408142,13225172],wall:()=>f("wallst",()=>({roughness:.93,map:d(512,1024,(v,D,N)=>{let H=N*.7;v.fillStyle="#e3e5ea",v.fillRect(0,0,D,N),v.fillStyle="#dadde3",v.fillRect(0,0,D/2,N),v.fillStyle="#b4b9c3",v.fillRect(0,H,D,N-H),v.strokeStyle="#9aa0ac",v.lineWidth=5;for(let F of[0,1])v.beginPath(),v.roundRect(F*256+26,H+52,204,N-H-130,8),v.stroke();v.fillStyle="#4a4e58",v.fillRect(0,H-10,D,22)})})),floor:()=>f("floorst",()=>{let v=d(1024,1024,(D,N,H)=>{let F=11,it=()=>(F=F*16807%2147483647)/2147483647,gt=12,ct=H/gt;for(let _t=0;_t<gt;_t++){let Ct=it()*N,ht=N*(.4+it()*.2);for(let[bt,P]of[[Ct,ht],[Ct+ht,N-ht]]){let k=134+(it()*22|0);for(let q of[bt%N,bt%N-N])D.fillStyle=`rgb(${k},${k},${k+6})`,D.fillRect(q,_t*ct,P,ct),D.strokeStyle="#6d6d75",D.lineWidth=3,D.strokeRect(q,_t*ct,P,ct)}for(let bt=0;bt<16;bt++){D.strokeStyle="rgba(90,90,98,.20)",D.lineWidth=1.5;let P=_t*ct+it()*ct,k=it()*N;D.beginPath(),D.moveTo(k,P),D.lineTo(k+60+it()*200,P),D.stroke()}}});return{map:v,bumpMap:v,bumpScale:.8,roughness:.55}}),skirt:L,stoolLeg:z,desk:()=>i({id:"st",wood:L(),leg:z(),body:u("#30303a",.45),mic:E(),gold:z(),knob:z(),keys:["#24242b","#8fc3e0","#4b4b57"],mug:v=>W.mug(v),screen(v,D,N){v.fillStyle="#1c2440",v.fillRect(0,0,D,N),v.fillStyle="#2a3558",v.fillRect(0,0,D,26),v.fillRect(0,0,58,N),["#8fc3e0","#e9e2d2","#8fc3e0"].forEach((H,F)=>{let it=62+F*58;v.fillStyle="#243056",v.fillRect(64,it-24,D-70,48),v.fillStyle=H;for(let gt=0;gt<48;gt++){let ct=4+Math.abs(Sa(gt*.55+F*2)*wa(gt*.21+F))*36;v.fillRect(70+gt*6.4,it-ct/2,3.4,ct)}v.beginPath(),v.arc(29,it,11,0,7),v.fill()}),v.fillStyle="#ff8f8f",v.fillRect(214,26,3,N),v.beginPath(),v.arc(D-20,13,6,0,7),v.fill()}}),chair(){let v=new Dt,D=T();v.add(ue(.5,.5,!0,.5,.16));for(let N=0;N<5;N++){let H=N/5*2*ni+ni/2,F=Sa(H),it=wa(H);s(v,a([[0,.095,0],[F*.12,.085,it*.12],[F*.235,.062,it*.235]],.017,z(),4)),s(v,l(.028,E(),12),F*.235,.028,it*.235)}return s(v,o([[0,.07],[.034,.07],[.03,.37],[0,.37]],z(),20),0,0,0),s(v,r(.47,.115,.46,.05,D),0,.448,-.01),s(v,r(.43,.4,.085,.04,D),0,.74,.245,{r:[.14,0,0]}),s(v,r(.1,.34,.03,.012,z()),0,.6,.262,{r:[.14,0,0]}),s(v,r(.3,.085,.05,.022,u("#3a4670",.6)),0,.875,.232,{r:[.14,0,0]}),v},chest(){let v=new Dt,D=1.42,N=.5,H=.42,F=L(),it=.12+N+.04;v.add(ue(D,H,!1,.6));for(let Ct of[-1,1])for(let ht of[-1,1])s(v,o([[0,0],[.022,0,.008],[.022,.14],[0,.14]],z(),16),Ct*(D/2-.1),0,ht*(H/2-.08));s(v,r(D,.055,H,.02,F),0,.148,0),s(v,r(D+.04,.055,H+.03,.02,F),0,.12+N+.012,0),s(v,r(D-.02,N,.03,.01,E()),0,.12+N/2,-H/2+.02);for(let Ct of[-1,0,1])s(v,r(.05,N,H-.01,.014,F),Ct*(D/2-.025),.12+N/2,0);let gt=["#3a4670","#e9e2d2","#8a90a0","#26262d","#c9ccd4","#5a6a9c","#e9e2d2","#8fb6d0","#3a4670","#26262d","#c9ccd4","#7d8290","#e9e2d2","#3a4670"];for(let Ct of[-1,1])for(let ht=0;ht<13;ht++){let bt=.36+ht*7%3*.006;s(v,r(.036,bt,.33,.004,u(gt[(ht+(Ct>0?5:0))%14],.75)),Ct*.345-.265+ht*.0405,.177+bt/2,.01,{r:[0,0,ht===12?-.05:0]})}let ct=new Dt;ct.position.set(-.34,it,0),s(ct,r(.5,.075,.36,.018,E()),0,.04,0),s(ct,o([[0,.078],[.155,.078,.006],[.155,.094,.006],[0,.094]],z(),44),-.055,0,0),s(ct,o([[0,.094],[.148,.094,.004],[.148,.101,.004],[0,.101]],u("#1f1f26",.25),44),-.055,0,0),s(ct,o([[0,.101],[.048,.101],[.048,.104],[0,.104]],u("#8fc3e0",.5),28),-.055,0,0,{ns:1});for(let Ct of[.075,.1,.125])s(ct,new Pt(new Qe(Ct,.0014,4,44),u("#565663",.3)),-.055,.1015,0,{r:[ni/2,0,0],ns:1});s(ct,o([[0,.078],[.026,.078,.006],[.024,.135,.006],[0,.135]],z(),20),.175,0,-.105),s(ct,a([[.175,.128,-.105],[.172,.13,0],[.13,.122,.085],[.07,.112,.062]],.0065,z(),12)),s(ct,r(.03,.012,.022,.004,E()),.066,.11,.06);for(let Ct of[.06,.115])s(ct,l(.015,z(),12),.2,.082,Ct);v.add(ct),s(v,o([[0,0],[.06,0,.02],[.072,.1,.03],[.03,.19,.02],[.036,.225,.008],[.028,.225,.008],[.022,.19],[0,.12]],u("#d8dbe2",.35),30),.2,it,0),n(v,.19,it+.16,0,.22,"#f4f6fa",.2,1.2),n(v,.21,it+.16,.01,.16,"#b9c6e6",.32,4.4);let _t=new Dt;_t.position.set(.5,it,.02),_t.rotation.y=.3,s(_t,r(.24,.15,.2,.012,u("#e3e5ea",.7)),0,.075,0),s(_t,r(.25,.045,.21,.01,u("#d3d6dd",.7)),0,.165,0),s(_t,r(.045,.19,.214,.006,u("#3a4670",.5)),0,.096,0);for(let Ct of[-1,1])s(_t,new Pt(new Qe(.034,.011,8,20),u("#3a4670",.5)),Ct*.036,.205,0,{r:[.5,0,Ct*.5]});return v.add(_t),v},flowers:()=>t({wood:u("#a9adb6",.85),soil:u("#4a3b34",1),bloom(v){[-.27,0,.27].forEach((D,N)=>{e(v,D,.19,0,8,.21,N%2?"#93a1ac":"#74838f");for(let H=0;H<4;H++)n(v,D+[-.05,.06,.02,-.03][H],.2,[.03,.05,-.05,-.06][H],.19+H*.028+N%2*.02,["#f7f8fb","#aebbe0","#f7f8fb"][N],.3,H*1.6+N)})}}),yarn(){let v=new Dt,D=L();v.add(ue(.44,.4,!1,.55)),s(v,r(.42,.03,.36,.01,D),0,.03,0);for(let N of[-1,1])s(v,r(.42,.17,.022,.008,D),0,.115,N*.17),s(v,r(.022,.17,.34,.008,D),N*.2,.115,0),s(v,r(.13,.022,.012,.005,z()),0,.155,N*.184);return["#3a4670","#e9e2d2","#8a90a0","#8fb6d0","#26262d","#c9ccd4","#5a6a9c"].forEach((N,H)=>{let F=r(.335,.335,.018,.004,u(N,.75));s(v,F,(H%3-1)*.008,.215,-.125+H*.036,{r:[-.13+H*.012,0,0]})}),$(v,0,.225,.118,.135,.006,u("#1f1f26",.25)),$(v,0,.225,.123,.045,.006,u("#8fc3e0",.5)),v}};return W};function Xf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Wf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let g=Wf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Wf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new We(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let y=h.getComponent(u,g);a.setComponent(u+f,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Qr=new B;function Wn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qr.copy(t),Qr[n]=0,Qr.normalize();let c=.5*o/(o+a),h=1-Qr.angleTo(i)/l;return Math.sign(Qr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ea=class extends Ei{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,l=new B,c=new B(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,g=new B,y=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),u[p+0]=Wn(g,l,"z","y",r,n),u[p+1]=1-Wn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-Wn(g,l,"z","y",r,n),u[p+1]=1-Wn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-Wn(g,l,"x","z",r,t),u[p+1]=Wn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-Wn(g,l,"x","z",r,t),u[p+1]=1-Wn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-Wn(g,l,"x","y",r,t),u[p+1]=1-Wn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=Wn(g,l,"x","y",r,t),u[p+1]=1-Wn(g,l,"y","x",r,e);break}}};var qf=7,Yi=()=>(qf=qf*16807%2147483647)/2147483647,En=(i,t,e,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let o=new An(r);return o.colorSpace=Je,o.wrapS=o.wrapT=os,o.repeat.set(n,s),o.anisotropy=4,o},bh=(i,t,e,n,s,r)=>{i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle=s;for(let o=0;o<r;o++){let a=Yi()*e,l=Yi()*6;i.globalAlpha=.1+Yi()*.22,i.lineWidth=.8+Yi()*2,i.beginPath(),i.moveTo(0,a);for(let c=0;c<=t;c+=16)i.lineTo(c,a+Math.sin(c/t*6.283+l)*4);i.stroke()}i.globalAlpha=1},mh=(i,t)=>En(128,128,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let r=0;r<n;r+=4)for(let o=0;o<s;o+=4)(r+o)/4%2<1&&(e.globalAlpha=.12+Yi()*.2,e.fillRect(r,o,4,4))},3,2),Le=!1,gh={},ln=(i,t)=>{var e;return gh[e=(Le?"r:":"")+i]??(gh[e]=(()=>{let{userData:n,...s}=t(),r=new Nn({roughness:.68,...s});return n&&(r.userData=n),r})())},Oe=()=>Le?Ge.wood():ln("wood",()=>({map:En(256,256,(i,t,e)=>bh(i,t,e,"#e2a257","#a8662a",46)),roughness:.5})),Sh=()=>Le?Ge.dark():ln("dark",()=>({map:En(128,128,(i,t,e)=>bh(i,t,e,"#94602f","#5f3a18",26))})),ce=(i,t=.62)=>ln(i+t,()=>({color:i,roughness:t})),_y=[];var _h={},yy=(i,t=.012)=>{let e=_h[t]??(_h[t]=(()=>{let s=new ke({color:5911064,side:Ye});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position+normalize(normal)*${t};`)},s.customProgramCacheKey=()=>"ln"+t,s})()),n=new Pt(i.geometry,e);return i.add(n),_y.push(n),i},yt=(i,t,e=0,n=0,s=0,r={})=>{if(t.position.set(e,n,s),t.castShadow=!r.ns,t.receiveShadow=!0,r.r&&t.rotation.set(...r.r),Le){let o=t.material.userData.uv;o&&(t.geometry=zf(t.geometry,o))}else r.nl||yy(t,r.t);return i.add(t),t},Kt=(i,t,e,n,s)=>new Pt(new Ea(i,t,e,n<.016?1:n<.031?2:n<.05?3:5,Math.min(n,i/2.01,t/2.01,e/2.01)),s),Me=(i,t,e=40)=>{let n=[];return i.forEach(([s,r,o=0],a)=>{let l=i[a-1],c=i[a+1];if(!o||!l||!c)return n.push(new St(s,r));let h=new St(s,r),f=new St(l[0],l[1]).sub(h),u=new St(c[0],c[1]).sub(h);f.setLength(Math.min(o,f.length()/2)),u.setLength(Math.min(o,u.length()/2));for(let d=0;d<=6;d++){let g=d/6,y=(1-g)*(1-g),m=g*g;n.push(new St(s+f.x*y+u.x*m,r+f.y*y+u.y*m))}}),new Pt(new oa(n,e),t)},Rn=(i,t,e,n=24)=>new Pt(new hs(new Xi(i.map(s=>new B(...s))),n,t,10),e),to=(i,t,e,n,s,r=1)=>{let o=Me([[0,0],[.055,0,.02],[.075,.03,.03],[.078,.125,.008],[.066,.125,.008],[.062,.1],[0,.1]].map(l=>l.map(c=>c*r)),ce(s,.4),28);yt(i,o,t,e,n,{t:.007}),yt(i,new Pt(new Qe(.036*r,.012*r,8,20),ce(s,.4)),t+.083*r,e+.065*r,n,{t:.006});let a=Me([[0,.103*r],[.064*r,.103*r]],ce("#5b3216",.3),24);a.material.side=Te,yt(i,a,t,e,n,{nl:1,ns:1})},Ta=(i,t,e,n)=>{let r=[],o=[];for(let h of[1,-1])for(let f=0;f<=18;f++)for(let u=0;u<=18;u++){let d=f/18*2-1,g=u/18*2-1,y=Math.pow(Math.max(0,(1-d*d)*(1-g*g)),.36),m=1-.07*(1-d*d)*Math.abs(g)**3,p=1-.07*(1-g*g)*Math.abs(d)**3;r.push(d*i/2*p,g*t/2*m,h*e/2*y)}let a=19,l=a*a;for(let h=0;h<2;h++)for(let f=0;f<18;f++)for(let u=0;u<18;u++){let d=h*l+f*a+u;h?o.push(d,d+1,d+a,d+1,d+a+1,d+a):o.push(d,d+a,d+1,d+1,d+a,d+a+1)}let c=new Ae;return c.setAttribute("position",new me(r,3)),c.setAttribute("uv",new me(r.length/3*2,2).copyArray(r.filter((h,f)=>f%3<2).map(h=>h*2))),c.setIndex(o),c.computeVertexNormals(),new Pt(c,n)},xy=()=>Le?Ge.plaid():ln("plaid",()=>({map:En(128,128,(i,t,e)=>{i.fillStyle="#f3ead3",i.fillRect(0,0,t,e),i.fillStyle="#8a9d5f",i.globalAlpha=.55;for(let n=0;n<t;n+=32)i.fillRect(n,0,16,e),i.fillRect(0,n,t,16)},2,2)}));function xh(i,t,e,n){let s=i.userData.light=new ps(n||(e?16757865:16761994),e?10:3.6,12,1.45),r=ph(e?2.1:1.7);s.position.set(0,1.58,.02),r.position.copy(s.position),s.shadow.mapSize.set(1024,1024),s.shadow.radius=6,s.shadow.bias=-.002,s.shadow.normalBias=.03,s.shadow.camera.near=.12,s.castShadow=!0,s.visible=r.visible=!1,i.add(s,r);let o=s.intensity;i.userData.night=a=>{s.visible=r.visible=!!a,s.intensity=o*a,r.material.opacity=a,t.castShadow=!a,t.material.emissive.set(a?16758886:0),t.material.emissiveIntensity=.85*a,t.material.needsUpdate=!0}}var yh={},$f=()=>{};function vh(i,t){return i?yh[i]??(yh[i]=(()=>{let e=new la().load(`img/room/${i}.webp`,()=>$f());e.colorSpace=Je,e.anisotropy=8;let n={"sweets-frame":[.165,.125,.67,.75],"studio-frame":[.105,.085,.79,.83]}[i];return n&&(e.offset.set(n[0],n[1]),e.repeat.set(n[2],n[3])),e})()):null}var Jf=(i,t)=>En(128,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.strokeStyle=t,e.lineWidth=5,e.beginPath(),e.moveTo(64,0),e.lineTo(64,s),e.stroke(),e.lineWidth=2.5;for(let r=30;r<s;r+=30)for(let o of[-1,1])e.beginPath(),e.moveTo(64,r),e.lineTo(64+o*60,r-34),e.stroke()}),eo=.47,wn={rug(){let i=new Dt,t=Le?Ge.rug():ln("rug",()=>({map:En(512,512,(r,o)=>{r.fillStyle="#d9aa6c",r.fillRect(0,0,o,o),r.strokeStyle="#a87438",r.lineWidth=2,r.globalAlpha=.45;for(let a=10;a<256;a+=9)r.beginPath(),r.arc(256,256,a,0,7),r.stroke();r.globalAlpha=1,r.strokeStyle="#fbefd6",r.lineWidth=9,r.setLineDash([26,18]),r.beginPath(),r.arc(256,256,226,0,7),r.stroke()}),roughness:.95})),e=Me([[0,0],[1,0,.01],[1,.03,.02],[0,.03]],t,64),n=e.geometry.attributes.uv,s=e.geometry.attributes.position;for(let r=0;r<n.count;r++)n.setXY(r,.5+s.getX(r)/2,.5+s.getZ(r)/2);return yt(i,e,0,0,0,{ns:1}),e.scale.set(1.5,1,1.05),Le&&i.add(ue(3,2.1,!0,.4,.1)),i},sofa(){let i=new Dt,t=Le?Ge.cloth(14725756):ln("sofa",()=>({map:mh("#dfb27a","#b98549"),roughness:.9})),e=Le?Ge.cloth(16445660):ln("seat",()=>({map:mh("#f3e4c8","#d5bd92"),roughness:.9}));yt(i,Kt(2.05,.13,.86,.05,Oe()),0,.17,0);for(let n of[-.85,.85])for(let s of[-.3,.3])yt(i,Me([[0,0],[.05,0,.02],[.06,.12,.01],[0,.12]],Oe(),20),n,0,s);yt(i,Kt(1.98,.86,.3,.15,t),0,.66,-.3,{r:[-.1,0,0]});for(let n of[-1.03,1.03])yt(i,Kt(.32,.56,.9,.155,t),n,.46,.02);for(let n of[-.44,.44])yt(i,Kt(.86,.2,.68,.085,e),n,eo-.1,.1);for(let n of[-.5,0,.5])yt(i,new Pt(new Ai(.03,14,10),t),n,.86,-.155,{t:.007});return yt(i,Ta(.46,.42,.2,xy()),-.7,.7,.04,{r:[-.22,.25,.12]}),Le&&i.add(ue(2.3,.95,!1,.6)),yt(i,Ta(.44,.4,.2,Le?Ge.cloth(13595730):ce("#d9704a",.85)),.7,.69,.04,{r:[-.22,-.25,-.12]}),i},table(){let i=new Dt;return Le&&i.add(ue(.68,.68,!0,.55)),yt(i,Me([[0,0],[.34,0,.03],[.34,.06,.04],[.12,.1,.03],[.075,.17,.03],[.1,.3,.05],[.07,.44,.03],[.12,.53,.02],[0,.53]],Oe()),0,0,0),yt(i,Me([[0,.53],[.56,.53,.03],[.56,.61,.03],[0,.61]],Oe(),56),0,0,0),i},snack(){let i=new Dt;yt(i,Me([[0,0],[.17,0,.02],[.26,.03,.01],[.25,.037,.01],[.16,.015],[0,.015]],ce("#f6ecd6",.4)),0,0,0,{t:.007});let t=new Dt;t.userData.live=!0,to(t,0,0,0,"#f7eedb"),t.position.set(-.09,.018,.03),i.add(t),i.userData.cup=t;let e=(n,s,r)=>{let l=[],h=[[0,0]];for(let g=0;g<=8;g++){let y=-.42+.84*g/8;h.push([Math.cos(y)*.23,Math.sin(y)*.23])}for(let g=1;g<h.length-1;g++)l.push(h[0],h[g+1],h[g]);let f=[];for(let g of l)f.push(g[0],s,g[1]);for(let g=0;g<h.length;g++){let y=h[g],m=h[(g+1)%h.length];f.push(y[0],0,y[1],y[0],s,y[1],m[0],0,m[1],m[0],0,m[1],y[0],s,y[1],m[0],s,m[1])}let u=new Ae;u.setAttribute("position",new me(f,3)),u.computeVertexNormals();let d=new Pt(u,ce(r,.8));d.material.side=Te,yt(i,d,0,.018+n,-.02,{nl:1,r:[0,-.5,0]})};return e(0,.035,"#f2c65c"),e(.035,.03,"#fff6e6"),e(.065,.035,"#f2c65c"),e(.1,.022,"#fff6e6"),yt(i,new Pt(new Ai(.03,16,12),ce("#dc4638",.35)),.13,.168,.05,{t:.006}),i},shelf(){let i=new Dt,t=.98,e=1.95,n=.4;yt(i,Kt(t,e,.05,.02,Sh()),0,e/2+.08,-n/2+.03);for(let r of[-1,1])yt(i,Kt(.08,e,n,.035,Oe()),r*(t/2-.04),e/2+.08,0);for(let r of[.12,.76,1.38,e+.04])yt(i,Kt(t-.02,.08,n,.035,Oe()),0,r,0);for(let r of[-.36,.36])yt(i,Kt(.12,.1,.2,.03,Oe()),r,.05,.05);let s=-.36;for(let[r,o,a]of[[.1,.36,"#8a9d5f"],[.11,.42,"#d9785a"],[.1,.37,"#f1e4c8"],[.1,.32,"#8a9d5f"],[.07,.28,"#f1e4c8"]])yt(i,Kt(r,o,.24,.015,ce(a)),s+r/2,1.42+o/2,.02,{t:.008}),s+=r+.006;return yt(i,Me([[0,0],[.075,0,.02],[.08,.16,.03],[.055,.19,.01],[.06,.23,.01],[0,.23]],ce("#f6ecd6",.45),24),.3,1.42,.02,{t:.008}),to(i,-.28,.8,.04,"#f6ecd6",1.35),to(i,-.02,.8,.04,"#d9785a",1.35),["#f1e4c8","#e3cfa6","#8a9d5f"].forEach((r,o)=>yt(i,Kt(.26,.062,.2,.012,ce(r)),.27,.835+o*.066,.03,{t:.008})),Le?(i.add(ue(1,.42,!1,.6)),Cy(i)):yt(i,Kt(.56,.3,.26,.07,ln("bsk",()=>({map:mh("#d49a55","#8f5a26")}))),0,.31,.03),i},window(i,t=Oe()){let e=new Dt,n=1.45,s=1.5,r=.13,o=vh(i),a=Le?new Pt(new nn(n-.1,s-.1),new ke({map:o||jr(!1),toneMapped:!1})):new Pt(new nn(n-.1,s-.1),new ke({map:En(256,256,(l,c,h)=>{let f=l.createLinearGradient(0,0,0,h);f.addColorStop(0,"#9fd4f3"),f.addColorStop(1,"#dff2fb"),l.fillStyle=f,l.fillRect(0,0,c,h),l.fillStyle="#fff";for(let[u,d,g]of[[60,70,18],[82,62,24],[106,72,18],[170,150,18],[194,142,25],[220,152,17]])l.beginPath(),l.arc(u,d,g,0,7),l.fill()})}));a.position.set(0,s/2,.012),e.add(a),e.userData.night=l=>{Ty(e)||a.material.color.set(l?3491196:16777215)},e.userData.real=Le,Le&&wh.sweets.view(e,a,o);for(let l of[-1,1])yt(e,Kt(r,s,.13,.045,t),l*(n/2-r/2),s/2,.05);for(let l of[r/2,s-r/2])yt(e,Kt(n,r,.13,.045,t),0,l,.05);return yt(e,Kt(.075,s-.1,.09,.03,t),0,s/2,.05),yt(e,Kt(n-.1,.075,.09,.03,t),0,s/2,.052),yt(e,Kt(n+.2,.1,.26,.04,t),0,-.03,.1),e},frame(i,t=Oe()){let e=new Dt;if(Le){let a=ue(.8,1,!1,.3,.09);a.rotation.set(0,0,0),a.position.set(.02,-.04,.004),e.add(a)}let n=.8,s=1,r=.11,o=new Pt(new nn(n-.1,s-.1),new Nn({roughness:.9,map:vh(i)||En(280,360,(a,l,c)=>{a.fillStyle="#f8edd6",a.fillRect(0,0,l,c),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#f1e6cb",a.beginPath(),a.ellipse(136,272,98,20,0,0,7),a.fill(),a.stroke(),a.beginPath(),a.arc(205,205,30,0,7),a.lineWidth=24,a.stroke(),a.strokeStyle="#d9643f",a.lineWidth=11,a.stroke(),a.lineWidth=7,a.strokeStyle="#5a3218",a.fillStyle="#d9643f",a.beginPath(),a.moveTo(62,166),a.lineTo(206,166),a.bezierCurveTo(206,240,180,266,134,266),a.bezierCurveTo(88,266,62,240,62,166),a.fill(),a.stroke(),a.fillStyle="#6a3a1c",a.beginPath(),a.ellipse(134,166,72,14,0,0,7),a.fill(),a.stroke(),a.lineWidth=9,a.lineCap="round";for(let h of[112,152])a.beginPath(),a.moveTo(h,132),a.bezierCurveTo(h-22,112,h+22,98,h,76),a.stroke()})}));o.position.z=.02,e.add(o);for(let a of[-1,1])yt(e,Kt(r,s,.08,.03,t),a*(n/2-r/2),0,.04);for(let a of[-1,1])yt(e,Kt(n,r,.08,.03,t),0,a*(s/2-r/2),.04);return e},lamp(){let i=new Dt;yt(i,Me([[0,0],[.2,0,.03],[.2,.05,.03],[.05,.09,.02],[.03,.13,.02],[.027,1.45],[0,1.45]],Oe(),32),0,0,0),Le&&i.add(ue(.4,.4,!0,.55,.14));let t=Me([[.27,1.38],[.17,1.8],[.155,1.8],[.255,1.38],[.27,1.38]],(Le?Ge.cloth(16510678):ce("#f7e8cc",.85)).clone(),40);return yt(i,t,0,0,0),t.userData.live=!0,t.material.side=Te,xh(i,t,Le),i},plant(i){let t=new Dt;Le&&t.add(ue(.44,.44,!0,.6)),i?i.pot(t):yt(t,Me([[0,0],[.16,0,.03],[.215,.32],[.25,.32,.02],[.25,.42,.03],[.2,.42,.01],[.19,.38],[0,.38]],ce(Le?"#bf7a55":"#cd7340",.8),36),0,0,0);let e=i?i.leaf():ln("leaf",()=>({map:Jf("#86a058","#b5c981"),roughness:.55}));for(let[n,s,r,o]of[[0,.1,1,.36],[1.3,.62,.66,.31],[2.9,.6,.7,.31],[4.3,.66,.64,.3],[5.4,.5,.72,.3]]){let c=[],h=[],f=[];for(let y of[1,-1])for(let m=0;m<=16;m++)for(let p=0;p<=8;p++){let w=m/16,x=p/8*2-1,_=o/2*Math.pow(Math.sin(Math.PI*Math.pow(w,.78)),.85)+.012*(1-w),L=s*(.35+w*.9),E=.01*Math.sqrt(Math.max(0,1-x*x));c.push(_*x,r*w*Math.cos(L*.8),r*w*Math.sin(L)*.9+.1*x*x*_*4*.5+y*E),h.push(p/8,w)}let u=9,d=17*u;for(let y=0;y<2;y++)for(let m=0;m<16;m++)for(let p=0;p<8;p++){let w=y*d+m*u+p;y?f.push(w,w+u,w+1,w+1,w+u,w+u+1):f.push(w,w+1,w+u,w+1,w+u+1,w+u)}let g=new Ae;g.setAttribute("position",new me(c,3)),g.setAttribute("uv",new me(h,2)),g.setIndex(f),g.computeVertexNormals(),yt(t,new Pt(g,e),0,.36,0,{r:[0,n,0],t:.009})}return t}},Kf=()=>ln("gold",()=>({color:16171086,roughness:.27,metalness:.22,emissive:8012800,emissiveIntensity:.35})),Aa=(i,t,e)=>{let n=i*.52,s=Math.PI/5,r=10,o=60,a=[],l=[];for(let f of[1,-1])for(let u=0;u<=r;u++)for(let d=0;d<=o;d++){let g=d/o*Math.PI*2,y=Math.abs((g/(2*s)+.5)%1-.5)*2*s,m=Math.min(s,Math.sqrt(y*y+.016)),p=i*n*Math.sin(s)/(i*Math.sin(m)+n*Math.sin(s-m)),w=Math.sin(u/r*Math.PI/2);a.push(Math.sin(g)*p*w,Math.cos(g)*p*w,f*t*Math.cos(u/r*Math.PI/2))}let c=(r+1)*(o+1);for(let f=0;f<2;f++)for(let u=0;u<r;u++)for(let d=0;d<o;d++){let g=f*c+u*(o+1)+d,y=g+o+1;f?l.push(g,g+1,y,g+1,y+1,y):l.push(g,y,g+1,g+1,y,y+1)}let h=new Ae;return h.setAttribute("position",new me(a,3)),h.setAttribute("uv",new me(new Float32Array(a.length/3*2),2)),h.setIndex(l),h.computeVertexNormals(),new Pt(h,e)},Xn=(i,t,e=20)=>new Pt(new Ai(i,e,Math.round(e*.7)),t),Ca=(i,t,e,n,s,r,o)=>{for(let a=0;a<s;a++){let l=a/s*6.283+.4,c=a%2?.75:.35,h=Xn(1,ce(o,.55),12);h.scale.set(r*.26,r*.5,r*.07);let f=new Dt;h.position.y=r*.5,f.add(h),h.castShadow=h.receiveShadow=!0,f.position.set(t,e,n),f.rotation.set(0,l,0);let u=new Dt;u.rotation.x=c,f.remove(h),u.add(h),f.add(u),i.add(f)}},hr=(i,t,e,n,s,r,o=.12,a=0)=>{let l=new Dt;l.position.set(t,e,n),l.rotation.set(o*Math.cos(a),0,-o*Math.sin(a)),yt(l,Rn([[0,0,0],[.008,s*.5,0],[0,s,0]],.007,ce("#7f9a55"),6));for(let c=0;c<6;c++){let h=c/6*6.283,f=Xn(1,ce(r,.7),7);f.scale.set(.034,.012,.022),yt(l,f,Math.cos(h)*.036,s+.008,Math.sin(h)*.036,{r:[0,-h,.25]})}yt(l,Xn(.021,ce("#eebb48",.7),8),0,s+.014,0),i.add(l)},Ra=(i,t,e,n=Kf(),s=Sh())=>{let r=new Dt;r.position.set(t,.042,.16),r.scale.setScalar(e),yt(r,Kt(.2,.055,.16,.012,s),0,.028,0),yt(r,Kt(.15,.035,.12,.01,s),0,.07,0),yt(r,Me([[0,.085],[.062,.085,.01],[.055,.105,.01],[.018,.135,.02],[.018,.165,.01],[.032,.175,.01],[.03,.19,.01],[.075,.215,.03],[.125,.3,.03],[.133,.4],[.142,.408,.006],[.136,.418,.006],[.122,.41],[.11,.3],[0,.24]],n,36));for(let a of[-1,1])yt(r,Rn([[a*.128,.385,0],[a*.185,.4,0],[a*.205,.345,0],[a*.165,.285,0],[a*.1,.262,0]],.0125,n,20));let o=Aa(.042,.012,n);yt(r,o,0,.33,.128,{r:[-.12,0,0]}),i.add(r)},Mh=(i,t)=>{let e=new Dt;for(let s of[-.42,.42])yt(e,Rn([[s,0,0],[s,0,.36]],.018,i,4));yt(e,Rn([[-.64,0,.36],[0,0,.36],[.64,0,.36]],.028,i,8));for(let s of[-.64,.64])yt(e,Xn(.036,i,14),s,0,.36);let n=[[-.42,.62],[0,.92],[.42,.46]].map(([s,r],o)=>{let a=new Dt;return a.userData.live=!0,a.position.set(s,-.02,.36),t(a,r,o),a.rotation.y=[.35,-.25,.5][o],e.add(a),a});return e.userData.wind=0,e.userData.sway=s=>{let r=e.userData.wind;n.forEach((o,a)=>{o.rotation.z=Math.sin(s*.8+a*1.7)*.035+Math.sin(s*4.2+a*.9)*.16*r,o.rotation.y=[.35,-.25,.5][a]+Math.sin(s*.5+a*2.1)*.35+Math.sin(s*2.6+a)*.7*r})},e};Object.assign(wn,{trophy(){let i=new Dt,t=ue(1.5,.16,!1,.34,.12);t.rotation.set(0,0,0),t.position.set(0,-.05,.004),i.add(t),yt(i,Kt(1.55,.085,.3,.04,Oe()),0,0,.15);for(let e of[-.55,.55])yt(i,Kt(.05,.15,.18,.02,Oe()),e,-.1,.1);return Ra(i,-.48,1.12),Ra(i,-.02,.82),yt(i,Me([[0,0],[.075,0,.02],[.095,.13,.02],[.083,.13,.01],[.075,.11],[0,.11]],ce("#f4ead6",.45),28),.48,.042,.16),Ca(i,.48,.14,.16,7,.21,"#7f9c58"),i},mobile(){return Mh(Oe(),(i,t)=>{yt(i,Rn([[0,0,0],[0,-t+.12,0]],.006,Sh(),2)),yt(i,Aa(.155,.052,ln("star",()=>({color:16763733,roughness:.38,emissive:9064960,emissiveIntensity:.38}))),0,-t,0)})},chest(){let i=new Dt,t=1.42,e=.5,n=.42;i.add(ue(t,n,!1,.6));for(let o of[-1,1])for(let a of[-1,1])yt(i,Me([[0,0],[.028,0,.01],[.04,.13],[0,.13]],Oe(),16),o*(t/2-.1),0,a*(n/2-.08));yt(i,Kt(t,e,n,.05,Oe()),0,.12+e/2,0),yt(i,Kt(t+.06,.05,n+.05,.024,Oe()),0,.12+e+.015,0);for(let o of[-1,1])for(let a of[0,1])yt(i,Kt(t/2-.07,e/2-.055,.03,.014,Oe()),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.005),yt(i,Xn(.021,ce("#f1e2c4",.4),14),o*(t/4-.005),.12+e*(.27+a*.46),n/2+.035);let s=.12+e+.04;yt(i,Me([[0,0],[.055,0,.02],[.088,.08,.04],[.04,.17,.03],[.05,.21,.01],[.042,.21,.01],[.03,.17],[0,.1]],ce("#8fa7a0",.35),30),-.46,s,.02),hr(i,-.47,s+.15,.02,.2,"#fbf3e4",.22,1.2),hr(i,-.45,s+.15,.03,.25,"#e79a7c",.1,3.2),hr(i,-.46,s+.15,.01,.17,"#fbf3e4",.38,5);let r=new Dt;r.position.set(.42,s,.02),r.rotation.y=.35,yt(r,Kt(.24,.15,.2,.014,ce("#f0dcc0",.8)),0,.075,0),yt(r,Kt(.25,.045,.21,.012,ce("#e8cfae",.8)),0,.165,0),yt(r,Kt(.045,.19,.214,.008,ce("#cf6f50",.6)),0,.096,0);for(let o of[-1,1])yt(r,new Pt(new Qe(.034,.011,8,20),ce("#cf6f50",.6)),o*.036,.205,0,{r:[.5,0,o*.5]});return i.add(r),i},desk(i={}){let t=i.wood||Oe(),e=i.body||ce("#f3ead9",.45),n=i.mic||ce("#6d5140",.45),s=new Dt,r=1.4,o=.62,a=.72;s.add(ue(r,o,!1,.42)),yt(s,Kt(r,.06,o,.028,t),0,a,0);for(let m of[-1,1])for(let p of[-1,1])yt(s,Me([[0,0],[.022,0,.008],[.036,a-.03],[0,a-.03]],i.leg||t,18),m*(r/2-.09),0,p*(o/2-.08));yt(s,Kt(.42,.17,o-.1,.02,t),.42,a-.11,0),yt(s,Kt(.36,.115,.025,.012,t),.42,a-.112,o/2-.045),yt(s,Xn(.018,i.knob||ce("#f1e2c4",.4),14),.42,a-.112,o/2-.022);let l=a+.03;yt(s,Kt(.25,.018,.17,.008,e),-.06,l+.009,-.15),yt(s,Kt(.05,.14,.03,.012,e),-.06,l+.07,-.17),yt(s,Kt(.72,.44,.045,.03,e),-.06,l+.3,-.14);let c=ln("screen"+(i.id||""),()=>({roughness:.35,emissive:16777215,emissiveIntensity:.25,map:En(384,224,i.screen||((m,p,w)=>{let x=m.createLinearGradient(0,0,0,w);x.addColorStop(0,"#cfe6df"),x.addColorStop(1,"#f8ecd0"),m.fillStyle=x,m.fillRect(0,0,p,w),m.fillStyle="#a9c487",m.beginPath(),m.ellipse(110,250,190,90,0,0,7),m.fill(),m.fillStyle="#8fb06f",m.beginPath(),m.ellipse(300,260,180,80,0,0,7),m.fill(),m.fillStyle="#fff7e2",m.beginPath(),m.arc(292,62,26,0,7),m.fill(),m.fillStyle="rgba(255,255,255,.88)",m.beginPath(),m.roundRect(22,24,112,120,12),m.fill(),m.fillStyle="#d58a68";for(let _=0;_<4;_++)m.beginPath(),m.roundRect(36,42+_*25,[84,60,74,48][_],9,4),m.fill()}))}));c.emissiveMap=c.map,s.userData.live2=m=>{c.emissiveIntensity=m},yt(s,new Pt(new nn(.66,.38),c),-.06,l+.3,-.1155,{ns:1}),yt(s,Kt(.4,.018,.14,.008,i.body||ce("#f3ead9",.5)),-.08,l+.009,.11);let h=ln("keys"+(i.id||""),()=>({roughness:.6,map:En(256,96,(m,p,w)=>{m.fillStyle=i.keys?.[0]||"#e6d9c0",m.fillRect(0,0,p,w);for(let x=0;x<4;x++)for(let _=0;_<12;_++)m.fillStyle=(_*7+x*3)%11===0?i.keys?.[1]||"#a9bd86":i.keys?.[2]||"#fffaf0",m.beginPath(),m.roundRect(5+_*20.7,5+x*22.6,17,18,4),m.fill()})}));yt(s,new Pt(new nn(.375,.118),h),-.08,l+.0195,.11,{r:[-Math.PI/2,0,0],ns:1}),yt(s,Kt(.055,.026,.085,.013,i.body||ce("#fffaf0",.4)),.2,l+.013,.12),yt(s,Me([[0,0],[.068,0,.01],[.068,.018,.008],[.012,.028,.01],[.009,.17],[0,.17]],n,28),-.5,l,.08);let f=new Dt;if(f.position.set(-.5,l+.235,.08),f.rotation.set(-.3,.5,0),yt(f,Me([[0,-.085],[.034,-.08,.01],[.036,.012],[0,.012]],n,26)),yt(f,Me([[.04,.01],[.042,.022,.004],[.036,.022]],i.gold||Kf(),26)),yt(f,Me([[0,.088],[.028,.082,.02],[.039,.05,.02],[.036,.022],[0,.022]].reverse(),ln("mesh",()=>({color:14273976,roughness:.4,metalness:.4})),26)),s.add(f),i.mug){let m=new Dt;i.mug(m),m.position.set(.34,l,.1),s.add(m)}else to(s,.34,l,.1,"#d9785a",.95);let u=ce("#fff3dc",.6).clone();yt(s,Me([[0,0],[.06,0,.01],[.064,.022,.006],[.05,.026]],i.gold||t,28),.54,l,-.12);let d=Me(Array.from({length:19},(m,p)=>{let w=p/18*Math.PI,x=-Math.cos(w);return[Math.sin(w)*.092*(1-.13*x),.125+x*.118]}),u,30);yt(s,d,.54,l+.012,-.12);let g=new ps(16760954,3.2,6,1.6),y=ph(.95);return g.position.set(.54,l+.3,.12),y.position.set(.54,l+.13,-.12),g.visible=y.visible=!1,s.add(g,y),s.userData.night=m=>{g.visible=y.visible=!!m,g.intensity=3.4*(m||0),y.material.opacity=m,u.emissive.set(m?16761466:0),u.emissiveIntensity=.95*(m||0),c.emissiveIntensity=m===1?.5:.25},s},chair(){let i=new Dt,t=Ge.cloth(11911311);i.add(ue(.44,.44,!0,.5,.16));for(let e of[-1,1])for(let n of[-1,1])yt(i,Rn([[e*.2,0,n*.2],[e*.15,.42,n*.15]],.021,Oe(),4));yt(i,Me([[0,.4],[.235,.4,.02],[.24,.445,.02],[0,.445]],Oe(),40)),yt(i,Me([[0,.44],[.2,.44,.02],[.222,.475,.03],[.19,.505,.03],[0,.512]],t,40));for(let e of[-.13,0,.13])yt(i,Rn([[e,.43,.19],[e*1.12,.8,.265]],.013,Oe(),4));yt(i,Rn([[-.215,.8,.2],[-.12,.815,.262],[0,.82,.28],[.12,.815,.262],[.215,.8,.2]],.032,Oe(),24));for(let e of[-1,1])yt(i,Xn(.032,Oe(),12),e*.215,.8,.2);return i},stool(i=13595730,t=Oe()){let e=new Dt;e.add(ue(.4,.4,!0,.55,.16));for(let n=0;n<3;n++){let s=n/3*6.283+.5;yt(e,Rn([[Math.cos(s)*.19,0,Math.sin(s)*.19],[Math.cos(s)*.13,.32,Math.sin(s)*.13]],.022,t,4))}return yt(e,Me([[0,.3],[.215,.3,.02],[.22,.335,.02],[0,.335]],t,36)),yt(e,Me([[0,.33],[.2,.33,.03],[.228,.375,.03],[.19,.43,.05],[0,.44]],Ge.cloth(i),40)),yt(e,Xn(.017,ce("#f1e2c4",.6),12),0,.438,0),e},stool2(){return wn.stool(15786694)},nook(i){let t=new Dt,[e,n]=i?.nook||[13620651,16050898];t.add(ue(1.5,1.18,!0,.32,.1));let s=Me([[0,0],[1,0,.01],[1,.022,.01],[0,.022]],Ge.cloth(e),64);yt(t,s,0,0,0,{ns:1}),s.scale.set(.76,1,.6);let r=new Pt(new Qe(1,.022,8,72),Ge.cloth(n));if(yt(t,r,0,.02,0,{r:[Math.PI/2,0,0],ns:1}),r.scale.set(.75,.59,1),i)i.cushion(t);else{let f=Ta(.64,.52,.27,Ge.cloth(10334836)),u=f.geometry.attributes.position;for(let d=0;d<u.count;d++){let g=u.getX(d),y=u.getY(d),m=Math.hypot(g,y);u.setZ(d,u.getZ(d)*(1-.45*Math.exp(-m*m/.006))*(1+.05*Math.sin(Math.atan2(y,g)*8)*Math.exp(-m*m/.03)))}f.geometry.computeVertexNormals(),yt(t,f,-.24,.145,-.04,{r:[-Math.PI/2,0,.35]}),yt(t,Xn(.027,ce("#f1e2c4",.5),14),-.24,.222,-.04).scale.y=.6}let o=.025;[["#d9785a",.26,.19,.1],["#f1e4c8",.25,.18,-.15],["#8a9d5f",.22,.16,.22]].forEach(([f,u,d,g])=>{let y=new Dt;y.position.set(.42,o,-.18),y.rotation.y=g,yt(y,Kt(u,.042,d,.008,ce(f)),0,.021,0),yt(y,Kt(u-.012,.03,d-.004,.003,ce("#fbf4e4",.9)),.008,.021,.004),t.add(y),o+=.043});let a=new Dt;a.userData.live=!0,t.userData.book=a,a.position.set(.26,.026,.24),a.rotation.y=-.35;let l=ln("page",()=>({roughness:.9,side:Te,map:En(256,192,(f,u,d)=>{f.fillStyle="#fdf6e6",f.fillRect(0,0,u,d),f.fillStyle="#bcd3a0",f.beginPath(),f.ellipse(64,170,70,46,0,0,7),f.fill(),f.fillStyle="#f0c14f",f.beginPath(),f.arc(88,56,18,0,7),f.fill(),f.fillStyle="#d9785a",f.fillRect(40,104,34,28),f.beginPath(),f.moveTo(34,106),f.lineTo(57,82),f.lineTo(80,106),f.fill(),f.fillStyle="#b9a48a";for(let g=0;g<6;g++)f.fillRect(150,44+g*20,[80,72,84,60,78,40][g],5)})}));yt(a,Kt(.36,.012,.25,.005,ce("#d9785a")),0,.006,0);let c=new nn(.34,.235,24,1),h=c.attributes.position;for(let f=0;f<h.count;f++){let u=Math.abs(h.getX(f))/.17;h.setZ(f,.028*Math.sqrt(u)*(1.25-u*.75))}return c.computeVertexNormals(),yt(a,new Pt(c,l),0,.014,0,{r:[-Math.PI/2,0,0]}),t.add(a),t},yarn(){let i=new Dt,t=Ge.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=Te,i.add(ue(.42,.42,!0,.55,.14)),yt(i,Me([[0,0],[.17,0,.03],[.225,.25],[.205,.25],[.155,.03],[0,.03]],t,44)),yt(i,new Pt(new Qe(.216,.018,10,52),Ge.basket()),0,.252,0,{r:[Math.PI/2,0,0]});let e=n=>ln("yarn"+n,()=>({color:n,roughness:1,bumpScale:3,bumpMap:En(128,128,(s,r,o)=>{s.fillStyle="#777",s.fillRect(0,0,r,o),s.lineWidth=3;for(let a=-20;a<40;a++)s.strokeStyle=a&1?"#fff":"#222",s.beginPath(),s.moveTo(a*8,0),s.lineTo(a*8+64,o),s.stroke()},2,2)}));return[[-.075,.235,.05,.115,"#d98a6c"],[.09,.225,.055,.105,"#f3e6cc"],[.01,.24,-.085,.11,"#98ab70"]].forEach(([n,s,r,o,a],l)=>yt(i,Xn(o,e(a),24),n,s,r,{r:[l,l*2,.4]})),i},flowers(i={}){let t=i.wood||Oe(),e=new Dt,n=.86,s=.32,r=.24;e.add(ue(n,s,!1,.55));for(let o of[-1,1])for(let a of[.06,.175])yt(e,Kt(n,.105,.03,.012,t),0,a+.02,o*(s/2-.015));for(let o of[-1,1])for(let a of[.06,.175])yt(e,Kt(.03,.105,s-.05,.012,t),o*(n/2-.03),a+.02,0);return yt(e,Kt(n-.07,.03,s-.06,.01,i.soil||ce("#6b4a33",1)),0,r-.045,0,{ns:1}),i.bloom?i.bloom(e):[[-.27,"#fbf3e4"],[0,"#e79a7c"],[.27,"#f3d27a"]].forEach(([o,a],l)=>{Ca(e,o,.19,0,8,.2,l%2?"#8aa562":"#7a9853");for(let c=0;c<4;c++)hr(e,o+[-.05,.06,.02,-.03][c],.2,[.03,.05,-.05,-.06][c],.19+c*.028+l%2*.02,a,.3,c*1.6+l)}),e}});var wh={sweets:Hf({desk:i=>wn.desk(i),flowers:i=>wn.flowers(i),sprig:Ca,flower:hr,put:yt,box:Kt,turn:Me,tube:Rn,ball:Xn,star:Aa,mat:ln,col:ce,tex:En,cup1:Ra,lampOn:xh,hang:Mh,picture:vh}),studio:Gf({desk:i=>wn.desk(i),flowers:i=>wn.flowers(i),sprig:Ca,flower:hr,put:yt,box:Kt,turn:Me,tube:Rn,ball:Xn,star:Aa,pad:Ta,mat:ln,col:ce,tex:En,cup1:Ra,lampOn:xh,hang:Mh,leafTex:Jf,plant:i=>wn.plant(i),window:(i,t)=>wn.window(i,t),frame:(i,t)=>wn.frame(i,t)})},vy=/^art-(mic|moon)$/,Pa=(i,t)=>wh[(i?.[t]||"").split("-")[0]],My={nook:"cushion",yarn:"cushion",stool:"table",stool2:"table",desk:"shelf",chair:"shelf",chest:"trophy",flowers:"plant"},by=(i,t)=>{let e=My[i]||i,n=Pa(t,e),s=t?.[e]||"";if(i==="nook")return wn.nook(n);if(/^stool/.test(i)){let r=n?.stool;return r?wn.stool(r[i==="stool"?0:1],n.stoolLeg()):wn[i]()}return i==="window"?(n||wn).window(/^out-/.test(t?.out)?t.out:""):i==="frame"?n?n.frame(s):vy.test(s)?wh.studio.frame(s):wn.frame(/^art-/.test(s)?s:""):(n?.[i]||wn[i])()},Pi=2.95,Yf=(i,t,e,n)=>{let s=i/2,r=t/2;return{W:i,D:t,me:[e+.05,.85],place:{rug:[e,0,n,0],sofa:[e-.2,0,-r+.6,0],table:[s-1,0,.45,0],snack:[s-1,.61,.45,.5],shelf:[-s+.23,0,-.35,Math.PI/2],window:[e-.2,1.25,-r,0],frame:[-s,1.75,1.05,Math.PI/2],lamp:[e+1.4,0,-r+.45,0],plant:[-s+.72,0,-r+.6,.4]}}},ui={now:{W:4.8,D:4.8,me:[-.05,1],place:{rug:[.25,0,.55,0],sofa:[.45,0,-1.8,0],table:[1.62,0,-.35,0],snack:[1.62,.61,-.35,.5],shelf:[-2.17,0,-.55,Math.PI/2],window:[.45,1.25,-2.4,0],frame:[-2.4,1.75,.95,Math.PI/2],lamp:[2.02,0,-1.95,0],plant:[-1.68,0,-1.88,.4]}},a:Yf(6.4,4.8,-.3,.45),b:Yf(7.2,5.4,-.3,.45)};ui.home={...ui.b,place:{...ui.b.place,trophy:[2.5,1.52,-2.7,0],mobile:[-2.35,2.62,-2.7,0],chest:[2.5,0,-2.44,0],desk:[-3.24,0,1.42,Math.PI/2],chair:[-2.6,0,1.4,Math.PI/2],stool:[2.02,0,1.34,0],stool2:[3.2,0,-.44,.6],nook:[.35,0,2.02,.1],yarn:[1.42,0,2.32,.4],flowers:[2.98,0,2.42,0]}};var Sy=ui.now.place;function Zf(i){let t=new Map,e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=r=>{for(let o of r.children)if(!o.userData.live)if(o.isMesh&&!o.material.transparent&&!o.children.length){let a=o.material.uuid+o.castShadow;(t.get(a)??t.set(a,[]).get(a)).push(o)}else s(o)};s(i);for(let r of t.values()){if(r.length<2)continue;let o=r.map(l=>{let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let h in c.attributes)["position","normal","uv"].includes(h)||c.deleteAttribute(h);return c.applyMatrix4(n.clone().multiply(l.matrixWorld))}),a=new Pt(Xf(o),r[0].material);a.castShadow=r[0].castShadow,a.receiveShadow=!0,r.forEach(l=>l.removeFromParent()),e.push(a)}e.forEach(r=>i.add(r))}function wy(i){let t=new Dt;i?i(t,-.06):to(t,0,-.06,0,"#f7eedb");let e=new Dt,n=ce("#d9785a");for(let a of[-1,1]){let l=new Dt;l.rotation.z=a*.22,yt(l,Kt(.155,.012,.2,.004,n),a*.078,0,0),yt(l,Kt(.146,.016,.188,.004,ce("#fdf6e6",.9)),a*.075,.012,0),e.add(l)}let s=new Dt;yt(s,Kt(.142,.003,.184,.001,ce("#fdf6e6",.9)),.073,0,0),s.position.y=.022,e.add(s),e.userData.page=s;let r=new Dt,o=ce("#8fa7a0",.4);return yt(r,Me([[0,0],[.078,0,.02],[.085,.11,.02],[.07,.125,.01],[.06,.12],[0,.1]],o,28),0,-.06,0),yt(r,Rn([[0,-.03,.07],[0,.02,.15],[0,.09,.21]],.014,o,10)),yt(r,Me([[0,0],[.036,.012,.004],[.034,.02],[0,.02]],o,18),0,.088,.208,{r:[.75,0,0]}),yt(r,Rn([[0,.055,.05],[0,.14,.02],[0,.13,-.09],[0,.01,-.082]],.011,o,18)),r.userData.tip=[0,.1,.225],{cup:t,book:e,can:r}}function Ey(i,t,e){let n=new Dt,s=Pa(e,"wall"),r=Pa(e,"floor"),o=r?r.skirt():Oe(),a=s?s.wall():Le?Ge.wall():ce("#f4e0be",.95),l=r?r.floor():Le?Ge.floor():ln("floor",()=>({roughness:.7,map:En(1024,1024,(y,m,p)=>{let x=p/13;for(let _=0;_<13;_++){let L=-Yi()*300;for(;L<m;){let E=300+Yi()*200;y.save(),y.beginPath(),y.rect(L,_*x,E,x),y.clip(),y.translate(L,_*x),bh(y,E,x,["#e6b97d","#e0b073","#ebc28a"][Yi()*3|0],"#b67e40",7),y.restore(),y.strokeStyle="#a9713a",y.lineWidth=2.5,y.strokeRect(L,_*x,E,x),L+=E}}})})),c=.12,h=Kt(i+c,.16,t+c,.03,l);yt(n,h,-c/2,-.08,-c/2);let f=h.geometry.attributes.uv,u=h.geometry.attributes.position;for(let y=0;y<f.count;y++)f.setXY(y,u.getX(y)/5+.5,u.getZ(y)/5+.5);let d=Kt(i+c,Pi,c,.03,a),g=Kt(c,Pi,t+c,.03,a);if(yt(n,d,-c/2,Pi/2-.001,-t/2-c/2),yt(n,g,-i/2-c/2,Pi/2-.001,-c/2),s)for(let[y,m]of[[d,"getX"],[g,"getZ"]]){let p=y.geometry.attributes.uv,w=y.geometry.attributes.position;for(let x=0;x<p.count;x++)p.setXY(x,w[m](x)/1.2,w.getY(x)/Pi+.5)}if(yt(n,Kt(i,.14,.05,.02,o),0,.07,-t/2+.02,{t:.008}),yt(n,Kt(.05,.14,t,.02,o),-i/2+.02,.07,0,{t:.008}),Le&&Ay(n,i,t),Le){let y=ue(i+.3,t+.3,!1,.34,.9);y.position.set(-.05,-.156,.12),n.add(y)}return n}function jf(i=!1,t=["now"],e=null,n){Le=i,$f=n||(()=>{});let s=new Dt,r={};for(let c of t)s.add(r[c]=Ey(ui[c].W,ui[c].D,e));let o={};for(let c in ui[t[0]].place)s.add(o[c]=by(c,e));let a=i?wy(Pa(e,"snack")?.mug):null;if(Le=!1,i)for(let c in o)Zf(o[c]);if(i)for(let c in r)Zf(r[c]);let l=c=>{for(let h in r)r[h].visible=h===c;for(let h in o){let[f,u,d,g]=ui[c].place[h];o[h].position.set(f,u,d),o[h].rotation.y=g}};return l(t[0]),{g:s,it:o,sh:r,hand:a,size:l,night(c){for(let h in o)o[h].userData.night?.(h==="window"?+c:Math.max(0,+c))},sway(c){for(let h in o)o[h].userData.sway?.(c)}}}var Ty=i=>i.userData.real;function Ay(i,t,e){let n=document.createElement("canvas");n.width=4,n.height=64;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,64);r.addColorStop(0,"rgba(60,36,20,0)"),r.addColorStop(.6,"rgba(60,36,20,.10)"),r.addColorStop(1,"rgba(60,36,20,.34)"),s.fillStyle=r,s.fillRect(0,0,4,64);let o=new An(n);o.colorSpace=Je;let a=new ke({map:o,transparent:!0,depthWrite:!1,side:Te}),l=(u,d,g,y)=>{let m=new Pt(new nn(u,d),a);m.position.set(...g),m.rotation.set(...y),m.renderOrder=1,i.add(m)},c=.55,h=Math.PI/2,f=.02;l(t,c,[0,.003,-e/2+c/2-f],[h,0,0]),l(e,c,[-t/2+c/2-f,.0035,0],[h,0,h]),l(Pi,c,[-t/2+c/2-f,Pi/2,-e/2+.003],[0,0,-h]),l(Pi,c,[-t/2+.003,Pi/2,-e/2+c/2-f],[h,-h,0])}function Cy(i){let t=Ge.basket().clone();t.map=t.map.clone(),t.map.repeat.set(5,1.1),t.bumpMap=t.map,t.side=Te;let e=Me([[0,0],[.2,0,.03],[.255,.27],[.235,.27],[.185,.03],[0,.03]],t,48);yt(i,e,0,.16,.03),e.scale.set(1.12,1,.6);let n=Ge.basket(),s=new Pt(new Qe(.248,.019,10,60),n);yt(i,s,0,.43,.03,{r:[Math.PI/2,0,0]}),s.scale.set(1.12,.6,1);for(let r of[-1,1])yt(i,Rn([[r*.285,.42,-.05],[r*.3,.5,-.02],[r*.3,.5,.07],[r*.285,.42,.1]],.014,n),0,0,0)}var Eh=2.79;function Qf(i,t,e,n){if(!i)return ue(.62,.42,!0,.62,.2);let s=e/Eh,r=t.g.position;i.scale.setScalar(s*1.25),i.rotation.z=t.g.rotation.y,i.position.set(r.x,n?eo+.012:.036,r.z+(n?.12*s:0))}var{sin:ur,cos:ys,hypot:no,max:On,min:fr,abs:td,PI:Ia}=Math,xs={rug:"ラグ",sofa:"ソファ",table:"お茶のテーブル",shelf:"本棚",window:"窓",frame:"額の絵",lamp:"フロアランプ",plant:"観葉植物",trophy:"トロフィー棚",mobile:"星のモビール",chest:"チェスト",desk:"配信デスク",chair:"いす",stool:"赤いスツール",stool2:"白いスツール",nook:"絵本コーナー",yarn:"毛糸のかご",flowers:"お花の木箱"},Ze={window:1,frame:1,trophy:1,mobile:1},pr={rug:1},Da={rug:1,nook:1},Ua={snack:"table"},dr={table:[.56,.56],stool:[.23,.22],stool2:[.23,.22],lamp:[.27,.2],plant:[.36,.27],yarn:[.23,.22],chair:[.25,.25]},La={rug:[1.5,1.05],nook:[.76,.6]},Ry=2.95;function ed(i,{W:t,D:e}){let n={},s=new pe,r=new pe,o=new dn;for(let x in i){let _=i[x],L=n[x]=new dn;_.updateMatrixWorld(!0),s.copy(_.matrixWorld).invert(),_.traverse(E=>{E.isMesh&&!E.material.transparent&&(E.geometry.boundingBox??E.geometry.computeBoundingBox(),L.union(o.copy(E.geometry.boundingBox).applyMatrix4(r.multiplyMatrices(s,E.matrixWorld))))})}let a=(x,_,L)=>Array.from({length:L},(E,R)=>[ys(R/L*2*Ia)*x,ur(R/L*2*Ia)*_]),l=Object.fromEntries(Object.keys(i).map(x=>{let _=n[x];return[x,dr[x]?a(dr[x][0],dr[x][0],16):La[x]?a(...La[x],24):[[_.min.x,_.min.z],[_.max.x,_.min.z],[_.max.x,_.max.z],[_.min.x,_.max.z]]]})),c=Object.fromEntries(Object.keys(i).map(x=>{let _=n[x];return[x,dr[x]||La[x]?l[x]:[[_.min.x,_.min.z],[_.max.x,_.min.z],[_.max.x,_.max.z],[_.min.x,_.max.z]]]}));c.plant=[[n.plant.min.x,n.plant.min.z],[n.plant.max.x,n.plant.min.z],[n.plant.max.x,n.plant.max.z],[n.plant.min.x,n.plant.max.z]];let h=Object.fromEntries(Object.keys(i).map(x=>[x,[{f:l[x],a:n[x].min.y,b:n[x].max.y}]]));{let x=n.desk;h.desk=[{f:l.desk,a:x.min.y,b:.8},{f:[[x.min.x,-.2],[x.max.x,-.2],[x.max.x,x.max.z],[x.min.x,x.max.z]],a:.8,b:x.max.y}]}let f=(x,[_,,L,E])=>{let R=ys(E),z=ur(E);return x.map(([T,b])=>[_+T*R+b*z,L-T*z+b*R])},u=(x,_)=>{for(let[L,E]of[[x,_],[_,x]])for(let R=0;R<L.length;R++){let z=L[R],T=L[(R+1)%L.length],b=z[1]-T[1],U=T[0]-z[0],$=1e9,W=-1e9,v=1e9,D=-1e9;for(let H of L){let F=H[0]*b+H[1]*U;$=fr($,F),W=On(W,F)}for(let H of E){let F=H[0]*b+H[1]*U;v=fr(v,F),D=On(D,F)}let N=.004*no(b,U);if(W<=v+N||D<=$+N)return!1}return!0},d=(x,_)=>{if(_=[..._],Ze[x]){let T=n[x],b=td(_[3])>.1,U=b?e:t,$=On(-U/2-(b?-T.max.x:T.min.x)+.03,fr(U/2-(b?-T.min.x:T.max.x)-.03,b?_[2]:_[0]));return _[1]=On(.2-T.min.y,fr(Ry-.02-T.max.y,_[1])),b?[-t/2,_[1],$,Ia/2]:[$,_[1],-e/2,0]}let L=1e9,E=-1e9,R=1e9,z=-1e9;for(let[T,b]of f(c[x],_))L=fr(L,T),E=On(E,T),R=fr(R,b),z=On(z,b);return _[0]+=On(0,-t/2+.02-L)-On(0,E-t/2+.01),_[2]+=On(0,-e/2+.02-R)-On(0,z-e/2+.01),_},g=(x,_)=>{let L=d(x,_);return no(L[0]-_[0],L[1]-_[1],L[2]-_[2])<1e-6};return{box:n,flat:l,spin:f,cross:u,keep:d,inside:g,hit:(x,_,L,E={})=>{if(pr[x])return null;let R=h[x].map(z=>({f:f(z.f,_),a:_[1]+z.a,b:_[1]+z.b}));for(let z in L){if(z===x||pr[z]||E[z]||Ua[z])continue;let T=L[z];for(let b of h[z]){let U=T[1]+b.a+.01,$=T[1]+b.b-.01,W=null;for(let v of R)if(v.b>U&&$>v.a&&u(v.f,W??(W=f(b.f,T))))return z}}return null},near:(x,_,L,E=1.4)=>{if(_=d(x,_),L(_))return _;for(let R=.05;R<=E;R+=.05){let z=On(8,Math.round(R*40));for(let T=0;T<z;T++){let b=T/z*2*Ia,U=[..._];if(Ze[x]?(U[1]+=ur(b)*R,td(_[3])>.1?U[2]+=ys(b)*R:U[0]+=ys(b)*R):(U[0]+=ys(b)*R,U[2]+=ur(b)*R),g(x,U)&&L(U))return U}}return null},gap:(x,_,L,E)=>{let R=ys(_[3]),z=ur(_[3]),T=L-_[0],b=E-_[2],U=T*R-b*z,$=T*z+b*R;if(dr[x])return no(U,$)-dr[x][1];let W=n[x],v=x==="nook"?.14:0;return no(On(W.min.x+v-U,0,U-W.max.x+v),On(W.min.z+v-$,0,$-W.max.z+v))},over:(x,_,L,E)=>{let R=ys(_[3]),z=ur(_[3]),T=L-_[0],b=E-_[2],[U,$]=La[x];return no((T*R-b*z)/U,(T*z+b*R)/$)<1}}}var{sin:re,cos:Ii,abs:vs,min:qn,max:Bn,PI:Be,hypot:Li,atan2:mr,floor:Di,exp:Na}=Math,Fe=(i,t,e)=>i+(t-i)*e,Yn=i=>(i=Bn(0,qn(1,i)),i*i*(3-2*i)),Fn=(i,t)=>{let e=(t-i)%(2*Be);return e>Be&&(e-=2*Be),e<-Be&&(e+=2*Be),e},Pn=(i,t,e,n=.5)=>Yn((i-t)/n)*(1-Yn((i-e)/n));function nd(i,t,e,n,s){let o=1.32/Eh,{W:a,D:l,me:c}=n.size,h=t.it,f=i.B,u=i.g,d=(I,at=0,ot=0,dt=0)=>(h[I].updateMatrixWorld(!0),new B(at,ot,dt).applyMatrix4(h[I].matrixWorld));u.scale.setScalar(o);let g=t.hand;for(let I in g)g[I].scale.setScalar(1/o),g[I].visible=!1,f.chest.add(g[I]);let y=(I,at,ot,dt,Nt=0,kt=0,ae=0)=>{g[I].visible=!0,g[I].position.set(at,ot-.8,dt),g[I].rotation.set(Nt,kt,ae)},m={},p=(I,at)=>m[I]??(m[I]=(()=>{let ot=document.createElement("canvas");ot.width=ot.height=96;let dt=ot.getContext("2d");return at(dt),bn(ot)})()),w=(I,at)=>ot=>{ot.font='700 74px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif',ot.textAlign="center",ot.textBaseline="middle",ot.lineJoin="round",ot.strokeStyle="#fffaf0",ot.lineWidth=12,ot.strokeText(I,48,52),ot.fillStyle=at,ot.fillText(I,48,52)},x=I=>{I.beginPath(),I.moveTo(48,82),I.bezierCurveTo(-6,44,18,6,48,32),I.bezierCurveTo(78,6,102,44,48,82),I.lineJoin="round",I.strokeStyle="#fffaf0",I.lineWidth=10,I.stroke(),I.fillStyle="#ef8296",I.fill()},_=I=>at=>{let ot=at.createRadialGradient(48,48,0,48,48,46);ot.addColorStop(0,`rgba(${I},.9)`),ot.addColorStop(1,`rgba(${I},0)`),at.fillStyle=ot,at.fillRect(0,0,96,96)},L={note:[()=>p("note",w("♪","#d9785a")),.24,1.6],zz:[()=>p("zz",w("z","#7f8fc4")),.22,2.6],heart:[()=>p("heart",x),.22,1.5],drop:[()=>p("drop",_("150,205,235")),.055,.55],steam:[()=>p("steam",_("255,255,255")),.16,1.8]},E=Array.from({length:14},()=>{let I=new er(new ls({transparent:!0,depthWrite:!1,toneMapped:!1}));return I.visible=!1,I.renderOrder=5,t.g.add(I),{s:I,t:9,n:1}}),R=(I,at,ot)=>{let dt=E.find(Ne=>!Ne.s.visible);if(!dt)return;let[Nt,kt,ae]=L[I];dt.s.material.map=Nt(),dt.s.material.needsUpdate=!0,dt.s.scale.setScalar(kt),dt.z=kt,dt.s.position.copy(at),dt.v=ot,dt.t=0,dt.n=ae,dt.kind=I,dt.s.visible=!0},z=I=>{for(let at of E)if(at.s.visible){at.t+=I;let ot=at.t/at.n;if(ot>=1){at.s.visible=!1;continue}at.s.position.x+=at.v[0]*I,at.s.position.y+=at.v[1]*I,at.s.position.z+=at.v[2]*I,at.kind==="drop"?at.v[1]-=3.4*I:at.s.scale.setScalar(at.z*(.6+.5*Yn(ot*3))),at.s.material.opacity=(at.kind==="steam"?.38:1)*qn(1,ot*6)*(1-Yn((ot-.6)/.4))}},T=(I,at,ot,dt=0)=>Di((I+dt)/ot)!==Di((I-at+dt)/ot),b=(I=0,at=2.5,ot=0)=>new B(I,at,ot).multiplyScalar(o).applyAxisAngle(new B(0,1,0),u.rotation.y).add(u.position),U=new B,$=.12,W=Math.ceil(a/$),v=Math.ceil(l/$),D=new Uint8Array(W*v),N=new dn,H={},F=I=>-a/2+(I+.5)*$,it=I=>-l/2+(I+.5)*$,gt=I=>Bn(0,qn(W-1,Di((I+a/2)/$))),ct=I=>Bn(0,qn(v-1,Di((I+l/2)/$))),_t=[];function Ct(){_t.length=0,t.g.updateMatrixWorld(!0);for(let I in H)delete H[I];for(let I in h){if(!s.has(I)||(H[I]=s.pl.box[I].clone().applyMatrix4(h[I].matrixWorld),I==="snack"||pr[I]||Ze[I]))continue;let at=h[I].position;_t.push({k:I,p:[at.x,at.y,at.z,h[I].rotation.y],m:H[I].max.y>.55?.36:.25})}for(let I=0;I<v;I++)for(let at=0;at<W;at++)D[I*W+at]=ht(F(at),it(I))<0?1:0}function ht(I,at){let ot=qn(I+a/2-.36,a/2-.28-I,at+l/2-.36,l/2-.26-at);for(let dt of _t)ot=qn(ot,s.pl.gap(dt.k,dt.p,I,at)-dt.m);return ot}let bt=(I,at)=>{let[ot,dt]=k(I,at),Nt=new Uint8Array(W*v),kt=[ct(dt)*W+gt(ot)];for(Nt[kt[0]]=1;kt.length;){let ae=kt.pop(),Ne=ae%W,fe=Di(ae/W);for(let[Tn,ee]of[[1,0],[-1,0],[0,1],[0,-1]]){let oe=Ne+Tn,S=fe+ee,Z=S*W+oe;oe<0||S<0||oe>=W||S>=v||Nt[Z]||D[Z]===1||(Nt[Z]=1,kt.push(Z))}}return Nt},P=(I,at=.45,ot=bt(U.x,U.z))=>{let dt=null,Nt=1e9;return I.forEach((kt,ae)=>{let Ne=gt(kt.x),fe=ct(kt.z);if(ht(kt.x,kt.z)>=0&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([ee,oe])=>ot[(fe+oe)*W+Ne+ee])){ae*.05<Nt&&(Nt=ae*.05,dt=kt.clone(),dt.r=kt.r);return}for(let ee=-5;ee<=5;ee++)for(let oe=-5;oe<=5;oe++){let S=Ne+oe,Z=fe+ee;if(S<0||Z<0||S>=W||Z>=v||!ot[Z*W+S])continue;let st=Li(F(S)-kt.x,it(Z)-kt.z),rt=st*2+ae*.05;st<=at&&rt<Nt&&(Nt=rt,dt=new B(F(S),0,it(Z)),dt.r=kt.r)}}),dt},k=(I,at)=>{let ot=null,dt=1e9;for(let Nt=0;Nt<v;Nt++)for(let kt=0;kt<W;kt++)if(!D[Nt*W+kt]){let ae=Li(F(kt)-I,it(Nt)-at);ae<dt&&(dt=ae,ot=[F(kt),it(Nt)])}return ht(I,at)>=0||!ot?[I,at]:ot},q=(I,at)=>{let ot=Math.ceil(Li(at[0]-I[0],at[1]-I[1])/.05);for(let dt=1;dt<ot;dt++)if(ht(Fe(I[0],at[0],dt/ot),Fe(I[1],at[1],dt/ot))<-.015)return!1;return!0};function K(I,at){if(I=k(...I),at=k(...at),q(I,at))return[I,at];let ot=new Float32Array(W*v).fill(1e9),dt=new Int32Array(W*v).fill(-1),Nt=ct(I[1])*W+gt(I[0]),kt=ct(at[1])*W+gt(at[0]),ae=new Set([Nt]);ot[Nt]=0,D[Nt]&&(D[Nt]=2);let Ne=ee=>Li(ee%W-kt%W,Di(ee/W)-Di(kt/W));for(;ae.size;){let ee=-1,oe=1e9;for(let st of ae){let rt=ot[st]+Ne(st);rt<oe&&(oe=rt,ee=st)}if(ee===kt)break;ae.delete(ee);let S=ee%W,Z=Di(ee/W);for(let st=-1;st<2;st++)for(let rt=-1;rt<2;rt++){if(!rt&&!st)continue;let nt=S+rt,Tt=Z+st;if(nt<0||Tt<0||nt>=W||Tt>=v)continue;let Lt=Tt*W+nt;if(D[Lt]===1&&Lt!==kt||rt&&st&&(D[Z*W+nt]===1||D[Tt*W+S]===1))continue;let Wt=ot[ee]+Li(rt,st);Wt<ot[Lt]&&(ot[Lt]=Wt,dt[Lt]=ee,ae.add(Lt))}}if(D[Nt]===2&&(D[Nt]=1),dt[kt]<0)return null;let fe=[at];for(let ee=dt[kt];ee>=0&&ee!==Nt;ee=dt[ee])fe.unshift([F(ee%W),it(Di(ee/W))]);fe.unshift(I);let Tn=[fe[0]];for(let ee=0;ee<fe.length-1;){let oe=fe.length-1;for(;oe>ee+1&&!q(fe[ee],fe[oe]);)oe--;Tn.push(fe[oe]),ee=oe}return Tn}let J=(I,at,ot)=>s.has(I)&&s.pl.over(I,s.P[I],at,ot),et=(I,at)=>J("nook",I,at)?s.P.nook[1]+.023:J("rug",I,at)?.031:0,V=[.298,-.313,.03],Y=new gn,C=new Hn,G=[1,-1].map(I=>new B(V[0]*I,V[1],V[2]).normalize()),X=new B,ut=1,Q=(I,at)=>{for(let ot of["hip","chest","head","legL","legR"])f[ot].quaternion.slerp(Y.setFromEuler(C.set(...I[ot]??[0,0,0])),at);[["armL",1],["armR",-1]].forEach(([ot,dt],Nt)=>{let kt=I[ot]??V;f[ot].quaternion.slerp(Y.setFromUnitVectors(G[Nt],X.set(kt[0]*dt,kt[1],kt[2]).normalize()),at)})},Rt=(I,at=.12)=>({legL:[-1.42+re(I*2.2)*at,.16,0],legR:[-1.42-re(I*2.2)*at,-.16,0]}),Mt=I=>I-.25*o,A=I=>I.map((at,ot)=>[vs(Fn(M,at.r))+ot*.01,at]).sort((at,ot)=>at[0]-ot[0]).map(at=>at[1]),M=Be/4,tt={sofa:{say:()=>n.night===1?"ソファでうとうとしています":"ソファでひとやすみ中です",dur:14,az:.42,spot:()=>({near:[d("sofa",0,0,1),d("sofa",-.5,0,1),d("sofa",.5,0,1),d("sofa",0,0,.86),d("sofa",-.6,0,.86),d("sofa",.6,0,.86)],seat:d("sofa",0,Mt(eo),.19),r:h.sofa.rotation.y+.12}),pose(I,at){let ot=n.night===1&&I>1.5;return ot&&(wt=1,T(I,at,1.7)&&R("zz",b(.45,2.35,.35),[.1,.26,.05])),ot?{...Rt(0,0),armL:[.3,-.3,.18],armR:[.3,-.3,.18],head:[.24+re(I*1.1)*.06,.1,.16+re(I*.55)*.03],chest:[.05,0,.03]}:{...Rt(I,.17),armL:[.34,-.28,.12],armR:[.34,-.28,.12],head:[-.03,re(I*.6)*.3,re(I*1.1)*.07],chest:[0,0,re(I*1.1)*.03]}}},tea:{say:()=>"お茶を飲んでいます",dur:16,az:.1,spot(){let I=h.table.position,at=A(["stool2","stool","chair"].filter(ot=>s.has(ot)&&Li(h[ot].position.x-I.x,h[ot].position.z-I.z)<1.3).map(ot=>{let dt=h[ot].position,Nt=mr(I.x-dt.x,I.z-dt.z);return{seat:new B(dt.x,dt.y+Mt(ot==="chair"?.51:.44),dt.z),r:Nt,near:[-Be/2,Be/2,-2.2,2.2,Be,-1.2,1.2].map(kt=>new B(dt.x+re(Nt+kt)*.7,0,dt.z+Ii(Nt+kt)*.7))}})).find(ot=>P(ot.near,.3));return at||{r:0,near:A([.8,-.8,2.4,-2.4,0,Be,1.6,-1.6].map(ot=>{let dt=new B(I.x+re(ot)*1,0,I.z+Ii(ot)*1);return dt.r=ot+Be,dt}))}},on(){h.snack.userData.cup.visible=!1},off(){h.snack.userData.cup.visible=!0,g.cup.visible=!1},pose(I,at){let ot=I%5.2,dt=Pn(ot,1.6,3.3,.6),Nt=Fe(1.04,1.34,dt);y("cup",0,Nt,Fe(.7,.8,dt),-.42*Pn(ot,2.1,3.2,.35),Be),dt<.2&&T(I,at,.9)&&R("steam",b(0,1.35,.72),[.01,.16,0]);let kt=Pn(ot,3.9,4.8,.3);return{...Ft.seat?Rt(I,.08):{},armL:[-.12,Fe(-.12,.13,dt),.42],armR:[-.12,Fe(-.12,.13,dt),.42],head:[Fe(.1,-.1,Pn(ot,2.1,3.2,.35)),0,kt*.13*re(I*7)],chest:[-.02,0,0]}}},desk:{say:()=>"配信をがんばっています",dur:20,az:.3,spot(){let I=s.P.desk,at=h.chair.position,ot=(at.x-I[0])*Ii(I[3])-(at.z-I[2])*re(I[3]),dt=(at.x-I[0])*re(I[3])+(at.z-I[2])*Ii(I[3]);if(s.has("chair")&&vs(ot)<.3&&dt<.85&&dt>.4){let Nt={near:[d("chair",-.72,0,.22),d("chair",.72,0,.22),d("chair",0,0,.74)],seat:d("chair",0,Mt(.51),0),r:I[3]+Be};if(P(Nt.near))return Nt}return{near:[d("desk",-.05,0,.76)],r:I[3]+Be}},on(){this.sit=!!Ft.seat,this.b=h.chair.rotation.y,h.desk.userData.live2(.75)},off(){this.sit&&(h.chair.rotation.y=this.b),h.desk.userData.live2(n.night?.5:.25)},pose(I,at){let ot=I%10,dt=Pn(ot,5.4,8.7,.8),Nt=dt*2.2;this.sit&&(h.chair.rotation.y=this.b+Nt);let kt=this.sit?Rt(I,.05):{},ae=re(I*13),Ne=re(I*13+2);return dt>.95&&T(I,at,1.1)&&R("note",b(-.5,2.6,0),[-.05,.25,.05]),dt>.05?{turn:Nt,...kt,armL:[.42,.1+re(I*9)*.1,.1],armR:[.3,-.28,.16],head:[-.04,0,re(I*4.5)*.08]}:{turn:Nt,...kt,armL:[-.02,-.1+ae*.05,.42],armR:[-.02,-.1+Ne*.05,.42],head:[.05,re(I*.8)*.1,re(I*1.7)*.04],chest:[.08,0,0]}}},nook:{say:()=>"絵本を読んでいます",dur:18,az:.62,spot:()=>({near:[d("nook",-.42,0,-.8),d("nook",-.24,0,.86),d("nook",-1.05,0,0)],seat:d("nook",-.24,Mt(.21),-.04),r:h.nook.rotation.y+.55}),on(){h.nook.userData.book.visible=!1},off(){h.nook.userData.book.visible=!0,g.book.visible=!1},pose(I){let at=I%4.4,ot=Yn((at-3.5)/.8);return y("book",0,1,.74,.55),g.book.userData.page.rotation.z=Fe(.22,Be-.22,ot),{...Rt(I,.05),armL:[-.02,-.1,.42],armR:[-.02,-.1+Pn(at,3.4,4.1,.25)*.1,.42],head:[.2,Fe(-.12,.12,Yn(at/3.4))*(1-ot),0],chest:[.03,0,0]}}},flowers:{say:()=>"お花に水をあげています",dur:13,az:.45,spot:()=>({r:0,near:A([[-.05,-.66,0],[.05,.66,Be],[-.95,0,Be/2],[.95,0,-Be/2]].map(([I,at,ot])=>{let dt=d("flowers",I,0,at).setY(0);return dt.r=h.flowers.rotation.y+ot,dt}))}),off(){g.can.visible=!1},pose(I,at){let ot=I%6,dt=Pn(ot,.9,4.6,.5),Nt=re(I*1.3)*.3;if(y("can",.2,1.08,.66,Fe(-.05,.62,dt)),dt>.9&&T(I,at,.07)){g.can.updateMatrixWorld(!0);let kt=new B(...g.can.userData.tip).applyMatrix4(g.can.matrixWorld),ae=u.rotation.y;R("drop",kt,[re(ae)*.42+(Math.random()-.5)*.12,-.1,Ii(ae)*.42+(Math.random()-.5)*.12])}return{turn:Nt*dt,armL:[-.1,-.02,.42],armR:[-.18,-.04,.42],head:[.2,0,re(I*1.3)*.06],chest:[.07*dt,0,0]}}},trophy:{say:()=>"トロフィーを見て、よろこんでいます",dur:13,az:.6,spot:()=>({near:[1.18,1.5,.85].flatMap(I=>[-.05,-.5,.5].map(at=>d("trophy",at,0,I).setY(0))),r:h.trophy.rotation.y+Be}),pose(I,at){let ot=I%6.5,dt=Pn(ot,2.6,5.9,.5),Nt=dt>.9?vs(re(I*6)):0;return dt>.95&&T(I,at,.55)&&R("heart",b((Math.random()-.5)*1.6,2.4,.2),[(Math.random()-.5)*.2,.35,.05]),{turn:Fn(Ft.r,M)*dt,lift:Nt*.13,armL:[.42,Fe(-.28,.13,dt),.12],armR:[.42,Fe(-.28,.13,dt),.12],head:[Fe(-.34,-.04,dt),0,dt*re(I*6)*.06]}}},stars:{say:()=>"お星さまと遊んでいます",dur:14,az:.8,spot:()=>({near:[[.25,1.3],[-.25,1.3],[0,1.7],[.6,1.2],[-.6,1.2]].map(([I,at])=>d("mobile",I,0,at).setY(0)),r:h.mobile.rotation.y+Be-.55}),off(){h.mobile.userData.wind=0},pose(I,at){let ot=I%5,dt=Pn(ot,2.5,4.6,.45),Nt=Pn(ot,1.5,1.75,.25),kt=Pn(ot,1.2,2.2,.3),ae=h.mobile.userData;return ae.wind=Fe(ae.wind,ot>1.7&&ot<2.1?1:0,1-Na(-at*(ot>1.7&&ot<2.1?12:1.1))),dt>.9&&T(I,at,.9)&&R("note",b(.6,2.5,0),[.06,.28,.04]),{turn:Fn(Ft.r,M)*dt,lift:Nt*.24,armL:[.38,Fe(-.24,.12,Bn(kt,dt)),.26],armR:[.38,Fe(-.24,.12,Bn(kt,dt)),.26],head:[-.36*(1-dt),re(I*.9)*.12*(1-dt),re(I*3)*.1*dt],legL:[Nt*.4,0,.1*Nt],legR:[Nt*.4,0,-.1*Nt]}}},shelf:{say:()=>"本をえらんでいます",dur:14,az:.85,spot:()=>({near:[d("shelf",.05,0,.95),d("shelf",-.3,0,.95),d("shelf",.4,0,.95)],r:h.shelf.rotation.y+Be}),off(){g.book.visible=!1},pose(I){let at=Yn((I-5)/.8);return at>.4&&(y("book",0,1.02,.74,.55),g.book.userData.page.rotation.z=Fe(.22,Be-.22,Yn((I%3.6-2.7)/.8))),at<.5?{turn:Fn(Ft.r,M)*at,head:[re(I*1.2)*.26-.05,re(I*.8)*.25,0],armL:[.3,-.3,.1],armR:[.02,Fe(-.3,.1,Pn(I,2.6,4.7,.5)),.42]}:{turn:Fn(Ft.r,M)*at,armL:[-.02,-.1,.42],armR:[-.02,-.1,.42],head:[.2,re(I*1.1)*.1,re(I*2)*.03]}}},dance:{say:()=>"ごきげんにおどっています",dur:14,az:M,spot:()=>({near:s.has("rug")?[[0,0],[.6,0],[-.6,0],[0,.5],[0,-.5]].map(([I,at])=>d("rug",I,0,at).setY(0)):[new B(0,0,.4),new B(0,0,1.2),u.position.clone().setY(0)],r:M}),pose(I,at){let ot=I*5.2,dt=re(ot),Nt=I%7,kt=Yn((Nt-5.4)/1.1);return T(I,at,.8)&&R("note",b(dt>0?.8:-.8,2.3,.2),[dt*.12,.32,0]),{turn:kt*2*Be,live:Nt>5.4&&Nt<6.6,side:dt*.1,lift:vs(Ii(ot))*.055,hip:[0,0,dt*.1],chest:[0,dt*.16,-dt*.13],head:[0,0,dt*.13],armL:[.42,dt*.22-.05,.12],armR:[.42,-dt*.22-.05,.12],legL:[Bn(0,dt)*-.35,0,0],legR:[Bn(0,-dt)*-.35,0,0]}}},sun:{say:()=>n.morn?"朝日をあびて、のびをしています":n.night===1?"お月さまをながめています":"窓の外をながめています",dur:14,az:.6,spot:()=>({near:[1.5,1.9,1.05,2.3].flatMap(I=>[.2,-.5,.8].map(at=>d("window",at,0,I).setY(0))),r:h.window.rotation.y+Be}),pose(I,at){let ot=I%7.5,dt=Pn(ot,n.morn?1.6:3.6,6.4,.7),Nt=n.morn?Pn(ot,2.6,5.4,.6):0,kt=re(I*1.5);return Nt>.6&&(wt=1),!n.morn&&dt>.95&&T(I,at,1.6)&&R(n.night===1?"heart":"note",b(.6,2.5,0),[.05,.28,.04]),{turn:Fn(Ft.r,M)*dt,lift:Nt*.045,side:kt*.02*Nt,armL:[Fe(.3,.36,Nt),Fe(-.3,.27,Nt)+kt*.015*Nt,Fe(.05,-.04,Nt)],armR:[Fe(.3,.36,Nt),Fe(-.3,.27,Nt)-kt*.015*Nt,Fe(.05,-.04,Nt)],head:[Fe(-.24*(1-dt),-.2,Nt),0,kt*.05],chest:[-.07*Nt,0,kt*.05*Nt]}}},rest:{say:()=>"お部屋でのんびりしています",dur:5,az:M,spot:()=>({near:[u.position.clone().setY(0)],r:M}),pose:I=>n.watch?{turn:Fn(M,mr(n.watch.x-u.position.x,n.watch.z-u.position.z)),head:[Bn(-.3,qn(.18,(.7-n.watch.y)*.22)),0,re(I*2.2)*.05],armL:V,armR:V}:{head:[0,re(I*.9)*.22,re(I*1.3)*.05],armL:[.298,-.313,.03],armR:[.298,-.313,.03]}}},ft={sofa:"sofa",tea:"table",desk:"desk",nook:"nook",flowers:"flowers",trophy:"trophy",stars:"mobile",shelf:"shelf",sun:"window"},pt="rest",lt="do",It=0,Et=0,Ut=[],Ft={near:u.position,r:M},wt=0,Vt=null,Xt=null,$t=0,zt=M,jt=2,ie=0,ge=1;u.position.set(c[0],0,c[1]),u.rotation.y=M,U=u.position.clone(),Ct();{let[I,at]=k(...c);u.position.set(I,0,at),U.copy(u.position)}Ft={near:u.position.clone(),r:M};let j=[],Ot=(I,at)=>{if(ft[I]&&!s.has(ft[I]))return null;let ot=at?{near:[at],r:M}:tt[I].spot(),dt=P(ot.near,I==="rest"||I==="dance"?9:.45);return dt&&{...ot,near:dt.setY(0),r:dt.r??ot.r}},mt=()=>{pt="rest",Ft={near:u.position.clone().setY(0),r:M},lt="do",It=0,ge=1},xt=(I,at)=>{U.copy(u.position);let ot=Ot(I,at),dt=ot&&K([u.position.x,u.position.z],[ot.near.x,ot.near.z]);if(!dt){j.push("道なし "+I),mt(),n.say?.(tt.rest.say(),pt,lt);return}pt=I,Ft=ot,Ut=dt.slice(1),Ft.seat||(Ft.near=new B(dt.at(-1)[0],0,dt.at(-1)[1])),lt="walk",It=0,ge=1,n.say?.("とことこ歩いています",pt,lt)},Bt=(I,at)=>{if(lt==="hop"||lt==="down")return Xt=[I,at],!0;if(!Ot(I,at))return n.say?.("そこまで行けないみたいです",pt,lt),!1;if(lt==="do"&&(tt[pt].off?.(),Ft.seat)){let ot=Ft.near,dt=k(ot.x,ot.z);return Vt={a:u.position.clone(),b:new B(dt[0],et(...dt),dt[1]),r0:u.rotation.y,r1:mr(dt[0]-u.position.x,dt[1]-u.position.z)},lt="down",It=0,ge=1,Xt=[I,at],n.say?.("よいしょ",pt,lt),!0}return xt(I,at),!0},Ht=()=>{if(lt==="hop"||lt==="down"||lt==="do"&&Ft.seat||ht(u.position.x,u.position.z)>-.06)return!1;let I=k(u.position.x,u.position.z);return Li(I[0]-u.position.x,I[1]-u.position.z)<.03?!1:(lt==="do"&&tt[pt].off?.(),Vt={a:u.position.clone(),b:new B(I[0],et(...I),I[1]),r0:u.rotation.y,r1:u.rotation.y},lt="down",It=0,ge=1,Xt=["rest"],n.say?.("おっとっと",pt,lt),!0)},te=()=>{$t||($t=2.2),R("heart",b(0,2.7,.2),[0,.3,.05])};function De(){lt="do",It=0,ge=1,tt[pt].on?.(),n.say?.(tt[pt].say(),pt,lt)}let qe=I=>{let at=n.eye,ot=pt==="rest"||pt==="dance";if(!at)return I;let dt=mr(at.x-u.position.x,at.z-u.position.z),Nt=Li(at.x-u.position.x,at.z-u.position.z);I={...I},ot&&(I.turn=Fn(Ft.r,dt),I.live=0,I.side=0);let kt=Bn(-.8,qn(.8,Fn(u.rotation.y,dt))),ae=-qn(.32,mr(at.y-u.position.y-.85,Nt)*.55);return wt=0,I.head=[ae,kt,n.pose==="tilt"?.3:0],(ot||pt==="sofa")&&(n.pose==="wave"&&(I.armL=[.42,.12+re(It*9)*.1,.12],I.armR=V,I.head[2]=.1),n.pose==="cheer"&&(I.armL=I.armR=[.36,.29+re(It*6)*.02,.04],I.chest=[-.05,0,0]),n.pose==="tilt"&&(I.armL=I.armR=V,I.chest=[0,0,.05]),pt==="rest"&&n.pose==="look"&&(I.armL=I.armR=V)),I};function xe(I){It+=I,wt=0;let at=lt==="hop"||lt==="down",ot={},dt=1-Na(-I*11),Nt=et(u.position.x,u.position.z),kt=0,ae=!1;if(lt!=="hop"&&!(lt==="do"&&Ft.seat)&&!at&&U.copy(u.position),lt==="walk"){Et+=I,ae=!0;let oe=.92*I;for(;oe>0&&Ut.length;){let[st,rt]=Ut[0],nt=st-u.position.x,Tt=rt-u.position.z,Lt=Li(nt,Tt);if(Lt>1e-4&&(zt=mr(nt,Tt)),Lt<=oe)u.position.x=st,u.position.z=rt,oe-=Lt,Ut.shift();else{let Wt=Bn(.35,Ii(Fn(u.rotation.y,zt)));u.position.x+=nt/Lt*oe*Wt,u.position.z+=Tt/Lt*oe*Wt,oe=0}}u.rotation.y+=Fn(u.rotation.y,zt)*(1-Na(-I*9));let S=Et*11.5,Z=re(S);kt=vs(Ii(S))*.028,ot={legL:[Z*.55,0,0],legR:[-Z*.55,0,0],armL:[.32,-.28,-Z*.2],armR:[.32,-.28,Z*.2],hip:[0,0,Z*.045],head:[.02,0,-Z*.05],chest:[.04,0,0]},Ut.length||(Ft.seat?(Vt={a:u.position.clone(),b:Ft.seat,r0:u.rotation.y,r1:Ft.r},lt="hop",It=0):De())}else if(lt==="hop"||lt==="down"){ae=!0;let oe=qn(1,It/.62),S=Yn(oe);u.position.lerpVectors(Vt.a,Vt.b,S),Nt=u.position.y,kt=re(Be*oe)*.26,u.rotation.y=Vt.r0+Fn(Vt.r0,Vt.r1)*S;let Z=lt==="hop"?Yn((oe-.35)/.6):1-Yn(oe/.6);if(ot={legL:[-1.42*Z,.1,0],legR:[-1.42*Z,-.1,0],armL:[.42,.02,.12],armR:[.42,.02,.12]},oe>=1)if(lt==="hop"){if(De(),Xt){let st=Xt;Xt=null,Bt(...st)}}else{let st=Xt??["rest"];Xt=null,xt(...st)}}else{let oe=tt[pt];ot=oe.pose.call(oe,It,I)??{},n.pose&&(ot=qe(ot)),Ft.seat&&(Nt=Ft.seat.y),kt=ot.lift??0,u.rotation.y+=Fn(u.rotation.y,Ft.r+(ot.turn??0))*(1-Na(-I*(ot.live?30:10)));let S=ot.side??0;u.position.x=(Ft.seat??Ft.near).x+Ii(Ft.r)*S,u.position.z=(Ft.seat??Ft.near).z-re(Ft.r)*S,n.auto&&It>oe.dur&&!Xt&&Bt(un())}$t>0&&($t=Bn(0,$t-I),lt==="do"&&!["cup","book","can"].some(oe=>g[oe].visible)&&(ot={...ot,armL:[.42,.1+re(It*11)*.11,.12]},Ft.seat||(kt+=vs(re($t*7))*.1*qn(1,$t)))),u.position.y=Fe(u.position.y-ie,Nt,at?1:dt),ie=kt,u.position.y+=kt,Q(ot,dt),ut+=I;let Ne=re(ut*1.9);f.chest.scale.set(1+Ne*.008,1+Ne*.01,1+Ne*.014),f.head.scale.set(1/(1+Ne*.008),1/(1+Ne*.01),1/(1+Ne*.014)),i.sprout.rotation.set(re(ut*1.3)*.05-kt*.6,0,re(ut*1.7+.6)*.08+(lt==="walk"?re(Et*11.5)*.14:0)),jt-=I,jt<-.16&&(jt=2+Math.random()*3.2);let fe=wt?.1:jt<0?Bn(.09,vs(jt+.08)/.08):1;i.eyes.forEach(oe=>{oe.scale.y+=(.098*fe-oe.scale.y)*(wt?dt:1)});let Tn=Ft.seat&&lt==="do"?Ft.seat.y+.25*o:et(u.position.x,u.position.z);e.position.set(u.position.x,Tn+.007,u.position.z),e.rotation.z=u.rotation.y,e.scale.setScalar(o*1.25*(1-qn(.5,kt*1.6))),e.visible=!(lt==="hop"||lt==="down"),z(I);let ee=ge;return ge=0,{moved:ae||kt>.01||!!ot.turn||!!ot.side,bake:ee&&(lt==="do"?"with":"without")}}let cn={morn:{sun:6,tea:4,flowers:4,desk:1,nook:1,shelf:2,dance:2},day:{sun:1,sofa:2,tea:3,desk:3,nook:2,flowers:3,trophy:2,stars:2,shelf:2,dance:2},eve:{sun:2,sofa:3,tea:3,desk:2,nook:3,flowers:1,trophy:1,stars:2,shelf:2,dance:2},night:{sun:2,sofa:6,tea:2,desk:3,nook:3,stars:2,shelf:1}},un=()=>{let I={...cn[n.morn?"morn":n.night===1?"night":n.night?"eve":"day"]};delete I[pt];for(let ot in I)Ot(ot)||delete I[ot];let at=Math.random()*Object.values(I).reduce((ot,dt)=>ot+dt,0);for(let ot in I)if((at-=I[ot])<0)return ot;return"rest"};return{lost:()=>Object.keys(ft).filter(I=>s.has(ft[I])&&!Ot(I)),dodge:Ht,find:Ot,NEED:ft,step:xe,go:Bt,poke:te,pick:un,survey:Ct,path:K,room:ht,solid:_t,log:j,A:tt,OWN:{sofa:"sofa",lamp:"sofa",table:"tea",snack:"tea",stool:"tea",stool2:"tea",desk:"desk",chair:"desk",nook:"nook",yarn:"nook",flowers:"flowers",trophy:"trophy",chest:"trophy",mobile:"stars",plant:"stars",window:"sun",shelf:"shelf",frame:"shelf",rug:"dance"},bx:H,snap:k,bake(){ge=1},wink(){wt||(jt=Bn(jt,1),i.eyes.forEach(I=>{I.scale.y=.098}))},get act(){return pt},get phase(){return lt},get t(){return It},get spot(){return Ft},say:()=>lt==="do"?tt[pt].say():null}}var{abs:Oa,hypot:Py,PI:Fa,round:Th,max:Iy,min:Bx}=Math,Ly=-500,Dy=Fa/4;function id(i,t,e){let n=i.it,s=Object.keys(n).filter(G=>!Ua[G]),r=Object.fromEntries(s.map(G=>[G,[...t.place[G]]])),o=ed(n,t),a=structuredClone(r),l=structuredClone(r),c=new Set,h=[],f=[],u=()=>JSON.stringify({p:a,last:l,out:[...c]}),d=()=>Object.fromEntries(s.filter(G=>!c.has(G)).map(G=>[G,a[G]])),g=(G,X)=>Ze[G]||G==="rug"||c.has("rug")?X[1]:o.over("rug",a.rug,X[0],X[2])||G==="nook"&&o.cross(o.spin(o.flat.nook,X),o.spin(o.flat.rug,a.rug))?.027:0,y=(G,X,ut=0)=>{let Q=n[G];if(Q.position.set(X[0],X[1]+ut,X[2]),Q.rotation.y=X[3],G==="table"){let Rt=n.snack;Rt.position.set(X[0],X[1]+ut+.61,X[2]),Rt.rotation.y=X[3]+.5}},m=()=>{for(let G of s)c.has(G)?y(G,[0,Ly,0,0]):(Ze[G]||(a[G][1]=g(G,a[G])),y(G,a[G]))},p=G=>{let X=JSON.parse(G),ut=Q=>Array.isArray(Q)&&Q.length===4&&Q.every(Rt=>Number.isFinite(Rt)&&Oa(Rt)<20);for(let Q of s)a[Q]=o.keep(Q,ut(X.p?.[Q])?X.p[Q]:r[Q]),l[Q]=ut(X.last?.[Q])?X.last[Q]:[...a[Q]];c=new Set((X.out??[]).filter(Q=>s.includes(Q))),m()},w=!0,x=()=>{w=e.save(JSON.parse(u()))!==!1};try{let G=e.load();G&&p(JSON.stringify(G))}catch{a=structuredClone(r),c=new Set}m();let _=G=>G===u()?!1:(h.push(G),h.length>60&&h.shift(),f=[],x(),!0),L=(G,X)=>G.length?(X.push(u()),p(G.pop()),x(),!0):!1,E=G=>{if(G!=="desk"||c.has("chair"))return null;let X=n.desk.position,ut=n.chair.position,Q=a.desk[3],Rt=ut.x-X.x,Mt=ut.z-X.z,A=Rt*Math.cos(Q)-Mt*Math.sin(Q),M=Rt*Math.sin(Q)+Mt*Math.cos(Q);return Oa(A)<.45&&M>.4&&M<.95?{u:A,v:M,r:a.chair[3]-Q}:null},R=(G,X)=>[G[0]+X.u*Math.cos(G[3])+X.v*Math.sin(G[3]),0,G[2]-X.u*Math.sin(G[3])+X.v*Math.cos(G[3]),G[3]+X.r],z=(G,X)=>ut=>{let Q=d();if(o.hit(G,ut,Q,X?{chair:1}:{}))return!1;if(!X)return!0;let Rt=R(ut,X);return o.inside("chair",Rt)&&!o.hit("chair",Rt,{...Q,desk:ut})},T=(G,X,ut)=>{let Q=o.near(G,X,z(G,ut));return Q?(a[G]=Q,ut&&(a.chair=R(Q,ut)),!0):!1},b=document.createElement("canvas");b.width=b.height=128;let U=b.getContext("2d");U.fillStyle="rgba(255,255,255,.42)",U.beginPath(),U.roundRect(5,5,118,118,18),U.fill(),U.strokeStyle="#fff",U.lineWidth=6,U.stroke();let $=new Pt(new nn(1,1),new ke({map:new An(b),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.9}));$.visible=!1,$.renderOrder=4,i.g.add($);let W=(G,X,ut)=>{if($.visible=!!G,!G)return;let Q=o.box[G],Rt=Q.max.x-Q.min.x+.14,Mt=Ze[G]?Q.max.y-Q.min.y+.14:Q.max.z-Q.min.z+.14,A=(Q.min.x+Q.max.x)/2,M=(Q.min.z+Q.max.z)/2,tt=(Q.min.y+Q.max.y)/2;$.scale.set(Rt,Mt,1),$.material.color.set(ut?7319109:14701373);let ft=Math.cos(X[3]),pt=Math.sin(X[3]);Ze[G]?($.rotation.set(0,X[3],0),$.position.set(X[0]+A*ft+.012*pt,X[1]+tt,X[2]-A*pt+.012*ft)):($.rotation.set(-Fa/2,0,X[3]),$.position.set(X[0]+A*ft+M*pt,pr[G]?.04:.034,X[2]-A*pt+M*ft))},v=new or,D=new pe,N=new oi,H=new dn,F=new B,it=(G,X,ut)=>(v.setFromCamera(new St(G,X),ut),v),gt=(G,X,ut)=>{it(G,X,ut);let Q=s.filter(tt=>!c.has(tt)),Rt=tt=>{let ft=1e9,pt=null,lt=null;for(let It of tt){let Et=v.intersectObjects(It==="table"?[n.table,n.snack]:[n[It]],!0).find(Ut=>!Ut.object.material.transparent);Et&&Et.distance<ft&&(ft=Et.distance,pt=It,lt=Et.point.clone())}return pt&&{k:pt,at:lt,d:ft}},Mt=Rt(Q.filter(tt=>tt!=="rug"));if(Mt&&!Da[Mt.k])return Mt;let A=Mt,M=Mt?.d??1e9;if(!Mt||Da[Mt.k]){for(let tt of Q)if(!Da[tt]&&(D.copy(n[tt].matrixWorld).invert(),N.copy(v.ray).applyMatrix4(D),N.intersectBox(H.copy(o.box[tt]).expandByScalar(.05),F))){let ft=F.applyMatrix4(n[tt].matrixWorld).distanceTo(v.ray.origin);ft<M&&(M=ft,A={k:tt,at:F.clone(),d:ft})}}return A??Rt(["rug"].filter(tt=>!c.has(tt)))},ct=null,_t=new vn,Ct=new B,ht=t.W,bt=t.D;return{pl:o,K:s,NAME:xs,get P(){return a},has:G=>!c.has(Ua[G]??G),get out(){return s.filter(G=>c.has(G))},get saved(){return w},get drag(){return ct},pick:gt,grab:G=>{let X=a[G.k];if(ct={k:G.k,b:u(),m:E(G.k),o:[...X],p:[...X],y:G.at.y,dx:X[0]-G.at.x,dy:X[1]-G.at.y,dz:X[2]-G.at.z,left:Oa(X[3])>.1,good:!0},Ze[G.k]){let ut=ct.left?G.at.x+ht/2:G.at.z+bt/2;ct.dep=Iy(0,ut)}},move:(G,X,ut)=>{let Q=ct;if(!Q)return;it(G,X,ut);let Rt=[...Q.p];if(Ze[Q.k]){let Mt=v.ray.intersectPlane(_t.set(F.set(0,0,1),bt/2-Q.dep),Ct)?Ct.clone():null,A=v.ray.intersectPlane(_t.set(F.set(1,0,0),ht/2-Q.dep),Ct)?Ct.clone():null,M=A&&(!Mt||Mt.x<-ht/2+(Q.left?.25:0));if(!M&&!Mt)return;let tt=M===Q.left?M?Q.dz:Q.dx:0;Rt=M?[-ht/2,A.y+Q.dy,A.z+tt,Fa/2]:[Mt.x+tt,Mt.y+Q.dy,-bt/2,0],M!==Q.left&&(Q.left=M,Q.dx=Q.dz=0);for(let ft of[0,1,2])Rt[ft]=Th(Rt[ft]*20)/20}else{if(!v.ray.intersectPlane(_t.set(F.set(0,1,0),-Q.y),Ct))return;Rt=[Th((Ct.x+Q.dx)*20)/20,0,Th((Ct.z+Q.dz)*20)/20,Rt[3]]}Q.p=o.keep(Q.k,Rt),Q.good=z(Q.k,Q.m)(Q.p),Ze[Q.k]||(Q.p[1]=g(Q.k,Q.p)),y(Q.k,Q.p,Ze[Q.k]?0:.07),Q.m&&y("chair",R(Q.p,Q.m),.07),W(Q.k,Q.p,Q.good)},drop:G=>{let X=ct;if(ct=null,!X)return null;let ut=!G&&T(X.k,X.p,X.m);return m(),W(X.k,a[X.k],!0),{k:X.k,moved:ut&&_(X.b),slid:ut&&Py(a[X.k][0]-X.p[0],a[X.k][2]-X.p[2],Ze[X.k]?a[X.k][1]-X.p[1]:0)>.02,full:!G&&!ut}},spin:(G,X=1)=>{if(Ze[G])return null;let ut=u(),Q=E(G),Rt=a[G][3];for(let Mt=1;Mt<8;Mt++){let A=[...a[G]];A[3]=(Rt+X*Mt*Dy)%(2*Fa);let M=o.near(G,A,z(G,Q),Mt<2?.8:.3);if(M)return a[G]=M,Q&&(a.chair=R(M,Q)),m(),_(ut),W(G,a[G],!0),!0}return!1},nudge:(G,X,ut)=>{let Q=u(),Rt=E(G),Mt=[...a[G]],A=.1;Ze[G]?(Mt[1]+=ut*A,Oa(Mt[3])>.1?Mt[2]-=X*A:Mt[0]+=X*A):(Mt[0]+=X*A,Mt[2]-=ut*A);let M=o.keep(G,Mt);return z(G,Rt)(M)?(a[G]=M,Rt&&(a.chair=R(M,Rt)),m(),W(G,a[G],!0),_(Q)):!1},stow:G=>{let X=u();l[G]=[...a[G]],c.add(G),m(),W(null),_(X)},fetch:G=>{let X=u();c.delete(G);for(let ut of[l[G],r[G],Ze[G]?r[G]:[0,0,.9,r[G][3]]]){let Q=o.near(G,ut,z(G),ut===l[G]?.6:4);if(Q)return a[G]=Q,m(),_(X),!0}return c.add(G),!1},reset:()=>{let G=u();return a=structuredClone(r),l=structuredClone(r),c=new Set,m(),_(G)},show:W,check:()=>{let G=d(),X=[];for(let ut in G){o.inside(ut,G[ut])||X.push(ut+" はみ出し");let Q=o.hit(ut,G[ut],G);Q&&ut<Q&&X.push(ut+"×"+Q)}return X},apply:m,load:p,copy:u,undo:()=>L(h,f),redo:()=>L(f,h),get canUndo(){return h.length>0},get canRedo(){return f.length>0},first:r}}var Uy=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),sd=i=>{let t=Uy(i);return`<header><button id="r3-home">ホームへ</button><h1>${t}のお部屋</h1><p id="r3-say" role="status"></p></header>
<div class="st"><canvas aria-label="3Dのお部屋と、${t}。指やマウスで回せます"></canvas><button id="r3-look">眺める</button><button id="r3-photo">写真</button><button id="r3-edit">家具を動かす</button><button id="r3-pick">家具をえらぶ</button><button id="r3-back">もどる</button><p id="r3-hint" hidden>画面を押すと「もどる」が出ます</p><p id="r3-cap" aria-hidden="true" hidden><b></b><span></span></p><i id="r3-flash"></i><p id="r3-msg">${t}を呼んでいます…</p></div>
<footer><p class="tip" id="r3-tip" role="status" data-t="家具・床・${t}を押してみてね。指で回せます。">家具・床・${t}を押してみてね。指で回せます。</p><div class="g tools" role="group" aria-label="もようがえ"><button id="r3-undo">もどす</button><button id="r3-redo">やりなおす</button><button id="r3-reset">はじめの配置</button><button id="r3-done">できた</button></div><div class="g" id="r3-bag" role="group" aria-label="しまった家具"></div><div id="r3-pop" role="group" aria-label="えらんだ家具" hidden><b id="r3-name"></b><button id="r3-turn">回す</button><button id="r3-stow">しまう</button><button id="r3-shut" aria-label="閉じる">✕</button></div><div class="g acts" role="group" aria-label="${t}にお願いする"><button data-act="sofa" aria-pressed="false">ソファ</button><button data-act="tea" aria-pressed="false">お茶</button><button data-act="desk" aria-pressed="false">配信</button><button data-act="nook" aria-pressed="false">絵本</button><button data-act="shelf" aria-pressed="false">本棚</button><button data-act="flowers" aria-pressed="false">お花</button><button data-act="trophy" aria-pressed="false">トロフィー</button><button data-act="stars" aria-pressed="false">お星さま</button><button data-act="dance" aria-pressed="false">ダンス</button><button id="r3-auto" aria-pressed="true">おまかせ</button></div><div class="g w"><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕方</button><button data-k="time" data-v="night">夜</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div id="r3-ph" role="group" aria-label="写真"><div class="g top"><button id="r3-px">おわる</button><p class="tip" id="r3-pt" role="status"></p></div>
<div class="g"><div class="g" role="group" aria-label="写真の形"><button data-p="shape" data-v="sq">しかく</button><button data-p="shape" data-v="tate">たて</button><button data-p="shape" data-v="yoko">よこ</button></div><div class="g" role="group" aria-label="見え方"><button data-k="cam" data-v="all">全体</button><button data-k="cam" data-v="near">近く</button></div></div>
<div class="g" role="group" aria-label="${t}のポーズ"><button data-p="pose" data-v="">そのまま</button><button data-p="pose" data-v="look" aria-label="こっちを見る">こっち</button><button data-p="pose" data-v="wave">手をふる</button><button data-p="pose" data-v="cheer">ばんざい</button><button data-p="pose" data-v="tilt" aria-label="首をかしげる">こてん</button></div>
<div class="g" role="group" aria-label="背景の色"><button class="c" data-p="bg" data-v="room" aria-label="背景：お部屋の色"></button><button class="c" data-p="bg" data-v="white" aria-label="背景：白"></button><button class="c" data-p="bg" data-v="pink" aria-label="背景：ピンク"></button><button class="c" data-p="bg" data-v="blue" aria-label="背景：水色"></button><button class="c" data-p="bg" data-v="green" aria-label="背景：みどり"></button><button class="c" data-p="bg" data-v="none" aria-label="背景：なし（透明）"></button><button id="r3-name1" aria-pressed="false" aria-label="名前と日付を入れる">文字</button></div>
<div class="g shot"><button id="r3-shot">撮る</button><div class="g" role="group" aria-label="時間"><button data-k="time" data-v="morn">朝</button><button data-k="time" data-v="day">昼</button><button data-k="time" data-v="eve">夕</button><button data-k="time" data-v="night">夜</button></div></div></div></footer>`};var rd=[[-.6,.14],[.05,.14],[-.6,.79],[.05,.79]].map(([i,t])=>[i,t,i+.55,t+.57]);function od(i){let t=i.it.window,e=new Dt,n=new B(.3,-.46,1).normalize(),s=new B(0,.75,.06),r=9;e.visible=!1,t.add(e);let o=new ha(16766876,0,0,.13,0,0);o.position.copy(s).addScaledVector(n,-r),o.target.position.copy(s),e.add(o,o.target),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.near=4,o.shadow.camera.far=22,o.shadow.radius=3,o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.autoUpdate=!1;let a=document.createElement("canvas");a.width=a.height=192;let l=a.getContext("2d"),c=new en(o.angle*2*180/Math.PI,1,1,30);l.fillStyle="#000",l.fillRect(0,0,192,192),c.position.copy(o.position),c.lookAt(s),c.updateMatrixWorld(),c.updateProjectionMatrix();let h=new B;for(let[U,$,W,v]of rd)for(let[D,N]of[[.03,.35],[0,.6],[-.03,1]]){l.fillStyle=`rgba(255,255,255,${N})`,l.beginPath();for(let[H,F]of[[U-D,$-D],[W+D,$-D],[W+D,v+D],[U-D,v+D]])h.set(H,F,.06).project(c),l.lineTo((h.x*.5+.5)*192,(.5-h.y*.5)*192);l.fill()}let f=new An(a);f.colorSpace=Je,o.map=f;let u=[],d=[],g=14;for(let[U,$,W,v]of rd)for(let D=0;D<g;D++){let N=U+(W-U)*(D+.5)/g,H=[[N,$],[N,v]].map(([ct,_t])=>new B(ct,_t,.1)),F=H.map(ct=>ct.clone().addScaledVector(n,2.3)),it=[H[0],H[1],F[1],H[0],F[1],F[0]],gt=[1,1,0,1,0,0];it.forEach((ct,_t)=>{u.push(ct.x,ct.y,ct.z);let Ct=gt[_t]*.0062;d.push(Ct,Ct*.84,Ct*.58)})}let y=new Ae;y.setAttribute("position",new me(u,3)),y.setAttribute("color",new me(d,3));let m=new Pt(y,new ke({vertexColors:!0,transparent:!0,blending:rs,depthWrite:!1,side:Te,toneMapped:!1}));m.renderOrder=6,m.raycast=()=>{},e.add(m);let p=34,w=Array.from({length:p},(U,$)=>{let W=v=>{let D=Math.sin($*127.1+v*311.7)*43758.5;return D-Math.floor(D)};return[W(1),W(2),W(3),W(4)]}),x=new Ae,_=new Float32Array(p*3);x.setAttribute("position",new me(_,3));let L=document.createElement("canvas");L.width=L.height=32;let E=L.getContext("2d"),R=E.createRadialGradient(16,16,0,16,16,16);R.addColorStop(0,"rgba(255,246,214,1)"),R.addColorStop(1,"rgba(255,236,190,0)"),E.fillStyle=R,E.fillRect(0,0,32,32);let z=new Qo(x,new kr({map:new An(L),size:.045,transparent:!0,depthWrite:!1,opacity:.75,blending:rs,toneMapped:!1}));z.frustumCulled=!1,z.renderOrder=7,z.raycast=()=>{},e.add(z);let T=U=>{let $=x.attributes.position;w.forEach(([W,v,D,N],H)=>{let F=.15+2.1*((D+U*.012*(.6+N))%1),it=-.55+W*1.1+Math.sin(U*.35+N*9)*.06,gt=.2+v*1.1+Math.sin(U*.28+W*9)*.07;$.setXYZ(H,it+n.x*F,gt+n.y*F,.1+n.z*F)}),$.needsUpdate=!0};T(0);let b=[];for(let U of[t,...Object.values(i.sh)])U.traverse($=>{$.isMesh&&$.castShadow&&b.push($)});return{light:o,on(U){e.visible=U,o.intensity=U?7.5:0;for(let $ of b)$.castShadow=!U;o.shadow.needsUpdate=!0},drift(U){e.visible&&T(U)}}}var gr={sq:[1600,1600],tate:[1440,1800],yoko:[1920,1080]},Ny={morn:["#eaf1f8","#f6d9b8"],day:["#fbf1e0","#efd2a4"],eve:["#f6d3b4","#e3a477"],night:["#23273a","#171a28"]},ad={white:"#ffffff",pink:"#fbdfe3",blue:"#d8ebf4",green:"#dfecd0"},Ah=(i,t)=>[i==="none"?null:i==="room"?Ny[t]:[ad[i],ad[i]],i==="room"&&t==="night"?["#fff3df","#171a28"]:["#4a2f1b","#fffaf1"]];function ld(i,t,e,n,s,r){i.r.setPixelRatio(1),i.r.setSize(t,e,!1),i.c.aspect=t/e,i.c.updateProjectionMatrix(),i.r.render(i.s,i.c);let o=document.createElement("canvas"),a=o.getContext("2d");if(o.width=t,o.height=e,n){let l=a.createLinearGradient(0,0,0,e);l.addColorStop(.5,n[0]),l.addColorStop(1,n[1]),a.fillStyle=l,a.fillRect(0,0,t,e)}if(a.drawImage(i.r.domElement,0,0,t,e),r){let l=Math.min(t,e),c=l*.045,h=l*.045,f=e-l*.04,u=getComputedStyle(i.r.domElement).fontFamily;a.fillStyle=s[0],a.shadowColor=s[1],a.textBaseline="alphabetic",a.lineJoin="round";for(let[d,g,y]of[[r[0],c,f-c*1.12],[r[1],c*.72,f-c*.2]]){a.font=`700 ${g}px ${u}`;for(let m of[c*.35,c*.12,0])a.shadowBlur=m,a.fillText(d,h,y,t-h*2)}}return o}function Oy(i,t){let e=t.name||"めめ";i.innerHTML=sd(e);let n=O=>i.querySelector(O.replace("#","#r3-")),s=O=>[...i.querySelectorAll(O)],r=n("canvas"),o=n("#say"),a=i,l=new AbortController,c=(O,vt,At)=>window.addEventListener(O,vt,{signal:l.signal,capture:!!At}),h=!1,f=matchMedia("(prefers-reduced-motion: reduce)").matches,u=ui.home,d;try{d=Ef(r)}catch(O){return console.warn(O),n("#msg").textContent="この端末では、3Dを表示できませんでした。",n("#home").onclick=()=>t.close(),{ok:!1,mini(){},close(){i.replaceChildren()}}}let g=Lf({line:1}),y=jf(!0,["home"],t.deco,()=>ct?.()),m=Qf(),p=new xa(d.c,r),w={time:(O=>O<5||O>=19?"night":O<10?"morn":O<16?"day":"eve")(new Date().getHours()),cam:"all"};g.line.forEach(O=>{O.visible=!1}),d.s.add(g.g,y.g,m),Object.assign(p,{enablePan:!1,enableDamping:!0,minDistance:3,maxDistance:60,minPolarAngle:.5,maxPolarAngle:1.52,minAzimuthAngle:-.05,maxAzimuthAngle:Math.PI/2+.05,rotateSpeed:.7});let x={size:u,night:0,auto:!f,say(O,vt,At){o.textContent=e+"："+O,s("[data-act]").forEach(qt=>qt.setAttribute("aria-pressed",qt.dataset.act===vt)),At==="do"&&w.cam==="near"&&!D&&!j&&(v=J(bt(vt)))}},_=0,L=O=>{w.cam=O,_=O==="near"?1:0},E=!!t.mini,R=!1,z=0,T=0,b=0,U=0,$=0,W=0,v=null,D=!1,N=0,H=id(y,u,t),F=nd(g,y,m,x,H),it=y.it.lamp.userData.light,gt=od(y),ct=()=>{U=performance.now()+3e3},_t=(O,vt,At)=>O+(vt-O)*At;d.r.shadowMap.autoUpdate=!1,d.k.shadow.autoUpdate=it.shadow.autoUpdate=!1;let Ct=(O,vt)=>{O&&(d.k.shadow.needsUpdate=!0),vt&&(it.shadow.needsUpdate=gt.light.shadow.needsUpdate=!0),d.r.shadowMap.needsUpdate=!0},ht={sofa:.12,tea:0,desk:-Math.PI/2,nook:.65,flowers:0,trophy:Math.PI,stars:Math.PI-.55,shelf:Math.PI*1.5,sun:Math.PI},bt=O=>{let vt=F.A[O].az;if(!(O in ht)||!F.spot)return vt;let At=(F.spot.r-ht[O])%(2*Math.PI);return At>Math.PI&&(At-=2*Math.PI),At<-Math.PI&&(At+=2*Math.PI),Math.max(.05,Math.min(1.52,vt+(O==="tea"?0:At)))},P=new B,k=!1,q=0,K=()=>k&&w.cam==="near"&&!v&&(D||performance.now()<q),J=O=>_<=0?{t:[0,1.05,0],az:Math.PI/4,el:.47,d:et()}:{follow:!0,t:C(),az:O??p.getAzimuthalAngle(),el:_t(.47,.27,Math.min(1,_)),d:Y(_)},et=()=>{let O=d.c.aspect,vt=.2126,At=(u.W+u.D)/9.6;return k?Math.max(4.15*At/(vt*O),3.75/vt):Math.max(3.75*At/(vt*O),(3+(At-1)*3.6)/vt)},V=()=>Math.max(1.55/(.2126*d.c.aspect),1.6/.2126),Y=O=>et()*(V()/et())**O,C=()=>{let O=G(),vt=Math.min(1,_*1.25);return[O[0]*vt,_t(1.05,O[1]+Math.max(0,_-1)*.22,vt),O[2]*vt]},G=()=>[g.g.position.x+P.x,.72+Math.min(.45,Math.max(0,g.g.position.y))*.8+P.y,g.g.position.z+P.z],X=O=>{p.target.set(...O.t),d.c.position.set(O.t[0]+Math.sin(O.az)*Math.cos(O.el)*O.d,O.t[1]+Math.sin(O.el)*O.d,O.t[2]+Math.cos(O.az)*Math.cos(O.el)*O.d)},ut=()=>({t:p.target.toArray(),az:p.getAzimuthalAngle(),el:Math.PI/2-p.getPolarAngle(),d:d.c.position.distanceTo(p.target)}),Q=()=>{let O=x.morn=w.time==="morn";x.night={morn:0,day:0,eve:.4,night:1}[w.time],gt.on(O),d.mood(!0,O?-1:x.night,!0),d.k.shadow.autoUpdate=!1,y.night(O?-1:x.night),a.classList.remove("morn","eve","night"),w.time!=="day"&&a.classList.add(w.time),F.bake(),Ct(!0,!0),ct(),k&&_e()},Rt=()=>{s("[data-k]").forEach(O=>O.setAttribute("aria-pressed",w[O.dataset.k]===O.dataset.v)),t.zoomed?.(_>.5)},Mt=()=>!_n&&!k&&!j,A=()=>{p.enableZoom=!Mt()},M=(O,vt,At)=>{_=Math.max(0,Math.min(1.5,O)),_<.04&&(_=0),w.cam=_>.5?"near":"all",v=null,R=!0;let qt=ut();X({t:C(),az:qt.az,el:Math.max(.08,Math.min(1.05,At-.2*(Math.min(1,_)-Math.min(1,vt)))),d:Y(_)}),p.update(),Rt(),ct()},tt=null,ft=O=>Math.hypot(O.touches[0].clientX-O.touches[1].clientX,O.touches[0].clientY-O.touches[1].clientY)||1;r.addEventListener("touchstart",O=>{if(O.touches.length!==2||!Mt()){tt=null;return}O.preventDefault(),tt={g:ft(O),z:_,el:ut().el}},{passive:!1}),r.addEventListener("touchmove",O=>{!tt||O.touches.length!==2||(O.preventDefault(),D=!0,M(tt.z+Math.log(ft(O)/tt.g)/Math.log(et()/V())*1.15,tt.z,tt.el))},{passive:!1});for(let O of["touchend","touchcancel"])r.addEventListener(O,()=>{tt&&(tt=null,D=!1,ct())});r.addEventListener("gesturestart",O=>O.preventDefault()),r.addEventListener("wheel",O=>{if(!Mt()||E&&!O.ctrlKey)return;O.preventDefault();let vt=Math.max(-60,Math.min(60,O.deltaY*(O.deltaMode?16:1)));M(_-vt*(O.ctrlKey?.012:.0022),_,ut().el)},{passive:!1});let pt=()=>{let O=r.clientWidth,vt=r.clientHeight;return!O||!vt?!1:((O!==T||vt!==b)&&(T=O,b=vt,d.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),d.r.setSize(O,vt,!1),d.c.aspect=O/vt,d.c.updateProjectionMatrix(),(!W||!R)&&(X(j?qe(0):J()),v=null),k&&_e(),ct()),!0)},lt=0;function It(O){if(h||(requestAnimationFrame(It),document.hidden||d.r.getContext().isContextLost()||W&&t.quiet?.())||O-$<(v||O<U?14:31))return;let vt=Math.min(.06,(O-$)/1e3);if($=O,!pt())return;k&&(x.eye=d.c.position,K()&&(P.set(0,0,0),P.fromArray(G()).negate().add(p.target)));let At=F.step(f&&F.phase==="do"?0:vt);if(f||(y.sway(lt+=vt),gt.drift(lt)),H.drag&&I&&(I=!1,H.drag.k!=="rug"&&!Ze[H.drag.k]&&(O-z>110?(z=O,F.survey(),F.dodge()):I=!0),Ct(!0,(x.night&&H.drag.k==="lamp"||x.morn&&H.drag.k==="window")&&W%5===0)),(At.moved||++N>4)&&(Ct(!0,!1),N=0),At.bake&&(x.night||x.morn)){let qt=At.bake==="with";g.body.castShadow=qt,Ct(!0,!0),Et=!0}if(j&&xe(vt,O),v){let qt=f?1:1-Math.exp(-vt*5),Ce=ut();v.follow&&(v.t=C());let Re={t:Ce.t.map((Ue,Ve)=>_t(Ue,v.t[Ve],qt)),az:_t(Ce.az,v.az,qt),el:_t(Ce.el,v.el,qt),d:_t(Ce.d,v.d,qt)};X(Re),Math.abs(Ce.d-v.d)<.02&&Math.abs(Ce.az-v.az)<.004&&(v=null),U=O+300}else if(_>0&&!j&&!K()){let qt=1-Math.exp(-vt*5),Ce=C(),Re=Ce.map((Ve,di)=>(Ve-p.target.getComponent(di))*qt),Ue=new B(...Re);p.target.add(Ue),d.c.position.add(Ue)}k&&p.target.clamp(le,Jt),p.update(),d.r.render(d.s,d.c),Et&&(g.body.castShadow=!0,Ct(!0,!1),Et=!1),W++||(n("#msg").hidden=!0,i.dataset.ready="1")}let Et=!1,Ut=new or,Ft=new St,wt=new B,Vt=new vn(new B(0,1,0),0),Xt=new dn;function $t(O,vt){if(j)return cn();let At=r.getBoundingClientRect();Ft.set((O-At.left)/At.width*2-1,1-(vt-At.top)/At.height*2),Ut.setFromCamera(Ft,d.c);let qt=g.g.position,Ce=di=>Ut.ray.intersectBox(di,wt)?wt.distanceTo(d.c.position):1e9;Xt.min.set(qt.x-.36,qt.y,qt.z-.36),Xt.max.set(qt.x+.36,qt.y+1.3,qt.z+.36);let Re=Ce(Xt),Ue="meme",Ve=H.pick(Ft.x,Ft.y,d.c);if(Ve&&Ve.k!=="rug"&&Ve.d<Re&&(Re=Ve.d,Ue=Ve.k),Ue==="meme"&&Re<1e9)return t.poke?.(),F.poke();if(k&&Ue!=="sofa"&&Qt.pose&&Qt.pose!=="look"&&zn("look"),Ue!=="meme"){let di=F.OWN[Ue];if(H.has(F.NEED[di]??Ue))return F.go(di);let io=H.P[Ue];return F.go("rest",new B(io[0]+Math.sin(io[3])*.9,0,io[2]+Math.cos(io[3])*.9))}!Ut.ray.intersectPlane(Vt,wt)||Math.abs(wt.x)>u.W/2||Math.abs(wt.z)>u.D/2||F.go("rest",wt.clone().setY(0))}let zt=null;r.addEventListener("pointerdown",O=>{zt=zt||_n?{no:1}:{x:O.clientX,y:O.clientY,t:O.timeStamp,id:O.pointerId}}),c("pointerup",O=>{let vt=zt;zt=null,vt&&!vt.no&&O.pointerId===vt.id&&Math.hypot(O.clientX-vt.x,O.clientY-vt.y)<9&&O.timeStamp-vt.t<450&&$t(O.clientX,O.clientY)}),c("pointercancel",()=>{zt=null}),p.addEventListener("start",()=>{R=!0,Ot=performance.now()+9e3,v=null,D=!0,ct()}),p.addEventListener("end",()=>{D=!1,q=performance.now()+700,Ot=performance.now()+9e3,ct()}),s("[data-k]").forEach(O=>{O.onclick=()=>{let vt=O.dataset.k;vt==="time"?w.time=O.dataset.v:L(O.dataset.v),Rt(),vt==="time"?Q():(P.set(0,0,0),R=!1,v=J(F.phase==="do"?bt(F.act):void 0))}}),s("[data-act]").forEach(O=>{O.onclick=()=>F.go(O.dataset.act)});let jt=n("#auto");jt.onclick=()=>{x.auto=!x.auto,jt.setAttribute("aria-pressed",x.auto)},jt.setAttribute("aria-pressed",x.auto);let ie=O=>O.preventDefault();r.addEventListener("webglcontextlost",ie),r.addEventListener("webglcontextrestored",()=>{d.env(),d.k.shadow.map?.dispose(),d.k.shadow.map=null;for(let O of[it,gt.light])O.shadow.map?.dispose(),O.shadow.map=null;F.bake(),Ct(!0,!0),T=0,ct()});let ge=0,j=!1,Ot=0,mt=0,xt=0,Bt=0,Ht=!0,te=n("#back"),De=26,qe=O=>{xt+=O;let vt=Math.floor(xt/De)%3,At=Math.sin(xt*.11),qt=d.c.aspect,Ce=.2126,Re=(()=>{let Ve=(u.W+u.D)/9.6;return Math.max(3.75*Ve/(Ce*qt),(3+(Ve-1)*3.6)/Ce)})(),Ue=G();if(vt===0){let Ve=F.phase==="do"?bt(F.act):Math.PI/4;return{t:Ue,az:Math.max(.05,Math.min(1.5,Ve+At*.16)),el:.22+Math.sin(xt*.07)*.04,d:Math.max(1.7/(Ce*qt),1.75/Ce)}}return vt===1?{t:[Ue[0]*.55,1,Ue[2]*.55],az:Math.PI/4+At*.42,el:.34,d:Re*.56}:{t:[0,1.05,0],az:Math.PI/4+At*.3,el:.47+Math.sin(xt*.07)*.05,d:Re*1.04}},xe=(O,vt)=>{if(D||vt<Ot||f)return;let At=qe(O),qt=ut(),Ce=1-Math.exp(-O*1.1);X({t:qt.t.map((Re,Ue)=>_t(Re,At.t[Ue],Ce)),az:_t(qt.az,At.az,Ce),el:_t(qt.el,At.el,Ce),d:_t(qt.d,At.d,Ce)}),p.update()},cn=()=>{te.classList.add("on"),clearTimeout(Bt),Bt=setTimeout(()=>te.classList.remove("on"),3500)},un=O=>{j=O,A(),a.classList.toggle("gaze",O),v=null,R=!1,Ot=0,xt=0,O?(Ht=x.auto,x.auto=!f,n("#hint").hidden=!1,ge=setTimeout(()=>{n("#hint").hidden=!0},4e3),cn(),te.focus({preventScroll:!0})):(x.auto=Ht,L("all"),Rt(),te.classList.remove("on"),clearTimeout(Bt),v=J(),n("#look").focus({preventScroll:!0})),ct()};n("#look").onclick=()=>un(!0),te.onclick=()=>un(!1),c("keydown",O=>{j&&(O.key==="Escape"?(O.preventDefault(),un(!1)):cn())}),c("mousemove",O=>{j&&Math.abs(O.movementX)+Math.abs(O.movementY)>3&&cn()});let _n=!1,tn=null,I=!1,at=0,ot=null,dt=n(".st"),Nt=n("#pop"),kt=n("#bag"),ae=n("#tip"),Ne=new Set,fe=null,Tn="つかんで動かす。押すと、回す・しまう。",ee=(O,vt)=>{ae.textContent=O,clearTimeout(at),vt||(at=setTimeout(()=>{ae.textContent=_n?Tn:ae.dataset.t},4200))},oe={sofa:"ソファ",tea:"お茶のテーブル",desk:"配信デスク",nook:"絵本コーナー",flowers:"お花の木箱",trophy:"トロフィー棚",stars:"星のモビール",shelf:"本棚",sun:"窓"},S=()=>{n("#undo").disabled=!H.canUndo,n("#redo").disabled=!H.canRedo,n("#reset").disabled=!1,kt.replaceChildren();let O=H.out,vt=document.createElement("span");vt.textContent=O.length?"しまった家具":"しまった家具はありません",kt.append(vt);for(let At of O){let qt=document.createElement("button");qt.textContent=xs[At]+"を出す",qt.dataset.fetch=At,qt.onclick=()=>{H.fetch(At)?(Z(),rt(At),ee(xs[At]+"を出しました")):ee("置ける場所がありません。ほかの家具を動かしてみてください。")},kt.append(qt)}s("[data-act]").forEach(At=>{let qt=F.NEED[At.dataset.act];At.hidden=!!qt&&!H.has(qt)})},Z=()=>{F.survey(),F.dodge(),F.bake(),Ct(!0,!0),ct(),S(),H.has("desk")&&x.night&&y.night(x.night),Rt()},st=()=>{let O=F.lost();return O.length?e+"が行けない所："+O.map(vt=>oe[vt]).join("、"):""},rt=O=>{tn=O,x.watch=O?y.it[O].position:null,Nt.hidden=!O,kt.hidden=!!O,O?(n("#name").textContent=xs[O],n("#turn").hidden=!!Ze[O],H.show(O,H.P[O],!0)):H.show(null),ct()},nt=O=>{if(_n=O,A(),a.classList.toggle("edit",O),fe=null,O)n("#msg").hidden=!0,x.hold=x.auto,x.auto=!1,F.go("rest"),L("all"),Rt(),R=!1,v=J(),ee(Tn,!0),o.textContent=e+"：模様がえを見ています";else{let vt=ot;rt(null),x.auto=x.hold,ae.textContent=ae.dataset.t,clearTimeout(at),Z();let At=vt&&H.has(vt)&&F.OWN[vt];At&&F.go(At)||(o.textContent=e+"："+F.A.rest.say());let qt=st();qt&&ee(qt)}ot=null,S(),ct()},Tt=O=>{let vt=r.getBoundingClientRect();return[(O.clientX-vt.left)/vt.width*2-1,1-(O.clientY-vt.top)/vt.height*2]};dt.addEventListener("pointerdown",O=>{if(!_n||O.target!==r)return;if(Ne.add(O.pointerId),Ne.size>1){H.drag||(fe=null);return}if(O.button)return;let vt=H.pick(...Tt(O),d.c);fe=vt?{h:vt,x:O.clientX,y:O.clientY,id:O.pointerId}:{x:O.clientX,y:O.clientY,id:O.pointerId},vt&&(p.enableRotate=!1)},!0),c("pointermove",O=>{if(!fe||O.pointerId!==fe.id)return;let vt=Math.hypot(O.clientX-fe.x,O.clientY-fe.y);fe.h&&!H.drag&&vt>7&&(p.enabled=!1,v=null,H.grab(fe.h),tn=fe.h.k,x.watch=y.it[tn].position),H.drag?(H.move(...Tt(O),d.c),I=!0,ct(),r.style.cursor="grabbing"):vt>7&&(fe.far=!0)});let Lt=(O,vt)=>{if(Ne.delete(O.pointerId),!_n){Ne.size||(p.enabled=p.enableRotate=!0);return}if(H.drag&&fe&&O.pointerId===fe.id){let At=H.drop(vt);ot=At.moved?At.k:ot,Z(),rt(At.k);let qt=st();vt?ee("もとの場所にもどしました"):At.full?ee("そこには置けないので、もとの場所にもどしました。"):qt?ee(qt):At.slid?ee("ほかの家具と重ならない所に置きました。"):ee(Tn,!0),H.saved||ee("この端末には保存できませんでした。"),fe=null}else fe&&O.pointerId===fe.id&&(!fe.far&&!vt&&rt(fe.h?fe.h.k===tn?null:fe.h.k:null),fe=null);Ne.size||(p.enabled=p.enableRotate=!0,r.style.cursor="")};c("pointerup",O=>Lt(O,!1)),c("pointercancel",O=>Lt(O,!0)),n("#edit").onclick=()=>nt(!0),n("#done").onclick=()=>nt(!1);let Wt=()=>{if(!(!tn||Ze[tn]))if(H.spin(tn)){ot=tn,Z();let O=st();ee(O||Tn,!O)}else ee("ここだと回せません。広い所へ動かしてください。")},Yt=()=>{if(!tn)return;let O=tn;H.stow(O),rt(null),Z(),ee(xs[O]+"をしまいました")};n("#turn").onclick=Wt,n("#stow").onclick=Yt,n("#shut").onclick=()=>rt(null);let ne=O=>{if(!O())return;let vt=tn;rt(null),Z(),vt&&H.has(vt)&&rt(vt)};n("#undo").onclick=()=>ne(H.undo),n("#redo").onclick=()=>ne(H.redo),n("#reset").onclick=()=>{ne(H.reset),ee("はじめの配置にしました。「もどす」で戻せます。")},c("keydown",O=>{if(!_n)return;let vt=O.key;if((O.ctrlKey||O.metaKey)&&vt.toLowerCase()==="z")return O.preventDefault(),ne(O.shiftKey?H.redo:H.undo);if(vt==="Escape")return O.preventDefault(),tn?rt(null):nt(!1);if(!tn||O.target.closest?.("button"))return;let qt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[vt];qt?(O.preventDefault(),H.nudge(tn,...qt)&&(ot=tn,Z())):vt==="r"?Wt():vt==="Delete"&&Yt()}),S();let le=new B(-4,0,-3.4),Jt=new B(4,3,3.4),Qt={shape:"sq",pose:"",bg:"room",name:!1},Se=!0,we=!1,fn=()=>{let O=new Date;return[e+"のお部屋",[O.getFullYear(),O.getMonth()+1,O.getDate()].join(".")]},_e=()=>{let[O,vt]=Ah(Qt.bg,w.time);r.style.background=O?`linear-gradient(${O[0]} 50%,${O[1]})`:"repeating-conic-gradient(#fff 0 25%,#dcd6cf 0 50%) 0 0/20px 20px";let At=n("#cap"),qt=Math.min(r.clientWidth,r.clientHeight),Ce=r.parentNode;if(At.hidden=!Qt.name,Qt.name){let Re=fn();At.children[0].textContent=Re[0],At.children[1].textContent=Re[1],At.style.cssText=`left:${r.offsetLeft+qt*.045}px;bottom:${Ce.clientHeight-r.offsetTop-r.clientHeight+qt*.04}px;font-size:${qt*.045}px;color:${vt[0]};text-shadow:0 0 .35em ${vt[1]},0 0 .12em ${vt[1]}`}},Zt=()=>{s("[data-p]").forEach(O=>O.setAttribute("aria-pressed",Qt[O.dataset.p]===O.dataset.v)),n("#name1").setAttribute("aria-pressed",Qt.name)},zn=O=>{Qt.pose=x.pose=O,x.auto=Se&&!O,O&&O!=="look"&&F.act!=="rest"&&!(F.act==="sofa"&&F.phase==="do")&&F.go("rest"),Zt(),ct()},ye=O=>{_n||(k=O,P.set(0,0,0),a.classList.toggle("photo",O),p.enablePan=O,p.minDistance=O?2.6:3,R=!1,v=null,L("all"),A(),O?(Se=x.auto,Object.assign(Qt,{pose:"",bg:"room",name:!1}),r.style.setProperty("--ra",gr[Qt.shape][0]/gr[Qt.shape][1]),n("#pt").textContent=matchMedia("(pointer:coarse)").matches?"指1本で回す、2本で大きさと位置":"ドラッグで回す、ホイールで大きさ、右ボタンで位置",Zt()):(x.pose="",x.auto=Se,x.eye=null,r.style.background="",n("#cap").hidden=!0),Rt(),T=0,ct(),n(O?"#shot":"#photo").focus({preventScroll:!0}))};s("[data-p]").forEach(O=>{O.onclick=()=>{let vt=O.dataset.p,At=O.dataset.v;if(vt==="pose")return zn(At);Qt[vt]=At,vt==="shape"?r.style.setProperty("--ra",gr[At][0]/gr[At][1]):_e(),Zt(),ct()}}),n("#name1").onclick=()=>{Qt.name=!Qt.name,Zt(),_e()},n("#photo").onclick=()=>ye(!0),n("#px").onclick=()=>ye(!1),n("#shot").onclick=async()=>{if(!(we||!W||d.r.getContext().isContextLost())){we=!0;try{let[O,vt]=gr[Qt.shape];F.wink();let At=ld(d,O,vt,...Ah(Qt.bg,w.time),Qt.name?fn():null);d.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),d.r.setSize(T,b,!1),d.c.aspect=T/b,d.c.updateProjectionMatrix(),d.r.render(d.s,d.c),f||(n("#flash").animate([{opacity:.9},{opacity:0}],300),await new Promise(qt=>setTimeout(qt,260))),h||await t.photo?.(At)}catch(O){console.warn(O),n("#pt").textContent="うまく撮れませんでした。もう一度ためしてください。"}finally{we=!1}}},c("keydown",O=>{if(!(O.key!=="Escape"||O.defaultPrevented||t.quiet?.())){if(k)return O.preventDefault(),ye(!1);!E&&!_n&&!j&&t.close()}},!0),n("#home").onclick=()=>t.close(),o.textContent=e+"："+F.A.rest.say(),Rt(),Q(),requestAnimationFrame(It);let In=()=>{h||(h=!0,l.abort(),clearTimeout(at),clearTimeout(Bt),clearTimeout(ge),p.dispose(),r.removeEventListener("webglcontextlost",ie),d.s.traverse(O=>{O.geometry?.dispose(),O.shadow?.dispose?.()}),d.s.environment?.dispose(),d.r.dispose(),d.r.forceContextLoss(),i.replaceChildren(),i.className="",delete i.dataset.ready)},fi=O=>{E=O,_n&&nt(!1),j&&un(!1),k&&ye(!1),a.classList.toggle("r3s",O),L("all"),A(),Rt(),R=!1,T=0,ct()};return fi(E),n("#pick").hidden=!t.pick,n("#pick").onclick=()=>t.pick(),{ok:!0,mini:fi,close:In,near(O=_<=.5){return L(O?"near":"all"),R=!1,P.set(0,0,0),v=J(F.phase==="do"?bt(F.act):void 0),Rt(),ct(),O},get zoom(){return _},L:F,ar:H,cam:ut,at(O){let vt=F.bx[O].getCenter(new B).project(d.c),At=r.getBoundingClientRect();return[At.left+(vt.x+1)/2*At.width,At.top+(1-vt.y)/2*At.height]},me(){let O=g.g.position.clone();O.y+=.7,O.project(d.c);let vt=r.getBoundingClientRect();return[vt.left+(O.x+1)/2*vt.width,vt.top+(1-O.y)/2*vt.height]},get edit(){return _n},get gaze(){return j},get photo(){return k}}}return pd(Fy);})();
