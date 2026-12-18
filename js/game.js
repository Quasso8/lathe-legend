var Wh="170";var _m=1;var Gg=0,vd=1,Vn=2;var la=2;var Ys=100,Vg=101,Wg=102;var $g=200,Xg=201,jg=202,qg=203,$h=204,Xh=205,Yg=206,Zg=207,Kg=208,Jg=209,Qg=210,ev=211,tv=212,nv=213,iv=214,sv=0,rv=1,av=2,ov=3,lv=4,cv=5,hv=6,uv=7;var go=4;var ym=300,Kr=301,Jr=302,jh=303,qh=304,Ql=306,Pn=1e3,Ja=1001,Yh=1002,ai=1003,dv=1004;var Wo=1005;var Fi=1006,lh=1007;var Xr=1008;var us=1009,xm=1010,wm=1011,Qa=1012,_d=1013,Js=1014,gi=1015,vo=1016,yd=1017,xd=1018,Qr=1020,Mm=35902,bm=1021,Sm=1022,vi=1023,Em=1024,Tm=1025,eo=1026,ea=1027,wd=1028,Md=1029,Am=1030,bd=1031;var Sd=1033,Sl=33776,El=33777,Tl=33778,Al=33779,Zh=35840,Kh=35841,Jh=35842,Qh=35843,eu=36196,tu=37492,nu=37496,iu=37808,su=37809,ru=37810,au=37811,ou=37812,lu=37813,cu=37814,hu=37815,uu=37816,du=37817,pu=37818,fu=37819,mu=37820,gu=37821,Rl=36492,vu=36494,_u=36495,Rm=36283,yu=36284,xu=36285,wu=36286;var Cl=2300,Mu=2301,ch=2302,af=2400,of=2401,lf=2402;var $r="",ht="srgb",ca="srgb-linear",ec="linear",wt="srgb";var Ar=7680;var pv=512,fv=513,mv=514,gv=515,vv=516,_v=517,yv=518,xv=519,bu=35044,tc=35048;var cf="300 es",ta=2e3,Pl=2001,ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,qr=Math.PI/180,to=180/Math.PI;function _i(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(dn[255&i]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[255&e]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[63&t|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[255&n]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function Su(i,e){return(i%e+e)%e}function qa(i,e,t){return(1-t)*i+t*e}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Ed={DEG2RAD:qr,RAD2DEG:to,generateUUID:_i,clamp:Kt,euclideanModulo:Su,mapLinear:function(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:qa,damp:function(i,e,t,n){return qa(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(Su(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(hf=i);let e=hf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*qr},radToDeg:function(i){return i*to},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}},normalize:xt,denormalize:ri},oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],f=s[0],m=s[3],_=s[6],y=s[1],x=s[4],w=s[7],T=s[2],b=s[5],L=s[8];return r[0]=a*f+o*y+l*T,r[3]=a*m+o*x+l*b,r[6]=a*_+o*w+l*L,r[1]=c*f+h*y+u*T,r[4]=c*m+h*x+u*b,r[7]=c*_+h*w+u*L,r[2]=d*f+p*y+g*T,r[5]=d*m+p*x+g*b,r[8]=d*_+p*w+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/g;return e[0]=u*f,e[1]=(s*c-h*n)*f,e[2]=(o*n-s*a)*f,e[3]=d*f,e[4]=(h*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=p*f,e[7]=(n*l-c*t)*f,e[8]=(a*t-n*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hh.makeScale(e,t)),this}rotate(e){return this.premultiply(hh.makeRotation(-e)),this}translate(e,t){return this.premultiply(hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hh=new Ve;function Cm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ll(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wv(){let i=Ll("canvas");return i.style.display="block",i}var uf={};function ja(i){i in uf||(uf[i]=!0,console.warn(i))}var ct={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===wt&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(i.r=Yr(i.r),i.g=Yr(i.g),i.b=Yr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$r?ec:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zi(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Yr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var df=[.64,.33,.3,.6,.15,.06],pf=[.2126,.7152,.0722],ff=[.3127,.329],mf=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Rr;ct.define({[ca]:{primaries:df,whitePoint:ff,transfer:ec,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:pf,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:df,whitePoint:ff,transfer:wt,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:pf,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}});var Eu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rr===void 0&&(Rr=Ll("canvas")),Rr.width=e.width,Rr.height=e.height;let n=Rr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ll("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=255*zi(r[a]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*zi(t[n]/255)):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mv=0,Il=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bv=0,En=class i extends ds{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=_i(),this.name="",this.source=new Il(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ym)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Ja:e.x=e.x<0?0:1;break;case Yh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Ja:e.y=e.y<0?0:1;break;case Yh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null,En.DEFAULT_MAPPING=ym,En.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],f=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-f)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+f)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,w=(p+1)/2,T=(_+1)/2,b=(h+d)/4,L=(u+f)/4,I=(g+m)/4;return x>w&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=L/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=L/r,s=I/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-f)*(u-f)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-f)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tu=class extends ds{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Il(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Tu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kl=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ja,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Au=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Ja,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],f=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=g,void(e[t+3]=f);if(u!==f||l!==d||c!==p||h!==g){let m=1-o,_=l*d+c*p+h*g+u*f,y=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let T=Math.sqrt(x),b=Math.atan2(T,_*y);m=Math.sin(m*b)/T,o=Math.sin(o*b)/T}let w=o*y;if(l=l*m+d*w,c=c*m+p*w,h=h*m+g*w,u=u*m+f*w,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dh.copy(this).projectOnVector(e),this.sub(dh)}reflect(e){return this.sub(dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new M,vf=new Ln,on=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Na),Xo.subVectors(this.max,Na),Cr.subVectors(e.a,Na),Pr.subVectors(e.b,Na),Lr.subVectors(e.c,Na),ss.subVectors(Pr,Cr),rs.subVectors(Lr,Pr),Gs.subVectors(Cr,Lr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Gs.z,Gs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Gs.z,0,-Gs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Gs.y,Gs.x,0];return!!ph(t,Cr,Pr,Lr,Xo)&&(t=[1,0,0,0,1,0,0,0,1],!!ph(t,Cr,Pr,Lr,Xo)&&(jo.crossVectors(ss,rs),t=[jo.x,jo.y,jo.z],ph(t,Cr,Pr,Lr,Xo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ni).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Di=[new M,new M,new M,new M,new M,new M,new M,new M],ni=new M,$o=new on,Cr=new M,Pr=new M,Lr=new M,ss=new M,rs=new M,Gs=new M,Na=new M,Xo=new M,jo=new M,Vs=new M;function ph(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vs.fromArray(i,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sv=new on,Ua=new M,fh=new M,wn=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);let t=Ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(Ua,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(fh)),this.expandByPoint(Ua.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ni=new M,mh=new M,qo=new M,as=new M,gh=new M,Yo=new M,vh=new M,Qs=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mh.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),as.copy(this.origin).sub(mh);let r=.5*e.distanceTo(t),a=-this.direction.dot(qo),o=as.dot(this.direction),l=-as.dot(qo),c=as.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let f=1/h;u*=f,d*=f,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mh).addScaledVector(qo,d),p}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s?null:((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s?null:((o>n||n!=n)&&(n=o),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){gh.subVectors(t,e),Yo.subVectors(n,e),vh.crossVectors(gh,Yo);let a,o=this.direction.dot(vh);if(o>0){if(s)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}as.subVectors(this.origin,e);let l=a*this.direction.dot(Yo.crossVectors(as,Yo));if(l<0)return null;let c=a*this.direction.dot(gh.cross(as));if(c<0||l+c>o)return null;let h=-a*as.dot(vh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,f,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,f,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,f,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=g,_[11]=f,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,f=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-f*c,t[9]=-o*l,t[2]=f-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,f=c*u;t[0]=d+f*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=f+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,f=c*u;t[0]=d-f*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=f-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,f=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+f,t[1]=l*u,t[5]=f*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,f=o*c;t[0]=l*h,t[4]=f-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-f*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,f=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+f,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=f*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ev,e,Tv)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),os.crossVectors(n,Rn),os.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),os.crossVectors(n,Rn)),os.normalize(),Zo.crossVectors(Rn,os),s[0]=os.x,s[4]=Zo.x,s[8]=Rn.x,s[1]=os.y,s[5]=Zo.y,s[9]=Rn.y,s[2]=os.z,s[6]=Zo.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],f=n[6],m=n[10],_=n[14],y=n[3],x=n[7],w=n[11],T=n[15],b=s[0],L=s[4],I=s[8],D=s[12],O=s[1],G=s[5],U=s[9],V=s[13],z=s[2],K=s[6],Q=s[10],ee=s[14],te=s[3],ge=s[7],me=s[11],ie=s[15];return r[0]=a*b+o*O+l*z+c*te,r[4]=a*L+o*G+l*K+c*ge,r[8]=a*I+o*U+l*Q+c*me,r[12]=a*D+o*V+l*ee+c*ie,r[1]=h*b+u*O+d*z+p*te,r[5]=h*L+u*G+d*K+p*ge,r[9]=h*I+u*U+d*Q+p*me,r[13]=h*D+u*V+d*ee+p*ie,r[2]=g*b+f*O+m*z+_*te,r[6]=g*L+f*G+m*K+_*ge,r[10]=g*I+f*U+m*Q+_*me,r[14]=g*D+f*V+m*ee+_*ie,r[3]=y*b+x*O+w*z+T*te,r[7]=y*L+x*G+w*K+T*ge,r[11]=y*I+x*U+w*Q+T*me,r[15]=y*D+x*V+w*ee+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+e[11]*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+e[15]*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],f=e[13],m=e[14],_=e[15],y=u*m*c-f*d*c+f*l*p-o*m*p-u*l*_+o*d*_,x=g*d*c-h*m*c-g*l*p+a*m*p+h*l*_-a*d*_,w=h*f*c-g*u*c+g*o*p-a*f*p-h*o*_+a*u*_,T=g*u*l-h*f*l-g*o*d+a*f*d+h*o*m-a*u*m,b=t*y+n*x+s*w+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/b;return e[0]=y*L,e[1]=(f*d*r-u*m*r-f*s*p+n*m*p+u*s*_-n*d*_)*L,e[2]=(o*m*r-f*l*r+f*s*c-n*m*c-o*s*_+n*l*_)*L,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*L,e[4]=x*L,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*_+t*d*_)*L,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*_-t*l*_)*L,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*L,e[8]=w*L,e[9]=(g*u*r-h*f*r-g*n*p+t*f*p+h*n*_-t*u*_)*L,e[10]=(a*f*r-g*o*r+g*n*c-t*f*c-a*n*_+t*o*_)*L,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*L,e[12]=T*L,e[13]=(h*f*s-g*u*s+g*n*d-t*f*d-h*n*m+t*u*m)*L,e[14]=(g*o*s-a*f*s-g*n*l+t*f*l+a*n*m-t*o*m)*L,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,f=a*h,m=a*u,_=o*u,y=l*c,x=l*h,w=l*u,T=n.x,b=n.y,L=n.z;return s[0]=(1-(f+_))*T,s[1]=(p+w)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(p-w)*b,s[5]=(1-(d+_))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+x)*L,s[9]=(m-y)*L,s[10]=(1-(d+f))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),o=Ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/r,c=1/a,h=1/o;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===ta)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else{if(o!==Pl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),g=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,f;if(o===ta)g=(a+r)*u,f=-2*u;else{if(o!==Pl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=r*u,f=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=f,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new M,ii=new ze,Ev=new M(0,0,0),Tv=new M(1,1,1),os=new M,Zo=new M,Rn=new M,_f=new ze,yf=new Ln,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _f.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Av=0,xf=new M,kr=new Ln,Ui=new ze,Ko=new M,Ba=new M,Rv=new M,Cv=new Ln,wf=new M(1,0,0),Mf=new M(0,1,0),bf=new M(0,0,1),Sf={type:"added"},Pv={type:"removed"},Dr={type:"childadded",child:null},_h={type:"childremoved",child:null},zt=class i extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new M,t=new Fn,n=new Ln,s=new M(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ve}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(wf,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(bf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wf,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Ba,Ko,this.up):Ui.lookAt(Ko,Ba,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(Ui),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pv),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,Rv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Cv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new M(0,1,0),zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new M,Bi=new M,yh=new M,Oi=new M,Nr=new M,Ur=new M,Ef=new M,xh=new M,wh=new M,Mh=new M,bh=new vt,Sh=new vt,Eh=new vt,Hi=class i{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Bi.subVectors(n,t),yh.subVectors(e,t);let a=si.dot(si),o=si.dot(Bi),l=si.dot(yh),c=Bi.dot(Bi),h=Bi.dot(yh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)!==null&&Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return bh.setScalar(0),Sh.setScalar(0),Eh.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,n),Eh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(Eh,r.z),a}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Bi.subVectors(e,t),si.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),.5*si.cross(Bi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Nr.subVectors(s,n),Ur.subVectors(r,n),xh.subVectors(e,n);let l=Nr.dot(xh),c=Ur.dot(xh);if(l<=0&&c<=0)return t.copy(n);wh.subVectors(e,s);let h=Nr.dot(wh),u=Ur.dot(wh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Nr,a);Mh.subVectors(e,r);let p=Nr.dot(Mh),g=Ur.dot(Mh);if(g>=0&&p<=g)return t.copy(r);let f=p*c-l*g;if(f<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ur,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ef.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Ef,o);let _=1/(m+f+d);return a=f*_,o=d*_,t.copy(n).addScaledVector(Nr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Su(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Th(a,r,e+1/3),this.g=Th(a,r,e),this.b=Th(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=Pm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return ct.fromWorkingColorSpace(pn.copy(this),e),65536*Math.round(Kt(255*pn.r,0,255))+256*Math.round(Kt(255*pn.g,0,255))+Math.round(Kt(255*pn.b,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=ht){ct.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Jo);let n=qa(ls.h,Jo.h,t),s=qa(ls.s,Jo.s,t),r=qa(ls.l,Jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new xe;xe.NAMES=Pm;var Lv=0,Vi=class extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=_i(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Xh,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$h&&(n.blendSrc=this.blendSrc),this.blendDst!==Xh&&(n.blendDst=this.blendDst),this.blendEquation!==Ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends Vi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ox=Iv();function Iv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}var Xt=new M,Qo=new oe,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bu&&(e.usage=this.usage),e}};var Dl=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nl=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kv=0,Hn=new ze,Ah=new zt,Br=new M,Cn=new on,Oa=new on,sn=new M,st=class i extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cm(e)?Nl:Dl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new M,1/0);if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Cn.min,Oa.min),Cn.expandByPoint(sn),sn.addVectors(Cn.max,Oa.max),Cn.expandByPoint(sn)):(Cn.expandByPoint(Oa.min),Cn.expandByPoint(Oa.max))}Cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(e,c),sn.add(Br)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new M,l[I]=new M;let c=new M,h=new M,u=new M,d=new oe,p=new oe,g=new oe,f=new M,m=new M;function _(I,D,O){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,O),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,D),g.fromBufferAttribute(r,O),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let G=1/(p.x*g.y-g.x*p.y);isFinite(G)&&(f.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(G),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(G),o[I].add(f),o[D].add(f),o[O].add(f),l[I].add(m),l[D].add(m),l[O].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,D=y.length;I<D;++I){let O=y[I],G=O.start;for(let U=G,V=G+O.count;U<V;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new M,w=new M,T=new M,b=new M;function L(I){T.fromBufferAttribute(s,I),b.copy(T);let D=o[I];x.copy(D),x.sub(T.multiplyScalar(T.dot(D))).normalize(),w.crossVectors(b,D);let O=w.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,O)}for(let I=0,D=y.length;I<D;++I){let O=y[I],G=O.start;for(let U=G,V=G+O.count;U<V;U+=3)L(e.getX(U+0)),L(e.getX(U+1)),L(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new M,r=new M,a=new M,o=new M,l=new M,c=new M,h=new M,u=new M;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),f=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let f=0,m=l.length;f<m;f++){p=o.isInterleavedBufferAttribute?l[f]*o.data.stride+o.offset:l[f]*h;for(let _=0;_<h;_++)d[g++]=c[p++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=e(s[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tf=new ze,Ws=new Qs,el=new wn,Af=new M,tl=new M,nl=new M,il=new M,Rh=new M,sl=new M,Rf=new M,rl=new M,X=class extends zt{constructor(e=new st,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Rh.fromBufferAttribute(u,e),a?sl.addScaledVector(Rh,h):sl.addScaledVector(Rh.sub(t),h))}t.add(sl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),el.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(el,Af)===null||Ws.origin.distanceToSquared(Af)>(e.far-e.near)**2))return;Tf.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Tf),n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ws)}}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,f=d.length;g<f;g++){let m=d[g],_=a[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)s=al(this,_,e,n,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let g=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);g<f;g+=3)s=al(this,a,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),s&&(s.faceIndex=Math.floor(g/3),t.push(s));else if(l!==void 0)if(Array.isArray(a))for(let g=0,f=d.length;g<f;g++){let m=d[g],_=a[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)s=al(this,_,e,n,c,h,u,y,y+1,y+2),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let g=Math.max(0,p.start),f=Math.min(l.count,p.start+p.count);g<f;g+=3)s=al(this,a,e,n,c,h,u,g,g+1,g+2),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}};function al(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,tl),i.getVertexPosition(l,nl),i.getVertexPosition(c,il);let h=function(u,d,p,g,f,m,_,y){let x;if(x=d.side===1?g.intersectTriangle(_,m,f,!0,y):g.intersectTriangle(f,m,_,d.side===0,y),x===null)return null;rl.copy(y),rl.applyMatrix4(u.matrixWorld);let w=p.ray.origin.distanceTo(rl);return w<p.near||w>p.far?null:{distance:w,point:rl.clone(),object:u}}(i,e,t,n,tl,nl,il,Rf);if(h){let u=new M;Hi.getBarycoord(Rf,tl,nl,il,u),s&&(h.uv=Hi.getInterpolatedAttribute(s,o,l,c,u,new oe)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,o,l,c,u,new oe)),a&&(h.normal=Hi.getInterpolatedAttribute(a,o,l,c,u,new M),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new M,materialIndex:0};Hi.getNormal(tl,nl,il,d.normal),h.face=d,h.barycoord=u}return h}var Ue=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function g(f,m,_,y,x,w,T,b,L,I,D){let O=w/L,G=T/I,U=w/2,V=T/2,z=b/2,K=L+1,Q=I+1,ee=0,te=0,ge=new M;for(let me=0;me<Q;me++){let ie=me*G-V;for(let ue=0;ue<K;ue++){let we=ue*O-U;ge[f]=we*y,ge[m]=ie*x,ge[_]=z,c.push(ge.x,ge.y,ge.z),ge[f]=0,ge[m]=0,ge[_]=b>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push(ue/L),u.push(1-me/I),ee+=1}}for(let me=0;me<I;me++)for(let ie=0;ie<L;ie++){let ue=d+ie+K*me,we=d+ie+K*(me+1),be=d+(ie+1)+K*(me+1),ye=d+(ie+1)+K*me;l.push(ue,we,ye),l.push(we,be,ye),te+=6}o.addGroup(p,te,D),p+=te,d+=ee}g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function na(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=na(i[t]);for(let s in n)e[s]=n[s]}return e}function Lm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Td={clone:na,merge:xn},zn=class extends Vi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=na(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},io=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ta}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new M,Cf=new oe,Pf=new oe,fn=class extends io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*to*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*qr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*to*Math.atan(Math.tan(.5*qr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Cf,Pf),t.subVectors(Pf,Cf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*qr*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Or=-90,Ru=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Or,1,e,t);s.layers=this.layers,this.add(s);let r=new fn(Or,1,e,t);r.layers=this.layers,this.add(r);let a=new fn(Or,1,e,t);a.layers=this.layers,this.add(a);let o=new fn(Or,1,e,t);o.layers=this.layers,this.add(o);let l=new fn(Or,1,e,t);l.layers=this.layers,this.add(l);let c=new fn(Or,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ta)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Pl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let f=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=f,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ul=class extends En{constructor(e,t,n,s,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Kr,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends Gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ul(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new X(s,r),o=t.minFilter;return t.minFilter===Xr&&(t.minFilter=Fi),new Ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ch=new M,Dv=new M,Nv=new Ve,Jt=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ch.subVectors(n,t).cross(Dv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ch),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nv.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new wn,ol=new M,ia=class{constructor(e=new Jt,t=new Jt,n=new Jt,s=new Jt,r=new Jt,a=new Jt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],f=s[10],m=s[11],_=s[12],y=s[13],x=s[14],w=s[15];if(n[0].setComponents(l-r,d-c,m-p,w-_).normalize(),n[1].setComponents(l+r,d+c,m+p,w+_).normalize(),n[2].setComponents(l+a,d+h,m+g,w+y).normalize(),n[3].setComponents(l-a,d-h,m-g,w-y).normalize(),n[4].setComponents(l-o,d-u,m-f,w-x).normalize(),t===ta)n[5].setComponents(l+o,d+u,m+f,w+x).normalize();else{if(t!==Pl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,f,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Im(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Uv(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}}(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,r),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var mn=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],f=[],m=[];for(let _=0;_<h;_++){let y=_*d-a;for(let x=0;x<c;x++){let w=x*u-r;g.push(w,-y,0),f.push(0,0,1),m.push(x/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let x=y+c*_,w=y+c*(_+1),T=y+1+c*(_+1),b=y+1+c*_;p.push(x,w,b),p.push(w,T,b)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$e={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ve={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},mi={basic:{uniforms:xn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:xn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new xe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:xn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:xn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:xn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new xe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:xn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:xn([ve.points,ve.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:xn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:xn([ve.common,ve.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:xn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:xn([ve.sprite,ve.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:xn([ve.common,ve.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:xn([ve.lights,ve.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};mi.physical={uniforms:xn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var ll={r:0,b:0,g:0},Xs=new Fn,Bv=new ze;function Ov(i,e,t,n,s,r,a){let o=new xe(0),l,c,h=r===!0?0:1,u=null,d=0,p=null;function g(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_}function f(m,_){m.getRGB(ll,Lm(i)),n.buffers.color.setClear(ll.r,ll.g,ll.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),h=_,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,f(o,h)},render:function(m){let _=!1,y=g(m);y===null?f(o,h):y&&y.isColor&&(f(y,1),_=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===Ql)?(c===void 0&&(c=new X(new Ue(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:na(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Xs.copy(_.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(Xs)),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==wt,u===y&&d===y.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new X(new mn(2,2),new zn({name:"BackgroundMaterial",uniforms:na(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Hv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function c(_){let y=[],x=[],w=[];for(let T=0;T<t;T++)y[T]=0,x[T]=0,w[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:w,object:_,attributes:{},index:null}}function h(){let _=r.newAttributes;for(let y=0,x=_.length;y<x;y++)_[y]=0}function u(_){d(_,0)}function d(_,y){let x=r.newAttributes,w=r.enabledAttributes,T=r.attributeDivisors;x[_]=1,w[_]===0&&(i.enableVertexAttribArray(_),w[_]=1),T[_]!==y&&(i.vertexAttribDivisor(_,y),T[_]=y)}function p(){let _=r.newAttributes,y=r.enabledAttributes;for(let x=0,w=y.length;x<w;x++)y[x]!==_[x]&&(i.disableVertexAttribArray(x),y[x]=0)}function g(_,y,x,w,T,b,L){L===!0?i.vertexAttribIPointer(_,y,x,T,b):i.vertexAttribPointer(_,y,x,w,T,b)}function f(){m(),a=!0,r!==s&&(r=s,o(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(_,y,x,w,T){let b=!1,L=function(I,D,O){let G=O.wireframe===!0,U=n[I.id];U===void 0&&(U={},n[I.id]=U);let V=U[D.id];V===void 0&&(V={},U[D.id]=V);let z=V[G];return z===void 0&&(z=c(i.createVertexArray()),V[G]=z),z}(w,x,y);r!==L&&(r=L,o(r.object)),b=function(I,D,O,G){let U=r.attributes,V=D.attributes,z=0,K=O.getAttributes();for(let Q in K)if(K[Q].location>=0){let ee=U[Q],te=V[Q];if(te===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),ee===void 0||ee.attribute!==te||te&&ee.data!==te.data)return!0;z++}return r.attributesNum!==z||r.index!==G}(_,w,x,T),b&&function(I,D,O,G){let U={},V=D.attributes,z=0,K=O.getAttributes();for(let Q in K)if(K[Q].location>=0){let ee=V[Q];ee===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));let te={};te.attribute=ee,ee&&ee.data&&(te.data=ee.data),U[Q]=te,z++}r.attributes=U,r.attributesNum=z,r.index=G}(_,w,x,T),T!==null&&e.update(T,i.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,function(I,D,O,G){h();let U=G.attributes,V=O.getAttributes(),z=D.defaultAttributeValues;for(let K in V){let Q=V[K];if(Q.location>=0){let ee=U[K];if(ee===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let te=ee.normalized,ge=ee.itemSize,me=e.get(ee);if(me===void 0)continue;let ie=me.buffer,ue=me.type,we=me.bytesPerElement,be=ue===i.INT||ue===i.UNSIGNED_INT||ee.gpuType===_d;if(ee.isInterleavedBufferAttribute){let ye=ee.data,C=ye.stride,R=ee.offset;if(ye.isInstancedInterleavedBuffer){for(let F=0;F<Q.locationSize;F++)d(Q.location+F,ye.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let F=0;F<Q.locationSize;F++)u(Q.location+F);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let F=0;F<Q.locationSize;F++)g(Q.location+F,ge/Q.locationSize,ue,te,C*we,(R+ge/Q.locationSize*F)*we,be)}else{if(ee.isInstancedBufferAttribute){for(let ye=0;ye<Q.locationSize;ye++)d(Q.location+ye,ee.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<Q.locationSize;ye++)u(Q.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ye=0;ye<Q.locationSize;ye++)g(Q.location+ye,ge/Q.locationSize,ue,te,ge*we,ge/Q.locationSize*ye*we,be)}}else if(z!==void 0){let te=z[K];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(Q.location,te);break;case 3:i.vertexAttrib3fv(Q.location,te);break;case 4:i.vertexAttrib4fv(Q.location,te);break;default:i.vertexAttrib1fv(Q.location,te)}}}}p()}(_,y,x,w),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:f,resetDefaultState:m,dispose:function(){f();for(let _ in n){let y=n[_];for(let x in y){let w=y[x];for(let T in w)l(w[T].object),delete w[T];delete y[x]}delete n[_]}},releaseStatesOfGeometry:function(_){if(n[_.id]===void 0)return;let y=n[_.id];for(let x in y){let w=y[x];for(let T in w)l(w[T].object),delete w[T];delete y[x]}delete n[_.id]},releaseStatesOfProgram:function(_){for(let y in n){let x=n[y];if(x[_.id]===void 0)continue;let w=x[_.id];for(let T in w)l(w[T].object),delete w[T];delete x[_.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Fv(i,e,t){let n;function s(r,a,o){o!==0&&(i.drawArraysInstanced(n,r,a,o),t.update(a,n,o))}this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=s,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)s(r[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,r,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function zv(i,e,t,n){let s;function r(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(d){return d===vi||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==us&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==gi&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Gv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Jt,o=new Ve,l={value:null,needsUpdate:!1};function c(h,u,d,p){let g=h!==null?h.length:0,f=null;if(g!==0){if(f=l.value,p!==!0||f===null){let m=d+4*g,_=u.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,x=d;y!==g;++y,x+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(f,x),f[x+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,f=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!f)r?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let _=r?0:n,y=4*_,x=m.clippingState||null;l.value=x,x=c(p,u,y,d);for(let w=0;w!==y;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}}}function Vv(i){let e=new WeakMap;function t(s,r){return r===jh?s.mapping=Kr:r===qh&&(s.mapping=Jr),s}function n(s){let r=s.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping;if(r===jh||r===qh){if(e.has(s))return t(e.get(s).texture,s.mapping);{let a=s.image;if(a&&a.height>0){let o=new Cu(a.height);return o.fromEquirectangularTexture(i,s),e.set(s,o),s.addEventListener("dispose",n),t(o.texture,s.mapping)}return null}}}return s},dispose:function(){e=new WeakMap}}}var ps=class extends io{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lf=[.125,.215,.35,.446,.526,.582],Ha=20,Ph=new ps,If=new xe,Lh=null,Ih=0,kh=0,Dh=!1,qs=(1+Math.sqrt(5))/2,Hr=1/qs,kf=[new M(-qs,Hr,0),new M(qs,Hr,0),new M(-Hr,0,qs),new M(Hr,0,qs),new M(0,qs,-Hr),new M(0,qs,Hr),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)],Wi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Lh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Ih,kh),this._renderer.xr.enabled=Dh,e.scissorTest=!1,cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:vo,format:vi,colorSpace:ca,depthBuffer:!1},s=Df(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Lf.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let g=1/p;d>a-4?g=Lf[d-a+4-1]:d===0&&(g=0),c.push(g);let f=1/(p-2),m=-f,_=1+f,y=[m,m,_,m,_,_,m,m,_,_,m,_],x=6,w=6,T=3,b=2,L=1,I=new Float32Array(T*w*x),D=new Float32Array(b*w*x),O=new Float32Array(L*w*x);for(let U=0;U<x;U++){let V=U%3*2/3-1,z=U>2?0:-1,K=[V,z,0,V+2/3,z,0,V+2/3,z+1,0,V,z,0,V+2/3,z+1,0,V,z+1,0];I.set(K,T*w*U),D.set(y,b*w*U);let Q=[U,U,U,U,U,U];O.set(Q,L*w*U)}let G=new st;G.setAttribute("position",new Tt(I,T)),G.setAttribute("uv",new Tt(D,b)),G.setAttribute("faceIndex",new Tt(O,L)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(r)),this._blurMaterial=function(a,o,l){let c=new Float32Array(Ha),h=new M(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Ha,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return s}_compileMaterial(e){let t=new X(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,n,s){let r=new fn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(If),l.toneMapping=0,l.autoClear=!1;let u=new Gt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new X(new Ue,u),p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(If),p=!0);for(let f=0;f<6;f++){let m=f%3;m===0?(r.up.set(0,a[f],0),r.lookAt(o[f],0,0)):m===1?(r.up.set(0,0,a[f]),r.lookAt(0,o[f],0)):(r.up.set(0,a[f],0),r.lookAt(0,0,o[f]));let _=this._cubeSize;cl(s,m*_,f>2?_:0,_,_),l.setRenderTarget(s),p&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Kr||e.mapping===Jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new X(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;cl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kf[(s-r-1)%kf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new X(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,g=r/p,f=isFinite(r)?1+Math.floor(3*g):Ha;f>Ha&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to 20`);let m=[],_=0;for(let w=0;w<Ha;++w){let T=w/g,b=Math.exp(-T*T/2);m.push(b),w===0?_+=b:w<f&&(_+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;u.envMap.value=e.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let x=this._sizeLods[s];cl(t,3*x*(s>y-4?s-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Ph)}};function Df(i,e,t){let n=new Gi(i,e,t);return n.texture.mapping=Ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Nf(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uf(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ad(){return`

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
	`}function Wv(i){let e=new WeakMap,t=null;function n(s){let r=s.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping,a=r===jh||r===qh,o=r===Kr||r===Jr;if(a||o){let l=e.get(s),c=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return t===null&&(t=new Wi(i)),l=a?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),l.texture;if(l!==void 0)return l.texture;{let h=s.image;return a&&h&&h.height>0||o&&h&&function(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}(h)?(t===null&&(t=new Wi(i)),l=a?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),s.addEventListener("dispose",n),l.texture):null}}}return s},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function $v(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ja("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xv(i,e,t,n){let s={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,g=d.length;p<g;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete s[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let f=h.array;d=h.version;for(let m=0,_=f.length;m<_;m+=3){let y=f[m+0],x=f[m+1],w=f[m+2];c.push(y,x,x,w,w,y)}}else{if(u===void 0)return;{let f=u.array;d=u.version;for(let m=0,_=f.length/3-1;m<_;m+=3){let y=m+0,x=m+1,w=m+2;c.push(y,x,x,w,w,y)}}}let p=new(Cm(c)?Nl:Dl)(c,1);p.version=d;let g=r.get(l);g&&e.remove(g),r.set(l,p)}return{get:function(l,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,g=d.length;p<g;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function jv(i,e,t){let n,s,r;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,s,o*r,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,s,o*r),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,s,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,s,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function qv(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Yv(i,e,t){let n=new WeakMap,s=new vt;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let I=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*w*4*h),b=new kl(T,x,w,h);b.type=gi,b.needsUpdate=!0;let L=4*y;for(let D=0;D<h;D++){let O=f[D],G=m[D],U=_[D],V=x*w*4*D;for(let z=0;z<O.count;z++){let K=z*L;d===!0&&(s.fromBufferAttribute(O,z),T[V+K+0]=s.x,T[V+K+1]=s.y,T[V+K+2]=s.z,T[V+K+3]=0),p===!0&&(s.fromBufferAttribute(G,z),T[V+K+4]=s.x,T[V+K+5]=s.y,T[V+K+6]=s.z,T[V+K+7]=0),g===!0&&(s.fromBufferAttribute(U,z),T[V+K+8]=s.x,T[V+K+9]=s.y,T[V+K+10]=s.z,T[V+K+11]=U.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new oe(x,w)},n.set(a,u),a.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function Zv(i,e,t,n){let s=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(s.get(c)!==o&&(e.update(c),s.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),s.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;s.get(h)!==o&&(h.update(),s.set(h,o))}return c},dispose:function(){s=new WeakMap}}}var Bl=class extends En{constructor(e,t,n,s,r,a,o,l,c,h=1026){if(h!==eo&&h!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===eo&&(n=Js),n===void 0&&h===ea&&(n=Qr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ai,this.minFilter=l!==void 0?l:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},km=new En,Bf=new Bl(1,1),Dm=new kl,Nm=new Au,Um=new Ul,Of=[],Hf=[],Ff=new Float32Array(16),zf=new Float32Array(9),Gf=new Float32Array(4);function ha(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nc(i,e){let t=Hf[e];t===void 0&&(t=new Int32Array(e),Hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),en(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),en(t,n)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),en(t,n)}}function s_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r_(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function l_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c_(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),this.type===i.SAMPLER_2D_SHADOW?(Bf.compareFunction=515,r=Bf):r=km,t.setTexture2D(e||r,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nm,s)}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Um,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dm,s)}function g_(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){let t=ha(e,this.size,2);i.uniform2fv(this.addr,t)}function __(i,e){let t=ha(e,this.size,3);i.uniform3fv(this.addr,t)}function y_(i,e){let t=ha(e,this.size,4);i.uniform4fv(this.addr,t)}function x_(i,e){let t=ha(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w_(i,e){let t=ha(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M_(i,e){let t=ha(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b_(i,e){i.uniform1iv(this.addr,e)}function S_(i,e){i.uniform2iv(this.addr,e)}function E_(i,e){i.uniform3iv(this.addr,e)}function T_(i,e){i.uniform4iv(this.addr,e)}function A_(i,e){i.uniform1uiv(this.addr,e)}function R_(i,e){i.uniform2uiv(this.addr,e)}function C_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function L_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||km,r[a])}function I_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nm,r[a])}function k_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Um,r[a])}function D_(i,e,t){let n=this.cache,s=e.length,r=nc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dm,r[a])}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(s){switch(s){case 5126:return Kv;case 35664:return Jv;case 35665:return Qv;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return m_}}(t.type)}},Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(s){switch(s){case 5126:return g_;case 35664:return v_;case 35665:return __;case 35666:return y_;case 35674:return x_;case 35675:return w_;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return D_}}(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function Vf(i,e){i.seq.push(e),i.map[e.id]=e}function N_(i,e,t){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),a=Nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===s){Vf(t,c===void 0?new Pu(o,i,e):new Lu(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Iu(o),Vf(t,h)),t=h}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s);N_(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var U_=0,$f=new Ve;function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)}(i.getShaderSource(e),a)}return s}function B_(i,e){let t=function(n){ct._getMatrix($f,ct.workingColorSpace,n);let s=`mat3( ${$f.elements.map(r=>r.toFixed(4))} )`;switch(ct.getTransfer(n)){case ec:return[s,"LinearTransferOETF"];case wt:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[s,"LinearTransferOETF"]}}(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O_(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new M;function H_(){return ct.getLuminanceCoefficients(hl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${hl.x.toFixed(4)}, ${hl.y.toFixed(4)}, ${hl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fa(i){return i!==""}function jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(i){return i.replace(F_,G_)}var z_=new Map;function G_(i,e){let t=$e[e];if(t===void 0){let n=z_.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return ku(t)}var V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(V_,W_)}function W_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=function(G){let U="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===1?U="SHADOWMAP_TYPE_PCF":G.shadowMapType===2?U="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===3&&(U="SHADOWMAP_TYPE_VSM"),U}(t),c=function(G){let U="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case Kr:case Jr:U="ENVMAP_TYPE_CUBE";break;case Ql:U="ENVMAP_TYPE_CUBE_UV"}return U}(t),h=function(G){let U="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===Jr&&(U="ENVMAP_MODE_REFRACTION"),U}(t),u=function(G){let U="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case 0:U="ENVMAP_BLENDING_MULTIPLY";break;case 1:U="ENVMAP_BLENDING_MIX";break;case 2:U="ENVMAP_BLENDING_ADD"}return U}(t),d=function(G){let U=G.envMapCubeUVHeight;if(U===null)return null;let V=Math.log2(U)-2,z=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:z,maxMip:V}}(t),p=function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}(t),g=function(G){let U=[];for(let V in G){let z=G[V];z!==!1&&U.push("#define "+V+" "+z)}return U.join(`
`)}(r),f=s.createProgram(),m,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fa).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fa).join(`
`),_.length>0&&(_+=`
`)):(m=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),_=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?$e.tonemapping_pars_fragment:"",t.toneMapping!==0?O_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,B_("linearToOutputTexel",t.outputColorSpace),H_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=ku(a),a=jf(a,t),a=qf(a,t),o=ku(o),o=jf(o,t),o=qf(o,t),a=Yf(a),o=Yf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",t.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=y+m+a,w=y+_+o,T=Wf(s,s.VERTEX_SHADER,x),b=Wf(s,s.FRAGMENT_SHADER,w);function L(G){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(f).trim(),V=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(b).trim(),K=!0,Q=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,T,b);else{let ee=Xf(s,T,"vertex"),te=Xf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+U+`
`+ee+`
`+te)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):V!==""&&z!==""||(Q=!1);Q&&(G.diagnostics={runnable:K,programLog:U,vertexShader:{log:V,prefix:m},fragmentShader:{log:z,prefix:_}})}s.deleteShader(T),s.deleteShader(b),I=new Zr(s,f),D=function(U,V){let z={},K=U.getProgramParameter(V,U.ACTIVE_ATTRIBUTES);for(let Q=0;Q<K;Q++){let ee=U.getActiveAttrib(V,Q),te=ee.name,ge=1;ee.type===U.FLOAT_MAT2&&(ge=2),ee.type===U.FLOAT_MAT3&&(ge=3),ee.type===U.FLOAT_MAT4&&(ge=4),z[te]={type:ee.type,location:U.getAttribLocation(V,te),locationSize:ge}}return z}(s,f)}let I,D;s.attachShader(f,T),s.attachShader(f,b),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f),this.getUniforms=function(){return I===void 0&&L(this),I},this.getAttributes=function(){return D===void 0&&L(this),D};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(f,37297)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U_++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=b,this}var X_=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=X_++,this.code=e,this.usedTimes=0}};function j_(i,e,t,n,s,r,a){let o=new no,l=new Du,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,_,y,x,w){let T=x.fog,b=w.geometry,L=m.isMeshStandardMaterial?x.environment:null,I=(m.isMeshStandardMaterial?t:e).get(m.envMap||L),D=I&&I.mapping===Ql?I.image.height:null,O=g[m.type];m.precision!==null&&(p=s.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let G=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,U=G!==void 0?G.length:0,V,z,K,Q,ee=0;if(b.morphAttributes.position!==void 0&&(ee=1),b.morphAttributes.normal!==void 0&&(ee=2),b.morphAttributes.color!==void 0&&(ee=3),O){let Ia=mi[O];V=Ia.vertexShader,z=Ia.fragmentShader}else V=m.vertexShader,z=m.fragmentShader,l.update(m),K=l.getVertexShaderID(m),Q=l.getFragmentShaderID(m);let te=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),me=w.isInstancedMesh===!0,ie=w.isBatchedMesh===!0,ue=!!m.map,we=!!m.matcap,be=!!I,ye=!!m.aoMap,C=!!m.lightMap,R=!!m.bumpMap,F=!!m.normalMap,H=!!m.displacementMap,P=!!m.emissiveMap,k=!!m.metalnessMap,S=!!m.roughnessMap,N=m.anisotropy>0,$=m.clearcoat>0,le=m.dispersion>0,W=m.iridescence>0,se=m.sheen>0,re=m.transmission>0,de=N&&!!m.anisotropyMap,Se=$&&!!m.clearcoatMap,Me=$&&!!m.clearcoatNormalMap,ke=$&&!!m.clearcoatRoughnessMap,He=W&&!!m.iridescenceMap,ot=W&&!!m.iridescenceThicknessMap,Ze=se&&!!m.sheenColorMap,De=se&&!!m.sheenRoughnessMap,ft=!!m.specularMap,At=!!m.specularColorMap,It=!!m.specularIntensityMap,Pe=re&&!!m.transmissionMap,et=re&&!!m.thicknessMap,Et=!!m.gradientMap,Er=!!m.alphaMap,zo=m.alphaTest>0,Jn=!!m.alphaHash,pi=!!m.extensions,Os=0;m.toneMapped&&(te!==null&&te.isXRRenderTarget!==!0||(Os=i.toneMapping));let q={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:V,fragmentShader:z,defines:m.defines,customVertexShaderID:K,customFragmentShaderID:Q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ie,batchingColor:ie&&w._colorsTexture!==null,instancing:me,instancingColor:me&&w.instanceColor!==null,instancingMorph:me&&w.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ca,alphaToCoverage:!!m.alphaToCoverage,map:ue,matcap:we,envMap:be,envMapMode:be&&I.mapping,envMapCubeUVHeight:D,aoMap:ye,lightMap:C,bumpMap:R,normalMap:F,displacementMap:d&&H,emissiveMap:P,normalMapObjectSpace:F&&m.normalMapType===1,normalMapTangentSpace:F&&m.normalMapType===0,metalnessMap:k,roughnessMap:S,anisotropy:N,anisotropyMap:de,clearcoat:$,clearcoatMap:Se,clearcoatNormalMap:Me,clearcoatRoughnessMap:ke,dispersion:le,iridescence:W,iridescenceMap:He,iridescenceThicknessMap:ot,sheen:se,sheenColorMap:Ze,sheenRoughnessMap:De,specularMap:ft,specularColorMap:At,specularIntensityMap:It,transmission:re,transmissionMap:Pe,thicknessMap:et,gradientMap:Et,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Er,alphaTest:zo,alphaHash:Jn,combine:m.combine,mapUv:ue&&f(m.map.channel),aoMapUv:ye&&f(m.aoMap.channel),lightMapUv:C&&f(m.lightMap.channel),bumpMapUv:R&&f(m.bumpMap.channel),normalMapUv:F&&f(m.normalMap.channel),displacementMapUv:H&&f(m.displacementMap.channel),emissiveMapUv:P&&f(m.emissiveMap.channel),metalnessMapUv:k&&f(m.metalnessMap.channel),roughnessMapUv:S&&f(m.roughnessMap.channel),anisotropyMapUv:de&&f(m.anisotropyMap.channel),clearcoatMapUv:Se&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:Me&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&f(m.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:De&&f(m.sheenRoughnessMap.channel),specularMapUv:ft&&f(m.specularMap.channel),specularColorMapUv:At&&f(m.specularColorMap.channel),specularIntensityMapUv:It&&f(m.specularIntensityMap.channel),transmissionMapUv:Pe&&f(m.transmissionMap.channel),thicknessMapUv:et&&f(m.thicknessMap.channel),alphaMapUv:Er&&f(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(F||N),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!b.attributes.uv&&(ue||Er),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:w.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ee,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:Os,decodeVideoTexture:ue&&m.map.isVideoTexture===!0&&ct.getTransfer(m.map.colorSpace)===wt,decodeVideoTextureEmissive:P&&m.emissiveMap.isVideoTexture===!0&&ct.getTransfer(m.emissiveMap.colorSpace)===wt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pi&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pi&&m.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)_.push(y),_.push(m.defines[y]);return m.isRawShaderMaterial===!1&&(function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}(_,m),function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}(_,m),_.push(i.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=g[m.type],y;if(_){let x=mi[_];y=Td.clone(x.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,_){let y;for(let x=0,w=h.length;x<w;x++){let T=h[x];if(T.cacheKey===_){y=T,++y.usedTimes;break}}return y===void 0&&(y=new $_(i,_,m,r),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let _=h.indexOf(m);h[_]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function q_(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jf(){let i=[],e=0,t=[],n=[],s=[];function r(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?s.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?s.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Y_),n.length>1&&n.sort(o||Kf),s.length>1&&s.sort(o||Kf)}}}function Z_(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new Jf,i.set(e,[s])):t>=n.length?(s=new Jf,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function K_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new xe};break;case"SpotLight":t={position:new M,direction:new M,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new M,halfWidth:new M,halfHeight:new M}}return i[e.id]=t,t}}}var J_=0;function Q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ey(i){let e=new K_,t=function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new M);let s=new M,r=new ze,a=new ze;return{setup:function(o){let l=0,c=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,d=0,p=0,g=0,f=0,m=0,_=0,y=0,x=0,w=0,T=0;o.sort(Q_);for(let L=0,I=o.length;L<I;L++){let D=o[L],O=D.color,G=D.intensity,U=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)l+=O.r*G,c+=O.g*G,h+=O.b*G;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],G);T++}else if(D.isDirectionalLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,Q=t.get(D);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.directionalShadow[u]=Q,n.directionalShadowMap[u]=V,n.directionalShadowMatrix[u]=D.shadow.matrix,m++}n.directional[u]=z,u++}else if(D.isSpotLight){let z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(O).multiplyScalar(G),z.distance=U,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[p]=z;let K=D.shadow;if(D.map&&(n.spotLightMap[x]=D.map,x++,K.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[p]=K.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.spotShadow[p]=Q,n.spotShadowMap[p]=V,y++}p++}else if(D.isRectAreaLight){let z=e.get(D);z.color.copy(O).multiplyScalar(G),z.halfWidth.set(.5*D.width,0,0),z.halfHeight.set(0,.5*D.height,0),n.rectArea[g]=z,g++}else if(D.isPointLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let K=D.shadow,Q=t.get(D);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,n.pointShadow[d]=Q,n.pointShadowMap[d]=V,n.pointShadowMatrix[d]=D.shadow.matrix,_++}n.point[d]=z,d++}else if(D.isHemisphereLight){let z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(G),z.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[f]=z,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===g&&b.hemiLength===f&&b.numDirectionalShadows===m&&b.numPointShadows===_&&b.numSpotShadows===y&&b.numSpotMaps===x&&b.numLightProbes===T||(n.directional.length=u,n.spot.length=p,n.rectArea.length=g,n.point.length=d,n.hemi.length=f,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+x-w,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=m,b.numPointShadows=_,b.numSpotShadows=y,b.numSpotMaps=x,b.numLightProbes=T,n.version=J_++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,g=l.matrixWorldInverse;for(let f=0,m=o.length;f<m;f++){let _=o[f];if(_.isDirectionalLight){let y=n.directional[c];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),c++}else if(_.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let y=n.rectArea[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(.5*_.width,0,0),y.halfHeight.set(0,.5*_.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(_.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),p++}}},state:n}}function Qf(i){let e=new ey(i),t=[],n=[],s={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){s.camera=r,t.length=0,n.length=0},state:s,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){n.push(r)}}}function ty(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new Qf(i),e.set(t,[r])):n>=s.length?(r=new Qf(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}var Uu=class extends Vi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bu=class extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ny(i,e,t){let n=new ia,s=new oe,r=new oe,a=new vt,o=new Uu({depthPacking:3201}),l=new Bu,c={},h=t.maxTextureSize,u={[Gg]:1,[vd]:0,[Vn]:2},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new X(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function y(b,L){let I=e.update(f);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Gi(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(L,null,I,d,f,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(L,null,I,p,f,null)}function x(b,L,I,D){let O=null,G=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(G!==void 0)O=G;else if(O=I.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let U=O.uuid,V=L.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let K=z[V];K===void 0&&(K=O.clone(),z[V]=K,L.addEventListener("dispose",T)),O=K}return O.visible=L.visible,O.wireframe=L.wireframe,O.side=D===3?L.shadowSide!==null?L.shadowSide:L.side:L.shadowSide!==null?L.shadowSide:u[L.side],O.alphaMap=L.alphaMap,O.alphaTest=L.alphaTest,O.map=L.map,O.clipShadows=L.clipShadows,O.clippingPlanes=L.clippingPlanes,O.clipIntersection=L.clipIntersection,O.displacementMap=L.displacementMap,O.displacementScale=L.displacementScale,O.displacementBias=L.displacementBias,O.wireframeLinewidth=L.wireframeLinewidth,O.linewidth=L.linewidth,I.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(i.properties.get(O).light=I),O}function w(b,L,I,D,O){if(b.visible===!1)return;if(b.layers.test(L.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===3)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let U=e.update(b),V=b.material;if(Array.isArray(V)){let z=U.groups;for(let K=0,Q=z.length;K<Q;K++){let ee=z[K],te=V[ee.materialIndex];if(te&&te.visible){let ge=x(b,te,D,O);b.onBeforeShadow(i,b,L,I,U,ge,ee),i.renderBufferDirect(I,null,U,ge,b,ee),b.onAfterShadow(i,b,L,I,U,ge,ee)}}}else if(V.visible){let z=x(b,V,D,O);b.onBeforeShadow(i,b,L,I,U,z,null),i.renderBufferDirect(I,null,U,z,b,null),b.onAfterShadow(i,b,L,I,U,z,null)}}let G=b.children;for(let U=0,V=G.length;U<V;U++)w(G[U],L,I,D,O)}function T(b){b.target.removeEventListener("dispose",T);for(let L in c){let I=c[L],D=b.target.uuid;D in I&&(I[D].dispose(),delete I[D])}}this.render=function(b,L,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let D=i.getRenderTarget(),O=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),U=i.state;U.setBlending(0),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=_!==3&&this.type===3,z=_===3&&this.type!==3;for(let K=0,Q=b.length;K<Q;K++){let ee=b[K],te=ee.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let ge=te.getFrameExtents();if(s.multiply(ge),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ge.x),s.x=r.x*ge.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ge.y),s.y=r.y*ge.y,te.mapSize.y=r.y)),te.map===null||V===!0||z===!0){let ie=this.type!==3?{minFilter:ai,magFilter:ai}:{};te.map!==null&&te.map.dispose(),te.map=new Gi(s.x,s.y,ie),te.map.texture.name=ee.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let me=te.getViewportCount();for(let ie=0;ie<me;ie++){let ue=te.getViewport(ie);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),U.viewport(a),te.updateMatrices(ee,ie),n=te.getFrustum(),w(L,I,te.camera,ee,this.type)}te.isPointLightShadow!==!0&&this.type===3&&y(te,I),te.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(D,O,G)}}var iy={[sv]:1,[av]:6,[lv]:7,[ov]:5,[rv]:0,[hv]:2,[uv]:4,[cv]:3};function sy(i,e){let t=new function(){let S=!1,N=new vt,$=null,le=new vt(0,0,0,0);return{setMask:function(W){$===W||S||(i.colorMask(W,W,W,W),$=W)},setLocked:function(W){S=W},setClear:function(W,se,re,de,Se){Se===!0&&(W*=de,se*=de,re*=de),N.set(W,se,re,de),le.equals(N)===!1&&(i.clearColor(W,se,re,de),le.copy(N))},reset:function(){S=!1,$=null,le.set(-1,0,0,0)}}},n=new function(){let S=!1,N=!1,$=null,le=null,W=null;return{setReversed:function(se){if(N!==se){let re=e.get("EXT_clip_control");N?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let de=W;W=null,this.setClear(de)}N=se},getReversed:function(){return N},setTest:function(se){se?be(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(se){$===se||S||(i.depthMask(se),$=se)},setFunc:function(se){if(N&&(se=iy[se]),le!==se){switch(se){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}le=se}},setLocked:function(se){S=se},setClear:function(se){W!==se&&(N&&(se=1-se),i.clearDepth(se),W=se)},reset:function(){S=!1,$=null,le=null,W=null,N=!1}}},s=new function(){let S=!1,N=null,$=null,le=null,W=null,se=null,re=null,de=null,Se=null;return{setTest:function(Me){S||(Me?be(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Me){N===Me||S||(i.stencilMask(Me),N=Me)},setFunc:function(Me,ke,He){$===Me&&le===ke&&W===He||(i.stencilFunc(Me,ke,He),$=Me,le=ke,W=He)},setOp:function(Me,ke,He){se===Me&&re===ke&&de===He||(i.stencilOp(Me,ke,He),se=Me,re=ke,de=He)},setLocked:function(Me){S=Me},setClear:function(Me){Se!==Me&&(i.clearStencil(Me),Se=Me)},reset:function(){S=!1,N=null,$=null,le=null,W=null,se=null,re=null,de=null,Se=null}}},r=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,g=null,f=null,m=null,_=null,y=null,x=null,w=new xe(0,0,0),T=0,b=!1,L=null,I=null,D=null,O=null,G=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,z=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=z>=1):K.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=z>=2);let Q=null,ee={},te=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),me=new vt().fromArray(te),ie=new vt().fromArray(ge);function ue(S,N,$,le){let W=new Uint8Array(4),se=i.createTexture();i.bindTexture(S,se),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<$;re++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(N+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return se}let we={};function be(S){o[S]!==!0&&(i.enable(S),o[S]=!0)}function ye(S){o[S]!==!1&&(i.disable(S),o[S]=!1)}we[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),be(i.DEPTH_TEST),n.setFunc(3),H(!1),P(1),be(i.CULL_FACE),F(0);let C={[Ys]:i.FUNC_ADD,[Vg]:i.FUNC_SUBTRACT,[Wg]:i.FUNC_REVERSE_SUBTRACT};C[103]=i.MIN,C[104]=i.MAX;let R={[$g]:i.ZERO,[Xg]:i.ONE,[jg]:i.SRC_COLOR,[$h]:i.SRC_ALPHA,[Qg]:i.SRC_ALPHA_SATURATE,[Kg]:i.DST_COLOR,[Yg]:i.DST_ALPHA,[qg]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[Jg]:i.ONE_MINUS_DST_COLOR,[Zg]:i.ONE_MINUS_DST_ALPHA,[ev]:i.CONSTANT_COLOR,[tv]:i.ONE_MINUS_CONSTANT_COLOR,[nv]:i.CONSTANT_ALPHA,[iv]:i.ONE_MINUS_CONSTANT_ALPHA};function F(S,N,$,le,W,se,re,de,Se,Me){if(S!==0){if(d===!1&&(be(i.BLEND),d=!0),S===5)W=W||N,se=se||$,re=re||le,N===g&&W===_||(i.blendEquationSeparate(C[N],C[W]),g=N,_=W),$===f&&le===m&&se===y&&re===x||(i.blendFuncSeparate(R[$],R[le],R[se],R[re]),f=$,m=le,y=se,x=re),de.equals(w)!==!1&&Se===T||(i.blendColor(de.r,de.g,de.b,Se),w.copy(de),T=Se),p=S,b=!1;else if(S!==p||Me!==b){if(g===Ys&&_===Ys||(i.blendEquation(i.FUNC_ADD),g=Ys,_=Ys),Me)switch(S){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}f=null,m=null,y=null,x=null,w.set(0,0,0),T=0,p=S,b=Me}}else d===!0&&(ye(i.BLEND),d=!1)}function H(S){L!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),L=S)}function P(S){S!==0?(be(i.CULL_FACE),S!==I&&(S===1?i.cullFace(i.BACK):S===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),I=S}function k(S,N,$){S?(be(i.POLYGON_OFFSET_FILL),O===N&&G===$||(i.polygonOffset(N,$),O=N,G=$)):ye(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:be,disable:ye,bindFramebuffer:function(S,N){return l[S]!==N&&(i.bindFramebuffer(S,N),l[S]=N,S===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=N),S===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=N),!0)},drawBuffers:function(S,N){let $=h,le=!1;if(S){$=c.get(N),$===void 0&&($=[],c.set(N,$));let W=S.textures;if($.length!==W.length||$[0]!==i.COLOR_ATTACHMENT0){for(let se=0,re=W.length;se<re;se++)$[se]=i.COLOR_ATTACHMENT0+se;$.length=W.length,le=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,le=!0);le&&i.drawBuffers($)},useProgram:function(S){return u!==S&&(i.useProgram(S),u=S,!0)},setBlending:F,setMaterial:function(S,N){S.side===2?ye(i.CULL_FACE):be(i.CULL_FACE);let $=S.side===1;N&&($=!$),H($),S.blending===1&&S.transparent===!1?F(0):F(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let le=S.stencilWrite;s.setTest(le),le&&(s.setMask(S.stencilWriteMask),s.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),s.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),k(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:H,setCullFace:P,setLineWidth:function(S){S!==D&&(V&&i.lineWidth(S),D=S)},setPolygonOffset:k,setScissorTest:function(S){S?be(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=i.TEXTURE0+U-1),Q!==S&&(i.activeTexture(S),Q=S)},bindTexture:function(S,N,$){$===void 0&&($=Q===null?i.TEXTURE0+U-1:Q);let le=ee[$];le===void 0&&(le={type:void 0,texture:void 0},ee[$]=le),le.type===S&&le.texture===N||(Q!==$&&(i.activeTexture($),Q=$),i.bindTexture(S,N||we[S]),le.type=S,le.texture=N)},unbindTexture:function(){let S=ee[Q];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,N){let $=a.get(N);$===void 0&&($=new WeakMap,a.set(N,$));let le=$.get(S);le===void 0&&(le=i.getUniformBlockIndex(N,S.name),$.set(S,le))},uniformBlockBinding:function(S,N){let $=a.get(N).get(S);r.get(N)!==$&&(i.uniformBlockBinding(N,$,S.__bindingPointIndex),r.set(N,$))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){me.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),me.copy(S))},viewport:function(S){ie.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),ie.copy(S))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},Q=null,ee={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,g=null,f=null,m=null,_=null,y=null,x=null,w=new xe(0,0,0),T=0,b=!1,L=null,I=null,D=null,O=null,G=null,me.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function em(i,e,t,n){let s=function(r){switch(r){case us:case xm:return{byteLength:1,components:1};case Qa:case wm:case vo:return{byteLength:2,components:1};case yd:case xd:return{byteLength:2,components:4};case Js:case _d:case gi:return{byteLength:4,components:1};case Mm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}(n);switch(t){case bm:case Em:return i*e;case Tm:return i*e*2;case wd:case Md:return i*e/s.components*s.byteLength;case Am:case bd:return i*e*2/s.components*s.byteLength;case Sm:return i*e*3/s.components*s.byteLength;case vi:case Sd:return i*e*4/s.components*s.byteLength;case Sl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kh:case Qh:return Math.max(i,16)*Math.max(e,8)/4;case Zh:case Jh:return Math.max(i,8)*Math.max(e,8)/2;case eu:case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nu:case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rl:case vu:case _u:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rm:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xu:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ry(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,R){return p?new OffscreenCanvas(C,R):Ll("canvas")}function f(C,R,F){let H=1,P=ye(C);if((P.width>F||P.height>F)&&(H=F/Math.max(P.width,P.height)),H<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let k=Math.floor(H*P.width),S=Math.floor(H*P.height);u===void 0&&(u=g(k,S));let N=R?g(k,S):u;return N.width=k,N.height=S,N.getContext("2d").drawImage(C,0,0,k,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+k+"x"+S+")."),N}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),C}return C}function m(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,R,F,H,P=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let k=R;if(R===i.RED&&(F===i.FLOAT&&(k=i.R32F),F===i.HALF_FLOAT&&(k=i.R16F),F===i.UNSIGNED_BYTE&&(k=i.R8)),R===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.R8UI),F===i.UNSIGNED_SHORT&&(k=i.R16UI),F===i.UNSIGNED_INT&&(k=i.R32UI),F===i.BYTE&&(k=i.R8I),F===i.SHORT&&(k=i.R16I),F===i.INT&&(k=i.R32I)),R===i.RG&&(F===i.FLOAT&&(k=i.RG32F),F===i.HALF_FLOAT&&(k=i.RG16F),F===i.UNSIGNED_BYTE&&(k=i.RG8)),R===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RG8UI),F===i.UNSIGNED_SHORT&&(k=i.RG16UI),F===i.UNSIGNED_INT&&(k=i.RG32UI),F===i.BYTE&&(k=i.RG8I),F===i.SHORT&&(k=i.RG16I),F===i.INT&&(k=i.RG32I)),R===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RGB8UI),F===i.UNSIGNED_SHORT&&(k=i.RGB16UI),F===i.UNSIGNED_INT&&(k=i.RGB32UI),F===i.BYTE&&(k=i.RGB8I),F===i.SHORT&&(k=i.RGB16I),F===i.INT&&(k=i.RGB32I)),R===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),F===i.UNSIGNED_INT&&(k=i.RGBA32UI),F===i.BYTE&&(k=i.RGBA8I),F===i.SHORT&&(k=i.RGBA16I),F===i.INT&&(k=i.RGBA32I)),R===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),R===i.RGBA){let S=P?ec:ct.getTransfer(H);F===i.FLOAT&&(k=i.RGBA32F),F===i.HALF_FLOAT&&(k=i.RGBA16F),F===i.UNSIGNED_BYTE&&(k=S===wt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return k!==i.R16F&&k!==i.R32F&&k!==i.RG16F&&k!==i.RG32F&&k!==i.RGBA16F&&k!==i.RGBA32F||e.get("EXT_color_buffer_float"),k}function w(C,R){let F;return C?R===null||R===Js||R===Qr?F=i.DEPTH24_STENCIL8:R===gi?F=i.DEPTH32F_STENCIL8:R===Qa&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Js||R===Qr?F=i.DEPTH_COMPONENT24:R===gi?F=i.DEPTH_COMPONENT32F:R===Qa&&(F=i.DEPTH_COMPONENT16),F}function T(C,R){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ai&&C.minFilter!==Fi?Math.log2(Math.max(R.width,R.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?R.mipmaps.length:1}function b(C){let R=C.target;R.removeEventListener("dispose",b),function(F){let H=n.get(F);if(H.__webglInit===void 0)return;let P=F.source,k=d.get(P);if(k){let S=k[H.__cacheKey];S.usedTimes--,S.usedTimes===0&&I(F),Object.keys(k).length===0&&d.delete(P)}n.remove(F)}(R),R.isVideoTexture&&h.delete(R)}function L(C){let R=C.target;R.removeEventListener("dispose",L),function(F){let H=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(H.__webglFramebuffer[k]))for(let S=0;S<H.__webglFramebuffer[k].length;S++)i.deleteFramebuffer(H.__webglFramebuffer[k][S]);else i.deleteFramebuffer(H.__webglFramebuffer[k]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[k])}else{if(Array.isArray(H.__webglFramebuffer))for(let k=0;k<H.__webglFramebuffer.length;k++)i.deleteFramebuffer(H.__webglFramebuffer[k]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let k=0;k<H.__webglColorRenderbuffer.length;k++)H.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[k]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}let P=F.textures;for(let k=0,S=P.length;k<S;k++){let N=n.get(P[k]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),a.memory.textures--),n.remove(P[k])}n.remove(F)}(R)}function I(C){let R=n.get(C);i.deleteTexture(R.__webglTexture);let F=C.source;delete d.get(F)[R.__cacheKey],a.memory.textures--}let D=0;function O(C,R){let F=n.get(C);if(C.isVideoTexture&&function(H){let P=a.render.frame;h.get(H)!==P&&(h.set(H,P),H.update())}(C),C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){let H=C.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(H.complete!==!1)return void Q(F,C,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+R)}let G={[Pn]:i.REPEAT,[Ja]:i.CLAMP_TO_EDGE,[Yh]:i.MIRRORED_REPEAT},U={[ai]:i.NEAREST,[dv]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[Fi]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[Xr]:i.LINEAR_MIPMAP_LINEAR},V={[pv]:i.NEVER,[xv]:i.ALWAYS,[fv]:i.LESS,[gv]:i.LEQUAL,[mv]:i.EQUAL,[yv]:i.GEQUAL,[vv]:i.GREATER,[_v]:i.NOTEQUAL};function z(C,R){if(R.type!==gi||e.has("OES_texture_float_linear")!==!1||R.magFilter!==Fi&&R.magFilter!==lh&&R.magFilter!==Wo&&R.magFilter!==Xr&&R.minFilter!==Fi&&R.minFilter!==lh&&R.minFilter!==Wo&&R.minFilter!==Xr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,G[R.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,G[R.wrapT]),C!==i.TEXTURE_3D&&C!==i.TEXTURE_2D_ARRAY||i.texParameteri(C,i.TEXTURE_WRAP_R,G[R.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,U[R.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,U[R.minFilter]),R.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,V[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ai||R.minFilter!==Wo&&R.minFilter!==Xr||R.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function K(C,R){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,R.addEventListener("dispose",b));let H=R.source,P=d.get(H);P===void 0&&(P={},d.set(H,P));let k=function(S){let N=[];return N.push(S.wrapS),N.push(S.wrapT),N.push(S.wrapR||0),N.push(S.magFilter),N.push(S.minFilter),N.push(S.anisotropy),N.push(S.internalFormat),N.push(S.format),N.push(S.type),N.push(S.generateMipmaps),N.push(S.premultiplyAlpha),N.push(S.flipY),N.push(S.unpackAlignment),N.push(S.colorSpace),N.join()}(R);if(k!==C.__cacheKey){P[k]===void 0&&(P[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),P[k].usedTimes++;let S=P[C.__cacheKey];S!==void 0&&(P[C.__cacheKey].usedTimes--,S.usedTimes===0&&I(R)),C.__cacheKey=k,C.__webglTexture=P[k].texture}return F}function Q(C,R,F){let H=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(H=i.TEXTURE_3D);let P=K(C,R),k=R.source;t.bindTexture(H,C.__webglTexture,i.TEXTURE0+F);let S=n.get(k);if(k.version!==S.__version||P===!0){t.activeTexture(i.TEXTURE0+F);let N=ct.getPrimaries(ct.workingColorSpace),$=R.colorSpace===$r?null:ct.getPrimaries(R.colorSpace),le=R.colorSpace===$r||N===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let W=f(R.image,!1,s.maxTextureSize);W=be(R,W);let se=r.convert(R.format,R.colorSpace),re=r.convert(R.type),de,Se=x(R.internalFormat,se,re,R.colorSpace,R.isVideoTexture);z(H,R);let Me=R.mipmaps,ke=R.isVideoTexture!==!0,He=S.__version===void 0||P===!0,ot=k.dataReady,Ze=T(R,W);if(R.isDepthTexture)Se=w(R.format===ea,R.type),He&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Se,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,Se,W.width,W.height,0,se,re,null));else if(R.isDataTexture)if(Me.length>0){ke&&He&&t.texStorage2D(i.TEXTURE_2D,Ze,Se,Me[0].width,Me[0].height);for(let De=0,ft=Me.length;De<ft;De++)de=Me[De],ke?ot&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,de.width,de.height,se,re,de.data):t.texImage2D(i.TEXTURE_2D,De,Se,de.width,de.height,0,se,re,de.data);R.generateMipmaps=!1}else ke?(He&&t.texStorage2D(i.TEXTURE_2D,Ze,Se,W.width,W.height),ot&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W.width,W.height,se,re,W.data)):t.texImage2D(i.TEXTURE_2D,0,Se,W.width,W.height,0,se,re,W.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ke&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Se,Me[0].width,Me[0].height,W.depth);for(let De=0,ft=Me.length;De<ft;De++)if(de=Me[De],R.format!==vi)if(se!==null)if(ke){if(ot)if(R.layerUpdates.size>0){let At=em(de.width,de.height,R.format,R.type);for(let It of R.layerUpdates){let Pe=de.data.subarray(It*At/de.data.BYTES_PER_ELEMENT,(It+1)*At/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,It,de.width,de.height,1,se,Pe)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,de.width,de.height,W.depth,se,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,Se,de.width,de.height,W.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?ot&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,de.width,de.height,W.depth,se,re,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,Se,de.width,de.height,W.depth,0,se,re,de.data)}else{ke&&He&&t.texStorage2D(i.TEXTURE_2D,Ze,Se,Me[0].width,Me[0].height);for(let De=0,ft=Me.length;De<ft;De++)de=Me[De],R.format!==vi?se!==null?ke?ot&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,de.width,de.height,se,de.data):t.compressedTexImage2D(i.TEXTURE_2D,De,Se,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?ot&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,de.width,de.height,se,re,de.data):t.texImage2D(i.TEXTURE_2D,De,Se,de.width,de.height,0,se,re,de.data)}else if(R.isDataArrayTexture)if(ke){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Se,W.width,W.height,W.depth),ot)if(R.layerUpdates.size>0){let De=em(W.width,W.height,R.format,R.type);for(let ft of R.layerUpdates){let At=W.data.subarray(ft*De/W.data.BYTES_PER_ELEMENT,(ft+1)*De/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,W.width,W.height,1,se,re,At)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,se,re,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,W.width,W.height,W.depth,0,se,re,W.data);else if(R.isData3DTexture)ke?(He&&t.texStorage3D(i.TEXTURE_3D,Ze,Se,W.width,W.height,W.depth),ot&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,se,re,W.data)):t.texImage3D(i.TEXTURE_3D,0,Se,W.width,W.height,W.depth,0,se,re,W.data);else if(R.isFramebufferTexture){if(He)if(ke)t.texStorage2D(i.TEXTURE_2D,Ze,Se,W.width,W.height);else{let De=W.width,ft=W.height;for(let At=0;At<Ze;At++)t.texImage2D(i.TEXTURE_2D,At,Se,De,ft,0,se,re,null),De>>=1,ft>>=1}}else if(Me.length>0){if(ke&&He){let De=ye(Me[0]);t.texStorage2D(i.TEXTURE_2D,Ze,Se,De.width,De.height)}for(let De=0,ft=Me.length;De<ft;De++)de=Me[De],ke?ot&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,se,re,de):t.texImage2D(i.TEXTURE_2D,De,Se,se,re,de);R.generateMipmaps=!1}else if(ke){if(He){let De=ye(W);t.texStorage2D(i.TEXTURE_2D,Ze,Se,De.width,De.height)}ot&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,re,W)}else t.texImage2D(i.TEXTURE_2D,0,Se,se,re,W);m(R)&&_(H),S.__version=k.version,R.onUpdate&&R.onUpdate(R)}C.__version=R.version}function ee(C,R,F,H,P,k){let S=r.convert(F.format,F.colorSpace),N=r.convert(F.type),$=x(F.internalFormat,S,N,F.colorSpace),le=n.get(R),W=n.get(F);if(W.__renderTarget=R,!le.__hasExternalTextures){let se=Math.max(1,R.width>>k),re=Math.max(1,R.height>>k);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?t.texImage3D(P,k,$,se,re,R.depth,0,S,N,null):t.texImage2D(P,k,$,se,re,0,S,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,P,W.__webglTexture,0,ue(R)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,P,W.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(C,R,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),R.depthBuffer){let H=R.depthTexture,P=H&&H.isDepthTexture?H.type:null,k=w(R.stencilBuffer,P),S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=ue(R);we(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,k,R.width,R.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,N,k,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,k,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,C)}else{let H=R.textures;for(let P=0;P<H.length;P++){let k=H[P],S=r.convert(k.format,k.colorSpace),N=r.convert(k.type),$=x(k.internalFormat,S,N,k.colorSpace),le=ue(R);F&&we(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,$,R.width,R.height):we(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,$,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,$,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(C){let R=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==C.depthTexture){let H=C.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),H){let P=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,H.removeEventListener("dispose",P)};H.addEventListener("dispose",P),R.__depthDisposeCallback=P}R.__boundDepthTexture=H}if(C.depthTexture&&!R.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(H,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(P.depthTexture);k.__renderTarget=P,k.__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),O(P.depthTexture,0);let S=k.__webglTexture,N=ue(P);if(P.depthTexture.format===eo)we(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0);else{if(P.depthTexture.format!==ea)throw new Error("Unknown depthTexture format");we(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0)}})(R.__webglFramebuffer,C)}else if(F){R.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[H]),R.__webglDepthbuffer[H]===void 0)R.__webglDepthbuffer[H]=i.createRenderbuffer(),te(R.__webglDepthbuffer[H],C,!1);else{let P=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=R.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,k)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),te(R.__webglDepthbuffer,C,!1);else{let H=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,P)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let me=[],ie=[];function ue(C){return Math.min(s.maxSamples,C.samples)}function we(C){let R=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function be(C,R){let F=C.colorSpace,H=C.format,P=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==ca&&F!==$r&&(ct.getTransfer(F)===wt?H===vi&&P===us||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),R}function ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C},this.resetTextureUnits=function(){D=0},this.setTexture2D=O,this.setTexture2DArray=function(C,R){let F=n.get(C);C.version>0&&F.__version!==C.version?Q(F,C,R):t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+R)},this.setTexture3D=function(C,R){let F=n.get(C);C.version>0&&F.__version!==C.version?Q(F,C,R):t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+R)},this.setTextureCube=function(C,R){let F=n.get(C);C.version>0&&F.__version!==C.version?function(H,P,k){if(P.image.length!==6)return;let S=K(H,P),N=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+k);let $=n.get(N);if(N.version!==$.__version||S===!0){t.activeTexture(i.TEXTURE0+k);let le=ct.getPrimaries(ct.workingColorSpace),W=P.colorSpace===$r?null:ct.getPrimaries(P.colorSpace),se=P.colorSpace===$r||le===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let re=P.isCompressedTexture||P.image[0].isCompressedTexture,de=P.image[0]&&P.image[0].isDataTexture,Se=[];for(let Pe=0;Pe<6;Pe++)Se[Pe]=re||de?de?P.image[Pe].image:P.image[Pe]:f(P.image[Pe],!0,s.maxCubemapSize),Se[Pe]=be(P,Se[Pe]);let Me=Se[0],ke=r.convert(P.format,P.colorSpace),He=r.convert(P.type),ot=x(P.internalFormat,ke,He,P.colorSpace),Ze=P.isVideoTexture!==!0,De=$.__version===void 0||S===!0,ft=N.dataReady,At,It=T(P,Me);if(z(i.TEXTURE_CUBE_MAP,P),re){Ze&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,It,ot,Me.width,Me.height);for(let Pe=0;Pe<6;Pe++){At=Se[Pe].mipmaps;for(let et=0;et<At.length;et++){let Et=At[et];P.format!==vi?ke!==null?Ze?ft&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et,0,0,Et.width,Et.height,ke,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et,ot,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et,0,0,Et.width,Et.height,ke,He,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et,ot,Et.width,Et.height,0,ke,He,Et.data)}}}else{if(At=P.mipmaps,Ze&&De){At.length>0&&It++;let Pe=ye(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,It,ot,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(de){Ze?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Se[Pe].width,Se[Pe].height,ke,He,Se[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ot,Se[Pe].width,Se[Pe].height,0,ke,He,Se[Pe].data);for(let et=0;et<At.length;et++){let Et=At[et].image[Pe].image;Ze?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et+1,0,0,Et.width,Et.height,ke,He,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et+1,ot,Et.width,Et.height,0,ke,He,Et.data)}}else{Ze?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ke,He,Se[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ot,ke,He,Se[Pe]);for(let et=0;et<At.length;et++){let Et=At[et];Ze?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et+1,0,0,ke,He,Et.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et+1,ot,ke,He,Et.image[Pe])}}}m(P)&&_(i.TEXTURE_CUBE_MAP),$.__version=N.version,P.onUpdate&&P.onUpdate(P)}H.__version=P.version}(F,C,R):t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+R)},this.rebindTextures=function(C,R,F){let H=n.get(C);R!==void 0&&ee(H.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&ge(C)},this.setupRenderTarget=function(C){let R=C.texture,F=n.get(C),H=n.get(R);C.addEventListener("dispose",L);let P=C.textures,k=C.isWebGLCubeRenderTarget===!0,S=P.length>1;if(S||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=R.version,a.memory.textures++),k){F.__webglFramebuffer=[];for(let N=0;N<6;N++)if(R.mipmaps&&R.mipmaps.length>0){F.__webglFramebuffer[N]=[];for(let $=0;$<R.mipmaps.length;$++)F.__webglFramebuffer[N][$]=i.createFramebuffer()}else F.__webglFramebuffer[N]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){F.__webglFramebuffer=[];for(let N=0;N<R.mipmaps.length;N++)F.__webglFramebuffer[N]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(S)for(let N=0,$=P.length;N<$;N++){let le=n.get(P[N]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&we(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let N=0;N<P.length;N++){let $=P[N];F.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[N]);let le=r.convert($.format,$.colorSpace),W=r.convert($.type),se=x($.internalFormat,le,W,$.colorSpace,C.isXRRenderTarget===!0),re=ue(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,F.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),te(F.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),z(i.TEXTURE_CUBE_MAP,R);for(let N=0;N<6;N++)if(R.mipmaps&&R.mipmaps.length>0)for(let $=0;$<R.mipmaps.length;$++)ee(F.__webglFramebuffer[N][$],C,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,$);else ee(F.__webglFramebuffer[N],C,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);m(R)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let N=0,$=P.length;N<$;N++){let le=P[N],W=n.get(le);t.bindTexture(i.TEXTURE_2D,W.__webglTexture),z(i.TEXTURE_2D,le),ee(F.__webglFramebuffer,C,le,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,0),m(le)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,H.__webglTexture),z(N,R),R.mipmaps&&R.mipmaps.length>0)for(let $=0;$<R.mipmaps.length;$++)ee(F.__webglFramebuffer[$],C,R,i.COLOR_ATTACHMENT0,N,$);else ee(F.__webglFramebuffer,C,R,i.COLOR_ATTACHMENT0,N,0);m(R)&&_(N),t.unbindTexture()}C.depthBuffer&&ge(C)},this.updateRenderTargetMipmap=function(C){let R=C.textures;for(let F=0,H=R.length;F<H;F++){let P=R[F];if(m(P)){let k=y(C),S=n.get(P).__webglTexture;t.bindTexture(k,S),_(k),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(we(C)===!1){let R=C.textures,F=C.width,H=C.height,P=i.COLOR_BUFFER_BIT,k=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S=n.get(C),N=R.length>1;if(N)for(let $=0;$<R.length;$++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let $=0;$<R.length;$++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,S.__webglColorRenderbuffer[$]);let le=n.get(R[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,F,H,0,0,F,H,P,i.NEAREST),l===!0&&(me.length=0,ie.length=0,me.push(i.COLOR_ATTACHMENT0+$),C.depthBuffer&&C.resolveDepthBuffer===!1&&(me.push(k),ie.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let $=0;$<R.length;$++){t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,S.__webglColorRenderbuffer[$]);let le=n.get(R[$]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let R=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=we}function ay(i,e){return{convert:function(t,n=""){let s,r=ct.getTransfer(n);if(t===us)return i.UNSIGNED_BYTE;if(t===yd)return i.UNSIGNED_SHORT_4_4_4_4;if(t===xd)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Mm)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===xm)return i.BYTE;if(t===wm)return i.SHORT;if(t===Qa)return i.UNSIGNED_SHORT;if(t===_d)return i.INT;if(t===Js)return i.UNSIGNED_INT;if(t===gi)return i.FLOAT;if(t===vo)return i.HALF_FLOAT;if(t===bm)return i.ALPHA;if(t===Sm)return i.RGB;if(t===vi)return i.RGBA;if(t===Em)return i.LUMINANCE;if(t===Tm)return i.LUMINANCE_ALPHA;if(t===eo)return i.DEPTH_COMPONENT;if(t===ea)return i.DEPTH_STENCIL;if(t===wd)return i.RED;if(t===Md)return i.RED_INTEGER;if(t===Am)return i.RG;if(t===bd)return i.RG_INTEGER;if(t===Sd)return i.RGBA_INTEGER;if(t===Sl||t===El||t===Tl||t===Al)if(r===wt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===El)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Zh||t===Kh||t===Jh||t===Qh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===Zh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Kh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Jh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Qh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===eu||t===tu||t===nu){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===eu||t===tu)return r===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===nu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(t===iu||t===su||t===ru||t===au||t===ou||t===lu||t===cu||t===hu||t===uu||t===du||t===pu||t===fu||t===mu||t===gu){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===iu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===su)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ru)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===au)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ou)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===lu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===cu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===hu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===uu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===du)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===pu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===fu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===mu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===gu)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Rl||t===vu||t===_u){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===Rl)return r===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===_u)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Rm||t===yu||t===xu||t===wu){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===Rl)return s.COMPRESSED_RED_RGTC1_EXT;if(t===yu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===xu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===wu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Qr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Ou=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xe=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},oy={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let f of e.hand.values()){let m=t.getJointPose(f,n),_=this._getHandJoint(c,f);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new En;e.properties.get(s).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends ds{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,f=new Hu,m=t.getContextAttributes(),_=null,y=null,x=[],w=[],T=new oe,b=null,L=new fn;L.viewport=new vt;let I=new fn;I.viewport=new vt;let D=[L,I],O=new Ou,G=null,U=null;function V(ie){let ue=w.indexOf(ie.inputSource);if(ue===-1)return;let we=x[ue];we!==void 0&&(we.update(ie.inputSource,ie.frame,c||a),we.dispatchEvent({type:ie.type,data:ie.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let ie=0;ie<x.length;ie++){let ue=w[ie];ue!==null&&(w[ie]=null,x[ie].disconnect(ue))}G=null,U=null,f.reset(),e.setRenderTarget(_),p=null,d=null,u=null,s=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function K(ie){for(let ue=0;ue<ie.removed.length;ue++){let we=ie.removed[ue],be=w.indexOf(we);be>=0&&(w[be]=null,x[be].disconnect(we))}for(let ue=0;ue<ie.added.length;ue++){let we=ie.added[ue],be=w.indexOf(we);if(be===-1){for(let C=0;C<x.length;C++){if(C>=w.length){w.push(we),be=C;break}if(w[C]===null){w[C]=we,be=C;break}}if(be===-1)break}let ye=x[be];ye&&ye.connect(we)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ue=x[ie];return ue===void 0&&(ue=new Ya,x[ie]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ie){let ue=x[ie];return ue===void 0&&(ue=new Ya,x[ie]=ue),ue.getGripSpace()},this.getHand=function(ie){let ue=x[ie];return ue===void 0&&(ue=new Ya,x[ie]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Gi(p.framebufferWidth,p.framebufferHeight,{format:vi,type:us,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,we=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?ea:eo,we=m.stencil?Qr:Js);let ye={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Gi(d.textureWidth,d.textureHeight,{format:vi,type:us,depthTexture:new Bl(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let Q=new M,ee=new M;function te(ie,ue){ue===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ue.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ue=ie.near,we=ie.far;f.texture!==null&&(f.depthNear>0&&(ue=f.depthNear),f.depthFar>0&&(we=f.depthFar)),O.near=I.near=L.near=ue,O.far=I.far=L.far=we,G===O.near&&U===O.far||(s.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,U=O.far),L.layers.mask=2|ie.layers.mask,I.layers.mask=4|ie.layers.mask,O.layers.mask=L.layers.mask|I.layers.mask;let be=ie.parent,ye=O.cameras;te(O,be);for(let C=0;C<ye.length;C++)te(ye[C],be);ye.length===2?function(C,R,F){Q.setFromMatrixPosition(R.matrixWorld),ee.setFromMatrixPosition(F.matrixWorld);let H=Q.distanceTo(ee),P=R.projectionMatrix.elements,k=F.projectionMatrix.elements,S=P[14]/(P[10]-1),N=P[14]/(P[10]+1),$=(P[9]+1)/P[5],le=(P[9]-1)/P[5],W=(P[8]-1)/P[0],se=(k[8]+1)/k[0],re=S*W,de=S*se,Se=H/(-W+se),Me=Se*-W;if(R.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Me),C.translateZ(Se),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),P[10]===-1)C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let ke=S+Se,He=N+Se,ot=re-Me,Ze=de+(H-Me),De=$*N/He*ke,ft=le*N/He*ke;C.projectionMatrix.makePerspective(ot,Ze,De,ft,ke,He),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}(O,L,I):O.projectionMatrix.copy(L.projectionMatrix),function(C,R,F){F===null?C.matrix.copy(R.matrixWorld):(C.matrix.copy(F.matrixWorld),C.matrix.invert(),C.matrix.multiply(R.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*to*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}(ie,O,be)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)};let ge=null,me=new Im;me.setAnimationLoop(function(ie,ue){if(h=ue.getViewerPose(c||a),g=ue,h!==null){let we=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let be=!1;we.length!==O.cameras.length&&(O.cameras.length=0,be=!0);for(let C=0;C<we.length;C++){let R=we[C],F=null;if(p!==null)F=p.getViewport(R);else{let P=u.getViewSubImage(d,R);F=P.viewport,C===0&&(e.setRenderTargetTextures(y,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(y))}let H=D[C];H===void 0&&(H=new fn,H.layers.enable(C),H.viewport=new vt,D[C]=H),H.matrix.fromArray(R.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(R.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(F.x,F.y,F.width,F.height),C===0&&(O.matrix.copy(H.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),be===!0&&O.cameras.push(H)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let C=u.getDepthInformation(we[0]);C&&C.isValid&&C.texture&&f.init(e,C,s.renderState)}}for(let we=0;we<x.length;we++){let be=w[we],ye=x[we];be!==null&&ye!==void 0&&ye.update(be,ue,c||a)}ge&&ge(ie,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}),this.setAnimationLoop=function(ie){ge=ie},this.dispose=function(){}}},js=new Fn,ly=new ze;function cy(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===1&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===1&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(s.envMap.value=o,js.copy(l),js.x*=-1,js.y*=-1,js.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),s.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(js)),s.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,Lm(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(s,r):r.isMeshToonMaterial?(n(s,r),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(s,r)):r.isMeshPhongMaterial?(n(s,r),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(s,r)):r.isMeshStandardMaterial?(n(s,r),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(s,r),r.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(s,r),r.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(s,r)):r.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(s,r,a,o):r.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function hy(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,g){let f=u.value,m=d+"_"+p;if(g[m]===void 0)return g[m]=typeof f=="number"||typeof f=="boolean"?f:f.clone(),!0;{let _=g[m];if(typeof f=="number"||typeof f=="boolean"){if(_!==f)return g[m]=f,!0}else if(_.equals(f)===!1)return _.copy(f),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(s[d.id]),delete s[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=s[u.id];p===void 0&&(function(m){let _=m.uniforms,y=0,x=16;for(let T=0,b=_.length;T<b;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let I=0,D=L.length;I<D;I++){let O=L[I],G=Array.isArray(O.value)?O.value:[O.value];for(let U=0,V=G.length;U<V;U++){let z=c(G[U]),K=y%x,Q=K%z.boundary,ee=K+Q;y+=Q,ee!==0&&x-ee<z.storage&&(y+=x-ee),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=z.storage}}}let w=y%x;w>0&&(y+=x-w),m.__size=y,m.__cache={}}(u),p=function(m){let _=function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=_;let y=i.createBuffer(),x=m.__size,w=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}(u),s[u.id]=p,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let f=e.render.frame;r[u.id]!==f&&(function(m){let _=s[m.id],y=m.uniforms,x=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,T=y.length;w<T;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let L=0,I=b.length;L<I;L++){let D=b[L];if(l(D,w,L,x)===!0){let O=D.__offset,G=Array.isArray(D.value)?D.value:[D.value],U=0;for(let V=0;V<G.length;V++){let z=G[V],K=c(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+U,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}(u),r[u.id]=f)},dispose:function(){for(let u in s)i.deleteBuffer(s[u]);a=[],s={},r={}}}}var er=class{constructor(e={}){let{canvas:t=wv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),f=new Int32Array(4),m=null,_=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ht,this.toneMapping=0,this.toneMappingExposure=1;let w=this,T=!1,b=0,L=0,I=null,D=-1,O=null,G=new vt,U=new vt,V=null,z=new xe(0),K=0,Q=t.width,ee=t.height,te=1,ge=null,me=null,ie=new vt(0,0,Q,ee),ue=new vt(0,0,Q,ee),we=!1,be=new ia,ye=!1,C=!1,R=new ze,F=new ze,H=new M,P=new vt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function N(){return I===null?te:1}let $,le,W,se,re,de,Se,Me,ke,He,ot,Ze,De,ft,At,It,Pe,et,Et,Er,zo,Jn,pi,Os,q=n;function Ia(A,Y){return t.getContext(A,Y)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wh}`),t.addEventListener("webglcontextlost",Vp,!1),t.addEventListener("webglcontextrestored",Wp,!1),t.addEventListener("webglcontextcreationerror",$p,!1),q===null){let Y="webgl2";if(q=Ia(Y,A),q===null)throw Ia(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Gp(){$=new $v(q),$.init(),Jn=new ay(q,$),le=new zv(q,$,e,Jn),W=new sy(q,$),le.reverseDepthBuffer&&d&&W.buffers.depth.setReversed(!0),se=new qv(q),re=new q_,de=new ry(q,$,W,re,le,Jn,se),Se=new Vv(w),Me=new Wv(w),ke=new Uv(q),pi=new Hv(q,ke),He=new Xv(q,ke,se,pi),ot=new Zv(q,He,ke,se),Et=new Yv(q,le,de),It=new Gv(re),Ze=new j_(w,Se,Me,$,le,pi,It),De=new cy(w,re),ft=new Z_,At=new ty($),et=new Ov(w,Se,Me,W,ot,p,l),Pe=new ny(w,ot,le),Os=new hy(q,se,le,W),Er=new Fv(q,$,se),zo=new jv(q,$,se),se.programs=Ze.programs,w.capabilities=le,w.extensions=$,w.properties=re,w.renderLists=ft,w.shadowMap=Pe,w.state=W,w.info=se}Gp();let nn=new Fu(w,q);function Vp(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Wp(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=se.autoReset,Y=Pe.enabled,ne=Pe.autoUpdate,ce=Pe.needsUpdate,J=Pe.type;Gp(),se.autoReset=A,Pe.enabled=Y,Pe.autoUpdate=ne,Pe.needsUpdate=ce,Pe.type=J}function $p(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xp(A){let Y=A.target;Y.removeEventListener("dispose",Xp),function(ne){(function(ce){let J=re.get(ce).programs;J!==void 0&&(J.forEach(function(fe){Ze.releaseProgram(fe)}),ce.isShaderMaterial&&Ze.releaseShaderCache(ce))})(ne),re.remove(ne)}(Y)}function jp(A,Y,ne){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,Vo(A,Y,ne),A.side=0,A.needsUpdate=!0,Vo(A,Y,ne),A.side=2):Vo(A,Y,ne)}this.xr=nn,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=$.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=$.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(A){A!==void 0&&(te=A,this.setSize(Q,ee,!1))},this.getSize=function(A){return A.set(Q,ee)},this.setSize=function(A,Y,ne=!0){nn.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=A,ee=Y,t.width=Math.floor(A*te),t.height=Math.floor(Y*te),ne===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),this.setViewport(0,0,A,Y))},this.getDrawingBufferSize=function(A){return A.set(Q*te,ee*te).floor()},this.setDrawingBufferSize=function(A,Y,ne){Q=A,ee=Y,te=ne,t.width=Math.floor(A*ne),t.height=Math.floor(Y*ne),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,Y,ne,ce){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,Y,ne,ce),W.viewport(G.copy(ie).multiplyScalar(te).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,Y,ne,ce){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,Y,ne,ce),W.scissor(U.copy(ue).multiplyScalar(te).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(A){W.setScissorTest(we=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){me=A},this.getClearColor=function(A){return A.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(A=!0,Y=!0,ne=!0){let ce=0;if(A){let J=!1;if(I!==null){let fe=I.texture.format;J=fe===Sd||fe===bd||fe===Md}if(J){let fe=I.texture.type,Ee=fe===us||fe===Js||fe===Qa||fe===Qr||fe===yd||fe===xd,Le=et.getClearColor(),Ne=et.getClearAlpha(),Ge=Le.r,We=Le.g,Be=Le.b;Ee?(g[0]=Ge,g[1]=We,g[2]=Be,g[3]=Ne,q.clearBufferuiv(q.COLOR,0,g)):(f[0]=Ge,f[1]=We,f[2]=Be,f[3]=Ne,q.clearBufferiv(q.COLOR,0,f))}else ce|=q.COLOR_BUFFER_BIT}Y&&(ce|=q.DEPTH_BUFFER_BIT),ne&&(ce|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Vp,!1),t.removeEventListener("webglcontextrestored",Wp,!1),t.removeEventListener("webglcontextcreationerror",$p,!1),ft.dispose(),At.dispose(),re.dispose(),Se.dispose(),Me.dispose(),ot.dispose(),pi.dispose(),Os.dispose(),Ze.dispose(),nn.dispose(),nn.removeEventListener("sessionstart",qp),nn.removeEventListener("sessionend",Yp),Hs.stop()},this.renderBufferDirect=function(A,Y,ne,ce,J,fe){Y===null&&(Y=k);let Ee=J.isMesh&&J.matrixWorld.determinant()<0,Le=function(it,_n,an,qe,Fe){_n.isScene!==!0&&(_n=k),de.resetTextureUnits();let Qn=_n.fog,nh=qe.isMeshStandardMaterial?_n.environment:null,ka=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ca,Tr=(qe.isMeshStandardMaterial?Me:Se).get(qe.envMap||nh),ih=qe.vertexColors===!0&&!!an.attributes.color&&an.attributes.color.itemSize===4,sh=!!an.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),rh=!!an.morphAttributes.position,ns=!!an.morphAttributes.normal,Hg=!!an.morphAttributes.color,tf=0;qe.toneMapped&&(I!==null&&I.isXRRenderTarget!==!0||(tf=w.toneMapping));let nf=an.morphAttributes.position||an.morphAttributes.normal||an.morphAttributes.color,Fg=nf!==void 0?nf.length:0,tt=re.get(qe),zg=_.state.lights;if(ye===!0&&(C===!0||it!==O)){let On=it===O&&qe.id===D;It.setState(qe,it,On)}let ei=!1;qe.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==zg.state.version||tt.outputColorSpace!==ka||Fe.isBatchedMesh&&tt.batching===!1?ei=!0:Fe.isBatchedMesh||tt.batching!==!0?Fe.isBatchedMesh&&tt.batchingColor===!0&&Fe.colorTexture===null||Fe.isBatchedMesh&&tt.batchingColor===!1&&Fe.colorTexture!==null||Fe.isInstancedMesh&&tt.instancing===!1?ei=!0:Fe.isInstancedMesh||tt.instancing!==!0?Fe.isSkinnedMesh&&tt.skinning===!1?ei=!0:Fe.isSkinnedMesh||tt.skinning!==!0?Fe.isInstancedMesh&&tt.instancingColor===!0&&Fe.instanceColor===null||Fe.isInstancedMesh&&tt.instancingColor===!1&&Fe.instanceColor!==null||Fe.isInstancedMesh&&tt.instancingMorph===!0&&Fe.morphTexture===null||Fe.isInstancedMesh&&tt.instancingMorph===!1&&Fe.morphTexture!==null||tt.envMap!==Tr||qe.fog===!0&&tt.fog!==Qn?ei=!0:tt.numClippingPlanes===void 0||tt.numClippingPlanes===It.numPlanes&&tt.numIntersection===It.numIntersection?(tt.vertexAlphas!==ih||tt.vertexTangents!==sh||tt.morphTargets!==rh||tt.morphNormals!==ns||tt.morphColors!==Hg||tt.toneMapping!==tf||tt.morphTargetsCount!==Fg)&&(ei=!0):ei=!0:ei=!0:ei=!0:ei=!0:(ei=!0,tt.__version=qe.version);let Fs=tt.currentProgram;ei===!0&&(Fs=Vo(qe,_n,Fe));let sf=!1,Da=!1,ah=!1,Ft=Fs.getUniforms(),is=tt.uniforms;if(W.useProgram(Fs.program)&&(sf=!0,Da=!0,ah=!0),qe.id!==D&&(D=qe.id,Da=!0),sf||O!==it){W.buffers.depth.getReversed()?(R.copy(it.projectionMatrix),function(zs){let Pt=zs.elements;Pt[2]=.5*Pt[2]+.5*Pt[3],Pt[6]=.5*Pt[6]+.5*Pt[7],Pt[10]=.5*Pt[10]+.5*Pt[11],Pt[14]=.5*Pt[14]+.5*Pt[15]}(R),function(zs){let Pt=zs.elements;Pt[11]===-1?(Pt[10]=-Pt[10]-1,Pt[14]=-Pt[14]):(Pt[10]=-Pt[10],Pt[14]=1-Pt[14])}(R),Ft.setValue(q,"projectionMatrix",R)):Ft.setValue(q,"projectionMatrix",it.projectionMatrix),Ft.setValue(q,"viewMatrix",it.matrixWorldInverse);let On=Ft.map.cameraPosition;On!==void 0&&On.setValue(q,H.setFromMatrixPosition(it.matrixWorld)),le.logarithmicDepthBuffer&&Ft.setValue(q,"logDepthBufFC",2/(Math.log(it.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&Ft.setValue(q,"isOrthographic",it.isOrthographicCamera===!0),O!==it&&(O=it,Da=!0,ah=!0)}if(Fe.isSkinnedMesh){Ft.setOptional(q,Fe,"bindMatrix"),Ft.setOptional(q,Fe,"bindMatrixInverse");let On=Fe.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Ft.setValue(q,"boneTexture",On.boneTexture,de))}Fe.isBatchedMesh&&(Ft.setOptional(q,Fe,"batchingTexture"),Ft.setValue(q,"batchingTexture",Fe._matricesTexture,de),Ft.setOptional(q,Fe,"batchingIdTexture"),Ft.setValue(q,"batchingIdTexture",Fe._indirectTexture,de),Ft.setOptional(q,Fe,"batchingColorTexture"),Fe._colorsTexture!==null&&Ft.setValue(q,"batchingColorTexture",Fe._colorsTexture,de));let oh=an.morphAttributes;oh.position===void 0&&oh.normal===void 0&&oh.color===void 0||Et.update(Fe,an,Fs),(Da||tt.receiveShadow!==Fe.receiveShadow)&&(tt.receiveShadow=Fe.receiveShadow,Ft.setValue(q,"receiveShadow",Fe.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(is.envMap.value=Tr,is.flipEnvMap.value=Tr.isCubeTexture&&Tr.isRenderTargetTexture===!1?-1:1),qe.isMeshStandardMaterial&&qe.envMap===null&&_n.environment!==null&&(is.envMapIntensity.value=_n.environmentIntensity),Da&&(Ft.setValue(q,"toneMappingExposure",w.toneMappingExposure),tt.needsLights&&(ti=ah,(fi=is).ambientLightColor.needsUpdate=ti,fi.lightProbe.needsUpdate=ti,fi.directionalLights.needsUpdate=ti,fi.directionalLightShadows.needsUpdate=ti,fi.pointLights.needsUpdate=ti,fi.pointLightShadows.needsUpdate=ti,fi.spotLights.needsUpdate=ti,fi.spotLightShadows.needsUpdate=ti,fi.rectAreaLights.needsUpdate=ti,fi.hemisphereLights.needsUpdate=ti),Qn&&qe.fog===!0&&De.refreshFogUniforms(is,Qn),De.refreshMaterialUniforms(is,qe,te,ee,_.state.transmissionRenderTarget[it.id]),Zr.upload(q,Qp(tt),is,de));var fi,ti;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(Zr.upload(q,Qp(tt),is,de),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&Ft.setValue(q,"center",Fe.center),Ft.setValue(q,"modelViewMatrix",Fe.modelViewMatrix),Ft.setValue(q,"normalMatrix",Fe.normalMatrix),Ft.setValue(q,"modelMatrix",Fe.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let On=qe.uniformsGroups;for(let zs=0,Pt=On.length;zs<Pt;zs++){let rf=On[zs];Os.update(rf,Fs),Os.bind(rf,Fs)}}return Fs}(A,Y,ne,ce,J);W.setMaterial(ce,Ee);let Ne=ne.index,Ge=1;if(ce.wireframe===!0){if(Ne=He.getWireframeAttribute(ne),Ne===void 0)return;Ge=2}let We=ne.drawRange,Be=ne.attributes.position,Ke=We.start*Ge,Ot=(We.start+We.count)*Ge;fe!==null&&(Ke=Math.max(Ke,fe.start*Ge),Ot=Math.min(Ot,(fe.start+fe.count)*Ge)),Ne!==null?(Ke=Math.max(Ke,0),Ot=Math.min(Ot,Ne.count)):Be!=null&&(Ke=Math.max(Ke,0),Ot=Math.min(Ot,Be.count));let Rt=Ot-Ke;if(Rt<0||Rt===1/0)return;let Zt;pi.setup(J,ce,Le,ne,Ne);let Ct=Er;if(Ne!==null&&(Zt=ke.get(Ne),Ct=zo,Ct.setIndex(Zt)),J.isMesh)ce.wireframe===!0?(W.setLineWidth(ce.wireframeLinewidth*N()),Ct.setMode(q.LINES)):Ct.setMode(q.TRIANGLES);else if(J.isLine){let it=ce.linewidth;it===void 0&&(it=1),W.setLineWidth(it*N()),J.isLineSegments?Ct.setMode(q.LINES):J.isLineLoop?Ct.setMode(q.LINE_LOOP):Ct.setMode(q.LINE_STRIP)}else J.isPoints?Ct.setMode(q.POINTS):J.isSprite&&Ct.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ct.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if($.get("WEBGL_multi_draw"))Ct.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let it=J._multiDrawStarts,_n=J._multiDrawCounts,an=J._multiDrawCount,qe=Ne?ke.get(Ne).bytesPerElement:1,Fe=re.get(ce).currentProgram.getUniforms();for(let Qn=0;Qn<an;Qn++)Fe.setValue(q,"_gl_DrawID",Qn),Ct.render(it[Qn]/qe,_n[Qn])}else if(J.isInstancedMesh)Ct.renderInstances(Ke,Rt,J.count);else if(ne.isInstancedBufferGeometry){let it=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,_n=Math.min(ne.instanceCount,it);Ct.renderInstances(Ke,Rt,_n)}else Ct.render(Ke,Rt)},this.compile=function(A,Y,ne=null){ne===null&&(ne=A),_=At.get(ne),_.init(Y),x.push(_),ne.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),A!==ne&&A.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights();let ce=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let fe=J.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){let Le=fe[Ee];jp(Le,ne,J),ce.add(Le)}else jp(fe,ne,J),ce.add(fe)}),x.pop(),_=null,ce},this.compileAsync=function(A,Y,ne=null){let ce=this.compile(A,Y,ne);return new Promise(J=>{function fe(){ce.forEach(function(Ee){re.get(Ee).currentProgram.isReady()&&ce.delete(Ee)}),ce.size!==0?setTimeout(fe,10):J(A)}$.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let eh=null;function qp(){Hs.stop()}function Yp(){Hs.start()}let Hs=new Im;function th(A,Y,ne,ce){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||be.intersectsSprite(A)){ce&&P.setFromMatrixPosition(A.matrixWorld).applyMatrix4(F);let fe=ot.update(A),Ee=A.material;Ee.visible&&m.push(A,fe,Ee,ne,P.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||be.intersectsObject(A))){let fe=ot.update(A),Ee=A.material;if(ce&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),P.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),P.copy(fe.boundingSphere.center)),P.applyMatrix4(A.matrixWorld).applyMatrix4(F)),Array.isArray(Ee)){let Le=fe.groups;for(let Ne=0,Ge=Le.length;Ne<Ge;Ne++){let We=Le[Ne],Be=Ee[We.materialIndex];Be&&Be.visible&&m.push(A,fe,Be,ne,P.z,We)}}else Ee.visible&&m.push(A,fe,Ee,ne,P.z,null)}}let J=A.children;for(let fe=0,Ee=J.length;fe<Ee;fe++)th(J[fe],Y,ne,ce)}function Zp(A,Y,ne,ce){let J=A.opaque,fe=A.transmissive,Ee=A.transparent;_.setupLightsView(ne),ye===!0&&It.setGlobalState(w.clippingPlanes,ne),ce&&W.viewport(G.copy(ce)),J.length>0&&Go(J,Y,ne),fe.length>0&&Go(fe,Y,ne),Ee.length>0&&Go(Ee,Y,ne),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Kp(A,Y,ne,ce){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ce.id]===void 0&&(_.state.transmissionRenderTarget[ce.id]=new Gi(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?vo:us,minFilter:Xr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let J=_.state.transmissionRenderTarget[ce.id],fe=ce.viewport||G;J.setSize(fe.z,fe.w);let Ee=w.getRenderTarget();w.setRenderTarget(J),w.getClearColor(z),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),S&&et.render(ne);let Le=w.toneMapping;w.toneMapping=0;let Ne=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),_.setupLightsView(ce),ye===!0&&It.setGlobalState(w.clippingPlanes,ce),Go(A,ne,ce),de.updateMultisampleRenderTarget(J),de.updateRenderTargetMipmap(J),$.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let We=0,Be=Y.length;We<Be;We++){let Ke=Y[We],Ot=Ke.object,Rt=Ke.geometry,Zt=Ke.material,Ct=Ke.group;if(Zt.side===2&&Ot.layers.test(ce.layers)){let it=Zt.side;Zt.side=1,Zt.needsUpdate=!0,Jp(Ot,ne,ce,Rt,Zt,Ct),Zt.side=it,Zt.needsUpdate=!0,Ge=!0}}Ge===!0&&(de.updateMultisampleRenderTarget(J),de.updateRenderTargetMipmap(J))}w.setRenderTarget(Ee),w.setClearColor(z,K),Ne!==void 0&&(ce.viewport=Ne),w.toneMapping=Le}function Go(A,Y,ne){let ce=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,fe=A.length;J<fe;J++){let Ee=A[J],Le=Ee.object,Ne=Ee.geometry,Ge=ce===null?Ee.material:ce,We=Ee.group;Le.layers.test(ne.layers)&&Jp(Le,Y,ne,Ne,Ge,We)}}function Jp(A,Y,ne,ce,J,fe){A.onBeforeRender(w,Y,ne,ce,J,fe),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(w,Y,ne,ce,A,fe),J.transparent===!0&&J.side===2&&J.forceSinglePass===!1?(J.side=1,J.needsUpdate=!0,w.renderBufferDirect(ne,Y,ce,J,A,fe),J.side=0,J.needsUpdate=!0,w.renderBufferDirect(ne,Y,ce,J,A,fe),J.side=2):w.renderBufferDirect(ne,Y,ce,J,A,fe),A.onAfterRender(w,Y,ne,ce,J,fe)}function Vo(A,Y,ne){Y.isScene!==!0&&(Y=k);let ce=re.get(A),J=_.state.lights,fe=_.state.shadowsArray,Ee=J.state.version,Le=Ze.getParameters(A,J.state,fe,Y,ne),Ne=Ze.getProgramCacheKey(Le),Ge=ce.programs;ce.environment=A.isMeshStandardMaterial?Y.environment:null,ce.fog=Y.fog,ce.envMap=(A.isMeshStandardMaterial?Me:Se).get(A.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Xp),Ge=new Map,ce.programs=Ge);let We=Ge.get(Ne);if(We!==void 0){if(ce.currentProgram===We&&ce.lightsStateVersion===Ee)return ef(A,Le),We}else Le.uniforms=Ze.getUniforms(A),A.onBeforeCompile(Le,w),We=Ze.acquireProgram(Le,Ne),Ge.set(Ne,We),ce.uniforms=Le.uniforms;let Be=ce.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Be.clippingPlanes=It.uniform),ef(A,Le),ce.needsLights=function(Ke){return Ke.isMeshLambertMaterial||Ke.isMeshToonMaterial||Ke.isMeshPhongMaterial||Ke.isMeshStandardMaterial||Ke.isShadowMaterial||Ke.isShaderMaterial&&Ke.lights===!0}(A),ce.lightsStateVersion=Ee,ce.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.lightProbe.value=J.state.probe,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.directionalShadowMap.value=J.state.directionalShadowMap,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotShadowMap.value=J.state.spotShadowMap,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMap.value=J.state.pointShadowMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),ce.currentProgram=We,ce.uniformsList=null,We}function Qp(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=Zr.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function ef(A,Y){let ne=re.get(A);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.batchingColor=Y.batchingColor,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.instancingMorph=Y.instancingMorph,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}Hs.setAnimationLoop(function(A){eh&&eh(A)}),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(A){eh=A,nn.setAnimationLoop(A),A===null?Hs.stop():Hs.start()},nn.addEventListener("sessionstart",qp),nn.addEventListener("sessionend",Yp),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),nn.enabled===!0&&nn.isPresenting===!0&&(nn.cameraAutoUpdate===!0&&nn.updateCamera(Y),Y=nn.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,Y,I),_=At.get(A,x.length),_.init(Y),x.push(_),F.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),be.setFromProjectionMatrix(F),C=this.localClippingEnabled,ye=It.init(this.clippingPlanes,C),m=ft.get(A,y.length),m.init(),y.push(m),nn.enabled===!0&&nn.isPresenting===!0){let fe=w.xr.getDepthSensingMesh();fe!==null&&th(fe,Y,-1/0,w.sortObjects)}th(A,Y,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(ge,me),S=nn.enabled===!1||nn.isPresenting===!1||nn.hasDepthSensing()===!1,S&&et.addToRenderList(m,A),this.info.render.frame++,ye===!0&&It.beginShadows();let ne=_.state.shadowsArray;Pe.render(ne,A,Y),ye===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,J=m.transmissive;if(_.setupLights(),Y.isArrayCamera){let fe=Y.cameras;if(J.length>0)for(let Ee=0,Le=fe.length;Ee<Le;Ee++)Kp(ce,J,A,fe[Ee]);S&&et.render(A);for(let Ee=0,Le=fe.length;Ee<Le;Ee++){let Ne=fe[Ee];Zp(m,A,Ne,Ne.viewport)}}else J.length>0&&Kp(ce,J,A,Y),S&&et.render(A),Zp(m,A,Y);I!==null&&(de.updateMultisampleRenderTarget(I),de.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(w,A,Y),pi.resetDefaultState(),D=-1,O=null,x.pop(),x.length>0?(_=x[x.length-1],ye===!0&&It.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,y.pop(),m=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,Y,ne){re.get(A.texture).__webglTexture=Y,re.get(A.depthTexture).__webglTexture=ne;let ce=re.get(A);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=ne===void 0,ce.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,Y){let ne=re.get(A);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,ne=0){I=A,b=Y,L=ne;let ce=!0,J=null,fe=!1,Ee=!1;if(A){let Le=re.get(A);if(Le.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(q.FRAMEBUFFER,null),ce=!1;else if(Le.__webglFramebuffer===void 0)de.setupRenderTarget(A);else if(Le.__hasExternalTextures)de.rebindTextures(A,re.get(A.texture).__webglTexture,re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let We=A.depthTexture;if(Le.__boundDepthTexture!==We){if(We!==null&&re.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ee=!0);let Ge=re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(J=Array.isArray(Ge[Y])?Ge[Y][ne]:Ge[Y],fe=!0):J=A.samples>0&&de.useMultisampledRTT(A)===!1?re.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?Ge[ne]:Ge,G.copy(A.viewport),U.copy(A.scissor),V=A.scissorTest}else G.copy(ie).multiplyScalar(te).floor(),U.copy(ue).multiplyScalar(te).floor(),V=we;if(W.bindFramebuffer(q.FRAMEBUFFER,J)&&ce&&W.drawBuffers(A,J),W.viewport(G),W.scissor(U),W.setScissorTest(V),fe){let Le=re.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Le.__webglTexture,ne)}else if(Ee){let Le=re.get(A.texture),Ne=Y||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Le.__webglTexture,ne||0,Ne)}D=-1},this.readRenderTargetPixels=function(A,Y,ne,ce,J,fe,Ee){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){W.bindFramebuffer(q.FRAMEBUFFER,Le);try{let Ne=A.texture,Ge=Ne.format,We=Ne.type;if(!le.textureFormatReadable(Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(We))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=A.width-ce&&ne>=0&&ne<=A.height-J&&q.readPixels(Y,ne,ce,J,Jn.convert(Ge),Jn.convert(We),fe)}finally{let Ne=I!==null?re.get(I).__webglFramebuffer:null;W.bindFramebuffer(q.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,Y,ne,ce,J,fe,Ee){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){let Ne=A.texture,Ge=Ne.format,We=Ne.type;if(!le.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=A.width-ce&&ne>=0&&ne<=A.height-J){W.bindFramebuffer(q.FRAMEBUFFER,Le);let Be=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Be),q.bufferData(q.PIXEL_PACK_BUFFER,fe.byteLength,q.STREAM_READ),q.readPixels(Y,ne,ce,J,Jn.convert(Ge),Jn.convert(We),0);let Ke=I!==null?re.get(I).__webglFramebuffer:null;W.bindFramebuffer(q.FRAMEBUFFER,Ke);let Ot=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await function(Rt,Zt,Ct){return new Promise(function(it,_n){setTimeout(function an(){switch(Rt.clientWaitSync(Zt,Rt.SYNC_FLUSH_COMMANDS_BIT,0)){case Rt.WAIT_FAILED:_n();break;case Rt.TIMEOUT_EXPIRED:setTimeout(an,Ct);break;default:it()}},Ct)})}(q,Ot,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Be),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,fe),q.deleteBuffer(Be),q.deleteSync(Ot),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,Y=null,ne=0){A.isTexture!==!0&&(ja("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1]);let ce=Math.pow(2,-ne),J=Math.floor(A.image.width*ce),fe=Math.floor(A.image.height*ce),Ee=Y!==null?Y.x:0,Le=Y!==null?Y.y:0;de.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,Ee,Le,J,fe),W.unbindTexture()},this.copyTextureToTexture=function(A,Y,ne=null,ce=null,J=0){let fe,Ee,Le,Ne,Ge,We,Be,Ke,Ot;A.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,A=arguments[1],Y=arguments[2],J=arguments[3]||0,ne=null);let Rt=A.isCompressedTexture?A.mipmaps[J]:A.image;ne!==null?(fe=ne.max.x-ne.min.x,Ee=ne.max.y-ne.min.y,Le=ne.isBox3?ne.max.z-ne.min.z:1,Ne=ne.min.x,Ge=ne.min.y,We=ne.isBox3?ne.min.z:0):(fe=Rt.width,Ee=Rt.height,Le=Rt.depth||1,Ne=0,Ge=0,We=0),ce!==null?(Be=ce.x,Ke=ce.y,Ot=ce.z):(Be=0,Ke=0,Ot=0);let Zt=Jn.convert(Y.format),Ct=Jn.convert(Y.type),it;Y.isData3DTexture?(de.setTexture3D(Y,0),it=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(de.setTexture2DArray(Y,0),it=q.TEXTURE_2D_ARRAY):(de.setTexture2D(Y,0),it=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let _n=q.getParameter(q.UNPACK_ROW_LENGTH),an=q.getParameter(q.UNPACK_IMAGE_HEIGHT),qe=q.getParameter(q.UNPACK_SKIP_PIXELS),Fe=q.getParameter(q.UNPACK_SKIP_ROWS),Qn=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Rt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Rt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ne),q.pixelStorei(q.UNPACK_SKIP_ROWS,Ge),q.pixelStorei(q.UNPACK_SKIP_IMAGES,We);let nh=A.isDataArrayTexture||A.isData3DTexture,ka=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Tr=re.get(A),ih=re.get(Y),sh=re.get(Tr.__renderTarget),rh=re.get(ih.__renderTarget);W.bindFramebuffer(q.READ_FRAMEBUFFER,sh.__webglFramebuffer),W.bindFramebuffer(q.DRAW_FRAMEBUFFER,rh.__webglFramebuffer);for(let ns=0;ns<Le;ns++)nh&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,re.get(A).__webglTexture,J,We+ns),A.isDepthTexture?(ka&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,re.get(Y).__webglTexture,J,Ot+ns),q.blitFramebuffer(Ne,Ge,fe,Ee,Be,Ke,fe,Ee,q.DEPTH_BUFFER_BIT,q.NEAREST)):ka?q.copyTexSubImage3D(it,J,Be,Ke,Ot+ns,Ne,Ge,fe,Ee):q.copyTexSubImage2D(it,J,Be,Ke,Ot+ns,Ne,Ge,fe,Ee);W.bindFramebuffer(q.READ_FRAMEBUFFER,null),W.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ka?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(it,J,Be,Ke,Ot,fe,Ee,Le,Zt,Ct,Rt.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(it,J,Be,Ke,Ot,fe,Ee,Le,Zt,Rt.data):q.texSubImage3D(it,J,Be,Ke,Ot,fe,Ee,Le,Zt,Ct,Rt):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,J,Be,Ke,fe,Ee,Zt,Ct,Rt.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,J,Be,Ke,Rt.width,Rt.height,Zt,Rt.data):q.texSubImage2D(q.TEXTURE_2D,J,Be,Ke,fe,Ee,Zt,Ct,Rt);q.pixelStorei(q.UNPACK_ROW_LENGTH,_n),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,an),q.pixelStorei(q.UNPACK_SKIP_PIXELS,qe),q.pixelStorei(q.UNPACK_SKIP_ROWS,Fe),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qn),J===0&&Y.generateMipmaps&&q.generateMipmap(it),W.unbindTexture()},this.copyTextureToTexture3D=function(A,Y,ne=null,ce=null,J=0){return A.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,ce=arguments[1]||null,A=arguments[2],Y=arguments[3],J=arguments[4]||0),ja('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,Y,ne,ce,J)},this.initRenderTarget=function(A){re.get(A).__webglFramebuffer===void 0&&de.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?de.setTextureCube(A,0):A.isData3DTexture?de.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?de.setTexture2DArray(A,0):de.setTexture2D(A,0),W.unbindTexture()},this.resetState=function(){b=0,L=0,I=null,W.reset(),pi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Ol=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$i=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new M,Hl=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},so=class extends Vi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,za=new M,zr=new M,Gr=new M,Vr=new oe,Ga=new oe,Bm=new ze,ul=new M,Va=new M,dl=new M,tm=new oe,Uh=new oe,nm=new oe,Fl=class extends zt{constructor(e=new so){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zu(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Hl(n,3,0,!1)),Fr.setAttribute("uv",new Hl(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),Bm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;pl(ul.set(-.5,-.5,0),Gr,a,zr,s,r),pl(Va.set(.5,-.5,0),Gr,a,zr,s,r),pl(dl.set(.5,.5,0),Gr,a,zr,s,r),tm.set(0,0),Uh.set(1,0),nm.set(1,1);let o=e.ray.intersectTriangle(ul,Va,dl,!1,za);if(o===null&&(pl(Va.set(-.5,.5,0),Gr,a,zr,s,r),Uh.set(0,1),o=e.ray.intersectTriangle(ul,dl,Va,!1,za),o===null))return;let l=e.ray.origin.distanceTo(za);l<e.near||l>e.far||t.push({distance:l,point:za.clone(),uv:Hi.getInterpolation(za,ul,Va,dl,tm,Uh,nm,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function pl(i,e,t,n,s,r){Vr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ga.x=r*Vr.x-s*Vr.y,Ga.y=s*Vr.x+r*Vr.y):Ga.copy(Vr),i.copy(e),i.x+=Ga.x,i.y+=Ga.y,i.applyMatrix4(Bm)}var Hx=new M,Fx=new M;var zx=new M,Gx=new vt,Vx=new vt,Wx=new M,$x=new ze,Xx=new M,jx=new wn,qx=new ze,Yx=new Qs;var Gu=class extends En{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zx=new ze,Kx=new ze;var zl=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new ze,im=new ze,fl=[],sm=new on,uy=new ze,Wa=new X,$a=new wn,sa=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),sm.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),$a.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union($a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(n),e.ray.intersectsSphere($a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),im.multiplyMatrices(n,Wr),Wa.matrixWorld=im,Wa.raycast(e,fl);for(let a=0,o=fl.length;a<o;a++){let l=fl[a];l.instanceId=r,l.object=this,t.push(l)}fl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gu(new Float32Array(s*this.count),s,this.count,wd,gi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Vu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Jx=new ze,Qx=new xe(1,1,1),ew=new ia,tw=new on,nw=new wn,iw=new M,sw=new M,rw=new M,aw=new Vu,ow=new X;var lw=new M,cw=new M,hw=new ze,uw=new Qs,dw=new wn,pw=new M,fw=new M;var mw=new M,gw=new M;var ro=class extends Vi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rm=new ze,Wu=new Qs,ml=new wn,gl=new M,Gl=class extends zt{constructor(e=new st,t=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,e.ray.intersectsSphere(ml)===!1)return;rm.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(rm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);gl.fromBufferAttribute(h,p),am(gl,p,l,s,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)gl.fromBufferAttribute(h,u),am(gl,u,l,s,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function am(i,e,t,n,s,r,a){let o=Wu.distanceSqToPoint(i);if(o<t){let l=new M;Wu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vt=class extends En{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else{if(!(o>0)){c=s;break}c=s-1}if(s=c,n[s]===a)return s/(r-1);let h=n[s];return(s+(a-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new M);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new M,s=[],r=[],a=[],o=new M,l=new ze;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new M)}r[0]=new M,a[0]=new M;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Kt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ao=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=a?0:s),this.aClockwise!==!0||a||(r===s?r=-s:r-=s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$u=class extends ao{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r;return i+e*r+t*a+n*(a*r)}}}var vl=new M,Bh=new Rd,Oh=new Rd,Hh=new Rd,oo=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new M){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=s[(c-1)%r]:(vl.subVectors(s[0],s[1]).add(s[0]),o=vl);let u=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(vl.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=vl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);f<1e-4&&(f=1),g<1e-4&&(g=f),m<1e-4&&(m=f),Bh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,g,f,m),Oh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,g,f,m),Hh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,g,f,m)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Oh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Hh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Bh.calc(h),Oh.calc(h),Hh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new M().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function om(i,e,t,n,s){let r=.5*(n-e),a=.5*(s-t),o=i*i;return(2*t-2*n+r+a)*(i*o)+(-3*t+3*n-2*r-a)*o+r*i+t}function Za(i,e,t,n){return function(s,r){let a=1-s;return a*a*r}(i,e)+function(s,r){return 2*(1-s)*s*r}(i,t)+function(s,r){return s*s*r}(i,n)}function Ka(i,e,t,n,s){return function(r,a){let o=1-r;return o*o*o*a}(i,e)+function(r,a){let o=1-r;return 3*o*o*r*a}(i,t)+function(r,a){return 3*(1-r)*r*r*a}(i,n)+function(r,a){return r*r*r*a}(i,s)}var Vl=class extends Gn{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ka(e,s.x,r.x,a.x,o.x),Ka(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xu=class extends Gn{constructor(e=new M,t=new M,n=new M,s=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new M){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ka(e,s.x,r.x,a.x,o.x),Ka(e,s.y,r.y,a.y,o.y),Ka(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wl=class extends Gn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ju=class extends Gn{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends Gn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(e,s.x,r.x,a.x),Za(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends Gn{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(e,s.x,r.x,a.x),Za(e,s.y,r.y,a.y),Za(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(om(o,l.x,c.x,h.x,u.x),om(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:$u,CatmullRomCurve3:oo,CubicBezierCurve:Vl,CubicBezierCurve3:Xu,EllipseCurve:ao,LineCurve:Wl,LineCurve3:ju,QuadraticBezierCurve:$l,QuadraticBezierCurve3:Xl,SplineCurve:jl}),qu=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ql[s.type]().fromJSON(s))}return this}},lo=class extends qu{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wl(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $l(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Vl(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new jl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ao(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class i extends st{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Kt(s,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new M,d=new oe,p=new M,g=new M,f=new M,m=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,p.x=1*_,p.y=-m,p.z=0*_,f.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(f.x,f.y,f.z);break;default:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,p.x=1*_,p.y=-m,p.z=0*_,g.copy(p),p.x+=f.x,p.y+=f.y,p.z+=f.z,p.normalize(),l.push(p.x,p.y,p.z),f.copy(g)}for(let y=0;y<=t;y++){let x=n+y*h*s,w=Math.sin(x),T=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*w,u.y=e[b].y,u.z=e[b].x*T,a.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let L=l[3*b+0]*w,I=l[3*b+1],D=l[3*b+0]*T;c.push(L,I,D)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let w=x+y*e.length,T=w,b=w+e.length,L=w+e.length+1,I=w+1;r.push(T,b,I),r.push(L,I,b)}this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Yu=class i extends Xi{constructor(e=1,t=1,n=4,s=8){let r=new lo;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Zu=class i extends st{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new M,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Te=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,f=[],m=n/2,_=0;function y(x){let w=g,T=new oe,b=new M,L=0,I=x===!0?e:t,D=x===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*D,0),d.push(0,D,0),p.push(.5,.5),g++;let O=g;for(let G=0;G<=s;G++){let U=G/s*l+o,V=Math.cos(U),z=Math.sin(U);b.x=I*z,b.y=m*D,b.z=I*V,u.push(b.x,b.y,b.z),d.push(0,D,0),T.x=.5*V+.5,T.y=.5*z*D+.5,p.push(T.x,T.y),g++}for(let G=0;G<s;G++){let U=w+G,V=O+G;x===!0?h.push(V,V+1,U):h.push(V+1,V,U),L+=3}c.addGroup(_,L,x===!0?1:2),_+=L}(function(){let x=new M,w=new M,T=0,b=(t-e)/n;for(let L=0;L<=r;L++){let I=[],D=L/r,O=D*(t-e)+e;for(let G=0;G<=s;G++){let U=G/s,V=U*l+o,z=Math.sin(V),K=Math.cos(V);w.x=O*z,w.y=-D*n+m,w.z=O*K,u.push(w.x,w.y,w.z),x.set(z,b,K).normalize(),d.push(x.x,x.y,x.z),p.push(U,1-D),I.push(g++)}f.push(I)}for(let L=0;L<s;L++)for(let I=0;I<r;I++){let D=f[I][L],O=f[I+1][L],G=f[I+1][L+1],U=f[I][L+1];(e>0||I!==0)&&(h.push(D,O,U),T+=3),(t>0||I!==r-1)&&(h.push(O,G,U),T+=3)}c.addGroup(_,T,0),_+=T})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class i extends Te{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tr=class i extends st{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];function o(d,p,g,f){let m=f+1,_=[];for(let y=0;y<=m;y++){_[y]=[];let x=d.clone().lerp(g,y/m),w=p.clone().lerp(g,y/m),T=m-y;for(let b=0;b<=T;b++)_[y][b]=b===0&&y===m?x:x.clone().lerp(w,b/T)}for(let y=0;y<m;y++)for(let x=0;x<2*(m-y)-1;x++){let w=Math.floor(x/2);x%2==0?(l(_[y][w+1]),l(_[y+1][w]),l(_[y][w])):(l(_[y][w+1]),l(_[y+1][w+1]),l(_[y+1][w]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,p){let g=3*d;p.x=e[g+0],p.y=e[g+1],p.z=e[g+2]}function h(d,p,g,f){f<0&&d.x===1&&(a[p]=d.x-1),g.x===0&&g.z===0&&(a[p]=f/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new M,g=new M,f=new M;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],g),c(t[m+2],f),o(p,g,f,d)})(s),function(d){let p=new M;for(let g=0;g<r.length;g+=3)p.x=r[g+0],p.y=r[g+1],p.z=r[g+2],p.normalize().multiplyScalar(d),r[g+0]=p.x,r[g+1]=p.y,r[g+2]=p.z}(n),function(){let d=new M;for(let g=0;g<r.length;g+=3){d.x=r[g+0],d.y=r[g+1],d.z=r[g+2];let f=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(f,1-m)}var p;(function(){let g=new M,f=new M,m=new M,_=new M,y=new oe,x=new oe,w=new oe;for(let T=0,b=0;T<r.length;T+=9,b+=6){g.set(r[T+0],r[T+1],r[T+2]),f.set(r[T+3],r[T+4],r[T+5]),m.set(r[T+6],r[T+7],r[T+8]),y.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),w.set(a[b+4],a[b+5]),_.copy(g).add(f).add(m).divideScalar(3);let L=u(_);h(y,b+0,g,L),h(x,b+2,f,L),h(w,b+4,m,L)}})(),function(){for(let g=0;g<a.length;g+=6){let f=a[g+0],m=a[g+2],_=a[g+4],y=Math.max(f,m,_),x=Math.min(f,m,_);y>.9&&x<.1&&(f<.2&&(a[g+0]+=1),m<.2&&(a[g+2]+=1),_<.2&&(a[g+4]+=1))}}()}(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ku=class i extends tr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_l=new M,yl=new M,Fh=new M,xl=new Hi,Ju=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(qr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:f,b:m,c:_}=xl;if(f.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),xl.getNormal(Fh),u[0]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,w=u[y],T=u[x],b=xl[h[y]],L=xl[h[x]],I=`${w}_${T}`,D=`${T}_${w}`;D in d&&d[D]?(Fh.dot(d[D].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(L.x,L.y,L.z)),d[D]=null):I in d||(d[I]={index0:c[y],index1:c[x],normal:Fh.clone()})}}for(let g in d)if(d[g]){let{index0:f,index1:m}=d[g];_l.fromBufferAttribute(o,f),yl.fromBufferAttribute(o,m),p.push(_l.x,_l.y,_l.z),p.push(yl.x,yl.y,yl.z)}this.setAttribute("position",new Oe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},yi=class extends lo{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new lo().fromJSON(s))}return this}},dy=function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(n&&(r=function(g,f,m,_){let y=[],x,w,T,b,L;for(x=0,w=f.length;x<w;x++)T=f[x]*_,b=x<w-1?f[x+1]*_:g.length,L=lm(g,T,b,_,!1),L===L.next&&(L.steiner=!0),y.push(xy(L));for(y.sort(vy),x=0;x<y.length;x++)m=_y(y[x],m);return m}(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return co(r,a,t,o,l,p,0),a};function lm(i,e,t,n,s){let r,a;if(s===function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u}(i,e,t,n)>0)for(r=e;r<t;r+=n)a=cm(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=cm(r,i[r],i[r+1],a);return a&&ic(a,a.next)&&(uo(a),a=a.next),a}function nr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!ic(n,n.next)&&kt(n.prev,n,n.next)!==0)n=n.next;else{if(uo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function co(i,e,t,n,s,r,a){if(!i)return;!a&&r&&function(h,u,d,p){let g=h;do g.z===0&&(g.z=Qu(g.x,g.y,u,d,p)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,function(f){let m,_,y,x,w,T,b,L,I=1;do{for(_=f,f=null,w=null,T=0;_;){for(T++,y=_,b=0,m=0;m<I&&(b++,y=y.nextZ,y);m++);for(L=I;b>0||L>0&&y;)b!==0&&(L===0||!y||_.z<=y.z)?(x=_,_=_.nextZ,b--):(x=y,y=y.nextZ,L--),w?w.nextZ=x:f=x,x.prevZ=w,w=x;_=y}w.nextZ=null,I*=2}while(T>1)}(g)}(i,n,s,r);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,r?fy(i,n,s,r):py(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),uo(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?co(i=my(nr(i),e,t),e,t,n,s,r,2):a===2&&gy(i,e,t,n,s,r):co(nr(i),e,t,n,s,r,1);break}}function py(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&jr(s,o,r,l,a,c,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fy(i,e,t,n){let s=i.prev,r=i,a=i.next;if(kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,f=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,_=Qu(p,g,e,t,n),y=Qu(f,m,e,t,n),x=i.prevZ,w=i.nextZ;for(;x&&x.z>=_&&w&&w.z<=y;){if(x.x>=p&&x.x<=f&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&jr(o,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0||(x=x.prevZ,w.x>=p&&w.x<=f&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&jr(o,h,l,u,c,d,w.x,w.y)&&kt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=f&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&jr(o,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;w&&w.z<=y;){if(w.x>=p&&w.x<=f&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&jr(o,h,l,u,c,d,w.x,w.y)&&kt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function my(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ic(s,r)&&Om(s,n,n.next,r)&&ho(s,r)&&ho(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),uo(n),uo(n.next),n=i=r),n=n.next}while(n!==i);return nr(n)}function gy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wy(a,o)){let l=Hm(a,o);return a=nr(a,a.next),l=nr(l,l.next),co(a,e,t,n,s,r,0),void co(l,e,t,n,s,r,0)}o=o.next}a=a.next}while(a!==i)}function vy(i,e){return i.x-e.x}function _y(i,e){let t=function(s,r){let a,o=r,l=-1/0,c=s.x,h=s.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==r);if(!a)return null;let u=a,d=a.x,p=a.y,g,f=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&jr(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),ho(o,s)&&(g<f||g===f&&(o.x>a.x||o.x===a.x&&yy(a,o)))&&(a=o,f=g)),o=o.next;while(o!==u);return a}(i,e);if(!t)return e;let n=Hm(t,i);return nr(n,n.next),nr(t,t.next)}function yy(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Qu(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function xy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function jr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function wy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!function(t,n){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==n.i&&s.next.i!==n.i&&Om(s,s.next,t,n))return!0;s=s.next}while(s!==t);return!1}(i,e)&&(ho(i,e)&&ho(e,i)&&function(t,n){let s=t,r=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do s.y>o!=s.next.y>o&&s.next.y!==s.y&&a<(s.next.x-s.x)*(o-s.y)/(s.next.y-s.y)+s.x&&(r=!r),s=s.next;while(s!==t);return r}(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||ic(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ic(i,e){return i.x===e.x&&i.y===e.y}function Om(i,e,t,n){let s=Ml(kt(i,e,t)),r=Ml(kt(i,e,n)),a=Ml(kt(t,n,i)),o=Ml(kt(t,n,e));return s!==r&&a!==o||!(s!==0||!wl(i,t,e))||!(r!==0||!wl(i,n,e))||!(a!==0||!wl(t,i,n))||!(o!==0||!wl(t,e,n))}function wl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ml(i){return i>0?1:i<0?-1:0}function ho(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function Hm(i,e){let t=new ed(i.i,i.x,i.y),n=new ed(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cm(i,e,t,n){let s=new ed(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ed(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var hs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];hm(e),um(n,e);let a=e.length;t.forEach(hm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,um(n,t[l]);let o=dy(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function um(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fs=class i extends st{constructor(e=new yi([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:My,x,w,T,b,L,I=!1;_&&(x=_.getSpacedPoints(h),I=!0,d=!1,w=_.computeFrenetFrames(h,!1),T=new M,b=new M,L=new M),d||(m=0,p=0,g=0,f=0);let D=o.extractPoints(c),O=D.shape,G=D.holes;if(!hs.isClockWise(O)){O=O.reverse();for(let H=0,P=G.length;H<P;H++){let k=G[H];hs.isClockWise(k)&&(G[H]=k.reverse())}}let U=hs.triangulateShape(O,G),V=O;for(let H=0,P=G.length;H<P;H++){let k=G[H];O=O.concat(k)}function z(H,P,k){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(P,k)}let K=O.length,Q=U.length;function ee(H,P,k){let S,N,$,le=H.x-P.x,W=H.y-P.y,se=k.x-H.x,re=k.y-H.y,de=le*le+W*W,Se=le*re-W*se;if(Math.abs(Se)>Number.EPSILON){let Me=Math.sqrt(de),ke=Math.sqrt(se*se+re*re),He=P.x-W/Me,ot=P.y+le/Me,Ze=((k.x-re/ke-He)*re-(k.y+se/ke-ot)*se)/(le*re-W*se);S=He+le*Ze-H.x,N=ot+W*Ze-H.y;let De=S*S+N*N;if(De<=2)return new oe(S,N);$=Math.sqrt(De/2)}else{let Me=!1;le>Number.EPSILON?se>Number.EPSILON&&(Me=!0):le<-Number.EPSILON?se<-Number.EPSILON&&(Me=!0):Math.sign(W)===Math.sign(re)&&(Me=!0),Me?(S=-W,N=le,$=Math.sqrt(de)):(S=le,N=W,$=Math.sqrt(de/2))}return new oe(S/$,N/$)}let te=[];for(let H=0,P=V.length,k=P-1,S=H+1;H<P;H++,k++,S++)k===P&&(k=0),S===P&&(S=0),te[H]=ee(V[H],V[k],V[S]);let ge=[],me,ie=te.concat();for(let H=0,P=G.length;H<P;H++){let k=G[H];me=[];for(let S=0,N=k.length,$=N-1,le=S+1;S<N;S++,$++,le++)$===N&&($=0),le===N&&(le=0),me[S]=ee(k[S],k[$],k[le]);ge.push(me),ie=ie.concat(me)}for(let H=0;H<m;H++){let P=H/m,k=p*Math.cos(P*Math.PI/2),S=g*Math.sin(P*Math.PI/2)+f;for(let N=0,$=V.length;N<$;N++){let le=z(V[N],te[N],S);be(le.x,le.y,-k)}for(let N=0,$=G.length;N<$;N++){let le=G[N];me=ge[N];for(let W=0,se=le.length;W<se;W++){let re=z(le[W],me[W],S);be(re.x,re.y,-k)}}}let ue=g+f;for(let H=0;H<K;H++){let P=d?z(O[H],ie[H],ue):O[H];I?(b.copy(w.normals[0]).multiplyScalar(P.x),T.copy(w.binormals[0]).multiplyScalar(P.y),L.copy(x[0]).add(b).add(T),be(L.x,L.y,L.z)):be(P.x,P.y,0)}for(let H=1;H<=h;H++)for(let P=0;P<K;P++){let k=d?z(O[P],ie[P],ue):O[P];I?(b.copy(w.normals[H]).multiplyScalar(k.x),T.copy(w.binormals[H]).multiplyScalar(k.y),L.copy(x[H]).add(b).add(T),be(L.x,L.y,L.z)):be(k.x,k.y,u/h*H)}for(let H=m-1;H>=0;H--){let P=H/m,k=p*Math.cos(P*Math.PI/2),S=g*Math.sin(P*Math.PI/2)+f;for(let N=0,$=V.length;N<$;N++){let le=z(V[N],te[N],S);be(le.x,le.y,u+k)}for(let N=0,$=G.length;N<$;N++){let le=G[N];me=ge[N];for(let W=0,se=le.length;W<se;W++){let re=z(le[W],me[W],S);I?be(re.x,re.y+x[h-1].y,x[h-1].x+k):be(re.x,re.y,u+k)}}}function we(H,P){let k=H.length;for(;--k>=0;){let S=k,N=k-1;N<0&&(N=H.length-1);for(let $=0,le=h+2*m;$<le;$++){let W=K*$,se=K*($+1);C(P+S+W,P+N+W,P+N+se,P+S+se)}}}function be(H,P,k){l.push(H),l.push(P),l.push(k)}function ye(H,P,k){R(H),R(P),R(k);let S=s.length/3,N=y.generateTopUV(n,s,S-3,S-2,S-1);F(N[0]),F(N[1]),F(N[2])}function C(H,P,k,S){R(H),R(P),R(S),R(P),R(k),R(S);let N=s.length/3,$=y.generateSideWallUV(n,s,N-6,N-3,N-2,N-1);F($[0]),F($[1]),F($[3]),F($[1]),F($[2]),F($[3])}function R(H){s.push(l[3*H+0]),s.push(l[3*H+1]),s.push(l[3*H+2])}function F(H){r.push(H.x),r.push(H.y)}(function(){let H=s.length/3;if(d){let P=0,k=K*P;for(let S=0;S<Q;S++){let N=U[S];ye(N[2]+k,N[1]+k,N[0]+k)}P=h+2*m,k=K*P;for(let S=0;S<Q;S++){let N=U[S];ye(N[0]+k,N[1]+k,N[2]+k)}}else{for(let P=0;P<Q;P++){let k=U[P];ye(k[2],k[1],k[0])}for(let P=0;P<Q;P++){let k=U[P];ye(k[0]+K*h,k[1]+K*h,k[2]+K*h)}}n.addGroup(H,s.length/3-H,0)})(),function(){let H=s.length/3,P=0;we(V,P),P+=V.length;for(let k=0,S=G.length;k<S;k++){let N=G[k];we(N,P),P+=N.length}n.addGroup(H,s.length/3-H,1)}()}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,s){if(s.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];s.shapes.push(o.uuid)}else s.shapes.push(t.uuid);return s.options=Object.assign({},n),n.extrudePath!==void 0&&(s.options.extrudePath=n.extrudePath.toJSON()),s}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ql[s.type]().fromJSON(s)),new i(n,e.options)}},My={generateTopUV:function(i,e,t,n,s){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*s],p=e[3*s+1],g=e[3*s+2],f=e[3*r],m=e[3*r+1],_=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-u),new oe(d,1-g),new oe(f,1-_)]:[new oe(o,1-l),new oe(h,1-u),new oe(p,1-g),new oe(m,1-_)]}},po=class i extends tr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ra=class i extends tr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},td=class i extends st{constructor(e=.5,t=1,n=32,s=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(s=Math.max(1,s)),p=new M,g=new oe;for(let f=0;f<=s;f++){for(let m=0;m<=n;m++){let _=r+m/n*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let f=0;f<s;f++){let m=f*(n+1);for(let _=0;_<n;_++){let y=_+m,x=y,w=y+n+1,T=y+n+2,b=y+1;o.push(x,w,b),o.push(w,T,b)}}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},aa=class i extends st{constructor(e=new yi([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;hs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=g.length;m<_;m++){let y=g[m];hs.isClockWise(y)===!0&&(g[m]=y.reverse())}let f=hs.triangulateShape(p,g);for(let m=0,_=g.length;m<_;m++){let y=g[m];p=p.concat(y)}for(let m=0,_=p.length;m<_;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,_=f.length;m<_;m++){let y=f[m],x=y[0]+u,w=y[1]+u,T=y[2]+u;n.push(x,w,T),l+=3}}this.setIndex(n),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(r,3)),this.setAttribute("uv",new Oe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let s=0,r=t.length;s<r;s++){let a=t[s];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}},Dt=class i extends st{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new M,d=new M,p=[],g=[],f=[],m=[];for(let _=0;_<=n;_++){let y=[],x=_/n,w=0;_===0&&a===0?w=.5/t:_===n&&l===Math.PI&&(w=-.5/t);for(let T=0;T<=t;T++){let b=T/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+b*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),f.push(d.x,d.y,d.z),m.push(b+w,1-x),y.push(c++)}h.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let x=h[_][y+1],w=h[_][y],T=h[_+1][y],b=h[_+1][y+1];(_!==0||a>0)&&p.push(x,w,b),(_!==n-1||l<Math.PI)&&p.push(w,T,b)}this.setIndex(p),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},nd=class i extends tr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gn=class i extends st{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new M,u=new M,d=new M;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let f=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(f),u.y=(e+t*Math.cos(m))*Math.sin(f),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(f),h.y=e*Math.sin(f),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let f=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,_=(s+1)*(p-1)+g,y=(s+1)*p+g;a.push(f,m,y),a.push(m,_,y)}this.setIndex(a),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},id=class i extends st{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new M,d=new M,p=new M,g=new M,f=new M,m=new M,_=new M;for(let x=0;x<=n;++x){let w=x/n*r*Math.PI*2;y(w,r,a,e,p),y(w+.01,r,a,e,g),m.subVectors(g,p),_.addVectors(g,p),f.crossVectors(m,_),_.crossVectors(f,m),f.normalize(),_.normalize();for(let T=0;T<=s;++T){let b=T/s*Math.PI*2,L=-t*Math.cos(b),I=t*Math.sin(b);u.x=p.x+(L*_.x+I*f.x),u.y=p.y+(L*_.y+I*f.y),u.z=p.z+(L*_.z+I*f.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(T/s)}}for(let x=1;x<=n;x++)for(let w=1;w<=s;w++){let T=(s+1)*(x-1)+(w-1),b=(s+1)*x+(w-1),L=(s+1)*x+w,I=(s+1)*(x-1)+w;o.push(T,b,I),o.push(b,L,I)}function y(x,w,T,b,L){let I=Math.cos(x),D=Math.sin(x),O=T/w*x,G=Math.cos(O);L.x=b*(2+G)*.5*I,L.y=b*(2+G)*D*.5,L.z=b*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},fo=class i extends st{constructor(e=new Xl(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new M,l=new M,c=new oe,h=new M,u=[],d=[],p=[],g=[];function f(m){h=e.getPointAt(m/t,h);let _=a.normals[m],y=a.binormals[m];for(let x=0;x<=s;x++){let w=x/s*Math.PI*2,T=Math.sin(w),b=-Math.cos(w);l.x=b*_.x+T*y.x,l.y=b*_.y+T*y.y,l.z=b*_.z+T*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)f(m);f(r===!1?t:0),function(){for(let m=0;m<=t;m++)for(let _=0;_<=s;_++)c.x=m/t,c.y=_/s,p.push(c.x,c.y)}(),function(){for(let m=1;m<=t;m++)for(let _=1;_<=s;_++){let y=(s+1)*(m-1)+(_-1),x=(s+1)*m+(_-1),w=(s+1)*m+_,T=(s+1)*(m-1)+_;g.push(y,x,T),g.push(x,w,T)}}()})(),this.setIndex(g),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ql[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sd=class extends st{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new M,r=new M;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,g=d+u.count;p<g;p+=3)for(let f=0;f<3;f++){let m=o.getX(p+f),_=o.getX(p+(f+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),dm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),dm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function dm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var vw=Object.freeze({__proto__:null,BoxGeometry:Ue,CapsuleGeometry:Yu,CircleGeometry:Zu,ConeGeometry:jt,CylinderGeometry:Te,DodecahedronGeometry:Ku,EdgesGeometry:Ju,ExtrudeGeometry:fs,IcosahedronGeometry:po,LatheGeometry:Xi,OctahedronGeometry:ra,PlaneGeometry:mn,PolyhedronGeometry:tr,RingGeometry:td,ShapeGeometry:aa,SphereGeometry:Dt,TetrahedronGeometry:nd,TorusGeometry:gn,TorusKnotGeometry:id,TubeGeometry:fo,WireframeGeometry:sd});var Je=class extends Vi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yl=class extends Je{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function bl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function by(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var oa=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];t:{e:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break n}if(e>=r)break t;{let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rd=class extends oa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case of:r=e,o=2*t-n;break;case lf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case of:a=e,l=2*n-t;break;case lf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),f=g*g,m=f*g,_=-d*m+2*d*f-d*g,y=(1+d)*m+(-1.5-2*d)*f+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*f+.5*g,w=p*m-p*f;for(let T=0;T!==o;++T)r[T]=_*a[h+T]+y*a[c+T]+x*a[l+T]+w*a[u+T];return r}},ad=class extends oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},od=class extends oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bl(t,this.TimeBufferType),this.values=bl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bl(e.times,Array),values:bl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cl:t=this.InterpolantFactoryMethodDiscrete;break;case Mu:t=this.InterpolantFactoryMethodLinear;break;case ch:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cl;case this.InterpolantFactoryMethodLinear:return Mu;case this.InterpolantFactoryMethodSmooth:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&by(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ch,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[u+p]||g!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};oi.prototype.TimeBufferType=Float32Array,oi.prototype.ValueBufferType=Float32Array,oi.prototype.DefaultInterpolation=Mu;var Zs=class extends oi{constructor(e,t,n){super(e,t,n)}};Zs.prototype.ValueTypeName="bool",Zs.prototype.ValueBufferType=Array,Zs.prototype.DefaultInterpolation=Cl,Zs.prototype.InterpolantFactoryMethodLinear=void 0,Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends oi{};ld.prototype.ValueTypeName="color";var cd=class extends oi{};cd.prototype.ValueTypeName="number";var hd=class extends oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zl=class extends oi{InterpolantFactoryMethodLinear(e){return new hd(this.times,this.values,this.getValueSize(),e)}};Zl.prototype.ValueTypeName="quaternion",Zl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends oi{constructor(e,t,n){super(e,t,n)}};Ks.prototype.ValueTypeName="string",Ks.prototype.ValueBufferType=Array,Ks.prototype.DefaultInterpolation=Cl,Ks.prototype.InterpolantFactoryMethodLinear=void 0,Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends oi{};ud.prototype.ValueTypeName="vector";var dd=class{constructor(e,t,n){let s=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Sy=new dd,pd=class{constructor(e){this.manager=e!==void 0?e:Sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pd.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ir=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zh=new ze,pm=new M,fm=new M,Kl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(pm),fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fm),t.updateMatrixWorld(),zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mm=new ze,Xa=new M,Gh=new M,fd=class extends Kl{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xa),Gh.copy(n.position),Gh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Gh),n.updateMatrixWorld(),s.makeTranslation(-Xa.x,-Xa.y,-Xa.z),mm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mm)}},Jl=class extends mo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fd}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},md=class extends Kl{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new md}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _w=new ze,yw=new ze,xw=new ze;var ww=new M,Mw=new Ln,bw=new M,Sw=new M;var Ew=new M,Tw=new Ln,Aw=new M,Rw=new M;var Cd="\\[\\]\\.:\\/",Ey=new RegExp("["+Cd+"]","g"),Vh="[^"+Cd+"]",Ty="[^"+Cd.replace("\\.","")+"]",Ay=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Vh)+/(WCOD+)?/.source.replace("WCOD",Ty)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh)+"$"),Ry=["material","materials","bones","map"],Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ey,"")}static parseTrackName(e){let t=Ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ry.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=class{constructor(i,e,t){let n=t||Lt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray],Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cw=new Float32Array(1);var gm=new ze,gs=class{constructor(e,t,n=0,s=1/0){this.ray=new Qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new no,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gm),this}intersectObject(e,t=!0,n=[]){return gd(e,this,n,t),n.sort(vm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gd(e[s],this,n,t);return n.sort(vm),n}};function vm(i,e){return i.distance-e.distance}function gd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gd(r[a],e,t,!0)}}var Pw=new oe;var Lw=new M,Iw=new M;var kw=new M;var Dw=new M,Nw=new ze,Uw=new ze;var Bw=new M,Ow=new xe,Hw=new xe;var Fw=new M,zw=new M,Gw=new M;var Vw=new M,Ww=new io;var $w=new on;var Xw=new M;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wh}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wh);var Ie=(i,e,t)=>i<e?e:i>t?t:i,Cy=(i,e,t)=>i+(e-i)*t,ae=(i,e)=>i+Math.random()*(e-i);var Nt=(i,e,t,n)=>Cy(i,e,1-Math.exp(-t*n)),sc=i=>1-Math.pow(1-i,3);var Pd=(i,e=1.70158)=>1+(e+1)*Math.pow(i-1,3)+e*Math.pow(i-1,2);var Fm=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc"];function Ae(i){if(!isFinite(i))return"\u221E";if(i<1e3)return String(Math.floor(i));let e=0;for(;i>=1e3&&e<Fm.length-1;)i/=1e3,e++;let t=i>=100?0:i>=10?1:2;return i.toFixed(t).replace(/\.0+$/,"").replace(/(\.\d*?)0+$/,"$1")+Fm[e]}function Ld(i){i=Math.max(0,Math.ceil(i));let e=Math.floor(i/60),t=i%60;return`${e}:${String(t).padStart(2,"0")}`}function zm(i){let e=i.slice().sort((o,l)=>o[0]-l[0]),t=e.length,n=e.map(o=>o[0]),s=e.map(o=>o[1]),r=new Array(t-1),a=new Array(t);for(let o=0;o<t-1;o++)r[o]=(s[o+1]-s[o])/Math.max(1e-6,n[o+1]-n[o]);a[0]=r[0],a[t-1]=r[t-2];for(let o=1;o<t-1;o++)a[o]=r[o-1]*r[o]<=0?0:(r[o-1]+r[o])/2;for(let o=0;o<t-1;o++){if(r[o]===0){a[o]=0,a[o+1]=0;continue}let l=a[o]/r[o],c=a[o+1]/r[o],h=l*l+c*c;if(h>9){let u=3/Math.sqrt(h);a[o]=u*l*r[o],a[o+1]=u*c*r[o]}}return o=>{if(o<=n[0])return s[0];if(o>=n[t-1])return s[t-1];let l=0,c=t-1;for(;c-l>1;){let g=l+c>>1;n[g]>o?c=g:l=g}let h=n[c]-n[l],u=(o-n[l])/h,d=u*u,p=d*u;return(2*p-3*d+1)*s[l]+(p-2*d+u)*h*a[l]+(-2*p+3*d)*s[c]+(p-d)*h*a[c]}}var $m=56,Xm=72,vs=1,Py=Math.SQRT2*vs,Mn=9,ln=Py,_o=.09,jm=.98,lt=[{id:"pine",name:{de:"Kiefer",en:"Pine"},value:1,hard:1,cost:0,colA:"#e8a945",colB:"#8c3a10",freq:2,lateW:.4,sharp:.1,warp:.3,grain:.3,pores:0,rough:.62,bark:["#8a5232","#3a2014"],barkRelief:1.1},{id:"birch",name:{de:"Birke",en:"Birch"},value:2.5,hard:2,cost:80,colA:"#fdf8ee",colB:"#ece0c6",freq:4.5,lateW:.14,sharp:.3,warp:.15,grain:.12,pores:.05,rough:.55,bark:["#efebe2","#2a2622"],barkDash:1,barkRelief:.3},{id:"maple",name:{de:"Ahorn",en:"Maple"},value:17.5,hard:4,cost:300,colA:"#e0ab85",colB:"#ad6e4f",freq:3.6,lateW:.14,sharp:.3,warp:.4,grain:.12,pores:.03,rough:.5,bark:["#857a6e","#3c352e"],flame:1.6},{id:"cherry",name:{de:"Kirsche",en:"Cherry"},value:123,hard:8,cost:2800,colA:"#b86e56",colB:"#6e3226",freq:3.2,lateW:.3,sharp:.2,warp:.32,grain:.25,pores:.1,rough:.48,bark:["#6a4038","#2a1814"],barkDash:.6,barkRelief:.5},{id:"oak",name:{de:"Eiche",en:"Oak"},value:858,hard:16,cost:34e3,colA:"#a8854f",colB:"#4e3519",freq:2.4,lateW:.42,sharp:.14,warp:.3,grain:.7,pores:1,rough:.6,bark:["#77706a","#2c2824"],barkRelief:1.4},{id:"walnut",name:{de:"Nussbaum",en:"Walnut"},value:6e3,hard:32,cost:11e5,colA:"#7e5640",colB:"#38231a",freq:2.8,lateW:.45,sharp:.24,warp:.5,grain:.4,pores:.35,rough:.48,bark:["#5a4e44","#1e1914"],barkRelief:1.3},{id:"mahogany",name:{de:"Mahagoni",en:"Mahogany"},value:42e3,hard:64,cost:39e6,colA:"#7a2016",colB:"#3c0c06",freq:2.4,lateW:.36,sharp:.26,warp:.3,grain:.55,pores:.3,rough:.42,bark:["#735a48","#2e2219"]},{id:"amaranth",name:{de:"Amarant",en:"Purpleheart"},value:111e3,hard:90,cost:31e7,colA:"#9a4a8c",colB:"#4a1a44",freq:3,lateW:.32,sharp:.2,warp:.3,grain:.45,pores:.15,rough:.44,bark:["#7e7670","#34302c"]},{id:"zebrano",name:{de:"Zebrano",en:"Zebrawood"},value:294e3,hard:128,cost:25e8,colA:"#e8c880",colB:"#24160a",freq:4.4,lateW:.5,sharp:.05,warp:.22,grain:.3,pores:.2,rough:.48,bark:["#76664f","#2c251c"]},{id:"wenge",name:{de:"Wenge",en:"Wenge"},value:778e3,hard:181,cost:14e9,colA:"#7a5a3e",colB:"#0e0805",freq:7,lateW:.5,sharp:.06,warp:.12,grain:.6,pores:.5,rough:.5,bark:["#4a3e34","#15100c"]},{id:"padauk",name:{de:"Padouk",en:"Padauk"},value:206e4,hard:256,cost:6e10,colA:"#e5501a",colB:"#a82810",freq:3,lateW:.3,sharp:.22,warp:.36,grain:.35,pores:.25,rough:.44,bark:["#6a5040","#2a1c14"]},{id:"lignum",name:{de:"Pockholz",en:"Lignum Vitae"},value:545e4,hard:362,cost:2e11,colA:"#7f8c3e",colB:"#2a361a",freq:2.2,lateW:.36,sharp:.16,warp:.6,grain:.3,pores:.08,rough:.34,bark:["#8e8a78","#3c3a32"],barkDash:.3,barkRelief:.8},{id:"olive",name:{de:"Olivenholz",en:"Olive Wood"},value:144e5,hard:512,cost:75e10,colA:"#dcc58a",colB:"#3e2414",freq:1.9,lateW:.3,sharp:.08,warp:1,grain:.25,pores:.1,rough:.42,bark:["#8e897c","#434036"],barkRelief:1.2},{id:"rosewood",name:{de:"Palisander",en:"Rosewood"},value:381e5,hard:724,cost:31e11,colA:"#6e3a44",colB:"#120608",freq:3.8,lateW:.4,sharp:.08,warp:.9,grain:.5,pores:.3,rough:.4,bark:["#62503f","#231a14"]},{id:"ebony",name:{de:"Ebenholz",en:"Ebony"},value:101e6,hard:1024,cost:15e12,colA:"#2c2420",colB:"#070505",freq:5,lateW:.32,sharp:.3,warp:.4,grain:.55,pores:.05,rough:.32,bark:["#34302c","#0c0a08"],barkRelief:.6},{id:"bocote",name:{de:"Bocote",en:"Bocote"},value:268e6,hard:1448,cost:73e12,colA:"#cf8a22",colB:"#24140a",freq:3.6,lateW:.4,sharp:.08,warp:1.2,grain:.3,pores:.12,rough:.38,bark:["#72604a","#2c2418"]},{id:"snakewood",name:{de:"Schlangenholz",en:"Snakewood"},value:71e7,hard:2048,cost:36e13,colA:"#9c3f1e",colB:"#1c0804",freq:3.5,lateW:.35,sharp:.06,warp:1.2,grain:.25,pores:2,rough:.3,bark:["#76503a","#2a1a0e"]}],sr={gold:{id:"gold",name:{de:"Goldstamm",en:"Golden Log"},mult:3,hardMul:.6,colA:"#ffe27e",colB:"#c98a1f",freq:2.6,lateW:.35,sharp:.3,warp:.4,grain:.15,pores:0,rough:.22,metal:1,emMode:3,em:"#ffd27a",glint:"#fff4c2",chip:["#ffe58a","#ffb92e"]},crystal:{id:"crystal",name:{de:"Kristallstamm",en:"Crystal Log"},mult:5,hardMul:.8,colA:"#bff3ff",colB:"#2f8fff",freq:3.2,lateW:.38,sharp:.1,warp:.7,grain:.05,pores:0,rough:.06,metal:.35,emMode:2,em:"#3cc8ff",glint:"#effcff",chip:["#d6fbff","#7fd4ff"]},magma:{id:"magma",name:{de:"Magmastamm",en:"Magma Log"},mult:8,hardMul:1,colA:"#3a2219",colB:"#120907",freq:2.8,lateW:.3,sharp:.12,warp:.7,grain:.3,pores:0,rough:.75,metal:0,emMode:1,em:"#ff5a10",glint:"#ffd08a",chip:["#ff7a2a","#3a2219"]}};function Ly(i,e,t,n=0){let s=[];for(let r=0;r<=10;r++){let a=Math.PI*r/10;s.push([i-Math.cos(a)*e/t,Math.max(n,Math.sin(a)*e)])}return s}var Iy=[{id:"handle",name:{de:"Werkzeuggriff",en:"Tool Handle"},len:5,level:1,mult:1,pts:[[0,.4],[.05,.42],[.08,.56],[.13,.62],[.17,.52],[.22,.55],[.5,.72],[.75,.8],[.88,.76],[.95,.62],[.985,.45],[1,.38]]},{id:"leg",name:{de:"Tischbein",en:"Table Leg"},len:6.6,level:2,mult:1.25,pts:[[0,Mn],[.26,Mn],[.272,.9],[.3,.92],[.32,.74],[.34,.82],[.36,.7],[.45,.66],[.7,.52],[.88,.42],[.91,.52],[.94,.42],[.97,.36],[1,.34]]},{id:"pin",name:{de:"Bowling-Kegel",en:"Bowling Pin"},len:5.4,level:3,mult:1.5,pts:[[0,.55],[.04,.66],[.15,.86],[.3,.95],[.42,.9],[.55,.62],[.64,.42],[.7,.38],[.76,.44],[.84,.55],[.9,.56],[.96,.44],[.99,.25],[1,.18]]},{id:"candle",name:{de:"Kerzenst\xE4nder",en:"Candlestick"},len:5,level:5,mult:1.8,pts:[[0,.95],[.08,.95],[.1,.85],[.12,.62],[.15,.5],[.19,.6],[.23,.48],[.45,.32],[.62,.4],[.66,.52],[.7,.4],[.74,.42],[.78,.72],[.9,.75],[.94,.65],[.97,.6],[1,.6]]},{id:"bat",name:{de:"Baseballschl\xE4ger",en:"Baseball Bat"},len:7,level:7,mult:2.1,pts:[[0,.42],[.025,.52],[.05,.44],[.08,.3],[.12,.26],[.4,.3],[.62,.5],[.8,.7],[.93,.74],[.98,.66],[1,.5]]},{id:"pawn",name:{de:"Schach-Bauer",en:"Chess Pawn"},len:4.2,level:9,mult:2.5,pts:[[0,.92],[.07,.94],[.1,.8],[.13,.84],[.17,.66],[.25,.55],[.42,.42],[.5,.36],[.53,.6],[.56,.62],[.59,.38],[.64,.32],...Ly(.845,.6,4.2,.32).slice(1,10),[1,.16]]},{id:"vase",name:{de:"Vase",en:"Vase"},len:5.2,level:12,mult:3,pts:[[0,.6],[.03,.64],[.06,.6],[.12,.7],[.3,.92],[.42,.95],[.55,.82],[.7,.48],[.8,.34],[.88,.36],[.93,.48],[.97,.6],[1,.62]]},{id:"rollpin",name:{de:"Nudelholz",en:"Rolling Pin"},len:7,level:15,mult:3.4,pts:[[0,.3],[.04,.36],[.1,.36],[.14,.3],[.165,.22],[.19,.32],[.205,.84],[.22,.88],[.78,.88],[.795,.84],[.81,.32],[.835,.22],[.86,.3],[.9,.36],[.96,.36],[1,.3]]},{id:"cup",name:{de:"Pokal",en:"Trophy"},len:5.4,level:18,mult:4,pts:[[0,.92],[.06,.92],[.08,.78],[.12,.62],[.18,.34],[.3,.24],[.36,.26],[.39,.44],[.42,.26],[.5,.28],[.58,.42],[.7,.7],[.86,.9],[.96,.96],[1,.96]]},{id:"top",name:{de:"Kreisel",en:"Spinning Top"},len:4.6,level:22,mult:4.8,pts:[[0,.18],[.2,.2],[.26,.26],[.3,.42],[.33,.95],[.4,.96],[.46,.9],[.62,.62],[.82,.3],[.95,.1],[1,.06]]},{id:"baluster",name:{de:"Treppens\xE4ule",en:"Baluster"},len:7.2,level:26,mult:5.5,pts:[[0,Mn],[.16,Mn],[.172,.88],[.2,.9],[.23,.62],[.27,.74],[.3,.5],[.36,.62],[.48,.88],[.56,.8],[.64,.5],[.7,.34],[.73,.56],[.76,.4],[.8,.46],[.826,.9],[.838,Mn],[1,Mn]]},{id:"king",name:{de:"Schach-K\xF6nig",en:"Chess King"},len:5.8,level:30,mult:6.5,pts:[[0,.95],[.05,.96],[.08,.8],[.1,.84],[.13,.66],[.2,.58],[.4,.42],[.55,.36],[.6,.6],[.63,.62],[.66,.4],[.72,.5],[.82,.66],[.85,.7],[.87,.44],[.9,.3],[.93,.36],[.96,.3],[.98,.2],[1,.16]]},{id:"mill",name:{de:"Pfefferm\xFChle",en:"Pepper Mill"},len:6.2,level:35,mult:7.5,pts:[[0,.86],[.05,.88],[.09,.78],[.2,.74],[.5,.56],[.62,.6],[.66,.62],[.68,.46],[.71,.68],[.8,.74],[.9,.66],[.95,.48],[.98,.36],[1,.3]]},{id:"rocket",name:{de:"Rakete",en:"Rocket"},len:6.8,level:40,mult:9,pts:[[0,.5],[.03,.62],[.06,.56],[.1,.94],[.18,.94],[.22,.6],[.25,.68],[.27,.6],[.6,.62],[.63,.7],[.66,.62],[.8,.5],[.92,.28],[1,.05]]}],Mt=Iy.map(i=>{let e=zm(i.pts);return{...i,profile:t=>e(t)>=1.3?Mn:Math.min(.97,Math.max(.08,e(t)))}}),Dd=.6,ky=!1,rr=i=>ky?i:1,yo=10,qm={width:19/9,power:3.5},Ym=(i,e)=>1+qm[i]*(e-1),Zm=(i,e)=>Math.max(1,Math.min(yo,1+Math.floor((e-1)/qm[i]+1e-9))),Gm=1.4,Dy=2.3*Math.pow(1.1,Ym("power",yo)-1),li=5,Ny=[5,60,400,5e3],Km=i=>Math.min(li,Math.max(1,i)),Nd=i=>.5+.065*(Ym("width",Km(i))-1),Jm=i=>Gm*Math.pow(Dy/Gm,(Km(i)-1)/(yo-1)),_s=20,Ud=.2,Uy=.7,By=1.15,Bd=.39,Qm=i=>i<=0?0:Uy*Math.pow(By,Math.min(_s,i)-1),e0=i=>Ud*Qm(i),Id=i=>{let e=Math.pow(10,Math.max(0,Math.floor(Math.log10(i))-1));return Math.round(i/e)*e},ua=[.5,.625,.875,1.125,1.625,2.125,2.75],xo=i=>{if(i<=0)return kd;if(i<=ua.length)return Id(kd*ua[i-1]);let e=kd*ua[ua.length-1];return i<10?Id(e*Math.pow(1.3,i-ua.length)):Id(e*Math.pow(1.3,9-ua.length)*Math.pow(10,i-9))},kd=35,wi=[{id:"tool",icon:"chisel",start:1,max:li,shop:!0,cost:i=>Ny[i-1],eff:Nd},{id:"helper",icon:"robot",start:0,max:_s,shop:!0,cost:i=>xo(i),eff:i=>Qm(i)}],da={lvl:5,wood:"birch",ids:["tool"]},rc=wi.filter(i=>!i.shop),t0=5,Mi={c:{w:46,col:"#9aa3ad",coins:1,name:{de:"Gew\xF6hnlich",en:"Common"}},u:{w:30,col:"#4fc06a",coins:2,name:{de:"Ungew\xF6hnlich",en:"Uncommon"}},r:{w:16,col:"#3f8cff",coins:3,name:{de:"Selten",en:"Rare"}},e:{w:7,col:"#b45cff",coins:5,name:{de:"Episch",en:"Epic"}},l:{w:1,col:"#ffb11f",coins:10,name:{de:"Legend\xE4r",en:"Legendary"}}},ar=[{id:"shop",name:{de:"Alte Werkstatt",en:"Old Workshop"},items:[{id:"nail",rar:"c",name:{de:"Rostiger Nagel",en:"Rusty Nail"}},{id:"screw",rar:"c",name:{de:"Alte Schraube",en:"Old Screw"}},{id:"thimble",rar:"u",name:{de:"Fingerhut",en:"Thimble"}},{id:"watch",rar:"r",name:{de:"Taschenuhr",en:"Pocket Watch"}}]},{id:"forest",name:{de:"Waldboden",en:"Forest Floor"},items:[{id:"acorn",rar:"c",name:{de:"Eichel",en:"Acorn"}},{id:"feather",rar:"c",name:{de:"Vogelfeder",en:"Feather"}},{id:"snail",rar:"u",name:{de:"Schneckenhaus",en:"Snail Shell"}},{id:"beetle",rar:"r",name:{de:"Hirschk\xE4fer",en:"Stag Beetle"}}]},{id:"pirate",name:{de:"Piratenschatz",en:"Pirate Treasure"},items:[{id:"coin",rar:"u",name:{de:"Goldm\xFCnze",en:"Gold Coin"}},{id:"pearl",rar:"u",name:{de:"Perle",en:"Pearl"}},{id:"ring",rar:"r",name:{de:"Goldring",en:"Gold Ring"}},{id:"key",rar:"e",name:{de:"Schatzschl\xFCssel",en:"Treasure Key"}}]},{id:"ancient",name:{de:"Urzeit",en:"Prehistory"},items:[{id:"arrow",rar:"u",name:{de:"Pfeilspitze",en:"Arrowhead"}},{id:"ammonite",rar:"r",name:{de:"Ammonit",en:"Ammonite"}},{id:"amber",rar:"e",name:{de:"Bernstein",en:"Amber"}},{id:"tooth",rar:"e",name:{de:"Dino-Zahn",en:"Dino Tooth"}}]},{id:"gems",name:{de:"Edelsteine",en:"Gemstones"},items:[{id:"ruby",rar:"r",name:{de:"Rubin",en:"Ruby"}},{id:"emerald",rar:"r",name:{de:"Smaragd",en:"Emerald"}},{id:"sapphire",rar:"e",name:{de:"Saphir",en:"Sapphire"}},{id:"diamond",rar:"l",name:{de:"Diamant",en:"Diamond"}}]}],bi=ar.flatMap(i=>i.items.map(e=>({...e,set:i.id}))),or=.1,n0=6,i0=.1,s0=4,r0=18,Od=6,a0=i=>Math.round(5+3*(i-1)+.6*Math.pow(i-1,1.7)),Hd=8,Oy=[1,2,3,4,5,5],o0=i=>Oy.filter(e=>i>=e).length-1,Hy=[1,2,3,4,5,5],wo=i=>Hy.filter(e=>i>=e).length-1,pa=["#7dff9a","#d8ff4a","#ffd23f","#ff9a2e","#ff4a5a","#c06bff"],ys=8,xs=[{st:4,auto:4,sd:3,grit:3,vn:0,fin:0,pr:0},{st:4,auto:4,sd:3,grit:4,vn:3,fin:3,pr:0},{st:4,auto:4,sd:4,grit:4,vn:4,fin:4,pr:1}],Fd=10,l0=Math.pow(1.12,24/9),c0=Math.pow(2.2,24/9),h0=i=>Math.max(1,Math.min(Fd,1+Math.round(((i||1)-1)*9/24))),ci=20,ac=.2,Si=i=>i===0?250:60*Math.pow(10,i),fa=i=>i<=1?20:20*Math.pow(c0,i-1)*ac,lr=i=>1500*Math.pow(5,i),ji=8,Fy=2.5,Wt=i=>Math.round(10*Math.pow(Fy,i-1)),Mo=i=>500*Math.pow(20,i-1),u0=i=>{let e=Math.round(10*Math.pow(1.5,Math.max(1,i)-1)),t=1;for(;t<ji&&Wt(t+1)<=e;)t++;return t},d0=3*3600,p0=(i,e)=>Math.max(1.5,19*Math.pow(rr(e),.45)/Math.pow(l0,i-1)),cr=4,qi=2,ws=i=>i===0?1e3:1500*Math.pow(12,i),f0=25,Vm=[1,5,9,13,17],oc=i=>Vm[Math.max(0,Math.min(Vm.length-1,i||0))],zy=12,Gy=Math.pow(1.5,1/16),lc=(i,e=1)=>Math.max(1,zy*Math.pow(rr(e),.5)/Math.pow(Gy,i-1)),bn=[{id:"p80",mult:1.2,name:{de:"K\xF6rnung 80",en:"Grit 80"},col:"#b9773c"},{id:"p120",mult:1.4,name:{de:"K\xF6rnung 120",en:"Grit 120"},col:"#cf9354"},{id:"p180",mult:1.6,name:{de:"K\xF6rnung 180",en:"Grit 180"},col:"#e0ad72"},{id:"p240",mult:1.8,name:{de:"K\xF6rnung 240",en:"Grit 240"},col:"#ecc896"},{id:"p400",mult:2,name:{de:"K\xF6rnung 400",en:"Grit 400"},col:"#f7e3c2"}],cc=i=>8e3*Math.pow(25,i),Ms=4,Yi=1,Zi=40,Ei=i=>1500*Math.pow(12,i),m0=Fd,Wm=[1,5,9,13,17],hc=i=>Wm[Math.max(0,Math.min(Wm.length-1,i||0))],uc=(i,e=1)=>Math.max(.6,8*Math.pow(rr(e),.5)/Math.pow(1.12,i-1)),qt=[{id:"oil",mult:1.2,name:{de:"\xD6l",en:"Oil"},col:"#d9963f",gloss:.3,tint:.4},{id:"wax",mult:1.4,name:{de:"Wachs",en:"Wax"},col:"#f0cf78",gloss:.45,tint:.3},{id:"clear",mult:1.6,name:{de:"Klarlack",en:"Clear coat"},col:"#9fe3ff",gloss:.65,tint:.14},{id:"gloss",mult:1.8,name:{de:"Hochglanz",en:"High gloss"},col:"#e8f7ff",gloss:.85,tint:.08},{id:"gold",mult:2,name:{de:"Gold-Lack",en:"Gold lacquer"},col:"#ffd23f",gloss:1,tint:.5}],bo=i=>8e3*Math.pow(25,i),Ki=3,hi=5e4,zd=.12,ma=3,In=40,hr=Fd,So=i=>800*Math.pow(c0,i-1),dc=(i,e=1)=>Math.max(1,15*Math.pow(rr(e),.4)/Math.pow(l0,i-1)),$t=[{id:"briquette",mult:1,name:{de:"Briketts",en:"Briquettes"},col:"#8a5a32",col2:"#5a3a1e"},{id:"pellet",mult:1.6,name:{de:"Pellets",en:"Pellets"},col:"#d9a45a",col2:"#a8763a"},{id:"board",mult:2.5,name:{de:"Spanplatte",en:"Chipboard"},col:"#e8c48a",col2:"#b88c52"},{id:"insul",mult:4,name:{de:"D\xE4mmplatte",en:"Insulation board"},col:"#9fd36a",col2:"#5f9a3a"}],Eo=i=>1e5*Math.pow(40,i),Tn=i=>Math.min(158e3,1e5+15e3*(i-1)),g0=(i,e)=>4+e+2*(i-1),pc=2,To=[{id:"tools",icon:"chisel",max:10,cost:i=>2*(i+1),eff:i=>1+.15*i},{id:"worth",icon:"coins",max:20,cost:i=>i+1,eff:i=>1+.3*i},{id:"trader",icon:"log",max:5,cost:i=>3*(i+1),eff:i=>i},{id:"capital",icon:"bag",max:5,cost:i=>2*(i+1),eff:i=>i?5*Math.pow(10,i+1):0},{id:"night",icon:"moon",max:3,cost:i=>3*(i+1),eff:i=>i*3600}];var ur=class extends $i{constructor(){super();let e=new Ue;e.deleteAttribute("uv");let t=new Je({side:vd}),n=new Je,s=new Jl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new X(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new X(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new X(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new X(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new X(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new X(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new X(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new X(e,ga(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new X(e,ga(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new X(e,ga(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let f=new X(e,ga(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let m=new X(e,ga(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let _=new X(e,ga(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ga(i){let e=new Gt;return e.color.setScalar(i),e}function Wn(i,e=[]){let t=new Set(e),n=new Map;for(let s of i.children){if(!s.isMesh||t.has(s)||s.children.length||Array.isArray(s.material))continue;let r=s.material.uuid+(s.castShadow?"c":"")+(s.receiveShadow?"r":"")+s.renderOrder;n.has(r)||n.set(r,[]),n.get(r).push(s)}for(let s of n.values()){if(s.length<2)continue;let r=Vy(s.map(o=>(o.updateMatrix(),o.geometry.clone().applyMatrix4(o.matrix))));if(!r)continue;let a=new X(r,s[0].material);a.castShadow=s[0].castShadow,a.receiveShadow=s[0].receiveShadow,a.renderOrder=s[0].renderOrder,a.matrixAutoUpdate=!1;for(let o of s)i.remove(o);i.add(a)}return i}function Vy(i){let e=["position","normal","uv"].filter(l=>i.every(c=>c.attributes[l]));if(!e.includes("position"))return null;let t=0,n=0;for(let l of i)t+=l.attributes.position.count,n+=l.index?l.index.count:l.attributes.position.count;let s=new st;for(let l of e){let c=i[0].attributes[l].itemSize,h=new Float32Array(t*c),u=0;for(let d of i){let p=d.attributes[l].array;h.set(p,u),u+=p.length}s.setAttribute(l,new Tt(h,c))}let r=t>65535?new Uint32Array(n):new Uint16Array(n),a=0,o=0;for(let l of i){let c=l.attributes.position.count;if(l.index)for(let h=0;h<l.index.count;h++)r[a++]=l.index.getX(h)+o;else for(let h=0;h<c;h++)r[a++]=h+o;o+=c}return s.setIndex(new Tt(r,1)),s.computeBoundingSphere(),s.computeBoundingBox(),s}var v0=new Map;function mt(i,e,t,n=.05,s=2){let r=[i,e,t,n,s].join("|"),a=v0.get(r);if(a)return a;let o=s*2+1;n=Math.min(n,i/2,e/2,t/2);let l=new Ue(1,1,1,o,o,o).toNonIndexed(),c=l.attributes.position.array,h=l.attributes.normal.array,u=.5/o,d=i/2-n,p=e/2-n,g=t/2-n,f=new M;for(let m=0;m<c.length;m+=3){let _=c[m],y=c[m+1],x=c[m+2];f.set(_-Math.sign(_)*u,y-Math.sign(y)*u,x-Math.sign(x)*u).normalize(),c[m]=d*Math.sign(_)+f.x*n,c[m+1]=p*Math.sign(y)+f.y*n,c[m+2]=g*Math.sign(x)+f.z*n,h[m]=f.x,h[m+1]=f.y,h[m+2]=f.z}return l.computeBoundingSphere(),v0.set(r,l),l}var bs=null;function Wy(){if(bs)return bs;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d");t.fillStyle="#f2f2f2",t.fillRect(0,0,i,i);for(let n=0;n<70;n++){let s=Math.random()*i,r=Math.random()*i,a=8+Math.random()*34,o=t.createRadialGradient(s,r,0,s,r,a),l=Math.random()<.6;o.addColorStop(0,l?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.06)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.fillRect(s-a,r-a,a*2,a*2)}for(let n=0;n<60;n++){let s=Math.random()*i,r=Math.random()*i,a=Math.random()*Math.PI,o=4+Math.random()*18;t.strokeStyle=Math.random()<.5?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.12)",t.lineWidth=.8,t.beginPath(),t.moveTo(s,r),t.lineTo(s+Math.cos(a)*o,r+Math.sin(a)*o),t.stroke()}return bs=new Vt(e),bs.colorSpace=ht,bs.wrapS=bs.wrapT=Pn,bs.anisotropy=2,bs}function Ji(i){return i.map||(i.map=Wy(),i.needsUpdate=!0),i}var fc=null;function mc(){if(fc)return fc;let i=document.createElement("canvas");i.width=128,i.height=32;let e=i.getContext("2d");e.fillStyle="#f2c230",e.fillRect(0,0,128,32),e.fillStyle="#26221c";for(let n=-32;n<160;n+=24)e.beginPath(),e.moveTo(n,32),e.lineTo(n+12,32),e.lineTo(n+44,0),e.lineTo(n+32,0),e.closePath(),e.fill();let t=new Vt(i);return t.colorSpace=ht,t.wrapS=Pn,fc=new Je({map:t,roughness:.6,metalness:.1}),fc}function _0(i,e=512,t=128){let n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,t);r.addColorStop(0,"#f0cf7a"),r.addColorStop(.5,"#d6a64a"),r.addColorStop(1,"#b8862e"),s.fillStyle=r,s.fillRect(0,0,e,t),s.strokeStyle="#7a5418",s.lineWidth=6,s.strokeRect(10,10,e-20,t-20),s.fillStyle="#8a6420";for(let[o,l]of[[28,28],[e-28,28],[28,t-28],[e-28,t-28]])s.beginPath(),s.arc(o,l,7,0,Math.PI*2),s.fill();s.font=`900 ${Math.round(t*.42)}px "Baloo 2", "Arial Black", sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(255,240,200,0.55)",s.fillText(i,e/2+2,t/2+4),s.fillStyle="#4a3110",s.fillText(i,e/2,t/2+2);let a=new Vt(n);return a.colorSpace=ht,a.anisotropy=4,new Je({map:a,roughness:.35,metalness:.55})}var Gd=new Map;function Vd(i=.06){return Gd.has(i)||Gd.set(i,new Te(i,i,i*.7,6).rotateX(Math.PI/2)),Gd.get(i)}function Ss(i,e,t,n,s=.06){let r=Vd(s);for(let[a,o]of t){let l=new X(r,e);l.position.set(a,o,n+s*.3),l.rotation.z=Math.random(),i.add(l)}}var nt=-4.4,Wd=Ed.degToRad(48),$y=Math.max(...Mt.map(i=>i.len)),$d={portrait:.5,landscape:.6,short:.4};function Xy(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d"),n=4,s=512/n;for(let a=0;a<n;a++)for(let o=0;o<n;o++){t.fillStyle=`hsl(${205+ae(-4,4)}, ${12+ae(-3,3)}%, ${73+ae(-2.5,2.5)}%)`,t.fillRect(o*s,a*s,s,s);for(let l=0;l<40;l++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"60,70,80"}, ${ae(.03,.08)})`,t.beginPath(),t.arc(o*s+ae(0,s),a*s+ae(0,s),ae(2,9),0,Math.PI*2),t.fill()}t.fillStyle="rgba(70, 85, 95, 0.35)";for(let a=0;a<=n;a++)t.fillRect(a*s-1.5,0,3,512),t.fillRect(0,a*s-1.5,512,3);let r=new Vt(e);return r.colorSpace=ht,r.wrapS=r.wrapT=Pn,r.anisotropy=4,r}function jy(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d");n.fillStyle="#f3e6cf",n.fillRect(0,0,1024,512);for(let r=0;r<4;r++){let a=60+r*250,o=70,l=150,c=210;n.fillStyle="#d9c2a0",n.fillRect(a-10,o-10,l+20,c+20);let h=n.createLinearGradient(0,o,0,o+c);h.addColorStop(0,"#bfe6ff"),h.addColorStop(1,"#eaf7ff"),n.fillStyle=h,n.fillRect(a,o,l,c),n.fillStyle="#d9c2a0",n.fillRect(a+l/2-4,o,8,c),n.fillRect(a,o+c/2-4,l,8),n.fillStyle="rgba(255,255,255,0.35)",n.beginPath(),n.moveTo(a+14,o+c-10),n.lineTo(a+50,o+10),n.lineTo(a+70,o+10),n.lineTo(a+34,o+c-10),n.fill()}n.fillStyle="#c9925a",n.fillRect(0,330,1024,182);for(let r=0;r<1024;r+=64)n.fillStyle="rgba(110, 60, 25, 0.35)",n.fillRect(r,330,3,182);n.fillStyle="#a8703e",n.fillRect(0,322,1024,12);let s=new Vt(t);return s.colorSpace=ht,s.wrapS=Pn,s.anisotropy=4,s}var qy=new xe("#ff8a2a"),y0=[{blade:"#c9ccd0",rough:.3,edge:"#ffffff",glow:.15,handle:"#c58b52",ferrule:"#d6a64a",ring:"#d4572a",ringMetal:.2,rings:1,heat:"#ff9a3a"},{blade:"#c9ccd0",rough:.3,edge:"#ffffff",glow:.15,handle:"#c58b52",ferrule:"#d6a64a",ring:"#d4572a",ringMetal:.2,rings:1,heat:"#ff9a3a"},{blade:"#e4e8ec",rough:.2,edge:"#ffffff",glow:.35,handle:"#7a4524",ferrule:"#d6a64a",ring:"#d6a64a",ringMetal:1,rings:2,heat:"#ffa64a"},{blade:"#4f7fd0",rough:.22,edge:"#cfe8ff",glow:.6,handle:"#b3332a",ferrule:"#d8dde3",ring:"#e8ecef",ringMetal:1,rings:2,heat:"#ff8f5a"},{blade:"#3b3d44",rough:.35,edge:"#ffd36a",glow:.9,handle:"#1d1d22",ferrule:"#e3b53f",ring:"#e3b53f",ringMetal:1,rings:3,heat:"#ffc04a"},{blade:"#a9ecff",rough:.08,edge:"#6ff6ff",glow:2.4,handle:"#4b237a",ferrule:"#e3b53f",ring:"#6ff6ff",ringMetal:.6,rings:3,heat:"#ffd27a"},{blade:"#17181c",rough:.18,edge:"#d9ccff",glow:1.9,handle:"#121215",ferrule:"#e3b53f",ring:"#e3b53f",ringMetal:1,rings:3,heat:"#c9a2ff"}];function dr(i,e=.4,t=.7){return new Je({color:i,roughness:e,metalness:t})}var Es=.8,pr=-1.7,gc=class{constructor(e){this.canvas=e,this.renderer=new er({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=ht,this.renderer.toneMapping=go,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this._shadowFrame=0,this.renderer.shadowMap.type=_m,this.pixelRatio=Math.min(window.devicePixelRatio||1,1.5),this.renderer.setPixelRatio(this.pixelRatio),this.scene=new $i,this.scene.background=new xe("#f4e7d0"),this.scene.fog=new Ol("#f4e7d0",30,90);let t=new Wi(this.renderer);this.scene.environment=t.fromScene(new ur,.04).texture,this.scene.environmentIntensity=.55,this.camera=new fn(32,1,.1,100),this.camDist=14,this.camDistTarget=14,this.shake=0,this.insets={top:0,bottom:0,left:0,right:0},this.contentLen=6,this.portrait=!1,this.upright=!1,this._lights(),this._backdrop(),this._rig(),this._tool(),this._helper()}_lights(){let e=this.scene;this.hemi=new ir("#fff3df","#b08a62",1.25),this._hemiSky=new xe("#fff3df"),this._hemiFever=new xe("#ffb070"),e.add(this.hemi);let t=new ms("#fff1d8",2.1);t.position.set(-5,12,9),t.target.position.set(0,-1.5,-1),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-4e-4,t.shadow.normalBias=.03;let n=t.shadow.camera;n.left=-10,n.right=10,n.top=8,n.bottom=-8,n.near=2,n.far=40,e.add(t,t.target),this.keyLight=t;let s=new ms("#cfe4ff",.8);s.position.set(6,5,-6),e.add(s)}setFeverGlow(e){this.hemi.color.copy(this._hemiSky).lerp(this._hemiFever,e),this.hemi.intensity=1.25+e*.6}_backdrop(){let e=Xy();e.repeat.set(16,16);let t=new X(new mn(140,140),new Je({map:e,roughness:.85,metalness:0}));t.rotation.x=-Math.PI/2,t.position.set(0,nt,-40),t.receiveShadow=!0,this.scene.add(t),this.floor=t;let n=jy();n.repeat.set(4,1);let s=new X(new mn(160,40),new Je({map:n,roughness:.95,metalness:0}));s.position.set(0,nt+20,-40),this.scene.add(s),this.wall=s}setBackZ(e){this.wall.position.z=e}_rig(){let e=new Xe;this.scene.add(e),this.rig=e;let t=Ji(dr("#3f6f80",.45,.45)),n=Ji(dr("#2d4f5c",.5,.45)),s=dr("#c9ccd0",.28,1),r=dr("#d6a64a",.3,1),a=new Je({color:"#d4572a",roughness:.45,metalness:.2}),o=new Je({color:"#16262d",roughness:.8,metalness:.2}),l=Ji(dr("#f0b429",.5,.2)),c=new Je({color:"#3fbf5f",roughness:.4,metalness:.1,emissive:"#1f7a35",emissiveIntensity:.35});this.materials={iron:t,steel:s,brass:r,accent:a,ironDark:n,slot:o,panel:l,green:c};let h=new Xe;for(let P of[-.55,.15]){let k=new X(mt(16,.36,.42,.07),t);k.position.set(0,-2.45,P-.4),k.castShadow=k.receiveShadow=!0,h.add(k);let S=new X(mt(15.8,.04,.3,.015,1),s);S.position.set(0,-2.265,P-.4),h.add(S)}let u=new X(mt(16,.7,.2,.05),n);u.position.set(0,-2.95,-.6),h.add(u);let d=-3.3-nt;for(let P of[-6.3,6.3]){let k=new X(mt(1.5,d,1.5,.12),n);k.position.set(P,nt+d/2,-.4),k.castShadow=k.receiveShadow=!0,h.add(k);let S=new X(mt(2,.18,1.9,.06),t);S.position.set(P,nt+.09,-.4),h.add(S);for(let[le,W]of[[-.8,.35],[.8,.35],[-.8,-1.15],[.8,-1.15]]){let se=new X(Vd(.08),s);se.rotation.x=-Math.PI/2,se.position.set(P+le,nt+.2,W),h.add(se)}let N=new X(new Ue(1.3,.22,.02),mc());N.position.set(P,nt+d*.35,.36),h.add(N);let $=new X(mt(1.1,d*.42,.04,.03,1),t);$.position.set(P,nt+d*.7,.36),h.add($),Ss(h,s,[[P-.45,nt+d*.7+d*.17],[P+.45,nt+d*.7+d*.17],[P-.45,nt+d*.7-d*.17],[P+.45,nt+d*.7-d*.17]],.38,.045)}e.add(Wn(h)),this.bedTopY=-2.27;let p=new Xe,g=new X(mt(2.4,3.2,2.2,.14),t);g.position.set(-1.35,-.75,-.25),g.castShadow=g.receiveShadow=!0,p.add(g);let f=new X(new Te(1.1,1.1,2.4,32,1,!1,0,Math.PI),t);f.rotation.z=Math.PI/2,f.rotation.y=Math.PI/2,f.position.set(-1.35,.85,-.25),f.castShadow=!0,p.add(f);let m=new Xe;m.position.set(-1.35,-.2,.87),p.add(m),this.wattPanel=m;let _=new X(new Ue(1.86,.74,.06),r);m.add(_);let y=new X(new Ue(1.9,.78,.22),t);y.position.z=-.13,y.visible=!1,m.add(y),this._wattBack=y;let x=new X(new Te(.08,.08,1,12),s);x.visible=!1,p.add(x),this._wattArm=x;let w=document.createElement("canvas");w.width=320,w.height=120,this._wattCv=w,this._wattTex=new Vt(w),this._wattTex.colorSpace=ht,this._wattTex.anisotropy=4;let T=new X(new mn(1.7,.6375),new Gt({map:this._wattTex,toneMapped:!1,fog:!1}));T.position.set(0,0,.035),m.add(T),this.wattScreen=T,this._wattKey="",this.powerLeds=[x];let b=new X(new Ue(1.8,.45,.04),[t,t,t,t,_0("LATHE LEGEND"),t]);b.position.set(-1.35,-.3,.87),p.add(b);let L=new X(mt(1.3,.62,.06,.05,1),l);L.position.set(-1.35,-1.12,.87),p.add(L);let I=new X(new Te(.17,.17,.12,20),a);I.rotation.x=Math.PI/2,I.position.set(-1.62,-1.12,.93),p.add(I);let D=new X(new Te(.22,.22,.04,20),n);D.rotation.x=Math.PI/2,D.position.set(-1.62,-1.12,.9),p.add(D);let O=new X(new Te(.11,.11,.08,16),c);O.rotation.x=Math.PI/2,O.position.set(-1.08,-1,.92),p.add(O);let G=new X(new Te(.09,.11,.1,12),o);G.rotation.x=Math.PI/2,G.position.set(-1.08,-1.26,.92),p.add(G);for(let P=0;P<6;P++){let k=new X(mt(.09,.42,.03,.04,1),o);k.position.set(-1.85+P*.2,-1.85,.86),p.add(k)}Ss(p,s,[[-2.4,.7],[-.3,.7],[-2.4,-2.2],[-.3,-2.2]],.85,.06);let U=new X(new Te(.7,.7,1.4,24),n);U.rotation.z=Math.PI/2,U.position.set(-1.35,-1.3,-1.75),p.add(U);for(let P=0;P<5;P++){let k=new X(new Te(.78,.78,.06,24),t);k.rotation.z=Math.PI/2,k.position.set(-1.9+P*.27,-1.3,-1.75),p.add(k)}let V=new X(new Te(.55,.6,.3,32),s);V.rotation.z=Math.PI/2,V.position.set(-.05,0,0),p.add(V),e.add(Wn(p,this.powerLeds)),this.headstock=p;let z=new Xe,K=new X(new Te(.62,.62,.5,6),s);K.rotation.z=Math.PI/2,K.position.x=-.42,K.castShadow=!0,z.add(K);let Q=new X(new jt(.32,.4,24),s);Q.rotation.z=-Math.PI/2,Q.position.x=-.06,z.add(Q);for(let P=0;P<3;P++){let k=new X(new Ue(.4,.14,.18),n),S=P/3*Math.PI*2;k.position.set(-.42,Math.cos(S)*.62,Math.sin(S)*.62),k.rotation.x=S,z.add(k)}e.add(Wn(z)),this.drive=z;let ee=new Xe,te=new X(mt(1.6,2.2,1.5,.12),t);te.position.set(1.85,-1.15,-.25),te.castShadow=te.receiveShadow=!0,ee.add(te);let ge=new X(new Te(.28,.28,1.4,24),s);ge.rotation.z=Math.PI/2,ge.position.set(.95,0,0),ge.castShadow=!0,ee.add(ge);let me=new X(new gn(.42,.06,10,28),s);me.rotation.y=Math.PI/2,me.position.set(2.75,-.2,-.25),ee.add(me);let ie=new X(new Te(.12,.12,.16,16),s);ie.rotation.z=Math.PI/2,ie.position.set(2.75,-.2,-.25),ee.add(ie);for(let P=0;P<3;P++){let k=P/3*Math.PI*2,S=new X(new Te(.035,.035,.42,8),s);S.rotation.x=k,S.position.set(2.75,-.2+Math.cos(k)*.21,-.25+Math.sin(k)*.21),ee.add(S)}let ue=new X(new Te(.06,.06,.3,10),s);ue.rotation.z=Math.PI/2,ue.position.set(2.9,.22,-.25),ee.add(ue);let we=new X(new Dt(.1,12,12),a);we.position.set(3.08,.22,-.25),ee.add(we);let be=new X(new Te(.05,.05,.7,10),s);be.rotation.x=1,be.position.set(1.85,-.45,.8),ee.add(be);let ye=new X(new Dt(.11,12,10),a);ye.position.set(1.85,-.15,1.1),ee.add(ye),Ss(ee,s,[[1.25,-.25],[2.45,-.25],[1.25,-2.05],[2.45,-2.05]],.5,.055);let C=new X(mt(.9,.5,.04,.03,1),n);C.position.set(1.85,-1.4,.51),ee.add(C),e.add(Wn(ee)),this.tailstock=ee;let R=new Xe,F=new X(new jt(.26,.42,24),s);F.rotation.z=Math.PI/2,F.position.x=.12,R.add(F);let H=new X(new Te(.3,.3,.2,24),r);H.rotation.z=Math.PI/2,H.position.x=.42,R.add(H),e.add(R),this.live=R,this.holder=new Xe,e.add(this.holder),this.spin=new Xe,this.holder.add(this.spin)}_tool(){let e=new Xe,t=new Xe,n={blade:dr("#c9ccd0",.28,1),edge:new Je({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.2,roughness:.2,metalness:.8}),ferrule:dr("#d6a64a",.3,1),handle:new Je({color:"#c58b52",roughness:.5}),ring:new Je({color:"#d4572a",roughness:.45,metalness:.2})};this.toolMats=n;let s=new X(this._bladeGeo(.5),n.blade);s.castShadow=!0;let r=new X(new Ue(1,.06,.09),n.edge);r.position.y=-.03;let a=new X(new Te(.075,.085,1.15,18),n.blade);a.position.y=-1.125,a.castShadow=!0;let o=new X(new Te(.15,.15,.22,24),n.ferrule);o.position.y=-1.7;let l=new X(new Te(.15,.19,2,24),n.handle);l.position.y=-2.8,l.castShadow=!0;let c=new X(new Dt(.19,20,12),n.handle);c.position.y=-3.8,c.scale.y=.5;let h=[-2.2,-2.42,-3.45].map(m=>{let _=new X(new Te(.18,.18,.08,24),n.ring);return _.position.y=m,_}),u=new Xe;u.add(o,l,c,...h);let d=new Xe,p=new X(new Te(.075,.085,1.5,18),n.blade);p.position.y=-.85,p.castShadow=!0;let g=new X(new jt(.075,.18,18),n.blade);g.position.y=-.09,g.scale.set(1,1,.55),d.add(p,g),this.toolGouge=d,this.toolGougeParts=[p,g],this._gougeGlowGeo=new Te(.09,.1,.55,18).translate(0,-.22,0),t.add(s,r,a,d,u),e.add(t),this.toolBlade=s,this.toolShaft=a,this.toolEdge=r,this.toolRings=h,this.toolGrip=u,this._bladeW=.5;let f=new X(s.geometry,new Gt({color:"#ffb35a",transparent:!0,opacity:0,blending:la,depthWrite:!1}));f.scale.set(1.12,1.25,2.2),f.position.y=.04,f.renderOrder=2,t.add(f),this.toolGlow=f,this.toolBody=t,this.tool=e,this.toolTilt=-.5,t.rotation.x=this.toolTilt,this.rig.add(e)}_bladeGeo(e){let t=e/2,n=.085,s=new yi;s.moveTo(-t,0),s.lineTo(t,0),s.lineTo(t,-.22),s.lineTo(n,-.62),s.lineTo(-n,-.62),s.lineTo(-t,-.22),s.closePath();let r=new fs(s,{depth:.07,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});return r.translate(0,0,-.035),r}setToolLook(e,t){let n=y0[Math.max(0,Math.min(y0.length-1,e))],s=e<=0;if(this.toolGouge.visible=s,this.toolBlade.visible=!s,this.toolEdge.visible=!s,this.toolShaft.visible=!s,s){let o=Math.min(3.2,Math.max(1,t/.5));this.toolGougeParts.forEach(l=>{l.scale.x=o}),this.toolGlow.geometry=this._gougeGlowGeo,this.toolGlow.scale.set(1.6*o,1.15,1.6),this.toolGlow.position.y=0}else Math.abs(t-this._bladeW)>1e-4&&(this.toolBlade.geometry.dispose(),this.toolBlade.geometry=this._bladeGeo(t),this._bladeW=t),this.toolGlow.geometry=this.toolBlade.geometry,this.toolGlow.scale.set(1.12,1.25,2.2),this.toolGlow.position.y=.04;this.toolEdge.scale.x=t+.02,this.toolGlow.material.color.set(n.heat),this._edgeColor=new xe(n.edge),this._edgeGlow=n.glow;let r=this.toolMats;r.blade.color.set(n.blade),r.blade.roughness=n.rough,r.edge.color.set(n.edge),r.edge.emissive.set(n.edge),r.edge.emissiveIntensity=n.glow,r.ferrule.color.set(n.ferrule),r.handle.color.set(n.handle),r.ring.color.set(n.ring),r.ring.metalness=n.ringMetal,this.toolRings.forEach((o,l)=>{o.visible=l<n.rings});let a=Math.max(0,e-1)*.06;this.toolGrip.scale.set(1+a,1,1+a)}toolIcon(e,t,n=192){this.setToolLook(e,t);let s=new er({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});s.setPixelRatio(1),s.setSize(n,n,!1),s.outputColorSpace=ht,s.toneMapping=go,s.toneMappingExposure=1.05,s.setClearColor(0,0);let r=new $i,a=new Wi(s),o=a.fromScene(new ur,.04);r.environment=o.texture,r.environmentIntensity=.55,r.add(new ir("#fff3df","#b08a62",1.25));let l=new ms("#fff1d8",2.1);l.position.set(2,4,6),r.add(l);let c=this.toolBody.clone(!0);c.traverse(m=>{m.material===this.toolGlow.material&&(m.visible=!1)}),c.rotation.set(.25,0,-Math.PI/4),r.add(c),c.updateMatrixWorld(!0);let h=new on().setFromObject(c),u=h.getCenter(new M),d=h.getSize(new M),p=Math.max(d.x,d.y)/2*1.06,g=new ps(-p,p,p,-p,.1,100);g.position.set(u.x,u.y,20),s.render(r,g);let f=s.domElement.toDataURL("image/png");return o.dispose(),a.dispose(),s.dispose(),s.forceContextLoss(),f}setToolHeat(e){let t=this.toolMats;this._edgeColor&&(t.edge.emissive.copy(this._edgeColor).lerp(qy,e),t.edge.emissiveIntensity=this._edgeGlow+e*2.5)}setWatt(e,t=!1,n=pa[0]){let r=Math.max(0,Math.round(e)).toLocaleString("de-DE"),a=r+(t?"h":"")+n;if(a===this._wattKey)return;this._wattKey=a;let o=this._wattCv,l=o.getContext("2d"),c=o.width,h=o.height;l.fillStyle="#101614",l.fillRect(0,0,c,h),l.fillStyle="rgba(255,255,255,0.05)",l.fillRect(0,0,c,h*.45);let u=t?"#ff8a3a":n;l.shadowColor=u,l.shadowBlur=14,l.fillStyle=u,l.textBaseline="middle",l.textAlign="right",l.font="700 50px Fredoka, sans-serif",l.fillText("W",c-16,h/2+6);let d=100;l.font=`700 ${d}px Fredoka, sans-serif`;let p=c-84,g=l.measureText(r).width;g>p&&(d=Math.floor(d*p/g),l.font=`700 ${d}px Fredoka, sans-serif`),l.fillText(r,c-70,h/2+6),this._wattTex.needsUpdate=!0}_helper(){let e=new Xe,t=new X(new Ue(11,.18,.18),this.materials.iron);t.position.set(0,Es,pr),t.castShadow=!0,e.add(t);for(let l of[-5.4,5.4]){let c=new X(new Ue(.18,Es+2.6,.18),this.materials.iron);c.position.set(l,(Es-2.6)/2,pr),e.add(c)}let n=new Xe,s=new X(new Ue(.6,.42,.5),this.materials.accent);s.position.set(0,Es,pr),s.castShadow=!0,n.add(s);let r=new X(new Dt(.07,12,8),new Gt({color:"#7dff9a"}));r.position.set(.2,Es+.22,pr+.2),n.add(r),this.helperLamp=r;let a=new X(new Te(.07,.07,1,12),this.materials.steel);a.castShadow=!0,n.add(a),this.helperArm=a;let o=new X(new jt(.08,.28,14),this.materials.steel);n.add(o),this.helperBlade=o,e.add(n),e.visible=!1,this.helperCar=n,this.helper=e,this.rig.add(e)}setHelper(e,t){let s=Math.cos(.6)*t,r=-Math.sin(.6)*t;this.helperCar.position.x=e;let a=Es,o=pr+.25,l=a-s,c=o-r,h=Math.hypot(l,c),u=Math.atan2(c,l),d=l/h,p=c/h,g=Math.max(.1,h-.26);this.helperArm.position.set(0,s+d*(.26+g/2),r+p*(.26+g/2)),this.helperArm.scale.y=g,this.helperArm.rotation.x=u,this.helperBlade.position.set(0,s+d*.14,r+p*.14),this.helperBlade.rotation.x=u+Math.PI}setPieceLength(e,t=!1){this.pieceLen=e,this._stockTarget=e/2,t&&(this._stockPos=e/2)}setInsets(e){this.insets=e}get vw(){return this._lastW||window.innerWidth}get vh(){return this._lastH||window.innerHeight}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.portrait=t>=e,this.rig.rotation.z=this.upright?Math.PI/2:0;let n=e!==this._lastW||t!==this._lastH;this._lastW=e,this._lastH=t,this._fit(n),this._placeWatt()}_placeWatt(){let e=this.wattPanel;if(!e)return;let t=!this.upright;if(this._wattArm.visible=this._wattBack.visible=t,!t){e.position.set(-1.35,-.2,.87),e.rotation.set(0,0,0),e.scale.setScalar(1);return}let n=.85;e.scale.setScalar(n),e.position.set(-.6,1.95+.18+.74*n/2,-.05),e.rotation.set(0,.2,0);let s=this._wattArm;s.quaternion.identity(),s.position.set(-.6,1.95+.09,-.15),s.scale.set(1.6,.22,1.6)}setQuality(e){let t=window.devicePixelRatio||1;this.pixelRatio=e==="low"?Math.min(t,1):e==="medium"?Math.min(t,1.25):Math.min(t,1.5),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.shadowMap.enabled=e!=="low",this.keyLight.castShadow=e!=="low";let n=e==="high"?1024:512;this.keyLight.shadow.mapSize.x!==n&&(this.keyLight.shadow.mapSize.set(n,n),this.keyLight.shadow.map&&(this.keyLight.shadow.map.dispose(),this.keyLight.shadow.map=null)),this.shadowEvery=e==="high"?1:2,this.renderer.shadowMap.needsUpdate=!0,this.resize()}_fit(e){let t=this.vw,n=this.vh,s=this.insets,r=$y+(this.portrait?.8:3.4),a=!this.portrait&&n<520,o=2.8,l=a?1.7:4.9,c=Math.tan(Ed.degToRad(this.camera.fov/2)),h=r/2/(c*this.camera.aspect)*(t/Math.max(100,t-12)),u=this.portrait?$d.portrait:a?$d.short:$d.landscape,d=(o+l)/2/c/u;this.camDistTarget=Math.max(d,h,7);let p=n/(2*c*this.camDistTarget),g=n-(s.bottom||0)-l*p,f=g+.35*Math.cos(Wd)*p;this.offTX=0,this.offTY=n/2-f,this.latheTopPx=g-o*p,(e||this.offX===void 0)&&(this.camDist=this.camDistTarget,this.offX=this.offTX,this.offY=this.offTY),this.camera.setViewOffset(t,n,this.offX,this.offY,t,n)}toWorld(e,t){return t.copy(e).applyMatrix4(this.rig.matrixWorld)}update(e,t){this._stockPos===void 0&&(this._stockPos=this._stockTarget||3),this._stockPos=Nt(this._stockPos,this._stockTarget,10,e);let n=this._stockPos;this.headstock.position.x=-n-.35,this.drive.position.x=-n,this.tailstock.position.x=n-.2,this.live.position.x=n-.02,this.live.rotation.x=this.spin.rotation.x,this.drive.rotation.x=this.spin.rotation.x,this.offX=Nt(this.offX,this.offTX,4,e),this.offY=Nt(this.offY,this.offTY,4,e),this._fit(!1),this.camDist=Nt(this.camDist,this.camDistTarget,4,e);let s=this.camDist;this.scene.fog.near=s+18,this.scene.fog.far=s+80,this.shake=Math.max(0,this.shake-e*2.8);let r=this.shake*this.shake*.12,a=(Math.sin(t*71)+Math.sin(t*43.1))*r,o=(Math.sin(t*67.3)+Math.sin(t*39.7))*r,l=this.upright?0:-.35,c=this.upright?.35:0;this._placeCam(this.camera,s,c+a,l+o,a*.5,o*.5)}_placeCam(e,t,n,s,r=0,a=0){let o=this.upright?.35:0,l=this.upright?0:-.35;e.position.set(n,s+t*Math.sin(Wd),t*Math.cos(Wd)),e.lookAt(o+r,l+a,0),e.updateProjectionMatrix()}settledCamera(){let e=this._settled||(this._settled=this.camera.clone());e.fov=this.camera.fov,e.aspect=this.camera.aspect,e.setViewOffset(this.vw,this.vh,this.offTX,this.offTY,this.vw,this.vh);let t=this.upright?.35:0,n=this.upright?0:-.35;return this._placeCam(e,this.camDistTarget,t,n),e.updateMatrixWorld(),e}render(){this.renderer.shadowMap.enabled&&this._shadowFrame++%(this.shadowEvery||2)===0&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.camera)}};var x0=`
float wH(vec3 p){ p = fract(p*vec3(.1031,.1030,.0973)); p += dot(p, p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float wN(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(wH(i),wH(i+vec3(1,0,0)),f.x), mix(wH(i+vec3(0,1,0)),wH(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(wH(i+vec3(0,0,1)),wH(i+vec3(1,0,1)),f.x), mix(wH(i+vec3(0,1,1)),wH(i+vec3(1,1,1)),f.x),f.y), f.z);
}
`,w0=`
float barkH(vec3 p){
  float w = wN(vec3(p.x*0.9, p.y*2.2, p.z*2.2) + uSeed);
  float ang = atan(p.z, p.y);
  float ridge = abs(sin(ang*13.0 + w*5.0 + p.x*0.35));
  float plates = wN(vec3(p.x*2.4, p.y*5.0, p.z*5.0) + uSeed*1.3);
  return smoothstep(0.15, 0.85, ridge) * (0.55 + 0.45*plates);
}
`,Yy=x0+`
uniform float uSeed;
`+w0+`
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
`;function M0(){return{uColA:{value:new xe("#f2d49c")},uColB:{value:new xe("#c98640")},uFreq:{value:2.3},uLateW:{value:.34},uSharp:{value:.14},uWarp:{value:.28},uGrain:{value:.35},uPores:{value:0},uSeed:{value:0},uPith:{value:new oe(2.2,-1.4)},uSpin:{value:.1},uPolish:{value:0},uSweep:{value:-99},uSweepAmt:{value:0},uRough:{value:.6},uMetal:{value:0},uEmMode:{value:0},uEmColor:{value:new xe("#000000")},uTime:{value:0},uFlash:{value:0},uToolX:{value:0},uToolHW:{value:.2},uToolOn:{value:0},uToolFlash:{value:0},uTone:{value:0},uFlame:{value:0},uObjScale:{value:new M(1,1,1)},uObjOff:{value:new M(0,0,0)},uCutAll:{value:0},uShade:{value:new xe(1,1,1)},uBark:{value:0},uBarkIn:{value:ln-_o},uBarkA:{value:new xe("#7a5a40")},uBarkB:{value:new xe("#2a1c12")},uBarkDash:{value:0},uBarkAmp:{value:.085}}}function b0(i,e,t=Math.random()*50,n=null){let s=Zy(e);if(i.uTone.value=e.emMode?0:s,i.uColA.value.set(e.colA),i.uColB.value.set(e.colB),i.uFreq.value=e.freq,i.uLateW.value=e.lateW,i.uSharp.value=e.sharp,i.uWarp.value=e.warp,i.uGrain.value=e.grain,i.uPores.value=e.pores,i.uRough.value=e.rough,i.uFlame.value=e.flame||0,i.uMetal.value=e.metal||0,i.uEmMode.value=e.emMode||0,i.uEmColor.value.set(e.em||"#000000"),i.uBark.value=e.bark&&!e.emMode?1:0,e.bark&&(i.uBarkA.value.set(e.bark[0]),i.uBarkB.value.set(e.bark[1])),i.uBarkDash.value=e.barkDash||0,i.uBarkAmp.value=.085*(e.barkRelief??1),i.uSeed.value=t,n)i.uPith.value.copy(n);else{let r=Math.random()*Math.PI*2,a=1.6+Math.random()*2.2;i.uPith.value.set(Math.cos(r)*a,Math.sin(r)*a)}}function S0(i){let e=Td.clone(i);return e.uToolOn.value=0,e.uToolFlash.value=0,e.uSweepAmt.value=0,e.uFlash.value=0,e.uSpin.value=.02,Xd(e)}function fr({cut:i=1,clip:e=null}={}){let t=M0();t.uCutAll.value=i,t.uSpin.value=.02;let n=Xd(t);return e&&(n.clippingPlanes=e),{material:n,uniforms:t,setWood(s,r=null){b0(t,s,r?r.uniforms.uSeed.value:void 0,r?r.uniforms.uPith.value:null)},setScale(s,r=s,a=s,o=0){t.uObjScale.value.set(s,r,a),t.uObjOff.value.set(o,0,0)},snapshot:()=>S0(t)}}function E0(){let i=M0();return{material:Xd(i),uniforms:i,snapshot:()=>S0(i),setWood(n,s=Math.random()*50){b0(i,n,s)}}}function Xd(i){let e=new Je({color:16777215,roughness:.6,metalness:0});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,i),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute float aCut; attribute float aDone;
        uniform vec3 uObjScale; uniform vec3 uObjOff; uniform float uCutAll;
        uniform float uSeed; uniform float uBark; uniform float uBarkIn; uniform float uBarkAmp;
        varying vec3 vObj; varying float vCut; varying float vDone;
        ${x0}${w0}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vObj = position * uObjScale + uObjOff; vCut = max(aCut, uCutAll); vDone = aDone;
        // real relief of the bark: the furrows sink in (the ridges stay at the log's surface)
        float vR = length(vObj.yz);
        float vBk = uBark * smoothstep(uBarkIn - 0.006, uBarkIn + 0.006, vR);
        if (vBk > 0.0) {
          float d = (barkH(vObj) - 1.0) * uBarkAmp * vBk;
          transformed.yz *= 1.0 + d / vR; // (vObj stays: the pattern and the bark mask keep their places)
        }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
${Yy}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        totalEmissiveRadiance += vec3(1.0, 0.92, 0.75) * sweep * 0.55;`)},e.customProgramCacheKey=()=>"wood-v7",e}function T0(){return new zn({uniforms:{uColor:{value:new xe("#000000")},uStrength:{value:.72},uOpacity:{value:1},uTime:{value:0}},vertexShader:`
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
      }`,transparent:!0,depthTest:!1,depthWrite:!1})}function Zy(i){let e=s=>{let r=new xe(s);return .2126*r.r+.7152*r.g+.0722*r.b},t=Math.sqrt(.7*e(i.colA)+.3*e(i.colB)),n=Math.min(1,Math.max(0,(t-.62)/(.8-.62)));return n*n*(3-2*n)}var gt=$m,_t=Xm,vc=.004,_c=new Float32Array(_t),jd=new Float32Array(_t),qd=new Float32Array(_t);for(let i=0;i<_t;i++){let e=i/_t*Math.PI*2;jd[i]=Math.cos(e),qd[i]=Math.sin(e),_c[i]=ln}var Ky=4*vs*vs/(ln*ln);function Ts(i){let e=Math.min(i,ln);return Ky*e*e}function Yd(){return ln}function Jy(){let i=[];for(let s=0;s<gt-1;s++)for(let r=0;r<_t;r++){let a=s*_t+r,o=s*_t+(r+1)%_t,l=(s+1)*_t+r,c=(s+1)*_t+(r+1)%_t;i.push(a,o,l,o,c,l)}let e=gt*_t,t=e;for(let s=0;s<_t;s++)i.push(t,t+1+(s+1)%_t,t+1+s);let n=e+_t+1;for(let s=0;s<_t;s++)i.push(n,n+1+s,n+1+(s+1)%_t);return i}function A0(){let i=gt*_t+2*(_t+1),e=new st;return e.setAttribute("position",new Tt(new Float32Array(i*3),3)),e.setAttribute("normal",new Tt(new Float32Array(i*3),3)),e.setAttribute("aCut",new Tt(new Float32Array(i),1)),e.setAttribute("aDone",new Tt(new Float32Array(i),1)),e.setIndex(Jy()),e.boundingSphere=new wn(new M,6),e.boundingBox=new on(new M(-4,-1.5,-1.5),new M(4,1.5,1.5)),e}var yc=class{constructor(e,t){this.cur=new Float32Array(gt),this.tgt=new Float32Array(gt),this.len=5,this.geo=A0(),this.ghostGeo=A0(),this.mesh=new X(this.geo,e),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.ghost=new X(this.ghostGeo,t),this.ghost.renderOrder=5,this.ghost.frustumCulled=!1,this.mesh.frustumCulled=!1,this.total=1,this.removed=0,this._markAll()}_markAll(){this.dirty=!0,this._d0=0,this._d1=gt-1}setup(e){this.shape=e,this.len=e.len;let t=0;for(let n=0;n<gt;n++){let s=n/(gt-1),r=e.profile(s);this.tgt[n]=r>=Mn?vs*.985:Ie(r*vs,.06,vs*.985),this.cur[n]=ln+.002,t+=Ts(this.cur[n])-Ts(this.tgt[n])}this.total=Math.max(t,1e-4),this.removed=0,this._markAll(),this._buildGhost(),this.update()}xAt(e){return-this.len/2+this.len*e/(gt-1)}get spacing(){return this.len/(gt-1)}radiusAt(e,t=this.cur){let n=Ie((e+this.len/2)/this.len*(gt-1),0,gt-1),s=Math.floor(n),r=n-s;return s>=gt-1?t[gt-1]:t[s]*(1-r)+t[s+1]*r}remainingAt(e){return Ts(this.cur[e])-Ts(this.tgt[e])}cut(e,t,n,s,r){r.area=0,r.touched.length=0,r.rough=0;let a=this.spacing,o=Math.max(0,Math.floor((e-t+this.len/2)/a)),l=Math.min(gt-1,Math.ceil((e+t+this.len/2)/a)),c=0,h=0;for(let u=o;u<=l;u++){let d=Math.abs(this.xAt(u)-e);if(d>t)continue;let p=1-Math.pow(d/t,4),g=this.cur[u],f=this.tgt[u];if(g<=f)continue;h++,g>vs&&c++;let m=Math.max(f,g-n*p*s);r.area+=Ts(g)-Ts(m),this.cur[u]=m,m<=f&&r.touched.push(u)}return h&&(r.rough=c/h),r.area>0&&(this.removed+=r.area,this.dirty=!0,o<this._d0&&(this._d0=o),l>this._d1&&(this._d1=l)),r}get progress(){return Ie(this.removed/this.total,0,1)}finishStep(e){let t=0;for(let n=0;n<gt;n++){let s=this.cur[n],r=this.tgt[n];if(s>r){let a=e>=1?r:s-(s-r)*e;t+=Ts(s)-Ts(a),this.cur[n]=a}}return this.removed+=t,this._markAll(),t}bestRing(e=3){let t=-1,n=0;for(let s=0;s<gt;s++){let r=0;for(let a=-e;a<=e;a++){let o=s+a;o>=0&&o<gt&&(r+=this.cur[o]-this.tgt[o])}r>n+1e-4&&(n=r,t=s)}return t}_fill(e,t,n,s=0,r=gt-1){let a=e.attributes.position.array,o=e.attributes.normal.array,l=e.attributes.aCut.array,c=e.attributes.aDone.array,h=this.spacing,u=Math.max(0,s-1),d=Math.min(gt-1,r+1);for(let x=u;x<=d;x++){let w=this.xAt(x),T=t[x],b=t[x>0?x-1:x],L=t[x<gt-1?x+1:x],I=(x>0&&x<gt-1?2:1)*h,D=n[x]<=this.tgt[x]+vc?1:0,O=x*_t,G=O*3;for(let U=0;U<_t;U++,O++,G+=3){let V=_c[U],z=jd[U],K=qd[U],Q=T<V?T:V;a[G]=w,a[G+1]=Q*z,a[G+2]=Q*K;let ee=-(((L<V?L:V)-(b<V?b:V))/I),te=1/Math.sqrt(1+ee*ee);o[G]=ee*te,o[G+1]=z*te,o[G+2]=K*te,l[O]=T<V-.003?1:0,c[O]=D}}let p=gt*_t,g=p*3;for(let x=0;x<2;x++){let w=x===0?0:gt-1,T=this.xAt(w),b=t[w],L=x===0?-1:1,I=n[w]<=this.tgt[w]+vc?1:0;for(let D=-1;D<_t;D++,p++,g+=3){let O=D<0?0:b<_c[D]?b:_c[D];a[g]=T,a[g+1]=D<0?0:O*jd[D],a[g+2]=D<0?0:O*qd[D],o[g]=L,o[g+1]=0,o[g+2]=0,l[p]=1,c[p]=I}}let f=u*_t,m=(d-u+1)*_t,_=gt*_t,y=2*(_t+1);for(let[x,w]of[[e.attributes.position,3],[e.attributes.normal,3],[e.attributes.aCut,1],[e.attributes.aDone,1]])x.clearUpdateRanges(),x.addUpdateRange(f*w,m*w),x.addUpdateRange(_*w,y*w),x.needsUpdate=!0}_buildGhost(){let e=new Float32Array(gt);for(let t=0;t<gt;t++)e[t]=this.tgt[t]>=ln?ln:this.tgt[t]+.004;this._ghostR=e,this._fill(this.ghostGeo,e,this.cur)}update(){if(!this.dirty)return;this.dirty=!1;let e=Math.max(0,this._d0),t=Math.min(gt-1,this._d1);if(this._d0=gt,this._d1=-1,t<e)return;this._fill(this.geo,this.cur,this.cur,e,t);let n=this.ghostGeo.attributes.aDone.array,s=0;for(let r=0;r<gt;r++){let a=this.cur[r]<=this.tgt[r]+vc?1:0;for(let o=0;o<_t;o++)n[s++]=a}for(let r=0;r<2;r++){let a=r===0?0:gt-1,o=this.cur[a]<=this.tgt[a]+vc?1:0;for(let l=0;l<=_t;l++)n[s++]=o}this.ghostGeo.attributes.aDone.needsUpdate=!0}};var $n=700,Ti=400;function Qy(){let e=[],t=[];for(let r=0;r<=10;r++){let a=r/10,o=a*Math.PI*1.5,l=.075*(1-a*.45),c=Math.cos(o)*l,h=Math.sin(o)*l,u=a*.02;if(e.push(c,h,-.05/2+u,c,h,.05/2+u),r<10){let d=r*2;t.push(d,d+2,d+1,d+1,d+2,d+3)}}let s=new st;return s.setAttribute("position",new Oe(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function e1(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,240,200,0.9)"),t.addColorStop(.6,"rgba(255,190,90,0.25)"),t.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new Vt(i);return n.colorSpace=ht,n}var xc=class{constructor(e){let t=new Je({roughness:.75,metalness:0,side:Vn});this.chipMat=t,this.chips=new sa(Qy(),t,$n),this.chips.instanceMatrix.setUsage(tc),this.chips.castShadow=!0,this.chips.frustumCulled=!1,this.chips.renderOrder=8;let n=new xe;for(let r=0;r<$n;r++)this.chips.setColorAt(r,n.set(16777215));this.chips.count=0,e.add(this.chips),this.c={pos:new Float32Array($n*3),vel:new Float32Array($n*3),rot:new Float32Array($n*3),ang:new Float32Array($n*3),life:new Float32Array($n),max:new Float32Array($n),scale:new Float32Array($n),landed:new Uint8Array($n)},this.chipN=0,this._dummy=new zt,this._col=new xe,this._colB=new xe;let s=new st;s.setAttribute("position",new Tt(new Float32Array(Ti*3),3)),s.setAttribute("color",new Tt(new Float32Array(Ti*3),3)),s.boundingSphere=new wn(new M,100),this.sparkMat=new ro({size:.22,map:e1(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:la,sizeAttenuation:!0}),this.sparks=new Gl(s,this.sparkMat),this.sparks.frustumCulled=!1,this.sparks.renderOrder=12,e.add(this.sparks),this.s={pos:new Float32Array(Ti*3),vel:new Float32Array(Ti*3),col:new Float32Array(Ti*3),life:new Float32Array(Ti),max:new Float32Array(Ti),grav:new Float32Array(Ti)},this.sparkN=0,this.floorY=-2.3,this.floorX=[-6,6],this.bedZ=[-1.2,.02],this.groundY=-4.4}chipsAt(e,t,n,s,r,a=1,o=1){let l=this.c;for(let c=0;c<n;c++){let h;this.chipN<$n?h=this.chipN++:h=Math.random()*$n|0;let u=h*3;l.pos[u]=e.x+ae(-.08,.08),l.pos[u+1]=e.y+ae(-.04,.04),l.pos[u+2]=e.z+ae(-.04,.04),l.vel[u]=t.x+ae(-1.6,1.6)*o,l.vel[u+1]=t.y+ae(-.8,1.2)*o,l.vel[u+2]=t.z+ae(-.6,1)*o,l.rot[u]=ae(0,6.28),l.rot[u+1]=ae(0,6.28),l.rot[u+2]=ae(0,6.28),l.ang[u]=ae(-14,14),l.ang[u+1]=ae(-14,14),l.ang[u+2]=ae(-14,14),l.max[h]=l.life[h]=ae(1.4,2.6),l.scale[h]=ae(.55,1.35)*a,l.landed[h]=0,this._col.set(s).lerp(this._colB.set(r),Math.random()*.8),this._col.multiplyScalar(ae(.9,1.12)),this.chips.setColorAt(h,this._col)}this.chips.count=this.chipN,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0)}sparksAt(e,t,n="#ffd27a",s=3,r=4,a=.5){let o=this.s;this._col.set(n);for(let l=0;l<t;l++){let c;this.sparkN<Ti?c=this.sparkN++:c=Math.random()*Ti|0;let h=c*3,u=ae(0,Math.PI*2),d=ae(-1,1),p=s*ae(.35,1),g=Math.sqrt(1-d*d);o.pos[h]=e.x,o.pos[h+1]=e.y,o.pos[h+2]=e.z,o.vel[h]=Math.cos(u)*g*p,o.vel[h+1]=d*p+s*.25,o.vel[h+2]=Math.sin(u)*g*p,o.col[h]=this._col.r,o.col[h+1]=this._col.g,o.col[h+2]=this._col.b,o.max[c]=o.life[c]=a*ae(.6,1.3),o.grav[c]=r}}clearChips(){this.chipN=0,this.chips.count=0}update(e){let t=this.c,n=this._dummy,s=0,r=this.floorY;for(let h=0;h<this.chipN;h++){if(t.life[h]-=e,t.life[h]<=0)continue;let u=h*3;if(!t.landed[h]){t.vel[u+1]-=13*e;let f=Math.exp(-1.6*e);t.vel[u]*=f,t.vel[u+2]*=f,t.pos[u]+=t.vel[u]*e,t.pos[u+1]+=t.vel[u+1]*e,t.pos[u+2]+=t.vel[u+2]*e,t.rot[u]+=t.ang[u]*e,t.rot[u+1]+=t.ang[u+1]*e,t.rot[u+2]+=t.ang[u+2]*e;let m=t.pos[u+2],y=t.pos[u]>this.floorX[0]&&t.pos[u]<this.floorX[1]&&m>this.bedZ[0]&&m<this.bedZ[1]?r:this.groundY;t.pos[u+1]<y&&t.vel[u+1]<0&&(t.pos[u+1]=y,t.vel[u+1]<-3?(t.vel[u+1]*=-.25,t.vel[u]*=.5,t.vel[u+2]*=.5):(t.landed[h]=1,t.life[h]=Math.min(t.life[h]+2.5,4),t.max[h]=Math.max(t.max[h],t.life[h])))}if(s!==h){let f=s*3;for(let m=0;m<3;m++)t.pos[f+m]=t.pos[u+m],t.vel[f+m]=t.vel[u+m],t.rot[f+m]=t.rot[u+m],t.ang[f+m]=t.ang[u+m];t.life[s]=t.life[h],t.max[s]=t.max[h],t.scale[s]=t.scale[h],t.landed[s]=t.landed[h],this.chips.getColorAt(h,this._col),this.chips.setColorAt(s,this._col)}let d=s*3,p=Math.min(1,t.life[s]/.4),g=t.scale[s]*p;n.position.set(t.pos[d],t.pos[d+1],t.pos[d+2]),n.rotation.set(t.rot[d],t.rot[d+1],t.rot[d+2]),n.scale.set(g,g,g),n.updateMatrix(),this.chips.setMatrixAt(s,n.matrix),s++}this.chipN=s,this.chips.count=s,this.chips.instanceMatrix.needsUpdate=!0,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0);let a=this.s,o=this.sparks.geometry.attributes.position.array,l=this.sparks.geometry.attributes.color.array,c=0;for(let h=0;h<this.sparkN;h++){if(a.life[h]-=e,a.life[h]<=0)continue;let u=h*3;a.vel[u+1]-=a.grav[h]*e;let d=Math.exp(-2.5*e);a.vel[u]*=d,a.vel[u+1]*=d,a.vel[u+2]*=d,a.pos[u]+=a.vel[u]*e,a.pos[u+1]+=a.vel[u+1]*e,a.pos[u+2]+=a.vel[u+2]*e;let p=c*3;if(c!==h){for(let m=0;m<3;m++)a.pos[p+m]=a.pos[u+m],a.vel[p+m]=a.vel[u+m],a.col[p+m]=a.col[u+m];a.life[c]=a.life[h],a.max[c]=a.max[h],a.grav[c]=a.grav[h]}let g=Math.min(1,a.life[c]/a.max[c]),f=g*g*1.4;o[p]=a.pos[p],o[p+1]=a.pos[p+1],o[p+2]=a.pos[p+2],l[p]=a.col[p]*f,l[p+1]=a.col[p+1]*f,l[p+2]=a.col[p+2]*f,c++}this.sparkN=c,this.sparks.geometry.setDrawRange(0,c),this.sparks.geometry.attributes.position.needsUpdate=!0,this.sparks.geometry.attributes.color.needsUpdate=!0}};var rt=null,Qi="none",wc=!1,at={get env(){return Qi},async init(){try{let i=document.getElementById("cgsdk");i&&!i.dataset.done&&!(window.CrazyGames&&window.CrazyGames.SDK)&&await new Promise(e=>{i.addEventListener("load",e,{once:!0}),i.addEventListener("error",e,{once:!0})}),window.CrazyGames&&window.CrazyGames.SDK&&(await window.CrazyGames.SDK.init(),rt=window.CrazyGames.SDK,Qi=rt.environment||"crazygames")}catch(i){console.warn("[sdk] init failed, running standalone",i),rt=null,Qi="none"}return Qi},get active(){return!!rt&&Qi!=="disabled"},deviceType(){try{let i=Qi==="crazygames"&&rt&&rt.user&&rt.user.systemInfo;return i&&i.device&&i.device.type||null}catch{return null}},locale(){try{let i=Qi==="crazygames"&&rt&&rt.user&&rt.user.systemInfo,e=i&&(i.locale||i.language);return e?String(e).slice(0,2).toLowerCase():null}catch{return null}},loadingStart(){try{rt&&rt.game.loadingStart()}catch{}},loadingStop(){try{rt&&rt.game.loadingStop()}catch{}},gameplayStart(){if(!wc){wc=!0;try{rt&&rt.game.gameplayStart()}catch{}}},gameplayStop(){if(wc){wc=!1;try{rt&&rt.game.gameplayStop()}catch{}}},happytime(){let i=performance.now();if(!(i-(this._happy||-1e9)<1500)){this._happy=i;try{rt&&rt.game.happytime()}catch{}}},getItem(i){try{if(rt&&rt.data&&Qi!=="disabled")return rt.data.getItem(i)}catch{}try{return localStorage.getItem(i)}catch{return null}},setItem(i,e){try{if(rt&&rt.data&&Qi!=="disabled"){rt.data.setItem(i,e);return}}catch{}try{localStorage.setItem(i,e)}catch{}},removeItem(i){try{rt&&rt.data&&rt.data.removeItem(i)}catch{}try{localStorage.removeItem(i)}catch{}},onSettings(i){try{if(!rt||!rt.game)return;rt.game.settings&&i(rt.game.settings),rt.game.addSettingsChangeListener&&rt.game.addSettingsChangeListener(e=>i(e))}catch{}}};var Zd="wtt_save_v1";function Mc(){return{v:1,tempoV:2,stockV:2,coins:0,total:0,level:1,xp:0,pieces:0,up:Object.fromEntries(wi.map(i=>[i.id,i.start])),upV:6,goalV:2,woods:["pine"],wood:"pine",shapes:{},finds:{},stations:[],sand:[],sandShelf:[],varnish:[],shelf:[],press:null,silo:{n:0,v:0,w:"pine"},stats:{manual:0,upgrades:0,inserts:0,stationPieces:0,fevers:0,sanded:0,varnished:0,pressed:0},goal:null,goalLog:[],flags:{},daily:{last:"",streak:0},ips:0,lastSeen:Date.now(),pres:{order:1,pile:Tn(1),briefe:0,earned:0,perks:{},due:0,fresh:!1,bonus:0,pileV:2},settings:{sound:!0,music:!0,vibrate:!0,quality:"auto",lang:null}}}var v=Mc();function R0(){try{let i=at.getItem(Zd);if(!i)return!1;let e=JSON.parse(i),t=Mc();if(Object.assign(v,t,e),v.up={...t.up,...e.up||{}},v.settings={...t.settings,...e.settings||{}},v.shapes=e.shapes||{},v.finds=e.finds&&typeof e.finds=="object"?e.finds:{},v.stats={...t.stats,...e.stats||{}},v.flags={...t.flags,...e.flags||{}},v.daily={...t.daily,...e.daily||{}},v.up.helper=Math.max(0,Math.floor(Number(v.up.helper)||0)),delete v.up.rest,(e.upV||1)<3){for(let m of["width","power"]){let _=Math.max(1,Math.floor(Number(v.up[m])||1));v.up[m]=e.upV===2?Math.min(yo,_):Zm(m,_)}v.up.tool=Math.min(20,v.up.width+v.up.power-1),delete v.up.width,delete v.up.power;let f=m=>m&&(m.up==="width"||m.up==="power");f(v.goal)&&(v.goal={...v.goal,up:"tool",target:Math.min(li,Math.max(v.up.tool+1,v.goal.target))}),Array.isArray(v.goalLog)&&(v.goalLog=v.goalLog.map(m=>f(m)?{...m,up:"tool"}:m))}if((e.upV||1)<4){let f=Math.max(1,Math.floor(Number(v.up.tool)||1));v.up.tool=1+Math.floor(9*(f-1)/19+1e-9),v.goal&&v.goal.up==="tool"&&(v.goal=null)}v.up.tool=Math.min(li,Math.max(1,Math.floor(Number(v.up.tool)||1))),v.goal&&v.goal.up==="tool"&&v.goal.target>li&&(v.goal=null),delete v.up.rpm,(e.upV||1)<6&&v.up.helper>0&&(v.up.helper=_s),v.up.helper=Math.min(_s,Math.max(0,Math.floor(Number(v.up.helper)||0))),delete v.up.value,v.goal&&v.goal.up==="value"&&(v.goal=null),v.upV=6,Array.isArray(v.goalLog)||(v.goalLog=[]),e.goalV!==2&&(v.goal&&typeof v.goal.i=="number"&&(v.goal.i<5?v.goal=null:v.goal={...v.goal,i:v.goal.i-5}),v.goalLog=v.goalLog.filter(m=>m&&m.i>=5).map(m=>({...m,i:m.i-5}))),v.goalV=2;let n=e.pres&&typeof e.pres=="object"?e.pres:{},s=Math.max(1,Math.floor(Number(n.order)||1)),r={};for(let f of To)r[f.id]=Math.max(0,Math.min(f.max,Math.floor(Number((n.perks||{})[f.id])||0)));let a=Math.min(79e3,5e4+7500*(s-1)),o=Number(n.pile??Tn(s))||0;n.pile!=null&&n.pileV!==2&&(o=Math.ceil(o/a*Tn(s))),v.pres={order:s,pileV:2,pile:Math.max(0,Math.min(Tn(s),Math.floor(o))),briefe:Math.max(0,Math.floor(Number(n.briefe)||0)),earned:Math.max(0,Math.floor(Number(n.earned)||0)),perks:r,due:Math.max(0,Math.floor(Number(n.due)||0)),fresh:!!n.fresh,bonus:Math.max(0,Math.floor(Number(n.bonus)||0))};let l=f=>e.tempoV===2?f||1:h0(f);v.tempoV=2,v.stockV=2,v.stations=Array.isArray(e.stations)?e.stations:[];for(let f of v.stations)f.lvl=Math.min(l(f.lvl),ci),f.auto&&!f.cap&&(f.cap=1),f.auto&&(e.stockV!==2&&(f.cap=u0(f.cap)),f.cap=Math.min(f.cap,ji),f.stock=i1(f.stock??Wt(f.cap),f.cap));let c=Ls();for(let f of v.stations)f.auto&&(f.cap=c);if(v.stations.some(f=>f.auto))for(let f of v.stations)f.auto||(f.auto=!0,f.cap=c,f.stock=Wt(c));delete v.night,delete v.nightV,v.sand=Array.isArray(e.sand)?e.sand:[];for(let f of v.sand)f.lvl=Math.max(1,Math.min(f.lvl||1,f0)),f.tier=Math.max(0,Math.min(f.tier||0,bn.length-1));v.sandShelf=Array.isArray(e.sandShelf)?e.sandShelf.filter(f=>f&&f.v>0).slice(0,Zi):[],v.varnish=Array.isArray(e.varnish)?e.varnish:[];for(let f of v.varnish)f.lvl=Math.max(1,Math.min(l(f.lvl),m0)),f.tier=Math.max(0,Math.min(f.tier||0,qt.length-1));let h=Ri();for(let f of v.varnish)f.tier=h;v.shelf=Array.isArray(e.shelf)?e.shelf.filter(f=>f&&f.v>0).slice(0,Zi):[];let u=e.press;v.press=u&&typeof u=="object"?{lvl:Math.max(1,Math.min(Math.floor(l(u.lvl))||1,hr)),tier:Math.max(0,Math.min(Math.floor(u.tier)||0,$t.length-1)),busy:!!u.busy&&u.val>0,left:Math.max(0,Number(u.left)||0),dur:Math.max(.1,Number(u.dur)||1),val:Math.max(0,Number(u.val)||0)}:null;let d=e.silo||{},p=Math.max(0,Math.min(In,Number(d.n)||0));v.silo={n:p,v:p>0?Math.max(0,Number(d.v)||0):0,w:lt.find(f=>f.id===d.w)?d.w:"pine"},(!Array.isArray(v.woods)||!v.woods.length)&&(v.woods=["pine"]),v.woods=v.woods.filter(f=>lt.some(m=>m.id===f)),v.woods.length||(v.woods=["pine"]);let g=v.woods.reduce((f,m)=>Math.max(f,lt.findIndex(_=>_.id===m)),0);for(let f=0;f<=g;f++)v.woods.includes(lt[f].id)||v.woods.push(lt[f].id);return lt.find(f=>f.id===v.wood)||(v.wood="pine"),!0}catch(i){return console.warn("save corrupt, starting fresh",i),!1}}function Xn(){v.lastSeen=Date.now(),at.setItem(Zd,JSON.stringify(v))}function C0(){at.removeItem(Zd);for(let i of Object.keys(v))delete v[i];Object.assign(v,Mc())}var Kd=i=>wi.find(e=>e.id===i);var Sn=(i,e)=>i==="width"?Nd(e??v.up.tool):i==="power"?Jm(e??v.up.tool):Kd(i).eff(e??v.up[i]),jn=(i,e=v.up[i])=>Math.ceil(Kd(i).cost(e)),va=i=>v.up[i]>=Kd(i).max,As=i=>da.ids.includes(i)&&v.up[i]+1>=da.lvl&&!v.woods.includes(da.wood),Ye=(i=v.wood)=>lt.find(e=>e.id===i),Ao=(i=v.wood)=>lt.findIndex(e=>e.id===i),t1=()=>v.woods.reduce((i,e)=>Math.max(i,Ao(e)),0),gr=i=>To.find(e=>e.id===i),ui=i=>v.pres.perks[i]||0,mr=(i,e=ui(i))=>gr(i).eff(e),bc=i=>gr(i).cost(ui(i)),Sc=i=>ui(i)>=gr(i).max,Ec=i=>ui(i)>0?gr(i).cost(ui(i)-1):0,qn=()=>g0(v.pres.order,t1())+(v.pres.bonus||0),Ro=()=>mr("tools"),Rs=()=>d0+mr("night");function P0(){let i=v,e=Mc(),t=i.pres,n=t.order+1,s=lt.slice(0,1+Math.min(lt.length-1,mr("trader"))).map(a=>a.id),r={...e,level:i.level,xp:i.xp,pieces:i.pieces,shapes:i.shapes,finds:i.finds,stats:{...i.stats,totalAll:(i.stats.totalAll||0)+i.total},flags:i.flags,daily:i.daily,settings:i.settings,lastCust:i.lastCust,goalLog:i.goalLog||[],woods:s,wood:s[s.length-1],coins:mr("capital"),pres:{...t,order:n,pile:Tn(n),due:0,fresh:!0,bonus:0}};for(let a of Object.keys(v))delete v[a];Object.assign(v,r)}var _a=()=>ar.filter(i=>i.items.every(e=>(v.finds[e.id]||0)>0)).length,n1=()=>_a()*or,ya=()=>bi.filter(i=>(v.finds[i.id]||0)>0).length;function kn(i,e,t=Ye()){return t0*t.value*i.mult*(e?e.mult:1)*(1+n1())*mr("worth")}function i1(i,e){return Math.max(0,Math.min(Wt(e),Math.floor(Number(i)||0)))}var Cs=i=>!i.busy&&(!i.auto||!(i.stock>0)),Ai=()=>v.stations.filter(i=>i.auto).length,Dn=()=>xs[Math.min(xs.length-1,Math.max(0,v.pres.order-1))],Ps=()=>v.sand.reduce((i,e)=>Math.max(i,e.tier||0),0),Ri=()=>v.varnish.reduce((i,e)=>Math.max(i,e.tier||0),0),Ls=()=>v.stations.reduce((i,e)=>e.auto?Math.max(i,e.cap||1):i,1),xa=()=>Mt.filter(i=>i.level<=v.level),wa=()=>a0(v.level);var Jd=i=>i.sp&&sr[i.sp]||Ye(i.wood)||Ye(),Is=3.2,Ci=1,Qd=5.4,Yn=.82,ut=1.8,Tc=.85,L0=.95,Ma=1.35,es=.42,ba=.36,I0=[[.4,.2,.26],[.36,.16,.3],[.5,.08,.36],[.46,.18,.34]],ep=14,vr=.32,Co=1.3,k0=2.7,s1=.25,r1=.85,_r=90,D0=2.4,N0=.85,B0=1.2;function a1(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#3a3633",e.fillRect(0,0,128,64);for(let n=0;n<220;n++)e.fillStyle=`rgba(255, 255, 255, ${Math.random()*.05})`,e.fillRect(Math.random()*128,Math.random()*64,2,2);e.fillStyle="#5a544e",e.fillRect(56,0,16,64),e.fillStyle="rgba(0, 0, 0, 0.35)",e.fillRect(72,0,4,64);let t=new Vt(i);return t.colorSpace=ht,t.wrapS=t.wrapT=Pn,t.repeat.set(_r/B0,1),t.anisotropy=4,t}var Ac=i=>i.length===3?i.slice(1):i;function np(i,e,t,n,s={},r=0){let a=s.perRow||(i<=1?4:8),o=s.open||{},l=(d,p,g,f,m)=>{for(let _=0;_<g;_++)d.push({w:m,kind:(o[p]?_===0?"g":"h":"m")+p,i:f+_})},c=[];for(let d=0;d<e;d++)c.push({w:1,kind:"st",i:d});l(c,"st",+s.st||0,e,1);let h=[];for(let d=0;d<r;d++)h.push({w:Tc,kind:"sd",i:d});l(h,"sd",+s.sd||0,r,Tc);for(let d=0;d<t;d++)h.push({w:Tc,kind:"vn",i:d});l(h,"vn",+s.vn||0,t,Tc),n?h.push({w:L0,kind:"pr",i:0}):l(h,"pr",s.pr?1:0,0,L0);let u=[];for(let d=0;d<c.length;d+=a)u.push(c.slice(d,d+a));if(h.length){let d=f=>f.reduce((m,_)=>m+_.w,0),p=d(h),g=u[u.length-1];if(g&&d(g)+p<=a+.01)u[u.length-1]=g.concat(h);else{let f=[];for(let m of h)f.length&&d(f)+m.w>a+.5&&(u.push(f),f=[]),f.push(m);u.push(f)}}return u}var Rc=new gs,U0=new Jt(new M(0,1,0),-nt);function o1(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,31);return t.addColorStop(0,"rgba(60, 35, 15, 0.55)"),t.addColorStop(.6,"rgba(60, 35, 15, 0.3)"),t.addColorStop(1,"rgba(60, 35, 15, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Vt(i)}function l1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="rgba(255, 250, 235, 0.35)",e.strokeStyle="rgba(255, 255, 255, 0.95)",e.lineWidth=7,e.setLineDash([16,11]),e.beginPath(),e.roundRect(8,8,112,112,18),e.fill(),e.stroke();let t=new Vt(i);return t.colorSpace=ht,t}var Cc=new oe,Nn=new M,TM=new M,rn=new M,Sa=new M,tp=new xe;function tn(i,e=.6,t=.2){return new Je({color:i,roughness:e,metalness:t})}var Pc=class{constructor(e,t){this.stage=e,this.fx=t,this.group=new Xe,e.scene.add(this.group),this.machines=[],this.rects=[],this.slots=[],this.visible=!1,this.geoCache=new Map;let n=e.materials;this.mat={iron:n.iron,steel:n.steel,brass:n.brass,body:Ji(tn("#3f6f8f",.45,.35)),accent:n.accent,green:n.green,panel:n.panel,slot:n.slot,hazard:mc(),shelf:tn("#6b4528",.8,0),bracket:tn("#2a1c12",.6,.3)},this.geo={bed:mt(2.9,.18,.42,.04,1),leg:mt(.28,.42,.42,.04,1),head:mt(.6,.95,.62,.07,1),tail:mt(.42,.62,.5,.06,1),wheel:new gn(.13,.022,6,18).rotateY(Math.PI/2),hub:new Te(.035,.035,.08,8).rotateZ(Math.PI/2),spoke:new Ue(.02,.26,.02),knob:new Dt(.04,8,6),button:new Te(.055,.055,.04,12).rotateX(Math.PI/2),band:new Ue(1,1,.012),gauge:new Te(.085,.085,.04,16).rotateX(Math.PI/2),motor:new Te(.17,.17,.34,14).rotateX(Math.PI/2),plate:new Ue(.34,.16,.02),center:new jt(.09,.2,10),blank:new Ue(1,1,1),log:new Te(.5,.5,1,18).rotateZ(-Math.PI/2),tool:new jt(.06,.34,8),lamp:new Dt(.09,10,8),arrow:new jt(.22,.38,4)},this.mat.booth=Ji(tn("#b0421f",.55,.15)),this.mat.boothIn=tn("#f3e2c4",.9,0),this.geo.bBase=mt(2.5,.22,.7,.04,1),this.geo.bBack=new Ue(2.5,1.55,.08),this.geo.bSide=mt(.1,1.55,.7,.03,1),this.geo.bRoof=mt(2.6,.12,.78,.04,1),this.geo.rail=new Ue(2.2,.06,.06),this.geo.gun=mt(.22,.2,.2,.04,1),this.geo.nozzle=new Te(.035,.05,.14,8),this.geo.mist=new jt(.2,.42,12,1,!0),this.geo.post=mt(.12,.55,.12,.03,1),this.geo.can=new Te(.13,.13,.26,12),this.booths=[],this.mat.sander=Ji(tn("#3f8f5a",.55,.15)),this.mat.sanderIn=tn("#dfe8d6",.9,0),this.mat.pad=tn("#2b2a28",.9,0),this.geo.sPost=mt(.12,1.6,.12,.03,1),this.geo.sHead=mt(.34,.24,.3,.05,1),this.geo.sPad=new Te(.2,.2,.07,14),this.geo.sRod=new Ue(.06,.3,.06);let s=r=>{let a=r.clone();return a.depthTest=!1,a};this.mat.sHeadTop=s(this.mat.sander),this.mat.sRodTop=s(this.mat.steel),this.mat.sPadTop=s(this.mat.pad),this.geo.sDuct=new Te(.13,.13,.5,10),this.geo.dust=new Dt(.3,10,6),this.sanders=[],this.pr=null,this.chips=[],this.chipT=0,this.geo.chip=new Ue(.11,.05,.08),e.renderer.localClippingEnabled=!0,this.stands=[],this.marks=[],this.holos={},this.holoMat=new Je({color:"#2f8cff",emissive:"#0a4fc0",emissiveIntensity:.6,roughness:.5,metalness:0,transparent:!0,opacity:.6,depthWrite:!1}),this._items=[],this.backZ=-6,this.beltZ=-3,this.beltItems=[],this._buildBelt(),this.group.visible=!1}_booth(e){let t=new Xe,{iron:n,steel:s,booth:r,boothIn:a,brass:o}=this.mat,l=this.geo,c=new X(l.bBase,n);c.position.y=.11;let h=new X(l.bBack,a);h.position.set(0,.95,-.31);let u=new X(l.bSide,r);u.position.set(-1.2,.95,0);let d=u.clone();d.position.x=1.2;let p=new X(l.bRoof,r);p.position.set(0,1.77,0);let g=new X(l.post,n);g.position.set(-ut/2-.12,.5,0);let f=g.clone();f.position.x=ut/2+.12;let m=new X(l.center,s);m.rotation.z=-Math.PI/2,m.position.set(-ut/2-.02,Yn,0);let _=m.clone();_.rotation.z=Math.PI/2,_.position.x=ut/2+.02;let y=new X(l.rail,s);y.position.set(0,1.55,.05);let x=new Jt,w=new Jt,T=fr({cut:1,clip:[x]}),b=fr({cut:1,clip:[w]}),L=T.material,I=b.material,D=new X(new st,L),O=new X(new st,I);D.position.y=O.position.y=Yn;let G=new Xe,U=new X(l.gun,s),V=new X(l.nozzle,o);V.position.y=-.16;let z=new Gt({color:"#d9963f",transparent:!0,opacity:.35,depthWrite:!1,side:Vn,fog:!1}),K=new X(l.mist,z);K.position.y=-.44,G.add(U,V,K),G.position.set(-ut/2,1.42,.05);let Q=new Gt({color:"#d9963f",fog:!1}),ee=new X(l.lamp,Q);ee.position.set(.9,1.92,.15);let te=tn("#d9963f",.35,.3),ge=new X(l.can,te);return ge.position.set(-.95,.35,.22),t.add(c,h,u,d,p,g,f,m,_,y,D,O,G,ee,ge),this._details(t,"booth"),Wn(t,[D,O,G,ee,ge]),this.group.add(t),{g:t,raw:D,wet:O,rawWood:T,wetWood:b,clipRaw:x,clipWet:w,gun:G,mist:K,mistMat:z,lampMat:Q,canMat:te,key:"",tier:-1,spin:e*.9,pop:0,front:-ut/2}}_sander(e){let t=new Xe,{iron:n,steel:s,sander:r,sanderIn:a}=this.mat,o=this.geo,l=new X(o.bBase,n);l.position.y=.11;let c=new X(o.bBack,a);c.position.set(0,.95,-.31);let h=new X(o.sPost,r);h.position.set(-1.2,.95,.2);let u=h.clone();u.position.x=1.2;let d=h.clone();d.position.z=-.25;let p=u.clone();p.position.z=-.25;let g=new X(o.bRoof,r);g.position.set(0,1.77,0);let f=new X(o.sDuct,s);f.position.set(.75,2.05,-.15);let m=new X(o.post,n);m.position.set(-ut/2-.12,.5,0);let _=m.clone();_.position.x=ut/2+.12;let y=new X(o.center,s);y.rotation.z=-Math.PI/2,y.position.set(-ut/2-.02,Yn,0);let x=y.clone();x.rotation.z=Math.PI/2,x.position.x=ut/2+.02;let w=new X(o.rail,s);w.position.set(0,1.55,.05);let T=new Jt,b=new Jt,L=fr({cut:1,clip:[T]}),I=fr({cut:1,clip:[b]}),D=L.material,O=I.material,G=new X(new st,D),U=new X(new st,O);G.position.y=U.position.y=Yn;let V=new Xe,z=new X(o.sHead,this.mat.sHeadTop),K=new X(o.sRod,this.mat.sRodTop);K.position.y=-.24;let Q=new X(o.sPad,this.mat.sPadTop);Q.position.y=-.4,K.renderOrder=10,Q.renderOrder=11,z.renderOrder=12;let ee=new Gt({color:"#f3e2c4",transparent:!0,opacity:.3,depthWrite:!1,fog:!1}),te=new X(o.dust,ee);te.scale.set(1,.45,.8),te.position.y=-.48,V.add(z,K,Q,te),V.position.set(-ut/2,1.42,.05);let ge=new Gt({color:"#e0ad72",fog:!1}),me=new X(o.lamp,ge);me.position.set(-.9,1.92,.15);let ie=tn("#e0ad72",.95,0),ue=new X(new Ue(.34,.08,.26),ie);return ue.position.set(-.95,.26,.22),t.add(l,c,h,u,d,p,g,f,m,_,y,x,w,G,U,V,me,ue),this._details(t,"sander"),Wn(t,[G,U,V,me,ue]),this.group.add(t),{g:t,raw:G,wet:U,rawWood:L,wetWood:I,clipRaw:T,clipWet:b,gun:V,pad:Q,mist:te,mistMat:ee,lampMat:ge,canMat:ie,key:"",tier:-1,spin:e*.9,pop:0,dustT:0}}_press(){let e=new Xe,{iron:t,steel:n,brass:s}=this.mat,r=Ji(tn("#4f7a5a",.5,.3)),a=new X(mt(2.6,.16,.72,.04,1),t);a.position.y=.08;let o=-.78,l=new Ue(.07,.3,.07),c=[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].map(([be,ye])=>{let C=new X(l,t);return C.position.set(o+be,.3,ye),C}),h=new X(new Te(.42,.12,.26,16),n);h.position.set(o,es-.13,0);let u=new Je({color:"#cfe8f0",roughness:.1,metalness:.1,transparent:!0,opacity:.28,depthWrite:!1}),d=new X(new Te(.43,.43,Ma,18,1,!0),u);d.position.set(o,es+Ma/2,0);let p=new Te(.45,.45,.06,18),g=new X(p,r);g.position.set(o,es,0);let f=g.clone();f.position.y=es+Ma;let m=new X(new jt(.47,.3,18),r);m.position.set(o,es+Ma+.17,0);let _=tn("#d9a45a",.9,0),y=new X(new Te(.4,.4,1,18),_);y.position.set(o,es,0),y.scale.y=.001;let x=new X(new Ue(.5,.06,.16),n);x.position.set(o+.42,es-.2,0),x.rotation.z=-.35;let w=.32,T=mt(.12,1.5,.16,.03,1),b=new X(T,r);b.position.set(w-.42,.91,0);let L=b.clone();L.position.x=w+.42;let I=new X(mt(1.06,.22,.34,.05,1),r);I.position.set(w,1.72,0);let D=new X(new Te(.13,.13,.32,12),n);D.position.set(w,1.95,0);let O=new X(new Te(.06,.06,1,10),n),G=tn("#e2632f",.45,.25),U=new X(new Ue(.62,.14,.4),G),V=new X(mt(.72,.2,.44,.04,1),t);V.position.set(w,ba-.1,0);let z=tn("#d9a45a",.85,0),K=new X(new Ue(1,1,1),z),Q=new X(new Ue(.5,.06,.46),n);Q.position.set(1.02,.2,0);let ee=tn("#8a5a32",.7,0),te=[0,1,2].map(()=>new X(this.geo.blank,ee)),ge=new X(this.geo.blank,ee),me=new Gt({color:"#7dff9a",fog:!1}),ie=new X(this.geo.lamp,me);ie.position.set(w+.38,1.9,.12);let ue=new X(this.geo.plate,s);ue.position.set(w,1.72,.18),e.add(a,...c,h,d,g,f,m,y,x,b,L,I,D,O,U,V,K,Q,...te,ge,ie,ue);let we=new X(this.geo.band,this.mat.hazard);return we.scale.set(.68,.08,1),we.position.set(w,ba-.1,.225),e.add(we),Ss(e,n,[[w-.44,1.72],[w+.44,1.72]],.17,.03),Wn(e,[d,y,O,U,K,...te,ge,ie]),this.group.add(e),{g:e,fill:y,fillMat:_,rod:O,ram:U,block:K,blockMat:z,pile:te,drop:ge,prodMat:ee,lampMat:me,px:w,sx:o,key:"",tier:-1,wood:"",pop:0,dropT:1,prodPop:0}}_details(e,t){let{steel:n,accent:s,green:r,panel:a,slot:o,hazard:l,iron:c}=this.mat,h=this.geo,u=(d,p,g,f,m,_=1,y=1,x=1)=>{let w=new X(d,p);return w.position.set(g,f,m),w.scale.set(_,y,x),e.add(w),w};if(t==="lathe"){u(h.button,s,-1.32,1.1,.32),u(h.button,r,-1.12,1.1,.32,.7,.7,1),Ss(e,n,[[-1.46,1.3],[-.98,1.3],[-1.46,.5],[-.98,.5]],.31,.025),u(h.motor,c,-1.22,.62,-.42),u(h.wheel,n,1.53,.76,0),u(h.hub,n,1.51,.76,0);for(let d=0;d<3;d++)u(h.spoke,n,1.53,.76,0).rotation.x=d/3*Math.PI;u(h.knob,s,1.6,.89,0);for(let d of[-1.2,1.2])u(h.band,l,d,.2,.216,.24,.1,1)}else u(h.band,l,0,.11,.356,2.3,.1,1),Ss(e,n,[[-1.16,.11],[1.16,.11]],.35,.03),t==="booth"?(u(h.gauge,o,1.2,1.25,.37),u(h.gauge,a,1.2,1.25,.39,.8,.8,.5)):(u(mt(.2,.26,.1,.03,1),a,-1.2,1.1,.3),u(h.button,s,-1.2,1.12,.36,.8,.8,1))}_machine(e){let t=new Xe,{iron:n,steel:s,brass:r,body:a}=this.mat,o=this.geo,l=new X(o.bed,n);l.position.y=.33;let c=new X(o.leg,n);c.position.set(-1.2,.21,0);let h=c.clone();h.position.x=1.2;let u=new X(o.head,a);u.position.set(-1.22,.9,0);let d=new X(o.plate,r);d.position.set(-1.22,.7,.32);let p=new X(o.tail,a);p.position.set(1.28,.73,0);let g=new X(o.center,s);g.rotation.z=-Math.PI/2,g.position.set(-ut/2-.08,Yn,0);let f=g.clone();f.rotation.z=Math.PI/2,f.position.x=ut/2+.08;let m=fr({cut:1}),_=fr({cut:0}),y=m.material,x=_.material,w=new X(new st,y);w.position.set(0,Yn,0);let T=new X(o.log,x);T.position.y=Yn;let b=new X(o.tool,s),L=new Gt({color:"#ffd23f",fog:!1}),I=new X(o.lamp,L);I.position.set(-1.22,1.45,.12);let D=new Gt({color:"#ffd23f",fog:!1,transparent:!0}),O=new X(o.arrow,D);return O.rotation.z=Math.PI,O.rotation.y=Math.PI/4,O.position.set(0,2,0),t.add(l,c,h,u,d,p,g,f,w,T,b,I,O),this._details(t,"lathe"),Wn(t,[w,T,b,I,O]),this.group.add(t),{g:t,turned:w,blank:T,tool:b,lamp:I,lampMat:L,arrow:O,arrowMat:D,wood:m,blankWood:_,key:"",radius:.4,k:1,spin:e*1.3,pop:0}}_turnedGeo(e){let t=this.geoCache.get(e.id);if(t)return t;let n=ut/e.len,s=[],r=34;for(let a=0;a<=r;a++){let o=a/r,l=e.profile(o);l>=Mn&&(l=1),s.push(new oe(Math.max(.02,l*n),o*ut-ut/2))}return s.unshift(new oe(0,s[0].y)),s.push(new oe(0,s[s.length-1].y)),t=new Xi(s,18),t.rotateZ(-Math.PI/2),this.geoCache.set(e.id,t),t}layout(e,t,n,s=!1,r={},a=0){let o=this.stage,l=o.vw,c=o.vh,h=np(l/c,t,n,s,r,a),u=[l,c,e.top,e.shelfTop,e.topSide,e.cutX,e.left,e.right,e.bottom,e.bench?e.bench.left:"",o.camDistTarget.toFixed(2),Math.round(o.offTX),Math.round(o.offTY),h.map(f=>f.map(m=>m.kind+m.i).join(",")).join("|")].join(";");u!==this._key&&(this._key=u,this._computeLayout(h,e));let d=this._items;for(let f of d)f.m=f.kind==="st"?this.machines[f.i]:f.kind==="sd"?this.sanders[f.i]:f.kind==="vn"?this.booths[f.i]:f.kind==="pr"?this.pr:null;let p=0,g=0;for(let f of d)if(f.m){let m=f.s*(f.w<1?.95:1);for(f.m.g.visible=!0,f.m.g.position.set(f.x,nt+Ci*f.s,f.z),f.m.g.rotation.set(0,0,0),f.m.g.scale.setScalar(m*(1+f.m.pop*.18)),f.m.scale=m;this.stands.length<=p;)this.stands.push(this._stand());let _=this.stands[p++];_.visible=!0,_.position.set(f.x,nt,f.z),_.scale.set(f.s*f.w,f.s,f.s)}else{if(f.kind[0]!=="g")continue;for(;this.marks.length<=g;)this.marks.push(this._mark());let m=this.marks[g++];m.visible=!0,m.position.set(f.x,nt+.02,f.z),m.scale.set(f.s*f.w*Is*1.02,1,f.s*Qd*.62);let _=this._holo(f.kind,f.i);_.used=!0,_.g.visible=_.stand.visible=!0,_.g.position.set(f.x,nt+Ci*f.s,f.z),_.g.scale.setScalar(f.s*(f.w<1?.95:1)),_.stand.position.set(f.x,nt,f.z),_.stand.scale.set(f.s*f.w,f.s,f.s)}for(let f of Object.values(this.holos))f.used||(f.g.visible=f.stand.visible=!1),f.used=!1;for(let f=p;f<this.stands.length;f++)this.stands[f].visible=!1;for(let f=g;f<this.marks.length;f++)this.marks[f].visible=!1;for(let f of this.machines)d.some(m=>m.m===f)||(f.g.visible=!1);for(let f of this.booths)d.some(m=>m.m===f)||(f.g.visible=!1);for(let f of this.sanders)d.some(m=>m.m===f)||(f.g.visible=!1);return this._project(),d.length>0}_computeLayout(e,t){let{items:n}=this.solve(e,t);this._items=n,this.beltZ=this.frame.beltZ,this.belt.position.set(0,nt,this.beltZ),this.backZ=this.frame.pileZ}_frame(e,t,n){let s=this.stage.vw,r=this.stage.vh,a=`${s}x${r}`;if(this.frame&&this.frame.key===a&&!e.settle)return this.frame;let o=(e.left+s-e.right)/2,l=(p,g)=>(Cc.set(o/s*2-1,-(p/r)*2+1),Rc.setFromCamera(Cc,t),Rc.ray.intersectPlane(U0,Nn)?Nn.z:g),c=Math.min(n(0,1.4,-.9).y,n(0,1.2,-.4).y,n(0,Es+.1,pr).y),h=Math.min(l(c-4,-2.5),-2.5),u=e.topSide??e.shelfTop??e.top,d=Math.min(l(u+ep,h-k0-4),h-k0-4);return this.frame={key:a,z0:h,beltZ:h+s1,zRows:h-r1,pileZ:d},this.frame}solve(e,t){let n=this.stage,s=n.settledCamera(),r=n.vw,a=n.vh,o=(L,I,D)=>(rn.set(L,I,D).project(s),{x:(rn.x*.5+.5)*r,y:(-rn.y*.5+.5)*a}),l=t.bench,c=l?(l.left+l.right)/2:(t.left+r-t.right)/2,h=-6,u=0;l&&(Cc.set(c/r*2-1,-((l.bottom-6)/a)*2+1),Rc.setFromCamera(Cc,s),h=-2.5,Rc.ray.intersectPlane(U0,Nn)&&(h=Nn.z,u=Nn.x));let d=this._frame(t,s,o);l||(h=d.z0);let p=(l?l.top:t.shelfTop??t.top)+ep,g=!l&&t.cutX!=null&&t.topSide!=null?t.cutX-8:null,f=g!=null?t.topSide+ep:p,m=l?l.left:t.left+6,_=l?l.right:r-t.right-6,y=l?h:d.zRows,x=d.pileZ+.3,w=L=>{let I=[],D=Qd*L;for(let O=0;O<e.length;O++){let G=y-D*(O+.5);if(!l&&G-D*.32<x)return null;let U=e[O].reduce((me,ie)=>me+ie.w,0),V=Is*L*1.12,z=o(u,nt,G),K=o(u+1,nt,G),Q=me=>{let ie=u+(me-z.x)/(K.x-z.x),ue=ie-U*V/2;return{xr:ie,x:ue,a:o(ue,nt,G+D*.3),b:o(ue+U*V,nt,G+D*.3),top:o(ie,nt+(Ci+2.15)*L,G).y}},ee=Q(c);if(ee.top<p&&(g==null||(ee=Q((m+g)/2),ee.top<f||ee.b.x>g)))return null;let te=ee.xr,ge=ee.x;if(ee.a.x<m||ee.b.x>_)return null;for(let me of e[O])I.push({kind:me.kind,i:me.i,w:me.w,s:L,x:ge+me.w*V/2,z:G,h:Ac(me.kind)==="vn"||Ac(me.kind)==="sd"?1.95:Ac(me.kind)==="pr"?2.15:1.55}),ge+=me.w*V}return I},T=[];if(e.length){let L=.12,I=1.15;if(w(I))T=w(I);else{for(let D=0;D<16;D++){let O=(L+I)/2;w(O)?L=O:I=O}T=w(L)||[]}}let b=0;if(T.length){let L=T[0],I=Is*L.s*1.12/2;b=o(L.x+I,nt,L.z).x-o(L.x-I,nt,L.z).x}return{items:T,z0:h,px:b}}_project(){let e=this.stage,t=e.camera;t.updateMatrixWorld();let n=e.vw,s=e.vh,r=(a,o,l)=>(rn.set(a,o,l).project(t),[(rn.x*.5+.5)*n,(-rn.y*.5+.5)*s]);this.slots.length=0,this.rects.length=0;for(let a of this._items){let o=a.w*Is*a.s/2,l=nt+(Ci+a.h)*a.s,[c,h]=r(a.x-o,nt+Ci*a.s,a.z),[u]=r(a.x+o,nt+Ci*a.s,a.z),[d,p]=r(a.x,l,a.z),[,g]=r(a.x,nt,a.z+Qd*a.s*.4),[f,m]=r(a.x,nt+(Ci+a.h*.45)*a.s,a.z),_={kind:a.kind,i:a.i,x:c,y:p,w:Math.max(10,u-c),h:Math.max(10,Math.max(g,h)-p),cx:d,top:p,mx:f,my:m};this.slots.push(_),a.kind==="st"&&this.rects.push({i:a.i,x:_.x,y:_.y,w:_.w,h:_.h})}}_stand(){if(!this._standTpl){let t=new Xe,n=tn("#c48a52",.75,0),s=tn("#8a5a32",.8,0),r=new X(mt(Is*1.02,.16,1.35,.04,1),n);r.position.y=Ci-.08,t.add(r);let a=new Ue(.16,Ci-.16,.16);for(let c of[-1,1])for(let h of[-1,1]){let u=new X(a,s);u.position.set(c*(Is*.5-.18),(Ci-.16)/2,h*.5),t.add(u)}let o=new X(mt(Is*.9,.08,1,.03,1),s);o.position.y=.22,t.add(o);let l=new X(new mn(Is*1.25,1.7),new Gt({map:o1(),transparent:!0,depthWrite:!1,opacity:.55}));l.rotation.x=-Math.PI/2,l.position.y=.015,t.add(l),this._standTpl=Wn(t,[l])}let e=this._standTpl.clone();return this.group.add(e),e}_holo(e,t=0){let n=Ac(e),s=n+t,r=this.holos[s];if(r)return r;let a=n==="st"?this._machine(0):n==="sd"?this._sander(0):n==="vn"?this._booth(0):this._press(),o=this._stand();for(let l of[a.g,o])l.traverse(c=>{c.isMesh&&(c.material=Array.isArray(c.material)?c.material.map(()=>this.holoMat):this.holoMat,c.castShadow=c.receiveShadow=!1,c.renderOrder=2)});a.arrow&&(a.arrow.visible=!1),a.blank&&(a.blank.visible=!1),a.tool&&(a.tool.visible=!1),a.raw&&(a.raw.visible=a.wet.visible=!1),a.gun&&(a.gun.visible=!1);for(let l of["fill","rod","ram","block","drop"])a[l]&&n==="pr"&&(a[l].visible=!1);if(n==="pr"&&a.pile)for(let l of a.pile)l.visible=!1;return r={g:a.g,stand:o,used:!1},this.holos[s]=r,r}_mark(){this._markMat||(this._markMat=new Gt({map:l1(),transparent:!0,depthWrite:!1,fog:!1}),this._markGeo=new mn(1,1),this._markGeo.rotateX(-Math.PI/2));let e=new X(this._markGeo,this._markMat);return this.group.add(e),e}slotAt(e,t){if(!this.visible)return null;for(let n of this.slots)if(e>=n.x&&e<=n.x+n.w&&t>=n.y-10&&t<=n.y+n.h)return n;return null}update(e,t,n,s,r=[],a=null,o=null,l={},c=[]){for(;this.machines.length<n.length;)this.machines.push(this._machine(this.machines.length));for(;this.sanders.length<c.length;)this.sanders.push(this._sander(this.sanders.length));for(;this.booths.length<r.length;)this.booths.push(this._booth(this.booths.length));a&&!this.pr&&(this.pr=this._press()),this.pr&&(this.pr.g.visible=!1);let h=this.layout(s,n.length,r.length,!!a,l,c.length);this.group.visible=h,this.visible=h,this._updateChips(e),this._updateBelt(e),h&&(this.holoMat.opacity=.55+Math.sin(t*3)*.12,a&&this.pr&&this.pr.g.visible&&this._updatePress(this.pr,a,o,e,t),n.forEach((u,d)=>{let p=this.machines[d];p.pop=Math.max(0,p.pop-e*3);let g=u.busy?`b|${u.shape}|${u.wood}`:Cs(u)?"idle":"wait";if(g!==p.key){let _=p.key.startsWith("b|");if(p.key=g,u.busy){let y=Mt.find(w=>w.id===u.shape)||Mt[0],x=Jd(u);p.turned.geometry=this._turnedGeo(y),p.radius=ut/y.len,p.k=y.len/ut,p.wood.setWood(x),p.wood.setScale(p.k),p.blankWood.setWood(x,p.wood)}else _&&(p.pop=1,this.fx.sparksAt(p.g.position,10,"#ffe7a0",1.6,2,.45),p.g.visible&&p.turned.geometry.attributes.position&&(p.turned.getWorldPosition(rn),this.toBelt(p.turned.geometry,p.wood.snapshot(),rn,p.scale||.5)))}let f=u.busy;if(p.turned.visible=f||p.pop>0,p.blank.visible=f,p.tool.visible=f,f){let _=Ie(1-u.left/Math.max(.01,u.dur),0,1),y=-ut/2+ut*_,x=ut/2-y,w=p.radius*2*ln;p.blank.scale.set(Math.max(.001,x),w,w),p.blank.position.x=y+x/2,p.blankWood.setScale(x*p.k,w*p.k,w*p.k,p.blank.position.x*p.k),p.blank.rotation.x=p.spin,p.tool.position.set(y,Yn-p.radius-.18+Math.sin(t*60+d)*.01,.22),p.spin+=e*14,p.turned.rotation.x=p.spin}let m=Cs(u);p.lampMat.color.set(f?u.auto?"#b69cff":"#7dff9a":m?t*2%1<.5?"#ffd23f":"#6a5420":"#b69cff"),p.arrow.visible=!1,m&&(p.arrow.position.y=2+Math.abs(Math.sin(t*4+d))*.35,p.arrow.rotation.y=Math.PI/4+t*1.5)}),c.forEach((u,d)=>this._updateSander(this.sanders[d],u,e,t,d)),r.forEach((u,d)=>this._updateBooth(this.booths[d],u,e,t,d)))}upgradeFx(e,t){let n=e==="st"?this.machines[t]:e==="sd"?this.sanders[t]:e==="vn"?this.booths[t]:this.pr;!n||!n.g.visible||(n.pop=1,this.fx.sparksAt(n.g.position,14,"#7dff9a",1.6,2,.45))}_updateBooth(e,t,n,s,r){e.pop=Math.max(0,e.pop-n*3);let a=qt[t.tier]||qt[0];e.tier!==t.tier&&(e.tier>=0&&(e.pop=1,this.fx.sparksAt(e.g.position,16,a.col,1.8,2,.5)),e.tier=t.tier,e.mistMat.color.set(a.col),e.lampMat.color.set(a.col),e.canMat.color.set(a.col),e.key="");let o=t.busy?`b|${t.shape}|${t.wood}|${t.sp||""}`:"idle";if(o!==e.key){let h=e.key.startsWith("b|");if(e.key=o,t.busy){let u=Mt.find(f=>f.id===t.shape)||Mt[0],d=Jd(t),p=this._turnedGeo(u);e.raw.geometry=p,e.wet.geometry=p;let g=u.len/ut;e.rawWood.setWood(d),e.rawWood.setScale(g),e.rawWood.uniforms.uShade.value.setRGB(1.04,1.03,1),e.wetWood.setWood(d,e.rawWood),e.wetWood.setScale(g),e.wetWood.uniforms.uShade.value.setScalar(.84).lerp(tp.set(a.col),a.tint*.6),e.wetWood.uniforms.uPolish.value=.35+a.gloss*.65,a.id==="gold"&&(e.wetWood.uniforms.uMetal.value=.55)}else h&&(e.pop=1,this.fx.sparksAt(e.g.position,12,a.col,1.6,2,.45),e.g.visible&&e.wet.geometry.attributes.position&&(e.wet.getWorldPosition(rn),this.toBelt(e.wet.geometry,e.wetWood.snapshot(),rn,e.scale||.5)))}let l=!!t.busy;e.raw.visible=l||e.pop>0,e.wet.visible=l||e.pop>0,e.mist.visible=l;let c=ut/2+.05;if(l){let h=Ie(1-t.left/Math.max(.01,t.dur),0,1);c=-ut/2+ut*h,e.spin+=n*3,e.mistMat.opacity=.25+Math.random()*.15,e.gun.position.x=c,e.gun.position.y=1.42+Math.sin(s*40+r)*.008}else e.gun.position.x+=(-ut/2-.1-e.gun.position.x)*Math.min(1,n*4);e.raw.rotation.x=e.wet.rotation.x=e.spin,e.g.updateMatrixWorld(),Sa.set(1,0,0).transformDirection(e.g.matrixWorld),e.g.localToWorld(Nn.set(c,Yn,0)),e.clipWet.setFromNormalAndCoplanarPoint(rn.copy(Sa).negate(),Nn),e.clipRaw.setFromNormalAndCoplanarPoint(Sa,Nn)}_updateSander(e,t,n,s,r){e.pop=Math.max(0,e.pop-n*3);let a=bn[t.tier]||bn[0];e.tier!==t.tier&&(e.tier>=0&&(e.pop=1,this.fx.sparksAt(e.g.position,16,a.col,1.8,2,.5)),e.tier=t.tier,e.lampMat.color.set(a.col),e.canMat.color.set(a.col),e.key="");let o=t.busy?`b|${t.shape}|${t.wood}|${t.sp||""}`:"idle";if(o!==e.key){let h=e.key.startsWith("b|");if(e.key=o,t.busy){let u=Mt.find(f=>f.id===t.shape)||Mt[0],d=Jd(t),p=this._turnedGeo(u);e.raw.geometry=p,e.wet.geometry=p;let g=u.len/ut;e.rawWood.setWood(d),e.rawWood.setScale(g),e.rawWood.uniforms.uShade.value.setRGB(.9,.88,.86),e.rawWood.uniforms.uRough.value=Math.min(1,d.rough+.25),e.wetWood.setWood(d,e.rawWood),e.wetWood.setScale(g),e.wetWood.uniforms.uShade.value.setScalar(1.04+t.tier*.015),e.wetWood.uniforms.uPolish.value=.1+t.tier*.08}else h&&(e.pop=1,this.fx.sparksAt(e.g.position,12,"#f3e2c4",1.4,1.5,.45),e.hopped?e.hopped=!1:e.g.visible&&e.wet.geometry.attributes.position&&(e.wet.getWorldPosition(rn),this.toBelt(e.wet.geometry,e.wetWood.snapshot(),rn,e.scale||.5)))}let l=!!t.busy;e.raw.visible=l||e.pop>0,e.wet.visible=l||e.pop>0,e.mist.visible=l;let c=ut/2+.05;if(l){let h=Ie(1-t.left/Math.max(.01,t.dur),0,1);c=-ut/2+ut*h,e.spin+=n*6,e.pad.rotation.y+=n*30,e.mistMat.opacity=.18+Math.random()*.16,e.mist.scale.set(.9+Math.random()*.3,.4+Math.random()*.15,.8),e.gun.position.x=c,e.gun.position.y=1.42+Math.sin(s*55+r)*.012,e.dustT-=n,e.dustT<=0&&e.g.visible&&(e.dustT=.18,e.g.localToWorld(Nn.set(c,Yn+.25,.1)),this.fx.sparksAt(Nn,2,"#f6e8cf",.8,-.4,.6))}else e.gun.position.x+=(-ut/2-.1-e.gun.position.x)*Math.min(1,n*4);e.raw.rotation.x=e.wet.rotation.x=e.spin,e.g.updateMatrixWorld(),Sa.set(1,0,0).transformDirection(e.g.matrixWorld),e.g.localToWorld(Nn.set(c,Yn,0)),e.clipWet.setFromNormalAndCoplanarPoint(rn.copy(Sa).negate(),Nn),e.clipRaw.setFromNormalAndCoplanarPoint(Sa,Nn)}_updatePress(e,t,n,s,r){e.pop=Math.max(0,e.pop-s*3);let a=$t[t.tier]||$t[0],o=I0[t.tier]||I0[0];e.tier!==t.tier&&(e.tier>=0&&(e.pop=1,this.fx.sparksAt(e.g.position,16,a.col,1.8,2,.5)),e.tier=t.tier,e.prodMat.color.set(a.col),e.pile.forEach((_,y)=>{_.scale.set(o[0],o[1],o[2]),_.position.set(1.02+(y===2?.02:0),.23+o[1]*(y+.5),y===1?.03:0),_.rotation.y=(y-1)*.12}),e.drop.scale.set(o[0],o[1],o[2]));let l=Ie((n?n.n:0)/In,0,1),c=Math.max(.001,Ma*l);if(e.fill.scale.y+=(c-e.fill.scale.y)*Math.min(1,s*6),e.fill.position.y=es+e.fill.scale.y/2,e.fill.visible=l>.002,n&&n.w!==e.wood){e.wood=n.w;let _=Ye(n.w)||Ye();e.fillMat.color.set(_.colA).lerp(tp.set(_.colB),.35)}let h=!!t.busy,u=h?Ie(1-t.left/Math.max(.01,t.dur),0,1):0,d=h?.4-.26*Math.min(1,u*1.15):0;e.block.visible=h,h&&(e.block.scale.set(.5,d,.34),e.block.position.set(e.px,ba+d/2,0),e.blockMat.color.set(e.fillMat.color).lerp(tp.set(a.col),u*u));let p=h?ba+d+.07+Math.sin(r*50)*.004:1.3;e.ram.position.set(e.px,e.ram.position.y+(p-e.ram.position.y)*Math.min(1,s*(h?30:5)),0);let f=Math.max(.05,1.8-e.ram.position.y);if(e.rod.scale.y=f,e.rod.position.set(e.px,e.ram.position.y+f/2,0),e.dropT=Math.min(1,e.dropT+s*2.2),e.drop.visible=e.dropT<1,e.drop.visible){let _=e.dropT;e.drop.position.set(e.px+(1.02-e.px)*_,ba+o[1]/2+Math.sin(_*Math.PI)*.3+(.23+o[1]*3-ba)*_,0),e.drop.rotation.z=-_*Math.PI*.5}let m=n&&n.n>=In-.5;e.lampMat.color.set(m?r*2%1<.5?"#ff4a3a":"#5a1a14":h?"#7dff9a":"#6a5420")}pressPop(e=!1){let t=this.pr;t&&(t.dropT=0,e?t.pop=1:this.visible&&t.g.visible&&this.fx.sparksAt(t.g.position,6,"#ffe7a0",1.2,1.6,.35))}chipsTo(e,t){let n=this.pr;if(!n||!this.visible||!n.g.visible)return;let s=performance.now();if(s-this.chipT<90)return;this.chipT=s;let r=new M,a=e>=0?this.machines[e]:null;a&&a.g.visible?a.g.localToWorld(r.set(0,Yn+.4,0)):this.stage.rig.localToWorld(r.set(ae(-1.5,1.5),.6,0));let o=n.g.localToWorld(new M(n.sx,es+Ma+.3,0)),l=(n.scale||.3)*1.2;for(let c=0;c<7;c++){let h=this.chips.find(u=>!u.on);if(!h){if(this.chips.length>=48)return;let u=new Je({color:"#d9a45a",roughness:.8,metalness:0}),d=new X(this.geo.chip,u);this.stage.scene.add(d),h={mesh:d,mat:u,a:new M,b:new M,c:new M,on:!1},this.chips.push(h)}h.on=!0,h.t=-c*.05,h.dur=.7+Math.random()*.25,h.a.copy(r).add(rn.set(ae(-.3,.3),ae(-.1,.2),ae(-.2,.2)).multiplyScalar(e>=0?l*2:1)),h.c.copy(o).add(rn.set(ae(-.1,.1),0,ae(-.1,.1)).multiplyScalar(l*2)),h.b.copy(h.a).lerp(h.c,.5),h.b.y=Math.max(h.a.y,h.c.y)+ae(.6,1.4)*(e>=0?l*3:1.5),h.spin=ae(8,18),h.mat.color.set(t[c%2]),h.mesh.scale.setScalar(e>=0?l:Math.max(l,.6)),h.mesh.visible=!1}}_updateChips(e){for(let t of this.chips){if(!t.on||(t.t+=e,t.t<0))continue;let n=t.t/t.dur;if(n>=1||!this.visible){t.on=!1,t.mesh.visible=!1,n>=1&&this.pr&&(this.pr.pop=Math.max(this.pr.pop,.12));continue}let s=1-n;t.mesh.visible=!0,t.mesh.position.set(s*s*t.a.x+2*s*n*t.b.x+n*n*t.c.x,s*s*t.a.y+2*s*n*t.b.y+n*n*t.c.y,s*s*t.a.z+2*s*n*t.b.z+n*n*t.c.z),t.mesh.rotation.x+=e*t.spin,t.mesh.rotation.y+=e*t.spin*.7}}_buildBelt(){let e=new Xe,t=new Xe,n=tn("#e2a419",.5,.35),s=tn("#4a4f55",.55,.45);for(let c of[-1,1]){let h=new X(new Ue(_r,.3,.14),n);h.position.set(0,vr-.04,c*(Co/2+.07)),t.add(h)}let r=new X(new Ue(_r,.22,Co),s);r.position.y=vr-.24,t.add(r);let a=new Ue(.18,Math.max(.05,vr-.3),.18);for(let c=-_r/2+1;vr>.6&&c<=_r/2;c+=3.6)for(let h of[-1,1]){let u=new X(a,s);u.position.set(c,(vr-.3)/2,h*(Co/2-.1)),t.add(u)}e.add(Wn(t)),this.beltTex=a1();let o=new X(new Ue(_r,.06,Co),new Je({map:this.beltTex,roughness:.9,metalness:0}));o.position.y=vr-.03,e.add(o);let l=new X(new mn(_r,Co+1.1),new Gt({color:"#3c2a1a",transparent:!0,opacity:.16,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.015,e.add(l),this.belt=e,this.stage.scene.add(e)}toBelt(e,t,n,s=1){let r=this._beltItem(e,t,n,s);r.ownMat=!0}_beltItem(e,t,n,s){let r=this.beltItems.find(o=>!o.on);r||(this.beltItems.length>=36?r=this.beltItems.reduce((o,l)=>o.t>l.t?o:l):(r={mesh:new X(e,t),a:new M,b:new M,c:new M},this.stage.scene.add(r.mesh),this.beltItems.push(r))),this._landNow(r),this._freeOwn(r),r.mesh.geometry=e,r.mesh.material=t,r.into=!1,r.s1=N0,r.unit=1,r.rx0=0,r.on=!0,r.t=0,r.dur=.55,r.s0=s,r.a.copy(n);let a=nt+vr+.32;return r.c.set(n.x+.6,a,this.beltZ),r.b.set((r.a.x+r.c.x)/2,Math.max(r.a.y,a)+1.6,(r.a.z+r.c.z)/2),r.spin=ae(-.3,.3),r.mesh.rotation.set(0,0,0),r.mesh.scale.setScalar(s),r.mesh.position.copy(n),r.mesh.visible=!0,r}_landNow(e){let t=e.onLand;e.onLand=null,t&&t()}_slot(e,t){let n=e==="sd"?this.sanders[t]:this.booths[t];return!this.visible||!n||!n.g.visible?null:(n.g.updateMatrixWorld(),{m:n,pos:n.raw.getWorldPosition(new M),s:n.scale||.5})}_aim(e,t,n){e.c.copy(t.pos),e.b.set((e.a.x+e.c.x)/2,Math.max(e.a.y,e.c.y)+1.6,(e.a.z+e.c.z)/2),e.s1=t.s,e.spin=0,e.into=!0,e.onLand=n}pieceToMachine(e,t,n,s,r,a,o,l){let c=this._slot(a,o);return c?(this._aim(this.pieceToBelt(e,t,n,s,r),c,l),!0):(e.dispose(),t.dispose(),!1)}hop(e,t,n){let s=this.sanders[e],r=this._slot("vn",t);if(!r||!s||!s.g.visible||!s.wet.geometry.attributes.position)return!1;s.wet.getWorldPosition(rn);let a=this._beltItem(s.wet.geometry,s.wetWood.snapshot(),rn,s.scale||.5);return a.ownMat=!0,this._aim(a,r,n),s.hopped=!0,!0}_freeOwn(e){e.own&&e.mesh.geometry.dispose(),(e.own||e.ownMat)&&e.mesh.material.dispose(),e.own=!1,e.ownMat=!1}pieceToBelt(e,t,n,s,r=0){let a=this._beltItem(e,t,n,s/ut);return a.own=!0,a.unit=ut/s,a.rx0=r,a.mesh.rotation.x=r,a.mesh.scale.setScalar(1),a}_updateBelt(e){this.beltTex.offset.x-=D0*e/B0,this.beltTex.offset.x<-1e3&&(this.beltTex.offset.x+=1e3);for(let t of this.beltItems){if(!t.on)continue;t.t+=e;let n=t.mesh;if(t.t<t.dur){let s=t.t/t.dur,r=1-s;n.position.set(r*r*t.a.x+2*r*s*t.b.x+s*s*t.c.x,r*r*t.a.y+2*r*s*t.b.y+s*s*t.c.y,r*r*t.a.z+2*r*s*t.b.z+s*s*t.c.z),n.scale.setScalar((t.s0+(t.s1-t.s0)*s)*t.unit),n.rotation.y=t.spin*s,n.rotation.x=t.rx0+s*Math.PI*2}else t.into?(t.on=!1,n.visible=!1,this._landNow(t),this._freeOwn(t)):(n.scale.setScalar(N0*t.unit),n.rotation.x=t.rx0,n.position.set(n.position.x+D0*e,t.c.y,this.beltZ),n.position.x>30&&(t.on=!1,n.visible=!1,this._freeOwn(t)))}}hit(e,t){if(!this.visible)return-1;for(let n=0;n<this.rects.length;n++){let s=this.rects[n];if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h)return s.i}return-1}};var Ea=1.5,ip=2,sp=-5.3,O0=34,c1=nt+Ea/2,h1=30,H0=.018,Lc=nt+3;function u1(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#f4ead8",t.fillRect(0,0,128,128);let n=128*ae(.38,.62),s=128*ae(.38,.62);for(let o=4;o<128*.95;o+=ae(5,9))t.strokeStyle=`rgba(120, 72, 34, ${ae(.22,.42)})`,t.lineWidth=ae(1.2,2.6),t.beginPath(),t.ellipse(n,s,o,o*ae(.92,1.05),ae(0,3),0,Math.PI*2),t.stroke();t.fillStyle="rgba(90, 50, 20, 0.55)",t.beginPath(),t.arc(n,s,2.5,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(70, 40, 18, 0.45)",t.lineWidth=1.4;for(let o=0;o<2;o++){let l=ae(0,Math.PI*2);t.beginPath(),t.moveTo(n+Math.cos(l)*6,s+Math.sin(l)*6),t.lineTo(n+Math.cos(l)*ae(26,44),s+Math.sin(l)*ae(26,44)),t.stroke()}t.globalAlpha=.08;for(let o=0;o<128;o+=3)t.fillStyle=o%6?"#000":"#fff",t.fillRect(0,o,128,1);let r=t.createRadialGradient(128/2,128/2,128*.3,128/2,128/2,128*.5);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(60,30,10,0.3)"),t.globalAlpha=1,t.fillStyle=r,t.fillRect(0,0,128,128),t.strokeStyle="rgba(52, 34, 22, 0.95)",t.lineWidth=128*.09,t.beginPath(),t.arc(128/2,128/2,128/2-128*.045,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(30, 18, 10, 0.6)",t.lineWidth=1.5,t.beginPath(),t.arc(128/2,128/2,128/2-128*.09,0,Math.PI*2),t.stroke();let a=new Vt(e);return a.colorSpace=ht,a.anisotropy=2,a}function d1(){let t=document.createElement("canvas");t.width=64,t.height=64;let n=t.getContext("2d");n.fillStyle="#d8d8d8",n.fillRect(0,0,64,64);for(let r=0;r<64;r+=ae(3,6)){n.fillStyle=`rgba(0, 0, 0, ${ae(.35,.65)})`;let a=0;for(;a<64;){let o=ae(8,26);n.fillRect(r+ae(-.8,.8),a,ae(1,2.2),o),a+=o+ae(1,5)}}let s=new Vt(t);return s.colorSpace=ht,s.wrapS=s.wrapT=Pn,s}var Ic=class{constructor(e){this.stage=e;let t=new Te(Ea/2,Ea/2,ip,12,1,!1);t.rotateX(Math.PI/2);let n=t.groups;t.clearGroups(),t.addGroup(n[0].start,n[0].count,0),t.addGroup(n[1].start,n[1].count,1);let s=d1();this.sideMat=new Je({color:"#7a5a40",map:s,bumpMap:s,bumpScale:6,roughness:.95,metalness:0}),this.endMat=new Je({color:"#f2d49c",map:u1(),roughness:.85,metalness:0});let r=[],a=Ea*1.01,o=Ea*.88;for(let p=0;p<2;p++){let g=0;for(let f=c1;f<h1;f+=o,g++){let m=(g+p)%2*a*.5;for(let _=-O0-m;_<O0;_+=a){let y=_+ae(-.06,.06),x=f+ae(-.05,.05);r.push({x:y,y:x,z:sp-ip/2-p*ip*.75+ae(-.3,.3),rz:Math.floor(ae(0,4))*Math.PI/2+ae(-.12,.12),rx:ae(-.1,.1),ry:ae(-.14,.14),s:ae(.84,1),tint:ae(.34,.55)*(p?.6:1),e:x+H0*y*y+ae(-.35,.35)-p*.25})}}}r.sort((p,g)=>p.e-g.e),this.items=r,this.e=r.map(p=>p.e);let l=new sa(t,[this.sideMat,this.endMat],r.length),c=new ze,h=new Ln,u=new Fn,d=new xe;r.forEach((p,g)=>{u.set(p.rx,p.ry,p.rz),h.setFromEuler(u),c.compose(new M(p.x,p.y,p.z),h,new M(p.s,p.s,1)),l.setMatrixAt(g,c),l.setColorAt(g,d.setScalar(p.tint)),p.m=c.clone()}),l.instanceMatrix.setUsage(tc),l.count=0,l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.updateMatrix(),e.scene.add(l),this.mesh=l,this.frac=1,this.shown=0,this.ready=!1,this._tmp=new ze,this._s=new M,this._p=new M,this._q=new Ln,this._ray=new gs,this._plane=new Jt(new M(0,0,1),-sp),this._hit=new M,this._ndc=new oe}setDepth(e){this._z!==e&&(this._z=e,this.mesh.position.z=e-sp,this.mesh.updateMatrix(),this._plane.constant=-e)}setWood(e){this.endMat.color.set(e.colA),e.bark?this.sideMat.color.set(e.bark[0]).lerp(new xe(e.bark[1]),.2):this.sideMat.color.set(e.colA).lerp(new xe(e.colB),.45)}set(e,t=!1){this.frac=Ie(e,0,1),t&&(this.ready=!1)}deliver(){this.shown=0,this.ready=!0,this.hold=!1}holdEmpty(){this.hold=!0,this.ready=!0,this.shown=0}_fullHeight(){let e=this.stage.camera,t=Lc+1;for(let[n,s]of[[-1,1],[1,1],[0,1]])this._ndc.set(n,s),this._ray.setFromCamera(this._ndc,e),this._ray.ray.intersectPlane(this._plane,this._hit)&&(t=Math.max(t,this._hit.y+H0*this._hit.x*this._hit.x+Ea));return t}_target(){let e=this.frac;if(e<=0)return 0;let t=this.e,n;e>=.1?n=Lc+(e-.1)/.9*(this._fullHeight()-Lc):n=t[0]+e/.1*(Lc-t[0]),e>=1&&(n=1/0);let s=0,r=t.length;for(;s<r;){let a=s+r>>1;t[a]<n?s=a+1:r=a}return Math.max(1,s)}update(e){let t=this.hold?0:this._target();this.ready||(this.ready=!0,this.shown=t);let n=this.shown;this.shown<t?this.shown=Math.min(t,this.shown+Math.max(40,t*.9)*e):this.shown>t&&(this.shown=Math.max(t,this.shown-Math.max(6,(this.shown-t)*4)*e));let s=Math.ceil(this.shown);if(s!==this.mesh.count||this.shown!==n){let r=this._edge;this.mesh.count=s;let a=s>0?this.shown-(s-1):0,o=s-1;this.mesh.instanceMatrix.clearUpdateRanges(),r!==void 0&&r!==o&&r<this.items.length&&this._setScale(r,1),o>=0&&this._setScale(o,a>=.999?1:p1(a)),this._edge=o}}_setScale(e,t){this.items[e].m.decompose(this._p,this._q,this._s),this._s.multiplyScalar(Math.max(.001,t)),this._s.z=Math.max(.001,t),this._tmp.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(e,this._tmp);let s=this.mesh.instanceMatrix;s.addUpdateRange(e*16,16),s.needsUpdate=!0}},p1=i=>1-Math.pow(1-i,3);var _e={coin:'<svg viewBox="0 0 64 64"><defs><radialGradient id="cg" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6c2"/><stop offset=".45" stop-color="#ffd23f"/><stop offset="1" stop-color="#d78a0b"/></radialGradient></defs><circle cx="32" cy="34" r="27" fill="#a85f00"/><circle cx="32" cy="30" r="27" fill="url(#cg)"/><circle cx="32" cy="30" r="20" fill="none" stroke="#c97a08" stroke-width="3" opacity=".7"/><path d="M26 19h12l-2 4h-3v15h4l-2 4H24l2-4h3V23h-3z" fill="#b86b04"/><path d="M14 22a20 20 0 0 1 10-9" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".75"/></svg>',chisel:'<svg viewBox="0 0 64 64"><path d="M9 55l14-14 5 5-14 14a3.5 3.5 0 0 1-5-5z" fill="#c58b52"/><path d="M9 55l14-14 2 2L11 57z" fill="#e2ac74"/><rect x="22" y="35" width="8" height="10" rx="2" transform="rotate(45 26 40)" fill="#e0b34e"/><path d="M28 34L48 14l6-2-2 6-20 20z" fill="#d8dde3"/><path d="M28 34L48 14l6-2-26 26z" fill="#fff" opacity=".6"/></svg>',bolt:'<svg viewBox="0 0 64 64"><path d="M37 4L12 36h16l-5 24 27-34H33z" fill="#ffd23f" stroke="#e08a00" stroke-width="3" stroke-linejoin="round"/><path d="M33 12L19 32h8" fill="none" stroke="#fff6c2" stroke-width="3" stroke-linecap="round"/></svg>',coins:'<svg viewBox="0 0 64 64"><ellipse cx="24" cy="48" rx="16" ry="6" fill="#b86b04"/><rect x="8" y="34" width="32" height="14" fill="#e9a516"/><ellipse cx="24" cy="34" rx="16" ry="6" fill="#ffd23f"/><ellipse cx="42" cy="42" rx="15" ry="5.5" fill="#b86b04"/><rect x="27" y="22" width="30" height="20" fill="#f0b21c"/><ellipse cx="42" cy="22" rx="15" ry="5.5" fill="#ffe27a"/><path d="M36 21h12" stroke="#c97a08" stroke-width="3" stroke-linecap="round"/><path d="M50 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/></svg>',robot:'<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="8" rx="3" fill="#5d6d68"/><rect x="22" y="10" width="20" height="14" rx="4" fill="#e2632f"/><circle cx="37" cy="17" r="2.5" fill="#7dff9a"/><path d="M32 24v14" stroke="#cfd4d9" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="38" r="4.5" fill="#8a9aa0"/><path d="M32 38l9 10" stroke="#cfd4d9" stroke-width="5" stroke-linecap="round"/><path d="M38 46l9 3-1 9z" fill="#e8ecef"/><path d="M14 54c4-6 12-6 16 0" stroke="#c58b52" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',log:'<svg viewBox="0 0 64 64"><rect x="8" y="18" width="40" height="28" rx="4" fill="#9b5f32"/><path d="M8 26h40M8 36h40" stroke="#7a4522" stroke-width="2.5"/><ellipse cx="48" cy="32" rx="9" ry="14" fill="#f0c98a"/><ellipse cx="48" cy="32" rx="6" ry="9.5" fill="none" stroke="#c8873f" stroke-width="2"/><ellipse cx="48" cy="32" rx="3" ry="5" fill="none" stroke="#c8873f" stroke-width="2"/></svg>',chest:'<svg viewBox="0 0 64 64"><path d="M12 28L16 9Q32 3 48 9L52 28z" fill="#8a4f22" stroke="#5a3214" stroke-width="3" stroke-linejoin="round"/><path d="M18 26L21 13Q32 9 43 13L46 26z" fill="#5a3214"/><path d="M11 33Q16 21 25 25Q32 16 40 24Q47 20 53 33z" fill="#ffd23f" stroke="#c97a08" stroke-width="2.5" stroke-linejoin="round"/><circle cx="21" cy="27" r="4" fill="#ffe98f" stroke="#c97a08" stroke-width="2"/><circle cx="44" cy="26" r="4" fill="#ffe98f" stroke="#c97a08" stroke-width="2"/><path d="M32 12l5 7-5 7-5-7z" fill="#4fc3ff" stroke="#1f6fb0" stroke-width="2" stroke-linejoin="round"/><path d="M32 12l2 7h-4z" fill="#d8f4ff"/><rect x="8" y="31" width="48" height="25" rx="4" fill="#b8723a" stroke="#5a3214" stroke-width="3"/><path d="M9.5 37h45" stroke="#e0b34e" stroke-width="4"/><rect x="15" y="38" width="6" height="16" fill="#e0b34e"/><rect x="43" y="38" width="6" height="16" fill="#e0b34e"/><rect x="26.5" y="35" width="11" height="12" rx="2.5" fill="#ffd23f" stroke="#8a5a12" stroke-width="2"/><circle cx="32" cy="40" r="1.9" fill="#5a3214"/><rect x="31" y="40" width="2" height="4" fill="#5a3214"/><path d="M53 6l1.4 3.6L58 11l-3.6 1.4L53 16l-1.4-3.6L48 11l3.6-1.4z" fill="#fff" stroke="#e0a82e" stroke-width="1"/><path d="M10 12l1 2.6 2.6 1-2.6 1L10 19.2l-1-2.6-2.6-1 2.6-1z" fill="#fff" stroke="#e0a82e" stroke-width="1"/></svg>',gear:'<svg viewBox="0 0 64 64"><path d="M27 6h10l2 7 6 3 7-3 5 8-5 6v6l5 6-5 8-7-3-6 3-2 7H27l-2-7-6-3-7 3-5-8 5-6v-6l-5-6 5-8 7 3 6-3z" fill="#7a5638"/><circle cx="32" cy="32" r="9" fill="#f3dcb2"/></svg>',tv:'<svg viewBox="0 0 64 64"><rect x="6" y="14" width="52" height="36" rx="7" fill="#fff"/><rect x="11" y="19" width="42" height="26" rx="4" fill="#3c2a1e"/><path d="M28 25l11 7-11 7z" fill="#ffd23f"/><path d="M22 6l10 8 10-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></svg>',star:'<svg viewBox="0 0 64 64"><path d="M32 5l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 24l18-2z" fill="#ffd23f" stroke="#e08a00" stroke-width="3" stroke-linejoin="round"/></svg>',lock:'<svg viewBox="0 0 64 64"><path d="M20 28v-7a12 12 0 0 1 24 0v7" stroke="#d8cfc2" stroke-width="6" fill="none"/><rect x="13" y="28" width="38" height="28" rx="6" fill="#d8cfc2"/><circle cx="32" cy="40" r="4" fill="#5a4130"/><rect x="30" y="42" width="4" height="7" rx="2" fill="#5a4130"/></svg>',close:'<svg viewBox="0 0 64 64"><path d="M18 18l28 28M46 18L18 46" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>',hand:'<svg viewBox="0 0 64 64"><path d="M26 34V12a4 4 0 0 1 8 0v16l12 3c4 1 6 4 5 8l-3 13c-1 4-4 6-8 6H30c-3 0-5-1-7-4l-9-12c-2-3 2-7 5-5z" fill="#fff" stroke="#3c2a1e" stroke-width="3" stroke-linejoin="round"/></svg>',flame:'<svg viewBox="0 0 64 64"><path d="M32 4c4 10 16 16 16 32a16 16 0 0 1-32 0c0-8 4-12 7-16 0 6 3 9 5 9-1-10 2-18 4-25z" fill="#ff7a1a"/><path d="M32 30c3 5 8 8 8 15a8 8 0 0 1-16 0c0-4 3-6 4-8 1 3 2 4 3 4 0-4 0-8 1-11z" fill="#ffd23f"/></svg>',target:'<svg viewBox="0 0 64 64"><circle cx="30" cy="34" r="24" fill="#e2632f"/><circle cx="30" cy="34" r="17" fill="#fff4de"/><circle cx="30" cy="34" r="10" fill="#e2632f"/><circle cx="30" cy="34" r="4" fill="#fff4de"/><path d="M30 34L52 12" stroke="#5a4130" stroke-width="4" stroke-linecap="round"/><path d="M50 6l2 8 8 2-6 4-8-2-2-8z" fill="#ffd23f"/></svg>',station:'<svg viewBox="0 0 64 64"><rect x="4" y="46" width="56" height="8" rx="3" fill="#5d6d68"/><rect x="6" y="20" width="12" height="26" rx="3" fill="#4f8fd6"/><rect x="48" y="26" width="10" height="20" rx="3" fill="#4f8fd6"/><path d="M18 26h30v10H18z" fill="#e8b878"/><path d="M24 26c2 3 2 7 0 10M32 26c-2 3-2 7 0 10M40 26c2 3 2 7 0 10" stroke="#b97a3c" stroke-width="2" fill="none"/><path d="M33 46l-4-8h8z" fill="#d8dde3"/><circle cx="12" cy="14" r="5" fill="#7dff9a"/></svg>',sand:'<svg viewBox="0 0 64 64"><ellipse cx="32" cy="51" rx="25" ry="7" fill="#e8c48a" stroke="#a8763a" stroke-width="3"/><rect x="9" y="38" width="46" height="10" rx="4" fill="#3f9a5a" stroke="#22603a" stroke-width="3"/><path d="M17 38c0-12 6-22 18-22h7c5 0 8 3 8 8v14z" fill="#4fb36e" stroke="#22603a" stroke-width="3" stroke-linejoin="round"/><rect x="33" y="9" width="21" height="9" rx="4" fill="#2f3a36"/><circle cx="10" cy="24" r="2.6" fill="#f3e2c4"/><circle cx="6" cy="31" r="2" fill="#f3e2c4"/><circle cx="13" cy="31" r="1.6" fill="#f3e2c4"/></svg>',varnish:'<svg viewBox="0 0 64 64"><rect x="14" y="22" width="30" height="34" rx="5" fill="#c44b2b"/><rect x="14" y="30" width="30" height="14" fill="#f3e2c4"/><path d="M22 37c3-4 9-4 14 0" stroke="#c98a3a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="18" y="14" width="22" height="9" rx="3" fill="#8a96a0"/><rect x="24" y="8" width="10" height="7" rx="2" fill="#5d6d68"/><path d="M50 10c4 6 7 10 7 14a7 7 0 0 1-14 0c0-4 3-8 7-14z" fill="#ffd23f" stroke="#e08a00" stroke-width="2"/><path d="M47 24a3 3 0 0 0 3 3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',shelf:'<svg viewBox="0 0 64 64"><rect x="6" y="8" width="5" height="50" rx="2" fill="#7a4522"/><rect x="53" y="8" width="5" height="50" rx="2" fill="#7a4522"/><rect x="6" y="30" width="52" height="5" rx="2" fill="#9b5f32"/><rect x="6" y="52" width="52" height="5" rx="2" fill="#9b5f32"/><path d="M17 30c-2-4-2-12 3-16 5 4 5 12 3 16z" fill="#e2ac74"/><path d="M29 30v-14h6v14z" fill="#d18c4c"/><path d="M42 30c-3 0-4-6 0-12 4 6 3 12 0 12z" fill="#e2ac74"/><path d="M15 52c-1-6 1-12 5-14 4 2 6 8 5 14z" fill="#c9773d"/><path d="M33 52v-12h8v12z" fill="#e2ac74"/></svg>',moon:'<svg viewBox="0 0 64 64"><path d="M40 6a26 26 0 1 0 18 40A22 22 0 0 1 40 6z" fill="#ffe08a" stroke="#c99a2e" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="30" r="3.5" fill="#e9c25c"/><circle cx="32" cy="45" r="2.5" fill="#e9c25c"/><path d="M50 12l1.5 3.5L55 17l-3.5 1.5L50 22l-1.5-3.5L45 17l3.5-1.5z" fill="#fff"/></svg>',customer:'<svg viewBox="0 0 64 64"><path d="M10 62c0-14 10-22 22-22s22 8 22 22z" fill="#3f7fcc"/><path d="M26 40l6 8 6-8z" fill="#fff"/><circle cx="32" cy="27" r="14" fill="#f2c79b"/><path d="M16 22c2-11 30-11 32 0z" fill="#7a4522"/><rect x="13" y="20" width="38" height="4" rx="2" fill="#5a3214"/><circle cx="27" cy="28" r="1.8" fill="#3a2418"/><circle cx="37" cy="28" r="1.8" fill="#3a2418"/><path d="M27 34c3 3 7 3 10 0" stroke="#3a2418" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',check:'<svg viewBox="0 0 64 64"><path d="M14 34l12 12 24-28" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',press:'<svg viewBox="0 0 64 64"><rect x="6" y="54" width="52" height="6" rx="2" fill="#5d6d68"/><rect x="10" y="12" width="7" height="43" fill="#4a5652"/><rect x="47" y="12" width="7" height="43" fill="#4a5652"/><rect x="7" y="5" width="50" height="10" rx="3" fill="#7d8a86"/><rect x="28" y="15" width="8" height="11" fill="#cfd4d9"/><rect x="19" y="26" width="26" height="8" rx="2" fill="#e2632f"/><rect x="21" y="41" width="22" height="13" rx="2.5" fill="#8a5a32"/><path d="M21 47h22" stroke="#5a3a1e" stroke-width="2.5"/><path d="M14 36l-6 3M50 36l6 3" stroke="#e8b878" stroke-width="3" stroke-linecap="round"/></svg>',silo:'<svg viewBox="0 0 64 64"><path d="M14 18L32 6l18 12z" fill="#8a96a0"/><rect x="14" y="17" width="36" height="33" rx="2" fill="#b8c2c8"/><rect x="19" y="30" width="26" height="17" fill="#d89a4a"/><path d="M19 35h26M19 41h26" stroke="#9b5f32" stroke-width="2"/><path d="M14 50l11 9h14l11-9z" fill="#8a96a0"/></svg>',brief:'<svg viewBox="0 0 64 64"><rect x="12" y="10" width="40" height="44" rx="3" fill="#f6e3b4" stroke="#b98a52" stroke-width="3"/><rect x="8" y="5" width="48" height="10" rx="5" fill="#e2c48a" stroke="#b98a52" stroke-width="3"/><rect x="8" y="49" width="48" height="10" rx="5" fill="#e2c48a" stroke="#b98a52" stroke-width="3"/><path d="M20 24h24M20 31h24M20 38h12" stroke="#c9a46a" stroke-width="3" stroke-linecap="round"/><path d="M37 50l-3 11 6-4 3 6 2-12z" fill="#b52a1c"/><circle cx="42" cy="44" r="9" fill="#d8402c" stroke="#8f1f14" stroke-width="2.5"/><circle cx="42" cy="44" r="4.2" fill="none" stroke="#ff9a82" stroke-width="2"/></svg>',bag:'<svg viewBox="0 0 64 64"><path d="M23 8h18l-5 10h-8z" fill="#d18e45" stroke="#7a4522" stroke-width="3" stroke-linejoin="round"/><path d="M27 18h10c11 7 17 17 17 26 0 9-8 14-22 14S10 53 10 44c0-9 6-19 17-26z" fill="#e3a855" stroke="#7a4522" stroke-width="3" stroke-linejoin="round"/><path d="M25 18h14" stroke="#7a4522" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="41" r="9" fill="#ffd23f" stroke="#e08a00" stroke-width="3"/><path d="M32 36v10" stroke="#e08a00" stroke-width="3" stroke-linecap="round"/></svg>',speed:'<svg viewBox="0 0 64 64"><path d="M8 14l22 18L8 50z" fill="#fff"/><path d="M32 14l22 18-22 18z" fill="#fff"/></svg>',up:'<svg viewBox="0 0 64 64"><path d="M32 6L8 32h14v24h20V32h14z" fill="#fff" stroke="#b06a00" stroke-width="4" stroke-linejoin="round"/></svg>',sound:'<svg viewBox="0 0 64 64"><path d="M10 24h10l14-12v40L20 40H10z" fill="currentColor"/><path d="M42 22c4 5 4 15 0 20M48 16c8 8 8 24 0 32" stroke="currentColor" stroke-width="4.5" fill="none" stroke-linecap="round"/></svg>'},Po=(i,e="")=>`<span class="ico ${e}">${_e[i]||""}</span>`,rp=0;function dt(){return rp++,_e.coin.replace(/id="cg"/,`id="cg${rp}"`).replace(/url\(#cg\)/,`url(#cg${rp})`)}var kc={de:{loading:"Werkstatt wird vorbereitet \u2026",up_tool:"Mei\xDFel",up_value:"Verkaufswert",up_helper:"Auto-Helfer",up_tool_d:"Breiter und schneller schneiden",up_value_d:"Mehr M\xFCnzen",up_helper_d:"Drechselt automatisch",up_helper_buy:"Kaufen",max:"MAX",lvl:"Lv",woods:"Holzlager",woods_sub:"Edlere H\xF6lzer bringen mehr Geld.",collection:"Sammlung",finds_tab:"Funde",finds_bonus:"Volle Sets: dauerhaft +{n} % Wert",value_all:"Wert",find_new:"NEU!",find_set_done:"Set komplett!",find_set_bonus:"dauerhaft +{n} % Wert",settings:"Einstellungen",sound:"Sound",music:"Musik",vibration:"Vibration",quality:"Grafik",q_auto:"Auto",q_high:"Hoch",q_low:"Niedrig",language:"Sprache",reset:"Fortschritt l\xF6schen",reset_confirm:"Wirklich alles l\xF6schen? Das kann nicht r\xFCckg\xE4ngig gemacht werden.",yes:"Ja, l\xF6schen",cancel:"Abbrechen",on:"An",off:"Aus",select:"Ausw\xE4hlen",active:"Aktiv",buy:"Kaufen",value:"Wert",hardness:"H\xE4rte",level_up:"Level {n}!",level:"Level",new_shape:"Neue Form freigeschaltet",combo:"Combo",new_machine:"Neue Maschine freigeschaltet",continue:"Weiter",collect:"Einsammeln",welcome_back:"Willkommen zur\xFCck!",stats_notice:"Anonyme Spielstatistik hilft, das Spiel zu verbessern.",stats_more:"Info",stats_setting:"Anonyme Statistik",privacy:"Datenschutz",privacy_html:'<h4>Datenschutzerkl\xE4rung</h4><p><b>Verantwortlich:</b> {contact}</p><p><b>Plattform:</b> Das Spiel l\xE4uft auf CrazyGames. F\xFCr alles, was CrazyGames selbst verarbeitet (Konto, Cookies, Werbung, Cloud-Speicher), gilt die Datenschutzerkl\xE4rung von CrazyGames.</p><p><b>Spielstand:</b> Dein Fortschritt wird auf deinem Ger\xE4t bzw. im Speicher von CrazyGames abgelegt. Das ist zum Spielen n\xF6tig.</p><p><b>Spielstatistik:</b> Damit wir sehen, wo das Spiel zu schwer oder zu leicht ist, schickt es Spielereignisse an den Analyse-Dienst PostHog (PostHog Inc., Server in der EU, Frankfurt):</p><ul><li>was im Spiel passiert: K\xE4ufe, erreichte Ziele und Level, M\xFCnzen, Spielzeit, wann das Spiel verlassen wird</li><li>Ger\xE4tetyp (Handy/PC), Sprache, Spielversion</li><li>eine zuf\xE4llige Kennung, die neben deinem Spielstand gespeichert wird (deine: <code>{id}</code>)</li></ul><p><b>Nicht erfasst</b> werden Name, E-Mail, Konto oder genauer Standort. Deine IP-Adresse wird beim Senden technisch \xFCbertragen, aber nicht gespeichert. Es werden keine Cookies gesetzt und keine Werbeprofile erstellt.</p><p><b>Zweck und Rechtsgrundlage:</b> Verbesserung des Spiels (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). PostHog verarbeitet die Daten in unserem Auftrag (Auftragsverarbeitungsvertrag). Da PostHog ein US-Unternehmen ist, ist ein Zugriff aus den USA nicht ausgeschlossen; er ist durch EU-Standardvertragsklauseln abgesichert. Die Daten werden nach sp\xE4testens 12 Monaten gel\xF6scht.</p><p><b>Widerspruch:</b> Du kannst die Statistik jederzeit unten oder in den Einstellungen ausschalten. Danach wird nichts mehr gesendet.</p><p><b>Deine Rechte:</b> Auskunft, Berichtigung, L\xF6schung, Einschr\xE4nkung der Verarbeitung, Daten\xFCbertragbarkeit und Widerspruch. Schreib daf\xFCr an die oben genannte Adresse und gib deine Kennung an. Du kannst dich au\xDFerdem bei einer Datenschutz-Aufsichtsbeh\xF6rde beschweren.</p><p class="pv-date">Stand: Dezember 2026</p>',offline_text:"Deine Werkstatt hat weitergearbeitet, w\xE4hrend du weg warst:",away_time:"Du warst {t} weg",away_max:"max. {h} h z\xE4hlen",pile:"Gro\xDFauftrag {n}",pile_sub:"Jedes fertige St\xFCck nimmt einen Stamm vom Holzberg.",pile_left:"{n} \xFCbrig",pile_away:"Holzberg",away_job_while:"w\xE4hrend du weg warst",deliver:"Abliefern!",pile_done:"Auftrag erf\xFCllt!",pile_done_d:"Abliefern bringt {n} Meisterbriefe",pile_new:"Gro\xDFauftrag {n}",pile_new_d:"{n} St\xE4mme warten",reward:"Belohnung",briefe:"Meisterbriefe",briefe_sub:"Dauerhafte Boni \u2013 sie bleiben f\xFCr immer.",how_1:"{n} St\xFCcke drechseln",how_2:"Abliefern \u2192 Meisterbriefe",how_3:"Briefe in Boni stecken \u2013 f\xFCr immer",how_tip:"Tipp: Jede neue Holzart bringt mehr Briefe \u2013 auch wenn der Berg schon leer ist (+{n} pro Holz). Mit \u2212 bekommst du Briefe jederzeit zur\xFCck.",incl_bonus:"inkl. +{n} Holz-Bonus",dlv_tip:"Steck die Briefe in Boni \u2013 sie bleiben f\xFCr immer. Mit \u2212 holst du sie zur\xFCck und kannst umverteilen.",delivered:"Auftrag {n} erf\xFCllt!",new_workshop:"Neue Werkstatt",dlv_new:"Neu in Werkstatt {n}",new_badge:"NEU",mach_st:"Drehmaschine",mach_sd:"Schleifer",mach_vn:"Lackierer",mach_pr:"Sp\xE4nepresse",stays:"Bleibt",resets:"Neu",stays_list:"Level \xB7 Formen \xB7 Sammlung \xB7 Boni",resets_list:"M\xFCnzen \xB7 Maschinen \xB7 Upgrades \xB7 H\xF6lzer",perk_tools:"Scharfe Werkzeuge",perk_tools_d:"Drechseln & Drehmaschinen schneller",perk_worth:"Meisterwert",perk_worth_d:"Jedes St\xFCck mehr wert",perk_trader:"Holzh\xE4ndler",perk_trader_d:"Start mit edlerem Holz",perk_capital:"Startkapital",perk_capital_d:"M\xFCnzen zum Start",perk_night:"Nachtschicht-Profi",perk_night_d:"L\xE4nger offline arbeiten",perk_none:"Kiefer",away_empty:"Lager leer",refill:"Auff\xFCllen",st_all:"Drehmaschinen",pieces_n:"{n} St\xFCcke",bonus_event:"Bonus-Holz!",fever:"FIEBER!",perfect:"Perfekt!",new_wood:"Neues Holz freigeschaltet!",wood_money:"Geld \xD7{n} pro St\xFCck",wood:"Holz",per_piece:"pro St\xFCck",piece_done:"Fertig!",next_piece:"Gilt ab dem n\xE4chsten St\xFCck",offline_stations:"Fertig gewordene St\xFCcke der Drehmaschinen",goal:"Ziel {n}",goals_title:"Ziele",daily:"Tagesbonus",day:"Tag {n}",claim:"Abholen",goal_done:"Ziel erreicht!",g_turn1_1:"Drechsle dein erstes St\xFCck",g_upgrade1_1:"Kaufe ein Upgrade",g_station1_1:"Kaufe deine erste Drehmaschine",g_insert1_1:"Tippe die Drehmaschine an",g_stdone1_1:"Warte auf die Drehmaschine",g_helper_1:"Kaufe den Auto-Helfer",g_fevers_1:"F\xFClle die Fieber-Leiste",g_pieces:"Fertige {n} St\xFCcke",g_level:"Erreiche Level {n}",g_wood:"Kaufe {wood}",g_speed:"Drehmaschine auf Tempo {n}",g_speedSum:"Drehmaschinen-Tempo: {n}",g_stations:"Besitze {n} Drehmaschinen",g_total:"Verdiene {n} M\xFCnzen",station:"Drehmaschine {n}",st_tap:"Antippen!",st_tap_long:"Antippen zum Einlegen",st_speed:"Tempo",st_stock:"Lager",sh_title:"Upgrades",sh_btn:"Upgrade",sh_st:"Drehmaschine",sh_stock:"Lager: {a} \u2192 {b} Rohlinge",sh_stock_s:"Lager",sh_grit:"Schleifwerkzeug",sh_stock_max:"Lager: {a} Rohlinge",sh_lvl:"Stufe {n} / {of}",new_tool:"Neues Werkzeug!",vn_title:"Lackiererei",sd_title:"Schleiferei",sh_sd:"Schleifer",sh_later:"Erst nach Werkstatt-Verkauf",sh_later_n:"Erst nach {n} Werkstatt-Verk\xE4ufen",p_grit:"Schliff",new_grit:"Feinerer Schliff!",g_sand1_1:"Kaufe einen Schleifer",g_sand_1:"Kaufe einen Schleifer",g_sand:"Besitze {n} Schleifer",cust_done:"Auftrag erledigt!",cust_order:"Kundenauftrag",vn_name:"Lackierer {n}",tg_new_st:"Neue Drehmaschine",piece_no:"St\xFCck #{n}",job_title:"Gro\xDFauftrag",job_goal:"{n} Teile drechseln",job_units:"Teile",job_deliver:"Abliefern!",job_start:"{n} Teile drechseln",p_busy:"Drechselt \u2026",p_wait:"Wartet \u2013 antippen!",p_empty:"Lager leer \u2013 antippen!",p_vn_idle:"Wartet auf Teile",p_vn_busy:"Lackiert \u2026",p_pr_idle:"Sammelt Sp\xE4ne",p_pr_busy:"Presst \u2026",p_each:"{t} pro St\xFCck",p_stock:"{a} \u2192 {b} Rohlinge",p_finish:"Lack",p_product:"Produkt",tg_new_vn:"Lackierer",vn_new:"Lackierstation",vn_new_d:"+{n} % pro Teil",new_finish:"Neuer Lack!",pr_title:"Sp\xE4nepresse",pr_new_d:"Sp\xE4ne \u2192 M\xFCnzen",new_product:"Neues Produkt!",g_press_1:"Kaufe die Sp\xE4nepresse",g_varnish1_1:"Kaufe eine Lackierstation",g_varnish_1:"Kaufe eine Lackierstation",g_varnish:"Besitze {n} Lackierer",new_motor:"St\xE4rkerer Motor!",power_tier:"Kraftstufe {n}",tool_1:"Flachmei\xDFel",tool_2:"Breitmei\xDFel",tool_3:"Blaustahl-Mei\xDFel",tool_4:"Hartmetall-Mei\xDFel",tool_5:"Diamant-Mei\xDFel",tool_6:"Obsidian-Mei\xDFel",load_fast:"Einlegen 2\xD7 schneller",st_new:"Neue Drehmaschine",st_new_d:"Drechselt von selbst",st_max:"Alle Drehmaschinen gekauft",st_auto:"Auto-Zufuhr",st_auto_d:"Legt Rohlinge von selbst ein",g_auto1_1:"Kaufe eine Auto-Zufuhr",g_autos_1:"Kaufe eine Auto-Zufuhr",g_autos:"Besitze {n} Auto-Zufuhren",g_up_tool:"Mei\xDFel auf Stufe {n}",g_up_helper:"Auto-Helfer auf Stufe {n}",g_up_value:"Verkaufswert auf Stufe {n}",stations_earned:"Drehmaschinen: +{n}",bg_earned:"Im Hintergrund verdient: +{n}"},en:{loading:"Preparing the workshop \u2026",up_tool:"Chisel",up_value:"Sell Value",up_helper:"Auto Helper",up_tool_d:"Cut wider and faster",up_value_d:"More coins",up_helper_d:"Turns on its own",up_helper_buy:"Buy",max:"MAX",lvl:"Lv",woods:"Lumber Yard",woods_sub:"Finer woods sell for more.",collection:"Collection",finds_tab:"Finds",finds_bonus:"Full sets: permanent +{n} % value",value_all:"value",find_new:"NEW!",find_set_done:"Set complete!",find_set_bonus:"permanent +{n} % value",settings:"Settings",sound:"Sound",music:"Music",vibration:"Vibration",quality:"Graphics",q_auto:"Auto",q_high:"High",q_low:"Low",language:"Language",reset:"Reset progress",reset_confirm:"Really delete everything? This cannot be undone.",yes:"Yes, delete",cancel:"Cancel",on:"On",off:"Off",select:"Select",active:"Active",buy:"Buy",value:"Value",hardness:"Hardness",level_up:"Level {n}!",level:"Level",new_shape:"New shape unlocked",combo:"Combo",new_machine:"New machine unlocked",continue:"Continue",collect:"Collect",welcome_back:"Welcome back!",stats_notice:"Anonymous game stats help us improve the game.",stats_more:"Info",stats_setting:"Anonymous stats",privacy:"Privacy",privacy_html:'<h4>Privacy policy</h4><p><b>Responsible:</b> {contact}</p><p><b>Platform:</b> The game runs on CrazyGames. For everything CrazyGames processes itself (account, cookies, ads, cloud saves), the CrazyGames privacy policy applies.</p><p><b>Save game:</b> Your progress is stored on your device or in CrazyGames storage. This is needed to play.</p><p><b>Game statistics:</b> To see where the game is too hard or too easy, it sends game events to the analytics service PostHog (PostHog Inc., servers in the EU, Frankfurt):</p><ul><li>what happens in the game: purchases, goals and levels reached, coins, play time, when the game is left</li><li>device type (phone/PC), language, game version</li><li>a random ID stored next to your save game (yours: <code>{id}</code>)</li></ul><p><b>Not collected:</b> name, e-mail, account or precise location. Your IP address is technically transmitted when sending, but not stored. No cookies are set and no advertising profiles are built.</p><p><b>Purpose and legal basis:</b> improving the game (legitimate interest, Art. 6(1)(f) GDPR). PostHog processes the data on our behalf (data processing agreement). As PostHog is a US company, access from the USA cannot be ruled out; it is covered by EU standard contractual clauses. The data is deleted after 12 months at the latest.</p><p><b>Objection:</b> You can switch the statistics off at any time below or in the settings. After that nothing is sent.</p><p><b>Your rights:</b> access, rectification, erasure, restriction of processing, data portability and objection. Write to the address above and include your ID. You can also lodge a complaint with a data protection authority.</p><p class="pv-date">Last updated: December 2026</p>',offline_text:"Your workshop kept working while you were away:",away_time:"You were away for {t}",away_max:"max. {h} h count",pile:"Big Order {n}",pile_sub:"Every finished piece takes one log from the pile.",pile_left:"{n} left",pile_away:"Log pile",away_job_while:"while you were away",deliver:"Deliver!",pile_done:"Order complete!",pile_done_d:"Delivering pays {n} master certificates",pile_new:"Big Order {n}",pile_new_d:"{n} logs are waiting",reward:"Reward",briefe:"Master Certificates",briefe_sub:"Permanent boosts \u2013 they stay forever.",how_1:"Turn {n} pieces",how_2:"Deliver \u2192 master certificates",how_3:"Spend them on boosts \u2013 forever",how_tip:"Tip: every new wood adds certificates \u2013 even after the pile is empty (+{n} per wood). Tap \u2212 to get certificates back any time.",incl_bonus:"incl. +{n} wood bonus",dlv_tip:"Spend the certificates on boosts \u2013 they stay forever. Tap \u2212 to take them back and spend them differently.",delivered:"Order {n} complete!",new_workshop:"New workshop",dlv_new:"New in workshop {n}",new_badge:"NEW",mach_st:"Lathe",mach_sd:"Sander",mach_vn:"Varnisher",mach_pr:"Chip press",stays:"Stays",resets:"Fresh",stays_list:"Level \xB7 Shapes \xB7 Collection \xB7 Boosts",resets_list:"Coins \xB7 Machines \xB7 Upgrades \xB7 Woods",perk_tools:"Sharp Tools",perk_tools_d:"Faster turning & stations",perk_worth:"Master Value",perk_worth_d:"Every piece is worth more",perk_trader:"Timber Trader",perk_trader_d:"Start with finer wood",perk_capital:"Starting Capital",perk_capital_d:"Coins to start with",perk_night:"Night Shift Pro",perk_night_d:"Work longer offline",perk_none:"Pine",away_empty:"Storage empty",refill:"Refill",st_all:"Stations",pieces_n:"{n} pieces",bonus_event:"Bonus wood!",fever:"FEVER!",perfect:"Perfect!",new_wood:"New wood unlocked!",wood_money:"Money \xD7{n} per piece",wood:"Wood",per_piece:"per piece",piece_done:"Done!",next_piece:"Applies from the next piece",offline_stations:"Pieces your stations finished",goal:"Goal {n}",goals_title:"Goals",daily:"Daily Bonus",day:"Day {n}",claim:"Claim",goal_done:"Goal complete!",g_turn1_1:"Turn your first piece",g_upgrade1_1:"Buy an upgrade",g_station1_1:"Buy your first station",g_insert1_1:"Tap the station to start it",g_stdone1_1:"Wait for the station",g_helper_1:"Buy the Auto Helper",g_fevers_1:"Fill the fever bar",g_pieces:"Make {n} pieces in total",g_level:"Reach level {n}",g_wood:"Buy {wood}",g_speed:"Get a station to speed {n}",g_speedSum:"Total station speed: {n}",g_stations:"Own {n} stations",g_total:"Earn {n} coins in total",station:"Station {n}",st_tap:"Tap!",st_tap_long:"Tap to load a blank",st_speed:"Speed",st_stock:"Storage",sh_title:"Upgrades",sh_btn:"Upgrade",sh_st:"Lathe",sh_stock:"Storage: {a} \u2192 {b} blanks",sh_stock_s:"Storage",sh_grit:"Sanding tool",sh_stock_max:"Storage: {a} blanks",sh_lvl:"Level {n} / {of}",new_tool:"New tool!",vn_title:"Varnish shop",sd_title:"Sanding",sh_sd:"Sander",sh_later:"Unlocks when you sell your workshop",sh_later_n:"Unlocks after selling {n} workshops",p_grit:"Sanding",new_grit:"Finer grit!",g_sand1_1:"Buy a sander",g_sand_1:"Buy a sander",g_sand:"Own {n} sanders",cust_done:"Order complete!",cust_order:"Customer order",vn_name:"Varnisher {n}",tg_new_st:"New station",piece_no:"Piece #{n}",job_title:"Big order",job_goal:"Turn {n} pieces",job_units:"pieces",job_deliver:"Deliver!",job_start:"Turn {n} pieces",p_busy:"Turning \u2026",p_wait:"Waiting \u2013 tap it!",p_empty:"Out of blanks \u2013 tap it!",p_vn_idle:"Waiting for pieces",p_vn_busy:"Varnishing \u2026",p_pr_idle:"Collecting chips",p_pr_busy:"Pressing \u2026",p_each:"{t} per piece",p_stock:"{a} \u2192 {b} blanks",p_finish:"Finish",p_product:"Product",tg_new_vn:"Varnisher",vn_new:"Varnish station",vn_new_d:"+{n}% per piece",new_finish:"New finish!",pr_title:"Chip press",pr_new_d:"Chips \u2192 coins",new_product:"New product!",g_press_1:"Buy the chip press",g_varnish1_1:"Buy a varnish station",g_varnish_1:"Buy a varnish station",g_varnish:"Own {n} varnish stations",new_motor:"Stronger motor!",power_tier:"Power level {n}",tool_1:"Flat Chisel",tool_2:"Wide Chisel",tool_3:"Blue Steel Chisel",tool_4:"Carbide Chisel",tool_5:"Diamond Chisel",tool_6:"Obsidian Chisel",load_fast:"Loading 2\xD7 faster",st_new:"New Station",st_new_d:"Turns pieces by itself",st_max:"All stations bought",st_auto:"Auto Feed",st_auto_d:"Loads blanks by itself",g_auto1_1:"Buy an Auto Feed",g_autos_1:"Buy an Auto Feed",g_autos:"Own {n} Auto Feeds",g_up_tool:"Chisel to level {n}",g_up_helper:"Auto helper to level {n}",g_up_value:"Sale value to level {n}",stations_earned:"Stations: +{n}",bg_earned:"Earned in the background: +{n}"}},Lo=(navigator.language||"en").toLowerCase().startsWith("de")?"de":"en",di=()=>Lo,Dc=i=>{kc[i]&&(Lo=i)};function B(i,e){let t=(kc[Lo]&&kc[Lo][i])??kc.en[i]??i;if(e)for(let n in e)t=t.replace(`{${n}}`,e[n]);return t}var je=i=>i[Lo]||i.en;var yt=Math.PI,Pi={},Ht=(i,e)=>Pi[i]||(Pi[i]=new Je(e)),Io=(i,e,t=.12)=>Pi[i]||(Pi[i]=new Je({color:e,roughness:.12,metalness:.05,emissive:e,emissiveIntensity:t,flatShading:!0})),f1=()=>Ht("rust",{color:"#8a5a3c",roughness:.75,metalness:.55}),m1=()=>Ht("oldSteel",{color:"#aaa59c",roughness:.4,metalness:.85}),ap=()=>Ht("gold",{color:"#f2c14e",roughness:.22,metalness:1}),g1=()=>Ht("brass",{color:"#c8963c",roughness:.35,metalness:.9}),yr=()=>Ht("dark",{color:"#2a2622",roughness:.6,metalness:.2});function Ce(i,e,t,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=1,u=1){let d=new X(e,t);return d.position.set(n,s,r),d.rotation.set(a,o,l),d.scale.set(c,h,u),i.add(d),d}var op=i=>new Xi([new oe(0,-.38),new oe(.4,.02),new oe(.4,.07),new oe(.25,.2),new oe(0,.2)],i);function F0(i,e,t,n,s,r,a,o,l=0){let h=[];for(let T=0;T<=140;T++){let b=T/140,L=b*e*yt*2,I=.01+t*Math.pow(b,1.1);h.push(new M(Math.cos(L)*I,Math.sin(L)*I,-b*r))}let u=new oo(h),d=140*2,p=14,g=new fo(u,d,1,p,!1),f=g.attributes.position,m=new Float32Array(f.count*3),_=new M,y=new xe(a),x=new xe(o),w=new xe;for(let T=0;T<=d;T++){let b=T/d,L=u.getPointAt(b),I=(n+(s-n)*b)*(l?1+.1*Math.max(0,Math.sin(b*l*yt*2)):1);w.copy(y).lerp(x,.5+.5*Math.sin(b*e*9));for(let D=0;D<=p;D++){let O=T*(p+1)+D;_.fromBufferAttribute(f,O).sub(L).multiplyScalar(I).add(L),f.setXYZ(O,_.x,_.y,_.z),m[O*3]=w.r,m[O*3+1]=w.g,m[O*3+2]=w.b}}g.setAttribute("color",new Tt(m,3)),g.computeVertexNormals(),Ce(i,g,Ht("coil",{color:"#ffffff",vertexColors:!0,roughness:.4,side:Vn}))}var v1={nail(i){let e=f1();Ce(i,new Te(.045,.045,.8,10),e),Ce(i,new jt(.045,.14,10),e,0,-.47,0,yt),Ce(i,new Te(.13,.13,.045,18),e,0,.42,0),i.rotation.set(.3,0,-yt/4)},screw(i){let e=m1();Ce(i,new Te(.06,.06,.6,12),e);for(let t=0;t<7;t++)Ce(i,new gn(.064,.02,6,16),e,0,-.26+t*.08,0,yt/2,.18,0);Ce(i,new jt(.06,.16,12),e,0,-.38,0,yt),Ce(i,new Dt(.17,18,8,0,yt*2,0,yt/2),e,0,.3,0,0,0,0,1,.5,1),Ce(i,new Ue(.26,.04,.05),yr(),0,.37,0),i.rotation.set(.5,0,-yt/5)},thimble(i){let e=[[0,.45],[.12,.43],[.2,.36],[.22,.2],[.245,-.25],[.275,-.28],[.275,-.34],[.235,-.34]],t=Ht("silver",{color:"#d8dde3",roughness:.3,metalness:1,side:Vn});Ce(i,new Xi(e.map(([n,s])=>new oe(n,s)),28),t);for(let n=0;n<3;n++)Ce(i,new gn(.233+n*.005,.012,6,28),yr(),0,-.05-n*.07,0,yt/2);i.rotation.set(.35,0,.25)},watch(i){let e=ap();Ce(i,new Te(.42,.42,.12,36),e,0,0,0,yt/2),Ce(i,new gn(.4,.035,8,36),e,0,0,.06),Ce(i,new Te(.37,.37,.01,36),Ht("dial",{color:"#fbf5e6",roughness:.4}),0,0,.062,yt/2);for(let t=0;t<12;t++){let n=t/12*yt*2;Ce(i,new Ue(t%3?.018:.03,.06,.01),yr(),Math.sin(n)*.3,Math.cos(n)*.3,.07,0,0,-n)}Ce(i,new Ue(.025,.24,.01),yr(),.05,.1,.075,0,0,-.45),Ce(i,new Ue(.03,.16,.01),yr(),-.06,.03,.078,0,0,1.2),Ce(i,new Te(.06,.06,.1,14),e,0,.47,0),Ce(i,new gn(.09,.022,8,20),e,0,.6,0),i.rotation.set(-.15,.35,.1)},acorn(i){Ce(i,new Dt(.3,22,16),Ht("acorn",{color:"#b47a3c",roughness:.4}),0,-.08,0,0,0,0,1,1.25,1),Ce(i,new jt(.05,.09,10),Ht("acornTip",{color:"#5a3a1e",roughness:.7}),0,-.48,0,yt),Ce(i,new Dt(.33,22,10,0,yt*2,0,yt/2),Ht("acornCap",{color:"#6e4b2c",roughness:.95}),0,.1,0,0,0,0,1,.62,1),Ce(i,new Te(.03,.045,.18,8),Ht("acornCap",{}),.02,.36,0,0,0,-.2),i.rotation.set(.2,0,.35)},feather(i){let e=new yi;e.moveTo(0,-.42),e.quadraticCurveTo(.26,-.05,.07,.52),e.quadraticCurveTo(-.02,.58,-.07,.46),e.quadraticCurveTo(-.24,0,0,-.42),Ce(i,new aa(e,14),Ht("feather",{color:"#3d7fd6",roughness:.65,side:Vn})),Ce(i,new aa(e,14),Ht("featherTip",{color:"#16233f",roughness:.65,side:Vn}),.012,.25,.004,0,0,0,.55,.5,1),Ce(i,new Te(.012,.022,1.12,6),Ht("quill",{color:"#f1ead9",roughness:.5}),0,-.02,.008),i.rotation.set(.25,.3,-.55)},snail(i){F0(i,3,.25,.015,.17,.3,"#e0a964","#7d4c2a"),i.rotation.set(.25,.35,.2)},beetle(i){let e=Ht("beetle",{color:"#40271a",roughness:.22,metalness:.35});Ce(i,new Dt(.22,20,14),e,0,-.14,0,0,0,0,1,1.5,.55),Ce(i,new Ue(.008,.6,.01),yr(),0,-.14,.12),Ce(i,new Dt(.15,16,12),e,0,.2,0,0,0,0,1.25,.8,.6),Ce(i,new Dt(.12,14,10),e,0,.34,0,0,0,0,1.4,.8,.6);for(let t of[1,-1]){Ce(i,new gn(.13,.03,6,14,yt*.55),e,0,.45,0,0,0,-.1*yt,t,1,1);for(let n=0;n<3;n++)Ce(i,new Te(.014,.014,.36,5),yr(),t*.25,.14-n*.2,-.04,0,0,t*(yt/2-.5+n*.5))}i.rotation.set(-.5,0,.3)},coin(i){let e=ap();Ce(i,new Te(.42,.42,.07,36),e,0,0,0,yt/2),Ce(i,new gn(.4,.035,8,36),e);let t=new yi;for(let n=0;n<10;n++){let s=n/10*yt*2+yt/2,r=n%2?.09:.22;n?t.lineTo(Math.cos(s)*r,Math.sin(s)*r):t.moveTo(Math.cos(s)*r,Math.sin(s)*r)}Ce(i,new fs(t,{depth:.02,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:1}),e,0,0,.03),i.rotation.set(-.35,.45,0)},pearl(i){Ce(i,new Dt(.46,24,10,0,yt*2,yt/2,yt/2),Ht("shell",{color:"#e0bfa4",roughness:.6,side:Vn}),0,.06,0,0,0,0,1,.42,1);let e=Pi.pearl||(Pi.pearl=new Yl({color:"#f7f0e6",roughness:.16,iridescence:.8,iridescenceIOR:1.4}));Ce(i,new Dt(.2,28,20),e,0,.12,0),i.rotation.set(.55,0,0)},ring(i){let e=ap();Ce(i,new gn(.3,.06,14,44),e),Ce(i,new Te(.09,.055,.08,10),e,0,.35,0),Ce(i,new ra(.13),Io("ringGem","#e3123f",.3),0,.46,0,0,yt/4,0,1,.8,1),i.rotation.set(-.3,.6,0)},key(i){let e=g1();Ce(i,new gn(.16,.045,10,26),e,0,.42,0),Ce(i,new ra(.07),Io("keyGem","#16a5e8",.35),0,.42,0),Ce(i,new Te(.045,.045,.78,10),e,0,-.06,0),Ce(i,new Te(.075,.075,.05,12),e,0,.22,0),Ce(i,new Ue(.22,.06,.05),e,.11,-.4,0),Ce(i,new Ue(.16,.06,.05),e,.08,-.27,0),Ce(i,new Ue(.05,.1,.05),e,.2,-.34,0),i.rotation.set(.25,.2,-yt/4)},arrow(i){let e=new yi;e.moveTo(0,.5),e.lineTo(.21,-.14),e.lineTo(.08,-.24),e.lineTo(.06,-.45),e.lineTo(-.06,-.45),e.lineTo(-.08,-.24),e.lineTo(-.21,-.14),e.lineTo(0,.5);let t=new fs(e,{depth:.05,bevelEnabled:!0,bevelThickness:.04,bevelSize:.035,bevelSegments:1});t.center(),Ce(i,t,Ht("flint",{color:"#6b6660",roughness:.5,metalness:.05,flatShading:!0})),i.rotation.set(.35,-.3,-.5)},ammonite(i){F0(i,3.3,.33,.012,.13,0,"#cbb08a","#a3865e",70),i.rotation.set(.35,.25,0)},amber(i){let e=Ht("bug",{color:"#140d08",roughness:.5});Ce(i,new Dt(.07,10,8),e,0,-.02,.05,0,0,.5,1,2.2,1),Ce(i,new Dt(.05,8,6),e,.06,.12,.05);let t=Ht("wing",{color:"#ffffff",roughness:.3,transparent:!0,opacity:.55,side:Vn});Ce(i,new mn(.16,.06),t,-.08,.02,0,0,0,.5),Ce(i,new mn(.16,.06),t,.03,-.08,0,0,0,.2);let n=Pi.amber||(Pi.amber=new Je({color:"#e8780c",roughness:.12,metalness:0,emissive:"#a04600",emissiveIntensity:.5,transparent:!0,opacity:.8,depthWrite:!1}));Ce(i,new po(.36,1),n,0,0,0,.4,.3,0,1.2,.95,.8),i.rotation.set(.2,-.2,.3)},tooth(i){let e=new jt(.21,.85,18,10),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=(t.getY(n)+.425)/.85;t.setX(n,t.getX(n)+.3*s*s)}e.computeVertexNormals(),Ce(i,e,Ht("tooth",{color:"#efe3c2",roughness:.4}),0,.06,0,0,0,0,1,1,.75),Ce(i,new Te(.2,.15,.16,18),Ht("root",{color:"#9a7350",roughness:.8}),0,-.44,0,0,0,0,1,1,.75),i.rotation.set(.15,.2,-.25)},ruby(i){Ce(i,op(8),Io("ruby","#c00a30")),i.rotation.set(.6,.2,0)},emerald(i){let e=Io("emerald","#06924a");Ce(i,new Te(.27,.36,.16,8),e,0,.08,0,0,yt/8,0,1.3,1,1),Ce(i,new jt(.36,.3,8),e,0,-.15,0,yt,yt/8,0,1.3,1,1),i.rotation.set(.6,.25,0)},sapphire(i){Ce(i,op(10),Io("sapphire","#1640c8"),0,0,0,0,0,0,1.25,1,1),i.rotation.set(.6,-.2,0)},diamond(i){let e=Pi.diamond||(Pi.diamond=new Je({color:"#eef8ff",roughness:.02,metalness:.55,emissive:"#a6dcff",emissiveIntensity:.25,flatShading:!0}));Ce(i,op(12),e),i.rotation.set(.6,.1,0)}},lp={};function Nc(i){if(!lp[i]){let e=new Xe;v1[i](e),e.updateMatrixWorld(!0);let t=new on().setFromObject(e),n=t.getSize(new M),s=t.getCenter(new M),r=1/Math.max(n.x,n.y,n.z);e.position.sub(s);let a=new Xe;a.add(e),a.scale.setScalar(r);let o=new Xe;o.add(a),lp[i]=o}return lp[i].clone(!0)}var ko=null;function Do(i=160){if(ko)return ko;ko={};let e=new er({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setPixelRatio(1),e.setSize(i,i,!1),e.outputColorSpace=ht,e.toneMapping=go,e.toneMappingExposure=1.05,e.setClearColor(0,0);let t=new $i,n=new Wi(e),s=n.fromScene(new ur,.04);t.environment=s.texture,t.environmentIntensity=.7,t.add(new ir("#fff3df","#b08a62",1.3));let r=new ms("#fff1d8",2.2);r.position.set(2,4,6),t.add(r);let a=new ps(-.62,.62,.62,-.62,.1,100);a.position.set(0,0,20);for(let o of bi){let l=Nc(o.id);t.add(l),e.render(t,a),ko[o.id]=e.domElement.toDataURL("image/png"),t.remove(l)}return s.dispose(),n.dispose(),e.dispose(),e.forceContextLoss(),ko}function z0(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new Vt(i);return n.colorSpace=ht,n}function G0(){let i=Object.keys(Mi),e=Math.random()*i.reduce((s,r)=>s+Mi[r].w,0),t=i[0];for(let s of i)if(e-=Mi[s].w,e<=0){t=s;break}let n=bi.filter(s=>s.rar===t);return n[Math.floor(Math.random()*n.length)]}var Uc=[{key:"insert1",type:"inserts",target:1,reward:30,point:"stationIdle"},{key:"stdone1",type:"stationPieces",target:1,reward:50,point:"stationRun"},{key:"speed",type:"speed",target:3,reward:100,point:"stationSpeed"},{key:"pieces",type:"pieces",target:80,reward:150},{key:"level",type:"level",target:7,reward:250},{key:"stations",type:"stations",target:2,reward:500,point:"stationBuy"},{key:"sand1",type:"sand",target:1,reward:400,point:"sandBuy"},{key:"helper",type:"helper",target:1,reward:600,point:"upHelper"},{key:"auto1",type:"autos",target:1,reward:800,point:"stationAuto"},{key:"wood",type:"wood",target:"maple",reward:1500,point:"wood"}],Li=Uc.length,cp=()=>v.stations.length>0||v.pres.order>1||v.stats.inserts>0,_1=()=>v.stations.reduce((i,e)=>Math.max(i,e.lvl),0),V0=()=>v.stations.reduce((i,e)=>i+e.lvl,0);function Bc(i){switch(i.type){case"pieces":return[v.pieces,i.target];case"upgrades":return[v.stats.upgrades,i.target];case"stations":return[v.stations.length,i.target];case"inserts":return[v.stats.inserts,i.target];case"stationPieces":return[v.stats.stationPieces,i.target];case"level":return[v.level,i.target];case"wood":return[v.woods.includes(i.target)?1:0,1];case"speed":return[_1(),i.target];case"speedSum":return[V0(),i.target];case"fevers":return[v.stats.fevers,i.target];case"helper":return[v.up.helper,i.target];case"upLvl":return[v.up[i.up]||0,i.target];case"sand":return[v.sand.length,i.target];case"varnish":return[v.varnish.length,i.target];case"press":return[v.press?1:0,1];case"autos":return[v.stations.filter(e=>e.auto).length,i.target];case"total":return[v.total,i.target];default:return[0,1]}}var ks=i=>{let[e,t]=Bc(i);return e>=t};function Ds(i,e){if(i<Uc.length)return{i,...Uc[i]};let t=i-Uc.length,n=Math.max(10,e),s=Dn();if(!v.sand.length&&s.sd>0&&v.stations.length>=qi)return{i,key:"sand",type:"sand",target:1,reward:Math.round(ws(0)*.15),point:"sandBuy",hand:!0};if(!v.varnish.length&&s.vn>0&&v.sand.length>=Yi)return{i,key:"varnish",type:"varnish",target:1,reward:Math.round(Ei(0)*.15),point:"varnishBuy",hand:!0};if(!v.press&&s.pr>0&&v.stations.length>=Ki)return{i,key:"press",type:"press",target:1,reward:Math.round(hi*.15),point:"pressBuy",hand:!0};if(t%3!==2){let r=y1(s);if(r)return{i,...r}}return t%6===5?{i,key:"level",type:"level",target:v.level+2,reward:Math.round(n*10)}:{i,key:"pieces",type:"pieces",target:v.pieces+40+10*Math.floor(t/6),reward:Math.round(n*15)}}function y1(i){let e=[],t=v.stations.length;if(t<Math.min(ys,i.st)&&e.push({cost:Si(t),key:"stations",type:"stations",target:t+1,point:"stationBuy"}),v.sand.length<Math.min(cr,i.sd)&&t>=qi){let l=v.sand.length+1;e.push({cost:ws(l-1),key:"sand",type:"sand",target:l,point:"sandBuy"})}if(v.varnish.length<Math.min(Ms,i.vn)&&v.sand.length>=Yi){let l=v.varnish.length+1;e.push({cost:Ei(l-1),key:"varnish",type:"varnish",target:l,point:"varnishBuy"})}let n=Ai();t&&!n&&e.push({cost:lr(0),key:"autos",type:"autos",target:1,point:"stationAuto"});let s=lt.find(l=>!v.woods.includes(l.id));s&&e.push({cost:s.cost,key:"wood",type:"wood",target:s.id,point:"wood",share:.1});for(let l of wi)l.id==="helper"||v.up[l.id]>=l.max||As(l.id)||e.push({cost:jn(l.id),key:"up",type:"upLvl",up:l.id,target:v.up[l.id]+1,point:"upLvl",share:.125});if(!e.length)return t&&v.stations.reduce((l,c)=>l+c.lvl,0)<t*ci?{key:"speedSum",type:"speedSum",target:Math.min(V0()+4,t*ci),reward:Math.round(Math.max(10,v.total*.002)),point:"stationSpeed"}:{key:"total",type:"total",target:Math.ceil(v.total*2.5),reward:Math.round(v.total*.05)};e.sort((l,c)=>l.cost-c.cost);let{cost:r,share:a=.15,...o}=e[0];return{...o,reward:Math.round(r*a)}}function hp(i){if(i.type==="upLvl")return i.up?B("g_up_"+i.up,{n:i.target}):B("g_upgrade1_1");if(i.type==="autos"&&i.target>1)return B("g_autos",{n:i.target});if(i.type==="wood"){let t=lt.find(n=>n.id===i.target);return B("g_wood",{wood:t?je(t.name):i.target})}let e=B(`g_${i.key}_${i.target}`);return e!==`g_${i.key}_${i.target}`?e:B(`g_${i.type}`,{n:Ae(i.target)})}var up=null,j0=()=>up||(up=fetch("sounds/zerspanen.mp3").then(i=>{if(!i.ok)throw new Error(i.status);return i.arrayBuffer()}).catch(i=>{throw up=null,i}));j0().catch(()=>{});var dp=null,q0=()=>dp||(dp=fetch("sounds/musik.mp3").then(i=>{if(!i.ok)throw new Error(i.status);return i.arrayBuffer()}).catch(i=>{throw dp=null,i})),W0=()=>setTimeout(()=>q0().catch(()=>{}),800);document.readyState==="complete"?W0():window.addEventListener("load",W0,{once:!0});var x1=.32,$0=1.35,X0=.45,pp=class{constructor(){this.ctx=null,this.enabled=!0,this.musicOn=!0,this.platformMuted=!1,this.paused=!1,this._lastTick=0,this._lastCoin=0}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._build()}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get audible(){return this.enabled&&!this.platformMuted&&!this.paused}_applyMaster(){if(!this.ctx)return;let e=this.audible?.9:0;if(this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05),this.musicGain){let t=this.audible&&this.musicOn?x1:0;this.musicGain.gain.setTargetAtTime(t,this.ctx.currentTime,t?.8:.08)}}setEnabled(e){this.enabled=e,this._applyMaster()}setMusic(e){this.musicOn=e,this._applyMaster()}setPlatformMuted(e){this.platformMuted=e,this._applyMaster()}setPaused(e){this.paused=e,this._applyMaster(),this.ctx&&(e?setTimeout(()=>this.paused&&this.ctx.suspend(),120):this.ctx.resume())}_build(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=4,t.connect(e.destination),this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t),this.musicGain=e.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(e.destination),this._applyMaster();let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);for(let f=0;f<n;f++)r[f]=Math.random()*2-1;this.noise=s,this.motorGain=e.createGain(),this.motorGain.gain.value=.05;let a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=240,this.motorOsc=e.createOscillator(),this.motorOsc.type="sawtooth",this.motorOsc.frequency.value=48;let o=e.createOscillator();o.type="sine",o.frequency.value=96;let l=e.createGain();l.gain.value=.5,this.whine=e.createOscillator(),this.whine.type="sine",this.whine.frequency.value=720;let c=e.createGain();c.gain.value=.035,this.motorOsc.connect(a),o.connect(l).connect(a),a.connect(this.motorGain),this.whine.connect(c).connect(this.motorGain),this.motorGain.connect(this.master),this.motorOsc.start(),o.start(),this.whine.start(),this._sub=o;let h=e.createBufferSource();h.buffer=s,h.loop=!0,this.scrapeBP=e.createBiquadFilter(),this.scrapeBP.type="bandpass",this.scrapeBP.frequency.value=1400,this.scrapeBP.Q.value=.9,this.scrapeHS=e.createBiquadFilter(),this.scrapeHS.type="peaking",this.scrapeHS.frequency.value=3800,this.scrapeHS.gain.value=4,this.scrapeGain=e.createGain(),this.scrapeGain.gain.value=0,h.connect(this.scrapeBP).connect(this.scrapeHS).connect(this.scrapeGain).connect(this.master);let u=e.createBufferSource();u.buffer=s,u.loop=!0,u.playbackRate.value=.7;let d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=520,this.chatterGain=e.createGain(),this.chatterGain.gain.value=0,this.chatterLfo=e.createOscillator(),this.chatterLfo.type="square",this.chatterLfo.frequency.value=18;let p=e.createGain();p.gain.value=.5;let g=e.createGain();g.gain.value=.5,this.chatterLfo.connect(p).connect(g.gain),u.connect(d).connect(g).connect(this.chatterGain).connect(this.master),this.chatterLfo.start(),h.start(),u.start(),this._loadCut(),this._loadMusic()}async _loadMusic(e=0){let t=this.ctx;if(!this.musicSrc)try{let n=await t.decodeAudioData((await q0()).slice(0)),s=0;for(let a=0;a<n.numberOfChannels;a++){let o=n.getChannelData(a),l=o.length-1;for(;l>s&&Math.abs(o[l])<.001;)l--;s=Math.max(s,l)}let r=t.createBufferSource();r.buffer=n,r.loop=!0,r.loopEnd=Math.min(n.duration,(s+1)/n.sampleRate+.05),r.connect(this.musicGain),r.start(),this.musicSrc=r}catch(n){console.warn("music not loaded",n),e<20&&setTimeout(()=>this._loadMusic(e+1),5e3)}}async _loadCut(e=0){let t=this.ctx;if(!this.cutSrc)try{let n=await t.decodeAudioData((await j0()).slice(0)),s=Math.floor(n.sampleRate*.4),r=n.length-s,a=t.createBuffer(n.numberOfChannels,r,n.sampleRate);for(let c=0;c<n.numberOfChannels;c++){let h=n.getChannelData(c),u=a.getChannelData(c);u.set(h.subarray(0,r));for(let d=0;d<s;d++){let p=d/s;u[d]=h[d]*Math.sin(p*Math.PI/2)+h[r+d]*Math.cos(p*Math.PI/2)}}let o=c=>{let h=t.createBufferSource();h.buffer=a,h.loop=!0;let u=t.createGain();return u.gain.value=0,h.connect(u).connect(this.master),h.start(0,c),{src:h,gain:u}};this.cutP=o(0),this.cutH=o(a.duration/2),this.cutSrc=this.cutP.src;let l=t.currentTime;this.scrapeGain.gain.setTargetAtTime(0,l,.03),this.chatterGain.gain.setTargetAtTime(0,l,.03)}catch(n){console.warn("cutting sound not loaded, using the synthesized one for now",n),e<40&&setTimeout(()=>this._loadCut(e+1),3e3)}}setScrape(e,t,n,s,r=0,a=0){if(!this.ctx)return;let o=this.ctx.currentTime,l=Ie(e,0,1),c=Ie(Math.log2(1+t)/4.5,0,1),h=Ie(r,0,1);if(this.cutSrc){let u=(d,p=s)=>.94+c*.12+d*.05+(p?.08:0);this.cutP.gain.gain.setTargetAtTime(l*$0*(1+n*.3),o,.04),this.cutP.src.playbackRate.setTargetAtTime(u(l),o,.08),this.cutH.gain.gain.setTargetAtTime(h*$0*X0*(1+a*.3),o,.04),this.cutH.src.playbackRate.setTargetAtTime(u(h,!1)*.97,o,.08);return}e=Math.max(l,h*X0),this.scrapeGain.gain.setTargetAtTime(e*.42,o,.04),this.scrapeBP.frequency.setTargetAtTime(900+l*1700+c*1500+(s?600:0),o,.05),this.chatterGain.gain.setTargetAtTime(l*(.12+n*.5),o,.05)}setMotor(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.motorOsc.frequency.setTargetAtTime(48*e,t,.3),this._sub.frequency.setTargetAtTime(96*e,t,.3),this.whine.frequency.setTargetAtTime(720*e,t,.3),this.chatterLfo.frequency.setTargetAtTime(18*e,t,.3)}_tone(e,t,n,s,r,a={}){let o=this.ctx,l=o.createOscillator();l.type=t,l.frequency.setValueAtTime(e,n),a.to&&l.frequency.exponentialRampToValueAtTime(a.to,n+s*.9);let c=o.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(r,n+(a.attack||.004)),c.gain.exponentialRampToValueAtTime(1e-4,n+s);let h=l;if(a.lp){let u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=a.lp,l.connect(u),h=u}h.connect(c).connect(this.master),l.start(n),l.stop(n+s+.05)}_noise(e,t,n,s,r,a,o=1){let l=this.ctx,c=l.createBufferSource();c.buffer=this.noise;let h=l.createBiquadFilter();h.type=s,h.Q.value=o,h.frequency.setValueAtTime(r,e),a&&h.frequency.exponentialRampToValueAtTime(a,e+t);let u=l.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(n,e+Math.min(.05,t*.3)),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(h).connect(u).connect(this.master),c.start(e,Math.random()*1.5),c.stop(e+t+.05)}_ok(){return this.ctx&&this.audible}tick(){if(!this._ok())return;let e=this.ctx.currentTime;e-this._lastTick<.06||(this._lastTick=e,this._tone(ae(2300,2900),"sine",e,.07,.05))}pling(){if(!this._ok())return;let e=this.ctx.currentTime,t=1318.5;this._tone(t,"sine",e,1.4,.22),this._tone(t*2.756,"sine",e,.7,.07),this._tone(t*5.404,"sine",e,.35,.03),this._tone(t*1.5,"triangle",e+.09,1.1,.12),this._tone(t*2,"sine",e+.09,.9,.06)}coin(e=0){if(!this._ok())return;let t=this.ctx.currentTime;if(t-this._lastCoin<.035)return;this._lastCoin=t;let n=1975*Math.pow(1.03,Math.min(e,12));this._tone(n,"square",t,.07,.035,{lp:5e3}),this._tone(n*1.335,"square",t+.06,.16,.035,{lp:5e3})}click(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(620,"sine",e,.06,.1,{to:420}),this._noise(e,.03,.05,"highpass",4e3)}upgrade(){if(!this._ok())return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,n)=>this._tone(t,"triangle",e+n*.055,.22,.14)),this._tone(2093,"sine",e+.22,.4,.05)}levelUp(){if(!this._ok())return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>this._tone(n,"triangle",e+s*.08,.5,.13)),[523.25,659.25,783.99].forEach(n=>this._tone(n*2,"sawtooth",e+.42,1.1,.05,{lp:2400,attack:.02})),this._tone(2093,"sine",e+.42,1.4,.08)}whoosh(){if(!this._ok())return;let e=this.ctx.currentTime;this._noise(e,.6,.25,"bandpass",300,2600,1.4)}sparkle(){if(!this._ok())return;let e=this.ctx.currentTime;for(let t=0;t<9;t++)this._tone(ae(2e3,4200),"sine",e+t*.05+ae(0,.03),.25,.05)}pop(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(260,"sine",e,.16,.18,{to:980})}thud(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(140,"sine",e,.18,.2,{to:60}),this._noise(e,.08,.06,"lowpass",900)}denied(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(180,"square",e,.12,.05,{lp:900}),this._tone(140,"square",e+.08,.14,.05,{lp:900})}},he=new pp;var J0="phc_A7dwye5bezVusbE2CBYmYW4MeBciMXfZPic3aQ2VfHj9",w1="https://eu.i.posthog.com",Q0="1.0.0",_p="Joel Schneider, supportbanah@gmail.com",eg="wtt_analytics",M1=15e3,b1=60,gp=400,S1=3e3,E1=/^(localhost|127\.0\.0\.1|\[::1\]|.*\.local|192\.168\..*|10\..*|172\.(1[6-9]|2\d|3[01])\..*)$/.test(location.hostname),T1=/\.github\.io$/.test(location.hostname),Y0=/[?&]debug/.test(location.search),A1=/[?&]track/.test(location.search),bt=null,Un=[],fp=!1,Z0=0,vp=0,mp=0,Ta={mobile:!1,lang:"en"},R1=0,C1=()=>{let i=new Uint8Array(12);return crypto&&crypto.getRandomValues?crypto.getRandomValues(i):i.forEach((e,t)=>{i[t]=Math.random()*256}),"p_"+Array.from(i,e=>e.toString(36).padStart(2,"0")).join("").slice(0,18)};function P1(){try{let i=JSON.parse(at.getItem(eg)||"null");if(i&&i.id)return i}catch{}return{id:C1(),first:Date.now(),sessions:0,play:0,notice:!1,off:!1}}function xr(){try{at.setItem(eg,JSON.stringify(bt))}catch{}}var tg=i=>i>=1e3?Number(i.toPrecision(3)):Math.round(i),Oc=i=>Math.round(i/6)/10;function K0(){let i=v;return{session:bt.sessions,min_session:Oc(vp),min_total:Oc(bt.play),level:i.level,coins:tg(i.coins||0),pieces:i.pieces,goal:i.goal?i.goal.i+1:0,workshop:i.pres?i.pres.order:1,pile_left:i.pres?i.pres.pile:0,stations:i.stations?i.stations.length:0,varnish:i.varnish?i.varnish.length:0,press:!!i.press,wood:i.wood,device:Ta.mobile?"mobile":"desktop",lang:Ta.lang,v:Q0}}function wr(i=!1){if(!Un.length||!ng()||fp&&!i)return;let e=Un.splice(0,100),t=JSON.stringify({api_key:J0,batch:e}),n=`${w1}/batch/`;if(i&&navigator.sendBeacon)try{if(navigator.sendBeacon(n,new Blob([t],{type:"text/plain"})))return}catch{}fp=!0,fetch(n,{method:"POST",body:t,keepalive:t.length<6e4,headers:{"Content-Type":"text/plain"}}).then(s=>{if(!s.ok&&s.status>=500)throw new Error(String(s.status))}).catch(()=>{Un=e.concat(Un).slice(-gp)}).finally(()=>{fp=!1})}function ng(){return!!J0&&!!bt&&!bt.off&&(!E1&&!T1||A1)}var Qe={get id(){return bt?bt.id:""},get enabled(){return!!bt&&!bt.off},get noticeSeen(){return!!bt&&bt.notice},get collecting(){return ng()},init({mobile:i,lang:e,hadSave:t}){Ta={mobile:!!i,lang:e||"en"},bt=P1(),bt.sessions++,xr(),Z0=performance.now();let n=Math.floor((Date.now()-bt.first)/864e5);this.track("session_start",{returning:bt.sessions>1,days_since_first:n,had_save:!!t,$set:{sessions:bt.sessions,level:v.level,workshop:v.pres?v.pres.order:1,device:Ta.mobile?"mobile":"desktop",lang:Ta.lang},$set_once:{first_seen:new Date(bt.first).toISOString(),first_version:Q0}}),setInterval(()=>wr(),M1),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?(this.track("app_hidden"),xr(),wr(!0)):this.track("app_visible")}),window.addEventListener("pagehide",()=>{this.track("session_end",{min_session:Oc(vp),real_min:Oc((performance.now()-Z0)/1e3)}),xr(),wr(!0)}),window.addEventListener("error",s=>{R1++<5&&this.track("js_error",{msg:String(s.message||"").slice(0,200),at:`${(s.filename||"").split("/").pop()}:${s.lineno||0}`})}),Y0&&(window.__analytics={meta:bt,queue:()=>Un,flush:()=>wr()})},track(i,e={},t=null){if(!bt)return;let n=Date.now();if(Y0&&console.log("[analytics]",i,e),bt.off)return;let s=Un[Un.length-1];if(t&&s&&s._m===t&&n-s._t<S1){let a=s.properties;a.count=(a.count||1)+1,e.cost!=null&&(a.cost=tg((a.cost||0)+e.cost));for(let o of Object.keys(e))o!=="cost"&&(a[o]=e[o]);Object.assign(a,K0()),s._t=n;return}let r={event:i,timestamp:new Date(n).toISOString(),properties:{distinct_id:bt.id,...K0(),...e}};t&&(Object.defineProperty(r,"_m",{value:t,enumerable:!1,writable:!0}),Object.defineProperty(r,"_t",{value:n,enumerable:!1,writable:!0})),Un.push(r),Un.length>gp&&Un.splice(0,Un.length-gp),Un.length>=50&&wr()},tick(i){!bt||document.visibilityState!=="visible"||(vp+=i,bt.play+=i,mp+=i,mp>=b1&&(mp=0,this.track("playing"),xr()))},flushNow(){xr(),wr(!0)},setLang(i){Ta.lang=i},setEnabled(i){bt&&(i||(this.track("analytics_off"),wr(!0),Un=[]),bt.off=!i,xr(),i&&this.track("analytics_on"))},markNotice(){!bt||bt.notice||(bt.notice=!0,xr())}};var Z=i=>document.getElementById(i),No=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),L1=No?14:30,Hc=No?.08:0,I1=["floatText","flyXp","flyPiece","flyChips","varnishPop","pressPop","stationPop","_bump","_flyCoinsNow"];function Ii(i,e){if(e=Math.round(Ie(e,0,1)*500)/500,i._k===e)return;let t=i._k!==void 0&&e<i._k-.2;t!==!!i._snap&&(i._snap=t,i.classList.toggle("snap",t)),i._k=e,i.style.transform=`scaleX(${e})`}var k1=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function Aa(i,e){let t=[];for(let r=0;r<=16;r++){let a=r/16,o=(e.ease||k1)(a),l=1-o,c=l*l*e.sx+2*l*o*e.mx+o*o*e.tx,h=l*l*e.sy+2*l*o*e.my+o*o*e.ty,u={offset:a,transform:`translate(${c.toFixed(1)}px, ${h.toFixed(1)}px) scale(${e.scale(a).toFixed(3)}) rotate(${e.rot(a).toFixed(1)}deg)`};e.fadeIn&&(u.opacity=a===0?0:1),t.push(u)}let s=i.animate(t,{duration:e.dur,delay:e.delay||0,easing:"linear",fill:"both"});return s.onfinish=()=>{i.remove(),e.done&&e.done()},s}var D1=0,N1='<svg viewBox="0 0 64 64"><path d="M32 5l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 24l18-2z" fill="#7fd6ff" stroke="#2a6fb0" stroke-width="4" stroke-linejoin="round"/><path d="M24 22l8-3" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>',bp=[5,4.2,3,4.6];function Fc(i,e,t){let n=$t[i],s=bp[i],r=t-s;switch(n.id){case"briquette":return`<rect x="${e-7}" y="${r}" width="14" height="${s}" rx="1.4" fill="${n.col}"/><path d="M${e-3} ${r+.6}v${s-1.2}M${e+2} ${r+.6}v${s-1.2}" stroke="${n.col2}" stroke-width="1"/>`;case"pellet":{let a="";for(let o=0;o<6;o++)a+=`<rect x="${e-7+o*2.4}" y="${r+o%2*1.2}" width="2" height="${s-1.2}" rx="1" fill="${o%2?n.col2:n.col}"/>`;return a}case"board":return`<rect x="${e-9}" y="${r}" width="18" height="${s}" rx="0.6" fill="${n.col}"/><path d="M${e-7} ${r+1}h1M${e-2} ${r+2}h1.5M${e+4} ${r+1.2}h1M${e+1} ${r+2.1}h.8" stroke="${n.col2}" stroke-width="0.9"/>`;default:return`<rect x="${e-8}" y="${r}" width="16" height="${s}" rx="1.6" fill="${n.col}"/><path d="M${e-7} ${r+s/2}q2 -1.6 4 0t4 0t4 0t3 0" stroke="${n.col2}" stroke-width="1" fill="none"/>`}}var U1='<span class="t-btn"><span class="t-do"><svg class="t-plus" viewBox="0 0 24 24" fill="none" stroke-linecap="round"><path d="M12 5.5v14M5 12.5h14" stroke="rgba(0,0,0,.28)" stroke-width="8"/><path d="M12 4.5v14M5 11.5h14" stroke="#fff" stroke-width="8"/><path d="M12 4.5v14M5 11.5h14" stroke="#3cbf4b" stroke-width="4.4"/></svg></span></span>',B1=2;function yp(i,e="#f2d49c",t="#c98640",n=!1){let a=112/i.len,o=1*a,l=Math.ceil(o*2+4*2),c=l/2,h=90,u=[],d=[];for(let f=0;f<=h;f++){let m=f/h,_=i.profile(m);_>=Mn&&(_=1);let y=116-m*(120-4*2);u.push(`${(c+_*a).toFixed(1)},${y.toFixed(1)}`),d.push(`${(c-_*a).toFixed(1)},${y.toFixed(1)}`)}let p=`M${u.join("L")}L${d.reverse().join("L")}Z`,g=`sg${++D1}`;return n?`<svg viewBox="0 0 ${l} 120"><path d="${p}" fill="#4a3424" opacity=".55"/></svg>`:`<svg viewBox="0 0 ${l} 120"><defs><linearGradient id="${g}" x1="0" x2="1">
    <stop offset="0" stop-color="${t}"/><stop offset=".38" stop-color="${e}"/><stop offset=".55" stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient>
    <linearGradient id="${g}h" x1="0" x2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path d="${p}" fill="url(#${g})"/><path d="${p}" fill="url(#${g}h)"/></svg>`}function xp(i){let e=[],t=[];for(let s=0;s<=60;s++){let r=s/60,a=i.profile(r);a>=Mn&&(a=1);let o=(10+r*80).toFixed(1);e.push(`${o},${(20-a*14).toFixed(1)}`),t.push(`${o},${(20+a*14).toFixed(1)}`)}return`M${e.join("L")}L${t.reverse().join("L")}Z`}function O1(i){let e=[];for(let t=2;t<=58;t++){let n=t/60,s=i.profile(n);s>=Mn&&(s=1),e.push(`${(10+n*80).toFixed(1)},${(20-s*14*.62).toFixed(1)}`)}return`M${e.join("L")}`}function wp(i,e,t){let n=parseInt(i.slice(1),16),s=parseInt(e.slice(1),16),r=a=>Math.round((n>>a&255)*(1-t)+(s>>a&255)*t);return`#${(1<<24|r(16)<<16|r(8)<<8|r(0)).toString(16).slice(1)}`}var H1=[[14,47],[32,47],[50,47],[23,31],[41,31],[32,15]];function zc(i,e=!1){let t="";for(let s=0;s<Math.min(i,6);s++){let[r,a]=H1[s];t+=`<circle cx="${r}" cy="${a}" r="9.2" fill="#e8b878" stroke="#7a4522" stroke-width="2.6"/><circle cx="${r}" cy="${a}" r="4.6" fill="none" stroke="#c98640" stroke-width="1.8"/><circle cx="${r}" cy="${a}" r="1.3" fill="#a86a30"/>`}return`<svg viewBox="0 0 64 64"><rect x="3" y="56" width="58" height="6" rx="2" fill="#8a5a32"/><rect x="7" y="61" width="8" height="3" fill="#5a3a1e"/><rect x="28" y="61" width="8" height="3" fill="#5a3a1e"/><rect x="49" y="61" width="8" height="3" fill="#5a3a1e"/>${t}${e?'<circle cx="32" cy="38" r="12" fill="#ffd23f" stroke="#e08a00" stroke-width="3"/><path d="M26 38l4.5 4.5L39 33" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':""}</svg>`}var ki=i=>Math.round(i).toLocaleString(di()==="de"?"de-DE":"en-US"),An=(i,e)=>{let t=e!=null?i.toFixed(e):String(i);return di()==="de"?t.replace(".",","):t},Mp=(i,e)=>i.max-e.max||(i.max?0:i.cost-e.cost),Sp=i=>`<span class="ico">${dt()}</span>\xD7${An(Math.round(i*10)/10)}`,ig=(i,e)=>Sp(i.value/e.value),Gc=class{constructor(e){if(this.game=e,this.shownCoins=0,this.pendingCoins=0,this.modalOpen=!1,this._modalOnClose=null,this._toastT=0,this._queue=[],this._domQ=[],this._domAcc=0,No){document.documentElement.classList.add("touch");for(let t of I1){let n=this[t];this[t]=(...s)=>{this._domQ.push(()=>n.apply(this,s))}}}this.stEls=[],this.vnEls=[],this._build()}_build(){Z("coinIco").innerHTML=dt(),Z("orderCoin").innerHTML=dt(),Z("feverIco").innerHTML=_e.flame,Z("hintHand").innerHTML=_e.hand,Z("btnCollection").innerHTML=`${Po("chest")}<span class="num-badge find-dot" style="display:none">!</span>`,Z("btnSettings").innerHTML=Po("gear"),Z("modalClose").innerHTML=Po("close");let e=Z("upgrades");e.innerHTML="",this.upEls={};for(let o of rc){let l=document.createElement("button");l.className="up",l.dataset.id=o.id,l.innerHTML=`
        <span class="up-ico">${Po(o.icon)}</span>
        <span class="up-txt"><span class="up-name"></span><span class="up-lvl"></span></span>
        <span class="up-badge"></span>
        <span class="up-cost"><span class="ico">${dt()}</span><span class="c"></span></span>`,e.appendChild(l);let c={root:l,name:l.querySelector(".up-name"),lvl:l.querySelector(".up-lvl"),cost:l.querySelector(".up-cost .c"),costIco:l.querySelector(".up-cost .ico"),badge:l.querySelector(".up-badge")};this.upEls[o.id]=c,this._holdToBuy(l,h=>this.game.buyUpgrade(o.id,h))}let t=document.createElement("div");t.className="cust hidden",t.innerHTML=`
      <span class="cust-face">${_e.customer}</span>
      <span class="cust-bubble">
        <span class="cust-want"><span class="cust-sil"></span><span class="cust-n"></span></span>
        <span class="cust-rew"><span class="ico">${dt()}</span><span class="c"></span></span>
        <button class="cust-ok">${_e.check}</button>
        <span class="cust-timer"><span></span></span>
        <svg class="cust-tail" viewBox="-30 -30 35 30" aria-hidden="true"><path class="f" d="M2.4 -25 L0 -24 Q-7 -19 -13.2 -10.6 Q-5 -13.5 0 -12 L2.4 -11.5 Z"/><path class="s" d="M0 -24 Q-7 -19 -13.2 -10.6 Q-5 -13.5 0 -12"/></svg>
      </span>`,Z("order").appendChild(t);let n=o=>t.querySelector(o);this._cust={root:t,sil:n(".cust-sil"),n:n(".cust-n"),rew:n(".cust-rew .c"),ok:n(".cust-ok"),timer:n(".cust-timer > span"),face:n(".cust-face")},this._cust.ok.addEventListener("click",()=>{he.unlock(),this.game.acceptOrder()});let s=document.createElement("button");s.id="pileBtn",s.className="pile",s.innerHTML=`<span class="pile-ico"></span><span class="job-body"><span class="job-label"></span><span class="pilebar"><span id="pileFill"></span><span class="pile-size" aria-hidden="true"></span><span id="pileText"></span></span></span><span class="job-rew"><span class="ico">${_e.brief}</span><span class="c"></span></span>`,Z("stats").appendChild(s),this._pile={root:s,ico:s.querySelector(".pile-ico"),fill:s.querySelector("#pileFill"),text:s.querySelector("#pileText"),label:s.querySelector(".job-label"),rew:s.querySelector(".job-rew .c"),size:s.querySelector(".pile-size")},this._placeJob(),s.addEventListener("click",()=>{he.click(),v.pres.pile<=0?this.game.deliver():this.openOrder()}),Z("goalIco").innerHTML=_e.target,Z("pointerHand").innerHTML=_e.hand;let r=()=>{v.goal&&ks(v.goal)?this.game.claimGoal():(he.click(),this.openGoals())};Z("goal").addEventListener("click",r),Z("goal").addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),r())}),Z("btnCollection").addEventListener("click",()=>{he.click(),this.openCollection()}),Z("btnSettings").addEventListener("click",()=>{he.click(),this.openSettings()});let a=Z("btnBench");a.classList.remove("hidden"),a.classList.add("shop-btn"),a.innerHTML=`<span class="ico sb-up">${_e.up}</span><span class="ico sb-coin">${dt()}</span><span class="sb-lbl"></span><span class="num-badge" style="display:none"></span>`,a._badge=a.querySelector(".num-badge"),a.addEventListener("click",()=>{performance.now()-(this._sideClosedAt||0)<600||(he.click(),this.openShop())}),document.addEventListener("pointerdown",o=>{!this.modalOpen||!this._modalSide||this._modalLocked||Z("modalCard").contains(o.target)||(a.contains(o.target)&&(this._sideClosedAt=performance.now()),this.closeModal())},!0),this._buildTags(),Z("modalClose").addEventListener("click",()=>{he.click(),this.closeModal()}),Z("modal").addEventListener("pointerdown",o=>{o.target===Z("modal")&&!this._modalLocked&&this.closeModal()}),this.applyTexts()}_holdToBuy(e,t){let n=null,s=0,r=null,a=()=>{let h=t(s>0);return s++,h||l(),h},o=()=>{a()&&(n=setTimeout(o,Math.max(55,170-s*12)))},l=()=>{clearTimeout(n),n=null};e.addEventListener("pointerdown",h=>{if(h.button!==void 0&&h.button!==0)return;he.unlock(),s=0,l(),h.stopPropagation();let u=h.pointerType!=="mouse";if(r={x:h.clientX,y:h.clientY,id:h.pointerId,touch:u},!u){a()&&(n=setTimeout(o,380));return}e.classList.add("press"),n=setTimeout(()=>{r&&o()},450)}),e.addEventListener("pointermove",h=>{!r||!r.touch||h.pointerId!==r.id||Math.hypot(h.clientX-r.x,h.clientY-r.y)>12&&c()});let c=()=>{l(),r=null,e.classList.remove("press")};e.addEventListener("pointerup",h=>{let u=r;if(u&&u.touch&&h.pointerId===u.id&&s===0){let d=e.getBoundingClientRect();h.clientX>=d.left-6&&h.clientX<=d.right+6&&h.clientY>=d.top-6&&h.clientY<=d.bottom+6&&Math.hypot(h.clientX-u.x,h.clientY-u.y)<=12&&a()}c()}),e.addEventListener("click",h=>h.stopPropagation());for(let h of["pointerleave","pointercancel"])e.addEventListener(h,c);e.addEventListener("contextmenu",h=>h.preventDefault())}_tap(e,t){let n=null;e.addEventListener("pointerdown",s=>{n={x:s.clientX,y:s.clientY,t:performance.now()}}),e.addEventListener("click",s=>{s.stopPropagation(),!(No&&n&&performance.now()-n.t>900)&&(he.unlock(),t(s))})}applyTexts(){document.documentElement.lang=di();for(let e of rc)this.upEls[e.id].name.textContent=B("up_"+e.id);Z("btnBench").querySelector(".sb-lbl").textContent=B("sh_btn"),this.refreshUpgrades(!0),this.refreshBadges(),this._goalKey=null,this.refreshGoal(),this.rebuildStations(),this.refreshPile(!0)}update(e){if(Hc){if(this._domAcc+=e,this._domAcc<Hc)return;if(e=this._domAcc,this._domAcc=0,this._bars){let r=this._bars;this._bars=null,this._setProgress(r.p),this._setFever(r.v,r.on)}let s=this._domQ;this._domQ=[];for(let r of s)r()}let t=Math.max(0,v.coins-this.pendingCoins);Math.abs(t-this.shownCoins)<.5?this.shownCoins=t:this.shownCoins=Nt(this.shownCoins,t,12,e);let n=Ae(this.shownCoins);n!==this._coinTxt&&(this._coinTxt=n,Z("coinText").textContent=n),this._refreshTimer=(this._refreshTimer||0)-e,this._refreshTimer<=0&&(this._refreshTimer=.15,this.refreshUpgrades(),this.refreshBadges(),this.refreshReveal(),this.refreshGoal(),this.refreshCust(),this.refreshStations(),this._refreshTags(),this._refreshShop(),this._refreshShopBtn(),this._sizeShopBtn()),this._placeTags(),this._syncShopCoins(),this._tickT=(this._tickT||0)-e,this._tickT<=0&&(this._tickT=No?.08:.05,this.tickStations(),this.tickVarnish(),this.tickPress()),this._ptrT=(this._ptrT||0)-e,this._ptrT<=0&&(this._ptrT=.1,this.updatePointer()),this._toastT>0&&(this._toastT-=e,this._toastT<=0&&Z("toast").classList.remove("show"))}setLevel(e){if(Z("lvlNum").textContent=v.level,Z("lvlWord").textContent=B("level"),Z("xpFill").style.width=`${Ie(v.xp/wa()*100,0,100)}%`,Z("xpText").textContent=`${Ae(Math.floor(v.xp))} / ${Ae(wa())} XP`,e){let t=Z("lvlBadge");t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}}setOrder(e,t,n,s,r){Z("orderIcon").innerHTML=yp(e,n,s),Z("orderShape").textContent=je(e.name),Z("orderWood").textContent=t,Z("orderWood").classList.toggle("special",!!r)}refreshCust(e){let t=this._cust,n=v.cust,s=n?`${n.st}|${n.s}|${n.w}|${n.n}|${n.done}`:"";if(e||s!==t._key){let r=t.root.classList.contains("hidden");if(t._key=s,t.root.classList.toggle("hidden",!n),Z("hud").classList.toggle("cust-on",!!n),n){let a=Mt.find(l=>l.id===n.s)||Mt[0],o=Ye(n.w)||Ye();t._sil!==`${n.s}|${n.w}`&&(t._sil=`${n.s}|${n.w}`,t.sil.innerHTML=yp(a,o.colA,o.colB)),t.root.classList.toggle("offer",n.st==="offer"),t.root.classList.toggle("active",n.st!=="offer"),t.n.innerHTML=n.st==="offer"?`<b>\xD7${n.n}</b>`:`<b>${Math.min(n.done,n.n)}</b><span class="of">/${n.n}</span>`,t.rew.textContent=Ae(n.reward),r&&(t.root.classList.remove("pop"),t.root.offsetWidth,t.root.classList.add("pop")),n.st!=="offer"&&n.done>0&&(t.face.classList.remove("bump"),t.face.offsetWidth,t.face.classList.add("bump"))}r===!!n&&this.onLayout&&this.onLayout()}n&&n.st==="offer"&&(t.timer.style.width=`${Ie(n.left/40,0,1)*100}%`)}custCenter(){let e=this._cust.root.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2}}setPieceNo(e=this._pieceN){if(e==null)return;this._pieceN=e;let t=e<1e5?e.toLocaleString(di()==="de"?"de-DE":"en-US"):Ae(e),n=B("piece_no",{n:t});n!==this._pieceNo&&(this._pieceNo=n,Z("pieceNo").textContent=n)}setOrderValue(e,t){Z("orderValue").textContent=Ae(e);let n=[];t&&n.push('<span class="mult-tag fire">\xD72</span>');let s=n.join("");s!==this._multHtml&&(this._multHtml=s,Z("orderMult").innerHTML=s)}setProgress(e){Hc?(this._bars||(this._bars={p:0,v:0,on:!1})).p=e:this._setProgress(e)}setFever(e,t){if(Hc){let n=this._bars||(this._bars={p:this._lastP||0,v:0,on:!1});n.v=e,n.on=t}else this._setFever(e,t)}_setProgress(e){this._lastP=e;let t=Math.floor(e*100+1e-6);Ii(Z("progFill"),e),t!==this._pct&&(this._pct=t,Z("progText").textContent=`${t}%`)}_setFever(e,t){Ii(Z("feverFill"),e),t!==this._feverOn&&(this._feverOn=t,Z("feverBar").classList.toggle("on",t),Z("feverGlow").classList.toggle("on",t))}showHint(e,t,n){let s=Z("hint");e!==this._hintOn&&(this._hintOn=e,s.classList.toggle("show",e)),e&&t!==void 0&&(s.style.left=`${t.toFixed(0)}px`,s.style.top=`${n.toFixed(0)}px`)}refreshUpgrades(e){for(let t of rc){let n=this.upEls[t.id],s=v.up[t.id],r=va(t.id),a=jn(t.id),o=!r&&v.coins>=a,l=`${B("lvl")} ${s} \xB7 ${this._effText(t.id)}`;(e||n._lvl!==l)&&(n._lvl=l,n.lvl.textContent=l);let c=r?B("max"):Ae(a);(e||n._cost!==c)&&(n._cost=c,n.cost.textContent=c,n.costIco.style.display=r?"none":""),n.root.classList.toggle("can",o),n.root.classList.toggle("maxed",r);let h=s?String(s):"";n._badge!==h&&(n._badge=h,n.badge.textContent=h)}}_effText(e){let t=Sn(e);return e==="tool"?`${(Sn("width")*10).toFixed(1)}\xA0mm`:""}flashUpgrade(e){if(!this.upEls[e])return;let t=this.upEls[e].root;t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash")}refreshReveal(){let e=v.pres.order>1,t={lvlRow:e||v.level>=2||v.stats.upgrades>=1,btnCollection:e||ya()>0};for(let n in t){let s=Z(n);s&&s._shown!==t[n]&&(s._shown=t[n],s.classList.toggle("later-hidden",!t[n]),t[n]&&this._revealed&&(s.classList.remove("pop"),s.offsetWidth,s.classList.add("pop")))}this._revealed=!0,this.syncFindDot()}refreshBadges(){}machineFloat(e,t,n,s,r=0){let o=performance.now(),l=this._mFloats||(this._mFloats=new Map);for(let[g,f]of l)(o-f.born>1300||!f.el.isConnected)&&l.delete(g);let c=g=>!e.startsWith("st")&&Math.round(2+Math.log10(Math.max(1,g)))<4,h=l.get(e);h?(h.v+=s,h.n=(h.n||0)+r,clearTimeout(h.timer),h.el.remove()):(h={v:s,n:r,x:t,base:n},l.set(e,h));let u=h.el=document.createElement("div"),d=`+${Ae(h.v)}`;h.n>0?(u.className="float earn mpc",u.innerHTML=`<span class="mpc-n"><span class="ico">${_e.log}</span>+${h.n}</span><span class="mpc-c"><span class="ico">${dt()}</span>${d}</span>`):(u.className=`float earn ${c(h.v)?"small":""}`,u.innerHTML=`<span class="ico">${dt()}</span>${d}`),u.style.left=`${t}px`,this._fxFontKey!==innerWidth+"x"+innerHeight&&(this._fxFontKey=innerWidth+"x"+innerHeight,this._fxFont=parseFloat(getComputedStyle(Z("fx")).fontSize)||11),h.n>0?(h.h=this._fxFont*2.4*1.6,h.w=this._fxFont*2.4*Math.max(1.25+.52*(1+String(h.n).length),.55*(1.25+.52*d.length))):(h.h=this._fxFont*(c(h.v)?1.8:2.4),h.w=h.h*(1.25+.52*d.length)),h.born=o;let p=h.base;for(let g=0;g<6;g++){let f=null;for(let m of l.values()){if(m===h)continue;let _=m.y-m.h*((o-m.born)/1300);Math.abs(m.x-t)<(m.w+h.w)/2+4&&Math.abs(_-p)<(m.h+h.h)/2+2&&(f={risen:_,o:m})}if(!f)break;p=f.risen-(f.o.h+h.h)/2-2}h.y=p,u.style.top=`${p}px`,Z("fx").appendChild(u),h.timer=setTimeout(()=>u.remove(),1400)}floatText(e,t,n,s=""){let r=document.createElement("div");r.className=`float ${s}`,r.style.left=`${e}px`,r.style.top=`${t}px`,r.innerHTML=n,Z("fx").appendChild(r),setTimeout(()=>r.remove(),1400)}flyCoins(e,t,n,s){this.pendingCoins+=n,this._flyCoinsNow(e,t,n,s)}_flyCoinsNow(e,t,n,s){let r=innerWidth+"x"+innerHeight+"|"+Math.floor(performance.now()/3e3);if(this._coinTgtKey!==r||!this._coinTgt){let c=Z("coinIco").getBoundingClientRect();c.width>0&&(this._coinTgtKey=r),this._coinTgt={x:c.left+c.width/2,y:c.top+c.height/2}}let a=this._coinTgt.x,o=this._coinTgt.y;this._flying=this._flying||0,s=Math.max(1,Math.min(s,L1-this._flying)),this._flying+=s;let l=n/s;for(let c=0;c<s;c++){let h=document.createElement("div");h.className="fly-coin",h.innerHTML=dt(),Z("fx").appendChild(h);let u=e+ae(-30,30),d=t+ae(-20,20),p=u+ae(-120,120),g=d+ae(-140,-30);Aa(h,{sx:u,sy:d,mx:p,my:g,tx:a,ty:o,dur:650+ae(0,200),delay:c*45,scale:f=>f<.15?f/.15:1-Math.max(0,f-.85)*2.5,rot:f=>f*540,done:()=>{this._flying=Math.max(0,this._flying-1),this.pendingCoins=Math.max(0,this.pendingCoins-l),he.coin(c),this._bump(Z("coinBox"))}})}clearTimeout(this._pendingReset),this._pendingReset=setTimeout(()=>{this.pendingCoins=0,this._flying=0},2500)}flyXp(e,t,n,s,r){let a=!1,o=()=>{a||(a=!0,this.setLevel(r),this._bump(Z("lvlRow")))};setTimeout(o,1100),(s>1||n>1)&&this.floatText(e,t+16,`+${n} XP`,"xp");let l=Z("lvlBadge").getBoundingClientRect(),c=l.left+l.width/2,h=l.top+l.height/2;for(let u=0;u<s;u++){let d=document.createElement("div");d.className="fly-xp",d.innerHTML=N1,Z("fx").appendChild(d);let p=e+ae(-25,25),g=t+ae(-15,15),f=p+ae(-90,90),m=g+ae(-110,-20);Aa(d,{sx:p,sy:g,mx:f,my:m,tx:c,ty:h,dur:700+ae(0,150),delay:120+u*70,scale:_=>_<.15?_/.15:1-Math.max(0,_-.85)*2.5,rot:_=>_*360,done:o})}}_bump(e){let t=performance.now();t-(e._bumpT||0)<200||(e._bumpT=t,e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"))}banner(e,t="",n=!1){let s=Z("banner");s.innerHTML=`${e}${t?`<small>${t}</small>`:""}`,s.classList.remove("show"),s.classList.toggle("long",n),s.offsetWidth,s.classList.add("show")}shapeBanner(e,t){this.banner(B("new_shape"),`${B("level_up",{n:e})} \xB7 ${t.map(n=>`${je(n.name)} \xD7${An(n.mult)}`).join(" \xB7 ")}`)}comboText(e,t,n){this.floatText(e,t-125,`${B("combo")} \xD7${n}`,`combo c${Math.min(n,6)}`)}woodFloat(e,t,n,s){this.floatText(e,t,`<span class="ico">${dt()}</span>${n} \xD7${An(s)}`,"woodx")}toast(e,t=2.2){let n=Z("toast");n.textContent=e,n.classList.add("show"),this._toastT=t}measureInsets(){let e=window.innerHeight,t=window.innerWidth,n=e>=t,s=p=>p&&!p.classList.contains("hidden")&&p.offsetParent!==null;this._placeJob();let r=0,a=["stats","order","menu","pileBtn"];for(let p of a)r=Math.max(r,Z(p).getBoundingClientRect().bottom);let o=null,l=null;if(this._ptop){let p=Z("btnBench").getBoundingClientRect();p.height&&(o=r,l=p.left,r=Math.max(r,p.bottom))}let c=Z("bottom").getBoundingClientRect().top,h=0,u=0,d=Z("goal");if(n)s(d)&&(r=Math.max(r,d.getBoundingClientRect().bottom),o!=null&&(o=Math.max(o,d.getBoundingClientRect().bottom)));else{s(d)&&(h=d.getBoundingClientRect().right);let p=Z("btnBench").getBoundingClientRect();p.width&&(h=Math.max(h,t-p.left)),u=h}return{top:r+6,bottom:Math.max(0,e-c)+6,left:h,right:u,topSide:o==null?null:o+6,cutX:l}}hudSides(){let e=window.innerWidth,t=0,n=0;for(let s of["stats","pileBtn","goal","statsCol"]){let r=Z(s);!r||r.offsetParent===null||r.classList.contains("hidden")||(t=Math.max(t,r.getBoundingClientRect().right))}for(let s of["menu","btnBench"]){let r=Z(s);if(!r||r.offsetParent===null)continue;let a=r.getBoundingClientRect();a.width&&(n=Math.max(n,e-a.left))}return{left:t+6,right:n+6}}hudTopIn(e,t){let n=0;for(let s of["stats","pileBtn","order","menu","goal","btnBench"]){let r=Z(s);if(!r||r.offsetParent===null||r.classList.contains("hidden"))continue;let a=r.getBoundingClientRect();a.right>e&&a.left<t&&a.top<window.innerHeight/2&&(n=Math.max(n,a.bottom))}return n+6}refreshPile(e=!1,t=!1){let n=this._pile;if(!n)return;let s=v.pres,r=Tn(s.order),a=s.pile<=0,o=r-s.pile,l=o/r,c=a?0:Math.max(1,Math.ceil(s.pile/r*6)),h=`${s.pile}|${s.order}|${di()}|${qn()}`;if(h===this._pileKey&&!t)return;this._pileKey=h,c!==this._pileLogs&&(this._pileLogs=c,n.ico.innerHTML=zc(c,a)),n.root.classList.toggle("done",a),n.label.textContent=B("job_title"),n.root.setAttribute("aria-label",B("job_title")),n.rew.textContent=Ae(qn());let u=`<span class="of">/${ki(r)}</span>`;a?(n.text.textContent=B("job_deliver"),n.size.textContent=B("job_deliver")):(n.text.innerHTML=`<b>${ki(o)}</b>${u}`,n.size.innerHTML=`<b>${ki(r)}</b>${u}`),t?(n.fill.style.transition="none",Ii(n.fill,0),n.fill.offsetWidth,n.fill.style.transition="",n.fill._k=-1,Ii(n.fill,l),n.root.classList.remove("intro"),n.root.offsetWidth,n.root.classList.add("intro"),setTimeout(()=>n.root.classList.remove("intro"),2600)):Ii(n.fill,l),a&&this._pileDone===!1&&this._bump(n.root),this._pileDone=a}_placeJob(){let e=this._pile&&this._pile.root;if(!e)return;let t=window.innerHeight>=window.innerWidth;if(this._ptop===t)return;this._ptop=t;let n=Z("top"),s=Z("goal"),r=Z("btnBench"),a=Z("statsCol");a||(a=document.createElement("div"),a.id="statsCol",n.insertBefore(a,n.firstChild));let o=Z("pgRow");o||(o=document.createElement("div"),o.id="pgRow",n.appendChild(o)),t?(n.insertBefore(Z("stats"),a),o.append(e,s),n.append(o,r)):(a.append(Z("stats"),e),Z("hud").insertBefore(s,Z("stations")),Z("menu").insertBefore(r,Z("menu").firstChild)),n.classList.toggle("ptop",t),Z("stats").classList.toggle("split",t),e.classList.add("row"),r.classList.toggle("big",t)}syncFindDot(){let e=Z("btnCollection").querySelector(".find-dot");e&&(e.style.display=v.flags.findDot?"":"none")}flyFind(e,t,n,s){this.refreshReveal();let r=Z("btnCollection"),a=r.getBoundingClientRect(),o=()=>{this.syncFindDot(),this._bump(r)};if(!a.width){o();return}let l=document.createElement("img");l.className="fly-find",l.src=Do()[e.id],Z("fx").appendChild(l);let c=a.left+a.width/2,h=a.top+a.height/2;Aa(l,{sx:t,sy:n,mx:t+(c-t)*.25,my:Math.min(n,h)-120,tx:c,ty:h,dur:s?1100:800,delay:s?250:80,scale:u=>u<.2?1+u*2.5:1.5-(u-.2)*1.1,rot:u=>Math.sin(u*Math.PI*2)*15,done:o})}flyToJob(e,t){let n=this._pile;if(!n||v.pres.pile<=0||this.modalOpen||(this._logFly=this._logFly||0,this._logFly>=3))return;let s=n.fill.parentElement.getBoundingClientRect();if(!s.width)return;this._logFly++;let r=document.createElement("div");r.className="fly-log",r.innerHTML=_e.log,Z("fx").appendChild(r);let a=s.left+Math.max(10,s.width*Ie(1-v.pres.pile/Tn(v.pres.order),0,1)),o=s.top+s.height/2;Aa(r,{sx:e,sy:t,mx:e+(a-e)*.3+ae(-40,40),my:Math.min(t,o)-60,tx:a,ty:o,dur:700,delay:120,scale:l=>l<.15?l/.15:1-Math.max(0,l-.8)*2,rot:l=>l*200,done:()=>{this._logFly=Math.max(0,this._logFly-1),r.remove(),this._bump(n.root)}})}_perkEffText(e,t){let n=e.eff(t);switch(e.id){case"tools":case"worth":return`+${Math.round((n-1)*100)} %`;case"trader":return je(lt[Math.min(n,lt.length-1)].name);case"capital":return n?Ae(n):"0";case"night":return`${Math.round((Rs()-mr("night")+n)/3600)} h`;default:return""}}_perkShop(){let e=document.createElement("div");e.className="perks";let t=()=>{let n=v.pres.briefe;e.innerHTML=`<div class="perk-head"><span class="ico">${_e.brief}</span><span>${B("briefe")}</span><b>${Ae(n)}</b></div>
        <div class="perk-grid">${To.map(s=>{let r=ui(s.id),a=Sc(s.id),o=a?0:bc(s.id),l=this._perkEffText(s,r),c=a?"":this._perkEffText(s,r+1),h=s.icon==="bag"?_e.bag:s.icon==="coins"?_e.coins:_e[s.icon];return`<div class="perk ${a?"maxed":""}" data-id="${s.id}">
            <span class="perk-ico">${h}</span>
            <span class="perk-lvl"><b>${r}</b><small>/${s.max}</small></span>
            <span class="perk-body"><span class="perk-name">${B("perk_"+s.id)}</span>
              <span class="perk-d">${B("perk_"+s.id+"_d")}</span>
              <span class="perk-eff">${r||s.id==="night"||s.id==="trader"?`<b>${l}</b>`:""}${a?"":`${r||s.id==="night"||s.id==="trader"?" \u2192 ":""}<b class="nx">${c}</b>`}</span></span>
            <span class="perk-btns">
              ${r>0?`<button class="perk-sell" aria-label="\u2212"><span>\u2212</span><small><span class="ico">${_e.brief}</span>${Ec(s.id)}</small></button>`:""}
              ${a?`<span class="perk-max">${B("max")}</span>`:`<button class="btn perk-buy ${n>=o?"":"disabled"}"><span class="ico">${_e.brief}</span>${o}</button>`}
            </span>
          </div>`}).join("")}</div>`,e.querySelectorAll(".perk-buy").forEach(s=>{this._tap(s,()=>{let r=s.closest(".perk").dataset.id;if(this.game.buyPerk(r)){t();let a=e.querySelector(`.perk[data-id="${r}"]`);a&&a.classList.add("bought")}})}),e.querySelectorAll(".perk-sell").forEach(s=>{this._tap(s,()=>{let r=s.closest(".perk").dataset.id;if(this.game.sellPerk(r)){t();let a=e.querySelector(`.perk[data-id="${r}"]`);a&&a.classList.add("sold")}})})};return t(),{root:e,render:t}}_presHow(){let e=Tn(v.pres.order);return`<div class="pres-how">
      <span class="how-step"><span class="how-ico">${zc(6,!1)}</span><span class="how-t">${B("how_1",{n:ki(e)})}</span></span>
      <span class="how-arr"></span>
      <span class="how-step"><span class="how-ico ico">${_e.brief}</span><span class="how-t">${B("how_2")}</span></span>
      <span class="how-arr"></span>
      <span class="how-step"><span class="how-ico ico">${_e.chisel}</span><span class="how-t">${B("how_3")}</span></span>
    </div>
    <div class="pres-tip">${B("how_tip",{n:pc+1})}</div>`}openOrder(){Qe.track("open",{what:"big_order"});let e=v.pres,t=Tn(e.order),n=document.createElement("div"),s=e.pile/t,r=Math.max(0,t-e.pile);if(n.innerHTML=`
      <div class="ord-top">
        <span class="ord-pile">${zc(e.pile<=0?0:Math.max(1,Math.ceil(s*6)),e.pile<=0)}</span>
        <span class="ord-info">
          <span class="bar ord-bar"><span style="transform:scaleX(${(r/t).toFixed(3)})"></span><b>${ki(r)} / ${ki(t)} ${B("job_units")}</b></span>
          <span class="ord-rew">${B("reward")}: <span class="ico">${_e.brief}</span><b>${qn()}</b>${e.bonus?`<small class="ord-bonus">${B("incl_bonus",{n:e.bonus})}</small>`:""}</span>
        </span>
      </div>${this._presHow()}`,n.appendChild(this._perkShop().root),e.pile<=0){let a=document.createElement("div");a.className="btn-row",a.innerHTML=`<button class="btn big"><span class="ico">${_e.brief}</span>${B("deliver")} +${qn()}</button>`,this._tap(a.firstElementChild,()=>{this.closeModal(),this.game.deliver()}),n.appendChild(a)}this.openModal({title:B("pile",{n:e.order}),sub:B("pile_sub"),body:n,cls:"wide"})}_dlvNewMachines(){let e=v.pres.order,t=o=>xs[Math.min(xs.length-1,Math.max(0,o-1))],n=t(e),s=t(e+1),a=[["st",_e.station],["sd",_e.sand],["vn",_e.varnish],["pr",_e.press]].filter(([o])=>s[o]>n[o]).map(([o,l],c)=>`<span class="dlv-mach" style="animation-delay:${.35+c*.15}s">
          <span class="dlv-mach-ico">${l}${n[o]===0?`<b class="dlv-new">${B("new_badge")}</b>`:""}</span>
          <span class="dlv-mach-n">+${s[o]-n[o]}</span>
          <small>${B("mach_"+o)}</small>
        </span>`).join("");return a?`<div class="dlv-machs"><div class="dlv-machs-h">${B("dlv_new",{n:e+1})}</div><div class="dlv-machs-row">${a}</div></div>`:""}showDeliver(e){let t=document.createElement("div");t.innerHTML=`
      <div class="dlv-big"><span class="ico">${_e.brief}</span>+${e}</div>
      ${this._dlvNewMachines()}
      <div class="pres-tip">${B("dlv_tip")}</div>
      <div class="dlv-shop"></div>
      <div class="dlv-keep"><span class="keep"><span class="ico">${_e.check}</span><b>${B("stays")}:</b> ${B("stays_list")}</span><span class="fresh"><b>${B("resets")}:</b> ${B("resets_list")}</span></div>
      <div class="btn-row"><button class="btn big" data-a="go"><span class="ico">${_e.station}</span>${B("new_workshop")}</button></div>`,t.querySelector(".dlv-shop").appendChild(this._perkShop().root);let n=!1;t.querySelector('[data-a="go"]').addEventListener("click",()=>{n||(n=!0,he.click(),this.game.newWorkshop())}),this.openModal({title:B("delivered",{n:v.pres.order}),body:t,cls:"center wide"})}fadeOut(e){let t=document.createElement("div");t.className="fadeout",document.body.appendChild(t),setTimeout(e,650)}refreshGoal(){let e=v.goal,t=Z("goal");if(!e){t.classList.add("hidden");return}t.classList.remove("hidden");let n=`${e.i}|${e.type}|${e.target}`;n!==this._goalKey&&(this._goalKey=n,Z("goalHead").textContent=B("goal",{n:e.i+1}),t.setAttribute("aria-label",`${B("goal",{n:e.i+1})}: ${hp(e)}`),t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"));let[s,r]=Bc(e),a=s>=r,o=`<b>${Ae(Math.min(s,r))}</b><span class="of">/${Ae(r)}</span>`;o!==this._goalProg&&(this._goalProg=o,Z("goalProg").innerHTML=o);let l=`${a}|${e.reward}`;l!==this._goalBtn&&(this._goalBtn=l,Z("goalBtn").innerHTML=a?`<span>${B("claim")}</span><span class="r"><span class="ico">${dt()}</span>${Ae(e.reward)}</span>`:`<span class="r"><span class="ico">${dt()}</span>${Ae(e.reward)}</span>`),t.classList.toggle("done",a);let c=`${o}|${l}|${this._ptop}|${window.innerWidth}`;c!==this._goalFitKey&&(this._goalFitKey=c,this._fitGoal())}_fitGoal(){let e=Z("goal");if(e.style.removeProperty("--gfit"),!this._ptop||e.classList.contains("hidden"))return;let t=1;for(let n=0;n<3;n++){let s=e.scrollWidth,r=e.clientWidth;if(s<=r+.5)break;t*=Math.max(.6,r/s*.97),e.style.setProperty("--gfit",t.toFixed(3))}}openGoals(){Qe.track("open",{what:"goals"});let e=v.goal,t=new Map,n=e?e.i:Li;for(let a=0;a<Math.min(Li,n);a++)t.set(a,{g:Ds(a,0),st:"done"});for(let a of v.goalLog||[])(!e||a.i<e.i)&&t.set(a.i,{g:a,st:"done"});e&&t.set(e.i,{g:e,st:"now"});for(let a=e?e.i+1:Li;a<Li;a++)t.set(a,{g:Ds(a,0),st:"next"});let s=document.createElement("div");s.className="goal-list";for(let a of[...t.keys()].sort((o,l)=>o-l)){let{g:o,st:l}=t.get(a),c=document.createElement("div");c.className=`gl-row ${l}`;let h;if(l==="done")h=`<span class="gl-ok">${_e.check}</span>`;else{let[u,d]=Bc(o);h=l==="now"?`<span class="gl-prog"><b>${Ae(Math.min(u,d))}</b><span class="of">/${Ae(d)}</span></span>`:""}c.innerHTML=`
        <span class="gl-n">${a+1}</span>
        <span class="gl-txt">${hp(o)}</span>
        ${h}
        <span class="gl-rew"><span class="ico">${dt()}</span>${Ae(o.reward)}</span>`,s.appendChild(c)}this.openModal({title:B("goals_title"),body:s,cls:"goals"});let r=s.querySelector(".gl-row.now");r&&r.scrollIntoView({block:"center"})}get stationsOpen(){return!1}openStations(){Qe.track("open",{what:"stations"}),this.openShop()}closeStations(){}toggleStations(){}get sel(){return null}select(){}_speedInfo(e,t){let n,s,r;if(e==="st"){let a=v.stations[t];if(!a)return null;n=a.lvl,s=n>=ci,r=fa(n)}else{if(e==="sd")return null;if(e==="vn")return null;{let a=v.press;if(!a)return null;n=a.lvl,s=n>=hr,r=So(n)}}return{lvl:n,max:s,cost:r,can:!s&&v.coins>=r}}_buySpeed(e,t,n){let s=this.game,r=v.coins,a=e==="st"?s.buyStationSpeed(t,n):s.buyPressSpeed(n);if(v.coins<r){this.workshop&&this.workshop.upgradeFx(e,t);let o=this._tagEls.get("u"+e+t);o&&(o.classList.remove("flash"),o.offsetWidth,o.classList.add("flash"))}return a}_shopRows(){let e=Dn(),t=this.game,n=v.stations.length,s=Ai(),r=Ls(),a=v.varnish.length,o=Ri(),l=v.press,c=Math.min(qt.length-1,Math.max(e.fin,Ri())),h=$t.length-1,u=[...["tool"].map(m=>{let _=wi.find(x=>x.id===m),y=As(m)?["log",je(lt.find(x=>!v.woods.includes(x.id)).name)]:null;return{id:m,grp:"main",name:B("up_tool"),label:B("up_tool"),n:v.up[m],of:_.max,lv:0,cost:jn(m),need:y,buy:x=>t.buyUpgrade(m,x)}}),this._woodRow(),{id:"helper",grp:"main",name:B("up_helper"),label:B("up_helper"),n:v.up.helper,of:wi.find(m=>m.id==="helper").max,lv:0,cost:jn("helper"),buy:m=>t.buyUpgrade("helper",m),big:!v.up.helper},{id:"st",grp:"st",name:B("sh_st"),label:B("sh_st"),n,of:Math.min(ys,e.st),cost:Si(n),buy:()=>t.buyStation(),big:!0},{id:"auto",grp:"st",name:B("st_auto"),label:B("st_auto"),n:s?1:0,of:1,cost:lr(0),need:n?null:["station",1],buy:()=>t.buyAutoNext(),big:!0}];if(s){let m=r>=ji?B("sh_stock_max",{a:Ae(Wt(r))}):B("sh_stock",{a:Ae(Wt(r)),b:Ae(Wt(r+1))});u.push({id:"stock",grp:"st",name:m,label:B("sh_stock_s"),n:r,of:ji,lv:0,cost:Mo(r),quiet:!0,buy:_=>t.buyStock(_)})}let d=Math.min(xs.length-1,Math.max(0,v.pres.order-1)),p=m=>{let _=xs.findIndex(y=>y[m]>0);return _<0?0:Math.max(0,_-d)},g=v.sand.length,f=Ps();if((e.sd>0||g)&&u.push({id:"sd",grp:"sd",name:B("sh_sd"),label:B("sh_sd"),n:g,of:Math.min(cr,Math.max(e.sd,g)),cost:ws(g),need:n<qi?["station",qi]:null,buy:()=>t.buySand(),big:!0}),g){let m=Math.min(bn.length-1,Math.max(e.grit,f)),_=bn[Math.min(f+1,m)];u.push({id:"grit",grp:"sd",name:`${B("p_grit")}: ${je(_.name)} \xD7${An(_.mult,1)}`,label:B("sh_grit"),mul:Sp(_.mult),n:f,of:m,lv:1,cost:cc(f),buy:()=>t.buyGrit()})}if(e.vn>0||a?u.push({id:"vn",grp:"vn",name:B("tg_new_vn"),label:B("tg_new_vn"),n:a,of:Math.min(Ms,Math.max(e.vn,a)),cost:Ei(a),need:g<Yi?["sand",Yi]:null,buy:()=>t.buyVarnish(),big:!0}):p("vn")&&u.push({id:"vn",grp:"vn",name:B("tg_new_vn"),label:B("tg_new_vn"),n:0,of:1,cost:Ei(0),need:["later",p("vn")],later:p("vn"),buy:()=>!1}),a){let m=qt[Math.min(o+1,c)];u.push({id:"fin",grp:"vn",name:`${B("p_finish")}: ${je(m.name)} \xD7${An(m.mult,1)}`,label:je(m.name),mul:Sp(m.mult),n:o,of:c,lv:1,cost:bo(o),buy:()=>t.buyFinish()})}if(e.pr>0||l?u.push({id:"pr",grp:"pr",name:B("pr_title"),label:B("pr_title"),n:l?1:0,of:Math.max(e.pr,l?1:0),cost:hi,need:n<Ki?["station",Ki]:null,buy:()=>t.buyPress(),big:!0}):p("pr")&&u.push({id:"pr",grp:"pr",name:B("pr_title"),label:B("pr_title"),n:0,of:1,cost:hi,need:["later",p("pr")],later:p("pr"),buy:()=>!1}),l){let m=$t[Math.min(l.tier+1,h)];u.push({id:"prod",grp:"pr",name:`${B("p_product")}: ${je(m.name)} \xD7${An(m.mult)}`,label:je(m.name),n:l.tier,of:h,lv:1,cost:Eo(l.tier),buy:()=>t.buyPressProduct()})}for(let m of u)m.max=m.n>=m.of,m.can=!m.max&&!m.need&&v.coins>=m.cost;return u}_woodRow(){let e=this.game,t=lt.findIndex(o=>!v.woods.includes(o.id)),n=lt.length-1-lt.filter(o=>!v.woods.includes(o.id)).length;if(t<0){let o=lt[lt.length-1];return{id:"wood",grp:"main",name:`${B("wood")}: ${je(o.name)}`,label:je(o.name),mul:ig(o,lt[lt.length-2]),sub:"",n:1,of:1,cost:0,buy:()=>!1}}let s=lt[t],r=lt[t-1]||s,a=Math.round(s.value/r.value*10)/10;return{id:"wood",grp:"main",name:`${B("wood")}: ${je(s.name)}`,label:je(s.name),mul:ig(s,r),sub:B("wood_money",{n:An(a)}),n,of:lt.length-1,cost:s.cost,money:!0,buy:o=>{if(o)return!1;let l=v.woods.length;return e.buyWood(s.id),v.woods.length>l}}}_shopView(e){let t=e.filter(r=>r.max||!r.need&&!r.later||r.need&&r.need[0]==="log"),n=new Set(t.map(r=>r.id)),s=r=>{let a=r&&e.find(o=>o.id===r);a&&!a.max&&!a.later&&n.add(r)};return s("wood"),s(this._goalRowId()),this._shop&&s(this._shop.focus),n}_shopVisible(){let e=this._shopRows(),t=this._shopView(e);return e.filter(n=>t.has(n.id)).sort(Mp)}_goalRowId(){let e=v.goal;if(!e||ks(e))return null;let t={stationBuy:"st",stationAuto:"auto",wood:"wood",pressBuy:"pr",sandBuy:"sd",varnishBuy:"vn",upHelper:"helper",upgrade:"tool"};return e.point==="upLvl"?e.up:t[e.point]||null}_shopCount(){return this._shopVisible().filter(e=>e.can&&!e.quiet).length}_shopNextCost(){let e=1/0;for(let t of this._shopVisible())!t.can&&!t.quiet&&t.cost>0&&t.cost<e&&(e=t.cost);return e}_shopKeys(){return this._shopVisible().filter(e=>e.can&&!e.quiet).map(e=>`${e.id}:${e.cost}`)}openShop(e=null){Qe.track("open",{what:"shop"});let t=document.createElement("div");if(t.className="shop-list",this._shop={list:t,els:new Map,bought:!1,focus:e},this._refreshShop(!0),this.openModal({title:B("sh_title"),body:t,cls:"shop",side:!0,onClose:()=>{this._shopSeen=this._shop&&!this._shop.bought?new Set(this._shopKeys()):null,this._shop=null}}),this._placeSide(),e){let n=this._shop&&this._shop.els.get(e);n&&(n.scrollIntoView({block:"nearest"}),n.classList.add("focus"))}}_shopCoins(e){if(this._coinCopy&&(this._coinCopy.remove(),this._coinCopy=null),!e)return;let t=Z("stats").cloneNode(!0);t.classList.add("stats-copy"),t.setAttribute("aria-hidden","true"),t._coin=t.querySelector(".coins"),t._txt=t.querySelector("#coinText"),t._xp=t.querySelector("#xpFill"),t._xpT=t.querySelector("#xpText"),t._lvl=t.querySelector("#lvlNum"),Z("modal").insertBefore(t,Z("modal").firstChild),this._coinCopy=t,this._syncShopCoins()}_syncShopCoins(){let e=this._coinCopy;if(!e)return;let t=Z("stats").getBoundingClientRect(),n=`${t.left}|${t.top}|${t.width}|${t.height}`;e._k!==n&&(e._k=n,Object.assign(e.style,{left:`${t.left}px`,top:`${t.top}px`,width:`${t.width}px`,height:`${t.height}px`}));let s=Z("coinText").textContent;e._txt.textContent!==s&&(e._txt.textContent=s);let r=Z("coinBox").className;e._coin.className!==r&&(e._coin.className=r);let a=Z("xpFill").style.width;e._xp.style.width!==a&&(e._xp.style.width=a);let o=Z("xpText").textContent;e._xpT.textContent!==o&&(e._xpT.textContent=o);let l=Z("lvlNum").textContent;e._lvl.textContent!==l&&(e._lvl.textContent=l)}_placeSide(){let e=document.documentElement.style;if(window.innerHeight<window.innerWidth||!this._shop)return;let t=Z("modalCard"),n=window.innerHeight;if(this._safeB===void 0){let h=document.createElement("div");h.style.cssText="position:fixed;visibility:hidden;height:env(safe-area-inset-bottom,0px)",document.body.appendChild(h),this._safeB=h.getBoundingClientRect().height,h.remove()}let s=n-8-this._safeB,r=Math.round(Z("stats").getBoundingClientRect().bottom+6),a=Math.round(Z("btnBench").getBoundingClientRect().bottom+8);e.setProperty("--side-top",`${r}px`),e.setProperty("--side-h",`${s-r}px`);let o=Z("modalBody"),l=t.getBoundingClientRect().height+Math.max(0,o.scrollHeight-o.clientHeight),c=Math.max(r,Math.min(a,Math.round(s-l)));e.setProperty("--side-top",`${c}px`),e.setProperty("--side-h",`${s-c}px`)}_shopRowEl(e){let t=this._shop,n=document.createElement("button");return n.className="shop-row",n.dataset.id=e,n.innerHTML=`<span class="sr-txt"><span class="sr-line"><span class="sr-name"></span><span class="sr-mul" hidden></span></span><span class="sr-n"></span></span>
      <span class="sr-cost"></span>`,n._name=n.querySelector(".sr-name"),n._mul=n.querySelector(".sr-mul"),n._n=n.querySelector(".sr-n"),n._cost=n.querySelector(".sr-cost"),this._holdToBuy(n,s=>{let r=this._shopRows().find(l=>l.id===e);if(!r||r.max||r.need)return s||he.denied(),!1;let a=v.coins,o=r.buy(s);return v.coins<a&&(this._shop&&(this._shop.bought=!0),n.classList.remove("flash"),n.offsetWidth,n.classList.add("flash"),this._refreshShop(),r.big)?!1:!!o}),t.els.set(e,n),n}_refreshShop(e){let t=this._shop;if(!t)return;let n=this._shopRows(),s=new Map(n.map(l=>[l.id,l])),r=this._shopView(n),a=n.filter(l=>r.has(l.id)).sort(Mp),o=a.map(l=>l.id);if(!e&&t.order){o=t.order.filter(l=>r.has(l));for(let l of a){if(o.includes(l.id))continue;let c=o.findIndex(h=>Mp(l,s.get(h))<0);c<0?o.push(l.id):o.splice(c,0,l.id)}}if((e||!t.order)&&(t.list.innerHTML="",t.els.clear()),e||!t.order||o.join()!==t.order.join()){for(let[c,h]of t.els)o.includes(c)||(h.remove(),t.els.delete(c));if(t.order)for(let c of t.els.values())c.dispatchEvent(new Event("pointercancel"));for(let c of o)t.list.appendChild(t.els.get(c)||this._shopRowEl(c));let l=t.order&&o.length>t.order.length;t.order=o,l&&requestAnimationFrame(()=>this._placeSide())}for(let l of t.order){let c=s.get(l),h=t.els.get(l);if(!h||(h.hidden=!c,!c))continue;let u=c.label||c.name;h._nm!==u&&(h._name.textContent=h._nm=u);let d=c.mul||"";h._ml!==d&&(h._ml=d,h._mul.innerHTML=d,h._mul.hidden=!d),h.dataset.g!==c.grp&&(h.dataset.g=c.grp);let p=c.lv||0,g=c.of>1&&!c.later?`${c.n+p} / ${c.of+p}`:"";h._cnt!==g&&(h._cnt=g,h._n.textContent=g,h._n.hidden=!g);let f=c.max?`<span class="ico">${_e.check}</span>`:c.later?`<span class="ico">${_e.lock}</span>`:c.need?`<span class="ico">${_e.lock}</span><span class="ico">${_e[c.need[0]]}</span>${c.need[0]==="log"?c.need[1]:"\xD7"+c.need[1]}`:`<span class="ico">${dt()}</span>${Ae(c.cost)}`,m=c.max?"max":c.need?`need${c.need[1]}`:Ae(c.cost);h._ck!==m&&(h._ck=m,h._cost.innerHTML=f),h.classList.toggle("can",c.can),h.classList.toggle("done",c.max),h.classList.toggle("locked",!!c.need&&!c.max),h.classList.toggle("later",!!c.later)}}_sizeShopBtn(){let e=Z("btnBench"),t="";if(this._ptop){let n=Z("top"),s=parseFloat(getComputedStyle(n).rowGap)||6,r=Z("pileBtn"),a=r.classList.contains("hidden")?Z("goal"):r;if(!a.classList.contains("hidden")){let m=this._pileLift||0,_=Math.max(0,Math.round(a.getBoundingClientRect().top+m-Z("stats").getBoundingClientRect().bottom-s));_!==m&&(this._pileLift=_,n.style.setProperty("--pile-lift",`${_}px`))}if(!r.classList.contains("hidden")){let m=Z("order"),_=this._ordExt||0,y=m.getBoundingClientRect(),x=parseFloat(getComputedStyle(Z("pgRow")).columnGap)||s,w=r.getBoundingClientRect().right+x+parseFloat(getComputedStyle(Z("goal")).width),T=Math.max(0,Math.round(y.left+_-w-2*s));T!==_&&(this._ordExt=T,n.style.setProperty("--ord-ext",`${T}px`))}let o=Z("pileBtn").getBoundingClientRect(),l=Z("goal"),c=l.classList.contains("hidden")?o.bottom:l.getBoundingClientRect().bottom,h=7.6*(parseFloat(getComputedStyle(Z("top")).fontSize)||11);t=`${Math.round(Math.max(c-o.top,h))}px`;let u=Z("order").getBoundingClientRect(),d=parseFloat(getComputedStyle(Z("top")).rowGap)||6,p=Z("top"),g=l.classList.contains("hidden")?o.width:Math.max(o.width,l.getBoundingClientRect().width),f=[`${Math.round(c-u.top+d)}px`,`${Math.round(g)}px`,`${Math.round(o.left-u.left)}px`];f.join()!==this._cqKey&&(this._cqKey=f.join(),p.style.setProperty("--cq-top",f[0]),p.style.setProperty("--cq-w",f[1]),p.style.setProperty("--cq-left",f[2]))}else{let n=Z("goal"),r=(n.classList.contains("hidden")||!n.offsetParent?Z("statsCol"):n).getBoundingClientRect(),a=Z("order").getBoundingClientRect(),o=parseFloat(getComputedStyle(Z("statsCol")).rowGap)||6,l=[`${Math.round(r.bottom-a.top+o)}px`,"",`${Math.round(r.left-a.left)}px`];if(l.join()!==this._cqKey){this._cqKey=l.join();let c=Z("top");c.style.setProperty("--cq-top",l[0]),c.style.setProperty("--cq-left",l[2])}}e.style.width!==t&&(e.style.width=t)}_refreshShopBtn(){let e=Z("btnBench"),t=this._shopCount();t!==e._n&&(e._n=t,e._badge.textContent=t,e._badge.style.display=t?"":"none",e.classList.toggle("can",t>0))}_buildTags(){let e=document.createElement("div");e.id="tags",Z("hud").insertBefore(e,Z("pointer")),this._tagBox=e,this._tagEls=new Map}_tag(e,t){let n=e+t,s=this._tagEls.get(n);if(s)return s;let r=e[0]==="g",a=e[0]==="u";if(s=document.createElement("button"),s.className="tag t-"+(a?"up":e),s.innerHTML=r||e==="ld"?U1:e==="sk"?`<span class="sk-fill"></span><span class="ico sk-ico">${_e.log}</span><span class="sk-n"></span>`:`<span class="t-l1"><span class="t-lbl"></span><span class="t-arrow"></span></span><span class="t-l2"><span class="ico t-coin">${dt()}</span><span class="c"></span></span>`,s._c=s.querySelector(".c"),s._name=s.querySelector(".t-name"),s._lbl=s.querySelector(".t-lbl"),s._fill=s.querySelector(".sk-fill"),s._n=s.querySelector(".sk-n"),s._mode="",s.bench=e==="ld",a){let o=e.slice(1);this._holdToBuy(s,l=>this._buySpeed(o,t,l))}else{let o=this.game,l={ld:c=>(c||o.insertStation(t),!1),sk:c=>(c||o.insertStation(t),!1),gst:c=>(c||(he.click(),this.openShop("st")),!1),gsd:c=>(c||(he.click(),this.openShop("sd")),!1),gvn:c=>(c||(he.click(),this.openShop("vn")),!1),gpr:c=>(c||(he.click(),this.openShop("pr")),!1)}[e];this._holdToBuy(s,l)}return this._tagBox.appendChild(s),this._tagEls.set(n,s),s}_setTagMode(e,t){t!==e._mode&&(e._mode=t,e.dataset.mode=t,e._size=null)}_refreshTags(){let e=this.workshop;if(!e)return;let t=v.coins,n=new Set,s=(r,a,o)=>{r["_"+a]!==o&&(r["_"+a]=o,r.classList.toggle(a,o),r._size=null)};for(let r of e.visible?e.slots:[]){if(r.kind[0]==="g"){let l=this._tag(r.kind,r.i);n.add(l),s(l,"mini",r.w<64);let c=r.kind==="gst"?Si(v.stations.length):r.kind==="gsd"?ws(v.sand.length):r.kind==="gvn"?Ei(v.varnish.length):hi;this._setTagMode(l,"buy"),s(l,"can",t>=c);continue}if(r.kind==="st"){let l=v.stations[r.i];if(!l)continue;let c=Cs(l)?"tap":l.auto&&l.stock<=Wt(l.cap)*.2?"fill":"";if(c){let h=this._tag("ld",r.i);this._setTagMode(h,c),s(h,"mini",r.w<64),n.add(h)}if(l.auto){let h=this._tag("sk",r.i);n.add(h);let u=Wt(l.cap),d=`${Ae(l.stock)} / ${Ae(u)}`;h._txt!==d&&(h._txt=d,h._n.textContent=d,h._fill.style.width=`${Math.round(Ie(l.stock/u,0,1)*100)}%`,h._size=null),s(h,"low",l.stock>0&&l.stock<=u*.2),s(h,"empty",l.stock<=0)}}let o=this._speedInfo(r.kind,r.i);if(o){let l=this._tag("u"+r.kind,r.i);n.add(l),this._setTagMode(l,o.max?"max":"up");let c=`${B("st_speed")} ${o.lvl}`,h=o.max?B("max"):Ae(o.cost);(l._txt!==h||l._lb!==c)&&(l._txt=h,l._lb=c,l._c.textContent=h,l._lbl.textContent=c,l._size=null),s(l,"can",o.can)}}for(let r of this._tagEls.values()){let a=n.has(r);r._on!==a&&(r._on=a,r.classList.toggle("off",!a),r._size=null)}}_placeTags(){let e=this.workshop;if(!e)return;let t=!e.visible||this.modalOpen;if(this._tagHide!==t&&(this._tagHide=t,this._tagBox.classList.toggle("hidden",t)),t)return;let n=`${e.stage.vw}x${e.stage.vh}`;if(this._tagVk!==n){this._tagVk=n;for(let f of this._tagEls.values())f._size=null,f._fullW=0}let s=[],r=[],a=[];for(let f of e.slots){let m=(_,y,x,w)=>{if(!y||!y._on)return;y._size||(y._size={w:y.offsetWidth,h:y.offsetHeight});let{w:T,h:b}=y._size;_.push({el:y,w:T,h:b,left:x-T/2,top:w-b/2,ay:w})};if(f.kind[0]==="g")m(r,this._tagEls.get(f.kind+f.i),f.mx,f.my);else{let _=s.length;f.kind==="st"&&m(s,this._tagEls.get("ld"+f.i),f.mx,f.my);let y=s.length>_?s[_]:null,x=s.length;m(s,this._tagEls.get("u"+f.kind+f.i),f.x+f.w/2,f.y+f.h*.56);let w=s.length>x?s[x]:null;if(w){let T=w.el;T.classList.contains("mini")||(T._fullW=w.w);let b=(T._fullW||w.w)>f.w+4;b!==T.classList.contains("mini")&&(T.classList.toggle("mini",b),T._size=null)}if(y&&w&&w.top<y.top+y.h+2&&(w.top=y.top+y.h+2),f.kind==="st"){let T=s.length;if(m(s,this._tagEls.get("sk"+f.i),f.x+f.w/2,f.y+f.h*.8),s.length>T){let b=s[T],L=b.el;L.classList.contains("mini")||(L._fullW=b.w);let I=(L._fullW||b.w)>f.w+4;I!==L.classList.contains("mini")&&(L.classList.toggle("mini",I),L._size=null),a.push({sk:b,up:w})}}}}r.sort((f,m)=>m.ay-f.ay);let o=s.slice(),l=3,c=e.stage.insets,h=c.bench?c.bench.top:c.shelfTop??c.top,u=f=>!c.bench&&c.topSide!=null&&f.left+f.w<c.cutX-2?c.topSide:h,d=e.stage.vh-c.bottom,p=e.stage.vw-2;for(let f of s)f.el.classList.contains("t-up")&&(f.top=Math.max(Math.min(f.top,d-f.h-2),u(f)),f.left=Math.min(Math.max(f.left,2),p-f.w));for(let{sk:f,up:m}of a)m&&(f.top=m.top+m.h+3,f.left=m.left+(m.w-f.w)/2),f.top=Math.min(f.top,d-f.h-2),f.left=Math.min(Math.max(f.left,2),p-f.w);let g=(f,m,_,y)=>m>=u({left:f,w:_})&&m+y<=d&&f>=2&&f+_<=p&&!o.some(x=>f<x.left+x.w+l&&f+_+l>x.left&&m<x.top+x.h+l&&m+y+l>x.top);for(let f of r){let m=f.el;(Math.abs((m._ax??f.left)-f.left)>6||Math.abs((m._ay??f.top)-f.top)>6)&&(m._dx=m._dy=0),m._ax=f.left,m._ay=f.top;let _=m._dx||0,y=m._dy||0,x=0,w=0;if(g(f.left+_,f.top+y,f.w,f.h)&&(_||y)&&!g(f.left,f.top,f.w,f.h))x=_,w=y;else if(!g(f.left,f.top,f.w,f.h)){let T=1/0;for(let b=-9;b<=6;b++){let L=b*f.h/3;for(let I of[0,-.5,.5,-1,1,-1.5,1.5]){let D=I*f.w,O=(L<0?-L:L*1.4)+Math.abs(D)*1.5;O<T&&g(f.left+D,f.top+L,f.w,f.h)&&(T=O,x=D,w=L)}}}m._dx=x,m._dy=w,f.left+=x,f.top+=w,o.push(f)}for(let f of o){let m=Math.round(f.left),_=Math.round(f.top);f.el._x===m&&f.el._y===_||(f.el._x=m,f.el._y=_,f.el.style.transform=`translate(${m}px, ${_}px)`)}}benchSpot(e,t){let n=this.workshop;if(!n||!n.visible)return null;let s=n.slots.find(a=>a.kind===e&&a.i===t);if(!s)return null;let r={left:s.mx,right:s.mx,top:s.my,bottom:s.my,width:0,height:0};return{offsetParent:!0,bench:!0,getBoundingClientRect:()=>r,closest:()=>null}}tagEl(e,t){let n=this._tagEls&&this._tagEls.get(e+t);return n&&n._on&&!this._tagHide?n:null}rebuildStations(){let e=Z("stations");e.innerHTML="",this.stEls=[],this.vnEls=[],this._stBuy=null,this._vnBuy=null,this._vnHead=null,this._pr=null,this._prBuy=null,this._stWrap=document.createElement("div"),this._vnWrap=document.createElement("div"),this._prWrap=document.createElement("div"),this._stWrap.className=this._vnWrap.className=this._prWrap.className="st-group",e.append(this._stWrap,this._vnWrap,this._prWrap),this.refreshStations(!0)}_stationCard(e){let t=document.createElement("div");t.className="st panel",t.innerHTML=`
      <div class="st-head"><span class="st-name">${B("station",{n:e+1})}</span><span class="st-badge"><span class="ico">${_e.log}</span><span class="st-stock"></span></span><span class="st-time"></span></div>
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
        <div class="st-tap"><span class="ico">${_e.hand}</span>${B("st_tap")}</div>
      </div>
      <div class="bar st-bar"><div></div></div>
      <button class="st-speed"><span class="ico sp">${_e.speed}</span><span class="st-lvl"></span><span class="st-cost"><span class="ico">${dt()}</span><span class="c"></span></span></button>
      <button class="st-auto"><span class="ico a-ico">${_e.robot}</span><span class="st-lvl a-lvl">${B("st_auto")}</span><span class="st-cost"><span class="ico a-cico">${dt()}</span><span class="c"></span></span></button>`;let n=r=>t.querySelector(r),s={root:t,time:n(".st-time"),work:n(".st-work"),shape:n(".st-shape"),blank:n(".st-blank"),tool:n(".st-tool"),stops:t.querySelectorAll("stop"),fill:n(".st-bar > div"),speed:n(".st-speed"),lvl:n(".st-lvl"),cost:n(".st-cost .c"),costIco:n(".st-cost .ico"),view:n(".st-view"),auto:n(".st-auto"),autoCost:n(".st-auto .c"),autoIco:n(".st-auto .a-ico"),autoLvl:n(".st-auto .a-lvl"),autoCIco:n(".st-auto .a-cico"),badge:n(".st-badge"),stock:n(".st-stock"),key:""};return t.addEventListener("click",()=>this.game.insertStation(e)),this._holdToBuy(s.auto,r=>{let a=v.stations[e];return a&&a.auto?this.game.buyStationStock(e,r):(r||this.game.buyStationAuto(e),!1)}),this._holdToBuy(s.speed,r=>this.game.buyStationSpeed(e,r)),s}_buyCard(){let e=document.createElement("div");return e.className="st st-buy",e.innerHTML=`
      <div class="st-plus"><span class="ico">${_e.station}</span></div>
      <div class="st-buy-name">${B("st_new")}</div>
      <div class="st-buy-sub">${B("st_new_d")}</div>
      <div class="st-buy-btn"><span class="ico">${dt()}</span><span class="c"></span></div>`,e.addEventListener("click",()=>this.game.buyStation()),{root:e,cost:e.querySelector(".c")}}refreshStations(e){let t=Z("stations");if(!(v.pieces>=1||v.stations.length>0))return;let s=!1;for(;this.stEls.length<v.stations.length;){let a=this._stationCard(this.stEls.length);this._stWrap.insertBefore(a.root,this._stBuy?this._stBuy.root:null),this.stEls.push(a),s=!0}let r=v.stations.length<ys;if(r&&!this._stBuy?(this._stBuy=this._buyCard(),this._stWrap.appendChild(this._stBuy.root),s=!0):!r&&this._stBuy&&(this._stBuy.root.remove(),this._stBuy=null,s=!0),this._stBuy){let a=Si(v.stations.length),o=Ae(a);(e||this._stBuy._c!==o)&&(this._stBuy._c=o,this._stBuy.cost.textContent=o),this._stBuy.root.classList.toggle("can",v.coins>=a)}v.stations.forEach((a,o)=>{let l=this.stEls[o],c=a.lvl>=ci,h=fa(a.lvl),u=`${B("st_speed")} ${a.lvl}`;(e||l._lvl!==u)&&(l._lvl=u,l.lvl.textContent=u);let d=c?B("max"):Ae(h);(e||l._cost!==d)&&(l._cost=d,l.cost.textContent=d,l.costIco.style.display=c?"none":""),l.speed.classList.toggle("can",!c&&v.coins>=h),l.speed.classList.toggle("maxed",c);let p=!!a.auto&&a.cap>=ji,g=a.auto?Mo(a.cap):lr(Ai()),f=p?B("max"):Ae(g),m=a.auto?`${B("st_stock")} ${a.cap}`:B("st_auto");(e||l._ac!==f||l._al!==m)&&(l._ac=f,l._al=m,l.autoCost.textContent=f,l.autoLvl.textContent=m,l.autoIco.innerHTML=a.auto?_e.log:_e.robot,l.autoCIco.style.display=p?"none":""),l.auto.classList.toggle("stock",!!a.auto),l.auto.classList.toggle("maxed",p),l.auto.classList.toggle("can",!p&&v.coins>=g),l._auto!==!!a.auto&&(l._auto=!!a.auto,l.root.classList.toggle("auto",!!a.auto),this.onLayout&&this.onLayout())}),this._refreshVarnish(e)&&(s=!0),this._refreshPress(e)&&(s=!0),s&&this.onLayout&&this.onLayout()}_varnishHead(){let e=document.createElement("div");return e.className="vn-head",e.innerHTML=`
      <span class="vn-title"><span class="ico">${_e.varnish}</span><span class="vn-t">${B("vn_title")}</span></span>
      <span class="vn-shelf"><span class="ico">${_e.shelf}</span><span class="vn-count"></span></span>`,{root:e,shelf:e.querySelector(".vn-shelf"),count:e.querySelector(".vn-count")}}_varnishCard(e){let t=document.createElement("div");t.className="st vn panel",t.innerHTML=`
      <div class="st-head"><span class="st-name">${B("vn_name",{n:e+1})}</span><span class="vn-fin"></span><span class="st-time"></span></div>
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
          <path class="vn-ghost" d="${xp(Mt[0])}"/>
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
      <button class="st-speed"><span class="ico sp">${_e.speed}</span><span class="st-lvl"></span><span class="st-cost"><span class="ico">${dt()}</span><span class="c"></span></span></button>
      <button class="vn-up"><span class="ico vn-uico">${_e.varnish}</span><span class="st-lvl"><span class="vn-uname"></span> <span class="vn-umult"></span></span><span class="st-cost"><span class="ico vn-cico">${dt()}</span><span class="c"></span></span></button>`;let n=r=>t.querySelector(r),s={root:t,time:n(".st-time"),fin:n(".vn-fin"),view:n(".vn-view"),shape:n(".vn-shape"),coat:n(".vn-coat"),wet:n(".vn-wet"),glint:n(".vn-glint"),rawStops:t.querySelectorAll(`#vnr${e} stop`),clip:n(".vn-clip"),gun:n(".vn-gun"),mist:n(".vn-mist"),woodStops:t.querySelectorAll(`#vng${e} stop`),coatStops:t.querySelectorAll(".vn-c"),hi:n(".vn-hi"),fill:n(".vn-bar > div"),speed:n(".st-speed"),lvl:n(".st-speed .st-lvl"),cost:n(".st-speed .c"),costIco:n(".st-speed .st-cost .ico"),up:n(".vn-up"),upName:n(".vn-uname"),upMult:n(".vn-umult"),upCost:n(".vn-up .c"),upCIco:n(".vn-cico"),key:""};return s.speed.hidden=!0,s.up.addEventListener("click",r=>{r.stopPropagation(),he.unlock(),this.game.buyVarnishFinish(e)}),s}_vnBuyCard(){let e=document.createElement("div");return e.className="st st-buy vn-buy",e.innerHTML=`
      <div class="st-plus"><span class="ico">${_e.varnish}</span></div>
      <div class="st-buy-name">${B("vn_new")}</div>
      <div class="st-buy-sub">${B("vn_new_d",{n:Math.round((qt[0].mult-1)*100)})}</div>
      <div class="st-buy-btn"><span class="ico">${dt()}</span><span class="c"></span></div>`,e.addEventListener("click",()=>this.game.buyVarnish()),{root:e,cost:e.querySelector(".c")}}_refreshVarnish(e){if(!(v.varnish.length>0||v.stations.length>=2)||!this._vnWrap)return!1;let n=!1;for(this._vnHead||(this._vnHead=this._varnishHead(),this._vnWrap.appendChild(this._vnHead.root),n=!0),this._vnHead.root.classList.toggle("has",v.varnish.length>0);this.vnEls.length<v.varnish.length;){let r=this._varnishCard(this.vnEls.length);this._vnWrap.insertBefore(r.root,this._vnBuy?this._vnBuy.root:null),this.vnEls.push(r),n=!0}let s=v.varnish.length<Ms;if(s&&!this._vnBuy?(this._vnBuy=this._vnBuyCard(),this._vnWrap.appendChild(this._vnBuy.root),n=!0):!s&&this._vnBuy&&(this._vnBuy.root.remove(),this._vnBuy=null,n=!0),this._vnBuy){let r=Ei(v.varnish.length),a=Ae(r);(e||this._vnBuy._c!==a)&&(this._vnBuy._c=a,this._vnBuy.cost.textContent=a),this._vnBuy.root.classList.toggle("can",v.coins>=r)}return v.varnish.forEach((r,a)=>{let o=this.vnEls[a],l=r.tier>=qt.length-1,c=qt[r.tier];if(e||o._tier!==r.tier){o._tier=r.tier;let d=qt[Math.min(r.tier+1,qt.length-1)];o.fin.textContent=`\xD7${An(c.mult,1)}`,o.fin.style.background=c.col,o.coatStops.forEach((p,g)=>{p.setAttribute("stop-color",c.col),p.setAttribute("stop-opacity",(c.tint*(g?1:.65)).toFixed(2))}),o.hi.setAttribute("stop-opacity",(.35+c.gloss*.6).toFixed(2)),o.glint.style.opacity=(.45+c.gloss*.55).toFixed(2),o.mist.style.fill=c.col,o.upName.textContent=je(d.name),o.upMult.textContent=l?"":`\xD7${An(d.mult,1)}`,o.up.style.setProperty("--fin",d.col),o.root.style.setProperty("--fin",c.col),o.root.dataset.tier=r.tier}let h=bo(r.tier),u=l?B("max"):Ae(h);(e||o._fc!==u)&&(o._fc=u,o.upCost.textContent=u,o.upCIco.style.display=l?"none":""),o.up.classList.toggle("maxed",l),o.up.classList.toggle("can",!l&&v.coins>=h)}),n}tickVarnish(){let e=this._vnHead;if(e){let t=v.shelf.length;t!==e._n&&(e._n=t,e.count.textContent=`${t}/${Zi}`,e.shelf.classList.toggle("full",t>=Zi),e.shelf.classList.toggle("empty",t===0))}v.varnish.forEach((t,n)=>{let s=this.vnEls[n];if(!s)return;let r=t.busy?`b|${t.shape}|${t.wood}`:"idle";if(r!==s.key)if(s.key=r,s.root.classList.toggle("busy",!!t.busy),t.busy){let c=Mt.find(p=>p.id===t.shape)||Mt[0],h=Ye(t.wood)||Ye(),u=xp(c);s.shape.setAttribute("d",u),s.wet.setAttribute("d",u),s.coat.setAttribute("d",u),s.glint.setAttribute("d",O1(c)),[h.colB,h.colA,h.colA,h.colB].forEach((p,g)=>{s.rawStops[g].setAttribute("stop-color",wp(p,"#e6ded2",.55)),s.woodStops[g].setAttribute("stop-color",wp(p,"#2a1206",.25))})}else s.time.textContent="",s._t="",Ii(s.fill,0);if(!t.busy)return;let a=Ie(1-t.left/Math.max(.01,t.dur),0,1),o=10+80*a;s.clip.setAttribute("width",o.toFixed(2)),s.gun.setAttribute("transform",`translate(${o.toFixed(2)} ${(Math.random()*.6).toFixed(2)})`),Ii(s.fill,a);let l=t.left>10?Ld(t.left):`${Math.max(0,t.left).toFixed(1)}s`;l!==s._t&&(s._t=l,s.time.textContent=l)})}sandCenter(e){return this._slotCenter("sd",e)}varnishCenter(e){let t=this.vnEls[e];if(!t||!this.stationsOpen)return this._slotCenter("vn",e);let n=t.view.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+n.height/2}}varnishPop(e,t=!1){let n=this.vnEls[e];n&&(n.root.classList.remove("done","upg"),n.root.offsetWidth,n.root.classList.add(t?"upg":"done"))}flyPiece(e,t,n,s){let r=this._vnHead;if(!r)return;let a=performance.now();if(a-(this._lastFlyPiece||0)<140)return;this._lastFlyPiece=a;let o=r.shelf.getBoundingClientRect(),l=window.innerWidth,c=window.innerHeight,h=Ie(o.left+o.width/2,20,l-20),u=Ie(o.top+o.height/2,20,c-20),d=document.createElement("div");d.className="fly-piece",d.innerHTML=yp(n,s.colA,s.colB),Z("fx").appendChild(d);let p=e+ae(-15,15),g=t+ae(-10,10),f=(p+h)/2+ae(-60,60),m=Math.min(g,u)-ae(60,140);Aa(d,{sx:p,sy:g,mx:f,my:m,tx:h,ty:u,dur:750,scale:_=>_<.15?_/.15:1-Math.max(0,_-.8)*3,rot:_=>_*200-20,done:()=>this._bump(r.shelf)})}shelfFull(){let e=this._vnHead,t=performance.now();!e||t-(this._lastFull||0)<1200||(this._lastFull=t,e.shelf.classList.remove("shake"),e.shelf.offsetWidth,e.shelf.classList.add("shake"))}_pressCard(){let e=document.createElement("div");e.className="st pr panel",e.innerHTML=`
      <div class="st-head"><span class="st-name">${B("pr_title")}</span><span class="pr-prod"></span><span class="pr-silo"><span class="ico">${_e.silo}</span><span class="pr-n"></span></span></div>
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
      <button class="st-speed"><span class="ico sp">${_e.speed}</span><span class="st-lvl"></span><span class="st-cost"><span class="ico">${dt()}</span><span class="c"></span></span></button>
      <button class="vn-up pr-up"><span class="ico pr-uico"></span><span class="st-lvl"><span class="vn-uname"></span> <span class="vn-umult"></span></span><span class="st-cost"><span class="ico vn-cico">${dt()}</span><span class="c"></span></span></button>`;let t=s=>e.querySelector(s),n={root:e,prod:t(".pr-prod"),silo:t(".pr-silo"),n:t(".pr-n"),view:t(".pr-view"),svg:t("svg"),fill:t(".pr-fill"),full:t(".pr-full"),ca:e.querySelectorAll(".pr-ca"),cb:t(".pr-cb"),cs:e.querySelectorAll(".pr-cs"),rod:t(".pr-rod"),ram:t(".pr-ram"),block:t(".pr-block"),blockP:t(".pr-blockp"),stack:t(".pr-stack"),out:t(".pr-new"),bar:t(".pr-bar > div"),speed:t(".st-speed"),lvl:t(".st-speed .st-lvl"),cost:t(".st-speed .c"),costIco:t(".st-speed .st-cost .ico"),up:t(".pr-up"),upIco:t(".pr-uico"),upName:t(".vn-uname"),upMult:t(".vn-umult"),upCost:t(".pr-up .c"),upCIco:t(".vn-cico")};return this._holdToBuy(n.speed,s=>this.game.buyPressSpeed(s)),n.up.addEventListener("click",s=>{s.stopPropagation(),he.unlock(),this.game.buyPressProduct()}),n}_prBuyCard(){let e=document.createElement("div");return e.className="st st-buy pr-buy",e.innerHTML=`
      <div class="st-plus"><span class="ico">${_e.press}</span></div>
      <div class="st-buy-name">${B("pr_title")}</div>
      <div class="st-buy-sub">${B("pr_new_d")}</div>
      <div class="st-buy-btn"><span class="ico">${dt()}</span><span class="c"></span></div>`,e.addEventListener("click",()=>this.game.buyPress()),{root:e,cost:e.querySelector(".c")}}_refreshPress(e){if(!this._prWrap)return!1;let t=v.press,n=!1,s=!t&&v.stations.length>=Ki;if(s&&!this._prBuy?(this._prBuy=this._prBuyCard(),this._prWrap.appendChild(this._prBuy.root),n=!0):!s&&this._prBuy&&(this._prBuy.root.remove(),this._prBuy=null,n=!0),this._prBuy){let p=Ae(hi);(e||this._prBuy._c!==p)&&(this._prBuy._c=p,this._prBuy.cost.textContent=p),this._prBuy.root.classList.toggle("can",v.coins>=hi)}if(!t)return n;this._pr||(this._pr=this._pressCard(),this._prWrap.appendChild(this._pr.root),n=!0);let r=this._pr,a=t.lvl>=hr,o=So(t.lvl),l=`${B("st_speed")} ${t.lvl}`;(e||r._lvl!==l)&&(r._lvl=l,r.lvl.textContent=l);let c=a?B("max"):Ae(o);(e||r._cost!==c)&&(r._cost=c,r.cost.textContent=c,r.costIco.style.display=a?"none":""),r.speed.classList.toggle("can",!a&&v.coins>=o),r.speed.classList.toggle("maxed",a);let h=t.tier>=$t.length-1;if(e||r._tier!==t.tier){r._tier=t.tier;let p=$t[t.tier],g=$t[Math.min(t.tier+1,$t.length-1)];r.prod.textContent=`\xD7${An(p.mult)}`,r.prod.style.background=p.col,r.blockP.setAttribute("fill",p.col),r.stack.innerHTML=Fc(t.tier,84,35.5)+Fc(t.tier,84,35.5-bp[t.tier]),r.out.innerHTML=Fc(t.tier,84,35.5-bp[t.tier]*2),r.upIco.innerHTML=`<svg viewBox="70 22 28 16">${Fc(g.id===p.id?t.tier:t.tier+1,84,33)}</svg>`,r.upName.textContent=je(g.name),r.upMult.textContent=h?"":`\xD7${An(g.mult)}`,r.up.style.setProperty("--fin",g.col),r.root.style.setProperty("--fin",p.col),r.root.dataset.tier=t.tier}let u=Eo(t.tier),d=h?B("max"):Ae(u);return(e||r._pc!==d)&&(r._pc=d,r.upCost.textContent=d,r.upCIco.style.display=h?"none":""),r.up.classList.toggle("maxed",h),r.up.classList.toggle("can",!h&&v.coins>=u),n}tickPress(){let e=this._pr,t=v.press;if(!e||!t)return;let n=v.silo,s=Ie(n.n/In,0,1);if(e._f===void 0||Math.abs(s-e._f)>.002){e._f=s;let u=27*s;e.fill.setAttribute("y",(36-u).toFixed(2)),e.fill.setAttribute("height",u.toFixed(2))}let r=`${Math.floor(n.n)}/${In}`;if(r!==e._n){e._n=r,e.n.textContent=r;let u=n.n>=In-.5;e.silo.classList.toggle("full",u),e.root.classList.toggle("sfull",u)}if(n.w!==e._w){e._w=n.w;let u=Ye(n.w)||Ye();e.ca.forEach(d=>d.setAttribute("stop-color",u.colA)),e.cb.setAttribute("stop-color",wp(u.colA,u.colB,.6)),e.cs.forEach(d=>d.setAttribute("stroke",u.colB))}let a=!!t.busy;a!==e._busy&&(e._busy=a,e.root.classList.toggle("busy",a));let o=a?Ie(1-t.left/Math.max(.01,t.dur),0,1):0,l=a?10-5.5*Math.min(1,o*1.15):0,c=a?36-l-5+Math.random()*.35:14;e.ram.setAttribute("y",c.toFixed(2)),e.rod.setAttribute("height",Math.max(.5,c-11).toFixed(2));let h=(36-l).toFixed(2);e.block.setAttribute("y",h),e.block.setAttribute("height",l.toFixed(2)),e.blockP.setAttribute("y",h),e.blockP.setAttribute("height",l.toFixed(2)),e.blockP.setAttribute("opacity",(o*o).toFixed(2)),Ii(e.bar,o)}pressCenter(){let e=this._pr;if(!e||!this.stationsOpen)return this._slotCenter("pr",0);let t=e.view.getBoundingClientRect();return{x:t.left+t.width*.62,y:t.top+t.height/2}}pressPop(e=!1){let t=this._pr;t&&(t.root.classList.remove("done","upg"),t.root.offsetWidth,t.root.classList.add(e?"upg":"done"))}flyChips(e,t,n){let s=this._pr;if(!s)return;let r=performance.now();if(r-(this._lastFlyChips||0)<120)return;this._lastFlyChips=r;let a=s.svg.getBoundingClientRect(),o=window.innerWidth,l=window.innerHeight,c=Ie(a.left+a.width*.16,12,o-12),h=Ie(a.top+a.height*.08,12,l-12);for(let u=0;u<5;u++){let d=document.createElement("div");d.className="fly-chip",d.style.background=n[u%2],Z("fx").appendChild(d);let p=e+ae(-25,25),g=t+ae(-15,15),f=(p+c)/2+ae(-70,70),m=Math.min(g,h)-ae(40,120),_=ae(-720,720);Aa(d,{sx:p,sy:g,mx:f,my:m,tx:c,ty:h,dur:650+ae(0,150),delay:u*45,ease:y=>y*y*(3-2*y),scale:y=>1-y*.4,rot:y=>y*_,fadeIn:!0,done:u===4?()=>this._bump(s.silo):null})}}siloFull(){let e=this._pr,t=performance.now();!e||t-(this._lastSiloFull||0)<1500||(this._lastSiloFull=t,e.silo.classList.remove("shake"),e.silo.offsetWidth,e.silo.classList.add("shake"))}tickStations(){v.stations.forEach((e,t)=>{let n=this.stEls[t];if(!n)return;if(e.auto){let l=Wt(e.cap),c=`${Ae(e.stock)}/${Ae(l)}`;c!==n._stock&&(n._stock=c,n.stock.textContent=c,n.badge.classList.toggle("empty",e.stock<=0),n.badge.classList.toggle("low",e.stock>0&&e.stock<=l*.2))}let s=e.busy?`b|${e.shape}|${e.wood}`:Cs(e)?"idle":"wait";if(s!==n.key)if(n.key=s,n.root.classList.toggle("idle",s==="idle"),n.root.classList.toggle("busy",!!e.busy),e.busy){let l=Mt.find(h=>h.id===e.shape)||Mt[0],c=Ye(e.wood)||Ye();n.shape.setAttribute("d",xp(l)),n.stops[0].setAttribute("stop-color",c.colB),n.stops[3].setAttribute("stop-color",c.colB),n.stops[1].setAttribute("stop-color",c.colA),n.stops[2].setAttribute("stop-color",c.colA),n.blank.style.fill=c.colA}else n.time.textContent="",Ii(n.fill,0);if(!e.busy)return;let r=Ie(1-e.left/Math.max(.01,e.dur),0,1),a=10+80*r;n.blank.setAttribute("x",a.toFixed(2)),n.blank.setAttribute("width",Math.max(0,90-a).toFixed(2)),n.tool.setAttribute("transform",`translate(${a.toFixed(2)} ${(Math.random()*.5).toFixed(2)})`),Ii(n.fill,r);let o=e.left>10?Ld(e.left):`${Math.max(0,e.left).toFixed(1)}s`;o!==n._t&&(n._t=o,n.time.textContent=o)})}stationCenter(e){let t=this.stEls[e];if(!t||!this.stationsOpen)return this._slotCenter("st",e);let n=t.view.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+n.height/2}}_slotCenter(e,t){let n=this.workshop,s=n&&n.visible&&n.slots.find(r=>r.kind===e&&r.i===t);return s?{x:s.cx,y:s.y+s.h*.45}:{x:window.innerWidth/2,y:window.innerHeight/2}}stationPop(e){let t=this.stEls[e];t&&(t.root.classList.remove("done"),t.root.offsetWidth,t.root.classList.add("done"))}_pointerTarget(){if(this.findTarget)return this.findTarget;if(v.pieces>=1){let n=this._woodHint();if(n!==void 0)return n}let e=this._goalTarget();if(e)return e;let t=v.goal;return t&&t.i<Li&&!ks(t)&&t.point==="stationIdle"&&v.stations.some(n=>!n.busy&&!n.auto)?null:this._shopHint()}_shopHint(){return v.pieces<1||(!v.flags.shopFree&&(v.stations.length>0||v.pres.order>1||v.coins>=Si(0))&&(v.flags.shopFree=!0),this._shop)||this.modalOpen?null:this._shopRows().some(e=>e.can&&!e.quiet)?Z("btnBench"):null}_woodHint(){let e=lt.find(t=>!v.woods.includes(t.id));if(!(!e||e.id===da.wood||v.coins<e.cost)&&!this._shop&&!this.modalOpen)return Z("btnBench")}_goalTarget(){let e=!!this._shop;if(!this.modalOpen&&v.cust&&v.cust.st==="offer"&&!v.flags.custSeen)return this._cust.ok;if(!this.modalOpen&&v.pres.pile<=0&&v.pres.order===1)return this._pile.root;if(!this.modalOpen&&!v.flags.fillSeen){let a=v.stations.findIndex(l=>l.auto&&l.stock<=0),o=a>=0&&this.tagEl("ld",a);if(o)return o}let t=v.goal;if(!t||this.modalOpen&&!e||t.i>=Li&&!t.hand&&t.point!=="pressBuy")return null;if(ks(t))return t.i<B1?Z(e?"modalClose":"goalBtn"):null;let n=v.coins,s=a=>{let o=this._shopRows().find(l=>l.id===a);return!o||!o.can?null:e?this._shop.els.get(a)||null:Z("btnBench")},r=a=>a&&e?Z("modalClose"):a;switch(t.point){case"upgrade":{let a=null;for(let o of wi)o.id==="helper"||va(o.id)||As(o.id)||jn(o.id)>n||(!a||jn(o.id)<jn(a))&&(a=o.id);return a?s(a):null}case"stationBuy":return s("st");case"stationIdle":{let a=v.stations.findIndex(o=>!o.busy&&!o.auto);return a<0?null:r(this.tagEl("ld",a)||this.benchSpot("st",a))}case"stationAuto":return s("auto");case"wood":{let a=lt.find(o=>!v.woods.includes(o.id));return a&&n>=a.cost?s("wood"):null}case"stationSpeed":{let a=v.stations.findIndex(o=>o.lvl<ci&&n>=fa(o.lvl));return a>=0?r(this.tagEl("ust",a)||this.benchSpot("st",a)):null}case"pressBuy":return s("pr");case"sandBuy":return s("sd");case"varnishBuy":return s("vn");case"upHelper":return s("helper");case"upLvl":return s(t.up);default:return null}}get pointerOn(){return!!this._ptrOn}updatePointer(){let e=Z("pointer"),t=this._pointerTarget();t&&t===Z("btnBench")&&this._shopSeen&&this._shopKeys().every(_=>this._shopSeen.has(_))&&(t=null);let n=t instanceof Node&&t.classList.contains("shop-row")?t:null;this._ptrRow!==n&&(this._ptrRow&&this._ptrRow.classList.remove("point"),this._ptrRow=n,n&&n.classList.add("point"));let s=Z("modalClose"),r=t===s&&this.modalOpen;s._pt!==r&&(s._pt=r,s.classList.toggle("point",r)),(n||r)&&(t=null);let a=t instanceof Node&&t.offsetParent&&t.closest("#hud")?t:null;if(this._ptrGlow!==a&&(this._ptrGlow&&this._ptrGlow.classList.remove("ptr-target"),this._ptrGlow=a,a&&a.classList.add("ptr-target")),e.classList.toggle("ui",!!a),!t||!t.offsetParent){this._ptrOn&&(this._ptrOn=!1,e.classList.remove("show")),this._ptrEl=null;return}if(t!==this._ptrEl){this._ptrEl=t;let _=Z("stations");if(t instanceof Node&&_.contains(t)){let y=_.getBoundingClientRect(),x=t.getBoundingClientRect();(x.top<y.top||x.bottom>y.bottom||x.left<y.left||x.right>y.right)&&t.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"})}}let o=t.getBoundingClientRect(),l=window.innerWidth,c=window.innerHeight,h=e.offsetWidth||48,u=o.left+o.width/2,d=o.top+o.height/2,p,g,f;!(c>=l)&&t instanceof Node&&t.closest("#stations")?(p=o.left-h*.55,g=d,f=90):d>c*.5&&!t.bench?(p=u,g=o.top-h*.55,f=180):(p=u,g=o.bottom+h*.55,f=0),p=Ie(p,h*.5,l-h*.5),e.style.transform=`translate(${(p-h/2).toFixed(1)}px, ${(g-h/2).toFixed(1)}px) rotate(${f}deg)`,this._ptrOn||(this._ptrOn=!0,e.classList.add("show"))}get blocking(){return this.modalOpen&&!this._modalSide}openModal({title:e,sub:t="",body:n,cls:s="",locked:r=!1,onClose:a=null,side:o=!1}){this._modalSide=o,Z("modal").classList.toggle("side",o),Z("modalTitle").textContent=e,Z("modalSub").textContent=t;let l=Z("modalCard");l.className=`modal-card ${s}`,Z("modalBody").innerHTML="",typeof n=="string"?Z("modalBody").innerHTML=n:Z("modalBody").appendChild(n),Z("modalClose").style.display=r?"none":"",this._modalLocked=r,Z("modal").classList.remove("hidden"),this.modalOpen=!0,this._modalOnClose=a,o||this.game.onModal(!0)}closeModal(){if(!this.modalOpen)return;Z("modal").classList.add("hidden"),this.modalOpen=!1;let e=this._modalOnClose;this._modalOnClose=null,this._modalSide||this.game.onModal(!1),this._modalSide=!1,e&&e();let t=()=>{for(;this._queue.length&&!this.modalOpen;)this._queue.shift()()};!this.modalOpen&&this._queue.length&&setTimeout(t,250)}whenFree(e){this.modalOpen?this._queue.push(e):e()}showDaily(e,t,n,s){let r=document.createElement("div"),a=n?`<img class="tool-pic" src="${n}" alt="">`:_e.chisel.replace("#d8dde3","#1d1e23").replace('fill="#fff" opacity=".6"','fill="#b9a8ff" opacity=".55"');n=n!=null;let o=n&&e===7;r.innerHTML=`
      <div class="daily-grid">${t.map((c,h)=>{let u=h+1,d=u<e?"past":u===e?"today":"",p=u===7&&n;return`<div class="daily-day ${d} ${u===7?"big":""}"><div class="dd-n">${B("day",{n:u})}</div>
          <span class="ico">${p?a:u===7?_e.coins:dt()}</span><div class="dd-r">${p?B("tool_6"):Ae(c)}</div>${u<e?'<span class="dd-ok">\u2713</span>':""}</div>`}).join("")}</div>
      <div class="btn-row"><button class="btn big" data-a="ok"><span class="ico">${o?a:dt()}</span>${B("collect")} ${o?B("tool_6"):Ae(t[e-1])}</button></div>`;let l=!1;r.querySelector('[data-a="ok"]').addEventListener("click",c=>{if(l)return;l=!0,he.click();let h=c.currentTarget.getBoundingClientRect();this.closeModal(),s(h.left+h.width/2,h.top+h.height/2)}),this.openModal({title:B("daily"),body:r,cls:"center",locked:!0})}openCollection(){Qe.track("open",{what:"collection"}),v.flags.findDot&&(v.flags.findDot=!1,this.syncFindDot()),this.openModal({title:B("collection"),body:this._findBook(),cls:"wide"})}_findBook(){let e=Do(),t=document.createElement("div"),n=_a(),s=document.createElement("div");return s.className="fbook-head",s.innerHTML=`${B("finds_tab")} ${ya()}/${bi.length} \xB7 ${B("finds_bonus",{n:Math.round(n*or*100)})}`,t.appendChild(s),ar.forEach(r=>{let a=r.items.filter(c=>v.finds[c.id]>0).length,o=a===r.items.length,l=document.createElement("div");l.className=`fset ${o?"done":""}`,l.innerHTML=`
        <div class="fset-head"><span class="fset-name">${je(r.name)}</span><span class="fset-n">${a}/${r.items.length}</span>
          <span class="fset-rew">${o?"\u2713 ":""}+${Math.round(or*100)} % ${B("value_all")}</span></div>
        <div class="fset-items">${r.items.map(c=>{let h=v.finds[c.id]||0,u=Mi[c.rar];return`<div class="fitem ${h?"":"unknown"}" style="--rc:${u.col}">
            <img src="${e[c.id]}" alt="">
            <div class="fitem-name">${h?je(c.name):"???"}</div>
            <div class="fitem-rar">${je(u.name)}</div>
            ${h>1?`<div class="fitem-n">\xD7${h}</div>`:""}</div>`}).join("")}</div>`,t.appendChild(l)}),t}openSettings(){Qe.track("open",{what:"settings"});let e=v.settings,t=document.createElement("div"),n=(r,a)=>`<div class="seg" data-key="${r}">${a.map(([o,l])=>`<button data-v="${o}" class="${String(e[r])===String(o)?"on":""}">${l}</button>`).join("")}</div>`;t.innerHTML=`
      <div class="set-row"><span>${B("sound")}</span>${n("sound",[[!0,B("on")],[!1,B("off")]])}</div>
      <div class="set-row"><span>${B("music")}</span>${n("music",[[!0,B("on")],[!1,B("off")]])}</div>
      <div class="set-row"><span>${B("vibration")}</span>${n("vibrate",[[!0,B("on")],[!1,B("off")]])}</div>
      <div class="set-row"><span>${B("quality")}</span>${n("quality",[["auto",B("q_auto")],["high",B("q_high")],["low",B("q_low")]])}</div>
      <div class="set-row"><span>${B("language")}</span>${n("lang",[["de","Deutsch"],["en","English"]])}</div>
      <div class="set-row"><span>${B("stats_setting")}</span>${this._statsSeg()}</div>
      <div class="btn-row"><button class="btn ghost" id="btnPrivacy">${B("privacy")}</button><button class="btn ghost" id="btnReset">${B("reset")}</button></div>`,t.querySelectorAll(".seg").forEach(r=>{r.addEventListener("click",a=>{let o=a.target.closest("button");if(!o)return;let l=o.dataset.v;l==="true"&&(l=!0),l==="false"&&(l=!1),r.querySelectorAll("button").forEach(c=>c.classList.toggle("on",c===o)),he.click(),this.game.setSetting(r.dataset.key,l),r.dataset.key==="lang"&&this.openSettings()})}),t.querySelector('[data-key="lang"]').querySelectorAll("button").forEach(r=>r.classList.toggle("on",r.dataset.v===di())),t.querySelector("#btnReset").addEventListener("click",()=>this.confirmReset()),t.querySelector("#btnPrivacy").addEventListener("click",()=>{he.click(),this.openPrivacy()}),this.openModal({title:B("settings"),body:t})}_statsSeg(){let e=Qe.enabled;return`<div class="seg" data-key="stats"><button data-v="true" class="${e?"on":""}">${B("on")}</button><button data-v="false" class="${e?"":"on"}">${B("off")}</button></div>`}openPrivacy(){let e=document.createElement("div"),t=r=>String(r).replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]),n=_p?t(_p):"\u2013";e.innerHTML=`<div class="privacy">${B("privacy_html",{contact:n,id:t(Qe.id||"\u2013")})}</div>
      <div class="set-row"><span>${B("stats_setting")}</span>${this._statsSeg()}</div>`;let s=e.querySelector(".seg");s.addEventListener("click",r=>{let a=r.target.closest("button");a&&(s.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o===a)),he.click(),this.game.setSetting("stats",a.dataset.v==="true"))}),this.openModal({title:B("privacy"),body:e})}showStatsNotice(){if(!Qe.collecting||Qe.noticeSeen)return;Qe.markNotice();let e=document.createElement("div");e.className="stats-note",e.innerHTML=`<span class="sn-t">${B("stats_notice")}</span><button class="sn-more">${B("stats_more")}</button><button class="sn-x" aria-label="Close">${_e.close}</button>`,Z("hud").appendChild(e);let t=Z("bottom").getBoundingClientRect();e.style.bottom=`${Math.round(window.innerHeight-t.top+8)}px`;let n=!1,s=()=>{n||(n=!0,e.classList.add("out"),setTimeout(()=>e.remove(),400))};e.querySelector(".sn-x").addEventListener("click",()=>{he.click(),s()}),e.querySelector(".sn-more").addEventListener("click",()=>{he.click(),s(),this.openPrivacy()}),setTimeout(s,14e3)}confirmReset(){let e=document.createElement("div");e.innerHTML=`<p style="font-weight:500">${B("reset_confirm")}</p>
      <div class="btn-row"><button class="btn grey" data-a="no">${B("cancel")}</button><button class="btn red" data-a="yes">${B("yes")}</button></div>`,e.querySelector('[data-a="no"]').addEventListener("click",()=>this.openSettings()),e.querySelector('[data-a="yes"]').addEventListener("click",()=>this.game.resetAll()),this.openModal({title:B("reset"),body:e,cls:"center"})}machineArrived(e,t){this.whenFree(()=>{this.workshop&&this.workshop.upgradeFx(e,t)})}lockedMachines(){return new Set(this._shopRows().filter(e=>e.big&&e.need&&!e.max&&!e.later&&e.id!=="auto").map(e=>e.id))}machineSeen(e){if(!this._machSeen){this._machSeen=new Set;let t=this.lockedMachines();for(let n of["sd","vn","pr"])t.has(n)||this._machSeen.add(n)}return this._machSeen.has(e)}showUnlocks(e){this._machSeen||(this._machSeen=new Set(["sd","vn","pr"].filter(n=>!e.has(n))));let t=this.lockedMachines();for(let n of e)t.has(n)||this.showMachine(n)}showMachine(e){this.whenFree(()=>{let t=this._shopRows().find(r=>r.id===e);if(!t)return;let n=e==="sd"?{ico:_e.sand,name:B("sh_sd"),stat:`${B("p_grit")}: ${je(bn[Ps()].name)} \xD7${An(bn[Ps()].mult,1)}`}:e==="vn"?{ico:_e.varnish,name:B("tg_new_vn"),stat:`${B("p_finish")}: ${je(qt[Ri()].name)} \xD7${An(qt[Ri()].mult,1)}`}:e==="pr"?{ico:_e.press,name:B("pr_title"),stat:`${B("p_product")}: ${je($t[0].name)} \xD7${An($t[0].mult)}`}:{ico:_e.station,name:B("sh_st"),stat:""},s=document.createElement("div");s.innerHTML=`
        <div class="lvl-big mach-big">${n.name}!</div>
        <div class="unlock-row">
          <div class="unlock-card mach">
            <div class="mach-rays"></div>
            <div class="sil">${n.ico}</div>
            <div class="mach-count">${t.n} / ${t.of}</div>
            <div class="unlock-mult">${n.stat}</div>
            <div class="mach-cost"><span class="ico">${dt()}</span>${Ae(t.cost)}</div>
          </div>
        </div>
        <div class="btn-row"><button class="btn big" data-a="ok">${B("continue")}</button></div>`,s.querySelector('[data-a="ok"]').addEventListener("click",()=>{he.click(),this.closeModal()}),he.pling(),this.openModal({title:B("new_machine"),body:s,cls:"center",locked:!0,onClose:()=>{he.upgrade(),this.machineSeen(e),this._machSeen.add(e),this.onLayout&&this.onLayout()}})})}showAway(e,t){let n=document.createElement("div"),s=Math.floor(e.sec/3600),r=Math.floor(e.sec%3600/60),a=s>0?`${s} h ${r} min`:r>0?`${r} min`:`${Math.round(e.sec)} s`,o=(f,m,_,y,x="")=>`
      <div class="away-row ${x}">
        <span class="away-ico">${f}</span>
        <span class="away-name">${m}<small>${_}</small></span>
        <span class="away-amt">${y}</span>
      </div>`,l=f=>`<span class="ico">${dt()}</span>+${Ae(f)}`,c="";e.helper.earned>=1&&(c+=o(_e.robot,B("up_helper"),B("pieces_n",{n:Ae(e.helper.count)}),l(e.helper.earned)));let h=e.order;h&&(c+=h.reward?o(_e.customer,B("cust_done"),`${h.n}/${h.n}`,l(h.reward),"gold"):o(_e.customer,B("cust_order"),"",`<b>${h.done}</b>/${h.n}`)),e.stations.earned>=1&&(c+=o(_e.station,B("st_all"),B("pieces_n",{n:Ae(e.stations.count)}),l(e.stations.earned))),e.sand&&e.sand.earned>=1&&(c+=o(_e.sand,B("sd_title"),B("pieces_n",{n:Ae(e.sand.count)}),l(e.sand.earned))),e.varnish&&e.varnish.earned>=1&&(c+=o(_e.varnish,B("vn_title"),B("pieces_n",{n:Ae(e.varnish.count)}),l(e.varnish.earned))),e.press&&e.press.earned>=1&&(c+=o(_e.press,B("pr_title"),`${Ae(e.press.count)}\xD7 ${je($t[v.press?v.press.tier:0].name)}`,l(e.press.earned))),e.stations.emptied>0&&(c+=o(_e.log,B("away_empty"),`${e.stations.emptied}\xD7`,`<button class="away-refill"><span class="ico">${_e.log}</span><span class="t">${B("refill")}</span></button>`,"warn")),n.innerHTML=`
      <div class="away-time">${B("away_time",{t:a})}${e.capped?` <small>(${B("away_max",{h:Math.round(Rs()/3600)})})</small>`:""}</div>
      ${this._awayJob(e.drained)}
      <div class="away-rows">${c}</div>
      <div class="offline-amount"><span class="ico">${dt()}</span>${Ae(e.total)}</div>
      <div class="btn-row"><button class="btn big" data-a="1">${B("collect")}</button></div>`;let u=n.querySelector(".away-refill");u&&u.addEventListener("click",()=>{u.disabled||(v.stations.forEach((f,m)=>{f.auto&&f.stock<Wt(f.cap)&&this.game.insertStation(m)}),u.disabled=!0,u.innerHTML=`<span class="ico">${_e.check}</span>`,u.closest(".away-row").classList.remove("warn"))});let d=!1;n.querySelector('[data-a="1"]').addEventListener("click",()=>{d||(d=!0,he.click(),t())}),this.openModal({title:B("welcome_back"),body:n,cls:"center",locked:!0});let p=n.querySelector(".aj-gain"),g=n.querySelector(".aj-plus-n b");setTimeout(()=>{if(p&&(p.style.transform=`scaleX(${p.dataset.k})`),!g)return;let f=+g.dataset.n,m=performance.now(),_=y=>{let x=Math.min(1,(y-m)/1100);g.textContent=ki(Math.round(f*(1-Math.pow(1-x,3)))),x<1&&g.isConnected&&requestAnimationFrame(_)};requestAnimationFrame(_)},450)}_awayJob(e){let t=v.pres,n=Tn(t.order),s=Ie(n-t.pile,0,n),r=Ie(s-e,0,n),a=t.pile<=0,o=h=>`${h/n*100}%`,l=a?`<span class="aj-done"><span class="ico">${_e.brief}</span>${B("pile_done_d",{n:Ae(qn())})}</span>`:`<span class="aj-left">${B("pile_left",{n:ki(t.pile)})}</span>`,c=e>0?`
        <div class="aj-plus">
          <span class="aj-plus-n">+<b data-n="${e}">0</b></span>
          <span class="aj-plus-t"><b>${B("job_units")}</b><small>${B("away_job_while")}</small></span>
        </div>`:"";return`
      <div class="away-job${a?" done":""}">
        <div class="aj-head">
          <span class="aj-ico">${zc(a?0:Math.max(1,Math.ceil(t.pile/n*6)),a)}</span>
          <span class="aj-title">${B("pile",{n:t.order})}</span>
          <span class="aj-rew"><span class="ico">${_e.brief}</span>${Ae(qn())}</span>
        </div>
        ${c}
        <div class="aj-bar">
          <span class="aj-old" style="width:${o(r)}"></span>
          <span class="aj-gain" style="left:${o(r)};width:${o(s-r)}" data-k="1"></span>
          <span class="aj-text">${a?B("pile_done"):`<b>${ki(s)}</b> / ${ki(n)} <span class="u">${B("job_units")}</span>`}</span>
        </div>
        <div class="aj-foot">${l}</div>
      </div>`}};var F1=document.getElementById("loaderFill"),Ra=i=>{F1.style.width=`${Math.round(i*100)}%`},cn=.5,Mr=.6,Wc=-8.5,Bo=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,Ns=document.getElementById("c"),pe,Bn,Fo,Re,Ut,j,Bt,Kn,E={started:!1,phase:"in",phaseT:0,shape:null,lastShape:null,special:null,value:0,spin:0,spinSpeed:Wc,fever:0,chainWait:[],feverT:0,hidden:!1,hiddenAt:0,toolX:0,toolR:2,toolVel:0,helperX:0,helperDir:1,helperR:2,chipAcc:0,helperChipAcc:0,intensity:0,roughness:0,sndPlayer:0,sndHelper:0,roughHelper:0,idleSpark:0,bonusTimer:ae(170,260),custTimer:25,bonusReady:!1,playTime:0,earnWindow:0,ipsT:0,saveT:0,saveDirty:!1,lastVibe:0,valueKey:"",quality:"high",perfT:0,perfFrames:0},hn={x:0,y:0,down:!1,id:-1,has:!1},ts={area:0,touched:[],rough:0},Uo={area:0,touched:[],rough:0},sg=new gs,rg=new oe,z1=new Jt(new M(0,0,1),0),Ep=new M,pt=new M,un=new M,Us=new M;function Bs(i){if(!v.settings.vibrate||!navigator.vibrate||navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;let e=performance.now();if(!(e-E.lastVibe<70)){E.lastVibe=e;try{navigator.vibrate(i)}catch{}}}var Dp=6,G1=2,V1=1.4,jc=()=>!!v.flags.blackChisel,Rp=i=>i>=li&&jc()?Dp:o0(i),mg=()=>V1*(jc()&&v.up.tool>=li?G1:1),Vc=null;function gg(){if(Vc==null){try{Vc=pe.toolIcon(Dp,Sn("width",li))}catch(i){console.warn("chisel picture failed",i),Vc=""}Np()}return Vc}function Np(){pe.setToolLook(Rp(v.up.tool),Sn("width"))}function vg(){let i=Rp(v.up.tool-1),e=Rp(v.up.tool);Np(),E.toolPop=1;let t=Sn("width")/2,n=pe.tool.position;for(let r of[-t,-t/2,0,t/2,t])pe.rig.localToWorld(pt.set(n.x+r,n.y,n.z)),Ut.sparksAt(pt,e>i?10:5,e>=Dp?"#c9b8ff":e>=5?"#7ff6ff":"#ffe7a0",2.4,3,.5);let s=La(pt.set(n.x,n.y,n.z));j.floatText(s.x,s.y-40,`${(Sn("width")*10).toFixed(1)} mm \xB7 ${Ae(Sn("power")*10)} W`,"small"),e>i&&(E.toolSpin=1,setTimeout(()=>he.levelUp(),150),j.banner(B("new_tool"),B(`tool_${e}`)),at.happytime())}var W1=i=>Math.round(250*Sn("power",i)*Sn("width",i)/.5/10)*10;function _g(i=!0){let e=wo(v.up.tool-1),t=wo(v.up.tool);E.powerPop=1;let n=pa[t],s=pe.tool.position;pe.rig.localToWorld(pt.set(s.x,s.y,s.z)),Ut.sparksAt(pt,t>e?18:8,n,3,4,.5);let r=pe.wattScreen;r&&(r.getWorldPosition(un),Ut.sparksAt(un,t>e?16:6,n,2.2,3,.5)),t>e&&i&&(setTimeout(()=>he.levelUp(),150),j.banner(B("new_motor"),B("power_tier",{n:t+1})),at.happytime())}function yg(){if(Sn("helper")<=0||!E.shape)return 0;let e=vn(),t=e0(v.up.helper)/Math.pow(rr(e.hard),Dd)*Ro(),n=.9*E.shape.len/(t*.85)+1.8;return kn(E.shape,null,e)/n}function $1(i){let e=yg();if(e<=0||i<2)return{earned:0,count:0};let t=Math.min(i,Rs()),n=Math.max(1e-6,kn(E.shape,null,vn())),s=e*t/n+(v.helperCarry||0),r=Math.floor(s);return v.helperCarry=Math.min(.999,s-r),v.pieces+=r,{earned:r*n,count:r}}function X1(i){let e=Jc();if(!e||i<=0||!E.shape||E.shape.id!==e.s)return null;let t=Math.min(i,e.n-e.done);return t<=0?null:(e.done+=t,e.done<e.n?{done:e.done,n:e.n,reward:0}:(Qe.track("order_done",{shape:e.s,n:e.n,reward:e.reward,away:!0}),v.cust=null,v.stats.orders=(v.stats.orders||0)+1,E.custTimer=ae(60,110),{done:e.n,n:e.n,reward:e.reward,shape:e.s}))}function Cp(i){let e=wx(i),t=$1(i),n=X1(t.count);n&&j.refreshCust(!0);let s=Ag(i,t.count,t.earned),r=Pg(i,t.count,t.earned),a=Lg(i,e.count+t.count,e.earned+t.earned),o=e.earned+t.earned+s.earned+r.earned+a.earned+(n?n.reward:0),l=Sg(e.count+t.count);if(o<1)return;if(Qe.track("offline_earnings",{away_min:Math.round(i/60),earned:Math.round(o),made:e.count+t.count,drained:l}),v.coins+=o,v.total+=o,St(),i<30){j.flyCoins(window.innerWidth/2,window.innerHeight/2,o,10),j.toast(B("bg_earned",{n:Ae(o)}),2.5),n&&n.reward&&j.banner(B("cust_done"),`+${Ae(n.reward)}`);return}j.pendingCoins+=o;let c={sec:i,capped:i>Rs(),helper:t,stations:e,sand:s,varnish:r,press:a,order:n,total:o,drained:l};j.whenFree(()=>j.showAway(c,()=>{j.closeModal(),j.pendingCoins=Math.max(0,j.pendingCoins-o),j.flyCoins(window.innerWidth/2,window.innerHeight/2,o,12),he.pling(),Xn()}))}function La(i){return Us.copy(i),pe.rig.localToWorld(Us),Us.project(pe.camera),{x:(Us.x*.5+.5)*pe.vw,y:(-Us.y*.5+.5)*pe.vh}}var vn=()=>E.wood||Ye(),xg=()=>E.special||vn(),wg=()=>{let i=E.special;if(i)return i.chip;let e=vn();return[e.colA,e.colB]},j1=ln-_o-.012,ag=i=>!E.special&&!!vn().bark&&i>j1,q1=()=>vn().hard*(E.special?E.special.hardMul:1),og=()=>Math.pow(rr(vn().hard)*(E.special?E.special.hardMul:1),Dd),Pa=()=>E.feverT>0,Y1=1.2,Z1=.05,K1=5;function St(){E.saveDirty=!0}function Kc(i=E.lastShape){let e=xa();if(e.length===1)return e[0];let t=e.filter(a=>a!==i),n=0,s=t.map(a=>{let l=1+Mt.indexOf(a)*.35+(a.level>=v.level-2?1.5:0);return n+=l,l}),r=Math.random()*n;for(let a=0;a<t.length;a++)if(r-=s[a],r<=0)return t[a];return t[t.length-1]}function J1(){let i=Math.random();return i<.65?sr.gold:i<.93?sr.crystal:sr.magma}function Pp(){let i=xg();j.setOrder(E.shape,E.special?je(E.special.name):je(vn().name),i.colA,i.colB,E.special),E.valueKey=""}function qc(i=!1){ox();let e=Jc(),t=e&&Mt.find(c=>c.id===e.s),n=t||(i&&E.shape?E.shape:Kc());E.lastShape=n,E.shape=n;let s=null,r=(c,h)=>v.pieces>=c-1&&(v.pieces>=h-1||j._shopCount()===0&&v.coins+(E.value||0)*1.15>=j._shopNextCost()),a=!v.flags.firstGold&&r(11,15),o=!a&&v.flags.firstGold&&!v.flags.gold2&&v.pieces<50&&r(26,30);E.goldFor=null,a||o?(s=sr.gold,v.flags[a?"firstGold":"gold2"]=!0,E.goldFor=a?"tool":"station"):E.bonusReady&&(s=J1(),E.bonusReady=!1,j.banner(B("bonus_event"),je(s.name)+` \xD7${s.mult}`)),E.special=s,E.wood=t&&v.woods.includes(e.w)?Ye(e.w):Ye(),Bn.setWood(xg()),Re.setup(n),pe.setPieceLength(n.len),Tx(),E.value=kn(n,s,E.wood),E.pieceIdle=0,Pp(),j.setPieceNo(v.pieces+1);let l=Bn.uniforms;l.uPolish.value=0,l.uSweepAmt.value=0,l.uFlash.value=0,Fo.uniforms.uOpacity.value=1,E.phase="in",E.phaseT=0,pe.holder.scale.setScalar(.01),s&&(he.sparkle(),at.happytime()),St()}function $c(){E.shape&&(E.value=kn(E.shape,E.special,vn()),E.valueKey="")}function Mg(i,e,t,n,s,r,a=-1){v.coins+=n,v.total+=n,v.pieces++,v.shapes[i.id]=(v.shapes[i.id]||0)+1,Q1(v.pieces)&&Qe.track("pieces",{n:v.pieces,by:a<0?"hand":"station"}),j.flyToJob(s.x,s.y),Sg(1),a>=0?j.machineFloat("st"+a,s.x,s.y-30,n):j.floatText(s.x,s.y-30,`<span class="ico">${dt()}</span>+${Ae(n)}`,`earn ${t?"gold":r<4?"small":""}`),j.flyCoins(s.x,s.y,n,r),a<0&&n>0&&E.chainWait.push({s:i.id,w:e.id,v:n,sp:t?t.id:void 0}),mx(e,t,n,s,a);let o=1+Math.floor(Ao(e.id)/2)+(t?3:0);v.xp+=o;let l=[],c=!1;for(;v.xp>=wa();)v.xp-=wa(),v.level++,c=!0,l.push(...Mt.filter(h=>h.level===v.level));if(j.flyXp(s.x,s.y+20,o,r<=3?1:Math.min(o+1,4),c),c){Qe.track("level_up",{reached:v.level}),setTimeout(()=>he.levelUp(),250),at.happytime();for(let h=0;h<4;h++)pe.rig.localToWorld(un.set(ae(-2,2),ae(.5,1.5),1)),Ut.sparksAt(un,18,["#6fd3ff","#ffd23f","#ff7ab6","#7dff9a"][h],5,3,.9);l.length?j.shapeBanner(v.level,l):j.banner(B("level_up",{n:v.level}))}St()}function Q1(i){return i<=10||i<=200&&i%25===0||i<=1e3&&i%100===0||i%500===0}function ex(){if(E.goldFor==="tool"){let i=v.up.helper,e=i>0&&i<_s?xo(i):0;return va("tool")||As("tool")?e:jn("tool")+e}if(E.goldFor==="station"){if(v.stations.length)return 0;let i=v.up.helper,e=i+2<=_s?xo(i)+xo(i+1):0;return Math.max(Si(0),e)}return 0}function bg(){let i=Pa(),e=E.value*(i&&!E.special?2:1);E.combo=E.pieceIdle<=Y1?(E.combo||0)+1:1;let t=ex();t>0&&(e=Math.max(e,Math.ceil(t-v.coins+3))),E.combo>=2&&(e+=Math.max(1,Math.ceil(e*Z1*Math.min(E.combo-1,K1))));let n=E.shape;v.stats.manual++,E.earnWindow+=e,he.pling(),Bs(28);let s=La(pt.set(0,0,0)),r=Ie(Math.round(3+Math.log10(Math.max(1,e))*1.5),4,14),[a,o]=wg();for(let d=0;d<=16;d++){let p=-Re.len/2+Re.len*d/16,g=Math.min(Re.radiusAt(p,Re.tgt),1.4);pe.rig.localToWorld(un.set(p,g*.6,g*.8)),Ut.sparksAt(un,5,d%2?"#ffe9a8":"#fff6dd",3.2,2,.7),d%3===0&&(pe.rig.localToWorld(un.set(p,-g,.3)),Ut.chipsAt(un,pt.set(0,2,2.5),2,a,o,.9))}let l=Jc(),c=l&&l.s===n.id;Mg(n,vn(),E.special,e,s,r),E.combo>=2&&j.comboText(s.x,s.y,E.combo);let h=E.woodBoost;h&&h.n>0&&vn().id===h.id&&(h.n--,j.woodFloat(s.x,s.y-(E.combo>=2?185:125),je(vn().name),h.mult));let u=Ao(vn().id)+1;if(u>1)for(let d=0;d<Math.min(9,u-1);d++)pe.rig.localToWorld(un.set(ae(-Re.len/2,Re.len/2),ae(.2,1),1)),Ut.sparksAt(un,4,"#ffe27e",2.4,3,.6);c&&(l.done++,j.refreshCust(!0),l.done>=l.n&&(l.st="done",setTimeout(ax,450)))}function Lp(i=!1){Kn&&Kn.set(v.pres.pile/Tn(v.pres.order),i)}function Sg(i){let e=v.pres;if(i<=0||e.pile<=0)return 0;let t=Math.min(e.pile,i);return e.pile-=t,j.refreshPile(),Lp(),e.pile===0&&tx(),t}function tx(){Qe.track("pile_empty"),j.banner(B("pile_done"),B("pile_done_d",{n:qn()})),setTimeout(()=>he.levelUp(),200),at.happytime(),St()}var Jc=()=>v.cust&&v.cust.st==="active"?v.cust:null,nx=()=>v.level>=3&&v.pieces>=15&&v.stations.length>=2,ix=3e4,lg=()=>performance.now()-zp>ix;function sx(i){let e=v.cust;if(e&&e.st==="offer"&&lg()){v.cust=null,E.custTimer=ae(50,90),j.refreshCust(!0);return}if(!e){if(!nx()||j.modalOpen||lg())return;E.custTimer-=i,E.custTimer<=0&&rx();return}e.st==="offer"&&!j.modalOpen&&(e.left-=i,e.left<=0&&(Qe.track("order_expire",{shape:e.s,n:e.n}),v.cust=null,E.custTimer=ae(50,90),j.refreshCust(!0)))}function rx(){let i=Mt.find(r=>r.id===v.lastCust),e=Kc(i||null),t=Ye(),n=4+Math.floor(Math.random()*4)+Math.min(6,Math.floor(v.level/8)),s=Math.round(kn(e,null,t)*n*2);v.cust={s:e.id,w:t.id,n,done:0,reward:s,st:"offer",left:40},v.lastCust=e.id,Qe.track("order_offer",{shape:e.id,n,reward:s}),he.pop(),j.refreshCust(!0)}function ax(){let i=v.cust;if(!i||i.st!=="done")return;Qe.track("order_done",{shape:i.s,n:i.n,reward:i.reward}),v.cust=null,v.coins+=i.reward,v.total+=i.reward,v.stats.orders=(v.stats.orders||0)+1;let e=j.custCenter();j.flyCoins(e.x,e.y,i.reward,10),j.floatText(e.x,e.y+30,`+${Ae(i.reward)}`,"gold"),j.banner(B("cust_done"),`+${Ae(i.reward)}`),he.levelUp(),at.happytime(),E.custTimer=ae(60,110),j.refreshCust(!0),St()}var Qc=new Set;function Eg(i){let e=i==="sd"?v.sand:v.varnish,t=i==="sd"?v.sandShelf:v.shelf,n=-1,s=0;for(let r=0;r<e.length;r++)e[r].busy||Qc.has(i+r)||(n<0&&(n=r),s++);return s>t.length?n:-1}function Tg(){for(let i of["sd","vn"]){let e=Eg(i);if(e>=0)return{kind:i,j:e}}return null}function Up(i,e,t){Qc.delete(i+e);let n=i==="sd"?v.sand:v.varnish,s=i==="sd"?v.sandShelf:v.shelf;for(let a of t)s.push(a);let r=n[e];r&&!r.busy&&(r.wait=1)}function ox(){let i=E.chainWait.splice(0);if(!i.length)return;let e=Tg();e&&Up(e.kind,e.j,i)}function lx(){let i=E.chainWait.splice(0),e=Bt&&Bt.beltZ!=null&&E.shape;e&&Re.mesh.getWorldPosition(pt);let t=i.length?Tg():null,n=e?Re.mesh.parent.rotation.x%(Math.PI*2):0;if(!t){e&&Bt.pieceToBelt(Re.geo.clone(),Bn.snapshot(),pt,E.shape.len,n);return}Qc.add(t.kind+t.j);let s=()=>Up(t.kind,t.j,i);(!e||!Bt.pieceToMachine(Re.geo.clone(),Bn.snapshot(),pt,E.shape.len,n,t.kind,t.j,s))&&s()}function cx(i){for(let e=0;e<v.sand.length;e++){let t=v.sand[e];if(!t.busy){if(!v.sandShelf.length)continue;t.wait=(t.wait||0)+i,t.wait>=.35&&hx(e);continue}t.left-=i,t.left<=0&&ux(e)}}function hx(i){let e=v.sand[i],t=Cg(v.sandShelf);t&&(e.busy=!0,e.wait=0,e.shape=t.s,e.wood=t.w,e.sp=t.sp,e.val=t.v,e.dur=lc(oc(e.tier),(Ye(t.w)||Ye()).hard),e.left=e.dur)}function Bp(i,e,t){j.machineFloat(i,e.x,e.y-30,t)}function ux(i){let e=v.sand[i];e.busy=!1,e.left=0,e.wait=0;let t=bn[e.tier].mult,n=e.val*(t-1);v.coins+=n,v.total+=n,v.stats.sanded++;let s=j.sandCenter(i);Bp("sd"+i,s,n),j.flyCoins(s.x,s.y,n,Ie(Math.round(1+Math.log10(Math.max(1,n))),2,6));let r=performance.now();r-(E.lastSand||0)<250||(E.lastSand=r,he.sparkle());let a={s:e.shape,w:e.wood,v:e.val,sp:e.sp},o=Eg("vn");if(o>=0){Qc.add("vn"+o);let l=()=>Up("vn",o,[a]);Bt&&Bt.hop(i,o,l)||l()}St()}function Ag(i,e,t){let n=Rg(v.sand,v.sandShelf,s=>bn[s.tier].mult,(s,r)=>lc(oc(s.tier),r),i,e,t);return v.sandShelf=n.rest,v.stats.sanded+=n.count,{earned:n.earned,count:n.count}}function Rg(i,e,t,n,s,r,a){if(!i.length)return{earned:0,count:0,rest:e};let o=Math.min(s,Rs()),l=0,c=0,h=[];for(let _ of i){let y=o;if(_.busy){if(y<_.left){_.left-=y,h.push({n:0,m:t(_)});continue}y-=_.left,l+=_.val*(t(_)-1),c++,_.busy=!1,_.left=0,_.wait=0}h.push({n:Math.floor(y/n(_,Ye().hard)),m:t(_)})}h.sort((_,y)=>y.m-_.m);let u=e.sort((_,y)=>y.v-_.v),d=r>0?a/r:0,p=r,g=0;for(let _ of h){let y=_.n;for(;y>0;){let x=u[g];if(x&&(p<=0||x.v>=d))l+=x.v*(_.m-1),g++,y--,c++;else if(p>0){let w=Math.min(y,p);l+=w*d*(_.m-1),p-=w,y-=w,c+=w}else break}}let f=u.slice(g),m=(E.shape||Mt[0]).id;for(let _=0;_<Math.min(p,Zi);_++)f.push({s:m,w:v.wood,v:d});return{earned:l,count:c,rest:f.sort((_,y)=>y.v-_.v).slice(0,Zi)}}function Cg(i=v.shelf){let e=0;for(let t=1;t<i.length;t++)i[t].v>i[e].v&&(e=t);return i.splice(e,1)[0]}function dx(i){for(let e=0;e<v.varnish.length;e++){let t=v.varnish[e];if(!t.busy){if(!v.shelf.length)continue;t.wait=(t.wait||0)+i,t.wait>=.35&&px(e);continue}t.left-=i,t.left<=0&&fx(e)}}function px(i){let e=v.varnish[i],t=Cg();t&&(e.busy=!0,e.wait=0,e.shape=t.s,e.wood=t.w,e.sp=t.sp,e.val=t.v,e.dur=uc(hc(e.tier),(Ye(t.w)||Ye()).hard),e.left=e.dur,j.tickVarnish())}function fx(i){let e=v.varnish[i];e.busy=!1,e.left=0,e.wait=0;let t=e.val*(qt[e.tier].mult-1);v.coins+=t,v.total+=t,v.stats.varnished++;let n=j.varnishCenter(i);j.varnishPop(i),Bp("vn"+i,n,t),j.flyCoins(n.x,n.y,t,Ie(Math.round(1+Math.log10(Math.max(1,t))),2,6));let s=performance.now();s-(E.lastShine||0)<250||(E.lastShine=s,he.sparkle()),St()}function Pg(i,e,t){let n=Rg(v.varnish,v.shelf,s=>qt[s.tier].mult,(s,r)=>uc(hc(s.tier),r),i,e,t);return v.shelf=n.rest,v.stats.varnished+=n.count,{earned:n.earned,count:n.count}}function mx(i,e,t,n,s){if(!v.press||!(t>0))return;let r=v.silo;if(r.n+1>In){let o=In-1;r.v=r.n>0?r.v*o/r.n:0,r.n=o,j.siloFull()}r.n+=1,r.v+=t*zd,r.w=i.id;let a=e?e.chip:[i.colA,i.colB];n&&j.flyChips(n.x,n.y,a),Bt.chipsTo(s,a)}function gx(i){let e=v.press;if(e){if(!e.busy){if(v.silo.n<ma)return;e.wait=(e.wait||0)+i,e.wait>=.4&&vx();return}e.left-=i,e.left<=0&&_x()}}function vx(){let i=v.press,e=v.silo,t=Math.min(ma,e.n);i.val=e.n>0?e.v*t/e.n:0,e.v-=i.val,e.n-=t,e.n<1e-6&&(e.n=0,e.v=0),i.busy=!0,i.wait=0,i.dur=dc(i.lvl,Ye().hard),i.left=i.dur,j.tickPress()}function _x(){let i=v.press,e=i.val*$t[i.tier].mult;i.busy=!1,i.left=0,i.wait=0,i.val=0,v.coins+=e,v.total+=e,v.stats.pressed++;let t=j.pressCenter();j.pressPop(),Bt.pressPop(),Bp("pr",t,e),j.flyCoins(t.x,t.y,e,Ie(Math.round(1+Math.log10(Math.max(1,e))),2,6)),he.thud(),St()}function Lg(i,e,t){let n=v.press;if(!n)return{earned:0,count:0};let s=Math.min(i,Rs()),r=0,a=0,o=$t[n.tier].mult;n.busy&&(s<n.left?(n.left-=s,s=0):(s-=n.left,r+=n.val*o,a++,n.busy=!1,n.left=0,n.val=0,n.wait=0));let l=v.silo,c=l.n+e,h=c>0?(l.v+t*zd)/c:0,u=Math.floor(s/dc(n.lvl,Ye().hard)),d=Math.min(u,Math.floor(c/ma));r+=d*ma*h*o,a+=d;let p=Math.min(In,c-d*ma);return l.n=p,l.v=p*h,e>0&&(l.w=v.wood),v.stats.pressed+=a,{earned:r,count:a}}var Oo=(i,e)=>p0(i,e)/Ro();function Xc(i){return Ye(i.wood)||Ye()}function yx(i){for(let e=0;e<v.stations.length;e++){let t=v.stations[e];if(!t.busy){t.auto&&t.stock>0&&(t.wait=(t.wait||0)+i,t.wait>=.45&&Ig(e,!0));continue}t.left-=i,t.left<=0&&xx(e)}}function Ig(i,e){let t=v.stations[i],n=Kc(null),s=Ye();t.busy=!0,t.wait=0,t.shape=n.id,t.wood=s.id,t.val=kn(n,null,s)*ac,t.dur=Oo(t.lvl,s.hard),!v.stats.stationPieces&&!v.stations.some(r=>r.busy&&r!==t)&&(t.dur=Math.min(t.dur,8)),t.left=t.dur,e?t.stock=Math.max(0,(t.stock||0)-1):(v.stats.inserts++,he.thud(),Bs(12)),j.tickStations(),St()}function xx(i){let e=v.stations[i];e.busy=!1,e.left=0,v.stats.stationPieces++;let t=Mt.find(r=>r.id===e.shape)||Mt[0],n=j.stationCenter(i);j.stationPop(i),he.pop();let s=Ie(Math.round(2+Math.log10(Math.max(1,e.val))),3,8);Mg(t,Xc(e),null,e.val,n,s,i)}function wx(i){let e=0,t=0,n=0,s=0,r=i;for(let a of v.stations){if(a.auto){let o=r;if(!a.busy){if(!(a.stock>0))continue;let c=Kc(null),h=Ye();a.stock--,a.shape=c.id,a.wood=h.id,a.val=kn(c,null,h)*ac,a.dur=Oo(a.lvl,h.hard),a.left=a.dur,a.busy=!0}if(o<a.left){a.left-=o;continue}o-=a.left;let l=Math.min(a.stock,Math.floor(o/a.dur));a.stock-=l,o-=l*a.dur,a.stock>0?(a.stock--,a.left=a.dur-o):(a.busy=!1,s++,a.left=0,a.wait=0),t+=(1+l)*a.val,n+=1+l;continue}a.busy&&(a.left=Math.max(.35+e*.3,a.left-i),e++)}return v.pieces+=n,v.stats.stationPieces+=n,{earned:t,count:n,emptied:s}}function Yc(){if(!v.goal&&!cp()){v.goal=null;return}let i=xa(),e=kn(i[i.length-1],null),t=v.goal?v.goal.i+1:0,n=Ds(t,e);for(let s=0;s<40&&ks(n);s++)n=Ds(++t,e);v.goal=n,St()}function Mx(){v.stats.fevers++,Qe.track("fever",{n:v.stats.fevers}),E.feverT=Hd,E.fever=0,he.whoosh(),j.banner(B("fever")),Bs(40),E.valueKey=""}function Tp(i,e,t,n,s,r,a=!1){if(n<=0)return;pe.rig.localToWorld(pt.copy(i)),un.copy(e).multiplyScalar(r).addScaledVector(t,1.4).applyQuaternion(pe.rig.quaternion);let[o,l]=a?vn().bark:wg();Ut.chipsAt(pt,un,n,o,l,s,Pa()?1.4:1)}function bx(i){let e=E.special;if(!e||!(E.phase==="cut"||E.phase==="in")||!Re.mesh||(E.glint=(E.glint||0)-i,E.glint>0))return;E.glint=ae(.05,.12);let t=ae(-Re.len/2,Re.len/2)*.92,n=Re.radiusAt(t)*1.02,s=ae(0,Math.PI*2);pt.set(t,Math.cos(s)*n,Math.sin(s)*n),Re.mesh.localToWorld(pt),Ut.sparksAt(pt,1,e.glint||"#fff4c2",.5,-.4,.7)}var Sx=.42,Ex=1.45,Zn=new M,kg=new M,Ap=null;function Tx(){if(E.find)return;let i=v.pieces+1,e=!v.flags.find1,t=i-(v.flags.findAt||0);if(!(e?i>=n0:t>=r0||t>=s0&&Math.random()<i0))return;let s=Re.tgt.length,r=ln-_o-.2,a=[];for(let g=Math.floor(s*.15);g<s*.85;g++)Re.tgt[g]+.2<r&&a.push(g);if(!a.length)return;let o=a[Math.floor(Math.random()*a.length)],l=bi.find(g=>g.id===(e?"coin":E.forceFind))||G0();v.flags.find1=!0,v.flags.findAt=i;let c=Re.tgt[o]+.2+Math.random()*Math.min(.3,r-Re.tgt[o]-.2),h=Math.random()*Math.PI*2,u=new Xe,d=Nc(l.id);d.rotation.z=ae(-.6,.6),u.add(d),Ap||(Ap=z0());let p=new Fl(new so({map:Ap,color:Mi[l.rar].col,transparent:!0,opacity:0,depthWrite:!1,blending:la}));p.scale.setScalar(2.1),p.position.z=-.8,u.add(p),u.position.set(Re.xAt(o),Math.cos(h)*c,Math.sin(h)*c),u.rotation.x=h-Math.PI/2,u.scale.setScalar(Sx),pe.spin.add(u),E.find={def:l,x:Re.xAt(o),r:c,a:h,wrap:u,model:d,halo:p,st:"wood",t:0,glint:0}}function Ip(i){i.wrap.parent?.remove(i.wrap),i.halo.material.dispose(),E.find===i&&(E.find=null),j.findTarget=null}function Dg(i){let e=La(Zn.copy(i.wrap.position)),t=La(Zn.copy(i.wrap.position).add(kg.set(i.wrap.scale.x*.5,0,0)));return{x:e.x,y:e.y,r:Math.max(46,Math.hypot(t.x-e.x,t.y-e.y)*1.5)}}function Ax(i){let e=E.find;if(!e)return;let t=Mi[e.def.rar].col;if(e.st==="wood"){if(E.phase==="out"){Ip(e);return}let n=Re.radiusAt(e.x)-e.r;if(n<.32&&(e.glint-=i,e.glint<=0)){e.glint=.08+n*.5;let s=Re.radiusAt(e.x)*1.01;Zn.set(e.x+ae(-.12,.12),Math.cos(e.a)*s,Math.sin(e.a)*s),pe.spin.localToWorld(Zn),Ut.sparksAt(Zn,2,t,1.2,-.3,.5)}if(n<=-.03){e.st="fly",e.t=0,pe.rig.attach(e.wrap),e.p0=e.wrap.position.clone(),e.s0=e.wrap.scale.x;let s=Re.len/2-.6;e.p1=new M(Ie(e.x,-s,s)*.7,ln+2.2,.3),e.q0=e.wrap.quaternion.clone();let r=new zt;pe.rig.add(r),r.position.copy(e.p1),r.lookAt(pe.camera.getWorldPosition(kg)),e.q1=r.quaternion.clone(),pe.rig.remove(r),he.sparkle(),Bs(20),Ut.sparksAt(e.wrap.getWorldPosition(Zn),16,t,3.5,3,.7)}return}if((!j.modalOpen||e.st!=="hover")&&(e.t+=i),e.st==="fly"){let n=Ie(e.t/.55,0,1),s=sc(n);e.wrap.position.lerpVectors(e.p0,e.p1,s),e.wrap.position.y+=Math.sin(n*Math.PI)*.8,e.wrap.scale.setScalar(e.s0+(Ex-e.s0)*Pd(n,1.6)),e.wrap.quaternion.slerpQuaternions(e.q0,e.q1,s),e.model.rotation.y=(1-s)*Math.PI*4,e.halo.material.opacity=.65*n,n>=1&&(e.st="hover",e.t=0)}else if(e.st==="hover"){e.wrap.position.y=e.p1.y+Math.sin(e.t*3)*.08,e.model.rotation.y=Math.sin(e.t*2.2)*.55;let n=e.t>Od-1.5;if(e.halo.material.opacity=n?.25+.4*(Math.sin(e.t*18)>0?1:0):.55+Math.sin(e.t*5)*.12,e.halo.scale.setScalar(2.1+Math.sin(e.t*5)*.15),e.glint-=i,e.glint<=0&&(e.glint=.35,e.wrap.getWorldPosition(Zn),Zn.x+=ae(-.4,.4),Zn.y+=ae(-.3,.4),Ut.sparksAt(Zn,1,t,.6,-.5,.6)),!ya()){let s=Dg(e);j.findTarget=j.findTarget||{offsetParent:!0,bench:!0},j.findTarget.getBoundingClientRect=()=>({left:s.x-40,right:s.x+40,top:s.y-40,bottom:s.y+40,width:80,height:80})}e.t>=Od&&(e.st="drop",e.t=0,e.vy=0,j.findTarget=null)}else e.st==="drop"&&(e.vy-=14*i,e.wrap.position.y+=e.vy*i,e.wrap.scale.multiplyScalar(Math.max(0,1-i*1.8)),e.halo.material.opacity=Math.max(0,e.halo.material.opacity-i*3),e.t>.8&&Ip(e))}function Rx(i,e){let t=E.find;if(!t||t.st!=="hover"&&t.st!=="fly")return!1;let n=Dg(t);return Math.hypot(i-n.x,e-n.y)>n.r?!1:(Cx(t,n),!0)}function Cx(i,e){let t=i.def,n=Mi[t.rar],s=!(v.finds[t.id]>0),r=_a();v.finds[t.id]=(v.finds[t.id]||0)+1,s&&(v.flags.findDot=!0);let a=_a(),o=kn(E.shape||Mt[0],null,vn()),l=Math.max(1,Math.ceil(o*n.coins));v.coins+=l,v.total+=l,E.earnWindow+=l,Ut.sparksAt(i.wrap.getWorldPosition(Zn),26,n.col,4.5,2,.8),Ut.sparksAt(Zn,10,"#fff6dd",3,2,.6),he.pling(),he.sparkle(),Bs(30),j.flyCoins(e.x,e.y,l,Ie(3+n.coins,4,12)),j.floatText(e.x,e.y-40,`<span class="ico">${dt()}</span>+${Ae(l)}`,"earn"),j.flyFind(t,e.x,e.y,s);let c=ar.find(u=>u.id===t.set),h=c.items.filter(u=>v.finds[u.id]>0).length;a>r?($c(),setTimeout(()=>{j.banner(B("find_set_done"),`${je(c.name)} \xB7 ${B("find_set_bonus",{n:Math.round(or*100)})}`,!0),he.levelUp(),at.happytime();for(let u=0;u<4;u++)pe.rig.localToWorld(un.set(ae(-2,2),ae(.5,1.5),1)),Ut.sparksAt(un,18,["#ffd23f",n.col,"#7dff9a","#6fd3ff"][u],5,3,.9)},700)):s?j.banner(`${B("find_new")} ${je(t.name)}`,`${je(n.name)} \xB7 ${je(c.name)} ${h}/${c.items.length}`):j.floatText(e.x,e.y-95,`${je(t.name)} \xD7${v.finds[t.id]}`,"find-dup"),s&&Qe.track("find",{id:t.id,rar:t.rar,n:ya(),sets:a}),Ip(i),St()}function Ng(i,e){let t=E.phase==="cut"&&!j.blocking;if(E.playTime+=i,Qe.tick(i),yx(i),bx(i),cx(i),dx(i),gx(i),sx(i),v.pieces>=25&&(E.bonusTimer-=i,E.bonusTimer<=0&&!E.bonusReady&&(E.bonusReady=!0,E.bonusTimer=ae(180,300))),E.ipsT+=i,E.ipsT>=15){let U=E.earnWindow/E.ipsT;v.ips=v.ips?v.ips*.75+U*.25:U,E.earnWindow=0,E.ipsT=0}let n=Pa();E.spinSpeed=Nt(E.spinSpeed,n?Wc*1.6:Wc,3,i),E.spin+=E.spinSpeed*i,pe.spin.rotation.x=E.spin;let s=Math.abs(E.spinSpeed);if(he.setMotor(s/Math.abs(Wc)),hn.has&&(rg.set(hn.x/pe.vw*2-1,-(hn.y/pe.vh)*2+1),sg.setFromCamera(rg,pe.camera),sg.ray.intersectPlane(z1,Ep))){pe.rig.worldToLocal(Ep);let U=Re.len/2+.1,V=Ie(Ep.x,-U,U),z=E.toolX;E.toolX=Nt(E.toolX,V,28,i),E.toolVel=Nt(E.toolVel,(E.toolX-z)/Math.max(i,1e-4),10,i)}let r=Sn("width"),a=r/2,o=hn.down&&t,l=Re.radiusAt(E.toolX),c=Math.min(l,Yd(Math.PI-cn-E.spin)),h=o?c:c+.22;E.toolR=Nt(E.toolR,h,o?30:10,i),o&&(E.toolR=Math.max(E.toolR,c*.995));let u=o&&E.intensity>.05?ae(-1,1)*.014:0,d=E.toolR+u;pe.tool.position.set(E.toolX,-Math.cos(cn)*d,Math.sin(cn)*d),pe.toolBody.rotation.z=Nt(pe.toolBody.rotation.z,-.32+Ie(-E.toolVel*.03,-.3,.3),10,i),E.toolPop=Math.max(0,(E.toolPop||0)-i*2.2),E.toolSpin=Math.max(0,(E.toolSpin||0)-i*1.1),pe.tool.scale.setScalar(1+Math.sin(E.toolPop*Math.PI)*.3),pe.toolBody.rotation.y=(1-sc(1-E.toolSpin))*Math.PI*2,Bn.uniforms.uToolFlash.value=E.toolPop,pe.toolGlow.material.opacity=Nt(pe.toolGlow.material.opacity,n?.55+Math.sin(e*20)*.15:0,8,i),pe.setToolHeat(Ie(pe.toolGlow.material.opacity/.55,0,1)),E.powerPop=Math.max(0,(E.powerPop||0)-i*1.6);let p=W1(v.up.tool);E.watt=Nt(E.watt||p,p*(n?2.5:1),2.5,i),pe.setWatt(Math.round(E.watt/10)*10,n,pa[wo(v.up.tool)]),E.feverGlow=Nt(E.feverGlow||0,n?1:0,6,i),pe.setFeverGlow(E.feverGlow),Bn.uniforms.uToolX.value=E.toolX,Bn.uniforms.uToolHW.value=a,Bn.uniforms.uToolOn.value=Nt(Bn.uniforms.uToolOn.value,o?1:0,12,i);let g=0,f=0,m=0;if(o){let U=Sn("power")/og()*(n?2.5:1)*Ro();if(Re.cut(E.toolX,a,U,i,ts),g+=ts.area,f=ts.area,m=ts.rough,ts.area>0){let V=wo(v.up.tool);E.chipAcc+=ts.area*(n?75:55)*(1+V*.18);let z=Math.min(14,Math.floor(E.chipAcc));E.chipAcc-=z;let K=Math.max(-Re.len/2,E.toolX-a),Q=Math.min(Re.len/2,E.toolX+a);for(let ee=0;ee<z;ee++){let te=K+(Q-K)*((ee+Math.random())/z),ge=Math.max(.05,Math.min(c+.02,Re.radiusAt(te))),me=ag(Re.radiusAt(te));pt.set(te,-Math.cos(cn)*ge,Math.sin(cn)*ge),Tp(pt,un.set(0,Math.sin(cn),Math.cos(cn)),Us.set(0,-Math.cos(cn),Math.sin(cn)),1,.75+r*.12,s*ge*.5,me)}pe.rig.localToWorld(pt.set(E.toolX,-Math.cos(cn)*c,Math.sin(cn)*c)),n&&Math.random()<.5?Ut.sparksAt(pt,2,"#ffb35a",3,5,.4):V>0&&Math.random()<V*.09&&Ut.sparksAt(pt,1+(V>>1),pa[V],2.6,4,.35)}else E.idleSpark-=i,E.idleSpark<=0&&(E.idleSpark=.12,pe.rig.localToWorld(pt.set(E.toolX,-Math.cos(cn)*c,Math.sin(cn)*c)),Ut.sparksAt(pt,2,"#bfefff",1.5,2,.25));for(let V=0;V<Math.min(3,ts.touched.length);V++){let z=ts.touched[V],K=Re.tgt[z];pe.rig.localToWorld(pt.set(Re.xAt(z),-Math.cos(cn)*K,Math.sin(cn)*K)),Ut.sparksAt(pt,7,"#ffe7a0",2.6,3,.4)}ts.touched.length&&(he.tick(),Bs(8))}let _=0,y=0,x=v.up.helper;if(pe.helper.visible=x>0,x>0){let U=Re.len/2,V=Re.radiusAt(E.helperX)-Re.radiusAt(E.helperX,Re.tgt),z=Sn("helper"),K=V>.004?z:Math.max(z,Math.min(z*3.5,6));E.helperX+=E.helperDir*K*i,E.helperX>U&&(E.helperX=U,E.helperDir=-1),E.helperX<-U&&(E.helperX=-U,E.helperDir=1);let Q=Math.min(Re.radiusAt(E.helperX),Yd(-Mr-E.spin)),ee=E.phase==="cut",te=0;if(ee){let ge=Ud*K/(2*Bd*.8)/og()*Ro();if(Re.cut(E.helperX,Bd,ge,i,Uo),te=Uo.area,_=te,y=Uo.rough||0,g+=te*.5,te>0){E.helperChipAcc+=te*40;let me=Math.min(8,Math.floor(E.helperChipAcc));E.helperChipAcc-=me,pt.set(E.helperX,Math.cos(Mr)*Q,-Math.sin(Mr)*Q),Tp(pt,un.set(0,1,.2),Us.set(0,Math.cos(Mr),-Math.sin(Mr)),me,.7,2.5,ag(Re.radiusAt(E.helperX)))}for(let me=0;me<Math.min(2,Uo.touched.length);me++){let ie=Uo.touched[me],ue=Re.tgt[ie];pe.rig.localToWorld(pt.set(Re.xAt(ie),Math.cos(Mr)*ue,-Math.sin(Mr)*ue)),Ut.sparksAt(pt,4,"#ffe7a0",2,3,.35)}}E.helperR=Nt(E.helperR,ee&&te>0?Q:Q+.35,14,i),pe.setHelper(E.helperX,E.helperR),pe.helperLamp.material.color.set(te>0?"#7dff9a":e*2%1<.5?"#ffd23f":"#5a4a20")}Ax(i),n?(E.feverT-=i,E.feverT<=0&&(E.feverT=0,E.valueKey="")):f>0?(E.fever+=f/Re.total*(v.stats.fevers?.19:.38),E.fever>=1&&Mx()):E.fever=Math.max(0,E.fever-i*.02),j.setFever(Pa()?E.feverT/Hd:E.fever,Pa());let w=g/Math.max(i,1e-4);E.intensity=Nt(E.intensity,Ie(w/1.6,0,1),18,i),E.roughness=Nt(E.roughness,m,8,i);let T=Math.max(i,1e-4);E.sndPlayer=Nt(E.sndPlayer,Ie((g-_*.5)/T/1.6,0,1),18,i),E.sndHelper=Nt(E.sndHelper,Ie(_/T/1.6,0,1),18,i),E.roughHelper=Nt(E.roughHelper,y,8,i),he.setScrape(E.sndPlayer,q1(),E.roughness,n,E.sndHelper,E.roughHelper),E.phaseT+=E.phase==="cut"?i:i*mg();let b=Bn.uniforms;switch(E.phase){case"in":{let U=Ie(E.phaseT/.42,0,1);pe.holder.scale.setScalar(Math.max(.01,Pd(U,2.2))),pe.holder.position.set(0,0,(1-sc(U))*-2.5),pe.holder.rotation.z=0,U>=1&&(E.phase="cut",E.phaseT=0,he.thud());break}case"cut":Re.progress>=jm&&(E.phase="finish",E.phaseT=0);break;case"finish":{if(Re.finishStep(Ie(i*14,0,1)),Math.random()<.7){let U=ae(-Re.len/2,Re.len/2),V=Re.radiusAt(U);pt.set(U,-Math.cos(cn)*V,Math.sin(cn)*V),Tp(pt,un.set(0,.8,.6),Us.set(0,-.5,1),3,.8,3)}E.phaseT>=.2&&(Re.finishStep(1),bg(),E.phase="reward",E.phaseT=0);break}case"reward":{let U=E.phaseT;b.uPolish.value=Ie(U/.25,0,1),b.uSweepAmt.value=U<.65?1:Math.max(0,1-(U-.65)*5),b.uSweep.value=-Re.len/2-.6+(Re.len+1.2)*Ie(U/.6,0,1),b.uFlash.value=Math.max(0,.35+.05*Ao(vn().id)-U),Fo.uniforms.uOpacity.value=Math.max(0,1-U*4),pe.holder.scale.setScalar(1+Math.sin(Ie(U/.3,0,1)*Math.PI)*.06),U>=.72&&(E.phase="out",E.phaseT=0,he.pop(),lx());break}case"out":{let U=Ie(E.phaseT/.3,0,1);pe.holder.position.set(0,0,0),pe.holder.scale.setScalar(.01),pe.holder.rotation.z=0,U>=1&&qc();break}default:break}Re.update(),j.setProgress(E.phase==="reward"||E.phase==="out"?1:Re.progress);let L=n&&!E.special,I=`${E.value}|${L}`;I!==E.valueKey&&(E.valueKey=I,j.setOrderValue(E.value*(L?2:1),L)),E.idleT=o?0:(E.idleT||0)+i,E.phase==="cut"&&!(o&&g>0)&&(E.pieceIdle=(E.pieceIdle||0)+i);let D=v.pieces===0&&Re.progress<.06,O=(v.goal?v.goal.i<Li:!cp())&&E.idleT>5;if(!j.modalOpen&&!j.pointerOn&&E.phase==="cut"&&(D||O)){let U=La(pt.set(0,0,0));j.showHint(!0,U.x,U.y)}else j.showHint(!1);b.uTime.value=e,b.uSpin.value=Ie(s*i*.5,.02,.16),Fo.uniforms.uTime.value=e,Ut.update(i),j.update(i),E.saveT-=i,E.saveDirty&&E.saveT<=0&&(Xn(),E.saveDirty=!1,E.saveT=4),Px(i)}var cg=["low","medium","high"];function Op(){let i=v.settings.quality,e=i==="auto"?E.quality:i;pe.setQuality(e),Ho()}function Px(i){if(v.settings.quality==="auto"){if(E.idle||!E.fullRate){E.perfT=0,E.perfFrames=0;return}if(E.perfT+=i,E.perfFrames++,E.perfT>=3){let e=E.perfFrames/E.perfT;if(E.perfT=0,E.perfFrames=0,document.visibilityState!=="visible"||E.playTime<4)return;E.perfBad=e<34?(E.perfBad||0)+1:0;let t=cg.indexOf(E.quality);E.perfBad>=2&&t>0?(E.perfBad=0,E.quality=cg[t-1],Op()):E.perfBad>=2&&Bo&&(E.cap30=!0)}}}var Yt={get special(){return E.special},buyUpgrade(i,e){if(va(i))return!1;if(As(i))return e||he.denied(),!1;let t=jn(i);return v.coins<t?(e||he.denied(),!1):(v.coins-=t,v.stats.upgrades++,Yt._applyUpgrade(i),!0)},_applyUpgrade(i){let e=i==="helper"&&v.up.helper===0;if(v.up[i]++,i==="tool"&&(_g(!1),vg()),he.upgrade(),j.flashUpgrade(i),j.refreshUpgrades(!0),e&&(E.helperX=0,j.banner(B("up_helper"),B("up_helper_d"))),j.upEls[i]){let t=j.upEls[i].root.getBoundingClientRect();j.floatText(t.left+t.width/2,t.top,`${B("lvl")} ${v.up[i]}`,"small blue")}St()},buyStation(){let i=v.stations.length;if(i>=Math.min(ys,Dn().st))return;let e=Si(i);if(v.coins<e){he.denied();return}v.coins-=e;let t=j.lockedMachines(),n={lvl:1,busy:!1,left:0,dur:0,shape:null,wood:null,val:0};Ai()&&(n.auto=!0,n.cap=Ls(),n.stock=Wt(n.cap),n.wait=.3),v.stations.push(n),he.levelUp(),at.happytime(),j.refreshStations(!0),j.machineArrived("st",i),j.showUnlocks(t),v.goal||(Yc(),j.refreshGoal()),St()},insertStation(i){let e=v.stations[i];if(e){if(he.unlock(),e.auto){let t=Wt(e.cap)-e.stock;if(t<=0)return;e.stock+=t,e.wait=Math.max(e.wait||0,.3),v.stats.refills=(v.stats.refills||0)+1,v.flags.fillSeen=!0,he.thud(),Bs(12);let n=j.stationCenter(i);j.floatText(n.x,n.y-30,`<span class="ico">${_e.log}</span>+${Ae(t)}`,"earn refill"),j.tickStations(),St();return}e.busy||Ig(i,!1)}},buyAutoNext(){v.stations.length&&Yt.buyStationAuto(0)},buyStationAuto(i){if(!v.stations.length||Ai())return;let e=lr(0);if(v.coins<e){he.denied();return}v.coins-=e;let t=Ls();for(let n of v.stations)n.auto=!0,n.cap=t,n.stock=Wt(t),n.wait=.3;he.levelUp(),at.happytime(),j.refreshStations(!0),j.banner(B("st_auto"),B("st_auto_d")),St()},buyStock(i){let e=Ls();if(!Ai()||e>=ji)return!1;let t=Mo(e);return v.coins<t?(i||he.denied(),!1):(v.coins-=t,v.stats.upgrades++,v.stations.forEach((n,s)=>{if(!n.auto)return;let r=Wt(n.cap);n.cap=e+1,n.stock+=Wt(n.cap)-r;let a=j.stationCenter(s);j.floatText(a.x,a.y,`<span class="ico">${_e.log}</span>${Ae(Wt(n.cap))}`,"small blue")}),he.upgrade(),j.refreshStations(!0),j.tickStations(),St(),!0)},buyStationStock(i,e){return Yt.buyStock(e)},buyStationSpeed(i,e){let t=v.stations[i];if(!t||t.lvl>=ci)return!1;let n=fa(t.lvl);if(v.coins<n)return e||he.denied(),!1;if(v.coins-=n,v.stats.upgrades++,t.lvl++,t.busy){let r=t.left/Math.max(.01,t.dur);t.dur=Oo(t.lvl,Xc(t).hard),t.left=r*t.dur}he.upgrade(),j.refreshStations(!0);let s=j.stationCenter(i);return j.floatText(s.x,s.y,`\u25B2 ${B("st_speed")} ${t.lvl}`,"earn tempo"),St(),!0},acceptOrder(){let i=v.cust;!i||i.st!=="offer"||(i.st="active",v.flags.custSeen=!0,he.upgrade(),!E.special&&(E.phase==="cut"||E.phase==="in")&&Re.progress<.04&&qc(),j.refreshCust(!0),St())},declineOrder(){!v.cust||v.cust.st!=="offer"||(v.cust=null,E.custTimer=ae(50,90),he.click(),j.refreshCust(!0),St())},buySand(){let i=v.sand.length;if(i>=Math.min(cr,Dn().sd)||v.stations.length<qi)return;let e=ws(i);if(v.coins<e){he.denied();return}v.coins-=e;let t=j.lockedMachines();v.sand.push({lvl:1,tier:Ps(),busy:!1,left:0,dur:0,shape:null,wood:null,val:0}),he.levelUp(),at.happytime(),j.refreshStations(!0),j.machineArrived("sd",i),j.showUnlocks(t),St()},buyGrit(){let i=Ps();if(!v.sand.length||i>=Math.min(bn.length-1,Dn().grit))return;let e=cc(i);if(v.coins<e){he.denied();return}v.coins-=e,v.stats.upgrades++;let t=bn[i+1];v.sand.forEach((n,s)=>{if(n.tier=i+1,n.busy){let a=n.left/Math.max(.01,n.dur);n.dur=lc(oc(n.tier),(Ye(n.wood)||Ye()).hard),n.left=a*n.dur}Bt.upgradeFx("sd",s);let r=j.sandCenter(s);j.floatText(r.x,r.y,`\xD7${t.mult.toFixed(1)}`,"sanded")}),he.levelUp(),at.happytime(),j.refreshStations(!0),j.banner(B("new_grit"),`${je(t.name)} \xD7${t.mult.toFixed(1)}`),St()},buyVarnish(){let i=v.varnish.length;if(i>=Math.min(Ms,Dn().vn)||v.sand.length<Yi)return;let e=Ei(i);if(v.coins<e){he.denied();return}v.coins-=e,v.varnish.push({lvl:1,tier:Ri(),busy:!1,left:0,dur:0,shape:null,wood:null,val:0}),he.levelUp(),at.happytime(),j.refreshStations(!0),j.machineArrived("vn",i),St()},buyFinish(){let i=Ri();if(!v.varnish.length||i>=Math.min(qt.length-1,Dn().fin))return;let e=bo(i);if(v.coins<e){he.denied();return}v.coins-=e,v.stats.upgrades++;let t=qt[i+1];v.varnish.forEach((n,s)=>{if(n.tier=i+1,n.busy){let a=n.left/Math.max(.01,n.dur);n.dur=uc(hc(n.tier),(Ye(n.wood)||Ye()).hard),n.left=a*n.dur}j.varnishPop(s,!0),Bt.upgradeFx("vn",s);let r=j.varnishCenter(s);j.floatText(r.x,r.y,`\xD7${t.mult.toFixed(1)}`,"gloss")}),he.levelUp(),at.happytime(),j.refreshStations(!0),j.banner(B("new_finish"),`${je(t.name)} \xD7${t.mult.toFixed(1)}`),St()},buyVarnishFinish(){Yt.buyFinish()},buyPress(){if(!(v.press||v.stations.length<Ki||Dn().pr<1)){if(v.coins<hi){he.denied();return}v.coins-=hi,v.press={lvl:1,tier:0,busy:!1,left:0,dur:1,val:0},v.silo={n:0,v:0,w:v.wood},he.levelUp(),at.happytime(),j.refreshStations(!0),j.machineArrived("pr",0),St()}},buyPressSpeed(i){let e=v.press;if(!e||e.lvl>=hr)return!1;let t=So(e.lvl);if(v.coins<t)return i||he.denied(),!1;if(v.coins-=t,v.stats.upgrades++,e.lvl++,e.busy){let s=e.left/Math.max(.01,e.dur);e.dur=dc(e.lvl,Ye().hard),e.left=s*e.dur}he.upgrade(),j.refreshStations(!0);let n=j.pressCenter();return j.floatText(n.x,n.y,`${B("st_speed")} ${e.lvl}`,"small blue"),St(),!0},buyPressProduct(){let i=v.press;if(!i||i.tier>=$t.length-1)return;let e=Eo(i.tier);if(v.coins<e){he.denied();return}v.coins-=e,v.stats.upgrades++,i.tier++;let t=$t[i.tier];he.levelUp(),at.happytime(),j.refreshStations(!0),j.pressPop(!0),Bt.pressPop(!0);let n=j.pressCenter();j.floatText(n.x,n.y,`\xD7${t.mult}`,"press"),j.banner(B("new_product"),`${je(t.name)} \xD7${t.mult}`),St()},deliver(){let i=v.pres;if(!(i.pile>0&&!i.due)){if(!i.due){let e=qn();i.due=e,i.briefe+=e,i.earned+=e,he.levelUp(),at.happytime(),Xn()}j.showDeliver(i.due)}},buyPerk(i){if(!gr(i)||Sc(i))return!1;let t=bc(i),n=v.pres;if(n.briefe<t)return he.denied(),!1;if(n.briefe-=t,n.perks[i]=(n.perks[i]||0)+1,he.upgrade(),i==="worth"&&$c(),i==="tools")for(let s of v.stations){if(!s.busy)continue;let r=s.left/Math.max(.01,s.dur);s.dur=Oo(s.lvl,Xc(s).hard),s.left=r*s.dur}return j.refreshPile(!0),Xn(),!0},sellPerk(i){if(!gr(i)||ui(i)<=0)return!1;let t=Ec(i),n=v.pres;if(n.perks[i]-=1,n.briefe+=t,he.click(),i==="worth"&&$c(),i==="tools")for(let s of v.stations){if(!s.busy)continue;let r=s.left/Math.max(.01,s.dur);s.dur=Oo(s.lvl,Xc(s).hard),s.left=r*s.dur}return j.refreshPile(!0),Xn(),!0},newWorkshop(){if(!v.pres.due)return;let i=Math.max(Li,(v.goal?v.goal.i:0)+1);P0();let e=xa();v.goal=Ds(i,kn(e[e.length-1],null)),Xn(),E.leaving=!0,j.fadeOut(()=>location.reload())},claimGoal(){let i=v.goal;if(!i||!ks(i))return;v.coins+=i.reward,v.total+=i.reward,v.goalLog.push({i:i.i,key:i.key,type:i.type,target:i.target,reward:i.reward,...i.up?{up:i.up}:{}}),v.goalLog.length>300&&v.goalLog.splice(0,v.goalLog.length-300);let e=document.getElementById("goalBtn").getBoundingClientRect();j.flyCoins(e.left+e.width/2,e.top+e.height/2,i.reward,Ie(Math.round(3+Math.log10(Math.max(1,i.reward))),4,10)),he.levelUp(),Bs(20),j.toast(B("goal_done"),1.6),Yc(),j.refreshGoal()},buyWood(i){let e=lt.find(o=>o.id===i);if(!e||v.woods.includes(i))return;if(v.coins<e.cost){he.denied();return}v.coins-=e.cost;let t=qn();v.woods.push(i),he.levelUp(),at.happytime();let n=v.pres.pile<=0&&!v.pres.due?pc:0;n&&(v.pres.bonus=(v.pres.bonus||0)+n);let s=lt[lt.indexOf(e)-1]||e,r=Math.round(e.value/s.value*10)/10,a=B("wood_money",{n:String(r).replace(".",di()==="de"?",":".")});j.banner(B("new_wood"),n?`${je(e.name)} \xB7 ${a} \xB7 +${qn()-t} ${B("briefe")}`:`${je(e.name)} \xB7 ${a}`),E.woodBoost={id:i,n:3,mult:r},n&&j.refreshPile(!0),Yt.selectWood(i)},selectWood(i){v.woods.includes(i)&&(v.wood=i,Kn.setWood(Ye()),he.click(),!E.special&&!Jc()&&(E.phase==="cut"||E.phase==="in")&&Re.progress<.04?(E.wood=Ye(),Bn.setWood(E.wood),$c(),Pp()):j.toast(B("next_piece")),St())},setSetting(i,e){v.settings[i]=e,i==="sound"&&he.setEnabled(e),i==="music"&&he.setMusic(e),i==="quality"&&(e==="auto"&&(E.quality=Bo?"medium":"high"),Op()),i==="lang"&&(Dc(e),j.applyTexts(),Pp(),j.setPieceNo()),St()},resetAll(){C0(),Xn(),location.reload()},onModal(i){i?(hn.down=!1,at.gameplayStop()):E.started&&at.gameplayStart()}},Lx={buyUpgrade:i=>["buy_upgrade",{item:i,lvl:v.up[i]},`up_${i}`],buyStation:()=>["buy_station",{n:v.stations.length}],buyStationAuto:i=>["buy_autofeed",{n:Ai(),station:i+1}],buyStock:()=>["buy_storage",{lvl:Ls()},"stock"],buyStationSpeed:i=>["buy_speed",{machine:"station",i:i+1,lvl:v.stations[i].lvl},`sp_st${i}`],buySand:()=>["buy_sander",{n:v.sand.length}],buyGrit:()=>["buy_grit",{tier:Ps()}],buyVarnish:()=>["buy_varnish",{n:v.varnish.length}],buyFinish:()=>["buy_finish",{tier:Ri()}],buyPress:()=>["buy_press",{}],buyPressSpeed:()=>["buy_speed",{machine:"press",lvl:v.press.lvl},"sp_pr"],buyPressProduct:()=>["buy_product",{tier:v.press.tier}],buyWood:i=>["buy_wood",{item:i}],buyPerk:i=>["buy_perk",{item:i,lvl:ui(i)},`perk_${i}`],sellPerk:i=>["sell_perk",{item:i,lvl:ui(i)},`sell_${i}`]};for(let[i,e]of Object.entries(Lx)){let t=Yt[i];Yt[i]=(...n)=>{let s=v.coins,r=v.pres.briefe,a=t(...n),o=s-v.coins,l=r-v.pres.briefe;if(o>0||l!==0){let[c,h,u]=e(...n);o>0&&(h.cost=Math.round(o)),l&&(h.briefe=l),Qe.track(c,h,u||null)}return a}}{let{claimGoal:i,acceptOrder:e,deliver:t,newWorkshop:n,selectWood:s,setSetting:r}=Yt;Yt.claimGoal=()=>{let a=v.goal;i(),a&&v.goal!==a&&Qe.track("goal_done",{done:a.i+1,key:a.key||a.type,reward:a.reward})},Yt.acceptOrder=()=>{let a=v.cust;e(),a&&a.st==="active"&&Qe.track("order_accept",{shape:a.s,n:a.n,reward:a.reward})},Yt.deliver=()=>{let a=v.pres.due;t(),!a&&v.pres.due&&Qe.track("deliver",{briefe:v.pres.due})},Yt.newWorkshop=()=>{v.pres.due&&Qe.track("new_workshop",{from:v.pres.order}),Qe.flushNow(),n()},Yt.selectWood=a=>{let o=v.wood;s(a),v.wood!==o&&Qe.track("wood_select",{item:a})},Yt.setSetting=(a,o)=>{if(a==="stats"){Qe.setEnabled(!!o);return}r(a,o),a==="lang"&&Qe.setLang(o),Qe.track("setting",{key:a,value:String(o)})}}function hg(i){hn.x=i.clientX,hn.y=i.clientY}function Ix(){Ns.addEventListener("pointerdown",e=>{if(j.blocking||e.pointerType==="mouse"&&e.button!==0)return;if(Rx(e.clientX,e.clientY)){he.unlock();return}let t=Bt.slotAt(e.clientX,e.clientY);if(t&&t.kind[0]==="g"){he.click(),he.unlock(),j.openShop(t.kind.slice(1));return}if(t&&(t.kind==="st"||t.kind==="sd"||t.kind==="vn"||t.kind==="pr")){let n=t.kind==="st"?v.stations[t.i]:null;n&&(Cs(n)||n.auto&&n.stock<Wt(n.cap))?Yt.insertStation(t.i):he.click(),he.unlock();return}hn.down=!0,hn.id=e.pointerId,hn.has=!0,hg(e);try{Ns.setPointerCapture(e.pointerId)}catch{}he.unlock()}),Ns.addEventListener("pointermove",e=>{(e.pointerType==="mouse"||hn.down)&&(hg(e),hn.has=!0)});let i=e=>{e.pointerId===hn.id&&(hn.down=!1)};Ns.addEventListener("pointerup",i),Ns.addEventListener("pointercancel",i),Ns.addEventListener("lostpointercapture",i),Ns.addEventListener("contextmenu",e=>e.preventDefault());for(let e of["pointerdown","touchend","click","keydown"])window.addEventListener(e,()=>he.unlock(),{passive:!0});window.addEventListener("keydown",e=>{e.code==="Space"&&e.preventDefault()}),document.addEventListener("visibilitychange",()=>{E.hidden=document.hidden,document.hidden?(hn.down=!1,E.hiddenAt=Date.now(),he.setPaused(!0),Xn()):(E.hiddenAt&&Cp((Date.now()-E.hiddenAt)/1e3),E.hiddenAt=0,Ca=performance.now(),he.setPaused(!1))}),window.addEventListener("pagehide",()=>{E.leaving||Xn()})}var Ug=1/0,ug="",Hp=0;function Fp(){let i=v.stations.length,e=Dn(),t=v.sand.length,n=v.varnish.length;return{st:i>0&&i<Math.min(ys,e.st)?1:0,sd:t<Math.min(cr,e.sd)&&i>=qi&&(t>0||j.machineSeen("sd"))?1:0,vn:n<Math.min(Ms,e.vn)&&t>=Yi&&(n>0||j.machineSeen("vn"))?1:0,pr:!v.press&&i>=Ki&&e.pr>0&&j.machineSeen("pr"),open:{st:!0,sd:!0,vn:!0,pr:!0},perRow:Hp}}function Ho(){let i=j.measureInsets(),e=window.innerWidth,t=window.innerHeight,n=t>=e,s=e!==pe.vw||t!==pe.vh||!pe._lastW||performance.now()<Ug,r={...i,shelfTop:i.top,settle:s};if(!n){let l=j.hudSides();r.left=l.left,r.right=l.right,r.top=r.shelfTop=j.hudTopIn(l.left,e-l.right)}if(pe.setInsets(r),pe.resize(),!Bt)return;let a=Fp(),o=null;for(let l of n?[4,3,2,5,6]:[8,6,5,4]){let c=np(e/t,v.stations.length,v.varnish.length,!!v.press,{...a,perRow:l},v.sand.length);if(!c.length)break;let h=Bt.solve(c,r).px;(!o||h>o.px*1.05)&&(o={per:l,px:h})}o&&(Hp=o.per),pe._fit(s)}var Ca=performance.now(),br=0,zp=performance.now(),kx=()=>{zp=performance.now(),Zc()},kp=!1,Sr=0;function Zc(){Sr&&(clearTimeout(Sr),Sr=0),kp||(kp=!0,requestAnimationFrame(Bg))}function dg(i){if(i<10)return Zc();Sr&&clearTimeout(Sr),Sr=setTimeout(()=>{Sr=0,Zc()},i)}for(let i of["pointerdown","pointermove","keydown","wheel"])window.addEventListener(i,kx,{passive:!0,capture:!0});function Dx(i){return j.blocking||i-zp>8e3&&!hn.down&&!Pa()}function Nx(){return E.cap30?1e3/30:1e3/60}function Bg(i){if(kp=!1,E.leaving||!j)return;E.idle=Dx(i);let e=Nx();if(E.fullRate=e<20,i-Ca<e*.9){dg(e-(i-Ca)-12);return}let t=Math.min(.1,Math.max(0,(i-Ca)/1e3));Ca=i,br+=t,Ng(t,br),pe.update(t,br);let n=Fp(),s=`${v.stations.length}|${v.sand.length}|${v.varnish.length}|${!!v.press}|${n.st}|${n.sd}|${n.vn}|${n.pr}|${n.open.sd}|${n.open.vn}|${n.open.pr}`;s!==ug&&(ug=s,Ho(),n.perRow=Hp),Bt.update(t,br,v.stations,pe.insets,v.varnish,v.press,v.silo,n,v.sand),Kn.setDepth(Bt.backZ),pe.setBackZ(Bt.backZ-9),Kn.update(t),pe.render(),dg(e-(performance.now()-i)-12)}async function Ux(){Ra(.15);let i=Promise.race([at.init(),new Promise(r=>setTimeout(r,3e3))]);pe=new gc(Ns),Ra(.3),Bn=E0(),Fo=T0(),Re=new yc(Bn.material,Fo),pe.spin.add(Re.mesh,Re.ghost),Ut=new xc(pe.scene),Bt=new Pc(pe,Ut),Kn=new Ic(pe);try{pe.update(.016,0),pe.renderer.compile(pe.scene,pe.camera),pe.render()}catch{}Ra(.45),await i,at.loadingStart();let e=at.deviceType();e&&(Bo=e!=="desktop"),Ra(.55);let t=R0();if(v.settings.lang?Dc(v.settings.lang):Dc(at.locale()==="de"?"de":at.locale()?"en":void 0),he.setEnabled(v.settings.sound),he.setMusic(v.settings.music!==!1),at.onSettings(r=>he.setPlatformMuted(!!r.muteAudio)),Qe.init({mobile:Bo,lang:di(),hadSave:t}),window.addEventListener("pointerdown",()=>Qe.track("first_input"),{once:!0,capture:!0}),Kn.setWood(Ye()),Lp(!0),v.pres.fresh&&Kn.holdEmpty(),j=new Gc(Yt),j.workshop=Bt,j.onLayout=()=>requestAnimationFrame(()=>pe&&Ho()),j.setLevel(!1),v.goal&&v.goal.type==="varnish"&&Dn().vn<=0&&!v.varnish.length){let r=xa();v.goal=Ds(v.goal.i,kn(r[r.length-1],null))}if(v.goal||Yc(),Ix(),Ra(.7),E.quality=Bo?"medium":"high",await Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,1200))]),qc(),Np(),pe.setPieceLength(E.shape.len,!0),Op(),window.addEventListener("resize",()=>Ho()),window.ResizeObserver){let r=new ResizeObserver(()=>Ho());r.observe(document.getElementById("top")),r.observe(document.getElementById("bottom")),r.observe(document.getElementById("goal"))}pe.update(.016,0),Bt.update(.016,0,v.stations,pe.insets,v.varnish,v.press,v.silo,Fp(),v.sand),Kn.setDepth(Bt.backZ),pe.setBackZ(Bt.backZ-9),Kn.update(.016);let n=new Xe;for(let r of bi)n.add(Nc(r.id));if(n.position.set(0,-50,0),pe.scene.add(n),pe.renderer.compile(pe.scene,pe.camera),pe.scene.remove(n),Do(),pe.render(),Ra(1),at.loadingStop(),E.started=!0,at.gameplayStart(),setTimeout(()=>document.getElementById("loader").classList.add("done"),50),Ug=performance.now()+2e3,setTimeout(()=>document.getElementById("loader").remove(),500),Zc(),/[?&]debug/.test(location.search)&&(window.__wtt={game:E,state:v,piece:Re,stage:pe,api:Yt,ui:j,newPiece:qc,complete:bg,nextGoal:Yc,giveBlackChisel:Og,checkDaily:fg,loadMul:mg,obsidianIcon:gg,workshop:Bt,pile:Kn,syncPile:Lp,helperRate:yg,collectAway:Cp,advanceSand:Ag,advanceVarnish:Pg,advancePress:Lg,step(r){br+=r,Ng(r,br),pe.update(r,br)},frame(){Ca=-1e9,Bg(performance.now())},pointer:hn}),/[?&]debug/.test(location.search)){let r=a=>{let o=document.getElementById("dbgErr");o||(o=document.createElement("pre"),o.id="dbgErr",o.style.cssText="position:fixed;left:4px;right:4px;top:60px;z-index:9999;background:#b00020;color:#fff;font:11px/1.3 monospace;padding:6px;white-space:pre-wrap;max-height:50vh;overflow:auto;pointer-events:none",document.body.appendChild(o)),o.textContent+=a+`
`};if(window.addEventListener("error",a=>r(String(a.error&&a.error.stack||a.message))),window.addEventListener("unhandledrejection",a=>r("promise: "+String(a.reason&&a.reason.stack||a.reason))),/[?&]test=sand/.test(location.search)){v.coins=1e7;for(let a=0;a<4;a++)Yt.buyStation();for(let a=0;a<3;a++)Yt.buySand();for(let a=0;a<30;a++)v.sandShelf.push({s:"handle",w:v.wood,v:500+a*50});j.closeModal()}/[?&]test=deliver/.test(location.search)&&(v.pres.pile=0,j.closeModal(),Yt.deliver())}let s=(Date.now()-v.lastSeen)/1e3;t&&s>1&&Cp(s),v.cust&&v.cust.st==="done"&&(v.coins+=v.cust.reward,v.total+=v.cust.reward,v.stats.orders=(v.stats.orders||0)+1,v.cust=null),v.cust&&v.cust.st!=="active"&&(v.cust=null),fg(t),setTimeout(()=>j.showStatsNotice(),3e3),v.pres.due?j.whenFree(()=>j.showDeliver(v.pres.due)):v.pres.fresh?(v.pres.fresh=!1,setTimeout(()=>{j.banner(B("pile_new",{n:v.pres.order}),B("pile_new_d",{n:Ae(v.pres.pile)})),j.refreshPile(!0,!0),Kn.deliver(),he.levelUp()},900)):v.pieces===0&&v.pres.order===1&&setTimeout(()=>{j.banner(B("job_title"),B("job_goal",{n:v.pres.pile.toLocaleString(di()==="de"?"de-DE":"en-US")}),!0),j.refreshPile(!0,!0),he.pling()},700),Xn()}var pg=i=>{let e=new Date(i);return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`};function fg(i){let e=pg(Date.now());if(!i||v.pieces===0){v.daily.last||(v.daily={last:e,streak:1});return}if(v.daily.last===e)return;let t=v.daily.last===pg(Date.now()-864e5)?v.daily.streak%7+1:1,n=xa(),s=Math.max(30,kn(n[n.length-1],null)*12,(v.ips||0)*Bx),r=[1,1.5,2,3,4,6,10].map(o=>Math.round(s*o)),a=t===7&&!jc();j.whenFree(()=>j.showDaily(t,r,jc()?null:gg(),(o,l)=>{let c=a?0:r[t-1];Qe.track("daily_bonus",{streak:t,reward:c,chisel:a}),v.daily={last:e,streak:t},a?Og():(v.coins+=c,v.total+=c,j.flyCoins(o,l,c,12),he.levelUp()),Xn()}))}var Bx=180;function Og(){v.flags.blackChisel=!0,v.up.tool=li,_g(!1),vg();let i=La(pt.copy(pe.tool.position));j.floatText(i.x,i.y-75,B("load_fast"),"small")}Ux().catch(i=>{console.error(i);let e=document.getElementById("loader");e&&(e.querySelector(".loader-sub").textContent="Error: "+i.message)});
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
