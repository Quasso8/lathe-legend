var oh="170";var If=1;var j0=0,Bu=1,za=2;var gl=2;var Ls=100,q0=101,Y0=102;var Z0=200,K0=201,J0=202,Q0=203,lh=204,ch=205,eg=206,tg=207,ng=208,ig=209,sg=210,rg=211,ag=212,og=213,lg=214,cg=0,hg=1,ug=2,dg=3,pg=4,fg=5,mg=6,gg=7;var Ou=4;var kf=300,Rr=301,Cr=302,hh=303,uh=304,vl=306,bn=1e3,Ea=1001,dh=1002,Jn=1003,vg=1004;var po=1005;var Ti=1006,Tc=1007;var br=1008;var Yi=1009,Df=1010,Nf=1011,Ta=1012,Fu=1013,Ds=1014,li=1015,Ga=1016,Hu=1017,zu=1018,Pr=1020,Uf=35902,Bf=1021,Of=1022,ci=1023,Ff=1024,Hf=1025,Aa=1026,Lr=1027,Gu=1028,Vu=1029,zf=1030,Wu=1031;var $u=1033,Wo=33776,$o=33777,Xo=33778,jo=33779,ph=35840,fh=35841,mh=35842,gh=35843,vh=36196,_h=37492,yh=37496,xh=37808,Mh=37809,wh=37810,bh=37811,Sh=37812,Eh=37813,Th=37814,Ah=37815,Rh=37816,Ch=37817,Ph=37818,Lh=37819,Ih=37820,kh=37821,qo=36492,Dh=36494,Nh=36495,Gf=36283,Uh=36284,Bh=36285,Oh=36286;var Yo=2300,Fh=2301,Ac=2302,xp=2400,Mp=2401,wp=2402;var Mr="",mt="srgb",zr="srgb-linear",_l="linear",_t="srgb";var or=7680;var _g=512,yg=513,xg=514,Mg=515,wg=516,bg=517,Sg=518,Eg=519,bp=35044,yl=35048;var Sp="300 es",Ir=2e3,Zo=2001,Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ep=1234567,Er=Math.PI/180,Ra=180/Math.PI;function zs(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(nn[255&s]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[255&e]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[63&t|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[255&n]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Yt(s,e,t){return Math.max(e,Math.min(t,s))}function Hh(s,e){return(s%e+e)%e}function Ma(s,e,t){return(1-t)*s+t*e}function wr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function on(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var Xu={DEG2RAD:Er,RAD2DEG:Ra,generateUUID:zs,clamp:Yt,euclideanModulo:Hh,mapLinear:function(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:Ma,damp:function(s,e,t,n){return Ma(s,e,1-Math.exp(-t*n))},pingpong:function(s,e=1){return e-Math.abs(Hh(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Ep=s);let e=Ep+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*Er},radToDeg:function(s){return s*Ra},isPowerOfTwo:function(s){return!(s&s-1)&&s!==0},ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:function(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))},setQuaternionFromProperEuler:function(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:on,denormalize:wr},de=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],f=i[0],m=i[3],_=i[6],y=i[1],x=i[4],M=i[7],A=i[2],b=i[5],P=i[8];return r[0]=a*f+o*y+l*A,r[3]=a*m+o*x+l*b,r[6]=a*_+o*M+l*P,r[1]=c*f+h*y+u*A,r[4]=c*m+h*x+u*b,r[7]=c*_+h*M+u*P,r[2]=d*f+p*y+g*A,r[5]=d*m+p*x+g*b,r[8]=d*_+p*M+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/g;return e[0]=u*f,e[1]=(i*c-h*n)*f,e[2]=(o*n-i*a)*f,e[3]=d*f,e[4]=(h*t-i*l)*f,e[5]=(i*r-o*t)*f,e[6]=p*f,e[7]=(n*l-c*t)*f,e[8]=(a*t-n*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new ze;function Vf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ko(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tg(){let s=Ko("canvas");return s.style.display="block",s}var Tp={};function xa(s){s in Tp||(Tp[s]=!0,console.warn(s))}var ot={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===_t&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?_l:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ai(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function Tr(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Ap=[.64,.33,.3,.6,.15,.06],Rp=[.2126,.7152,.0722],Cp=[.3127,.329],Pp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),lr;ot.define({[zr]:{primaries:Ap,whitePoint:Cp,transfer:_l,toXYZ:Pp,fromXYZ:Lp,luminanceCoefficients:Rp,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:Ap,whitePoint:Cp,transfer:_t,toXYZ:Pp,fromXYZ:Lp,luminanceCoefficients:Rp,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}});var zh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lr===void 0&&(lr=Ko("canvas")),lr.width=e.width,lr.height=e.height;let n=lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*Ai(r[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ai(t[n]/255)):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ag=0,Jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Cc(i[a].image)):r.push(Cc(i[a]))}else r=Cc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rg=0,vn=class s extends Zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,o=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=zs(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case Ea:e.x=e.x<0?0:1;break;case dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case Ea:e.y=e.y<0?0:1;break;case dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null,vn.DEFAULT_MAPPING=kf,vn.DEFAULT_ANISOTROPY=1;var gt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],f=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-f)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+f)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(p+1)/2,A=(_+1)/2,b=(h+d)/4,P=(u+f)/4,I=(g+m)/4;return x>M&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=P/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=I/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=P/r,i=I/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-f)*(u-f)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-f)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gh=class extends Zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Jo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends Gh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qo=class extends vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vh=class extends vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],g=r[a+2],f=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=g,void(e[t+3]=f);if(u!==f||l!==d||c!==p||h!==g){let m=1-o,_=l*d+c*p+h*g+u*f,y=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let A=Math.sqrt(x),b=Math.atan2(A,_*y);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A}let M=o*y;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,u=u*m+f*M,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ip.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ip.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new w,Ip=new Sn,cn=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),mo.subVectors(this.max,ua),cr.subVectors(e.a,ua),hr.subVectors(e.b,ua),ur.subVectors(e.c,ua),zi.subVectors(hr,cr),Gi.subVectors(ur,hr),Ss.subVectors(cr,ur);let t=[0,-zi.z,zi.y,0,-Gi.z,Gi.y,0,-Ss.z,Ss.y,zi.z,0,-zi.x,Gi.z,0,-Gi.x,Ss.z,0,-Ss.x,-zi.y,zi.x,0,-Gi.y,Gi.x,0,-Ss.y,Ss.x,0];return!!Lc(t,cr,hr,ur,mo)&&(t=[1,0,0,0,1,0,0,0,1],!!Lc(t,cr,hr,ur,mo)&&(go.crossVectors(zi,Gi),t=[go.x,go.y,go.z],Lc(t,cr,hr,ur,mo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Yn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mi=[new w,new w,new w,new w,new w,new w,new w,new w],Yn=new w,fo=new cn,cr=new w,hr=new w,ur=new w,zi=new w,Gi=new w,Ss=new w,ua=new w,mo=new w,go=new w,Es=new w;function Lc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Es.fromArray(s,r);let o=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Cg=new cn,da=new w,Ic=new w,hn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(da,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Ic)),this.expandByPoint(da.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new w,kc=new w,vo=new w,Vi=new w,Dc=new w,_o=new w,Nc=new w,Ns=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){kc.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(kc);let r=.5*e.distanceTo(t),a=-this.direction.dot(vo),o=Vi.dot(this.direction),l=-Vi.dot(vo),c=Vi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let f=1/h;u*=f,d*=f,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(kc).addScaledVector(vo,d),p}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i?null:((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,r){Dc.subVectors(t,e),_o.subVectors(n,e),Nc.crossVectors(Dc,_o);let a,o=this.direction.dot(Nc);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Vi.subVectors(this.origin,e);let l=a*this.direction.dot(_o.crossVectors(Vi,_o));if(l<0)return null;let c=a*this.direction.dot(Dc.cross(Vi));if(c<0||l+c>o)return null;let h=-a*Vi.dot(Nc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,p,g,f,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,p,g,f,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,p,g,f,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=g,_[11]=f,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,f=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-f*c,t[9]=-o*l,t[2]=f-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,f=c*u;t[0]=d+f*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=f+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,f=c*u;t[0]=d-f*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=f-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,f=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+f,t[1]=l*u,t[5]=f*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,f=o*c;t[0]=l*h,t[4]=f-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-f*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,f=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+f,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=f*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pg,e,Lg)}lookAt(e,t,n){let i=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Wi.crossVectors(n,Mn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Wi.crossVectors(n,Mn)),Wi.normalize(),yo.crossVectors(Mn,Wi),i[0]=Wi.x,i[4]=yo.x,i[8]=Mn.x,i[1]=Wi.y,i[5]=yo.y,i[9]=Mn.y,i[2]=Wi.z,i[6]=yo.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],f=n[6],m=n[10],_=n[14],y=n[3],x=n[7],M=n[11],A=n[15],b=i[0],P=i[4],I=i[8],k=i[12],H=i[1],V=i[5],N=i[9],$=i[13],G=i[2],Z=i[6],Q=i[10],te=i[14],ne=i[3],me=i[7],fe=i[11],re=i[15];return r[0]=a*b+o*H+l*G+c*ne,r[4]=a*P+o*V+l*Z+c*me,r[8]=a*I+o*N+l*Q+c*fe,r[12]=a*k+o*$+l*te+c*re,r[1]=h*b+u*H+d*G+p*ne,r[5]=h*P+u*V+d*Z+p*me,r[9]=h*I+u*N+d*Q+p*fe,r[13]=h*k+u*$+d*te+p*re,r[2]=g*b+f*H+m*G+_*ne,r[6]=g*P+f*V+m*Z+_*me,r[10]=g*I+f*N+m*Q+_*fe,r[14]=g*k+f*$+m*te+_*re,r[3]=y*b+x*H+M*G+A*ne,r[7]=y*P+x*V+M*Z+A*me,r[11]=y*I+x*N+M*Q+A*fe,r[15]=y*k+x*$+M*te+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+e[11]*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],f=e[13],m=e[14],_=e[15],y=u*m*c-f*d*c+f*l*p-o*m*p-u*l*_+o*d*_,x=g*d*c-h*m*c-g*l*p+a*m*p+h*l*_-a*d*_,M=h*f*c-g*u*c+g*o*p-a*f*p-h*o*_+a*u*_,A=g*u*l-h*f*l-g*o*d+a*f*d+h*o*m-a*u*m,b=t*y+n*x+i*M+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/b;return e[0]=y*P,e[1]=(f*d*r-u*m*r-f*i*p+n*m*p+u*i*_-n*d*_)*P,e[2]=(o*m*r-f*l*r+f*i*c-n*m*c-o*i*_+n*l*_)*P,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*p-n*l*p)*P,e[4]=x*P,e[5]=(h*m*r-g*d*r+g*i*p-t*m*p-h*i*_+t*d*_)*P,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*_-t*l*_)*P,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*p+t*l*p)*P,e[8]=M*P,e[9]=(g*u*r-h*f*r-g*n*p+t*f*p+h*n*_-t*u*_)*P,e[10]=(a*f*r-g*o*r+g*n*c-t*f*c-a*n*_+t*o*_)*P,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*P,e[12]=A*P,e[13]=(h*f*i-g*u*i+g*n*d-t*f*d-h*n*m+t*u*m)*P,e[14]=(g*o*i-a*f*i-g*n*l+t*f*l+a*n*m-t*o*m)*P,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,f=a*h,m=a*u,_=o*u,y=l*c,x=l*h,M=l*u,A=n.x,b=n.y,P=n.z;return i[0]=(1-(f+_))*A,i[1]=(p+M)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(p-M)*b,i[5]=(1-(d+_))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(g+x)*P,i[9]=(m-y)*P,i[10]=(1-(d+f))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=dr.set(i[0],i[1],i[2]).length(),a=dr.set(i[4],i[5],i[6]).length(),o=dr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Zn.copy(this);let l=1/r,c=1/a,h=1/o;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=c,Zn.elements[5]*=c,Zn.elements[6]*=c,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(o===Ir)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else{if(o!==Zo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),g=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,p=(n+i)*h,g,f;if(o===Ir)g=(a+r)*u,f=-2*u;else{if(o!==Zo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=r*u,f=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=f,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new w,Zn=new Fe,Pg=new w(0,0,0),Lg=new w(1,1,1),Wi=new w,yo=new w,Mn=new w,kp=new Fe,Dp=new Sn,Nn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dp.setFromEuler(this),this.setFromQuaternion(Dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Ig=0,Np=new w,pr=new Sn,bi=new Fe,xo=new w,pa=new w,kg=new w,Dg=new Sn,Up=new w(1,0,0),Bp=new w(0,1,0),Op=new w(0,0,1),Fp={type:"added"},Ng={type:"removed"},fr={type:"childadded",child:null},Uc={type:"childremoved",child:null},Zt=class s extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new w,t=new Nn,n=new Sn,i=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new ze}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Up,e)}rotateY(e){return this.rotateOnAxis(Bp,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return Np.copy(e).applyQuaternion(this.quaternion),this.position.add(Np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Up,e)}translateY(e){return this.translateOnAxis(Bp,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(pa,xo,this.up):bi.lookAt(xo,pa,this.up),this.quaternion.setFromRotationMatrix(bi),i&&(bi.extractRotation(i.matrixWorld),pr.setFromRotationMatrix(bi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fp),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ng),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fp),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Zt.DEFAULT_UP=new w(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new w,Si=new w,Bc=new w,Ei=new w,mr=new w,gr=new w,Hp=new w,Oc=new w,Fc=new w,Hc=new w,zc=new gt,Gc=new gt,Vc=new gt,ji=class s{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Kn.subVectors(i,t),Si.subVectors(n,t),Bc.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(Si),l=Kn.dot(Bc),c=Si.dot(Si),h=Si.dot(Bc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return zc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),zc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(zc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),Si.subVectors(e,t),Kn.cross(Si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),.5*Kn.cross(Si).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;mr.subVectors(i,n),gr.subVectors(r,n),Oc.subVectors(e,n);let l=mr.dot(Oc),c=gr.dot(Oc);if(l<=0&&c<=0)return t.copy(n);Fc.subVectors(e,i);let h=mr.dot(Fc),u=gr.dot(Fc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(mr,a);Hc.subVectors(e,r);let p=mr.dot(Hc),g=gr.dot(Hc);if(g>=0&&p<=g)return t.copy(r);let f=p*c-l*g;if(f<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(gr,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Hp.subVectors(r,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Hp,o);let _=1/(m+f+d);return a=f*_,o=d*_,t.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Wc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Hh(e,1),t=Yt(t,0,1),n=Yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wc(a,r,e+1/3),this.g=Wc(a,r,e),this.b=Wc(a,r,e-1/3)}return ot.toWorkingColorSpace(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return ot.fromWorkingColorSpace(sn.copy(this),e),65536*Math.round(Yt(255*sn.r,0,255))+256*Math.round(Yt(255*sn.g,0,255))+Math.round(Yt(255*sn.b,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(sn.copy(this),t);let n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=mt){ot.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,i=sn.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Mo);let n=Ma($i.h,Mo.h,t),i=Ma($i.s,Mo.s,t),r=Ma($i.l,Mo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ee;Ee.NAMES=Wf;var Ug=0,Ki=class extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=zs(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lh&&(n.blendSrc=this.blendSrc),this.blendDst!==ch&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(n.stencilFail=this.stencilFail),this.stencilZFail!==or&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nt=class extends Ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kx=Bg();function Bg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}var Ot=new w,wo=new de,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bp,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bp&&(e.usage=this.usage),e}};var el=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tl=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Be=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Og=0,Dn=new Fe,$c=new Zt,vr=new w,wn=new cn,fa=new cn,qt=new w,it=class s extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?tl:el)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(wn.min,fa.min),wn.expandByPoint(qt),qt.addVectors(wn.max,fa.max),wn.expandByPoint(qt)):(wn.expandByPoint(fa.min),wn.expandByPoint(fa.max))}wn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(e,c),qt.add(vr)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new w,l[I]=new w;let c=new w,h=new w,u=new w,d=new de,p=new de,g=new de,f=new w,m=new w;function _(I,k,H){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,H),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,k),g.fromBufferAttribute(r,H),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let V=1/(p.x*g.y-g.x*p.y);isFinite(V)&&(f.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(V),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(V),o[I].add(f),o[k].add(f),o[H].add(f),l[I].add(m),l[k].add(m),l[H].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,k=y.length;I<k;++I){let H=y[I],V=H.start;for(let N=V,$=V+H.count;N<$;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new w,M=new w,A=new w,b=new w;function P(I){A.fromBufferAttribute(i,I),b.copy(A);let k=o[I];x.copy(k),x.sub(A.multiplyScalar(A.dot(k))).normalize(),M.crossVectors(b,k);let H=M.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,H)}for(let I=0,k=y.length;I<k;++I){let H=y[I],V=H.start;for(let N=V,$=V+H.count;N<$;N+=3)P(e.getX(N+0)),P(e.getX(N+1)),P(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new w,r=new w,a=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),f=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let f=0,m=l.length;f<m;f++){p=o.isInterleavedBufferAttribute?l[f]*o.data.stride+o.offset:l[f]*h;for(let _=0;_<h;_++)d[g++]=c[p++]}return new Rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zp=new Fe,Ts=new Ns,bo=new hn,Gp=new w,So=new w,Eo=new w,To=new w,Xc=new w,Ao=new w,Vp=new w,Ro=new w,W=class extends Zt{constructor(e=new it,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xc.fromBufferAttribute(u,e),a?Ao.addScaledVector(Xc,h):Ao.addScaledVector(Xc.sub(t),h))}t.add(Ao)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),bo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(bo,Gp)===null||Ts.origin.distanceToSquared(Gp)>(e.far-e.near)**2))return;zp.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(zp),n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ts)}}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,f=d.length;g<f;g++){let m=d[g],_=a[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)i=Co(this,_,e,n,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);g<f;g+=3)i=Co(this,a,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let g=0,f=d.length;g<f;g++){let m=d[g],_=a[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)i=Co(this,_,e,n,c,h,u,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),f=Math.min(l.count,p.start+p.count);g<f;g+=3)i=Co(this,a,e,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}};function Co(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,So),s.getVertexPosition(l,Eo),s.getVertexPosition(c,To);let h=function(u,d,p,g,f,m,_,y){let x;if(x=d.side===1?g.intersectTriangle(_,m,f,!0,y):g.intersectTriangle(f,m,_,d.side===0,y),x===null)return null;Ro.copy(y),Ro.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(Ro);return M<p.near||M>p.far?null:{distance:M,point:Ro.clone(),object:u}}(s,e,t,n,So,Eo,To,Vp);if(h){let u=new w;ji.getBarycoord(Vp,So,Eo,To,u),i&&(h.uv=ji.getInterpolatedAttribute(i,o,l,c,u,new de)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,l,c,u,new de)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new w,materialIndex:0};ji.getNormal(So,Eo,To,d.normal),h.face=d,h.barycoord=u}return h}var We=class s extends it{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function g(f,m,_,y,x,M,A,b,P,I,k){let H=M/P,V=A/I,N=M/2,$=A/2,G=b/2,Z=P+1,Q=I+1,te=0,ne=0,me=new w;for(let fe=0;fe<Q;fe++){let re=fe*V-$;for(let ce=0;ce<Z;ce++){let xe=ce*H-N;me[f]=xe*y,me[m]=re*x,me[_]=G,c.push(me.x,me.y,me.z),me[f]=0,me[m]=0,me[_]=b>0?1:-1,h.push(me.x,me.y,me.z),u.push(ce/P),u.push(1-fe/I),te+=1}}for(let fe=0;fe<I;fe++)for(let re=0;re<P;re++){let ce=d+re+Z*fe,xe=d+re+Z*(fe+1),be=d+(re+1)+Z*(fe+1),ye=d+(re+1)+Z*fe;l.push(ce,xe,ye),l.push(xe,be,ye),ne+=6}o.addGroup(p,ne,k),p+=ne,d+=te}g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function kr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ln(s){let e={};for(let t=0;t<s.length;t++){let n=kr(s[t]);for(let i in n)e[i]=n[i]}return e}function $f(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ju={clone:kr,merge:ln},Un=class extends Ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Pa=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ir}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new w,Wp=new de,$p=new de,rn=class extends Pa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ra*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Er*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ra*Math.atan(Math.tan(.5*Er*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Wp,$p),t.subVectors($p,Wp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Er*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,Wh=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(_r,1,e,t);i.layers=this.layers,this.add(i);let r=new rn(_r,1,e,t);r.layers=this.layers,this.add(r);let a=new rn(_r,1,e,t);a.layers=this.layers,this.add(a);let o=new rn(_r,1,e,t);o.layers=this.layers,this.add(o);let l=new rn(_r,1,e,t);l.layers=this.layers,this.add(l);let c=new rn(_r,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ir)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Zo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let f=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=f,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},nl=class extends vn{constructor(e,t,n,i,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Rr,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$h=class extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new nl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ti}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new We(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new W(i,r),o=t.minFilter;return t.minFilter===br&&(t.minFilter=Ti),new Wh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},jc=new w,Fg=new w,Hg=new ze,Gt=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=jc.subVectors(n,t).cross(Fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hg.getNormalMatrix(e),i=this.coplanarPoint(jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new hn,Po=new w,Dr=class{constructor(e=new Gt,t=new Gt,n=new Gt,i=new Gt,r=new Gt,a=new Gt){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],f=i[10],m=i[11],_=i[12],y=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-r,d-c,m-p,M-_).normalize(),n[1].setComponents(l+r,d+c,m+p,M+_).normalize(),n[2].setComponents(l+a,d+h,m+g,M+y).normalize(),n[3].setComponents(l-a,d-h,m-g,M-y).normalize(),n[4].setComponents(l-o,d-u,m-f,M-x).normalize(),t===Ir)n[5].setComponents(l+o,d+u,m+f,M+x).normalize();else{if(t!==Zo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,f,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Po.x=i.normal.x>0?e.max.x:e.min.x,Po.y=i.normal.y>0?e.max.y:e.min.y,Po.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xf(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zg(s){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(s.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=s.createBuffer(),u;if(s.bindBuffer(a,h),s.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=s.FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=s.SHORT;else if(o instanceof Uint32Array)u=s.UNSIGNED_INT;else if(o instanceof Int32Array)u=s.INT;else if(o instanceof Int8Array)u=s.BYTE;else if(o instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=s.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}}(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(s.bindBuffer(o,r),c.length===0)s.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];s.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var En=class s extends it{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],f=[],m=[];for(let _=0;_<h;_++){let y=_*d-a;for(let x=0;x<c;x++){let M=x*u-r;g.push(M,-y,0),f.push(0,0,1),m.push(x/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let x=y+c*_,M=y+c*(_+1),A=y+1+c*(_+1),b=y+1+c*_;p.push(x,M,b),p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ve={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ve={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},oi={basic:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:ln([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:ln([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:ln([ve.points,ve.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:ln([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:ln([ve.common,ve.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:ln([ve.sprite,ve.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:ln([ve.common,ve.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:ln([ve.lights,ve.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};oi.physical={uniforms:ln([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Lo={r:0,b:0,g:0},Rs=new Nn,Gg=new Fe;function Vg(s,e,t,n,i,r,a){let o=new Ee(0),l,c,h=r===!0?0:1,u=null,d=0,p=null;function g(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_}function f(m,_){m.getRGB(Lo,$f(s)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),h=_,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,f(o,h)},render:function(m){let _=!1,y=g(m);y===null?f(o,h):y&&y.isColor&&(f(y,1),_=!0);let x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(m,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===vl)?(c===void 0&&(c=new W(new We(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:kr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Rs.copy(_.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(Rs)),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==_t,u===y&&d===y.version&&p===s.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new W(new En(2,2),new Un({name:"BackgroundMaterial",uniforms:kr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===s.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Wg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=c(null),r=i,a=!1;function o(_){return s.bindVertexArray(_)}function l(_){return s.deleteVertexArray(_)}function c(_){let y=[],x=[],M=[];for(let A=0;A<t;A++)y[A]=0,x[A]=0,M[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:M,object:_,attributes:{},index:null}}function h(){let _=r.newAttributes;for(let y=0,x=_.length;y<x;y++)_[y]=0}function u(_){d(_,0)}function d(_,y){let x=r.newAttributes,M=r.enabledAttributes,A=r.attributeDivisors;x[_]=1,M[_]===0&&(s.enableVertexAttribArray(_),M[_]=1),A[_]!==y&&(s.vertexAttribDivisor(_,y),A[_]=y)}function p(){let _=r.newAttributes,y=r.enabledAttributes;for(let x=0,M=y.length;x<M;x++)y[x]!==_[x]&&(s.disableVertexAttribArray(x),y[x]=0)}function g(_,y,x,M,A,b,P){P===!0?s.vertexAttribIPointer(_,y,x,A,b):s.vertexAttribPointer(_,y,x,M,A,b)}function f(){m(),a=!0,r!==i&&(r=i,o(r.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(_,y,x,M,A){let b=!1,P=function(I,k,H){let V=H.wireframe===!0,N=n[I.id];N===void 0&&(N={},n[I.id]=N);let $=N[k.id];$===void 0&&($={},N[k.id]=$);let G=$[V];return G===void 0&&(G=c(s.createVertexArray()),$[V]=G),G}(M,x,y);r!==P&&(r=P,o(r.object)),b=function(I,k,H,V){let N=r.attributes,$=k.attributes,G=0,Z=H.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let te=N[Q],ne=$[Q];if(ne===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor)),te===void 0||te.attribute!==ne||ne&&te.data!==ne.data)return!0;G++}return r.attributesNum!==G||r.index!==V}(_,M,x,A),b&&function(I,k,H,V){let N={},$=k.attributes,G=0,Z=H.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let te=$[Q];te===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));let ne={};ne.attribute=te,te&&te.data&&(ne.data=te.data),N[Q]=ne,G++}r.attributes=N,r.attributesNum=G,r.index=V}(_,M,x,A),A!==null&&e.update(A,s.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,function(I,k,H,V){h();let N=V.attributes,$=H.getAttributes(),G=k.defaultAttributeValues;for(let Z in $){let Q=$[Z];if(Q.location>=0){let te=N[Z];if(te===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){let ne=te.normalized,me=te.itemSize,fe=e.get(te);if(fe===void 0)continue;let re=fe.buffer,ce=fe.type,xe=fe.bytesPerElement,be=ce===s.INT||ce===s.UNSIGNED_INT||te.gpuType===Fu;if(te.isInterleavedBufferAttribute){let ye=te.data,C=ye.stride,R=te.offset;if(ye.isInstancedInterleavedBuffer){for(let z=0;z<Q.locationSize;z++)d(Q.location+z,ye.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let z=0;z<Q.locationSize;z++)u(Q.location+z);s.bindBuffer(s.ARRAY_BUFFER,re);for(let z=0;z<Q.locationSize;z++)g(Q.location+z,me/Q.locationSize,ce,ne,C*xe,(R+me/Q.locationSize*z)*xe,be)}else{if(te.isInstancedBufferAttribute){for(let ye=0;ye<Q.locationSize;ye++)d(Q.location+ye,te.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ye=0;ye<Q.locationSize;ye++)u(Q.location+ye);s.bindBuffer(s.ARRAY_BUFFER,re);for(let ye=0;ye<Q.locationSize;ye++)g(Q.location+ye,me/Q.locationSize,ce,ne,me*xe,me/Q.locationSize*ye*xe,be)}}else if(G!==void 0){let ne=G[Z];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(Q.location,ne);break;case 3:s.vertexAttrib3fv(Q.location,ne);break;case 4:s.vertexAttrib4fv(Q.location,ne);break;default:s.vertexAttrib1fv(Q.location,ne)}}}}p()}(_,y,x,M),A!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:f,resetDefaultState:m,dispose:function(){f();for(let _ in n){let y=n[_];for(let x in y){let M=y[x];for(let A in M)l(M[A].object),delete M[A];delete y[x]}delete n[_]}},releaseStatesOfGeometry:function(_){if(n[_.id]===void 0)return;let y=n[_.id];for(let x in y){let M=y[x];for(let A in M)l(M[A].object),delete M[A];delete y[x]}delete n[_.id]},releaseStatesOfProgram:function(_){for(let y in n){let x=n[y];if(x[_.id]===void 0)continue;let M=x[_.id];for(let A in M)l(M[A].object),delete M[A];delete x[_.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function $g(s,e,t){let n;function i(r,a,o){o!==0&&(s.drawArraysInstanced(n,r,a,o),t.update(a,n,o))}this.setMode=function(r){n=r},this.render=function(r,a){s.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)i(r[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,r,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function Xg(s,e,t,n){let i;function r(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,textureFormatReadable:function(d){return d===ci||n.convert(d)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Yi&&n.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==li&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:s.getParameter(s.MAX_SAMPLES)}}function jg(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Gt,o=new ze,l={value:null,needsUpdate:!1};function c(h,u,d,p){let g=h!==null?h.length:0,f=null;if(g!==0){if(f=l.value,p!==!0||f===null){let m=d+4*g,_=u.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,x=d;y!==g;++y,x+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(f,x),f[x+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,f=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!f)r?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let _=r?0:n,y=4*_,x=m.clippingState||null;l.value=x,x=c(p,u,y,d);for(let M=0;M!==y;++M)x[M]=t[M];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}}}function qg(s){let e=new WeakMap;function t(i,r){return r===hh?i.mapping=Rr:r===uh&&(i.mapping=Cr),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===hh||r===uh){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new $h(a.height);return o.fromEquirectangularTexture(s,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Nr=class extends Pa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xp=[.125,.215,.35,.446,.526,.582],ma=20,qc=new Nr,jp=new Ee,Yc=null,Zc=0,Kc=0,Jc=!1,Ps=(1+Math.sqrt(5))/2,yr=1/Ps,qp=[new w(-Ps,yr,0),new w(Ps,yr,0),new w(-yr,0,Ps),new w(yr,0,Ps),new w(0,Ps,-yr),new w(0,Ps,yr),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],Us=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,Zc,Kc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,Io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:Ga,format:ci,colorSpace:zr,depthBuffer:!1},i=Yp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Xp.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let g=1/p;d>a-4?g=Xp[d-a+4-1]:d===0&&(g=0),c.push(g);let f=1/(p-2),m=-f,_=1+f,y=[m,m,_,m,_,_,m,m,_,_,m,_],x=6,M=6,A=3,b=2,P=1,I=new Float32Array(A*M*x),k=new Float32Array(b*M*x),H=new Float32Array(P*M*x);for(let N=0;N<x;N++){let $=N%3*2/3-1,G=N>2?0:-1,Z=[$,G,0,$+2/3,G,0,$+2/3,G+1,0,$,G,0,$+2/3,G+1,0,$,G+1,0];I.set(Z,A*M*N),k.set(y,b*M*N);let Q=[N,N,N,N,N,N];H.set(Q,P*M*N)}let V=new it;V.setAttribute("position",new Rt(I,A)),V.setAttribute("uv",new Rt(k,b)),V.setAttribute("faceIndex",new Rt(H,P)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(r)),this._blurMaterial=function(a,o,l){let c=new Float32Array(ma),h=new w(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:ma,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:qu(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return i}_compileMaterial(e){let t=new W(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,n,i){let r=new rn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(jp),l.toneMapping=0,l.autoClear=!1;let u=new Nt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new W(new We,u),p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(jp),p=!0);for(let f=0;f<6;f++){let m=f%3;m===0?(r.up.set(0,a[f],0),r.lookAt(o[f],0,0)):m===1?(r.up.set(0,0,a[f]),r.lookAt(0,o[f],0)):(r.up.set(0,a[f],0),r.lookAt(0,0,o[f]));let _=this._cubeSize;Io(i,m*_,f>2?_:0,_,_),l.setRenderTarget(i),p&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Rr||e.mapping===Cr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new W(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Io(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,qc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qp[(i-r-1)%qp.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new W(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,g=r/p,f=isFinite(r)?1+Math.floor(3*g):ma;f>ma&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to 20`);let m=[],_=0;for(let M=0;M<ma;++M){let A=M/g,b=Math.exp(-A*A/2);m.push(b),M===0?_+=b:M<f&&(_+=2*b)}for(let M=0;M<m.length;M++)m[M]=m[M]/_;u.envMap.value=e.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let x=this._sizeLods[i];Io(t,3*x*(i>y-4?i-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,qc)}};function Yp(s,e,t){let n=new Ri(s,e,t);return n.texture.mapping=vl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Io(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Zp(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kp(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function qu(){return`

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
	`}function Yg(s){let e=new WeakMap,t=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,a=r===hh||r===uh,o=r===Rr||r===Cr;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Us(s)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&function(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}(h)?(t===null&&(t=new Us(s)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Zg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&xa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Kg(s,e,t,n){let i={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,g=d.length;p<g;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let f=h.array;d=h.version;for(let m=0,_=f.length;m<_;m+=3){let y=f[m+0],x=f[m+1],M=f[m+2];c.push(y,x,x,M,M,y)}}else{if(u===void 0)return;{let f=u.array;d=u.version;for(let m=0,_=f.length/3-1;m<_;m+=3){let y=m+0,x=m+1,M=m+2;c.push(y,x,x,M,M,y)}}}let p=new(Vf(c)?tl:el)(c,1);p.version=d;let g=r.get(l);g&&e.remove(g),r.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],s.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,g=d.length;p<g;p++)e.update(d[p],s.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function Jg(s,e,t){let n,i,r;function a(o,l,c){c!==0&&(s.drawElementsInstanced(n,l,i,o*r,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,r=o.bytesPerElement},this.render=function(o,l){s.drawElements(n,l,i,o*r),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function Qg(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function ev(s,e,t){let n=new WeakMap,i=new gt;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let I=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*M*4*h),b=new Qo(A,x,M,h);b.type=li,b.needsUpdate=!0;let P=4*y;for(let k=0;k<h;k++){let H=f[k],V=m[k],N=_[k],$=x*M*4*k;for(let G=0;G<H.count;G++){let Z=G*P;d===!0&&(i.fromBufferAttribute(H,G),A[$+Z+0]=i.x,A[$+Z+1]=i.y,A[$+Z+2]=i.z,A[$+Z+3]=0),p===!0&&(i.fromBufferAttribute(V,G),A[$+Z+4]=i.x,A[$+Z+5]=i.y,A[$+Z+6]=i.z,A[$+Z+7]=0),g===!0&&(i.fromBufferAttribute(N,G),A[$+Z+8]=i.x,A[$+Z+9]=i.y,A[$+Z+10]=i.z,A[$+Z+11]=N.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new de(x,M)},n.set(a,u),a.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",l)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function tv(s,e,t,n){let i=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),i.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var il=class extends vn{constructor(e,t,n,i,r,a,o,l,c,h=1026){if(h!==Aa&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Aa&&(n=Ds),n===void 0&&h===Lr&&(n=Pr),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jn,this.minFilter=l!==void 0?l:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jf=new vn,Jp=new il(1,1),qf=new Qo,Yf=new Vh,Zf=new nl,Qp=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Gr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Qp[i];if(r===void 0&&(r=new Float32Array(i),Qp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function xl(s,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function nv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function iv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function sv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function rv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function av(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;sf.set(n),s.uniformMatrix2fv(this.addr,!1,sf),Wt(t,n)}}function ov(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;nf.set(n),s.uniformMatrix3fv(this.addr,!1,nf),Wt(t,n)}}function lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;tf.set(n),s.uniformMatrix4fv(this.addr,!1,tf),Wt(t,n)}}function cv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function hv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function uv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function dv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function pv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function fv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function mv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function gv(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function vv(s,e,t){let n=this.cache,i=t.allocateTextureUnit(),r;n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),this.type===s.SAMPLER_2D_SHADOW?(Jp.compareFunction=515,r=Jp):r=jf,t.setTexture2D(e||r,i)}function _v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Yf,i)}function yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zf,i)}function xv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qf,i)}function Mv(s,e){s.uniform1fv(this.addr,e)}function wv(s,e){let t=Gr(e,this.size,2);s.uniform2fv(this.addr,t)}function bv(s,e){let t=Gr(e,this.size,3);s.uniform3fv(this.addr,t)}function Sv(s,e){let t=Gr(e,this.size,4);s.uniform4fv(this.addr,t)}function Ev(s,e){let t=Gr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Tv(s,e){let t=Gr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Av(s,e){let t=Gr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Rv(s,e){s.uniform1iv(this.addr,e)}function Cv(s,e){s.uniform2iv(this.addr,e)}function Pv(s,e){s.uniform3iv(this.addr,e)}function Lv(s,e){s.uniform4iv(this.addr,e)}function Iv(s,e){s.uniform1uiv(this.addr,e)}function kv(s,e){s.uniform2uiv(this.addr,e)}function Dv(s,e){s.uniform3uiv(this.addr,e)}function Nv(s,e){s.uniform4uiv(this.addr,e)}function Uv(s,e,t){let n=this.cache,i=e.length,r=xl(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||jf,r[a])}function Bv(s,e,t){let n=this.cache,i=e.length,r=xl(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Yf,r[a])}function Ov(s,e,t){let n=this.cache,i=e.length,r=xl(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Zf,r[a])}function Fv(s,e,t){let n=this.cache,i=e.length,r=xl(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qf,r[a])}var Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return fv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return xv}}(t.type)}},jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return Mv;case 35664:return wv;case 35665:return bv;case 35666:return Sv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Iv;case 36294:return kv;case 36295:return Dv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Fv}}(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function rf(s,e){s.seq.push(e),s.map[e.id]=e}function Hv(s,e,t){let n=s.name,i=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){rf(t,c===void 0?new Xh(o,s,e):new jh(o,s,e));break}{let h=t.map[o];h===void 0&&(h=new qh(o),rf(t,h)),t=h}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);Hv(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function af(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var zv=0,of=new ze;function lf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)}(s.getShaderSource(e),a)}return i}function Gv(s,e){let t=function(n){ot._getMatrix(of,ot.workingColorSpace,n);let i=`mat3( ${of.elements.map(r=>r.toFixed(4))} )`;switch(ot.getTransfer(n)){case _l:return[i,"LinearTransferOETF"];case _t:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}}(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vv(s,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ko=new w;function Wv(){return ot.getLuminanceCoefficients(ko),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ko.x.toFixed(4)}, ${ko.y.toFixed(4)}, ${ko.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ga(s){return s!==""}function cf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(s){return s.replace($v,jv)}var Xv=new Map;function jv(s,e){let t=Ve[e];if(t===void 0){let n=Xv.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Yh(t)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(s){return s.replace(qv,Yv)}function Yv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function df(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=function(V){let N="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===1?N="SHADOWMAP_TYPE_PCF":V.shadowMapType===2?N="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===3&&(N="SHADOWMAP_TYPE_VSM"),N}(t),c=function(V){let N="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case Rr:case Cr:N="ENVMAP_TYPE_CUBE";break;case vl:N="ENVMAP_TYPE_CUBE_UV"}return N}(t),h=function(V){let N="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===Cr&&(N="ENVMAP_MODE_REFRACTION"),N}(t),u=function(V){let N="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case 0:N="ENVMAP_BLENDING_MULTIPLY";break;case 1:N="ENVMAP_BLENDING_MIX";break;case 2:N="ENVMAP_BLENDING_ADD"}return N}(t),d=function(V){let N=V.envMapCubeUVHeight;if(N===null)return null;let $=Math.log2(N)-2,G=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:G,maxMip:$}}(t),p=function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}(t),g=function(V){let N=[];for(let $ in V){let G=V[$];G!==!1&&N.push("#define "+$+" "+G)}return N.join(`
`)}(r),f=i.createProgram(),m,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ga).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ga).join(`
`),_.length>0&&(_+=`
`)):(m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),_=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ve.tonemapping_pars_fragment:"",t.toneMapping!==0?Vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=Yh(a),a=cf(a,t),a=hf(a,t),o=Yh(o),o=cf(o,t),o=hf(o,t),a=uf(a),o=uf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",t.glslVersion===Sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=y+m+a,M=y+_+o,A=af(i,i.VERTEX_SHADER,x),b=af(i,i.FRAGMENT_SHADER,M);function P(V){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(f).trim(),$=i.getShaderInfoLog(A).trim(),G=i.getShaderInfoLog(b).trim(),Z=!0,Q=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,A,b);else{let te=lf(i,A,"vertex"),ne=lf(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+N+`
`+te+`
`+ne)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):$!==""&&G!==""||(Q=!1);Q&&(V.diagnostics={runnable:Z,programLog:N,vertexShader:{log:$,prefix:m},fragmentShader:{log:G,prefix:_}})}i.deleteShader(A),i.deleteShader(b),I=new Ar(i,f),k=function(N,$){let G={},Z=N.getProgramParameter($,N.ACTIVE_ATTRIBUTES);for(let Q=0;Q<Z;Q++){let te=N.getActiveAttrib($,Q),ne=te.name,me=1;te.type===N.FLOAT_MAT2&&(me=2),te.type===N.FLOAT_MAT3&&(me=3),te.type===N.FLOAT_MAT4&&(me=4),G[ne]={type:te.type,location:N.getAttribLocation($,ne),locationSize:me}}return G}(i,f)}let I,k;i.attachShader(f,A),i.attachShader(f,b),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return I===void 0&&P(this),I},this.getAttributes=function(){return k===void 0&&P(this),k};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(f,37297)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zv++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=A,this.fragmentShader=b,this}var Kv=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kh(e),t.set(e,n)),n}},Kh=class{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}};function Jv(s,e,t,n,i,r,a){let o=new Ca,l=new Zh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,_,y,x,M){let A=x.fog,b=M.geometry,P=m.isMeshStandardMaterial?x.environment:null,I=(m.isMeshStandardMaterial?t:e).get(m.envMap||P),k=I&&I.mapping===vl?I.image.height:null,H=g[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let V=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,N=V!==void 0?V.length:0,$,G,Z,Q,te=0;if(b.morphAttributes.position!==void 0&&(te=1),b.morphAttributes.normal!==void 0&&(te=2),b.morphAttributes.color!==void 0&&(te=3),H){let la=oi[H];$=la.vertexShader,G=la.fragmentShader}else $=m.vertexShader,G=m.fragmentShader,l.update(m),Z=l.getVertexShaderID(m),Q=l.getFragmentShaderID(m);let ne=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),fe=M.isInstancedMesh===!0,re=M.isBatchedMesh===!0,ce=!!m.map,xe=!!m.matcap,be=!!I,ye=!!m.aoMap,C=!!m.lightMap,R=!!m.bumpMap,z=!!m.normalMap,F=!!m.displacementMap,L=!!m.emissiveMap,B=!!m.metalnessMap,S=!!m.roughnessMap,D=m.anisotropy>0,X=m.clearcoat>0,ae=m.dispersion>0,O=m.iridescence>0,ee=m.sheen>0,se=m.transmission>0,he=D&&!!m.anisotropyMap,we=X&&!!m.clearcoatMap,Me=X&&!!m.clearcoatNormalMap,Re=X&&!!m.clearcoatRoughnessMap,Ne=O&&!!m.iridescenceMap,tt=O&&!!m.iridescenceThicknessMap,je=ee&&!!m.sheenColorMap,Pe=ee&&!!m.sheenRoughnessMap,dt=!!m.specularMap,bt=!!m.specularColorMap,Ct=!!m.specularIntensityMap,Ae=se&&!!m.transmissionMap,Ye=se&&!!m.thicknessMap,Mt=!!m.gradientMap,rr=!!m.alphaMap,co=m.alphaTest>0,$n=!!m.alphaHash,ri=!!m.extensions,xs=0;m.toneMapped&&(ne!==null&&ne.isXRRenderTarget!==!0||(xs=s.toneMapping));let j={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:$,fragmentShader:G,defines:m.defines,customVertexShaderID:Z,customFragmentShaderID:Q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:re,batchingColor:re&&M._colorsTexture!==null,instancing:fe,instancingColor:fe&&M.instanceColor!==null,instancingMorph:fe&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:zr,alphaToCoverage:!!m.alphaToCoverage,map:ce,matcap:xe,envMap:be,envMapMode:be&&I.mapping,envMapCubeUVHeight:k,aoMap:ye,lightMap:C,bumpMap:R,normalMap:z,displacementMap:d&&F,emissiveMap:L,normalMapObjectSpace:z&&m.normalMapType===1,normalMapTangentSpace:z&&m.normalMapType===0,metalnessMap:B,roughnessMap:S,anisotropy:D,anisotropyMap:he,clearcoat:X,clearcoatMap:we,clearcoatNormalMap:Me,clearcoatRoughnessMap:Re,dispersion:ae,iridescence:O,iridescenceMap:Ne,iridescenceThicknessMap:tt,sheen:ee,sheenColorMap:je,sheenRoughnessMap:Pe,specularMap:dt,specularColorMap:bt,specularIntensityMap:Ct,transmission:se,transmissionMap:Ae,thicknessMap:Ye,gradientMap:Mt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:rr,alphaTest:co,alphaHash:$n,combine:m.combine,mapUv:ce&&f(m.map.channel),aoMapUv:ye&&f(m.aoMap.channel),lightMapUv:C&&f(m.lightMap.channel),bumpMapUv:R&&f(m.bumpMap.channel),normalMapUv:z&&f(m.normalMap.channel),displacementMapUv:F&&f(m.displacementMap.channel),emissiveMapUv:L&&f(m.emissiveMap.channel),metalnessMapUv:B&&f(m.metalnessMap.channel),roughnessMapUv:S&&f(m.roughnessMap.channel),anisotropyMapUv:he&&f(m.anisotropyMap.channel),clearcoatMapUv:we&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:Me&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&f(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:je&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&f(m.sheenRoughnessMap.channel),specularMapUv:dt&&f(m.specularMap.channel),specularColorMapUv:bt&&f(m.specularColorMap.channel),specularIntensityMapUv:Ct&&f(m.specularIntensityMap.channel),transmissionMapUv:Ae&&f(m.transmissionMap.channel),thicknessMapUv:Ye&&f(m.thicknessMap.channel),alphaMapUv:rr&&f(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(z||D),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!b.attributes.uv&&(ce||rr),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:me,skinning:M.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:te,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&y.length>0,shadowMapType:s.shadowMap.type,toneMapping:xs,decodeVideoTexture:ce&&m.map.isVideoTexture===!0&&ot.getTransfer(m.map.colorSpace)===_t,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&ot.getTransfer(m.emissiveMap.colorSpace)===_t,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ri&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ri&&m.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)_.push(y),_.push(m.defines[y]);return m.isRawShaderMaterial===!1&&(function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}(_,m),function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}(_,m),_.push(s.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=g[m.type],y;if(_){let x=oi[_];y=ju.clone(x.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,_){let y;for(let x=0,M=h.length;x<M;x++){let A=h[x];if(A.cacheKey===_){y=A,++y.usedTimes;break}}return y===void 0&&(y=new Zv(s,_,m,r),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let _=h.indexOf(m);h[_]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Qv(){let s=new WeakMap;return{has:function(e){return s.has(e)},get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function e_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function pf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ff(){let s=[],e=0,t=[],n=[],i=[];function r(a,o,l,c,h,u){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||e_),n.length>1&&n.sort(o||pf),i.length>1&&i.sort(o||pf)}}}function t_(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new ff,s.set(e,[i])):t>=n.length?(i=new ff,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function n_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Ee};break;case"SpotLight":t={position:new w,direction:new w,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new w,halfWidth:new w,halfHeight:new w}}return s[e.id]=t,t}}}var i_=0;function s_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function r_(s){let e=new n_,t=function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let i=new w,r=new Fe,a=new Fe;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,p=0,g=0,f=0,m=0,_=0,y=0,x=0,M=0,A=0;o.sort(s_);for(let P=0,I=o.length;P<I;P++){let k=o[P],H=k.color,V=k.intensity,N=k.distance,$=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)l+=H.r*V,c+=H.g*V,h+=H.b*V;else if(k.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(k.sh.coefficients[G],V);A++}else if(k.isDirectionalLight){let G=e.get(k);if(G.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Z=k.shadow,Q=t.get(k);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[u]=Q,n.directionalShadowMap[u]=$,n.directionalShadowMatrix[u]=k.shadow.matrix,m++}n.directional[u]=G,u++}else if(k.isSpotLight){let G=e.get(k);G.position.setFromMatrixPosition(k.matrixWorld),G.color.copy(H).multiplyScalar(V),G.distance=N,G.coneCos=Math.cos(k.angle),G.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),G.decay=k.decay,n.spot[p]=G;let Z=k.shadow;if(k.map&&(n.spotLightMap[x]=k.map,x++,Z.updateMatrices(k),k.castShadow&&M++),n.spotLightMatrix[p]=Z.matrix,k.castShadow){let Q=t.get(k);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[p]=Q,n.spotShadowMap[p]=$,y++}p++}else if(k.isRectAreaLight){let G=e.get(k);G.color.copy(H).multiplyScalar(V),G.halfWidth.set(.5*k.width,0,0),G.halfHeight.set(0,.5*k.height,0),n.rectArea[g]=G,g++}else if(k.isPointLight){let G=e.get(k);if(G.color.copy(k.color).multiplyScalar(k.intensity),G.distance=k.distance,G.decay=k.decay,k.castShadow){let Z=k.shadow,Q=t.get(k);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[d]=Q,n.pointShadowMap[d]=$,n.pointShadowMatrix[d]=k.shadow.matrix,_++}n.point[d]=G,d++}else if(k.isHemisphereLight){let G=e.get(k);G.skyColor.copy(k.color).multiplyScalar(V),G.groundColor.copy(k.groundColor).multiplyScalar(V),n.hemi[f]=G,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===g&&b.hemiLength===f&&b.numDirectionalShadows===m&&b.numPointShadows===_&&b.numSpotShadows===y&&b.numSpotMaps===x&&b.numLightProbes===A||(n.directional.length=u,n.spot.length=p,n.rectArea.length=g,n.point.length=d,n.hemi.length=f,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+x-M,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=m,b.numPointShadows=_,b.numSpotShadows=y,b.numSpotMaps=x,b.numLightProbes=A,n.version=i_++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,g=l.matrixWorldInverse;for(let f=0,m=o.length;f<m;f++){let _=o[f];if(_.isDirectionalLight){let y=n.directional[c];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),c++}else if(_.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let y=n.rectArea[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(.5*_.width,0,0),y.halfHeight.set(0,.5*_.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(_.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),p++}}},state:n}}function mf(s){let e=new r_(s),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){i.camera=r,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){n.push(r)}}}function a_(s){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),r;return i===void 0?(r=new mf(s),e.set(t,[r])):n>=i.length?(r=new mf(s),i.push(r)):r=i[n],r},dispose:function(){e=new WeakMap}}}var Jh=class extends Ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qh=class extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function o_(s,e,t){let n=new Dr,i=new de,r=new de,a=new gt,o=new Jh({depthPacking:3201}),l=new Qh,c={},h=t.maxTextureSize,u={[j0]:1,[Bu]:0,[za]:2},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new W(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function y(b,P){let I=e.update(f);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ri(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(P,null,I,d,f,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(P,null,I,p,f,null)}function x(b,P,I,k){let H=null,V=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(V!==void 0)H=V;else if(H=I.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let N=H.uuid,$=P.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let Z=G[$];Z===void 0&&(Z=H.clone(),G[$]=Z,P.addEventListener("dispose",A)),H=Z}return H.visible=P.visible,H.wireframe=P.wireframe,H.side=k===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],H.alphaMap=P.alphaMap,H.alphaTest=P.alphaTest,H.map=P.map,H.clipShadows=P.clipShadows,H.clippingPlanes=P.clippingPlanes,H.clipIntersection=P.clipIntersection,H.displacementMap=P.displacementMap,H.displacementScale=P.displacementScale,H.displacementBias=P.displacementBias,H.wireframeLinewidth=P.wireframeLinewidth,H.linewidth=P.linewidth,I.isPointLight===!0&&H.isMeshDistanceMaterial===!0&&(s.properties.get(H).light=I),H}function M(b,P,I,k,H){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&H===3)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let N=e.update(b),$=b.material;if(Array.isArray($)){let G=N.groups;for(let Z=0,Q=G.length;Z<Q;Z++){let te=G[Z],ne=$[te.materialIndex];if(ne&&ne.visible){let me=x(b,ne,k,H);b.onBeforeShadow(s,b,P,I,N,me,te),s.renderBufferDirect(I,null,N,me,b,te),b.onAfterShadow(s,b,P,I,N,me,te)}}}else if($.visible){let G=x(b,$,k,H);b.onBeforeShadow(s,b,P,I,N,G,null),s.renderBufferDirect(I,null,N,G,b,null),b.onAfterShadow(s,b,P,I,N,G,null)}}let V=b.children;for(let N=0,$=V.length;N<$;N++)M(V[N],P,I,k,H)}function A(b){b.target.removeEventListener("dispose",A);for(let P in c){let I=c[P],k=b.target.uuid;k in I&&(I[k].dispose(),delete I[k])}}this.render=function(b,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let k=s.getRenderTarget(),H=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),N=s.state;N.setBlending(0),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let $=_!==3&&this.type===3,G=_===3&&this.type!==3;for(let Z=0,Q=b.length;Z<Q;Z++){let te=b[Z],ne=te.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;i.copy(ne.mapSize);let me=ne.getFrameExtents();if(i.multiply(me),r.copy(ne.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/me.x),i.x=r.x*me.x,ne.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/me.y),i.y=r.y*me.y,ne.mapSize.y=r.y)),ne.map===null||$===!0||G===!0){let re=this.type!==3?{minFilter:Jn,magFilter:Jn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Ri(i.x,i.y,re),ne.map.texture.name=te.name+".shadowMap",ne.camera.updateProjectionMatrix()}s.setRenderTarget(ne.map),s.clear();let fe=ne.getViewportCount();for(let re=0;re<fe;re++){let ce=ne.getViewport(re);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),N.viewport(a),ne.updateMatrices(te,re),n=ne.getFrustum(),M(P,I,ne.camera,te,this.type)}ne.isPointLightShadow!==!0&&this.type===3&&y(ne,I),ne.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(k,H,V)}}var l_={[cg]:1,[ug]:6,[pg]:7,[dg]:5,[hg]:0,[mg]:2,[gg]:4,[fg]:3};function c_(s,e){let t=new function(){let S=!1,D=new gt,X=null,ae=new gt(0,0,0,0);return{setMask:function(O){X===O||S||(s.colorMask(O,O,O,O),X=O)},setLocked:function(O){S=O},setClear:function(O,ee,se,he,we){we===!0&&(O*=he,ee*=he,se*=he),D.set(O,ee,se,he),ae.equals(D)===!1&&(s.clearColor(O,ee,se,he),ae.copy(D))},reset:function(){S=!1,X=null,ae.set(-1,0,0,0)}}},n=new function(){let S=!1,D=!1,X=null,ae=null,O=null;return{setReversed:function(ee){if(D!==ee){let se=e.get("EXT_clip_control");D?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let he=O;O=null,this.setClear(he)}D=ee},getReversed:function(){return D},setTest:function(ee){ee?be(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(ee){X===ee||S||(s.depthMask(ee),X=ee)},setFunc:function(ee){if(D&&(ee=l_[ee]),ae!==ee){switch(ee){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}ae=ee}},setLocked:function(ee){S=ee},setClear:function(ee){O!==ee&&(D&&(ee=1-ee),s.clearDepth(ee),O=ee)},reset:function(){S=!1,X=null,ae=null,O=null,D=!1}}},i=new function(){let S=!1,D=null,X=null,ae=null,O=null,ee=null,se=null,he=null,we=null;return{setTest:function(Me){S||(Me?be(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(Me){D===Me||S||(s.stencilMask(Me),D=Me)},setFunc:function(Me,Re,Ne){X===Me&&ae===Re&&O===Ne||(s.stencilFunc(Me,Re,Ne),X=Me,ae=Re,O=Ne)},setOp:function(Me,Re,Ne){ee===Me&&se===Re&&he===Ne||(s.stencilOp(Me,Re,Ne),ee=Me,se=Re,he=Ne)},setLocked:function(Me){S=Me},setClear:function(Me){we!==Me&&(s.clearStencil(Me),we=Me)},reset:function(){S=!1,D=null,X=null,ae=null,O=null,ee=null,se=null,he=null,we=null}}},r=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,g=null,f=null,m=null,_=null,y=null,x=null,M=new Ee(0,0,0),A=0,b=!1,P=null,I=null,k=null,H=null,V=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,G=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=G>=1):Z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=G>=2);let Q=null,te={},ne=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),fe=new gt().fromArray(ne),re=new gt().fromArray(me);function ce(S,D,X,ae){let O=new Uint8Array(4),ee=s.createTexture();s.bindTexture(S,ee),s.texParameteri(S,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(S,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let se=0;se<X;se++)S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY?s.texImage3D(D,0,s.RGBA,1,1,ae,0,s.RGBA,s.UNSIGNED_BYTE,O):s.texImage2D(D+se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,O);return ee}let xe={};function be(S){o[S]!==!0&&(s.enable(S),o[S]=!0)}function ye(S){o[S]!==!1&&(s.disable(S),o[S]=!1)}xe[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),be(s.DEPTH_TEST),n.setFunc(3),F(!1),L(1),be(s.CULL_FACE),z(0);let C={[Ls]:s.FUNC_ADD,[q0]:s.FUNC_SUBTRACT,[Y0]:s.FUNC_REVERSE_SUBTRACT};C[103]=s.MIN,C[104]=s.MAX;let R={[Z0]:s.ZERO,[K0]:s.ONE,[J0]:s.SRC_COLOR,[lh]:s.SRC_ALPHA,[sg]:s.SRC_ALPHA_SATURATE,[ng]:s.DST_COLOR,[eg]:s.DST_ALPHA,[Q0]:s.ONE_MINUS_SRC_COLOR,[ch]:s.ONE_MINUS_SRC_ALPHA,[ig]:s.ONE_MINUS_DST_COLOR,[tg]:s.ONE_MINUS_DST_ALPHA,[rg]:s.CONSTANT_COLOR,[ag]:s.ONE_MINUS_CONSTANT_COLOR,[og]:s.CONSTANT_ALPHA,[lg]:s.ONE_MINUS_CONSTANT_ALPHA};function z(S,D,X,ae,O,ee,se,he,we,Me){if(S!==0){if(d===!1&&(be(s.BLEND),d=!0),S===5)O=O||D,ee=ee||X,se=se||ae,D===g&&O===_||(s.blendEquationSeparate(C[D],C[O]),g=D,_=O),X===f&&ae===m&&ee===y&&se===x||(s.blendFuncSeparate(R[X],R[ae],R[ee],R[se]),f=X,m=ae,y=ee,x=se),he.equals(M)!==!1&&we===A||(s.blendColor(he.r,he.g,he.b,we),M.copy(he),A=we),p=S,b=!1;else if(S!==p||Me!==b){if(g===Ls&&_===Ls||(s.blendEquation(s.FUNC_ADD),g=Ls,_=Ls),Me)switch(S){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}f=null,m=null,y=null,x=null,M.set(0,0,0),A=0,p=S,b=Me}}else d===!0&&(ye(s.BLEND),d=!1)}function F(S){P!==S&&(S?s.frontFace(s.CW):s.frontFace(s.CCW),P=S)}function L(S){S!==0?(be(s.CULL_FACE),S!==I&&(S===1?s.cullFace(s.BACK):S===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),I=S}function B(S,D,X){S?(be(s.POLYGON_OFFSET_FILL),H===D&&V===X||(s.polygonOffset(D,X),H=D,V=X)):ye(s.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:be,disable:ye,bindFramebuffer:function(S,D){return l[S]!==D&&(s.bindFramebuffer(S,D),l[S]=D,S===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=D),S===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=D),!0)},drawBuffers:function(S,D){let X=h,ae=!1;if(S){X=c.get(D),X===void 0&&(X=[],c.set(D,X));let O=S.textures;if(X.length!==O.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ee=0,se=O.length;ee<se;ee++)X[ee]=s.COLOR_ATTACHMENT0+ee;X.length=O.length,ae=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,ae=!0);ae&&s.drawBuffers(X)},useProgram:function(S){return u!==S&&(s.useProgram(S),u=S,!0)},setBlending:z,setMaterial:function(S,D){S.side===2?ye(s.CULL_FACE):be(s.CULL_FACE);let X=S.side===1;D&&(X=!X),F(X),S.blending===1&&S.transparent===!1?z(0):z(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let ae=S.stencilWrite;i.setTest(ae),ae&&(i.setMask(S.stencilWriteMask),i.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),i.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),B(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?be(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:L,setLineWidth:function(S){S!==k&&($&&s.lineWidth(S),k=S)},setPolygonOffset:B,setScissorTest:function(S){S?be(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=s.TEXTURE0+N-1),Q!==S&&(s.activeTexture(S),Q=S)},bindTexture:function(S,D,X){X===void 0&&(X=Q===null?s.TEXTURE0+N-1:Q);let ae=te[X];ae===void 0&&(ae={type:void 0,texture:void 0},te[X]=ae),ae.type===S&&ae.texture===D||(Q!==X&&(s.activeTexture(X),Q=X),s.bindTexture(S,D||xe[S]),ae.type=S,ae.texture=D)},unbindTexture:function(){let S=te[Q];S!==void 0&&S.type!==void 0&&(s.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,D){let X=a.get(D);X===void 0&&(X=new WeakMap,a.set(D,X));let ae=X.get(S);ae===void 0&&(ae=s.getUniformBlockIndex(D,S.name),X.set(S,ae))},uniformBlockBinding:function(S,D){let X=a.get(D).get(S);r.get(D)!==X&&(s.uniformBlockBinding(D,X,S.__bindingPointIndex),r.set(D,X))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){fe.equals(S)===!1&&(s.scissor(S.x,S.y,S.z,S.w),fe.copy(S))},viewport:function(S){re.equals(S)===!1&&(s.viewport(S.x,S.y,S.z,S.w),re.copy(S))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),n.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),o={},Q=null,te={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,g=null,f=null,m=null,_=null,y=null,x=null,M=new Ee(0,0,0),A=0,b=!1,P=null,I=null,k=null,H=null,V=null,fe.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),t.reset(),n.reset(),i.reset()}}}function gf(s,e,t,n){let i=function(r){switch(r){case Yi:case Df:return{byteLength:1,components:1};case Ta:case Nf:case Ga:return{byteLength:2,components:1};case Hu:case zu:return{byteLength:2,components:4};case Ds:case Fu:case li:return{byteLength:4,components:1};case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}(n);switch(t){case Bf:case Ff:return s*e;case Hf:return s*e*2;case Gu:case Vu:return s*e/i.components*i.byteLength;case zf:case Wu:return s*e*2/i.components*i.byteLength;case Of:return s*e*3/i.components*i.byteLength;case ci:case $u:return s*e*4/i.components*i.byteLength;case Wo:case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xo:case jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fh:case gh:return Math.max(s,16)*Math.max(e,8)/4;case ph:case mh:return Math.max(s,8)*Math.max(e,8)/2;case vh:case _h:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yh:case xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case bh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case qo:case Dh:case Nh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Gf:case Uh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Bh:case Oh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h_(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,R){return p?new OffscreenCanvas(C,R):Ko("canvas")}function f(C,R,z){let F=1,L=ye(C);if((L.width>z||L.height>z)&&(F=z/Math.max(L.width,L.height)),F<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let B=Math.floor(F*L.width),S=Math.floor(F*L.height);u===void 0&&(u=g(B,S));let D=R?g(B,S):u;return D.width=B,D.height=S,D.getContext("2d").drawImage(C,0,0,B,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+B+"x"+S+")."),D}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),C}return C}function m(C){return C.generateMipmaps}function _(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,R,z,F,L=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let B=R;if(R===s.RED&&(z===s.FLOAT&&(B=s.R32F),z===s.HALF_FLOAT&&(B=s.R16F),z===s.UNSIGNED_BYTE&&(B=s.R8)),R===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(B=s.R8UI),z===s.UNSIGNED_SHORT&&(B=s.R16UI),z===s.UNSIGNED_INT&&(B=s.R32UI),z===s.BYTE&&(B=s.R8I),z===s.SHORT&&(B=s.R16I),z===s.INT&&(B=s.R32I)),R===s.RG&&(z===s.FLOAT&&(B=s.RG32F),z===s.HALF_FLOAT&&(B=s.RG16F),z===s.UNSIGNED_BYTE&&(B=s.RG8)),R===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(B=s.RG8UI),z===s.UNSIGNED_SHORT&&(B=s.RG16UI),z===s.UNSIGNED_INT&&(B=s.RG32UI),z===s.BYTE&&(B=s.RG8I),z===s.SHORT&&(B=s.RG16I),z===s.INT&&(B=s.RG32I)),R===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(B=s.RGB8UI),z===s.UNSIGNED_SHORT&&(B=s.RGB16UI),z===s.UNSIGNED_INT&&(B=s.RGB32UI),z===s.BYTE&&(B=s.RGB8I),z===s.SHORT&&(B=s.RGB16I),z===s.INT&&(B=s.RGB32I)),R===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(B=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(B=s.RGBA16UI),z===s.UNSIGNED_INT&&(B=s.RGBA32UI),z===s.BYTE&&(B=s.RGBA8I),z===s.SHORT&&(B=s.RGBA16I),z===s.INT&&(B=s.RGBA32I)),R===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(B=s.RGB9_E5),R===s.RGBA){let S=L?_l:ot.getTransfer(F);z===s.FLOAT&&(B=s.RGBA32F),z===s.HALF_FLOAT&&(B=s.RGBA16F),z===s.UNSIGNED_BYTE&&(B=S===_t?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(B=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(B=s.RGB5_A1)}return B!==s.R16F&&B!==s.R32F&&B!==s.RG16F&&B!==s.RG32F&&B!==s.RGBA16F&&B!==s.RGBA32F||e.get("EXT_color_buffer_float"),B}function M(C,R){let z;return C?R===null||R===Ds||R===Pr?z=s.DEPTH24_STENCIL8:R===li?z=s.DEPTH32F_STENCIL8:R===Ta&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ds||R===Pr?z=s.DEPTH_COMPONENT24:R===li?z=s.DEPTH_COMPONENT32F:R===Ta&&(z=s.DEPTH_COMPONENT16),z}function A(C,R){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Jn&&C.minFilter!==Ti?Math.log2(Math.max(R.width,R.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?R.mipmaps.length:1}function b(C){let R=C.target;R.removeEventListener("dispose",b),function(z){let F=n.get(z);if(F.__webglInit===void 0)return;let L=z.source,B=d.get(L);if(B){let S=B[F.__cacheKey];S.usedTimes--,S.usedTimes===0&&I(z),Object.keys(B).length===0&&d.delete(L)}n.remove(z)}(R),R.isVideoTexture&&h.delete(R)}function P(C){let R=C.target;R.removeEventListener("dispose",P),function(z){let F=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(F.__webglFramebuffer[B]))for(let S=0;S<F.__webglFramebuffer[B].length;S++)s.deleteFramebuffer(F.__webglFramebuffer[B][S]);else s.deleteFramebuffer(F.__webglFramebuffer[B]);F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer[B])}else{if(Array.isArray(F.__webglFramebuffer))for(let B=0;B<F.__webglFramebuffer.length;B++)s.deleteFramebuffer(F.__webglFramebuffer[B]);else s.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&s.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&s.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let B=0;B<F.__webglColorRenderbuffer.length;B++)F.__webglColorRenderbuffer[B]&&s.deleteRenderbuffer(F.__webglColorRenderbuffer[B]);F.__webglDepthRenderbuffer&&s.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let L=z.textures;for(let B=0,S=L.length;B<S;B++){let D=n.get(L[B]);D.__webglTexture&&(s.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(L[B])}n.remove(z)}(R)}function I(C){let R=n.get(C);s.deleteTexture(R.__webglTexture);let z=C.source;delete d.get(z)[R.__cacheKey],a.memory.textures--}let k=0;function H(C,R){let z=n.get(C);if(C.isVideoTexture&&function(F){let L=a.render.frame;h.get(F)!==L&&(h.set(F,L),F.update())}(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let F=C.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void Q(z,C,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+R)}let V={[bn]:s.REPEAT,[Ea]:s.CLAMP_TO_EDGE,[dh]:s.MIRRORED_REPEAT},N={[Jn]:s.NEAREST,[vg]:s.NEAREST_MIPMAP_NEAREST,[po]:s.NEAREST_MIPMAP_LINEAR,[Ti]:s.LINEAR,[Tc]:s.LINEAR_MIPMAP_NEAREST,[br]:s.LINEAR_MIPMAP_LINEAR},$={[_g]:s.NEVER,[Eg]:s.ALWAYS,[yg]:s.LESS,[Mg]:s.LEQUAL,[xg]:s.EQUAL,[Sg]:s.GEQUAL,[wg]:s.GREATER,[bg]:s.NOTEQUAL};function G(C,R){if(R.type!==li||e.has("OES_texture_float_linear")!==!1||R.magFilter!==Ti&&R.magFilter!==Tc&&R.magFilter!==po&&R.magFilter!==br&&R.minFilter!==Ti&&R.minFilter!==Tc&&R.minFilter!==po&&R.minFilter!==br||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,V[R.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,V[R.wrapT]),C!==s.TEXTURE_3D&&C!==s.TEXTURE_2D_ARRAY||s.texParameteri(C,s.TEXTURE_WRAP_R,V[R.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,N[R.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,N[R.minFilter]),R.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,$[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Jn||R.minFilter!==po&&R.minFilter!==br||R.type===li&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Z(C,R){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,R.addEventListener("dispose",b));let F=R.source,L=d.get(F);L===void 0&&(L={},d.set(F,L));let B=function(S){let D=[];return D.push(S.wrapS),D.push(S.wrapT),D.push(S.wrapR||0),D.push(S.magFilter),D.push(S.minFilter),D.push(S.anisotropy),D.push(S.internalFormat),D.push(S.format),D.push(S.type),D.push(S.generateMipmaps),D.push(S.premultiplyAlpha),D.push(S.flipY),D.push(S.unpackAlignment),D.push(S.colorSpace),D.join()}(R);if(B!==C.__cacheKey){L[B]===void 0&&(L[B]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),L[B].usedTimes++;let S=L[C.__cacheKey];S!==void 0&&(L[C.__cacheKey].usedTimes--,S.usedTimes===0&&I(R)),C.__cacheKey=B,C.__webglTexture=L[B].texture}return z}function Q(C,R,z){let F=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(F=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(F=s.TEXTURE_3D);let L=Z(C,R),B=R.source;t.bindTexture(F,C.__webglTexture,s.TEXTURE0+z);let S=n.get(B);if(B.version!==S.__version||L===!0){t.activeTexture(s.TEXTURE0+z);let D=ot.getPrimaries(ot.workingColorSpace),X=R.colorSpace===Mr?null:ot.getPrimaries(R.colorSpace),ae=R.colorSpace===Mr||D===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let O=f(R.image,!1,i.maxTextureSize);O=be(R,O);let ee=r.convert(R.format,R.colorSpace),se=r.convert(R.type),he,we=x(R.internalFormat,ee,se,R.colorSpace,R.isVideoTexture);G(F,R);let Me=R.mipmaps,Re=R.isVideoTexture!==!0,Ne=S.__version===void 0||L===!0,tt=B.dataReady,je=A(R,O);if(R.isDepthTexture)we=M(R.format===Lr,R.type),Ne&&(Re?t.texStorage2D(s.TEXTURE_2D,1,we,O.width,O.height):t.texImage2D(s.TEXTURE_2D,0,we,O.width,O.height,0,ee,se,null));else if(R.isDataTexture)if(Me.length>0){Re&&Ne&&t.texStorage2D(s.TEXTURE_2D,je,we,Me[0].width,Me[0].height);for(let Pe=0,dt=Me.length;Pe<dt;Pe++)he=Me[Pe],Re?tt&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,he.width,he.height,ee,se,he.data):t.texImage2D(s.TEXTURE_2D,Pe,we,he.width,he.height,0,ee,se,he.data);R.generateMipmaps=!1}else Re?(Ne&&t.texStorage2D(s.TEXTURE_2D,je,we,O.width,O.height),tt&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,O.width,O.height,ee,se,O.data)):t.texImage2D(s.TEXTURE_2D,0,we,O.width,O.height,0,ee,se,O.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Re&&Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,we,Me[0].width,Me[0].height,O.depth);for(let Pe=0,dt=Me.length;Pe<dt;Pe++)if(he=Me[Pe],R.format!==ci)if(ee!==null)if(Re){if(tt)if(R.layerUpdates.size>0){let bt=gf(he.width,he.height,R.format,R.type);for(let Ct of R.layerUpdates){let Ae=he.data.subarray(Ct*bt/he.data.BYTES_PER_ELEMENT,(Ct+1)*bt/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,Ct,he.width,he.height,1,ee,Ae)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,0,he.width,he.height,O.depth,ee,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Pe,we,he.width,he.height,O.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?tt&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,0,he.width,he.height,O.depth,ee,se,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Pe,we,he.width,he.height,O.depth,0,ee,se,he.data)}else{Re&&Ne&&t.texStorage2D(s.TEXTURE_2D,je,we,Me[0].width,Me[0].height);for(let Pe=0,dt=Me.length;Pe<dt;Pe++)he=Me[Pe],R.format!==ci?ee!==null?Re?tt&&t.compressedTexSubImage2D(s.TEXTURE_2D,Pe,0,0,he.width,he.height,ee,he.data):t.compressedTexImage2D(s.TEXTURE_2D,Pe,we,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?tt&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,he.width,he.height,ee,se,he.data):t.texImage2D(s.TEXTURE_2D,Pe,we,he.width,he.height,0,ee,se,he.data)}else if(R.isDataArrayTexture)if(Re){if(Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,we,O.width,O.height,O.depth),tt)if(R.layerUpdates.size>0){let Pe=gf(O.width,O.height,R.format,R.type);for(let dt of R.layerUpdates){let bt=O.data.subarray(dt*Pe/O.data.BYTES_PER_ELEMENT,(dt+1)*Pe/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,dt,O.width,O.height,1,ee,se,bt)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ee,se,O.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,O.width,O.height,O.depth,0,ee,se,O.data);else if(R.isData3DTexture)Re?(Ne&&t.texStorage3D(s.TEXTURE_3D,je,we,O.width,O.height,O.depth),tt&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ee,se,O.data)):t.texImage3D(s.TEXTURE_3D,0,we,O.width,O.height,O.depth,0,ee,se,O.data);else if(R.isFramebufferTexture){if(Ne)if(Re)t.texStorage2D(s.TEXTURE_2D,je,we,O.width,O.height);else{let Pe=O.width,dt=O.height;for(let bt=0;bt<je;bt++)t.texImage2D(s.TEXTURE_2D,bt,we,Pe,dt,0,ee,se,null),Pe>>=1,dt>>=1}}else if(Me.length>0){if(Re&&Ne){let Pe=ye(Me[0]);t.texStorage2D(s.TEXTURE_2D,je,we,Pe.width,Pe.height)}for(let Pe=0,dt=Me.length;Pe<dt;Pe++)he=Me[Pe],Re?tt&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,ee,se,he):t.texImage2D(s.TEXTURE_2D,Pe,we,ee,se,he);R.generateMipmaps=!1}else if(Re){if(Ne){let Pe=ye(O);t.texStorage2D(s.TEXTURE_2D,je,we,Pe.width,Pe.height)}tt&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ee,se,O)}else t.texImage2D(s.TEXTURE_2D,0,we,ee,se,O);m(R)&&_(F),S.__version=B.version,R.onUpdate&&R.onUpdate(R)}C.__version=R.version}function te(C,R,z,F,L,B){let S=r.convert(z.format,z.colorSpace),D=r.convert(z.type),X=x(z.internalFormat,S,D,z.colorSpace),ae=n.get(R),O=n.get(z);if(O.__renderTarget=R,!ae.__hasExternalTextures){let ee=Math.max(1,R.width>>B),se=Math.max(1,R.height>>B);L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?t.texImage3D(L,B,X,ee,se,R.depth,0,S,D,null):t.texImage2D(L,B,X,ee,se,0,S,D,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),xe(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,F,L,O.__webglTexture,0,ce(R)):(L===s.TEXTURE_2D||L>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,F,L,O.__webglTexture,B),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(C,R,z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),R.depthBuffer){let F=R.depthTexture,L=F&&F.isDepthTexture?F.type:null,B=M(R.stencilBuffer,L),S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,D=ce(R);xe(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,D,B,R.width,R.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,D,B,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,B,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,S,s.RENDERBUFFER,C)}else{let F=R.textures;for(let L=0;L<F.length;L++){let B=F[L],S=r.convert(B.format,B.colorSpace),D=r.convert(B.type),X=x(B.internalFormat,S,D,B.colorSpace),ae=ce(R);z&&xe(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,X,R.width,R.height):xe(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,X,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,X,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(C){let R=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==C.depthTexture){let F=C.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),F){let L=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,F.removeEventListener("dispose",L)};F.addEventListener("dispose",L),R.__depthDisposeCallback=L}R.__boundDepthTexture=F}if(C.depthTexture&&!R.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(F,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,F),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(L.depthTexture);B.__renderTarget=L,B.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),H(L.depthTexture,0);let S=B.__webglTexture,D=ce(L);if(L.depthTexture.format===Aa)xe(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,S,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,S,0);else{if(L.depthTexture.format!==Lr)throw new Error("Unknown depthTexture format");xe(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,S,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,S,0)}})(R.__webglFramebuffer,C)}else if(z){R.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[F]),R.__webglDepthbuffer[F]===void 0)R.__webglDepthbuffer[F]=s.createRenderbuffer(),ne(R.__webglDepthbuffer[F],C,!1);else{let L=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=R.__webglDepthbuffer[F];s.bindRenderbuffer(s.RENDERBUFFER,B),s.framebufferRenderbuffer(s.FRAMEBUFFER,L,s.RENDERBUFFER,B)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ne(R.__webglDepthbuffer,C,!1);else{let F=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,L=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,L),s.framebufferRenderbuffer(s.FRAMEBUFFER,F,s.RENDERBUFFER,L)}t.bindFramebuffer(s.FRAMEBUFFER,null)}let fe=[],re=[];function ce(C){return Math.min(i.maxSamples,C.samples)}function xe(C){let R=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function be(C,R){let z=C.colorSpace,F=C.format,L=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==zr&&z!==Mr&&(ot.getTransfer(z)===_t?F===ci&&L===Yi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),R}function ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=k;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),k+=1,C},this.resetTextureUnits=function(){k=0},this.setTexture2D=H,this.setTexture2DArray=function(C,R){let z=n.get(C);C.version>0&&z.__version!==C.version?Q(z,C,R):t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+R)},this.setTexture3D=function(C,R){let z=n.get(C);C.version>0&&z.__version!==C.version?Q(z,C,R):t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+R)},this.setTextureCube=function(C,R){let z=n.get(C);C.version>0&&z.__version!==C.version?function(F,L,B){if(L.image.length!==6)return;let S=Z(F,L),D=L.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+B);let X=n.get(D);if(D.version!==X.__version||S===!0){t.activeTexture(s.TEXTURE0+B);let ae=ot.getPrimaries(ot.workingColorSpace),O=L.colorSpace===Mr?null:ot.getPrimaries(L.colorSpace),ee=L.colorSpace===Mr||ae===O?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let se=L.isCompressedTexture||L.image[0].isCompressedTexture,he=L.image[0]&&L.image[0].isDataTexture,we=[];for(let Ae=0;Ae<6;Ae++)we[Ae]=se||he?he?L.image[Ae].image:L.image[Ae]:f(L.image[Ae],!0,i.maxCubemapSize),we[Ae]=be(L,we[Ae]);let Me=we[0],Re=r.convert(L.format,L.colorSpace),Ne=r.convert(L.type),tt=x(L.internalFormat,Re,Ne,L.colorSpace),je=L.isVideoTexture!==!0,Pe=X.__version===void 0||S===!0,dt=D.dataReady,bt,Ct=A(L,Me);if(G(s.TEXTURE_CUBE_MAP,L),se){je&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,tt,Me.width,Me.height);for(let Ae=0;Ae<6;Ae++){bt=we[Ae].mipmaps;for(let Ye=0;Ye<bt.length;Ye++){let Mt=bt[Ye];L.format!==ci?Re!==null?je?dt&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ye,0,0,Mt.width,Mt.height,Re,Mt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ye,tt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?dt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ye,0,0,Mt.width,Mt.height,Re,Ne,Mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ye,tt,Mt.width,Mt.height,0,Re,Ne,Mt.data)}}}else{if(bt=L.mipmaps,je&&Pe){bt.length>0&&Ct++;let Ae=ye(we[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,tt,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(he){je?dt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,we[Ae].width,we[Ae].height,Re,Ne,we[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,tt,we[Ae].width,we[Ae].height,0,Re,Ne,we[Ae].data);for(let Ye=0;Ye<bt.length;Ye++){let Mt=bt[Ye].image[Ae].image;je?dt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ye+1,0,0,Mt.width,Mt.height,Re,Ne,Mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ye+1,tt,Mt.width,Mt.height,0,Re,Ne,Mt.data)}}else{je?dt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Re,Ne,we[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,tt,Re,Ne,we[Ae]);for(let Ye=0;Ye<bt.length;Ye++){let Mt=bt[Ye];je?dt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ye+1,0,0,Re,Ne,Mt.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ye+1,tt,Re,Ne,Mt.image[Ae])}}}m(L)&&_(s.TEXTURE_CUBE_MAP),X.__version=D.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}(z,C,R):t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+R)},this.rebindTextures=function(C,R,z){let F=n.get(C);R!==void 0&&te(F.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&me(C)},this.setupRenderTarget=function(C){let R=C.texture,z=n.get(C),F=n.get(R);C.addEventListener("dispose",P);let L=C.textures,B=C.isWebGLCubeRenderTarget===!0,S=L.length>1;if(S||(F.__webglTexture===void 0&&(F.__webglTexture=s.createTexture()),F.__version=R.version,a.memory.textures++),B){z.__webglFramebuffer=[];for(let D=0;D<6;D++)if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer[D]=[];for(let X=0;X<R.mipmaps.length;X++)z.__webglFramebuffer[D][X]=s.createFramebuffer()}else z.__webglFramebuffer[D]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer=[];for(let D=0;D<R.mipmaps.length;D++)z.__webglFramebuffer[D]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(S)for(let D=0,X=L.length;D<X;D++){let ae=n.get(L[D]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let D=0;D<L.length;D++){let X=L[D];z.__webglColorRenderbuffer[D]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[D]);let ae=r.convert(X.format,X.colorSpace),O=r.convert(X.type),ee=x(X.internalFormat,ae,O,X.colorSpace,C.isXRRenderTarget===!0),se=ce(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,se,ee,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+D,s.RENDERBUFFER,z.__webglColorRenderbuffer[D])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(B){t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture),G(s.TEXTURE_CUBE_MAP,R);for(let D=0;D<6;D++)if(R.mipmaps&&R.mipmaps.length>0)for(let X=0;X<R.mipmaps.length;X++)te(z.__webglFramebuffer[D][X],C,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+D,X);else te(z.__webglFramebuffer[D],C,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(R)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let D=0,X=L.length;D<X;D++){let ae=L[D],O=n.get(ae);t.bindTexture(s.TEXTURE_2D,O.__webglTexture),G(s.TEXTURE_2D,ae),te(z.__webglFramebuffer,C,ae,s.COLOR_ATTACHMENT0+D,s.TEXTURE_2D,0),m(ae)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let D=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,F.__webglTexture),G(D,R),R.mipmaps&&R.mipmaps.length>0)for(let X=0;X<R.mipmaps.length;X++)te(z.__webglFramebuffer[X],C,R,s.COLOR_ATTACHMENT0,D,X);else te(z.__webglFramebuffer,C,R,s.COLOR_ATTACHMENT0,D,0);m(R)&&_(D),t.unbindTexture()}C.depthBuffer&&me(C)},this.updateRenderTargetMipmap=function(C){let R=C.textures;for(let z=0,F=R.length;z<F;z++){let L=R[z];if(m(L)){let B=y(C),S=n.get(L).__webglTexture;t.bindTexture(B,S),_(B),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(xe(C)===!1){let R=C.textures,z=C.width,F=C.height,L=s.COLOR_BUFFER_BIT,B=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,S=n.get(C),D=R.length>1;if(D)for(let X=0;X<R.length;X++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let X=0;X<R.length;X++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(L|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(L|=s.STENCIL_BUFFER_BIT)),D){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,S.__webglColorRenderbuffer[X]);let ae=n.get(R[X]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,z,F,0,0,z,F,L,s.NEAREST),l===!0&&(fe.length=0,re.length=0,fe.push(s.COLOR_ATTACHMENT0+X),C.depthBuffer&&C.resolveDepthBuffer===!1&&(fe.push(B),re.push(B),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,re)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),D)for(let X=0;X<R.length;X++){t.bindFramebuffer(s.FRAMEBUFFER,S.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,S.__webglColorRenderbuffer[X]);let ae=n.get(R[X]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.TEXTURE_2D,ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let R=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=te,this.useMultisampledRTT=xe}function u_(s,e){return{convert:function(t,n=""){let i,r=ot.getTransfer(n);if(t===Yi)return s.UNSIGNED_BYTE;if(t===Hu)return s.UNSIGNED_SHORT_4_4_4_4;if(t===zu)return s.UNSIGNED_SHORT_5_5_5_1;if(t===Uf)return s.UNSIGNED_INT_5_9_9_9_REV;if(t===Df)return s.BYTE;if(t===Nf)return s.SHORT;if(t===Ta)return s.UNSIGNED_SHORT;if(t===Fu)return s.INT;if(t===Ds)return s.UNSIGNED_INT;if(t===li)return s.FLOAT;if(t===Ga)return s.HALF_FLOAT;if(t===Bf)return s.ALPHA;if(t===Of)return s.RGB;if(t===ci)return s.RGBA;if(t===Ff)return s.LUMINANCE;if(t===Hf)return s.LUMINANCE_ALPHA;if(t===Aa)return s.DEPTH_COMPONENT;if(t===Lr)return s.DEPTH_STENCIL;if(t===Gu)return s.RED;if(t===Vu)return s.RED_INTEGER;if(t===zf)return s.RG;if(t===Wu)return s.RG_INTEGER;if(t===$u)return s.RGBA_INTEGER;if(t===Wo||t===$o||t===Xo||t===jo)if(r===_t){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Wo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===$o)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Xo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===jo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Wo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===$o)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Xo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===jo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ph||t===fh||t===mh||t===gh){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===ph)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===fh)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===mh)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===gh)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===vh||t===_h||t===yh){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===vh||t===_h)return r===_t?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===yh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===xh||t===Mh||t===wh||t===bh||t===Sh||t===Eh||t===Th||t===Ah||t===Rh||t===Ch||t===Ph||t===Lh||t===Ih||t===kh){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===xh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Mh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===wh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===bh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Sh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Eh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Th)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Ah)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Rh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ch)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ph)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Lh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ih)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===kh)return r===_t?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===qo||t===Dh||t===Nh){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===qo)return r===_t?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Dh)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Nh)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Gf||t===Uh||t===Bh||t===Oh){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===qo)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Uh)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Bh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Oh)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Pr?s.UNSIGNED_INT_24_8:s[t]!==void 0?s[t]:null}}}var eu=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d_={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let f of e.hand.values()){let m=t.getJointPose(f,n),_=this._getHandJoint(c,f);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new vn;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends Zi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,f=new tu,m=t.getContextAttributes(),_=null,y=null,x=[],M=[],A=new de,b=null,P=new rn;P.viewport=new gt;let I=new rn;I.viewport=new gt;let k=[P,I],H=new eu,V=null,N=null;function $(re){let ce=M.indexOf(re.inputSource);if(ce===-1)return;let xe=x[ce];xe!==void 0&&(xe.update(re.inputSource,re.frame,c||a),xe.dispatchEvent({type:re.type,data:re.inputSource}))}function G(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Z);for(let re=0;re<x.length;re++){let ce=M[re];ce!==null&&(M[re]=null,x[re].disconnect(ce))}V=null,N=null,f.reset(),e.setRenderTarget(_),p=null,d=null,u=null,i=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}function Z(re){for(let ce=0;ce<re.removed.length;ce++){let xe=re.removed[ce],be=M.indexOf(xe);be>=0&&(M[be]=null,x[be].disconnect(xe))}for(let ce=0;ce<re.added.length;ce++){let xe=re.added[ce],be=M.indexOf(xe);if(be===-1){for(let C=0;C<x.length;C++){if(C>=M.length){M.push(xe),be=C;break}if(M[C]===null){M[C]=xe,be=C;break}}if(be===-1)break}let ye=x[be];ye&&ye.connect(xe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ce=x[re];return ce===void 0&&(ce=new wa,x[re]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(re){let ce=x[re];return ce===void 0&&(ce=new wa,x[re]=ce),ce.getGripSpace()},this.getHand=function(re){let ce=x[re];return ce===void 0&&(ce=new wa,x[re]=ce),ce.getHandSpace()},this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){let ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ri(p.framebufferWidth,p.framebufferHeight,{format:ci,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ce=null,xe=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?Lr:Aa,xe=m.stencil?Pr:Ds);let ye={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ye),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ri(d.textureWidth,d.textureHeight,{format:ci,type:Yi,depthTexture:new il(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let Q=new w,te=new w;function ne(re,ce){ce===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ce.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let ce=re.near,xe=re.far;f.texture!==null&&(f.depthNear>0&&(ce=f.depthNear),f.depthFar>0&&(xe=f.depthFar)),H.near=I.near=P.near=ce,H.far=I.far=P.far=xe,V===H.near&&N===H.far||(i.updateRenderState({depthNear:H.near,depthFar:H.far}),V=H.near,N=H.far),P.layers.mask=2|re.layers.mask,I.layers.mask=4|re.layers.mask,H.layers.mask=P.layers.mask|I.layers.mask;let be=re.parent,ye=H.cameras;ne(H,be);for(let C=0;C<ye.length;C++)ne(ye[C],be);ye.length===2?function(C,R,z){Q.setFromMatrixPosition(R.matrixWorld),te.setFromMatrixPosition(z.matrixWorld);let F=Q.distanceTo(te),L=R.projectionMatrix.elements,B=z.projectionMatrix.elements,S=L[14]/(L[10]-1),D=L[14]/(L[10]+1),X=(L[9]+1)/L[5],ae=(L[9]-1)/L[5],O=(L[8]-1)/L[0],ee=(B[8]+1)/B[0],se=S*O,he=S*ee,we=F/(-O+ee),Me=we*-O;if(R.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Me),C.translateZ(we),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),L[10]===-1)C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let Re=S+we,Ne=D+we,tt=se-Me,je=he+(F-Me),Pe=X*D/Ne*Re,dt=ae*D/Ne*Re;C.projectionMatrix.makePerspective(tt,je,Pe,dt,Re,Ne),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}(H,P,I):H.projectionMatrix.copy(P.projectionMatrix),function(C,R,z){z===null?C.matrix.copy(R.matrixWorld):(C.matrix.copy(z.matrixWorld),C.matrix.invert(),C.matrix.multiply(R.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*Ra*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}(re,H,be)},this.getCamera=function(){return H},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)};let me=null,fe=new Xf;fe.setAnimationLoop(function(re,ce){if(h=ce.getViewerPose(c||a),g=ce,h!==null){let xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let be=!1;xe.length!==H.cameras.length&&(H.cameras.length=0,be=!0);for(let C=0;C<xe.length;C++){let R=xe[C],z=null;if(p!==null)z=p.getViewport(R);else{let L=u.getViewSubImage(d,R);z=L.viewport,C===0&&(e.setRenderTargetTextures(y,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(y))}let F=k[C];F===void 0&&(F=new rn,F.layers.enable(C),F.viewport=new gt,k[C]=F),F.matrix.fromArray(R.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(R.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(z.x,z.y,z.width,z.height),C===0&&(H.matrix.copy(F.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),be===!0&&H.cameras.push(F)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let C=u.getDepthInformation(xe[0]);C&&C.isValid&&C.texture&&f.init(e,C,i.renderState)}}for(let xe=0;xe<x.length;xe++){let be=M[xe],ye=x[xe];be!==null&&ye!==void 0&&ye.update(be,ce,c||a)}me&&me(re,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}),this.setAnimationLoop=function(re){me=re},this.dispose=function(){}}},Cs=new Nn,p_=new Fe;function f_(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===1&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===1&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Cs.copy(l),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),i.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Cs)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap&&(i.lightMap.value=r.lightMap,i.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,i.lightMapTransform)),r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,$f(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(i,r)):r.isMeshPhongMaterial?(n(i,r),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(i,r)):r.isMeshStandardMaterial?(n(i,r),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(i,r),r.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(i,r,l)):r.isMeshMatcapMaterial?(n(i,r),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(i,r),r.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(i,r)):r.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,r,a,o):r.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function m_(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,g){let f=u.value,m=d+"_"+p;if(g[m]===void 0)return g[m]=typeof f=="number"||typeof f=="boolean"?f:f.clone(),!0;{let _=g[m];if(typeof f=="number"||typeof f=="boolean"){if(_!==f)return g[m]=f,!0}else if(_.equals(f)===!1)return _.copy(f),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(i[d.id]),delete i[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&(function(m){let _=m.uniforms,y=0,x=16;for(let A=0,b=_.length;A<b;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let I=0,k=P.length;I<k;I++){let H=P[I],V=Array.isArray(H.value)?H.value:[H.value];for(let N=0,$=V.length;N<$;N++){let G=c(V[N]),Z=y%x,Q=Z%G.boundary,te=Z+Q;y+=Q,te!==0&&x-te<G.storage&&(y+=x-te),H.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=G.storage}}}let M=y%x;M>0&&(y+=x-M),m.__size=y,m.__cache={}}(u),p=function(m){let _=function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=_;let y=s.createBuffer(),x=m.__size,M=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,x,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}(u),i[u.id]=p,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let f=e.render.frame;r[u.id]!==f&&(function(m){let _=i[m.id],y=m.uniforms,x=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,A=y.length;M<A;M++){let b=Array.isArray(y[M])?y[M]:[y[M]];for(let P=0,I=b.length;P<I;P++){let k=b[P];if(l(k,M,P,x)===!0){let H=k.__offset,V=Array.isArray(k.value)?k.value:[k.value],N=0;for(let $=0;$<V.length;$++){let G=V[$],Z=c(G);typeof G=="number"||typeof G=="boolean"?(k.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,H+N,k.__data)):G.isMatrix3?(k.__data[0]=G.elements[0],k.__data[1]=G.elements[1],k.__data[2]=G.elements[2],k.__data[3]=0,k.__data[4]=G.elements[3],k.__data[5]=G.elements[4],k.__data[6]=G.elements[5],k.__data[7]=0,k.__data[8]=G.elements[6],k.__data[9]=G.elements[7],k.__data[10]=G.elements[8],k.__data[11]=0):(G.toArray(k.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}(u),r[u.id]=f)},dispose:function(){for(let u in i)s.deleteBuffer(i[u]);a=[],i={},r={}}}}var La=class{constructor(e={}){let{canvas:t=Tg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),f=new Int32Array(4),m=null,_=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this.toneMapping=0,this.toneMappingExposure=1;let M=this,A=!1,b=0,P=0,I=null,k=-1,H=null,V=new gt,N=new gt,$=null,G=new Ee(0),Z=0,Q=t.width,te=t.height,ne=1,me=null,fe=null,re=new gt(0,0,Q,te),ce=new gt(0,0,Q,te),xe=!1,be=new Dr,ye=!1,C=!1,R=new Fe,z=new Fe,F=new w,L=new gt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function D(){return I===null?ne:1}let X,ae,O,ee,se,he,we,Me,Re,Ne,tt,je,Pe,dt,bt,Ct,Ae,Ye,Mt,rr,co,$n,ri,xs,j=n;function la(T,Y){return t.getContext(T,Y)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oh}`),t.addEventListener("webglcontextlost",sp,!1),t.addEventListener("webglcontextrestored",rp,!1),t.addEventListener("webglcontextcreationerror",ap,!1),j===null){let Y="webgl2";if(j=la(Y,T),j===null)throw la(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function ip(){X=new Zg(j),X.init(),$n=new u_(j,X),ae=new Xg(j,X,e,$n),O=new c_(j,X),ae.reverseDepthBuffer&&d&&O.buffers.depth.setReversed(!0),ee=new Qg(j),se=new Qv,he=new h_(j,X,O,se,ae,$n,ee),we=new qg(M),Me=new Yg(M),Re=new zg(j),ri=new Wg(j,Re),Ne=new Kg(j,Re,ee,ri),tt=new tv(j,Ne,Re,ee),Mt=new ev(j,ae,he),Ct=new jg(se),je=new Jv(M,we,Me,X,ae,ri,Ct),Pe=new f_(M,se),dt=new t_,bt=new a_(X),Ye=new Vg(M,we,Me,O,tt,p,l),Ae=new o_(M,tt,ae),xs=new m_(j,ee,ae,O),rr=new $g(j,X,ee),co=new Jg(j,X,ee),ee.programs=je.programs,M.capabilities=ae,M.extensions=X,M.properties=se,M.renderLists=dt,M.shadowMap=Ae,M.state=O,M.info=ee}ip();let jt=new nu(M,j);function sp(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function rp(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=ee.autoReset,Y=Ae.enabled,ie=Ae.autoUpdate,oe=Ae.needsUpdate,K=Ae.type;ip(),ee.autoReset=T,Ae.enabled=Y,Ae.autoUpdate=ie,Ae.needsUpdate=oe,Ae.type=K}function ap(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function op(T){let Y=T.target;Y.removeEventListener("dispose",op),function(ie){(function(oe){let K=se.get(oe).programs;K!==void 0&&(K.forEach(function(pe){je.releaseProgram(pe)}),oe.isShaderMaterial&&je.releaseShaderCache(oe))})(ie),se.remove(ie)}(Y)}function lp(T,Y,ie){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=1,T.needsUpdate=!0,uo(T,Y,ie),T.side=0,T.needsUpdate=!0,uo(T,Y,ie),T.side=2):uo(T,Y,ie)}this.xr=jt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let T=X.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=X.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(T){T!==void 0&&(ne=T,this.setSize(Q,te,!1))},this.getSize=function(T){return T.set(Q,te)},this.setSize=function(T,Y,ie=!0){jt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=T,te=Y,t.width=Math.floor(T*ne),t.height=Math.floor(Y*ne),ie===!0&&(t.style.width=T+"px",t.style.height=Y+"px"),this.setViewport(0,0,T,Y))},this.getDrawingBufferSize=function(T){return T.set(Q*ne,te*ne).floor()},this.setDrawingBufferSize=function(T,Y,ie){Q=T,te=Y,ne=ie,t.width=Math.floor(T*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,T,Y)},this.getCurrentViewport=function(T){return T.copy(V)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,Y,ie,oe){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,Y,ie,oe),O.viewport(V.copy(re).multiplyScalar(ne).round())},this.getScissor=function(T){return T.copy(ce)},this.setScissor=function(T,Y,ie,oe){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,Y,ie,oe),O.scissor(N.copy(ce).multiplyScalar(ne).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(T){O.setScissorTest(xe=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){fe=T},this.getClearColor=function(T){return T.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(T=!0,Y=!0,ie=!0){let oe=0;if(T){let K=!1;if(I!==null){let pe=I.texture.format;K=pe===$u||pe===Wu||pe===Vu}if(K){let pe=I.texture.type,Se=pe===Yi||pe===Ds||pe===Ta||pe===Pr||pe===Hu||pe===zu,Ce=Ye.getClearColor(),De=Ye.getClearAlpha(),He=Ce.r,Ge=Ce.g,Ue=Ce.b;Se?(g[0]=He,g[1]=Ge,g[2]=Ue,g[3]=De,j.clearBufferuiv(j.COLOR,0,g)):(f[0]=He,f[1]=Ge,f[2]=Ue,f[3]=De,j.clearBufferiv(j.COLOR,0,f))}else oe|=j.COLOR_BUFFER_BIT}Y&&(oe|=j.DEPTH_BUFFER_BIT),ie&&(oe|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",sp,!1),t.removeEventListener("webglcontextrestored",rp,!1),t.removeEventListener("webglcontextcreationerror",ap,!1),dt.dispose(),bt.dispose(),se.dispose(),we.dispose(),Me.dispose(),tt.dispose(),ri.dispose(),xs.dispose(),je.dispose(),jt.dispose(),jt.removeEventListener("sessionstart",cp),jt.removeEventListener("sessionend",hp),Ms.stop()},this.renderBufferDirect=function(T,Y,ie,oe,K,pe){Y===null&&(Y=B);let Se=K.isMesh&&K.matrixWorld.determinant()<0,Ce=function(Qe,an,Jt,Xe,Oe){an.isScene!==!0&&(an=B),he.resetTextureUnits();let Xn=an.fog,xc=Xe.isMeshStandardMaterial?an.environment:null,ca=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zr,ar=(Xe.isMeshStandardMaterial?Me:we).get(Xe.envMap||xc),Mc=Xe.vertexColors===!0&&!!Jt.attributes.color&&Jt.attributes.color.itemSize===4,wc=!!Jt.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),bc=!!Jt.morphAttributes.position,Fi=!!Jt.morphAttributes.normal,W0=!!Jt.morphAttributes.color,gp=0;Xe.toneMapped&&(I!==null&&I.isXRRenderTarget!==!0||(gp=M.toneMapping));let vp=Jt.morphAttributes.position||Jt.morphAttributes.normal||Jt.morphAttributes.color,$0=vp!==void 0?vp.length:0,Ze=se.get(Xe),X0=_.state.lights;if(ye===!0&&(C===!0||Qe!==H)){let kn=Qe===H&&Xe.id===k;Ct.setState(Xe,Qe,kn)}let jn=!1;Xe.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==X0.state.version||Ze.outputColorSpace!==ca||Oe.isBatchedMesh&&Ze.batching===!1?jn=!0:Oe.isBatchedMesh||Ze.batching!==!0?Oe.isBatchedMesh&&Ze.batchingColor===!0&&Oe.colorTexture===null||Oe.isBatchedMesh&&Ze.batchingColor===!1&&Oe.colorTexture!==null||Oe.isInstancedMesh&&Ze.instancing===!1?jn=!0:Oe.isInstancedMesh||Ze.instancing!==!0?Oe.isSkinnedMesh&&Ze.skinning===!1?jn=!0:Oe.isSkinnedMesh||Ze.skinning!==!0?Oe.isInstancedMesh&&Ze.instancingColor===!0&&Oe.instanceColor===null||Oe.isInstancedMesh&&Ze.instancingColor===!1&&Oe.instanceColor!==null||Oe.isInstancedMesh&&Ze.instancingMorph===!0&&Oe.morphTexture===null||Oe.isInstancedMesh&&Ze.instancingMorph===!1&&Oe.morphTexture!==null||Ze.envMap!==ar||Xe.fog===!0&&Ze.fog!==Xn?jn=!0:Ze.numClippingPlanes===void 0||Ze.numClippingPlanes===Ct.numPlanes&&Ze.numIntersection===Ct.numIntersection?(Ze.vertexAlphas!==Mc||Ze.vertexTangents!==wc||Ze.morphTargets!==bc||Ze.morphNormals!==Fi||Ze.morphColors!==W0||Ze.toneMapping!==gp||Ze.morphTargetsCount!==$0)&&(jn=!0):jn=!0:jn=!0:jn=!0:jn=!0:(jn=!0,Ze.__version=Xe.version);let ws=Ze.currentProgram;jn===!0&&(ws=uo(Xe,an,Oe));let _p=!1,ha=!1,Sc=!1,Dt=ws.getUniforms(),Hi=Ze.uniforms;if(O.useProgram(ws.program)&&(_p=!0,ha=!0,Sc=!0),Xe.id!==k&&(k=Xe.id,ha=!0),_p||H!==Qe){O.buffers.depth.getReversed()?(R.copy(Qe.projectionMatrix),function(bs){let Tt=bs.elements;Tt[2]=.5*Tt[2]+.5*Tt[3],Tt[6]=.5*Tt[6]+.5*Tt[7],Tt[10]=.5*Tt[10]+.5*Tt[11],Tt[14]=.5*Tt[14]+.5*Tt[15]}(R),function(bs){let Tt=bs.elements;Tt[11]===-1?(Tt[10]=-Tt[10]-1,Tt[14]=-Tt[14]):(Tt[10]=-Tt[10],Tt[14]=1-Tt[14])}(R),Dt.setValue(j,"projectionMatrix",R)):Dt.setValue(j,"projectionMatrix",Qe.projectionMatrix),Dt.setValue(j,"viewMatrix",Qe.matrixWorldInverse);let kn=Dt.map.cameraPosition;kn!==void 0&&kn.setValue(j,F.setFromMatrixPosition(Qe.matrixWorld)),ae.logarithmicDepthBuffer&&Dt.setValue(j,"logDepthBufFC",2/(Math.log(Qe.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&Dt.setValue(j,"isOrthographic",Qe.isOrthographicCamera===!0),H!==Qe&&(H=Qe,ha=!0,Sc=!0)}if(Oe.isSkinnedMesh){Dt.setOptional(j,Oe,"bindMatrix"),Dt.setOptional(j,Oe,"bindMatrixInverse");let kn=Oe.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Dt.setValue(j,"boneTexture",kn.boneTexture,he))}Oe.isBatchedMesh&&(Dt.setOptional(j,Oe,"batchingTexture"),Dt.setValue(j,"batchingTexture",Oe._matricesTexture,he),Dt.setOptional(j,Oe,"batchingIdTexture"),Dt.setValue(j,"batchingIdTexture",Oe._indirectTexture,he),Dt.setOptional(j,Oe,"batchingColorTexture"),Oe._colorsTexture!==null&&Dt.setValue(j,"batchingColorTexture",Oe._colorsTexture,he));let Ec=Jt.morphAttributes;Ec.position===void 0&&Ec.normal===void 0&&Ec.color===void 0||Mt.update(Oe,Jt,ws),(ha||Ze.receiveShadow!==Oe.receiveShadow)&&(Ze.receiveShadow=Oe.receiveShadow,Dt.setValue(j,"receiveShadow",Oe.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(Hi.envMap.value=ar,Hi.flipEnvMap.value=ar.isCubeTexture&&ar.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&an.environment!==null&&(Hi.envMapIntensity.value=an.environmentIntensity),ha&&(Dt.setValue(j,"toneMappingExposure",M.toneMappingExposure),Ze.needsLights&&(qn=Sc,(ai=Hi).ambientLightColor.needsUpdate=qn,ai.lightProbe.needsUpdate=qn,ai.directionalLights.needsUpdate=qn,ai.directionalLightShadows.needsUpdate=qn,ai.pointLights.needsUpdate=qn,ai.pointLightShadows.needsUpdate=qn,ai.spotLights.needsUpdate=qn,ai.spotLightShadows.needsUpdate=qn,ai.rectAreaLights.needsUpdate=qn,ai.hemisphereLights.needsUpdate=qn),Xn&&Xe.fog===!0&&Pe.refreshFogUniforms(Hi,Xn),Pe.refreshMaterialUniforms(Hi,Xe,ne,te,_.state.transmissionRenderTarget[Qe.id]),Ar.upload(j,fp(Ze),Hi,he));var ai,qn;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(Ar.upload(j,fp(Ze),Hi,he),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&Dt.setValue(j,"center",Oe.center),Dt.setValue(j,"modelViewMatrix",Oe.modelViewMatrix),Dt.setValue(j,"normalMatrix",Oe.normalMatrix),Dt.setValue(j,"modelMatrix",Oe.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let kn=Xe.uniformsGroups;for(let bs=0,Tt=kn.length;bs<Tt;bs++){let yp=kn[bs];xs.update(yp,ws),xs.bind(yp,ws)}}return ws}(T,Y,ie,oe,K);O.setMaterial(oe,Se);let De=ie.index,He=1;if(oe.wireframe===!0){if(De=Ne.getWireframeAttribute(ie),De===void 0)return;He=2}let Ge=ie.drawRange,Ue=ie.attributes.position,qe=Ge.start*He,kt=(Ge.start+Ge.count)*He;pe!==null&&(qe=Math.max(qe,pe.start*He),kt=Math.min(kt,(pe.start+pe.count)*He)),De!==null?(qe=Math.max(qe,0),kt=Math.min(kt,De.count)):Ue!=null&&(qe=Math.max(qe,0),kt=Math.min(kt,Ue.count));let St=kt-qe;if(St<0||St===1/0)return;let zt;ri.setup(K,oe,Ce,ie,De);let Et=rr;if(De!==null&&(zt=Re.get(De),Et=co,Et.setIndex(zt)),K.isMesh)oe.wireframe===!0?(O.setLineWidth(oe.wireframeLinewidth*D()),Et.setMode(j.LINES)):Et.setMode(j.TRIANGLES);else if(K.isLine){let Qe=oe.linewidth;Qe===void 0&&(Qe=1),O.setLineWidth(Qe*D()),K.isLineSegments?Et.setMode(j.LINES):K.isLineLoop?Et.setMode(j.LINE_LOOP):Et.setMode(j.LINE_STRIP)}else K.isPoints?Et.setMode(j.POINTS):K.isSprite&&Et.setMode(j.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Et.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Qe=K._multiDrawStarts,an=K._multiDrawCounts,Jt=K._multiDrawCount,Xe=De?Re.get(De).bytesPerElement:1,Oe=se.get(oe).currentProgram.getUniforms();for(let Xn=0;Xn<Jt;Xn++)Oe.setValue(j,"_gl_DrawID",Xn),Et.render(Qe[Xn]/Xe,an[Xn])}else if(K.isInstancedMesh)Et.renderInstances(qe,St,K.count);else if(ie.isInstancedBufferGeometry){let Qe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,an=Math.min(ie.instanceCount,Qe);Et.renderInstances(qe,St,an)}else Et.render(qe,St)},this.compile=function(T,Y,ie=null){ie===null&&(ie=T),_=bt.get(ie),_.init(Y),x.push(_),ie.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),T!==ie&&T.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),_.setupLights();let oe=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let pe=K.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let Ce=pe[Se];lp(Ce,ie,K),oe.add(Ce)}else lp(pe,ie,K),oe.add(pe)}),x.pop(),_=null,oe},this.compileAsync=function(T,Y,ie=null){let oe=this.compile(T,Y,ie);return new Promise(K=>{function pe(){oe.forEach(function(Se){se.get(Se).currentProgram.isReady()&&oe.delete(Se)}),oe.size!==0?setTimeout(pe,10):K(T)}X.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let _c=null;function cp(){Ms.stop()}function hp(){Ms.start()}let Ms=new Xf;function yc(T,Y,ie,oe){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||be.intersectsSprite(T)){oe&&L.setFromMatrixPosition(T.matrixWorld).applyMatrix4(z);let pe=tt.update(T),Se=T.material;Se.visible&&m.push(T,pe,Se,ie,L.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||be.intersectsObject(T))){let pe=tt.update(T),Se=T.material;if(oe&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),L.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),L.copy(pe.boundingSphere.center)),L.applyMatrix4(T.matrixWorld).applyMatrix4(z)),Array.isArray(Se)){let Ce=pe.groups;for(let De=0,He=Ce.length;De<He;De++){let Ge=Ce[De],Ue=Se[Ge.materialIndex];Ue&&Ue.visible&&m.push(T,pe,Ue,ie,L.z,Ge)}}else Se.visible&&m.push(T,pe,Se,ie,L.z,null)}}let K=T.children;for(let pe=0,Se=K.length;pe<Se;pe++)yc(K[pe],Y,ie,oe)}function up(T,Y,ie,oe){let K=T.opaque,pe=T.transmissive,Se=T.transparent;_.setupLightsView(ie),ye===!0&&Ct.setGlobalState(M.clippingPlanes,ie),oe&&O.viewport(V.copy(oe)),K.length>0&&ho(K,Y,ie),pe.length>0&&ho(pe,Y,ie),Se.length>0&&ho(Se,Y,ie),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function dp(T,Y,ie,oe){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[oe.id]===void 0&&(_.state.transmissionRenderTarget[oe.id]=new Ri(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Ga:Yi,minFilter:br,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let K=_.state.transmissionRenderTarget[oe.id],pe=oe.viewport||V;K.setSize(pe.z,pe.w);let Se=M.getRenderTarget();M.setRenderTarget(K),M.getClearColor(G),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),S&&Ye.render(ie);let Ce=M.toneMapping;M.toneMapping=0;let De=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),_.setupLightsView(oe),ye===!0&&Ct.setGlobalState(M.clippingPlanes,oe),ho(T,ie,oe),he.updateMultisampleRenderTarget(K),he.updateRenderTargetMipmap(K),X.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ge=0,Ue=Y.length;Ge<Ue;Ge++){let qe=Y[Ge],kt=qe.object,St=qe.geometry,zt=qe.material,Et=qe.group;if(zt.side===2&&kt.layers.test(oe.layers)){let Qe=zt.side;zt.side=1,zt.needsUpdate=!0,pp(kt,ie,oe,St,zt,Et),zt.side=Qe,zt.needsUpdate=!0,He=!0}}He===!0&&(he.updateMultisampleRenderTarget(K),he.updateRenderTargetMipmap(K))}M.setRenderTarget(Se),M.setClearColor(G,Z),De!==void 0&&(oe.viewport=De),M.toneMapping=Ce}function ho(T,Y,ie){let oe=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,pe=T.length;K<pe;K++){let Se=T[K],Ce=Se.object,De=Se.geometry,He=oe===null?Se.material:oe,Ge=Se.group;Ce.layers.test(ie.layers)&&pp(Ce,Y,ie,De,He,Ge)}}function pp(T,Y,ie,oe,K,pe){T.onBeforeRender(M,Y,ie,oe,K,pe),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(M,Y,ie,oe,T,pe),K.transparent===!0&&K.side===2&&K.forceSinglePass===!1?(K.side=1,K.needsUpdate=!0,M.renderBufferDirect(ie,Y,oe,K,T,pe),K.side=0,K.needsUpdate=!0,M.renderBufferDirect(ie,Y,oe,K,T,pe),K.side=2):M.renderBufferDirect(ie,Y,oe,K,T,pe),T.onAfterRender(M,Y,ie,oe,K,pe)}function uo(T,Y,ie){Y.isScene!==!0&&(Y=B);let oe=se.get(T),K=_.state.lights,pe=_.state.shadowsArray,Se=K.state.version,Ce=je.getParameters(T,K.state,pe,Y,ie),De=je.getProgramCacheKey(Ce),He=oe.programs;oe.environment=T.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(T.isMeshStandardMaterial?Me:we).get(T.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",op),He=new Map,oe.programs=He);let Ge=He.get(De);if(Ge!==void 0){if(oe.currentProgram===Ge&&oe.lightsStateVersion===Se)return mp(T,Ce),Ge}else Ce.uniforms=je.getUniforms(T),T.onBeforeCompile(Ce,M),Ge=je.acquireProgram(Ce,De),He.set(De,Ge),oe.uniforms=Ce.uniforms;let Ue=oe.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Ue.clippingPlanes=Ct.uniform),mp(T,Ce),oe.needsLights=function(qe){return qe.isMeshLambertMaterial||qe.isMeshToonMaterial||qe.isMeshPhongMaterial||qe.isMeshStandardMaterial||qe.isShadowMaterial||qe.isShaderMaterial&&qe.lights===!0}(T),oe.lightsStateVersion=Se,oe.needsLights&&(Ue.ambientLightColor.value=K.state.ambient,Ue.lightProbe.value=K.state.probe,Ue.directionalLights.value=K.state.directional,Ue.directionalLightShadows.value=K.state.directionalShadow,Ue.spotLights.value=K.state.spot,Ue.spotLightShadows.value=K.state.spotShadow,Ue.rectAreaLights.value=K.state.rectArea,Ue.ltc_1.value=K.state.rectAreaLTC1,Ue.ltc_2.value=K.state.rectAreaLTC2,Ue.pointLights.value=K.state.point,Ue.pointLightShadows.value=K.state.pointShadow,Ue.hemisphereLights.value=K.state.hemi,Ue.directionalShadowMap.value=K.state.directionalShadowMap,Ue.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ue.spotShadowMap.value=K.state.spotShadowMap,Ue.spotLightMatrix.value=K.state.spotLightMatrix,Ue.spotLightMap.value=K.state.spotLightMap,Ue.pointShadowMap.value=K.state.pointShadowMap,Ue.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=Ge,oe.uniformsList=null,Ge}function fp(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=Ar.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function mp(T,Y){let ie=se.get(T);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}Ms.setAnimationLoop(function(T){_c&&_c(T)}),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(T){_c=T,jt.setAnimationLoop(T),T===null?Ms.stop():Ms.start()},jt.addEventListener("sessionstart",cp),jt.addEventListener("sessionend",hp),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),jt.enabled===!0&&jt.isPresenting===!0&&(jt.cameraAutoUpdate===!0&&jt.updateCamera(Y),Y=jt.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,Y,I),_=bt.get(T,x.length),_.init(Y),x.push(_),z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),be.setFromProjectionMatrix(z),C=this.localClippingEnabled,ye=Ct.init(this.clippingPlanes,C),m=dt.get(T,y.length),m.init(),y.push(m),jt.enabled===!0&&jt.isPresenting===!0){let pe=M.xr.getDepthSensingMesh();pe!==null&&yc(pe,Y,-1/0,M.sortObjects)}yc(T,Y,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(me,fe),S=jt.enabled===!1||jt.isPresenting===!1||jt.hasDepthSensing()===!1,S&&Ye.addToRenderList(m,T),this.info.render.frame++,ye===!0&&Ct.beginShadows();let ie=_.state.shadowsArray;Ae.render(ie,T,Y),ye===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,K=m.transmissive;if(_.setupLights(),Y.isArrayCamera){let pe=Y.cameras;if(K.length>0)for(let Se=0,Ce=pe.length;Se<Ce;Se++)dp(oe,K,T,pe[Se]);S&&Ye.render(T);for(let Se=0,Ce=pe.length;Se<Ce;Se++){let De=pe[Se];up(m,T,De,De.viewport)}}else K.length>0&&dp(oe,K,T,Y),S&&Ye.render(T),up(m,T,Y);I!==null&&(he.updateMultisampleRenderTarget(I),he.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(M,T,Y),ri.resetDefaultState(),k=-1,H=null,x.pop(),x.length>0?(_=x[x.length-1],ye===!0&&Ct.setGlobalState(M.clippingPlanes,_.state.camera)):_=null,y.pop(),m=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,Y,ie){se.get(T.texture).__webglTexture=Y,se.get(T.depthTexture).__webglTexture=ie;let oe=se.get(T);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=ie===void 0,oe.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,Y){let ie=se.get(T);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,ie=0){I=T,b=Y,P=ie;let oe=!0,K=null,pe=!1,Se=!1;if(T){let Ce=se.get(T);if(Ce.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(j.FRAMEBUFFER,null),oe=!1;else if(Ce.__webglFramebuffer===void 0)he.setupRenderTarget(T);else if(Ce.__hasExternalTextures)he.rebindTextures(T,se.get(T.texture).__webglTexture,se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(Ce.__boundDepthTexture!==Ge){if(Ge!==null&&se.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(T)}}let De=T.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Se=!0);let He=se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(K=Array.isArray(He[Y])?He[Y][ie]:He[Y],pe=!0):K=T.samples>0&&he.useMultisampledRTT(T)===!1?se.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?He[ie]:He,V.copy(T.viewport),N.copy(T.scissor),$=T.scissorTest}else V.copy(re).multiplyScalar(ne).floor(),N.copy(ce).multiplyScalar(ne).floor(),$=xe;if(O.bindFramebuffer(j.FRAMEBUFFER,K)&&oe&&O.drawBuffers(T,K),O.viewport(V),O.scissor(N),O.setScissorTest($),pe){let Ce=se.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ce.__webglTexture,ie)}else if(Se){let Ce=se.get(T.texture),De=Y||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ce.__webglTexture,ie||0,De)}k=-1},this.readRenderTargetPixels=function(T,Y,ie,oe,K,pe,Se){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){O.bindFramebuffer(j.FRAMEBUFFER,Ce);try{let De=T.texture,He=De.format,Ge=De.type;if(!ae.textureFormatReadable(He))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=T.width-oe&&ie>=0&&ie<=T.height-K&&j.readPixels(Y,ie,oe,K,$n.convert(He),$n.convert(Ge),pe)}finally{let De=I!==null?se.get(I).__webglFramebuffer:null;O.bindFramebuffer(j.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,Y,ie,oe,K,pe,Se){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){let De=T.texture,He=De.format,Ge=De.type;if(!ae.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=T.width-oe&&ie>=0&&ie<=T.height-K){O.bindFramebuffer(j.FRAMEBUFFER,Ce);let Ue=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ue),j.bufferData(j.PIXEL_PACK_BUFFER,pe.byteLength,j.STREAM_READ),j.readPixels(Y,ie,oe,K,$n.convert(He),$n.convert(Ge),0);let qe=I!==null?se.get(I).__webglFramebuffer:null;O.bindFramebuffer(j.FRAMEBUFFER,qe);let kt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await function(St,zt,Et){return new Promise(function(Qe,an){setTimeout(function Jt(){switch(St.clientWaitSync(zt,St.SYNC_FLUSH_COMMANDS_BIT,0)){case St.WAIT_FAILED:an();break;case St.TIMEOUT_EXPIRED:setTimeout(Jt,Et);break;default:Qe()}},Et)})}(j,kt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ue),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,pe),j.deleteBuffer(Ue),j.deleteSync(kt),pe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,Y=null,ie=0){T.isTexture!==!0&&(xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1]);let oe=Math.pow(2,-ie),K=Math.floor(T.image.width*oe),pe=Math.floor(T.image.height*oe),Se=Y!==null?Y.x:0,Ce=Y!==null?Y.y:0;he.setTexture2D(T,0),j.copyTexSubImage2D(j.TEXTURE_2D,ie,0,0,Se,Ce,K,pe),O.unbindTexture()},this.copyTextureToTexture=function(T,Y,ie=null,oe=null,K=0){let pe,Se,Ce,De,He,Ge,Ue,qe,kt;T.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,T=arguments[1],Y=arguments[2],K=arguments[3]||0,ie=null);let St=T.isCompressedTexture?T.mipmaps[K]:T.image;ie!==null?(pe=ie.max.x-ie.min.x,Se=ie.max.y-ie.min.y,Ce=ie.isBox3?ie.max.z-ie.min.z:1,De=ie.min.x,He=ie.min.y,Ge=ie.isBox3?ie.min.z:0):(pe=St.width,Se=St.height,Ce=St.depth||1,De=0,He=0,Ge=0),oe!==null?(Ue=oe.x,qe=oe.y,kt=oe.z):(Ue=0,qe=0,kt=0);let zt=$n.convert(Y.format),Et=$n.convert(Y.type),Qe;Y.isData3DTexture?(he.setTexture3D(Y,0),Qe=j.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(he.setTexture2DArray(Y,0),Qe=j.TEXTURE_2D_ARRAY):(he.setTexture2D(Y,0),Qe=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Y.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,Y.unpackAlignment);let an=j.getParameter(j.UNPACK_ROW_LENGTH),Jt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Xe=j.getParameter(j.UNPACK_SKIP_PIXELS),Oe=j.getParameter(j.UNPACK_SKIP_ROWS),Xn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,St.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,St.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,De),j.pixelStorei(j.UNPACK_SKIP_ROWS,He),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Ge);let xc=T.isDataArrayTexture||T.isData3DTexture,ca=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ar=se.get(T),Mc=se.get(Y),wc=se.get(ar.__renderTarget),bc=se.get(Mc.__renderTarget);O.bindFramebuffer(j.READ_FRAMEBUFFER,wc.__webglFramebuffer),O.bindFramebuffer(j.DRAW_FRAMEBUFFER,bc.__webglFramebuffer);for(let Fi=0;Fi<Ce;Fi++)xc&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,se.get(T).__webglTexture,K,Ge+Fi),T.isDepthTexture?(ca&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,se.get(Y).__webglTexture,K,kt+Fi),j.blitFramebuffer(De,He,pe,Se,Ue,qe,pe,Se,j.DEPTH_BUFFER_BIT,j.NEAREST)):ca?j.copyTexSubImage3D(Qe,K,Ue,qe,kt+Fi,De,He,pe,Se):j.copyTexSubImage2D(Qe,K,Ue,qe,kt+Fi,De,He,pe,Se);O.bindFramebuffer(j.READ_FRAMEBUFFER,null),O.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else ca?T.isDataTexture||T.isData3DTexture?j.texSubImage3D(Qe,K,Ue,qe,kt,pe,Se,Ce,zt,Et,St.data):Y.isCompressedArrayTexture?j.compressedTexSubImage3D(Qe,K,Ue,qe,kt,pe,Se,Ce,zt,St.data):j.texSubImage3D(Qe,K,Ue,qe,kt,pe,Se,Ce,zt,Et,St):T.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,K,Ue,qe,pe,Se,zt,Et,St.data):T.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,K,Ue,qe,St.width,St.height,zt,St.data):j.texSubImage2D(j.TEXTURE_2D,K,Ue,qe,pe,Se,zt,Et,St);j.pixelStorei(j.UNPACK_ROW_LENGTH,an),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Jt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Xe),j.pixelStorei(j.UNPACK_SKIP_ROWS,Oe),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Xn),K===0&&Y.generateMipmaps&&j.generateMipmap(Qe),O.unbindTexture()},this.copyTextureToTexture3D=function(T,Y,ie=null,oe=null,K=0){return T.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,oe=arguments[1]||null,T=arguments[2],Y=arguments[3],K=arguments[4]||0),xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,Y,ie,oe,K)},this.initRenderTarget=function(T){se.get(T).__webglFramebuffer===void 0&&he.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?he.setTextureCube(T,0):T.isData3DTexture?he.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?he.setTexture2DArray(T,0):he.setTexture2D(T,0),O.unbindTexture()},this.resetState=function(){b=0,P=0,I=null,O.reset(),ri.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var sl=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Dx=new w;var Nx=new w,Ux=new w,Bx=new w,Ox=new de,Fx=new de,Hx=new Fe,zx=new w,Gx=new w,Vx=new w,Wx=new de,$x=new de,Xx=new de;var jx=new w,qx=new w;var Yx=new w,Zx=new gt,Kx=new gt,Jx=new w,Qx=new Fe,e1=new w,t1=new hn,n1=new Fe,i1=new Ns;var iu=class extends vn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s1=new Fe,r1=new Fe;var rl=class extends Rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new Fe,vf=new Fe,Do=[],_f=new cn,g_=new Fe,va=new W,_a=new hn,Ur=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,g_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),_f.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),_a.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xr),vf.multiplyMatrices(n,xr),va.matrixWorld=vf,va.raycast(e,Do);for(let a=0,o=Do.length;a<o;a++){let l=Do[a];l.instanceId=r,l.object=this,t.push(l)}Do.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new iu(new Float32Array(i*this.count),i,this.count,Gu,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var su=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},a1=new Fe,o1=new Ee(1,1,1),l1=new Dr,c1=new cn,h1=new hn,u1=new w,d1=new w,p1=new w,f1=new su,m1=new W;var g1=new w,v1=new w,_1=new Fe,y1=new Ns,x1=new hn,M1=new w,w1=new w;var b1=new w,S1=new w;var Ia=class extends Ki{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yf=new Fe,ru=new Ns,No=new hn,Uo=new w,al=class extends Zt{constructor(e=new it,t=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;yf.copy(i).invert(),ru.copy(e.ray).applyMatrix4(yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Uo.fromBufferAttribute(h,p),xf(Uo,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Uo.fromBufferAttribute(h,u),xf(Uo,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function xf(s,e,t,n,i,r,a){let o=ru.distanceSqToPoint(s);if(o<t){let l=new w;ru.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $t=class extends vn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(r-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new de:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,i=[],r=[],a=[],o=new w,l=new Fe;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new w)}r[0]=new w,a[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Yt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Yt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ka=class extends Bn{constructor(e=0,t=0,n=1,i=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},au=class extends ka{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yu(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(r){let a=r*r;return s+e*r+t*a+n*(a*r)}}}var Bo=new w,eh=new Yu,th=new Yu,nh=new Yu,ou=class extends Bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=i[(c-1)%r]:(Bo.subVectors(i[0],i[1]).add(i[0]),o=Bo);let u=i[c%r],d=i[(c+1)%r];if(this.closed||c+2<r?l=i[(c+2)%r]:(Bo.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);f<1e-4&&(f=1),g<1e-4&&(g=f),m<1e-4&&(m=f),eh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,g,f,m),th.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,g,f,m),nh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,g,f,m)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),th.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),nh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(eh.calc(h),th.calc(h),nh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mf(s,e,t,n,i){let r=.5*(n-e),a=.5*(i-t),o=s*s;return(2*t-2*n+r+a)*(s*o)+(-3*t+3*n-2*r-a)*o+r*s+t}function ba(s,e,t,n){return function(i,r){let a=1-i;return a*a*r}(s,e)+function(i,r){return 2*(1-i)*i*r}(s,t)+function(i,r){return i*i*r}(s,n)}function Sa(s,e,t,n,i){return function(r,a){let o=1-r;return o*o*o*a}(s,e)+function(r,a){let o=1-r;return 3*o*o*r*a}(s,t)+function(r,a){return 3*(1-r)*r*r*a}(s,n)+function(r,a){return r*r*r*a}(s,i)}var ol=class extends Bn{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sa(e,i.x,r.x,a.x,o.x),Sa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lu=class extends Bn{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sa(e,i.x,r.x,a.x,o.x),Sa(e,i.y,r.y,a.y,o.y),Sa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Bn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends Bn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Bn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ba(e,i.x,r.x,a.x),ba(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Bn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ba(e,i.x,r.x,a.x),ba(e,i.y,r.y,a.y),ba(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Mf(o,l.x,c.x,h.x,u.x),Mf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:au,CatmullRomCurve3:ou,CubicBezierCurve:ol,CubicBezierCurve3:lu,EllipseCurve:ka,LineCurve:ll,LineCurve3:cu,QuadraticBezierCurve:cl,QuadraticBezierCurve3:hl,SplineCurve:ul}),hu=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new dl[i.type]().fromJSON(i))}return this}},Da=class extends hu{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ll(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new cl(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new ol(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ul(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new ka(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Br=class s extends it{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Yt(i,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new w,d=new de,p=new w,g=new w,f=new w,m=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,p.x=1*_,p.y=-m,p.z=0*_,f.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(f.x,f.y,f.z);break;default:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,p.x=1*_,p.y=-m,p.z=0*_,g.copy(p),p.x+=f.x,p.y+=f.y,p.z+=f.z,p.normalize(),l.push(p.x,p.y,p.z),f.copy(g)}for(let y=0;y<=t;y++){let x=n+y*h*i,M=Math.sin(x),A=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*M,u.y=e[b].y,u.z=e[b].x*A,a.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let P=l[3*b+0]*M,I=l[3*b+1],k=l[3*b+0]*A;c.push(P,I,k)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let M=x+y*e.length,A=M,b=M+e.length,P=M+e.length+1,I=M+1;r.push(A,b,I),r.push(P,I,b)}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},uu=class s extends Br{constructor(e=1,t=1,n=4,i=8){let r=new Da;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},du=class s extends it{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new w,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ke=class s extends it{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,f=[],m=n/2,_=0;function y(x){let M=g,A=new de,b=new w,P=0,I=x===!0?e:t,k=x===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*k,0),d.push(0,k,0),p.push(.5,.5),g++;let H=g;for(let V=0;V<=i;V++){let N=V/i*l+o,$=Math.cos(N),G=Math.sin(N);b.x=I*G,b.y=m*k,b.z=I*$,u.push(b.x,b.y,b.z),d.push(0,k,0),A.x=.5*$+.5,A.y=.5*G*k+.5,p.push(A.x,A.y),g++}for(let V=0;V<i;V++){let N=M+V,$=H+V;x===!0?h.push($,$+1,N):h.push($+1,$,N),P+=3}c.addGroup(_,P,x===!0?1:2),_+=P}(function(){let x=new w,M=new w,A=0,b=(t-e)/n;for(let P=0;P<=r;P++){let I=[],k=P/r,H=k*(t-e)+e;for(let V=0;V<=i;V++){let N=V/i,$=N*l+o,G=Math.sin($),Z=Math.cos($);M.x=H*G,M.y=-k*n+m,M.z=H*Z,u.push(M.x,M.y,M.z),x.set(G,b,Z).normalize(),d.push(x.x,x.y,x.z),p.push(N,1-k),I.push(g++)}f.push(I)}for(let P=0;P<i;P++)for(let I=0;I<r;I++){let k=f[I][P],H=f[I+1][P],V=f[I+1][P+1],N=f[I][P+1];(e>0||I!==0)&&(h.push(k,H,N),A+=3),(t>0||I!==r-1)&&(h.push(H,V,N),A+=3)}c.addGroup(_,A,0),_+=A})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_n=class s extends ke{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class s extends it{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];function o(d,p,g,f){let m=f+1,_=[];for(let y=0;y<=m;y++){_[y]=[];let x=d.clone().lerp(g,y/m),M=p.clone().lerp(g,y/m),A=m-y;for(let b=0;b<=A;b++)_[y][b]=b===0&&y===m?x:x.clone().lerp(M,b/A)}for(let y=0;y<m;y++)for(let x=0;x<2*(m-y)-1;x++){let M=Math.floor(x/2);x%2==0?(l(_[y][M+1]),l(_[y+1][M]),l(_[y][M])):(l(_[y][M+1]),l(_[y+1][M+1]),l(_[y+1][M]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,p){let g=3*d;p.x=e[g+0],p.y=e[g+1],p.z=e[g+2]}function h(d,p,g,f){f<0&&d.x===1&&(a[p]=d.x-1),g.x===0&&g.z===0&&(a[p]=f/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new w,g=new w,f=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],g),c(t[m+2],f),o(p,g,f,d)})(i),function(d){let p=new w;for(let g=0;g<r.length;g+=3)p.x=r[g+0],p.y=r[g+1],p.z=r[g+2],p.normalize().multiplyScalar(d),r[g+0]=p.x,r[g+1]=p.y,r[g+2]=p.z}(n),function(){let d=new w;for(let g=0;g<r.length;g+=3){d.x=r[g+0],d.y=r[g+1],d.z=r[g+2];let f=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(f,1-m)}var p;(function(){let g=new w,f=new w,m=new w,_=new w,y=new de,x=new de,M=new de;for(let A=0,b=0;A<r.length;A+=9,b+=6){g.set(r[A+0],r[A+1],r[A+2]),f.set(r[A+3],r[A+4],r[A+5]),m.set(r[A+6],r[A+7],r[A+8]),y.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),M.set(a[b+4],a[b+5]),_.copy(g).add(f).add(m).divideScalar(3);let P=u(_);h(y,b+0,g,P),h(x,b+2,f,P),h(M,b+4,m,P)}})(),function(){for(let g=0;g<a.length;g+=6){let f=a[g+0],m=a[g+2],_=a[g+4],y=Math.max(f,m,_),x=Math.min(f,m,_);y>.9&&x<.1&&(f<.2&&(a[g+0]+=1),m<.2&&(a[g+2]+=1),_<.2&&(a[g+4]+=1))}}()}(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},pu=class s extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Oo=new w,Fo=new w,ih=new w,Ho=new ji,fu=class extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Er*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:f,b:m,c:_}=Ho;if(f.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),Ho.getNormal(ih),u[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,M=u[y],A=u[x],b=Ho[h[y]],P=Ho[h[x]],I=`${M}_${A}`,k=`${A}_${M}`;k in d&&d[k]?(ih.dot(d[k].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(P.x,P.y,P.z)),d[k]=null):I in d||(d[I]={index0:c[y],index1:c[x],normal:ih.clone()})}}for(let g in d)if(d[g]){let{index0:f,index1:m}=d[g];Oo.fromBufferAttribute(o,f),Fo.fromBufferAttribute(o,m),p.push(Oo.x,Oo.y,Oo.z),p.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new Be(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Or=class extends Da{constructor(e){super(e),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Da().fromJSON(i))}return this}},v_=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=wf(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(n&&(r=function(g,f,m,_){let y=[],x,M,A,b,P;for(x=0,M=f.length;x<M;x++)A=f[x]*_,b=x<M-1?f[x+1]*_:g.length,P=wf(g,A,b,_,!1),P===P.next&&(P.steiner=!0),y.push(E_(P));for(y.sort(w_),x=0;x<y.length;x++)m=b_(y[x],m);return m}(s,e,r,t)),s.length>80*t){o=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Na(r,a,t,o,l,p,0),a};function wf(s,e,t,n,i){let r,a;if(i===function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u}(s,e,t,n)>0)for(r=e;r<t;r+=n)a=bf(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=bf(r,s[r],s[r+1],a);return a&&Ml(a,a.next)&&(Ba(a),a=a.next),a}function Fs(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!Ml(n,n.next)&&Pt(n.prev,n,n.next)!==0)n=n.next;else{if(Ba(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Na(s,e,t,n,i,r,a){if(!s)return;!a&&r&&function(h,u,d,p){let g=h;do g.z===0&&(g.z=mu(g.x,g.y,u,d,p)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,function(f){let m,_,y,x,M,A,b,P,I=1;do{for(_=f,f=null,M=null,A=0;_;){for(A++,y=_,b=0,m=0;m<I&&(b++,y=y.nextZ,y);m++);for(P=I;b>0||P>0&&y;)b!==0&&(P===0||!y||_.z<=y.z)?(x=_,_=_.nextZ,b--):(x=y,y=y.nextZ,P--),M?M.nextZ=x:f=x,x.prevZ=M,M=x;_=y}M.nextZ=null,I*=2}while(A>1)}(g)}(s,n,i,r);let o,l,c=s;for(;s.prev!==s.next;)if(o=s.prev,l=s.next,r?y_(s,n,i,r):__(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ba(s),s=l.next,c=l.next;else if((s=l)===c){a?a===1?Na(s=x_(Fs(s),e,t),e,t,n,i,r,2):a===2&&M_(s,e,t,n,i,r):Na(Fs(s),e,t,n,i,r,1);break}}function __(s){let e=s.prev,t=s,n=s.next;if(Pt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Sr(i,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function y_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Pt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,f=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,_=mu(p,g,e,t,n),y=mu(f,m,e,t,n),x=s.prevZ,M=s.nextZ;for(;x&&x.z>=_&&M&&M.z<=y;){if(x.x>=p&&x.x<=f&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Sr(o,h,l,u,c,d,x.x,x.y)&&Pt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=f&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&Sr(o,h,l,u,c,d,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=f&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Sr(o,h,l,u,c,d,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=f&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&Sr(o,h,l,u,c,d,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function x_(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Ml(i,r)&&Kf(i,n,n.next,r)&&Ua(i,r)&&Ua(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ba(n),Ba(n.next),n=s=r),n=n.next}while(n!==s);return Fs(n)}function M_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&T_(a,o)){let l=Jf(a,o);return a=Fs(a,a.next),l=Fs(l,l.next),Na(a,e,t,n,i,r,0),void Na(l,e,t,n,i,r,0)}o=o.next}a=a.next}while(a!==s)}function w_(s,e){return s.x-e.x}function b_(s,e){let t=function(i,r){let a,o=r,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==r);if(!a)return null;let u=a,d=a.x,p=a.y,g,f=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Sr(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),Ua(o,i)&&(g<f||g===f&&(o.x>a.x||o.x===a.x&&S_(a,o)))&&(a=o,f=g)),o=o.next;while(o!==u);return a}(s,e);if(!t)return e;let n=Jf(t,s);return Fs(n,n.next),Fs(t,t.next)}function S_(s,e){return Pt(s.prev,s,e.prev)<0&&Pt(e.next,s,s.next)<0}function mu(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function E_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Sr(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function T_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Kf(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}(s,e)&&(Ua(s,e)&&Ua(e,s)&&function(t,n){let i=t,r=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r}(s,e)&&(Pt(s.prev,s,e.prev)||Pt(s,e.prev,e))||Ml(s,e)&&Pt(s.prev,s,s.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ml(s,e){return s.x===e.x&&s.y===e.y}function Kf(s,e,t,n){let i=Go(Pt(s,e,t)),r=Go(Pt(s,e,n)),a=Go(Pt(t,n,s)),o=Go(Pt(t,n,e));return i!==r&&a!==o||!(i!==0||!zo(s,t,e))||!(r!==0||!zo(s,n,e))||!(a!==0||!zo(t,s,n))||!(o!==0||!zo(t,e,n))}function zo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Go(s){return s>0?1:s<0?-1:0}function Ua(s,e){return Pt(s.prev,s,s.next)<0?Pt(s,e,s.next)>=0&&Pt(s,s.prev,e)>=0:Pt(s,e,s.prev)<0||Pt(s,s.next,e)<0}function Jf(s,e){let t=new gu(s.i,s.x,s.y),n=new gu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bf(s,e,t,n){let i=new gu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ba(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var qi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Sf(e),Ef(n,e);let a=e.length;t.forEach(Sf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Ef(n,t[l]);let o=v_(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ef(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Oa=class s extends it{constructor(e=new Or([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:A_,x,M,A,b,P,I=!1;_&&(x=_.getSpacedPoints(h),I=!0,d=!1,M=_.computeFrenetFrames(h,!1),A=new w,b=new w,P=new w),d||(m=0,p=0,g=0,f=0);let k=o.extractPoints(c),H=k.shape,V=k.holes;if(!qi.isClockWise(H)){H=H.reverse();for(let F=0,L=V.length;F<L;F++){let B=V[F];qi.isClockWise(B)&&(V[F]=B.reverse())}}let N=qi.triangulateShape(H,V),$=H;for(let F=0,L=V.length;F<L;F++){let B=V[F];H=H.concat(B)}function G(F,L,B){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(L,B)}let Z=H.length,Q=N.length;function te(F,L,B){let S,D,X,ae=F.x-L.x,O=F.y-L.y,ee=B.x-F.x,se=B.y-F.y,he=ae*ae+O*O,we=ae*se-O*ee;if(Math.abs(we)>Number.EPSILON){let Me=Math.sqrt(he),Re=Math.sqrt(ee*ee+se*se),Ne=L.x-O/Me,tt=L.y+ae/Me,je=((B.x-se/Re-Ne)*se-(B.y+ee/Re-tt)*ee)/(ae*se-O*ee);S=Ne+ae*je-F.x,D=tt+O*je-F.y;let Pe=S*S+D*D;if(Pe<=2)return new de(S,D);X=Math.sqrt(Pe/2)}else{let Me=!1;ae>Number.EPSILON?ee>Number.EPSILON&&(Me=!0):ae<-Number.EPSILON?ee<-Number.EPSILON&&(Me=!0):Math.sign(O)===Math.sign(se)&&(Me=!0),Me?(S=-O,D=ae,X=Math.sqrt(he)):(S=ae,D=O,X=Math.sqrt(he/2))}return new de(S/X,D/X)}let ne=[];for(let F=0,L=$.length,B=L-1,S=F+1;F<L;F++,B++,S++)B===L&&(B=0),S===L&&(S=0),ne[F]=te($[F],$[B],$[S]);let me=[],fe,re=ne.concat();for(let F=0,L=V.length;F<L;F++){let B=V[F];fe=[];for(let S=0,D=B.length,X=D-1,ae=S+1;S<D;S++,X++,ae++)X===D&&(X=0),ae===D&&(ae=0),fe[S]=te(B[S],B[X],B[ae]);me.push(fe),re=re.concat(fe)}for(let F=0;F<m;F++){let L=F/m,B=p*Math.cos(L*Math.PI/2),S=g*Math.sin(L*Math.PI/2)+f;for(let D=0,X=$.length;D<X;D++){let ae=G($[D],ne[D],S);be(ae.x,ae.y,-B)}for(let D=0,X=V.length;D<X;D++){let ae=V[D];fe=me[D];for(let O=0,ee=ae.length;O<ee;O++){let se=G(ae[O],fe[O],S);be(se.x,se.y,-B)}}}let ce=g+f;for(let F=0;F<Z;F++){let L=d?G(H[F],re[F],ce):H[F];I?(b.copy(M.normals[0]).multiplyScalar(L.x),A.copy(M.binormals[0]).multiplyScalar(L.y),P.copy(x[0]).add(b).add(A),be(P.x,P.y,P.z)):be(L.x,L.y,0)}for(let F=1;F<=h;F++)for(let L=0;L<Z;L++){let B=d?G(H[L],re[L],ce):H[L];I?(b.copy(M.normals[F]).multiplyScalar(B.x),A.copy(M.binormals[F]).multiplyScalar(B.y),P.copy(x[F]).add(b).add(A),be(P.x,P.y,P.z)):be(B.x,B.y,u/h*F)}for(let F=m-1;F>=0;F--){let L=F/m,B=p*Math.cos(L*Math.PI/2),S=g*Math.sin(L*Math.PI/2)+f;for(let D=0,X=$.length;D<X;D++){let ae=G($[D],ne[D],S);be(ae.x,ae.y,u+B)}for(let D=0,X=V.length;D<X;D++){let ae=V[D];fe=me[D];for(let O=0,ee=ae.length;O<ee;O++){let se=G(ae[O],fe[O],S);I?be(se.x,se.y+x[h-1].y,x[h-1].x+B):be(se.x,se.y,u+B)}}}function xe(F,L){let B=F.length;for(;--B>=0;){let S=B,D=B-1;D<0&&(D=F.length-1);for(let X=0,ae=h+2*m;X<ae;X++){let O=Z*X,ee=Z*(X+1);C(L+S+O,L+D+O,L+D+ee,L+S+ee)}}}function be(F,L,B){l.push(F),l.push(L),l.push(B)}function ye(F,L,B){R(F),R(L),R(B);let S=i.length/3,D=y.generateTopUV(n,i,S-3,S-2,S-1);z(D[0]),z(D[1]),z(D[2])}function C(F,L,B,S){R(F),R(L),R(S),R(L),R(B),R(S);let D=i.length/3,X=y.generateSideWallUV(n,i,D-6,D-3,D-2,D-1);z(X[0]),z(X[1]),z(X[3]),z(X[1]),z(X[2]),z(X[3])}function R(F){i.push(l[3*F+0]),i.push(l[3*F+1]),i.push(l[3*F+2])}function z(F){r.push(F.x),r.push(F.y)}(function(){let F=i.length/3;if(d){let L=0,B=Z*L;for(let S=0;S<Q;S++){let D=N[S];ye(D[2]+B,D[1]+B,D[0]+B)}L=h+2*m,B=Z*L;for(let S=0;S<Q;S++){let D=N[S];ye(D[0]+B,D[1]+B,D[2]+B)}}else{for(let L=0;L<Q;L++){let B=N[L];ye(B[2],B[1],B[0])}for(let L=0;L<Q;L++){let B=N[L];ye(B[0]+Z*h,B[1]+Z*h,B[2]+Z*h)}}n.addGroup(F,i.length/3-F,0)})(),function(){let F=i.length/3,L=0;xe($,L),L+=$.length;for(let B=0,S=V.length;B<S;B++){let D=V[B];xe(D,L),L+=D.length}n.addGroup(F,i.length/3-F,1)}()}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new dl[i.type]().fromJSON(i)),new s(n,e.options)}},A_={generateTopUV:function(s,e,t,n,i){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],g=e[3*i+2],f=e[3*r],m=e[3*r+1],_=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-u),new de(d,1-g),new de(f,1-_)]:[new de(o,1-l),new de(h,1-u),new de(p,1-g),new de(m,1-_)]}},vu=class s extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},_u=class s extends Os{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},yu=class s extends it{constructor(e=.5,t=1,n=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new w,g=new de;for(let f=0;f<=i;f++){for(let m=0;m<=n;m++){let _=r+m/n*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let f=0;f<i;f++){let m=f*(n+1);for(let _=0;_<n;_++){let y=_+m,x=y,M=y+n+1,A=y+n+2,b=y+1;o.push(x,M,b),o.push(M,A,b)}}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xu=class s extends it{constructor(e=new Or([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;qi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=g.length;m<_;m++){let y=g[m];qi.isClockWise(y)===!0&&(g[m]=y.reverse())}let f=qi.triangulateShape(p,g);for(let m=0,_=g.length;m<_;m++){let y=g[m];p=p.concat(y)}for(let m=0,_=p.length;m<_;m++){let y=p[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,_=f.length;m<_;m++){let y=f[m],x=y[0]+u,M=y[1]+u,A=y[2]+u;n.push(x,M,A),l+=3}}this.setIndex(n),this.setAttribute("position",new Be(i,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}},Tn=class s extends it{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new w,d=new w,p=[],g=[],f=[],m=[];for(let _=0;_<=n;_++){let y=[],x=_/n,M=0;_===0&&a===0?M=.5/t:_===n&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let b=A/t;u.x=-e*Math.cos(i+b*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+b*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),f.push(d.x,d.y,d.z),m.push(b+M,1-x),y.push(c++)}h.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let x=h[_][y+1],M=h[_][y],A=h[_+1][y],b=h[_+1][y+1];(_!==0||a>0)&&p.push(x,M,b),(_!==n-1||l<Math.PI)&&p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mu=class s extends Os{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Hs=class s extends it{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new w,u=new w,d=new w;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let f=g/i*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(f),u.y=(e+t*Math.cos(m))*Math.sin(f),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(f),h.y=e*Math.sin(f),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let f=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,_=(i+1)*(p-1)+g,y=(i+1)*p+g;a.push(f,m,y),a.push(m,_,y)}this.setIndex(a),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},wu=class s extends it{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new w,d=new w,p=new w,g=new w,f=new w,m=new w,_=new w;for(let x=0;x<=n;++x){let M=x/n*r*Math.PI*2;y(M,r,a,e,p),y(M+.01,r,a,e,g),m.subVectors(g,p),_.addVectors(g,p),f.crossVectors(m,_),_.crossVectors(f,m),f.normalize(),_.normalize();for(let A=0;A<=i;++A){let b=A/i*Math.PI*2,P=-t*Math.cos(b),I=t*Math.sin(b);u.x=p.x+(P*_.x+I*f.x),u.y=p.y+(P*_.y+I*f.y),u.z=p.z+(P*_.z+I*f.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(A/i)}}for(let x=1;x<=n;x++)for(let M=1;M<=i;M++){let A=(i+1)*(x-1)+(M-1),b=(i+1)*x+(M-1),P=(i+1)*x+M,I=(i+1)*(x-1)+M;o.push(A,b,I),o.push(b,P,I)}function y(x,M,A,b,P){let I=Math.cos(x),k=Math.sin(x),H=A/M*x,V=Math.cos(H);P.x=b*(2+V)*.5*I,P.y=b*(2+V)*k*.5,P.z=b*Math.sin(H)*.5}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},bu=class s extends it{constructor(e=new hl(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,l=new w,c=new de,h=new w,u=[],d=[],p=[],g=[];function f(m){h=e.getPointAt(m/t,h);let _=a.normals[m],y=a.binormals[m];for(let x=0;x<=i;x++){let M=x/i*Math.PI*2,A=Math.sin(M),b=-Math.cos(M);l.x=b*_.x+A*y.x,l.y=b*_.y+A*y.y,l.z=b*_.z+A*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)f(m);f(r===!1?t:0),function(){for(let m=0;m<=t;m++)for(let _=0;_<=i;_++)c.x=m/t,c.y=_/i,p.push(c.x,c.y)}(),function(){for(let m=1;m<=t;m++)for(let _=1;_<=i;_++){let y=(i+1)*(m-1)+(_-1),x=(i+1)*m+(_-1),M=(i+1)*m+_,A=(i+1)*(m-1)+_;g.push(y,x,A),g.push(x,M,A)}}()})(),this.setIndex(g),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Su=class extends it{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new w,r=new w;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,g=d+u.count;p<g;p+=3)for(let f=0;f<3;f++){let m=o.getX(p+f),_=o.getX(p+(f+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),Tf(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Tf(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Tf(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var E1=Object.freeze({__proto__:null,BoxGeometry:We,CapsuleGeometry:uu,CircleGeometry:du,ConeGeometry:_n,CylinderGeometry:ke,DodecahedronGeometry:pu,EdgesGeometry:fu,ExtrudeGeometry:Oa,IcosahedronGeometry:vu,LatheGeometry:Br,OctahedronGeometry:_u,PlaneGeometry:En,PolyhedronGeometry:Os,RingGeometry:yu,ShapeGeometry:xu,SphereGeometry:Tn,TetrahedronGeometry:Mu,TorusGeometry:Hs,TorusKnotGeometry:wu,TubeGeometry:bu,WireframeGeometry:Su});var pt=class extends Ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Vo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function R_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Fr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=r)break t;{let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eu=class extends Fr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xp,endingEnd:xp}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mp:r=e,o=2*t-n;break;case wp:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mp:a=e,l=2*n-t;break;case wp:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),f=g*g,m=f*g,_=-d*m+2*d*f-d*g,y=(1+d)*m+(-1.5-2*d)*f+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*f+.5*g,M=p*m-p*f;for(let A=0;A!==o;++A)r[A]=_*a[h+A]+y*a[c+A]+x*a[l+A]+M*a[u+A];return r}},Tu=class extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Au=class extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case Fh:t=this.InterpolantFactoryMethodLinear;break;case Ac:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Fh;case this.InterpolantFactoryMethodSmooth:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&R_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ac,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[u+p]||g!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Qn.prototype.TimeBufferType=Float32Array,Qn.prototype.ValueBufferType=Float32Array,Qn.prototype.DefaultInterpolation=Fh;var Is=class extends Qn{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="bool",Is.prototype.ValueBufferType=Array,Is.prototype.DefaultInterpolation=Yo,Is.prototype.InterpolantFactoryMethodLinear=void 0,Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ru=class extends Qn{};Ru.prototype.ValueTypeName="color";var Cu=class extends Qn{};Cu.prototype.ValueTypeName="number";var Pu=class extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},pl=class extends Qn{InterpolantFactoryMethodLinear(e){return new Pu(this.times,this.values,this.getValueSize(),e)}};pl.prototype.ValueTypeName="quaternion",pl.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Qn{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="string",ks.prototype.ValueBufferType=Array,ks.prototype.DefaultInterpolation=Yo,ks.prototype.InterpolantFactoryMethodLinear=void 0,ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends Qn{};Lu.prototype.ValueTypeName="vector";var Iu=class{constructor(e,t,n){let i=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},C_=new Iu,ku=class{constructor(e){this.manager=e!==void 0?e:C_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ha=class extends Fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sh=new Fe,Af=new w,Rf=new w,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Af.setFromMatrixPosition(e.matrixWorld),t.position.copy(Af),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Cf=new Fe,ya=new w,rh=new w,Du=class extends fl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ya.setFromMatrixPosition(e.matrixWorld),n.position.copy(ya),rh.copy(n.position),rh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rh),n.updateMatrixWorld(),i.makeTranslation(-ya.x,-ya.y,-ya.z),Cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf)}},ml=class extends Fa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Du}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Nu=class extends fl{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var T1=new Fe,A1=new Fe,R1=new Fe;var C1=new w,P1=new Sn,L1=new w,I1=new w;var k1=new w,D1=new Sn,N1=new w,U1=new w;var Zu="\\[\\]\\.:\\/",P_=new RegExp("["+Zu+"]","g"),ah="[^"+Zu+"]",L_="[^"+Zu.replace("\\.","")+"]",I_=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ah)+/(WCOD+)?/.source.replace("WCOD",L_)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah)+"$"),k_=["material","materials","bones","map"],At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(e){let t=I_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);k_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=class{constructor(s,e,t){let n=t||At.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray],At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B1=new Float32Array(1);var Pf=new Fe,Ji=class{constructor(e,t,n=0,i=1/0){this.ray=new Ns(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(e,t=!0,n=[]){return Uu(e,this,n,t),n.sort(Lf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Uu(e[i],this,n,t);return n.sort(Lf),n}};function Lf(s,e){return s.distance-e.distance}function Uu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Uu(r[a],e,t,!0)}}var O1=new de;var F1=new w,H1=new w;var z1=new w;var G1=new w,V1=new Fe,W1=new Fe;var $1=new w,X1=new Ee,j1=new Ee;var q1=new w,Y1=new w,Z1=new w;var K1=new w,J1=new Pa;var Q1=new cn;var eM=new w;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oh}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oh);var Le=(s,e,t)=>s<e?e:s>t?t:s,D_=(s,e,t)=>s+(e-s)*t,le=(s,e)=>s+Math.random()*(e-s);var Lt=(s,e,t,n)=>D_(s,e,1-Math.exp(-t*n)),Ku=s=>1-Math.pow(1-s,3);var em=(s,e=1.70158)=>1+(e+1)*Math.pow(s-1,3)+e*Math.pow(s-1,2);var Qf=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc"];function Te(s){if(!isFinite(s))return"\u221E";if(s<1e3)return String(Math.floor(s));let e=0;for(;s>=1e3&&e<Qf.length-1;)s/=1e3,e++;let t=s>=100?0:s>=10?1:2;return s.toFixed(t).replace(/\.0+$/,"").replace(/(\.\d*?)0+$/,"$1")+Qf[e]}function Ju(s){s=Math.max(0,Math.ceil(s));let e=Math.floor(s/60),t=s%60;return`${e}:${String(t).padStart(2,"0")}`}function tm(s){let e=s.slice().sort((o,l)=>o[0]-l[0]),t=e.length,n=e.map(o=>o[0]),i=e.map(o=>o[1]),r=new Array(t-1),a=new Array(t);for(let o=0;o<t-1;o++)r[o]=(i[o+1]-i[o])/Math.max(1e-6,n[o+1]-n[o]);a[0]=r[0],a[t-1]=r[t-2];for(let o=1;o<t-1;o++)a[o]=r[o-1]*r[o]<=0?0:(r[o-1]+r[o])/2;for(let o=0;o<t-1;o++){if(r[o]===0){a[o]=0,a[o+1]=0;continue}let l=a[o]/r[o],c=a[o+1]/r[o],h=l*l+c*c;if(h>9){let u=3/Math.sqrt(h);a[o]=u*l*r[o],a[o+1]=u*c*r[o]}}return o=>{if(o<=n[0])return i[0];if(o>=n[t-1])return i[t-1];let l=0,c=t-1;for(;c-l>1;){let g=l+c>>1;n[g]>o?c=g:l=g}let h=n[c]-n[l],u=(o-n[l])/h,d=u*u,p=d*u;return(2*p-3*d+1)*i[l]+(p-2*d+u)*h*a[l]+(-2*p+3*d)*i[c]+(p-d)*h*a[c]}}var rm=56,am=72,Qi=1,N_=Math.SQRT2*Qi,un=9,dn=N_,wl=.09,om=.98,st=[{id:"pine",name:{de:"Kiefer",en:"Pine"},value:1,hard:1,cost:0,colA:"#e8a945",colB:"#8c3a10",freq:2,lateW:.4,sharp:.1,warp:.3,grain:.3,pores:0,rough:.62,bark:["#8a5232","#3a2014"],barkRelief:1.1},{id:"birch",name:{de:"Birke",en:"Birch"},value:2.5,hard:2,cost:80,colA:"#fdf8ee",colB:"#ece0c6",freq:4.5,lateW:.14,sharp:.3,warp:.15,grain:.12,pores:.05,rough:.55,bark:["#efebe2","#2a2622"],barkDash:1,barkRelief:.3},{id:"maple",name:{de:"Ahorn",en:"Maple"},value:17.5,hard:4,cost:300,colA:"#e0ab85",colB:"#ad6e4f",freq:3.6,lateW:.14,sharp:.3,warp:.4,grain:.12,pores:.03,rough:.5,bark:["#857a6e","#3c352e"],flame:1.6},{id:"cherry",name:{de:"Kirsche",en:"Cherry"},value:123,hard:8,cost:2800,colA:"#b86e56",colB:"#6e3226",freq:3.2,lateW:.3,sharp:.2,warp:.32,grain:.25,pores:.1,rough:.48,bark:["#6a4038","#2a1814"],barkDash:.6,barkRelief:.5},{id:"oak",name:{de:"Eiche",en:"Oak"},value:858,hard:16,cost:34e3,colA:"#a8854f",colB:"#4e3519",freq:2.4,lateW:.42,sharp:.14,warp:.3,grain:.7,pores:1,rough:.6,bark:["#77706a","#2c2824"],barkRelief:1.4},{id:"walnut",name:{de:"Nussbaum",en:"Walnut"},value:6e3,hard:32,cost:11e5,colA:"#7e5640",colB:"#38231a",freq:2.8,lateW:.45,sharp:.24,warp:.5,grain:.4,pores:.35,rough:.48,bark:["#5a4e44","#1e1914"],barkRelief:1.3},{id:"mahogany",name:{de:"Mahagoni",en:"Mahogany"},value:42e3,hard:64,cost:39e6,colA:"#7a2016",colB:"#3c0c06",freq:2.4,lateW:.36,sharp:.26,warp:.3,grain:.55,pores:.3,rough:.42,bark:["#735a48","#2e2219"]},{id:"amaranth",name:{de:"Amarant",en:"Purpleheart"},value:111e3,hard:90,cost:31e7,colA:"#9a4a8c",colB:"#4a1a44",freq:3,lateW:.32,sharp:.2,warp:.3,grain:.45,pores:.15,rough:.44,bark:["#7e7670","#34302c"]},{id:"zebrano",name:{de:"Zebrano",en:"Zebrawood"},value:294e3,hard:128,cost:25e8,colA:"#e8c880",colB:"#24160a",freq:4.4,lateW:.5,sharp:.05,warp:.22,grain:.3,pores:.2,rough:.48,bark:["#76664f","#2c251c"]},{id:"wenge",name:{de:"Wenge",en:"Wenge"},value:778e3,hard:181,cost:14e9,colA:"#7a5a3e",colB:"#0e0805",freq:7,lateW:.5,sharp:.06,warp:.12,grain:.6,pores:.5,rough:.5,bark:["#4a3e34","#15100c"]},{id:"padauk",name:{de:"Padouk",en:"Padauk"},value:206e4,hard:256,cost:6e10,colA:"#e5501a",colB:"#a82810",freq:3,lateW:.3,sharp:.22,warp:.36,grain:.35,pores:.25,rough:.44,bark:["#6a5040","#2a1c14"]},{id:"lignum",name:{de:"Pockholz",en:"Lignum Vitae"},value:545e4,hard:362,cost:2e11,colA:"#7f8c3e",colB:"#2a361a",freq:2.2,lateW:.36,sharp:.16,warp:.6,grain:.3,pores:.08,rough:.34,bark:["#8e8a78","#3c3a32"],barkDash:.3,barkRelief:.8},{id:"olive",name:{de:"Olivenholz",en:"Olive Wood"},value:144e5,hard:512,cost:75e10,colA:"#dcc58a",colB:"#3e2414",freq:1.9,lateW:.3,sharp:.08,warp:1,grain:.25,pores:.1,rough:.42,bark:["#8e897c","#434036"],barkRelief:1.2},{id:"rosewood",name:{de:"Palisander",en:"Rosewood"},value:381e5,hard:724,cost:31e11,colA:"#6e3a44",colB:"#120608",freq:3.8,lateW:.4,sharp:.08,warp:.9,grain:.5,pores:.3,rough:.4,bark:["#62503f","#231a14"]},{id:"ebony",name:{de:"Ebenholz",en:"Ebony"},value:101e6,hard:1024,cost:15e12,colA:"#2c2420",colB:"#070505",freq:5,lateW:.32,sharp:.3,warp:.4,grain:.55,pores:.05,rough:.32,bark:["#34302c","#0c0a08"],barkRelief:.6},{id:"bocote",name:{de:"Bocote",en:"Bocote"},value:268e6,hard:1448,cost:73e12,colA:"#cf8a22",colB:"#24140a",freq:3.6,lateW:.4,sharp:.08,warp:1.2,grain:.3,pores:.12,rough:.38,bark:["#72604a","#2c2418"]},{id:"snakewood",name:{de:"Schlangenholz",en:"Snakewood"},value:71e7,hard:2048,cost:36e13,colA:"#9c3f1e",colB:"#1c0804",freq:3.5,lateW:.35,sharp:.06,warp:1.2,grain:.25,pores:2,rough:.3,bark:["#76503a","#2a1a0e"]}],Gs={gold:{id:"gold",name:{de:"Goldstamm",en:"Golden Log"},mult:3,hardMul:.6,colA:"#ffe27e",colB:"#c98a1f",freq:2.6,lateW:.35,sharp:.3,warp:.4,grain:.15,pores:0,rough:.22,metal:1,emMode:3,em:"#ffd27a",glint:"#fff4c2",chip:["#ffe58a","#ffb92e"]},crystal:{id:"crystal",name:{de:"Kristallstamm",en:"Crystal Log"},mult:5,hardMul:.8,colA:"#bff3ff",colB:"#2f8fff",freq:3.2,lateW:.38,sharp:.1,warp:.7,grain:.05,pores:0,rough:.06,metal:.35,emMode:2,em:"#3cc8ff",glint:"#effcff",chip:["#d6fbff","#7fd4ff"]},magma:{id:"magma",name:{de:"Magmastamm",en:"Magma Log"},mult:8,hardMul:1,colA:"#3a2219",colB:"#120907",freq:2.8,lateW:.3,sharp:.12,warp:.7,grain:.3,pores:0,rough:.75,metal:0,emMode:1,em:"#ff5a10",glint:"#ffd08a",chip:["#ff7a2a","#3a2219"]}};function U_(s,e,t,n=0){let i=[];for(let r=0;r<=10;r++){let a=Math.PI*r/10;i.push([s-Math.cos(a)*e/t,Math.max(n,Math.sin(a)*e)])}return i}var B_=[{id:"handle",name:{de:"Werkzeuggriff",en:"Tool Handle"},len:5,level:1,mult:1,pts:[[0,.4],[.05,.42],[.08,.56],[.13,.62],[.17,.52],[.22,.55],[.5,.72],[.75,.8],[.88,.76],[.95,.62],[.985,.45],[1,.38]]},{id:"leg",name:{de:"Tischbein",en:"Table Leg"},len:6.6,level:2,mult:1.25,pts:[[0,un],[.26,un],[.272,.9],[.3,.92],[.32,.74],[.34,.82],[.36,.7],[.45,.66],[.7,.52],[.88,.42],[.91,.52],[.94,.42],[.97,.36],[1,.34]]},{id:"pin",name:{de:"Bowling-Kegel",en:"Bowling Pin"},len:5.4,level:3,mult:1.5,pts:[[0,.55],[.04,.66],[.15,.86],[.3,.95],[.42,.9],[.55,.62],[.64,.42],[.7,.38],[.76,.44],[.84,.55],[.9,.56],[.96,.44],[.99,.25],[1,.18]]},{id:"candle",name:{de:"Kerzenst\xE4nder",en:"Candlestick"},len:5,level:5,mult:1.8,pts:[[0,.95],[.08,.95],[.1,.85],[.12,.62],[.15,.5],[.19,.6],[.23,.48],[.45,.32],[.62,.4],[.66,.52],[.7,.4],[.74,.42],[.78,.72],[.9,.75],[.94,.65],[.97,.6],[1,.6]]},{id:"bat",name:{de:"Baseballschl\xE4ger",en:"Baseball Bat"},len:7,level:7,mult:2.1,pts:[[0,.42],[.025,.52],[.05,.44],[.08,.3],[.12,.26],[.4,.3],[.62,.5],[.8,.7],[.93,.74],[.98,.66],[1,.5]]},{id:"pawn",name:{de:"Schach-Bauer",en:"Chess Pawn"},len:4.2,level:9,mult:2.5,pts:[[0,.92],[.07,.94],[.1,.8],[.13,.84],[.17,.66],[.25,.55],[.42,.42],[.5,.36],[.53,.6],[.56,.62],[.59,.38],[.64,.32],...U_(.845,.6,4.2,.32).slice(1,10),[1,.16]]},{id:"vase",name:{de:"Vase",en:"Vase"},len:5.2,level:12,mult:3,pts:[[0,.6],[.03,.64],[.06,.6],[.12,.7],[.3,.92],[.42,.95],[.55,.82],[.7,.48],[.8,.34],[.88,.36],[.93,.48],[.97,.6],[1,.62]]},{id:"rollpin",name:{de:"Nudelholz",en:"Rolling Pin"},len:7,level:15,mult:3.4,pts:[[0,.3],[.04,.36],[.1,.36],[.14,.3],[.165,.22],[.19,.32],[.205,.84],[.22,.88],[.78,.88],[.795,.84],[.81,.32],[.835,.22],[.86,.3],[.9,.36],[.96,.36],[1,.3]]},{id:"cup",name:{de:"Pokal",en:"Trophy"},len:5.4,level:18,mult:4,pts:[[0,.92],[.06,.92],[.08,.78],[.12,.62],[.18,.34],[.3,.24],[.36,.26],[.39,.44],[.42,.26],[.5,.28],[.58,.42],[.7,.7],[.86,.9],[.96,.96],[1,.96]]},{id:"top",name:{de:"Kreisel",en:"Spinning Top"},len:4.6,level:22,mult:4.8,pts:[[0,.18],[.2,.2],[.26,.26],[.3,.42],[.33,.95],[.4,.96],[.46,.9],[.62,.62],[.82,.3],[.95,.1],[1,.06]]},{id:"baluster",name:{de:"Treppens\xE4ule",en:"Baluster"},len:7.2,level:26,mult:5.5,pts:[[0,un],[.16,un],[.172,.88],[.2,.9],[.23,.62],[.27,.74],[.3,.5],[.36,.62],[.48,.88],[.56,.8],[.64,.5],[.7,.34],[.73,.56],[.76,.4],[.8,.46],[.826,.9],[.838,un],[1,un]]},{id:"king",name:{de:"Schach-K\xF6nig",en:"Chess King"},len:5.8,level:30,mult:6.5,pts:[[0,.95],[.05,.96],[.08,.8],[.1,.84],[.13,.66],[.2,.58],[.4,.42],[.55,.36],[.6,.6],[.63,.62],[.66,.4],[.72,.5],[.82,.66],[.85,.7],[.87,.44],[.9,.3],[.93,.36],[.96,.3],[.98,.2],[1,.16]]},{id:"mill",name:{de:"Pfefferm\xFChle",en:"Pepper Mill"},len:6.2,level:35,mult:7.5,pts:[[0,.86],[.05,.88],[.09,.78],[.2,.74],[.5,.56],[.62,.6],[.66,.62],[.68,.46],[.71,.68],[.8,.74],[.9,.66],[.95,.48],[.98,.36],[1,.3]]},{id:"rocket",name:{de:"Rakete",en:"Rocket"},len:6.8,level:40,mult:9,pts:[[0,.5],[.03,.62],[.06,.56],[.1,.94],[.18,.94],[.22,.6],[.25,.68],[.27,.6],[.6,.62],[.63,.7],[.66,.62],[.8,.5],[.92,.28],[1,.05]]}],yt=B_.map(s=>{let e=tm(s.pts);return{...s,profile:t=>e(t)>=1.3?un:Math.min(.97,Math.max(.08,e(t)))}}),td=.6,O_=!1,Vs=s=>O_?s:1,Va=10,lm={width:19/9,power:3.5},cm=(s,e)=>1+lm[s]*(e-1),hm=(s,e)=>Math.max(1,Math.min(Va,1+Math.floor((e-1)/lm[s]+1e-9))),nm=1.4,F_=2.3*Math.pow(1.1,cm("power",Va)-1),ei=5,H_=[5,60,400,5e3],um=s=>Math.min(ei,Math.max(1,s)),nd=s=>.5+.065*(cm("width",um(s))-1),dm=s=>nm*Math.pow(F_/nm,(um(s)-1)/(Va-1)),es=20,id=.2,z_=.7,G_=1.15,sd=.39,pm=s=>s<=0?0:z_*Math.pow(G_,Math.min(es,s)-1),fm=s=>id*pm(s),Qu=s=>{let e=Math.pow(10,Math.max(0,Math.floor(Math.log10(s))-1));return Math.round(s/e)*e},Vr=[.5,.625,.875,1.125,1.625,2.125,2.75],Wa=s=>{if(s<=0)return ed;if(s<=Vr.length)return Qu(ed*Vr[s-1]);let e=ed*Vr[Vr.length-1];return s<10?Qu(e*Math.pow(1.3,s-Vr.length)):Qu(e*Math.pow(1.3,9-Vr.length)*Math.pow(10,s-9))},ed=35,hi=[{id:"tool",icon:"chisel",start:1,max:ei,shop:!0,cost:s=>H_[s-1],eff:nd},{id:"helper",icon:"robot",start:0,max:es,shop:!0,cost:s=>Wa(s),eff:s=>pm(s)}],Wr={lvl:5,wood:"birch",ids:["tool"]},bl=hi.filter(s=>!s.shop),mm=5,ui=[{n:10,bonus:.1},{n:50,bonus:.25},{n:200,bonus:.5},{n:1e3,bonus:1}],gm=s=>Math.round(5+3*(s-1)+.6*Math.pow(s-1,1.7)),rd=8,V_=[1,2,3,4,5,5],vm=s=>V_.filter(e=>s>=e).length-1,W_=[1,2,3,4,5,5],$a=s=>W_.filter(e=>s>=e).length-1,$r=["#7dff9a","#d8ff4a","#ffd23f","#ff9a2e","#ff4a5a","#c06bff"],ts=8,ns=[{st:4,auto:4,sd:3,grit:3,vn:0,fin:0,pr:0},{st:4,auto:4,sd:3,grit:4,vn:3,fin:3,pr:0},{st:4,auto:4,sd:4,grit:4,vn:4,fin:4,pr:1}],ad=10,_m=Math.pow(1.12,24/9),ym=Math.pow(2.2,24/9),xm=s=>Math.max(1,Math.min(ad,1+Math.round(((s||1)-1)*9/24))),ti=20,Sl=.2,di=s=>s===0?250:60*Math.pow(10,s),Xr=s=>s<=1?20:20*Math.pow(ym,s-1)*Sl,Ws=s=>1500*Math.pow(5,s),Pi=8,$_=2.5,Ut=s=>Math.round(10*Math.pow($_,s-1)),Xa=s=>500*Math.pow(20,s-1),Mm=s=>{let e=Math.round(10*Math.pow(1.5,Math.max(1,s)-1)),t=1;for(;t<Pi&&Ut(t+1)<=e;)t++;return t},wm=3*3600,bm=(s,e)=>Math.max(1.5,19*Math.pow(Vs(e),.45)/Math.pow(_m,s-1)),$s=4,Li=2,is=s=>s===0?1e3:1500*Math.pow(12,s),Sm=25,im=[1,5,9,13,17],El=s=>im[Math.max(0,Math.min(im.length-1,s||0))],X_=12,j_=Math.pow(1.5,1/16),Tl=(s,e=1)=>Math.max(1,X_*Math.pow(Vs(e),.5)/Math.pow(j_,s-1)),pn=[{id:"p80",mult:1.2,name:{de:"K\xF6rnung 80",en:"Grit 80"},col:"#b9773c"},{id:"p120",mult:1.4,name:{de:"K\xF6rnung 120",en:"Grit 120"},col:"#cf9354"},{id:"p180",mult:1.6,name:{de:"K\xF6rnung 180",en:"Grit 180"},col:"#e0ad72"},{id:"p240",mult:1.8,name:{de:"K\xF6rnung 240",en:"Grit 240"},col:"#ecc896"},{id:"p400",mult:2,name:{de:"K\xF6rnung 400",en:"Grit 400"},col:"#f7e3c2"}],Al=s=>8e3*Math.pow(25,s),ss=4,Ii=1,ki=40,pi=s=>1500*Math.pow(12,s),Em=ad,sm=[1,5,9,13,17],Rl=s=>sm[Math.max(0,Math.min(sm.length-1,s||0))],Cl=(s,e=1)=>Math.max(.6,8*Math.pow(Vs(e),.5)/Math.pow(1.12,s-1)),Ft=[{id:"oil",mult:1.2,name:{de:"\xD6l",en:"Oil"},col:"#d9963f",gloss:.3,tint:.4},{id:"wax",mult:1.4,name:{de:"Wachs",en:"Wax"},col:"#f0cf78",gloss:.45,tint:.3},{id:"clear",mult:1.6,name:{de:"Klarlack",en:"Clear coat"},col:"#9fe3ff",gloss:.65,tint:.14},{id:"gloss",mult:1.8,name:{de:"Hochglanz",en:"High gloss"},col:"#e8f7ff",gloss:.85,tint:.08},{id:"gold",mult:2,name:{de:"Gold-Lack",en:"Gold lacquer"},col:"#ffd23f",gloss:1,tint:.5}],ja=s=>8e3*Math.pow(25,s),Di=3,ni=5e4,od=.12,jr=3,An=40,Xs=ad,qa=s=>800*Math.pow(ym,s-1),Pl=(s,e=1)=>Math.max(1,15*Math.pow(Vs(e),.4)/Math.pow(_m,s-1)),Bt=[{id:"briquette",mult:1,name:{de:"Briketts",en:"Briquettes"},col:"#8a5a32",col2:"#5a3a1e"},{id:"pellet",mult:1.6,name:{de:"Pellets",en:"Pellets"},col:"#d9a45a",col2:"#a8763a"},{id:"board",mult:2.5,name:{de:"Spanplatte",en:"Chipboard"},col:"#e8c48a",col2:"#b88c52"},{id:"insul",mult:4,name:{de:"D\xE4mmplatte",en:"Insulation board"},col:"#9fd36a",col2:"#5f9a3a"}],Ya=s=>1e5*Math.pow(40,s),yn=s=>Math.min(158e3,1e5+15e3*(s-1)),Tm=(s,e)=>4+e+2*(s-1),Ll=2,Za=[{id:"tools",icon:"chisel",max:10,cost:s=>2*(s+1),eff:s=>1+.15*s},{id:"worth",icon:"coins",max:20,cost:s=>s+1,eff:s=>1+.3*s},{id:"trader",icon:"log",max:5,cost:s=>3*(s+1),eff:s=>s},{id:"capital",icon:"bag",max:5,cost:s=>2*(s+1),eff:s=>s?5*Math.pow(10,s+1):0},{id:"night",icon:"moon",max:3,cost:s=>3*(s+1),eff:s=>s*3600}];var Ka=class extends Bs{constructor(){super();let e=new We;e.deleteAttribute("uv");let t=new pt({side:Bu}),n=new pt,i=new ml(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new W(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new W(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new W(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new W(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new W(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new W(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new W(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new W(e,qr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new W(e,qr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new W(e,qr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let f=new W(e,qr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let m=new W(e,qr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let _=new W(e,qr(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qr(s){let e=new Nt;return e.color.setScalar(s),e}function Rn(s,e=[]){let t=new Set(e),n=new Map;for(let i of s.children){if(!i.isMesh||t.has(i)||i.children.length||Array.isArray(i.material))continue;let r=i.material.uuid+(i.castShadow?"c":"")+(i.receiveShadow?"r":"")+i.renderOrder;n.has(r)||n.set(r,[]),n.get(r).push(i)}for(let i of n.values()){if(i.length<2)continue;let r=q_(i.map(o=>(o.updateMatrix(),o.geometry.clone().applyMatrix4(o.matrix))));if(!r)continue;let a=new W(r,i[0].material);a.castShadow=i[0].castShadow,a.receiveShadow=i[0].receiveShadow,a.renderOrder=i[0].renderOrder,a.matrixAutoUpdate=!1;for(let o of i)s.remove(o);s.add(a)}return s}function q_(s){let e=["position","normal","uv"].filter(l=>s.every(c=>c.attributes[l]));if(!e.includes("position"))return null;let t=0,n=0;for(let l of s)t+=l.attributes.position.count,n+=l.index?l.index.count:l.attributes.position.count;let i=new it;for(let l of e){let c=s[0].attributes[l].itemSize,h=new Float32Array(t*c),u=0;for(let d of s){let p=d.attributes[l].array;h.set(p,u),u+=p.length}i.setAttribute(l,new Rt(h,c))}let r=t>65535?new Uint32Array(n):new Uint16Array(n),a=0,o=0;for(let l of s){let c=l.attributes.position.count;if(l.index)for(let h=0;h<l.index.count;h++)r[a++]=l.index.getX(h)+o;else for(let h=0;h<c;h++)r[a++]=h+o;o+=c}return i.setIndex(new Rt(r,1)),i.computeBoundingSphere(),i.computeBoundingBox(),i}var Am=new Map;function ct(s,e,t,n=.05,i=2){let r=[s,e,t,n,i].join("|"),a=Am.get(r);if(a)return a;let o=i*2+1;n=Math.min(n,s/2,e/2,t/2);let l=new We(1,1,1,o,o,o).toNonIndexed(),c=l.attributes.position.array,h=l.attributes.normal.array,u=.5/o,d=s/2-n,p=e/2-n,g=t/2-n,f=new w;for(let m=0;m<c.length;m+=3){let _=c[m],y=c[m+1],x=c[m+2];f.set(_-Math.sign(_)*u,y-Math.sign(y)*u,x-Math.sign(x)*u).normalize(),c[m]=d*Math.sign(_)+f.x*n,c[m+1]=p*Math.sign(y)+f.y*n,c[m+2]=g*Math.sign(x)+f.z*n,h[m]=f.x,h[m+1]=f.y,h[m+2]=f.z}return l.computeBoundingSphere(),Am.set(r,l),l}var rs=null;function Y_(){if(rs)return rs;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d");t.fillStyle="#f2f2f2",t.fillRect(0,0,s,s);for(let n=0;n<70;n++){let i=Math.random()*s,r=Math.random()*s,a=8+Math.random()*34,o=t.createRadialGradient(i,r,0,i,r,a),l=Math.random()<.6;o.addColorStop(0,l?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.06)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.fillRect(i-a,r-a,a*2,a*2)}for(let n=0;n<60;n++){let i=Math.random()*s,r=Math.random()*s,a=Math.random()*Math.PI,o=4+Math.random()*18;t.strokeStyle=Math.random()<.5?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.12)",t.lineWidth=.8,t.beginPath(),t.moveTo(i,r),t.lineTo(i+Math.cos(a)*o,r+Math.sin(a)*o),t.stroke()}return rs=new $t(e),rs.colorSpace=mt,rs.wrapS=rs.wrapT=bn,rs.anisotropy=2,rs}function Ni(s){return s.map||(s.map=Y_(),s.needsUpdate=!0),s}var Il=null;function kl(){if(Il)return Il;let s=document.createElement("canvas");s.width=128,s.height=32;let e=s.getContext("2d");e.fillStyle="#f2c230",e.fillRect(0,0,128,32),e.fillStyle="#26221c";for(let n=-32;n<160;n+=24)e.beginPath(),e.moveTo(n,32),e.lineTo(n+12,32),e.lineTo(n+44,0),e.lineTo(n+32,0),e.closePath(),e.fill();let t=new $t(s);return t.colorSpace=mt,t.wrapS=bn,Il=new pt({map:t,roughness:.6,metalness:.1}),Il}function Rm(s,e=512,t=128){let n=document.createElement("canvas");n.width=e,n.height=t;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#f0cf7a"),r.addColorStop(.5,"#d6a64a"),r.addColorStop(1,"#b8862e"),i.fillStyle=r,i.fillRect(0,0,e,t),i.strokeStyle="#7a5418",i.lineWidth=6,i.strokeRect(10,10,e-20,t-20),i.fillStyle="#8a6420";for(let[o,l]of[[28,28],[e-28,28],[28,t-28],[e-28,t-28]])i.beginPath(),i.arc(o,l,7,0,Math.PI*2),i.fill();i.font=`900 ${Math.round(t*.42)}px "Baloo 2", "Arial Black", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(255,240,200,0.55)",i.fillText(s,e/2+2,t/2+4),i.fillStyle="#4a3110",i.fillText(s,e/2,t/2+2);let a=new $t(n);return a.colorSpace=mt,a.anisotropy=4,new pt({map:a,roughness:.35,metalness:.55})}var ld=new Map;function cd(s=.06){return ld.has(s)||ld.set(s,new ke(s,s,s*.7,6).rotateX(Math.PI/2)),ld.get(s)}function as(s,e,t,n,i=.06){let r=cd(i);for(let[a,o]of t){let l=new W(r,e);l.position.set(a,o,n+i*.3),l.rotation.z=Math.random(),s.add(l)}}var Ke=-4.4,hd=Xu.degToRad(48),Z_=Math.max(...yt.map(s=>s.len)),ud={portrait:.5,landscape:.6,short:.4};function K_(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=4,i=512/n;for(let a=0;a<n;a++)for(let o=0;o<n;o++){t.fillStyle=`hsl(${205+le(-4,4)}, ${12+le(-3,3)}%, ${73+le(-2.5,2.5)}%)`,t.fillRect(o*i,a*i,i,i);for(let l=0;l<40;l++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"60,70,80"}, ${le(.03,.08)})`,t.beginPath(),t.arc(o*i+le(0,i),a*i+le(0,i),le(2,9),0,Math.PI*2),t.fill()}t.fillStyle="rgba(70, 85, 95, 0.35)";for(let a=0;a<=n;a++)t.fillRect(a*i-1.5,0,3,512),t.fillRect(0,a*i-1.5,512,3);let r=new $t(e);return r.colorSpace=mt,r.wrapS=r.wrapT=bn,r.anisotropy=4,r}function J_(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#f3e6cf",n.fillRect(0,0,1024,512);for(let r=0;r<4;r++){let a=60+r*250,o=70,l=150,c=210;n.fillStyle="#d9c2a0",n.fillRect(a-10,o-10,l+20,c+20);let h=n.createLinearGradient(0,o,0,o+c);h.addColorStop(0,"#bfe6ff"),h.addColorStop(1,"#eaf7ff"),n.fillStyle=h,n.fillRect(a,o,l,c),n.fillStyle="#d9c2a0",n.fillRect(a+l/2-4,o,8,c),n.fillRect(a,o+c/2-4,l,8),n.fillStyle="rgba(255,255,255,0.35)",n.beginPath(),n.moveTo(a+14,o+c-10),n.lineTo(a+50,o+10),n.lineTo(a+70,o+10),n.lineTo(a+34,o+c-10),n.fill()}n.fillStyle="#c9925a",n.fillRect(0,330,1024,182);for(let r=0;r<1024;r+=64)n.fillStyle="rgba(110, 60, 25, 0.35)",n.fillRect(r,330,3,182);n.fillStyle="#a8703e",n.fillRect(0,322,1024,12);let i=new $t(t);return i.colorSpace=mt,i.wrapS=bn,i.anisotropy=4,i}var Q_=new Ee("#ff8a2a"),Cm=[{blade:"#c9ccd0",rough:.3,edge:"#ffffff",glow:.15,handle:"#c58b52",ferrule:"#d6a64a",ring:"#d4572a",ringMetal:.2,rings:1,heat:"#ff9a3a"},{blade:"#c9ccd0",rough:.3,edge:"#ffffff",glow:.15,handle:"#c58b52",ferrule:"#d6a64a",ring:"#d4572a",ringMetal:.2,rings:1,heat:"#ff9a3a"},{blade:"#e4e8ec",rough:.2,edge:"#ffffff",glow:.35,handle:"#7a4524",ferrule:"#d6a64a",ring:"#d6a64a",ringMetal:1,rings:2,heat:"#ffa64a"},{blade:"#4f7fd0",rough:.22,edge:"#cfe8ff",glow:.6,handle:"#b3332a",ferrule:"#d8dde3",ring:"#e8ecef",ringMetal:1,rings:2,heat:"#ff8f5a"},{blade:"#3b3d44",rough:.35,edge:"#ffd36a",glow:.9,handle:"#1d1d22",ferrule:"#e3b53f",ring:"#e3b53f",ringMetal:1,rings:3,heat:"#ffc04a"},{blade:"#a9ecff",rough:.08,edge:"#6ff6ff",glow:2.4,handle:"#4b237a",ferrule:"#e3b53f",ring:"#6ff6ff",ringMetal:.6,rings:3,heat:"#ffd27a"},{blade:"#17181c",rough:.18,edge:"#d9ccff",glow:1.9,handle:"#121215",ferrule:"#e3b53f",ring:"#e3b53f",ringMetal:1,rings:3,heat:"#c9a2ff"}];function js(s,e=.4,t=.7){return new pt({color:s,roughness:e,metalness:t})}var os=.8,qs=-1.7,Dl=class{constructor(e){this.canvas=e,this.renderer=new La({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=mt,this.renderer.toneMapping=Ou,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this._shadowFrame=0,this.renderer.shadowMap.type=If,this.pixelRatio=Math.min(window.devicePixelRatio||1,1.5),this.renderer.setPixelRatio(this.pixelRatio),this.scene=new Bs,this.scene.background=new Ee("#f4e7d0"),this.scene.fog=new sl("#f4e7d0",30,90);let t=new Us(this.renderer);this.scene.environment=t.fromScene(new Ka,.04).texture,this.scene.environmentIntensity=.55,this.camera=new rn(32,1,.1,100),this.camDist=14,this.camDistTarget=14,this.shake=0,this.insets={top:0,bottom:0,left:0,right:0},this.contentLen=6,this.portrait=!1,this.upright=!1,this._lights(),this._backdrop(),this._rig(),this._tool(),this._helper()}_lights(){let e=this.scene;this.hemi=new Ha("#fff3df","#b08a62",1.25),this._hemiSky=new Ee("#fff3df"),this._hemiFever=new Ee("#ffb070"),e.add(this.hemi);let t=new Hr("#fff1d8",2.1);t.position.set(-5,12,9),t.target.position.set(0,-1.5,-1),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-4e-4,t.shadow.normalBias=.03;let n=t.shadow.camera;n.left=-10,n.right=10,n.top=8,n.bottom=-8,n.near=2,n.far=40,e.add(t,t.target),this.keyLight=t;let i=new Hr("#cfe4ff",.8);i.position.set(6,5,-6),e.add(i)}setFeverGlow(e){this.hemi.color.copy(this._hemiSky).lerp(this._hemiFever,e),this.hemi.intensity=1.25+e*.6}_backdrop(){let e=K_();e.repeat.set(16,16);let t=new W(new En(140,140),new pt({map:e,roughness:.85,metalness:0}));t.rotation.x=-Math.PI/2,t.position.set(0,Ke,-40),t.receiveShadow=!0,this.scene.add(t),this.floor=t;let n=J_();n.repeat.set(4,1);let i=new W(new En(160,40),new pt({map:n,roughness:.95,metalness:0}));i.position.set(0,Ke+20,-40),this.scene.add(i),this.wall=i}setBackZ(e){this.wall.position.z=e}_rig(){let e=new nt;this.scene.add(e),this.rig=e;let t=Ni(js("#3f6f80",.45,.45)),n=Ni(js("#2d4f5c",.5,.45)),i=js("#c9ccd0",.28,1),r=js("#d6a64a",.3,1),a=new pt({color:"#d4572a",roughness:.45,metalness:.2}),o=new pt({color:"#16262d",roughness:.8,metalness:.2}),l=Ni(js("#f0b429",.5,.2)),c=new pt({color:"#3fbf5f",roughness:.4,metalness:.1,emissive:"#1f7a35",emissiveIntensity:.35});this.materials={iron:t,steel:i,brass:r,accent:a,ironDark:n,slot:o,panel:l,green:c};let h=new nt;for(let O of[-.55,.15]){let ee=new W(ct(16,.36,.42,.07),t);ee.position.set(0,-2.45,O-.4),ee.castShadow=ee.receiveShadow=!0,h.add(ee);let se=new W(ct(15.8,.04,.3,.015,1),i);se.position.set(0,-2.265,O-.4),h.add(se)}let u=new W(ct(16,.7,.2,.05),n);u.position.set(0,-2.95,-.6),h.add(u);let d=-3.3-Ke;for(let O of[-6.3,6.3]){let ee=new W(ct(1.5,d,1.5,.12),n);ee.position.set(O,Ke+d/2,-.4),ee.castShadow=ee.receiveShadow=!0,h.add(ee);let se=new W(ct(2,.18,1.9,.06),t);se.position.set(O,Ke+.09,-.4),h.add(se);for(let[Me,Re]of[[-.8,.35],[.8,.35],[-.8,-1.15],[.8,-1.15]]){let Ne=new W(cd(.08),i);Ne.rotation.x=-Math.PI/2,Ne.position.set(O+Me,Ke+.2,Re),h.add(Ne)}let he=new W(new We(1.3,.22,.02),kl());he.position.set(O,Ke+d*.35,.36),h.add(he);let we=new W(ct(1.1,d*.42,.04,.03,1),t);we.position.set(O,Ke+d*.7,.36),h.add(we),as(h,i,[[O-.45,Ke+d*.7+d*.17],[O+.45,Ke+d*.7+d*.17],[O-.45,Ke+d*.7-d*.17],[O+.45,Ke+d*.7-d*.17]],.38,.045)}e.add(Rn(h)),this.bedTopY=-2.27;let p=new nt,g=new W(ct(2.4,3.2,2.2,.14),t);g.position.set(-1.35,-.75,-.25),g.castShadow=g.receiveShadow=!0,p.add(g);let f=new W(new ke(1.1,1.1,2.4,32,1,!1,0,Math.PI),t);f.rotation.z=Math.PI/2,f.rotation.y=Math.PI/2,f.position.set(-1.35,.85,-.25),f.castShadow=!0,p.add(f);let m=new nt;m.position.set(-1.35,-.2,.87),p.add(m),this.wattPanel=m;let _=new W(new We(1.86,.74,.06),r);m.add(_);let y=new W(new We(1.9,.78,.22),t);y.position.z=-.13,y.visible=!1,m.add(y),this._wattBack=y;let x=new W(new ke(.08,.08,1,12),i);x.visible=!1,p.add(x),this._wattArm=x;let M=document.createElement("canvas");M.width=320,M.height=120,this._wattCv=M,this._wattTex=new $t(M),this._wattTex.colorSpace=mt,this._wattTex.anisotropy=4;let A=new W(new En(1.7,.6375),new Nt({map:this._wattTex,toneMapped:!1,fog:!1}));A.position.set(0,0,.035),m.add(A),this.wattScreen=A,this._wattKey="",this.powerLeds=[x];let b=new W(new We(1.8,.45,.04),[t,t,t,t,Rm("LATHE LEGEND"),t]);b.position.set(-1.35,-.3,.87),p.add(b);let P=new W(ct(1.3,.62,.06,.05,1),l);P.position.set(-1.35,-1.12,.87),p.add(P);let I=new W(new ke(.17,.17,.12,20),a);I.rotation.x=Math.PI/2,I.position.set(-1.62,-1.12,.93),p.add(I);let k=new W(new ke(.22,.22,.04,20),n);k.rotation.x=Math.PI/2,k.position.set(-1.62,-1.12,.9),p.add(k);let H=new W(new ke(.11,.11,.08,16),c);H.rotation.x=Math.PI/2,H.position.set(-1.08,-1,.92),p.add(H);let V=new W(new ke(.09,.11,.1,12),o);V.rotation.x=Math.PI/2,V.position.set(-1.08,-1.26,.92),p.add(V);for(let O=0;O<6;O++){let ee=new W(ct(.09,.42,.03,.04,1),o);ee.position.set(-1.85+O*.2,-1.85,.86),p.add(ee)}as(p,i,[[-2.4,.7],[-.3,.7],[-2.4,-2.2],[-.3,-2.2]],.85,.06);let N=new W(new ke(.7,.7,1.4,24),n);N.rotation.z=Math.PI/2,N.position.set(-1.35,-1.3,-1.75),p.add(N);for(let O=0;O<5;O++){let ee=new W(new ke(.78,.78,.06,24),t);ee.rotation.z=Math.PI/2,ee.position.set(-1.9+O*.27,-1.3,-1.75),p.add(ee)}let $=new W(new ke(.55,.6,.3,32),i);$.rotation.z=Math.PI/2,$.position.set(-.05,0,0),p.add($),e.add(Rn(p,this.powerLeds)),this.headstock=p;let G=new nt,Z=new W(new ke(.62,.62,.5,6),i);Z.rotation.z=Math.PI/2,Z.position.x=-.42,Z.castShadow=!0,G.add(Z);let Q=new W(new _n(.32,.4,24),i);Q.rotation.z=-Math.PI/2,Q.position.x=-.06,G.add(Q);for(let O=0;O<3;O++){let ee=new W(new We(.4,.14,.18),n),se=O/3*Math.PI*2;ee.position.set(-.42,Math.cos(se)*.62,Math.sin(se)*.62),ee.rotation.x=se,G.add(ee)}e.add(Rn(G)),this.drive=G;let te=new nt,ne=new W(ct(1.6,2.2,1.5,.12),t);ne.position.set(1.85,-1.15,-.25),ne.castShadow=ne.receiveShadow=!0,te.add(ne);let me=new W(new ke(.28,.28,1.4,24),i);me.rotation.z=Math.PI/2,me.position.set(.95,0,0),me.castShadow=!0,te.add(me);let fe=new W(new Hs(.42,.06,10,28),i);fe.rotation.y=Math.PI/2,fe.position.set(2.75,-.2,-.25),te.add(fe);let re=new W(new ke(.12,.12,.16,16),i);re.rotation.z=Math.PI/2,re.position.set(2.75,-.2,-.25),te.add(re);for(let O=0;O<3;O++){let ee=O/3*Math.PI*2,se=new W(new ke(.035,.035,.42,8),i);se.rotation.x=ee,se.position.set(2.75,-.2+Math.cos(ee)*.21,-.25+Math.sin(ee)*.21),te.add(se)}let ce=new W(new ke(.06,.06,.3,10),i);ce.rotation.z=Math.PI/2,ce.position.set(2.9,.22,-.25),te.add(ce);let xe=new W(new Tn(.1,12,12),a);xe.position.set(3.08,.22,-.25),te.add(xe);let be=new W(new ke(.05,.05,.7,10),i);be.rotation.x=1,be.position.set(1.85,-.45,.8),te.add(be);let ye=new W(new Tn(.11,12,10),a);ye.position.set(1.85,-.15,1.1),te.add(ye),as(te,i,[[1.25,-.25],[2.45,-.25],[1.25,-2.05],[2.45,-2.05]],.5,.055);let C=new W(ct(.9,.5,.04,.03,1),n);C.position.set(1.85,-1.4,.51),te.add(C),e.add(Rn(te)),this.tailstock=te;let R=new nt,z=new W(new _n(.26,.42,24),i);z.rotation.z=Math.PI/2,z.position.x=.12,R.add(z);let F=new W(new ke(.3,.3,.2,24),r);F.rotation.z=Math.PI/2,F.position.x=.42,R.add(F),e.add(R),this.live=R;let L=new nt,B=new W(new ke(.09,.09,1,16),i);B.rotation.z=Math.PI/2,B.position.set(0,-1.5,.78),B.castShadow=!0,L.add(B),this.restBar=B;let S=new W(new ke(.12,.12,.8,16),t);S.position.set(0,-1.95,.6),L.add(S);let D=new W(ct(.7,.24,1.3,.06),t);D.position.set(0,-2.3,.1),D.castShadow=!0,L.add(D);let X=new W(new ke(.04,.04,.5,8),i);X.rotation.z=-1.1,X.position.set(.52,-2.2,.55),L.add(X);let ae=new W(new Tn(.08,10,8),a);ae.position.set(.74,-2.08,.55),L.add(ae),e.add(Rn(L,[B])),this.rest=L,this.holder=new nt,e.add(this.holder),this.spin=new nt,this.holder.add(this.spin)}_tool(){let e=new nt,t=new nt,n={blade:js("#c9ccd0",.28,1),edge:new pt({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.2,roughness:.2,metalness:.8}),ferrule:js("#d6a64a",.3,1),handle:new pt({color:"#c58b52",roughness:.5}),ring:new pt({color:"#d4572a",roughness:.45,metalness:.2})};this.toolMats=n;let i=new W(this._bladeGeo(.5),n.blade);i.castShadow=!0;let r=new W(new We(1,.06,.09),n.edge);r.position.y=-.03;let a=new W(new ke(.075,.085,1.15,18),n.blade);a.position.y=-1.125,a.castShadow=!0;let o=new W(new ke(.15,.15,.22,24),n.ferrule);o.position.y=-1.7;let l=new W(new ke(.15,.19,2,24),n.handle);l.position.y=-2.8,l.castShadow=!0;let c=new W(new Tn(.19,20,12),n.handle);c.position.y=-3.8,c.scale.y=.5;let h=[-2.2,-2.42,-3.45].map(m=>{let _=new W(new ke(.18,.18,.08,24),n.ring);return _.position.y=m,_}),u=new nt;u.add(o,l,c,...h);let d=new nt,p=new W(new ke(.075,.085,1.5,18),n.blade);p.position.y=-.85,p.castShadow=!0;let g=new W(new _n(.075,.18,18),n.blade);g.position.y=-.09,g.scale.set(1,1,.55),d.add(p,g),this.toolGouge=d,this.toolGougeParts=[p,g],this._gougeGlowGeo=new ke(.09,.1,.55,18).translate(0,-.22,0),t.add(i,r,a,d,u),e.add(t),this.toolBlade=i,this.toolShaft=a,this.toolEdge=r,this.toolRings=h,this.toolGrip=u,this._bladeW=.5;let f=new W(i.geometry,new Nt({color:"#ffb35a",transparent:!0,opacity:0,blending:gl,depthWrite:!1}));f.scale.set(1.12,1.25,2.2),f.position.y=.04,f.renderOrder=2,t.add(f),this.toolGlow=f,this.toolBody=t,this.tool=e,this.toolTilt=-.5,t.rotation.x=this.toolTilt,this.rig.add(e)}_bladeGeo(e){let t=e/2,n=.085,i=new Or;i.moveTo(-t,0),i.lineTo(t,0),i.lineTo(t,-.22),i.lineTo(n,-.62),i.lineTo(-n,-.62),i.lineTo(-t,-.22),i.closePath();let r=new Oa(i,{depth:.07,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});return r.translate(0,0,-.035),r}setToolLook(e,t){let n=Cm[Math.max(0,Math.min(Cm.length-1,e))],i=e<=0;if(this.toolGouge.visible=i,this.toolBlade.visible=!i,this.toolEdge.visible=!i,this.toolShaft.visible=!i,i){let o=Math.min(3.2,Math.max(1,t/.5));this.toolGougeParts.forEach(l=>{l.scale.x=o}),this.toolGlow.geometry=this._gougeGlowGeo,this.toolGlow.scale.set(1.6*o,1.15,1.6),this.toolGlow.position.y=0}else Math.abs(t-this._bladeW)>1e-4&&(this.toolBlade.geometry.dispose(),this.toolBlade.geometry=this._bladeGeo(t),this._bladeW=t),this.toolGlow.geometry=this.toolBlade.geometry,this.toolGlow.scale.set(1.12,1.25,2.2),this.toolGlow.position.y=.04;this.toolEdge.scale.x=t+.02,this.toolGlow.material.color.set(n.heat),this._edgeColor=new Ee(n.edge),this._edgeGlow=n.glow;let r=this.toolMats;r.blade.color.set(n.blade),r.blade.roughness=n.rough,r.edge.color.set(n.edge),r.edge.emissive.set(n.edge),r.edge.emissiveIntensity=n.glow,r.ferrule.color.set(n.ferrule),r.handle.color.set(n.handle),r.ring.color.set(n.ring),r.ring.metalness=n.ringMetal,this.toolRings.forEach((o,l)=>{o.visible=l<n.rings});let a=Math.max(0,e-1)*.06;this.toolGrip.scale.set(1+a,1,1+a)}toolIcon(e,t,n=192){this.setToolLook(e,t);let i=new La({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});i.setPixelRatio(1),i.setSize(n,n,!1),i.outputColorSpace=mt,i.toneMapping=Ou,i.toneMappingExposure=1.05,i.setClearColor(0,0);let r=new Bs,a=new Us(i),o=a.fromScene(new Ka,.04);r.environment=o.texture,r.environmentIntensity=.55,r.add(new Ha("#fff3df","#b08a62",1.25));let l=new Hr("#fff1d8",2.1);l.position.set(2,4,6),r.add(l);let c=this.toolBody.clone(!0);c.traverse(m=>{m.material===this.toolGlow.material&&(m.visible=!1)}),c.rotation.set(.25,0,-Math.PI/4),r.add(c),c.updateMatrixWorld(!0);let h=new cn().setFromObject(c),u=h.getCenter(new w),d=h.getSize(new w),p=Math.max(d.x,d.y)/2*1.06,g=new Nr(-p,p,p,-p,.1,100);g.position.set(u.x,u.y,20),i.render(r,g);let f=i.domElement.toDataURL("image/png");return o.dispose(),a.dispose(),i.dispose(),i.forceContextLoss(),f}setToolHeat(e){let t=this.toolMats;this._edgeColor&&(t.edge.emissive.copy(this._edgeColor).lerp(Q_,e),t.edge.emissiveIntensity=this._edgeGlow+e*2.5)}setWatt(e,t=!1,n=$r[0]){let r=Math.max(0,Math.round(e)).toLocaleString("de-DE"),a=r+(t?"h":"")+n;if(a===this._wattKey)return;this._wattKey=a;let o=this._wattCv,l=o.getContext("2d"),c=o.width,h=o.height;l.fillStyle="#101614",l.fillRect(0,0,c,h),l.fillStyle="rgba(255,255,255,0.05)",l.fillRect(0,0,c,h*.45);let u=t?"#ff8a3a":n;l.shadowColor=u,l.shadowBlur=14,l.fillStyle=u,l.textBaseline="middle",l.textAlign="right",l.font="700 50px Fredoka, sans-serif",l.fillText("W",c-16,h/2+6);let d=100;l.font=`700 ${d}px Fredoka, sans-serif`;let p=c-84,g=l.measureText(r).width;g>p&&(d=Math.floor(d*p/g),l.font=`700 ${d}px Fredoka, sans-serif`),l.fillText(r,c-70,h/2+6),this._wattTex.needsUpdate=!0}_helper(){let e=new nt,t=new W(new We(11,.18,.18),this.materials.iron);t.position.set(0,os,qs),t.castShadow=!0,e.add(t);for(let l of[-5.4,5.4]){let c=new W(new We(.18,os+2.6,.18),this.materials.iron);c.position.set(l,(os-2.6)/2,qs),e.add(c)}let n=new nt,i=new W(new We(.6,.42,.5),this.materials.accent);i.position.set(0,os,qs),i.castShadow=!0,n.add(i);let r=new W(new Tn(.07,12,8),new Nt({color:"#7dff9a"}));r.position.set(.2,os+.22,qs+.2),n.add(r),this.helperLamp=r;let a=new W(new ke(.07,.07,1,12),this.materials.steel);a.castShadow=!0,n.add(a),this.helperArm=a;let o=new W(new _n(.08,.28,14),this.materials.steel);n.add(o),this.helperBlade=o,e.add(n),e.visible=!1,this.helperCar=n,this.helper=e,this.rig.add(e)}setHelper(e,t){let i=Math.cos(.6)*t,r=-Math.sin(.6)*t;this.helperCar.position.x=e;let a=os,o=qs+.25,l=a-i,c=o-r,h=Math.hypot(l,c),u=Math.atan2(c,l),d=l/h,p=c/h,g=Math.max(.1,h-.26);this.helperArm.position.set(0,i+d*(.26+g/2),r+p*(.26+g/2)),this.helperArm.scale.y=g,this.helperArm.rotation.x=u,this.helperBlade.position.set(0,i+d*.14,r+p*.14),this.helperBlade.rotation.x=u+Math.PI}setPieceLength(e,t=!1){this.pieceLen=e,this._stockTarget=e/2,t&&(this._stockPos=e/2),this.restBar.scale.y=e+.6}setInsets(e){this.insets=e}get vw(){return this._lastW||window.innerWidth}get vh(){return this._lastH||window.innerHeight}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.portrait=t>=e,this.rig.rotation.z=this.upright?Math.PI/2:0;let n=e!==this._lastW||t!==this._lastH;this._lastW=e,this._lastH=t,this._fit(n),this._placeWatt()}_placeWatt(){let e=this.wattPanel;if(!e)return;let t=!this.upright;if(this._wattArm.visible=this._wattBack.visible=t,!t){e.position.set(-1.35,-.2,.87),e.rotation.set(0,0,0),e.scale.setScalar(1);return}let n=.85;e.scale.setScalar(n),e.position.set(-.6,1.95+.18+.74*n/2,-.05),e.rotation.set(0,.2,0);let i=this._wattArm;i.quaternion.identity(),i.position.set(-.6,1.95+.09,-.15),i.scale.set(1.6,.22,1.6)}setQuality(e){let t=window.devicePixelRatio||1;this.pixelRatio=e==="low"?Math.min(t,1):e==="medium"?Math.min(t,1.25):Math.min(t,1.5),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.shadowMap.enabled=e!=="low",this.keyLight.castShadow=e!=="low";let n=e==="high"?1024:512;this.keyLight.shadow.mapSize.x!==n&&(this.keyLight.shadow.mapSize.set(n,n),this.keyLight.shadow.map&&(this.keyLight.shadow.map.dispose(),this.keyLight.shadow.map=null)),this.shadowEvery=e==="high"?1:2,this.renderer.shadowMap.needsUpdate=!0,this.resize()}_fit(e){let t=this.vw,n=this.vh,i=this.insets,r=Z_+(this.portrait?.8:3.4),a=!this.portrait&&n<520,o=2.8,l=a?1.7:4.9,c=Math.tan(Xu.degToRad(this.camera.fov/2)),h=r/2/(c*this.camera.aspect)*(t/Math.max(100,t-12)),u=this.portrait?ud.portrait:a?ud.short:ud.landscape,d=(o+l)/2/c/u;this.camDistTarget=Math.max(d,h,7);let p=n/(2*c*this.camDistTarget),g=n-(i.bottom||0)-l*p,f=g+.35*Math.cos(hd)*p;this.offTX=0,this.offTY=n/2-f,this.latheTopPx=g-o*p,(e||this.offX===void 0)&&(this.camDist=this.camDistTarget,this.offX=this.offTX,this.offY=this.offTY),this.camera.setViewOffset(t,n,this.offX,this.offY,t,n)}toWorld(e,t){return t.copy(e).applyMatrix4(this.rig.matrixWorld)}update(e,t){this._stockPos===void 0&&(this._stockPos=this._stockTarget||3),this._stockPos=Lt(this._stockPos,this._stockTarget,10,e);let n=this._stockPos;this.headstock.position.x=-n-.35,this.drive.position.x=-n,this.tailstock.position.x=n-.2,this.live.position.x=n-.02,this.live.rotation.x=this.spin.rotation.x,this.drive.rotation.x=this.spin.rotation.x,this.offX=Lt(this.offX,this.offTX,4,e),this.offY=Lt(this.offY,this.offTY,4,e),this._fit(!1),this.camDist=Lt(this.camDist,this.camDistTarget,4,e);let i=this.camDist;this.scene.fog.near=i+18,this.scene.fog.far=i+80,this.shake=Math.max(0,this.shake-e*2.8);let r=this.shake*this.shake*.12,a=(Math.sin(t*71)+Math.sin(t*43.1))*r,o=(Math.sin(t*67.3)+Math.sin(t*39.7))*r,l=this.upright?0:-.35,c=this.upright?.35:0;this._placeCam(this.camera,i,c+a,l+o,a*.5,o*.5)}_placeCam(e,t,n,i,r=0,a=0){let o=this.upright?.35:0,l=this.upright?0:-.35;e.position.set(n,i+t*Math.sin(hd),t*Math.cos(hd)),e.lookAt(o+r,l+a,0),e.updateProjectionMatrix()}settledCamera(){let e=this._settled||(this._settled=this.camera.clone());e.fov=this.camera.fov,e.aspect=this.camera.aspect,e.setViewOffset(this.vw,this.vh,this.offTX,this.offTY,this.vw,this.vh);let t=this.upright?.35:0,n=this.upright?0:-.35;return this._placeCam(e,this.camDistTarget,t,n),e.updateMatrixWorld(),e}render(){this.renderer.shadowMap.enabled&&this._shadowFrame++%(this.shadowEvery||2)===0&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.camera)}};var Pm=`
float wH(vec3 p){ p = fract(p*vec3(.1031,.1030,.0973)); p += dot(p, p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float wN(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(wH(i),wH(i+vec3(1,0,0)),f.x), mix(wH(i+vec3(0,1,0)),wH(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(wH(i+vec3(0,0,1)),wH(i+vec3(1,0,1)),f.x), mix(wH(i+vec3(0,1,1)),wH(i+vec3(1,1,1)),f.x),f.y), f.z);
}
`,Lm=`
float barkH(vec3 p){
  float w = wN(vec3(p.x*0.9, p.y*2.2, p.z*2.2) + uSeed);
  float ang = atan(p.z, p.y);
  float ridge = abs(sin(ang*13.0 + w*5.0 + p.x*0.35));
  float plates = wN(vec3(p.x*2.4, p.y*5.0, p.z*5.0) + uSeed*1.3);
  return smoothstep(0.15, 0.85, ridge) * (0.55 + 0.45*plates);
}
`,ey=Pm+`
uniform float uSeed;
`+Lm+`
uniform vec3 uColA; uniform vec3 uColB;
uniform float uFreq; uniform float uLateW; uniform float uSharp; uniform float uWarp;
uniform float uGrain; uniform float uPores; uniform vec2 uPith;
uniform float uSpin; uniform float uPolish; uniform float uSweep; uniform float uSweepAmt;
uniform float uRough; uniform float uMetal; uniform float uEmMode; uniform vec3 uEmColor; uniform float uTime;
uniform float uTone; uniform float uFlame; uniform vec3 uShade;
uniform float uFlash; uniform float uToolX; uniform float uToolHW; uniform float uToolOn; uniform float uToolFlash;
uniform float uBark; uniform float uBarkIn; uniform vec3 uBarkA; uniform vec3 uBarkB; uniform float uBarkDash; uniform float uBarkAmp;
varying vec3 vObj; varying float vCut; varying float vDone;

vec3 woodSample(vec3 p, out float late){
  vec2 q = p.yz - uPith;
  float w1 = wN(p*vec3(0.22,0.9,0.9) + uSeed) * 2.0 - 1.0;
  float w2 = wN(p*vec3(0.7,2.6,2.6) + uSeed*1.7) * 2.0 - 1.0;
  float d = length(q) + w1*uWarp + w2*uWarp*0.3 + p.x*0.018;
  float t = fract(d*uFreq);
  late = smoothstep(1.0-uLateW, 1.0-uLateW+uSharp, t) * (1.0 - smoothstep(1.0-uSharp*0.5, 1.0, t));
  vec3 c = mix(uColA, uColB, late);
  float fiber = wN(vec3(p.x*1.1, p.y*26.0, p.z*26.0) + uSeed*3.1);
  c *= mix(1.0, 0.8 + 0.4*fiber, uGrain);
  float pr = wN(vec3(p.x*3.5, p.y*70.0, p.z*70.0) + uSeed*5.3);
  c *= 1.0 - uPores*0.45*smoothstep(0.7, 0.9, pr);
  // flame / tiger figure (maple): shimmering light-dark bands across the piece; they run all the
  // way round, so they stay visible while the piece spins
  float fl = wN(vec3(p.x*0.5, p.y*1.2, p.z*1.2) + uSeed*2.3);
  c *= 1.0 + uFlame * 0.2 * sin(p.x*19.0 + fl*7.0);
  return c;
}
// bark of the raw log (18.12.2026): furrows along the trunk, lighter ridges between them, for
// birch / cherry dark dashes across it (lenticels)
vec3 barkSample(vec3 p){
  vec3 c = mix(uBarkB, uBarkA, barkH(p));
  float dash = smoothstep(0.72, 0.8, wN(vec3(p.x*11.0, p.y*1.6, p.z*1.6) + uSeed*2.1));
  c = mix(c, uBarkB, dash * uBarkDash);
  return c * (0.86 + 0.28*wN(vec3(p.x*9.0, p.y*16.0, p.z*16.0)));
}
`;function Im(){return{uColA:{value:new Ee("#f2d49c")},uColB:{value:new Ee("#c98640")},uFreq:{value:2.3},uLateW:{value:.34},uSharp:{value:.14},uWarp:{value:.28},uGrain:{value:.35},uPores:{value:0},uSeed:{value:0},uPith:{value:new de(2.2,-1.4)},uSpin:{value:.1},uPolish:{value:0},uSweep:{value:-99},uSweepAmt:{value:0},uRough:{value:.6},uMetal:{value:0},uEmMode:{value:0},uEmColor:{value:new Ee("#000000")},uTime:{value:0},uFlash:{value:0},uToolX:{value:0},uToolHW:{value:.2},uToolOn:{value:0},uToolFlash:{value:0},uTone:{value:0},uFlame:{value:0},uObjScale:{value:new w(1,1,1)},uObjOff:{value:new w(0,0,0)},uCutAll:{value:0},uShade:{value:new Ee(1,1,1)},uBark:{value:0},uBarkIn:{value:dn-wl},uBarkA:{value:new Ee("#7a5a40")},uBarkB:{value:new Ee("#2a1c12")},uBarkDash:{value:0},uBarkAmp:{value:.085}}}function km(s,e,t=Math.random()*50,n=null){let i=ty(e);if(s.uTone.value=e.emMode?0:i,s.uColA.value.set(e.colA),s.uColB.value.set(e.colB),s.uFreq.value=e.freq,s.uLateW.value=e.lateW,s.uSharp.value=e.sharp,s.uWarp.value=e.warp,s.uGrain.value=e.grain,s.uPores.value=e.pores,s.uRough.value=e.rough,s.uFlame.value=e.flame||0,s.uMetal.value=e.metal||0,s.uEmMode.value=e.emMode||0,s.uEmColor.value.set(e.em||"#000000"),s.uBark.value=e.bark&&!e.emMode?1:0,e.bark&&(s.uBarkA.value.set(e.bark[0]),s.uBarkB.value.set(e.bark[1])),s.uBarkDash.value=e.barkDash||0,s.uBarkAmp.value=.085*(e.barkRelief??1),s.uSeed.value=t,n)s.uPith.value.copy(n);else{let r=Math.random()*Math.PI*2,a=1.6+Math.random()*2.2;s.uPith.value.set(Math.cos(r)*a,Math.sin(r)*a)}}function Dm(s){let e=ju.clone(s);return e.uToolOn.value=0,e.uToolFlash.value=0,e.uSweepAmt.value=0,e.uFlash.value=0,e.uSpin.value=.02,dd(e)}function Ys({cut:s=1,clip:e=null}={}){let t=Im();t.uCutAll.value=s,t.uSpin.value=.02;let n=dd(t);return e&&(n.clippingPlanes=e),{material:n,uniforms:t,setWood(i,r=null){km(t,i,r?r.uniforms.uSeed.value:void 0,r?r.uniforms.uPith.value:null)},setScale(i,r=i,a=i,o=0){t.uObjScale.value.set(i,r,a),t.uObjOff.value.set(o,0,0)},snapshot:()=>Dm(t)}}function Nm(){let s=Im();return{material:dd(s),uniforms:s,snapshot:()=>Dm(s),setWood(n,i=Math.random()*50){km(s,n,i)}}}function dd(s){let e=new pt({color:16777215,roughness:.6,metalness:0});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute float aCut; attribute float aDone;
        uniform vec3 uObjScale; uniform vec3 uObjOff; uniform float uCutAll;
        uniform float uSeed; uniform float uBark; uniform float uBarkIn; uniform float uBarkAmp;
        varying vec3 vObj; varying float vCut; varying float vDone;
        ${Pm}${Lm}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vObj = position * uObjScale + uObjOff; vCut = max(aCut, uCutAll); vDone = aDone;
        // real relief of the bark: the furrows sink in (the ridges stay at the log's surface)
        float vR = length(vObj.yz);
        float vBk = uBark * smoothstep(uBarkIn - 0.006, uBarkIn + 0.006, vR);
        if (vBk > 0.0) {
          float d = (barkH(vObj) - 1.0) * uBarkAmp * vBk;
          transformed.yz *= 1.0 + d / vR; // (vObj stays: the pattern and the bark mask keep their places)
        }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
${ey}`).replace("#include <color_fragment>",`#include <color_fragment>
        // spin blur: average a few samples rotated around the lathe axis
        float wLate = 0.0; float lt;
        vec3 wc = vec3(0.0);
        float barkMask = uBark * smoothstep(uBarkIn - 0.006, uBarkIn + 0.006, length(vObj.yz));
        vec3 bc = vec3(0.0);
        for (int k = -1; k <= 1; k++) {
          float a = float(k) * uSpin;
          float ca = cos(a), sa = sin(a);
          vec3 pp = vec3(vObj.x, vObj.y*ca - vObj.z*sa, vObj.y*sa + vObj.z*ca);
          wc += woodSample(pp, lt);
          wLate += lt;
          if (barkMask > 0.0) bc += barkSample(pp);
        }
        wc /= 3.0; wLate /= 3.0; bc /= 3.0;
        float cutMask = smoothstep(0.2, 0.8, vCut);
        // sawn, oxidised outer surface of the raw blank
        // (a bit darker and duller, but the wood's own colour stays clear \u2013 before 09.12.2026 it was
        // 35 % grey and 40 % darker, so all raw blanks looked alike)
        vec3 sawn = mix(wc, vec3(dot(wc, vec3(0.3, 0.5, 0.2))), 0.12) * vec3(0.8, 0.77, 0.74) * (0.94 + 0.06*sin(vObj.x*38.0));
        wc = mix(sawn, wc, cutMask);
        // light woods (pine, birch, maple): a bit deeper and more golden, and darker towards the
        // silhouette edges, so the piece doesn't fade into the light wall and floor behind it
        // (milder since 09.12.2026: the strong golden shift made pine, birch and maple look the same)
        wc = mix(wc, pow(wc, vec3(1.35)) * vec3(1.03, 0.99, 0.95), uTone * 0.6);
        float wEdge = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        wc *= 1.0 - uTone * 0.32 * wEdge * wEdge;
        wc = mix(wc, bc, barkMask);
        wc *= 1.0 + vDone*0.06 + uFlash*0.5;
        wc *= uShade;
        diffuseColor.rgb = wc;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // lit relief of the bark (bump mapping with the bark height, exaggerated so it reads)
        if (barkMask > 0.0) {
          float bh = barkH(vObj) * uBarkAmp * 4.5 * barkMask;
          vec3 dpx = dFdx(-vViewPosition); vec3 dpy = dFdy(-vViewPosition);
          vec3 r1 = cross(dpy, normal); vec3 r2 = cross(normal, dpx);
          float det = dot(dpx, r1);
          vec3 grad = sign(det) * (dFdx(bh) * r1 + dFdy(bh) * r2);
          normal = normalize(abs(det) * normal - grad);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float wr = mix(uRough + 0.25, uRough, cutMask);
        wr = mix(wr, wr*0.72, vDone);
        wr = mix(wr, 0.95, barkMask);
        roughnessFactor = clamp(mix(wr, min(wr, 0.2), uPolish), 0.04, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = uMetal;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        if (uEmMode > 0.5 && uEmMode < 1.5) {
          // magma: glowing veins only where the crust has been cut away
          float pulse = 0.75 + 0.25*sin(uTime*3.0 + vObj.x*1.7);
          totalEmissiveRadiance += uEmColor * smoothstep(0.35, 0.9, wLate) * cutMask * 2.2 * pulse;
          totalEmissiveRadiance += uEmColor * 0.06 * cutMask;
        } else if (uEmMode > 1.5 && uEmMode < 2.5) {
          float fres = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
          totalEmissiveRadiance += uEmColor * (0.18 + fres*1.3);
        } else if (uEmMode > 2.5) {
          totalEmissiveRadiance += uEmColor * 0.06;
        }
        // every bonus log sparkles (10.12.2026; before only the golden one): tiny points that
        // flash on and off all over the wood
        if (uEmMode > 0.5) {
          float g = wH(floor(vObj*26.0) + floor(uTime*5.0));
          totalEmissiveRadiance += mix(uEmColor, vec3(1.0), 0.55) * step(0.982, g) * 2.6;
        }
        // soft highlight on the band the chisel is cutting right now
        float tb = 1.0 - smoothstep(uToolHW*0.75, uToolHW + 0.02, abs(vObj.x - uToolX));
        totalEmissiveRadiance += vec3(1.0, 0.78, 0.45) * tb * uToolOn * 0.07;
        totalEmissiveRadiance += vec3(1.0, 0.86, 0.5) * tb * uToolFlash * 0.6;
        float sweep = exp(-pow((vObj.x - uSweep)*2.4, 2.0)) * uSweepAmt;
        totalEmissiveRadiance += vec3(1.0, 0.92, 0.75) * sweep * 0.55;`)},e.customProgramCacheKey=()=>"wood-v7",e}function Um(){return new Un({uniforms:{uColor:{value:new Ee("#000000")},uStrength:{value:.72},uOpacity:{value:1},uTime:{value:0}},vertexShader:`
      attribute float aDone; varying float vDone; varying vec3 vN; varying vec3 vV; varying float vX;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vDone = aDone; vX = position.x;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uStrength; uniform float uOpacity; uniform float uTime;
      varying float vDone; varying vec3 vN; varying vec3 vV; varying float vX;
      void main(){
        float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
        rim = pow(rim, 2.6);
        float shimmer = 0.88 + 0.12*sin(vX*3.0 - uTime*4.0);
        float a = (rim*1.25 + 0.02) * shimmer * uStrength * uOpacity * (1.0 - vDone*0.92);
        gl_FragColor = vec4(uColor, min(a, 1.0));
      }`,transparent:!0,depthTest:!1,depthWrite:!1})}function ty(s){let e=i=>{let r=new Ee(i);return .2126*r.r+.7152*r.g+.0722*r.b},t=Math.sqrt(.7*e(s.colA)+.3*e(s.colB)),n=Math.min(1,Math.max(0,(t-.62)/(.8-.62)));return n*n*(3-2*n)}var ft=rm,vt=am,Nl=.004,Ul=new Float32Array(vt),pd=new Float32Array(vt),fd=new Float32Array(vt);for(let s=0;s<vt;s++){let e=s/vt*Math.PI*2;pd[s]=Math.cos(e),fd[s]=Math.sin(e),Ul[s]=dn}var ny=4*Qi*Qi/(dn*dn);function ls(s){let e=Math.min(s,dn);return ny*e*e}function md(){return dn}function iy(){let s=[];for(let i=0;i<ft-1;i++)for(let r=0;r<vt;r++){let a=i*vt+r,o=i*vt+(r+1)%vt,l=(i+1)*vt+r,c=(i+1)*vt+(r+1)%vt;s.push(a,o,l,o,c,l)}let e=ft*vt,t=e;for(let i=0;i<vt;i++)s.push(t,t+1+(i+1)%vt,t+1+i);let n=e+vt+1;for(let i=0;i<vt;i++)s.push(n,n+1+i,n+1+(i+1)%vt);return s}function Bm(){let s=ft*vt+2*(vt+1),e=new it;return e.setAttribute("position",new Rt(new Float32Array(s*3),3)),e.setAttribute("normal",new Rt(new Float32Array(s*3),3)),e.setAttribute("aCut",new Rt(new Float32Array(s),1)),e.setAttribute("aDone",new Rt(new Float32Array(s),1)),e.setIndex(iy()),e.boundingSphere=new hn(new w,6),e.boundingBox=new cn(new w(-4,-1.5,-1.5),new w(4,1.5,1.5)),e}var Bl=class{constructor(e,t){this.cur=new Float32Array(ft),this.tgt=new Float32Array(ft),this.len=5,this.geo=Bm(),this.ghostGeo=Bm(),this.mesh=new W(this.geo,e),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.ghost=new W(this.ghostGeo,t),this.ghost.renderOrder=5,this.ghost.frustumCulled=!1,this.mesh.frustumCulled=!1,this.total=1,this.removed=0,this._markAll()}_markAll(){this.dirty=!0,this._d0=0,this._d1=ft-1}setup(e){this.shape=e,this.len=e.len;let t=0;for(let n=0;n<ft;n++){let i=n/(ft-1),r=e.profile(i);this.tgt[n]=r>=un?Qi*.985:Le(r*Qi,.06,Qi*.985),this.cur[n]=dn+.002,t+=ls(this.cur[n])-ls(this.tgt[n])}this.total=Math.max(t,1e-4),this.removed=0,this._markAll(),this._buildGhost(),this.update()}xAt(e){return-this.len/2+this.len*e/(ft-1)}get spacing(){return this.len/(ft-1)}radiusAt(e,t=this.cur){let n=Le((e+this.len/2)/this.len*(ft-1),0,ft-1),i=Math.floor(n),r=n-i;return i>=ft-1?t[ft-1]:t[i]*(1-r)+t[i+1]*r}remainingAt(e){return ls(this.cur[e])-ls(this.tgt[e])}cut(e,t,n,i,r){r.area=0,r.touched.length=0,r.rough=0;let a=this.spacing,o=Math.max(0,Math.floor((e-t+this.len/2)/a)),l=Math.min(ft-1,Math.ceil((e+t+this.len/2)/a)),c=0,h=0;for(let u=o;u<=l;u++){let d=Math.abs(this.xAt(u)-e);if(d>t)continue;let p=1-Math.pow(d/t,4),g=this.cur[u],f=this.tgt[u];if(g<=f)continue;h++,g>Qi&&c++;let m=Math.max(f,g-n*p*i);r.area+=ls(g)-ls(m),this.cur[u]=m,m<=f&&r.touched.push(u)}return h&&(r.rough=c/h),r.area>0&&(this.removed+=r.area,this.dirty=!0,o<this._d0&&(this._d0=o),l>this._d1&&(this._d1=l)),r}get progress(){return Le(this.removed/this.total,0,1)}finishStep(e){let t=0;for(let n=0;n<ft;n++){let i=this.cur[n],r=this.tgt[n];if(i>r){let a=e>=1?r:i-(i-r)*e;t+=ls(i)-ls(a),this.cur[n]=a}}return this.removed+=t,this._markAll(),t}bestRing(e=3){let t=-1,n=0;for(let i=0;i<ft;i++){let r=0;for(let a=-e;a<=e;a++){let o=i+a;o>=0&&o<ft&&(r+=this.cur[o]-this.tgt[o])}r>n+1e-4&&(n=r,t=i)}return t}_fill(e,t,n,i=0,r=ft-1){let a=e.attributes.position.array,o=e.attributes.normal.array,l=e.attributes.aCut.array,c=e.attributes.aDone.array,h=this.spacing,u=Math.max(0,i-1),d=Math.min(ft-1,r+1);for(let x=u;x<=d;x++){let M=this.xAt(x),A=t[x],b=t[x>0?x-1:x],P=t[x<ft-1?x+1:x],I=(x>0&&x<ft-1?2:1)*h,k=n[x]<=this.tgt[x]+Nl?1:0,H=x*vt,V=H*3;for(let N=0;N<vt;N++,H++,V+=3){let $=Ul[N],G=pd[N],Z=fd[N],Q=A<$?A:$;a[V]=M,a[V+1]=Q*G,a[V+2]=Q*Z;let te=-(((P<$?P:$)-(b<$?b:$))/I),ne=1/Math.sqrt(1+te*te);o[V]=te*ne,o[V+1]=G*ne,o[V+2]=Z*ne,l[H]=A<$-.003?1:0,c[H]=k}}let p=ft*vt,g=p*3;for(let x=0;x<2;x++){let M=x===0?0:ft-1,A=this.xAt(M),b=t[M],P=x===0?-1:1,I=n[M]<=this.tgt[M]+Nl?1:0;for(let k=-1;k<vt;k++,p++,g+=3){let H=k<0?0:b<Ul[k]?b:Ul[k];a[g]=A,a[g+1]=k<0?0:H*pd[k],a[g+2]=k<0?0:H*fd[k],o[g]=P,o[g+1]=0,o[g+2]=0,l[p]=1,c[p]=I}}let f=u*vt,m=(d-u+1)*vt,_=ft*vt,y=2*(vt+1);for(let[x,M]of[[e.attributes.position,3],[e.attributes.normal,3],[e.attributes.aCut,1],[e.attributes.aDone,1]])x.clearUpdateRanges(),x.addUpdateRange(f*M,m*M),x.addUpdateRange(_*M,y*M),x.needsUpdate=!0}_buildGhost(){let e=new Float32Array(ft);for(let t=0;t<ft;t++)e[t]=this.tgt[t]>=dn?dn:this.tgt[t]+.004;this._ghostR=e,this._fill(this.ghostGeo,e,this.cur)}update(){if(!this.dirty)return;this.dirty=!1;let e=Math.max(0,this._d0),t=Math.min(ft-1,this._d1);if(this._d0=ft,this._d1=-1,t<e)return;this._fill(this.geo,this.cur,this.cur,e,t);let n=this.ghostGeo.attributes.aDone.array,i=0;for(let r=0;r<ft;r++){let a=this.cur[r]<=this.tgt[r]+Nl?1:0;for(let o=0;o<vt;o++)n[i++]=a}for(let r=0;r<2;r++){let a=r===0?0:ft-1,o=this.cur[a]<=this.tgt[a]+Nl?1:0;for(let l=0;l<=vt;l++)n[i++]=o}this.ghostGeo.attributes.aDone.needsUpdate=!0}};var On=700,fi=400;function sy(){let e=[],t=[];for(let r=0;r<=10;r++){let a=r/10,o=a*Math.PI*1.5,l=.075*(1-a*.45),c=Math.cos(o)*l,h=Math.sin(o)*l,u=a*.02;if(e.push(c,h,-.05/2+u,c,h,.05/2+u),r<10){let d=r*2;t.push(d,d+2,d+1,d+1,d+2,d+3)}}let i=new it;return i.setAttribute("position",new Be(e,3)),i.setIndex(t),i.computeVertexNormals(),i}function ry(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,240,200,0.9)"),t.addColorStop(.6,"rgba(255,190,90,0.25)"),t.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new $t(s);return n.colorSpace=mt,n}var Ol=class{constructor(e){let t=new pt({roughness:.75,metalness:0,side:za});this.chipMat=t,this.chips=new Ur(sy(),t,On),this.chips.instanceMatrix.setUsage(yl),this.chips.castShadow=!0,this.chips.frustumCulled=!1,this.chips.renderOrder=8;let n=new Ee;for(let r=0;r<On;r++)this.chips.setColorAt(r,n.set(16777215));this.chips.count=0,e.add(this.chips),this.c={pos:new Float32Array(On*3),vel:new Float32Array(On*3),rot:new Float32Array(On*3),ang:new Float32Array(On*3),life:new Float32Array(On),max:new Float32Array(On),scale:new Float32Array(On),landed:new Uint8Array(On)},this.chipN=0,this._dummy=new Zt,this._col=new Ee,this._colB=new Ee;let i=new it;i.setAttribute("position",new Rt(new Float32Array(fi*3),3)),i.setAttribute("color",new Rt(new Float32Array(fi*3),3)),i.boundingSphere=new hn(new w,100),this.sparkMat=new Ia({size:.22,map:ry(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:gl,sizeAttenuation:!0}),this.sparks=new al(i,this.sparkMat),this.sparks.frustumCulled=!1,this.sparks.renderOrder=12,e.add(this.sparks),this.s={pos:new Float32Array(fi*3),vel:new Float32Array(fi*3),col:new Float32Array(fi*3),life:new Float32Array(fi),max:new Float32Array(fi),grav:new Float32Array(fi)},this.sparkN=0,this.floorY=-2.3,this.floorX=[-6,6],this.bedZ=[-1.2,.02],this.groundY=-4.4}chipsAt(e,t,n,i,r,a=1,o=1){let l=this.c;for(let c=0;c<n;c++){let h;this.chipN<On?h=this.chipN++:h=Math.random()*On|0;let u=h*3;l.pos[u]=e.x+le(-.08,.08),l.pos[u+1]=e.y+le(-.04,.04),l.pos[u+2]=e.z+le(-.04,.04),l.vel[u]=t.x+le(-1.6,1.6)*o,l.vel[u+1]=t.y+le(-.8,1.2)*o,l.vel[u+2]=t.z+le(-.6,1)*o,l.rot[u]=le(0,6.28),l.rot[u+1]=le(0,6.28),l.rot[u+2]=le(0,6.28),l.ang[u]=le(-14,14),l.ang[u+1]=le(-14,14),l.ang[u+2]=le(-14,14),l.max[h]=l.life[h]=le(1.4,2.6),l.scale[h]=le(.55,1.35)*a,l.landed[h]=0,this._col.set(i).lerp(this._colB.set(r),Math.random()*.8),this._col.multiplyScalar(le(.9,1.12)),this.chips.setColorAt(h,this._col)}this.chips.count=this.chipN,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0)}sparksAt(e,t,n="#ffd27a",i=3,r=4,a=.5){let o=this.s;this._col.set(n);for(let l=0;l<t;l++){let c;this.sparkN<fi?c=this.sparkN++:c=Math.random()*fi|0;let h=c*3,u=le(0,Math.PI*2),d=le(-1,1),p=i*le(.35,1),g=Math.sqrt(1-d*d);o.pos[h]=e.x,o.pos[h+1]=e.y,o.pos[h+2]=e.z,o.vel[h]=Math.cos(u)*g*p,o.vel[h+1]=d*p+i*.25,o.vel[h+2]=Math.sin(u)*g*p,o.col[h]=this._col.r,o.col[h+1]=this._col.g,o.col[h+2]=this._col.b,o.max[c]=o.life[c]=a*le(.6,1.3),o.grav[c]=r}}clearChips(){this.chipN=0,this.chips.count=0}update(e){let t=this.c,n=this._dummy,i=0,r=this.floorY;for(let h=0;h<this.chipN;h++){if(t.life[h]-=e,t.life[h]<=0)continue;let u=h*3;if(!t.landed[h]){t.vel[u+1]-=13*e;let f=Math.exp(-1.6*e);t.vel[u]*=f,t.vel[u+2]*=f,t.pos[u]+=t.vel[u]*e,t.pos[u+1]+=t.vel[u+1]*e,t.pos[u+2]+=t.vel[u+2]*e,t.rot[u]+=t.ang[u]*e,t.rot[u+1]+=t.ang[u+1]*e,t.rot[u+2]+=t.ang[u+2]*e;let m=t.pos[u+2],y=t.pos[u]>this.floorX[0]&&t.pos[u]<this.floorX[1]&&m>this.bedZ[0]&&m<this.bedZ[1]?r:this.groundY;t.pos[u+1]<y&&t.vel[u+1]<0&&(t.pos[u+1]=y,t.vel[u+1]<-3?(t.vel[u+1]*=-.25,t.vel[u]*=.5,t.vel[u+2]*=.5):(t.landed[h]=1,t.life[h]=Math.min(t.life[h]+2.5,4),t.max[h]=Math.max(t.max[h],t.life[h])))}if(i!==h){let f=i*3;for(let m=0;m<3;m++)t.pos[f+m]=t.pos[u+m],t.vel[f+m]=t.vel[u+m],t.rot[f+m]=t.rot[u+m],t.ang[f+m]=t.ang[u+m];t.life[i]=t.life[h],t.max[i]=t.max[h],t.scale[i]=t.scale[h],t.landed[i]=t.landed[h],this.chips.getColorAt(h,this._col),this.chips.setColorAt(i,this._col)}let d=i*3,p=Math.min(1,t.life[i]/.4),g=t.scale[i]*p;n.position.set(t.pos[d],t.pos[d+1],t.pos[d+2]),n.rotation.set(t.rot[d],t.rot[d+1],t.rot[d+2]),n.scale.set(g,g,g),n.updateMatrix(),this.chips.setMatrixAt(i,n.matrix),i++}this.chipN=i,this.chips.count=i,this.chips.instanceMatrix.needsUpdate=!0,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0);let a=this.s,o=this.sparks.geometry.attributes.position.array,l=this.sparks.geometry.attributes.color.array,c=0;for(let h=0;h<this.sparkN;h++){if(a.life[h]-=e,a.life[h]<=0)continue;let u=h*3;a.vel[u+1]-=a.grav[h]*e;let d=Math.exp(-2.5*e);a.vel[u]*=d,a.vel[u+1]*=d,a.vel[u+2]*=d,a.pos[u]+=a.vel[u]*e,a.pos[u+1]+=a.vel[u+1]*e,a.pos[u+2]+=a.vel[u+2]*e;let p=c*3;if(c!==h){for(let m=0;m<3;m++)a.pos[p+m]=a.pos[u+m],a.vel[p+m]=a.vel[u+m],a.col[p+m]=a.col[u+m];a.life[c]=a.life[h],a.max[c]=a.max[h],a.grav[c]=a.grav[h]}let g=Math.min(1,a.life[c]/a.max[c]),f=g*g*1.4;o[p]=a.pos[p],o[p+1]=a.pos[p+1],o[p+2]=a.pos[p+2],l[p]=a.col[p]*f,l[p+1]=a.col[p+1]*f,l[p+2]=a.col[p+2]*f,c++}this.sparkN=c,this.sparks.geometry.setDrawRange(0,c),this.sparks.geometry.attributes.position.needsUpdate=!0,this.sparks.geometry.attributes.color.needsUpdate=!0}};var et=null,Ui="none",Fl=!1,rt={get env(){return Ui},async init(){try{let s=document.getElementById("cgsdk");s&&!s.dataset.done&&!(window.CrazyGames&&window.CrazyGames.SDK)&&await new Promise(e=>{s.addEventListener("load",e,{once:!0}),s.addEventListener("error",e,{once:!0})}),window.CrazyGames&&window.CrazyGames.SDK&&(await window.CrazyGames.SDK.init(),et=window.CrazyGames.SDK,Ui=et.environment||"crazygames")}catch(s){console.warn("[sdk] init failed, running standalone",s),et=null,Ui="none"}return Ui},get active(){return!!et&&Ui!=="disabled"},deviceType(){try{let s=Ui==="crazygames"&&et&&et.user&&et.user.systemInfo;return s&&s.device&&s.device.type||null}catch{return null}},locale(){try{let s=Ui==="crazygames"&&et&&et.user&&et.user.systemInfo,e=s&&(s.locale||s.language);return e?String(e).slice(0,2).toLowerCase():null}catch{return null}},loadingStart(){try{et&&et.game.loadingStart()}catch{}},loadingStop(){try{et&&et.game.loadingStop()}catch{}},gameplayStart(){if(!Fl){Fl=!0;try{et&&et.game.gameplayStart()}catch{}}},gameplayStop(){if(Fl){Fl=!1;try{et&&et.game.gameplayStop()}catch{}}},happytime(){let s=performance.now();if(!(s-(this._happy||-1e9)<1500)){this._happy=s;try{et&&et.game.happytime()}catch{}}},getItem(s){try{if(et&&et.data&&Ui!=="disabled")return et.data.getItem(s)}catch{}try{return localStorage.getItem(s)}catch{return null}},setItem(s,e){try{if(et&&et.data&&Ui!=="disabled"){et.data.setItem(s,e);return}}catch{}try{localStorage.setItem(s,e)}catch{}},removeItem(s){try{et&&et.data&&et.data.removeItem(s)}catch{}try{localStorage.removeItem(s)}catch{}},onSettings(s){try{if(!et||!et.game)return;et.game.settings&&s(et.game.settings),et.game.addSettingsChangeListener&&et.game.addSettingsChangeListener(e=>s(e))}catch{}}};var gd="wtt_save_v1";function Hl(){return{v:1,tempoV:2,stockV:2,coins:0,total:0,level:1,xp:0,pieces:0,up:Object.fromEntries(hi.map(s=>[s.id,s.start])),upV:6,goalV:2,woods:["pine"],wood:"pine",shapes:{},stations:[],sand:[],sandShelf:[],varnish:[],shelf:[],press:null,silo:{n:0,v:0,w:"pine"},stats:{manual:0,upgrades:0,inserts:0,stationPieces:0,fevers:0,sanded:0,varnished:0,pressed:0},goal:null,goalLog:[],flags:{},daily:{last:"",streak:0},ips:0,lastSeen:Date.now(),pres:{order:1,pile:yn(1),briefe:0,earned:0,perks:{},due:0,fresh:!1,bonus:0,pileV:2},settings:{sound:!0,music:!0,vibrate:!0,quality:"auto",lang:null}}}var v=Hl();function Om(){try{let s=rt.getItem(gd);if(!s)return!1;let e=JSON.parse(s),t=Hl();if(Object.assign(v,t,e),v.up={...t.up,...e.up||{}},v.settings={...t.settings,...e.settings||{}},v.shapes=e.shapes||{},v.stats={...t.stats,...e.stats||{}},v.flags={...t.flags,...e.flags||{}},v.daily={...t.daily,...e.daily||{}},v.up.helper=Math.max(0,Math.floor(Number(v.up.helper)||0)),delete v.up.rest,(e.upV||1)<3){for(let m of["width","power"]){let _=Math.max(1,Math.floor(Number(v.up[m])||1));v.up[m]=e.upV===2?Math.min(Va,_):hm(m,_)}v.up.tool=Math.min(20,v.up.width+v.up.power-1),delete v.up.width,delete v.up.power;let f=m=>m&&(m.up==="width"||m.up==="power");f(v.goal)&&(v.goal={...v.goal,up:"tool",target:Math.min(ei,Math.max(v.up.tool+1,v.goal.target))}),Array.isArray(v.goalLog)&&(v.goalLog=v.goalLog.map(m=>f(m)?{...m,up:"tool"}:m))}if((e.upV||1)<4){let f=Math.max(1,Math.floor(Number(v.up.tool)||1));v.up.tool=1+Math.floor(9*(f-1)/19+1e-9),v.goal&&v.goal.up==="tool"&&(v.goal=null)}v.up.tool=Math.min(ei,Math.max(1,Math.floor(Number(v.up.tool)||1))),v.goal&&v.goal.up==="tool"&&v.goal.target>ei&&(v.goal=null),delete v.up.rpm,(e.upV||1)<6&&v.up.helper>0&&(v.up.helper=es),v.up.helper=Math.min(es,Math.max(0,Math.floor(Number(v.up.helper)||0))),delete v.up.value,v.goal&&v.goal.up==="value"&&(v.goal=null),v.upV=6,Array.isArray(v.goalLog)||(v.goalLog=[]),e.goalV!==2&&(v.goal&&typeof v.goal.i=="number"&&(v.goal.i<5?v.goal=null:v.goal={...v.goal,i:v.goal.i-5}),v.goalLog=v.goalLog.filter(m=>m&&m.i>=5).map(m=>({...m,i:m.i-5}))),v.goalV=2;let n=e.pres&&typeof e.pres=="object"?e.pres:{},i=Math.max(1,Math.floor(Number(n.order)||1)),r={};for(let f of Za)r[f.id]=Math.max(0,Math.min(f.max,Math.floor(Number((n.perks||{})[f.id])||0)));let a=Math.min(79e3,5e4+7500*(i-1)),o=Number(n.pile??yn(i))||0;n.pile!=null&&n.pileV!==2&&(o=Math.ceil(o/a*yn(i))),v.pres={order:i,pileV:2,pile:Math.max(0,Math.min(yn(i),Math.floor(o))),briefe:Math.max(0,Math.floor(Number(n.briefe)||0)),earned:Math.max(0,Math.floor(Number(n.earned)||0)),perks:r,due:Math.max(0,Math.floor(Number(n.due)||0)),fresh:!!n.fresh,bonus:Math.max(0,Math.floor(Number(n.bonus)||0))};let l=f=>e.tempoV===2?f||1:xm(f);v.tempoV=2,v.stockV=2,v.stations=Array.isArray(e.stations)?e.stations:[];for(let f of v.stations)f.lvl=Math.min(l(f.lvl),ti),f.auto&&!f.cap&&(f.cap=1),f.auto&&(e.stockV!==2&&(f.cap=Mm(f.cap)),f.cap=Math.min(f.cap,Pi),f.stock=ly(f.stock??Ut(f.cap),f.cap));let c=ps();for(let f of v.stations)f.auto&&(f.cap=c);if(v.stations.some(f=>f.auto))for(let f of v.stations)f.auto||(f.auto=!0,f.cap=c,f.stock=Ut(c));delete v.night,delete v.nightV,v.sand=Array.isArray(e.sand)?e.sand:[];for(let f of v.sand)f.lvl=Math.max(1,Math.min(f.lvl||1,Sm)),f.tier=Math.max(0,Math.min(f.tier||0,pn.length-1));v.sandShelf=Array.isArray(e.sandShelf)?e.sandShelf.filter(f=>f&&f.v>0).slice(0,ki):[],v.varnish=Array.isArray(e.varnish)?e.varnish:[];for(let f of v.varnish)f.lvl=Math.max(1,Math.min(l(f.lvl),Em)),f.tier=Math.max(0,Math.min(f.tier||0,Ft.length-1));let h=gi();for(let f of v.varnish)f.tier=h;v.shelf=Array.isArray(e.shelf)?e.shelf.filter(f=>f&&f.v>0).slice(0,ki):[];let u=e.press;v.press=u&&typeof u=="object"?{lvl:Math.max(1,Math.min(Math.floor(l(u.lvl))||1,Xs)),tier:Math.max(0,Math.min(Math.floor(u.tier)||0,Bt.length-1)),busy:!!u.busy&&u.val>0,left:Math.max(0,Number(u.left)||0),dur:Math.max(.1,Number(u.dur)||1),val:Math.max(0,Number(u.val)||0)}:null;let d=e.silo||{},p=Math.max(0,Math.min(An,Number(d.n)||0));v.silo={n:p,v:p>0?Math.max(0,Number(d.v)||0):0,w:st.find(f=>f.id===d.w)?d.w:"pine"},(!Array.isArray(v.woods)||!v.woods.length)&&(v.woods=["pine"]),v.woods=v.woods.filter(f=>st.some(m=>m.id===f)),v.woods.length||(v.woods=["pine"]);let g=v.woods.reduce((f,m)=>Math.max(f,st.findIndex(_=>_.id===m)),0);for(let f=0;f<=g;f++)v.woods.includes(st[f].id)||v.woods.push(st[f].id);return st.find(f=>f.id===v.wood)||(v.wood="pine"),!0}catch(s){return console.warn("save corrupt, starting fresh",s),!1}}function Fn(){v.lastSeen=Date.now(),rt.setItem(gd,JSON.stringify(v))}function Fm(){rt.removeItem(gd);for(let s of Object.keys(v))delete v[s];Object.assign(v,Hl())}var vd=s=>hi.find(e=>e.id===s);var fn=(s,e)=>s==="width"?nd(e??v.up.tool):s==="power"?dm(e??v.up.tool):vd(s).eff(e??v.up[s]),Hn=(s,e=v.up[s])=>Math.ceil(vd(s).cost(e)),Yr=s=>v.up[s]>=vd(s).max,cs=s=>Wr.ids.includes(s)&&v.up[s]+1>=Wr.lvl&&!v.woods.includes(Wr.wood),$e=(s=v.wood)=>st.find(e=>e.id===s),Ja=(s=v.wood)=>st.findIndex(e=>e.id===s),ay=()=>v.woods.reduce((s,e)=>Math.max(s,Ja(e)),0),Ks=s=>Za.find(e=>e.id===s),ii=s=>v.pres.perks[s]||0,Zs=(s,e=ii(s))=>Ks(s).eff(e),zl=s=>Ks(s).cost(ii(s)),Gl=s=>ii(s)>=Ks(s).max,Vl=s=>ii(s)>0?Ks(s).cost(ii(s)-1):0,zn=()=>Tm(v.pres.order,ay())+(v.pres.bonus||0),Qa=()=>Zs("tools"),hs=()=>wm+Zs("night");function Hm(){let s=v,e=Hl(),t=s.pres,n=t.order+1,i=st.slice(0,1+Math.min(st.length-1,Zs("trader"))).map(a=>a.id),r={...e,level:s.level,xp:s.xp,pieces:s.pieces,shapes:s.shapes,stats:{...s.stats,totalAll:(s.stats.totalAll||0)+s.total},flags:s.flags,daily:s.daily,settings:s.settings,lastCust:s.lastCust,goalLog:s.goalLog||[],woods:i,wood:i[i.length-1],coins:Zs("capital"),pres:{...t,order:n,pile:yn(n),due:0,fresh:!0,bonus:0}};for(let a of Object.keys(v))delete v[a];Object.assign(v,r)}function Zr(s){let e=v.shapes[s]||0,t=0;for(let n=0;n<ui.length;n++)e>=ui[n].n&&(t=n+1);return t}var oy=s=>{let e=Zr(s);return e?ui[e-1].bonus:0};function Gn(s,e,t=$e()){return mm*t.value*s.mult*(e?e.mult:1)*(1+oy(s.id))*Zs("worth")}function ly(s,e){return Math.max(0,Math.min(Ut(e),Math.floor(Number(s)||0)))}var us=s=>!s.busy&&(!s.auto||!(s.stock>0)),mi=()=>v.stations.filter(s=>s.auto).length,Cn=()=>ns[Math.min(ns.length-1,Math.max(0,v.pres.order-1))],ds=()=>v.sand.reduce((s,e)=>Math.max(s,e.tier||0),0),gi=()=>v.varnish.reduce((s,e)=>Math.max(s,e.tier||0),0),ps=()=>v.stations.reduce((s,e)=>e.auto?Math.max(s,e.cap||1):s,1),fs=()=>yt.filter(s=>s.level<=v.level),Kr=()=>gm(v.level);var _d=s=>s.sp&&Gs[s.sp]||$e(s.wood)||$e(),ms=3.2,vi=1,yd=5.4,Vn=.82,lt=1.8,Wl=.85,zm=.95,Jr=1.35,Bi=.42,Qr=.36,Gm=[[.4,.2,.26],[.36,.16,.3],[.5,.08,.36],[.46,.18,.34]],xd=14,Js=.32,eo=1.3,Vm=2.7,cy=.25,hy=.85,Qs=90,Wm=2.4,$m=.85,jm=1.2;function uy(){let s=document.createElement("canvas");s.width=128,s.height=64;let e=s.getContext("2d");e.fillStyle="#3a3633",e.fillRect(0,0,128,64);for(let n=0;n<220;n++)e.fillStyle=`rgba(255, 255, 255, ${Math.random()*.05})`,e.fillRect(Math.random()*128,Math.random()*64,2,2);e.fillStyle="#5a544e",e.fillRect(56,0,16,64),e.fillStyle="rgba(0, 0, 0, 0.35)",e.fillRect(72,0,4,64);let t=new $t(s);return t.colorSpace=mt,t.wrapS=t.wrapT=bn,t.repeat.set(Qs/jm,1),t.anisotropy=4,t}var $l=s=>s.length===3?s.slice(1):s;function wd(s,e,t,n,i={},r=0){let a=i.perRow||(s<=1?4:8),o=i.open||{},l=(d,p,g,f,m)=>{for(let _=0;_<g;_++)d.push({w:m,kind:(o[p]?_===0?"g":"h":"m")+p,i:f+_})},c=[];for(let d=0;d<e;d++)c.push({w:1,kind:"st",i:d});l(c,"st",+i.st||0,e,1);let h=[];for(let d=0;d<r;d++)h.push({w:Wl,kind:"sd",i:d});l(h,"sd",+i.sd||0,r,Wl);for(let d=0;d<t;d++)h.push({w:Wl,kind:"vn",i:d});l(h,"vn",+i.vn||0,t,Wl),n?h.push({w:zm,kind:"pr",i:0}):l(h,"pr",i.pr?1:0,0,zm);let u=[];for(let d=0;d<c.length;d+=a)u.push(c.slice(d,d+a));if(h.length){let d=f=>f.reduce((m,_)=>m+_.w,0),p=d(h),g=u[u.length-1];if(g&&d(g)+p<=a+.01)u[u.length-1]=g.concat(h);else{let f=[];for(let m of h)f.length&&d(f)+m.w>a+.5&&(u.push(f),f=[]),f.push(m);u.push(f)}}return u}var Xl=new Ji,Xm=new Gt(new w(0,1,0),-Ke);function dy(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,31);return t.addColorStop(0,"rgba(60, 35, 15, 0.55)"),t.addColorStop(.6,"rgba(60, 35, 15, 0.3)"),t.addColorStop(1,"rgba(60, 35, 15, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new $t(s)}function py(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");e.fillStyle="rgba(255, 250, 235, 0.35)",e.strokeStyle="rgba(255, 255, 255, 0.95)",e.lineWidth=7,e.setLineDash([16,11]),e.beginPath(),e.roundRect(8,8,112,112,18),e.fill(),e.stroke();let t=new $t(s);return t.colorSpace=mt,t}var jl=new de,Pn=new w,DM=new w,Kt=new w,ea=new w,Md=new Ee;function Xt(s,e=.6,t=.2){return new pt({color:s,roughness:e,metalness:t})}var ql=class{constructor(e,t){this.stage=e,this.fx=t,this.group=new nt,e.scene.add(this.group),this.machines=[],this.rects=[],this.slots=[],this.visible=!1,this.geoCache=new Map;let n=e.materials;this.mat={iron:n.iron,steel:n.steel,brass:n.brass,body:Ni(Xt("#3f6f8f",.45,.35)),accent:n.accent,green:n.green,panel:n.panel,slot:n.slot,hazard:kl(),shelf:Xt("#6b4528",.8,0),bracket:Xt("#2a1c12",.6,.3)},this.geo={bed:ct(2.9,.18,.42,.04,1),leg:ct(.28,.42,.42,.04,1),head:ct(.6,.95,.62,.07,1),tail:ct(.42,.62,.5,.06,1),wheel:new Hs(.13,.022,6,18).rotateY(Math.PI/2),hub:new ke(.035,.035,.08,8).rotateZ(Math.PI/2),spoke:new We(.02,.26,.02),knob:new Tn(.04,8,6),button:new ke(.055,.055,.04,12).rotateX(Math.PI/2),band:new We(1,1,.012),gauge:new ke(.085,.085,.04,16).rotateX(Math.PI/2),motor:new ke(.17,.17,.34,14).rotateX(Math.PI/2),plate:new We(.34,.16,.02),center:new _n(.09,.2,10),blank:new We(1,1,1),log:new ke(.5,.5,1,18).rotateZ(-Math.PI/2),tool:new _n(.06,.34,8),lamp:new Tn(.09,10,8),arrow:new _n(.22,.38,4)},this.mat.booth=Ni(Xt("#b0421f",.55,.15)),this.mat.boothIn=Xt("#f3e2c4",.9,0),this.geo.bBase=ct(2.5,.22,.7,.04,1),this.geo.bBack=new We(2.5,1.55,.08),this.geo.bSide=ct(.1,1.55,.7,.03,1),this.geo.bRoof=ct(2.6,.12,.78,.04,1),this.geo.rail=new We(2.2,.06,.06),this.geo.gun=ct(.22,.2,.2,.04,1),this.geo.nozzle=new ke(.035,.05,.14,8),this.geo.mist=new _n(.2,.42,12,1,!0),this.geo.post=ct(.12,.55,.12,.03,1),this.geo.can=new ke(.13,.13,.26,12),this.booths=[],this.mat.sander=Ni(Xt("#3f8f5a",.55,.15)),this.mat.sanderIn=Xt("#dfe8d6",.9,0),this.mat.pad=Xt("#2b2a28",.9,0),this.geo.sPost=ct(.12,1.6,.12,.03,1),this.geo.sHead=ct(.34,.24,.3,.05,1),this.geo.sPad=new ke(.2,.2,.07,14),this.geo.sRod=new We(.06,.3,.06);let i=r=>{let a=r.clone();return a.depthTest=!1,a};this.mat.sHeadTop=i(this.mat.sander),this.mat.sRodTop=i(this.mat.steel),this.mat.sPadTop=i(this.mat.pad),this.geo.sDuct=new ke(.13,.13,.5,10),this.geo.dust=new Tn(.3,10,6),this.sanders=[],this.pr=null,this.chips=[],this.chipT=0,this.geo.chip=new We(.11,.05,.08),e.renderer.localClippingEnabled=!0,this.stands=[],this.marks=[],this.holos={},this.holoMat=new pt({color:"#2f8cff",emissive:"#0a4fc0",emissiveIntensity:.6,roughness:.5,metalness:0,transparent:!0,opacity:.6,depthWrite:!1}),this._items=[],this.backZ=-6,this.beltZ=-3,this.beltItems=[],this._buildBelt(),this.group.visible=!1}_booth(e){let t=new nt,{iron:n,steel:i,booth:r,boothIn:a,brass:o}=this.mat,l=this.geo,c=new W(l.bBase,n);c.position.y=.11;let h=new W(l.bBack,a);h.position.set(0,.95,-.31);let u=new W(l.bSide,r);u.position.set(-1.2,.95,0);let d=u.clone();d.position.x=1.2;let p=new W(l.bRoof,r);p.position.set(0,1.77,0);let g=new W(l.post,n);g.position.set(-lt/2-.12,.5,0);let f=g.clone();f.position.x=lt/2+.12;let m=new W(l.center,i);m.rotation.z=-Math.PI/2,m.position.set(-lt/2-.02,Vn,0);let _=m.clone();_.rotation.z=Math.PI/2,_.position.x=lt/2+.02;let y=new W(l.rail,i);y.position.set(0,1.55,.05);let x=new Gt,M=new Gt,A=Ys({cut:1,clip:[x]}),b=Ys({cut:1,clip:[M]}),P=A.material,I=b.material,k=new W(new it,P),H=new W(new it,I);k.position.y=H.position.y=Vn;let V=new nt,N=new W(l.gun,i),$=new W(l.nozzle,o);$.position.y=-.16;let G=new Nt({color:"#d9963f",transparent:!0,opacity:.35,depthWrite:!1,side:za,fog:!1}),Z=new W(l.mist,G);Z.position.y=-.44,V.add(N,$,Z),V.position.set(-lt/2,1.42,.05);let Q=new Nt({color:"#d9963f",fog:!1}),te=new W(l.lamp,Q);te.position.set(.9,1.92,.15);let ne=Xt("#d9963f",.35,.3),me=new W(l.can,ne);return me.position.set(-.95,.35,.22),t.add(c,h,u,d,p,g,f,m,_,y,k,H,V,te,me),this._details(t,"booth"),Rn(t,[k,H,V,te,me]),this.group.add(t),{g:t,raw:k,wet:H,rawWood:A,wetWood:b,clipRaw:x,clipWet:M,gun:V,mist:Z,mistMat:G,lampMat:Q,canMat:ne,key:"",tier:-1,spin:e*.9,pop:0,front:-lt/2}}_sander(e){let t=new nt,{iron:n,steel:i,sander:r,sanderIn:a}=this.mat,o=this.geo,l=new W(o.bBase,n);l.position.y=.11;let c=new W(o.bBack,a);c.position.set(0,.95,-.31);let h=new W(o.sPost,r);h.position.set(-1.2,.95,.2);let u=h.clone();u.position.x=1.2;let d=h.clone();d.position.z=-.25;let p=u.clone();p.position.z=-.25;let g=new W(o.bRoof,r);g.position.set(0,1.77,0);let f=new W(o.sDuct,i);f.position.set(.75,2.05,-.15);let m=new W(o.post,n);m.position.set(-lt/2-.12,.5,0);let _=m.clone();_.position.x=lt/2+.12;let y=new W(o.center,i);y.rotation.z=-Math.PI/2,y.position.set(-lt/2-.02,Vn,0);let x=y.clone();x.rotation.z=Math.PI/2,x.position.x=lt/2+.02;let M=new W(o.rail,i);M.position.set(0,1.55,.05);let A=new Gt,b=new Gt,P=Ys({cut:1,clip:[A]}),I=Ys({cut:1,clip:[b]}),k=P.material,H=I.material,V=new W(new it,k),N=new W(new it,H);V.position.y=N.position.y=Vn;let $=new nt,G=new W(o.sHead,this.mat.sHeadTop),Z=new W(o.sRod,this.mat.sRodTop);Z.position.y=-.24;let Q=new W(o.sPad,this.mat.sPadTop);Q.position.y=-.4,Z.renderOrder=10,Q.renderOrder=11,G.renderOrder=12;let te=new Nt({color:"#f3e2c4",transparent:!0,opacity:.3,depthWrite:!1,fog:!1}),ne=new W(o.dust,te);ne.scale.set(1,.45,.8),ne.position.y=-.48,$.add(G,Z,Q,ne),$.position.set(-lt/2,1.42,.05);let me=new Nt({color:"#e0ad72",fog:!1}),fe=new W(o.lamp,me);fe.position.set(-.9,1.92,.15);let re=Xt("#e0ad72",.95,0),ce=new W(new We(.34,.08,.26),re);return ce.position.set(-.95,.26,.22),t.add(l,c,h,u,d,p,g,f,m,_,y,x,M,V,N,$,fe,ce),this._details(t,"sander"),Rn(t,[V,N,$,fe,ce]),this.group.add(t),{g:t,raw:V,wet:N,rawWood:P,wetWood:I,clipRaw:A,clipWet:b,gun:$,pad:Q,mist:ne,mistMat:te,lampMat:me,canMat:re,key:"",tier:-1,spin:e*.9,pop:0,dustT:0}}_press(){let e=new nt,{iron:t,steel:n,brass:i}=this.mat,r=Ni(Xt("#4f7a5a",.5,.3)),a=new W(ct(2.6,.16,.72,.04,1),t);a.position.y=.08;let o=-.78,l=new We(.07,.3,.07),c=[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].map(([be,ye])=>{let C=new W(l,t);return C.position.set(o+be,.3,ye),C}),h=new W(new ke(.42,.12,.26,16),n);h.position.set(o,Bi-.13,0);let u=new pt({color:"#cfe8f0",roughness:.1,metalness:.1,transparent:!0,opacity:.28,depthWrite:!1}),d=new W(new ke(.43,.43,Jr,18,1,!0),u);d.position.set(o,Bi+Jr/2,0);let p=new ke(.45,.45,.06,18),g=new W(p,r);g.position.set(o,Bi,0);let f=g.clone();f.position.y=Bi+Jr;let m=new W(new _n(.47,.3,18),r);m.position.set(o,Bi+Jr+.17,0);let _=Xt("#d9a45a",.9,0),y=new W(new ke(.4,.4,1,18),_);y.position.set(o,Bi,0),y.scale.y=.001;let x=new W(new We(.5,.06,.16),n);x.position.set(o+.42,Bi-.2,0),x.rotation.z=-.35;let M=.32,A=ct(.12,1.5,.16,.03,1),b=new W(A,r);b.position.set(M-.42,.91,0);let P=b.clone();P.position.x=M+.42;let I=new W(ct(1.06,.22,.34,.05,1),r);I.position.set(M,1.72,0);let k=new W(new ke(.13,.13,.32,12),n);k.position.set(M,1.95,0);let H=new W(new ke(.06,.06,1,10),n),V=Xt("#e2632f",.45,.25),N=new W(new We(.62,.14,.4),V),$=new W(ct(.72,.2,.44,.04,1),t);$.position.set(M,Qr-.1,0);let G=Xt("#d9a45a",.85,0),Z=new W(new We(1,1,1),G),Q=new W(new We(.5,.06,.46),n);Q.position.set(1.02,.2,0);let te=Xt("#8a5a32",.7,0),ne=[0,1,2].map(()=>new W(this.geo.blank,te)),me=new W(this.geo.blank,te),fe=new Nt({color:"#7dff9a",fog:!1}),re=new W(this.geo.lamp,fe);re.position.set(M+.38,1.9,.12);let ce=new W(this.geo.plate,i);ce.position.set(M,1.72,.18),e.add(a,...c,h,d,g,f,m,y,x,b,P,I,k,H,N,$,Z,Q,...ne,me,re,ce);let xe=new W(this.geo.band,this.mat.hazard);return xe.scale.set(.68,.08,1),xe.position.set(M,Qr-.1,.225),e.add(xe),as(e,n,[[M-.44,1.72],[M+.44,1.72]],.17,.03),Rn(e,[d,y,H,N,Z,...ne,me,re]),this.group.add(e),{g:e,fill:y,fillMat:_,rod:H,ram:N,block:Z,blockMat:G,pile:ne,drop:me,prodMat:te,lampMat:fe,px:M,sx:o,key:"",tier:-1,wood:"",pop:0,dropT:1,prodPop:0}}_details(e,t){let{steel:n,accent:i,green:r,panel:a,slot:o,hazard:l,iron:c}=this.mat,h=this.geo,u=(d,p,g,f,m,_=1,y=1,x=1)=>{let M=new W(d,p);return M.position.set(g,f,m),M.scale.set(_,y,x),e.add(M),M};if(t==="lathe"){u(h.button,i,-1.32,1.1,.32),u(h.button,r,-1.12,1.1,.32,.7,.7,1),as(e,n,[[-1.46,1.3],[-.98,1.3],[-1.46,.5],[-.98,.5]],.31,.025),u(h.motor,c,-1.22,.62,-.42),u(h.wheel,n,1.53,.76,0),u(h.hub,n,1.51,.76,0);for(let d=0;d<3;d++)u(h.spoke,n,1.53,.76,0).rotation.x=d/3*Math.PI;u(h.knob,i,1.6,.89,0);for(let d of[-1.2,1.2])u(h.band,l,d,.2,.216,.24,.1,1)}else u(h.band,l,0,.11,.356,2.3,.1,1),as(e,n,[[-1.16,.11],[1.16,.11]],.35,.03),t==="booth"?(u(h.gauge,o,1.2,1.25,.37),u(h.gauge,a,1.2,1.25,.39,.8,.8,.5)):(u(ct(.2,.26,.1,.03,1),a,-1.2,1.1,.3),u(h.button,i,-1.2,1.12,.36,.8,.8,1))}_machine(e){let t=new nt,{iron:n,steel:i,brass:r,body:a}=this.mat,o=this.geo,l=new W(o.bed,n);l.position.y=.33;let c=new W(o.leg,n);c.position.set(-1.2,.21,0);let h=c.clone();h.position.x=1.2;let u=new W(o.head,a);u.position.set(-1.22,.9,0);let d=new W(o.plate,r);d.position.set(-1.22,.7,.32);let p=new W(o.tail,a);p.position.set(1.28,.73,0);let g=new W(o.center,i);g.rotation.z=-Math.PI/2,g.position.set(-lt/2-.08,Vn,0);let f=g.clone();f.rotation.z=Math.PI/2,f.position.x=lt/2+.08;let m=Ys({cut:1}),_=Ys({cut:0}),y=m.material,x=_.material,M=new W(new it,y);M.position.set(0,Vn,0);let A=new W(o.log,x);A.position.y=Vn;let b=new W(o.tool,i),P=new Nt({color:"#ffd23f",fog:!1}),I=new W(o.lamp,P);I.position.set(-1.22,1.45,.12);let k=new Nt({color:"#ffd23f",fog:!1,transparent:!0}),H=new W(o.arrow,k);return H.rotation.z=Math.PI,H.rotation.y=Math.PI/4,H.position.set(0,2,0),t.add(l,c,h,u,d,p,g,f,M,A,b,I,H),this._details(t,"lathe"),Rn(t,[M,A,b,I,H]),this.group.add(t),{g:t,turned:M,blank:A,tool:b,lamp:I,lampMat:P,arrow:H,arrowMat:k,wood:m,blankWood:_,key:"",radius:.4,k:1,spin:e*1.3,pop:0}}_turnedGeo(e){let t=this.geoCache.get(e.id);if(t)return t;let n=lt/e.len,i=[],r=34;for(let a=0;a<=r;a++){let o=a/r,l=e.profile(o);l>=un&&(l=1),i.push(new de(Math.max(.02,l*n),o*lt-lt/2))}return i.unshift(new de(0,i[0].y)),i.push(new de(0,i[i.length-1].y)),t=new Br(i,18),t.rotateZ(-Math.PI/2),this.geoCache.set(e.id,t),t}layout(e,t,n,i=!1,r={},a=0){let o=this.stage,l=o.vw,c=o.vh,h=wd(l/c,t,n,i,r,a),u=[l,c,e.top,e.shelfTop,e.topSide,e.cutX,e.left,e.right,e.bottom,e.bench?e.bench.left:"",o.camDistTarget.toFixed(2),Math.round(o.offTX),Math.round(o.offTY),h.map(f=>f.map(m=>m.kind+m.i).join(",")).join("|")].join(";");u!==this._key&&(this._key=u,this._computeLayout(h,e));let d=this._items;for(let f of d)f.m=f.kind==="st"?this.machines[f.i]:f.kind==="sd"?this.sanders[f.i]:f.kind==="vn"?this.booths[f.i]:f.kind==="pr"?this.pr:null;let p=0,g=0;for(let f of d)if(f.m){let m=f.s*(f.w<1?.95:1);for(f.m.g.visible=!0,f.m.g.position.set(f.x,Ke+vi*f.s,f.z),f.m.g.rotation.set(0,0,0),f.m.g.scale.setScalar(m*(1+f.m.pop*.18)),f.m.scale=m;this.stands.length<=p;)this.stands.push(this._stand());let _=this.stands[p++];_.visible=!0,_.position.set(f.x,Ke,f.z),_.scale.set(f.s*f.w,f.s,f.s)}else{if(f.kind[0]!=="g")continue;for(;this.marks.length<=g;)this.marks.push(this._mark());let m=this.marks[g++];m.visible=!0,m.position.set(f.x,Ke+.02,f.z),m.scale.set(f.s*f.w*ms*1.02,1,f.s*yd*.62);let _=this._holo(f.kind,f.i);_.used=!0,_.g.visible=_.stand.visible=!0,_.g.position.set(f.x,Ke+vi*f.s,f.z),_.g.scale.setScalar(f.s*(f.w<1?.95:1)),_.stand.position.set(f.x,Ke,f.z),_.stand.scale.set(f.s*f.w,f.s,f.s)}for(let f of Object.values(this.holos))f.used||(f.g.visible=f.stand.visible=!1),f.used=!1;for(let f=p;f<this.stands.length;f++)this.stands[f].visible=!1;for(let f=g;f<this.marks.length;f++)this.marks[f].visible=!1;for(let f of this.machines)d.some(m=>m.m===f)||(f.g.visible=!1);for(let f of this.booths)d.some(m=>m.m===f)||(f.g.visible=!1);for(let f of this.sanders)d.some(m=>m.m===f)||(f.g.visible=!1);return this._project(),d.length>0}_computeLayout(e,t){let{items:n}=this.solve(e,t);this._items=n,this.beltZ=this.frame.beltZ,this.belt.position.set(0,Ke,this.beltZ),this.backZ=this.frame.pileZ}_frame(e,t,n){let i=this.stage.vw,r=this.stage.vh,a=`${i}x${r}`;if(this.frame&&this.frame.key===a&&!e.settle)return this.frame;let o=(e.left+i-e.right)/2,l=(p,g)=>(jl.set(o/i*2-1,-(p/r)*2+1),Xl.setFromCamera(jl,t),Xl.ray.intersectPlane(Xm,Pn)?Pn.z:g),c=Math.min(n(0,1.4,-.9).y,n(0,1.2,-.4).y,n(0,os+.1,qs).y),h=Math.min(l(c-4,-2.5),-2.5),u=e.topSide??e.shelfTop??e.top,d=Math.min(l(u+xd,h-Vm-4),h-Vm-4);return this.frame={key:a,z0:h,beltZ:h+cy,zRows:h-hy,pileZ:d},this.frame}solve(e,t){let n=this.stage,i=n.settledCamera(),r=n.vw,a=n.vh,o=(P,I,k)=>(Kt.set(P,I,k).project(i),{x:(Kt.x*.5+.5)*r,y:(-Kt.y*.5+.5)*a}),l=t.bench,c=l?(l.left+l.right)/2:(t.left+r-t.right)/2,h=-6,u=0;l&&(jl.set(c/r*2-1,-((l.bottom-6)/a)*2+1),Xl.setFromCamera(jl,i),h=-2.5,Xl.ray.intersectPlane(Xm,Pn)&&(h=Pn.z,u=Pn.x));let d=this._frame(t,i,o);l||(h=d.z0);let p=(l?l.top:t.shelfTop??t.top)+xd,g=!l&&t.cutX!=null&&t.topSide!=null?t.cutX-8:null,f=g!=null?t.topSide+xd:p,m=l?l.left:t.left+6,_=l?l.right:r-t.right-6,y=l?h:d.zRows,x=d.pileZ+.3,M=P=>{let I=[],k=yd*P;for(let H=0;H<e.length;H++){let V=y-k*(H+.5);if(!l&&V-k*.32<x)return null;let N=e[H].reduce((fe,re)=>fe+re.w,0),$=ms*P*1.12,G=o(u,Ke,V),Z=o(u+1,Ke,V),Q=fe=>{let re=u+(fe-G.x)/(Z.x-G.x),ce=re-N*$/2;return{xr:re,x:ce,a:o(ce,Ke,V+k*.3),b:o(ce+N*$,Ke,V+k*.3),top:o(re,Ke+(vi+2.15)*P,V).y}},te=Q(c);if(te.top<p&&(g==null||(te=Q((m+g)/2),te.top<f||te.b.x>g)))return null;let ne=te.xr,me=te.x;if(te.a.x<m||te.b.x>_)return null;for(let fe of e[H])I.push({kind:fe.kind,i:fe.i,w:fe.w,s:P,x:me+fe.w*$/2,z:V,h:$l(fe.kind)==="vn"||$l(fe.kind)==="sd"?1.95:$l(fe.kind)==="pr"?2.15:1.55}),me+=fe.w*$}return I},A=[];if(e.length){let P=.12,I=1.15;if(M(I))A=M(I);else{for(let k=0;k<16;k++){let H=(P+I)/2;M(H)?P=H:I=H}A=M(P)||[]}}let b=0;if(A.length){let P=A[0],I=ms*P.s*1.12/2;b=o(P.x+I,Ke,P.z).x-o(P.x-I,Ke,P.z).x}return{items:A,z0:h,px:b}}_project(){let e=this.stage,t=e.camera;t.updateMatrixWorld();let n=e.vw,i=e.vh,r=(a,o,l)=>(Kt.set(a,o,l).project(t),[(Kt.x*.5+.5)*n,(-Kt.y*.5+.5)*i]);this.slots.length=0,this.rects.length=0;for(let a of this._items){let o=a.w*ms*a.s/2,l=Ke+(vi+a.h)*a.s,[c,h]=r(a.x-o,Ke+vi*a.s,a.z),[u]=r(a.x+o,Ke+vi*a.s,a.z),[d,p]=r(a.x,l,a.z),[,g]=r(a.x,Ke,a.z+yd*a.s*.4),[f,m]=r(a.x,Ke+(vi+a.h*.45)*a.s,a.z),_={kind:a.kind,i:a.i,x:c,y:p,w:Math.max(10,u-c),h:Math.max(10,Math.max(g,h)-p),cx:d,top:p,mx:f,my:m};this.slots.push(_),a.kind==="st"&&this.rects.push({i:a.i,x:_.x,y:_.y,w:_.w,h:_.h})}}_stand(){if(!this._standTpl){let t=new nt,n=Xt("#c48a52",.75,0),i=Xt("#8a5a32",.8,0),r=new W(ct(ms*1.02,.16,1.35,.04,1),n);r.position.y=vi-.08,t.add(r);let a=new We(.16,vi-.16,.16);for(let c of[-1,1])for(let h of[-1,1]){let u=new W(a,i);u.position.set(c*(ms*.5-.18),(vi-.16)/2,h*.5),t.add(u)}let o=new W(ct(ms*.9,.08,1,.03,1),i);o.position.y=.22,t.add(o);let l=new W(new En(ms*1.25,1.7),new Nt({map:dy(),transparent:!0,depthWrite:!1,opacity:.55}));l.rotation.x=-Math.PI/2,l.position.y=.015,t.add(l),this._standTpl=Rn(t,[l])}let e=this._standTpl.clone();return this.group.add(e),e}_holo(e,t=0){let n=$l(e),i=n+t,r=this.holos[i];if(r)return r;let a=n==="st"?this._machine(0):n==="sd"?this._sander(0):n==="vn"?this._booth(0):this._press(),o=this._stand();for(let l of[a.g,o])l.traverse(c=>{c.isMesh&&(c.material=Array.isArray(c.material)?c.material.map(()=>this.holoMat):this.holoMat,c.castShadow=c.receiveShadow=!1,c.renderOrder=2)});a.arrow&&(a.arrow.visible=!1),a.blank&&(a.blank.visible=!1),a.tool&&(a.tool.visible=!1),a.raw&&(a.raw.visible=a.wet.visible=!1),a.gun&&(a.gun.visible=!1);for(let l of["fill","rod","ram","block","drop"])a[l]&&n==="pr"&&(a[l].visible=!1);if(n==="pr"&&a.pile)for(let l of a.pile)l.visible=!1;return r={g:a.g,stand:o,used:!1},this.holos[i]=r,r}_mark(){this._markMat||(this._markMat=new Nt({map:py(),transparent:!0,depthWrite:!1,fog:!1}),this._markGeo=new En(1,1),this._markGeo.rotateX(-Math.PI/2));let e=new W(this._markGeo,this._markMat);return this.group.add(e),e}slotAt(e,t){if(!this.visible)return null;for(let n of this.slots)if(e>=n.x&&e<=n.x+n.w&&t>=n.y-10&&t<=n.y+n.h)return n;return null}update(e,t,n,i,r=[],a=null,o=null,l={},c=[]){for(;this.machines.length<n.length;)this.machines.push(this._machine(this.machines.length));for(;this.sanders.length<c.length;)this.sanders.push(this._sander(this.sanders.length));for(;this.booths.length<r.length;)this.booths.push(this._booth(this.booths.length));a&&!this.pr&&(this.pr=this._press()),this.pr&&(this.pr.g.visible=!1);let h=this.layout(i,n.length,r.length,!!a,l,c.length);this.group.visible=h,this.visible=h,this._updateChips(e),this._updateBelt(e),h&&(this.holoMat.opacity=.55+Math.sin(t*3)*.12,a&&this.pr&&this.pr.g.visible&&this._updatePress(this.pr,a,o,e,t),n.forEach((u,d)=>{let p=this.machines[d];p.pop=Math.max(0,p.pop-e*3);let g=u.busy?`b|${u.shape}|${u.wood}`:us(u)?"idle":"wait";if(g!==p.key){let _=p.key.startsWith("b|");if(p.key=g,u.busy){let y=yt.find(M=>M.id===u.shape)||yt[0],x=_d(u);p.turned.geometry=this._turnedGeo(y),p.radius=lt/y.len,p.k=y.len/lt,p.wood.setWood(x),p.wood.setScale(p.k),p.blankWood.setWood(x,p.wood)}else _&&(p.pop=1,this.fx.sparksAt(p.g.position,10,"#ffe7a0",1.6,2,.45),p.g.visible&&p.turned.geometry.attributes.position&&(p.turned.getWorldPosition(Kt),this.toBelt(p.turned.geometry,p.wood.snapshot(),Kt,p.scale||.5)))}let f=u.busy;if(p.turned.visible=f||p.pop>0,p.blank.visible=f,p.tool.visible=f,f){let _=Le(1-u.left/Math.max(.01,u.dur),0,1),y=-lt/2+lt*_,x=lt/2-y,M=p.radius*2*dn;p.blank.scale.set(Math.max(.001,x),M,M),p.blank.position.x=y+x/2,p.blankWood.setScale(x*p.k,M*p.k,M*p.k,p.blank.position.x*p.k),p.blank.rotation.x=p.spin,p.tool.position.set(y,Vn-p.radius-.18+Math.sin(t*60+d)*.01,.22),p.spin+=e*14,p.turned.rotation.x=p.spin}let m=us(u);p.lampMat.color.set(f?u.auto?"#b69cff":"#7dff9a":m?t*2%1<.5?"#ffd23f":"#6a5420":"#b69cff"),p.arrow.visible=!1,m&&(p.arrow.position.y=2+Math.abs(Math.sin(t*4+d))*.35,p.arrow.rotation.y=Math.PI/4+t*1.5)}),c.forEach((u,d)=>this._updateSander(this.sanders[d],u,e,t,d)),r.forEach((u,d)=>this._updateBooth(this.booths[d],u,e,t,d)))}upgradeFx(e,t){let n=e==="st"?this.machines[t]:e==="sd"?this.sanders[t]:e==="vn"?this.booths[t]:this.pr;!n||!n.g.visible||(n.pop=1,this.fx.sparksAt(n.g.position,14,"#7dff9a",1.6,2,.45))}_updateBooth(e,t,n,i,r){e.pop=Math.max(0,e.pop-n*3);let a=Ft[t.tier]||Ft[0];e.tier!==t.tier&&(e.tier>=0&&(e.pop=1,this.fx.sparksAt(e.g.position,16,a.col,1.8,2,.5)),e.tier=t.tier,e.mistMat.color.set(a.col),e.lampMat.color.set(a.col),e.canMat.color.set(a.col),e.key="");let o=t.busy?`b|${t.shape}|${t.wood}|${t.sp||""}`:"idle";if(o!==e.key){let h=e.key.startsWith("b|");if(e.key=o,t.busy){let u=yt.find(f=>f.id===t.shape)||yt[0],d=_d(t),p=this._turnedGeo(u);e.raw.geometry=p,e.wet.geometry=p;let g=u.len/lt;e.rawWood.setWood(d),e.rawWood.setScale(g),e.rawWood.uniforms.uShade.value.setRGB(1.04,1.03,1),e.wetWood.setWood(d,e.rawWood),e.wetWood.setScale(g),e.wetWood.uniforms.uShade.value.setScalar(.84).lerp(Md.set(a.col),a.tint*.6),e.wetWood.uniforms.uPolish.value=.35+a.gloss*.65,a.id==="gold"&&(e.wetWood.uniforms.uMetal.value=.55)}else h&&(e.pop=1,this.fx.sparksAt(e.g.position,12,a.col,1.6,2,.45),e.g.visible&&e.wet.geometry.attributes.position&&(e.wet.getWorldPosition(Kt),this.toBelt(e.wet.geometry,e.wetWood.snapshot(),Kt,e.scale||.5)))}let l=!!t.busy;e.raw.visible=l||e.pop>0,e.wet.visible=l||e.pop>0,e.mist.visible=l;let c=lt/2+.05;if(l){let h=Le(1-t.left/Math.max(.01,t.dur),0,1);c=-lt/2+lt*h,e.spin+=n*3,e.mistMat.opacity=.25+Math.random()*.15,e.gun.position.x=c,e.gun.position.y=1.42+Math.sin(i*40+r)*.008}else e.gun.position.x+=(-lt/2-.1-e.gun.position.x)*Math.min(1,n*4);e.raw.rotation.x=e.wet.rotation.x=e.spin,e.g.updateMatrixWorld(),ea.set(1,0,0).transformDirection(e.g.matrixWorld),e.g.localToWorld(Pn.set(c,Vn,0)),e.clipWet.setFromNormalAndCoplanarPoint(Kt.copy(ea).negate(),Pn),e.clipRaw.setFromNormalAndCoplanarPoint(ea,Pn)}_updateSander(e,t,n,i,r){e.pop=Math.max(0,e.pop-n*3);let a=pn[t.tier]||pn[0];e.tier!==t.tier&&(e.tier>=0&&(e.pop=1,this.fx.sparksAt(e.g.position,16,a.col,1.8,2,.5)),e.tier=t.tier,e.lampMat.color.set(a.col),e.canMat.color.set(a.col),e.key="");let o=t.busy?`b|${t.shape}|${t.wood}|${t.sp||""}`:"idle";if(o!==e.key){let h=e.key.startsWith("b|");if(e.key=o,t.busy){let u=yt.find(f=>f.id===t.shape)||yt[0],d=_d(t),p=this._turnedGeo(u);e.raw.geometry=p,e.wet.geometry=p;let g=u.len/lt;e.rawWood.setWood(d),e.rawWood.setScale(g),e.rawWood.uniforms.uShade.value.setRGB(.9,.88,.86),e.rawWood.uniforms.uRough.value=Math.min(1,d.rough+.25),e.wetWood.setWood(d,e.rawWood),e.wetWood.setScale(g),e.wetWood.uniforms.uShade.value.setScalar(1.04+t.tier*.015),e.wetWood.uniforms.uPolish.value=.1+t.tier*.08}else h&&(e.pop=1,this.fx.sparksAt(e.g.position,12,"#f3e2c4",1.4,1.5,.45),e.hopped?e.hopped=!1:e.g.visible&&e.wet.geometry.attributes.position&&(e.wet.getWorldPosition(Kt),this.toBelt(e.wet.geometry,e.wetWood.snapshot(),Kt,e.scale||.5)))}let l=!!t.busy;e.raw.visible=l||e.pop>0,e.wet.visible=l||e.pop>0,e.mist.visible=l;let c=lt/2+.05;if(l){let h=Le(1-t.left/Math.max(.01,t.dur),0,1);c=-lt/2+lt*h,e.spin+=n*6,e.pad.rotation.y+=n*30,e.mistMat.opacity=.18+Math.random()*.16,e.mist.scale.set(.9+Math.random()*.3,.4+Math.random()*.15,.8),e.gun.position.x=c,e.gun.position.y=1.42+Math.sin(i*55+r)*.012,e.dustT-=n,e.dustT<=0&&e.g.visible&&(e.dustT=.18,e.g.localToWorld(Pn.set(c,Vn+.25,.1)),this.fx.sparksAt(Pn,2,"#f6e8cf",.8,-.4,.6))}else e.gun.position.x+=(-lt/2-.1-e.gun.position.x)*Math.min(1,n*4);e.raw.rotation.x=e.wet.rotation.x=e.spin,e.g.updateMatrixWorld(),ea.set(1,0,0).transformDirection(e.g.matrixWorld),e.g.localToWorld(Pn.set(c,Vn,0)),e.clipWet.setFromNormalAndCoplanarPoint(Kt.copy(ea).negate(),Pn),e.clipRaw.setFromNormalAndCoplanarPoint(ea,Pn)}_updatePress(e,t,n,i,r){e.pop=Math.max(0,e.pop-i*3);let a=Bt[t.tier]||Bt[0],o=Gm[t.tier]||Gm[0];e.tier!==t.tier&&(e.tier>=0&&(e.pop=1,this.fx.sparksAt(e.g.position,16,a.col,1.8,2,.5)),e.tier=t.tier,e.prodMat.color.set(a.col),e.pile.forEach((_,y)=>{_.scale.set(o[0],o[1],o[2]),_.position.set(1.02+(y===2?.02:0),.23+o[1]*(y+.5),y===1?.03:0),_.rotation.y=(y-1)*.12}),e.drop.scale.set(o[0],o[1],o[2]));let l=Le((n?n.n:0)/An,0,1),c=Math.max(.001,Jr*l);if(e.fill.scale.y+=(c-e.fill.scale.y)*Math.min(1,i*6),e.fill.position.y=Bi+e.fill.scale.y/2,e.fill.visible=l>.002,n&&n.w!==e.wood){e.wood=n.w;let _=$e(n.w)||$e();e.fillMat.color.set(_.colA).lerp(Md.set(_.colB),.35)}let h=!!t.busy,u=h?Le(1-t.left/Math.max(.01,t.dur),0,1):0,d=h?.4-.26*Math.min(1,u*1.15):0;e.block.visible=h,h&&(e.block.scale.set(.5,d,.34),e.block.position.set(e.px,Qr+d/2,0),e.blockMat.color.set(e.fillMat.color).lerp(Md.set(a.col),u*u));let p=h?Qr+d+.07+Math.sin(r*50)*.004:1.3;e.ram.position.set(e.px,e.ram.position.y+(p-e.ram.position.y)*Math.min(1,i*(h?30:5)),0);let f=Math.max(.05,1.8-e.ram.position.y);if(e.rod.scale.y=f,e.rod.position.set(e.px,e.ram.position.y+f/2,0),e.dropT=Math.min(1,e.dropT+i*2.2),e.drop.visible=e.dropT<1,e.drop.visible){let _=e.dropT;e.drop.position.set(e.px+(1.02-e.px)*_,Qr+o[1]/2+Math.sin(_*Math.PI)*.3+(.23+o[1]*3-Qr)*_,0),e.drop.rotation.z=-_*Math.PI*.5}let m=n&&n.n>=An-.5;e.lampMat.color.set(m?r*2%1<.5?"#ff4a3a":"#5a1a14":h?"#7dff9a":"#6a5420")}pressPop(e=!1){let t=this.pr;t&&(t.dropT=0,e?t.pop=1:this.visible&&t.g.visible&&this.fx.sparksAt(t.g.position,6,"#ffe7a0",1.2,1.6,.35))}chipsTo(e,t){let n=this.pr;if(!n||!this.visible||!n.g.visible)return;let i=performance.now();if(i-this.chipT<90)return;this.chipT=i;let r=new w,a=e>=0?this.machines[e]:null;a&&a.g.visible?a.g.localToWorld(r.set(0,Vn+.4,0)):this.stage.rig.localToWorld(r.set(le(-1.5,1.5),.6,0));let o=n.g.localToWorld(new w(n.sx,Bi+Jr+.3,0)),l=(n.scale||.3)*1.2;for(let c=0;c<7;c++){let h=this.chips.find(u=>!u.on);if(!h){if(this.chips.length>=48)return;let u=new pt({color:"#d9a45a",roughness:.8,metalness:0}),d=new W(this.geo.chip,u);this.stage.scene.add(d),h={mesh:d,mat:u,a:new w,b:new w,c:new w,on:!1},this.chips.push(h)}h.on=!0,h.t=-c*.05,h.dur=.7+Math.random()*.25,h.a.copy(r).add(Kt.set(le(-.3,.3),le(-.1,.2),le(-.2,.2)).multiplyScalar(e>=0?l*2:1)),h.c.copy(o).add(Kt.set(le(-.1,.1),0,le(-.1,.1)).multiplyScalar(l*2)),h.b.copy(h.a).lerp(h.c,.5),h.b.y=Math.max(h.a.y,h.c.y)+le(.6,1.4)*(e>=0?l*3:1.5),h.spin=le(8,18),h.mat.color.set(t[c%2]),h.mesh.scale.setScalar(e>=0?l:Math.max(l,.6)),h.mesh.visible=!1}}_updateChips(e){for(let t of this.chips){if(!t.on||(t.t+=e,t.t<0))continue;let n=t.t/t.dur;if(n>=1||!this.visible){t.on=!1,t.mesh.visible=!1,n>=1&&this.pr&&(this.pr.pop=Math.max(this.pr.pop,.12));continue}let i=1-n;t.mesh.visible=!0,t.mesh.position.set(i*i*t.a.x+2*i*n*t.b.x+n*n*t.c.x,i*i*t.a.y+2*i*n*t.b.y+n*n*t.c.y,i*i*t.a.z+2*i*n*t.b.z+n*n*t.c.z),t.mesh.rotation.x+=e*t.spin,t.mesh.rotation.y+=e*t.spin*.7}}_buildBelt(){let e=new nt,t=new nt,n=Xt("#e2a419",.5,.35),i=Xt("#4a4f55",.55,.45);for(let c of[-1,1]){let h=new W(new We(Qs,.3,.14),n);h.position.set(0,Js-.04,c*(eo/2+.07)),t.add(h)}let r=new W(new We(Qs,.22,eo),i);r.position.y=Js-.24,t.add(r);let a=new We(.18,Math.max(.05,Js-.3),.18);for(let c=-Qs/2+1;Js>.6&&c<=Qs/2;c+=3.6)for(let h of[-1,1]){let u=new W(a,i);u.position.set(c,(Js-.3)/2,h*(eo/2-.1)),t.add(u)}e.add(Rn(t)),this.beltTex=uy();let o=new W(new We(Qs,.06,eo),new pt({map:this.beltTex,roughness:.9,metalness:0}));o.position.y=Js-.03,e.add(o);let l=new W(new En(Qs,eo+1.1),new Nt({color:"#3c2a1a",transparent:!0,opacity:.16,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l),this.belt=e,this.stage.scene.add(e)}toBelt(e,t,n,i=1){let r=this._beltItem(e,t,n,i);r.ownMat=!0}_beltItem(e,t,n,i){let r=this.beltItems.find(o=>!o.on);r||(this.beltItems.length>=36?r=this.beltItems.reduce((o,l)=>o.t>l.t?o:l):(r={mesh:new W(e,t),a:new w,b:new w,c:new w},this.stage.scene.add(r.mesh),this.beltItems.push(r))),this._landNow(r),this._freeOwn(r),r.mesh.geometry=e,r.mesh.material=t,r.into=!1,r.s1=$m,r.unit=1,r.rx0=0,r.on=!0,r.t=0,r.dur=.55,r.s0=i,r.a.copy(n);let a=Ke+Js+.32;return r.c.set(n.x+.6,a,this.beltZ),r.b.set((r.a.x+r.c.x)/2,Math.max(r.a.y,a)+1.6,(r.a.z+r.c.z)/2),r.spin=le(-.3,.3),r.mesh.rotation.set(0,0,0),r.mesh.scale.setScalar(i),r.mesh.position.copy(n),r.mesh.visible=!0,r}_landNow(e){let t=e.onLand;e.onLand=null,t&&t()}_slot(e,t){let n=e==="sd"?this.sanders[t]:this.booths[t];return!this.visible||!n||!n.g.visible?null:(n.g.updateMatrixWorld(),{m:n,pos:n.raw.getWorldPosition(new w),s:n.scale||.5})}_aim(e,t,n){e.c.copy(t.pos),e.b.set((e.a.x+e.c.x)/2,Math.max(e.a.y,e.c.y)+1.6,(e.a.z+e.c.z)/2),e.s1=t.s,e.spin=0,e.into=!0,e.onLand=n}pieceToMachine(e,t,n,i,r,a,o,l){let c=this._slot(a,o);return c?(this._aim(this.pieceToBelt(e,t,n,i,r),c,l),!0):(e.dispose(),t.dispose(),!1)}hop(e,t,n){let i=this.sanders[e],r=this._slot("vn",t);if(!r||!i||!i.g.visible||!i.wet.geometry.attributes.position)return!1;i.wet.getWorldPosition(Kt);let a=this._beltItem(i.wet.geometry,i.wetWood.snapshot(),Kt,i.scale||.5);return a.ownMat=!0,this._aim(a,r,n),i.hopped=!0,!0}_freeOwn(e){e.own&&e.mesh.geometry.dispose(),(e.own||e.ownMat)&&e.mesh.material.dispose(),e.own=!1,e.ownMat=!1}pieceToBelt(e,t,n,i,r=0){let a=this._beltItem(e,t,n,i/lt);return a.own=!0,a.unit=lt/i,a.rx0=r,a.mesh.rotation.x=r,a.mesh.scale.setScalar(1),a}_updateBelt(e){this.beltTex.offset.x-=Wm*e/jm,this.beltTex.offset.x<-1e3&&(this.beltTex.offset.x+=1e3);for(let t of this.beltItems){if(!t.on)continue;t.t+=e;let n=t.mesh;if(t.t<t.dur){let i=t.t/t.dur,r=1-i;n.position.set(r*r*t.a.x+2*r*i*t.b.x+i*i*t.c.x,r*r*t.a.y+2*r*i*t.b.y+i*i*t.c.y,r*r*t.a.z+2*r*i*t.b.z+i*i*t.c.z),n.scale.setScalar((t.s0+(t.s1-t.s0)*i)*t.unit),n.rotation.y=t.spin*i,n.rotation.x=t.rx0+i*Math.PI*2}else t.into?(t.on=!1,n.visible=!1,this._landNow(t),this._freeOwn(t)):(n.scale.setScalar($m*t.unit),n.rotation.x=t.rx0,n.position.set(n.position.x+Wm*e,t.c.y,this.beltZ),n.position.x>30&&(t.on=!1,n.visible=!1,this._freeOwn(t)))}}hit(e,t){if(!this.visible)return-1;for(let n=0;n<this.rects.length;n++){let i=this.rects[n];if(e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h)return i.i}return-1}};var ta=1.5,bd=2,Sd=-5.3,qm=34,fy=Ke+ta/2,my=30,Ym=.018,Yl=Ke+3;function gy(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#f4ead8",t.fillRect(0,0,128,128);let n=128*le(.38,.62),i=128*le(.38,.62);for(let o=4;o<128*.95;o+=le(5,9))t.strokeStyle=`rgba(120, 72, 34, ${le(.22,.42)})`,t.lineWidth=le(1.2,2.6),t.beginPath(),t.ellipse(n,i,o,o*le(.92,1.05),le(0,3),0,Math.PI*2),t.stroke();t.fillStyle="rgba(90, 50, 20, 0.55)",t.beginPath(),t.arc(n,i,2.5,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(70, 40, 18, 0.45)",t.lineWidth=1.4;for(let o=0;o<2;o++){let l=le(0,Math.PI*2);t.beginPath(),t.moveTo(n+Math.cos(l)*6,i+Math.sin(l)*6),t.lineTo(n+Math.cos(l)*le(26,44),i+Math.sin(l)*le(26,44)),t.stroke()}t.globalAlpha=.08;for(let o=0;o<128;o+=3)t.fillStyle=o%6?"#000":"#fff",t.fillRect(0,o,128,1);let r=t.createRadialGradient(128/2,128/2,128*.3,128/2,128/2,128*.5);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(60,30,10,0.3)"),t.globalAlpha=1,t.fillStyle=r,t.fillRect(0,0,128,128),t.strokeStyle="rgba(52, 34, 22, 0.95)",t.lineWidth=128*.09,t.beginPath(),t.arc(128/2,128/2,128/2-128*.045,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(30, 18, 10, 0.6)",t.lineWidth=1.5,t.beginPath(),t.arc(128/2,128/2,128/2-128*.09,0,Math.PI*2),t.stroke();let a=new $t(e);return a.colorSpace=mt,a.anisotropy=2,a}function vy(){let t=document.createElement("canvas");t.width=64,t.height=64;let n=t.getContext("2d");n.fillStyle="#d8d8d8",n.fillRect(0,0,64,64);for(let r=0;r<64;r+=le(3,6)){n.fillStyle=`rgba(0, 0, 0, ${le(.35,.65)})`;let a=0;for(;a<64;){let o=le(8,26);n.fillRect(r+le(-.8,.8),a,le(1,2.2),o),a+=o+le(1,5)}}let i=new $t(t);return i.colorSpace=mt,i.wrapS=i.wrapT=bn,i}var Zl=class{constructor(e){this.stage=e;let t=new ke(ta/2,ta/2,bd,12,1,!1);t.rotateX(Math.PI/2);let n=t.groups;t.clearGroups(),t.addGroup(n[0].start,n[0].count,0),t.addGroup(n[1].start,n[1].count,1);let i=vy();this.sideMat=new pt({color:"#7a5a40",map:i,bumpMap:i,bumpScale:6,roughness:.95,metalness:0}),this.endMat=new pt({color:"#f2d49c",map:gy(),roughness:.85,metalness:0});let r=[],a=ta*1.01,o=ta*.88;for(let p=0;p<2;p++){let g=0;for(let f=fy;f<my;f+=o,g++){let m=(g+p)%2*a*.5;for(let _=-qm-m;_<qm;_+=a){let y=_+le(-.06,.06),x=f+le(-.05,.05);r.push({x:y,y:x,z:Sd-bd/2-p*bd*.75+le(-.3,.3),rz:Math.floor(le(0,4))*Math.PI/2+le(-.12,.12),rx:le(-.1,.1),ry:le(-.14,.14),s:le(.84,1),tint:le(.34,.55)*(p?.6:1),e:x+Ym*y*y+le(-.35,.35)-p*.25})}}}r.sort((p,g)=>p.e-g.e),this.items=r,this.e=r.map(p=>p.e);let l=new Ur(t,[this.sideMat,this.endMat],r.length),c=new Fe,h=new Sn,u=new Nn,d=new Ee;r.forEach((p,g)=>{u.set(p.rx,p.ry,p.rz),h.setFromEuler(u),c.compose(new w(p.x,p.y,p.z),h,new w(p.s,p.s,1)),l.setMatrixAt(g,c),l.setColorAt(g,d.setScalar(p.tint)),p.m=c.clone()}),l.instanceMatrix.setUsage(yl),l.count=0,l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.updateMatrix(),e.scene.add(l),this.mesh=l,this.frac=1,this.shown=0,this.ready=!1,this._tmp=new Fe,this._s=new w,this._p=new w,this._q=new Sn,this._ray=new Ji,this._plane=new Gt(new w(0,0,1),-Sd),this._hit=new w,this._ndc=new de}setDepth(e){this._z!==e&&(this._z=e,this.mesh.position.z=e-Sd,this.mesh.updateMatrix(),this._plane.constant=-e)}setWood(e){this.endMat.color.set(e.colA),e.bark?this.sideMat.color.set(e.bark[0]).lerp(new Ee(e.bark[1]),.2):this.sideMat.color.set(e.colA).lerp(new Ee(e.colB),.45)}set(e,t=!1){this.frac=Le(e,0,1),t&&(this.ready=!1)}deliver(){this.shown=0,this.ready=!0,this.hold=!1}holdEmpty(){this.hold=!0,this.ready=!0,this.shown=0}_fullHeight(){let e=this.stage.camera,t=Yl+1;for(let[n,i]of[[-1,1],[1,1],[0,1]])this._ndc.set(n,i),this._ray.setFromCamera(this._ndc,e),this._ray.ray.intersectPlane(this._plane,this._hit)&&(t=Math.max(t,this._hit.y+Ym*this._hit.x*this._hit.x+ta));return t}_target(){let e=this.frac;if(e<=0)return 0;let t=this.e,n;e>=.1?n=Yl+(e-.1)/.9*(this._fullHeight()-Yl):n=t[0]+e/.1*(Yl-t[0]),e>=1&&(n=1/0);let i=0,r=t.length;for(;i<r;){let a=i+r>>1;t[a]<n?i=a+1:r=a}return Math.max(1,i)}update(e){let t=this.hold?0:this._target();this.ready||(this.ready=!0,this.shown=t);let n=this.shown;this.shown<t?this.shown=Math.min(t,this.shown+Math.max(40,t*.9)*e):this.shown>t&&(this.shown=Math.max(t,this.shown-Math.max(6,(this.shown-t)*4)*e));let i=Math.ceil(this.shown);if(i!==this.mesh.count||this.shown!==n){let r=this._edge;this.mesh.count=i;let a=i>0?this.shown-(i-1):0,o=i-1;this.mesh.instanceMatrix.clearUpdateRanges(),r!==void 0&&r!==o&&r<this.items.length&&this._setScale(r,1),o>=0&&this._setScale(o,a>=.999?1:_y(a)),this._edge=o}}_setScale(e,t){this.items[e].m.decompose(this._p,this._q,this._s),this._s.multiplyScalar(Math.max(.001,t)),this._s.z=Math.max(.001,t),this._tmp.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(e,this._tmp);let i=this.mesh.instanceMatrix;i.addUpdateRange(e*16,16),i.needsUpdate=!0}},_y=s=>1-Math.pow(1-s,3);var _e={coin:'<svg viewBox="0 0 64 64"><defs><radialGradient id="cg" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6c2"/><stop offset=".45" stop-color="#ffd23f"/><stop offset="1" stop-color="#d78a0b"/></radialGradient></defs><circle cx="32" cy="34" r="27" fill="#a85f00"/><circle cx="32" cy="30" r="27" fill="url(#cg)"/><circle cx="32" cy="30" r="20" fill="none" stroke="#c97a08" stroke-width="3" opacity=".7"/><path d="M26 19h12l-2 4h-3v15h4l-2 4H24l2-4h3V23h-3z" fill="#b86b04"/><path d="M14 22a20 20 0 0 1 10-9" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".75"/></svg>',chisel:'<svg viewBox="0 0 64 64"><path d="M9 55l14-14 5 5-14 14a3.5 3.5 0 0 1-5-5z" fill="#c58b52"/><path d="M9 55l14-14 2 2L11 57z" fill="#e2ac74"/><rect x="22" y="35" width="8" height="10" rx="2" transform="rotate(45 26 40)" fill="#e0b34e"/><path d="M28 34L48 14l6-2-2 6-20 20z" fill="#d8dde3"/><path d="M28 34L48 14l6-2-26 26z" fill="#fff" opacity=".6"/></svg>',bolt:'<svg viewBox="0 0 64 64"><path d="M37 4L12 36h16l-5 24 27-34H33z" fill="#ffd23f" stroke="#e08a00" stroke-width="3" stroke-linejoin="round"/><path d="M33 12L19 32h8" fill="none" stroke="#fff6c2" stroke-width="3" stroke-linecap="round"/></svg>',coins:'<svg viewBox="0 0 64 64"><ellipse cx="24" cy="48" rx="16" ry="6" fill="#b86b04"/><rect x="8" y="34" width="32" height="14" fill="#e9a516"/><ellipse cx="24" cy="34" rx="16" ry="6" fill="#ffd23f"/><ellipse cx="42" cy="42" rx="15" ry="5.5" fill="#b86b04"/><rect x="27" y="22" width="30" height="20" fill="#f0b21c"/><ellipse cx="42" cy="22" rx="15" ry="5.5" fill="#ffe27a"/><path d="M36 21h12" stroke="#c97a08" stroke-width="3" stroke-linecap="round"/><path d="M50 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/></svg>',robot:'<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="8" rx="3" fill="#5d6d68"/><rect x="22" y="10" width="20" height="14" rx="4" fill="#e2632f"/><circle cx="37" cy="17" r="2.5" fill="#7dff9a"/><path d="M32 24v14" stroke="#cfd4d9" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="38" r="4.5" fill="#8a9aa0"/><path d="M32 38l9 10" stroke="#cfd4d9" stroke-width="5" stroke-linecap="round"/><path d="M38 46l9 3-1 9z" fill="#e8ecef"/><path d="M14 54c4-6 12-6 16 0" stroke="#c58b52" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',log:'<svg viewBox="0 0 64 64"><rect x="8" y="18" width="40" height="28" rx="4" fill="#9b5f32"/><path d="M8 26h40M8 36h40" stroke="#7a4522" stroke-width="2.5"/><ellipse cx="48" cy="32" rx="9" ry="14" fill="#f0c98a"/><ellipse cx="48" cy="32" rx="6" ry="9.5" fill="none" stroke="#c8873f" stroke-width="2"/><ellipse cx="48" cy="32" rx="3" ry="5" fill="none" stroke="#c8873f" stroke-width="2"/></svg>',grid:'<svg viewBox="0 0 64 64"><path d="M20 54h-6c0-6 2-9 4-11-3-3-3-8 0-11 2 0 3-6 2-9 4-3 4-8 0-10 4-4 10 0 8 6 3 1 3 5 0 7 1 3 2 8 4 9 3 3 3 8 0 11 2 2 4 5 4 11h-6" fill="#e8b878"/><path d="M38 54h16v-3c-3-2-3-5-2-8l-3-17c3-2 3-6 0-8 3-6-6-8-7-2-2 1-2 6 0 8l-3 19c1 3 1 6-1 8z" fill="#c8873f"/><rect x="8" y="54" width="48" height="5" rx="2" fill="#7a4522"/></svg>',gear:'<svg viewBox="0 0 64 64"><path d="M27 6h10l2 7 6 3 7-3 5 8-5 6v6l5 6-5 8-7-3-6 3-2 7H27l-2-7-6-3-7 3-5-8 5-6v-6l-5-6 5-8 7 3 6-3z" fill="#7a5638"/><circle cx="32" cy="32" r="9" fill="#f3dcb2"/></svg>',tv:'<svg viewBox="0 0 64 64"><rect x="6" y="14" width="52" height="36" rx="7" fill="#fff"/><rect x="11" y="19" width="42" height="26" rx="4" fill="#3c2a1e"/><path d="M28 25l11 7-11 7z" fill="#ffd23f"/><path d="M22 6l10 8 10-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></svg>',star:'<svg viewBox="0 0 64 64"><path d="M32 5l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 24l18-2z" fill="#ffd23f" stroke="#e08a00" stroke-width="3" stroke-linejoin="round"/></svg>',lock:'<svg viewBox="0 0 64 64"><path d="M20 28v-7a12 12 0 0 1 24 0v7" stroke="#d8cfc2" stroke-width="6" fill="none"/><rect x="13" y="28" width="38" height="28" rx="6" fill="#d8cfc2"/><circle cx="32" cy="40" r="4" fill="#5a4130"/><rect x="30" y="42" width="4" height="7" rx="2" fill="#5a4130"/></svg>',close:'<svg viewBox="0 0 64 64"><path d="M18 18l28 28M46 18L18 46" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>',hand:'<svg viewBox="0 0 64 64"><path d="M26 34V12a4 4 0 0 1 8 0v16l12 3c4 1 6 4 5 8l-3 13c-1 4-4 6-8 6H30c-3 0-5-1-7-4l-9-12c-2-3 2-7 5-5z" fill="#fff" stroke="#3c2a1e" stroke-width="3" stroke-linejoin="round"/></svg>',flame:'<svg viewBox="0 0 64 64"><path d="M32 4c4 10 16 16 16 32a16 16 0 0 1-32 0c0-8 4-12 7-16 0 6 3 9 5 9-1-10 2-18 4-25z" fill="#ff7a1a"/><path d="M32 30c3 5 8 8 8 15a8 8 0 0 1-16 0c0-4 3-6 4-8 1 3 2 4 3 4 0-4 0-8 1-11z" fill="#ffd23f"/></svg>',target:'<svg viewBox="0 0 64 64"><circle cx="30" cy="34" r="24" fill="#e2632f"/><circle cx="30" cy="34" r="17" fill="#fff4de"/><circle cx="30" cy="34" r="10" fill="#e2632f"/><circle cx="30" cy="34" r="4" fill="#fff4de"/><path d="M30 34L52 12" stroke="#5a4130" stroke-width="4" stroke-linecap="round"/><path d="M50 6l2 8 8 2-6 4-8-2-2-8z" fill="#ffd23f"/></svg>',station:'<svg viewBox="0 0 64 64"><rect x="4" y="46" width="56" height="8" rx="3" fill="#5d6d68"/><rect x="6" y="20" width="12" height="26" rx="3" fill="#4f8fd6"/><rect x="48" y="26" width="10" height="20" rx="3" fill="#4f8fd6"/><path d="M18 26h30v10H18z" fill="#e8b878"/><path d="M24 26c2 3 2 7 0 10M32 26c-2 3-2 7 0 10M40 26c2 3 2 7 0 10" stroke="#b97a3c" stroke-width="2" fill="none"/><path d="M33 46l-4-8h8z" fill="#d8dde3"/><circle cx="12" cy="14" r="5" fill="#7dff9a"/></svg>',sand:'<svg viewBox="0 0 64 64"><ellipse cx="32" cy="51" rx="25" ry="7" fill="#e8c48a" stroke="#a8763a" stroke-width="3"/><rect x="9" y="38" width="46" height="10" rx="4" fill="#3f9a5a" stroke="#22603a" stroke-width="3"/><path d="M17 38c0-12 6-22 18-22h7c5 0 8 3 8 8v14z" fill="#4fb36e" stroke="#22603a" stroke-width="3" stroke-linejoin="round"/><rect x="33" y="9" width="21" height="9" rx="4" fill="#2f3a36"/><circle cx="10" cy="24" r="2.6" fill="#f3e2c4"/><circle cx="6" cy="31" r="2" fill="#f3e2c4"/><circle cx="13" cy="31" r="1.6" fill="#f3e2c4"/></svg>',varnish:'<svg viewBox="0 0 64 64"><rect x="14" y="22" width="30" height="34" rx="5" fill="#c44b2b"/><rect x="14" y="30" width="30" height="14" fill="#f3e2c4"/><path d="M22 37c3-4 9-4 14 0" stroke="#c98a3a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="18" y="14" width="22" height="9" rx="3" fill="#8a96a0"/><rect x="24" y="8" width="10" height="7" rx="2" fill="#5d6d68"/><path d="M50 10c4 6 7 10 7 14a7 7 0 0 1-14 0c0-4 3-8 7-14z" fill="#ffd23f" stroke="#e08a00" stroke-width="2"/><path d="M47 24a3 3 0 0 0 3 3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',shelf:'<svg viewBox="0 0 64 64"><rect x="6" y="8" width="5" height="50" rx="2" fill="#7a4522"/><rect x="53" y="8" width="5" height="50" rx="2" fill="#7a4522"/><rect x="6" y="30" width="52" height="5" rx="2" fill="#9b5f32"/><rect x="6" y="52" width="52" height="5" rx="2" fill="#9b5f32"/><path d="M17 30c-2-4-2-12 3-16 5 4 5 12 3 16z" fill="#e2ac74"/><path d="M29 30v-14h6v14z" fill="#d18c4c"/><path d="M42 30c-3 0-4-6 0-12 4 6 3 12 0 12z" fill="#e2ac74"/><path d="M15 52c-1-6 1-12 5-14 4 2 6 8 5 14z" fill="#c9773d"/><path d="M33 52v-12h8v12z" fill="#e2ac74"/></svg>',moon:'<svg viewBox="0 0 64 64"><path d="M40 6a26 26 0 1 0 18 40A22 22 0 0 1 40 6z" fill="#ffe08a" stroke="#c99a2e" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="30" r="3.5" fill="#e9c25c"/><circle cx="32" cy="45" r="2.5" fill="#e9c25c"/><path d="M50 12l1.5 3.5L55 17l-3.5 1.5L50 22l-1.5-3.5L45 17l3.5-1.5z" fill="#fff"/></svg>',customer:'<svg viewBox="0 0 64 64"><path d="M10 62c0-14 10-22 22-22s22 8 22 22z" fill="#3f7fcc"/><path d="M26 40l6 8 6-8z" fill="#fff"/><circle cx="32" cy="27" r="14" fill="#f2c79b"/><path d="M16 22c2-11 30-11 32 0z" fill="#7a4522"/><rect x="13" y="20" width="38" height="4" rx="2" fill="#5a3214"/><circle cx="27" cy="28" r="1.8" fill="#3a2418"/><circle cx="37" cy="28" r="1.8" fill="#3a2418"/><path d="M27 34c3 3 7 3 10 0" stroke="#3a2418" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',check:'<svg viewBox="0 0 64 64"><path d="M14 34l12 12 24-28" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',press:'<svg viewBox="0 0 64 64"><rect x="6" y="54" width="52" height="6" rx="2" fill="#5d6d68"/><rect x="10" y="12" width="7" height="43" fill="#4a5652"/><rect x="47" y="12" width="7" height="43" fill="#4a5652"/><rect x="7" y="5" width="50" height="10" rx="3" fill="#7d8a86"/><rect x="28" y="15" width="8" height="11" fill="#cfd4d9"/><rect x="19" y="26" width="26" height="8" rx="2" fill="#e2632f"/><rect x="21" y="41" width="22" height="13" rx="2.5" fill="#8a5a32"/><path d="M21 47h22" stroke="#5a3a1e" stroke-width="2.5"/><path d="M14 36l-6 3M50 36l6 3" stroke="#e8b878" stroke-width="3" stroke-linecap="round"/></svg>',silo:'<svg viewBox="0 0 64 64"><path d="M14 18L32 6l18 12z" fill="#8a96a0"/><rect x="14" y="17" width="36" height="33" rx="2" fill="#b8c2c8"/><rect x="19" y="30" width="26" height="17" fill="#d89a4a"/><path d="M19 35h26M19 41h26" stroke="#9b5f32" stroke-width="2"/><path d="M14 50l11 9h14l11-9z" fill="#8a96a0"/></svg>',brief:'<svg viewBox="0 0 64 64"><rect x="12" y="10" width="40" height="44" rx="3" fill="#f6e3b4" stroke="#b98a52" stroke-width="3"/><rect x="8" y="5" width="48" height="10" rx="5" fill="#e2c48a" stroke="#b98a52" stroke-width="3"/><rect x="8" y="49" width="48" height="10" rx="5" fill="#e2c48a" stroke="#b98a52" stroke-width="3"/><path d="M20 24h24M20 31h24M20 38h12" stroke="#c9a46a" stroke-width="3" stroke-linecap="round"/><path d="M37 50l-3 11 6-4 3 6 2-12z" fill="#b52a1c"/><circle cx="42" cy="44" r="9" fill="#d8402c" stroke="#8f1f14" stroke-width="2.5"/><circle cx="42" cy="44" r="4.2" fill="none" stroke="#ff9a82" stroke-width="2"/></svg>',bag:'<svg viewBox="0 0 64 64"><path d="M23 8h18l-5 10h-8z" fill="#d18e45" stroke="#7a4522" stroke-width="3" stroke-linejoin="round"/><path d="M27 18h10c11 7 17 17 17 26 0 9-8 14-22 14S10 53 10 44c0-9 6-19 17-26z" fill="#e3a855" stroke="#7a4522" stroke-width="3" stroke-linejoin="round"/><path d="M25 18h14" stroke="#7a4522" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="41" r="9" fill="#ffd23f" stroke="#e08a00" stroke-width="3"/><path d="M32 36v10" stroke="#e08a00" stroke-width="3" stroke-linecap="round"/></svg>',speed:'<svg viewBox="0 0 64 64"><path d="M8 14l22 18L8 50z" fill="#fff"/><path d="M32 14l22 18-22 18z" fill="#fff"/></svg>',up:'<svg viewBox="0 0 64 64"><path d="M32 6L8 32h14v24h20V32h14z" fill="#fff" stroke="#b06a00" stroke-width="4" stroke-linejoin="round"/></svg>',sound:'<svg viewBox="0 0 64 64"><path d="M10 24h10l14-12v40L20 40H10z" fill="currentColor"/><path d="M42 22c4 5 4 15 0 20M48 16c8 8 8 24 0 32" stroke="currentColor" stroke-width="4.5" fill="none" stroke-linecap="round"/></svg>'},na=(s,e="")=>`<span class="ico ${e}">${_e[s]||""}</span>`,Ed=0;function ht(){return Ed++,_e.coin.replace(/id="cg"/,`id="cg${Ed}"`).replace(/url\(#cg\)/,`url(#cg${Ed})`)}var Kl={de:{loading:"Werkstatt wird vorbereitet \u2026",up_tool:"Mei\xDFel",up_value:"Verkaufswert",up_helper:"Auto-Helfer",up_tool_d:"Breiter und schneller schneiden",up_value_d:"Mehr M\xFCnzen",up_helper_d:"Drechselt automatisch",up_helper_buy:"Kaufen",max:"MAX",lvl:"Lv",woods:"Holzlager",woods_sub:"Edlere H\xF6lzer bringen mehr Geld.",collection:"Sammlung",collection_sub:"Jede Form meistern: Mehr St\xFCcke = dauerhafter Bonus.",settings:"Einstellungen",sound:"Sound",music:"Musik",vibration:"Vibration",quality:"Grafik",q_auto:"Auto",q_high:"Hoch",q_low:"Niedrig",language:"Sprache",reset:"Fortschritt l\xF6schen",reset_confirm:"Wirklich alles l\xF6schen? Das kann nicht r\xFCckg\xE4ngig gemacht werden.",yes:"Ja, l\xF6schen",cancel:"Abbrechen",on:"An",off:"Aus",select:"Ausw\xE4hlen",active:"Aktiv",buy:"Kaufen",value:"Wert",hardness:"H\xE4rte",unlock_at:"Ab Level {n}",made:"{n} gedreht",mastery_next:"N\xE4chster Bonus bei {n}",mastery_max:"Gemeistert!",level_up:"Level {n}!",level:"Level",new_shape:"Neue Form freigeschaltet",combo:"Combo",new_machine:"Neue Maschine freigeschaltet",continue:"Weiter",collect:"Einsammeln",welcome_back:"Willkommen zur\xFCck!",stats_notice:"Anonyme Spielstatistik hilft, das Spiel zu verbessern.",stats_more:"Info",stats_setting:"Anonyme Statistik",privacy:"Datenschutz",privacy_html:'<h4>Datenschutzerkl\xE4rung</h4><p><b>Verantwortlich:</b> {contact}</p><p><b>Plattform:</b> Das Spiel l\xE4uft auf CrazyGames. F\xFCr alles, was CrazyGames selbst verarbeitet (Konto, Cookies, Werbung, Cloud-Speicher), gilt die Datenschutzerkl\xE4rung von CrazyGames.</p><p><b>Spielstand:</b> Dein Fortschritt wird auf deinem Ger\xE4t bzw. im Speicher von CrazyGames abgelegt. Das ist zum Spielen n\xF6tig.</p><p><b>Spielstatistik:</b> Damit wir sehen, wo das Spiel zu schwer oder zu leicht ist, schickt es Spielereignisse an den Analyse-Dienst PostHog (PostHog Inc., Server in der EU, Frankfurt):</p><ul><li>was im Spiel passiert: K\xE4ufe, erreichte Ziele und Level, M\xFCnzen, Spielzeit, wann das Spiel verlassen wird</li><li>Ger\xE4tetyp (Handy/PC), Sprache, Spielversion</li><li>eine zuf\xE4llige Kennung, die neben deinem Spielstand gespeichert wird (deine: <code>{id}</code>)</li></ul><p><b>Nicht erfasst</b> werden Name, E-Mail, Konto oder genauer Standort. Deine IP-Adresse wird beim Senden technisch \xFCbertragen, aber nicht gespeichert. Es werden keine Cookies gesetzt und keine Werbeprofile erstellt.</p><p><b>Zweck und Rechtsgrundlage:</b> Verbesserung des Spiels (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). PostHog verarbeitet die Daten in unserem Auftrag (Auftragsverarbeitungsvertrag). Da PostHog ein US-Unternehmen ist, ist ein Zugriff aus den USA nicht ausgeschlossen; er ist durch EU-Standardvertragsklauseln abgesichert. Die Daten werden nach sp\xE4testens 12 Monaten gel\xF6scht.</p><p><b>Widerspruch:</b> Du kannst die Statistik jederzeit unten oder in den Einstellungen ausschalten. Danach wird nichts mehr gesendet.</p><p><b>Deine Rechte:</b> Auskunft, Berichtigung, L\xF6schung, Einschr\xE4nkung der Verarbeitung, Daten\xFCbertragbarkeit und Widerspruch. Schreib daf\xFCr an die oben genannte Adresse und gib deine Kennung an. Du kannst dich au\xDFerdem bei einer Datenschutz-Aufsichtsbeh\xF6rde beschweren.</p><p class="pv-date">Stand: Dezember 2026</p>',offline_text:"Deine Werkstatt hat weitergearbeitet, w\xE4hrend du weg warst:",away_time:"Du warst {t} weg",away_max:"max. {h} h z\xE4hlen",pile:"Gro\xDFauftrag {n}",pile_sub:"Jedes fertige St\xFCck nimmt einen Stamm vom Holzberg.",pile_left:"{n} \xFCbrig",pile_away:"Holzberg",away_job_while:"w\xE4hrend du weg warst",deliver:"Abliefern!",pile_done:"Auftrag erf\xFCllt!",pile_done_d:"Abliefern bringt {n} Meisterbriefe",pile_new:"Gro\xDFauftrag {n}",pile_new_d:"{n} St\xE4mme warten",reward:"Belohnung",briefe:"Meisterbriefe",briefe_sub:"Dauerhafte Boni \u2013 sie bleiben f\xFCr immer.",how_1:"{n} St\xFCcke drechseln",how_2:"Abliefern \u2192 Meisterbriefe",how_3:"Briefe in Boni stecken \u2013 f\xFCr immer",how_tip:"Tipp: Jede neue Holzart bringt mehr Briefe \u2013 auch wenn der Berg schon leer ist (+{n} pro Holz). Mit \u2212 bekommst du Briefe jederzeit zur\xFCck.",incl_bonus:"inkl. +{n} Holz-Bonus",dlv_tip:"Steck die Briefe in Boni \u2013 sie bleiben f\xFCr immer. Mit \u2212 holst du sie zur\xFCck und kannst umverteilen.",delivered:"Auftrag {n} erf\xFCllt!",new_workshop:"Neue Werkstatt",dlv_new:"Neu in Werkstatt {n}",new_badge:"NEU",mach_st:"Drehmaschine",mach_sd:"Schleifer",mach_vn:"Lackierer",mach_pr:"Sp\xE4nepresse",stays:"Bleibt",resets:"Neu",stays_list:"Level \xB7 Formen \xB7 Sammlung \xB7 Boni",resets_list:"M\xFCnzen \xB7 Maschinen \xB7 Upgrades \xB7 H\xF6lzer",perk_tools:"Scharfe Werkzeuge",perk_tools_d:"Drechseln & Drehmaschinen schneller",perk_worth:"Meisterwert",perk_worth_d:"Jedes St\xFCck mehr wert",perk_trader:"Holzh\xE4ndler",perk_trader_d:"Start mit edlerem Holz",perk_capital:"Startkapital",perk_capital_d:"M\xFCnzen zum Start",perk_night:"Nachtschicht-Profi",perk_night_d:"L\xE4nger offline arbeiten",perk_none:"Kiefer",away_empty:"Lager leer",refill:"Auff\xFCllen",st_all:"Drehmaschinen",pieces_n:"{n} St\xFCcke",bonus_event:"Bonus-Holz!",fever:"FIEBER!",perfect:"Perfekt!",new_wood:"Neues Holz freigeschaltet!",wood_money:"Geld \xD7{n} pro St\xFCck",wood:"Holz",per_piece:"pro St\xFCck",piece_done:"Fertig!",next_piece:"Gilt ab dem n\xE4chsten St\xFCck",offline_stations:"Fertig gewordene St\xFCcke der Drehmaschinen",goal:"Ziel {n}",goals_title:"Ziele",daily:"Tagesbonus",day:"Tag {n}",claim:"Abholen",goal_done:"Ziel erreicht!",g_turn1_1:"Drechsle dein erstes St\xFCck",g_upgrade1_1:"Kaufe ein Upgrade",g_station1_1:"Kaufe deine erste Drehmaschine",g_insert1_1:"Tippe die Drehmaschine an",g_stdone1_1:"Warte auf die Drehmaschine",g_helper_1:"Kaufe den Auto-Helfer",g_fevers_1:"F\xFClle die Fieber-Leiste",g_pieces:"Fertige {n} St\xFCcke",g_level:"Erreiche Level {n}",g_wood:"Kaufe {wood}",g_speed:"Drehmaschine auf Tempo {n}",g_speedSum:"Drehmaschinen-Tempo: {n}",g_stations:"Besitze {n} Drehmaschinen",g_total:"Verdiene {n} M\xFCnzen",station:"Drehmaschine {n}",st_tap:"Antippen!",st_tap_long:"Antippen zum Einlegen",st_speed:"Tempo",st_stock:"Lager",sh_title:"Upgrades",sh_btn:"Upgrade",sh_st:"Drehmaschine",sh_stock:"Lager: {a} \u2192 {b} Rohlinge",sh_stock_s:"Lager",sh_grit:"Schleifwerkzeug",sh_stock_max:"Lager: {a} Rohlinge",sh_lvl:"Stufe {n} / {of}",new_tool:"Neues Werkzeug!",vn_title:"Lackiererei",sd_title:"Schleiferei",sh_sd:"Schleifer",sh_later:"Erst nach Werkstatt-Verkauf",sh_later_n:"Erst nach {n} Werkstatt-Verk\xE4ufen",p_grit:"Schliff",new_grit:"Feinerer Schliff!",g_sand1_1:"Kaufe einen Schleifer",g_sand_1:"Kaufe einen Schleifer",g_sand:"Besitze {n} Schleifer",cust_done:"Auftrag erledigt!",cust_order:"Kundenauftrag",vn_name:"Lackierer {n}",tg_new_st:"Neue Drehmaschine",piece_no:"St\xFCck #{n}",job_title:"Gro\xDFauftrag",job_goal:"{n} Teile drechseln",job_units:"Teile",job_deliver:"Abliefern!",job_start:"{n} Teile drechseln",p_busy:"Drechselt \u2026",p_wait:"Wartet \u2013 antippen!",p_empty:"Lager leer \u2013 antippen!",p_vn_idle:"Wartet auf Teile",p_vn_busy:"Lackiert \u2026",p_pr_idle:"Sammelt Sp\xE4ne",p_pr_busy:"Presst \u2026",p_each:"{t} pro St\xFCck",p_stock:"{a} \u2192 {b} Rohlinge",p_finish:"Lack",p_product:"Produkt",tg_new_vn:"Lackierer",vn_new:"Lackierstation",vn_new_d:"+{n} % pro Teil",new_finish:"Neuer Lack!",pr_title:"Sp\xE4nepresse",pr_new_d:"Sp\xE4ne \u2192 M\xFCnzen",new_product:"Neues Produkt!",g_press_1:"Kaufe die Sp\xE4nepresse",g_varnish1_1:"Kaufe eine Lackierstation",g_varnish_1:"Kaufe eine Lackierstation",g_varnish:"Besitze {n} Lackierer",new_motor:"St\xE4rkerer Motor!",power_tier:"Kraftstufe {n}",tool_1:"Flachmei\xDFel",tool_2:"Breitmei\xDFel",tool_3:"Blaustahl-Mei\xDFel",tool_4:"Hartmetall-Mei\xDFel",tool_5:"Diamant-Mei\xDFel",tool_6:"Obsidian-Mei\xDFel",load_fast:"Einlegen 2\xD7 schneller",st_new:"Neue Drehmaschine",st_new_d:"Drechselt von selbst",st_max:"Alle Drehmaschinen gekauft",st_auto:"Auto-Zufuhr",st_auto_d:"Legt Rohlinge von selbst ein",g_auto1_1:"Kaufe eine Auto-Zufuhr",g_autos_1:"Kaufe eine Auto-Zufuhr",g_autos:"Besitze {n} Auto-Zufuhren",g_up_tool:"Mei\xDFel auf Stufe {n}",g_up_helper:"Auto-Helfer auf Stufe {n}",g_up_value:"Verkaufswert auf Stufe {n}",stations_earned:"Drehmaschinen: +{n}",bg_earned:"Im Hintergrund verdient: +{n}"},en:{loading:"Preparing the workshop \u2026",up_tool:"Chisel",up_value:"Sell Value",up_helper:"Auto Helper",up_tool_d:"Cut wider and faster",up_value_d:"More coins",up_helper_d:"Turns on its own",up_helper_buy:"Buy",max:"MAX",lvl:"Lv",woods:"Lumber Yard",woods_sub:"Finer woods sell for more.",collection:"Collection",collection_sub:"Master every shape: more pieces = permanent bonus.",settings:"Settings",sound:"Sound",music:"Music",vibration:"Vibration",quality:"Graphics",q_auto:"Auto",q_high:"High",q_low:"Low",language:"Language",reset:"Reset progress",reset_confirm:"Really delete everything? This cannot be undone.",yes:"Yes, delete",cancel:"Cancel",on:"On",off:"Off",select:"Select",active:"Active",buy:"Buy",value:"Value",hardness:"Hardness",unlock_at:"From level {n}",made:"{n} turned",mastery_next:"Next bonus at {n}",mastery_max:"Mastered!",level_up:"Level {n}!",level:"Level",new_shape:"New shape unlocked",combo:"Combo",new_machine:"New machine unlocked",continue:"Continue",collect:"Collect",welcome_back:"Welcome back!",stats_notice:"Anonymous game stats help us improve the game.",stats_more:"Info",stats_setting:"Anonymous stats",privacy:"Privacy",privacy_html:'<h4>Privacy policy</h4><p><b>Responsible:</b> {contact}</p><p><b>Platform:</b> The game runs on CrazyGames. For everything CrazyGames processes itself (account, cookies, ads, cloud saves), the CrazyGames privacy policy applies.</p><p><b>Save game:</b> Your progress is stored on your device or in CrazyGames storage. This is needed to play.</p><p><b>Game statistics:</b> To see where the game is too hard or too easy, it sends game events to the analytics service PostHog (PostHog Inc., servers in the EU, Frankfurt):</p><ul><li>what happens in the game: purchases, goals and levels reached, coins, play time, when the game is left</li><li>device type (phone/PC), language, game version</li><li>a random ID stored next to your save game (yours: <code>{id}</code>)</li></ul><p><b>Not collected:</b> name, e-mail, account or precise location. Your IP address is technically transmitted when sending, but not stored. No cookies are set and no advertising profiles are built.</p><p><b>Purpose and legal basis:</b> improving the game (legitimate interest, Art. 6(1)(f) GDPR). PostHog processes the data on our behalf (data processing agreement). As PostHog is a US company, access from the USA cannot be ruled out; it is covered by EU standard contractual clauses. The data is deleted after 12 months at the latest.</p><p><b>Objection:</b> You can switch the statistics off at any time below or in the settings. After that nothing is sent.</p><p><b>Your rights:</b> access, rectification, erasure, restriction of processing, data portability and objection. Write to the address above and include your ID. You can also lodge a complaint with a data protection authority.</p><p class="pv-date">Last updated: December 2026</p>',offline_text:"Your workshop kept working while you were away:",away_time:"You were away for {t}",away_max:"max. {h} h count",pile:"Big Order {n}",pile_sub:"Every finished piece takes one log from the pile.",pile_left:"{n} left",pile_away:"Log pile",away_job_while:"while you were away",deliver:"Deliver!",pile_done:"Order complete!",pile_done_d:"Delivering pays {n} master certificates",pile_new:"Big Order {n}",pile_new_d:"{n} logs are waiting",reward:"Reward",briefe:"Master Certificates",briefe_sub:"Permanent boosts \u2013 they stay forever.",how_1:"Turn {n} pieces",how_2:"Deliver \u2192 master certificates",how_3:"Spend them on boosts \u2013 forever",how_tip:"Tip: every new wood adds certificates \u2013 even after the pile is empty (+{n} per wood). Tap \u2212 to get certificates back any time.",incl_bonus:"incl. +{n} wood bonus",dlv_tip:"Spend the certificates on boosts \u2013 they stay forever. Tap \u2212 to take them back and spend them differently.",delivered:"Order {n} complete!",new_workshop:"New workshop",dlv_new:"New in workshop {n}",new_badge:"NEW",mach_st:"Lathe",mach_sd:"Sander",mach_vn:"Varnisher",mach_pr:"Chip press",stays:"Stays",resets:"Fresh",stays_list:"Level \xB7 Shapes \xB7 Collection \xB7 Boosts",resets_list:"Coins \xB7 Machines \xB7 Upgrades \xB7 Woods",perk_tools:"Sharp Tools",perk_tools_d:"Faster turning & stations",perk_worth:"Master Value",perk_worth_d:"Every piece is worth more",perk_trader:"Timber Trader",perk_trader_d:"Start with finer wood",perk_capital:"Starting Capital",perk_capital_d:"Coins to start with",perk_night:"Night Shift Pro",perk_night_d:"Work longer offline",perk_none:"Pine",away_empty:"Storage empty",refill:"Refill",st_all:"Stations",pieces_n:"{n} pieces",bonus_event:"Bonus wood!",fever:"FEVER!",perfect:"Perfect!",new_wood:"New wood unlocked!",wood_money:"Money \xD7{n} per piece",wood:"Wood",per_piece:"per piece",piece_done:"Done!",next_piece:"Applies from the next piece",offline_stations:"Pieces your stations finished",goal:"Goal {n}",goals_title:"Goals",daily:"Daily Bonus",day:"Day {n}",claim:"Claim",goal_done:"Goal complete!",g_turn1_1:"Turn your first piece",g_upgrade1_1:"Buy an upgrade",g_station1_1:"Buy your first station",g_insert1_1:"Tap the station to start it",g_stdone1_1:"Wait for the station",g_helper_1:"Buy the Auto Helper",g_fevers_1:"Fill the fever bar",g_pieces:"Make {n} pieces in total",g_level:"Reach level {n}",g_wood:"Buy {wood}",g_speed:"Get a station to speed {n}",g_speedSum:"Total station speed: {n}",g_stations:"Own {n} stations",g_total:"Earn {n} coins in total",station:"Station {n}",st_tap:"Tap!",st_tap_long:"Tap to load a blank",st_speed:"Speed",st_stock:"Storage",sh_title:"Upgrades",sh_btn:"Upgrade",sh_st:"Lathe",sh_stock:"Storage: {a} \u2192 {b} blanks",sh_stock_s:"Storage",sh_grit:"Sanding tool",sh_stock_max:"Storage: {a} blanks",sh_lvl:"Level {n} / {of}",new_tool:"New tool!",vn_title:"Varnish shop",sd_title:"Sanding",sh_sd:"Sander",sh_later:"Unlocks when you sell your workshop",sh_later_n:"Unlocks after selling {n} workshops",p_grit:"Sanding",new_grit:"Finer grit!",g_sand1_1:"Buy a sander",g_sand_1:"Buy a sander",g_sand:"Own {n} sanders",cust_done:"Order complete!",cust_order:"Customer order",vn_name:"Varnisher {n}",tg_new_st:"New station",piece_no:"Piece #{n}",job_title:"Big order",job_goal:"Turn {n} pieces",job_units:"pieces",job_deliver:"Deliver!",job_start:"Turn {n} pieces",p_busy:"Turning \u2026",p_wait:"Waiting \u2013 tap it!",p_empty:"Out of blanks \u2013 tap it!",p_vn_idle:"Waiting for pieces",p_vn_busy:"Varnishing \u2026",p_pr_idle:"Collecting chips",p_pr_busy:"Pressing \u2026",p_each:"{t} per piece",p_stock:"{a} \u2192 {b} blanks",p_finish:"Finish",p_product:"Product",tg_new_vn:"Varnisher",vn_new:"Varnish station",vn_new_d:"+{n}% per piece",new_finish:"New finish!",pr_title:"Chip press",pr_new_d:"Chips \u2192 coins",new_product:"New product!",g_press_1:"Buy the chip press",g_varnish1_1:"Buy a varnish station",g_varnish_1:"Buy a varnish station",g_varnish:"Own {n} varnish stations",new_motor:"Stronger motor!",power_tier:"Power level {n}",tool_1:"Flat Chisel",tool_2:"Wide Chisel",tool_3:"Blue Steel Chisel",tool_4:"Carbide Chisel",tool_5:"Diamond Chisel",tool_6:"Obsidian Chisel",load_fast:"Loading 2\xD7 faster",st_new:"New Station",st_new_d:"Turns pieces by itself",st_max:"All stations bought",st_auto:"Auto Feed",st_auto_d:"Loads blanks by itself",g_auto1_1:"Buy an Auto Feed",g_autos_1:"Buy an Auto Feed",g_autos:"Own {n} Auto Feeds",g_up_tool:"Chisel to level {n}",g_up_helper:"Auto helper to level {n}",g_up_value:"Sale value to level {n}",stations_earned:"Stations: +{n}",bg_earned:"Earned in the background: +{n}"}},to=(navigator.language||"en").toLowerCase().startsWith("de")?"de":"en",si=()=>to,Jl=s=>{Kl[s]&&(to=s)};function U(s,e){let t=(Kl[to]&&Kl[to][s])??Kl.en[s]??s;if(e)for(let n in e)t=t.replace(`{${n}}`,e[n]);return t}var at=s=>s[to]||s.en;var Ql=[{key:"insert1",type:"inserts",target:1,reward:30,point:"stationIdle"},{key:"stdone1",type:"stationPieces",target:1,reward:50,point:"stationRun"},{key:"speed",type:"speed",target:3,reward:100,point:"stationSpeed"},{key:"pieces",type:"pieces",target:80,reward:150},{key:"level",type:"level",target:7,reward:250},{key:"stations",type:"stations",target:2,reward:500,point:"stationBuy"},{key:"sand1",type:"sand",target:1,reward:400,point:"sandBuy"},{key:"helper",type:"helper",target:1,reward:600,point:"upHelper"},{key:"auto1",type:"autos",target:1,reward:800,point:"stationAuto"},{key:"wood",type:"wood",target:"maple",reward:1500,point:"wood"}],_i=Ql.length,Td=()=>v.stations.length>0||v.pres.order>1||v.stats.inserts>0,yy=()=>v.stations.reduce((s,e)=>Math.max(s,e.lvl),0),Zm=()=>v.stations.reduce((s,e)=>s+e.lvl,0);function ec(s){switch(s.type){case"pieces":return[v.pieces,s.target];case"upgrades":return[v.stats.upgrades,s.target];case"stations":return[v.stations.length,s.target];case"inserts":return[v.stats.inserts,s.target];case"stationPieces":return[v.stats.stationPieces,s.target];case"level":return[v.level,s.target];case"wood":return[v.woods.includes(s.target)?1:0,1];case"speed":return[yy(),s.target];case"speedSum":return[Zm(),s.target];case"fevers":return[v.stats.fevers,s.target];case"helper":return[v.up.helper,s.target];case"upLvl":return[v.up[s.up]||0,s.target];case"sand":return[v.sand.length,s.target];case"varnish":return[v.varnish.length,s.target];case"press":return[v.press?1:0,1];case"autos":return[v.stations.filter(e=>e.auto).length,s.target];case"total":return[v.total,s.target];default:return[0,1]}}var gs=s=>{let[e,t]=ec(s);return e>=t};function vs(s,e){if(s<Ql.length)return{i:s,...Ql[s]};let t=s-Ql.length,n=Math.max(10,e),i=Cn();if(!v.sand.length&&i.sd>0&&v.stations.length>=Li)return{i:s,key:"sand",type:"sand",target:1,reward:Math.round(is(0)*.15),point:"sandBuy",hand:!0};if(!v.varnish.length&&i.vn>0&&v.sand.length>=Ii)return{i:s,key:"varnish",type:"varnish",target:1,reward:Math.round(pi(0)*.15),point:"varnishBuy",hand:!0};if(!v.press&&i.pr>0&&v.stations.length>=Di)return{i:s,key:"press",type:"press",target:1,reward:Math.round(ni*.15),point:"pressBuy",hand:!0};if(t%3!==2){let r=xy(i);if(r)return{i:s,...r}}return t%6===5?{i:s,key:"level",type:"level",target:v.level+2,reward:Math.round(n*10)}:{i:s,key:"pieces",type:"pieces",target:v.pieces+40+10*Math.floor(t/6),reward:Math.round(n*15)}}function xy(s){let e=[],t=v.stations.length;if(t<Math.min(ts,s.st)&&e.push({cost:di(t),key:"stations",type:"stations",target:t+1,point:"stationBuy"}),v.sand.length<Math.min($s,s.sd)&&t>=Li){let l=v.sand.length+1;e.push({cost:is(l-1),key:"sand",type:"sand",target:l,point:"sandBuy"})}if(v.varnish.length<Math.min(ss,s.vn)&&v.sand.length>=Ii){let l=v.varnish.length+1;e.push({cost:pi(l-1),key:"varnish",type:"varnish",target:l,point:"varnishBuy"})}let n=mi();t&&!n&&e.push({cost:Ws(0),key:"autos",type:"autos",target:1,point:"stationAuto"});let i=st.find(l=>!v.woods.includes(l.id));i&&e.push({cost:i.cost,key:"wood",type:"wood",target:i.id,point:"wood",share:.1});for(let l of hi)l.id==="helper"||v.up[l.id]>=l.max||cs(l.id)||e.push({cost:Hn(l.id),key:"up",type:"upLvl",up:l.id,target:v.up[l.id]+1,point:"upLvl",share:.125});if(!e.length)return t&&v.stations.reduce((l,c)=>l+c.lvl,0)<t*ti?{key:"speedSum",type:"speedSum",target:Math.min(Zm()+4,t*ti),reward:Math.round(Math.max(10,v.total*.002)),point:"stationSpeed"}:{key:"total",type:"total",target:Math.ceil(v.total*2.5),reward:Math.round(v.total*.05)};e.sort((l,c)=>l.cost-c.cost);let{cost:r,share:a=.15,...o}=e[0];return{...o,reward:Math.round(r*a)}}function Ad(s){if(s.type==="upLvl")return s.up?U("g_up_"+s.up,{n:s.target}):U("g_upgrade1_1");if(s.type==="autos"&&s.target>1)return U("g_autos",{n:s.target});if(s.type==="wood"){let t=st.find(n=>n.id===s.target);return U("g_wood",{wood:t?at(t.name):s.target})}let e=U(`g_${s.key}_${s.target}`);return e!==`g_${s.key}_${s.target}`?e:U(`g_${s.type}`,{n:Te(s.target)})}var Rd=null,e0=()=>Rd||(Rd=fetch("sounds/zerspanen.mp3").then(s=>{if(!s.ok)throw new Error(s.status);return s.arrayBuffer()}).catch(s=>{throw Rd=null,s}));e0().catch(()=>{});var Cd=null,t0=()=>Cd||(Cd=fetch("sounds/musik.mp3").then(s=>{if(!s.ok)throw new Error(s.status);return s.arrayBuffer()}).catch(s=>{throw Cd=null,s})),Km=()=>setTimeout(()=>t0().catch(()=>{}),800);document.readyState==="complete"?Km():window.addEventListener("load",Km,{once:!0});var My=.32,Jm=1.35,Qm=.45,Pd=class{constructor(){this.ctx=null,this.enabled=!0,this.musicOn=!0,this.platformMuted=!1,this.paused=!1,this._lastTick=0,this._lastCoin=0}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._build()}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get audible(){return this.enabled&&!this.platformMuted&&!this.paused}_applyMaster(){if(!this.ctx)return;let e=this.audible?.9:0;if(this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05),this.musicGain){let t=this.audible&&this.musicOn?My:0;this.musicGain.gain.setTargetAtTime(t,this.ctx.currentTime,t?.8:.08)}}setEnabled(e){this.enabled=e,this._applyMaster()}setMusic(e){this.musicOn=e,this._applyMaster()}setPlatformMuted(e){this.platformMuted=e,this._applyMaster()}setPaused(e){this.paused=e,this._applyMaster(),this.ctx&&(e?setTimeout(()=>this.paused&&this.ctx.suspend(),120):this.ctx.resume())}_build(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=4,t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t),this.musicGain=e.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(e.destination),this._applyMaster();let n=e.sampleRate*2,i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let f=0;f<n;f++)r[f]=Math.random()*2-1;this.noise=i,this.motorGain=e.createGain(),this.motorGain.gain.value=.05;let a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=240,this.motorOsc=e.createOscillator(),this.motorOsc.type="sawtooth",this.motorOsc.frequency.value=48;let o=e.createOscillator();o.type="sine",o.frequency.value=96;let l=e.createGain();l.gain.value=.5,this.whine=e.createOscillator(),this.whine.type="sine",this.whine.frequency.value=720;let c=e.createGain();c.gain.value=.035,this.motorOsc.connect(a),o.connect(l).connect(a),a.connect(this.motorGain),this.whine.connect(c).connect(this.motorGain),this.motorGain.connect(this.master),this.motorOsc.start(),o.start(),this.whine.start(),this._sub=o;let h=e.createBufferSource();h.buffer=i,h.loop=!0,this.scrapeBP=e.createBiquadFilter(),this.scrapeBP.type="bandpass",this.scrapeBP.frequency.value=1400,this.scrapeBP.Q.value=.9,this.scrapeHS=e.createBiquadFilter(),this.scrapeHS.type="peaking",this.scrapeHS.frequency.value=3800,this.scrapeHS.gain.value=4,this.scrapeGain=e.createGain(),this.scrapeGain.gain.value=0,h.connect(this.scrapeBP).connect(this.scrapeHS).connect(this.scrapeGain).connect(this.master);let u=e.createBufferSource();u.buffer=i,u.loop=!0,u.playbackRate.value=.7;let d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=520,this.chatterGain=e.createGain(),this.chatterGain.gain.value=0,this.chatterLfo=e.createOscillator(),this.chatterLfo.type="square",this.chatterLfo.frequency.value=18;let p=e.createGain();p.gain.value=.5;let g=e.createGain();g.gain.value=.5,this.chatterLfo.connect(p).connect(g.gain),u.connect(d).connect(g).connect(this.chatterGain).connect(this.master),this.chatterLfo.start(),h.start(),u.start(),this._loadCut(),this._loadMusic()}async _loadMusic(e=0){let t=this.ctx;if(!this.musicSrc)try{let n=await t.decodeAudioData((await t0()).slice(0)),i=0;for(let a=0;a<n.numberOfChannels;a++){let o=n.getChannelData(a),l=o.length-1;for(;l>i&&Math.abs(o[l])<.001;)l--;i=Math.max(i,l)}let r=t.createBufferSource();r.buffer=n,r.loop=!0,r.loopEnd=Math.min(n.duration,(i+1)/n.sampleRate+.05),r.connect(this.musicGain),r.start(),this.musicSrc=r}catch(n){console.warn("music not loaded",n),e<20&&setTimeout(()=>this._loadMusic(e+1),5e3)}}async _loadCut(e=0){let t=this.ctx;if(!this.cutSrc)try{let n=await t.decodeAudioData((await e0()).slice(0)),i=Math.floor(n.sampleRate*.4),r=n.length-i,a=t.createBuffer(n.numberOfChannels,r,n.sampleRate);for(let c=0;c<n.numberOfChannels;c++){let h=n.getChannelData(c),u=a.getChannelData(c);u.set(h.subarray(0,r));for(let d=0;d<i;d++){let p=d/i;u[d]=h[d]*Math.sin(p*Math.PI/2)+h[r+d]*Math.cos(p*Math.PI/2)}}let o=c=>{let h=t.createBufferSource();h.buffer=a,h.loop=!0;let u=t.createGain();return u.gain.value=0,h.connect(u).connect(this.master),h.start(0,c),{src:h,gain:u}};this.cutP=o(0),this.cutH=o(a.duration/2),this.cutSrc=this.cutP.src;let l=t.currentTime;this.scrapeGain.gain.setTargetAtTime(0,l,.03),this.chatterGain.gain.setTargetAtTime(0,l,.03)}catch(n){console.warn("cutting sound not loaded, using the synthesized one for now",n),e<40&&setTimeout(()=>this._loadCut(e+1),3e3)}}setScrape(e,t,n,i,r=0,a=0){if(!this.ctx)return;let o=this.ctx.currentTime,l=Le(e,0,1),c=Le(Math.log2(1+t)/4.5,0,1),h=Le(r,0,1);if(this.cutSrc){let u=(d,p=i)=>.94+c*.12+d*.05+(p?.08:0);this.cutP.gain.gain.setTargetAtTime(l*Jm*(1+n*.3),o,.04),this.cutP.src.playbackRate.setTargetAtTime(u(l),o,.08),this.cutH.gain.gain.setTargetAtTime(h*Jm*Qm*(1+a*.3),o,.04),this.cutH.src.playbackRate.setTargetAtTime(u(h,!1)*.97,o,.08);return}e=Math.max(l,h*Qm),this.scrapeGain.gain.setTargetAtTime(e*.42,o,.04),this.scrapeBP.frequency.setTargetAtTime(900+l*1700+c*1500+(i?600:0),o,.05),this.chatterGain.gain.setTargetAtTime(l*(.12+n*.5),o,.05)}setMotor(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.motorOsc.frequency.setTargetAtTime(48*e,t,.3),this._sub.frequency.setTargetAtTime(96*e,t,.3),this.whine.frequency.setTargetAtTime(720*e,t,.3),this.chatterLfo.frequency.setTargetAtTime(18*e,t,.3)}_tone(e,t,n,i,r,a={}){let o=this.ctx,l=o.createOscillator();l.type=t,l.frequency.setValueAtTime(e,n),a.to&&l.frequency.exponentialRampToValueAtTime(a.to,n+i*.9);let c=o.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(r,n+(a.attack||.004)),c.gain.exponentialRampToValueAtTime(1e-4,n+i);let h=l;if(a.lp){let u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=a.lp,l.connect(u),h=u}h.connect(c).connect(this.master),l.start(n),l.stop(n+i+.05)}_noise(e,t,n,i,r,a,o=1){let l=this.ctx,c=l.createBufferSource();c.buffer=this.noise;let h=l.createBiquadFilter();h.type=i,h.Q.value=o,h.frequency.setValueAtTime(r,e),a&&h.frequency.exponentialRampToValueAtTime(a,e+t);let u=l.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(n,e+Math.min(.05,t*.3)),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(h).connect(u).connect(this.master),c.start(e,Math.random()*1.5),c.stop(e+t+.05)}_ok(){return this.ctx&&this.audible}tick(){if(!this._ok())return;let e=this.ctx.currentTime;e-this._lastTick<.06||(this._lastTick=e,this._tone(le(2300,2900),"sine",e,.07,.05))}pling(){if(!this._ok())return;let e=this.ctx.currentTime,t=1318.5;this._tone(t,"sine",e,1.4,.22),this._tone(t*2.756,"sine",e,.7,.07),this._tone(t*5.404,"sine",e,.35,.03),this._tone(t*1.5,"triangle",e+.09,1.1,.12),this._tone(t*2,"sine",e+.09,.9,.06)}coin(e=0){if(!this._ok())return;let t=this.ctx.currentTime;if(t-this._lastCoin<.035)return;this._lastCoin=t;let n=1975*Math.pow(1.03,Math.min(e,12));this._tone(n,"square",t,.07,.035,{lp:5e3}),this._tone(n*1.335,"square",t+.06,.16,.035,{lp:5e3})}click(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(620,"sine",e,.06,.1,{to:420}),this._noise(e,.03,.05,"highpass",4e3)}upgrade(){if(!this._ok())return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,n)=>this._tone(t,"triangle",e+n*.055,.22,.14)),this._tone(2093,"sine",e+.22,.4,.05)}levelUp(){if(!this._ok())return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,i)=>this._tone(n,"triangle",e+i*.08,.5,.13)),[523.25,659.25,783.99].forEach(n=>this._tone(n*2,"sawtooth",e+.42,1.1,.05,{lp:2400,attack:.02})),this._tone(2093,"sine",e+.42,1.4,.08)}whoosh(){if(!this._ok())return;let e=this.ctx.currentTime;this._noise(e,.6,.25,"bandpass",300,2600,1.4)}sparkle(){if(!this._ok())return;let e=this.ctx.currentTime;for(let t=0;t<9;t++)this._tone(le(2e3,4200),"sine",e+t*.05+le(0,.03),.25,.05)}pop(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(260,"sine",e,.16,.18,{to:980})}thud(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(140,"sine",e,.18,.2,{to:60}),this._noise(e,.08,.06,"lowpass",900)}denied(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(180,"square",e,.12,.05,{lp:900}),this._tone(140,"square",e+.08,.14,.05,{lp:900})}},ue=new Pd;var r0="phc_A7dwye5bezVusbE2CBYmYW4MeBciMXfZPic3aQ2VfHj9",wy="https://eu.i.posthog.com",a0="1.0.0",Nd="Joel Schneider, supportbanah@gmail.com",o0="wtt_analytics",by=15e3,Sy=60,kd=400,Ey=3e3,Ty=/^(localhost|127\.0\.0\.1|\[::1\]|.*\.local|192\.168\..*|10\..*|172\.(1[6-9]|2\d|3[01])\..*)$/.test(location.hostname),Ay=/\.github\.io$/.test(location.hostname),n0=/[?&]debug/.test(location.search),Ry=/[?&]track/.test(location.search),xt=null,Ln=[],Ld=!1,i0=0,Dd=0,Id=0,ia={mobile:!1,lang:"en"},Cy=0,Py=()=>{let s=new Uint8Array(12);return crypto&&crypto.getRandomValues?crypto.getRandomValues(s):s.forEach((e,t)=>{s[t]=Math.random()*256}),"p_"+Array.from(s,e=>e.toString(36).padStart(2,"0")).join("").slice(0,18)};function Ly(){try{let s=JSON.parse(rt.getItem(o0)||"null");if(s&&s.id)return s}catch{}return{id:Py(),first:Date.now(),sessions:0,play:0,notice:!1,off:!1}}function er(){try{rt.setItem(o0,JSON.stringify(xt))}catch{}}var l0=s=>s>=1e3?Number(s.toPrecision(3)):Math.round(s),tc=s=>Math.round(s/6)/10;function s0(){let s=v;return{session:xt.sessions,min_session:tc(Dd),min_total:tc(xt.play),level:s.level,coins:l0(s.coins||0),pieces:s.pieces,goal:s.goal?s.goal.i+1:0,workshop:s.pres?s.pres.order:1,pile_left:s.pres?s.pres.pile:0,stations:s.stations?s.stations.length:0,varnish:s.varnish?s.varnish.length:0,press:!!s.press,wood:s.wood,device:ia.mobile?"mobile":"desktop",lang:ia.lang,v:a0}}function tr(s=!1){if(!Ln.length||!c0()||Ld&&!s)return;let e=Ln.splice(0,100),t=JSON.stringify({api_key:r0,batch:e}),n=`${wy}/batch/`;if(s&&navigator.sendBeacon)try{if(navigator.sendBeacon(n,new Blob([t],{type:"text/plain"})))return}catch{}Ld=!0,fetch(n,{method:"POST",body:t,keepalive:t.length<6e4,headers:{"Content-Type":"text/plain"}}).then(i=>{if(!i.ok&&i.status>=500)throw new Error(String(i.status))}).catch(()=>{Ln=e.concat(Ln).slice(-kd)}).finally(()=>{Ld=!1})}function c0(){return!!r0&&!!xt&&!xt.off&&(!Ty&&!Ay||Ry)}var Je={get id(){return xt?xt.id:""},get enabled(){return!!xt&&!xt.off},get noticeSeen(){return!!xt&&xt.notice},get collecting(){return c0()},init({mobile:s,lang:e,hadSave:t}){ia={mobile:!!s,lang:e||"en"},xt=Ly(),xt.sessions++,er(),i0=performance.now();let n=Math.floor((Date.now()-xt.first)/864e5);this.track("session_start",{returning:xt.sessions>1,days_since_first:n,had_save:!!t,$set:{sessions:xt.sessions,level:v.level,workshop:v.pres?v.pres.order:1,device:ia.mobile?"mobile":"desktop",lang:ia.lang},$set_once:{first_seen:new Date(xt.first).toISOString(),first_version:a0}}),setInterval(()=>tr(),by),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?(this.track("app_hidden"),er(),tr(!0)):this.track("app_visible")}),window.addEventListener("pagehide",()=>{this.track("session_end",{min_session:tc(Dd),real_min:tc((performance.now()-i0)/1e3)}),er(),tr(!0)}),window.addEventListener("error",i=>{Cy++<5&&this.track("js_error",{msg:String(i.message||"").slice(0,200),at:`${(i.filename||"").split("/").pop()}:${i.lineno||0}`})}),n0&&(window.__analytics={meta:xt,queue:()=>Ln,flush:()=>tr()})},track(s,e={},t=null){if(!xt)return;let n=Date.now();if(n0&&console.log("[analytics]",s,e),xt.off)return;let i=Ln[Ln.length-1];if(t&&i&&i._m===t&&n-i._t<Ey){let a=i.properties;a.count=(a.count||1)+1,e.cost!=null&&(a.cost=l0((a.cost||0)+e.cost));for(let o of Object.keys(e))o!=="cost"&&(a[o]=e[o]);Object.assign(a,s0()),i._t=n;return}let r={event:s,timestamp:new Date(n).toISOString(),properties:{distinct_id:xt.id,...s0(),...e}};t&&(Object.defineProperty(r,"_m",{value:t,enumerable:!1,writable:!0}),Object.defineProperty(r,"_t",{value:n,enumerable:!1,writable:!0})),Ln.push(r),Ln.length>kd&&Ln.splice(0,Ln.length-kd),Ln.length>=50&&tr()},tick(s){!xt||document.visibilityState!=="visible"||(Dd+=s,xt.play+=s,Id+=s,Id>=Sy&&(Id=0,this.track("playing"),er()))},flushNow(){er(),tr(!0)},setLang(s){ia.lang=s},setEnabled(s){xt&&(s||(this.track("analytics_off"),tr(!0),Ln=[]),xt.off=!s,er(),s&&this.track("analytics_on"))},markNotice(){!xt||xt.notice||(xt.notice=!0,er())}};var J=s=>document.getElementById(s),io=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),Iy=io?14:30,nc=io?.08:0,ky=["floatText","flyXp","flyPiece","flyChips","varnishPop","pressPop","stationPop","_bump","_flyCoinsNow"];function yi(s,e){if(e=Math.round(Le(e,0,1)*500)/500,s._k===e)return;let t=s._k!==void 0&&e<s._k-.2;t!==!!s._snap&&(s._snap=t,s.classList.toggle("snap",t)),s._k=e,s.style.transform=`scaleX(${e})`}var Dy=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2;function no(s,e){let t=[];for(let r=0;r<=16;r++){let a=r/16,o=(e.ease||Dy)(a),l=1-o,c=l*l*e.sx+2*l*o*e.mx+o*o*e.tx,h=l*l*e.sy+2*l*o*e.my+o*o*e.ty,u={offset:a,transform:`translate(${c.toFixed(1)}px, ${h.toFixed(1)}px) scale(${e.scale(a).toFixed(3)}) rotate(${e.rot(a).toFixed(1)}deg)`};e.fadeIn&&(u.opacity=a===0?0:1),t.push(u)}let i=s.animate(t,{duration:e.dur,delay:e.delay||0,easing:"linear",fill:"both"});return i.onfinish=()=>{s.remove(),e.done&&e.done()},i}var Ny=0,Uy='<svg viewBox="0 0 64 64"><path d="M32 5l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 24l18-2z" fill="#7fd6ff" stroke="#2a6fb0" stroke-width="4" stroke-linejoin="round"/><path d="M24 22l8-3" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>',Fd=[5,4.2,3,4.6];function ic(s,e,t){let n=Bt[s],i=Fd[s],r=t-i;switch(n.id){case"briquette":return`<rect x="${e-7}" y="${r}" width="14" height="${i}" rx="1.4" fill="${n.col}"/><path d="M${e-3} ${r+.6}v${i-1.2}M${e+2} ${r+.6}v${i-1.2}" stroke="${n.col2}" stroke-width="1"/>`;case"pellet":{let a="";for(let o=0;o<6;o++)a+=`<rect x="${e-7+o*2.4}" y="${r+o%2*1.2}" width="2" height="${i-1.2}" rx="1" fill="${o%2?n.col2:n.col}"/>`;return a}case"board":return`<rect x="${e-9}" y="${r}" width="18" height="${i}" rx="0.6" fill="${n.col}"/><path d="M${e-7} ${r+1}h1M${e-2} ${r+2}h1.5M${e+4} ${r+1.2}h1M${e+1} ${r+2.1}h.8" stroke="${n.col2}" stroke-width="0.9"/>`;default:return`<rect x="${e-8}" y="${r}" width="16" height="${i}" rx="1.6" fill="${n.col}"/><path d="M${e-7} ${r+i/2}q2 -1.6 4 0t4 0t4 0t3 0" stroke="${n.col2}" stroke-width="1" fill="none"/>`}}var By='<span class="t-btn"><span class="t-do"><svg class="t-plus" viewBox="0 0 24 24" fill="none" stroke-linecap="round"><path d="M12 5.5v14M5 12.5h14" stroke="rgba(0,0,0,.28)" stroke-width="8"/><path d="M12 4.5v14M5 11.5h14" stroke="#fff" stroke-width="8"/><path d="M12 4.5v14M5 11.5h14" stroke="#3cbf4b" stroke-width="4.4"/></svg></span></span>',Oy=2;function sc(s,e="#f2d49c",t="#c98640",n=!1){let a=112/s.len,o=1*a,l=Math.ceil(o*2+4*2),c=l/2,h=90,u=[],d=[];for(let f=0;f<=h;f++){let m=f/h,_=s.profile(m);_>=un&&(_=1);let y=116-m*(120-4*2);u.push(`${(c+_*a).toFixed(1)},${y.toFixed(1)}`),d.push(`${(c-_*a).toFixed(1)},${y.toFixed(1)}`)}let p=`M${u.join("L")}L${d.reverse().join("L")}Z`,g=`sg${++Ny}`;return n?`<svg viewBox="0 0 ${l} 120"><path d="${p}" fill="#4a3424" opacity=".55"/></svg>`:`<svg viewBox="0 0 ${l} 120"><defs><linearGradient id="${g}" x1="0" x2="1">
    <stop offset="0" stop-color="${t}"/><stop offset=".38" stop-color="${e}"/><stop offset=".55" stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient>
    <linearGradient id="${g}h" x1="0" x2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path d="${p}" fill="url(#${g})"/><path d="${p}" fill="url(#${g}h)"/></svg>`}function Ud(s){let e=[],t=[];for(let i=0;i<=60;i++){let r=i/60,a=s.profile(r);a>=un&&(a=1);let o=(10+r*80).toFixed(1);e.push(`${o},${(20-a*14).toFixed(1)}`),t.push(`${o},${(20+a*14).toFixed(1)}`)}return`M${e.join("L")}L${t.reverse().join("L")}Z`}function Fy(s){let e=[];for(let t=2;t<=58;t++){let n=t/60,i=s.profile(n);i>=un&&(i=1),e.push(`${(10+n*80).toFixed(1)},${(20-i*14*.62).toFixed(1)}`)}return`M${e.join("L")}`}function Bd(s,e,t){let n=parseInt(s.slice(1),16),i=parseInt(e.slice(1),16),r=a=>Math.round((n>>a&255)*(1-t)+(i>>a&255)*t);return`#${(1<<24|r(16)<<16|r(8)<<8|r(0)).toString(16).slice(1)}`}var Hy=[[14,47],[32,47],[50,47],[23,31],[41,31],[32,15]];function rc(s,e=!1){let t="";for(let i=0;i<Math.min(s,6);i++){let[r,a]=Hy[i];t+=`<circle cx="${r}" cy="${a}" r="9.2" fill="#e8b878" stroke="#7a4522" stroke-width="2.6"/><circle cx="${r}" cy="${a}" r="4.6" fill="none" stroke="#c98640" stroke-width="1.8"/><circle cx="${r}" cy="${a}" r="1.3" fill="#a86a30"/>`}return`<svg viewBox="0 0 64 64"><rect x="3" y="56" width="58" height="6" rx="2" fill="#8a5a32"/><rect x="7" y="61" width="8" height="3" fill="#5a3a1e"/><rect x="28" y="61" width="8" height="3" fill="#5a3a1e"/><rect x="49" y="61" width="8" height="3" fill="#5a3a1e"/>${t}${e?'<circle cx="32" cy="38" r="12" fill="#ffd23f" stroke="#e08a00" stroke-width="3"/><path d="M26 38l4.5 4.5L39 33" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':""}</svg>`}var xi=s=>Math.round(s).toLocaleString(si()==="de"?"de-DE":"en-US"),xn=(s,e)=>{let t=e!=null?s.toFixed(e):String(s);return si()==="de"?t.replace(".",","):t},Od=(s,e)=>s.max-e.max||(s.max?0:s.cost-e.cost),Hd=s=>`<span class="ico">${ht()}</span>\xD7${xn(Math.round(s*10)/10)}`,h0=(s,e)=>Hd(s.value/e.value),ac=class{constructor(e){if(this.game=e,this.shownCoins=0,this.pendingCoins=0,this.modalOpen=!1,this._modalOnClose=null,this._toastT=0,this._queue=[],this._domQ=[],this._domAcc=0,io){document.documentElement.classList.add("touch");for(let t of ky){let n=this[t];this[t]=(...i)=>{this._domQ.push(()=>n.apply(this,i))}}}this.stEls=[],this.vnEls=[],this._build()}_build(){J("coinIco").innerHTML=ht(),J("orderCoin").innerHTML=ht(),J("feverIco").innerHTML=_e.flame,J("hintHand").innerHTML=_e.hand,J("btnCollection").innerHTML=na("grid"),J("btnSettings").innerHTML=na("gear"),J("modalClose").innerHTML=na("close");let e=J("upgrades");e.innerHTML="",this.upEls={};for(let o of bl){let l=document.createElement("button");l.className="up",l.dataset.id=o.id,l.innerHTML=`
        <span class="up-ico">${na(o.icon)}</span>
        <span class="up-txt"><span class="up-name"></span><span class="up-lvl"></span></span>
        <span class="up-badge"></span>
        <span class="up-cost"><span class="ico">${ht()}</span><span class="c"></span></span>`,e.appendChild(l);let c={root:l,name:l.querySelector(".up-name"),lvl:l.querySelector(".up-lvl"),cost:l.querySelector(".up-cost .c"),costIco:l.querySelector(".up-cost .ico"),badge:l.querySelector(".up-badge")};this.upEls[o.id]=c,this._holdToBuy(l,h=>this.game.buyUpgrade(o.id,h))}let t=document.createElement("div");t.className="cust hidden",t.innerHTML=`
      <span class="cust-face">${_e.customer}</span>
      <span class="cust-bubble">
        <span class="cust-want"><span class="cust-sil"></span><span class="cust-n"></span></span>
        <span class="cust-rew"><span class="ico">${ht()}</span><span class="c"></span></span>
        <button class="cust-ok">${_e.check}</button>
        <span class="cust-timer"><span></span></span>
        <svg class="cust-tail" viewBox="-30 -30 35 30" aria-hidden="true"><path class="f" d="M2.4 -25 L0 -24 Q-7 -19 -13.2 -10.6 Q-5 -13.5 0 -12 L2.4 -11.5 Z"/><path class="s" d="M0 -24 Q-7 -19 -13.2 -10.6 Q-5 -13.5 0 -12"/></svg>
      </span>`,J("order").appendChild(t);let n=o=>t.querySelector(o);this._cust={root:t,sil:n(".cust-sil"),n:n(".cust-n"),rew:n(".cust-rew .c"),ok:n(".cust-ok"),timer:n(".cust-timer > span"),face:n(".cust-face")},this._cust.ok.addEventListener("click",()=>{ue.unlock(),this.game.acceptOrder()});let i=document.createElement("button");i.id="pileBtn",i.className="pile",i.innerHTML=`<span class="pile-ico"></span><span class="job-body"><span class="job-label"></span><span class="pilebar"><span id="pileFill"></span><span class="pile-size" aria-hidden="true"></span><span id="pileText"></span></span></span><span class="job-rew"><span class="ico">${_e.brief}</span><span class="c"></span></span>`,J("stats").appendChild(i),this._pile={root:i,ico:i.querySelector(".pile-ico"),fill:i.querySelector("#pileFill"),text:i.querySelector("#pileText"),label:i.querySelector(".job-label"),rew:i.querySelector(".job-rew .c"),size:i.querySelector(".pile-size")},this._placeJob(),i.addEventListener("click",()=>{ue.click(),v.pres.pile<=0?this.game.deliver():this.openOrder()}),J("goalIco").innerHTML=_e.target,J("pointerHand").innerHTML=_e.hand;let r=()=>{v.goal&&gs(v.goal)?this.game.claimGoal():(ue.click(),this.openGoals())};J("goal").addEventListener("click",r),J("goal").addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),r())}),J("btnCollection").addEventListener("click",()=>{ue.click(),this.openCollection()}),J("btnSettings").addEventListener("click",()=>{ue.click(),this.openSettings()});let a=J("btnBench");a.classList.remove("hidden"),a.classList.add("shop-btn"),a.innerHTML=`<span class="ico sb-up">${_e.up}</span><span class="ico sb-coin">${ht()}</span><span class="sb-lbl"></span><span class="num-badge" style="display:none"></span>`,a._badge=a.querySelector(".num-badge"),a.addEventListener("click",()=>{performance.now()-(this._sideClosedAt||0)<600||(ue.click(),this.openShop())}),document.addEventListener("pointerdown",o=>{!this.modalOpen||!this._modalSide||this._modalLocked||J("modalCard").contains(o.target)||(a.contains(o.target)&&(this._sideClosedAt=performance.now()),this.closeModal())},!0),this._buildTags(),J("modalClose").addEventListener("click",()=>{ue.click(),this.closeModal()}),J("modal").addEventListener("pointerdown",o=>{o.target===J("modal")&&!this._modalLocked&&this.closeModal()}),this.applyTexts()}_holdToBuy(e,t){let n=null,i=0,r=null,a=()=>{let h=t(i>0);return i++,h||l(),h},o=()=>{a()&&(n=setTimeout(o,Math.max(55,170-i*12)))},l=()=>{clearTimeout(n),n=null};e.addEventListener("pointerdown",h=>{if(h.button!==void 0&&h.button!==0)return;ue.unlock(),i=0,l(),h.stopPropagation();let u=h.pointerType!=="mouse";if(r={x:h.clientX,y:h.clientY,id:h.pointerId,touch:u},!u){a()&&(n=setTimeout(o,380));return}e.classList.add("press"),n=setTimeout(()=>{r&&o()},450)}),e.addEventListener("pointermove",h=>{!r||!r.touch||h.pointerId!==r.id||Math.hypot(h.clientX-r.x,h.clientY-r.y)>12&&c()});let c=()=>{l(),r=null,e.classList.remove("press")};e.addEventListener("pointerup",h=>{let u=r;if(u&&u.touch&&h.pointerId===u.id&&i===0){let d=e.getBoundingClientRect();h.clientX>=d.left-6&&h.clientX<=d.right+6&&h.clientY>=d.top-6&&h.clientY<=d.bottom+6&&Math.hypot(h.clientX-u.x,h.clientY-u.y)<=12&&a()}c()}),e.addEventListener("click",h=>h.stopPropagation());for(let h of["pointerleave","pointercancel"])e.addEventListener(h,c);e.addEventListener("contextmenu",h=>h.preventDefault())}_tap(e,t){let n=null;e.addEventListener("pointerdown",i=>{n={x:i.clientX,y:i.clientY,t:performance.now()}}),e.addEventListener("click",i=>{i.stopPropagation(),!(io&&n&&performance.now()-n.t>900)&&(ue.unlock(),t(i))})}applyTexts(){document.documentElement.lang=si();for(let e of bl)this.upEls[e.id].name.textContent=U("up_"+e.id);J("btnBench").querySelector(".sb-lbl").textContent=U("sh_btn"),this.refreshUpgrades(!0),this.refreshBadges(),this._goalKey=null,this.refreshGoal(),this.rebuildStations(),this.refreshPile(!0)}update(e){if(nc){if(this._domAcc+=e,this._domAcc<nc)return;if(e=this._domAcc,this._domAcc=0,this._bars){let r=this._bars;this._bars=null,this._setProgress(r.p),this._setFever(r.v,r.on)}let i=this._domQ;this._domQ=[];for(let r of i)r()}let t=Math.max(0,v.coins-this.pendingCoins);Math.abs(t-this.shownCoins)<.5?this.shownCoins=t:this.shownCoins=Lt(this.shownCoins,t,12,e);let n=Te(this.shownCoins);n!==this._coinTxt&&(this._coinTxt=n,J("coinText").textContent=n),this._refreshTimer=(this._refreshTimer||0)-e,this._refreshTimer<=0&&(this._refreshTimer=.15,this.refreshUpgrades(),this.refreshBadges(),this.refreshReveal(),this.refreshGoal(),this.refreshCust(),this.refreshStations(),this._refreshTags(),this._refreshShop(),this._refreshShopBtn(),this._sizeShopBtn()),this._placeTags(),this._syncShopCoins(),this._tickT=(this._tickT||0)-e,this._tickT<=0&&(this._tickT=io?.08:.05,this.tickStations(),this.tickVarnish(),this.tickPress()),this._ptrT=(this._ptrT||0)-e,this._ptrT<=0&&(this._ptrT=.1,this.updatePointer()),this._toastT>0&&(this._toastT-=e,this._toastT<=0&&J("toast").classList.remove("show"))}setLevel(e){if(J("lvlNum").textContent=v.level,J("lvlWord").textContent=U("level"),J("xpFill").style.width=`${Le(v.xp/Kr()*100,0,100)}%`,J("xpText").textContent=`${Te(Math.floor(v.xp))} / ${Te(Kr())} XP`,e){let t=J("lvlBadge");t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}}setOrder(e,t,n,i,r){J("orderIcon").innerHTML=sc(e,n,i),J("orderShape").textContent=at(e.name),J("orderWood").textContent=t,J("orderWood").classList.toggle("special",!!r)}refreshCust(e){let t=this._cust,n=v.cust,i=n?`${n.st}|${n.s}|${n.w}|${n.n}|${n.done}`:"";if(e||i!==t._key){let r=t.root.classList.contains("hidden");if(t._key=i,t.root.classList.toggle("hidden",!n),J("hud").classList.toggle("cust-on",!!n),n){let a=yt.find(l=>l.id===n.s)||yt[0],o=$e(n.w)||$e();t._sil!==`${n.s}|${n.w}`&&(t._sil=`${n.s}|${n.w}`,t.sil.innerHTML=sc(a,o.colA,o.colB)),t.root.classList.toggle("offer",n.st==="offer"),t.root.classList.toggle("active",n.st!=="offer"),t.n.innerHTML=n.st==="offer"?`<b>\xD7${n.n}</b>`:`<b>${Math.min(n.done,n.n)}</b><span class="of">/${n.n}</span>`,t.rew.textContent=Te(n.reward),r&&(t.root.classList.remove("pop"),t.root.offsetWidth,t.root.classList.add("pop")),n.st!=="offer"&&n.done>0&&(t.face.classList.remove("bump"),t.face.offsetWidth,t.face.classList.add("bump"))}r===!!n&&this.onLayout&&this.onLayout()}n&&n.st==="offer"&&(t.timer.style.width=`${Le(n.left/40,0,1)*100}%`)}custCenter(){let e=this._cust.root.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2}}setPieceNo(e=this._pieceN){if(e==null)return;this._pieceN=e;let t=e<1e5?e.toLocaleString(si()==="de"?"de-DE":"en-US"):Te(e),n=U("piece_no",{n:t});n!==this._pieceNo&&(this._pieceNo=n,J("pieceNo").textContent=n)}setOrderValue(e,t){J("orderValue").textContent=Te(e);let n=[];t&&n.push('<span class="mult-tag fire">\xD72</span>');let i=n.join("");i!==this._multHtml&&(this._multHtml=i,J("orderMult").innerHTML=i)}setProgress(e){nc?(this._bars||(this._bars={p:0,v:0,on:!1})).p=e:this._setProgress(e)}setFever(e,t){if(nc){let n=this._bars||(this._bars={p:this._lastP||0,v:0,on:!1});n.v=e,n.on=t}else this._setFever(e,t)}_setProgress(e){this._lastP=e;let t=Math.floor(e*100+1e-6);yi(J("progFill"),e),t!==this._pct&&(this._pct=t,J("progText").textContent=`${t}%`)}_setFever(e,t){yi(J("feverFill"),e),t!==this._feverOn&&(this._feverOn=t,J("feverBar").classList.toggle("on",t),J("feverGlow").classList.toggle("on",t))}showHint(e,t,n){let i=J("hint");e!==this._hintOn&&(this._hintOn=e,i.classList.toggle("show",e)),e&&t!==void 0&&(i.style.left=`${t.toFixed(0)}px`,i.style.top=`${n.toFixed(0)}px`)}refreshUpgrades(e){for(let t of bl){let n=this.upEls[t.id],i=v.up[t.id],r=Yr(t.id),a=Hn(t.id),o=!r&&v.coins>=a,l=`${U("lvl")} ${i} \xB7 ${this._effText(t.id)}`;(e||n._lvl!==l)&&(n._lvl=l,n.lvl.textContent=l);let c=r?U("max"):Te(a);(e||n._cost!==c)&&(n._cost=c,n.cost.textContent=c,n.costIco.style.display=r?"none":""),n.root.classList.toggle("can",o),n.root.classList.toggle("maxed",r);let h=i?String(i):"";n._badge!==h&&(n._badge=h,n.badge.textContent=h)}}_effText(e){let t=fn(e);return e==="tool"?`${(fn("width")*10).toFixed(1)}\xA0mm`:""}flashUpgrade(e){if(!this.upEls[e])return;let t=this.upEls[e].root;t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash")}refreshReveal(){let e=v.pres.order>1,t={lvlRow:e||v.level>=2||v.stats.upgrades>=1,btnCollection:e||fs().length>=2};for(let n in t){let i=J(n);i&&i._shown!==t[n]&&(i._shown=t[n],i.classList.toggle("later-hidden",!t[n]),t[n]&&this._revealed&&(i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")))}this._revealed=!0}refreshBadges(){}machineFloat(e,t,n,i,r=0){let o=performance.now(),l=this._mFloats||(this._mFloats=new Map);for(let[g,f]of l)(o-f.born>1300||!f.el.isConnected)&&l.delete(g);let c=g=>!e.startsWith("st")&&Math.round(2+Math.log10(Math.max(1,g)))<4,h=l.get(e);h?(h.v+=i,h.n=(h.n||0)+r,clearTimeout(h.timer),h.el.remove()):(h={v:i,n:r,x:t,base:n},l.set(e,h));let u=h.el=document.createElement("div"),d=`+${Te(h.v)}`;h.n>0?(u.className="float earn mpc",u.innerHTML=`<span class="mpc-n"><span class="ico">${_e.log}</span>+${h.n}</span><span class="mpc-c"><span class="ico">${ht()}</span>${d}</span>`):(u.className=`float earn ${c(h.v)?"small":""}`,u.innerHTML=`<span class="ico">${ht()}</span>${d}`),u.style.left=`${t}px`,this._fxFontKey!==innerWidth+"x"+innerHeight&&(this._fxFontKey=innerWidth+"x"+innerHeight,this._fxFont=parseFloat(getComputedStyle(J("fx")).fontSize)||11),h.n>0?(h.h=this._fxFont*2.4*1.6,h.w=this._fxFont*2.4*Math.max(1.25+.52*(1+String(h.n).length),.55*(1.25+.52*d.length))):(h.h=this._fxFont*(c(h.v)?1.8:2.4),h.w=h.h*(1.25+.52*d.length)),h.born=o;let p=h.base;for(let g=0;g<6;g++){let f=null;for(let m of l.values()){if(m===h)continue;let _=m.y-m.h*((o-m.born)/1300);Math.abs(m.x-t)<(m.w+h.w)/2+4&&Math.abs(_-p)<(m.h+h.h)/2+2&&(f={risen:_,o:m})}if(!f)break;p=f.risen-(f.o.h+h.h)/2-2}h.y=p,u.style.top=`${p}px`,J("fx").appendChild(u),h.timer=setTimeout(()=>u.remove(),1400)}floatText(e,t,n,i=""){let r=document.createElement("div");r.className=`float ${i}`,r.style.left=`${e}px`,r.style.top=`${t}px`,r.innerHTML=n,J("fx").appendChild(r),setTimeout(()=>r.remove(),1400)}flyCoins(e,t,n,i){this.pendingCoins+=n,this._flyCoinsNow(e,t,n,i)}_flyCoinsNow(e,t,n,i){let r=innerWidth+"x"+innerHeight+"|"+Math.floor(performance.now()/3e3);if(this._coinTgtKey!==r||!this._coinTgt){let c=J("coinIco").getBoundingClientRect();c.width>0&&(this._coinTgtKey=r),this._coinTgt={x:c.left+c.width/2,y:c.top+c.height/2}}let a=this._coinTgt.x,o=this._coinTgt.y;this._flying=this._flying||0,i=Math.max(1,Math.min(i,Iy-this._flying)),this._flying+=i;let l=n/i;for(let c=0;c<i;c++){let h=document.createElement("div");h.className="fly-coin",h.innerHTML=ht(),J("fx").appendChild(h);let u=e+le(-30,30),d=t+le(-20,20),p=u+le(-120,120),g=d+le(-140,-30);no(h,{sx:u,sy:d,mx:p,my:g,tx:a,ty:o,dur:650+le(0,200),delay:c*45,scale:f=>f<.15?f/.15:1-Math.max(0,f-.85)*2.5,rot:f=>f*540,done:()=>{this._flying=Math.max(0,this._flying-1),this.pendingCoins=Math.max(0,this.pendingCoins-l),ue.coin(c),this._bump(J("coinBox"))}})}clearTimeout(this._pendingReset),this._pendingReset=setTimeout(()=>{this.pendingCoins=0,this._flying=0},2500)}flyXp(e,t,n,i,r){let a=!1,o=()=>{a||(a=!0,this.setLevel(r),this._bump(J("lvlRow")))};setTimeout(o,1100),(i>1||n>1)&&this.floatText(e,t+16,`+${n} XP`,"xp");let l=J("lvlBadge").getBoundingClientRect(),c=l.left+l.width/2,h=l.top+l.height/2;for(let u=0;u<i;u++){let d=document.createElement("div");d.className="fly-xp",d.innerHTML=Uy,J("fx").appendChild(d);let p=e+le(-25,25),g=t+le(-15,15),f=p+le(-90,90),m=g+le(-110,-20);no(d,{sx:p,sy:g,mx:f,my:m,tx:c,ty:h,dur:700+le(0,150),delay:120+u*70,scale:_=>_<.15?_/.15:1-Math.max(0,_-.85)*2.5,rot:_=>_*360,done:o})}}_bump(e){let t=performance.now();t-(e._bumpT||0)<200||(e._bumpT=t,e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"))}banner(e,t="",n=!1){let i=J("banner");i.innerHTML=`${e}${t?`<small>${t}</small>`:""}`,i.classList.remove("show"),i.classList.toggle("long",n),i.offsetWidth,i.classList.add("show")}shapeBanner(e,t){this.banner(U("new_shape"),`${U("level_up",{n:e})} \xB7 ${t.map(n=>`${at(n.name)} \xD7${xn(n.mult)}`).join(" \xB7 ")}`)}comboText(e,t,n){this.floatText(e,t-125,`${U("combo")} \xD7${n}`,`combo c${Math.min(n,6)}`)}woodFloat(e,t,n,i){this.floatText(e,t,`<span class="ico">${ht()}</span>${n} \xD7${xn(i)}`,"woodx")}toast(e,t=2.2){let n=J("toast");n.textContent=e,n.classList.add("show"),this._toastT=t}measureInsets(){let e=window.innerHeight,t=window.innerWidth,n=e>=t,i=p=>p&&!p.classList.contains("hidden")&&p.offsetParent!==null;this._placeJob();let r=0,a=["stats","order","menu","pileBtn"];for(let p of a)r=Math.max(r,J(p).getBoundingClientRect().bottom);let o=null,l=null;if(this._ptop){let p=J("btnBench").getBoundingClientRect();p.height&&(o=r,l=p.left,r=Math.max(r,p.bottom))}let c=J("bottom").getBoundingClientRect().top,h=0,u=0,d=J("goal");if(n)i(d)&&(r=Math.max(r,d.getBoundingClientRect().bottom),o!=null&&(o=Math.max(o,d.getBoundingClientRect().bottom)));else{i(d)&&(h=d.getBoundingClientRect().right);let p=J("btnBench").getBoundingClientRect();p.width&&(h=Math.max(h,t-p.left)),u=h}return{top:r+6,bottom:Math.max(0,e-c)+6,left:h,right:u,topSide:o==null?null:o+6,cutX:l}}hudSides(){let e=window.innerWidth,t=0,n=0;for(let i of["stats","pileBtn","goal","statsCol"]){let r=J(i);!r||r.offsetParent===null||r.classList.contains("hidden")||(t=Math.max(t,r.getBoundingClientRect().right))}for(let i of["menu","btnBench"]){let r=J(i);if(!r||r.offsetParent===null)continue;let a=r.getBoundingClientRect();a.width&&(n=Math.max(n,e-a.left))}return{left:t+6,right:n+6}}hudTopIn(e,t){let n=0;for(let i of["stats","pileBtn","order","menu","goal","btnBench"]){let r=J(i);if(!r||r.offsetParent===null||r.classList.contains("hidden"))continue;let a=r.getBoundingClientRect();a.right>e&&a.left<t&&a.top<window.innerHeight/2&&(n=Math.max(n,a.bottom))}return n+6}refreshPile(e=!1,t=!1){let n=this._pile;if(!n)return;let i=v.pres,r=yn(i.order),a=i.pile<=0,o=r-i.pile,l=o/r,c=a?0:Math.max(1,Math.ceil(i.pile/r*6)),h=`${i.pile}|${i.order}|${si()}|${zn()}`;if(h===this._pileKey&&!t)return;this._pileKey=h,c!==this._pileLogs&&(this._pileLogs=c,n.ico.innerHTML=rc(c,a)),n.root.classList.toggle("done",a),n.label.textContent=U("job_title"),n.root.setAttribute("aria-label",U("job_title")),n.rew.textContent=Te(zn());let u=`<span class="of">/${xi(r)}</span>`;a?(n.text.textContent=U("job_deliver"),n.size.textContent=U("job_deliver")):(n.text.innerHTML=`<b>${xi(o)}</b>${u}`,n.size.innerHTML=`<b>${xi(r)}</b>${u}`),t?(n.fill.style.transition="none",yi(n.fill,0),n.fill.offsetWidth,n.fill.style.transition="",n.fill._k=-1,yi(n.fill,l),n.root.classList.remove("intro"),n.root.offsetWidth,n.root.classList.add("intro"),setTimeout(()=>n.root.classList.remove("intro"),2600)):yi(n.fill,l),a&&this._pileDone===!1&&this._bump(n.root),this._pileDone=a}_placeJob(){let e=this._pile&&this._pile.root;if(!e)return;let t=window.innerHeight>=window.innerWidth;if(this._ptop===t)return;this._ptop=t;let n=J("top"),i=J("goal"),r=J("btnBench"),a=J("statsCol");a||(a=document.createElement("div"),a.id="statsCol",n.insertBefore(a,n.firstChild));let o=J("pgRow");o||(o=document.createElement("div"),o.id="pgRow",n.appendChild(o)),t?(n.insertBefore(J("stats"),a),o.append(e,i),n.append(o,r)):(a.append(J("stats"),e),J("hud").insertBefore(i,J("stations")),J("menu").insertBefore(r,J("menu").firstChild)),n.classList.toggle("ptop",t),J("stats").classList.toggle("split",t),e.classList.add("row"),r.classList.toggle("big",t)}flyToJob(e,t){let n=this._pile;if(!n||v.pres.pile<=0||this.modalOpen||(this._logFly=this._logFly||0,this._logFly>=3))return;let i=n.fill.parentElement.getBoundingClientRect();if(!i.width)return;this._logFly++;let r=document.createElement("div");r.className="fly-log",r.innerHTML=_e.log,J("fx").appendChild(r);let a=i.left+Math.max(10,i.width*Le(1-v.pres.pile/yn(v.pres.order),0,1)),o=i.top+i.height/2;no(r,{sx:e,sy:t,mx:e+(a-e)*.3+le(-40,40),my:Math.min(t,o)-60,tx:a,ty:o,dur:700,delay:120,scale:l=>l<.15?l/.15:1-Math.max(0,l-.8)*2,rot:l=>l*200,done:()=>{this._logFly=Math.max(0,this._logFly-1),r.remove(),this._bump(n.root)}})}_perkEffText(e,t){let n=e.eff(t);switch(e.id){case"tools":case"worth":return`+${Math.round((n-1)*100)} %`;case"trader":return at(st[Math.min(n,st.length-1)].name);case"capital":return n?Te(n):"0";case"night":return`${Math.round((hs()-Zs("night")+n)/3600)} h`;default:return""}}_perkShop(){let e=document.createElement("div");e.className="perks";let t=()=>{let n=v.pres.briefe;e.innerHTML=`<div class="perk-head"><span class="ico">${_e.brief}</span><span>${U("briefe")}</span><b>${Te(n)}</b></div>
        <div class="perk-grid">${Za.map(i=>{let r=ii(i.id),a=Gl(i.id),o=a?0:zl(i.id),l=this._perkEffText(i,r),c=a?"":this._perkEffText(i,r+1),h=i.icon==="bag"?_e.bag:i.icon==="coins"?_e.coins:_e[i.icon];return`<div class="perk ${a?"maxed":""}" data-id="${i.id}">
            <span class="perk-ico">${h}</span>
            <span class="perk-lvl"><b>${r}</b><small>/${i.max}</small></span>
            <span class="perk-body"><span class="perk-name">${U("perk_"+i.id)}</span>
              <span class="perk-d">${U("perk_"+i.id+"_d")}</span>
              <span class="perk-eff">${r||i.id==="night"||i.id==="trader"?`<b>${l}</b>`:""}${a?"":`${r||i.id==="night"||i.id==="trader"?" \u2192 ":""}<b class="nx">${c}</b>`}</span></span>
            <span class="perk-btns">
              ${r>0?`<button class="perk-sell" aria-label="\u2212"><span>\u2212</span><small><span class="ico">${_e.brief}</span>${Vl(i.id)}</small></button>`:""}
              ${a?`<span class="perk-max">${U("max")}</span>`:`<button class="btn perk-buy ${n>=o?"":"disabled"}"><span class="ico">${_e.brief}</span>${o}</button>`}
            </span>
          </div>`}).join("")}</div>`,e.querySelectorAll(".perk-buy").forEach(i=>{this._tap(i,()=>{let r=i.closest(".perk").dataset.id;if(this.game.buyPerk(r)){t();let a=e.querySelector(`.perk[data-id="${r}"]`);a&&a.classList.add("bought")}})}),e.querySelectorAll(".perk-sell").forEach(i=>{this._tap(i,()=>{let r=i.closest(".perk").dataset.id;if(this.game.sellPerk(r)){t();let a=e.querySelector(`.perk[data-id="${r}"]`);a&&a.classList.add("sold")}})})};return t(),{root:e,render:t}}_presHow(){let e=yn(v.pres.order);return`<div class="pres-how">
      <span class="how-step"><span class="how-ico">${rc(6,!1)}</span><span class="how-t">${U("how_1",{n:xi(e)})}</span></span>
      <span class="how-arr"></span>
      <span class="how-step"><span class="how-ico ico">${_e.brief}</span><span class="how-t">${U("how_2")}</span></span>
      <span class="how-arr"></span>
      <span class="how-step"><span class="how-ico ico">${_e.chisel}</span><span class="how-t">${U("how_3")}</span></span>
    </div>
    <div class="pres-tip">${U("how_tip",{n:Ll+1})}</div>`}openOrder(){Je.track("open",{what:"big_order"});let e=v.pres,t=yn(e.order),n=document.createElement("div"),i=e.pile/t,r=Math.max(0,t-e.pile);if(n.innerHTML=`
      <div class="ord-top">
        <span class="ord-pile">${rc(e.pile<=0?0:Math.max(1,Math.ceil(i*6)),e.pile<=0)}</span>
        <span class="ord-info">
          <span class="bar ord-bar"><span style="transform:scaleX(${(r/t).toFixed(3)})"></span><b>${xi(r)} / ${xi(t)} ${U("job_units")}</b></span>
          <span class="ord-rew">${U("reward")}: <span class="ico">${_e.brief}</span><b>${zn()}</b>${e.bonus?`<small class="ord-bonus">${U("incl_bonus",{n:e.bonus})}</small>`:""}</span>
        </span>
      </div>${this._presHow()}`,n.appendChild(this._perkShop().root),e.pile<=0){let a=document.createElement("div");a.className="btn-row",a.innerHTML=`<button class="btn big"><span class="ico">${_e.brief}</span>${U("deliver")} +${zn()}</button>`,this._tap(a.firstElementChild,()=>{this.closeModal(),this.game.deliver()}),n.appendChild(a)}this.openModal({title:U("pile",{n:e.order}),sub:U("pile_sub"),body:n,cls:"wide"})}_dlvNewMachines(){let e=v.pres.order,t=o=>ns[Math.min(ns.length-1,Math.max(0,o-1))],n=t(e),i=t(e+1),a=[["st",_e.station],["sd",_e.sand],["vn",_e.varnish],["pr",_e.press]].filter(([o])=>i[o]>n[o]).map(([o,l],c)=>`<span class="dlv-mach" style="animation-delay:${.35+c*.15}s">
          <span class="dlv-mach-ico">${l}${n[o]===0?`<b class="dlv-new">${U("new_badge")}</b>`:""}</span>
          <span class="dlv-mach-n">+${i[o]-n[o]}</span>
          <small>${U("mach_"+o)}</small>
        </span>`).join("");return a?`<div class="dlv-machs"><div class="dlv-machs-h">${U("dlv_new",{n:e+1})}</div><div class="dlv-machs-row">${a}</div></div>`:""}showDeliver(e){let t=document.createElement("div");t.innerHTML=`
      <div class="dlv-big"><span class="ico">${_e.brief}</span>+${e}</div>
      ${this._dlvNewMachines()}
      <div class="pres-tip">${U("dlv_tip")}</div>
      <div class="dlv-shop"></div>
      <div class="dlv-keep"><span class="keep"><span class="ico">${_e.check}</span><b>${U("stays")}:</b> ${U("stays_list")}</span><span class="fresh"><b>${U("resets")}:</b> ${U("resets_list")}</span></div>
      <div class="btn-row"><button class="btn big" data-a="go"><span class="ico">${_e.station}</span>${U("new_workshop")}</button></div>`,t.querySelector(".dlv-shop").appendChild(this._perkShop().root);let n=!1;t.querySelector('[data-a="go"]').addEventListener("click",()=>{n||(n=!0,ue.click(),this.game.newWorkshop())}),this.openModal({title:U("delivered",{n:v.pres.order}),body:t,cls:"center wide"})}fadeOut(e){let t=document.createElement("div");t.className="fadeout",document.body.appendChild(t),setTimeout(e,650)}refreshGoal(){let e=v.goal,t=J("goal");if(!e){t.classList.add("hidden");return}t.classList.remove("hidden");let n=`${e.i}|${e.type}|${e.target}`;n!==this._goalKey&&(this._goalKey=n,J("goalHead").textContent=U("goal",{n:e.i+1}),t.setAttribute("aria-label",`${U("goal",{n:e.i+1})}: ${Ad(e)}`),t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"));let[i,r]=ec(e),a=i>=r,o=`<b>${Te(Math.min(i,r))}</b><span class="of">/${Te(r)}</span>`;o!==this._goalProg&&(this._goalProg=o,J("goalProg").innerHTML=o);let l=`${a}|${e.reward}`;l!==this._goalBtn&&(this._goalBtn=l,J("goalBtn").innerHTML=a?`<span>${U("claim")}</span><span class="r"><span class="ico">${ht()}</span>${Te(e.reward)}</span>`:`<span class="r"><span class="ico">${ht()}</span>${Te(e.reward)}</span>`),t.classList.toggle("done",a);let c=`${o}|${l}|${this._ptop}|${window.innerWidth}`;c!==this._goalFitKey&&(this._goalFitKey=c,this._fitGoal())}_fitGoal(){let e=J("goal");if(e.style.removeProperty("--gfit"),!this._ptop||e.classList.contains("hidden"))return;let t=1;for(let n=0;n<3;n++){let i=e.scrollWidth,r=e.clientWidth;if(i<=r+.5)break;t*=Math.max(.6,r/i*.97),e.style.setProperty("--gfit",t.toFixed(3))}}openGoals(){Je.track("open",{what:"goals"});let e=v.goal,t=new Map,n=e?e.i:_i;for(let a=0;a<Math.min(_i,n);a++)t.set(a,{g:vs(a,0),st:"done"});for(let a of v.goalLog||[])(!e||a.i<e.i)&&t.set(a.i,{g:a,st:"done"});e&&t.set(e.i,{g:e,st:"now"});for(let a=e?e.i+1:_i;a<_i;a++)t.set(a,{g:vs(a,0),st:"next"});let i=document.createElement("div");i.className="goal-list";for(let a of[...t.keys()].sort((o,l)=>o-l)){let{g:o,st:l}=t.get(a),c=document.createElement("div");c.className=`gl-row ${l}`;let h;if(l==="done")h=`<span class="gl-ok">${_e.check}</span>`;else{let[u,d]=ec(o);h=l==="now"?`<span class="gl-prog"><b>${Te(Math.min(u,d))}</b><span class="of">/${Te(d)}</span></span>`:""}c.innerHTML=`
        <span class="gl-n">${a+1}</span>
        <span class="gl-txt">${Ad(o)}</span>
        ${h}
        <span class="gl-rew"><span class="ico">${ht()}</span>${Te(o.reward)}</span>`,i.appendChild(c)}this.openModal({title:U("goals_title"),body:i,cls:"goals"});let r=i.querySelector(".gl-row.now");r&&r.scrollIntoView({block:"center"})}get stationsOpen(){return!1}openStations(){Je.track("open",{what:"stations"}),this.openShop()}closeStations(){}toggleStations(){}get sel(){return null}select(){}_speedInfo(e,t){let n,i,r;if(e==="st"){let a=v.stations[t];if(!a)return null;n=a.lvl,i=n>=ti,r=Xr(n)}else{if(e==="sd")return null;if(e==="vn")return null;{let a=v.press;if(!a)return null;n=a.lvl,i=n>=Xs,r=qa(n)}}return{lvl:n,max:i,cost:r,can:!i&&v.coins>=r}}_buySpeed(e,t,n){let i=this.game,r=v.coins,a=e==="st"?i.buyStationSpeed(t,n):i.buyPressSpeed(n);if(v.coins<r){this.workshop&&this.workshop.upgradeFx(e,t);let o=this._tagEls.get("u"+e+t);o&&(o.classList.remove("flash"),o.offsetWidth,o.classList.add("flash"))}return a}_shopRows(){let e=Cn(),t=this.game,n=v.stations.length,i=mi(),r=ps(),a=v.varnish.length,o=gi(),l=v.press,c=Math.min(Ft.length-1,Math.max(e.fin,gi())),h=Bt.length-1,u=[...["tool"].map(m=>{let _=hi.find(x=>x.id===m),y=cs(m)?["log",at(st.find(x=>!v.woods.includes(x.id)).name)]:null;return{id:m,grp:"main",name:U("up_tool"),label:U("up_tool"),n:v.up[m],of:_.max,lv:0,cost:Hn(m),need:y,buy:x=>t.buyUpgrade(m,x)}}),this._woodRow(),{id:"helper",grp:"main",name:U("up_helper"),label:U("up_helper"),n:v.up.helper,of:hi.find(m=>m.id==="helper").max,lv:0,cost:Hn("helper"),buy:m=>t.buyUpgrade("helper",m),big:!v.up.helper},{id:"st",grp:"st",name:U("sh_st"),label:U("sh_st"),n,of:Math.min(ts,e.st),cost:di(n),buy:()=>t.buyStation(),big:!0},{id:"auto",grp:"st",name:U("st_auto"),label:U("st_auto"),n:i?1:0,of:1,cost:Ws(0),need:n?null:["station",1],buy:()=>t.buyAutoNext(),big:!0}];if(i){let m=r>=Pi?U("sh_stock_max",{a:Te(Ut(r))}):U("sh_stock",{a:Te(Ut(r)),b:Te(Ut(r+1))});u.push({id:"stock",grp:"st",name:m,label:U("sh_stock_s"),n:r,of:Pi,lv:0,cost:Xa(r),quiet:!0,buy:_=>t.buyStock(_)})}let d=Math.min(ns.length-1,Math.max(0,v.pres.order-1)),p=m=>{let _=ns.findIndex(y=>y[m]>0);return _<0?0:Math.max(0,_-d)},g=v.sand.length,f=ds();if((e.sd>0||g)&&u.push({id:"sd",grp:"sd",name:U("sh_sd"),label:U("sh_sd"),n:g,of:Math.min($s,Math.max(e.sd,g)),cost:is(g),need:n<Li?["station",Li]:null,buy:()=>t.buySand(),big:!0}),g){let m=Math.min(pn.length-1,Math.max(e.grit,f)),_=pn[Math.min(f+1,m)];u.push({id:"grit",grp:"sd",name:`${U("p_grit")}: ${at(_.name)} \xD7${xn(_.mult,1)}`,label:U("sh_grit"),mul:Hd(_.mult),n:f,of:m,lv:1,cost:Al(f),buy:()=>t.buyGrit()})}if(e.vn>0||a?u.push({id:"vn",grp:"vn",name:U("tg_new_vn"),label:U("tg_new_vn"),n:a,of:Math.min(ss,Math.max(e.vn,a)),cost:pi(a),need:g<Ii?["sand",Ii]:null,buy:()=>t.buyVarnish(),big:!0}):p("vn")&&u.push({id:"vn",grp:"vn",name:U("tg_new_vn"),label:U("tg_new_vn"),n:0,of:1,cost:pi(0),need:["later",p("vn")],later:p("vn"),buy:()=>!1}),a){let m=Ft[Math.min(o+1,c)];u.push({id:"fin",grp:"vn",name:`${U("p_finish")}: ${at(m.name)} \xD7${xn(m.mult,1)}`,label:at(m.name),mul:Hd(m.mult),n:o,of:c,lv:1,cost:ja(o),buy:()=>t.buyFinish()})}if(e.pr>0||l?u.push({id:"pr",grp:"pr",name:U("pr_title"),label:U("pr_title"),n:l?1:0,of:Math.max(e.pr,l?1:0),cost:ni,need:n<Di?["station",Di]:null,buy:()=>t.buyPress(),big:!0}):p("pr")&&u.push({id:"pr",grp:"pr",name:U("pr_title"),label:U("pr_title"),n:0,of:1,cost:ni,need:["later",p("pr")],later:p("pr"),buy:()=>!1}),l){let m=Bt[Math.min(l.tier+1,h)];u.push({id:"prod",grp:"pr",name:`${U("p_product")}: ${at(m.name)} \xD7${xn(m.mult)}`,label:at(m.name),n:l.tier,of:h,lv:1,cost:Ya(l.tier),buy:()=>t.buyPressProduct()})}for(let m of u)m.max=m.n>=m.of,m.can=!m.max&&!m.need&&v.coins>=m.cost;return u}_woodRow(){let e=this.game,t=st.findIndex(o=>!v.woods.includes(o.id)),n=st.length-1-st.filter(o=>!v.woods.includes(o.id)).length;if(t<0){let o=st[st.length-1];return{id:"wood",grp:"main",name:`${U("wood")}: ${at(o.name)}`,label:at(o.name),mul:h0(o,st[st.length-2]),sub:"",n:1,of:1,cost:0,buy:()=>!1}}let i=st[t],r=st[t-1]||i,a=Math.round(i.value/r.value*10)/10;return{id:"wood",grp:"main",name:`${U("wood")}: ${at(i.name)}`,label:at(i.name),mul:h0(i,r),sub:U("wood_money",{n:xn(a)}),n,of:st.length-1,cost:i.cost,money:!0,buy:o=>{if(o)return!1;let l=v.woods.length;return e.buyWood(i.id),v.woods.length>l}}}_shopView(e){let t=e.filter(r=>r.max||!r.need&&!r.later||r.need&&r.need[0]==="log"),n=new Set(t.map(r=>r.id)),i=r=>{let a=r&&e.find(o=>o.id===r);a&&!a.max&&!a.later&&n.add(r)};return i("wood"),i(this._goalRowId()),this._shop&&i(this._shop.focus),n}_shopVisible(){let e=this._shopRows(),t=this._shopView(e);return e.filter(n=>t.has(n.id)).sort(Od)}_goalRowId(){let e=v.goal;if(!e||gs(e))return null;let t={stationBuy:"st",stationAuto:"auto",wood:"wood",pressBuy:"pr",sandBuy:"sd",varnishBuy:"vn",upHelper:"helper",upgrade:"tool"};return e.point==="upLvl"?e.up:t[e.point]||null}_shopCount(){return this._shopVisible().filter(e=>e.can&&!e.quiet).length}_shopNextCost(){let e=1/0;for(let t of this._shopVisible())!t.can&&!t.quiet&&t.cost>0&&t.cost<e&&(e=t.cost);return e}_shopKeys(){return this._shopVisible().filter(e=>e.can&&!e.quiet).map(e=>`${e.id}:${e.cost}`)}openShop(e=null){Je.track("open",{what:"shop"});let t=document.createElement("div");if(t.className="shop-list",this._shop={list:t,els:new Map,bought:!1,focus:e},this._refreshShop(!0),this.openModal({title:U("sh_title"),body:t,cls:"shop",side:!0,onClose:()=>{this._shopSeen=this._shop&&!this._shop.bought?new Set(this._shopKeys()):null,this._shop=null}}),this._placeSide(),e){let n=this._shop&&this._shop.els.get(e);n&&(n.scrollIntoView({block:"nearest"}),n.classList.add("focus"))}}_shopCoins(e){if(this._coinCopy&&(this._coinCopy.remove(),this._coinCopy=null),!e)return;let t=J("stats").cloneNode(!0);t.classList.add("stats-copy"),t.setAttribute("aria-hidden","true"),t._coin=t.querySelector(".coins"),t._txt=t.querySelector("#coinText"),t._xp=t.querySelector("#xpFill"),t._xpT=t.querySelector("#xpText"),t._lvl=t.querySelector("#lvlNum"),J("modal").insertBefore(t,J("modal").firstChild),this._coinCopy=t,this._syncShopCoins()}_syncShopCoins(){let e=this._coinCopy;if(!e)return;let t=J("stats").getBoundingClientRect(),n=`${t.left}|${t.top}|${t.width}|${t.height}`;e._k!==n&&(e._k=n,Object.assign(e.style,{left:`${t.left}px`,top:`${t.top}px`,width:`${t.width}px`,height:`${t.height}px`}));let i=J("coinText").textContent;e._txt.textContent!==i&&(e._txt.textContent=i);let r=J("coinBox").className;e._coin.className!==r&&(e._coin.className=r);let a=J("xpFill").style.width;e._xp.style.width!==a&&(e._xp.style.width=a);let o=J("xpText").textContent;e._xpT.textContent!==o&&(e._xpT.textContent=o);let l=J("lvlNum").textContent;e._lvl.textContent!==l&&(e._lvl.textContent=l)}_placeSide(){let e=document.documentElement.style;if(window.innerHeight<window.innerWidth||!this._shop)return;let t=J("modalCard"),n=window.innerHeight;if(this._safeB===void 0){let h=document.createElement("div");h.style.cssText="position:fixed;visibility:hidden;height:env(safe-area-inset-bottom,0px)",document.body.appendChild(h),this._safeB=h.getBoundingClientRect().height,h.remove()}let i=n-8-this._safeB,r=Math.round(J("stats").getBoundingClientRect().bottom+6),a=Math.round(J("btnBench").getBoundingClientRect().bottom+8);e.setProperty("--side-top",`${r}px`),e.setProperty("--side-h",`${i-r}px`);let o=J("modalBody"),l=t.getBoundingClientRect().height+Math.max(0,o.scrollHeight-o.clientHeight),c=Math.max(r,Math.min(a,Math.round(i-l)));e.setProperty("--side-top",`${c}px`),e.setProperty("--side-h",`${i-c}px`)}_shopRowEl(e){let t=this._shop,n=document.createElement("button");return n.className="shop-row",n.dataset.id=e,n.innerHTML=`<span class="sr-txt"><span class="sr-line"><span class="sr-name"></span><span class="sr-mul" hidden></span></span><span class="sr-n"></span></span>
      <span class="sr-cost"></span>`,n._name=n.querySelector(".sr-name"),n._mul=n.querySelector(".sr-mul"),n._n=n.querySelector(".sr-n"),n._cost=n.querySelector(".sr-cost"),this._holdToBuy(n,i=>{let r=this._shopRows().find(l=>l.id===e);if(!r||r.max||r.need)return i||ue.denied(),!1;let a=v.coins,o=r.buy(i);return v.coins<a&&(this._shop&&(this._shop.bought=!0),n.classList.remove("flash"),n.offsetWidth,n.classList.add("flash"),this._refreshShop(),r.big)?!1:!!o}),t.els.set(e,n),n}_refreshShop(e){let t=this._shop;if(!t)return;let n=this._shopRows(),i=new Map(n.map(l=>[l.id,l])),r=this._shopView(n),a=n.filter(l=>r.has(l.id)).sort(Od),o=a.map(l=>l.id);if(!e&&t.order){o=t.order.filter(l=>r.has(l));for(let l of a){if(o.includes(l.id))continue;let c=o.findIndex(h=>Od(l,i.get(h))<0);c<0?o.push(l.id):o.splice(c,0,l.id)}}if((e||!t.order)&&(t.list.innerHTML="",t.els.clear()),e||!t.order||o.join()!==t.order.join()){for(let[c,h]of t.els)o.includes(c)||(h.remove(),t.els.delete(c));if(t.order)for(let c of t.els.values())c.dispatchEvent(new Event("pointercancel"));for(let c of o)t.list.appendChild(t.els.get(c)||this._shopRowEl(c));let l=t.order&&o.length>t.order.length;t.order=o,l&&requestAnimationFrame(()=>this._placeSide())}for(let l of t.order){let c=i.get(l),h=t.els.get(l);if(!h||(h.hidden=!c,!c))continue;let u=c.label||c.name;h._nm!==u&&(h._name.textContent=h._nm=u);let d=c.mul||"";h._ml!==d&&(h._ml=d,h._mul.innerHTML=d,h._mul.hidden=!d),h.dataset.g!==c.grp&&(h.dataset.g=c.grp);let p=c.lv||0,g=c.of>1&&!c.later?`${c.n+p} / ${c.of+p}`:"";h._cnt!==g&&(h._cnt=g,h._n.textContent=g,h._n.hidden=!g);let f=c.max?`<span class="ico">${_e.check}</span>`:c.later?`<span class="ico">${_e.lock}</span>`:c.need?`<span class="ico">${_e.lock}</span><span class="ico">${_e[c.need[0]]}</span>${c.need[0]==="log"?c.need[1]:"\xD7"+c.need[1]}`:`<span class="ico">${ht()}</span>${Te(c.cost)}`,m=c.max?"max":c.need?`need${c.need[1]}`:Te(c.cost);h._ck!==m&&(h._ck=m,h._cost.innerHTML=f),h.classList.toggle("can",c.can),h.classList.toggle("done",c.max),h.classList.toggle("locked",!!c.need&&!c.max),h.classList.toggle("later",!!c.later)}}_sizeShopBtn(){let e=J("btnBench"),t="";if(this._ptop){let n=J("top"),i=parseFloat(getComputedStyle(n).rowGap)||6,r=J("pileBtn"),a=r.classList.contains("hidden")?J("goal"):r;if(!a.classList.contains("hidden")){let m=this._pileLift||0,_=Math.max(0,Math.round(a.getBoundingClientRect().top+m-J("stats").getBoundingClientRect().bottom-i));_!==m&&(this._pileLift=_,n.style.setProperty("--pile-lift",`${_}px`))}if(!r.classList.contains("hidden")){let m=J("order"),_=this._ordExt||0,y=m.getBoundingClientRect(),x=parseFloat(getComputedStyle(J("pgRow")).columnGap)||i,M=r.getBoundingClientRect().right+x+parseFloat(getComputedStyle(J("goal")).width),A=Math.max(0,Math.round(y.left+_-M-2*i));A!==_&&(this._ordExt=A,n.style.setProperty("--ord-ext",`${A}px`))}let o=J("pileBtn").getBoundingClientRect(),l=J("goal"),c=l.classList.contains("hidden")?o.bottom:l.getBoundingClientRect().bottom,h=7.6*(parseFloat(getComputedStyle(J("top")).fontSize)||11);t=`${Math.round(Math.max(c-o.top,h))}px`;let u=J("order").getBoundingClientRect(),d=parseFloat(getComputedStyle(J("top")).rowGap)||6,p=J("top"),g=l.classList.contains("hidden")?o.width:Math.max(o.width,l.getBoundingClientRect().width),f=[`${Math.round(c-u.top+d)}px`,`${Math.round(g)}px`,`${Math.round(o.left-u.left)}px`];f.join()!==this._cqKey&&(this._cqKey=f.join(),p.style.setProperty("--cq-top",f[0]),p.style.setProperty("--cq-w",f[1]),p.style.setProperty("--cq-left",f[2]))}else{let n=J("goal"),r=(n.classList.contains("hidden")||!n.offsetParent?J("statsCol"):n).getBoundingClientRect(),a=J("order").getBoundingClientRect(),o=parseFloat(getComputedStyle(J("statsCol")).rowGap)||6,l=[`${Math.round(r.bottom-a.top+o)}px`,"",`${Math.round(r.left-a.left)}px`];if(l.join()!==this._cqKey){this._cqKey=l.join();let c=J("top");c.style.setProperty("--cq-top",l[0]),c.style.setProperty("--cq-left",l[2])}}e.style.width!==t&&(e.style.width=t)}_refreshShopBtn(){let e=J("btnBench"),t=this._shopCount();t!==e._n&&(e._n=t,e._badge.textContent=t,e._badge.style.display=t?"":"none",e.classList.toggle("can",t>0))}_buildTags(){let e=document.createElement("div");e.id="tags",J("hud").insertBefore(e,J("pointer")),this._tagBox=e,this._tagEls=new Map}_tag(e,t){let n=e+t,i=this._tagEls.get(n);if(i)return i;let r=e[0]==="g",a=e[0]==="u";if(i=document.createElement("button"),i.className="tag t-"+(a?"up":e),i.innerHTML=r||e==="ld"?By:e==="sk"?`<span class="sk-fill"></span><span class="ico sk-ico">${_e.log}</span><span class="sk-n"></span>`:`<span class="t-l1"><span class="t-lbl"></span><span class="t-arrow"></span></span><span class="t-l2"><span class="ico t-coin">${ht()}</span><span class="c"></span></span>`,i._c=i.querySelector(".c"),i._name=i.querySelector(".t-name"),i._lbl=i.querySelector(".t-lbl"),i._fill=i.querySelector(".sk-fill"),i._n=i.querySelector(".sk-n"),i._mode="",i.bench=e==="ld",a){let o=e.slice(1);this._holdToBuy(i,l=>this._buySpeed(o,t,l))}else{let o=this.game,l={ld:c=>(c||o.insertStation(t),!1),sk:c=>(c||o.insertStation(t),!1),gst:c=>(c||(ue.click(),this.openShop("st")),!1),gsd:c=>(c||(ue.click(),this.openShop("sd")),!1),gvn:c=>(c||(ue.click(),this.openShop("vn")),!1),gpr:c=>(c||(ue.click(),this.openShop("pr")),!1)}[e];this._holdToBuy(i,l)}return this._tagBox.appendChild(i),this._tagEls.set(n,i),i}_setTagMode(e,t){t!==e._mode&&(e._mode=t,e.dataset.mode=t,e._size=null)}_refreshTags(){let e=this.workshop;if(!e)return;let t=v.coins,n=new Set,i=(r,a,o)=>{r["_"+a]!==o&&(r["_"+a]=o,r.classList.toggle(a,o),r._size=null)};for(let r of e.visible?e.slots:[]){if(r.kind[0]==="g"){let l=this._tag(r.kind,r.i);n.add(l),i(l,"mini",r.w<64);let c=r.kind==="gst"?di(v.stations.length):r.kind==="gsd"?is(v.sand.length):r.kind==="gvn"?pi(v.varnish.length):ni;this._setTagMode(l,"buy"),i(l,"can",t>=c);continue}if(r.kind==="st"){let l=v.stations[r.i];if(!l)continue;let c=us(l)?"tap":l.auto&&l.stock<=Ut(l.cap)*.2?"fill":"";if(c){let h=this._tag("ld",r.i);this._setTagMode(h,c),i(h,"mini",r.w<64),n.add(h)}if(l.auto){let h=this._tag("sk",r.i);n.add(h);let u=Ut(l.cap),d=`${Te(l.stock)} / ${Te(u)}`;h._txt!==d&&(h._txt=d,h._n.textContent=d,h._fill.style.width=`${Math.round(Le(l.stock/u,0,1)*100)}%`,h._size=null),i(h,"low",l.stock>0&&l.stock<=u*.2),i(h,"empty",l.stock<=0)}}let o=this._speedInfo(r.kind,r.i);if(o){let l=this._tag("u"+r.kind,r.i);n.add(l),this._setTagMode(l,o.max?"max":"up");let c=`${U("st_speed")} ${o.lvl}`,h=o.max?U("max"):Te(o.cost);(l._txt!==h||l._lb!==c)&&(l._txt=h,l._lb=c,l._c.textContent=h,l._lbl.textContent=c,l._size=null),i(l,"can",o.can)}}for(let r of this._tagEls.values()){let a=n.has(r);r._on!==a&&(r._on=a,r.classList.toggle("off",!a),r._size=null)}}_placeTags(){let e=this.workshop;if(!e)return;let t=!e.visible||this.modalOpen;if(this._tagHide!==t&&(this._tagHide=t,this._tagBox.classList.toggle("hidden",t)),t)return;let n=`${e.stage.vw}x${e.stage.vh}`;if(this._tagVk!==n){this._tagVk=n;for(let f of this._tagEls.values())f._size=null,f._fullW=0}let i=[],r=[],a=[];for(let f of e.slots){let m=(_,y,x,M)=>{if(!y||!y._on)return;y._size||(y._size={w:y.offsetWidth,h:y.offsetHeight});let{w:A,h:b}=y._size;_.push({el:y,w:A,h:b,left:x-A/2,top:M-b/2,ay:M})};if(f.kind[0]==="g")m(r,this._tagEls.get(f.kind+f.i),f.mx,f.my);else{let _=i.length;f.kind==="st"&&m(i,this._tagEls.get("ld"+f.i),f.mx,f.my);let y=i.length>_?i[_]:null,x=i.length;m(i,this._tagEls.get("u"+f.kind+f.i),f.x+f.w/2,f.y+f.h*.56);let M=i.length>x?i[x]:null;if(M){let A=M.el;A.classList.contains("mini")||(A._fullW=M.w);let b=(A._fullW||M.w)>f.w+4;b!==A.classList.contains("mini")&&(A.classList.toggle("mini",b),A._size=null)}if(y&&M&&M.top<y.top+y.h+2&&(M.top=y.top+y.h+2),f.kind==="st"){let A=i.length;if(m(i,this._tagEls.get("sk"+f.i),f.x+f.w/2,f.y+f.h*.8),i.length>A){let b=i[A],P=b.el;P.classList.contains("mini")||(P._fullW=b.w);let I=(P._fullW||b.w)>f.w+4;I!==P.classList.contains("mini")&&(P.classList.toggle("mini",I),P._size=null),a.push({sk:b,up:M})}}}}r.sort((f,m)=>m.ay-f.ay);let o=i.slice(),l=3,c=e.stage.insets,h=c.bench?c.bench.top:c.shelfTop??c.top,u=f=>!c.bench&&c.topSide!=null&&f.left+f.w<c.cutX-2?c.topSide:h,d=e.stage.vh-c.bottom,p=e.stage.vw-2;for(let f of i)f.el.classList.contains("t-up")&&(f.top=Math.max(Math.min(f.top,d-f.h-2),u(f)),f.left=Math.min(Math.max(f.left,2),p-f.w));for(let{sk:f,up:m}of a)m&&(f.top=m.top+m.h+3,f.left=m.left+(m.w-f.w)/2),f.top=Math.min(f.top,d-f.h-2),f.left=Math.min(Math.max(f.left,2),p-f.w);let g=(f,m,_,y)=>m>=u({left:f,w:_})&&m+y<=d&&f>=2&&f+_<=p&&!o.some(x=>f<x.left+x.w+l&&f+_+l>x.left&&m<x.top+x.h+l&&m+y+l>x.top);for(let f of r){let m=f.el;(Math.abs((m._ax??f.left)-f.left)>6||Math.abs((m._ay??f.top)-f.top)>6)&&(m._dx=m._dy=0),m._ax=f.left,m._ay=f.top;let _=m._dx||0,y=m._dy||0,x=0,M=0;if(g(f.left+_,f.top+y,f.w,f.h)&&(_||y)&&!g(f.left,f.top,f.w,f.h))x=_,M=y;else if(!g(f.left,f.top,f.w,f.h)){let A=1/0;for(let b=-9;b<=6;b++){let P=b*f.h/3;for(let I of[0,-.5,.5,-1,1,-1.5,1.5]){let k=I*f.w,H=(P<0?-P:P*1.4)+Math.abs(k)*1.5;H<A&&g(f.left+k,f.top+P,f.w,f.h)&&(A=H,x=k,M=P)}}}m._dx=x,m._dy=M,f.left+=x,f.top+=M,o.push(f)}for(let f of o){let m=Math.round(f.left),_=Math.round(f.top);f.el._x===m&&f.el._y===_||(f.el._x=m,f.el._y=_,f.el.style.transform=`translate(${m}px, ${_}px)`)}}benchSpot(e,t){let n=this.workshop;if(!n||!n.visible)return null;let i=n.slots.find(a=>a.kind===e&&a.i===t);if(!i)return null;let r={left:i.mx,right:i.mx,top:i.my,bottom:i.my,width:0,height:0};return{offsetParent:!0,bench:!0,getBoundingClientRect:()=>r,closest:()=>null}}tagEl(e,t){let n=this._tagEls&&this._tagEls.get(e+t);return n&&n._on&&!this._tagHide?n:null}rebuildStations(){let e=J("stations");e.innerHTML="",this.stEls=[],this.vnEls=[],this._stBuy=null,this._vnBuy=null,this._vnHead=null,this._pr=null,this._prBuy=null,this._stWrap=document.createElement("div"),this._vnWrap=document.createElement("div"),this._prWrap=document.createElement("div"),this._stWrap.className=this._vnWrap.className=this._prWrap.className="st-group",e.append(this._stWrap,this._vnWrap,this._prWrap),this.refreshStations(!0)}_stationCard(e){let t=document.createElement("div");t.className="st panel",t.innerHTML=`
      <div class="st-head"><span class="st-name">${U("station",{n:e+1})}</span><span class="st-badge"><span class="ico">${_e.log}</span><span class="st-stock"></span></span><span class="st-time"></span></div>
      <div class="st-view">
        <svg viewBox="0 0 100 44" preserveAspectRatio="xMidYMid meet">
          <defs><linearGradient id="stg${e}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" class="s-edge"/><stop offset=".4" class="s-mid"/><stop offset=".6" class="s-mid"/><stop offset="1" class="s-edge"/></linearGradient></defs>
          <rect x="1" y="38" width="98" height="4" rx="2" fill="#24170e"/>
          <rect x="1" y="8" width="8" height="30" rx="2" fill="#5d6d68"/>
          <rect x="91" y="12" width="8" height="26" rx="2" fill="#5d6d68"/>
          <circle cx="5" cy="13" r="1.8" class="st-lamp"/>
          <g class="st-work">
            <path class="st-shape" fill="url(#stg${e})"/>
            <rect class="st-blank" x="10" y="6" width="80" height="28"/>
            <path class="st-tool" d="M0 34.5 L-3.2 43 L3.2 43 Z" fill="#e8ecef"/>
          </g>
        </svg>
        <div class="st-tap"><span class="ico">${_e.hand}</span>${U("st_tap")}</div>
      </div>
      <div class="bar st-bar"><div></div></div>
      <button class="st-speed"><span class="ico sp">${_e.speed}</span><span class="st-lvl"></span><span class="st-cost"><span class="ico">${ht()}</span><span class="c"></span></span></button>
      <button class="st-auto"><span class="ico a-ico">${_e.robot}</span><span class="st-lvl a-lvl">${U("st_auto")}</span><span class="st-cost"><span class="ico a-cico">${ht()}</span><span class="c"></span></span></button>`;let n=r=>t.querySelector(r),i={root:t,time:n(".st-time"),work:n(".st-work"),shape:n(".st-shape"),blank:n(".st-blank"),tool:n(".st-tool"),stops:t.querySelectorAll("stop"),fill:n(".st-bar > div"),speed:n(".st-speed"),lvl:n(".st-lvl"),cost:n(".st-cost .c"),costIco:n(".st-cost .ico"),view:n(".st-view"),auto:n(".st-auto"),autoCost:n(".st-auto .c"),autoIco:n(".st-auto .a-ico"),autoLvl:n(".st-auto .a-lvl"),autoCIco:n(".st-auto .a-cico"),badge:n(".st-badge"),stock:n(".st-stock"),key:""};return t.addEventListener("click",()=>this.game.insertStation(e)),this._holdToBuy(i.auto,r=>{let a=v.stations[e];return a&&a.auto?this.game.buyStationStock(e,r):(r||this.game.buyStationAuto(e),!1)}),this._holdToBuy(i.speed,r=>this.game.buyStationSpeed(e,r)),i}_buyCard(){let e=document.createElement("div");return e.className="st st-buy",e.innerHTML=`
      <div class="st-plus"><span class="ico">${_e.station}</span></div>
      <div class="st-buy-name">${U("st_new")}</div>
      <div class="st-buy-sub">${U("st_new_d")}</div>
      <div class="st-buy-btn"><span class="ico">${ht()}</span><span class="c"></span></div>`,e.addEventListener("click",()=>this.game.buyStation()),{root:e,cost:e.querySelector(".c")}}refreshStations(e){let t=J("stations");if(!(v.pieces>=1||v.stations.length>0))return;let i=!1;for(;this.stEls.length<v.stations.length;){let a=this._stationCard(this.stEls.length);this._stWrap.insertBefore(a.root,this._stBuy?this._stBuy.root:null),this.stEls.push(a),i=!0}let r=v.stations.length<ts;if(r&&!this._stBuy?(this._stBuy=this._buyCard(),this._stWrap.appendChild(this._stBuy.root),i=!0):!r&&this._stBuy&&(this._stBuy.root.remove(),this._stBuy=null,i=!0),this._stBuy){let a=di(v.stations.length),o=Te(a);(e||this._stBuy._c!==o)&&(this._stBuy._c=o,this._stBuy.cost.textContent=o),this._stBuy.root.classList.toggle("can",v.coins>=a)}v.stations.forEach((a,o)=>{let l=this.stEls[o],c=a.lvl>=ti,h=Xr(a.lvl),u=`${U("st_speed")} ${a.lvl}`;(e||l._lvl!==u)&&(l._lvl=u,l.lvl.textContent=u);let d=c?U("max"):Te(h);(e||l._cost!==d)&&(l._cost=d,l.cost.textContent=d,l.costIco.style.display=c?"none":""),l.speed.classList.toggle("can",!c&&v.coins>=h),l.speed.classList.toggle("maxed",c);let p=!!a.auto&&a.cap>=Pi,g=a.auto?Xa(a.cap):Ws(mi()),f=p?U("max"):Te(g),m=a.auto?`${U("st_stock")} ${a.cap}`:U("st_auto");(e||l._ac!==f||l._al!==m)&&(l._ac=f,l._al=m,l.autoCost.textContent=f,l.autoLvl.textContent=m,l.autoIco.innerHTML=a.auto?_e.log:_e.robot,l.autoCIco.style.display=p?"none":""),l.auto.classList.toggle("stock",!!a.auto),l.auto.classList.toggle("maxed",p),l.auto.classList.toggle("can",!p&&v.coins>=g),l._auto!==!!a.auto&&(l._auto=!!a.auto,l.root.classList.toggle("auto",!!a.auto),this.onLayout&&this.onLayout())}),this._refreshVarnish(e)&&(i=!0),this._refreshPress(e)&&(i=!0),i&&this.onLayout&&this.onLayout()}_varnishHead(){let e=document.createElement("div");return e.className="vn-head",e.innerHTML=`
      <span class="vn-title"><span class="ico">${_e.varnish}</span><span class="vn-t">${U("vn_title")}</span></span>
      <span class="vn-shelf"><span class="ico">${_e.shelf}</span><span class="vn-count"></span></span>`,{root:e,shelf:e.querySelector(".vn-shelf"),count:e.querySelector(".vn-count")}}_varnishCard(e){let t=document.createElement("div");t.className="st vn panel",t.innerHTML=`
      <div class="st-head"><span class="st-name">${U("vn_name",{n:e+1})}</span><span class="vn-fin"></span><span class="st-time"></span></div>
      <div class="st-view vn-view">
        <svg viewBox="0 0 100 44" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vnr${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset=".4"/><stop offset=".6"/><stop offset="1"/></linearGradient>
            <linearGradient id="vng${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset=".4"/><stop offset=".6"/><stop offset="1"/></linearGradient>
            <linearGradient id="vnl${e}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#fff" stop-opacity="0"/>
              <stop offset=".2" class="vn-hi" stop-color="#fff" stop-opacity=".8"/>
              <stop offset=".32" class="vn-c" stop-opacity=".35"/>
              <stop offset="1" class="vn-c" stop-opacity=".6"/>
            </linearGradient>
            <clipPath id="vnc${e}"><rect class="vn-clip" x="0" y="0" width="0" height="44"/></clipPath>
          </defs>
          <rect x="1" y="38" width="98" height="4" rx="2" fill="#24170e"/>
          <path d="M9 38l4-8h3l4 8zM80 38l4-8h3l4 8z" fill="#5d6d68"/>
          <path class="vn-ghost" d="${Ud(yt[0])}"/>
          <g class="vn-work">
            <path class="vn-shape" fill="url(#vnr${e})"/>
            <g clip-path="url(#vnc${e})"><path class="vn-wet" fill="url(#vng${e})"/><path class="vn-coat" fill="url(#vnl${e})"/><path class="vn-glint"/></g>
            <g class="vn-gun">
              <path class="vn-mist" d="M-1.4 5L-8 21H8L1.4 5Z"/>
              <rect x="-4" y="-1" width="8" height="5" rx="1.5" fill="#8a96a0"/>
              <rect x="-1.2" y="3.5" width="2.4" height="2" fill="#4a5652"/>
            </g>
          </g>
        </svg>
        <div class="vn-shine"></div>
      </div>
      <div class="bar st-bar vn-bar"><div></div></div>
      <button class="st-speed"><span class="ico sp">${_e.speed}</span><span class="st-lvl"></span><span class="st-cost"><span class="ico">${ht()}</span><span class="c"></span></span></button>
      <button class="vn-up"><span class="ico vn-uico">${_e.varnish}</span><span class="st-lvl"><span class="vn-uname"></span> <span class="vn-umult"></span></span><span class="st-cost"><span class="ico vn-cico">${ht()}</span><span class="c"></span></span></button>`;let n=r=>t.querySelector(r),i={root:t,time:n(".st-time"),fin:n(".vn-fin"),view:n(".vn-view"),shape:n(".vn-shape"),coat:n(".vn-coat"),wet:n(".vn-wet"),glint:n(".vn-glint"),rawStops:t.querySelectorAll(`#vnr${e} stop`),clip:n(".vn-clip"),gun:n(".vn-gun"),mist:n(".vn-mist"),woodStops:t.querySelectorAll(`#vng${e} stop`),coatStops:t.querySelectorAll(".vn-c"),hi:n(".vn-hi"),fill:n(".vn-bar > div"),speed:n(".st-speed"),lvl:n(".st-speed .st-lvl"),cost:n(".st-speed .c"),costIco:n(".st-speed .st-cost .ico"),up:n(".vn-up"),upName:n(".vn-uname"),upMult:n(".vn-umult"),upCost:n(".vn-up .c"),upCIco:n(".vn-cico"),key:""};return i.speed.hidden=!0,i.up.addEventListener("click",r=>{r.stopPropagation(),ue.unlock(),this.game.buyVarnishFinish(e)}),i}_vnBuyCard(){let e=document.createElement("div");return e.className="st st-buy vn-buy",e.innerHTML=`
      <div class="st-plus"><span class="ico">${_e.varnish}</span></div>
      <div class="st-buy-name">${U("vn_new")}</div>
      <div class="st-buy-sub">${U("vn_new_d",{n:Math.round((Ft[0].mult-1)*100)})}</div>
      <div class="st-buy-btn"><span class="ico">${ht()}</span><span class="c"></span></div>`,e.addEventListener("click",()=>this.game.buyVarnish()),{root:e,cost:e.querySelector(".c")}}_refreshVarnish(e){if(!(v.varnish.length>0||v.stations.length>=2)||!this._vnWrap)return!1;let n=!1;for(this._vnHead||(this._vnHead=this._varnishHead(),this._vnWrap.appendChild(this._vnHead.root),n=!0),this._vnHead.root.classList.toggle("has",v.varnish.length>0);this.vnEls.length<v.varnish.length;){let r=this._varnishCard(this.vnEls.length);this._vnWrap.insertBefore(r.root,this._vnBuy?this._vnBuy.root:null),this.vnEls.push(r),n=!0}let i=v.varnish.length<ss;if(i&&!this._vnBuy?(this._vnBuy=this._vnBuyCard(),this._vnWrap.appendChild(this._vnBuy.root),n=!0):!i&&this._vnBuy&&(this._vnBuy.root.remove(),this._vnBuy=null,n=!0),this._vnBuy){let r=pi(v.varnish.length),a=Te(r);(e||this._vnBuy._c!==a)&&(this._vnBuy._c=a,this._vnBuy.cost.textContent=a),this._vnBuy.root.classList.toggle("can",v.coins>=r)}return v.varnish.forEach((r,a)=>{let o=this.vnEls[a],l=r.tier>=Ft.length-1,c=Ft[r.tier];if(e||o._tier!==r.tier){o._tier=r.tier;let d=Ft[Math.min(r.tier+1,Ft.length-1)];o.fin.textContent=`\xD7${xn(c.mult,1)}`,o.fin.style.background=c.col,o.coatStops.forEach((p,g)=>{p.setAttribute("stop-color",c.col),p.setAttribute("stop-opacity",(c.tint*(g?1:.65)).toFixed(2))}),o.hi.setAttribute("stop-opacity",(.35+c.gloss*.6).toFixed(2)),o.glint.style.opacity=(.45+c.gloss*.55).toFixed(2),o.mist.style.fill=c.col,o.upName.textContent=at(d.name),o.upMult.textContent=l?"":`\xD7${xn(d.mult,1)}`,o.up.style.setProperty("--fin",d.col),o.root.style.setProperty("--fin",c.col),o.root.dataset.tier=r.tier}let h=ja(r.tier),u=l?U("max"):Te(h);(e||o._fc!==u)&&(o._fc=u,o.upCost.textContent=u,o.upCIco.style.display=l?"none":""),o.up.classList.toggle("maxed",l),o.up.classList.toggle("can",!l&&v.coins>=h)}),n}tickVarnish(){let e=this._vnHead;if(e){let t=v.shelf.length;t!==e._n&&(e._n=t,e.count.textContent=`${t}/${ki}`,e.shelf.classList.toggle("full",t>=ki),e.shelf.classList.toggle("empty",t===0))}v.varnish.forEach((t,n)=>{let i=this.vnEls[n];if(!i)return;let r=t.busy?`b|${t.shape}|${t.wood}`:"idle";if(r!==i.key)if(i.key=r,i.root.classList.toggle("busy",!!t.busy),t.busy){let c=yt.find(p=>p.id===t.shape)||yt[0],h=$e(t.wood)||$e(),u=Ud(c);i.shape.setAttribute("d",u),i.wet.setAttribute("d",u),i.coat.setAttribute("d",u),i.glint.setAttribute("d",Fy(c)),[h.colB,h.colA,h.colA,h.colB].forEach((p,g)=>{i.rawStops[g].setAttribute("stop-color",Bd(p,"#e6ded2",.55)),i.woodStops[g].setAttribute("stop-color",Bd(p,"#2a1206",.25))})}else i.time.textContent="",i._t="",yi(i.fill,0);if(!t.busy)return;let a=Le(1-t.left/Math.max(.01,t.dur),0,1),o=10+80*a;i.clip.setAttribute("width",o.toFixed(2)),i.gun.setAttribute("transform",`translate(${o.toFixed(2)} ${(Math.random()*.6).toFixed(2)})`),yi(i.fill,a);let l=t.left>10?Ju(t.left):`${Math.max(0,t.left).toFixed(1)}s`;l!==i._t&&(i._t=l,i.time.textContent=l)})}sandCenter(e){return this._slotCenter("sd",e)}varnishCenter(e){let t=this.vnEls[e];if(!t||!this.stationsOpen)return this._slotCenter("vn",e);let n=t.view.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+n.height/2}}varnishPop(e,t=!1){let n=this.vnEls[e];n&&(n.root.classList.remove("done","upg"),n.root.offsetWidth,n.root.classList.add(t?"upg":"done"))}flyPiece(e,t,n,i){let r=this._vnHead;if(!r)return;let a=performance.now();if(a-(this._lastFlyPiece||0)<140)return;this._lastFlyPiece=a;let o=r.shelf.getBoundingClientRect(),l=window.innerWidth,c=window.innerHeight,h=Le(o.left+o.width/2,20,l-20),u=Le(o.top+o.height/2,20,c-20),d=document.createElement("div");d.className="fly-piece",d.innerHTML=sc(n,i.colA,i.colB),J("fx").appendChild(d);let p=e+le(-15,15),g=t+le(-10,10),f=(p+h)/2+le(-60,60),m=Math.min(g,u)-le(60,140);no(d,{sx:p,sy:g,mx:f,my:m,tx:h,ty:u,dur:750,scale:_=>_<.15?_/.15:1-Math.max(0,_-.8)*3,rot:_=>_*200-20,done:()=>this._bump(r.shelf)})}shelfFull(){let e=this._vnHead,t=performance.now();!e||t-(this._lastFull||0)<1200||(this._lastFull=t,e.shelf.classList.remove("shake"),e.shelf.offsetWidth,e.shelf.classList.add("shake"))}_pressCard(){let e=document.createElement("div");e.className="st pr panel",e.innerHTML=`
      <div class="st-head"><span class="st-name">${U("pr_title")}</span><span class="pr-prod"></span><span class="pr-silo"><span class="ico">${_e.silo}</span><span class="pr-n"></span></span></div>
      <div class="st-view pr-view">
        <svg viewBox="0 0 100 44" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="prc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="pr-ca"/><stop offset=".5" class="pr-cb"/><stop offset="1" class="pr-ca"/></linearGradient>
            <pattern id="prp" width="5" height="4" patternUnits="userSpaceOnUse"><rect width="5" height="4" fill="url(#prc)"/><path d="M0 1.5l2.5-1M2.5 3.5l2.5-1" class="pr-cs" stroke-width=".8"/></pattern>
            <clipPath id="prs"><rect x="7" y="9" width="18" height="27" rx="2"/></clipPath>
          </defs>
          <rect x="1" y="38" width="98" height="4" rx="2" fill="#24170e"/>
          <path d="M4 9L16 2.5 28 9z" fill="#8a96a0"/>
          <rect x="5" y="8" width="22" height="30" rx="2" fill="#5d6d68"/>
          <rect x="7" y="9" width="18" height="27" rx="2" fill="#1d1510"/>
          <g clip-path="url(#prs)"><rect class="pr-fill" x="7" y="36" width="18" height="0" fill="url(#prp)"/><rect class="pr-full" x="7" y="9" width="18" height="27" fill="#ff4a3a" opacity="0"/></g>
          <path d="M9.5 12v21" stroke="#fff" stroke-opacity=".2" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M27 31h8.5l3 3" stroke="#8a96a0" stroke-width="2.6" fill="none" stroke-linejoin="round"/>
          <rect x="39" y="6" width="32" height="5" rx="1.5" fill="#7d8a86"/>
          <rect x="40" y="10" width="3.5" height="28" fill="#4a5652"/>
          <rect x="66.5" y="10" width="3.5" height="28" fill="#4a5652"/>
          <rect class="pr-rod" x="53.2" y="11" width="3.6" height="3" fill="#cfd4d9"/>
          <rect class="pr-block" x="47" y="36" width="16" height="0" rx="1" fill="url(#prp)"/>
          <rect class="pr-blockp" x="47" y="36" width="16" height="0" rx="1" opacity="0"/>
          <rect class="pr-ram" x="45" y="14" width="20" height="5" rx="1.2" fill="#e2632f"/>
          <g class="pr-stack"></g>
          <g class="pr-new"></g>
        </svg>
        <div class="vn-shine"></div>
      </div>
      <div class="bar st-bar pr-bar"><div></div></div>
      <button class="st-speed"><span class="ico sp">${_e.speed}</span><span class="st-lvl"></span><span class="st-cost"><span class="ico">${ht()}</span><span class="c"></span></span></button>
      <button class="vn-up pr-up"><span class="ico pr-uico"></span><span class="st-lvl"><span class="vn-uname"></span> <span class="vn-umult"></span></span><span class="st-cost"><span class="ico vn-cico">${ht()}</span><span class="c"></span></span></button>`;let t=i=>e.querySelector(i),n={root:e,prod:t(".pr-prod"),silo:t(".pr-silo"),n:t(".pr-n"),view:t(".pr-view"),svg:t("svg"),fill:t(".pr-fill"),full:t(".pr-full"),ca:e.querySelectorAll(".pr-ca"),cb:t(".pr-cb"),cs:e.querySelectorAll(".pr-cs"),rod:t(".pr-rod"),ram:t(".pr-ram"),block:t(".pr-block"),blockP:t(".pr-blockp"),stack:t(".pr-stack"),out:t(".pr-new"),bar:t(".pr-bar > div"),speed:t(".st-speed"),lvl:t(".st-speed .st-lvl"),cost:t(".st-speed .c"),costIco:t(".st-speed .st-cost .ico"),up:t(".pr-up"),upIco:t(".pr-uico"),upName:t(".vn-uname"),upMult:t(".vn-umult"),upCost:t(".pr-up .c"),upCIco:t(".vn-cico")};return this._holdToBuy(n.speed,i=>this.game.buyPressSpeed(i)),n.up.addEventListener("click",i=>{i.stopPropagation(),ue.unlock(),this.game.buyPressProduct()}),n}_prBuyCard(){let e=document.createElement("div");return e.className="st st-buy pr-buy",e.innerHTML=`
      <div class="st-plus"><span class="ico">${_e.press}</span></div>
      <div class="st-buy-name">${U("pr_title")}</div>
      <div class="st-buy-sub">${U("pr_new_d")}</div>
      <div class="st-buy-btn"><span class="ico">${ht()}</span><span class="c"></span></div>`,e.addEventListener("click",()=>this.game.buyPress()),{root:e,cost:e.querySelector(".c")}}_refreshPress(e){if(!this._prWrap)return!1;let t=v.press,n=!1,i=!t&&v.stations.length>=Di;if(i&&!this._prBuy?(this._prBuy=this._prBuyCard(),this._prWrap.appendChild(this._prBuy.root),n=!0):!i&&this._prBuy&&(this._prBuy.root.remove(),this._prBuy=null,n=!0),this._prBuy){let p=Te(ni);(e||this._prBuy._c!==p)&&(this._prBuy._c=p,this._prBuy.cost.textContent=p),this._prBuy.root.classList.toggle("can",v.coins>=ni)}if(!t)return n;this._pr||(this._pr=this._pressCard(),this._prWrap.appendChild(this._pr.root),n=!0);let r=this._pr,a=t.lvl>=Xs,o=qa(t.lvl),l=`${U("st_speed")} ${t.lvl}`;(e||r._lvl!==l)&&(r._lvl=l,r.lvl.textContent=l);let c=a?U("max"):Te(o);(e||r._cost!==c)&&(r._cost=c,r.cost.textContent=c,r.costIco.style.display=a?"none":""),r.speed.classList.toggle("can",!a&&v.coins>=o),r.speed.classList.toggle("maxed",a);let h=t.tier>=Bt.length-1;if(e||r._tier!==t.tier){r._tier=t.tier;let p=Bt[t.tier],g=Bt[Math.min(t.tier+1,Bt.length-1)];r.prod.textContent=`\xD7${xn(p.mult)}`,r.prod.style.background=p.col,r.blockP.setAttribute("fill",p.col),r.stack.innerHTML=ic(t.tier,84,35.5)+ic(t.tier,84,35.5-Fd[t.tier]),r.out.innerHTML=ic(t.tier,84,35.5-Fd[t.tier]*2),r.upIco.innerHTML=`<svg viewBox="70 22 28 16">${ic(g.id===p.id?t.tier:t.tier+1,84,33)}</svg>`,r.upName.textContent=at(g.name),r.upMult.textContent=h?"":`\xD7${xn(g.mult)}`,r.up.style.setProperty("--fin",g.col),r.root.style.setProperty("--fin",p.col),r.root.dataset.tier=t.tier}let u=Ya(t.tier),d=h?U("max"):Te(u);return(e||r._pc!==d)&&(r._pc=d,r.upCost.textContent=d,r.upCIco.style.display=h?"none":""),r.up.classList.toggle("maxed",h),r.up.classList.toggle("can",!h&&v.coins>=u),n}tickPress(){let e=this._pr,t=v.press;if(!e||!t)return;let n=v.silo,i=Le(n.n/An,0,1);if(e._f===void 0||Math.abs(i-e._f)>.002){e._f=i;let u=27*i;e.fill.setAttribute("y",(36-u).toFixed(2)),e.fill.setAttribute("height",u.toFixed(2))}let r=`${Math.floor(n.n)}/${An}`;if(r!==e._n){e._n=r,e.n.textContent=r;let u=n.n>=An-.5;e.silo.classList.toggle("full",u),e.root.classList.toggle("sfull",u)}if(n.w!==e._w){e._w=n.w;let u=$e(n.w)||$e();e.ca.forEach(d=>d.setAttribute("stop-color",u.colA)),e.cb.setAttribute("stop-color",Bd(u.colA,u.colB,.6)),e.cs.forEach(d=>d.setAttribute("stroke",u.colB))}let a=!!t.busy;a!==e._busy&&(e._busy=a,e.root.classList.toggle("busy",a));let o=a?Le(1-t.left/Math.max(.01,t.dur),0,1):0,l=a?10-5.5*Math.min(1,o*1.15):0,c=a?36-l-5+Math.random()*.35:14;e.ram.setAttribute("y",c.toFixed(2)),e.rod.setAttribute("height",Math.max(.5,c-11).toFixed(2));let h=(36-l).toFixed(2);e.block.setAttribute("y",h),e.block.setAttribute("height",l.toFixed(2)),e.blockP.setAttribute("y",h),e.blockP.setAttribute("height",l.toFixed(2)),e.blockP.setAttribute("opacity",(o*o).toFixed(2)),yi(e.bar,o)}pressCenter(){let e=this._pr;if(!e||!this.stationsOpen)return this._slotCenter("pr",0);let t=e.view.getBoundingClientRect();return{x:t.left+t.width*.62,y:t.top+t.height/2}}pressPop(e=!1){let t=this._pr;t&&(t.root.classList.remove("done","upg"),t.root.offsetWidth,t.root.classList.add(e?"upg":"done"))}flyChips(e,t,n){let i=this._pr;if(!i)return;let r=performance.now();if(r-(this._lastFlyChips||0)<120)return;this._lastFlyChips=r;let a=i.svg.getBoundingClientRect(),o=window.innerWidth,l=window.innerHeight,c=Le(a.left+a.width*.16,12,o-12),h=Le(a.top+a.height*.08,12,l-12);for(let u=0;u<5;u++){let d=document.createElement("div");d.className="fly-chip",d.style.background=n[u%2],J("fx").appendChild(d);let p=e+le(-25,25),g=t+le(-15,15),f=(p+c)/2+le(-70,70),m=Math.min(g,h)-le(40,120),_=le(-720,720);no(d,{sx:p,sy:g,mx:f,my:m,tx:c,ty:h,dur:650+le(0,150),delay:u*45,ease:y=>y*y*(3-2*y),scale:y=>1-y*.4,rot:y=>y*_,fadeIn:!0,done:u===4?()=>this._bump(i.silo):null})}}siloFull(){let e=this._pr,t=performance.now();!e||t-(this._lastSiloFull||0)<1500||(this._lastSiloFull=t,e.silo.classList.remove("shake"),e.silo.offsetWidth,e.silo.classList.add("shake"))}tickStations(){v.stations.forEach((e,t)=>{let n=this.stEls[t];if(!n)return;if(e.auto){let l=Ut(e.cap),c=`${Te(e.stock)}/${Te(l)}`;c!==n._stock&&(n._stock=c,n.stock.textContent=c,n.badge.classList.toggle("empty",e.stock<=0),n.badge.classList.toggle("low",e.stock>0&&e.stock<=l*.2))}let i=e.busy?`b|${e.shape}|${e.wood}`:us(e)?"idle":"wait";if(i!==n.key)if(n.key=i,n.root.classList.toggle("idle",i==="idle"),n.root.classList.toggle("busy",!!e.busy),e.busy){let l=yt.find(h=>h.id===e.shape)||yt[0],c=$e(e.wood)||$e();n.shape.setAttribute("d",Ud(l)),n.stops[0].setAttribute("stop-color",c.colB),n.stops[3].setAttribute("stop-color",c.colB),n.stops[1].setAttribute("stop-color",c.colA),n.stops[2].setAttribute("stop-color",c.colA),n.blank.style.fill=c.colA}else n.time.textContent="",yi(n.fill,0);if(!e.busy)return;let r=Le(1-e.left/Math.max(.01,e.dur),0,1),a=10+80*r;n.blank.setAttribute("x",a.toFixed(2)),n.blank.setAttribute("width",Math.max(0,90-a).toFixed(2)),n.tool.setAttribute("transform",`translate(${a.toFixed(2)} ${(Math.random()*.5).toFixed(2)})`),yi(n.fill,r);let o=e.left>10?Ju(e.left):`${Math.max(0,e.left).toFixed(1)}s`;o!==n._t&&(n._t=o,n.time.textContent=o)})}stationCenter(e){let t=this.stEls[e];if(!t||!this.stationsOpen)return this._slotCenter("st",e);let n=t.view.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+n.height/2}}_slotCenter(e,t){let n=this.workshop,i=n&&n.visible&&n.slots.find(r=>r.kind===e&&r.i===t);return i?{x:i.cx,y:i.y+i.h*.45}:{x:window.innerWidth/2,y:window.innerHeight/2}}stationPop(e){let t=this.stEls[e];t&&(t.root.classList.remove("done"),t.root.offsetWidth,t.root.classList.add("done"))}_pointerTarget(){if(v.pieces>=1){let n=this._woodHint();if(n!==void 0)return n}let e=this._goalTarget();if(e)return e;let t=v.goal;return t&&t.i<_i&&!gs(t)&&t.point==="stationIdle"&&v.stations.some(n=>!n.busy&&!n.auto)?null:this._shopHint()}_shopHint(){return v.pieces<1||(!v.flags.shopFree&&(v.stations.length>0||v.pres.order>1||v.coins>=di(0))&&(v.flags.shopFree=!0),this._shop)||this.modalOpen?null:this._shopRows().some(e=>e.can&&!e.quiet)?J("btnBench"):null}_woodHint(){let e=st.find(t=>!v.woods.includes(t.id));if(!(!e||e.id===Wr.wood||v.coins<e.cost)&&!this._shop&&!this.modalOpen)return J("btnBench")}_goalTarget(){let e=!!this._shop;if(!this.modalOpen&&v.cust&&v.cust.st==="offer"&&!v.flags.custSeen)return this._cust.ok;if(!this.modalOpen&&v.pres.pile<=0&&v.pres.order===1)return this._pile.root;if(!this.modalOpen&&!v.flags.fillSeen){let a=v.stations.findIndex(l=>l.auto&&l.stock<=0),o=a>=0&&this.tagEl("ld",a);if(o)return o}let t=v.goal;if(!t||this.modalOpen&&!e||t.i>=_i&&!t.hand&&t.point!=="pressBuy")return null;if(gs(t))return t.i<Oy?J(e?"modalClose":"goalBtn"):null;let n=v.coins,i=a=>{let o=this._shopRows().find(l=>l.id===a);return!o||!o.can?null:e?this._shop.els.get(a)||null:J("btnBench")},r=a=>a&&e?J("modalClose"):a;switch(t.point){case"upgrade":{let a=null;for(let o of hi)o.id==="helper"||Yr(o.id)||cs(o.id)||Hn(o.id)>n||(!a||Hn(o.id)<Hn(a))&&(a=o.id);return a?i(a):null}case"stationBuy":return i("st");case"stationIdle":{let a=v.stations.findIndex(o=>!o.busy&&!o.auto);return a<0?null:r(this.tagEl("ld",a)||this.benchSpot("st",a))}case"stationAuto":return i("auto");case"wood":{let a=st.find(o=>!v.woods.includes(o.id));return a&&n>=a.cost?i("wood"):null}case"stationSpeed":{let a=v.stations.findIndex(o=>o.lvl<ti&&n>=Xr(o.lvl));return a>=0?r(this.tagEl("ust",a)||this.benchSpot("st",a)):null}case"pressBuy":return i("pr");case"sandBuy":return i("sd");case"varnishBuy":return i("vn");case"upHelper":return i("helper");case"upLvl":return i(t.up);default:return null}}get pointerOn(){return!!this._ptrOn}updatePointer(){let e=J("pointer"),t=this._pointerTarget();t&&t===J("btnBench")&&this._shopSeen&&this._shopKeys().every(_=>this._shopSeen.has(_))&&(t=null);let n=t instanceof Node&&t.classList.contains("shop-row")?t:null;this._ptrRow!==n&&(this._ptrRow&&this._ptrRow.classList.remove("point"),this._ptrRow=n,n&&n.classList.add("point"));let i=J("modalClose"),r=t===i&&this.modalOpen;i._pt!==r&&(i._pt=r,i.classList.toggle("point",r)),(n||r)&&(t=null);let a=t instanceof Node&&t.offsetParent&&t.closest("#hud")?t:null;if(this._ptrGlow!==a&&(this._ptrGlow&&this._ptrGlow.classList.remove("ptr-target"),this._ptrGlow=a,a&&a.classList.add("ptr-target")),e.classList.toggle("ui",!!a),!t||!t.offsetParent){this._ptrOn&&(this._ptrOn=!1,e.classList.remove("show")),this._ptrEl=null;return}if(t!==this._ptrEl){this._ptrEl=t;let _=J("stations");if(t instanceof Node&&_.contains(t)){let y=_.getBoundingClientRect(),x=t.getBoundingClientRect();(x.top<y.top||x.bottom>y.bottom||x.left<y.left||x.right>y.right)&&t.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"})}}let o=t.getBoundingClientRect(),l=window.innerWidth,c=window.innerHeight,h=e.offsetWidth||48,u=o.left+o.width/2,d=o.top+o.height/2,p,g,f;!(c>=l)&&t instanceof Node&&t.closest("#stations")?(p=o.left-h*.55,g=d,f=90):d>c*.5&&!t.bench?(p=u,g=o.top-h*.55,f=180):(p=u,g=o.bottom+h*.55,f=0),p=Le(p,h*.5,l-h*.5),e.style.transform=`translate(${(p-h/2).toFixed(1)}px, ${(g-h/2).toFixed(1)}px) rotate(${f}deg)`,this._ptrOn||(this._ptrOn=!0,e.classList.add("show"))}get blocking(){return this.modalOpen&&!this._modalSide}openModal({title:e,sub:t="",body:n,cls:i="",locked:r=!1,onClose:a=null,side:o=!1}){this._modalSide=o,J("modal").classList.toggle("side",o),J("modalTitle").textContent=e,J("modalSub").textContent=t;let l=J("modalCard");l.className=`modal-card ${i}`,J("modalBody").innerHTML="",typeof n=="string"?J("modalBody").innerHTML=n:J("modalBody").appendChild(n),J("modalClose").style.display=r?"none":"",this._modalLocked=r,J("modal").classList.remove("hidden"),this.modalOpen=!0,this._modalOnClose=a,o||this.game.onModal(!0)}closeModal(){if(!this.modalOpen)return;J("modal").classList.add("hidden"),this.modalOpen=!1;let e=this._modalOnClose;this._modalOnClose=null,this._modalSide||this.game.onModal(!1),this._modalSide=!1,e&&e();let t=()=>{for(;this._queue.length&&!this.modalOpen;)this._queue.shift()()};!this.modalOpen&&this._queue.length&&setTimeout(t,250)}whenFree(e){this.modalOpen?this._queue.push(e):e()}showDaily(e,t,n,i){let r=document.createElement("div"),a=n?`<img class="tool-pic" src="${n}" alt="">`:_e.chisel.replace("#d8dde3","#1d1e23").replace('fill="#fff" opacity=".6"','fill="#b9a8ff" opacity=".55"');n=n!=null;let o=n&&e===7;r.innerHTML=`
      <div class="daily-grid">${t.map((c,h)=>{let u=h+1,d=u<e?"past":u===e?"today":"",p=u===7&&n;return`<div class="daily-day ${d} ${u===7?"big":""}"><div class="dd-n">${U("day",{n:u})}</div>
          <span class="ico">${p?a:u===7?_e.coins:ht()}</span><div class="dd-r">${p?U("tool_6"):Te(c)}</div>${u<e?'<span class="dd-ok">\u2713</span>':""}</div>`}).join("")}</div>
      <div class="btn-row"><button class="btn big" data-a="ok"><span class="ico">${o?a:ht()}</span>${U("collect")} ${o?U("tool_6"):Te(t[e-1])}</button></div>`;let l=!1;r.querySelector('[data-a="ok"]').addEventListener("click",c=>{if(l)return;l=!0,ue.click();let h=c.currentTarget.getBoundingClientRect();this.closeModal(),i(h.left+h.width/2,h.top+h.height/2)}),this.openModal({title:U("daily"),body:r,cls:"center",locked:!0})}openCollection(){Je.track("open",{what:"collection"});let e=$e(),t=document.createElement("div");t.className="coll-grid",yt.forEach(r=>{let a=r.level<=v.level,o=v.shapes[r.id]||0,l=Zr(r.id),c=document.createElement("div");c.className=`coll-card ${a?"":"locked"}`;let h=ui.map((d,p)=>`<span class="ico ${p<l?"":"off"}">${_e.star}</span>`).join(""),u=ui[l];c.innerHTML=`
        <div class="sil">${sc(r,e.colA,e.colB,!a)}${a?"":na("lock")}</div>
        <div class="coll-name">${a?at(r.name):"???"}</div>
        <div class="coll-sub">${a?U("made",{n:Te(o)}):U("unlock_at",{n:r.level})}</div>
        ${a?`<div class="stars">${h}</div><div class="coll-sub">${u?U("mastery_next",{n:u.n}):U("mastery_max")}</div>`:""}`,t.appendChild(c)});let n=document.createElement("div");n.appendChild(t);let i=document.createElement("div");i.className="mastery-legend",i.innerHTML=ui.map(r=>`${r.n}\xD7 \u2192 +${Math.round(r.bonus*100)}%`).join(" &nbsp;\xB7&nbsp; "),n.appendChild(i),this.openModal({title:U("collection"),sub:U("collection_sub"),body:n,cls:"wide"})}openSettings(){Je.track("open",{what:"settings"});let e=v.settings,t=document.createElement("div"),n=(r,a)=>`<div class="seg" data-key="${r}">${a.map(([o,l])=>`<button data-v="${o}" class="${String(e[r])===String(o)?"on":""}">${l}</button>`).join("")}</div>`;t.innerHTML=`
      <div class="set-row"><span>${U("sound")}</span>${n("sound",[[!0,U("on")],[!1,U("off")]])}</div>
      <div class="set-row"><span>${U("music")}</span>${n("music",[[!0,U("on")],[!1,U("off")]])}</div>
      <div class="set-row"><span>${U("vibration")}</span>${n("vibrate",[[!0,U("on")],[!1,U("off")]])}</div>
      <div class="set-row"><span>${U("quality")}</span>${n("quality",[["auto",U("q_auto")],["high",U("q_high")],["low",U("q_low")]])}</div>
      <div class="set-row"><span>${U("language")}</span>${n("lang",[["de","Deutsch"],["en","English"]])}</div>
      <div class="set-row"><span>${U("stats_setting")}</span>${this._statsSeg()}</div>
      <div class="btn-row"><button class="btn ghost" id="btnPrivacy">${U("privacy")}</button><button class="btn ghost" id="btnReset">${U("reset")}</button></div>`,t.querySelectorAll(".seg").forEach(r=>{r.addEventListener("click",a=>{let o=a.target.closest("button");if(!o)return;let l=o.dataset.v;l==="true"&&(l=!0),l==="false"&&(l=!1),r.querySelectorAll("button").forEach(c=>c.classList.toggle("on",c===o)),ue.click(),this.game.setSetting(r.dataset.key,l),r.dataset.key==="lang"&&this.openSettings()})}),t.querySelector('[data-key="lang"]').querySelectorAll("button").forEach(r=>r.classList.toggle("on",r.dataset.v===si())),t.querySelector("#btnReset").addEventListener("click",()=>this.confirmReset()),t.querySelector("#btnPrivacy").addEventListener("click",()=>{ue.click(),this.openPrivacy()}),this.openModal({title:U("settings"),body:t})}_statsSeg(){let e=Je.enabled;return`<div class="seg" data-key="stats"><button data-v="true" class="${e?"on":""}">${U("on")}</button><button data-v="false" class="${e?"":"on"}">${U("off")}</button></div>`}openPrivacy(){let e=document.createElement("div"),t=r=>String(r).replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]),n=Nd?t(Nd):"\u2013";e.innerHTML=`<div class="privacy">${U("privacy_html",{contact:n,id:t(Je.id||"\u2013")})}</div>
      <div class="set-row"><span>${U("stats_setting")}</span>${this._statsSeg()}</div>`;let i=e.querySelector(".seg");i.addEventListener("click",r=>{let a=r.target.closest("button");a&&(i.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o===a)),ue.click(),this.game.setSetting("stats",a.dataset.v==="true"))}),this.openModal({title:U("privacy"),body:e})}showStatsNotice(){if(!Je.collecting||Je.noticeSeen)return;Je.markNotice();let e=document.createElement("div");e.className="stats-note",e.innerHTML=`<span class="sn-t">${U("stats_notice")}</span><button class="sn-more">${U("stats_more")}</button><button class="sn-x" aria-label="Close">${_e.close}</button>`,J("hud").appendChild(e);let t=J("bottom").getBoundingClientRect();e.style.bottom=`${Math.round(window.innerHeight-t.top+8)}px`;let n=!1,i=()=>{n||(n=!0,e.classList.add("out"),setTimeout(()=>e.remove(),400))};e.querySelector(".sn-x").addEventListener("click",()=>{ue.click(),i()}),e.querySelector(".sn-more").addEventListener("click",()=>{ue.click(),i(),this.openPrivacy()}),setTimeout(i,14e3)}confirmReset(){let e=document.createElement("div");e.innerHTML=`<p style="font-weight:500">${U("reset_confirm")}</p>
      <div class="btn-row"><button class="btn grey" data-a="no">${U("cancel")}</button><button class="btn red" data-a="yes">${U("yes")}</button></div>`,e.querySelector('[data-a="no"]').addEventListener("click",()=>this.openSettings()),e.querySelector('[data-a="yes"]').addEventListener("click",()=>this.game.resetAll()),this.openModal({title:U("reset"),body:e,cls:"center"})}machineArrived(e,t){this.whenFree(()=>{this.workshop&&this.workshop.upgradeFx(e,t)})}lockedMachines(){return new Set(this._shopRows().filter(e=>e.big&&e.need&&!e.max&&!e.later&&e.id!=="auto").map(e=>e.id))}machineSeen(e){if(!this._machSeen){this._machSeen=new Set;let t=this.lockedMachines();for(let n of["sd","vn","pr"])t.has(n)||this._machSeen.add(n)}return this._machSeen.has(e)}showUnlocks(e){this._machSeen||(this._machSeen=new Set(["sd","vn","pr"].filter(n=>!e.has(n))));let t=this.lockedMachines();for(let n of e)t.has(n)||this.showMachine(n)}showMachine(e){this.whenFree(()=>{let t=this._shopRows().find(r=>r.id===e);if(!t)return;let n=e==="sd"?{ico:_e.sand,name:U("sh_sd"),stat:`${U("p_grit")}: ${at(pn[ds()].name)} \xD7${xn(pn[ds()].mult,1)}`}:e==="vn"?{ico:_e.varnish,name:U("tg_new_vn"),stat:`${U("p_finish")}: ${at(Ft[gi()].name)} \xD7${xn(Ft[gi()].mult,1)}`}:e==="pr"?{ico:_e.press,name:U("pr_title"),stat:`${U("p_product")}: ${at(Bt[0].name)} \xD7${xn(Bt[0].mult)}`}:{ico:_e.station,name:U("sh_st"),stat:""},i=document.createElement("div");i.innerHTML=`
        <div class="lvl-big mach-big">${n.name}!</div>
        <div class="unlock-row">
          <div class="unlock-card mach">
            <div class="mach-rays"></div>
            <div class="sil">${n.ico}</div>
            <div class="mach-count">${t.n} / ${t.of}</div>
            <div class="unlock-mult">${n.stat}</div>
            <div class="mach-cost"><span class="ico">${ht()}</span>${Te(t.cost)}</div>
          </div>
        </div>
        <div class="btn-row"><button class="btn big" data-a="ok">${U("continue")}</button></div>`,i.querySelector('[data-a="ok"]').addEventListener("click",()=>{ue.click(),this.closeModal()}),ue.pling(),this.openModal({title:U("new_machine"),body:i,cls:"center",locked:!0,onClose:()=>{ue.upgrade(),this.machineSeen(e),this._machSeen.add(e),this.onLayout&&this.onLayout()}})})}showAway(e,t){let n=document.createElement("div"),i=Math.floor(e.sec/3600),r=Math.floor(e.sec%3600/60),a=i>0?`${i} h ${r} min`:r>0?`${r} min`:`${Math.round(e.sec)} s`,o=(f,m,_,y,x="")=>`
      <div class="away-row ${x}">
        <span class="away-ico">${f}</span>
        <span class="away-name">${m}<small>${_}</small></span>
        <span class="away-amt">${y}</span>
      </div>`,l=f=>`<span class="ico">${ht()}</span>+${Te(f)}`,c="";e.helper.earned>=1&&(c+=o(_e.robot,U("up_helper"),U("pieces_n",{n:Te(e.helper.count)}),l(e.helper.earned)));let h=e.order;h&&(c+=h.reward?o(_e.customer,U("cust_done"),`${h.n}/${h.n}`,l(h.reward),"gold"):o(_e.customer,U("cust_order"),"",`<b>${h.done}</b>/${h.n}`)),e.stations.earned>=1&&(c+=o(_e.station,U("st_all"),U("pieces_n",{n:Te(e.stations.count)}),l(e.stations.earned))),e.sand&&e.sand.earned>=1&&(c+=o(_e.sand,U("sd_title"),U("pieces_n",{n:Te(e.sand.count)}),l(e.sand.earned))),e.varnish&&e.varnish.earned>=1&&(c+=o(_e.varnish,U("vn_title"),U("pieces_n",{n:Te(e.varnish.count)}),l(e.varnish.earned))),e.press&&e.press.earned>=1&&(c+=o(_e.press,U("pr_title"),`${Te(e.press.count)}\xD7 ${at(Bt[v.press?v.press.tier:0].name)}`,l(e.press.earned))),e.stations.emptied>0&&(c+=o(_e.log,U("away_empty"),`${e.stations.emptied}\xD7`,`<button class="away-refill"><span class="ico">${_e.log}</span><span class="t">${U("refill")}</span></button>`,"warn")),n.innerHTML=`
      <div class="away-time">${U("away_time",{t:a})}${e.capped?` <small>(${U("away_max",{h:Math.round(hs()/3600)})})</small>`:""}</div>
      ${this._awayJob(e.drained)}
      <div class="away-rows">${c}</div>
      <div class="offline-amount"><span class="ico">${ht()}</span>${Te(e.total)}</div>
      <div class="btn-row"><button class="btn big" data-a="1">${U("collect")}</button></div>`;let u=n.querySelector(".away-refill");u&&u.addEventListener("click",()=>{u.disabled||(v.stations.forEach((f,m)=>{f.auto&&f.stock<Ut(f.cap)&&this.game.insertStation(m)}),u.disabled=!0,u.innerHTML=`<span class="ico">${_e.check}</span>`,u.closest(".away-row").classList.remove("warn"))});let d=!1;n.querySelector('[data-a="1"]').addEventListener("click",()=>{d||(d=!0,ue.click(),t())}),this.openModal({title:U("welcome_back"),body:n,cls:"center",locked:!0});let p=n.querySelector(".aj-gain"),g=n.querySelector(".aj-plus-n b");setTimeout(()=>{if(p&&(p.style.transform=`scaleX(${p.dataset.k})`),!g)return;let f=+g.dataset.n,m=performance.now(),_=y=>{let x=Math.min(1,(y-m)/1100);g.textContent=xi(Math.round(f*(1-Math.pow(1-x,3)))),x<1&&g.isConnected&&requestAnimationFrame(_)};requestAnimationFrame(_)},450)}_awayJob(e){let t=v.pres,n=yn(t.order),i=Le(n-t.pile,0,n),r=Le(i-e,0,n),a=t.pile<=0,o=h=>`${h/n*100}%`,l=a?`<span class="aj-done"><span class="ico">${_e.brief}</span>${U("pile_done_d",{n:Te(zn())})}</span>`:`<span class="aj-left">${U("pile_left",{n:xi(t.pile)})}</span>`,c=e>0?`
        <div class="aj-plus">
          <span class="aj-plus-n">+<b data-n="${e}">0</b></span>
          <span class="aj-plus-t"><b>${U("job_units")}</b><small>${U("away_job_while")}</small></span>
        </div>`:"";return`
      <div class="away-job${a?" done":""}">
        <div class="aj-head">
          <span class="aj-ico">${rc(a?0:Math.max(1,Math.ceil(t.pile/n*6)),a)}</span>
          <span class="aj-title">${U("pile",{n:t.order})}</span>
          <span class="aj-rew"><span class="ico">${_e.brief}</span>${Te(zn())}</span>
        </div>
        ${c}
        <div class="aj-bar">
          <span class="aj-old" style="width:${o(r)}"></span>
          <span class="aj-gain" style="left:${o(r)};width:${o(i-r)}" data-k="1"></span>
          <span class="aj-text">${a?U("pile_done"):`<b>${xi(i)}</b> / ${xi(n)} <span class="u">${U("job_units")}</span>`}</span>
        </div>
        <div class="aj-foot">${l}</div>
      </div>`}};var zy=document.getElementById("loaderFill"),sa=s=>{zy.style.width=`${Math.round(s*100)}%`},Qt=.5,nr=.6,lc=-8.5,ro=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,_s=document.getElementById("c"),ge,In,lo,Ie,tn,q,It,Wn,E={started:!1,phase:"in",phaseT:0,shape:null,lastShape:null,special:null,value:0,spin:0,spinSpeed:lc,fever:0,chainWait:[],feverT:0,hidden:!1,hiddenAt:0,toolX:0,toolR:2,toolVel:0,helperX:0,helperDir:1,helperR:2,chipAcc:0,helperChipAcc:0,intensity:0,roughness:0,sndPlayer:0,sndHelper:0,roughHelper:0,idleSpark:0,bonusTimer:le(170,260),custTimer:25,bonusReady:!1,playTime:0,earnWindow:0,ipsT:0,saveT:0,saveDirty:!1,lastVibe:0,valueKey:"",quality:"high",perfT:0,perfFrames:0},en={x:0,y:0,down:!1,id:-1,has:!1},Oi={area:0,touched:[],rough:0},so={area:0,touched:[],rough:0},u0=new Ji,d0=new de,Gy=new Gt(new w(0,0,1),0),zd=new w,ut=new w,mn=new w,ys=new w;function oa(s){if(!v.settings.vibrate||!navigator.vibrate||navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;let e=performance.now();if(!(e-E.lastVibe<70)){E.lastVibe=e;try{navigator.vibrate(s)}catch{}}}var Yd=6,Vy=2,Wy=1.4,hc=()=>!!v.flags.blackChisel,Wd=s=>s>=ei&&hc()?Yd:vm(s),w0=()=>Wy*(hc()&&v.up.tool>=ei?Vy:1),oc=null;function b0(){if(oc==null){try{oc=ge.toolIcon(Yd,fn("width",ei))}catch(s){console.warn("chisel picture failed",s),oc=""}Zd()}return oc}function Zd(){ge.setToolLook(Wd(v.up.tool),fn("width"))}function S0(){let s=Wd(v.up.tool-1),e=Wd(v.up.tool);Zd(),E.toolPop=1;let t=fn("width")/2,n=ge.tool.position;for(let r of[-t,-t/2,0,t/2,t])ge.rig.localToWorld(ut.set(n.x+r,n.y,n.z)),tn.sparksAt(ut,e>s?10:5,e>=Yd?"#c9b8ff":e>=5?"#7ff6ff":"#ffe7a0",2.4,3,.5);let i=fc(ut.set(n.x,n.y,n.z));q.floatText(i.x,i.y-40,`${(fn("width")*10).toFixed(1)} mm \xB7 ${Te(fn("power")*10)} W`,"small"),e>s&&(E.toolSpin=1,setTimeout(()=>ue.levelUp(),150),q.banner(U("new_tool"),U(`tool_${e}`)),rt.happytime())}var $y=s=>Math.round(250*fn("power",s)*fn("width",s)/.5/10)*10;function E0(s=!0){let e=$a(v.up.tool-1),t=$a(v.up.tool);E.powerPop=1;let n=$r[t],i=ge.tool.position;ge.rig.localToWorld(ut.set(i.x,i.y,i.z)),tn.sparksAt(ut,t>e?18:8,n,3,4,.5);let r=ge.wattScreen;r&&(r.getWorldPosition(mn),tn.sparksAt(mn,t>e?16:6,n,2.2,3,.5)),t>e&&s&&(setTimeout(()=>ue.levelUp(),150),q.banner(U("new_motor"),U("power_tier",{n:t+1})),rt.happytime())}function T0(){if(fn("helper")<=0||!E.shape)return 0;let e=gn(),t=fm(v.up.helper)/Math.pow(Vs(e.hard),td)*Qa(),n=.9*E.shape.len/(t*.85)+1.8;return Gn(E.shape,null,e)/n}function Xy(s){let e=T0();if(e<=0||s<2)return{earned:0,count:0};let t=Math.min(s,hs()),n=Math.max(1e-6,Gn(E.shape,null,gn())),i=e*t/n+(v.helperCarry||0),r=Math.floor(i);return v.helperCarry=Math.min(.999,i-r),v.pieces+=r,{earned:r*n,count:r}}function jy(s){let e=gc();if(!e||s<=0||!E.shape||E.shape.id!==e.s)return null;let t=Math.min(s,e.n-e.done);return t<=0?null:(e.done+=t,v.shapes[e.s]=(v.shapes[e.s]||0)+t,e.done<e.n?{done:e.done,n:e.n,reward:0}:(Je.track("order_done",{shape:e.s,n:e.n,reward:e.reward,away:!0}),v.cust=null,v.stats.orders=(v.stats.orders||0)+1,E.custTimer=le(60,110),{done:e.n,n:e.n,reward:e.reward,shape:e.s}))}function $d(s){let e=wx(s),t=Xy(s),n=jy(t.count);n&&q.refreshCust(!0);let i=D0(s,t.count,t.earned),r=B0(s,t.count,t.earned),a=O0(s,e.count+t.count,e.earned+t.earned),o=e.earned+t.earned+i.earned+r.earned+a.earned+(n?n.reward:0),l=L0(e.count+t.count);if(o<1)return;if(Je.track("offline_earnings",{away_min:Math.round(s/60),earned:Math.round(o),made:e.count+t.count,drained:l}),v.coins+=o,v.total+=o,wt(),s<30){q.flyCoins(window.innerWidth/2,window.innerHeight/2,o,10),q.toast(U("bg_earned",{n:Te(o)}),2.5),n&&n.reward&&q.banner(U("cust_done"),`+${Te(n.reward)}`);return}q.pendingCoins+=o;let c={sec:s,capped:s>hs(),helper:t,stations:e,sand:i,varnish:r,press:a,order:n,total:o,drained:l};q.whenFree(()=>q.showAway(c,()=>{q.closeModal(),q.pendingCoins=Math.max(0,q.pendingCoins-o),q.flyCoins(window.innerWidth/2,window.innerHeight/2,o,12),ue.pling(),Fn()}))}function fc(s){return ys.copy(s),ge.rig.localToWorld(ys),ys.project(ge.camera),{x:(ys.x*.5+.5)*ge.vw,y:(-ys.y*.5+.5)*ge.vh}}var gn=()=>E.wood||$e(),A0=()=>E.special||gn(),R0=()=>{let s=E.special;if(s)return s.chip;let e=gn();return[e.colA,e.colB]},qy=dn-wl-.012,p0=s=>!E.special&&!!gn().bark&&s>qy,Yy=()=>gn().hard*(E.special?E.special.hardMul:1),f0=()=>Math.pow(Vs(gn().hard)*(E.special?E.special.hardMul:1),td),aa=()=>E.feverT>0,Zy=1.2,Ky=.05,Jy=5;function wt(){E.saveDirty=!0}function mc(s=E.lastShape){let e=fs();if(e.length===1)return e[0];let t=e.filter(a=>a!==s),n=0,i=t.map(a=>{let l=1+yt.indexOf(a)*.35+(a.level>=v.level-2?1.5:0);return n+=l,l}),r=Math.random()*n;for(let a=0;a<t.length;a++)if(r-=i[a],r<=0)return t[a];return t[t.length-1]}function Qy(){let s=Math.random();return s<.65?Gs.gold:s<.93?Gs.crystal:Gs.magma}function Xd(){let s=A0();q.setOrder(E.shape,E.special?at(E.special.name):at(gn().name),s.colA,s.colB,E.special),E.valueKey=""}function uc(s=!1){lx();let e=gc(),t=e&&yt.find(c=>c.id===e.s),n=t||(s&&E.shape?E.shape:mc());E.lastShape=n,E.shape=n;let i=null,r=(c,h)=>v.pieces>=c-1&&(v.pieces>=h-1||q._shopCount()===0&&v.coins+(E.value||0)*1.15>=q._shopNextCost()),a=!v.flags.firstGold&&r(11,15),o=!a&&v.flags.firstGold&&!v.flags.gold2&&v.pieces<50&&r(26,30);E.goldFor=null,a||o?(i=Gs.gold,v.flags[a?"firstGold":"gold2"]=!0,E.goldFor=a?"tool":"station"):E.bonusReady&&(i=Qy(),E.bonusReady=!1,q.banner(U("bonus_event"),at(i.name)+` \xD7${i.mult}`)),E.special=i,E.wood=t&&v.woods.includes(e.w)?$e(e.w):$e(),In.setWood(A0()),Ie.setup(n),ge.setPieceLength(n.len),E.value=Gn(n,i,E.wood),E.pieceIdle=0,Xd(),q.setPieceNo(v.pieces+1);let l=In.uniforms;l.uPolish.value=0,l.uSweepAmt.value=0,l.uFlash.value=0,lo.uniforms.uOpacity.value=1,E.phase="in",E.phaseT=0,ge.holder.scale.setScalar(.01),i&&(ue.sparkle(),rt.happytime()),wt()}function Gd(){E.shape&&(E.value=Gn(E.shape,E.special,gn()),E.valueKey="")}function C0(s,e,t,n,i,r,a=-1){let o=Zr(s.id);v.coins+=n,v.total+=n,v.pieces++,v.shapes[s.id]=(v.shapes[s.id]||0)+1,ex(v.pieces)&&Je.track("pieces",{n:v.pieces,by:a<0?"hand":"station"}),q.flyToJob(i.x,i.y),L0(1),a>=0?q.machineFloat("st"+a,i.x,i.y-30,n):q.floatText(i.x,i.y-30,`<span class="ico">${ht()}</span>+${Te(n)}`,`earn ${t?"gold":r<4?"small":""}`),q.flyCoins(i.x,i.y,n,r),a<0&&n>0&&E.chainWait.push({s:s.id,w:e.id,v:n,sp:t?t.id:void 0}),gx(e,t,n,i,a);let l=Zr(s.id);l>o&&(q.toast(`\u2605 ${at(s.name)}: +${Math.round(ui[l-1].bonus*100)}%`,3),ue.sparkle());let c=1+Math.floor(Ja(e.id)/2)+(t?3:0);v.xp+=c;let h=[],u=!1;for(;v.xp>=Kr();)v.xp-=Kr(),v.level++,u=!0,h.push(...yt.filter(d=>d.level===v.level));if(q.flyXp(i.x,i.y+20,c,r<=3?1:Math.min(c+1,4),u),u){Je.track("level_up",{reached:v.level}),setTimeout(()=>ue.levelUp(),250),rt.happytime();for(let d=0;d<4;d++)ge.rig.localToWorld(mn.set(le(-2,2),le(.5,1.5),1)),tn.sparksAt(mn,18,["#6fd3ff","#ffd23f","#ff7ab6","#7dff9a"][d],5,3,.9);h.length?q.shapeBanner(v.level,h):q.banner(U("level_up",{n:v.level}))}wt()}function ex(s){return s<=10||s<=200&&s%25===0||s<=1e3&&s%100===0||s%500===0}function tx(){if(E.goldFor==="tool"){let s=v.up.helper,e=s>0&&s<es?Wa(s):0;return Yr("tool")||cs("tool")?e:Hn("tool")+e}if(E.goldFor==="station"){if(v.stations.length)return 0;let s=v.up.helper,e=s+2<=es?Wa(s)+Wa(s+1):0;return Math.max(di(0),e)}return 0}function P0(){let s=aa(),e=E.value*(s&&!E.special?2:1);E.combo=E.pieceIdle<=Zy?(E.combo||0)+1:1;let t=tx();t>0&&(e=Math.max(e,Math.ceil(t-v.coins+3))),E.combo>=2&&(e+=Math.max(1,Math.ceil(e*Ky*Math.min(E.combo-1,Jy))));let n=E.shape;v.stats.manual++,E.earnWindow+=e,ue.pling(),oa(28);let i=fc(ut.set(0,0,0)),r=Le(Math.round(3+Math.log10(Math.max(1,e))*1.5),4,14),[a,o]=R0();for(let d=0;d<=16;d++){let p=-Ie.len/2+Ie.len*d/16,g=Math.min(Ie.radiusAt(p,Ie.tgt),1.4);ge.rig.localToWorld(mn.set(p,g*.6,g*.8)),tn.sparksAt(mn,5,d%2?"#ffe9a8":"#fff6dd",3.2,2,.7),d%3===0&&(ge.rig.localToWorld(mn.set(p,-g,.3)),tn.chipsAt(mn,ut.set(0,2,2.5),2,a,o,.9))}let l=gc(),c=l&&l.s===n.id;c&&(v.shapes[n.id]=(v.shapes[n.id]||0)+1),C0(n,gn(),E.special,e,i,r),E.combo>=2&&q.comboText(i.x,i.y,E.combo);let h=E.woodBoost;h&&h.n>0&&gn().id===h.id&&(h.n--,q.woodFloat(i.x,i.y-(E.combo>=2?185:125),at(gn().name),h.mult));let u=Ja(gn().id)+1;if(u>1)for(let d=0;d<Math.min(9,u-1);d++)ge.rig.localToWorld(mn.set(le(-Ie.len/2,Ie.len/2),le(.2,1),1)),tn.sparksAt(mn,4,"#ffe27e",2.4,3,.6);c&&(l.done++,q.refreshCust(!0),l.done>=l.n&&(l.st="done",setTimeout(ox,450)))}function jd(s=!1){Wn&&Wn.set(v.pres.pile/yn(v.pres.order),s)}function L0(s){let e=v.pres;if(s<=0||e.pile<=0)return 0;let t=Math.min(e.pile,s);return e.pile-=t,q.refreshPile(),jd(),e.pile===0&&nx(),t}function nx(){Je.track("pile_empty"),q.banner(U("pile_done"),U("pile_done_d",{n:zn()})),setTimeout(()=>ue.levelUp(),200),rt.happytime(),wt()}var gc=()=>v.cust&&v.cust.st==="active"?v.cust:null,ix=()=>v.level>=3&&v.pieces>=15&&v.stations.length>=2,sx=3e4,m0=()=>performance.now()-np>sx;function rx(s){let e=v.cust;if(e&&e.st==="offer"&&m0()){v.cust=null,E.custTimer=le(50,90),q.refreshCust(!0);return}if(!e){if(!ix()||q.modalOpen||m0())return;E.custTimer-=s,E.custTimer<=0&&ax();return}e.st==="offer"&&!q.modalOpen&&(e.left-=s,e.left<=0&&(Je.track("order_expire",{shape:e.s,n:e.n}),v.cust=null,E.custTimer=le(50,90),q.refreshCust(!0)))}function ax(){let s=yt.find(r=>r.id===v.lastCust),e=mc(s||null),t=$e(),n=4+Math.floor(Math.random()*4)+Math.min(6,Math.floor(v.level/8)),i=Math.round(Gn(e,null,t)*n*2);v.cust={s:e.id,w:t.id,n,done:0,reward:i,st:"offer",left:40},v.lastCust=e.id,Je.track("order_offer",{shape:e.id,n,reward:i}),ue.pop(),q.refreshCust(!0)}function ox(){let s=v.cust;if(!s||s.st!=="done")return;Je.track("order_done",{shape:s.s,n:s.n,reward:s.reward}),v.cust=null,v.coins+=s.reward,v.total+=s.reward,v.stats.orders=(v.stats.orders||0)+1;let e=q.custCenter();q.flyCoins(e.x,e.y,s.reward,10),q.floatText(e.x,e.y+30,`+${Te(s.reward)}`,"gold"),q.banner(U("cust_done"),`+${Te(s.reward)}`),ue.levelUp(),rt.happytime(),E.custTimer=le(60,110),q.refreshCust(!0),wt()}var vc=new Set;function I0(s){let e=s==="sd"?v.sand:v.varnish,t=s==="sd"?v.sandShelf:v.shelf,n=-1,i=0;for(let r=0;r<e.length;r++)e[r].busy||vc.has(s+r)||(n<0&&(n=r),i++);return i>t.length?n:-1}function k0(){for(let s of["sd","vn"]){let e=I0(s);if(e>=0)return{kind:s,j:e}}return null}function Kd(s,e,t){vc.delete(s+e);let n=s==="sd"?v.sand:v.varnish,i=s==="sd"?v.sandShelf:v.shelf;for(let a of t)i.push(a);let r=n[e];r&&!r.busy&&(r.wait=1)}function lx(){let s=E.chainWait.splice(0);if(!s.length)return;let e=k0();e&&Kd(e.kind,e.j,s)}function cx(){let s=E.chainWait.splice(0),e=It&&It.beltZ!=null&&E.shape;e&&Ie.mesh.getWorldPosition(ut);let t=s.length?k0():null,n=e?Ie.mesh.parent.rotation.x%(Math.PI*2):0;if(!t){e&&It.pieceToBelt(Ie.geo.clone(),In.snapshot(),ut,E.shape.len,n);return}vc.add(t.kind+t.j);let i=()=>Kd(t.kind,t.j,s);(!e||!It.pieceToMachine(Ie.geo.clone(),In.snapshot(),ut,E.shape.len,n,t.kind,t.j,i))&&i()}function hx(s){for(let e=0;e<v.sand.length;e++){let t=v.sand[e];if(!t.busy){if(!v.sandShelf.length)continue;t.wait=(t.wait||0)+s,t.wait>=.35&&ux(e);continue}t.left-=s,t.left<=0&&dx(e)}}function ux(s){let e=v.sand[s],t=U0(v.sandShelf);t&&(e.busy=!0,e.wait=0,e.shape=t.s,e.wood=t.w,e.sp=t.sp,e.val=t.v,e.dur=Tl(El(e.tier),($e(t.w)||$e()).hard),e.left=e.dur)}function Jd(s,e,t){q.machineFloat(s,e.x,e.y-30,t)}function dx(s){let e=v.sand[s];e.busy=!1,e.left=0,e.wait=0;let t=pn[e.tier].mult,n=e.val*(t-1);v.coins+=n,v.total+=n,v.stats.sanded++;let i=q.sandCenter(s);Jd("sd"+s,i,n),q.flyCoins(i.x,i.y,n,Le(Math.round(1+Math.log10(Math.max(1,n))),2,6));let r=performance.now();r-(E.lastSand||0)<250||(E.lastSand=r,ue.sparkle());let a={s:e.shape,w:e.wood,v:e.val,sp:e.sp},o=I0("vn");if(o>=0){vc.add("vn"+o);let l=()=>Kd("vn",o,[a]);It&&It.hop(s,o,l)||l()}wt()}function D0(s,e,t){let n=N0(v.sand,v.sandShelf,i=>pn[i.tier].mult,(i,r)=>Tl(El(i.tier),r),s,e,t);return v.sandShelf=n.rest,v.stats.sanded+=n.count,{earned:n.earned,count:n.count}}function N0(s,e,t,n,i,r,a){if(!s.length)return{earned:0,count:0,rest:e};let o=Math.min(i,hs()),l=0,c=0,h=[];for(let _ of s){let y=o;if(_.busy){if(y<_.left){_.left-=y,h.push({n:0,m:t(_)});continue}y-=_.left,l+=_.val*(t(_)-1),c++,_.busy=!1,_.left=0,_.wait=0}h.push({n:Math.floor(y/n(_,$e().hard)),m:t(_)})}h.sort((_,y)=>y.m-_.m);let u=e.sort((_,y)=>y.v-_.v),d=r>0?a/r:0,p=r,g=0;for(let _ of h){let y=_.n;for(;y>0;){let x=u[g];if(x&&(p<=0||x.v>=d))l+=x.v*(_.m-1),g++,y--,c++;else if(p>0){let M=Math.min(y,p);l+=M*d*(_.m-1),p-=M,y-=M,c+=M}else break}}let f=u.slice(g),m=(E.shape||yt[0]).id;for(let _=0;_<Math.min(p,ki);_++)f.push({s:m,w:v.wood,v:d});return{earned:l,count:c,rest:f.sort((_,y)=>y.v-_.v).slice(0,ki)}}function U0(s=v.shelf){let e=0;for(let t=1;t<s.length;t++)s[t].v>s[e].v&&(e=t);return s.splice(e,1)[0]}function px(s){for(let e=0;e<v.varnish.length;e++){let t=v.varnish[e];if(!t.busy){if(!v.shelf.length)continue;t.wait=(t.wait||0)+s,t.wait>=.35&&fx(e);continue}t.left-=s,t.left<=0&&mx(e)}}function fx(s){let e=v.varnish[s],t=U0();t&&(e.busy=!0,e.wait=0,e.shape=t.s,e.wood=t.w,e.sp=t.sp,e.val=t.v,e.dur=Cl(Rl(e.tier),($e(t.w)||$e()).hard),e.left=e.dur,q.tickVarnish())}function mx(s){let e=v.varnish[s];e.busy=!1,e.left=0,e.wait=0;let t=e.val*(Ft[e.tier].mult-1);v.coins+=t,v.total+=t,v.stats.varnished++;let n=q.varnishCenter(s);q.varnishPop(s),Jd("vn"+s,n,t),q.flyCoins(n.x,n.y,t,Le(Math.round(1+Math.log10(Math.max(1,t))),2,6));let i=performance.now();i-(E.lastShine||0)<250||(E.lastShine=i,ue.sparkle()),wt()}function B0(s,e,t){let n=N0(v.varnish,v.shelf,i=>Ft[i.tier].mult,(i,r)=>Cl(Rl(i.tier),r),s,e,t);return v.shelf=n.rest,v.stats.varnished+=n.count,{earned:n.earned,count:n.count}}function gx(s,e,t,n,i){if(!v.press||!(t>0))return;let r=v.silo;if(r.n+1>An){let o=An-1;r.v=r.n>0?r.v*o/r.n:0,r.n=o,q.siloFull()}r.n+=1,r.v+=t*od,r.w=s.id;let a=e?e.chip:[s.colA,s.colB];n&&q.flyChips(n.x,n.y,a),It.chipsTo(i,a)}function vx(s){let e=v.press;if(e){if(!e.busy){if(v.silo.n<jr)return;e.wait=(e.wait||0)+s,e.wait>=.4&&_x();return}e.left-=s,e.left<=0&&yx()}}function _x(){let s=v.press,e=v.silo,t=Math.min(jr,e.n);s.val=e.n>0?e.v*t/e.n:0,e.v-=s.val,e.n-=t,e.n<1e-6&&(e.n=0,e.v=0),s.busy=!0,s.wait=0,s.dur=Pl(s.lvl,$e().hard),s.left=s.dur,q.tickPress()}function yx(){let s=v.press,e=s.val*Bt[s.tier].mult;s.busy=!1,s.left=0,s.wait=0,s.val=0,v.coins+=e,v.total+=e,v.stats.pressed++;let t=q.pressCenter();q.pressPop(),It.pressPop(),Jd("pr",t,e),q.flyCoins(t.x,t.y,e,Le(Math.round(1+Math.log10(Math.max(1,e))),2,6)),ue.thud(),wt()}function O0(s,e,t){let n=v.press;if(!n)return{earned:0,count:0};let i=Math.min(s,hs()),r=0,a=0,o=Bt[n.tier].mult;n.busy&&(i<n.left?(n.left-=i,i=0):(i-=n.left,r+=n.val*o,a++,n.busy=!1,n.left=0,n.val=0,n.wait=0));let l=v.silo,c=l.n+e,h=c>0?(l.v+t*od)/c:0,u=Math.floor(i/Pl(n.lvl,$e().hard)),d=Math.min(u,Math.floor(c/jr));r+=d*jr*h*o,a+=d;let p=Math.min(An,c-d*jr);return l.n=p,l.v=p*h,e>0&&(l.w=v.wood),v.stats.pressed+=a,{earned:r,count:a}}var ao=(s,e)=>bm(s,e)/Qa();function cc(s){return $e(s.wood)||$e()}function xx(s){for(let e=0;e<v.stations.length;e++){let t=v.stations[e];if(!t.busy){t.auto&&t.stock>0&&(t.wait=(t.wait||0)+s,t.wait>=.45&&F0(e,!0));continue}t.left-=s,t.left<=0&&Mx(e)}}function F0(s,e){let t=v.stations[s],n=mc(null),i=$e();t.busy=!0,t.wait=0,t.shape=n.id,t.wood=i.id,t.val=Gn(n,null,i)*Sl,t.dur=ao(t.lvl,i.hard),!v.stats.stationPieces&&!v.stations.some(r=>r.busy&&r!==t)&&(t.dur=Math.min(t.dur,8)),t.left=t.dur,e?t.stock=Math.max(0,(t.stock||0)-1):(v.stats.inserts++,ue.thud(),oa(12)),q.tickStations(),wt()}function Mx(s){let e=v.stations[s];e.busy=!1,e.left=0,v.stats.stationPieces++;let t=yt.find(r=>r.id===e.shape)||yt[0],n=q.stationCenter(s);q.stationPop(s),ue.pop();let i=Le(Math.round(2+Math.log10(Math.max(1,e.val))),3,8);C0(t,cc(e),null,e.val,n,i,s)}function wx(s){let e=0,t=0,n=0,i=0,r=s;for(let a of v.stations){if(a.auto){let o=r;if(!a.busy){if(!(a.stock>0))continue;let c=mc(null),h=$e();a.stock--,a.shape=c.id,a.wood=h.id,a.val=Gn(c,null,h)*Sl,a.dur=ao(a.lvl,h.hard),a.left=a.dur,a.busy=!0}if(o<a.left){a.left-=o;continue}o-=a.left;let l=Math.min(a.stock,Math.floor(o/a.dur));a.stock-=l,o-=l*a.dur,a.stock>0?(a.stock--,a.left=a.dur-o):(a.busy=!1,i++,a.left=0,a.wait=0),t+=(1+l)*a.val,n+=1+l;continue}a.busy&&(a.left=Math.max(.35+e*.3,a.left-s),e++)}return v.pieces+=n,v.stats.stationPieces+=n,{earned:t,count:n,emptied:i}}function dc(){if(!v.goal&&!Td()){v.goal=null;return}let s=fs(),e=Gn(s[s.length-1],null),t=v.goal?v.goal.i+1:0,n=vs(t,e);for(let i=0;i<40&&gs(n);i++)n=vs(++t,e);v.goal=n,wt()}function bx(){v.stats.fevers++,Je.track("fever",{n:v.stats.fevers}),E.feverT=rd,E.fever=0,ue.whoosh(),q.banner(U("fever")),oa(40),E.valueKey=""}function Vd(s,e,t,n,i,r,a=!1){if(n<=0)return;ge.rig.localToWorld(ut.copy(s)),mn.copy(e).multiplyScalar(r).addScaledVector(t,1.4).applyQuaternion(ge.rig.quaternion);let[o,l]=a?gn().bark:R0();tn.chipsAt(ut,mn,n,o,l,i,aa()?1.4:1)}function Sx(s){let e=E.special;if(!e||!(E.phase==="cut"||E.phase==="in")||!Ie.mesh||(E.glint=(E.glint||0)-s,E.glint>0))return;E.glint=le(.05,.12);let t=le(-Ie.len/2,Ie.len/2)*.92,n=Ie.radiusAt(t)*1.02,i=le(0,Math.PI*2);ut.set(t,Math.cos(i)*n,Math.sin(i)*n),Ie.mesh.localToWorld(ut),tn.sparksAt(ut,1,e.glint||"#fff4c2",.5,-.4,.7)}function H0(s,e){let t=E.phase==="cut"&&!q.blocking;if(E.playTime+=s,Je.tick(s),xx(s),Sx(s),hx(s),px(s),vx(s),rx(s),v.pieces>=25&&(E.bonusTimer-=s,E.bonusTimer<=0&&!E.bonusReady&&(E.bonusReady=!0,E.bonusTimer=le(180,300))),E.ipsT+=s,E.ipsT>=15){let N=E.earnWindow/E.ipsT;v.ips=v.ips?v.ips*.75+N*.25:N,E.earnWindow=0,E.ipsT=0}let n=aa();E.spinSpeed=Lt(E.spinSpeed,n?lc*1.6:lc,3,s),E.spin+=E.spinSpeed*s,ge.spin.rotation.x=E.spin;let i=Math.abs(E.spinSpeed);if(ue.setMotor(i/Math.abs(lc)),en.has&&(d0.set(en.x/ge.vw*2-1,-(en.y/ge.vh)*2+1),u0.setFromCamera(d0,ge.camera),u0.ray.intersectPlane(Gy,zd))){ge.rig.worldToLocal(zd);let N=Ie.len/2+.1,$=Le(zd.x,-N,N),G=E.toolX;E.toolX=Lt(E.toolX,$,28,s),E.toolVel=Lt(E.toolVel,(E.toolX-G)/Math.max(s,1e-4),10,s)}let r=fn("width"),a=r/2,o=en.down&&t,l=Ie.radiusAt(E.toolX),c=Math.min(l,md(Math.PI-Qt-E.spin)),h=o?c:c+.22;E.toolR=Lt(E.toolR,h,o?30:10,s),o&&(E.toolR=Math.max(E.toolR,c*.995));let u=o&&E.intensity>.05?le(-1,1)*.014:0,d=E.toolR+u;ge.tool.position.set(E.toolX,-Math.cos(Qt)*d,Math.sin(Qt)*d),ge.toolBody.rotation.z=Lt(ge.toolBody.rotation.z,-.32+Le(-E.toolVel*.03,-.3,.3),10,s),E.toolPop=Math.max(0,(E.toolPop||0)-s*2.2),E.toolSpin=Math.max(0,(E.toolSpin||0)-s*1.1),ge.tool.scale.setScalar(1+Math.sin(E.toolPop*Math.PI)*.3),ge.toolBody.rotation.y=(1-Ku(1-E.toolSpin))*Math.PI*2,In.uniforms.uToolFlash.value=E.toolPop,ge.toolGlow.material.opacity=Lt(ge.toolGlow.material.opacity,n?.55+Math.sin(e*20)*.15:0,8,s),ge.setToolHeat(Le(ge.toolGlow.material.opacity/.55,0,1)),E.powerPop=Math.max(0,(E.powerPop||0)-s*1.6);let p=$y(v.up.tool);E.watt=Lt(E.watt||p,p*(n?2.5:1),2.5,s),ge.setWatt(Math.round(E.watt/10)*10,n,$r[$a(v.up.tool)]),E.feverGlow=Lt(E.feverGlow||0,n?1:0,6,s),ge.setFeverGlow(E.feverGlow),In.uniforms.uToolX.value=E.toolX,In.uniforms.uToolHW.value=a,In.uniforms.uToolOn.value=Lt(In.uniforms.uToolOn.value,o?1:0,12,s);let g=0,f=0,m=0;if(o){let N=fn("power")/f0()*(n?2.5:1)*Qa();if(Ie.cut(E.toolX,a,N,s,Oi),g+=Oi.area,f=Oi.area,m=Oi.rough,Oi.area>0){let $=$a(v.up.tool);E.chipAcc+=Oi.area*(n?75:55)*(1+$*.18);let G=Math.min(14,Math.floor(E.chipAcc));E.chipAcc-=G;let Z=Math.max(-Ie.len/2,E.toolX-a),Q=Math.min(Ie.len/2,E.toolX+a);for(let te=0;te<G;te++){let ne=Z+(Q-Z)*((te+Math.random())/G),me=Math.max(.05,Math.min(c+.02,Ie.radiusAt(ne))),fe=p0(Ie.radiusAt(ne));ut.set(ne,-Math.cos(Qt)*me,Math.sin(Qt)*me),Vd(ut,mn.set(0,Math.sin(Qt),Math.cos(Qt)),ys.set(0,-Math.cos(Qt),Math.sin(Qt)),1,.75+r*.12,i*me*.5,fe)}ge.rig.localToWorld(ut.set(E.toolX,-Math.cos(Qt)*c,Math.sin(Qt)*c)),n&&Math.random()<.5?tn.sparksAt(ut,2,"#ffb35a",3,5,.4):$>0&&Math.random()<$*.09&&tn.sparksAt(ut,1+($>>1),$r[$],2.6,4,.35)}else E.idleSpark-=s,E.idleSpark<=0&&(E.idleSpark=.12,ge.rig.localToWorld(ut.set(E.toolX,-Math.cos(Qt)*c,Math.sin(Qt)*c)),tn.sparksAt(ut,2,"#bfefff",1.5,2,.25));for(let $=0;$<Math.min(3,Oi.touched.length);$++){let G=Oi.touched[$],Z=Ie.tgt[G];ge.rig.localToWorld(ut.set(Ie.xAt(G),-Math.cos(Qt)*Z,Math.sin(Qt)*Z)),tn.sparksAt(ut,7,"#ffe7a0",2.6,3,.4)}Oi.touched.length&&(ue.tick(),oa(8))}let _=0,y=0,x=v.up.helper;if(ge.helper.visible=x>0,x>0){let N=Ie.len/2,$=Ie.radiusAt(E.helperX)-Ie.radiusAt(E.helperX,Ie.tgt),G=fn("helper"),Z=$>.004?G:Math.max(G,Math.min(G*3.5,6));E.helperX+=E.helperDir*Z*s,E.helperX>N&&(E.helperX=N,E.helperDir=-1),E.helperX<-N&&(E.helperX=-N,E.helperDir=1);let Q=Math.min(Ie.radiusAt(E.helperX),md(-nr-E.spin)),te=E.phase==="cut",ne=0;if(te){let me=id*Z/(2*sd*.8)/f0()*Qa();if(Ie.cut(E.helperX,sd,me,s,so),ne=so.area,_=ne,y=so.rough||0,g+=ne*.5,ne>0){E.helperChipAcc+=ne*40;let fe=Math.min(8,Math.floor(E.helperChipAcc));E.helperChipAcc-=fe,ut.set(E.helperX,Math.cos(nr)*Q,-Math.sin(nr)*Q),Vd(ut,mn.set(0,1,.2),ys.set(0,Math.cos(nr),-Math.sin(nr)),fe,.7,2.5,p0(Ie.radiusAt(E.helperX)))}for(let fe=0;fe<Math.min(2,so.touched.length);fe++){let re=so.touched[fe],ce=Ie.tgt[re];ge.rig.localToWorld(ut.set(Ie.xAt(re),Math.cos(nr)*ce,-Math.sin(nr)*ce)),tn.sparksAt(ut,4,"#ffe7a0",2,3,.35)}}E.helperR=Lt(E.helperR,te&&ne>0?Q:Q+.35,14,s),ge.setHelper(E.helperX,E.helperR),ge.helperLamp.material.color.set(ne>0?"#7dff9a":e*2%1<.5?"#ffd23f":"#5a4a20")}n?(E.feverT-=s,E.feverT<=0&&(E.feverT=0,E.valueKey="")):f>0?(E.fever+=f/Ie.total*(v.stats.fevers?.19:.38),E.fever>=1&&bx()):E.fever=Math.max(0,E.fever-s*.02),q.setFever(aa()?E.feverT/rd:E.fever,aa());let M=g/Math.max(s,1e-4);E.intensity=Lt(E.intensity,Le(M/1.6,0,1),18,s),E.roughness=Lt(E.roughness,m,8,s);let A=Math.max(s,1e-4);E.sndPlayer=Lt(E.sndPlayer,Le((g-_*.5)/A/1.6,0,1),18,s),E.sndHelper=Lt(E.sndHelper,Le(_/A/1.6,0,1),18,s),E.roughHelper=Lt(E.roughHelper,y,8,s),ue.setScrape(E.sndPlayer,Yy(),E.roughness,n,E.sndHelper,E.roughHelper),E.phaseT+=E.phase==="cut"?s:s*w0();let b=In.uniforms;switch(E.phase){case"in":{let N=Le(E.phaseT/.42,0,1);ge.holder.scale.setScalar(Math.max(.01,em(N,2.2))),ge.holder.position.set(0,0,(1-Ku(N))*-2.5),ge.holder.rotation.z=0,N>=1&&(E.phase="cut",E.phaseT=0,ue.thud());break}case"cut":Ie.progress>=om&&(E.phase="finish",E.phaseT=0);break;case"finish":{if(Ie.finishStep(Le(s*14,0,1)),Math.random()<.7){let N=le(-Ie.len/2,Ie.len/2),$=Ie.radiusAt(N);ut.set(N,-Math.cos(Qt)*$,Math.sin(Qt)*$),Vd(ut,mn.set(0,.8,.6),ys.set(0,-.5,1),3,.8,3)}E.phaseT>=.2&&(Ie.finishStep(1),P0(),E.phase="reward",E.phaseT=0);break}case"reward":{let N=E.phaseT;b.uPolish.value=Le(N/.25,0,1),b.uSweepAmt.value=N<.65?1:Math.max(0,1-(N-.65)*5),b.uSweep.value=-Ie.len/2-.6+(Ie.len+1.2)*Le(N/.6,0,1),b.uFlash.value=Math.max(0,.35+.05*Ja(gn().id)-N),lo.uniforms.uOpacity.value=Math.max(0,1-N*4),ge.holder.scale.setScalar(1+Math.sin(Le(N/.3,0,1)*Math.PI)*.06),N>=.72&&(E.phase="out",E.phaseT=0,ue.pop(),cx());break}case"out":{let N=Le(E.phaseT/.3,0,1);ge.holder.position.set(0,0,0),ge.holder.scale.setScalar(.01),ge.holder.rotation.z=0,N>=1&&uc();break}default:break}Ie.update(),q.setProgress(E.phase==="reward"||E.phase==="out"?1:Ie.progress);let P=n&&!E.special,I=`${E.value}|${P}`;I!==E.valueKey&&(E.valueKey=I,q.setOrderValue(E.value*(P?2:1),P)),E.idleT=o?0:(E.idleT||0)+s,E.phase==="cut"&&!(o&&g>0)&&(E.pieceIdle=(E.pieceIdle||0)+s);let k=v.pieces===0&&Ie.progress<.06,H=(v.goal?v.goal.i<_i:!Td())&&E.idleT>5;if(!q.modalOpen&&!q.pointerOn&&E.phase==="cut"&&(k||H)){let N=fc(ut.set(0,0,0));q.showHint(!0,N.x,N.y)}else q.showHint(!1);b.uTime.value=e,b.uSpin.value=Le(i*s*.5,.02,.16),lo.uniforms.uTime.value=e,tn.update(s),q.update(s),E.saveT-=s,E.saveDirty&&E.saveT<=0&&(Fn(),E.saveDirty=!1,E.saveT=4),Ex(s)}var g0=["low","medium","high"];function Qd(){let s=v.settings.quality,e=s==="auto"?E.quality:s;ge.setQuality(e),oo()}function Ex(s){if(v.settings.quality==="auto"){if(E.idle||!E.fullRate){E.perfT=0,E.perfFrames=0;return}if(E.perfT+=s,E.perfFrames++,E.perfT>=3){let e=E.perfFrames/E.perfT;if(E.perfT=0,E.perfFrames=0,document.visibilityState!=="visible"||E.playTime<4)return;E.perfBad=e<34?(E.perfBad||0)+1:0;let t=g0.indexOf(E.quality);E.perfBad>=2&&t>0?(E.perfBad=0,E.quality=g0[t-1],Qd()):E.perfBad>=2&&ro&&(E.cap30=!0)}}}var Ht={get special(){return E.special},buyUpgrade(s,e){if(Yr(s))return!1;if(cs(s))return e||ue.denied(),!1;let t=Hn(s);return v.coins<t?(e||ue.denied(),!1):(v.coins-=t,v.stats.upgrades++,Ht._applyUpgrade(s),!0)},_applyUpgrade(s){let e=s==="helper"&&v.up.helper===0;if(v.up[s]++,s==="tool"&&(E0(!1),S0()),ue.upgrade(),q.flashUpgrade(s),q.refreshUpgrades(!0),e&&(E.helperX=0,q.banner(U("up_helper"),U("up_helper_d"))),q.upEls[s]){let t=q.upEls[s].root.getBoundingClientRect();q.floatText(t.left+t.width/2,t.top,`${U("lvl")} ${v.up[s]}`,"small blue")}wt()},buyStation(){let s=v.stations.length;if(s>=Math.min(ts,Cn().st))return;let e=di(s);if(v.coins<e){ue.denied();return}v.coins-=e;let t=q.lockedMachines(),n={lvl:1,busy:!1,left:0,dur:0,shape:null,wood:null,val:0};mi()&&(n.auto=!0,n.cap=ps(),n.stock=Ut(n.cap),n.wait=.3),v.stations.push(n),ue.levelUp(),rt.happytime(),q.refreshStations(!0),q.machineArrived("st",s),q.showUnlocks(t),v.goal||(dc(),q.refreshGoal()),wt()},insertStation(s){let e=v.stations[s];if(e){if(ue.unlock(),e.auto){let t=Ut(e.cap)-e.stock;if(t<=0)return;e.stock+=t,e.wait=Math.max(e.wait||0,.3),v.stats.refills=(v.stats.refills||0)+1,v.flags.fillSeen=!0,ue.thud(),oa(12);let n=q.stationCenter(s);q.floatText(n.x,n.y-30,`<span class="ico">${_e.log}</span>+${Te(t)}`,"earn refill"),q.tickStations(),wt();return}e.busy||F0(s,!1)}},buyAutoNext(){v.stations.length&&Ht.buyStationAuto(0)},buyStationAuto(s){if(!v.stations.length||mi())return;let e=Ws(0);if(v.coins<e){ue.denied();return}v.coins-=e;let t=ps();for(let n of v.stations)n.auto=!0,n.cap=t,n.stock=Ut(t),n.wait=.3;ue.levelUp(),rt.happytime(),q.refreshStations(!0),q.banner(U("st_auto"),U("st_auto_d")),wt()},buyStock(s){let e=ps();if(!mi()||e>=Pi)return!1;let t=Xa(e);return v.coins<t?(s||ue.denied(),!1):(v.coins-=t,v.stats.upgrades++,v.stations.forEach((n,i)=>{if(!n.auto)return;let r=Ut(n.cap);n.cap=e+1,n.stock+=Ut(n.cap)-r;let a=q.stationCenter(i);q.floatText(a.x,a.y,`<span class="ico">${_e.log}</span>${Te(Ut(n.cap))}`,"small blue")}),ue.upgrade(),q.refreshStations(!0),q.tickStations(),wt(),!0)},buyStationStock(s,e){return Ht.buyStock(e)},buyStationSpeed(s,e){let t=v.stations[s];if(!t||t.lvl>=ti)return!1;let n=Xr(t.lvl);if(v.coins<n)return e||ue.denied(),!1;if(v.coins-=n,v.stats.upgrades++,t.lvl++,t.busy){let r=t.left/Math.max(.01,t.dur);t.dur=ao(t.lvl,cc(t).hard),t.left=r*t.dur}ue.upgrade(),q.refreshStations(!0);let i=q.stationCenter(s);return q.floatText(i.x,i.y,`\u25B2 ${U("st_speed")} ${t.lvl}`,"earn tempo"),wt(),!0},acceptOrder(){let s=v.cust;!s||s.st!=="offer"||(s.st="active",v.flags.custSeen=!0,ue.upgrade(),!E.special&&(E.phase==="cut"||E.phase==="in")&&Ie.progress<.04&&uc(),q.refreshCust(!0),wt())},declineOrder(){!v.cust||v.cust.st!=="offer"||(v.cust=null,E.custTimer=le(50,90),ue.click(),q.refreshCust(!0),wt())},buySand(){let s=v.sand.length;if(s>=Math.min($s,Cn().sd)||v.stations.length<Li)return;let e=is(s);if(v.coins<e){ue.denied();return}v.coins-=e;let t=q.lockedMachines();v.sand.push({lvl:1,tier:ds(),busy:!1,left:0,dur:0,shape:null,wood:null,val:0}),ue.levelUp(),rt.happytime(),q.refreshStations(!0),q.machineArrived("sd",s),q.showUnlocks(t),wt()},buyGrit(){let s=ds();if(!v.sand.length||s>=Math.min(pn.length-1,Cn().grit))return;let e=Al(s);if(v.coins<e){ue.denied();return}v.coins-=e,v.stats.upgrades++;let t=pn[s+1];v.sand.forEach((n,i)=>{if(n.tier=s+1,n.busy){let a=n.left/Math.max(.01,n.dur);n.dur=Tl(El(n.tier),($e(n.wood)||$e()).hard),n.left=a*n.dur}It.upgradeFx("sd",i);let r=q.sandCenter(i);q.floatText(r.x,r.y,`\xD7${t.mult.toFixed(1)}`,"sanded")}),ue.levelUp(),rt.happytime(),q.refreshStations(!0),q.banner(U("new_grit"),`${at(t.name)} \xD7${t.mult.toFixed(1)}`),wt()},buyVarnish(){let s=v.varnish.length;if(s>=Math.min(ss,Cn().vn)||v.sand.length<Ii)return;let e=pi(s);if(v.coins<e){ue.denied();return}v.coins-=e,v.varnish.push({lvl:1,tier:gi(),busy:!1,left:0,dur:0,shape:null,wood:null,val:0}),ue.levelUp(),rt.happytime(),q.refreshStations(!0),q.machineArrived("vn",s),wt()},buyFinish(){let s=gi();if(!v.varnish.length||s>=Math.min(Ft.length-1,Cn().fin))return;let e=ja(s);if(v.coins<e){ue.denied();return}v.coins-=e,v.stats.upgrades++;let t=Ft[s+1];v.varnish.forEach((n,i)=>{if(n.tier=s+1,n.busy){let a=n.left/Math.max(.01,n.dur);n.dur=Cl(Rl(n.tier),($e(n.wood)||$e()).hard),n.left=a*n.dur}q.varnishPop(i,!0),It.upgradeFx("vn",i);let r=q.varnishCenter(i);q.floatText(r.x,r.y,`\xD7${t.mult.toFixed(1)}`,"gloss")}),ue.levelUp(),rt.happytime(),q.refreshStations(!0),q.banner(U("new_finish"),`${at(t.name)} \xD7${t.mult.toFixed(1)}`),wt()},buyVarnishFinish(){Ht.buyFinish()},buyPress(){if(!(v.press||v.stations.length<Di||Cn().pr<1)){if(v.coins<ni){ue.denied();return}v.coins-=ni,v.press={lvl:1,tier:0,busy:!1,left:0,dur:1,val:0},v.silo={n:0,v:0,w:v.wood},ue.levelUp(),rt.happytime(),q.refreshStations(!0),q.machineArrived("pr",0),wt()}},buyPressSpeed(s){let e=v.press;if(!e||e.lvl>=Xs)return!1;let t=qa(e.lvl);if(v.coins<t)return s||ue.denied(),!1;if(v.coins-=t,v.stats.upgrades++,e.lvl++,e.busy){let i=e.left/Math.max(.01,e.dur);e.dur=Pl(e.lvl,$e().hard),e.left=i*e.dur}ue.upgrade(),q.refreshStations(!0);let n=q.pressCenter();return q.floatText(n.x,n.y,`${U("st_speed")} ${e.lvl}`,"small blue"),wt(),!0},buyPressProduct(){let s=v.press;if(!s||s.tier>=Bt.length-1)return;let e=Ya(s.tier);if(v.coins<e){ue.denied();return}v.coins-=e,v.stats.upgrades++,s.tier++;let t=Bt[s.tier];ue.levelUp(),rt.happytime(),q.refreshStations(!0),q.pressPop(!0),It.pressPop(!0);let n=q.pressCenter();q.floatText(n.x,n.y,`\xD7${t.mult}`,"press"),q.banner(U("new_product"),`${at(t.name)} \xD7${t.mult}`),wt()},deliver(){let s=v.pres;if(!(s.pile>0&&!s.due)){if(!s.due){let e=zn();s.due=e,s.briefe+=e,s.earned+=e,ue.levelUp(),rt.happytime(),Fn()}q.showDeliver(s.due)}},buyPerk(s){if(!Ks(s)||Gl(s))return!1;let t=zl(s),n=v.pres;if(n.briefe<t)return ue.denied(),!1;if(n.briefe-=t,n.perks[s]=(n.perks[s]||0)+1,ue.upgrade(),s==="worth"&&Gd(),s==="tools")for(let i of v.stations){if(!i.busy)continue;let r=i.left/Math.max(.01,i.dur);i.dur=ao(i.lvl,cc(i).hard),i.left=r*i.dur}return q.refreshPile(!0),Fn(),!0},sellPerk(s){if(!Ks(s)||ii(s)<=0)return!1;let t=Vl(s),n=v.pres;if(n.perks[s]-=1,n.briefe+=t,ue.click(),s==="worth"&&Gd(),s==="tools")for(let i of v.stations){if(!i.busy)continue;let r=i.left/Math.max(.01,i.dur);i.dur=ao(i.lvl,cc(i).hard),i.left=r*i.dur}return q.refreshPile(!0),Fn(),!0},newWorkshop(){if(!v.pres.due)return;let s=Math.max(_i,(v.goal?v.goal.i:0)+1);Hm();let e=fs();v.goal=vs(s,Gn(e[e.length-1],null)),Fn(),E.leaving=!0,q.fadeOut(()=>location.reload())},claimGoal(){let s=v.goal;if(!s||!gs(s))return;v.coins+=s.reward,v.total+=s.reward,v.goalLog.push({i:s.i,key:s.key,type:s.type,target:s.target,reward:s.reward,...s.up?{up:s.up}:{}}),v.goalLog.length>300&&v.goalLog.splice(0,v.goalLog.length-300);let e=document.getElementById("goalBtn").getBoundingClientRect();q.flyCoins(e.left+e.width/2,e.top+e.height/2,s.reward,Le(Math.round(3+Math.log10(Math.max(1,s.reward))),4,10)),ue.levelUp(),oa(20),q.toast(U("goal_done"),1.6),dc(),q.refreshGoal()},buyWood(s){let e=st.find(o=>o.id===s);if(!e||v.woods.includes(s))return;if(v.coins<e.cost){ue.denied();return}v.coins-=e.cost;let t=zn();v.woods.push(s),ue.levelUp(),rt.happytime();let n=v.pres.pile<=0&&!v.pres.due?Ll:0;n&&(v.pres.bonus=(v.pres.bonus||0)+n);let i=st[st.indexOf(e)-1]||e,r=Math.round(e.value/i.value*10)/10,a=U("wood_money",{n:String(r).replace(".",si()==="de"?",":".")});q.banner(U("new_wood"),n?`${at(e.name)} \xB7 ${a} \xB7 +${zn()-t} ${U("briefe")}`:`${at(e.name)} \xB7 ${a}`),E.woodBoost={id:s,n:3,mult:r},n&&q.refreshPile(!0),Ht.selectWood(s)},selectWood(s){v.woods.includes(s)&&(v.wood=s,Wn.setWood($e()),ue.click(),!E.special&&!gc()&&(E.phase==="cut"||E.phase==="in")&&Ie.progress<.04?(E.wood=$e(),In.setWood(E.wood),Gd(),Xd()):q.toast(U("next_piece")),wt())},setSetting(s,e){v.settings[s]=e,s==="sound"&&ue.setEnabled(e),s==="music"&&ue.setMusic(e),s==="quality"&&(e==="auto"&&(E.quality=ro?"medium":"high"),Qd()),s==="lang"&&(Jl(e),q.applyTexts(),Xd(),q.setPieceNo()),wt()},resetAll(){Fm(),Fn(),location.reload()},onModal(s){s?(en.down=!1,rt.gameplayStop()):E.started&&rt.gameplayStart()}},Tx={buyUpgrade:s=>["buy_upgrade",{item:s,lvl:v.up[s]},`up_${s}`],buyStation:()=>["buy_station",{n:v.stations.length}],buyStationAuto:s=>["buy_autofeed",{n:mi(),station:s+1}],buyStock:()=>["buy_storage",{lvl:ps()},"stock"],buyStationSpeed:s=>["buy_speed",{machine:"station",i:s+1,lvl:v.stations[s].lvl},`sp_st${s}`],buySand:()=>["buy_sander",{n:v.sand.length}],buyGrit:()=>["buy_grit",{tier:ds()}],buyVarnish:()=>["buy_varnish",{n:v.varnish.length}],buyFinish:()=>["buy_finish",{tier:gi()}],buyPress:()=>["buy_press",{}],buyPressSpeed:()=>["buy_speed",{machine:"press",lvl:v.press.lvl},"sp_pr"],buyPressProduct:()=>["buy_product",{tier:v.press.tier}],buyWood:s=>["buy_wood",{item:s}],buyPerk:s=>["buy_perk",{item:s,lvl:ii(s)},`perk_${s}`],sellPerk:s=>["sell_perk",{item:s,lvl:ii(s)},`sell_${s}`]};for(let[s,e]of Object.entries(Tx)){let t=Ht[s];Ht[s]=(...n)=>{let i=v.coins,r=v.pres.briefe,a=t(...n),o=i-v.coins,l=r-v.pres.briefe;if(o>0||l!==0){let[c,h,u]=e(...n);o>0&&(h.cost=Math.round(o)),l&&(h.briefe=l),Je.track(c,h,u||null)}return a}}{let{claimGoal:s,acceptOrder:e,deliver:t,newWorkshop:n,selectWood:i,setSetting:r}=Ht;Ht.claimGoal=()=>{let a=v.goal;s(),a&&v.goal!==a&&Je.track("goal_done",{done:a.i+1,key:a.key||a.type,reward:a.reward})},Ht.acceptOrder=()=>{let a=v.cust;e(),a&&a.st==="active"&&Je.track("order_accept",{shape:a.s,n:a.n,reward:a.reward})},Ht.deliver=()=>{let a=v.pres.due;t(),!a&&v.pres.due&&Je.track("deliver",{briefe:v.pres.due})},Ht.newWorkshop=()=>{v.pres.due&&Je.track("new_workshop",{from:v.pres.order}),Je.flushNow(),n()},Ht.selectWood=a=>{let o=v.wood;i(a),v.wood!==o&&Je.track("wood_select",{item:a})},Ht.setSetting=(a,o)=>{if(a==="stats"){Je.setEnabled(!!o);return}r(a,o),a==="lang"&&Je.setLang(o),Je.track("setting",{key:a,value:String(o)})}}function v0(s){en.x=s.clientX,en.y=s.clientY}function Ax(){_s.addEventListener("pointerdown",e=>{if(q.blocking||e.pointerType==="mouse"&&e.button!==0)return;let t=It.slotAt(e.clientX,e.clientY);if(t&&t.kind[0]==="g"){ue.click(),ue.unlock(),q.openShop(t.kind.slice(1));return}if(t&&(t.kind==="st"||t.kind==="sd"||t.kind==="vn"||t.kind==="pr")){let n=t.kind==="st"?v.stations[t.i]:null;n&&(us(n)||n.auto&&n.stock<Ut(n.cap))?Ht.insertStation(t.i):ue.click(),ue.unlock();return}en.down=!0,en.id=e.pointerId,en.has=!0,v0(e);try{_s.setPointerCapture(e.pointerId)}catch{}ue.unlock()}),_s.addEventListener("pointermove",e=>{(e.pointerType==="mouse"||en.down)&&(v0(e),en.has=!0)});let s=e=>{e.pointerId===en.id&&(en.down=!1)};_s.addEventListener("pointerup",s),_s.addEventListener("pointercancel",s),_s.addEventListener("lostpointercapture",s),_s.addEventListener("contextmenu",e=>e.preventDefault());for(let e of["pointerdown","touchend","click","keydown"])window.addEventListener(e,()=>ue.unlock(),{passive:!0});window.addEventListener("keydown",e=>{e.code==="Space"&&e.preventDefault()}),document.addEventListener("visibilitychange",()=>{E.hidden=document.hidden,document.hidden?(en.down=!1,E.hiddenAt=Date.now(),ue.setPaused(!0),Fn()):(E.hiddenAt&&$d((Date.now()-E.hiddenAt)/1e3),E.hiddenAt=0,ra=performance.now(),ue.setPaused(!1))}),window.addEventListener("pagehide",()=>{E.leaving||Fn()})}var z0=1/0,_0="",ep=0;function tp(){let s=v.stations.length,e=Cn(),t=v.sand.length,n=v.varnish.length;return{st:s>0&&s<Math.min(ts,e.st)?1:0,sd:t<Math.min($s,e.sd)&&s>=Li&&(t>0||q.machineSeen("sd"))?1:0,vn:n<Math.min(ss,e.vn)&&t>=Ii&&(n>0||q.machineSeen("vn"))?1:0,pr:!v.press&&s>=Di&&e.pr>0&&q.machineSeen("pr"),open:{st:!0,sd:!0,vn:!0,pr:!0},perRow:ep}}function oo(){let s=q.measureInsets(),e=window.innerWidth,t=window.innerHeight,n=t>=e,i=e!==ge.vw||t!==ge.vh||!ge._lastW||performance.now()<z0,r={...s,shelfTop:s.top,settle:i};if(!n){let l=q.hudSides();r.left=l.left,r.right=l.right,r.top=r.shelfTop=q.hudTopIn(l.left,e-l.right)}if(ge.setInsets(r),ge.resize(),!It)return;let a=tp(),o=null;for(let l of n?[4,3,2,5,6]:[8,6,5,4]){let c=wd(e/t,v.stations.length,v.varnish.length,!!v.press,{...a,perRow:l},v.sand.length);if(!c.length)break;let h=It.solve(c,r).px;(!o||h>o.px*1.05)&&(o={per:l,px:h})}o&&(ep=o.per),ge._fit(i)}var ra=performance.now(),ir=0,np=performance.now(),Rx=()=>{np=performance.now(),pc()},qd=!1,sr=0;function pc(){sr&&(clearTimeout(sr),sr=0),qd||(qd=!0,requestAnimationFrame(G0))}function y0(s){if(s<10)return pc();sr&&clearTimeout(sr),sr=setTimeout(()=>{sr=0,pc()},s)}for(let s of["pointerdown","pointermove","keydown","wheel"])window.addEventListener(s,Rx,{passive:!0,capture:!0});function Cx(s){return q.blocking||s-np>8e3&&!en.down&&!aa()}function Px(){return E.cap30?1e3/30:1e3/60}function G0(s){if(qd=!1,E.leaving||!q)return;E.idle=Cx(s);let e=Px();if(E.fullRate=e<20,s-ra<e*.9){y0(e-(s-ra)-12);return}let t=Math.min(.1,Math.max(0,(s-ra)/1e3));ra=s,ir+=t,H0(t,ir),ge.update(t,ir);let n=tp(),i=`${v.stations.length}|${v.sand.length}|${v.varnish.length}|${!!v.press}|${n.st}|${n.sd}|${n.vn}|${n.pr}|${n.open.sd}|${n.open.vn}|${n.open.pr}`;i!==_0&&(_0=i,oo(),n.perRow=ep),It.update(t,ir,v.stations,ge.insets,v.varnish,v.press,v.silo,n,v.sand),Wn.setDepth(It.backZ),ge.setBackZ(It.backZ-9),Wn.update(t),ge.render(),y0(e-(performance.now()-s)-12)}async function Lx(){sa(.15);let s=Promise.race([rt.init(),new Promise(i=>setTimeout(i,3e3))]);ge=new Dl(_s),sa(.3),In=Nm(),lo=Um(),Ie=new Bl(In.material,lo),ge.spin.add(Ie.mesh,Ie.ghost),tn=new Ol(ge.scene),It=new ql(ge,tn),Wn=new Zl(ge);try{ge.update(.016,0),ge.renderer.compile(ge.scene,ge.camera),ge.render()}catch{}sa(.45),await s,rt.loadingStart();let e=rt.deviceType();e&&(ro=e!=="desktop"),sa(.55);let t=Om();if(v.settings.lang?Jl(v.settings.lang):Jl(rt.locale()==="de"?"de":rt.locale()?"en":void 0),ue.setEnabled(v.settings.sound),ue.setMusic(v.settings.music!==!1),rt.onSettings(i=>ue.setPlatformMuted(!!i.muteAudio)),Je.init({mobile:ro,lang:si(),hadSave:t}),window.addEventListener("pointerdown",()=>Je.track("first_input"),{once:!0,capture:!0}),Wn.setWood($e()),jd(!0),v.pres.fresh&&Wn.holdEmpty(),q=new ac(Ht),q.workshop=It,q.onLayout=()=>requestAnimationFrame(()=>ge&&oo()),q.setLevel(!1),v.goal&&v.goal.type==="varnish"&&Cn().vn<=0&&!v.varnish.length){let i=fs();v.goal=vs(v.goal.i,Gn(i[i.length-1],null))}if(v.goal||dc(),Ax(),sa(.7),E.quality=ro?"medium":"high",await Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(i=>setTimeout(i,1200))]),uc(),Zd(),ge.setPieceLength(E.shape.len,!0),Qd(),window.addEventListener("resize",()=>oo()),window.ResizeObserver){let i=new ResizeObserver(()=>oo());i.observe(document.getElementById("top")),i.observe(document.getElementById("bottom")),i.observe(document.getElementById("goal"))}if(ge.update(.016,0),It.update(.016,0,v.stations,ge.insets,v.varnish,v.press,v.silo,tp(),v.sand),Wn.setDepth(It.backZ),ge.setBackZ(It.backZ-9),Wn.update(.016),ge.renderer.compile(ge.scene,ge.camera),ge.render(),sa(1),rt.loadingStop(),E.started=!0,rt.gameplayStart(),setTimeout(()=>document.getElementById("loader").classList.add("done"),50),z0=performance.now()+2e3,setTimeout(()=>document.getElementById("loader").remove(),500),pc(),/[?&]debug/.test(location.search)&&(window.__wtt={game:E,state:v,piece:Ie,stage:ge,api:Ht,ui:q,newPiece:uc,complete:P0,nextGoal:dc,giveBlackChisel:V0,checkDaily:M0,loadMul:w0,obsidianIcon:b0,workshop:It,pile:Wn,syncPile:jd,helperRate:T0,collectAway:$d,advanceSand:D0,advanceVarnish:B0,advancePress:O0,step(i){ir+=i,H0(i,ir),ge.update(i,ir)},frame(){ra=-1e9,G0(performance.now())},pointer:en}),/[?&]debug/.test(location.search)){let i=r=>{let a=document.getElementById("dbgErr");a||(a=document.createElement("pre"),a.id="dbgErr",a.style.cssText="position:fixed;left:4px;right:4px;top:60px;z-index:9999;background:#b00020;color:#fff;font:11px/1.3 monospace;padding:6px;white-space:pre-wrap;max-height:50vh;overflow:auto;pointer-events:none",document.body.appendChild(a)),a.textContent+=r+`
`};if(window.addEventListener("error",r=>i(String(r.error&&r.error.stack||r.message))),window.addEventListener("unhandledrejection",r=>i("promise: "+String(r.reason&&r.reason.stack||r.reason))),/[?&]test=sand/.test(location.search)){v.coins=1e7;for(let r=0;r<4;r++)Ht.buyStation();for(let r=0;r<3;r++)Ht.buySand();for(let r=0;r<30;r++)v.sandShelf.push({s:"handle",w:v.wood,v:500+r*50});q.closeModal()}/[?&]test=deliver/.test(location.search)&&(v.pres.pile=0,q.closeModal(),Ht.deliver())}let n=(Date.now()-v.lastSeen)/1e3;t&&n>1&&$d(n),v.cust&&v.cust.st==="done"&&(v.coins+=v.cust.reward,v.total+=v.cust.reward,v.stats.orders=(v.stats.orders||0)+1,v.cust=null),v.cust&&v.cust.st!=="active"&&(v.cust=null),M0(t),setTimeout(()=>q.showStatsNotice(),3e3),v.pres.due?q.whenFree(()=>q.showDeliver(v.pres.due)):v.pres.fresh?(v.pres.fresh=!1,setTimeout(()=>{q.banner(U("pile_new",{n:v.pres.order}),U("pile_new_d",{n:Te(v.pres.pile)})),q.refreshPile(!0,!0),Wn.deliver(),ue.levelUp()},900)):v.pieces===0&&v.pres.order===1&&setTimeout(()=>{q.banner(U("job_title"),U("job_goal",{n:v.pres.pile.toLocaleString(si()==="de"?"de-DE":"en-US")}),!0),q.refreshPile(!0,!0),ue.pling()},700),Fn()}var x0=s=>{let e=new Date(s);return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`};function M0(s){let e=x0(Date.now());if(!s||v.pieces===0){v.daily.last||(v.daily={last:e,streak:1});return}if(v.daily.last===e)return;let t=v.daily.last===x0(Date.now()-864e5)?v.daily.streak%7+1:1,n=fs(),i=Math.max(30,Gn(n[n.length-1],null)*12,(v.ips||0)*Ix),r=[1,1.5,2,3,4,6,10].map(o=>Math.round(i*o)),a=t===7&&!hc();q.whenFree(()=>q.showDaily(t,r,hc()?null:b0(),(o,l)=>{let c=a?0:r[t-1];Je.track("daily_bonus",{streak:t,reward:c,chisel:a}),v.daily={last:e,streak:t},a?V0():(v.coins+=c,v.total+=c,q.flyCoins(o,l,c,12),ue.levelUp()),Fn()}))}var Ix=180;function V0(){v.flags.blackChisel=!0,v.up.tool=ei,E0(!1),S0();let s=fc(ut.copy(ge.tool.position));q.floatText(s.x,s.y-75,U("load_fast"),"small")}Lx().catch(s=>{console.error(s);let e=document.getElementById("loader");e&&(e.querySelector(".loader-sub").textContent="Error: "+s.message)});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
