const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cpu-shIpDM2O.js","./index-DPinfimz.js","./index-mqpV95tA.css","./tiles-Q73Zo_A3.js"])))=>i.map(i=>d[i]);
import{c as Cl,N as oo,S as ro,C as Te,R as yl,V as $t,w as ki,M as Cn,F as _c,W as Po,a as yt,L as Eo,H as fr,U as Lo,D as ht,B as nn,b as jo,t as Pl,d as Ll,e as Se,f as rn,p as Ul,g as Dl,E as Il,h as Ot,P as Ro,A as Nl,i as gr,j as Kn,k as Ji,l as da,m as Ei,n as bi,o as vc,q as Ol,r as xo,s as er,u as Fl,v as Bl,x as ii,O as Gl,y as Hl,z as kl,G as Vl,I as zl,J as Wl,K as Xl,Q as Kl,T as Yl,X as jl,Y as ql,Z as $l,_ as Zl,$ as Ql,a0 as Jl,a1 as xc,a2 as Mc,a3 as Ti,a4 as Vi,a5 as Yn,a6 as di,a7 as Sc,a8 as wo,a9 as ef,aa as tf,ab as nf,ac as of,ad as Ec,ae as rf,af,ag as sf,ah as bc,ai as ot,aj as Tc,ak as Ac,al as cf,am as qn,an as Yt,ao as on,ap as st,aq as pa,ar as Co,as as Gn,at as tr,au as Rc,av as wc,aw as nr,ax as yn,ay as lf,az as ff,aA as uf,aB as Cc,aC as bo,aD as df,aE as pf,aF as hf,aG as yc,aH as mf,aI as Pc,aJ as Lc,aK as _r,aL as vr,aM as xr,aN as Mr,aO as vt,aP as Da,aQ as Ia,aR as Na,aS as Oa,aT as Fa,aU as Ba,aV as Ga,aW as Ha,aX as ka,aY as Va,aZ as za,a_ as Wa,a$ as Xa,b0 as Ka,b1 as Ya,b2 as ja,b3 as qa,b4 as $a,b5 as Za,b6 as Qa,b7 as Ja,b8 as Sr,b9 as es,ba as ts,bb as gf,bc as ns,bd as os,be as is,bf as Hr,bg as kr,bh as Vr,bi as zr,bj as Wr,bk as Xr,bl as Kr,bm as _f,bn as rs,bo as vf,bp as zi,bq as xf,br as as,bs as ss,bt as or,bu as Yr,bv as jr,bw as Mf,bx as Uc,by as Sf,bz as ur,bA as Ef,bB as bf,bC as Dc,bD as ei,bE as cs,bF as ha,bG as ls,bH as Ic,bI as Ai,bJ as qo,bK as Nc,bL as It,bM as Tf,bN as Af,bO as Rf,bP as fs,bQ as qt,bR as wf,bS as ma,bT as Cf,bU as yf,bV as Pf,bW as Lf,bX as Uf,bY as Df,bZ as If,b_ as Nf,b$ as Of,c0 as Ff,c1 as Bf,c2 as Gf,c3 as Hf,c4 as kf,c5 as Vf,c6 as wn,c7 as Oc,c8 as Mo,c9 as mt,ca as zf,cb as Fc,cc as Bc,cd as ti,ce as Wi,cf as Wf,cg as Sn,ch as Jn,ci as cn,cj as Hn,ck as zn,cl as us,cm as go,cn as pi,co as bn,cp as ri,cq as jn,cr as Wn,cs as en,ct as En,cu as Xf,cv as Kf,cw as Yf,cx as In,cy as jf,cz as qf,cA as at,cB as Nt,cC as Le,cD as $f,cE as hn,cF as Lt,cG as Zf,cH as Qf,cI as dt,cJ as Jf,cK as qr,cL as Gc,cM as Ri,cN as $o,cO as Hc,cP as Wt,cQ as Je,cR as $r,cS as ds,cT as Nn,cU as mn,cV as _i,cW as eu,cX as vi,cY as kc,cZ as On,c_ as tu,c$ as Zr,d0 as ga,d1 as nu,d2 as ou,d3 as Vc,d4 as iu,d5 as ru,d6 as au,d7 as Er,d8 as su,d9 as cu,da as lu,db as _a,dc as fu,dd as uu,de as du,df as pu,dg as zc,dh as hu,di as mu,dj as Wc,dk as gu,dl as ps,dm as hs,dn as ms,dp as _u,dq as vu,dr as xu,ds as va,dt as Mu,du as Su,dv as gs,dw as Pi,dx as Eu,dy as Xc,dz as bu,dA as Tu,dB as Au,dC as Kc,dD as Yc,dE as St,dF as _s,dG as Ru,dH as eo,dI as vs,dJ as jc,dK as qc,dL as ir,dM as $c,dN as Qr,dO as wu,dP as Cu,dQ as yu,dR as xs,dS as Pu,dT as Jr,dU as Zc,dV as ea,dW as Lu,dX as Uu,dY as Ms,dZ as Du,d_ as ai,d$ as Li,e0 as Iu,e1 as br,e2 as Nu,e3 as Ou,e4 as fn,e5 as Ss,e6 as Fu,e7 as Bu,e8 as Gu,e9 as Hu,ea as ku,eb as Vu,ec as zu,ed as Wu,ee as Tr}from"./index-DPinfimz.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qc(){let e=null,n=!1,t=null,o=null;function i(r,a){t(r,a),o=e.requestAnimationFrame(i)}return{start:function(){n!==!0&&t!==null&&(o=e.requestAnimationFrame(i),n=!0)},stop:function(){e.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Xu(e){const n=new WeakMap;function t(s,c){const f=s.array,u=s.usage,l=f.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,f,u),s.onUploadCallback();let m;if(f instanceof Float32Array)m=e.FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=e.SHORT;else if(f instanceof Uint32Array)m=e.UNSIGNED_INT;else if(f instanceof Int32Array)m=e.INT;else if(f instanceof Int8Array)m=e.BYTE;else if(f instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:l}}function o(s,c,f){const u=c.array,l=c.updateRanges;if(e.bindBuffer(f,s),l.length===0)e.bufferSubData(f,0,u);else{l.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<l.length;m++){const g=l[d],_=l[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,l[d]=_)}l.length=d+1;for(let m=0,g=l.length;m<g;m++){const _=l[m];e.bufferSubData(f,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const u=n.get(s);(!u||u.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,t(s,c));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(f.buffer,s,c),f.version=s.version}}return{get:i,remove:r,update:a}}var Ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yu=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qu=`#ifdef USE_AOMAP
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
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ed=`#ifdef USE_BATCHING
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
#endif`,td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rd=`#ifdef USE_IRIDESCENCE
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
#endif`,ad=`#ifdef USE_BUMPMAP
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,md=`#define PI 3.141592653589793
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
} // validated`,gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_d=`vec3 transformedNormal = objectNormal;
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
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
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
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zd=`PhysicalMaterial material;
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
#endif`,Wd=`struct PhysicalMaterial {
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
}`,Xd=`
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`float getShadowMask() {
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,ep=`#define DISTANCE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,ap=`uniform vec3 diffuse;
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
}`,sp=`#define LAMBERT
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
}`,cp=`#define LAMBERT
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
}`,lp=`#define MATCAP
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
}`,fp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,dp=`#define NORMAL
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
}`,pp=`#define PHONG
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
}`,hp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,gp=`#define STANDARD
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
}`,_p=`#define TOON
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
}`,vp=`#define TOON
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
}`,xp=`uniform float size;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,Ep=`uniform vec3 color;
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
}`,bp=`uniform float rotation;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Ku,alphahash_pars_fragment:Yu,alphamap_fragment:ju,alphamap_pars_fragment:qu,alphatest_fragment:$u,alphatest_pars_fragment:Zu,aomap_fragment:Qu,aomap_pars_fragment:Ju,batching_pars_vertex:ed,batching_vertex:td,begin_vertex:nd,beginnormal_vertex:od,bsdfs:id,iridescence_fragment:rd,bumpmap_pars_fragment:ad,clipping_planes_fragment:sd,clipping_planes_pars_fragment:cd,clipping_planes_pars_vertex:ld,clipping_planes_vertex:fd,color_fragment:ud,color_pars_fragment:dd,color_pars_vertex:pd,color_vertex:hd,common:md,cube_uv_reflection_fragment:gd,defaultnormal_vertex:_d,displacementmap_pars_vertex:vd,displacementmap_vertex:xd,emissivemap_fragment:Md,emissivemap_pars_fragment:Sd,colorspace_fragment:Ed,colorspace_pars_fragment:bd,envmap_fragment:Td,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Rd,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Bd,envmap_vertex:Cd,fog_vertex:yd,fog_pars_vertex:Pd,fog_fragment:Ld,fog_pars_fragment:Ud,gradientmap_pars_fragment:Dd,lightmap_pars_fragment:Id,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Od,lights_pars_begin:Fd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Hd,lights_phong_fragment:kd,lights_phong_pars_fragment:Vd,lights_physical_fragment:zd,lights_physical_pars_fragment:Wd,lights_fragment_begin:Xd,lights_fragment_maps:Kd,lights_fragment_end:Yd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:qd,logdepthbuf_pars_vertex:$d,logdepthbuf_vertex:Zd,map_fragment:Qd,map_pars_fragment:Jd,map_particle_fragment:e0,map_particle_pars_fragment:t0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:o0,morphinstance_vertex:i0,morphcolor_vertex:r0,morphnormal_vertex:a0,morphtarget_pars_vertex:s0,morphtarget_vertex:c0,normal_fragment_begin:l0,normal_fragment_maps:f0,normal_pars_fragment:u0,normal_pars_vertex:d0,normal_vertex:p0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:v0,opaque_fragment:x0,packing:M0,premultiplied_alpha_fragment:S0,project_vertex:E0,dithering_fragment:b0,dithering_pars_fragment:T0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:C0,shadowmap_vertex:y0,shadowmask_pars_fragment:P0,skinbase_vertex:L0,skinning_pars_vertex:U0,skinning_vertex:D0,skinnormal_vertex:I0,specularmap_fragment:N0,specularmap_pars_fragment:O0,tonemapping_fragment:F0,tonemapping_pars_fragment:B0,transmission_fragment:G0,transmission_pars_fragment:H0,uv_pars_fragment:k0,uv_pars_vertex:V0,uv_vertex:z0,worldpos_vertex:W0,background_vert:X0,background_frag:K0,backgroundCube_vert:Y0,backgroundCube_frag:j0,cube_vert:q0,cube_frag:$0,depth_vert:Z0,depth_frag:Q0,distanceRGBA_vert:J0,distanceRGBA_frag:ep,equirect_vert:tp,equirect_frag:np,linedashed_vert:op,linedashed_frag:ip,meshbasic_vert:rp,meshbasic_frag:ap,meshlambert_vert:sp,meshlambert_frag:cp,meshmatcap_vert:lp,meshmatcap_frag:fp,meshnormal_vert:up,meshnormal_frag:dp,meshphong_vert:pp,meshphong_frag:hp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:_p,meshtoon_frag:vp,points_vert:xp,points_frag:Mp,shadow_vert:Sp,shadow_frag:Ep,sprite_vert:bp,sprite_frag:Tp},me={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ln={basic:{uniforms:qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Te(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:qt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:qt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Te(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:qt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:qt([me.points,me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:qt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:qt([me.common,me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:qt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:qt([me.sprite,me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:qt([me.common,me.displacementmap,{referencePosition:{value:new Se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:qt([me.lights,me.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ln.physical={uniforms:qt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Ui={r:0,b:0,g:0},co=new ha,Ap=new Cn;function Rp(e,n,t,o,i,r,a){const s=new Te(0);let c=r===!0?0:1,f,u,l=null,d=0,m=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:n).get(x)),x}function _(v){let x=!1;const A=g(v);A===null?h(s,c):A&&A.isColor&&(h(A,1),x=!0);const T=e.xr.getEnvironmentBlendMode();T==="additive"?o.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&o.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(v,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===ur)?(u===void 0&&(u=new st(new ei(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:cs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),co.copy(x.backgroundRotation),co.x*=-1,co.y*=-1,co.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(co.y*=-1,co.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ap.makeRotationFromEuler(co)),u.material.toneMapped=yt.getTransfer(A.colorSpace)!==vt,(l!==A||d!==A.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,l=A,d=A.version,m=e.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new st(new yn(2,2),new qn({name:"BackgroundMaterial",uniforms:cs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:jo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.toneMapped=yt.getTransfer(A.colorSpace)!==vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(l!==A||d!==A.version||m!==e.toneMapping)&&(f.material.needsUpdate=!0,l=A,d=A.version,m=e.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null))}function h(v,x){v.getRGB(Ui,Dc(e)),o.buffers.color.setClear(Ui.r,Ui.g,Ui.b,x,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(v,x=1){s.set(v),c=x,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,h(s,c)},render:_,addToRenderList:p,dispose:b}}function wp(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),o={},i=d(null);let r=i,a=!1;function s(M,w,y,U,D){let I=!1;const O=l(U,y,w);r!==O&&(r=O,f(r.object)),I=m(M,U,y,D),I&&g(M,U,y,D),D!==null&&n.update(D,e.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(M,w,y,U),D!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(D).buffer))}function c(){return e.createVertexArray()}function f(M){return e.bindVertexArray(M)}function u(M){return e.deleteVertexArray(M)}function l(M,w,y){const U=y.wireframe===!0;let D=o[M.id];D===void 0&&(D={},o[M.id]=D);let I=D[w.id];I===void 0&&(I={},D[w.id]=I);let O=I[U];return O===void 0&&(O=d(c()),I[U]=O),O}function d(M){const w=[],y=[],U=[];for(let D=0;D<t;D++)w[D]=0,y[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:y,attributeDivisors:U,object:M,attributes:{},index:null}}function m(M,w,y,U){const D=r.attributes,I=w.attributes;let O=0;const B=y.getAttributes();for(const F in B)if(B[F].location>=0){const ie=D[F];let re=I[F];if(re===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),ie===void 0||ie.attribute!==re||re&&ie.data!==re.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(M,w,y,U){const D={},I=w.attributes;let O=0;const B=y.getAttributes();for(const F in B)if(B[F].location>=0){let ie=I[F];ie===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor));const re={};re.attribute=ie,ie&&ie.data&&(re.data=ie.data),D[F]=re,O++}r.attributes=D,r.attributesNum=O,r.index=U}function _(){const M=r.newAttributes;for(let w=0,y=M.length;w<y;w++)M[w]=0}function p(M){h(M,0)}function h(M,w){const y=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;y[M]=1,U[M]===0&&(e.enableVertexAttribArray(M),U[M]=1),D[M]!==w&&(e.vertexAttribDivisor(M,w),D[M]=w)}function b(){const M=r.newAttributes,w=r.enabledAttributes;for(let y=0,U=w.length;y<U;y++)w[y]!==M[y]&&(e.disableVertexAttribArray(y),w[y]=0)}function v(M,w,y,U,D,I,O){O===!0?e.vertexAttribIPointer(M,w,y,D,I):e.vertexAttribPointer(M,w,y,U,D,I)}function x(M,w,y,U){_();const D=U.attributes,I=y.getAttributes(),O=w.defaultAttributeValues;for(const B in I){const F=I[B];if(F.location>=0){let K=D[B];if(K===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){const ie=K.normalized,re=K.itemSize,le=n.get(K);if(le===void 0)continue;const ue=le.buffer,X=le.type,ee=le.bytesPerElement,ae=X===e.INT||X===e.UNSIGNED_INT||K.gpuType===Cc;if(K.isInterleavedBufferAttribute){const oe=K.data,Re=oe.stride,J=K.offset;if(oe.isInstancedInterleavedBuffer){for(let de=0;de<F.locationSize;de++)h(F.location+de,oe.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let de=0;de<F.locationSize;de++)p(F.location+de);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let de=0;de<F.locationSize;de++)v(F.location+de,re/F.locationSize,X,ie,Re*ee,(J+re/F.locationSize*de)*ee,ae)}else{if(K.isInstancedBufferAttribute){for(let oe=0;oe<F.locationSize;oe++)h(F.location+oe,K.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let oe=0;oe<F.locationSize;oe++)p(F.location+oe);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let oe=0;oe<F.locationSize;oe++)v(F.location+oe,re/F.locationSize,X,ie,re*ee,re/F.locationSize*oe*ee,ae)}}else if(O!==void 0){const ie=O[B];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(F.location,ie);break;case 3:e.vertexAttrib3fv(F.location,ie);break;case 4:e.vertexAttrib4fv(F.location,ie);break;default:e.vertexAttrib1fv(F.location,ie)}}}}b()}function A(){R();for(const M in o){const w=o[M];for(const y in w){const U=w[y];for(const D in U)u(U[D].object),delete U[D];delete w[y]}delete o[M]}}function T(M){if(o[M.id]===void 0)return;const w=o[M.id];for(const y in w){const U=w[y];for(const D in U)u(U[D].object),delete U[D];delete w[y]}delete o[M.id]}function E(M){for(const w in o){const y=o[w];if(y[M.id]===void 0)continue;const U=y[M.id];for(const D in U)u(U[D].object),delete U[D];delete y[M.id]}}function R(){S(),a=!0,r!==i&&(r=i,f(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function Cp(e,n,t){let o;function i(f){o=f}function r(f,u){e.drawArrays(o,f,u),t.update(u,o,1)}function a(f,u,l){l!==0&&(e.drawArraysInstanced(o,f,u,l),t.update(u,o,l))}function s(f,u,l){if(l===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,f,0,u,0,l);let m=0;for(let g=0;g<l;g++)m+=u[g];t.update(m,o,1)}function c(f,u,l,d){if(l===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)a(f[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(o,f,0,u,0,d,0,l);let g=0;for(let _=0;_<l;_++)g+=u[_]*d[_];t.update(g,o,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function yp(e,n,t,o){let i;function r(){if(i!==void 0)return i;if(n.has("EXT_texture_filter_anisotropic")===!0){const E=n.get("EXT_texture_filter_anisotropic");i=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Kn&&o.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){const R=E===fr&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(E!==Lo&&o.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bo&&!R)}function c(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const u=c(f);u!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);const l=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:l,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function Pp(e){const n=this;let t=null,o=0,i=!1,r=!1;const a=new bc,s=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){const m=l.length!==0||d||o!==0||i;return i=d,o=l.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){t=u(l,d,0)},this.setState=function(l,d,m){const g=l.clippingPlanes,_=l.clipIntersection,p=l.clipShadows,h=e.get(l);if(!i||g===null||g.length===0||r&&!p)r?u(null):f();else{const b=r?0:o,v=b*4;let x=h.clippingState||null;c.value=x,x=u(g,d,v,m);for(let A=0;A!==v;++A)x[A]=t[A];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=o>0),n.numPlanes=o,n.numIntersection=0}function u(l,d,m,g){const _=l!==null?l.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const h=m+_*4,b=d.matrixWorldInverse;s.getNormalMatrix(b),(p===null||p.length<h)&&(p=new Float32Array(h));for(let v=0,x=m;v!==_;++v,x+=4)a.copy(l[v]).applyMatrix4(b,s),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=_,n.numIntersection=0,p}}function Lp(e){let n=new WeakMap;function t(a,s){return s===Yr?a.mapping=Ai:s===jr&&(a.mapping=qo),a}function o(a){if(a&&a.isTexture){const s=a.mapping;if(s===Yr||s===jr)if(n.has(a)){const c=n.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const f=new Mf(c.height);return f.fromEquirectangularTexture(e,a),n.set(a,f),a.addEventListener("dispose",i),t(f.texture,a.mapping)}else return null}}return a}function i(a){const s=a.target;s.removeEventListener("dispose",i);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function r(){n=new WeakMap}return{get:o,dispose:r}}const Ho=4,Es=[.125,.215,.35,.446,.526,.582],So=20,Ar=new Nc,bs=new Te;let Rr=null,wr=0,Cr=0,yr=!1;const _o=(1+Math.sqrt(5))/2,Io=1/_o,Ts=[new Se(-_o,Io,0),new Se(_o,Io,0),new Se(-Io,0,_o),new Se(Io,0,_o),new Se(0,_o,-Io),new Se(0,_o,Io),new Se(-1,1,-1),new Se(1,1,-1),new Se(-1,1,1),new Se(1,1,1)],Up=new Se;class As{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,o=.1,i=100,r={}){const{size:a=256,position:s=Up}=r;Rr=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,o,i,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ws(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Rr,wr,Cr),this._renderer.xr.enabled=yr,n.scissorTest=!1,Di(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Ai||n.mapping===qo?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Rr=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const o=t||this._allocateTargets();return this._textureToCubeUV(n,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,o={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:fr,format:Kn,colorSpace:rn,depthBuffer:!1},i=Rs(n,t,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rs(n,t,o);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dp(r)),this._blurMaterial=Ip(r,n,t)}return i}_compileMaterial(n){const t=new st(this._lodPlanes[0],n);this._renderer.compile(t,Ar)}_sceneToCubeUV(n,t,o,i,r){const c=new Ro(90,1,t,o),f=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,m=l.toneMapping;l.getClearColor(bs),l.toneMapping=oo,l.autoClear=!1;const g=new It({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),_=new st(new ei,g);let p=!1;const h=n.background;h?h.isColor&&(g.color.copy(h),n.background=null,p=!0):(g.color.copy(bs),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,f[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):v===1?(c.up.set(0,0,f[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,f[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const x=this._cubeSize;Di(i,v*x,b>2?x:0,x,x),l.setRenderTarget(i),p&&l.render(_,c),l.render(n,c)}_.geometry.dispose(),_.material.dispose(),l.toneMapping=m,l.autoClear=d,n.background=h}_textureToCubeUV(n,t){const o=this._renderer,i=n.mapping===Ai||n.mapping===qo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cs()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ws());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;Di(t,0,0,3*c,2*c),o.setRenderTarget(t),o.render(a,Ar)}_applyPMREM(n){const t=this._renderer,o=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Ts[(i-r-1)%Ts.length];this._blur(n,r-1,r,a,s)}t.autoClear=o}_blur(n,t,o,i,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,o,i,"latitudinal",r),this._halfBlur(a,n,o,o,i,"longitudinal",r)}_halfBlur(n,t,o,i,r,a,s){const c=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,l=new st(this._lodPlanes[i],f),d=f.uniforms,m=this._sizeLods[o]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*So-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):So;p>So&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${So}`);const h=[];let b=0;for(let E=0;E<So;++E){const R=E/_,S=Math.exp(-R*R/2);h.push(S),E===0?b+=S:E<p&&(b+=2*S)}for(let E=0;E<h.length;E++)h[E]=h[E]/b;d.envMap.value=n.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-o;const x=this._sizeLods[i],A=3*x*(i>v-Ho?i-v+Ho:0),T=4*(this._cubeSize-x);Di(t,A,T,3*x,2*x),c.setRenderTarget(t),c.render(l,Ar)}}function Dp(e){const n=[],t=[],o=[];let i=e;const r=e-Ho+1+Es.length;for(let a=0;a<r;a++){const s=Math.pow(2,i);t.push(s);let c=1/s;a>e-Ho?c=Es[a-e+Ho-1]:a===0&&(c=0),o.push(c);const f=1/(s-2),u=-f,l=1+f,d=[u,u,l,u,l,l,u,u,l,l,u,l],m=6,g=6,_=3,p=2,h=1,b=new Float32Array(_*g*m),v=new Float32Array(p*g*m),x=new Float32Array(h*g*m);for(let T=0;T<m;T++){const E=T%3*2/3-1,R=T>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];b.set(S,_*g*T),v.set(d,p*g*T);const M=[T,T,T,T,T,T];x.set(M,h*g*T)}const A=new Yt;A.setAttribute("position",new on(b,_)),A.setAttribute("uv",new on(v,p)),A.setAttribute("faceIndex",new on(x,h)),n.push(A),i>Ho&&i--}return{lodPlanes:n,sizeLods:t,sigmas:o}}function Rs(e,n,t){const o=new Po(e,n,t);return o.texture.mapping=ur,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Di(e,n,t,o,i){e.viewport.set(n,t,o,i),e.scissor.set(n,t,o,i)}function Ip(e,n,t){const o=new Float32Array(So),i=new Se(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:So,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Co,depthTest:!1,depthWrite:!1})}function ws(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Co,depthTest:!1,depthWrite:!1})}function Cs(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Co,depthTest:!1,depthWrite:!1})}function xa(){return`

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
	`}function Np(e){let n=new WeakMap,t=null;function o(s){if(s&&s.isTexture){const c=s.mapping,f=c===Yr||c===jr,u=c===Ai||c===qo;if(f||u){let l=n.get(s);const d=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return t===null&&(t=new As(e)),l=f?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),l.texture;if(l!==void 0)return l.texture;{const m=s.image;return f&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new As(e)),l=f?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),s.addEventListener("dispose",r),l.texture):null}}}return s}function i(s){let c=0;const f=6;for(let u=0;u<f;u++)s[u]!==void 0&&c++;return c===f}function r(s){const c=s.target;c.removeEventListener("dispose",r);const f=n.get(c);f!==void 0&&(n.delete(c),f.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:o,dispose:a}}function Op(e){const n={};function t(o){if(n[o]!==void 0)return n[o];let i;switch(o){case"WEBGL_depth_texture":i=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=e.getExtension(o)}return n[o]=i,i}return{has:function(o){return t(o)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(o){const i=t(o);return i===null&&ki("THREE.WebGLRenderer: "+o+" extension not supported."),i}}}function Fp(e,n,t,o){const i={},r=new WeakMap;function a(l){const d=l.target;d.index!==null&&n.remove(d.index);for(const g in d.attributes)n.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const m=r.get(d);m&&(n.remove(m),r.delete(d)),o.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(l,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(l){const d=l.attributes;for(const m in d)n.update(d[m],e.ARRAY_BUFFER)}function f(l){const d=[],m=l.index,g=l.attributes.position;let _=0;if(m!==null){const b=m.array;_=m.version;for(let v=0,x=b.length;v<x;v+=3){const A=b[v+0],T=b[v+1],E=b[v+2];d.push(A,T,T,E,E,A)}}else if(g!==void 0){const b=g.array;_=g.version;for(let v=0,x=b.length/3-1;v<x;v+=3){const A=v+0,T=v+1,E=v+2;d.push(A,T,T,E,E,A)}}else return;const p=new(Rf(d)?Tf:Af)(d,1);p.version=_;const h=r.get(l);h&&n.remove(h),r.set(l,p)}function u(l){const d=r.get(l);if(d){const m=l.index;m!==null&&d.version<m.version&&f(l)}else f(l);return r.get(l)}return{get:s,update:c,getWireframeAttribute:u}}function Bp(e,n,t){let o;function i(d){o=d}let r,a;function s(d){r=d.type,a=d.bytesPerElement}function c(d,m){e.drawElements(o,m,r,d*a),t.update(m,o,1)}function f(d,m,g){g!==0&&(e.drawElementsInstanced(o,m,r,d*a,g),t.update(m,o,g))}function u(d,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,m,0,r,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,o,1)}function l(d,m,g,_){if(g===0)return;const p=n.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)f(d[h]/a,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(o,m,0,r,d,0,_,0,g);let h=0;for(let b=0;b<g;b++)h+=m[b]*_[b];t.update(h,o,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=f,this.renderMultiDraw=u,this.renderMultiDrawInstances=l}function Gp(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function o(r,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:i,update:o}}function Hp(e,n,t){const o=new WeakMap,i=new $t;function r(a,s,c){const f=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=u!==void 0?u.length:0;let d=o.get(s);if(d===void 0||d.count!==l){let S=function(){E.dispose(),o.delete(s),s.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const m=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,_=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],h=s.morphAttributes.normal||[],b=s.morphAttributes.color||[];let v=0;m===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=s.attributes.position.count*v,A=1;x>n.maxTextureSize&&(A=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const T=new Float32Array(x*A*4*l),E=new Uc(T,x,A,l);E.type=bo,E.needsUpdate=!0;const R=v*4;for(let M=0;M<l;M++){const w=p[M],y=h[M],U=b[M],D=x*A*4*M;for(let I=0;I<w.count;I++){const O=I*R;m===!0&&(i.fromBufferAttribute(w,I),T[D+O+0]=i.x,T[D+O+1]=i.y,T[D+O+2]=i.z,T[D+O+3]=0),g===!0&&(i.fromBufferAttribute(y,I),T[D+O+4]=i.x,T[D+O+5]=i.y,T[D+O+6]=i.z,T[D+O+7]=0),_===!0&&(i.fromBufferAttribute(U,I),T[D+O+8]=i.x,T[D+O+9]=i.y,T[D+O+10]=i.z,T[D+O+11]=U.itemSize===4?i.w:1)}}d={count:l,texture:E,size:new Ot(x,A)},o.set(s,d),s.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<f.length;_++)m+=f[_];const g=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",f)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function kp(e,n,t,o){let i=new WeakMap;function r(c){const f=o.render.frame,u=c.geometry,l=n.get(c,u);if(i.get(l)!==f&&(n.update(l),i.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),i.get(c)!==f&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),i.set(c,f))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==f&&(d.update(),i.set(d,f))}return l}function a(){i=new WeakMap}function s(c){const f=c.target;f.removeEventListener("dispose",s),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:a}}const Jc=new nr,ys=new vc(1,1),el=new Uc,tl=new Of,nl=new Nf,Ps=[],Ls=[],Us=new Float32Array(16),Ds=new Float32Array(9),Is=new Float32Array(4);function ni(e,n,t){const o=e[0];if(o<=0||o>0)return e;const i=n*t;let r=Ps[i];if(r===void 0&&(r=new Float32Array(i),Ps[i]=r),n!==0){o.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(r,s)}return r}function Ft(e,n){if(e.length!==n.length)return!1;for(let t=0,o=e.length;t<o;t++)if(e[t]!==n[t])return!1;return!0}function Bt(e,n){for(let t=0,o=n.length;t<o;t++)e[t]=n[t]}function dr(e,n){let t=Ls[n];t===void 0&&(t=new Int32Array(n),Ls[n]=t);for(let o=0;o!==n;++o)t[o]=e.allocateTextureUnit();return t}function Vp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function zp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ft(t,n))return;e.uniform2fv(this.addr,n),Bt(t,n)}}function Wp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Ft(t,n))return;e.uniform3fv(this.addr,n),Bt(t,n)}}function Xp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ft(t,n))return;e.uniform4fv(this.addr,n),Bt(t,n)}}function Kp(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(Ft(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Bt(t,n)}else{if(Ft(t,o))return;Is.set(o),e.uniformMatrix2fv(this.addr,!1,Is),Bt(t,o)}}function Yp(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(Ft(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Bt(t,n)}else{if(Ft(t,o))return;Ds.set(o),e.uniformMatrix3fv(this.addr,!1,Ds),Bt(t,o)}}function jp(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(Ft(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Bt(t,n)}else{if(Ft(t,o))return;Us.set(o),e.uniformMatrix4fv(this.addr,!1,Us),Bt(t,o)}}function qp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function $p(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ft(t,n))return;e.uniform2iv(this.addr,n),Bt(t,n)}}function Zp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ft(t,n))return;e.uniform3iv(this.addr,n),Bt(t,n)}}function Qp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ft(t,n))return;e.uniform4iv(this.addr,n),Bt(t,n)}}function Jp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function e1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ft(t,n))return;e.uniform2uiv(this.addr,n),Bt(t,n)}}function t1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ft(t,n))return;e.uniform3uiv(this.addr,n),Bt(t,n)}}function n1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ft(t,n))return;e.uniform4uiv(this.addr,n),Bt(t,n)}}function o1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i);let r;this.type===e.SAMPLER_2D_SHADOW?(ys.compareFunction=Ec,r=ys):r=Jc,t.setTexture2D(n||r,i)}function i1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTexture3D(n||tl,i)}function r1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTextureCube(n||nl,i)}function a1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTexture2DArray(n||el,i)}function s1(e){switch(e){case 5126:return Vp;case 35664:return zp;case 35665:return Wp;case 35666:return Xp;case 35674:return Kp;case 35675:return Yp;case 35676:return jp;case 5124:case 35670:return qp;case 35667:case 35671:return $p;case 35668:case 35672:return Zp;case 35669:case 35673:return Qp;case 5125:return Jp;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}function c1(e,n){e.uniform1fv(this.addr,n)}function l1(e,n){const t=ni(n,this.size,2);e.uniform2fv(this.addr,t)}function f1(e,n){const t=ni(n,this.size,3);e.uniform3fv(this.addr,t)}function u1(e,n){const t=ni(n,this.size,4);e.uniform4fv(this.addr,t)}function d1(e,n){const t=ni(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function p1(e,n){const t=ni(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function h1(e,n){const t=ni(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function m1(e,n){e.uniform1iv(this.addr,n)}function g1(e,n){e.uniform2iv(this.addr,n)}function _1(e,n){e.uniform3iv(this.addr,n)}function v1(e,n){e.uniform4iv(this.addr,n)}function x1(e,n){e.uniform1uiv(this.addr,n)}function M1(e,n){e.uniform2uiv(this.addr,n)}function S1(e,n){e.uniform3uiv(this.addr,n)}function E1(e,n){e.uniform4uiv(this.addr,n)}function b1(e,n,t){const o=this.cache,i=n.length,r=dr(t,i);Ft(o,r)||(e.uniform1iv(this.addr,r),Bt(o,r));for(let a=0;a!==i;++a)t.setTexture2D(n[a]||Jc,r[a])}function T1(e,n,t){const o=this.cache,i=n.length,r=dr(t,i);Ft(o,r)||(e.uniform1iv(this.addr,r),Bt(o,r));for(let a=0;a!==i;++a)t.setTexture3D(n[a]||tl,r[a])}function A1(e,n,t){const o=this.cache,i=n.length,r=dr(t,i);Ft(o,r)||(e.uniform1iv(this.addr,r),Bt(o,r));for(let a=0;a!==i;++a)t.setTextureCube(n[a]||nl,r[a])}function R1(e,n,t){const o=this.cache,i=n.length,r=dr(t,i);Ft(o,r)||(e.uniform1iv(this.addr,r),Bt(o,r));for(let a=0;a!==i;++a)t.setTexture2DArray(n[a]||el,r[a])}function w1(e){switch(e){case 5126:return c1;case 35664:return l1;case 35665:return f1;case 35666:return u1;case 35674:return d1;case 35675:return p1;case 35676:return h1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return x1;case 36294:return M1;case 36295:return S1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}class C1{constructor(n,t,o){this.id=n,this.addr=o,this.cache=[],this.type=t.type,this.setValue=s1(t.type)}}class y1{constructor(n,t,o){this.id=n,this.addr=o,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w1(t.type)}}class P1{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,o){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const s=i[r];s.setValue(n,t[s.id],o)}}}const Pr=/(\w+)(\])?(\[|\.)?/g;function Ns(e,n){e.seq.push(n),e.map[n.id]=n}function L1(e,n,t){const o=e.name,i=o.length;for(Pr.lastIndex=0;;){const r=Pr.exec(o),a=Pr.lastIndex;let s=r[1];const c=r[2]==="]",f=r[3];if(c&&(s=s|0),f===void 0||f==="["&&a+2===i){Ns(t,f===void 0?new C1(s,e,n):new y1(s,e,n));break}else{let l=t.map[s];l===void 0&&(l=new P1(s),Ns(t,l)),t=l}}}class Xi{constructor(n,t){this.seq=[],this.map={};const o=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let i=0;i<o;++i){const r=n.getActiveUniform(t,i),a=n.getUniformLocation(t,r.name);L1(r,a,this)}}setValue(n,t,o,i){const r=this.map[t];r!==void 0&&r.setValue(n,o,i)}setOptional(n,t,o){const i=t[o];i!==void 0&&this.setValue(n,o,i)}static upload(n,t,o,i){for(let r=0,a=t.length;r!==a;++r){const s=t[r],c=o[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,i)}}static seqWithValue(n,t){const o=[];for(let i=0,r=n.length;i!==r;++i){const a=n[i];a.id in t&&o.push(a)}return o}}function Os(e,n,t){const o=e.createShader(n);return e.shaderSource(o,t),e.compileShader(o),o}const U1=37297;let D1=0;function I1(e,n){const t=e.split(`
`),o=[],i=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let a=i;a<r;a++){const s=a+1;o.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return o.join(`
`)}const Fs=new ot;function N1(e){yt._getMatrix(Fs,yt.workingColorSpace,e);const n=`mat3( ${Fs.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(e)){case Ic:return[n,"LinearTransferOETF"];case vt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Bs(e,n,t){const o=e.getShaderParameter(n,e.COMPILE_STATUS),i=e.getShaderInfoLog(n).trim();if(o&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+I1(e.getShaderSource(n),a)}else return i}function O1(e,n){const t=N1(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F1(e,n){let t;switch(n){case If:t="Linear";break;case Df:t="Reinhard";break;case Uf:t="Cineon";break;case Lf:t="ACESFilmic";break;case Pf:t="AgX";break;case yf:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ii=new Se;function B1(){yt.getLuminanceCoefficients(Ii);const e=Ii.x.toFixed(4),n=Ii.y.toFixed(4),t=Ii.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hi).join(`
`)}function H1(e){const n=[];for(const t in e){const o=e[t];o!==!1&&n.push("#define "+t+" "+o)}return n.join(`
`)}function k1(e,n){const t={},o=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let i=0;i<o;i++){const r=e.getActiveAttrib(n,i),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[a]={type:r.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function hi(e){return e!==""}function Gs(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Hs(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ta(e){return e.replace(V1,W1)}const z1=new Map;function W1(e,n){let t=je[n];if(t===void 0){const o=z1.get(n);if(o!==void 0)t=je[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw new Error("Can not resolve #include <"+n+">")}return ta(t)}const X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ks(e){return e.replace(X1,K1)}function K1(e,n,t,o){let i="";for(let r=parseInt(n);r<parseInt(t);r++)i+=o.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vs(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Y1(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===pa?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===ma?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Gn&&(n="SHADOWMAP_TYPE_VSM"),n}function j1(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ai:case qo:n="ENVMAP_TYPE_CUBE";break;case ur:n="ENVMAP_TYPE_CUBE_UV";break}return n}function q1(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case qo:n="ENVMAP_MODE_REFRACTION";break}return n}function $1(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Hf:n="ENVMAP_BLENDING_MULTIPLY";break;case Gf:n="ENVMAP_BLENDING_MIX";break;case Bf:n="ENVMAP_BLENDING_ADD";break}return n}function Z1(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:o,maxMip:t}}function Q1(e,n,t,o){const i=e.getContext(),r=t.defines;let a=t.vertexShader,s=t.fragmentShader;const c=Y1(t),f=j1(t),u=q1(t),l=$1(t),d=Z1(t),m=G1(t),g=H1(r),_=i.createProgram();let p,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hi).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hi).join(`
`),h.length>0&&(h+=`
`)):(p=[Vs(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hi).join(`
`),h=[Vs(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oo?"#define TONE_MAPPING":"",t.toneMapping!==oo?je.tonemapping_pars_fragment:"",t.toneMapping!==oo?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,O1("linearToOutputTexel",t.outputColorSpace),B1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hi).join(`
`)),a=ta(a),a=Gs(a,t),a=Hs(a,t),s=ta(s),s=Gs(s,t),s=Hs(s,t),a=ks(a),s=ks(s),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===fs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=b+p+a,x=b+h+s,A=Os(i,i.VERTEX_SHADER,v),T=Os(i,i.FRAGMENT_SHADER,x);i.attachShader(_,A),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(w){if(e.debug.checkShaderErrors){const y=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(A).trim(),D=i.getShaderInfoLog(T).trim();let I=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,_,A,T);else{const B=Bs(i,A,"vertex"),F=Bs(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+y+`
`+B+`
`+F)}else y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",y):(U===""||D==="")&&(O=!1);O&&(w.diagnostics={runnable:I,programLog:y,vertexShader:{log:U,prefix:p},fragmentShader:{log:D,prefix:h}})}i.deleteShader(A),i.deleteShader(T),R=new Xi(i,_),S=k1(i,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,U1)),M},this.destroy=function(){o.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D1++,this.cacheKey=n,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let J1=0;class eh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,o=n.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(o),a=this._getShaderCacheForMaterial(n);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const o of t)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let o=t.get(n);return o===void 0&&(o=new Set,t.set(n,o)),o}_getShaderStage(n){const t=this.shaderCache;let o=t.get(n);return o===void 0&&(o=new th(n),t.set(n,o)),o}}class th{constructor(n){this.id=J1++,this.code=n,this.usedTimes=0}}function nh(e,n,t,o,i,r,a){const s=new wf,c=new eh,f=new Set,u=[],l=i.logarithmicDepthBuffer,d=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return f.add(S),S===0?"uv":`uv${S}`}function p(S,M,w,y,U){const D=y.fog,I=U.geometry,O=S.isMeshStandardMaterial?y.environment:null,B=(S.isMeshStandardMaterial?t:n).get(S.envMap||O),F=B&&B.mapping===ur?B.image.height:null,K=g[S.type];S.precision!==null&&(m=i.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,re=ie!==void 0?ie.length:0;let le=0;I.morphAttributes.position!==void 0&&(le=1),I.morphAttributes.normal!==void 0&&(le=2),I.morphAttributes.color!==void 0&&(le=3);let ue,X,ee,ae;if(K){const lt=Ln[K];ue=lt.vertexShader,X=lt.fragmentShader}else ue=S.vertexShader,X=S.fragmentShader,c.update(S),ee=c.getVertexShaderID(S),ae=c.getFragmentShaderID(S);const oe=e.getRenderTarget(),Re=e.state.buffers.depth.getReversed(),J=U.isInstancedMesh===!0,de=U.isBatchedMesh===!0,Xe=!!S.map,Fe=!!S.matcap,Ue=!!B,N=!!S.aoMap,Ze=!!S.lightMap,Be=!!S.bumpMap,ke=!!S.normalMap,ye=!!S.displacementMap,Ke=!!S.emissiveMap,Pe=!!S.metalnessMap,L=!!S.roughnessMap,C=S.anisotropy>0,W=S.clearcoat>0,Z=S.dispersion>0,ne=S.iridescence>0,$=S.sheen>0,we=S.transmission>0,z=C&&!!S.anisotropyMap,se=W&&!!S.clearcoatMap,ge=W&&!!S.clearcoatNormalMap,Q=W&&!!S.clearcoatRoughnessMap,pe=ne&&!!S.iridescenceMap,Ee=ne&&!!S.iridescenceThicknessMap,ce=$&&!!S.sheenColorMap,he=$&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,He=!!S.specularColorMap,ct=!!S.specularIntensityMap,G=we&&!!S.transmissionMap,ve=we&&!!S.thicknessMap,q=!!S.gradientMap,te=!!S.alphaMap,Me=S.alphaTest>0,xe=!!S.alphaHash,qe=!!S.extensions;let At=oo;S.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(At=e.toneMapping);const zt={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:X,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:ae,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:de,batchingColor:de&&U._colorsTexture!==null,instancing:J,instancingColor:J&&U.instanceColor!==null,instancingMorph:J&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?e.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:rn,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:Fe,envMap:Ue,envMapMode:Ue&&B.mapping,envMapCubeUVHeight:F,aoMap:N,lightMap:Ze,bumpMap:Be,normalMap:ke,displacementMap:d&&ye,emissiveMap:Ke,normalMapObjectSpace:ke&&S.normalMapType===bf,normalMapTangentSpace:ke&&S.normalMapType===Ef,metalnessMap:Pe,roughnessMap:L,anisotropy:C,anisotropyMap:z,clearcoat:W,clearcoatMap:se,clearcoatNormalMap:ge,clearcoatRoughnessMap:Q,dispersion:Z,iridescence:ne,iridescenceMap:pe,iridescenceThicknessMap:Ee,sheen:$,sheenColorMap:ce,sheenRoughnessMap:he,specularMap:Ge,specularColorMap:He,specularIntensityMap:ct,transmission:we,transmissionMap:G,thicknessMap:ve,gradientMap:q,opaque:S.transparent===!1&&S.blending===zi&&S.alphaToCoverage===!1,alphaMap:te,alphaTest:Me,alphaHash:xe,combine:S.combine,mapUv:Xe&&_(S.map.channel),aoMapUv:N&&_(S.aoMap.channel),lightMapUv:Ze&&_(S.lightMap.channel),bumpMapUv:Be&&_(S.bumpMap.channel),normalMapUv:ke&&_(S.normalMap.channel),displacementMapUv:ye&&_(S.displacementMap.channel),emissiveMapUv:Ke&&_(S.emissiveMap.channel),metalnessMapUv:Pe&&_(S.metalnessMap.channel),roughnessMapUv:L&&_(S.roughnessMap.channel),anisotropyMapUv:z&&_(S.anisotropyMap.channel),clearcoatMapUv:se&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:he&&_(S.sheenRoughnessMap.channel),specularMapUv:Ge&&_(S.specularMap.channel),specularColorMapUv:He&&_(S.specularColorMap.channel),specularIntensityMapUv:ct&&_(S.specularIntensityMap.channel),transmissionMapUv:G&&_(S.transmissionMap.channel),thicknessMapUv:ve&&_(S.thicknessMap.channel),alphaMapUv:te&&_(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ke||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Xe||te),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:Re,skinning:U.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:At,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&yt.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:Ke&&S.emissiveMap.isVideoTexture===!0&&yt.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ht,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||de)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return zt.vertexUv1s=f.has(1),zt.vertexUv2s=f.has(2),zt.vertexUv3s=f.has(3),f.clear(),zt}function h(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)M.push(w),M.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(b(M,S),v(M,S),M.push(e.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),S.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reverseDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),S.push(s.mask)}function x(S){const M=g[S.type];let w;if(M){const y=Ln[M];w=Sf.clone(y.uniforms)}else w=S.uniforms;return w}function A(S,M){let w;for(let y=0,U=u.length;y<U;y++){const D=u[y];if(D.cacheKey===M){w=D,++w.usedTimes;break}}return w===void 0&&(w=new Q1(e,M,S,r),u.push(w)),w}function T(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function E(S){c.remove(S)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:R}}function oh(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function o(a){e.delete(a)}function i(a,s,c){e.get(a)[s]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:o,update:i,dispose:r}}function ih(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function zs(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ws(){const e=[];let n=0;const t=[],o=[],i=[];function r(){n=0,t.length=0,o.length=0,i.length=0}function a(l,d,m,g,_,p){let h=e[n];return h===void 0?(h={id:l.id,object:l,geometry:d,material:m,groupOrder:g,renderOrder:l.renderOrder,z:_,group:p},e[n]=h):(h.id=l.id,h.object=l,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=l.renderOrder,h.z=_,h.group=p),n++,h}function s(l,d,m,g,_,p){const h=a(l,d,m,g,_,p);m.transmission>0?o.push(h):m.transparent===!0?i.push(h):t.push(h)}function c(l,d,m,g,_,p){const h=a(l,d,m,g,_,p);m.transmission>0?o.unshift(h):m.transparent===!0?i.unshift(h):t.unshift(h)}function f(l,d){t.length>1&&t.sort(l||ih),o.length>1&&o.sort(d||zs),i.length>1&&i.sort(d||zs)}function u(){for(let l=n,d=e.length;l<d;l++){const m=e[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:o,transparent:i,init:r,push:s,unshift:c,finish:u,sort:f}}function rh(){let e=new WeakMap;function n(o,i){const r=e.get(o);let a;return r===void 0?(a=new Ws,e.set(o,[a])):i>=r.length?(a=new Ws,r.push(a)):a=r[i],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function ah(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Se,color:new Te};break;case"SpotLight":t={position:new Se,direction:new Se,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Se,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Se,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new Se,halfWidth:new Se,halfHeight:new Se};break}return e[n.id]=t,t}}}function sh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ch=0;function lh(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function fh(e){const n=new ah,t=sh(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)o.probe.push(new Se);const i=new Se,r=new Cn,a=new Cn;function s(f){let u=0,l=0,d=0;for(let S=0;S<9;S++)o.probe[S].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,b=0,v=0,x=0,A=0,T=0,E=0;f.sort(lh);for(let S=0,M=f.length;S<M;S++){const w=f[S],y=w.color,U=w.intensity,D=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=y.r*U,l+=y.g*U,d+=y.b*U;else if(w.isLightProbe){for(let O=0;O<9;O++)o.probe[O].addScaledVector(w.sh.coefficients[O],U);E++}else if(w.isDirectionalLight){const O=n.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const B=w.shadow,F=t.get(w);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,o.directionalShadow[m]=F,o.directionalShadowMap[m]=I,o.directionalShadowMatrix[m]=w.shadow.matrix,b++}o.directional[m]=O,m++}else if(w.isSpotLight){const O=n.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(y).multiplyScalar(U),O.distance=D,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,o.spot[_]=O;const B=w.shadow;if(w.map&&(o.spotLightMap[A]=w.map,A++,B.updateMatrices(w),w.castShadow&&T++),o.spotLightMatrix[_]=B.matrix,w.castShadow){const F=t.get(w);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,o.spotShadow[_]=F,o.spotShadowMap[_]=I,x++}_++}else if(w.isRectAreaLight){const O=n.get(w);O.color.copy(y).multiplyScalar(U),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),o.rectArea[p]=O,p++}else if(w.isPointLight){const O=n.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){const B=w.shadow,F=t.get(w);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,o.pointShadow[g]=F,o.pointShadowMap[g]=I,o.pointShadowMatrix[g]=w.shadow.matrix,v++}o.point[g]=O,g++}else if(w.isHemisphereLight){const O=n.get(w);O.skyColor.copy(w.color).multiplyScalar(U),O.groundColor.copy(w.groundColor).multiplyScalar(U),o.hemi[h]=O,h++}}p>0&&(e.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=me.LTC_FLOAT_1,o.rectAreaLTC2=me.LTC_FLOAT_2):(o.rectAreaLTC1=me.LTC_HALF_1,o.rectAreaLTC2=me.LTC_HALF_2)),o.ambient[0]=u,o.ambient[1]=l,o.ambient[2]=d;const R=o.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==h||R.numDirectionalShadows!==b||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==E)&&(o.directional.length=m,o.spot.length=_,o.rectArea.length=p,o.point.length=g,o.hemi.length=h,o.directionalShadow.length=b,o.directionalShadowMap.length=b,o.pointShadow.length=v,o.pointShadowMap.length=v,o.spotShadow.length=x,o.spotShadowMap.length=x,o.directionalShadowMatrix.length=b,o.pointShadowMatrix.length=v,o.spotLightMatrix.length=x+A-T,o.spotLightMap.length=A,o.numSpotLightShadowsWithMaps=T,o.numLightProbes=E,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=h,R.numDirectionalShadows=b,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=E,o.version=ch++)}function c(f,u){let l=0,d=0,m=0,g=0,_=0;const p=u.matrixWorldInverse;for(let h=0,b=f.length;h<b;h++){const v=f[h];if(v.isDirectionalLight){const x=o.directional[l];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),l++}else if(v.isSpotLight){const x=o.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const x=o.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const x=o.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const x=o.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:s,setupView:c,state:o}}function Xs(e){const n=new fh(e),t=[],o=[];function i(u){f.camera=u,t.length=0,o.length=0}function r(u){t.push(u)}function a(u){o.push(u)}function s(){n.setup(t)}function c(u){n.setupView(t,u)}const f={lightsArray:t,shadowsArray:o,camera:null,lights:n,transmissionRenderTarget:{}};return{init:i,state:f,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:a}}function uh(e){let n=new WeakMap;function t(i,r=0){const a=n.get(i);let s;return a===void 0?(s=new Xs(e),n.set(i,[s])):r>=a.length?(s=new Xs(e),a.push(s)):s=a[r],s}function o(){n=new WeakMap}return{get:t,dispose:o}}const dh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ph=`uniform sampler2D shadow_pass;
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
}`;function hh(e,n,t){let o=new _c;const i=new Ot,r=new Ot,a=new $t,s=new Tc({depthPacking:Ac}),c=new cf,f={},u=t.maxTextureSize,l={[jo]:nn,[nn]:jo,[ht]:ht},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:dh,fragmentShader:ph}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new st(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let h=this.type;this.render=function(T,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const S=e.getRenderTarget(),M=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),y=e.state;y.setBlending(Co),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);const U=h!==Gn&&this.type===Gn,D=h===Gn&&this.type!==Gn;for(let I=0,O=T.length;I<O;I++){const B=T[I],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const K=F.getFrameExtents();if(i.multiply(K),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/K.x),i.x=r.x*K.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/K.y),i.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||U===!0||D===!0){const re=this.type!==Gn?{minFilter:wo,magFilter:wo}:{};F.map!==null&&F.map.dispose(),F.map=new Po(i.x,i.y,re),F.map.texture.name=B.name+".shadowMap",F.camera.updateProjectionMatrix()}e.setRenderTarget(F.map),e.clear();const ie=F.getViewportCount();for(let re=0;re<ie;re++){const le=F.getViewport(re);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),y.viewport(a),F.updateMatrices(B,re),o=F.getFrustum(),x(E,R,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===Gn&&b(F,R),F.needsUpdate=!1}h=this.type,p.needsUpdate=!1,e.setRenderTarget(S,M,w)};function b(T,E){const R=n.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Po(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(E,null,R,d,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(E,null,R,m,_,null)}function v(T,E,R,S){let M=null;const w=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)M=w;else if(M=R.isPointLight===!0?c:s,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const y=M.uuid,U=E.uuid;let D=f[y];D===void 0&&(D={},f[y]=D);let I=D[U];I===void 0&&(I=M.clone(),D[U]=I,E.addEventListener("dispose",A)),M=I}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Gn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:l[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const y=e.properties.get(M);y.light=R}return M}function x(T,E,R,S,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Gn)&&(!T.frustumCulled||o.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const U=n.update(T),D=T.material;if(Array.isArray(D)){const I=U.groups;for(let O=0,B=I.length;O<B;O++){const F=I[O],K=D[F.materialIndex];if(K&&K.visible){const ie=v(T,K,S,M);T.onBeforeShadow(e,T,E,R,U,ie,F),e.renderBufferDirect(R,null,U,ie,T,F),T.onAfterShadow(e,T,E,R,U,ie,F)}}}else if(D.visible){const I=v(T,D,S,M);T.onBeforeShadow(e,T,E,R,U,I,null),e.renderBufferDirect(R,null,U,I,T,null),T.onAfterShadow(e,T,E,R,U,I,null)}}const y=T.children;for(let U=0,D=y.length;U<D;U++)x(y[U],E,R,S,M)}function A(T){T.target.removeEventListener("dispose",A);for(const R in f){const S=f[R],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const mh={[Kr]:Xr,[Wr]:kr,[zr]:Hr,[er]:Vr,[Xr]:Kr,[kr]:Wr,[Hr]:zr,[Vr]:er};function gh(e,n){function t(){let G=!1;const ve=new $t;let q=null;const te=new $t(0,0,0,0);return{setMask:function(Me){q!==Me&&!G&&(e.colorMask(Me,Me,Me,Me),q=Me)},setLocked:function(Me){G=Me},setClear:function(Me,xe,qe,At,zt){zt===!0&&(Me*=At,xe*=At,qe*=At),ve.set(Me,xe,qe,At),te.equals(ve)===!1&&(e.clearColor(Me,xe,qe,At),te.copy(ve))},reset:function(){G=!1,q=null,te.set(-1,0,0,0)}}}function o(){let G=!1,ve=!1,q=null,te=null,Me=null;return{setReversed:function(xe){if(ve!==xe){const qe=n.get("EXT_clip_control");xe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ve=xe;const At=Me;Me=null,this.setClear(At)}},getReversed:function(){return ve},setTest:function(xe){xe?oe(e.DEPTH_TEST):Re(e.DEPTH_TEST)},setMask:function(xe){q!==xe&&!G&&(e.depthMask(xe),q=xe)},setFunc:function(xe){if(ve&&(xe=mh[xe]),te!==xe){switch(xe){case Kr:e.depthFunc(e.NEVER);break;case Xr:e.depthFunc(e.ALWAYS);break;case Wr:e.depthFunc(e.LESS);break;case er:e.depthFunc(e.LEQUAL);break;case zr:e.depthFunc(e.EQUAL);break;case Vr:e.depthFunc(e.GEQUAL);break;case kr:e.depthFunc(e.GREATER);break;case Hr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}te=xe}},setLocked:function(xe){G=xe},setClear:function(xe){Me!==xe&&(ve&&(xe=1-xe),e.clearDepth(xe),Me=xe)},reset:function(){G=!1,q=null,te=null,Me=null,ve=!1}}}function i(){let G=!1,ve=null,q=null,te=null,Me=null,xe=null,qe=null,At=null,zt=null;return{setTest:function(lt){G||(lt?oe(e.STENCIL_TEST):Re(e.STENCIL_TEST))},setMask:function(lt){ve!==lt&&!G&&(e.stencilMask(lt),ve=lt)},setFunc:function(lt,_n,Fn){(q!==lt||te!==_n||Me!==Fn)&&(e.stencilFunc(lt,_n,Fn),q=lt,te=_n,Me=Fn)},setOp:function(lt,_n,Fn){(xe!==lt||qe!==_n||At!==Fn)&&(e.stencilOp(lt,_n,Fn),xe=lt,qe=_n,At=Fn)},setLocked:function(lt){G=lt},setClear:function(lt){zt!==lt&&(e.clearStencil(lt),zt=lt)},reset:function(){G=!1,ve=null,q=null,te=null,Me=null,xe=null,qe=null,At=null,zt=null}}}const r=new t,a=new o,s=new i,c=new WeakMap,f=new WeakMap;let u={},l={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,b=null,v=null,x=null,A=null,T=null,E=new Te(0,0,0),R=0,S=!1,M=null,w=null,y=null,U=null,D=null;const I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=B>=2);let K=null,ie={};const re=e.getParameter(e.SCISSOR_BOX),le=e.getParameter(e.VIEWPORT),ue=new $t().fromArray(re),X=new $t().fromArray(le);function ee(G,ve,q,te){const Me=new Uint8Array(4),xe=e.createTexture();e.bindTexture(G,xe),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let qe=0;qe<q;qe++)G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?e.texImage3D(ve,0,e.RGBA,1,1,te,0,e.RGBA,e.UNSIGNED_BYTE,Me):e.texImage2D(ve+qe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Me);return xe}const ae={};ae[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),a.setFunc(er),Be(!1),ke(rs),oe(e.CULL_FACE),N(Co);function oe(G){u[G]!==!0&&(e.enable(G),u[G]=!0)}function Re(G){u[G]!==!1&&(e.disable(G),u[G]=!1)}function J(G,ve){return l[G]!==ve?(e.bindFramebuffer(G,ve),l[G]=ve,G===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=ve),G===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=ve),!0):!1}function de(G,ve){let q=m,te=!1;if(G){q=d.get(ve),q===void 0&&(q=[],d.set(ve,q));const Me=G.textures;if(q.length!==Me.length||q[0]!==e.COLOR_ATTACHMENT0){for(let xe=0,qe=Me.length;xe<qe;xe++)q[xe]=e.COLOR_ATTACHMENT0+xe;q.length=Me.length,te=!0}}else q[0]!==e.BACK&&(q[0]=e.BACK,te=!0);te&&e.drawBuffers(q)}function Xe(G){return g!==G?(e.useProgram(G),g=G,!0):!1}const Fe={[ii]:e.FUNC_ADD,[Bl]:e.FUNC_SUBTRACT,[Fl]:e.FUNC_REVERSE_SUBTRACT};Fe[kf]=e.MIN,Fe[Vf]=e.MAX;const Ue={[Jl]:e.ZERO,[Ql]:e.ONE,[Zl]:e.SRC_COLOR,[$l]:e.SRC_ALPHA,[ql]:e.SRC_ALPHA_SATURATE,[jl]:e.DST_COLOR,[Yl]:e.DST_ALPHA,[Kl]:e.ONE_MINUS_SRC_COLOR,[Xl]:e.ONE_MINUS_SRC_ALPHA,[Wl]:e.ONE_MINUS_DST_COLOR,[zl]:e.ONE_MINUS_DST_ALPHA,[Vl]:e.CONSTANT_COLOR,[kl]:e.ONE_MINUS_CONSTANT_COLOR,[Hl]:e.CONSTANT_ALPHA,[Gl]:e.ONE_MINUS_CONSTANT_ALPHA};function N(G,ve,q,te,Me,xe,qe,At,zt,lt){if(G===Co){_===!0&&(Re(e.BLEND),_=!1);return}if(_===!1&&(oe(e.BLEND),_=!0),G!==xf){if(G!==p||lt!==S){if((h!==ii||x!==ii)&&(e.blendEquation(e.FUNC_ADD),h=ii,x=ii),lt)switch(G){case zi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case or:e.blendFunc(e.ONE,e.ONE);break;case ss:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case as:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case zi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case or:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case ss:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case as:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,v=null,A=null,T=null,E.set(0,0,0),R=0,p=G,S=lt}return}Me=Me||ve,xe=xe||q,qe=qe||te,(ve!==h||Me!==x)&&(e.blendEquationSeparate(Fe[ve],Fe[Me]),h=ve,x=Me),(q!==b||te!==v||xe!==A||qe!==T)&&(e.blendFuncSeparate(Ue[q],Ue[te],Ue[xe],Ue[qe]),b=q,v=te,A=xe,T=qe),(At.equals(E)===!1||zt!==R)&&(e.blendColor(At.r,At.g,At.b,zt),E.copy(At),R=zt),p=G,S=!1}function Ze(G,ve){G.side===ht?Re(e.CULL_FACE):oe(e.CULL_FACE);let q=G.side===nn;ve&&(q=!q),Be(q),G.blending===zi&&G.transparent===!1?N(Co):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const te=G.stencilWrite;s.setTest(te),te&&(s.setMask(G.stencilWriteMask),s.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),s.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ke(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):Re(e.SAMPLE_ALPHA_TO_COVERAGE)}function Be(G){M!==G&&(G?e.frontFace(e.CW):e.frontFace(e.CCW),M=G)}function ke(G){G!==_f?(oe(e.CULL_FACE),G!==w&&(G===rs?e.cullFace(e.BACK):G===vf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Re(e.CULL_FACE),w=G}function ye(G){G!==y&&(O&&e.lineWidth(G),y=G)}function Ke(G,ve,q){G?(oe(e.POLYGON_OFFSET_FILL),(U!==ve||D!==q)&&(e.polygonOffset(ve,q),U=ve,D=q)):Re(e.POLYGON_OFFSET_FILL)}function Pe(G){G?oe(e.SCISSOR_TEST):Re(e.SCISSOR_TEST)}function L(G){G===void 0&&(G=e.TEXTURE0+I-1),K!==G&&(e.activeTexture(G),K=G)}function C(G,ve,q){q===void 0&&(K===null?q=e.TEXTURE0+I-1:q=K);let te=ie[q];te===void 0&&(te={type:void 0,texture:void 0},ie[q]=te),(te.type!==G||te.texture!==ve)&&(K!==q&&(e.activeTexture(q),K=q),e.bindTexture(G,ve||ae[G]),te.type=G,te.texture=ve)}function W(){const G=ie[K];G!==void 0&&G.type!==void 0&&(e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{e.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{e.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{e.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{e.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{e.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{e.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{e.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{e.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{e.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(G){ue.equals(G)===!1&&(e.scissor(G.x,G.y,G.z,G.w),ue.copy(G))}function he(G){X.equals(G)===!1&&(e.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function Ge(G,ve){let q=f.get(ve);q===void 0&&(q=new WeakMap,f.set(ve,q));let te=q.get(G);te===void 0&&(te=e.getUniformBlockIndex(ve,G.name),q.set(G,te))}function He(G,ve){const te=f.get(ve).get(G);c.get(ve)!==te&&(e.uniformBlockBinding(ve,te,G.__bindingPointIndex),c.set(ve,te))}function ct(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},K=null,ie={},l={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,b=null,v=null,x=null,A=null,T=null,E=new Te(0,0,0),R=0,S=!1,M=null,w=null,y=null,U=null,D=null,ue.set(0,0,e.canvas.width,e.canvas.height),X.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:oe,disable:Re,bindFramebuffer:J,drawBuffers:de,useProgram:Xe,setBlending:N,setMaterial:Ze,setFlipSided:Be,setCullFace:ke,setLineWidth:ye,setPolygonOffset:Ke,setScissorTest:Pe,activeTexture:L,bindTexture:C,unbindTexture:W,compressedTexImage2D:Z,compressedTexImage3D:ne,texImage2D:pe,texImage3D:Ee,updateUBOMapping:Ge,uniformBlockBinding:He,texStorage2D:ge,texStorage3D:Q,texSubImage2D:$,texSubImage3D:we,compressedTexSubImage2D:z,compressedTexSubImage3D:se,scissor:ce,viewport:he,reset:ct}}function _h(e,n,t,o,i,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ot,u=new WeakMap;let l;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return m?new OffscreenCanvas(L,C):Ff("canvas")}function _(L,C,W){let Z=1;const ne=Pe(L);if((ne.width>W||ne.height>W)&&(Z=W/Math.max(ne.width,ne.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const $=Math.floor(Z*ne.width),we=Math.floor(Z*ne.height);l===void 0&&(l=g($,we));const z=C?g($,we):l;return z.width=$,z.height=we,z.getContext("2d").drawImage(L,0,0,$,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+we+")."),z}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function p(L){return L.generateMipmaps}function h(L){e.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(L,C,W,Z,ne=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=C;if(C===e.RED&&(W===e.FLOAT&&($=e.R32F),W===e.HALF_FLOAT&&($=e.R16F),W===e.UNSIGNED_BYTE&&($=e.R8)),C===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&($=e.R8UI),W===e.UNSIGNED_SHORT&&($=e.R16UI),W===e.UNSIGNED_INT&&($=e.R32UI),W===e.BYTE&&($=e.R8I),W===e.SHORT&&($=e.R16I),W===e.INT&&($=e.R32I)),C===e.RG&&(W===e.FLOAT&&($=e.RG32F),W===e.HALF_FLOAT&&($=e.RG16F),W===e.UNSIGNED_BYTE&&($=e.RG8)),C===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&($=e.RG8UI),W===e.UNSIGNED_SHORT&&($=e.RG16UI),W===e.UNSIGNED_INT&&($=e.RG32UI),W===e.BYTE&&($=e.RG8I),W===e.SHORT&&($=e.RG16I),W===e.INT&&($=e.RG32I)),C===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&($=e.RGB8UI),W===e.UNSIGNED_SHORT&&($=e.RGB16UI),W===e.UNSIGNED_INT&&($=e.RGB32UI),W===e.BYTE&&($=e.RGB8I),W===e.SHORT&&($=e.RGB16I),W===e.INT&&($=e.RGB32I)),C===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&($=e.RGBA8UI),W===e.UNSIGNED_SHORT&&($=e.RGBA16UI),W===e.UNSIGNED_INT&&($=e.RGBA32UI),W===e.BYTE&&($=e.RGBA8I),W===e.SHORT&&($=e.RGBA16I),W===e.INT&&($=e.RGBA32I)),C===e.RGB&&W===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),C===e.RGBA){const we=ne?Ic:yt.getTransfer(Z);W===e.FLOAT&&($=e.RGBA32F),W===e.HALF_FLOAT&&($=e.RGBA16F),W===e.UNSIGNED_BYTE&&($=we===vt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&n.get("EXT_color_buffer_float"),$}function x(L,C){let W;return L?C===null||C===bi||C===Ei?W=e.DEPTH24_STENCIL8:C===bo?W=e.DEPTH32F_STENCIL8:C===tr&&(W=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===bi||C===Ei?W=e.DEPTH_COMPONENT24:C===bo?W=e.DEPTH_COMPONENT32F:C===tr&&(W=e.DEPTH_COMPONENT16),W}function A(L,C){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==wo&&L.minFilter!==Yn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function T(L){const C=L.target;C.removeEventListener("dispose",T),R(C),C.isVideoTexture&&u.delete(C)}function E(L){const C=L.target;C.removeEventListener("dispose",E),M(C)}function R(L){const C=o.get(L);if(C.__webglInit===void 0)return;const W=L.source,Z=d.get(W);if(Z){const ne=Z[C.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(L),Object.keys(Z).length===0&&d.delete(W)}o.remove(L)}function S(L){const C=o.get(L);e.deleteTexture(C.__webglTexture);const W=L.source,Z=d.get(W);delete Z[C.__cacheKey],a.memory.textures--}function M(L){const C=o.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),o.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(C.__webglFramebuffer[Z]))for(let ne=0;ne<C.__webglFramebuffer[Z].length;ne++)e.deleteFramebuffer(C.__webglFramebuffer[Z][ne]);else e.deleteFramebuffer(C.__webglFramebuffer[Z]);C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer[Z])}else{if(Array.isArray(C.__webglFramebuffer))for(let Z=0;Z<C.__webglFramebuffer.length;Z++)e.deleteFramebuffer(C.__webglFramebuffer[Z]);else e.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&e.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Z=0;Z<C.__webglColorRenderbuffer.length;Z++)C.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(C.__webglColorRenderbuffer[Z]);C.__webglDepthRenderbuffer&&e.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const W=L.textures;for(let Z=0,ne=W.length;Z<ne;Z++){const $=o.get(W[Z]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),a.memory.textures--),o.remove(W[Z])}o.remove(L)}let w=0;function y(){w=0}function U(){const L=w;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),w+=1,L}function D(L){const C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function I(L,C){const W=o.get(L);if(L.isVideoTexture&&ye(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,L,C);return}}t.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+C)}function O(L,C){const W=o.get(L);if(L.version>0&&W.__version!==L.version){X(W,L,C);return}t.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+C)}function B(L,C){const W=o.get(L);if(L.version>0&&W.__version!==L.version){X(W,L,C);return}t.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+C)}function F(L,C){const W=o.get(L);if(L.version>0&&W.__version!==L.version){ee(W,L,C);return}t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+C)}const K={[Ti]:e.REPEAT,[Mc]:e.CLAMP_TO_EDGE,[xc]:e.MIRRORED_REPEAT},ie={[wo]:e.NEAREST,[Sc]:e.NEAREST_MIPMAP_NEAREST,[di]:e.NEAREST_MIPMAP_LINEAR,[Yn]:e.LINEAR,[Vi]:e.LINEAR_MIPMAP_NEAREST,[Eo]:e.LINEAR_MIPMAP_LINEAR},re={[sf]:e.NEVER,[af]:e.ALWAYS,[rf]:e.LESS,[Ec]:e.LEQUAL,[of]:e.EQUAL,[nf]:e.GEQUAL,[tf]:e.GREATER,[ef]:e.NOTEQUAL};function le(L,C){if(C.type===bo&&n.has("OES_texture_float_linear")===!1&&(C.magFilter===Yn||C.magFilter===Vi||C.magFilter===di||C.magFilter===Eo||C.minFilter===Yn||C.minFilter===Vi||C.minFilter===di||C.minFilter===Eo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,K[C.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,K[C.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,K[C.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,ie[C.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,ie[C.minFilter]),C.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,re[C.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===wo||C.minFilter!==di&&C.minFilter!==Eo||C.type===bo&&n.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||o.get(C).__currentAnisotropy){const W=n.get("EXT_texture_filter_anisotropic");e.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),o.get(C).__currentAnisotropy=C.anisotropy}}}function ue(L,C){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",T));const Z=C.source;let ne=d.get(Z);ne===void 0&&(ne={},d.set(Z,ne));const $=D(C);if($!==L.__cacheKey){ne[$]===void 0&&(ne[$]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[$].usedTimes++;const we=ne[L.__cacheKey];we!==void 0&&(ne[L.__cacheKey].usedTimes--,we.usedTimes===0&&S(C)),L.__cacheKey=$,L.__webglTexture=ne[$].texture}return W}function X(L,C,W){let Z=e.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Z=e.TEXTURE_3D);const ne=ue(L,C),$=C.source;t.bindTexture(Z,L.__webglTexture,e.TEXTURE0+W);const we=o.get($);if($.version!==we.__version||ne===!0){t.activeTexture(e.TEXTURE0+W);const z=yt.getPrimaries(yt.workingColorSpace),se=C.colorSpace===xo?null:yt.getPrimaries(C.colorSpace),ge=C.colorSpace===xo||z===se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Q=_(C.image,!1,i.maxTextureSize);Q=Ke(C,Q);const pe=r.convert(C.format,C.colorSpace),Ee=r.convert(C.type);let ce=v(C.internalFormat,pe,Ee,C.colorSpace,C.isVideoTexture);le(Z,C);let he;const Ge=C.mipmaps,He=C.isVideoTexture!==!0,ct=we.__version===void 0||ne===!0,G=$.dataReady,ve=A(C,Q);if(C.isDepthTexture)ce=x(C.format===Ji,C.type),ct&&(He?t.texStorage2D(e.TEXTURE_2D,1,ce,Q.width,Q.height):t.texImage2D(e.TEXTURE_2D,0,ce,Q.width,Q.height,0,pe,Ee,null));else if(C.isDataTexture)if(Ge.length>0){He&&ct&&t.texStorage2D(e.TEXTURE_2D,ve,ce,Ge[0].width,Ge[0].height);for(let q=0,te=Ge.length;q<te;q++)he=Ge[q],He?G&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,he.width,he.height,pe,Ee,he.data):t.texImage2D(e.TEXTURE_2D,q,ce,he.width,he.height,0,pe,Ee,he.data);C.generateMipmaps=!1}else He?(ct&&t.texStorage2D(e.TEXTURE_2D,ve,ce,Q.width,Q.height),G&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Q.width,Q.height,pe,Ee,Q.data)):t.texImage2D(e.TEXTURE_2D,0,ce,Q.width,Q.height,0,pe,Ee,Q.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){He&&ct&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ve,ce,Ge[0].width,Ge[0].height,Q.depth);for(let q=0,te=Ge.length;q<te;q++)if(he=Ge[q],C.format!==Kn)if(pe!==null)if(He){if(G)if(C.layerUpdates.size>0){const Me=ls(he.width,he.height,C.format,C.type);for(const xe of C.layerUpdates){const qe=he.data.subarray(xe*Me/he.data.BYTES_PER_ELEMENT,(xe+1)*Me/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,xe,he.width,he.height,1,pe,qe)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,he.width,he.height,Q.depth,pe,he.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,q,ce,he.width,he.height,Q.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?G&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,he.width,he.height,Q.depth,pe,Ee,he.data):t.texImage3D(e.TEXTURE_2D_ARRAY,q,ce,he.width,he.height,Q.depth,0,pe,Ee,he.data)}else{He&&ct&&t.texStorage2D(e.TEXTURE_2D,ve,ce,Ge[0].width,Ge[0].height);for(let q=0,te=Ge.length;q<te;q++)he=Ge[q],C.format!==Kn?pe!==null?He?G&&t.compressedTexSubImage2D(e.TEXTURE_2D,q,0,0,he.width,he.height,pe,he.data):t.compressedTexImage2D(e.TEXTURE_2D,q,ce,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?G&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,he.width,he.height,pe,Ee,he.data):t.texImage2D(e.TEXTURE_2D,q,ce,he.width,he.height,0,pe,Ee,he.data)}else if(C.isDataArrayTexture)if(He){if(ct&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ve,ce,Q.width,Q.height,Q.depth),G)if(C.layerUpdates.size>0){const q=ls(Q.width,Q.height,C.format,C.type);for(const te of C.layerUpdates){const Me=Q.data.subarray(te*q/Q.data.BYTES_PER_ELEMENT,(te+1)*q/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,te,Q.width,Q.height,1,pe,Ee,Me)}C.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,Ee,Q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ce,Q.width,Q.height,Q.depth,0,pe,Ee,Q.data);else if(C.isData3DTexture)He?(ct&&t.texStorage3D(e.TEXTURE_3D,ve,ce,Q.width,Q.height,Q.depth),G&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,Ee,Q.data)):t.texImage3D(e.TEXTURE_3D,0,ce,Q.width,Q.height,Q.depth,0,pe,Ee,Q.data);else if(C.isFramebufferTexture){if(ct)if(He)t.texStorage2D(e.TEXTURE_2D,ve,ce,Q.width,Q.height);else{let q=Q.width,te=Q.height;for(let Me=0;Me<ve;Me++)t.texImage2D(e.TEXTURE_2D,Me,ce,q,te,0,pe,Ee,null),q>>=1,te>>=1}}else if(Ge.length>0){if(He&&ct){const q=Pe(Ge[0]);t.texStorage2D(e.TEXTURE_2D,ve,ce,q.width,q.height)}for(let q=0,te=Ge.length;q<te;q++)he=Ge[q],He?G&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,pe,Ee,he):t.texImage2D(e.TEXTURE_2D,q,ce,pe,Ee,he);C.generateMipmaps=!1}else if(He){if(ct){const q=Pe(Q);t.texStorage2D(e.TEXTURE_2D,ve,ce,q.width,q.height)}G&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,Ee,Q)}else t.texImage2D(e.TEXTURE_2D,0,ce,pe,Ee,Q);p(C)&&h(Z),we.__version=$.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ee(L,C,W){if(C.image.length!==6)return;const Z=ue(L,C),ne=C.source;t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+W);const $=o.get(ne);if(ne.version!==$.__version||Z===!0){t.activeTexture(e.TEXTURE0+W);const we=yt.getPrimaries(yt.workingColorSpace),z=C.colorSpace===xo?null:yt.getPrimaries(C.colorSpace),se=C.colorSpace===xo||we===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ge=C.isCompressedTexture||C.image[0].isCompressedTexture,Q=C.image[0]&&C.image[0].isDataTexture,pe=[];for(let te=0;te<6;te++)!ge&&!Q?pe[te]=_(C.image[te],!0,i.maxCubemapSize):pe[te]=Q?C.image[te].image:C.image[te],pe[te]=Ke(C,pe[te]);const Ee=pe[0],ce=r.convert(C.format,C.colorSpace),he=r.convert(C.type),Ge=v(C.internalFormat,ce,he,C.colorSpace),He=C.isVideoTexture!==!0,ct=$.__version===void 0||Z===!0,G=ne.dataReady;let ve=A(C,Ee);le(e.TEXTURE_CUBE_MAP,C);let q;if(ge){He&&ct&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Ge,Ee.width,Ee.height);for(let te=0;te<6;te++){q=pe[te].mipmaps;for(let Me=0;Me<q.length;Me++){const xe=q[Me];C.format!==Kn?ce!==null?He?G&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,xe.width,xe.height,ce,xe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,Ge,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,xe.width,xe.height,ce,he,xe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,Ge,xe.width,xe.height,0,ce,he,xe.data)}}}else{if(q=C.mipmaps,He&&ct){q.length>0&&ve++;const te=Pe(pe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Ge,te.width,te.height)}for(let te=0;te<6;te++)if(Q){He?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,pe[te].width,pe[te].height,ce,he,pe[te].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,pe[te].width,pe[te].height,0,ce,he,pe[te].data);for(let Me=0;Me<q.length;Me++){const qe=q[Me].image[te].image;He?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,qe.width,qe.height,ce,he,qe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,Ge,qe.width,qe.height,0,ce,he,qe.data)}}else{He?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ce,he,pe[te]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,ce,he,pe[te]);for(let Me=0;Me<q.length;Me++){const xe=q[Me];He?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,ce,he,xe.image[te]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,Ge,ce,he,xe.image[te])}}}p(C)&&h(e.TEXTURE_CUBE_MAP),$.__version=ne.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ae(L,C,W,Z,ne,$){const we=r.convert(W.format,W.colorSpace),z=r.convert(W.type),se=v(W.internalFormat,we,z,W.colorSpace),ge=o.get(C),Q=o.get(W);if(Q.__renderTarget=C,!ge.__hasExternalTextures){const pe=Math.max(1,C.width>>$),Ee=Math.max(1,C.height>>$);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,se,pe,Ee,C.depth,0,we,z,null):t.texImage2D(ne,$,se,pe,Ee,0,we,z,null)}t.bindFramebuffer(e.FRAMEBUFFER,L),ke(C)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,ne,Q.__webglTexture,0,Be(C)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,ne,Q.__webglTexture,$),t.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(L,C,W){if(e.bindRenderbuffer(e.RENDERBUFFER,L),C.depthBuffer){const Z=C.depthTexture,ne=Z&&Z.isDepthTexture?Z.type:null,$=x(C.stencilBuffer,ne),we=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,z=Be(C);ke(C)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,z,$,C.width,C.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,z,$,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,$,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,we,e.RENDERBUFFER,L)}else{const Z=C.textures;for(let ne=0;ne<Z.length;ne++){const $=Z[ne],we=r.convert($.format,$.colorSpace),z=r.convert($.type),se=v($.internalFormat,we,z,$.colorSpace),ge=Be(C);W&&ke(C)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,se,C.width,C.height):ke(C)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge,se,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,se,C.width,C.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Re(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=o.get(C.depthTexture);Z.__renderTarget=C,(!Z.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),I(C.depthTexture,0);const ne=Z.__webglTexture,$=Be(C);if(C.depthTexture.format===da)ke(C)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0);else if(C.depthTexture.format===Ji)ke(C)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function J(L){const C=o.get(L),W=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Z){const ne=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Z.removeEventListener("dispose",ne)};Z.addEventListener("dispose",ne),C.__depthDisposeCallback=ne}C.__boundDepthTexture=Z}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const Z=L.texture.mipmaps;Z&&Z.length>0?Re(C.__webglFramebuffer[0],L):Re(C.__webglFramebuffer,L)}else if(W){C.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[Z]),C.__webglDepthbuffer[Z]===void 0)C.__webglDepthbuffer[Z]=e.createRenderbuffer(),oe(C.__webglDepthbuffer[Z],L,!1);else{const ne=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,$)}}else{const Z=L.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=e.createRenderbuffer(),oe(C.__webglDepthbuffer,L,!1);else{const ne=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,$)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function de(L,C,W){const Z=o.get(L);C!==void 0&&ae(Z.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&J(L)}function Xe(L){const C=L.texture,W=o.get(L),Z=o.get(C);L.addEventListener("dispose",E);const ne=L.textures,$=L.isWebGLCubeRenderTarget===!0,we=ne.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=C.version,a.memory.textures++),$){W.__webglFramebuffer=[];for(let z=0;z<6;z++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[z]=[];for(let se=0;se<C.mipmaps.length;se++)W.__webglFramebuffer[z][se]=e.createFramebuffer()}else W.__webglFramebuffer[z]=e.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let z=0;z<C.mipmaps.length;z++)W.__webglFramebuffer[z]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(we)for(let z=0,se=ne.length;z<se;z++){const ge=o.get(ne[z]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),a.memory.textures++)}if(L.samples>0&&ke(L)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let z=0;z<ne.length;z++){const se=ne[z];W.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[z]);const ge=r.convert(se.format,se.colorSpace),Q=r.convert(se.type),pe=v(se.internalFormat,ge,Q,se.colorSpace,L.isXRRenderTarget===!0),Ee=Be(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee,pe,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,W.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),le(e.TEXTURE_CUBE_MAP,C);for(let z=0;z<6;z++)if(C.mipmaps&&C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)ae(W.__webglFramebuffer[z][se],L,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,se);else ae(W.__webglFramebuffer[z],L,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);p(C)&&h(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let z=0,se=ne.length;z<se;z++){const ge=ne[z],Q=o.get(ge);t.bindTexture(e.TEXTURE_2D,Q.__webglTexture),le(e.TEXTURE_2D,ge),ae(W.__webglFramebuffer,L,ge,e.COLOR_ATTACHMENT0+z,e.TEXTURE_2D,0),p(ge)&&h(e.TEXTURE_2D)}t.unbindTexture()}else{let z=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(z,Z.__webglTexture),le(z,C),C.mipmaps&&C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)ae(W.__webglFramebuffer[se],L,C,e.COLOR_ATTACHMENT0,z,se);else ae(W.__webglFramebuffer,L,C,e.COLOR_ATTACHMENT0,z,0);p(C)&&h(z),t.unbindTexture()}L.depthBuffer&&J(L)}function Fe(L){const C=L.textures;for(let W=0,Z=C.length;W<Z;W++){const ne=C[W];if(p(ne)){const $=b(L),we=o.get(ne).__webglTexture;t.bindTexture($,we),h($),t.unbindTexture()}}}const Ue=[],N=[];function Ze(L){if(L.samples>0){if(ke(L)===!1){const C=L.textures,W=L.width,Z=L.height;let ne=e.COLOR_BUFFER_BIT;const $=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,we=o.get(L),z=C.length>1;if(z)for(let ge=0;ge<C.length;ge++)t.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const se=L.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ge=0;ge<C.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,we.__webglColorRenderbuffer[ge]);const Q=o.get(C[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Q,0)}e.blitFramebuffer(0,0,W,Z,0,0,W,Z,ne,e.NEAREST),c===!0&&(Ue.length=0,N.length=0,Ue.push(e.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ue.push($),N.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,N)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let ge=0;ge<C.length;ge++){t.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,we.__webglColorRenderbuffer[ge]);const Q=o.get(C[ge]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Q,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const C=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[C])}}}function Be(L){return Math.min(i.maxSamples,L.samples)}function ke(L){const C=o.get(L);return L.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ye(L){const C=a.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Ke(L,C){const W=L.colorSpace,Z=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==rn&&W!==xo&&(yt.getTransfer(W)===vt?(Z!==Kn||ne!==Lo)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function Pe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(f.width=L.naturalWidth||L.width,f.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(f.width=L.displayWidth,f.height=L.displayHeight):(f.width=L.width,f.height=L.height),f}this.allocateTextureUnit=U,this.resetTextureUnits=y,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=F,this.rebindTextures=de,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ke}function vh(e,n){function t(o,i=xo){let r;const a=yt.getTransfer(i);if(o===Lo)return e.UNSIGNED_BYTE;if(o===Rc)return e.UNSIGNED_SHORT_4_4_4_4;if(o===wc)return e.UNSIGNED_SHORT_5_5_5_1;if(o===lf)return e.UNSIGNED_INT_5_9_9_9_REV;if(o===ff)return e.BYTE;if(o===uf)return e.SHORT;if(o===tr)return e.UNSIGNED_SHORT;if(o===Cc)return e.INT;if(o===bi)return e.UNSIGNED_INT;if(o===bo)return e.FLOAT;if(o===fr)return e.HALF_FLOAT;if(o===df)return e.ALPHA;if(o===pf)return e.RGB;if(o===Kn)return e.RGBA;if(o===da)return e.DEPTH_COMPONENT;if(o===Ji)return e.DEPTH_STENCIL;if(o===hf)return e.RED;if(o===yc)return e.RED_INTEGER;if(o===mf)return e.RG;if(o===Pc)return e.RG_INTEGER;if(o===Lc)return e.RGBA_INTEGER;if(o===_r||o===vr||o===xr||o===Mr)if(a===vt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(o===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(o===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Da||o===Ia||o===Na||o===Oa)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(o===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===Fa||o===Ba||o===Ga)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(o===Fa||o===Ba)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(o===Ga)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===Ha||o===ka||o===Va||o===za||o===Wa||o===Xa||o===Ka||o===Ya||o===ja||o===qa||o===$a||o===Za||o===Qa||o===Ja)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(o===Ha)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===ka)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===Va)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===za)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===Wa)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Xa)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Ka)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===Ya)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===ja)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===qa)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===$a)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===Za)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===Qa)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===Ja)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===Sr||o===es||o===ts)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(o===Sr)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===es)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===ts)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===gf||o===ns||o===os||o===is)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(o===Sr)return r.COMPRESSED_RED_RGTC1_EXT;if(o===ns)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===os)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===is)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Ei?e.UNSIGNED_INT_24_8:e[o]!==void 0?e[o]:null}return{convert:t}}const xh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mh=`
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

}`;class Sh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,o){if(this.texture===null){const i=new nr,r=n.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==o.depthNear||t.depthFar!==o.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,o=new qn({vertexShader:xh,fragmentShader:Mh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new yn(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eh extends Il{constructor(n,t){super();const o=this;let i=null,r=1,a=null,s="local-floor",c=1,f=null,u=null,l=null,d=null,m=null,g=null;const _=new Sh,p=t.getContextAttributes();let h=null,b=null;const v=[],x=[],A=new Ot;let T=null;const E=new Ro;E.viewport=new $t;const R=new Ro;R.viewport=new $t;const S=[E,R],M=new Nl;let w=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=v[X];return ee===void 0&&(ee=new gr,v[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=v[X];return ee===void 0&&(ee=new gr,v[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=v[X];return ee===void 0&&(ee=new gr,v[X]=ee),ee.getHandSpace()};function U(X){const ee=x.indexOf(X.inputSource);if(ee===-1)return;const ae=v[ee];ae!==void 0&&(ae.update(X.inputSource,X.frame,f||a),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",I);for(let X=0;X<v.length;X++){const ee=x[X];ee!==null&&(x[X]=null,v[X].disconnect(ee))}w=null,y=null,_.reset(),n.setRenderTarget(h),m=null,d=null,l=null,i=null,b=null,ue.stop(),o.isPresenting=!1,n.setPixelRatio(T),n.setSize(A.width,A.height,!1),o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(X){f=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return l},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(h=n.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",D),i.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=n.getPixelRatio(),n.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,oe=null,Re=null;p.depth&&(Re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?Ji:da,oe=p.stencil?Ei:bi);const J={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};l=new XRWebGLBinding(i,t),d=l.createProjectionLayer(J),i.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),b=new Po(d.textureWidth,d.textureHeight,{format:Kn,type:Lo,depthTexture:new vc(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:n.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Po(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:Lo,colorSpace:n.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await i.requestReferenceSpace(s),ue.setContext(i),ue.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I(X){for(let ee=0;ee<X.removed.length;ee++){const ae=X.removed[ee],oe=x.indexOf(ae);oe>=0&&(x[oe]=null,v[oe].disconnect(ae))}for(let ee=0;ee<X.added.length;ee++){const ae=X.added[ee];let oe=x.indexOf(ae);if(oe===-1){for(let J=0;J<v.length;J++)if(J>=x.length){x.push(ae),oe=J;break}else if(x[J]===null){x[J]=ae,oe=J;break}if(oe===-1)break}const Re=v[oe];Re&&Re.connect(ae)}}const O=new Se,B=new Se;function F(X,ee,ae){O.setFromMatrixPosition(ee.matrixWorld),B.setFromMatrixPosition(ae.matrixWorld);const oe=O.distanceTo(B),Re=ee.projectionMatrix.elements,J=ae.projectionMatrix.elements,de=Re[14]/(Re[10]-1),Xe=Re[14]/(Re[10]+1),Fe=(Re[9]+1)/Re[5],Ue=(Re[9]-1)/Re[5],N=(Re[8]-1)/Re[0],Ze=(J[8]+1)/J[0],Be=de*N,ke=de*Ze,ye=oe/(-N+Ze),Ke=ye*-N;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ke),X.translateZ(ye),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Pe=de+ye,L=Xe+ye,C=Be-Ke,W=ke+(oe-Ke),Z=Fe*Xe/L*Pe,ne=Ue*Xe/L*Pe;X.projectionMatrix.makePerspective(C,W,Z,ne,Pe,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function K(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ee=X.near,ae=X.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(ae=_.depthFar)),M.near=R.near=E.near=ee,M.far=R.far=E.far=ae,(w!==M.near||y!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,y=M.far),E.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,M.layers.mask=E.layers.mask|R.layers.mask;const oe=X.parent,Re=M.cameras;K(M,oe);for(let J=0;J<Re.length;J++)K(Re[J],oe);Re.length===2?F(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),ie(X,M,oe)};function ie(X,ee,ae){ae===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ol*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let re=null;function le(X,ee){if(u=ee.getViewerPose(f||a),g=ee,u!==null){const ae=u.views;m!==null&&(n.setRenderTargetFramebuffer(b,m.framebuffer),n.setRenderTarget(b));let oe=!1;ae.length!==M.cameras.length&&(M.cameras.length=0,oe=!0);for(let de=0;de<ae.length;de++){const Xe=ae[de];let Fe=null;if(m!==null)Fe=m.getViewport(Xe);else{const N=l.getViewSubImage(d,Xe);Fe=N.viewport,de===0&&(n.setRenderTargetTextures(b,N.colorTexture,N.depthStencilTexture),n.setRenderTarget(b))}let Ue=S[de];Ue===void 0&&(Ue=new Ro,Ue.layers.enable(de),Ue.viewport=new $t,S[de]=Ue),Ue.matrix.fromArray(Xe.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Xe.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),de===0&&(M.matrix.copy(Ue.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),oe===!0&&M.cameras.push(Ue)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&l){const de=l.getDepthInformation(ae[0]);de&&de.isValid&&de.texture&&_.init(n,de,i.renderState)}}for(let ae=0;ae<v.length;ae++){const oe=x[ae],Re=v[ae];oe!==null&&Re!==void 0&&Re.update(oe,ee,f||a)}re&&re(X,ee),ee.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:ee}),g=null}const ue=new Qc;ue.setAnimationLoop(le),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}}const lo=new ha,bh=new Cn;function Th(e,n){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function o(p,h){h.color.getRGB(p.fogColor.value,Dc(e)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function i(p,h,b,v,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),l(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&s(p,h)):h.isPointsMaterial?c(p,h,b,v):h.isSpriteMaterial?f(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===nn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===nn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const b=n.get(h),v=b.envMap,x=b.envMapRotation;v&&(p.envMap.value=v,lo.copy(x),lo.x*=-1,lo.y*=-1,lo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),p.envMapRotation.value.setFromMatrix4(bh.makeRotationFromEuler(lo)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function s(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,b,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*b,p.scale.value=v*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function f(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function l(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,b){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===nn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const b=n.get(h).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:i}}function Ah(e,n,t,o){let i={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){const x=v.program;o.uniformBlockBinding(b,x)}function f(b,v){let x=i[b.id];x===void 0&&(g(b),x=u(b),i[b.id]=x,b.addEventListener("dispose",p));const A=v.program;o.updateUBOMapping(b,A);const T=n.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function u(b){const v=l();b.__bindingPointIndex=v;const x=e.createBuffer(),A=b.__size,T=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,A,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,x),x}function l(){for(let b=0;b<s;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const v=i[b.id],x=b.uniforms,A=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let T=0,E=x.length;T<E;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,M=R.length;S<M;S++){const w=R[S];if(m(w,T,S,A)===!0){const y=w.__offset,U=Array.isArray(w.value)?w.value:[w.value];let D=0;for(let I=0;I<U.length;I++){const O=U[I],B=_(O);typeof O=="number"||typeof O=="boolean"?(w.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,y+D,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=0,w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=0,w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=0):(O.toArray(w.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,y,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(b,v,x,A){const T=b.value,E=v+"_"+x;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{const R=A[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return A[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(b){const v=b.uniforms;let x=0;const A=16;for(let E=0,R=v.length;E<R;E++){const S=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,w=S.length;M<w;M++){const y=S[M],U=Array.isArray(y.value)?y.value:[y.value];for(let D=0,I=U.length;D<I;D++){const O=U[D],B=_(O),F=x%A,K=F%B.boundary,ie=F+K;x+=K,ie!==0&&A-ie<B.storage&&(x+=A-ie),y.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=x,x+=B.storage}}}const T=x%A;return T>0&&(x+=A-T),b.__size=x,b.__cache={},this}function _(b){const v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function p(b){const v=b.target;v.removeEventListener("dispose",p);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),e.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function h(){for(const b in i)e.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:c,update:f,dispose:h}}class Rh{constructor(n={}){const{canvas:t=Cl(),context:o=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:d=!1}=n;this.isWebGLRenderer=!0;let m;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=o.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=ro;let T=0,E=0,R=null,S=-1,M=null;const w=new $t,y=new $t;let U=null;const D=new Te(0);let I=0,O=t.width,B=t.height,F=1,K=null,ie=null;const re=new $t(0,0,O,B),le=new $t(0,0,O,B);let ue=!1;const X=new _c;let ee=!1,ae=!1;const oe=new Cn,Re=new Cn,J=new Se,de=new $t,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function Ue(){return R===null?F:1}let N=o;function Ze(P,H){return t.getContext(P,H)}try{const P={alpha:!0,depth:i,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yl}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",xe,!1),N===null){const H="webgl2";if(N=Ze(H,P),N===null)throw Ze(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Be,ke,ye,Ke,Pe,L,C,W,Z,ne,$,we,z,se,ge,Q,pe,Ee,ce,he,Ge,He,ct,G;function ve(){Be=new Op(N),Be.init(),He=new vh(N,Be),ke=new yp(N,Be,n,He),ye=new gh(N,Be),ke.reverseDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Ke=new Gp(N),Pe=new oh,L=new _h(N,Be,ye,Pe,ke,He,Ke),C=new Lp(x),W=new Np(x),Z=new Xu(N),ct=new wp(N,Z),ne=new Fp(N,Z,Ke,ct),$=new kp(N,ne,Z,Ke),ce=new Hp(N,ke,L),Q=new Pp(Pe),we=new nh(x,C,W,Be,ke,ct,Q),z=new Th(x,Pe),se=new rh,ge=new uh(Be),Ee=new Rp(x,C,W,ye,$,m,c),pe=new hh(x,$,ke),G=new Ah(N,Ke,ke,ye),he=new Cp(N,Be,Ke),Ge=new Bp(N,Be,Ke),Ke.programs=we.programs,x.capabilities=ke,x.extensions=Be,x.properties=Pe,x.renderLists=se,x.shadowMap=pe,x.state=ye,x.info=Ke}ve();const q=new Eh(x,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=Be.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Be.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(O,B,!1))},this.getSize=function(P){return P.set(O,B)},this.setSize=function(P,H,Y=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,B=H,t.width=Math.floor(P*F),t.height=Math.floor(H*F),Y===!0&&(t.style.width=P+"px",t.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(O*F,B*F).floor()},this.setDrawingBufferSize=function(P,H,Y){O=P,B=H,F=Y,t.width=Math.floor(P*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(re)},this.setViewport=function(P,H,Y,j){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,H,Y,j),ye.viewport(w.copy(re).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(le)},this.setScissor=function(P,H,Y,j){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,H,Y,j),ye.scissor(y.copy(le).multiplyScalar(F).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(P){ye.setScissorTest(ue=P)},this.setOpaqueSort=function(P){K=P},this.setTransparentSort=function(P){ie=P},this.getClearColor=function(P){return P.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,Y=!0){let j=0;if(P){let k=!1;if(R!==null){const fe=R.texture.format;k=fe===Lc||fe===Pc||fe===yc}if(k){const fe=R.texture.type,_e=fe===Lo||fe===bi||fe===tr||fe===Ei||fe===Rc||fe===wc,be=Ee.getClearColor(),Ce=Ee.getClearAlpha(),Ye=be.r,Ve=be.g,Ie=be.b;_e?(g[0]=Ye,g[1]=Ve,g[2]=Ie,g[3]=Ce,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ye,_[1]=Ve,_[2]=Ie,_[3]=Ce,N.clearBufferiv(N.COLOR,0,_))}else j|=N.COLOR_BUFFER_BIT}H&&(j|=N.DEPTH_BUFFER_BIT),Y&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ee.dispose(),se.dispose(),ge.dispose(),Pe.dispose(),C.dispose(),W.dispose(),$.dispose(),ct.dispose(),G.dispose(),we.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ra),q.removeEventListener("sessionend",wa),ao.stop()};function te(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=Ke.autoReset,H=pe.enabled,Y=pe.autoUpdate,j=pe.needsUpdate,k=pe.type;ve(),Ke.autoReset=P,pe.enabled=H,pe.autoUpdate=Y,pe.needsUpdate=j,pe.type=k}function xe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qe(P){const H=P.target;H.removeEventListener("dispose",qe),At(H)}function At(P){zt(P),Pe.remove(P)}function zt(P){const H=Pe.get(P).programs;H!==void 0&&(H.forEach(function(Y){we.releaseProgram(Y)}),P.isShaderMaterial&&we.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,Y,j,k,fe){H===null&&(H=Xe);const _e=k.isMesh&&k.matrixWorld.determinant()<0,be=El(P,H,Y,j,k);ye.setMaterial(j,_e);let Ce=Y.index,Ye=1;if(j.wireframe===!0){if(Ce=ne.getWireframeAttribute(Y),Ce===void 0)return;Ye=2}const Ve=Y.drawRange,Ie=Y.attributes.position;let et=Ve.start*Ye,it=(Ve.start+Ve.count)*Ye;fe!==null&&(et=Math.max(et,fe.start*Ye),it=Math.min(it,(fe.start+fe.count)*Ye)),Ce!==null?(et=Math.max(et,0),it=Math.min(it,Ce.count)):Ie!=null&&(et=Math.max(et,0),it=Math.min(it,Ie.count));const Dt=it-et;if(Dt<0||Dt===1/0)return;ct.setup(k,j,be,Y,Ce);let Rt,nt=he;if(Ce!==null&&(Rt=Z.get(Ce),nt=Ge,nt.setIndex(Rt)),k.isMesh)j.wireframe===!0?(ye.setLineWidth(j.wireframeLinewidth*Ue()),nt.setMode(N.LINES)):nt.setMode(N.TRIANGLES);else if(k.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),ye.setLineWidth(Ne*Ue()),k.isLineSegments?nt.setMode(N.LINES):k.isLineLoop?nt.setMode(N.LINE_LOOP):nt.setMode(N.LINE_STRIP)}else k.isPoints?nt.setMode(N.POINTS):k.isSprite&&nt.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))nt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ne=k._multiDrawStarts,Ht=k._multiDrawCounts,rt=k._multiDrawCount,vn=Ce?Z.get(Ce).bytesPerElement:1,Do=Pe.get(j).currentProgram.getUniforms();for(let Zt=0;Zt<rt;Zt++)Do.setValue(N,"_gl_DrawID",Zt),nt.render(Ne[Zt]/vn,Ht[Zt])}else if(k.isInstancedMesh)nt.renderInstances(et,Dt,k.count);else if(Y.isInstancedBufferGeometry){const Ne=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ht=Math.min(Y.instanceCount,Ne);nt.renderInstances(et,Dt,Ht)}else nt.render(et,Dt)};function lt(P,H,Y){P.transparent===!0&&P.side===ht&&P.forceSinglePass===!1?(P.side=nn,P.needsUpdate=!0,yi(P,H,Y),P.side=jo,P.needsUpdate=!0,yi(P,H,Y),P.side=ht):yi(P,H,Y)}this.compile=function(P,H,Y=null){Y===null&&(Y=P),h=ge.get(Y),h.init(H),v.push(h),Y.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),P!==Y&&P.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),h.setupLights();const j=new Set;return P.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const fe=k.material;if(fe)if(Array.isArray(fe))for(let _e=0;_e<fe.length;_e++){const be=fe[_e];lt(be,Y,k),j.add(be)}else lt(fe,Y,k),j.add(fe)}),h=v.pop(),j},this.compileAsync=function(P,H,Y=null){const j=this.compile(P,H,Y);return new Promise(k=>{function fe(){if(j.forEach(function(_e){Pe.get(_e).currentProgram.isReady()&&j.delete(_e)}),j.size===0){k(P);return}setTimeout(fe,10)}Be.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let _n=null;function Fn(P){_n&&_n(P)}function Ra(){ao.stop()}function wa(){ao.start()}const ao=new Qc;ao.setAnimationLoop(Fn),typeof self<"u"&&ao.setContext(self),this.setAnimationLoop=function(P){_n=P,q.setAnimationLoop(P),P===null?ao.stop():ao.start()},q.addEventListener("sessionstart",Ra),q.addEventListener("sessionend",wa),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(H),H=q.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,H,R),h=ge.get(P,v.length),h.init(H),v.push(h),Re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X.setFromProjectionMatrix(Re),ae=this.localClippingEnabled,ee=Q.init(this.clippingPlanes,ae),p=se.get(P,b.length),p.init(),b.push(p),q.enabled===!0&&q.isPresenting===!0){const fe=x.xr.getDepthSensingMesh();fe!==null&&hr(fe,H,-1/0,x.sortObjects)}hr(P,H,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(K,ie),Fe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Fe&&Ee.addToRenderList(p,P),this.info.render.frame++,ee===!0&&Q.beginShadows();const Y=h.state.shadowsArray;pe.render(Y,P,H),ee===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=p.opaque,k=p.transmissive;if(h.setupLights(),H.isArrayCamera){const fe=H.cameras;if(k.length>0)for(let _e=0,be=fe.length;_e<be;_e++){const Ce=fe[_e];ya(j,k,P,Ce)}Fe&&Ee.render(P);for(let _e=0,be=fe.length;_e<be;_e++){const Ce=fe[_e];Ca(p,P,Ce,Ce.viewport)}}else k.length>0&&ya(j,k,P,H),Fe&&Ee.render(P),Ca(p,P,H);R!==null&&E===0&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(x,P,H),ct.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(h=v[v.length-1],ee===!0&&Q.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function hr(P,H,Y,j){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)h.pushLight(P),P.castShadow&&h.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||X.intersectsSprite(P)){j&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Re);const _e=$.update(P),be=P.material;be.visible&&p.push(P,_e,be,Y,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||X.intersectsObject(P))){const _e=$.update(P),be=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),de.copy(_e.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(Re)),Array.isArray(be)){const Ce=_e.groups;for(let Ye=0,Ve=Ce.length;Ye<Ve;Ye++){const Ie=Ce[Ye],et=be[Ie.materialIndex];et&&et.visible&&p.push(P,_e,et,Y,de.z,Ie)}}else be.visible&&p.push(P,_e,be,Y,de.z,null)}}const fe=P.children;for(let _e=0,be=fe.length;_e<be;_e++)hr(fe[_e],H,Y,j)}function Ca(P,H,Y,j){const k=P.opaque,fe=P.transmissive,_e=P.transparent;h.setupLightsView(Y),ee===!0&&Q.setGlobalState(x.clippingPlanes,Y),j&&ye.viewport(w.copy(j)),k.length>0&&Ci(k,H,Y),fe.length>0&&Ci(fe,H,Y),_e.length>0&&Ci(_e,H,Y),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ya(P,H,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[j.id]===void 0&&(h.state.transmissionRenderTarget[j.id]=new Po(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?fr:Lo,minFilter:Eo,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));const fe=h.state.transmissionRenderTarget[j.id],_e=j.viewport||w;fe.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const be=x.getRenderTarget();x.setRenderTarget(fe),x.getClearColor(D),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Fe&&Ee.render(Y);const Ce=x.toneMapping;x.toneMapping=oo;const Ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),h.setupLightsView(j),ee===!0&&Q.setGlobalState(x.clippingPlanes,j),Ci(P,Y,j),L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ie=0,et=H.length;Ie<et;Ie++){const it=H[Ie],Dt=it.object,Rt=it.geometry,nt=it.material,Ne=it.group;if(nt.side===ht&&Dt.layers.test(j.layers)){const Ht=nt.side;nt.side=nn,nt.needsUpdate=!0,Pa(Dt,Y,j,Rt,nt,Ne),nt.side=Ht,nt.needsUpdate=!0,Ve=!0}}Ve===!0&&(L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe))}x.setRenderTarget(be),x.setClearColor(D,I),Ye!==void 0&&(j.viewport=Ye),x.toneMapping=Ce}function Ci(P,H,Y){const j=H.isScene===!0?H.overrideMaterial:null;for(let k=0,fe=P.length;k<fe;k++){const _e=P[k],be=_e.object,Ce=_e.geometry,Ye=_e.group;let Ve=_e.material;Ve.allowOverride===!0&&j!==null&&(Ve=j),be.layers.test(Y.layers)&&Pa(be,H,Y,Ce,Ve,Ye)}}function Pa(P,H,Y,j,k,fe){P.onBeforeRender(x,H,Y,j,k,fe),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),k.onBeforeRender(x,H,Y,j,P,fe),k.transparent===!0&&k.side===ht&&k.forceSinglePass===!1?(k.side=nn,k.needsUpdate=!0,x.renderBufferDirect(Y,H,j,k,P,fe),k.side=jo,k.needsUpdate=!0,x.renderBufferDirect(Y,H,j,k,P,fe),k.side=ht):x.renderBufferDirect(Y,H,j,k,P,fe),P.onAfterRender(x,H,Y,j,k,fe)}function yi(P,H,Y){H.isScene!==!0&&(H=Xe);const j=Pe.get(P),k=h.state.lights,fe=h.state.shadowsArray,_e=k.state.version,be=we.getParameters(P,k.state,fe,H,Y),Ce=we.getProgramCacheKey(be);let Ye=j.programs;j.environment=P.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(P.isMeshStandardMaterial?W:C).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Ye===void 0&&(P.addEventListener("dispose",qe),Ye=new Map,j.programs=Ye);let Ve=Ye.get(Ce);if(Ve!==void 0){if(j.currentProgram===Ve&&j.lightsStateVersion===_e)return Ua(P,be),Ve}else be.uniforms=we.getUniforms(P),P.onBeforeCompile(be,x),Ve=we.acquireProgram(be,Ce),Ye.set(Ce,Ve),j.uniforms=be.uniforms;const Ie=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ie.clippingPlanes=Q.uniform),Ua(P,be),j.needsLights=Tl(P),j.lightsStateVersion=_e,j.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=Ve,j.uniformsList=null,Ve}function La(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=Xi.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Ua(P,H){const Y=Pe.get(P);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function El(P,H,Y,j,k){H.isScene!==!0&&(H=Xe),L.resetTextureUnits();const fe=H.fog,_e=j.isMeshStandardMaterial?H.environment:null,be=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:rn,Ce=(j.isMeshStandardMaterial?W:C).get(j.envMap||_e),Ye=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ve=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ie=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,it=!!Y.morphAttributes.color;let Dt=oo;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Dt=x.toneMapping);const Rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nt=Rt!==void 0?Rt.length:0,Ne=Pe.get(j),Ht=h.state.lights;if(ee===!0&&(ae===!0||P!==M)){const Xt=P===M&&j.id===S;Q.setState(j,P,Xt)}let rt=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ht.state.version||Ne.outputColorSpace!==be||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==Ce||j.fog===!0&&Ne.fog!==fe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Q.numPlanes||Ne.numIntersection!==Q.numIntersection)||Ne.vertexAlphas!==Ye||Ne.vertexTangents!==Ve||Ne.morphTargets!==Ie||Ne.morphNormals!==et||Ne.morphColors!==it||Ne.toneMapping!==Dt||Ne.morphTargetsCount!==nt)&&(rt=!0):(rt=!0,Ne.__version=j.version);let vn=Ne.currentProgram;rt===!0&&(vn=yi(j,H,k));let Do=!1,Zt=!1,oi=!1;const Mt=vn.getUniforms(),an=Ne.uniforms;if(ye.useProgram(vn.program)&&(Do=!0,Zt=!0,oi=!0),j.id!==S&&(S=j.id,Zt=!0),Do||M!==P){ye.buffers.depth.getReversed()?(oe.copy(P.projectionMatrix),Pl(oe),Ll(oe),Mt.setValue(N,"projectionMatrix",oe)):Mt.setValue(N,"projectionMatrix",P.projectionMatrix),Mt.setValue(N,"viewMatrix",P.matrixWorldInverse);const jt=Mt.map.cameraPosition;jt!==void 0&&jt.setValue(N,J.setFromMatrixPosition(P.matrixWorld)),ke.logarithmicDepthBuffer&&Mt.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Mt.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Zt=!0,oi=!0)}if(k.isSkinnedMesh){Mt.setOptional(N,k,"bindMatrix"),Mt.setOptional(N,k,"bindMatrixInverse");const Xt=k.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Mt.setValue(N,"boneTexture",Xt.boneTexture,L))}k.isBatchedMesh&&(Mt.setOptional(N,k,"batchingTexture"),Mt.setValue(N,"batchingTexture",k._matricesTexture,L),Mt.setOptional(N,k,"batchingIdTexture"),Mt.setValue(N,"batchingIdTexture",k._indirectTexture,L),Mt.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&Mt.setValue(N,"batchingColorTexture",k._colorsTexture,L));const sn=Y.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ce.update(k,Y,vn),(Zt||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,Mt.setValue(N,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(an.envMap.value=Ce,an.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(an.envMapIntensity.value=H.environmentIntensity),Zt&&(Mt.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ne.needsLights&&bl(an,oi),fe&&j.fog===!0&&z.refreshFogUniforms(an,fe),z.refreshMaterialUniforms(an,j,F,B,h.state.transmissionRenderTarget[P.id]),Xi.upload(N,La(Ne),an,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Xi.upload(N,La(Ne),an,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Mt.setValue(N,"center",k.center),Mt.setValue(N,"modelViewMatrix",k.modelViewMatrix),Mt.setValue(N,"normalMatrix",k.normalMatrix),Mt.setValue(N,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Xt=j.uniformsGroups;for(let jt=0,mr=Xt.length;jt<mr;jt++){const so=Xt[jt];G.update(so,vn),G.bind(so,vn)}}return vn}function bl(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Tl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,H,Y){const j=Pe.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Pe.get(P.texture).__webglTexture=H,Pe.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){const Y=Pe.get(P);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const Al=N.createFramebuffer();this.setRenderTarget=function(P,H=0,Y=0){R=P,T=H,E=Y;let j=!0,k=null,fe=!1,_e=!1;if(P){const Ce=Pe.get(P);if(Ce.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Ce.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Ce.__hasExternalTextures)L.rebindTextures(P,Pe.get(P.texture).__webglTexture,Pe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ie=P.depthTexture;if(Ce.__boundDepthTexture!==Ie){if(Ie!==null&&Pe.has(Ie)&&(P.width!==Ie.image.width||P.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const Ye=P.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(_e=!0);const Ve=Pe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?k=Ve[H][Y]:k=Ve[H],fe=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?k=Pe.get(P).__webglMultisampledFramebuffer:Array.isArray(Ve)?k=Ve[Y]:k=Ve,w.copy(P.viewport),y.copy(P.scissor),U=P.scissorTest}else w.copy(re).multiplyScalar(F).floor(),y.copy(le).multiplyScalar(F).floor(),U=ue;if(Y!==0&&(k=Al),ye.bindFramebuffer(N.FRAMEBUFFER,k)&&j&&ye.drawBuffers(P,k),ye.viewport(w),ye.scissor(y),ye.setScissorTest(U),fe){const Ce=Pe.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ce.__webglTexture,Y)}else if(_e){const Ce=Pe.get(P.texture),Ye=H;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,Y,Ye)}else if(P!==null&&Y!==0){const Ce=Pe.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(P,H,Y,j,k,fe,_e){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){ye.bindFramebuffer(N.FRAMEBUFFER,be);try{const Ce=P.texture,Ye=Ce.format,Ve=Ce.type;if(!ke.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-j&&Y>=0&&Y<=P.height-k&&N.readPixels(H,Y,j,k,He.convert(Ye),He.convert(Ve),fe)}finally{const Ce=R!==null?Pe.get(R).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(P,H,Y,j,k,fe,_e){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be)if(H>=0&&H<=P.width-j&&Y>=0&&Y<=P.height-k){ye.bindFramebuffer(N.FRAMEBUFFER,be);const Ce=P.texture,Ye=Ce.format,Ve=Ce.type;if(!ke.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(H,Y,j,k,He.convert(Ye),He.convert(Ve),0);const et=R!==null?Pe.get(R).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,et);const it=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ul(N,it,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.deleteBuffer(Ie),N.deleteSync(it),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,Y=0){const j=Math.pow(2,-Y),k=Math.floor(P.image.width*j),fe=Math.floor(P.image.height*j),_e=H!==null?H.x:0,be=H!==null?H.y:0;L.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,_e,be,k,fe),ye.unbindTexture()};const Rl=N.createFramebuffer(),wl=N.createFramebuffer();this.copyTextureToTexture=function(P,H,Y=null,j=null,k=0,fe=null){fe===null&&(k!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=k,k=0):fe=0);let _e,be,Ce,Ye,Ve,Ie,et,it,Dt;const Rt=P.isCompressedTexture?P.mipmaps[fe]:P.image;if(Y!==null)_e=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Ye=Y.min.x,Ve=Y.min.y,Ie=Y.isBox3?Y.min.z:0;else{const sn=Math.pow(2,-k);_e=Math.floor(Rt.width*sn),be=Math.floor(Rt.height*sn),P.isDataArrayTexture?Ce=Rt.depth:P.isData3DTexture?Ce=Math.floor(Rt.depth*sn):Ce=1,Ye=0,Ve=0,Ie=0}j!==null?(et=j.x,it=j.y,Dt=j.z):(et=0,it=0,Dt=0);const nt=He.convert(H.format),Ne=He.convert(H.type);let Ht;H.isData3DTexture?(L.setTexture3D(H,0),Ht=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Ht=N.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Ht=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const rt=N.getParameter(N.UNPACK_ROW_LENGTH),vn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Do=N.getParameter(N.UNPACK_SKIP_PIXELS),Zt=N.getParameter(N.UNPACK_SKIP_ROWS),oi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ye),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ie);const Mt=P.isDataArrayTexture||P.isData3DTexture,an=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){const sn=Pe.get(P),Xt=Pe.get(H),jt=Pe.get(sn.__renderTarget),mr=Pe.get(Xt.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,jt.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let so=0;so<Ce;so++)Mt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,k,Ie+so),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.get(H).__webglTexture,fe,Dt+so)),N.blitFramebuffer(Ye,Ve,_e,be,et,it,_e,be,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||P.isRenderTargetTexture||Pe.has(P)){const sn=Pe.get(P),Xt=Pe.get(H);ye.bindFramebuffer(N.READ_FRAMEBUFFER,Rl),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,wl);for(let jt=0;jt<Ce;jt++)Mt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,k,Ie+jt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,k),an?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.__webglTexture,fe,Dt+jt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xt.__webglTexture,fe),k!==0?N.blitFramebuffer(Ye,Ve,_e,be,et,it,_e,be,N.COLOR_BUFFER_BIT,N.NEAREST):an?N.copyTexSubImage3D(Ht,fe,et,it,Dt+jt,Ye,Ve,_e,be):N.copyTexSubImage2D(Ht,fe,et,it,Ye,Ve,_e,be);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else an?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ht,fe,et,it,Dt,_e,be,Ce,nt,Ne,Rt.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Ht,fe,et,it,Dt,_e,be,Ce,nt,Rt.data):N.texSubImage3D(Ht,fe,et,it,Dt,_e,be,Ce,nt,Ne,Rt):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,et,it,_e,be,nt,Ne,Rt.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,et,it,Rt.width,Rt.height,nt,Rt.data):N.texSubImage2D(N.TEXTURE_2D,fe,et,it,_e,be,nt,Ne,Rt);N.pixelStorei(N.UNPACK_ROW_LENGTH,rt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Do),N.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,oi),fe===0&&H.generateMipmaps&&N.generateMipmap(Ht),ye.unbindTexture()},this.copyTextureToTexture3D=function(P,H,Y=null,j=null,k=0){return ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,H,Y,j,k)},this.initRenderTarget=function(P){Pe.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),ye.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,ye.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(n),t.unpackColorSpace=yt._getUnpackColorSpace()}}let Ki=71979;function No(e){Ki=e}function V(e=0,n=1){return Ki=Math.imul(Ki,1664525)+1013904223>>>0,e+(n-e)*Ki/4294967296}const Kt=e=>e[Math.floor(V(0,e.length))],De=Math.PI,dn=De*2,We=Math.sin,ze=Math.cos;function Pn(e,n,t){const o=document.createElement("canvas");o.width=e,o.height=n;const i=o.getContext("2d");t(i,e,n);const r=new Bc(o);return r.colorSpace=ro,r.anisotropy=4,r}const wh=new Oc,ol=[],il=[];function Vt(e){let n;ol.push(new Promise(o=>n=o));const t=wh.load("./../assets/"+e+".webp",n,void 0,()=>{il.push(e);const o=document.createElement("canvas");o.width=o.height=1;const i=o.getContext("2d");i.fillStyle="#ccc",i.fillRect(0,0,1,1),t.image=o,t.needsUpdate=!0,n()});return t.colorSpace=ro,t.anisotropy=4,t.wrapS=t.wrapT=Ti,t}const tt={};function Ut(e,n={},t=!1){const o=t?It:Mo;return tt[e]=new o({side:ht,vertexColors:!0,...n})}Ut("solid");Ut("cement",{map:Vt("beton")});Ut("litter",{map:Vt("serasah")});const rl=Vt("pematang");rl.anisotropy=1;Ut("verge",{map:rl,alphaTest:.46},!0);Ut("teras",{map:Vt("teras")});for(const[e,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const t=e==="meadow"?tt.fronds.map:Vt(n);t.anisotropy=1,Ut(e,{map:t,alphaTest:e==="meadow"?.72:.52},e==="meadow")}function io(e,n,t,o,i,r,a,s="#fff"){const c=a%2*.5,f=a<2?.5:0,u=c+.006,l=c+.494,d=f+.006,m=f+.494;e.face([n-i/2,t,o],[n+i/2,t,o],[n+i/2,t+r,o],[n-i/2,t+r,o],s,a===1?"windows":"teras",null,[[u,d],[l,d],[l,m],[u,m]])}function Et(e,n,t,o,i,r,a=!1,s=[1.14,1.12,1.1]){const c=Math.max(1,Math.round(i/(a?1.44:3.3))),f=a?0:.5;for(let u=0;u<c;u++){const l=n+i*(u/c-.5),d=l+i/c,m=f+(u%2?.494:.006),g=f+(u%2?.006:.494),_=.006+Math.min(.488,r*(a?.32:.135)),p=Ae(s,.61);e.face([l,t,o],[d,t,o],[d,t+r,o],[l,t+r,o],[p,p,s,s],"teras",null,[[m,.006],[g,.006],[g,_],[m,_]])}}Ut("leaf");Ut("vehicle");Ut("grass",{map:Vt("grass_ground")});Ut("windows",{map:tt.teras.map,emissiveMap:tt.teras.map});Ut("bulbs",{},!0);Ut("pools",{map:Pn(96,96,(e,n,t)=>{const o=e.createRadialGradient(48,48,1,48,48,48);o.addColorStop(0,"rgba(255,191,110,.73)"),o.addColorStop(.44,"rgba(255,159,76,.36)"),o.addColorStop(1,"rgba(254,171,78,0)"),e.fillStyle=o,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1,blending:or,opacity:0},!0);const al=Vt("worn_asphalt_nor_gl"),sl=Vt("worn_asphalt_rough");al.colorSpace=sl.colorSpace=xo;const Tn={sheet:{value:null},mirrorProjection:{value:new Cn},reflection:{value:0},water:{value:0},rainClock:{value:new Ot},haze:{value:new Te},aggregate:{value:Vt("worn_asphalt")}},cl=tt.asphalt=new ti({map:Vt("aerial_asphalt_01"),normalMap:al,normalScale:new Ot(.52,.52),roughnessMap:sl,roughness:1,vertexColors:!0,side:ht});cl.map.anisotropy=8;cl.onBeforeCompile=e=>{Object.assign(e.uniforms,Tn),e.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
`+e.vertexShader.replace("#include <project_vertex>",`
 #include <project_vertex>
 mirrorCoord=mirrorProjection*modelMatrix*vec4(transformed,1.);
 `),e.fragmentShader=`
 varying vec4 mirrorCoord;
 uniform sampler2D sheet;
 uniform float reflection;
 uniform sampler2D aggregate;
 uniform float water;
 uniform vec2 rainClock;
 uniform vec3 haze;
 float grit(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float patchAt(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(grit(i),grit(i+vec2(1,0)),f.x),mix(grit(i+vec2(0,1)),grit(i+1.),f.x),f.y);
 }
 `+e.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 vec2 p=vMapUv;
 vec3 worn=texture2D(aggregate,p*1.73+vec2(.37,.05)).rgb;
 float stone=dot(worn, vec3(.24,.66,.10));
 float noiseField=patchAt(p*vec2(4.,1.8))*.6+patchAt(p*vec2(11.,6.))*.26+patchAt(p*58.)*.14;
 float puddle=water*smoothstep(.435,.64,noiseField-.092*stone);
 float tone=dot(diffuseColor.rgb, vec3(.22,.68,.10));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(tone*1.073,tone,tone*.898),.54);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.203,.178,.146)*vColor.rgb,.47);
 diffuseColor.rgb*=clamp(.77+stone*2.3+noiseField*.23,.74,1.41)*(1.-water*.38-puddle*.21);
 `).replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.105,puddle);
 `).replace("#include <normal_fragment_maps>",`
 #include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,puddle*.90));
 `).replace("#include <opaque_fragment>",`
 float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 if(water>.01){
   vec3 reflected=haze*.67;
   if(reflection>.0 && mirrorCoord.w>.01){
     vec2 uv=mirrorCoord.xy/mirrorCoord.w*.5+.5;
     float horizon=smoothstep(.0,.055,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
     vec2 wave=(normal.xy-nonPerturbedNormal.xy)*.043+vec2(stone-.05,noiseField-.5)*vec2(.016,.021);
     vec3 mirrored=texture2D(sheet,clamp(uv+wave,.002,.998)).rgb;
     reflected=mix(reflected,mirrored,reflection*horizon);
   }
   // Small wave fronts on wet asphalt follow the surface UVs, not the screen.
   if(rainClock.y>.001 && puddle>.18 && length(vViewPosition)<19.){
     vec2 cell=p*vec2(28.,32.);
     float seed=grit(floor(cell)+.369);
     float age=fract(rainClock.x*2.85+seed*16.);
     vec2 drop=fract(cell)-.5+vec2(.18-seed*.36,.15-fract(seed*5.)*.3);
     float ring=length(drop)-age*(.202+.145*seed);
     float wavelet=(1.-smoothstep(.006,.035+fwidth(ring),abs(ring)))*(1.-age);
     reflected+=(vec3(.061,.081,.099)+.31*reflected)*rainClock.y*wavelet*step(seed,.62);
   }
   float amount=(.12+.82*fres)*(.85*puddle+.14*water);
   outgoingLight=mix(outgoingLight,reflected,amount);
 }
 #include <opaque_fragment>
 `)};function Ma(e,n,t,o=5.86){e.bulb(n,o,t,.264,.076,.145,"#fff7d6","bulbs",0),e.face([n-4.9,.061,t+5.4],[n+4.9,.061,t+5.4],[n+4.9,.061,t-5.4],[n-4.9,.061,t-5.4],"#fff","pools"),Sa.push([...e.xz(n,t),o])}const Sa=[];Ut("gravel",{map:Vt("brown_mud_dry")});Ut("roof",{map:Vt("roof_tiles")});Ut("palm",{map:Vt("palm_tree_bark")});Ut("shadow",{map:Pn(128,128,(e,n,t)=>{const o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#1b1720b0"),o.addColorStop(.55,"#1b17204a"),o.addColorStop(1,"#1b172000"),e.fillStyle=o,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1},!0);const Lr=new Map;function Ae(e,n=1){if(typeof e!="string")return n===1?e:e.map(o=>o*n);Lr.has(e)||Lr.set(e,new Te(e).toArray());const t=Lr.get(e);return n===1?t:[t[0]*n,t[1]*n,t[2]*n]}const xi=new ei,Ch=new Fc(1,0),yh=new Fc(1,1),Ph=(()=>{const e=xi.attributes.position,n=xi.attributes.normal,t=Array.from(xi.index.array),o=[],i=[];for(let a=0;a<24;a++){const s=new Se().fromBufferAttribute(e,a),c=new Se().fromBufferAttribute(n,a),f=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(i[f]??=[]).push(a),o.push(s.multiplyScalar(.82).addScaledVector(c,.09))}function r(a,s,c){const f=o[a],u=o[s].clone().sub(f),l=o[c].clone().sub(f);u.cross(l).dot(f)<0?t.push(a,c,s):t.push(a,s,c)}for(let a=0;a<8;a++){r(...i[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const c=m=>i[m].filter(g=>!n.getComponent(g,s)),[f,u]=c(a),[l,d]=c(a|1<<s);r(f,u,d),r(f,d,l)}}return t})(),To=[],Mi=new Map;function fo(e){for(const[n,t]of Mi){const o=new Yt;o.setAttribute("position",new wn(t.v,3)),o.setAttribute("color",new wn(t.col,3)),o.setAttribute("uv",new wn(t.uv,2)),o.setIndex(t.i),o.computeVertexNormals(),o.computeBoundingSphere();const i=new st(o,tt[t.name]);i.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(t.name),i.receiveShadow=!0,i.name=t.name,i.matrixAutoUpdate=!1,e.add(i),To.push([i,t.name]),Mi.delete(n)}}function si(e,n,t){const o=e==="verge"||e==="litter"?23:e==="far"?999:Math.abs(n)>125||Math.abs(t)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(e)?21:73,i=e+Math.floor(n/o+.5)+"_"+Math.floor(t/o+.5);return Mi.has(i)||Mi.set(i,{name:e,v:[],col:[],uv:[],i:[]}),Mi.get(i)}class $e{constructor(n=0,t=0,o=0){this.x=n,this.z=t,this.yaw=o,this.c=ze(o),this.s=We(o)}xz(n,t){return[this.x+n*this.c+t*this.s,this.z+t*this.c-n*this.s]}at(n,t,o=0){const i=new $e(...this.xz(n,t),this.yaw+o);return i.level=this.level,i}levelHouse(n,t,o){this.level=mt(this.x,this.z);for(const i of[-1,1])for(const r of[-1,1])this.level=Math.max(this.level,mt(...this.xz(i*n/2,r*t/2))-o+.16)}block(n,t,o,i,r=4){zf(...this.xz(n,t),o,i,this.yaw,r)}vertex(n,t,o,i,r,a,s){const c=this.x+t*this.c+i*this.s,f=this.z+i*this.c-t*this.s,u=this.level!==void 0&&!["shadow","gravel"].includes(n.name),l=u&&o>.009?this.level:mt(c,f)-(u?.07:0);n.v.push(c,o+l,f),n.col.push(r[0],r[1],r[2]),n.uv.push(a,s)}face(n,t,o,i,r,a="solid",s=[1,1],c){const f=si(a,...this.xz(n[0],n[2])),u=f.v.length/3,[l,d]=s||[1,1],m=c||[[0,0],[l,0],[l,d],[0,d]],g=Array.isArray(r)&&typeof r[0]!="number",_=i?[n,t,o,i]:[n,t,o];for(let p=0;p<_.length;p++){const h=_[p];this.vertex(f,h[0],h[1],h[2],Ae(g?r[p]:r),m[p][0],m[p][1])}f.i.push(u,u+1,u+2),i&&f.i.push(u,u+2,u+3)}plane(n,t,o,i,r,a,s="solid",c){this.face([n-i/2,t-r/2,o],[n+i/2,t-r/2,o],[n+i/2,t+r/2,o],[n-i/2,t+r/2,o],a,s,c)}ground(n,t,o,i,r,a="solid",s=.012,c=1){this.face([n-o/2,s,t+i/2],[n+o/2,s,t+i/2],[n+o/2,s,t-i/2],[n-o/2,s,t-i/2],r,a,[o/c,i/c])}ao(n,t,o,i,r=.038){this.ground(n,t,o,i,"#ffffff","shadow",r,1),si("shadow",...this.xz(n-o/2,t+i/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,t,o,i,r,a,s,c="solid",f=1){const u=si(c,...this.xz(n,o)),l=u.v.length/3,d=xi.attributes,m=Math.min(i,r,a),g=Math.abs(this.x)<132&&Math.abs(this.z)<142,_=m>.018&&(g||m>.19&&Math.abs(this.x)<88)?Math.min(.22*m,m>.58?.065:.032):0,p=Ae(s),h=Ae(p,t<=r*.52?.64:.91);for(let b=0;b<24;b++){const v=d.position.getX(b),x=d.position.getY(b),A=d.position.getZ(b);this.vertex(u,n+v*(i-(b<8?0:2*_)),t+x*(r-(b>=8&&b<16?0:2*_)),o+A*(a-(b>=16?0:2*_)),x<0?h:p,d.uv.getX(b)*(b<8?a:i)/f,d.uv.getY(b)*(b>=8&&b<16?a:r)/f)}for(const b of _?Ph:xi.index.array)u.i.push(l+b)}bulb(n,t,o,i,r,a,s,c="leaf",f=.08){const u=si(c,...this.xz(n,o)),l=(Math.max(i,r,a)>.067&&Math.hypot(this.x+n,this.z+o)<102?yh:Ch).attributes.position,d=u.v.length/3,m=Ae(s),g=V(-1,1);for(let _=0;_<l.count;_++){const p=l.getX(_),h=l.getY(_),b=l.getZ(_),v=1+f*We(21*p-56*h+93*b+5*g);this.vertex(u,n+p*i*v,t+h*r*v,o+b*a*v,Ae(m,.87+.28*h+.06*v),p,h),u.i.push(d+_)}}rod(n,t,o,i,r,a=6,s="solid",c=1){a>=5&&Math.max(o,i)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(o,i)>.085?14:10));const f=new Se(t[0]-n[0],t[1]-n[1],t[2]-n[2]).normalize(),u=new Se(Math.abs(f.x)<.8?1:0,Math.abs(f.x)<.8?0:1,0).cross(f).normalize(),l=new Se().crossVectors(f,u),d=si(s,...this.xz(n[0],n[2])),m=d.v.length/3,g=Ae(r),_=Ae(g,.86);for(let p=0;p<=a;p++){const h=ze(dn*p/a),b=We(dn*p/a),v=h*u.x+b*l.x,x=h*u.y+b*l.y,A=h*u.z+b*l.z;this.vertex(d,n[0]+v*o,n[1]+x*o,n[2]+A*o,_,p/a,0),this.vertex(d,t[0]+v*i,t[1]+x*i,t[2]+A*i,g,p/a,c);let T=m+p*2;p<a&&d.i.push(T,T+2,T+1,T+2,T+3,T+1)}}post(n,t,o,i,r,a=7,s="solid"){this.rod([n,0,t],[n,i,t],o,o*.88,r,a,s,Math.max(i/3,1))}}const Oe=new $e;function Lh(e,n,t,o,i=3,r=null){const a=Pn(1024,Math.round(1024/i),(s,c,f)=>{s.fillStyle=t,s.fillRect(0,0,c,f),s.strokeStyle=o,s.lineWidth=5,s.strokeRect(12,12,c-24,f-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=o;for(const[u,l,d,m]of n)s.fillStyle=m||o,s.font="bold "+Math.round(f*d)+"px sans-serif",s.fillText(u,c/2,f*l,c*.91);r&&r(s,c,f)});return Ut(e,{map:a}),e}function Uh(e=!1){const{half:n,heights:t,step:o}=Wi.overview,i=n*2+1,r=e?3072.88:Wi.east,a=e?18489.18:Wi.north,s=[],c=[],f=[],u=[],l=new Te;for(let g=0;g<i;g++)for(let _=0;_<i;_++){const p=g*i+_,h=r+(_-n)*o,b=(g-n)*o-a,v=Math.hypot(h,b),x=405-153*g/i,A=Math.max(-.45,Math.min(.5,((t[p+1]||t[p])-(t[p-1]||t[p]))/197)),T=Math.max(0,Math.min(1,(t[p]-350)/500,(n-Math.abs(_-n))/9,(i-1-g)/7)),E=Math.max(0,t[p]-(e?125:232))*x/v;s.push(h*x/v,E*(e?1.88:1.44)*T-5*(1-T),b*x/v),l.set(t[p]>2970?"#777b88":"#325566").multiplyScalar(.96+A),l.lerp(new Te("#bfd8ea"),.1+.15*(1-g/i)+.11*(1-T)),l.lerp(new Te("#c7e0ee"),Math.pow(1-Math.min(1,E*T/68),2)),c.push(l.r,l.g,l.b),u.push(_/i,g/i),_*g&&f.push(p-i-1,p-1,p,p-i-1,p,p-i)}const d=new Yt;for(const[g,_,p]of[["position",s,3],["color",c,3],["uv",u,2]])d.setAttribute(g,new wn(_,p));d.setIndex(f),d.computeVertexNormals();const m=new st(d,new It({vertexColors:!0,fog:!1,side:ht}));return m.name="Gunung Slamet • GLO-30",m.renderOrder=-3,m}const{cos:Pt,sin:gt,PI:Qn}=Math,uo=2*Qn,_t=(e,n=1)=>new Te(e).multiplyScalar(n).toArray(),xn=(e,n,t=1)=>e.map((o,i)=>o+n[i]*t),Dh=(e,n,t)=>e.map((o,i)=>pi(o,n[i],t));function Ih(e,n=!1){const t=Wf(e),o=new Map,i=[];let r=e?5214:2629;const a=(x=0,A=1)=>x+(A-x)*((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296);function s(x,A){const T=x+A;return o.has(T)||o.set(T,{name:x,part:A,p:[],c:[],u:[],ix:[]}),o.get(T)}function c(x,A,T,E,R){return x.p.push(...A),x.c.push(...T),x.u.push(E,R),x.p.length/3-1}function f(x,A,T,E,R,S,M=[0,0,1,1],w=S){const[y,U,D,I]=M,O=c(x,A,S,y,U);c(x,T,S,D,U),c(x,E,w,D,I),c(x,R,w,y,I),x.ix.push(O,O+1,O+2,O,O+2,O+3)}function u(x,A,T,E){for(let R=0;R<T.length;R++)for(let S=0;S<A.length;S++){const M=E(A[S],T[R],S,R),w=c(x,...M),y=A.length;S*R&&x.ix.push(w-y-1,w-1,w,w-y-1,w,w-y)}}const l=(x,A,T)=>Array.from({length:T+1},(E,R)=>pi(x,A,R/T));function d(x,A,T,E,R,S="palm"){const M=new Se(...A).sub(new Se(...x)),w=M.length();M.normalize();const y=new Se(0,0,1);Math.abs(M.z)>.9&&y.set(1,0,0),y.cross(M).normalize();const U=M.clone().cross(y);function D(O){return y.clone().multiplyScalar(Pt(O)).addScaledVector(U,gt(O)).toArray()}const I=s(S,"Struktur");for(let O=0;O<7;O++){const B=D(O*uo/7),F=D((O+1)*uo/7);f(I,xn(x,B,T),xn(x,F,T),xn(A,F,E),xn(A,B,E),R,[O/7,0,(O+1)/7,w*.5])}}function m(x,A,T,E,R,S=!1,M=!1){const w=s("lava",S?"Bongkah":"Andesit"),y=a(0,uo),U=a(.55,1.12),D=M?14:E>.54?9:5,I=M?8:E>.54?6:3,O=a(.42,1.29),B=_t(e?"#928e88":"#8d8383",O),F=a(-.27,.27),K=l(0,1,I),ie=l(0,uo,D);if(u(w,ie,K,(re,le)=>{const ue=.9+.095*gt(3*re+y)+.102*Pt(2*re-3*le+y)+.05*gt(5*re+le*2),X=Math.pow(Math.max(0,gt(le*Qn)),.41+.2*Pt(y))*E*ue,ee=Pt(re)*X+F*E*le,ae=gt(re)*X*U,oe=A+R*(-Pt(Qn*le)+.18*gt(re*2+y)*gt(le*Qn)+.085*Pt(re*4-y)*gt(le*Qn)+.17*F),Re=S?pi(.31,1,bn((oe-ri(T)-.1)/.24,0,1)):.62+.44*le;return[[x+ee*Pt(y)-ae*gt(y),oe,T+ee*gt(y)+ae*Pt(y)],B.map(J=>J*Re*ue),re*E*.36,le*R*.83]}),S&&E>.56){const re=s("froth","Buih");u(re,l(0,uo,16),[.58,1,1.23],(le,ue)=>{const X=E*ue*(.95+.136*Pt(3*le+y)),ee=x+Pt(le)*X,ae=T+gt(le)*X*U+.26*E;return[[ee,ri(ae)+.049,ae],_t("#def5ee",ue===1?.94:.055),le*E,ue]})}}function g(x,A,T,E,R,S=E,M=1,w=a(0,Qn)){const y=s("fronds",E>3?"Tajuk":"Semak");!e&&R<4&&(R=R===2?1:2),e||(S=Math.min(S,Math.max(1,Math.abs(x-zn(T))*1.25-1.36)));const U=R>=4?3:R===0&&e?0:1,D=U%2*.5,I=U<2?.5:0;for(let O=0;O<2;O++){const B=w+Qn*O/2,F=S*.5*Pt(B),K=S*.5*gt(B);f(y,[x-F,A,T-K],[x+F,A,T+K],[x+F,A+E,T+K],[x-F,A+E,T-K],_t("#cacfc3",M*.64),[D+.003,I+.005,D+.494,I+.495],_t("#fffef8",M*1.13))}}function _(x,A,T,E,R){const S=s("leaf","Rumpun"),M=R?"#c8a169":"#8fa345";for(let w=0;w<7;w++){const y=a(0,uo),U=Pt(y),D=gt(y),I=E*.036,O=E*a(.25,.87),B=x+.19*E*U,F=T+.19*E*D,K=c(S,[B+I*D,A,F-I*U],_t("#453d24"),0,0);c(S,[B-I*D,A,F+I*U],_t("#51442d"),0,1),c(S,[B+O*U,A+E*a(.45,1.23),F+O*D],_t(M,a(.78,1.42)),1,1),S.ix.push(K,K+1,K+2)}}const p=s("upland","Lereng"),h=s("earth","Jalur");if(e){u(s("current","Arus"),l(-1,1,38),l(-392,186,289),(A,T)=>{const E=Sn(T)+A*(Jn(T)+.84);return[[E,ri(T),T],_t("#377572",1+.44*A*A+.12*Pt(T*.5+A*4)),E,T]});for(const A of[-1,1]){u(p,l(-1.1,76,54),l(-392,186,395),(T,E)=>{const R=Sn(E)+A*(Jn(E)+T),S=Hn(R,E);return[[R,S,E],_t(T<2?"#95867a":"#80a443",a(.53,1.12)),R/4,E/4]});for(let T=0;T<760;T++){const E=a(-350,130),R=a(1,42),S=Sn(E)+A*(Jn(E)+R);if(Math.abs(S-cn(E))<2.15||Math.abs(E)<2.4||n&&A<0&&(E<-220&&E>-321||S<-22&&Math.abs(E)<6))continue;const M=Hn(S,E),w=a();if(R<5||w<.26){g(S,M-.21,E,a(.93,3.1),a()>.16?5:6);continue}const y=a(5.7,14.6)*Math.min(1,.44+R/14),U=Math.abs(S-cn(E))<8.4;g(S,M-.57,E,y,U?2:[0,1,2,2,3][T%5],Math.min(y*a(.66,1),1.45*Math.abs(S-cn(E))-1.8),a(.63,.98)),T%2===0&&d([S,M-.3,E],[S+.067,M+y*.58,E],.12,.06,_t("#957452"))}for(let T=0;T<790;T++){const E=a(-272,97),R=Sn(E)+A*(Jn(E)+a(-.12,2.11));Math.abs(R-cn(E))>1.42&&_(R,Hn(R,E)-.06,E,a(.22,.84),!1)}}for(const[A,T,E]of[[-9,-1,10],[-22,1,11.3],[-46,-1,13.5],[-37,1,9.6],[-74,-1,11],[-109,1,13],[-135,-1,11],[-165,1,12],[-204,-1,13]]){const R=Sn(A)+T*(Jn(A)+2.15),S=Hn(R,A),M=[R-1.26*T,S+E,A+.5];d([R,S-.4,A],M,.192,.087,_t("#fff0c9"));const w=s("leaf","Palem");for(let y=0;y<18;y++){const U=y*2.4,D=a(2.1,4.35),I=_t(y>14?"#97864e":"#729331",a(.63,1.28)),O=B=>xn(M,[D*B*Pt(U),D*B*(1.7-y/18)-D*B*B*1.15,D*B*gt(U)]);for(let B=0;B<16;B++){const F=O(B/16),K=O((B+1)/16);for(const ie of[-1,1]){const re=(.12+.6*gt(Qn*B/16))*ie,le=[-re*gt(U)+.35*Pt(U),-.36*Math.abs(re),re*Pt(U)+.35*gt(U)];f(w,F,K,xn(K,le,.88),xn(F,le),I,[0,0,1,1],I.map(ue=>ue*.6))}}}}for(let A=0;A<440;A++){const T=a(-316,98),E=a(-.99,.99),R=Sn(T)+E*Jn(T),S=a(.38,2.23);Math.abs(T)<4||Math.abs(R-cn(T))<S+1.1||m(R,ri(T)-S*.14,T,S,S*a(.51,1.05),!0,S>1.26)}for(const[A,T,E]of[[-5,-10,3],[7,-15,2.7],[1,-22,2.55],[-9,-29,2.1],[8,-45,3.1],[-6,-74,3.9],[4,-91,3.2],[-10,-115,3.1],[1,-163,3.9]])m(Sn(T)+A,ri(T)-.31,T,E,.76*E,!0,!0);const x=s("palm","Jembatan");for(let A=-90;A<91;A++){const T=A*.271;f(x,[T,2.85,1.46],[T+.268,2.85,1.46],[T+.268,2.85,-1.46],[T,2.85,-1.46],_t("#dfbd95",a(.55,1.36)),[0,0,.74,2.5])}for(const A of[-1,1]){const T=_t("#e3c291");for(let E=-24;E<=24;E+=3)A<0&&E>=-21&&E<=-18||(d([E,2.51,A*1.32],[E,3.86,A*1.32],.086,.077,T),E%12===0&&d([E,-.7,A*1.21],[E,2.85,A*1.21],.23,.19,T));for(const E of[2.74,3.28,3.8]){const R=E<3?.165:E<3.4?.031:.067;d([A<0&&E>3?-20.84:-24,E,A*1.32],[24,E,A*1.32],R,R,T),A<0&&E>3&&d([-24,E,-1.32],[-23.74,E,-1.32],R,R,T)}}u(h,[-1.15,0,1.15],l(-1.29,-12.6,36),(A,T)=>{const E=cn(T)+A,R=pi(2.85,Hn(cn(T),T),bn(-T/12,0,1));return[[E,R+.072,T],_t("#e0bb8a"),A/2,T/3]});for(let A=0;A<2;A++)for(const T of[.09,.87]){const E=A?1:-1;for(let R=1;R<=11;R++){const S=M=>[cn(-M)+E*1.14,pi(2.85,Hn(cn(-M),-M),M/12)+T,-M];d(S(R),S(R+1),.062,.061,_t("#f1c59d")),R%3===1&&T<.15&&d(S(R),xn(S(R),[0,.83,0]),.069,.064,_t("#f2cca4"))}}n||i.push({name:"skyline",part:"Slamet",g:Uh(!0).geometry})}else{const x=[...l(-540,-16,66),...l(-15,-3,12),...l(-2.5,2.5,10),...l(3,15,12),...l(16,540,66)],A=[...l(-420,-6,70),...l(-5,358,484),...l(360,420,12)];if(u(p,x,A,(T,E)=>{const R=zn(E)+T,S=go(R,E),M=us(R,E),w=bn((Math.abs(T)-1.24)/1.53,0,1),y=bn((M-2630+71*Pt(.2*R)+48*gt(.25*E))/428,0,1),U=Dh(_t("#84a053"),_t("#98827c"),y),D=a(-.14,.16)+.1*gt(R*2+E*3);return[[R,S+D*w,E],U.map(I=>I*(1+D*1.9)),R/4.25,E/4.25]}),!n){const{half:T,heights:E,step:R}=Wi.overview;u(s("hills","Punggung"),l(-T,T,2*T),l(-T,T,2*T),(S,M)=>{const w=S*R/10,y=M*R/10,U=E[Math.round((M+T)*(2*T+1)+S+T)];return[[w,(U-1750)/11.6-9,y],_t(U>2860?"#786863":"#42604b",a(.85,1.14)),S,M]}),u(s("hills","Lembah"),l(0,uo,154),[-1,0,1],(S,M)=>{const w=941-60*M;return[[gt(S)*w,M===-1?-375:-48+68*M+20*gt(4*S)+5*Pt(14*S),Pt(S)*w],_t("#638477"),S,M]})}for(let T=0;T<1850;T++){const E=a(-51,381),R=a(1.8,76)*(T%2?1:-1),S=zn(E)+R,M=us(S,E),w=go(S,E);if(!(E<13&&E>-7&&Math.abs(S)<10||n&&E>347&&Math.abs(R)<26))if(M<2670&&Math.abs(R)>3&&T%2===0){const y=a(2.4,9.3)*bn((2830-M)/600,.45,1);g(S,w-.58,E,y,T%3?2:1,y*1.04,a(.54,.91))}else if(M<3050&&T%3!==1){const y=a(.69,3.55)*bn((3350-M)/622,.49,1);g(S,w-.17,E,y,5,y*1.55,a(.48,.91))}else{const y=Math.min(a(.28,2.61),Math.abs(R)-1.47);m(S,w-y*.27,E,y,y*a(.52,1.05))}}for(let T=0;T<3200;T++){const E=a(-3,358),R=zn(E)+(T%2?1:-1)*a(1.22,7.4),S=go(R,E);if(E>98&&a()>.08)_(R,S-.092,E,a(.23,.85),E<175);else{const M=a(.078,.45);m(R,S,E,M,M*.63)}}for(const T of t.steps){const E=t.at(T*t.len),R=T===1?[-4.35,go(-4.35,7.7)-.3,7.7]:[E.x-1.32,E.y-.4,E.z];if(d(R,xn(R,[0,T===1?5.85:2.21,0]),.06,.052,_t("#bfb39b")),T===1)for(let S=0;S<2;S++){const M=s("flag","Merah Putih");u(M,l(0,1,22),[0,1],(w,y)=>[[R[0]-2.34*w,R[1]+5.79-.74*(S+1-y)-.17*w,R[2]+.32*gt(w*8)*w],_t(S?"#f9f5ed":"#dc1920"),w,y])}else for(let S=0;S<3;S++)d(xn(R,[0,1.52+S*.2,0]),xn(R,[0,1.72+S*.2,0]),.073,.073,_t(S%2?"#ffffff":"#d4602b"),"solid")}}const b=e?-11.8:352,v=e?-245:-1;u(h,[-1,-.86,-.32,.31,.78,1],l(b,v,Math.ceil((b-v)*2)),(x,A)=>{const T=e?cn(A):zn(A),E=e?1.11:.84+.1*gt(A*.29),R=T+x*(E+.064*gt(A*1.7)+.061*Pt(A*.51)),S=(e?Hn(R,A):go(R,A))+.082+(e?0:.014*gt(A*1.08));return[[R,S,A],_t(e?"#be9e76":A>93?"#d5b48b":"#9d948b",(.93+.28*Pt(4*x))*a(.84,1.25)),x*.4,A/3]});for(let x=0;x<1550;x++){const A=a(v,e?-13:b),T=a(-.98,.98),E=(e?cn(A):zn(A))+T,R=e?Hn(cn(A),A):go(E,A),S=a(.024,.091);m(E,R+.065,A,S,S*.53)}for(const{name:x,part:A,p:T,c:E,u:R,ix:S}of o.values()){const M=new Yt;for(const[w,y,U]of[["position",T,3],["color",E,3],["uv",R,2]])M.setAttribute(w,new wn(y,U));M.setIndex(S),M.computeVertexNormals(),M.computeBoundingSphere(),i.push({name:x,part:A,g:M})}return{out:i,trail:t}}const{abs:Qt,cos:$n,sin:po,hypot:Ks}=Math;function ll(e){return e.computeVertexNormals(),e.computeBoundingSphere(),e}function Oo(){const e=[],n=[],t=[],o=[];function i(c,f,u,l,d,m){return e.push(c,f,u),t.push(...l),n.push(d,m),e.length/3-1}function r(c,f,u,l){o.push(c,f,u,c,u,l)}function a(){const c=new Yt;for(const[f,u,l]of[["position",e,3],["uv",n,2],["color",t,3]])c.setAttribute(f,new wn(u,l));return c.setIndex(o),ll(c)}function s(...c){o.push(...c)}return{add:i,face:r,build:a,triangles:s}}function Ys(e){const n=e?jn:Wn,{out:t}=Ih(e,!0);for(const{g:o,part:i}of t){const r=o.attributes.position,a=i==="Lereng";for(let s=0;s<r.count;s++){const c=r.getX(s),f=r.getZ(s),u=n.x+c,l=n.z+f;let d=n.y+r.getY(s);if(e)if(a){const m=Qt(c-Sn(f))-Jn(f);d=en(u,l)-4*En(m,48,76)-4*En(Qt(f+103),251,288)}else["Arus","Buih","Jembatan","Bongkah","Struktur","Jalur"].includes(i)||(d+=en(u,l)-jn.y-Hn(c,f));else d+=en(u,l)-Wn.y-go(c,f),a&&(d-=7*En(Qt(c-zn(f)),476,537)+6*En(Qt(f),396,420));r.setXYZ(s,u,d,l)}ll(o)}return t}function Nh(){const e=[],n=Oo(),t=4,o=-720,i=1200,r=-1664,a=560,s=(i-o)/t+1;for(let b=r;b<=a;b+=t)for(let v=o;v<=i;v+=t){const x=v-jn.x,A=b-jn.z,T=Qt(x-Sn(A))-Jn(A),E=(1-En(T,20,46))*(1-En(Qt(A+103),212,250)),R=(1-En(Qt(b-Wn.z),365,393))*(1-En(Qt(v-Wn.x-zn(b-Wn.z)),367,431)),S=en(v,b),M=S-5.2*E-7*R,w=.83+.081*po(.088*v+.14*b)+.12*po(.056*v-.09*b)+.06*$n(.317*v+b*.02),y=n.add(v,M,b,[.28*w,.42*w,.145*w],v/5,b/5);b>r&&v>o&&!(v>-560&&v<=560&&b>-560&&b<=560)&&n.triangles(y-s-1,y-1,y-s,y-1,y,y-s)}const c=n.build();e.push({g:c,name:"upland",part:"Perbukitan"});const f=Oo(),u=Oo(),l=Oo(),d=Oo(),m=Oo();let g=6349;const _=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;function p(b,v,x,A){const T=en(b,v)-Math.min(.7,.1*x),E=_()*3,R=.48+.48*_(),S=(.33+_()*.145)*x,M=.5,w=A?0:.5;for(let y=0;y<2;y++){const U=E+y*1.570796,D=S*$n(U),I=S*po(U),O=[.32*R,.41*R,.33*R],B=[R,R,.9*R],F=l.add(b-D,T,v-I,O,M+.004,w+.005);l.add(b+D,T,v+I,O,M+.493,w+.005),l.add(b+D,T+x,v+I,B,M+.493,w+.495),l.add(b-D,T+x,v-I,B,M+.004,w+.495),l.face(F,F+1,F+2,F+3)}}function h(b,v){const x=en(b,v);for(let A=0;A<6;A++){const T=(E,R)=>[b+$n(E)*.084,x+R,v+po(E)*.084];for(const[E,R,S]of[[-.23,.73,[.22,.132,.06]],[.73,.84,[.96,.7,.2]],[.84,.96,[.66,.215,.046]]]){const M=A*1.047198,w=M+1.047198,y=d.add(...T(M,E),S,0,0);d.add(...T(M,R),S,0,1),d.add(...T(w,R),S,1,1),d.add(...T(w,E),S,1,0),d.face(y,y+1,y+2,y+3)}}}Xf.forEach((b,v)=>{const x=[-16,-11,-8,-6,-4,-3,-2,-1,0,1,2,3,4,6,8,11,16],A=[-1,-.91,-.6,-.25,.15,.53,.92,1],T=(S,M,w)=>v?[S+w,M]:[S,M+w];let E=0,R=-4;for(let S=0;S<b.length;S++){const[M,w]=b[S],y=v?1.23:1.55;S&&(E+=Ks(M-b[S-1][0],w-b[S-1][1]));const U=En(S,0,12)*En(b.length-1-S,0,14);for(const D of[x,A]){const I=D===x,O=I?u:f;for(let B=0;B<D.length;B++){const F=D[B],K=I?F:F*(y+.073*po(E*1.8)+.06*$n(E*.84)),[ie,re]=T(M,w,K),le=en(ie,re),ue=.8+_()*.24+.084*$n(E*.68)+(I?0:.27*$n(F*3)),X=I?[.31*ue,.51*ue,.111*ue]:[.69*ue,.455*ue,.237*ue],ee=le+(I?.024-1.4*En(Qt(F),10,16)-.66*(1-U):.085),ae=O.add(ie,ee,re,X,K/3,E/3);if(B&&S){const oe=D.length;O.face(ae-oe-1,ae-1,ae,ae-oe)}}}if(!(S<18||S>=b.length-25)){E>R+24&&(h(...T(M,w,-y-.42)),R=E);for(const D of[-1,1]){const[I,O]=T(M,w,D*(y+.5+_()*1.51)),B=en(I,O)-.05;for(let F=0;F<6;F++){const K=F*2.4,ie=.1+_()*.35,re=I+.12*$n(K),le=O+.12*po(K),ue=m.add(re-.022,B,le,[.06,.11,.023],0,0);m.add(re+.022,B,le,[.063,.14,.029],1,0),m.add(re+ie*$n(K),B+ie*1.46,le+ie*po(K),[.36,.5,.095],.5,1),m.triangles(ue,ue+1,ue+2)}if(_()>.53&&p(...T(M,w,D*(y+1.45+_()*3)),.63+2*_(),!0),_()>.63){const F=6+_()*63;p(...T(M,w,D*F),Math.min(F*.91,5+_()*12),!1)}}}}});for(let b=0;b<6500;b++){const v=_()*1260-215,x=-924+_()*1250;Ks(v,x)<583||Qt(v-jn.x-Sn(x-jn.z))<65||Qt(v-Kf(x))<27||Qt(x-Yf(v))<20||Qt(v-Wn.x-zn(x-Wn.z))<19||p(v,x,6+_()*13,!1)}for(const[b,v,x]of[[f,"earth","Setapak"],[u,"upland","Bahu"],[l,"fronds","Rimba"],[d,"solid","Patok"],[m,"leaf","Ilalang"]])e.push({name:v,part:x,g:b.build()});return e}const na={value:0},fl={value:new Te(1,1,1)};function js(e){return new qn({uniforms:{t:na,n:{value:Vt("worn_asphalt_nor_gl")},sun:fl},transparent:e,depthWrite:!e,side:ht,vertexColors:!0,vertexShader:`
   varying vec3 pos,shade;
   uniform float t;
   void main(){
    pos=position;shade=color;
    pos.y+=.025*sin(pos.z*3.6-t*3.+pos.x)+.022*sin(pos.x*4.+pos.z-t*2.);
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:`
   varying vec3 pos,shade;
   uniform float t;uniform vec3 sun;uniform sampler2D n;
   void main(){
    vec2 st=pos.xz;
    vec2 a=texture2D(n,st*vec2(.05,.23)-vec2(.019,.18)*t).xy-.5;
    vec2 b=texture2D(n,st*vec2(.078,.079)+vec2(.021,-.079)*t+a*.072).xy-.5;
    vec3 v=normalize(cameraPosition-pos);
    float fold=sin(st.x*1.4-t+sin(st.y*2.2-t*1.2));
    float riffle=sin(15.*st.y-t*7.+2.*fold+sin(st.x*6.+st.y*4.-t*2.));
    vec3 N=normalize(vec3(a.x+b.x+.053*fold,.97,a.y+b.y+.106*riffle+.083*sin(st.x*.7+st.y*6.-t*2.)));
    vec3 ref=reflect(-v,N);
    float fres=pow(1.-clamp(dot(v,N),0.,1.),3.);
    float ripple=.5+.5*cos(st.y*3.7+a.x*31.+sin(st.x*.5+st.y*2.-t*1.7)*2.-t*4.);
    vec3 sky=mix(vec3(.064,.123,.101),vec3(.52,.73,.87),smoothstep(-.018,.25,ref.y+fold*.072));
    vec3 water=mix(shade*(.64+.57*ripple),sky,.22+fres*.53);
    water+=vec3(1.,.86,.56)*pow(max(dot(ref,normalize(vec3(.35,.46,-1.))),0.),154.)*1.5;
    water+=.059*pow(max(0.,riffle),6.)*ripple;
    water=mix(water,vec3(.59,.74,.86),smoothstep(70.,201.,length(cameraPosition-pos)));
    ${e?"gl_FragColor=vec4(sun*vec3(.82,.98,.92),smoothstep(.15,.8,shade.g)*(.23+.65*ripple));":"gl_FragColor=vec4(water*sun,1.);"}
    #include <colorspace_fragment>
   }`})}function Oh(e){const n=[],t=[],o=[],i=[],r=e?8:18,a=Math.ceil(2580/r)+1;for(let d=0;d<a;d++)for(let m=0;m<a;m++){const g=-976+m*r,_=-1872+d*r,p=d*a+m,h=en(g,_),b=bn(1-Math.min(m,d,a-1-m,a-1-d)*r/255,0,1),v=h-(e?4:9)-b*b*480,x=bn((h-288+9*Math.sin(.084*g+.05*_))/98,0,1),A=bn((h-4)/180,0,1),T=(en(g+6,_)-en(g-6,_))/12,E=bn(.92-T*.63+.035*Math.cos(g+_),.38,1.5),R=new Te("#73945e").lerp(new Te("#29475a"),A).lerp(new Te("#7d7681"),x).multiplyScalar(E);n.push(g,v,_),t.push(R.r,R.g,R.b),o.push(m,d),m*d&&i.push(p-a-1,p-1,p-a,p-1,p,p-a)}const s=new Yt;for(const[d,m,g]of[["position",n,3],["color",t,3],["uv",o,2]])s.setAttribute(d,new wn(m,g));s.setIndex(i),s.computeVertexNormals(),s.computeBoundingSphere();const c=new It({vertexColors:!0,fog:!1,side:ht}),f={value:new Te},u={value:0};c.onBeforeCompile=d=>{d.uniforms.haze=f,d.uniforms.humidity=u,d.vertexShader=`varying vec2 terrain;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 terrain=vec2(length(cameraPosition-position),position.y);`),d.fragmentShader=`varying vec2 terrain; uniform vec3 haze; uniform float humidity;
`+d.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  float air=1.-exp(-terrain.x*.00036);
  float low=(1.-smoothstep(0.,389.,terrain.y))*smoothstep(50.,380.,terrain.x);
  float blend=clamp(air*.52+low*.37+humidity*smoothstep(28.,260.,terrain.x),0.,1.);
  vec3 sky=haze*mix(vec3(.49,.71,.94),vec3(1.),low);
  diffuseColor.rgb=mix(diffuseColor.rgb,sky,blend);`)};const l=new st(s,c);return l.userData.relief=!0,l.name="Slamet • relief",l.renderOrder=-2,{mesh:l,update(d){c.color.setScalar(.088+.91*d.day),f.value.copy(d.mist),u.value=d.fog*1.25+d.cloud*.13}}}function*Fh(e){const n=e.index.array,t=e.attributes.position.array,o=new Map,i=72;for(let a=0;a<n.length;a+=3){const s=n[a]*3,c=Math.floor(t[s]/i)*512+Math.floor(t[s+2]/i);o.has(c)||o.set(c,[]),o.get(c).push(n[a],n[a+1],n[a+2])}const r=new Int32Array(t.length/3);for(const a of o.values()){const s=[],c=[];for(const u of a)r[u]||(r[u]=c.push(u)),s.push(r[u]-1);const f=new Yt;for(const[u,l]of Object.entries(e.attributes)){const d=l.itemSize,m=new Float32Array(c.length*d);for(let g=0;g<c.length;g++)for(let _=0;_<d;_++)m[g*d+_]=l.array[c[g]*d+_];f.setAttribute(u,new on(m,d))}for(const u of c)r[u]=0;f.setIndex(s),f.computeBoundingSphere(),yield f}}async function Bh(e,n,t){const o=Oh(n);e.add(o.mesh);const i=tt.gravel.map,r={upland:new Mo({vertexColors:!0,side:ht,map:Vt("grass_ground"),color:new Te(2.88,2.86,2.88)}),lava:new Mo({vertexColors:!0,side:ht,map:i,color:new Te(2.9,4.4,6.8)}),flag:new Mo({vertexColors:!0,side:ht}),earth:new Mo({vertexColors:!0,side:ht,map:tt.gravel.map,color:new Te(3.87,3.81,3.74)}),current:n?js(!1):new Mo({vertexColors:!0,side:ht}),froth:n?js(!0):new It({vertexColors:!0,side:ht,transparent:!0,opacity:.43}),fronds:tt.fronds.clone(),palm:tt.palm.clone(),leaf:tt.leaf.clone(),solid:tt.solid};r.lava.flatShading=!1,r.lava.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
   vec3 grain=texture2D(map,vMapUv).rgb;
   float dry=.36+min(1.3,1.99*grain.r+.33*texture2D(map,vMapUv*4.).r);
   diffuseColor.rgb*=vec3(.35,.225,.155)*dry;
  `)},r.upland.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
   vec3 grain=texture2D(map,vMapUv).rgb;
   float dust=dot(grain,vec3(.45,.31,.24));
   diffuseColor.rgb*=mix(grain,vec3(dust),.67);
  `)},r.fronds.alphaTest=.45;for(const f of["leaf","fronds","flag"])r[f].onBeforeCompile=u=>{u.uniforms.flowClock=na;const l=f==="flag"?"transformed.z+=.24*uv.x*sin(flowClock*4.+uv.x*11.);":f==="leaf"?"transformed.x+=.074*uv.y*sin(position.x+position.z+flowClock*2.);":"transformed.x+=.056*fract(uv.y*2.)*sin(position.z*.6+flowClock*1.7);";f==="fronds"&&(u.fragmentShader=u.fragmentShader.replace("#include <fog_fragment>",je.fog_fragment.replace("fogColor, fogFactor","fogColor * vec3(.72,.84,.86), fogFactor"))),u.vertexShader=`uniform float flowClock;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+l)},r[f].customProgramCacheKey=()=>f;const a=[];function s(f){for(const{g:u,name:l,part:d}of f){for(const m of Fh(u)){const g=new st(m,r[l]);g.name=d,g.receiveShadow=!0,g.castShadow=["lava","fronds","palm","flag","solid"].includes(l),g.visible=!1,g.matrixAutoUpdate=!1,a.push(g),e.add(g)}u.dispose()}}s(Ys(!0)),await t("Merangkai jalur pendakian dan puncak…"),s(Ys(!1)),await t("Menyambung jalan desa dengan jembatan dan hutan…"),s(Nh());const c=new In;if(n){const f=document.createElement("canvas");f.width=f.height=128;const u=f.getContext("2d"),l=u.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(255,255,255,.94)"),l.addColorStop(.46,"rgba(255,255,255,.4)"),l.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=l,u.fillRect(0,0,128,128);const d=new jf({map:new Bc(f),opacity:.46,depthWrite:!1,fog:!1});for(let m=0;m<94;m++){const g=m*2.399,_=646+122*Math.sin(m*6.061),p=new qf(d);p.position.set(Wn.x+Math.sin(g)*_,143+21*Math.sin(m*.57),Wn.z+Math.cos(g)*_),p.scale.set(182+77*Math.sin(m*5),45+16*Math.cos(m),1),c.add(p)}e.add(c)}return(f,u,l,d)=>{o.update(u),na.value=l,fl.value.copy(u.tint).multiplyScalar(.25+.75*u.day);const m=f.position,g=d?390:n?171:97;for(const _ of a){const{center:p,radius:h}=_.geometry.boundingSphere;_.visible=(m.x-p.x)**2+(m.z-p.z)**2<(h+g)**2}if(n&&(c.visible=m.y>190,c.visible)){c.position.x=17*Math.sin(l*.05);const _=c.children[0].material;_.color.copy(u.mist),_.opacity=.55*bn((m.y-190)/52,0,1)}}}const{sin:bt,cos:Bo,PI:Ni,hypot:qs}=Math,Yi=new Map,oa=[],Zo=4,Ea=(e,n)=>e*4096+n;function Gh(e,n,t,o,i){const r=Ea(Math.floor(e/Zo),Math.floor(n/Zo));Yi.has(r)||Yi.set(r,[]),Yi.get(r).push({x:e,z:n,h:t,red:o,base:i})}function ul(e,n,t,o,i){oa.push({x:e,z:n,h:t,kind:o,span:i})}function dl(e){let n=e|0;return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}const Hh=[5861428,7441207,5795626,5865024,7702071,6847791,4810791,4415012,8951096,4810550,5468471,8820792,8414264,9862470,6825011,9453618,11029303,3625514].map(e=>new Te(e));class pl{constructor(n){this.rand=dl(n),this.xyz=[],this.rgb=[],this.uv=[],this.ix=[],this.flex=[]}vertex(n,t,o,i,r,a,s,c){const f=Hh[i];this.xyz.push(n,t,o),this.uv.push(a,s),this.rgb.push(f.r*r,f.g*r,f.b*r),this.flex.push(c)}blade(n,t,o,i,r,a,s,c,f,u,l,d=0,m=1){const g=bt(i),_=Bo(i),p=(this.rand()-.5)*r*.22,h=l?3:2,b=(this.rand()-.5)*.79;for(let v=0;v<=u;v++){const x=v/u,A=r*x,T=p*x*x,E=a*(l?.05+.95*bt(Ni*(.015+.975*x))**.64:.055+.945*(1-x*x)),R=t+s*x-c*x*x,S=m*(.43+.62*x+.19*bt(x*Ni)),M=d+.32*x*(Math.abs(s)+r)*(.37+.63*x),w=this.flex.length;for(let y=0;y<h;y++){const U=2*y/(h-1)-1,D=T+E*U;if(this.vertex(n+g*A+_*D,R+E*(U*b-.24*Math.abs(U)*l),o+_*A-g*D,f,S*(U===0?1.28:U>0?.89:1.03),y/(h-1),x,M),v&&y){const I=w+y;this.ix.push(I-h-1,I-1,I,I-h-1,I,I-h)}}}}grass(n,t,o,i,r){const a=this.rand,s=a()*6.28,c=Math.floor(5*a()),f=.65+.46*a();for(let u=0;u<r;u++){const l=s+u*2.399+a()*.32,d=i*(.51+.65*a()),m=.05+.22*a(),g=a()<.055?12:(c+u)%8;this.blade(n+bt(l)*m*i,t-.012,o+Bo(l)*m*i,l,d*(.13+.64*a()),.004+.011*a(),d*(.98+.31*a()),d*(.13+.57*a()),g,3,!1,0,f)}}bush(n,t,o,i,r){const a=this.rand,s=5+(i>.9?2:0);for(let c=0;c<s;c++){const f=c*2.4+bt(n+o)*3,u=i*(.17+.31*a()),l=i*(.57+.45*a()),d=i*(.14+.12*a());this.blade(n,t,o,f,u,.009*i,l,0,12,2,!1);for(let m=0;m<6;m++){const g=.28+m*.142,_=n+bt(f)*u*g,p=t+l*g,h=o+Bo(f)*u*g,b=f+(m%2?-1:1)*(.29+a()*1.26),v=d*(.58+a()*.63);this.blade(_,p,h,b,v,v*(.135+a()*.17),v*(.45+.76*a()),v*(.41+a()*.81),r?14+Math.floor(3*a()):Math.floor(11*a()),3,!0,.32*g*(u+l),.7+.39*g)}}}banana(n){const t=this.rand,o=n*.57;for(let i=0;i<8;i++){const r=i*2.399+t()*.5,a=i/7,s=n*(.215+.235*a)*(.87+.23*t()),c=n*(.427+.214*t()),f=n*(.074+.647*a),u=i===7?12:i<3?9:[10,6,7,17][Math.floor(4*t())],l=n*(.05+.029*t()),d=o-.14*a,m=bt(r),g=Bo(r);for(const _ of[-1,1]){let p=-1;const h=18;for(let b=0;b<=h;b++){const v=b/h,x=.68+.46*v,A=l*(.04+.96*bt(v*Ni)**.57)*(.94+.09*t()),T=s*v*m,E=s*v*g,R=d+c*v-f*v*v,S=v*v*s*.49,M=this.flex.length;this.vertex(T,R,E,u,x*1.37,.5,v,S);const w=b>4&&b<h-1&&t()<.16,y=_*A*(w?.22:1);this.vertex(T+g*y+.03*m,R-.22*A+_*A*.31*bt(v*4+i)+.014*bt(7*b),E-m*y+.03*g,u,x*(_>0?.78:.99),_>0?1:0,v,S),p>=0&&this.ix.push(p,M,M+1,M+1,p+1,p),p=M}}this.blade(0,d+.004,0,r,s,.013,c,f,11,16,!1,0,1.06)}for(let i=0;i<6;i++)this.blade(0,-.074,0,i*1.047,.06,.084,o+.12,0,i%2?12:7,3,!1,0,.72)}palm(n,t){const o=this.rand;for(let i=0;i<12;i++){const r=i*2.399+.45*o(),a=i/11,s=t*(.3+o()*.18),c=s*(.63+.7*a),f=s*(1.31-.77*a),u=i===11?12:Math.floor(7*o());this.blade(0,n,0,r,s,.057,f,c,5,12,!1);for(let l=1;l<=18;l++){const d=l/19,m=bt(r)*s*d,g=Bo(r)*s*d,_=n+f*d-c*d*d,p=s*(.087+.155*bt(Ni*d))*(.82+.26*o());for(const h of[-1,1])this.blade(m,_,g,r+h*(1.19-.72*d),p,.036+.022*o(),.058,p*(.66+.33*o()),u,3,!1,d*s*.78,.62+.39*o())}}}geometry(){const n=new Yt;for(const[t,o,i]of[["position",this.xyz,3],["color",this.rgb,3],["uv",this.uv,2],["flex",this.flex,1]])n.setAttribute(t,new wn(o,i));return n.setIndex(this.ix),n.computeVertexNormals(),n.computeBoundingSphere(),n.boundingSphere.radius+=.6,n}}function kh(e,n,t){const o=e*Zo,i=n*Zo,r=new pl(Math.imul(e,10939)^Math.imul(n,19081)^29317),a=r.rand,s=Nt(o+2,i+2);if(s>7||s<-3)return;const c=mt(o,i);for(const f of Yi.get(Ea(e,n))||[])r.bush(f.x-o,mt(f.x,f.z)-c+Math.max(-.045,f.base-.13),f.z-i,f.h,f.red);for(let f=0;f<109;f++){const u=Math.abs(i)<104&&Math.abs(o-Le(i))<12,l=u?(f%11+.5)*4/11:a()*4,d=u?(Math.floor(f/11)+.5)*.4:a()*4,m=o+l,g=i+d;if($f(m,g))continue;const _=Nt(m,g);if(_<.335||_>3.4||hn(m,g)<-.026||Lt(m,g,.08)||_<1.5&&Zf(m,g)||Number.isFinite(Qf(m,g)))continue;const p=.52+.21*bt(2.75*m+1.2*g)+.18*Bo(g*4.3-m)+.19*bt(g*7-m*3);if(p<.23||_>1.8&&a()>.33)continue;const h=(.07+p*.29)*dt(_/.62,.47,1),b=at(m,g)-c;if(r.grass(l,b,d,h,t?8:5),p>.64&&a()>.74)for(let v=0;v<5;v++)r.blade(l,b,d,v*2.4,h*.98,.025+.024*a(),h*1.11,h*(.45+.52*a()),v%2?8:10,4,!0)}if(r.ix.length)return{x:o,y:c,z:i,flora:r}}function Vh(e,n){const t=new In;e.add(t);const o=Pn(256,512,(_,p,h)=>{const b=dl(82),v=_.createImageData(p,h);for(let x=0;x<h;x++)for(let A=0;A<p;A++){const T=(A-128)/128,E=Math.abs(T),R=x/512,S=bt(451*R+71*E+1.7*bt(57*R)+2*bt(5*E)),M=(R*23+E*1.74+.12*bt(39*R)+.2*E*E)%1,w=Math.max(0,1-E*49),y=218+7*S+10*bt(58*R+28*E)+b()*13+(M<.093?19:0)-23*E**3-9*bt(E*13+R*51),U=(x*p+A)*4;v.data[U]=y+w*56,v.data[U+1]=y+6+w*38,v.data[U+2]=y-5+w*19,v.data[U+3]=255}_.putImageData(v,0,0)}),i=new ti({side:ht,map:o,vertexColors:!0,roughness:.73,metalness:0}),r={value:0},a={value:0},s={value:new Se},c=`
    #include <begin_vertex>
    vec3 w=(modelMatrix*vec4(position,1.)).xyz;
    float a=seconds*(1.24+gust)+dot(w.xz,vec2(.78,.36));
    float ripple=.68+.22*sin(dot(w.xz,vec2(.24,.13))-seconds*.82)+.10*sin(a*.43+2.1);
    float s=flex*gust*ripple*(sin(a)*.72+sin(a*2.13)*.17+sin(a*.55)*.27);
    transformed.z+=flex*gust*.08*cos(a*2.83+position.y*.74);
    transformed.xz+=s*vec2(.66,.25);
    transformed.y-=abs(s)*.14;
    vec3 d=w-feet;
    float brush=(1.-smoothstep(.12,.56,length(d)))*min(1.,flex*4.);
    transformed.xz+=d.xz*brush;
    transformed.y-=.11*brush;
  `;function f(_){Object.assign(_.uniforms,{gust:r,seconds:a,feet:s}),_.vertexShader=`attribute float flex; uniform float seconds, gust; uniform vec3 feet;
`+_.vertexShader.replace("#include <begin_vertex>",c)}i.onBeforeCompile=_=>{f(_),_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float d=abs(vMapUv.x-.5);
      float veins=sin(145.*(vMapUv.y-.31*d));
      float ridge=1.-smoothstep(.004,.024,d);
      diffuseColor.rgb*=.94+.23*ridge+.036*veins*(1.-smoothstep(.003,.02,fwidth(vMapUv.y)));
    `).replace("#include <opaque_fragment>",`
      outgoingLight += diffuseColor.rgb*.07;
      #include <opaque_fragment>
    `)};const u=new Tc({depthPacking:Ac});u.onBeforeCompile=f;const l=new Map;function d(_,p,h=!1){if(!_){l.set(p,null);return}const{x:b,y:v,z:x,flora:A}=_,T=A.geometry(),E=new st(T,i);E.name="botany",E.receiveShadow=!0,E.castShadow=h,h&&E.layers.enable(1),E.customDepthMaterial=u,E.position.set(b,v,x),t.add(E),E.userData.rest=n?null:T.attributes.position.array.slice(),E.userData.crown=h,l.set(p,E)}let m="",g=-1;return(_,p,h,b)=>{const v=Math.floor(_.x/Zo),x=Math.floor(_.z/Zo),A=v+"/"+x+"/"+b;if(A!==m){m=A;const T=new Set,E=n?b==="Rendah"?3:b==="Sedang"?4:5:2;for(let R=v-E;R<=v+E;R++)for(let S=x-E;S<=x+E;S++){if((R-v)**2+(S-x)**2>(E+.55)**2)continue;const M=Ea(R,S)+"/"+b;T.add(M),l.has(M)||d(kh(R,S,!!n&&b!=="Rendah"),M)}for(let R=0;R<oa.length;R++){const{x:S,z:M,h:w,kind:y,span:U}=oa[R];if(qs(S-_.x,M-_.z)>(n?52:28))continue;const D="c"+R;if(T.add(D),!l.has(D)){const I=new pl(4201+R*17);y==="palm"?I.palm(w,U):I.banana(w),d({x:S,z:M,y:mt(S,M),flora:I},D,!0)}}for(const[R,S]of l)T.has(R)||(S&&(t.remove(S),S.geometry.dispose()),l.delete(R))}if(r.value=.12+.52*h.wind,a.value=p,s.value.set(_.x,_.y??at(_.x,_.z),_.z),i.roughness=.82-.34*h.water,!(n||p-g<1/24)){g=p;for(const T of t.children){const E=T.geometry,R=E.attributes.position.array,S=T.userData.rest,M=E.attributes.flex.array,w=T.position.x,y=T.position.z,U=qs(w+2-_.x,y+2-_.z);if(T.visible=U<(T.userData.crown?21:8.4),!T.visible||U>14)continue;const D=p*(1.24+r.value)+w*.78+y*.36,I=r.value*(.72+.24*bt(w*.24+y*.13-p*.82))*(.67*bt(D)+.19*bt(D*2.13));for(let O=0,B=0;B<R.length;B+=3,O++){const F=M[O]*I,K=w+S[B]-_.x,ie=y+S[B+2]-_.z,re=T.userData.crown?0:Math.max(0,1-3.4*(K*K+ie*ie))*Math.min(1,M[O]*4);R[B]=S[B]+F*.66+K*re,R[B+1]=S[B+1]-.11*re-.14*Math.abs(F),R[B+2]=S[B+2]+F*.25+ie*re}}}}}const ci=new Se;function ln(e,n,t,o,i,r){const a=2*Math.PI*i/4,s=Math.max(r-2*i,0),c=Math.PI/4;ci.copy(n),ci[o]=0,ci.normalize();const f=.5*a/(a+s),u=1-ci.angleTo(e)/c;return Math.sign(ci[t])===1?u*f:s/(a+s)+f+f*(1-u)}class zh extends ei{constructor(n=1,t=1,o=1,i=2,r=.1){if(i=i*2+1,r=Math.min(n/2,t/2,o/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new Se,c=new Se,f=new Se(n,t,o).divideScalar(2).subScalar(r),u=this.attributes.position.array,l=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,g=new Se,_=.5/i;for(let p=0,h=0;p<u.length;p+=3,h+=2)switch(s.fromArray(u,p),c.copy(s),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[p+0]=f.x*Math.sign(s.x)+c.x*r,u[p+1]=f.y*Math.sign(s.y)+c.y*r,u[p+2]=f.z*Math.sign(s.z)+c.z*r,l[p+0]=c.x,l[p+1]=c.y,l[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[h+0]=ln(g,c,"z","y",r,o),d[h+1]=1-ln(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),d[h+0]=1-ln(g,c,"z","y",r,o),d[h+1]=1-ln(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),d[h+0]=1-ln(g,c,"x","z",r,n),d[h+1]=ln(g,c,"z","x",r,o);break;case 3:g.set(0,-1,0),d[h+0]=1-ln(g,c,"x","z",r,n),d[h+1]=1-ln(g,c,"z","x",r,o);break;case 4:g.set(0,0,1),d[h+0]=1-ln(g,c,"x","y",r,n),d[h+1]=1-ln(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),d[h+0]=ln(g,c,"x","y",r,n),d[h+1]=1-ln(g,c,"y","x",r,t);break}}}function ba(e,n=!1){const t=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),r={},a={},s=e[0].morphTargetsRelative,c=new Yt;let f=0;for(let u=0;u<e.length;++u){const l=e[u];let d=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in l.attributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(l.attributes[m]),d++}if(d!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(s!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in l.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(l.morphAttributes[m])}if(n){let m;if(t)m=l.index.count;else if(l.attributes.position!==void 0)m=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,m,u),f+=m}}if(t){let u=0;const l=[];for(let d=0;d<e.length;++d){const m=e[d].index;for(let g=0;g<m.count;++g)l.push(m.getX(g)+u);u+=e[d].attributes.position.count}c.setIndex(l)}for(const u in r){const l=$s(r[u]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,l)}for(const u in a){const l=a[u][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<l;++d){const m=[];for(let _=0;_<a[u].length;++_)m.push(a[u][_][d]);const g=$s(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function $s(e){let n,t,o,i=-1,r=0;for(let f=0;f<e.length;++f){const u=e[f];if(n===void 0&&(n=u.array.constructor),n!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=u.normalized),o!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new n(r),s=new on(a,t,o);let c=0;for(let f=0;f<e.length;++f){const u=e[f];if(u.isInterleavedBufferAttribute){const l=c/t;for(let d=0,m=u.count;d<m;d++)for(let g=0;g<t;g++){const _=u.getComponent(d,g);s.setComponent(d+l,g,_)}}else a.set(u.array,c);c+=u.count*t}return i!==void 0&&(s.gpuType=i),s}function q2(e){let n=0;for(const o in e.attributes){const i=e.getAttribute(o);n+=i.count*i.itemSize*i.array.BYTES_PER_ELEMENT}const t=e.getIndex();return n+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,n}function Zs(e,n){if(n===Jf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===qr||n===Gc){let t=e.getIndex();if(t===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const o=t.count-2,i=[];if(n===qr)for(let a=1;a<=o;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<o;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==o&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const{PI:Jt,sin:Tt,cos:ko,hypot:ia}=Math,Vo=(e,n=0,t=0,o=0)=>{const i=new In;return e.add(i),i.position.set(n,t,o),i},tn=(e,n=.7,t=0)=>new ti({color:e,roughness:n,metalness:t}),rr=e=>new It({color:e}),xt=(e,n,t,o=0,i=0,r=0)=>{const a=new st(n,t);return e.add(a),a.position.set(o,i,r),a.receiveShadow=!t.isMeshBasicMaterial,a.castShadow=a.receiveShadow,a.layers.enable(1),a};function Gt(e,n,t,o,i,r,a,s,c=.025){return xt(e,new zh(r,a,s,1,c),n,t,o,i)}function Ta(e,n,t){const o=xt(e,new yn(n,t),tt.shadow,0,.017,0);return o.rotation.x=-Jt/2,o}function Wh(e){const n=Vo(e),t=Vo(n),o=[],i=tn(6589324,.28,.31),r=tn(2308420,.18,.28),a=tn(1383456),s=tn(1118998,.94),c=tn(13949143,.31,.59),f=rr(16772027),u=rr(14953234);function l(p,h){const b=[],v=[];p.forEach(([T,E,R,S],M)=>{for(let w=0;w<24;w++){const y=w*Jt*2/24,U=Math.sign(Tt(y))*Math.abs(Tt(y))**.42;b.push(E*(1-.12*Math.max(U,0))*Math.sign(ko(y))*Math.abs(ko(y))**.36,(R+S+(S-R)*U)/2,T);const D=24*M+w,I=M*24+(w+1)%24;M&&v.push(D-24,I-24,D,D,I-24,I),M===0&&w>=2&&v.push(0,w,w-1),M===p.length-1&&w>=2&&v.push(M*24,D-1,D)}});const A=new Yt;A.setAttribute("position",new wn(b,3)),A.setIndex(v),A.computeVertexNormals(),h.side=ht,xt(t,A,h)}l([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],[.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],i),l([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],[.42,.741,.89,1.4],[1.12,.764,.86,.93]],r),l([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],i),Gt(t,a,0,.497,2.008,1.22,.252,.103,.046),Gt(t,c,0,.6,2.064,1.13,.019,.012),Gt(t,a,0,.34,-1.99,1.46,.096,.11);for(const p of[-2.063,2.074])Gt(t,c,0,.476,p,.424,.13,.012);for(const p of[-1,1]){Gt(t,f,p*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*p,Gt(t,u,p*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*p,Gt(t,r,p*.849,.965,.759,.229,.11,.164,.052),Gt(t,a,p*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*p,Gt(t,i,p*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61,Gt(t,i,p*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;for(const h of[-.94,-.232])Gt(t,c,p*.818,.81,h,.043,.038,.16);for(const h of[-1.285,1.27]){const b=Vo(n,.792*p,.323,h),v=Vo(b),x=xt(v,new Ri(.253,.072,8,26),s);x.rotation.y=Jt/2,xt(v,new $o(.209,.209,.152,22),a).rotation.z=Jt/2;const A=xt(v,new Ri(.183,.013,6,22),c,.091*p,0,0);A.rotation.y=Jt/2;const T=Array.from({length:6},(E,R)=>new ei(.024,.181,.032).translate(.094*p,.091,0).rotateX(R*Jt/3));xt(v,ba(T),c),T.forEach(E=>E.dispose()),o.push({axle:b,disk:v,z:h,s:p})}}const d=Ta(n,2.72,5.1);let m=0,g=0,_=0;return(p,h,b,v,x)=>{const{x:A,z:T,dir:E}=p,R=A-h.x,S=T-h.z,M=ia(R,S),w=(R*b.matrixWorld.elements[0]+S*b.matrixWorld.elements[2])/Math.max(.5,M);if(Hc(M<28?.93/(1+.06*M*M):0,w),n.visible=M<66&&ia(b.position.x-A,b.position.z-T)>1.21,!n.visible)return;const y=Math.atan2((Le(T+.75)-Le(T-.75))*E,1.5*E),U=at(A,T);n.position.set(A,U,T),n.rotation.y=y;let D=0,I=0,O=0;for(const K of o){const ie=A+K.s*.765*ko(y)+K.z*Tt(y),re=T+K.z*ko(y)-K.s*.765*Tt(y),le=at(ie,re)-U+.0045*Tt(p.distance*3.31+K.z);K.axle.position.y=.325+le,D+=le*.25,I+=Math.sign(K.z)*le/5.1,O+=K.s*le/3.06,K.disk.rotation.x=p.distance/.325}const B=_>p.speed+.008||p.speed<.1;_=p.speed;const F=D+.012*Tt(p.distance*1.68)*Math.min(1,p.speed/3);for(let K=v;K>0;K-=.01){const ie=Math.min(.01,K);g+=((F-m)*136-g*15)*ie,m+=g*ie}t.position.y=m,t.rotation.x+=(-I+(B?.029:0)-t.rotation.x)*(1-Math.exp(-v*9)),t.rotation.z+=(O-t.rotation.z)*(1-Math.exp(-v*7)),d.rotation.x=-Jt/2-I,u.color.setRGB(B?3.4:1.2,.034,.015),f.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+x.gold+x.glow)}}function Xh(e){const n=Vo(e,1.695,at(1.695,-9.46)+.011,-9.46);n.rotation.y=.29;const t=tn(8409910),o=tn(10002846,.4,.39),i=tn(8205863),r=rr(16760427);for(const u of[-.57,.57])for(const l of[-.27,.27])Gt(n,t,u,1.02,l,.047,2.05,.047);Gt(n,i,0,.51,0,1.19,.773,.63),Gt(n,t,0,.91,0,1.34,.074,.71),Gt(n,i,0,2,0,1.55,.073,1.13).rotation.x=.09;const a=Pn(512,116,(u,l,d)=>{u.fillStyle="#331f18",u.fillRect(0,0,l,d),u.strokeStyle="#ff895a",u.lineWidth=6,u.strokeRect(7,7,l-14,d-14),u.font="bold 73px sans-serif",u.textAlign="center",u.fillStyle="#ffda83",u.shadowColor="#fa6824",u.shadowBlur=11,u.fillText("BAKSO",256,84)}),s=new It({map:a,side:ht});xt(n,new yn(1.33,.301),s,0,1.818,.544),Gt(n,r,0,1.833,.189,1.11,.035,.058),xt(n,new $o(.202,.186,.295,20),o,.306,1.09,0),xt(n,new Ri(.2,.012,6,22),o,.306,1.242,0).rotation.x=Jt/2;for(let u=0;u<4;u++)xt(n,new $o(.107,.062,.069,16),o,-.316,1+u*.046,0);const c=Pn(64,64,u=>{const l=u.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fffaf2dd"),l.addColorStop(1,"#fffaf200"),u.fillStyle=l,u.fillRect(0,0,64,64)}),f=Array.from({length:8},()=>xt(n,new yn(1,1),new It({side:ht,transparent:!0,depthWrite:!1,map:c,opacity:.15})));return Ta(n,2.1,1.16),(u,l,d)=>{const g=.68+dt(l.gold+l.glow*2,0,1)*(.8+.05*Tt(u*2.17));r.color.setRGB(1,.59,.32).multiplyScalar(g),s.color.setRGB(1,.96,.87).multiplyScalar(g),f.forEach((_,p)=>{const h=(p/8+u*.59)%1;_.position.set(.31+.14*h*Tt(7*h+u)+l.wind*h*.31,1.25+.55*h,.066*Tt(u*3+h*6)),_.scale.setScalar(.126+.32*h),_.material.opacity=.28*Tt(h*Jt),_.lookAt(d.position)})}}function Kh(e,n,t){const o=n.clone(!0),i=t===1,r=[1.73,2.63,3.38][t],a=[-10.15,-8.71,-7.31][t];e.add(o),o.scale.setScalar([.97,1.025,.935][t]),o.position.set(r,at(r,a)+.016,a),o.rotation.y=[-3.05,1.02,.91][t];const s=v=>o.getObjectByName(v);o.traverse(v=>{v.isMesh&&(v.layers.enable(1),v.receiveShadow=!0,v.castShadow=!0,(v.parent.name==="Chest"||v.parent.name.startsWith("UpperArm")&&v.geometry.attributes.color.getZ(0)>v.geometry.attributes.color.getX(0))&&(v.material=v.material.clone(),v.material.color.set([10245442,4745845,13412184][t])))});const c=s("Head"),f=s("Chest"),u=s("Pelvis"),l=tn([9919806,11959894,13079664][t]),d=tn(2235160);c.clear(),xt(c,new $o(.061,.066,.16,10),l,0,.042,0),xt(c,new Wt(1,16,12),l,0,.151,-.009).scale.set(.093,.124,.101),xt(c,new Wt(1,14,10),d,0,.208,.015).scale.set(.104,.094,.112),xt(c,new Wt(1,10,7),l,0,.143,-.104).scale.set(.017,.025,.019);for(const v of[-1,1])xt(c,new Wt(1,8,5),d,.038*v,.164,-.101).scale.set(.013,.004,.004);const m=tn(9193273);xt(c,new Wt(1,10,7),m,0,.112,-.101).scale.set(.024,.005,.006);for(const v of[-1,1])xt(c,new Wt(1,9,7),l,.089*v,.15,.007).scale.set(.019,.032,.021),xt(c,new Wt(1,9,7),d,.037*v,.183,-.1).scale.set(.022,.005,.006);if(xt(c,new Wt(1,12,9),d,0,.169,.066).scale.set(.09,.101,.065),t===1){const v=tn(2108982);xt(c,new Wt(1,14,9),v,0,.236,-.003).scale.set(.114,.083,.128),xt(c,new Wt(1,13,7),v,0,.216,-.113).scale.set(.102,.009,.084)}t===2&&xt(c,new Wt(1,12,8),d,0,.218,.132).scale.set(.058,.068,.064);const g=s("UpperArmR"),_=s("ForearmR"),p=s("UpperArmL");i&&(Gt(_,d,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49,Gt(_,rr(7839148),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49),Ta(o,1,.8);const h=["L","R"].map(v=>[s("Thigh"+v),s("Calf"+v),s("Shoe"+v)]),b=u.position.y;return(v,x)=>{if(t===2){const E=v%17,R=dt(E/3,0,1),S=dt((E-9)/3,0,1),M=R-S,w=dt(6*Math.min(M,1-M),0,1),y=3.87-2.07*M,U=-6.48-1.594*M;o.position.set(y,at(y,U)+.014,U),o.rotation.y=.915+Jt*dt((E-7.96)/1.03,0,1)+Jt*dt((E-15.8)/1.15,0,1)-.73*dt((E-3)/.8,0,1)*(1-dt((E-7.42)/.54,0,1));const D=M*4*Jt;u.position.y=b+.032*w*Math.abs(Tt(D)),h.forEach(([I,O,B],F)=>{const K=D+Jt*F;I.rotation.x=w*.46*Tt(K),O.rotation.x=-w*.51*Math.max(0,ko(K)*(E>9?-1:1)),B.rotation.x=-I.rotation.x-O.rotation.x})}const A=Math.hypot(o.position.x-x.position.x,o.position.z-x.position.z);if(o.visible=A<20&&A>.49,!o.visible)return;const T=v+t*1.4;u.position.x=.019*Tt(T),f.rotation.y=Tt(.77*T)*.086,c.rotation.x=i?-.31+.13*Tt(T):-.065+.06*Tt(T*2.6),c.rotation.y=.19*ko(T*.88),g.rotation.x=i?.28:.12+.125*Tt(T*1.82),_.rotation.x=i?1.95:.99+.55*Tt(T*1.67),p.rotation.x=-.17+.1*Tt(T)}}function Yh(e,n){const t=Wh(e),o=Vo(e),i=Xh(o),r=[0,1,2].map(c=>Kh(o,n,c)),a=tn(12165756),s=Array.from({length:11},()=>xt(o,new yn(.102,.061,2,1),a));return a.side=ht,(c,f,u,l,d,m)=>{if(t(m,c,f,l,d),o.visible=ia(c.x-5,c.z+9)<31,!o.visible)return;const g=d.minute>355&&d.minute<1245&&d.rain<.8;o.visible=g,g&&(i(u,d,f),r.forEach(_=>_(u,f)),s.forEach((_,p)=>{const h=-12+p*1.54+.8*Tt(p+u*.44),b=Le(h)+(p%2?1:-1)*(1.96+d.wind*Tt(1.38*u+p)*1.28),v=Math.max(0,Tt(u*2.44+p*1.263));_.position.set(b,at(b,h)+.017+d.wind*v*.12,h),_.rotation.set(-1.56+v*.33,p,.48*Tt(p+u*1.9))}))}}const zo=4.38,Si=-6.98,ji=5.96,Qs=Le(Si)-1.07;function qi(e){if(e<0)return{x:zo+e,z:Je(zo+e)-.475};if(e>ji){const r=Si-(e-ji);return{x:Le(r)-1.07,z:r}}const n=e/ji,t=1-n,o=t*t*t*zo+3*t*t*n*6.78+3*t*n*n*(Qs-.235)+n*n*n*Qs,i=t*t*t*(Je(zo)-.475)+3*t*t*n*(Je(6.78)-.475)+3*t*n*n*(Si+1.8)+n*n*n*Si;return{x:o,z:i}}function Js(e){const n=qi(e),t=qi(e-.48),o=qi(e+.48),i=Math.hypot(o.z-t.z,o.x-t.x),r=Math.atan2(o.x-t.x,o.z-t.z),a=-Math.atan2(at(o.x,o.z)-at(t.x,t.z),i);return{...n,yaw:r,pitch:a,y:at(n.x,n.z)}}const jh=()=>({m:-13,speed:2.45,travel:0});function qh(e,n,t,o,i){const{x:r,z:a,yaw:s}=Js(e.m),c=(e.m<-6?3.45:e.m<ji?2.64:6.3)*(1-.34*i),f=(_,p)=>(_-r)*Math.sin(s)+(p-a)*Math.cos(s),u=(_,p)=>Math.abs((_-r)*Math.cos(s)-(p-a)*Math.sin(s));let l=1/0;e.m<0&&o.some(_=>_.dir<0&&_.z>=Si-4&&_.z<19)&&(l=Math.max(0,-e.m-.34)),u(t.x,t.z)<.89&&f(t.x,t.z)>-.33&&(l=Math.min(l,f(t.x,t.z)-1.72));for(const _ of o){const p=f(_.x,_.z);p>0&&u(_.x,_.z)<1.27&&(l=Math.min(l,p-(_.auto?3.8:2.66)))}for(const _ of[1.16,2.1,3.6]){const p=qi(e.m+_);Lt(p.x,p.z,.29)&&(l=Math.min(l,_-1.16))}const d=Math.max(0,l),m=Math.min(c,Math.sqrt(5.2*d));e.speed+=dt(m-e.speed,-n*5.1,n*1.7);const g=Math.min(d,e.speed*n);return e.m+=g,e.travel+=g,g===0&&(e.speed=0),e.m>118&&Math.hypot(r-t.x,a-t.z)>75&&Math.hypot(zo-79-t.x,Je(zo-79)-t.z)>73&&(e.m=-79,e.speed=2.68),Js(e.m)}function ec(){const e=[];for(const n of[1,-1])for(let t=0;t<6;t++){const o=(n===1?-42:33)+(t-3)*155,i=n*1.07,r=5.25+(t*11+(n+1)*7)%17*.145;e.push({auto:n===1&&t===3,z:o,x:Le(o)+i,speed:r,dir:n,desired:r,offset:i,distance:0})}return e}function $h(e,n,t,o,i,r){for(const a of e){const{dir:s}=a,c=(o-a.z)*s,f=t-Le(o),u=Math.abs(f-a.offset),l=c>-.7&&c<15,d=s*(l&&!a.auto&&Math.abs(f)<.75?1.46:1.07);a.offset+=dt(d-a.offset,-n*.82,n*.82);let m=l&&u<(a.auto?1.17:.91)?c-(a.auto?2.56:1.94):1/0;r&&s===-1&&a.z>r.z&&Math.abs(r.x-Le(r.z)-a.offset)<1.29&&(m=Math.min(m,a.z-r.z-3.23));for(const p of e){if(p===a||p.dir!==s)continue;const h=(p.z-a.z)*s;h>0&&(m=Math.min(m,h-(a.auto||p.auto?5.14:3.2)))}const g=Math.min(a.desired*(1-i*.29),Math.sqrt(Math.max(0,6.5*m)));a.speed+=dt(g-a.speed,-n*6.45,n*2.18);const _=Math.min(n*a.speed,Math.max(0,m));a.distance+=_,a.z+=_*s,a.z>529&&(a.z-=1018),a.z<-489&&(a.z+=1018),a.x=Le(a.z)+a.offset}}const{PI:Xo,sin:wt,cos:Mn,atan2:Oi,hypot:Fo}=Math,mi=(...e)=>new Se(...e),Zh=mi(0,1,0);function Dn(e,n=0,t=0,o=0){const i=new In;return e.add(i),i.position.set(n,t,o),i}function yo(e){const n=[],t=(a,s,c,f,u)=>{const l=new Float32Array(a.attributes.position.count*3),d=new Te(s);for(let m=0;m<l.length;m+=3)d.toArray(l,m);a.setAttribute("color",new on(l,3)),a.clearGroups(),n.push(a.translate(c,f,u))};return{oval:(a,s,c,f,u,l,d,m=0,g=10)=>t(new Wt(1,g,Math.max(5,g/2|0)).scale(u,l,d).rotateX(m),a,s,c,f),rod:(a,s,c,f,u=f,l=7)=>{const d=mi(...c).sub(mi(...s)),m=new $o(u,f,d.length(),l);m.applyQuaternion(new Nn().setFromUnitVectors(Zh,d.normalize())),t(m,a,...mi(...s).lerp(mi(...c),.5).toArray())},add:t,done:()=>{const a=new st(ba(n),new Mo({vertexColors:!0}));return a.name="life",a.receiveShadow=!0,e.add(a),n.forEach(s=>s.dispose()),a}}}function hl(e,n,t){const o=new st(new yn(n,t),tt.shadow);o.rotation.x=-Xo/2,o.position.y=.016,e.add(o)}function tc(e,n){const t=Dn(e),o=Dn(t),i="#1d2022",r="#292c2d",a="#b9bab7",s="#5e6066",c=["#9e3926","#32464c","#dfd8c6","#404447"][n%4],f=["#8b6744","#335657","#5a6578","#6d4741"][n%4],u=[];for(const p of[-.61,.608]){const h=Dn(o,0,.295,p),b=yo(h);for(const[v,x,A]of[[.242,.053,i],[.188,.021,a],[.112,.012,s]])b.add(new Ri(v,x,7,28).rotateY(Xo/2),A,0,0,0);for(let v=0;v<7;v++){const x=v*Xo*2/7;b.rod(s,[0,0,0],[0,.185*wt(x),.185*Mn(x)],.019,.008,5)}b.rod(s,[-.095,0,0],[.095,0,0],.054),b.done(),u.push(h)}const{rod:l,oval:d,done:m}=yo(o);d(c,0,.62,-.403,.202,.171,.534,-.19,16),d(i,0,.765,-.359,.194,.077,.449,-.11,14),d(r,0,.335,-.255,.149,.153,.28,.04),d(r,0,.321,.164,.21,.059,.31),d(c,0,.644,.421,.225,.365,.113,.31,14),d(c,0,.601,.617,.102,.053,.242,.085),d(c,0,1.002,.51,.215,.116,.157,.13,14),d("#fdf4d7",0,1.006,.633,.14,.073,.05),d("#e74927",0,.723,-.886,.122,.055,.042),l(s,[0,.74,.47],[0,1,.439],.044),l(s,[-.39,.974,.329],[.39,.974,.329],.022),l(s,[.144,.21,-.787],[.145,.25,-.166],.063),d("#313436",0,.861,-.18,.19,.134,.18),d(f,0,1.142,-.12,.237,.33,.167,.17,14),d("#383c40",0,1.348,-.076,.188,.079,.138),d(n%3===1?"#c7c4ad":"#292e36",0,1.535,-.031,.154,.18,.163,-.08,16),d("#203038",0,1.544,.055,.15,.099,.101),d("#414348",0,1.434,.05,.125,.056,.093);for(const p of[-1,1]){l(s,[.083*p,.295,.608],[p*.061,.843,.414],.023),l(s,[.094*p,.295,-.61],[.09*p,.345,-.17],.022),l(a,[.265*p,.96,.367],[.345*p,1.206,.343],.008),d(r,.346*p,1.202,.34,.083,.042,.019);const h=[.121*p,.843,-.168],b=[.181*p,.713,.206],v=[.161*p,.444,.097];l("#344052",h,b,.104,.081),d("#344052",...b,.082,.084,.08),l("#324055",b,v,.078,.057),d("#29262b",p*.162,.402,.157,.069,.044,.127);const x=[p*.191,1.306,-.079],A=[p*.28,1.036,.046],T=[p*.313,.99,.322];d(f,...x,.08,.08,.08),l(f,x,A,.079,.061),d(f,...A,.06,.062,.068),l(f,A,T,.062,.042),d(r,...T,.049,.045,.061)}m();const g=new st(new Wt(1,10,6),new It({color:"#fff4be"}));g.scale.set(.114,.059,.036),g.position.set(0,1.01,.662),o.add(g),hl(t,1.05,2.82);const _=new st(new yn(3.18,6.9),tt.pools.clone());return _.name="pools",_.material.color.setRGB(1,.99,.82),_.rotation.x=-Xo/2,_.position.set(0,.023,3.18),t.add(_),{root:t,body:o,wheels:u,lamp:g,beam:_}}function Qh(e,n){const t=Dn(e),o=Dn(t,0,.201,0),i=Dn(o,0,.082,.122),r=["#995226","#e6cd9c","#553b30","#b87539"][n%4],a=yo(o),s=yo(i);a.oval(r,0,0,0,.109,.116,.176,.11,12);for(const f of[-1,1]){a.oval(n%2?"#ae703c":"#6b4229",f*.078,0,-.027,.043,.083,.141,.17);for(let u=0;u<3;u++)a.oval(u%2?"#293a36":"#392820",(.026+u*.009)*f,.078+u*.019,-.159,.023,.029,.118,.53+.27*u);s.oval("#2f241f",f*.042,.071,.049,.008,.008,.009)}s.oval(r,0,.02,.014,.055,.105,.056,.3),s.oval(r,0,.071,.036,.047,.051,.052),s.rod("#dba343",[0,.063,.067],[0,.052,.129],.022,.002),s.oval("#b43220",0,.12,.033,.012,.025,.039),s.oval("#aa241a",0,.032,.077,.013,.025,.011),a.done(),s.done();const c=[-1,1].map(f=>{const u=Dn(t,f*.043,.144,0),l=yo(u);l.rod("#b68241",[0,0,0],[0,-.129,.004],.01,.007);for(const d of[-1,1])l.rod("#b98241",[0,-.129,.004],[.021*d,-.133,.054],.006,.002);return l.done(),u});return hl(t,.42,.58),{root:t,bird:o,face:i,feet:c}}function Jh(e){const n=Dn(e),t=yo(n);t.oval("#2b3332",0,0,0,.032,.031,.136),t.done();const o=[-1,1].map(i=>{const r=Dn(n),a=yo(r);return a.rod("#29312e",[0,0,.031],[i*.12,.03,0],.031,.021,4),a.rod("#29312e",[i*.12,.03,0],[i*.247,0,-.102],.024,.001,4),a.done(),r});return{obj:n,wings:o}}function em(e,n){const t=Dn(e),o=ec(),i=Array.from({length:4},(g,_)=>tc(t,_)),r=tc(t,5),a=jh(),s=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[.32,-1],[-.48,-1],[-42,-1],[-63,1]].map(([g,_],p)=>{const h=Qh(t,p);return p%3===1&&h.root.scale.setScalar(.73),{...h,x:g,z:p===4||p===5?-8.31:Je(g)+_*1.02,phase:3*p}}),c=Array.from({length:6},()=>Jh(t)),f=new It({color:16773016}),u=Array.from({length:29},(g,_)=>{const p=new st(new Wt(.013,5,4),f);t.add(p);const h=-27+35*Math.abs(wt(_*8.1)),b=Je(h)+(_%2?1:-1)*(2.8+1.3*wt(_));return{m:p,x:h,z:b,y:at(h,b)+1.41+wt(_*.78)*.75}}),l=Yh(t,n);let d=0,m=!1;return(g,_,p,h,b,v=!1)=>{const x=(v||g.cinema||$r.life)&&!b;if(t.visible=x,!x){ds(0,0,0),Hc(0,0);return}d+=p;const A=d;g.cinema&&!m&&(d=0,o.splice(0,o.length,...ec()),o[3].z=-34,o[3].speed=o[3].desired=5.88),m=g.cinema;const T=qh(a,p,g,o,h.rain),E=Fo(T.x-g.x,T.z-g.z);r.root.visible=E<68&&Fo(T.x-_.position.x,T.z-_.position.z)>1,r.root.visible&&(r.root.position.set(T.x,T.y+.01,T.z),r.root.rotation.set(T.pitch,T.yaw,0,"YXZ"),r.body.rotation.z=a.m>0&&a.m<5.96?.084*wt(a.m/5.96*Xo)*Math.min(1,a.speed*.45):0,r.wheels.forEach(y=>y.rotation.x=a.travel/.295),r.lamp.material.color.setRGB(1,.88,.61).multiplyScalar(.86+h.glow*2.3),r.beam.visible=h.glow>.04,r.beam.material.opacity=h.glow*.61),$h(o,p,g.x,g.z,h.rain,a.m>2?T:void 0),g.autoX=o[3].x,g.autoZ=o[3].z,l(g,_,A,p,h,o[3]);let R=0,S=45,M=0,w=0;for(const y of o){if(y===o[3])continue;const{x:U,z:D,dir:I}=y,O=U-g.x,B=D-g.z,F=Fo(O,B);if(F>88||R>=i.length)continue;const{root:K,body:ie,wheels:re,lamp:le,beam:ue}=i[R++],X=Oi((Le(D+.7)-Le(D-.7))*I,1.4*I),ee=at(U+.6*wt(X),D+.6*Mn(X))-at(U-.6*wt(X),D-.6*Mn(X));K.visible=Fo(_.position.x-U,_.position.z-D)>.92,K.position.set(U,at(U,D)+.009,D),K.rotation.set(-Oi(ee,1.2),X,0,"YXZ"),ie.rotation.z=.014*wt(2.2*A+I),le.material.color.setRGB(1,.88,.61).multiplyScalar(.85+h.glow*2.5),ue.visible=h.glow>.04,ue.material.opacity=h.glow*.65,re.forEach(ae=>ae.rotation.x=y.distance/.295),F<S&&(S=F,M=(O*_.matrixWorld.elements[0]+B*_.matrixWorld.elements[2])/Math.max(1,F),w=y.speed)}for(;R<i.length;R++)i[R].root.visible=!1;E<S&&(S=E,w=a.speed,M=((T.x-g.x)*_.matrixWorld.elements[0]+(T.z-g.z)*_.matrixWorld.elements[2])/Math.max(1,E)),ds(S>=45?0:1/(1+.105*S*S),M,w),s.forEach(({root:y,bird:U,face:D,feet:I,x:O,z:B,phase:F},K)=>{const ie=A*.68+F,re=Mn(ie),le=A*11+F,ue=O-g.x,X=B-g.z,ee=Fo(ue,X);if(y.visible=ee<31&&h.day>.18&&h.rain<.58,!y.visible)return;const ae=dt(2.32-ee,0,1);let oe=O+.72*wt(ie)+ae*ue/(ee+.25),Re=B+.19*wt(2*ie)+ae*X/(ee+.25);Lt(oe,Re,.095)&&(oe=O,Re=B),y.position.set(oe,at(oe,Re),Re);const J=Oi(.72*re,.38*Mn(ie*2));y.rotation.y+=Oi(wt(J-y.rotation.y),Mn(J-y.rotation.y))*(1-Math.exp(-p*7));const de=Math.max(0,1-Math.abs(re)*2.8)*(.5+.5*Mn(13*A));U.rotation.x=de*1.03+.04*wt(le),U.position.y=.201+.009*Math.abs(wt(le)*re),D.rotation.x=.82*de+.1*wt(le),I.forEach((Xe,Fe)=>Xe.rotation.x=(Fe?1:-1)*.5*wt(le)*Math.abs(re))}),c.forEach(({obj:y,wings:U},D)=>{const I=.34*A+D*.19,O=9+22*wt(I)+D*1.3,B=-7+23*Mn(I)-D*1.9;y.visible=h.day>.32&&h.rain<.45&&Fo(O-g.x,B-g.z)<75;const F=dt((d-1.38-D*.102)/6,0,1),K=F*F*(3-2*F),ie=6.78-.244*D,re=-5.3-.32*D,le=at(ie,re)+.141;y.position.set(ie+(O-ie)*K,le+(12.3+.58*D+1.3*wt(I*3.1)-le)*F,re+(B-re)*K),y.rotation.set(-.13*Mn(3.1*I),I+Xo/2,.21*wt(I*2),"YXZ"),U.forEach((ue,X)=>ue.rotation.z=(X?1:-1)*(.13+.82*Mn(A*39+D)*Math.max(0,wt(A*2.9+D))))}),u.forEach(({m:y,x:U,y:D,z:I},O)=>{const B=wt(A*2.61+O*3.64);y.visible=h.night>.28&&h.rain<.27&&B>.02,y.visible&&(y.position.set(U+wt(A*.66+O),D+.3*wt(A*.93+O),I+.6*Mn(A*.45+O)),y.scale.setScalar(B))})}}const Ko=512,Wo=new Float32Array(Ko*Ko);function pr(e,n,t,o){const i=256+2*e,r=256+2*n,a=t*2,s=1/(a*a);for(let c=Math.max(0,Math.ceil(r-a));c<=Math.min(511,r+a);c++)for(let f=Math.max(0,Math.ceil(i-a));f<=Math.min(511,i+a);f++){const u=Math.max(0,1-((f-i)**2+(c-r)**2)*s);Wo[c*Ko+f]+=o*u*u}}function tm(e,n){const t=256+2*e,o=256+2*n,i=Math.floor(t),r=Math.floor(o),a=t-i,s=o-r,c=r*Ko+i,f=(1-s)*(Wo[c]*(1-a)+Wo[c+1]*a)+s*(Wo[c+Ko]*(1-a)+Wo[c+Ko+1]*a);return Math.min(1,(127-Math.max(Math.abs(e),Math.abs(n)))/16)*f/(1+f)}const nm=new Set(["far","shadow","bulbs","pools","meadow"]),om=new Set(["cement","teras","solid","palm"]);function im(e){const n=Math.cos(mn.yaw),t=Math.sin(mn.yaw);for(const[o,i]of e){if(nm.has(i))continue;const r=o.geometry,a=r.boundingSphere;if(Math.max(Math.abs(a.center.x),Math.abs(a.center.z))>127+a.radius)continue;const s=r.attributes.position.array,c=r.attributes.color.array,f=om.has(i);for(let u=0;u<s.length;u+=3){const l=s[u],d=s[u+2];if(Math.abs(l)>=127||Math.abs(d)>=127)continue;const m=Math.max(0,s[u+1]-mt(l,d)),g=tm(l,d)*Math.max(0,1-m/7);if(f&&m>.02&&m<2.55){const p=(1-m/2.55)*(.8-.36*g);c[u]*=1+.139*p,c[u+1]*=1+.084*p,c[u+2]*=1+.026*p}if(l>0&&l<7&&d>-15.7&&d<-10.1&&m<4.4){const p=l-mn.x,h=d-mn.z,b=p*n-h*t,v=p*t+h*n;if(Math.abs(b)<2.6&&v>1.76&&v<4.56){const x=1-.74*Math.min(1,(4.56-v)/1.91);c[u]*=x,c[u+1]*=x,c[u+2]*=x}}const _=f?1-.27*Math.max(0,1-m/.85):1;c[u]*=_*(1-.52*g),c[u+1]*=_*(1-.44*g),c[u+2]*=_*(1-.32*g)}}Wo.fill(0)}const{sin:Ur,cos:Fi,PI:Bi}=Math,ft=_i.lerp;function rm(e){const n=x=>e.getObjectByName(x),t=n("Pelvis"),o=n("Chest"),i=n("Head"),r=["L","R"].map((x,A)=>({s:A?1:-1,upper:n("Thigh"+x),lower:n("Calf"+x),shoe:n("Shoe"+x),arm:n("UpperArm"+x),elbow:n("Forearm"+x)})),a=new Se(0,-1,0),s=new Se,c=new Se,f=new Se,u=new Nn,l=new Nn,d=new Nn,m=new ha;let g=0,_=0,p=0,h=0,b=1;function v(x,A,T,E){const R=-x.lower.position.y,S=-x.shoe.position.y,M=dt(s.length(),.045,R+S-1e-4);s.normalize();const w=(R*R-S*S+M*M)/(2*M);c.addScaledVector(s,-c.dot(s)).normalize(),f.copy(s).multiplyScalar(w).addScaledVector(c,Math.sqrt(Math.max(0,R*R-w*w))),s.multiplyScalar(M).sub(f),u.setFromUnitVectors(a,f.normalize()),l.setFromUnitVectors(a,s.normalize()),d.setFromEuler(m.set(A,T,0)),x.upper.quaternion.slerp(u,E),x.lower.quaternion.slerp(u.invert().multiply(l),E),x.shoe.quaternion.slerp(l.invert().multiply(d),E)}return function(A,T){if(A.riding||A.portrait){g=_=p=h=0;return}const E=1-Math.exp(-T*19),R=Math.hypot(A.localRight,A.localForward);R>.09&&(_=ft(_,A.localRight/R,E),g=ft(g,A.localForward/R,E));const S=dt(Math.abs(A.turning)*.32,0,1);p=ft(p,dt(R/.84,0,1),E),A.airborne&&h<.03&&(b=Fi(A.stride*Bi*2)>0?1:-1),h=ft(h,A.airborne?1:0,1-Math.exp(-T*(A.airborne?17:23)));const{duck:M,prone:w,landing:y}=A,U=S*(1-p)*(1-w),D=1-h,I=Math.max(p,U,M,w,h,y),O=A.stride*2*Bi,B=Fi(O),F=Ur(O),K=dt((A.speed-1.8)/1.9,0,1)*(1-M),ie=_*_,re=ie*p,le=D*p,ue=Math.max(0,-g),X=le*(1-w),ee=dt(A.peekX,-1.12,1.12)*(1-.64*w),ae=-B*g*X*(.15+.08*K);if(i.rotation.y-=ee*.68,i.rotation.x-=dt(A.lookPitch-.105,-.44,.7)*.36,I<.001){o.rotation.y-=ee*.19;return}const oe=M*(1-w),Re=Ur(O+K*.45)**2,J=.811+.048*Re-.062*K-.035*re,de=ft(ft(.862,J,p),.556+.035*Re*le,M);t.position.y=ft(t.position.y,ft(de,.157+.015*le*Fi(2*O),w)-.119*y-.072*h,Math.min(1,I*1.6)),t.position.x=ft(t.position.x,.024*F*le+.031*le*w*B,I),t.position.z=.065*oe+.055*y,t.rotation.y=ft(t.rotation.y,-.25*ae+.082*w*B*p,I);const Xe=-.031-(.05+.17*K)*g*p-.36*oe-.17*h-.26*y,Fe=ft(Xe,-1.31,w);o.rotation.x=ft(o.rotation.x,Fe,I),o.rotation.z=ft(o.rotation.z,-_*le*(.065+.1*K)+.026*X*F,I),o.rotation.y=ft(o.rotation.y,ae-.135*_*X-.115*w*B*p,I)-ee*.19,i.rotation.x=ft(i.rotation.x,-Fe*.85-.32*dt(A.lookPitch-.105,-.45,.58),I),i.rotation.y=ft(i.rotation.y,-ae*.67+.09*_*X-ee*.68,I);for(const Ue of r){const{s:N,arm:Ze,elbow:Be}=Ue,ke=(A.stride+(N>0?0:.5))%1,ye=.5-.172*K,Ke=Math.max(0,(ke-ye)/(1-ye)),Pe=Ur(Bi*Ke)**2,L=Ke?-.5*Fi(Bi*Ke):.5-ke/ye,C=(.7+.14*K-.208*oe)*(1-.41*ie),W=le*C*L;let Z=N*(.032+.052*oe+.029*re)+_*W-.62*t.position.x;Z=N*Math.max(-.035,N*Z);let ne=-g*W+.057*_*le*N-.043*N*(1-p)+U*.085*B*N*Math.sign(A.turning),$=.112+.008-t.position.y+Pe*((.106+.17*K)*le+.064*U);const we=b===N;Z=ft(Z,N*.05,h),ne=ft(ne,we?-.25:.23,h),$=ft($,we?-.34-.12*dt(-A.vy/4,0,1):-.495,h);const z=N*B*le;s.set(ft(Z,N*(.089+.053*z),w),ft($,-.024+.052*Pe*le,w),ft(ne,.684-.072*z,w)),c.set(N*(.11+.22*oe+.9*w)+.34*_*X,-.07*w,-1+.91*w);const se=ft(-(.22+.31*K)*Pe*le*(1-1.4*ue)-.29*h,-1.12,w);v(Ue,se,-N*(.086+.13*oe+.23*w)-_*X*.23,I);const Q=-N*B*X*(.32+.36*K)*(g+.22*_)-.13-.26*K+.17*oe+.09*y+h*(we?-.5:.45),pe=.35+K*.89+.48*oe+.32*re+.52*h;Ze.rotation.x=ft(Ze.rotation.x,ft(Q,1.61-.28*z,w),I),Ze.rotation.z=ft(Ze.rotation.z,N*(.146+.19*re+.32*h+.17*y+.21*w)-.16*B*_*le,I),Be.rotation.x=ft(Be.rotation.x,ft(pe,1.22+.29*z,w),I),Be.rotation.z=ft(Be.rotation.z,-N*(.065+.16*oe+.27*w),I)}}}const Ao=(...e)=>new Se(...e),{sin:$i,cos:Zi,PI:Aa}=Math,to="#b2b8b6",Qi="#191d22",am="#e9642f",kn="#243038",ml="#ffa329",sm=Ao(0,1,0);function gi(e){const n=new In,t=[];e.add(n);function o(c,f,u){c.clearGroups();const l=new Float32Array(c.attributes.position.count*3),d=new Te(f);for(let m=0;m<l.length;m+=3)d.toArray(l,m);c.setAttribute("color",new on(l,3)),c.translate(...u),t.push(c)}function i(c,f,u,l=am,d=8){const m=Ao(...f).sub(Ao(...c)),g=Ao(...c).lerp(Ao(...f),.5),_=new $o(u,u,m.length(),d);_.applyQuaternion(new Nn().setFromUnitVectors(sm,m.normalize())),o(_,l,g.toArray())}function r(c,f,u,l=[0,0,0],d=36){o(new Ri(c,f,7,d).rotateY(Aa/2),u,l)}function a(c,f,u){o(new ei(...f),u,c)}function s(){const c=new st(ba(t),new ti({vertexColors:!0,roughness:.62,metalness:.16}));c.receiveShadow=!0,n.add(c);for(const f of t)f.dispose();return n}return{group:n,tube:i,torus:r,box:a,put:o,finish:s}}function nc(e,n){const t=gi(e);t.torus(.317,.028,Qi),t.torus(.289,.014,to),t.torus(.283,.007,kn),t.tube([-.079,0,0],[.079,0,0],.024,to),t.torus(.071,.006,to,[-.041,0,0],18);for(let i=0;i<22;i++){const r=2*Aa*i/22;t.tube([i%2?.036:-.036,0,0],[0,.286*Zi(r),.286*$i(r)],.00165,"#929da4",4)}for(const i of[-1,1])t.box([0,i*.224,0],[.024,.046,.087],ml);const o=t.finish();return o.position.set(0,.345,n),o}function cm(e){const n=new In;e.add(n);const t=gi(n),o=[0,.304,.052],i=[0,.745,.168],r=[0,.789,-.397];t.tube(o,[0,.693,-.437],.038),t.tube(i,r,.026),t.tube(o,i,.03),t.tube(i,[0,.85,.19],.019,to),t.tube([0,.666,-.438],[0,.85,-.38],.034),t.tube([-.07,.304,.052],[.07,.304,.052],.041,kn),t.torus(.096,.009,kn,[.063,.304,.052],26),t.torus(.048,.008,to,[.063,.345,.55],20);for(const v of[-1,1]){const x=[v*.062,.345,.55];t.tube([v*.037,.304,.052],x,.016),t.tube(i,x,.014),t.tube([.066,.304+v*.095,.052],[.066,.345+v*.048,.55],.005,kn,5)}t.put(new Wt(1,14,7).scale(.084,.032,.123),Qi,[0,.851,.19]),t.box([0,.845,.1],[.074,.038,.133],Qi),t.box([0,.795,.223],[.063,.035,.024],"#ea2316"),t.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),t.finish();const a=gi(n);a.group.position.z=-.535;for(const v of[-1,1])a.tube([.059*v,.345,0],[.047*v,.676,.095],.018,kn),a.tube([.047*v,.676,.095],[0,.691,.1],.019,kn),a.tube([0,.98,.065],[.203*v,1.011,.083],.014,to),a.tube([.194*v,1.01,.083],[.315*v,1.01,.101],.021,Qi),a.tube([.184*v,1.011,.072],[.274*v,.99,.024],.008,kn);a.tube([0,.808,.145],[0,.951,.167],.018,to),a.tube([0,.951,.167],[0,.98,.065],.021,kn),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=nc(a.group,0),c=nc(n,.55),f=[-1,1].map(v=>{const x=gi(n);x.box([0,0,0],[.112,.024,.088],kn),x.box([0,0,.046],[.079,.012,.005],ml);const A=gi(n);return A.tube([0,0,0],[0,.164,0],.012,to),A.group.position.set(v*.081,.304,.052),{s:v,foot:x.finish(),lever:A.finish()}}),u=v=>e.getObjectByName(v),l=u("Pelvis"),d=u("Chest"),m=u("Head"),g=f.map(({s:v})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(x=>u(x+(v<0?"L":"R")))),_=new Se;function p(v,x,A,T,E,R,S){const M=S*Math.acos(_i.clamp((E*E+R*R-A*A-T*T)/(2*A*T),-1,1)),w=Math.atan2(R,E)-Math.atan2(T*$i(M),A+T*Zi(M));return v.rotation.set(w,0,0),x.rotation.set(M,0,0),w+M}let h=1;function b(v,x){if(n.visible=v.riding,!v.riding){h=1;return}h+=((v.speed<.22?1:0)-h)*(1-Math.exp(-x*13));const A=v.pedalPhase,T=Math.min(1,v.speed/2.4),E=.012*T*$i(A);s.rotation.x=c.rotation.x=-v.odometer/.345,a.group.rotation.y=-v.steering*.41,l.position.set(E-.024*h,.955+.006*T*Zi(A*2)-.079*h,.177-.069*h),l.rotation.set(0,0,E*1.2);const R=-.5-.11*T;d.rotation.set(R,E*1.8,-E*1.8),m.rotation.set(-R*.92,-v.steering*.28,E);for(let S=0;S<2;S++){const{s:M,foot:w,lever:y}=f[S],[U,D,I,O,B]=g[S],F=A+(M===1?0:Aa);y.rotation.x=-F,w.position.set(.114*M,.304+.164*Zi(F),.052-.164*$i(F));const K=S===0?h:0,ie=l.position.y-.008-_i.lerp(w.position.y+.126,.113,K),re=_i.lerp(l.position.z-w.position.z-.081,.061,K),le=p(U,D,.39,.377,ie,re,-1);U.rotation.z=(.034+.147*K)*M,I.rotation.set(-le,0,-U.rotation.z),_.set(.254*M,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(l.position).applyAxisAngle(Ao(0,0,1),-l.rotation.z).sub(d.position).applyAxisAngle(Ao(1,0,0),-R).sub(O.position),p(O,B,.288,.308,-_.y,-_.z,1),O.rotation.z=M*.088}}return{animate:b,vehicle:n}}class lm extends eu{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hm(t)}),this.register(function(t){return new mm(t)}),this.register(function(t){return new Tm(t)}),this.register(function(t){return new Am(t)}),this.register(function(t){return new Rm(t)}),this.register(function(t){return new _m(t)}),this.register(function(t){return new vm(t)}),this.register(function(t){return new xm(t)}),this.register(function(t){return new Mm(t)}),this.register(function(t){return new pm(t)}),this.register(function(t){return new Sm(t)}),this.register(function(t){return new gm(t)}),this.register(function(t){return new bm(t)}),this.register(function(t){return new Em(t)}),this.register(function(t){return new um(t)}),this.register(function(t){return new wm(t)}),this.register(function(t){return new Cm(t)})}load(n,t,o,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const f=vi.extractUrlBase(n);a=vi.resolveURL(f,this.path)}else a=vi.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){i?i(f):console.error(f),r.manager.itemError(n),r.manager.itemEnd(n)},c=new kc(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(f){try{r.parse(f,a,function(u){t(u),r.manager.itemEnd(n)},s)}catch(u){s(u)}},o,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,o,i){let r;const a={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===gl){try{a[Qe.KHR_BINARY_GLTF]=new ym(n)}catch(l){i&&i(l);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new Vm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const l=this.pluginCallbacks[u](f);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[l.name]=l,a[l.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const l=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(l){case Qe.KHR_MATERIALS_UNLIT:a[l]=new dm;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[l]=new Pm(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[l]=new Lm;break;case Qe.KHR_MESH_QUANTIZATION:a[l]=new Um;break;default:d.indexOf(l)>=0&&s[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}f.setExtensions(a),f.setPlugins(s),f.parse(o,i)}parseAsync(n,t){const o=this;return new Promise(function(i,r){o.parse(n,t,i,r)})}}function fm(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class um{constructor(n){this.parser=n,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let o=0,i=t.length;o<i;o++){const r=t[o];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,o="light:"+n;let i=t.cache.get(o);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let f;const u=new Te(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],rn);const l=c.range!==void 0?c.range:0;switch(c.type){case"directional":f=new ga(u),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new Zr(u),f.distance=l;break;case"spot":f=new tu(u),f.distance=l,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,f.angle=c.spot.outerConeAngle,f.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return f.position.set(0,0,0),Vn(f,c),c.intensity!==void 0&&(f.intensity=c.intensity),f.name=t.createUniqueName(c.name||"light_"+n),i=Promise.resolve(f),t.cache.add(o,i),i}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,o=this.parser,r=o.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return o._getNodeRef(t.cache,s,c)})}}class dm{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(n,t,o){const i=[];n.color=new Te(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],rn),n.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(o.assignTexture(n,"map",r.baseColorTexture,ro))}return Promise.all(i)}}class pm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class hm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(o.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(o.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(o.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ot(s,s)}return Promise.all(r)}}class mm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class gm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(o.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(o.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class _m{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],rn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(o.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ro)),a.sheenRoughnessTexture!==void 0&&r.push(o.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class vm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(o.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class xm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(o.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(s[0],s[1],s[2],rn),Promise.all(r)}}class Mm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Sm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(o.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(s[0],s[1],s[2],rn),a.specularColorTexture!==void 0&&r.push(o.assignTexture(t,"specularColorMap",a.specularColorTexture,ro)),Promise.all(r)}}class Em{constructor(n){this.parser=n,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(o.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class bm{constructor(n){this.parser=n,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:On}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(o.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Tm{constructor(n){this.parser=n,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,o=t.json,i=o.textures[n];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(o.extensionsRequired&&o.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,a)}}class Am{constructor(n){this.parser=n,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,o=this.parser,i=o.json,r=i.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=i.images[a.source];let c=o.textureLoader;if(s.uri){const f=o.options.manager.getHandler(s.uri);f!==null&&(c=f)}return o.loadTextureImage(n,a.source,c)}}class Rm{constructor(n){this.parser=n,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,o=this.parser,i=o.json,r=i.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=i.images[a.source];let c=o.textureLoader;if(s.uri){const f=o.options.manager.getHandler(s.uri);f!==null&&(c=f)}return o.loadTextureImage(n,a.source,c)}}class wm{constructor(n){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,o=t.bufferViews[n];if(o.extensions&&o.extensions[this.name]){const i=o.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=i.byteOffset||0,f=i.byteLength||0,u=i.count,l=i.byteStride,d=new Uint8Array(s,c,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,l,d,i.mode,i.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(u*l);return a.decodeGltfBuffer(new Uint8Array(m),u,l,d,i.mode,i.filter),m})})}else return null}}class Cm{constructor(n){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,o=t.nodes[n];if(!o.extensions||!o.extensions[this.name]||o.mesh===void 0)return null;const i=t.meshes[o.mesh];for(const f of i.primitives)if(f.mode!==un.TRIANGLES&&f.mode!==un.TRIANGLE_STRIP&&f.mode!==un.TRIANGLE_FAN&&f.mode!==void 0)return null;const a=o.extensions[this.name].attributes,s=[],c={};for(const f in a)s.push(this.parser.getDependency("accessor",a[f]).then(u=>(c[f]=u,c[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const u=f.pop(),l=u.isGroup?u.children:[u],d=f[0].count,m=[];for(const g of l){const _=new Cn,p=new Se,h=new Nn,b=new Se(1,1,1),v=new nu(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&h.fromBufferAttribute(c.ROTATION,x),c.SCALE&&b.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(p,h,b));for(const x in c)if(x==="_COLOR_0"){const A=c[x];v.instanceColor=new ou(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);Vc.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}}const gl="glTF",li=12,oc={JSON:1313821514,BIN:5130562};class ym{constructor(n){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,li),o=new TextDecoder;if(this.header={magic:o.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gl)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-li,r=new DataView(n,li);let a=0;for(;a<i;){const s=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===oc.JSON){const f=new Uint8Array(n,li+a,s);this.content=o.decode(f)}else if(c===oc.BIN){const f=li+a;this.body=n.slice(f,f+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Pm{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const o=this.json,i=this.dracoLoader,r=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},f={};for(const u in a){const l=ra[u]||u.toLowerCase();s[l]=a[u]}for(const u in n.attributes){const l=ra[u]||u.toLowerCase();if(a[u]!==void 0){const d=o.accessors[n.attributes[u]],m=Yo[d.componentType];f[l]=m.name,c[l]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(l,d){i.decodeDracoFile(u,function(m){for(const g in m.attributes){const _=m.attributes[g],p=c[g];p!==void 0&&(_.normalized=p)}l(m)},s,f,rn,d)})})}}class Lm{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Um{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}}class _l extends _u{constructor(n,t,o,i){super(n,t,o,i)}copySampleValue_(n){const t=this.resultBuffer,o=this.sampleValues,i=this.valueSize,r=n*i*3+i;for(let a=0;a!==i;a++)t[a]=o[r+a];return t}interpolate_(n,t,o,i){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,f=s*3,u=i-t,l=(o-t)/u,d=l*l,m=d*l,g=n*f,_=g-f,p=-2*m+3*d,h=m-d,b=1-p,v=h-d+l;for(let x=0;x!==s;x++){const A=a[_+x+s],T=a[_+x+c]*u,E=a[g+x+s],R=a[g+x]*u;r[x]=b*A+v*T+p*E+h*R}return r}}const Dm=new Nn;class Im extends _l{interpolate_(n,t,o,i){const r=super.interpolate_(n,t,o,i);return Dm.fromArray(r).normalize().toArray(r),r}}const un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ic={9728:wo,9729:Yn,9984:Sc,9985:Vi,9986:di,9987:Eo},rc={33071:Mc,33648:xc,10497:Ti},Dr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ra={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Nm={CUBICSPLINE:void 0,LINEAR:Wc,STEP:mu},Ir={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Om(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ti({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jo})),e.DefaultMaterial}function ho(e,n,t){for(const o in t.extensions)e[o]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[o]=t.extensions[o])}function Vn(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Fm(e,n,t){let o=!1,i=!1,r=!1;for(let f=0,u=n.length;f<u;f++){const l=n[f];if(l.POSITION!==void 0&&(o=!0),l.NORMAL!==void 0&&(i=!0),l.COLOR_0!==void 0&&(r=!0),o&&i&&r)break}if(!o&&!i&&!r)return Promise.resolve(e);const a=[],s=[],c=[];for(let f=0,u=n.length;f<u;f++){const l=n[f];if(o){const d=l.POSITION!==void 0?t.getDependency("accessor",l.POSITION):e.attributes.position;a.push(d)}if(i){const d=l.NORMAL!==void 0?t.getDependency("accessor",l.NORMAL):e.attributes.normal;s.push(d)}if(r){const d=l.COLOR_0!==void 0?t.getDependency("accessor",l.COLOR_0):e.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(f){const u=f[0],l=f[1],d=f[2];return o&&(e.morphAttributes.position=u),i&&(e.morphAttributes.normal=l),r&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function Bm(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,o=n.weights.length;t<o;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let o=0,i=t.length;o<i;o++)e.morphTargetDictionary[t[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gm(e){let n;const t=e.extensions&&e.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Nr(t.attributes):n=e.indices+":"+Nr(e.attributes)+":"+e.mode,e.targets!==void 0)for(let o=0,i=e.targets.length;o<i;o++)n+=":"+Nr(e.targets[o]);return n}function Nr(e){let n="";const t=Object.keys(e).sort();for(let o=0,i=t.length;o<i;o++)n+=t[o]+":"+e[t[o]]+";";return n}function aa(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hm(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const km=new Cn;class Vm{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new fm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let o=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;o=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);i=o&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||o&&i<17||r&&a<98?this.textureLoader=new Oc(this.options.manager):this.textureLoader=new iu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const o=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([o.getDependencies("scene"),o.getDependencies("animation"),o.getDependencies("camera")])}).then(function(a){const s={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:o,userData:{}};return ho(r,s,i),Vn(s,i),Promise.all(o._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],o=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let i=0,r=n.length;i<r;i++){const a=n[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(o[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,o){if(n.refs[t]<=1)return o;const i=o.clone(),r=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[f,u]of a.children.entries())r(u,s.children[f])};return r(o,i),i.name+="_instance_"+n.uses[t]++,i}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let o=0;o<t.length;o++){const i=n(t[o]);if(i)return i}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const o=[];for(let i=0;i<t.length;i++){const r=n(t[i]);r&&o.push(r)}return o}getDependency(n,t){const o=n+":"+t;let i=this.cache.get(o);if(!i){switch(n){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!i)throw new Error("Unknown type: "+n);break}this.cache.add(o,i)}return i}getDependencies(n){let t=this.cache.get(n);if(!t){const o=this,i=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return o.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],o=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){o.load(vi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(o){const i=t.byteLength||0,r=t.byteOffset||0;return o.slice(r,r+i)})}loadAccessor(n){const t=this,o=this.json,i=this.json.accessors[n];if(i.bufferView===void 0&&i.sparse===void 0){const a=Dr[i.type],s=Yo[i.componentType],c=i.normalized===!0,f=new s(i.count*a);return Promise.resolve(new on(f,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],c=Dr[i.type],f=Yo[i.componentType],u=f.BYTES_PER_ELEMENT,l=u*c,d=i.byteOffset||0,m=i.bufferView!==void 0?o.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(m&&m!==l){const h=Math.floor(d/m),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+h+":"+i.count;let v=t.cache.get(b);v||(_=new f(s,h*m,i.count*m/u),v=new ru(_,m/u),t.cache.add(b,v)),p=new gu(v,c,d%m/u,g)}else s===null?_=new f(i.count*c):_=new f(s,d,i.count*c),p=new on(_,c,g);if(i.sparse!==void 0){const h=Dr.SCALAR,b=Yo[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,A=new b(a[1],v,i.sparse.count*h),T=new f(a[2],x,i.sparse.count*c);s!==null&&(p=new on(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,R=A.length;E<R;E++){const S=A[E];if(p.setX(S,T[E*c]),c>=2&&p.setY(S,T[E*c+1]),c>=3&&p.setZ(S,T[E*c+2]),c>=4&&p.setW(S,T[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(n){const t=this.json,o=this.options,r=t.textures[n].source,a=t.images[r];let s=this.textureLoader;if(a.uri){const c=o.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,t,o){const i=this,r=this.json,a=r.textures[n],s=r.images[t],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const f=this.loadImageSource(t,o).then(function(u){u.flipY=!1,u.name=a.name||s.name||"",u.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(u.name=s.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=ic[d.magFilter]||Yn,u.minFilter=ic[d.minFilter]||Eo,u.wrapS=rc[d.wrapS]||Ti,u.wrapT=rc[d.wrapT]||Ti,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wo&&u.minFilter!==Yn,i.associations.set(u,{textures:n}),u}).catch(function(){return null});return this.textureCache[c]=f,f}loadImageSource(n,t){const o=this,i=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(l=>l.clone());const a=i.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",f=!1;if(a.bufferView!==void 0)c=o.getDependency("bufferView",a.bufferView).then(function(l){f=!0;const d=new Blob([l],{type:a.mimeType});return c=s.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(l){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const p=new nr(_);p.needsUpdate=!0,d(p)}),t.load(vi.resolveURL(l,r.path),g,void 0,m)})}).then(function(l){return f===!0&&s.revokeObjectURL(c),Vn(l,a),l.userData.mimeType=a.mimeType||Hm(a.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),l});return this.sourceCache[n]=u,u}assignTexture(n,t,o,i){const r=this;return this.getDependency("texture",o.index).then(function(a){if(!a)return null;if(o.texCoord!==void 0&&o.texCoord>0&&(a=a.clone(),a.channel=o.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){const s=o.extensions!==void 0?o.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),n[t]=a,a})}assignFinalMaterial(n){const t=n.geometry;let o=n.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+o.uuid;let c=this.cache.get(s);c||(c=new au,Er.prototype.copy.call(c,o),c.color.copy(o.color),c.map=o.map,c.sizeAttenuation=!1,this.cache.add(s,c)),o=c}else if(n.isLine){const s="LineBasicMaterial:"+o.uuid;let c=this.cache.get(s);c||(c=new su,Er.prototype.copy.call(c,o),c.color.copy(o.color),c.map=o.map,this.cache.add(s,c)),o=c}if(i||r||a){let s="ClonedMaterial:"+o.uuid+":";i&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=o.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(o))),o=c}n.material=o}getMaterialType(){return ti}loadMaterial(n){const t=this,o=this.json,i=this.extensions,r=o.materials[n];let a;const s={},c=r.extensions||{},f=[];if(c[Qe.KHR_MATERIALS_UNLIT]){const l=i[Qe.KHR_MATERIALS_UNLIT];a=l.getMaterialType(),f.push(l.extendParams(s,r,t))}else{const l=r.pbrMetallicRoughness||{};if(s.color=new Te(1,1,1),s.opacity=1,Array.isArray(l.baseColorFactor)){const d=l.baseColorFactor;s.color.setRGB(d[0],d[1],d[2],rn),s.opacity=d[3]}l.baseColorTexture!==void 0&&f.push(t.assignTexture(s,"map",l.baseColorTexture,ro)),s.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,s.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(s,"metalnessMap",l.metallicRoughnessTexture)),f.push(t.assignTexture(s,"roughnessMap",l.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=ht);const u=r.alphaMode||Ir.OPAQUE;if(u===Ir.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===Ir.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==It&&(f.push(t.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new Ot(1,1),r.normalTexture.scale!==void 0)){const l=r.normalTexture.scale;s.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&a!==It&&(f.push(t.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==It){const l=r.emissiveFactor;s.emissive=new Te().setRGB(l[0],l[1],l[2],rn)}return r.emissiveTexture!==void 0&&a!==It&&f.push(t.assignTexture(s,"emissiveMap",r.emissiveTexture,ro)),Promise.all(f).then(function(){const l=new a(s);return r.name&&(l.name=r.name),Vn(l,r),t.associations.set(l,{materials:n}),r.extensions&&ho(i,l,r),l})}createUniqueName(n){const t=cu.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,o=this.extensions,i=this.primitiveCache;function r(s){return o[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return ac(c,s,t)})}const a=[];for(let s=0,c=n.length;s<c;s++){const f=n[s],u=Gm(f),l=i[u];if(l)a.push(l.promise);else{let d;f.extensions&&f.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=r(f):d=ac(new Yt,f,t),i[u]={primitive:f,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(n){const t=this,o=this.json,i=this.extensions,r=o.meshes[n],a=r.primitives,s=[];for(let c=0,f=a.length;c<f;c++){const u=a[c].material===void 0?Om(this.cache):this.getDependency("material",a[c].material);s.push(u)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(c){const f=c.slice(0,c.length-1),u=c[c.length-1],l=[];for(let m=0,g=u.length;m<g;m++){const _=u[m],p=a[m];let h;const b=f[m];if(p.mode===un.TRIANGLES||p.mode===un.TRIANGLE_STRIP||p.mode===un.TRIANGLE_FAN||p.mode===void 0)h=r.isSkinnedMesh===!0?new lu(_,b):new st(_,b),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),p.mode===un.TRIANGLE_STRIP?h.geometry=Zs(h.geometry,Gc):p.mode===un.TRIANGLE_FAN&&(h.geometry=Zs(h.geometry,qr));else if(p.mode===un.LINES)h=new _a(_,b);else if(p.mode===un.LINE_STRIP)h=new fu(_,b);else if(p.mode===un.LINE_LOOP)h=new uu(_,b);else if(p.mode===un.POINTS)h=new du(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(h.geometry.morphAttributes).length>0&&Bm(h,r),h.name=t.createUniqueName(r.name||"mesh_"+n),Vn(h,r),p.extensions&&ho(i,h,p),t.assignFinalMaterial(h),l.push(h)}for(let m=0,g=l.length;m<g;m++)t.associations.set(l[m],{meshes:n,primitives:m});if(l.length===1)return r.extensions&&ho(i,l[0],r),l[0];const d=new In;r.extensions&&ho(i,d,r),t.associations.set(d,{meshes:n});for(let m=0,g=l.length;m<g;m++)d.add(l[m]);return d})}loadCamera(n){let t;const o=this.json.cameras[n],i=o[o.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return o.type==="perspective"?t=new Ro(_i.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):o.type==="orthographic"&&(t=new Nc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),o.name&&(t.name=this.createUniqueName(o.name)),Vn(t,o),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],o=[];for(let i=0,r=t.joints.length;i<r;i++)o.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?o.push(this.getDependency("accessor",t.inverseBindMatrices)):o.push(null),Promise.all(o).then(function(i){const r=i.pop(),a=i,s=[],c=[];for(let f=0,u=a.length;f<u;f++){const l=a[f];if(l){s.push(l);const d=new Cn;r!==null&&d.fromArray(r.array,f*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new pu(s,c)})}loadAnimation(n){const t=this.json,o=this,i=t.animations[n],r=i.name?i.name:"animation_"+n,a=[],s=[],c=[],f=[],u=[];for(let l=0,d=i.channels.length;l<d;l++){const m=i.channels[l],g=i.samplers[m.sampler],_=m.target,p=_.node,h=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",h)),c.push(this.getDependency("accessor",b)),f.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(f),Promise.all(u)]).then(function(l){const d=l[0],m=l[1],g=l[2],_=l[3],p=l[4],h=[];for(let b=0,v=d.length;b<v;b++){const x=d[b],A=m[b],T=g[b],E=_[b],R=p[b];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const S=o._createAnimationTracks(x,A,T,E,R);if(S)for(let M=0;M<S.length;M++)h.push(S[M])}return new zc(r,void 0,h)})}createNodeMesh(n){const t=this.json,o=this,i=t.nodes[n];return i.mesh===void 0?null:o.getDependency("mesh",i.mesh).then(function(r){const a=o._getNodeRef(o.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,f=i.weights.length;c<f;c++)s.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(n){const t=this.json,o=this,i=t.nodes[n],r=o._loadNodeShallow(n),a=[],s=i.children||[];for(let f=0,u=s.length;f<u;f++)a.push(o.getDependency("node",s[f]));const c=i.skin===void 0?Promise.resolve(null):o.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(f){const u=f[0],l=f[1],d=f[2];d!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(d,km)});for(let m=0,g=l.length;m<g;m++)u.add(l[m]);return u})}_loadNodeShallow(n){const t=this.json,o=this.extensions,i=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],a=r.name?i.createUniqueName(r.name):"",s=[],c=i._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(i.getDependency("camera",r.camera).then(function(f){return i._getNodeRef(i.cameraCache,r.camera,f)})),i._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let u;if(r.isBone===!0?u=new hu:f.length>1?u=new In:f.length===1?u=f[0]:u=new Vc,u!==f[0])for(let l=0,d=f.length;l<d;l++)u.add(f[l]);if(r.name&&(u.userData.name=r.name,u.name=a),Vn(u,r),r.extensions&&ho(o,u,r),r.matrix!==void 0){const l=new Cn;l.fromArray(r.matrix),u.applyMatrix4(l)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=n,u}),this.nodeCache[n]}loadScene(n){const t=this.extensions,o=this.json.scenes[n],i=this,r=new In;o.name&&(r.name=i.createUniqueName(o.name)),Vn(r,o),o.extensions&&ho(t,r,o);const a=o.nodes||[],s=[];for(let c=0,f=a.length;c<f;c++)s.push(i.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let u=0,l=c.length;u<l;u++)r.add(c[u]);const f=u=>{const l=new Map;for(const[d,m]of i.associations)(d instanceof Er||d instanceof nr)&&l.set(d,m);return u.traverse(d=>{const m=i.associations.get(d);m!=null&&l.set(d,m)}),l};return i.associations=f(r),r})}_createAnimationTracks(n,t,o,i,r){const a=[],s=n.name?n.name:n.uuid,c=[];Zn[r.path]===Zn.weights?n.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(s);let f;switch(Zn[r.path]){case Zn.weights:f=hs;break;case Zn.rotation:f=ms;break;case Zn.translation:case Zn.scale:f=ps;break;default:switch(o.itemSize){case 1:f=hs;break;case 2:case 3:default:f=ps;break}break}const u=i.interpolation!==void 0?Nm[i.interpolation]:Wc,l=this._getArrayFromAccessor(o);for(let d=0,m=c.length;d<m;d++){const g=new f(c[d]+"."+Zn[r.path],t.array,l,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const o=aa(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*o;t=i}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(o){const i=this instanceof ms?Im:_l;return new i(this.times,this.values,this.getValueSize()/3,o)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function zm(e,n,t){const o=n.attributes,i=new vu;if(o.POSITION!==void 0){const s=t.json.accessors[o.POSITION],c=s.min,f=s.max;if(c!==void 0&&f!==void 0){if(i.set(new Se(c[0],c[1],c[2]),new Se(f[0],f[1],f[2])),s.normalized){const u=aa(Yo[s.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new Se,c=new Se;for(let f=0,u=r.length;f<u;f++){const l=r[f];if(l.POSITION!==void 0){const d=t.json.accessors[l.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){const _=aa(Yo[d.componentType]);c.multiplyScalar(_)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(s)}e.boundingBox=i;const a=new xu;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=a}function ac(e,n,t){const o=n.attributes,i=[];function r(a,s){return t.getDependency("accessor",a).then(function(c){e.setAttribute(s,c)})}for(const a in o){const s=ra[a]||a.toLowerCase();s in e.attributes||i.push(r(o[a],s))}if(n.indices!==void 0&&!e.index){const a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});i.push(a)}return yt.workingColorSpace!==rn&&"COLOR_0"in o&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),Vn(e,n),zm(e,n,t),Promise.all(i).then(function(){return n.targets!==void 0?Fm(e,n.targets,t):e})}async function Wm(e=va){const n=new AbortController,t=setTimeout(()=>n.abort(),18e3);try{let o=function(J,de,Xe){Re=.16+.84*Xe,D.material.opacity=.38*de;const Fe=J.x/Math.max(.85,J.y),Ue=J.z/Math.max(.85,J.y);Fe===ie&&Ue===re||(ie=Fe,re=Ue,D.position.set(-.88*Fe,.019-.88*(Fe*E.x+Ue*E.z),-.88*Ue),K=-1,i())},i=function(){if(!(ee<.02&&K>=0&&K<.02&&!le)){K=ee,y.updateMatrixWorld(!0),I.clearRect(0,0,128,128),I.strokeStyle="#121924",I.lineCap="round",I.lineJoin="round";for(const{nodes:J,size:de}of B)I.beginPath(),I.lineWidth=de,J.forEach((Xe,Fe)=>{F.setFromMatrixPosition(Xe.matrixWorld).sub(y.position);const Ue=Xe.name==="Head"?.155:0,N=64+40*(F.x-ie*(F.y+X+Ue-.88)),Ze=64+40*(F.z-re*(F.y+X+Ue-.88));Fe?I.lineTo(N,Ze):(I.moveTo(N,Ze),I.lineTo(N+.1,Ze))}),I.stroke();if(d.vehicle.visible){I.lineWidth=1.9;const J=(de,Xe,Fe=!1)=>{F.set(0,de,Xe).applyMatrix4(d.vehicle.matrixWorld).sub(y.position);const Ue=64+40*(F.x-ie*(F.y-.88)),N=64+40*(F.z-re*(F.y-.88));Fe?I.moveTo(Ue,N):I.lineTo(Ue,N)};I.beginPath();for(const de of[-.535,.55])for(let Xe=0;Xe<=24;Xe++){const Fe=Xe*Math.PI/12;J(.345+.317*Math.sin(Fe),de+.317*Math.cos(Fe),!Xe)}J(.345,.55,!0),J(.306,.05),J(.69,-.43),J(.345,-.535),J(.345,.55,!0),J(.74,.16),J(.78,-.4),J(.96,-.43),I.stroke()}U.needsUpdate=!0}},r=function(J,de,Xe){if((y.position.x!==J.x||y.position.z!==J.z)&&(E=e(J.x,J.z),E.x=dt(E.x,-.18,.18),E.z=dt(E.z,-.18,.18),w.quaternion.setFromUnitVectors(x,A.set(-E.x,1,-E.z).normalize()),p.setFromUnitVectors(_,A),D.quaternion.copy(w.quaternion),D.position.set(-.88*ie,.019-.88*(ie*E.x+re*E.z),-.88*re)),y.position.set(J.x,J.y+.003,J.z),h.setFromAxisAngle(_,-J.facing),c.quaternion.copy(p).multiply(h),J.riding){const Ze=Math.sin(J.facing),Be=-Math.cos(J.facing),ke=at(J.x+Ze*.535,J.z+Be*.535),ye=at(J.x-Ze*.55,J.z-Be*.55),Ke=Math.atan2(ke-ye,1.085);y.position.y=Math.max(y.position.y-.04,(ke+ye)*.5+.003),c.quaternion.copy(h),c.rotateX(Ke),c.rotateZ(J.lean)}c.visible=!Xe,X=J.lift;const Fe=J.facing+J.duck+2*J.prone+J.lift+J.landing+J.peekX;le=Math.abs(Fe-ue)>5e-4,ue=Fe,w.position.y=.013-X,w.material.opacity=1-.88*X,w.scale.y=1+J.prone*.68,w.scale.x=1+J.prone*.44,D.position.y=.019-.88*(ie*E.x+re*E.z)-X,ee+=(J.speed-ee)*(1-Math.exp(-de*23));const Ue=dt(ee/.48,0,1),N=dt((ee-1.8)/1.9,0,1);R.weight=1-Ue,S.weight=Ue*(1-N),M.weight=Ue*N,ae=J.stride,S.timeScale=M.timeScale=0,S.time=ae*S.getClip().duration,M.time=ae*M.getClip().duration;for(const{bone:Ze,q:Be,pos:ke}of T)Ze.quaternion.copy(Be),Ze.position.copy(ke);f.update(de);for(const{bone:Ze,q:Be,pos:ke}of T)Be.copy(Ze.quaternion),ke.copy(Ze.position);m(J,de),b.copy(h).invert().multiply(p).multiply(h).invert(),v.quaternion.premultiply(b),oe+=(J.turning-oe)*(1-Math.exp(-de*10)),v.rotateZ(-oe*.022*Ue),v.rotateX(-.04*dt((J.speed-ee)*3,-1,1)),u.rotateY(-.085*oe),J.riding!==d.vehicle.visible&&(K=-1),d.animate(J,de),i()};const a=await fetch(Su("penjelajah.glb"),{signal:n.signal});if(!a.ok)throw Error();const s=await new lm().parseAsync(await a.arrayBuffer(),""),c=s.scene,f=new Mu(c),u=c.getObjectByName("Head"),l=c.clone(!0),d=cm(c),m=rm(c),g=Vt("kain");c.traverse(J=>{J instanceof st&&(J.receiveShadow=!0,J.material.name==="Kain"&&(J.material.map=g,J.material.needsUpdate=!0))});const _=new Se(0,1,0),p=new Nn,h=new Nn,b=new Nn,v=c.getObjectByName("Chest"),x=new Se(0,0,1),A=new Se,T=["Pelvis","Chest","Head",...["L","R"].flatMap(J=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(de=>de+J))].map(J=>{const de=c.getObjectByName(J);return{bone:de,q:de.quaternion.clone(),pos:de.position.clone()}});let E=e(0,0);const[R,S,M]=["Idle","Walk","Run"].map(J=>f.clipAction(zc.findByName(s.animations,J)).play()),w=new st(new yn(1.26,1.07),new It({map:Pn(96,96,J=>{const de=J.createRadialGradient(48,48,0,48,48,48);de.addColorStop(0,"#151323cc"),de.addColorStop(.52,"#211d2c66"),de.addColorStop(1,"#16132200"),J.fillStyle=de,J.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));w.quaternion.setFromUnitVectors(new Se(0,0,1),new Se(-E.x,1,-E.z).normalize());const y=new In;y.add(c,w);const U=Pn(128,128,()=>{});U.name="cast";const D=new st(new yn(3.2,3.2),new It({map:U,transparent:!0,depthWrite:!1,opacity:.38}));D.quaternion.copy(w.quaternion),D.position.set(-.7,.019-.7*E.x-.35*E.z,-.35),y.add(D);const I=U.image.getContext("2d",{willReadFrequently:!0}),O=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const J of["L","R"])O.push([["Thigh"+J,"Calf"+J,"Shoe"+J],6.5],[["UpperArm"+J,"Forearm"+J],6]);const B=O.map(([J,de])=>({nodes:J.map(Xe=>c.getObjectByName(Xe)),size:de})),F=new Se;let K=-1,ie=.84,re=.4,le=!0,ue=0,X=0,ee=0,ae=0,oe=0,Re=1;return{root:y,pedestrian:l,update:r,shadows:o,dispose(){f.stopAllAction(),f.uncacheRoot(c)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(t)}}const Bn="#191a1c",fi="#a6a9aa",mo="#525657",Xm="#f5efc6",Km="#303033";function ui(e,n,t,o,i=!1){const r=new $e(e,n,t),a=(u,l,d,m=mo,g=6)=>r.rod(u,l,d,d,m,g,"vehicle"),s=(u,l,d,m,g,_,p)=>r.box(u,l,d,m,g,_,p,"vehicle");r.block(0,0,1.925,.55,1.24),r.ao(0,0,2.82,1.31,.049);function c(u,l,d=12){let m;for(const[g,_,p,h,b=0]of u){const v=Array.from({length:d},(x,A)=>[g,_+p*ze(A*dn/d),b+h*We(A*dn/d)]);if(m)for(let x=0;x<d;x++){const A=(x+1)%d,T=Ae(l,.79+.32*ze(x*dn/d)),E=Ae(l,.79+.32*ze(A*dn/d));r.face(m[x],m[A],v[A],v[x],[T,E,E,T],"vehicle")}m=v}}function f(u,l,d,m,g,_=22){for(let p=0;p<_;p++){const h=dn*p/_,b=dn*(p+1)/_;for(const v of[-1,1]){const x=(A,T,E)=>[u+ze(A)*T,.328+We(A)*T,v*E];r.face(x(h,l-m,d*.82),x(b,l-m,d*.82),x(b,l,d),x(h,l,d),g,"vehicle"),r.face(x(h,l,d),x(b,l,d),x(b,l+m*.31,0),x(h,l+m*.31,0),g,"vehicle")}}}for(const u of[-.624,.624]){r.ao(u,0,.42,.31,.05),f(u,.269,.057,.069,Bn),f(u,.21,.039,.019,fi),a([u,.328,-.084],[u,.328,.084],.056,mo,10);for(let l=0;l<10;l++){const d=l*dn/10;a([u,.328,0],[u+.205*ze(d),.328+.205*We(d),0],.01,fi,4)}for(const l of[-1,1])s(u,.329,l*.087,.035,.038,.016,fi),u>0?a([u,.33,l*.078],[.442,.846,l*.079],.027,fi):(a([u,.33,l*.082],[-.42,.664,l*.113],.031,"#814536"),a([u,.33,l*.086],[-.089,.319,l*.091],.039,mo))}c([[-.93,.757,0,0],[-.772,.718,.079,.126],[-.433,.618,.15,.183],[-.173,.553,.176,.175],[.073,.417,.045,.117],[.143,.368,0,0]],o),c([[-.89,.817,0,0],[-.784,.811,.05,.132],[-.54,.806,.074,.174],[-.279,.763,.071,.178],[-.098,.746,.05,.116],[-.051,.734,0,0]],Km),c([[-.92,.72,0,0],[-.905,.734,.045,.119],[-.783,.725,.043,.112]],"#bd1d1a",8),c([[-.151,.413,0,0],[.047,.383,.084,.148],[.289,.4,.084,.14],[.389,.482,.12,.16],[.469,.671,.19,.194],[.55,.815,.111,.146],[.595,.846,0,0]],o),c([[.334,.516,0,0],[.446,.584,.054,.096],[.67,.618,.049,.085],[.831,.573,0,0]],o,8),c([[.302,.982,0,0],[.413,1.014,.115,.188],[.598,1.019,.116,.197],[.664,1.01,0,0]],o,10),c([[.58,1.031,.086,.135],[.642,1.023,.073,.123],[.674,1.022,0,0]],Xm,10),a([.373,.487,0],[.437,1.009,0],.055,Bn),a([.482,1,0],[.342,.983,-.384],.025,Bn),a([.482,1,0],[.342,.983,.384],.025,Bn),a([-.205,.389,-.144],[-.205,.389,.144],.121,mo,12),s(-.222,.326,0,.33,.147,.289,Bn),a([-.84,.349,.153],[-.123,.254,.153],.061,mo,12),a([-.802,.352,.185],[-.276,.285,.185],.048,fi,9),a([-.19,.37,-.125],[-.339,.034,-.314],.018,mo),s(-.844,.557,0,.036,.146,.245,Bn),s(.62,.828,0,.043,.097,.275,Bn);for(const u of[-1,1]){const l=u*.182;a([.426,1.052,l],[.417,1.261,l*1.83],.009,mo),c([[.38,1.27,0,0,l*1.85],[.397,1.27,.052,.087,l*1.85],[.441,1.27,.043,.076,l*1.85],[.451,1.27,0,0,l*1.85]],Bn,8),a([.52,1.01,l],[.577,1.01,l],.038,"#db932e"),a([-.682,.699,l*.76],[-.23,.615,l*1.02],.012,"#c8c6b6",4),a([-.166,.319,0],[-.166,.319,l*1.35],.019,Bn,5)}i&&(c([[-.71,.986,0,0],[-.65,.997,.107,.118],[-.522,1.021,.156,.16],[-.394,1,.13,.125],[-.352,1,.084,.069],[-.341,.953,0,0]],"#dcdfd7"),c([[-.476,1.015,.063,.163],[-.383,1.021,.081,.142],[-.323,1.015,.053,.074],[-.32,1.019,0,0]],"#33434e"))}function Ym(){ui(5.64,-8.94,.134,"#493b38"),ui(-8.12,Je(-8.12)+1.118,-.173,"#394857",!0),ui(Le(-124)+4.8,-124,De*.48,"#853326"),ui(Le(39)-2.72,39,-De*.62,"#283333",!0),ui(-34.6,Je(-34.6)+1.91,-.58,"#873836")}function jm(e,n,t){const o=new Se(0,1,0),i=new bc().setFromNormalAndCoplanarPoint(o,new Se(0,.038,0)),r=new Ro,a=new Se,s=new Se,c=new Se,f=new Set(["teras","windows","palm","roof","fronds","foliage","bulbs","far","solid"]);for(const g of n.children)(g.isLight||g===t||f.has(g.name))&&g.layers.enable(1);r.layers.set(1);let u,l="",d=-10;function m(g,_,p,h,b){if(!e||h==="Rendah"||b<.76||_.water<.07){Tn.reflection.value=0;return}const v=h==="Tinggi"?512:320,x=_.key+":"+v+":"+g.aspect+":"+g.fov;if(g.getWorldDirection(a),u&&l===x&&p-d<.95&&(p-d<(h==="Tinggi"?.088:.142)||s.distanceToSquared(g.position)<.006&&a.distanceToSquared(c)<7e-5))return;l=x,d=p,c.copy(a),s.copy(g.position),u||(u=new Po(v,Math.round(v*.67)),Tn.sheet.value=u.texture),u.setSize(v,Math.round(v*.67));const A=s.x+c.x*6,T=s.z+c.z*6,E=va(A,T);o.set(-E.x,1,-E.z).normalize(),i.setFromNormalAndCoplanarPoint(o,new Se(A,mt(A,T)+.038,T)),r.position.copy(s).addScaledVector(o,-2*i.distanceToPoint(s)),r.up.set(0,1,0).applyQuaternion(g.quaternion).reflect(o),r.lookAt(a.reflect(o).add(r.position)),r.projectionMatrix.copy(g.projectionMatrix),r.projectionMatrixInverse.copy(g.projectionMatrixInverse),r.updateMatrixWorld(),Tn.mirrorProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const R=e.getRenderTarget(),S=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{e.setRenderTarget(u),e.render(n,r),Tn.reflection.value=.94}finally{e.setRenderTarget(R),e.shadowMap.needsUpdate=S}}return{update:m,dispose(){Tn.sheet.value=null,u?.dispose()}}}function qm(e){const t=new Yt,o=new Float32Array(8500*6),i=new Float32Array(8500*2);for(let l=0;l<8500;l++){const d=Math.random(),m=Math.random(),g=Math.random();o.set([d,m,g,d,m,g],6*l),i[2*l+1]=1}t.setAttribute("position",new on(o,3)),t.setAttribute("tip",new on(i,1));const r={drift:{value:0},tick:{value:0},wind:{value:0},strength:{value:0},baseTint:{value:new Te}},a=new qn({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
    uniform float drift,tick,wind,strength;
    attribute float tip;
    varying float opacity;
    void main(){
      vec3 bounds=vec3(30.,13.,30.);
      float randomSpeed=fract(position.y*153.338);
      vec3 velocity=vec3(wind*3.2,-7.8-randomSpeed*2.94,wind*1.49);
      vec3 offset=mod(position*bounds+vec3(3.2*drift,velocity.y*tick,1.49*drift)-cameraPosition+bounds*.5,bounds)-bounds*.5;
      float r=length(offset);
      float fade=smoothstep(.46,1.9,r)*(1.-smoothstep(8.,14.,r));
      offset.y+=.9;
      offset+=velocity*(.009+.009*randomSpeed)*tip;
      opacity=fade*(.128+.164*randomSpeed)*(.74+.26*tip)*(.85+.15*strength);
      gl_Position=projectionMatrix * viewMatrix * vec4(offset+cameraPosition,1.);
    }`,fragmentShader:`
    varying float opacity;
    uniform vec3 baseTint;
    void main(){
      gl_FragColor=vec4(baseTint,opacity);
      #include <colorspace_fragment>
    }`}),s=new _a(t,a);s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,s.name="Hujan",e.add(s);let c=0,f=0,u=0;return(l,d,m,g)=>{const _=Math.min(.25,Math.max(0,d-u));if(u=d,s.visible=l.rain>.001,!s.visible)return;const p=m==="Rendah"?3100:m==="Sedang"?6400:8500;t.setDrawRange(0,2*Math.floor(p*l.rain*(g?.36:1))),c+=_,f+=_*l.wind*(.86+.14*Math.sin(d*.57)),r.tick.value=c,r.wind.value=l.wind,r.drift.value=f,r.strength.value=l.rain,r.baseTint.value.setRGB(.69,.81,.96).multiplyScalar(.45+.55*l.day)}}const Go=(e,n,t)=>new Te(e).lerp(new Te(n),t),wi=e=>Math.max(0,Math.min(1,e)),sa=2*Math.PI,ca={seconds:{value:0},strength:{value:.14}},sc=["foliage","fronds","meadow","verge"];function $m(e){e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",je.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )",".59 + .31 * abs(dot(geometryNormal,directLight.direction))")),e.fragmentShader=e.fragmentShader.replace("#include <fog_fragment>",je.fog_fragment.replace("fogColor, fogFactor","fogColor * vec3(.72,.84,.86), fogFactor")),Object.assign(e.uniforms,ca),e.vertexShader=`uniform float seconds; uniform float strength;
`+e.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.65+.22*sin(dot(position.xz,vec2(.13,.19))-.87*seconds)+.13*sin(dot(position.xz,vec2(.23,-.08))-.42*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `)}function Zm(e){const n=e.material.map,t=Pn(1536,768,()=>{}),o=t.image,i=o.getContext("2d"),r=o.width,a=o.height;t.name="liveSky",e.material.color.set(16777215),tt.windows.onBeforeCompile=c=>{c.uniforms.skyGlass={value:t},c.uniforms.skyYaw={value:e.rotation.y},c.fragmentShader=`uniform sampler2D skyGlass; uniform float skyYaw;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `)};let s="";return c=>{const f=c.key+"-"+!!n.image;if(f===s)return;s=f;const{gold:u,day:l,night:d,cloud:m,fog:g,dir:_}=c,p=1-l,h=Go(1334714,12898010,m).lerp(new Te(330788),p),b=c.mist.clone().lerp(new Te(16751698),u*.76).lerp(new Te(2635863),d*.6),v=i.createLinearGradient(0,0,0,.56*a);if(v.addColorStop(0,h.getStyle()),v.addColorStop(.53,h.clone().lerp(b,.21).getStyle()),v.addColorStop(.89,b.getStyle()),v.addColorStop(1,c.mist.getStyle()),i.fillStyle=v,i.fillRect(0,0,r,a),n.image?.width>4&&(i.globalAlpha=(.82-.32*u-m*.47*(1-c.rain))*(.13+l*.87)*(1-.72*g),i.filter="saturate("+Math.max(.01,1-m*1.05)+") brightness("+(1.12+m*.17-.46*c.rain)+")",i.drawImage(n.image,0,0,r,a),i.filter="none",i.globalAlpha=1),d>.1&&m<.8)for(let E=1;E<720;E++){const R=Math.sin(E*78.298)*5261.133;i.fillStyle="rgba(234,243,255,"+d*(1-m)*(.23+.65*(R-Math.floor(R)))+")",i.fillRect(E*271.147%r,Math.abs(Math.cos(E*31.181))*a*.449,E%7?1:1.74,E%7?1:1.74)}const x=_.clone().applyAxisAngle(new Se(0,1,0),-e.rotation.y),A=(Math.atan2(x.z,-x.x)/sa+1)%1*r,T=a*(.5-Math.asin(x.y)/Math.PI);i.globalAlpha=(1-m*.99)*(1-g)*wi(l+d+.1);for(const E of[A-r,A,A+r]){const R=i.createRadialGradient(E,T,1,E,T,d>.6?64:170);R.addColorStop(0,d>.6?"#f8faff":"#fff8da"),R.addColorStop(.11,d>.6?"#9abced87":"#ffdc867d"),R.addColorStop(1,d>.6?"#73a5fc00":"#ffab4700"),i.fillStyle=R,i.fillRect(E-180,T-180,360,360),i.fillStyle=d>.6?"#e1edff":"#fff7d9",i.beginPath(),i.ellipse(E,T,5.4/Math.max(.23,Math.hypot(_.x,_.z)),5.4,0,0,sa),i.fill()}i.globalAlpha=1,t.needsUpdate=!0,e.material.map=t}}function Qm(e){const{altitude:n,cloud:t,day:o,gold:i,night:r,fog:a,rain:s,sun:c,heat:f}=e,u=n<-.09?-1:1,l=new Se(u*Math.cos(e.a),Math.max(.07,n*u),.145+.14*Math.cos(e.a)).normalize(),d=Go(13623519,12569297,t).lerp(new Te(16758147),i*.75).lerp(new Te(2373199),1-o),m=Go(15200255,15528442,t).lerp(new Te(16763301),i*.47).lerp(new Te(9547483),1-o),g=Go(16047300,15391946,t).lerp(new Te(7834802),1-o),_=Go(16774375,16747335,i).lerp(new Te(10865407),1-o),p=o*c*3.12*f+r*.32*(1-t*.79),h=.625+o*(.73+t*1.19-1.02*s-.2*i),b=Go(16185847,14936303,t).lerp(new Te(16623477),i*.66).lerp(new Te(8560083),1-o).multiplyScalar(.16+o*(.91-.25*t-.22*s)*f);return{...e,dir:l,mist:d,hemi:h,power:p,tint:b,ambient:m,ground:g,sun:_,glow:Math.max(r,1-o),shadow:wi(p/2.4)}}function Jm(e,n,t,o){const i=Zm(n);let r="",a,s="";const c=Pn(96,96,(g,_,p)=>{const h=g.createRadialGradient(48,48,1,48,48,48);h.addColorStop(0,"#fffcef"),h.addColorStop(.14,"#ffde9ca1"),h.addColorStop(.38,"#ffae5d3b"),h.addColorStop(1,"#ff993300"),g.fillStyle=h,g.fillRect(0,0,_,p)}),f=Array.from({length:7},()=>{const g=new st(new yn(3.85,3.85),new It({map:c,transparent:!0,blending:or,depthWrite:!1}));return g.visible=!1,e.add(g),g}),u=new Zr(16759402,0,12,1.87),l=new Zr(16760692,0,11,1.78);o&&e.add(l,u);for(const g of sc)tt[g].onBeforeCompile=$m;const d=e2(o?qm(e):null);return(g,_,p,h,b)=>{const v=b?"ref":Math.floor(Pi.minute)+Pi.preset+Pi.values.join("/"),x=v!==r||h!==s;if(x){r=v,s=h,a=Qm(Eu(b?{minute:555,values:[8,0,0,17,0],preset:"Cerah"}:Pi)),e.userData.weather=a,Object.assign(e.fog,Xc(a.fog,h)),e.fog.color.copy(a.mist),e.background.copy(a.mist),tt.far.color.copy(a.mist).multiplyScalar(1.23),tt.far.color.r*=1.24,tt.far.color.lerp(a.mist,.5),tt.far.color.multiplyScalar(1.02+.29*a.cloud*a.day);for(const A of sc){const T=tt[A];T.isMeshBasicMaterial?T.color.copy(a.tint).multiplyScalar(.86):T.color.setRGB(.91,.91,1.13).multiplyScalar(1.02+a.cloud*.19+a.night*.09)}tt.asphalt.roughness=1-.39*a.water,tt.asphalt.normalScale.setScalar(.57-.27*a.water),tt.asphalt.color.setScalar(1-.16*a.water),Tn.water.value=a.water,Tn.haze.value.copy(a.mist),tt.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.025+.58*a.glow),tt.windows.emissive.setRGB(5.6,2.24,.58).multiplyScalar(a.glow),tt.pools.opacity=a.glow*(o?.38:.68),tt.bulbs.color.setRGB(.72+1.5*a.glow,.69+.71*a.glow,.57+.31*a.glow),ca.strength.value=a.wind}if(i(a),t(g.x,g.z,a,x),a.glow>.015){const A=[];for(const[T,E,R]of Sa){const S=Math.hypot(T-g.x,E-g.z);S<58&&A.push({x:T,z:E,y:mt(T,E)+R,d:S})}A.sort((T,E)=>T.d-E.d);for(let T=0;T<f.length;T++){const E=f[T],R=A[T];if(E.visible=!!R,R&&(E.position.set(R.x,R.y-.066,R.z),E.quaternion.copy(_.quaternion),E.material.opacity=a.glow*.81*wi((58-R.d)/22)),T>1||!o)continue;const S=T===0?l:u;R?(S.position.set(R.x,R.y-.18,R.z),S.intensity=a.glow*(T?50:55)*wi((27-R.d)/7)):S.intensity=0}}else{l.intensity=u.intensity=0;for(const A of f)A.visible=!1}return Tn.rainClock.value.set(p,a.rain),ca.seconds.value=p,d(a,p,h,_),a}}function e2(e){const n=document.getElementById("weatherFX"),t=n.getContext("2d"),o=matchMedia("(prefers-reduced-motion:reduce)").matches,i=Array.from({length:860},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);let r=6,a=-100,s=!0;return(c,f,u,l)=>{if(e&&e(c,f,u,o),c.rain<=0){s||t.clearRect(0,0,n.width,n.height),s=!0,r=f+5,gs(c);return}const d=Math.min(u==="Rendah"?1:1.35,devicePixelRatio),m=Math.ceil(innerWidth*d),g=Math.ceil(innerHeight*d);(n.width!==m||n.height!==g)&&(n.width=m,n.height=g),t.clearRect(0,0,m,g),s=!1;let _=!1;if(c.storm&&f>r&&(r=f+6+Math.random()*9,a=f,_=!0),c.storm&&!o&&f-a<.29&&(t.fillStyle="rgba(204,220,255,"+.19*(1-(f-a)/.29)+")",t.fillRect(0,0,m,g)),gs(c,_),e)return;const p=Math.min(i.length,(u==="Rendah"?344:u==="Sedang"?584:850)*(o?.52:1)*c.rain),h=c.wind*.47*(.85+.15*Math.sin(f*.56));t.lineCap="round";for(let v=0;v<3;v++){t.lineWidth=(.62+.35*v)*d,t.strokeStyle="rgba(209,227,243,"+(.16+v*.084)*(.68+c.day*.32)+")",t.beginPath();for(let x=v;x<p;x+=3){const[A,T,E,R]=i[x],S=.64+v*.63+.48*E,M=f*S+T,w=M%1,y=(A+h*M*g/(m+80)+Math.floor(M)*.431)%1*(m+80)-40,U=w*(g+60)-30,D=(5+5.4*v+7*R)*(c.rain*.57+.62)*d;t.moveTo(y,U),t.lineTo(y+h*D,U+D)}t.stroke()}const b=wi(.53+l.matrixWorld.elements[9]*l.projectionMatrix.elements[5]*.5);t.lineWidth=d,t.strokeStyle="rgba(218,231,242,.24)",t.beginPath();for(let v=0;v<p*.16;v++){const[x,A,T,E]=i[v],R=f*2.8+x,S=R%1;if(S>.57)continue;const M=g*(b+(1-b)*(.21+T*.79)),w=m*((A+Math.floor(R)*.192)%1);Math.abs(w-m*.5)<m*.084&&M<g*.91||(t.moveTo(w+S*12*T,M),t.ellipse(w,M,S*12*T,S*2.7*T,0,0,sa))}t.stroke()}}function t2(e,n){const t=(.87+.064*Math.cos(e*4.7+n*17.1))*(e===0?.51:e===1?.71:1);return[.81*t,.803*t,.764*t]}function n2(e){const{x:n,z:t,d:o,yaw:i}=e,r=e.w-2.74,a=new $e(n,t,i).at(-.86,-.18);a.levelHouse(r,o,.4);const s=new $e(n,t,i);s.level=a.level,s.box(0,.08,0,e.w,.42,e.d,"#827868","cement",4);const c=o/2,f=r/2,u=3.39,l=c-2.54;a.box(0,-.36,0,r-.04,.82,o-.04,"#595442","cement",1.8),a.box(0,.2,0,r,.4,o,"#827769","cement",2),a.box(0,1.81,-1.27,r,2.98,o-2.54,"#afa79a","cement",3),Et(a,0,.4,l+.02,r,2.94,!1,[.63,1.68,1.24]);const d=a.at(0,l+.08);d.box(0,1.55,0,1.28,2.32,.12,"#38251f");for(const b of[-1,1]){d.box(b*.517,1.56,.071,.096,2.22,.05,"#684135"),a.box(b*(f-.29),1.73,c-.16,.23,2.91,.23,"#60b08a");const v=a.at(b*f,-1.27,b*De/2);Et(v,0,.43,.012,o-2.56,2.87,!1,[1.67,1.64,1.53]),v.box(0,.54,.045,o-2.54,.24,.07,"#746d62");for(const x of[-1.85,-.42,.86,2.13])v.box(x,2.83,.061,.84,.28,.062,"#3d3b37")}const m=f+.45,g=c+.47,_=6.06;for(const b of[-1,1])a.face([-f,u,b*c],[f,u,b*c],[0,_,b*c],null,"#57bd96"),a.face([0,_,-g],[0,_,g],[b*m,u,g],[b*m,u,-g],"#ad8f7e","roof",[4,2]),a.rod([b*m,u,g],[0,_,g],.095,.09,"#544135",5);a.face([-m,2.91,g+.36],[m,2.91,g+.36],[m,3.47,l],[-m,3.47,l],"#7a6555"),a.box(0,2.89,g+.34,2*m,.13,.137,"#4b3729");const p=a.at(-r*.068,c+.03);for(const b of[-.31*r,.22*r,.462*r])a.box(b,1.754,c-.24,.159,2.802,.182,"#613f30"),a.box(b,.518,c-.24,.27,.38,.274,"#7c7863","cement");for(let b=0;b<3;b++)a.box(-3.6,.345-b*.112,c+.152+b*.31,2.81,.109,.325,"#a5967c","cement",1.2);a.box(0,3.264,c-.55,r,.128,1.61,"#483631"),a.box(.63,3.251,c+.035,r-.92,.235,.174,"#563e2a");for(const b of[2.1,3.51])a.box(b,1.84,l+.082,1.13,1.69,.082,"#4b3526"),a.box(b,1.84,l+.127,.977,1.48,.048,"#25343a"),a.box(b,1.84,l+.157,.056,1.51,.028,"#735444");a.box(0,.123,c+.008,r,.51,.15,"#686353","cement",2.7),p.box(0,1.64,0,r*.34,2.78,.15,"#8a8477");const h=r*.34;for(let b=0;b<12;b++){let v=-h/2,x=0;for(;v<h/2-.001;){const A=Math.min(h/2,v+(b%2&&x===0?.267:.534)),T=t2(b,x);p.face([v+.006,.267+b*.23,.082],[A-.006,.267+b*.23,.082],[A-.006,.484+b*.23,.082],[v+.006,.484+b*.23,.082],T,"solid"),v=A,x++}}p.box(0,.44,.099,h,.17,.085,"#786650","cement",1.6);for(const b of[-.76,.64])p.box(b,2.635,.112,.811,.303,.055,"#948e82"),p.box(b,2.636,.15,.693,.201,.032,"#30312a"),p.box(b,2.516,.167,.794,.041,.076,"#b4a995"),p.box(b,2.636,.17,.032,.21,.027,"#716f66");a.rod([-.3,3.36,c+.09],[-.3,5.31,c+.09],.068,.073,"#5cb88d");for(let b=-9;b<=9;b++)a.box(b*.64,2.864,g+.394,.048,.087,.39,"#655040");p.box(0,2.98,.08,r*.35,.14,.25,"#604c3c"),a.box(0,_,0,.24,.15,2*g,"#754f40")}function o2(){for(let i=0;i<6;i++){const r=-56.82+(i+.5)*11.619999999999997/6,a=(-45.2- -56.82)/6*1.008+.01,s=new $e(Le(r)-3.59,r,De/2+Math.atan((Le(r+1)-Le(r-1))/2));s.box(0,.15,0,a,.56,.245,"#716e64","cement",1.5),Et(s,0,.005,.132,a,.43,!0,[.77,.81,.71]),s.box(0,.741,0,a,.67,.154,"#e8e7df"),s.box(0,1.083,0,a,.046,.19,"#d3d0be");for(const c of i===5?[-a/2,a/2]:[-a/2])s.box(c,.701,0,.275,1.37,.284,"#f1f0e9"),s.box(c,.183,.011,.29,.41,.29,"#8d897b","cement",1.6);s.block(0,0,a,.3,1.39);for(let c=0;c<9;c++){const f=-a/2+(c+.5)*a/9,u=.025+.046*(1+Math.cos(i*13+c*1.8));s.face([f-.14,.41,.151],[f+.14,.41,.151],[f+.16,.41+u,.152],[f-.135,.41+u*.7,.153],["#434a2f","#4e5437","#707052","#5d6045"],"leaf")}if(i===5){s.box(a/2,.26,.019,.293,.545,.3,"#938367","cement",1),s.box(a/2,1.395,.005,.294,.048,.302,"#ede9e2");for(const c of[-1,1])s.box(a/2+c*.102,.62,.155,.016,.211,.006,"#b7ad89")}}for(let i=0;i<5;i++){const r=-67.92+i*1.97,a=new $e(Le(r)-4.42,r,De/2-.123);a.box(0,.18,0,2.02,.51,.21,"#776958","cement",1.6),a.box(0,.731,0,2.02,.71,.19,"#aaca84"),a.box(.95,.7,0,.237,1.36,.27,"#bddf94"),a.box(.95,1.38,0,.277,.061,.31,"#c4c5a7"),a.block(0,0,2,.24,1.46)}const t=new $e(Le(81.8)+3.53,81.8,De/2-.148);for(let i=0;i<6;i++){const r=t.at(-4.1+1.64*i,0,De);r.box(0,.27,0,1.65,.77,.27,"#676656","cement",1.6),Et(r,0,.005,.14,1.65,.647,!0,[.8,.87,.73]),r.box(0,.66,0,1.65,.046,.32,"#ada494"),r.block(0,0,1.65,.3,.68)}const o=t.at(-4.93,2.72,-De/2);o.box(0,.26,0,5.8,.76,.32,"#777263","cement",2),Et(o,0,0,.17,5.79,.64,!0,[.89,.89,.83]),o.block(0,0,5.8,.34,.68);for(let i=0;i<4;i++)for(let r=0;r<19;r++){const a=Math.sin(i*7+r*2.14),s=-2.765+r*.299+.084*(i%2),c=.077+i*.159+.018*a;o.bulb(s,c,.156,.135+.014*a,.073+.009*a,.058,["#696655","#89836f","#63604e","#7f785e","#787762"][(r+3*i)%5])}o.box(0,.65,0,5.84,.047,.346,"#b0a68d","cement",.7)}const{sin:pn,cos:la,PI:ar}=Math;function vl(e,n,t,o,i,r=0){const a=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]],s=["#a04e31","#725a46","#b56e46","#68675e"][r%4];for(let c=1;c<a.length;c++){const[f,u]=a[c-1],[l,d]=a[c];e.rod([n,t+f*i,o],[n,t+l*i,o],u*i,d*i,Ae(s,[1,.6,.93,1,1.15,.91,1.2][c]),16)}e.rod([n,t+.86*i,o],[n,t+.87*i,o],.43*i,.003,"#392a20",16);for(let c=0;c<17;c++){const f=c*2.399+r,u=i*(.49+.72*c/16),l=i*(2.77-1.03*c/16+.24*pn(c*23)),d=["#527334","#6e8c39","#3e672f","#769247","#7e932e"][c%5],m=(g,_)=>{const p=_*i*Math.pow(Math.sin(ar*g),.63)*.135,h=g*u;return[n+h*la(f)-p*pn(f),t+.86*i+l*(g-.48*g*g)-.8*u*g**4+.27*Math.abs(p),o+h*pn(f)+p*la(f)]};for(let g=0;g<5;g++)for(const _ of[-1,1]){const p=g/5,h=(g+1)/5;e.face(m(p,0),m(h,0),m(h,_),m(p,_),[Ae(d,.55+p),Ae(d,.55+h),Ae(d,1.12+.48*h),Ae(d,1.02+.38*p)],"leaf")}}}function i2(){const e=Pn(512,512,(n,t,o)=>{const i=["#9b2e24","#246347","#d9941a","#38898b","#ac5241","#578340","#d88726","#275683"];for(let r=0;r<8;r++){n.save(),n.translate(0,r*64),n.fillStyle=i[r],n.fillRect(0,0,t,64),n.fillStyle="#f1e0b4",n.fillRect(0,5,t,2),n.fillRect(0,57,t,3);for(let a=0;a<4;a++){const s=58+a*128;n.fillStyle="#ffedbd",n.beginPath(),n.ellipse(s,29,39,15,-.15,0,Math.PI*2),n.fill(),n.fillStyle=i[r],n.font="italic bold 16px sans-serif",n.textAlign="center",n.fillText(["Kopi","Teh","Madu","Susu","Sambal","Beras","Roti","Air"][r],s,34),n.fillStyle="#f1e9c8",n.fillRect(s-20,50,40,2)}for(let a=0;a<512;a+=4)n.fillStyle="rgba(0,0,0,"+(.067+.057*pn(a*57))+")",n.fillRect(a,0,3,64);n.restore()}});Ut("wrap",{map:e,emissiveMap:e})}function cc(e,n,t,o,i,r,a){const s=[.48,.43,.38],c=(f,u)=>[n+(f-.5)*i,t+u*r,o+.019*pn(f*ar)+.015*pn(u*ar)];for(let f=0;f<3;f++){const u=f/3,l=(f+1)/3;e.face(c(u,0),c(l,0),c(l,1),c(u,1),s,"wrap",null,[[u,0],[l,0],[l,1],[u,1]].map(([d,m])=>[.003+.24*d,1-(a+.97-.94*m)/8]))}}function lc(e,n,t,o,i,r,a,s){const c=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];for(let f=1;f<c.length;f++){const[u,l]=c[f-1],[d,m]=c[f];e.rod([n,t+r*u,o],[n,t+r*d,o],i*l,i*m,f>5?s:a,9)}e.rod([n,t+.21*r,o],[n,t+.59*r,o],i*1.023,i*1.023,"#e1ddbf",9),e.rod([n,t+.28*r,o],[n,t+.44*r,o],i*1.032,i*1.032,s,9),e.rod([n,t+r,o],[n,t+r+.002,o],i*.47,3e-4,s,9)}function r2(e){i2(),Lh("tokoBanner",[],"#952738","#c05e62",4.7,(i,r,a)=>{i.fillStyle="#b64e55",i.fillRect(0,0,r,.095*a),i.fillStyle="#82253a",i.fillRect(0,.79*a,r,.21*a),i.fillStyle="#e3c5a2",i.fillRect(.09*r,.165*a,.214*r,.547*a),i.fillStyle="#f7e8d2",i.beginPath(),i.moveTo(.56*r,.16*a),i.lineTo(.985*r,.16*a),i.lineTo(.985*r,.746*a),i.lineTo(.603*r,.746*a),i.fill(),i.font="bold "+Math.round(a*.32)+"px sans-serif",i.fillStyle="#382938",i.fillText("TOKO GP",r*.786,a*.437,r*.34),i.fillStyle="#fff1c4",i.fillRect(0,.03*a,r,.026*a)});for(let i=0;i<32;i++){const r=l=>[-2.013+4.066*l,3.155-.051*pn(l*ar),5.185+.024*pn(l*24)],a=i/32,s=(i+1)/32,c=r(a),f=r(s),u=l=>[l[0],l[1]-.818,l[2]+.078];e.face(u(c),u(f),f,c,"#ffffff","tokoBanner",null,[[a,0],[s,0],[s,1],[a,1]])}for(const i of[-1,1])e.rod([2.02*i,3.16,5.185],[2.12*i,3.35,5.12],.011,.011,"#574e40",4),e.rod([2.58*i,.23,4.74],[2.58*i,3.31,4.74],.045,.048,"#473f36",12),e.rod([2.58*i,2.01,4.74],[2.58*i,3.22,5.12],.019,.022,"#3d3631"),vl(e,i*2.21,.232,3.77,.395,i+1);const n=e.at(2.31,4.37);n.box(0,4.19,0,1.436,.929,.033,"#326579");for(const i of[3.79,4.59])n.box(0,i,.027,1.32,.03,.013,"#e8e4cd");for(const i of[-1,1])n.box(.672*i,4.19,.025,.018,.81,.012,"#cbdacc");for(let i=0;i<4;i++)for(let r=0;r<12;r++){const a=.038+.033*(1+pn(i+r*19.8))*.5;n.box(-.57+r*.103,4.45-.16*i,.03,a,.084-.011*i,.017,i<2?"#c5d5ce":"#92b2b2")}n.box(0,4.18,.029,1.307,.029,.016,"#b3c6c5"),n.box(0,3.852,.029,1.255,.057,.016,"#789da7");for(let i=0;i<4;i++)for(let r=0;r<9;r++)cc(e,-1.99+r*.206,.641+.49*i,2.346,.181,.218+.06*(.5+.5*pn(r+i)),(i*3+r)%8);for(let i=0;i<6;i++)for(let r=0;r<7;r++)cc(e,-1.89+i*.154,2.61-r*.145+.011*pn(i*2),3.91+.04*pn(r*.48+i),.147,.141,(i+1)%8);for(let i=0;i<11;i++)lc(e,.31+i*.135,1.385,3.17,.051,.28+.06*la(i),["#6a913f","#824b21","#6fadb4"][i%3],["#933723","#247867","#b87922"][i%3]),e.box(.27+i*.15,.806,3.51,.136,.9,.038,i%2?"#92633d":"#724b32");for(let i=0;i<3;i++)lc(e,-1.61+i*.349,.245,3.38,.152,.53,"#47819a","#2f526c");Et(e,0,0,4.064,5.53,.217,!0,[1.22,1.12,1.04]);for(let i=0;i<mn.steps;i++){const r=e.at(.14,4.06+(i+.5)*mn.tread);r.level=mn.floor-(i+1)*mn.rise-.136,r.box(0,.068,0,3.26,.136,.295,[1.43,1.32,1.19],"cement",1.52),r.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],"cement",1.46)}const t=e.at(0,0);for(const i of[-1,1])t.box(i*2.58,.135,4.74,.172,.27,.17,"#817365","cement",.79);e.box(-.99,2.694,3.89,2.17,.047,.05,"#67584d"),e.box(.65,2.247,2.82,1.15,.065,.093,"#cdc5a4","bulbs"),Sa.push([...e.xz(.35,4.48),e.level+2.08-.45]);const o=e.at(.23,5.81);o.level=void 0,o.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],"#ffda94","pools")}function a2(){const e=new $e(mn.x,mn.z,mn.yaw);e.level=mn.floor-.24,e.block(0,-.55,5.56,6.94,4.4),e.box(0,.12,0,5.62,.24,8.12,"#aba596","cement",2),e.box(0,2.13,-1.07,5.5,3.92,5.93,"#d1d0cc");for(const n of[-1,1]){const t=e.at(n*2.76,-.5,n*Math.PI/2);for(let o=0;o<4;o++){t.box(-3+o*2,2.08,.025,.115,3.89,.078,"#adada7");for(let i=0;i<4;i++)t.box(-2.64+o*2+i*.22,3.39,.032,.12,.145,.08,"#565651")}Et(t,0,.65,.019,6.78,3.06,!1,[1.46,1.54,1.61]),t.box(0,.43,.034,7,.54,.08,"#8d8779"),t.box(0,3.81,.034,7,.105,.08,"#a19b90")}e.box(0,2.14,1.93,5.07,3.7,.08,"#292526");for(const n of[-1,1]){e.box(n*2.69,2.15,2.8,.19,4,2.38,"#c9c9c5"),e.block(n*2.6,4.75,.12,.12,3.22),e.box(n*2.64,2.03,3.94,.27,4.1,.29,"#b9b6ae");for(let t=0;t<8;t++)e.box(n*(2.41-.054*t),1.75,3.94,.036,3,.06,"#54504d")}for(let n=0;n<4;n++){e.box(-1.17,.61+.49*n,2.22,1.94,.05,.46,"#84624a");for(let t=0;t<9;t++)e.box(-1.99+t*.206,.763+.49*n,2.25,.154,.235+.07*Math.sin(t+n),.18,["#935440","#906c32","#646948","#52676b","#a69880"][(t+3*n)%5])}e.box(1.04,.77,3.12,1.78,1.07,.76,"#674938"),e.box(1.04,1.34,3.12,1.96,.09,.84,"#a69478"),e.box(0,4,0,5.85,.18,8.31,"#7e8081"),e.box(0,3.88,4.02,5.74,1.19,.24,"#9396a1"),e.box(0,3.913,4.156,5.69,1.072,.032,"#a0a4af"),e.box(-2.71,2.134,4.256,.515,4.32,.186,"#b9b9b5","cement",2);for(let n=0;n<22;n++){const t=-2.71+.257*n;e.box(t,3.343,5.159,.223,.067,.09,n%2?"#716e64":"#78766c")}for(let n=0;n<8;n++)e.box(-2.26+n*.644,3.229,4.616,.039,.043,1.059,"#443e38");e.box(0,3.217,5.151,5.731,.071,.076,"#544e46"),e.face([2.52,3.159,5.092],[2.57,3.13,4.133],[2.561,1.768,4.177],null,"#736d6a","solid"),e.rod([2.52,3.159,5.092],[2.561,1.768,4.177],.021,.021,"#a4776e"),e.box(2.284,3.35,4.361,.958,.445,.045,"#717e54"),e.box(2.284,3.35,4.395,.872,.323,.014,"#bcbf93"),e.box(0,4.51,4.02,5.92,.105,.35,"#575c60"),e.box(0,3.35,4.175,5.87,.096,.15,"#383939");for(const n of[-2.66,2.66])e.box(n,2.31,4.16,.144,4.36,.17,"#626569");e.box(0,3.31,4.5,5.92,.1,1.32,"#615f5c");for(let n=0;n<26;n++)e.box(-2.84+n*.225,3.37,4.51,.024,.038,1.34,"#a8aaaa");e.box(2.31,4.19,4.28,1.47,.97,.16,"#285e6b"),r2(e),e.rod([2.51,4.4,4.05],[3.43,4.84,4.52],.023,.023,"#454644"),e.rod([3.43,4.84,4.52],[3.47,4.71,4.53],.02,.021,"#454644"),e.rod([3.47,4.755,4.53],[3.47,4.646,4.53],.071,.169,"#434745",12),e.bulb(3.47,4.631,4.53,.098,.057,.097,"#dbd6bd","bulbs"),e.ao(0,3.65,5.48,.72,.244)}function Gi(e,n,t,o){const i=Math.ceil((n-e)/2.1);for(let r=0;r<i;r++){const a=e+(n-e)*r/i,s=e+(n-e)*(r+1)/i,c=(a+s)/2,f=Le(s)-Le(a),u=new $e(Le(c)+t*3.03,c,Math.PI/2+Math.atan2(f,s-a)),l=Math.hypot(f,s-a)+.012,d=.65;u.box(0,d/2,0,l,d,.27,"#77786e","cement",1.8),Et(u,0,0,-t*.141,l,d,!0,[.82,.85,.84]),u.box(0,d+.035,0,l,.07,.33,"#c0b8a6"),u.block(0,0,l,.27,d)}}function s2(){const e=new $e(70,-464.6,-.096),n="#d5ddbe",t="#47765a",o="#767362";for(let i=-17;i<6;i++)e.ground(0,i*.48,6.4,.485,"#beb5a1","cement",.05,2.1);for(const i of[-1,1]){const r=i*2.79;e.block(r,0,.88,.84,4.51),e.box(r,2.22,0,.78,4.44,.79,n);for(const a of[.72,3.72]){e.box(r,a,0,.89,1.4,.88,o,"cement",1.6);for(let s=0;s<8;s++)e.box(r,a-.61+s*.17,.447,.89,.016,.02,"#a49c85")}e.box(r,2.22,.405,.16,1.08,.05,t),e.box(5.84*i,.31,0,5.36,.62,.32,t),e.box(5.84*i,1.1,0,5.36,.12,.32,"#774d37");for(let a=0;a<12;a++)e.box(i*(3.33+a*.45),.82,0,.26,.51,.21,n);e.block(5.84*i,0,5.36,.34,1.18);for(let a=0;a<7;a++)e.box(i*(2.29-a*.124),.84,0,.033,1.68,.04,"#282923");for(const a of[.1,.68,1.58])e.box(i*1.92,a,0,.82,.049,.07,"#302f2e");e.block(i*1.92,0,.83,.08,1.7)}e.box(0,4.51,0,6.73,.24,1.02,t),e.box(0,4.74,0,7.1,.28,1.39,"#4b5147");for(let i=0;i<40;i++)e.box(-3.47+i*.178,4.92,0,.14,.18,1.5,"#434640");e.box(5.4,1.82,0,3.29,1.1,.16,t),e.box(5.4,2.42,0,3.46,.13,.32,"#426047"),e.box(-5.46,1.97,-8.74,14.36,3.94,2.84,"#d7d092","cement",2.8),e.block(-5.46,-8.74,14.36,2.84,4);for(let i=0;i<6;i++){const r=-11.7+i*2.39;e.box(r,1.99,-5.91,.19,3.98,.21,t),io(e,r+.78,1.02,-7.29,1.36,1.83,1)}e.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],"#bb825b","roof",[5,1.8]),e.box(-5.5,3.96,-5.56,15,.2,.2,t)}function c2(){a2(),l2()}function l2(){o2(),Gi(-210,-195,-1),Gi(-208,-194,1),Gi(-330,-309,-1),Gi(98,117,1),s2()}function xl(e){if(!e.outline)return!1;const n=e.points.map(([l,d])=>[l-e.x,d-e.z]);bu(n)<0&&n.reverse();const t=new $e(e.x,e.z),o=3.32+.147*(e.id%4),i=.32;t.level=Math.max(...e.points.map(([l,d])=>mt(l,d)))-.126;const r=Ae(["#f0e7d6","#e8d9ae","#dbebce","#edd9ce","#f4e7c8"][e.id%5],1.281),a=n.map(([l,d],m)=>{const[g,_]=n[(m+1)%n.length],p=Math.hypot(g-l,_-d),h=t.at((l+g)*.5,(d+_)*.5,Math.atan2(_-d,l-g)),b=p<2.1?1e5:Nt(...h.xz(0,1.64))-.105*Math.min(p,13);return{q:h,L:p,score:b}}),s=a.reduce((l,d)=>d.score<l.score?d:l);for(const l of a){const{q:d,L:m}=l;Et(d,0,0,0,m,i,!0,[.89,.88,.79]),Et(d,0,i,0,m,o-i,!1,r),d.box(0,o-.08,.064,m+.12,.172,.246,"#674937");const g=Math.floor(m/2.64)||1;if(!(m<1.63))for(let _=0;_<g;_++){const p=m*((_+.5)/g-.5),h=l===s&&_===Math.floor(g/2);if(!h&&l!==s&&_%2===1)continue;const b=Math.min(1.488,m/g-.416),v=h?2.309:1.438,x=h?i:i+.728;d.box(p,x+v/2,.022,b+.115,v+.13,.074,"#714e3b"),io(d,p,x,.064,b,v,h?0:1),h&&(d.face([p-1.017,2.789,.71],[p+1.017,2.789,.71],[p+1.017,3.142,0],[p-1.017,3.142,0],"#bd9480","roof",[.71,.33]),d.box(p,2.75,.683,2.047,.076,.108,"#735340"))}}const c=Tu.triangulateShape(n.map(([l,d])=>new Ot(l,d)),[]),f=Math.max(5,Math.min(13,Math.ceil(Math.max(e.w,e.d)/1.9))),u=["#c3a790","#bd9183","#ddc0aa","#cda190"][e.id%4];for(const[l,d,m]of c){let b=function(v,x,A){t.face(v,x,A,null,u,"roof",null,[v,x,A].map(([T,,E])=>[T/3.63,E/3.63]))};const g=n[l],_=n[d],p=n[m],h=[];for(let v=0;v<=f;v++){const x=[];for(let A=0;A<=f-v;A++){const T=(g[0]*(f-v-A)+_[0]*v+p[0]*A)/f,E=(g[1]*(f-v-A)+_[1]*v+p[1]*A)/f,R=Math.min(3.65,Math.abs(Au(n,T,E))*.534);x.push([T,o+R,E])}h.push(x)}for(let v=0;v<f;v++)for(let x=0;x<f-v;x++){const A=h[v],T=h[v+1];b(A[x],A[x+1],T[x]),x<f-v-1&&b(T[x],A[x+1],T[x+1])}}return!0}const Uo="#65412c",f2="#989588",u2="#f0e8d2";function Qo(e,n,t,o,i,r){e.box(0,o/2,0,n+.09,o,t+.09,"#868071","cement",1.6),e.box(0,(i+o)/2,0,n,i-o,t,r);for(const[a,s,c]of[[0,t/2,n],[De,t/2,n],[De/2,n/2,t],[-De/2,n/2,t]]){const f=e.at(0,0,a);Et(f,0,o,s+.012,c,i-o,!1,Ae(r,1.48)),Et(f,0,0,s+.058,c+.08,o,!0,[.93,.88,.81])}}function An(e,n,t,o,i,r,a=1,s=Uo,c=!1){e.box(n,o+r/2,t+.038,i+.13,r+.13,.088,s);const f=i/a;for(let u=0;u<a;u++){const l=n+f*(u+.5-a/2);e.box(l,o+r/2,t+.085,f-.052,r,.031,"#252425"),c?io(e,l,o+.018,t+.104,f-.06,r-.29,0,[.91,.73,.62]):(e.box(l,o+.435*r,t+.105,f-.098,.81*r,.024,"#34413e"),e.box(l,o+.445*r,t+.121,f-.062,.036,.029,s),e.box(l,o+.81*r,t+.126,f-.09,.027,.02,"#887a61")),e.box(l,o+r-.236,t+.122,f,.056,.056,s),e.box(l,o+r-.118,t+.124,.03,.214,.023,s)}e.box(n,o-.042,t+.109,i+.21,.074,.18,s)}function sr(e,n,t,o,i,r,a="#bda392",s=0,c=0){const f=-n/2,u=n/2,l=o+i,d=t/2+.52;for(const m of[-1,1]){const g=m<0?f:u,_=o-(m>0?c:0),p=g+.46*m,h=_-(l-_)*.46/Math.abs(g-s),b=d*m;e.face([p,h,b],[p,h,-b],[s,l,-b],[s,l,b],Ae(a,1.29),"roof",[2*d/3.6,Math.hypot(s-p,l-h)/3.6]),e.box(p,h-.075,0,.095,.17,d*2+.05,"#50372b");for(const x of[-d,d])e.rod([p,h-.04,x],[s,l-.04,x],.102,.102,Uo,6),e.rod([p,h+.04,x],[s,l+.04,x],.05,.064,"#986047",7);const v=e.at(0,m*t/2,m<0?De:0);v.face([m*f,o-c,0],[m*u,o-c,0],[s*m,l,0],null,r),c&&v.face([m*f,o-c,0],[s*m,l,0],[m*f,o,0],null,r),e.box(0,o-c-.015,m*t/2,n,.115,.11,Uo)}e.rod([s,l,-d-.11],[s,l,d+.11],.112,.112,"#995338",8)}function cr(e,n,t,o,i,r,a,s=!0){const c=e.at(n,t),f=i/2,u=r+a;c.face([-f,r,o],[f,r,o],[f,u,0],[-f,u,0],s?f2:"#d4ad99",s?"solid":"roof",[i/3.1,o/3.1]),c.box(0,r-.064,o,i+.06,.123,.097,s?"#898578":"#764533");const l=Math.ceil(i/(s?.135:.44));for(let d=0;d<=l;d++){const m=i*(d/l-.5),g=s?.006:-.094;c.rod([m,u+g,0],[m,r+g,o],s?.017:.05,s?.017:.05,s?"#b5b3a9":Uo,4)}c.box(0,r-.128,o-.49,i-.15,.145,.102,"#514436")}function lr(e,n,t,o,i,r=.19,a=u2){e.box(n,(i+o)/2,t,r,i-o,r,a);for(const[s,c,f]of[[o+.17,.34,.095],[o+.368,.056,.123],[i-.169,.162,.062],[i-.058,.057,.138]])e.box(n,s,t,r+f,c,r+f,a)}function d2(e,n,t,o){const a=t/2,s=2.14,c=a-s,f=e.at(0,-s/2);Qo(f,n,t-s,.36,3.58,"#e2c597"),o(f,3.58,n,t-s,1.95,"#b29582");const u=e.at(-n/2,-s/2,-De/2),l=t-s;u.box(0,.36+.2,.034,l,.402,.082,"#8d7b60");for(let m=0;m<77;m++){const g=(m+.5)/77-.5;u.box(l*g,2.09,.027,.013,2.62,.018,m%3?"#a0825e":"#907252")}for(const m of[-4.32,-2.76,.47,3.63])An(u,m,.043,1.32,.69,1.49,1,"#5c3b25");for(const m of[-3.75,-1.05,1.65,3.75])An(e,m,c,m===-1.05?.36:1.13,1.15,m===-1.05?2.23:1.47,2,Uo,m===-1.05);e.box(0,.36/2,a-s/2,n+.15,.36,s+.075,"#b5a590"),e.box(-.97,.086,a+.22,1.83,.172,.424,"#978c75"),e.box(-n/2+.91,.072,a+.207,1.871,.144,.404,"#a79886"),e.block(-n/2+.91,a+.207,1.871,.404,.144),e.block(-.97,a+.22,1.83,.423,.18);const d=[-n/2+.16,-1.9,.05,2.41,n/2-.16];for(const[m,g]of d.entries()){if(lr(e,g,a-.12,.36,2.97,m===0?.35:.243),m===2||!m)continue;const _=(g+d[m-1])/2,p=g-d[m-1];e.box(_,.36+.378,a-.12,p,.756,.18,"#e6dfcc"),e.box(_,.36+.78,a-.12,p,.088,.218,"#9b8064")}e.box(-n/2+.124,.36+.39,a-s/2,.217,.78,s,"#d0c7b3"),e.box(-n/2+.124,.36+.811,a-s/2,.26,.068,s,"#7d694e"),cr(e,0,c-.035,2.79,n+1.06,3.05,.51)}function p2(e,n,t){const o=t/2,i=.29,r=-.89,a=o-1.43,s=n-1.72,c=e.at(.86,(a+r)/2);Qo(c,s,a-r,i,3.03,"#c14d36");const f=e.at(.86,a);sr(c,s,a-r,3.67,1.63,"#4c4a38","#bd9982",-.98,.64),f.box(-.98,3.372,.012,5.42,.695,.052,"#9f4432");for(let d=0;d<8;d++)f.box(-.98,3.76+d*.145,.047,5.1-.45*d,.052,.058,"#785636");for(const[d,m,g,_]of[[-3.67,3.69,1.67,3.69],[-3.63,3.69,-.98,5.256],[-.98,5.256,1.63,3.69],[-.98,3.69,-.98,5.2],[-2.37,3.69,-2.37,4.39],[.35,3.69,.35,4.4],[-2.34,4.39,-.98,3.7],[.35,4.39,-.98,3.7]])f.rod([d,m,.102],[g,_,.102],.055,.055,"#c19665",4);f.box(-1,3.05,.08,5.51,.166,.144,"#6e3928"),An(f,-2.75,.018,1.008,.87,1.62,1,"#9e6338"),An(f,.42,.018,i+.033,1.02,2.31,1,"#824526",!0),An(f,2.49,.018,.885,1.69,1.74,2,"#c38b54");for(const d of[-3.69,1.491,3.691])f.box(d,1.681,.031,.075,2.719,.089,"#8e3c29");f.box(-1.05,.146,.77,5.52,.292,1.65,"#ce8873"),f.box(-1.05,.075,1.712,5.74,.15,.32,"#a36958"),f.box(-1.05,.284,1.573,5.56,.053,.097,"#e4a086");for(const d of[-3.556,1.37])lr(f,d,1.283,i,2.777,.181,"#f6ebd8");cr(f,-1.062,-.083,1.97,6.011,2.883,.543,!1);const u=e.at(-.156,(r-o)/2);Qo(u,n-.312,o+r,.203,3.058,"#e3ab86"),sr(u,n-.312,o+r,3.058,1.69,"#b66f53");const l=u.at(0,(o+r)/2);An(l,-3.81,.015,.91,1.31,1.52,2,"#964333"),An(l,-2.39,.016,.21,.959,2.26,1,"#8a3725",!0),cr(l,-2.78,0,1.41,4.23,2.694,.358),lr(l,-4.18,1.04,.205,2.65,.125),l.box(-3.55,.106,.566,1.89,.212,1.196,"#c29c87"),l.block(-3.55,.566,1.89,1.196,.214);for(const d of[2.89,4.53])f.rod([d,0,4.15],[d+.065,2.25,4.15],.041,.029,Uo),f.block(d,4.15,.08,.08,2.25);f.rod([2.95,2.04,4.15],[4.6,2.1,4.15],.012,.012,"#66563f",4)}function h2(e,n,t){const i=n-2.38,r=t/2,a=3.52,s=e.at(2.38/2,0);Qo(s,i,t,.44,a,"#b7694a"),sr(s.at(0,0,De/2),t,i,a,2.49,"#ac5e40","#b6937e");const c=s.at(i/2,0,De/2);for(let u=0;u<55;u++){const l=.47+u*.099,d=Math.min(t,Math.max(0,(6-l)/2.49*t));c.box(0,l,.025,d,.012,.016,"#bd9077");for(let m=-6;m<=6;m++){const g=m*.891+u%2*.448;Math.abs(g)<d/2&&c.box(g,l+.045,.027,.012,.089,.009,"#a57e61")}}for(const u of[-5.738,-2.69,.34,3.326,5.738])c.box(u,1.82,.06,.145,3.64,.162,"#a29683");for(const u of[.98,3.96])An(c,u,.061,1.491,.78,1.196,1,"#6d513b");Et(s,0,.44,r+.032,i,a-.44,!1,[1.48,1.21,.85]);for(let u=-3.43;u<3.8;u+=.66)s.box(u,3.023,r+.051,.471,.22,.072,"#49342b");s.box(-1.15,1.54,r+.08,1.61,2.37,.115,"#352d26");for(const u of[-2.03,-.27])s.box(u,1.54,r+.167,.114,2.52,.188,"#945138");s.box(-1.15,.181,r+.194,1.87,.362,.411,"#a39176"),An(s,2.05,r+.041,1.131,1.609,1.532,2);const f=e.at(-i/2,-.4);Qo(f,2.38,t-.8,.313,3.071,"#d5b995"),sr(f.at(0,0,De/2),t-.8,2.38,3.071,1.823,"#b88963"),An(f,0,r-.4,.985,1.31,1.47,2)}function m2(e,n,t,o,i=!1){const r=i?1.707:2.321,a=t/2,s=a-r,c=i?3.89:3.348,f=.29,u=e.at(0,-r/2);Qo(u,n,t-r,f,c,i?"#faf6e8":"#b2d7bd"),o(u,c,n,t-r,i?2.311:2.14,i?"#cba893":"#a28a78"),e.box(0,f/2,a-r/2,n,f,r,"#898277");for(let l=-2;l<=2;l++){const d=l*n/5;l===0?e.box(0,f+1.154,s+.039,1.049,2.31,.106,"#352e29"):(An(e,d,s,.914,1.223,1.59,2,Uo),e.box(d,.642,a-.144,n/5,.701,.153,i?"#ccc9b6":"#88877d"),e.box(d,1.014,a-.144,n/5+.007,.097,.186,"#a7a79d"))}for(let l=0;l<6;l++)lr(e,(l/5-.5)*(n-.223),a-.147,f,2.843,.132);cr(e,0,s-.03,r+.573,n+.904,2.943,.485,!i)}function g2(e,n){if(![12,14,15,16,28].includes(e.id))return!1;const t=new $e(e.x,e.z,e.yaw);return t.levelHouse(e.w,e.d,.29),t.ao(0,0,e.w*1.32,e.d*1.24),e.id===28?d2(t,e.w,e.d,n):e.id===14?p2(t,e.w,e.d):e.id===15?h2(t,e.w,e.d):m2(t,e.w,e.d,n,e.id===12),!0}const fc="#c7bca8",_2="#78412b",Ml=["#f0daaf","#eedebf","#c7d8bf","#f8e4b4","#eceacb","#a0cdbd","#ffd692","#c5e2e3"];function fa(e,n,t,o,i,r,a=!1){const s=t/2+.55,c=o/2+.56,f=[-s,n,c],u=[s,n,c],l=[s,n,-c],d=[-s,n,-c],m=Math.max(.24,s-Math.min(c*.84,s*.74)),g=[-m,n+i,0],_=[m,n+i,0],p=2*s/3.7,h=2*c/3.7,b=(s-m)/3.7,v=Math.hypot(c,i)/3.7,x=Math.hypot(s-m,i)/3.7,A=Ae(r,1.35);if(e.face(f,u,_,g,A,"roof",null,[[0,0],[p,0],[p-b,v],[b,v]]),e.face(l,d,g,_,A,"roof",null,[[0,0],[p,0],[p-b,v],[b,v]]),e.face(u,l,_,null,A,"roof",null,[[0,0],[h,0],[h/2,x]]),e.face(d,f,g,null,A,"roof",null,[[0,0],[h,0],[h/2,x]]),a){e.box(0,n-.095,0,s*2,.2,c*2,fc);return}for(const[T,E]of[[f,g],[u,_],[l,_],[d,g],[g,_]])e.rod(T,E,.099,.098,"#854e3e");e.box(0,n-.102,0,s*2,.205,c*2,"#714630"),e.box(0,n-.09,0,s*2+.04,.085,c*2+.04,fc)}function uc(e,n,t,o,i,r,a){e.box(n,t,o+.027,i+.13,r+.14,.13,"#574233"),io(e,n,t-r/2,o+.103,i,r,1,[1.1,1.08,1.06]);for(const s of[-1,1])e.box(n+s*(i/2+.017),t,o+.1,.065,r+.08,.083,a);e.box(n,t-r/2-.064,o+.112,i+.28,.098,.23,"#b3a698"),e.box(n,t+r/2+.056,o+.083,i+.18,.08,.157,a)}function v2(e){if(e.osm==851182190)return n2(e);if(g2(e,fa)||xl(e))return;const{x:n,z:t,yaw:o,w:i,d:r,id:a}=e,s=new $e(n,t,o),c=Ru.includes(a),f=r/2,u=St(n,t)<51,l=V(.19,.47),d=l+(c?3.48:V(2.83,3.47)),m=Math.min(r*.25,V(1.24,2.13)),g=f-m;s.levelHouse(i,r,l);const _=c?"#edcc92":Kt(Ml),p=c?"#447260":Kt([_2,"#5b473c","#876348","#607772","#4c564a"]),h=Ae(_,1.17);s.box(0,(d+l)/2-.059,-m/2,i,d-l-.08,r-m,"#bdb4a1"),s.box(0,l/2,0,i+.27,l,r+.19,[.76,.67,.55],"cement",2.25),s.box(0,l-.045,0,i+.35,.114,r+.3,[1.35,1.31,1.17],"cement",2.5),s.ao(0,0,i*1.6,r*1.5);const b=d-.18;Et(s,0,l,g+.014,i,b-l,!1,Ae(h,.68)),l>.3&&Et(s,0,0,f+.104,i+.245,l-.098,!0);const v=s.at(0,-f,De);Et(v,0,l,.014,i,b-l,!1,h);for(const E of[-1,1]){const R=s.at(E*i/2,-m/2,E*De/2);if(Et(R,0,l,.014,r-m,b-l,!1,h),u&&Et(R,E*-m/2,0,.14,r+.185,l-.088,!0),u||r>13)for(const S of[-1,1])uc(R,S*(r-m)*.226,l+1.585,.021,1.47,1.53,p);a%2===0&&R.box(0,l+.19,.027,r-m,.38,.056,"#807465")}if(fa(s,d,i,r,Math.min(3.28,Math.min(i,r)*V(.21,.32)),Kt(["#d1aca3","#d6c1ab","#c7aba3","#cda692","#d8c0aa"])),St(n,t)>112)return;const x=Math.max(2,Math.round(i/3.5)),A=c?"#538471":Kt(["#dad1bc","#a6987c","#d7c8b0","#786459"]),T=c?"#4e8065":"#877461";for(let E=0;E<=x;E++){const R=(i-.45)*(E/x-.5);if(a%3!==2)for(const[M,w,y,U]of[[l+.66,l+.81,.146,.106],[l+.81,d-.45,.106,.092],[d-.45,d-.37,.092,.133],[d-.37,d-.29,.134,.14]])s.rod([R,M,f-.16],[R,w,f-.16],y,U,A,14);else s.box(R,(l+d)/2-.08,f-.16,.2,d-l-.09,.22,A);if(s.box(R,l+.34,f-.16,.28,.68,.3,T),s.box(R,l+.697,f-.16,.32,.095,.36,"#d7c9b4"),s.box(R,d-.36,f-.16,.28,.24,.34,p),u&&E!==0&&(E+a)%2===0&&vl(s,R-.49,l+.02,f-.47,.365,a%4),E===x)continue;const S=(i-.45)*((E+.5)/x-.5);if(u){const M=d-.52;if(M-.165>l+2.45){s.box(S,M,g+.03,1.28,.235,.063,"#3a322a");for(let w=-1;w<=1;w++)s.box(S,M+.082*w,g+.074,1.32,.039,.08,p)}}if(E===Math.floor(x/2)||c&&E%2===1){s.box(S,l+1.225,g+.044,1.67,2.45,.151,"#514339"),io(s,S,l+.01,g+.127,1.57,2.39,0,[1.22,1.16,1.1]);for(const w of[-1,1])s.box(S+w*.124,l+1.14,g+.154,.032,.188,.056,"#af9155");if(u){const w=f-.7;s.rod([S,d-.16,w],[S,d-.47,w],.014,.014,"#39382e",5),s.rod([S,d-.55,w],[S,d-.43,w],.179,.046,"#475142",10),s.bulb(S,d-.574,w,.063,.085,.063,"#f1e7bb","bulbs",0),s.ground(S,g+.48,1.03,.55,"#8e643d","solid",l+.023);for(const y of[-1,1])s.ground(S+.39*y,g+.48,.041,.54,"#443927","solid",l+.027)}const M=Math.max(1,Math.ceil(l/.18)-1);for(let w=1;w<=M;w++){const y=l*(1-w/(M+1));s.box(S,y/2,f+.12+w*.274,2.06,y,.287,[1.08,1.06,1.02],"cement",1.55),s.box(S,y-.016,f+.134+w*.274,2.09,.037,.303,[1.65,1.65,1.53],"cement",1.55)}s.block(S,f+.23+M*.138,2.09,.29*M+.16,l)}else if(uc(s,S,l+1.54,g+.02,Math.min(i/x-.6,2.04),1.66,p),u&&E%2===0){const M=l+.021,w=f-.52;for(const y of[-1,1]){const U=S+y*.59,D=w,I=s.at(U,D,.14*E),O=y===-1?"#9a5540":"#77543a";I.rod([0,M,0],[0,M+.247,0],.109,.163,O,9),I.rod([0,M+.212,0],[0,M+.26,0],.177,.177,"#b56f4d",9),I.bulb(0,M+.24,0,.16,.039,.16,"#332e20","solid",0);const B=.59+.126*Math.sin(E+a+y);for(let F=0;F<3;F++)I.at(0,0,F*De/3).face([-B*.66,M+.15,0],[B*.66,M+.15,0],[B*.66,M+.15+B,.035],[-B*.66,M+.15+B,.035],[[.38,.39,.33],[.38,.39,.33],[.85,.84,.78],[.85,.84,.78]],"verge",null,[[.008,.005],[.492,.005],[.492,.493],[.008,.493]])}}}if(u){s.box(0,d-.29,f-.13,i+.14,.22,.25,T);for(let R=-i/2;R<i/2;R+=.53)s.box(R,d-.235,f-m/2,.082,.124,m+.81,"#5d4b3a");const E=s.at(0,f+.4);E.rod([-i/2-.54,d-.133,0],[i/2+.56,d-.133,0],.054,.054,"#746d62"),E.rod([i/2-.15,0,-.51],[i/2-.15,d-.13,0],.051,.051,"#7a756e")}c||s.ground(0,f+1.37,i+.48,2.74,[1.47,1.43,1.3],"gravel",.013,3.9)}function dc(e,n,t,o,i,r=!1){const a=new $e(e,n,t);a.box(0,i/2-.03,0,o,i+.06,.32,"#6e695d");for(const s of[0,De])Et(a.at(0,0,s),0,0,.166,o,i,!0,[.916,.978,.93]);for(const s of[-1,1])Et(a.at(s*(o/2+.003),0,s*De/2),0,0,0,.324,i,!0,[.82,.865,.87]);r&&a.box(0,i,0,o+.01,.072,.363,[1,1.04,1.02],"cement",1.66),a.block(0,0,o,.326,i+.04)}function x2(){const e=-Math.atan2(19.354,111.79);dc(-3.156,Je(-3.156)+2.087,e,17.605,.473);for(let i=0;i<127;i++){const r=V(-11.34,5.44),a=V(.043,.111);Oe.bulb(r,V(.043,.427),Je(r)+1.94,a*1.27,a,.087,Kt(["#786c58","#775f53","#6e6b57","#615645"]),"leaf",.167)}dc(-21.98,Je(-21.98)-2.93,e,11.53,.52,!0);const n=De/2-.132;for(const i of[-101])for(const r of i===-101?[1,-1]:[1]){const a=new $e(Le(i)-2.547*r,i,n),s=i===-101?2.18:1.71;a.level=_s(a.x,a.z),a.box(0,.262,0,s,.524,.264,"#d5d1be"),a.box(0,.536,0,s+.032,.075,.291,"#ebe7de"),a.block(0,0,s,.265,.57)}for(const[i,r]of[[-24.5,-11.95],[.08,35.3]]){const a=Math.ceil((r-i)/1.34);for(let s=0;s<a;s++){const c=i+(s+.5)/a*(r-i),f=Le(c)-3.18,u=De/2-Math.atan((Le(c-.56)-Le(c+.56))/1.12),l=new $e(f,c,u),d=(c<0?.917:.55)+V(-.018,.021),m=(r-i)*1.015/a;l.level=_s(f,c),l.box(0,d/2,0,m,d,.372,"#79694e"),Et(l,0,0,.194,m,d,!0,[.99,.931,.779]);for(let g=0;g<9;g++)l.bulb(V(-.57,.57),V(.085,d-.061),.17,V(.093,.173),V(.071,.121),.081,Kt(["#75695c","#70634c","#595446","#837460"]),"leaf",.156);l.block(0,0,m,.401,d)}}for(let i=0;i<102;i++){const r=-14.6+.197*i;if(r>0)continue;const a=new $e(r,Je(r)-2.369,e);a.ground(0,0,.202,.224,[.459,.44,.387],"gravel",.017,2.3),i%3===0&&a.bulb(0,.038,V(-.29,.27),.089,.057,.071,"#6e654c")}const t=new $e(-.594,-26.62,-.116);for(let i=0;i<40;i++){const r=(i-19.5)*.465;t.face([r-.233,.019,-.78],[r+.233,.019,-.78],[r+.233,.019,.78],[r-.233,.019,.78],[1.36,1.17,.974],"gravel",null,[[r/3.5,0],[(r+.465)/3.5,0],[(r+.465)/3.5,.44],[r/3.5,.44]])}for(let i=0;i<36;i++){const r=26.004+.38*i,a=Le(r)+Math.max(2.3,2.36+Math.abs(r-33)*.418+V(-.24,.24)),s=r<32?21.93:14.23,c=new $e((s+a)/2,r),f=(s-a)/2;c.face([-f,.016,-.19],[f,.016,-.19],[f,.016,.19],[-f,.016,.19],[1.47,1.39,1.27],"gravel",null,[[a/2,r/2],[s/2,r/2],[s/2,(r+.38)/2],[a/2,(r+.38)/2]])}for(const[i,r]of[[9.38,10.26],[21.28,9.85]])new $e(13.73,i,.165).ground(0,0,r,10.1,[1.43,1.27,1.06],"gravel",.014,3.51);const o=new $e(-13.69,Je(-13.69)+2.43,e);for(const i of[-1.41,1.41])o.box(i,1.06,0,.38,2.12,.38,"#965338"),o.box(i,2.075,0,.54,.139,.52,"#815034"),o.box(i,2.207,0,.47,.135,.47,"#c99771"),o.block(i,0,.41,.41,2.3)}function M2(){const e=new $e(-36,Je(-36)-2.51,-.19),n=["#c9b98b","#b79073","#98a691","#c6b693","#bd8776"];for(let t=0;t<12;t++){if(t===5)continue;const o=(t-5.5)*3.18;e.box(o,.31,0,3.18,.62,.19,"#777c70"),e.box(o,.807,0,3.18,.38,.169,n[t%5]),e.box(o,1.03,0,3.22,.07,.213,"#72795a"),e.box(o-1.54,.556,0,.175,1.11,.257,"#977155"),e.block(o,0,3.18,.18,1.08)}}function S2(e=E2){Kc.slice(Yc).forEach(e)}function E2(e){{if(xl(e))return;const{x:n,z:t,w:o,d:i,yaw:r,id:a}=e,s=new $e(n,t,r),c=V(.16,.5),f=c+V(2.95,3.62),u=i/2,l=Math.min(i*.23,1.38),d=u-l;s.levelHouse(o,i,c);const m=Ae(Kt(Ml),1.04);s.box(0,c/2,0,o+.19,c,i+.2,[1.01,.98,.9],"cement",2.5),s.ao(0,0,o*1.52,i*1.5),Et(s,0,c,d,o,f-c,!1,Ae(m,.74)),Et(s.at(0,0,De),0,c,u,o,f-c,!1,m),io(s,0,c,d+.023,Math.min(1.55,o*.45),2.36,0);for(const g of[-1,1]){const _=s.at(g*o/2,-l/2,g*De/2);Et(_,0,c,0,i-l,f-c,!1,m),i>4.5&&io(_,0,c+.71,.026,1.48,1.49,1),o>5.5&&io(s,g*o*.304,c+.71,d+.027,Math.min(1.85,o*.236),1.49,1),s.box(g*(o/2-.21),f/2,u-.14,.19,f,.19,a%3===0?"#8e7250":"#e8ddc2")}fa(s,f,o,i,Math.min(3.18,Math.min(o,i)*V(.21,.35)),Kt(["#d2c1af","#d1a897","#b09188","#cd9780"]),!0)}}function b2(e=v2){Kc.slice(0,Yc).forEach(e),M2(),x2(),c2()}function T2(){const e=[[-145,-111,-81,-44.1,-18,18,42,66,96,120,143].map(n=>[Le(n)-(n===-44.1?3.48:2.87),n]),[-117,-93,-63,-39].map(n=>[n,Je(n)+2.37])];for(const n of e)n.forEach(([t,o],i)=>{const r=new $e(t,o);if(r.post(0,0,o===-44.1?.09:.13,7.42,o===-44.1?"#373937":"#756f63",9),r.block(0,0,.23,.23,7.42),r.box(0,6.92,0,1.03,.073,.12,"#4a5051"),o!==-44.1&&r.box(0,5.41,0,.38,.42,.33,"#5a5851"),Math.abs(o)>100)for(let s=0;s<4;s++){const c=s===3?"#eae2ca":s%2?"#41454a":"#d4513e";r.rod([0,.31*s,0],[0,.31*s+.305,0],.153,.154,c,8)}const a=n===e[1];if(o===-44.1){r.box(.095,2.72,.089,.31,.473,.135,"#cbcabe"),r.box(.095,2.962,.1,.34,.036,.16,"#a4a393");for(const c of[2.54,2.88,3.36])r.rod([0,c,0],[0,c+.036,0],.105,.105,"#949684",9);for(const c of[2.57,2.71,2.85])r.box(.098,c,.159,.036,.036,.016,"#303b35");const s=[[.14,2.95,.108],[.2,3.12,.102],[.18,3.25,.09],[.1,3.43,.03],[.086,5.51,.02]];for(let c=1;c<s.length;c++)r.rod(s[c-1],s[c],.013,.013,"#373832",5)}if(i%2===1&&o!==-44.1||a){const s=a?r.at(0,0,Math.PI*.5):r,c=a?4.63:5.8;s.rod([0,c,0],[1.67,c+.5,0],.037,.037,"#504d44"),s.bulb(1.8,c+.476,0,.38,.11,.19,"#464645"),Ma(s,1.852,0,c+.401)}if(i)for(let s=0;s<4;s++){const c=(s-1.5)*.264,f=s<3?7.03:5.43;r.box(c,f,0,.085,.196,.093,"#362f2e");const[u,l]=n[i-1];let d;const m=mt(u+c,l),g=mt(t+c,o),_=Math.hypot(t-u,o-l),p=Math.ceil(_/2);for(let h=0;h<=p;h++){const b=h/p,v=u+(t-u)*b+c,x=l+(o-l)*b,A=Math.min(.97,_*(s===3?.023:.014))*(1+.05*s),T=[v,f+m+(g-m)*b-4*A*b*(1-b)-mt(v,x),x];d&&Oe.rod(d,T,s===3?.022:.012,s===3?.022:.012,"#322d2c",3),d=T}}})}const{sin:Ct,cos:Rn,PI:Jo}=Math;function A2(e,n,t,o,i,r,a,s){const c=(f,u)=>{const l=a*u*Ct(Jo*f),d=r*(f-.5);return[n+Rn(i)*d+l*Ct(i),t+.004+.004*f+.015*u*u*Ct(f*Jo),o-Ct(i)*d+l*Rn(i)]};for(const f of[-1,1])for(let u=0;u<2;u++){const l=u*.5,d=l+.5;e.face(c(l,0),c(l,f),c(d,f),c(d,0),Ae(s,f<0?.81:1.04),"leaf")}}function R2(){for(const[a,s,c]of[[1,-19,-16],[1,-13,-8.6],[-1,-35,-30],[-1,-44,-39],[1,-44,-40],[1,90.5,94],[-1,81,86],[-1,91.9,94.1]])for(let f=0;f<18;f++){const u=s+(c-s)*(f+.5+.4*Rn(39*f+s))/18,l=eo(u,a,.13+.081*Ct(f*33)+.059*Rn(f*1.48));A2(Oe,l,at(l,u)-mt(l,u)+.005,u,f*2.4,.091+.042*Rn(u),.029,["#765633","#957240","#916634","#aca25d","#625434"][f%5])}const e=(a,s)=>{const c=-3.76+5.82*a,f=eo(c,-1)+.028+1.03*Ct(a*1.49)+s;return[f,at(f,c)-mt(f,c)+.0028,c]};for(let a=0;a<32;a++){const s=a/32,c=s+1/32,f=.004+.005*Ct(Jo*s);a>24&&a%2||Oe.face(e(s,-f),e(c,-f),e(c,f),e(s,f),Ae("#aa9478",.67+.17*Ct(a*2.63)),"leaf")}for(let a=0;a<6;a++){const s=-40.8-a*.49,c=Le(s)-3.74,f=new $e(c,s,1.446);f.box(0,.081,0,.51,.224,.269,"#675f49","cement",.6),f.block(0,0,.51,.269,.204);for(let u=0;u<5;u++){const l=.093*u-.19;f.face([l-.05,.196,-.13],[l+.051,.196,-.131],[l+.046,.196,.142],[l-.049,.196,.142],Ae("#717344",.65+.31*Ct(a*4.2+u)),"leaf"),f.face([l-.05,.197,.141],[l+.051,.197,.141],[l+.053,.14+.045*Ct(u),.141],[l-.041,.11,.143],Ae("#5b6239",.75+.28*Ct(a+u*2.14)),"leaf")}}const n=-42.56,t=new $e(Le(n)+5.08,n,-.21),o=(a,s)=>[(a-.5)*1.35,.413+.164*Ct(s*Jo)+.039*Rn(29*a+s*2.4)-.081*a-.12*(2*a-1)**4,s*.86];for(let a=0;a<7;a++)for(let s=0;s<28;s++){const c=s/28,f=a/7;t.face(o(c,f),o(c+1/28,f),o(c+1/28,f+1/7),o(c,f+1/7),Ae(s<21?"#b57695":"#50798b",.89+.14*Ct(s*1.01)),"leaf")}const i=Le(-5.97)+3.96,r=new $e(i,-5.97);r.post(0,0,.064,7.38,"#96948a",9),r.block(0,0,.13,.13,7.38),r.box(0,7.22,0,.23,.074,1.04,"#585957");for(let a=0;a<3;a++){const s=-5.97+.365*(a-1),c=Le(-18)-2.87,f=mt(i,s)+7.369,u=mt(c,-18)+7.03;r.rod([0,7.22,s+5.97],[0,7.38,s+5.97],.037,.031,"#585247");let l;for(let d=0;d<=16;d++){const m=d/16,g=i+(c-i)*m,_=s+(-18-s)*m,p=[g,f+(u-f)*m-.98*m*(1-m)-mt(g,_),_];l&&Oe.rod(l,p,.008,.008,"#4f4d48",4),l=p}}}function w2(e,n,t){const o=new $e(e,n);o.level=mt(e,n);const i=t*.56;for(let r=0;r<12;r++){const a=r*2.4,s=i*(.63+.31*(r%4)/3),c=.057+.041*Ct(r*3.81),f=[.081*Rn(a),.012,.081*Ct(a)],u=[.048*Rn(a),s,.048*Ct(a)];o.rod(f,u,.056,.047,r%3===0?"#7c7846":"#856b40",6,"palm",1.42);const l=(d,m)=>{const g=.108+d*c+.114*Ct(d*Jo)+d*d*.134,_=(.059+.035*Ct(4*d+r))*(1-.58*d)*m;return[g*Rn(a)-_*Ct(a),s+.021*Ct(24*d+r)-d*(.46+.051*r)+.07*Ct(Jo*d),g*Ct(a)+_*Rn(a)]};for(let d=0;d<5;d++)for(const m of[-1,1]){const g=d*.2;o.face(l(g,0),l(g,m),l(g+.2,m),l(g+.2,0),Ae(["#b69868","#84633e","#836447","#9b7b5d"][r%4],.72+.15*m+.17*Rn(8*d+r)),"leaf")}}}function C2(e,n,t){const o=t===1,i=n*.5,r=jc(t),a=e.slice(1).map(([u,l],d)=>{const[m,g]=e[d],_=Math.hypot(u-m,l-g);return{x:(g-l)/_,z:(u-m)/_,len:_}});function s(u){const l=a[Math.max(0,u-1)],d=a[Math.min(a.length-1,u)],m=Math.max(.75,1+l.x*d.x+l.z*d.z);return{x:(l.x+d.x)/m,z:(l.z+d.z)/m}}let c=0;const f=[];for(let u=0;u<a.length;u++){const l=a[u],d=s(u),m=s(u+1),[g,_]=e[u],p=o&&u===a.length-1?(vs-g)/l.z:l.len,h=Math.min(Math.abs(_),Math.abs(e[u+1][1]))<125,b=Math.ceil(p/(o?.285:h?.46:1.07));for(let v=u?1:0;v<=b;v++){const x=v*p/b,A=x/l.len,T=c+x,E=g+l.z*x,R=_-l.x*x,S=d.x+(m.x-d.x)*A,M=d.z+(m.z-d.z)*A,w=qc(t,i,E),y=o&&v===b&&u===a.length-1,U=o?Math.max(0,Math.min(1,(E-5.38)/(vs-5.38))):0,D=(I,O=0)=>{const B=R+I*M,F=y?eo(B,-1)+.004:E+I*S,K=Math.abs(I)-w;let ie=ir(t,K,w);return o&&(ie+=(ir(0,0,$c)-ie)*U+.0018*U),[F,ie+O,B]};f.push({X:E,Z:R,nx:S,nz:M,point:D,w,sw:r,l:T,seg:u})}c+=p}return f}const{sin:kt,cos:Un,PI:Or,abs:Fr,hypot:pc}=Math,Xn=e=>Math.min(1,Math.max(0,e)),Br=(e,n,t)=>e.map((o,i)=>o+(n[i]-o)*t);function hc({path:e,width:n},t){const o=t===1,i=C2(e,n,t);let r,a=19;const s=o?[1.6,1.39,1.115]:[1.53,1.407,1.164];for(const c of i){const{X:f,Z:u,w:l,sw:d,point:m,l:g}=c,_=pc(f,u)<114,p=.44+.16*kt(g*1.86)+.079*Un(7.45*g),b=[-l-d,-l-.105,-l,-l+.065,-l+.23,-l*.68,-l*.48,-l*.26,0,l*.26,l*.48,l*.68,l-.23,l-.065,l,l+.105,l+d].map((v,x)=>{const A=Fr(v)-l,T=A>0,E=m(v),R=Math.sign(v),S=g*R,M=Xn(p+.13*kt(S*2.41)+.21*Un(S*.38+.48)),w=.034*kt(g*.88+v*.15)+.023*Un(g*.5-v*3.2)+.018*kt(g*3.73+x*8.56),y=.066*Math.exp(-(((Fr(v)/l-.5)/.176)**2)),U=Xn(1+A/(.13+.24*M)),D=Ae(Br(s,[1.42,1.21,.93],U),1.03-y+w+U*(.11*M-.05)),I=Ae(Br([1.15,1.09,.985],[.62,.54,.38],M),1.05+w-.19*Xn(A/d));return{u:v,l:g,p:E,color:D,concrete:I,edge:A,outer:T}});if(r){for(let v=0;v<b.length-1;v++){const x=[r[v],r[v+1],b[v+1],b[v]],A=b[v].outer||b[v+1].outer,T=o&&f>2.7&&!A,E=A?o?"gravel":"cement":T?"gravel":"asphalt",R=A?1.54:o?2.88:3.91;Oe.face(...x.map(S=>S.p),x.map(S=>A?S.concrete:T?Br([.87,.81,.69],[1.93,1.72,1.43],Xn((S.p[0]-2.72)*.95+.09*kt(S.p[2]*3.5)+.066*Un(S.p[0]*2.55))):S.color),E,null,x.map(S=>[S.u/R+.14,S.l/R+.31]))}if(_&&(!o||f<4.83))for(const v of[-1,1]){const x=o?v:-v;if(!o&&x<0&&Fr(u-Je(f-2.25))<2.45)continue;const A=v<0?2:14,T=r[A],E=b[A],R=.031+.024*(.5+.5*kt(g*2.17+v))+.032*(.5+.5*Un(g*7+v)),S=(w,y,U)=>{const D=T.p[0]+w*(E.p[0]-T.p[0])+v*c.nx*y,I=T.p[2]+w*(E.p[2]-T.p[2])+v*c.nz*y;return[D,ir(t,y,l)+U,I]},M=Ae([1.31,1.14,.884],.79+.15*Un(g*3.42));if(Oe.face(S(0,-R*.45,.002),S(1,-R,.002),S(1,.037+R,.003),S(0,.09,.003),M,"gravel",[.23,.086]),!o&&Math.floor(g/2.93)!==Math.floor(T.l/2.93)){const w=(Math.floor(g/2.93)*2.93-T.l)/(g-T.l);Oe.face(S(w,.032,.004),S(w+.026,.032,.004),S(w+.11,d,.004),S(w+.084,d,.004),["#827a6c","#807668","#625545","#645540"])}for(let w=0;w<3;w++){const y=kt(g*81.29+w*27+v),U=(w+.45+.3*y)/3,D=.105+.101*kt(w*16+g*34+v),I=.007+.01*(y+1),O=S(U,D,.003),B=Ae([.31,.26,.192],1+.33*y);Oe.face([O[0]-I,O[1],O[2]],[O[0]+.2*I,O[1]+.42*I,O[2]+I],[O[0]+I,O[1],O[2]-I],null,B,"leaf")}}}if(!o&&g>a&&(a=g+36,!_&&pc(f,u)>137)){const[v,,x]=m(l+1.42);if(Nt(v,x)>.28&&!Lt(v,x,.4)){const A=new $e(v,x,Math.atan2(-c.nx,-c.nz));A.post(0,0,.102,6.2,"#928473",6),A.block(0,0,.19,.19,6.2),A.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),A.box(0,5.99,1.8,.43,.12,.62,"#494b49"),Ma(A,0,1.8,5.9)}}r=b}}function y2(e){hc(e[0],0),hc(e[1],1)}function P2(){const e=a=>Je(a)-qc(1,wu,a)*1.015,n=(a,s)=>{let c=-12.15+7.4*s,f=.42+(eo(c,-1)-.43)*a;for(let l=0;l<3;l++)c=-12.15+(e(f)+12.17)*s,f=.42+.38*kt(Or*s)*(1-a)+(eo(c,-1)-.43)*a;const u=.032*Xn((eo(c,-1)-f)/.46)*Xn((f-.1)/1.05)*Xn((c+12.4)/.7);return[f,Math.max(u,.021*Xn((f-3.6)/.55))+.002,c]};function t(a,s,c,f,u,l){for(let d=0;d<s;d++)for(let m=0;m<a;m++){const g=[c(m/a,d/s),c(m/a,(d+1)/s),c((m+1)/a,(d+1)/s),c((m+1)/a,d/s)],_=g.map(([p,,h])=>Ae(f,.9+.055*Un(4*p+h)+.076*kt(3*h+p)+.028*Un(p*17+h*24)));Oe.face(...g,_,u,null,g.map(([p,,h])=>[p/l,-h/l]))}for(const d of[0,1])for(const m of[0,1]){const g=m?s:a,_=h=>m?c(d,h/g):c(h/g,d),p=([h,b,v])=>[h,Math.min(-.07,b-.124),v];for(let h=0;h<g;h++){const b=_(h),v=_(h+1);Oe.face(b,v,p(v),p(b),[Ae(f,.74),Ae(f,.74),Ae(f,.32),Ae(f,.32)],u,[.15,.11])}}}t(23,25,n,[1.98,1.78,1.5],"gravel",2.58);for(const a of[-1,1])t(19,10,(c,f)=>{const u=a>0?86.8+f*2.73+.054*c:88.52+c*.71+f*(2.87-.83*c)+.095*kt(c*14+f*3),l=eo(u,a,.06+c*(a>0?4.86:5.39)),d=Xn(8*Math.min(f,1-f,1-c));return[l,.006+.013*(1-c)**9+d*(.015+.008*kt(c*Or)+.003*kt(f*Or))-Math.min(0,hn(l,u)),u]},a>0?[1.92,1.73,1.49]:[1.15,.99,.794],"gravel",2.46);const o=new $e(Le(86.79)+3.06,86.79,-.148);for(const a of[-1,1])o.box(.41*a,-.053,0,.136,.324,.19,"#958e78","cement",.6),o.box(.41*a,.099,0,.172,.046,.214,"#c7bea7","cement",.5);o.box(0,.03,.056,1.04,.086,.23,"#b0a88c","cement",.65),o.box(0,-.097,.09,.69,.168,.03,"#393728");const i=new $e(Le(-14.68)+2.91,-14.68,-.2);i.post(0,0,.033,1.4,"#81796b",7),i.box(0,1.16,.046,.257,.371,.036,"#d6d5c4");for(const a of[1.05,1.27])i.box(0,a,.066,.018,.018,.01,"#655f50");const r=new $e(Le(-6.8)+2.79,-6.8,-.13);r.box(.55,.127,0,1.12,.48,.28,"#8e836b","cement",.8),r.box(.085,.122,0,.163,.489,.307,"#796e5a","cement",.45);for(let a=0;a<3;a++){const s=.18*a;r.box(.055,-.059+s,.157,.077,.046,.011,"#736954","cement",.16)}r.box(.55,.347,0,1.17,.063,.314,"#ada286","cement",.5),r.block(.55,0,1.12,.28,.39);for(const a of[-1,1])for(let s=0;s<838;s++){const c=-104.75+s*.25;if(Qr(a,c)||Qr(a,c+.25))continue;const f=(u,l)=>{const d=c+u,m=.5+.25*kt(d*2.09+a)+.18*kt(d*.84)+.07*Un(d*8.9),g=l===0?.185+.111*m:l===1?.343:.405+.117*m;return[eo(d,a,g),ir(0,g,$c)+.003,d]};for(let u=0;u<2;u++){const l=[f(0,u),f(.25,u),f(.25,u+1),f(0,u+1)],d=Ae([1.01,.89,.69],.81+.117*kt(c*3.1)+.094*Un(c*4.2+a)+.063*kt(c*.8));Oe.face(...l,[d,d,Ae(d,.8),Ae(d,.8)],"gravel",null,l.map(([m,,g])=>[m/1.14,g/1.14]))}}}function Sl(e,n,t,o){const[i,r]=Pu(e,n,t);return[i,o-hn(i,r),r]}function mc(e,n=!1){const t=Math.ceil((e.end-e.start)/(n?.45:1.19)),o=(i,r,a)=>Sl(e,i,r,a);for(let i=0;i<t;i++){let m=function(p,h,b,v,x,A,T,E="solid",R=[1,1]){const[S,M]=d(p,h,b),[w,y]=d(v,x,A);Oe.face(S,M,y,w,T,E,R)};const r=e.start+(e.end-e.start)*i/t,a=e.start+(e.end-e.start)*(i+1)/t,s=xs(e,r),c=xs(e,a),f=n?.091:.184,u=-e.depth*.55*s+.012,l=-e.depth*.55*c+.012,d=(p,h,b)=>[o(r,p,h),o(a,p,b)],g=Ae(n?"#302e21":"#233733",V(.81,1.07)),_=Ae(n?"#4f513c":"#5b7872",V(.82,1.15));if(m(-f,u,l,0,u+.004,l+.004,[g,g,_,_],"stream"),m(0,u+.004,l+.004,f,u,l,[_,_,g,g],"stream"),s*c>.5&&V()>.18){const p=r+V(.1,.7)*(a-r),h=u+(l-u)*(p-r)/(a-r)+.008;Oe.face(o(p,-f*.62,h),o(p+.013,-.01,h),o(p+.04,f*.47,h),null,"#8ba195")}if(n){for(const p of[-1,1]){const h=x=>.28+.044*Math.sin(2.14*x+p)+.022*Math.sin(7.34*x),b=o(r,p*h(r),-.043),v=o(a,p*h(a),-.043);Oe.face(o(r,p*.084,u-.018),o(a,p*.084,l-.018),v,b,[[.17,.14,.092],[.19,.15,.09],[.86,.78,.48],[.77,.67,.46]],"gravel",[.51,.28]),Oe.face(b,v,o(a,p*.439,.004),o(r,p*.439,.004),[[.47,.56,.32],[.42,.53,.29],[1.18,1.43,.84],[1.12,1.29,.8]],"grass",[.19,.1])}continue}for(const p of[-1,1]){const h=.045+.006*Math.sin(r*.74+p),b=.045+.006*Math.sin(a*.74+p),v=V(.8,1.07),x=Ae([1.2,1.15,1.07],v),A=Ae([.48,.54,.38],v);m(p*.116,u-.07,l-.07,p*.302,h,b,[[.095,.12,.1],[.092,.11,.1],A,A],"cement",[.64,.29]),m(p*.302,h,b,p*.443,h-.007,b-.007,[A,A,x,x],"cement",[.69,.115]),m(p*.443,h-.007,b-.007,p*.48,-.042,-.042,[x,x,A,A],"cement",[.72,.09]),i%2===0&&Oe.face(o(r,p*.302,h+.002),o(r+.016,p*.302,h+.002),o(r+.018,p*.443,h-.004),o(r,p*.443,h-.004),"#524f41")}}}function L2(){const e=Ut("stream");e.onBeforeCompile=n=>{n.uniforms.rainClock=Tn.rainClock,n.uniforms.haze=Tn.haze,n.vertexShader=`varying vec3 riverPos;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      riverPos=position;`),n.fragmentShader=`varying vec3 riverPos;uniform vec2 rainClock;uniform vec3 haze;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 v=riverPos.xz;
        float t=rainClock.x;
        float ripples=sin(v.x*39.+v.y*15.-t*2.5+2.*sin(v.y*33.-t))+
          .65*cos(v.y*57.+v.x*8.+t*2.9)+.31*sin((v.x-v.y)*141.-t*5.3);
        float sheen=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        float glint=.045*(1.+.54*ripples)+.113*smoothstep(1.38,1.9,ripples);
        outgoingLight=mix(outgoingLight,haze,clamp((glint+.077*sheen)*(1.+.45*rainClock.y),0.,.4));
        #include <opaque_fragment>`)},Cu.forEach(n=>mc(n,!n.lane)),mc({lane:!0,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},!0);for(const{r:n,t,half:o,grate:i}of yu){const r=t-o,a=t+o,s=(f,u,l)=>Sl(n,f,u,l),c=(f,u,l,d,m,g,_="solid")=>Oe.face(s(f,l,m),s(u,l,m),s(u,d,m),s(f,d,m),g,_,[(u-f)/1.8,(d-l)/1.8]);if(i){for(const f of[-1,1])c(r,a,.237*f,.387*f,.065,"#302f29");for(let f=r;f<a;f+=.088)c(f,f+.038,-.354,.354,.072,"#706c5b"),Oe.face(s(f,-.354,.072),s(f,.354,.072),s(f,.354,.033),s(f,-.354,.033),"#342e2a")}else{c(r,a,-.505,.505,.072,[1.25,1.16,1.08],"cement"),c(t-.012,t+.012,-.492,.492,.074,"#45453e");for(const f of[r,a])Oe.face(s(f,-.505,.072),s(f,.505,.072),s(f,.505,-.04),s(f,-.505,-.04),["#aaa595","#aaa595","#403b33","#403b33"])}}}function ut(e,n,t,o,i,r,a,s,c,f=0,u="foliage"){const l=new $e(e,t,r),d=s%2*.5,m=s<2?.5:0,g=Ae(c,s===0?.76:.48),_=Ae(c,1.19),p=f?2:1;for(let h=0;h<p;h++){const b=h/p,v=(h+1)/p,x=(E,R)=>[(E-.5)*o,n+R*i,f*(1-Math.abs(2*E-1))+R*a],A=d+.006+.488*b,T=d+.006+.488*v;l.face(x(b,0),x(v,0),x(v,1),x(b,1),[g,g,_,_],u,null,[[A,m+.006],[T,m+.006],[T,m+.494],[A,m+.494]])}}function pt(e,n,t,o=!1,i=0){Gh(e,n,t,o,i);const r=V(0,De),a=t*V(1.09,1.49);Zc(e,n,.334*a,i+t),i<.08&&t>.65&&Oe.ao(e,n,a*1.22,a*.95,.025);const s=o?[1.17,1.11,1.23]:Kt([[.83,.88,.96],[.77,.86,1.17],[1,.97,.91],[.82,.91,1.03]]);for(let c=0;c<2;c++){const f=r+c*De/2;ut(e,i-.056,n,a*.83,t*.81,f,V(-.26,.26)*t,o?2:3,Ae(s,.8),t>.95?.15*t:0)}}function no(e,n,t){ul(e,n,t,"banana",0),St(e,n)<103&&Math.abs(e-Le(n))<9&&w2(e,n,t),pr(e,n,t*.85,.75),Zc(e,n,t*.524,t);const o=V(0,De);for(let i=0;i<2;i++){const r=o+i*De/2,a=t*V(.81,1.13),s=t*V(.91,1.06),c=V(-.094,.094)*t;St(e,n)>18&&ut(e,0,n,a*.67,s*.8,r,c,1,[.87,.85,.78],.05*t)}Oe.rod([e,0,n],[e+.07,1.19,n],.125,.076,"#a59856",6,"palm"),Oe.ao(e,n,t*.77,t*.82),Oe.block(e,n,.21,.21,1.6)}function vo(e,n,t,o=!0){const i=e+V(-.56,.56),r=n+V(-.6,.62),a=t*V(.34,.458),s=t*V(.017,.027)*(St(e,n)<26?.648:1);pr(i,r,t*.55,1.4);const c=Kt([[1.25,1.18,1.28],[1.38,1.29,.94],[1.3,1.44,1.66],[1.15,1.24,1.19]]);if(Oe.rod([e,-.05,n],[i,a,r],s,s*.64,[.8,.747,.71],7,"palm",a/2.6),Oe.block(e,n,s*1.87,s*1.87,a),o&&(Oe.ao(e,n,4.5,4.5),St(e,n)<32))for(let d=0;d<5;d++)Oe.rod([e+We(d*2.4)*s*2.84,.014,n+ze(d*2.4)*s*2.84],[e,s*3.8,n],.026,.121,"#574b35",5);const f=o?5:3,u=V()>.41,l=u?[.587,.61,.6]:[.861,.828,.786];for(let d=0;d<f;d++){const m=d*2.4,g=t*(d?V(.13,.269):.02),_=t*(d?V(.53,.74):.84),p=i+g*We(m),h=r+g*ze(m),b=t*V(.365,.514),v=.52+.2*We(d*7.91+e),x=a*v,A=x+(_-x)*.69,T=[e+(i-e)*v,x,n+(r-n)*v],E=[i+(p-i)*.68+.422*We(e+d*4.811),A,r+(h-r)*.59+.3*ze(n+d)],R=[.586,.528,.461];if(o&&St(e,n)<101&&Math.abs(Le(n)-e)<9&&d%2===0){const M=A*.72,w=.47*We(m+n),y=.77*ze(m+n),U=[E[0]+w,M+.6,E[2]+y];Oe.rod(T,U,s*.42,.018,R,5,"palm");for(let D=0;D<3;D++){const I=m+D*1.81;ut(U[0]+.47*We(I),U[1]-.63,U[2]+.58*ze(I),b*.57,b*.54,I,.15,3,[.51,.56,.53],.22,"fronds")}}if(o&&St(e,n)<55){if(Oe.rod(T,E,s*.706,s*.39,R,6,"palm",1.56),Oe.rod(E,[p,_,h],s*.39,s*.085,R,5,"palm"),d%2===1){const M=[E[0]+.86*ze(m),A+1.07,E[2]-.62*We(m)];Oe.rod(E,M,s*.25,.023,R,4,"palm"),ut(M[0],M[1]-.77,M[2],b*.6,b*.57,m+1.78,.24,3,[.47,.5,.49],0,"fronds")}}else Oe.rod([i,a-.12,r],[p,_,h],s*.61,s*.115,R,4,"palm");const S=2;for(let M=0;M<S;M++){const w=m+M*De/S,y=b*V(-.18,.2),U=u||d===0;ut(p+y*We(w),_-.31*b,h+y*ze(w),b*(o?1.04:1.5),b*V(.83,1.22),w,V(-.38,.38)*b,U?d%2?1:3:0,U?Ae(l,V(.71,1.11)):Ae(c,.774),0,U?"fronds":"foliage")}}}function Hi(e,n,t){const o=V(-.13,.13)*t,i=V(-.11,.11)*t,r=e+o,a=n+i;Oe.block(e,n,.33,.33,t);const s=[e+o*.62,t*.56,n+i*.62];Oe.rod([e,-.03,n],s,.22,.16,"#d9cbbc",8,"palm",t*.28),Oe.rod(s,[r,t,a],.16,.121,"#c1b7ae",8,"palm",t*.23);const c=Math.min(8.75,t*.79);ul(r,a,t+mt(e,n)-mt(r,a),"palm",c),pr(r,a,c*.68,.88);for(let f=0;f<3;f++){const u=De*f/3;ut(r,t-c*.32,a,c*.62,c*.61,u,0,0,[.62,.69,.56],0,"fronds")}for(let f=0;f<4;f++)Oe.bulb(r+We(f*2)*.17,t-.26,a+ze(f*2)*.15,.14,.185,.14,"#677142")}function U2(e,n,t){const o=t*.44;for(let i=0;i<4;i++){const r=e+V(-.31,.28),a=n+V(-.32,.31);Oe.rod([r,0,a],[r+V(-.13,.19),o+.28,a+.065],.025,.019,"#887557",4)}pt(e,n,t-o,!1,o-.117),ut(e,o-.191,n,t*.64,t*.61,De*.44,.083,0,[.74,.87,.58],.117)}const ua=(e,n)=>n>=-103&&n<=103&&Math.abs(e-Le(n))<11.5,gn=(e,n)=>ua(e,n)||e>3.8&&e<8.4&&Math.abs(n-Je(e))<1.93||hn(e,n)<-.05||e>0&&e<8.4&&n<-5.1&&n>-21||e>65&&e<75&&n<-459&&n>-476||n>26&&n<39.5&&e>Le(n)+2.3&&e<22;function Gr(e,n,t){Oe.rod([e,0,n],[e+.067,t*.82,n+.25],.059,.013,"#7d7355",5);for(let o=0;o<7;o++){const i=o*2.4,r=t*(.59+.059*o),a=e+.73*We(i),s=n+.71*ze(i);Oe.rod([e+.044,r-.72,n+.164],[a,r,s],.022,.009,"#786d56",4),ut(a,r-.27,s,1.46,.89,i,.1,0,[.77,.86,.54],.125)}Oe.block(e,n,.084,.094,t*.9)}function D2(){const e=(n,t,o,i,r,a=!1)=>{const s=Le(t)+n*o,c=new $e(s,t,0);c.level=mt(s,t);for(let f=0;f<17;f++){const u=f*2.4+t*1.65,l=i*(.69+.27*ze(f*4.177)+.065*We(f*3+t)),d=r*(.32+.67*f/16),m=_=>{const p=(a?.058:.022)*(.06+.94*We(De*_)**.66),h=.02+l*(1.3*_-.46*_*_)-_*_*_*.76*d;return[-1,1].map(b=>[d*_*_*ze(u)+b*p*We(u),h,d*_*_*We(u)-b*p*ze(u)])},g=a?["#913441","#b74949","#9e4056"][f%3]:["#67803b","#638a49","#95a54b","#62753c"][f%4];for(let _=0;_<4;_++){const[p,h]=m(_/4),[b,v]=m((_+1)/4),x=Ae(g,.34+_*.24);c.face(p,h,v,b,[x,Ae(x,.91),Ae(x,1.2),Ae(x,1.36)],"leaf")}}};for(let n=0;n<10;n++)pt(Le(86.27)+3.98+.49*n,86.27-.071*n,.91+.07*ze(n),!1,.59);for(let n=0;n<10;n++)pt(Le(87.2)-4.3-.43*n,87.2-.061*n,.79+.09*We(n),!1,.06);for(const[n,t,o,i,r,a]of[[-1,91.82,3.11,.38,.28],[-1,92.18,3.68,.56,.36],[-1,92.49,4.07,.61,.3],[-1,83.6,3.9,1.63,.83],[-1,84.3,4.38,1.58,.8],[-1,83.2,4.75,1.53,.74],[1,90.27,4.28,.71,.58],[1,90.78,4.45,.51,.71],[1,91.4,3.89,.55,.45],[-1,-.46,4.73,1.39,.54,!0],[-1,-.02,4.6,1.05,.47,!0],[1,2.17,3.45,.92,.54],[1,1.8,3.63,1.04,.53],[1,-.1,3.41,.65,.46],[1,-3.99,4.26,1.26,.71],[1,-3.34,3.79,.84,.64],[1,-2.99,4.11,1.12,.61],[1,-2.02,3.72,.76,.52],[1,-1.61,4.41,.95,.61],[1,-.96,4.08,.86,.68],[1,-.68,3.86,.78,.59],[1,-5.68,3.49,.78,.53],[1,-6.21,3.58,.81,.57],[1,-11.27,3.37,1.29,.47],[1,-42.02,4.08,1.35,.54,!0],[1,-42.89,4.1,1.11,.54,!0],[1,-43.35,3.62,.87,.53],[-1,-45.15,4.23,1.13,.54],[-1,-39.94,3.42,1.18,.53]])e(n,t,o,i,r,a);for(const[n,t,o,i]of[[1,89.6,99,.43],[1,72,85.62,.52],[-1,72.5,87.8,.67],[1,-5.93,4.36,.46],[1,-13.18,-7.58,1.04],[1,-23.7,-15.44,.98],[1,-37.9,-26.3,.56],[1,-63,-42.98,.97],[-1,-43,-37.2,.81],[-1,-56.8,-45.25,.32],[1,-94,-69,.61],[-1,14,24,.51],[1,44,68,.71],[-1,91.73,96.6,.42]])for(let r=t;r<o;r+=.51){const a=Le(r)+n*(3.46+.085*We(r*4.02));if(Lt(a,r,.09))continue;const s=n>0&&r>-15.9&&r<-4.55?.48:1,c=i*s*(.89+.18*ze(r*1.92)+.19*We(3.88*r));pt(a,r,c,!1,.012),c>.48&&ut(a-n*.34,.09,r,1.12,c*.78,.76*We(r*4),-.14,3,[1.16,1.21,.96],.14)}for(const[n,t,o]of[[-1,91.55,97.3],[-1,86.54,88.29],[1,89.87,96.4]])for(let i=t;i<o;i+=.183)for(let r=0;r<5;r++){const a=(n>0?3.49:2.77)+r*.333+.066*ze(i*15),s=Le(i)+n*a,c=.22+.091*ze(i*4+r*5)+.043*We(i*17);ut(s,-.017,i,.65,c,.9*We(i*8.61+r),.027,1,[.78,.94,.66],.079,"verge")}for(const[n,t,o,i,r]of[[1,-44,3.91,1.92,2.18],[1,-44.45,4.23,2.4,2.52],[-1,-41.22,4.32,2.43,2.08],[-1,-43.71,4.23,3.11,2.54],[1,-6.3,5.4,1.75,2.14],[1,-3.48,5.35,1.12,1.71],[1,-1.31,6.24,.93,1.67],[1,1.43,4.96,.79,1.26],[-1,82.42,4.69,2.65,2.02]])for(let a=0;a<3;a++)ut(Le(t)+n*o,-.018,t,r,i,.48+a*1.05,.15,3,[.55,.65,.58],.159,"fronds");for(let n=0;n<37;n++){const t=-4.65+n*.161,o=Le(t)+3.83+.22*We(n);ut(o,-.05,t,1.21,.67+.18*ze(n*.85),n*.818,.082,3,[.57,.65,.57],.131,"fronds")}for(let n=0;n<19;n++){const t=-44.64-n*1.015;pt(Le(t)-5.1,t,2.72+.49*ze(n*2.21),!1,.23)}}function I2(){const e=(o,i,r=1)=>!gn(o,i)&&Nt(o,i)>r&&!Lt(o,i,Math.min(.97,r)),n=(o,i,r,a)=>{(!ua(o,i)&&e(o,i,.39)||ua(o,i)&&i<46&&i>-39&&Nt(o,i)>.69&&!Lt(o,i,.33))&&a(o,i,r)};for(const[o,i,r]of[[-6.17,-1.95,9.63],[-12.21,-2.38,11.56],[-21.08,-3.9,9.18],[-41.54,-13.58,9.67],[-45,-6.95,11.6],[-22.72,-13.1,9.95],[-35,1.2,8.2],[13.98,-6.8,8.6],[14.56,1.6,9.14],[14.6,8.74,8.25],[16.55,-19,11],[1.6,-30.15,10.6],[-7.45,9.21,10],[-16.77,20,9.55],[29.4,2.9,12],[18.15,43.75,11.2],[9.71,42.7,8.45],[3.1,15,7.62],[-52,-9,11],[19.1,-26.5,8.91],[20,-14.26,13.31],[-19.95,-7.27,8.53],[36.91,34.5,8.914],[32.3,31.87,11.7]])n(o,i,r,vo);for(const[o,i,r]of[[-2.62,6.9,12.45],[-10.7,-9.13,11.87],[-17.2,-22.15,11.5],[2.48,-15.61,12.3],[2.68,-19.35,10.84],[17,-7,13],[19,1,10.4],[-24,-16,13],[-28,3,12],[-.28,12,9.8],[13.8,12,13.1],[-1.52,-24.36,12],[-27,-19,13],[-23,-4.2,10.7],[4.65,-33.2,14.9],[14.7,44.9,10.71],[3.76,39.54,10.51]])n(o,i,r,Hi);for(const[o,i,r]of[[2.44,1.045,4.13],[.032,.137,3.93],[3.58,3.31,4.6],[-2,1.17,4.49],[-4.85,.23,3.87],[-.55,2.69,4.37],[13.21,-4.42,4.74],[1.53,-23.62,4.25],[14.29,2.54,3.9],[15.29,-12.15,4.1],[-13,-1.46,4.18],[-21,1,4.5],[3.31,-24.3,4.41],[10.89,35.354,2.729],[9.48,39.75,4.08],[10.7,21.75,3.88],[12.44,14.65,4.011],[14.8,-23.4,4.41],[3.35,7.44,4.125],[1.29,17.47,3.96]])n(o,i,r,no);Gr(-3.61,Je(-3.61)-3.8,4.561),Gr(-1.52,Je(-1.52)-3.774,4.396);for(let o=0;o<26;o++){const i=-9.77+.39*o,r=Je(i)-3.09;pt(i,r,V(.26,.595))}for(let o=0;o<195;o++){const i=-11.84+o%65*.2,r=Je(i)-(2.91+.58*Math.floor(o/65)),a=V(.225,.61),s=V(0,De);if(i+.84*a>.27)continue;const c=.81+.19*We(1.86*i-.96*r);ut(i,-.035,r,a*1.68,a*c,s,.15*ze(o*2.4),2,[.51*c,.72*c,.62*c],.084,"meadow"),o%3===0&&ut(i,-.035,r,a*1.32,a*.83,s+De/2,-.07,2,[.42,.59,.51],.06,"meadow")}for(let o=0;o<26;o++){const i=V(-8.8,5.28);pt(i,Je(i)+V(2.08,2.45),V(.57,1.126),!1,V(.186,.332))}for(const o of[-.33,1.23,1.91,2.84])pt(o,Je(o)+2.16,V(.89,1.319),!0,.341);for(let o=-24;o<-21.4;o+=.776)pt(Le(o)-4.64,o,V(1.46,2.227),!1,.345),pt(Le(o)-3.59,o,V(.312,.688));for(let o=38;o<45;o+=.87)pt(10.8,o,V(1.13,2.224));for(let o=0;o<11;o++)pt(28+.64*o,31.235,V(1.05,2.244));Gr(11.49,26.256,4.47);for(let o=0;o<7;o++)pt(4.44+.57*ze(o),-1.117+.85*We(o),1.157,!1,.129);for(let o=26.7;o<39.2;o+=.615)o>28.6&&o<36.7||pt(Le(o)+4.293,o,.47);for(let o=-11.79;o<4.39;o+=.88)pt(o,Je(o)+V(2.51,2.89),V(.91,1.53),!1,.358),o>-5&&U2(o,Je(o)+V(3.53,3.97),V(1.99,2.93));for(const o of[3.75,-3.79,-8.76])pt(o,Je(o)+2.25,V(.71,1.255),!0,.326);for(let o=-18;o<5;o+=.773){const i=o>0?-.37-.14*ze(o*3):o;(o<-6.19||o>2.15)&&pt(i,Je(i)-V(3.81,4.07)-Math.max(0,o)*.79,V(.412,1.186)),o<3.3&&pt(i,Je(i)-V(2.741,3.28)-Math.max(0,o)*.72,V(.23,.517))}for(const[o,i,r]of[[-1.33,4.93,3.68],[-43.66,6.21,3.01],[86.5,7,4.4]])no(Le(o)+i,o,r);for(const[o,i,r]of[[83.6,-5.56,2.43],[83.7,-6.3,1.8],[84,-4.8,1.63],[-1.2,-4.3,1.45],[-.5,-4,1.44],[.3,-4.35,1.17],[1,-4,1.05],[-39.5,-4.1,1.81],[-40.2,4,1.84],[-43.8,4.5,1.34]])pt(Le(o)+i,o,r,o===-.5);for(let o=92.9;o<97.2;o+=.51)pt(Le(o)-5.65,o,.97,!1,.045);for(let o=77.4;o<86.4;o+=.56)pt(Le(o)+4.44,o,1.14,!1,.34);const t=(o,i,r,a)=>{const s=Le(i)+r;Lt(s,i,.23)||o(s,i,a)};for(const[o,i,r]of[[3.9,7.45,11.9],[-12,7.8,10],[-45,6.4,10.4],[-54.3,-5.6,9.9],[87.9,8,11],[82,6,8.3],[74.5,-6.35,7.5],[72,6,10],[61,5,8],[52,-6,9.6],[47,7,12],[-5.3,5.4,9],[-14,5.9,9.3],[-26,5.5,11],[-35,6.4,9.7],[-44.5,4.95,13.15],[-50.6,5.3,9.6],[-56,6,9.4],[-68,5,12],[-76,-7,11],[-86,4.9,9],[-95,-6,9]])t(vo,o,i,r);for(const[o,i]of[[79.2,7.2],[69,-9],[54,6],[-51.3,-6.65],[-69,7],[-78,8],[-97,-6]])t(Hi,o,i,12.8);for(const[o,i,r]of[[.25,7.77,4.6],[-48.8,5,4.7],[84,7,4.2],[72,4.9,4],[57,-4,4.5],[-5.87,5.64,3.92],[-11,4.5,4],[-23,4.8,4.9],[-28,-4.5,4.1],[-45.2,-5,5.3],[-47.2,5.78,5.15],[-53,-5,4.8],[-59,-6,4.1],[-71,5.6,4.3],[-98,6,4.9]])t(no,o,i,r);for(const[o,i,r,a]of[[84,88,-6.1,.75],[68,80,-4.6,1.12],[51,76,4.2,1.42],[47,61,-4.5,1.3],[-24,3,4.73,1.57],[-42,-24,4.73,1.41],[-90,-53,4.3,1.94],[-53,-42,4.6,1.33],[-97,-72,-4.1,1.6],[-42,-36,-4,1.2],[-65,-56.92,-5.17,2.01],[-35,-25,-5.2,1.42],[2,14,-3.9,1.5],[23,35,-3.9,1.5]])for(let s=o;s<=i;s+=.72){const c=s>-5.9&&s<1.13&&r>0,f=Le(s)+r+(c?1.67:.18*ze(s*1.24)),u=c?.84+.54*ze(s*1.87):a*(.96+.17*ze(s*1.8)+.13*We(s*.84)+.073*ze(s*3.8));Lt(f,s,.11)||pt(f,s,u,!1,0)}for(const[o,i,r,a]of[[84,87.41,-5.37,.95],[10.32,16.2,4.19,.72],[72.62,78.13,4.43,1.28],[-55,-48,-4.34,.65]])for(let s=o;s<i;s+=.55)pt(Le(s)+r,s,a+.051*We(s*6),!1,.012);for(const[o,i,r]of[[77.76,-5.94,3.57],[81.21,-5.47,2.89],[-49.1,5.8,4.71],[9.3,5.44,4.12],[15.11,-5.67,5.46]])t(no,o,i,r);for(let o=-99;o<=99;o+=.38)for(const i of[-1,1]){if(Qr(i,o))continue;const r=Le(o)+i*(2.76+.067*ze(2*o));Nt(r,o)>.22&&!Lt(r,o,.12)&&ut(r,-.021,o,.64,.155+.065*ze(o*3),1.14+1.7*We(o*6.8),.08,2,[.6,.76,.54],.06,"meadow")}for(let o=0;o<176;o++){const i=V(-124,61),r=V(-123,124);!e(i,r,3.4)||i>-25&&i<26&&r>-42&&r<45||(o%4===0?Hi(i,r,V(8,15)):vo(i,r,V(7,14),St(i,r)<78))}for(let o=0;o<82;o++){const i=o*2.4,r=V(113,144);e(We(i)*r,ze(i)*r,1.4)&&vo(We(i)*r,ze(i)*r,V(10,19),!1)}for(const o of[!1,!0])for(let i=-107;i<(o?109:-16);i+=1.56)for(const r of[-1,1]){if(o&&i>-41&&i<47)continue;const a=o?Le(i)+r*V(3.44,6.37):i,s=o?i:Je(i)+r*V(2.43,5.41);if(!e(a,s,.74))continue;const c=V();c<.113?vo(a,s,V(6.5,11.81)):c<.158?Hi(a,s,V(7,14)):c<.266?no(a,s,V(2.9,4.76)):c<.88&&pt(a,s,V(.77,1.87),c<.321)}for(let o=-76;o<-38;o+=4.6)for(const i of[-1,1]){const r=Je(o)+i*3.05;e(o,r,.51)&&vo(o,r,8.32+1.72*ze(o),!1),pt(o,Je(o)+i*2.71,1.93)}for(let o=0;o<83;o++){const i=5-o*.365;for(const r of[-1,1]){const a=Je(i)+r*(1.702+.185*We(o*4.251+r));gn(i,a)||ut(i,-.016,a,.384+.13*ze(o*5),.168+.08*We(o*2),De*(.4+.354*ze(o*7.6+r)),.015,2,[.48,.53,.45],0,"meadow")}}for(let o=0;o<1710;o++){const i=V()<.61,r=o<668?V(-21,5):i?V(-108,108):V(-110,4),a=Kt([-1,1])*(V(.13,1.73)+(i?2.25:1.24)),s=i?Le(r)+a:r,c=i?r:Je(r)+a;if(gn(s,c)||Nt(s,c)<.13)continue;const f=V(.103,.387),u=V(0,De);ut(s,-.026,c,.47,f,u,.023,2,[.55,.7,.53],0,"meadow"),o<360&&ut(s,-.015,c,.51,f,u+De/2,0,2,[.51,.58,.47],0,"meadow")}for(const o of[-62,-64,-69,-74,-80,-88,-93,-98,-111])for(const i of[-1,1]){const r=Je(o)+i*3.12;ut(o,0,r,6.81,6.62,De/2+.22*i,.4,0,[.7,.82,.73],0),ut(o,0,r,4.75,3.81,De/2-.27*i,.15,3,[.78,.8,.73],0)}D2()}function N2(){function e(o,i,r){const a=.017*r,s=V(0,De),c=V()>.78,f=r*(c?.54:.34),u=r*(c?.68:.85);Oe.rod([o,0,i],[o,f+.18*r,i],a,a*.62,[.79,.73,.65],5,"palm",r/4),Oe.block(o,i,a*1.9,a*1.9,f+.12*r),Oe.ao(o,i,3.1,3.1,.024);const l=c?0:Kt([1,3]),d=Ae([.61,.64,.57],V(.88,1.27));for(let m=0;m<3;m++)ut(o,f-r*.08,i,u,r-f,s+m*De/3,V(-.46,.46),l,d,0,"fronds");c||ut(o,f-r*.16,i,u*.77,r*.53,s+De*.57,.47,0,[.74,.81,.74])}function n(o,i){return i<-457&&i>-475&&Math.abs(o-70)<8?!1:St(o,i)>114&&St(o,i)<563&&!Lt(o,i,1.45)&&Nt(o,i)>1.5}for(let o=0;o<1300;o++){const i=V(-555,555),r=V(-555,555);n(i,r)&&(e(i,r,V(5.8,14.7)),o%4===0&&n(i+4,r+3)&&e(i+4,r+3,V(6,12)))}for(const{x:o,z:i,len:r,dx:a,dz:s,half:c}of Jr)for(let f=.32;f<r;f+=V(.65,1.63)){const u=o+a*f/r,l=i+s*f/r;if(!(St(u,l)<106||St(u,l)>536))for(const d of[-1,1]){const m=x=>[u-s*x*d/r,l+a*x*d/r],[g,_]=m(c+V(.23,1.57));if(gn(g,_)||Nt(g,_)<.15||Lt(g,_,.13))continue;const p=V(0,De);ut(g,-.01,_,V(.58,1.56),V(.15,.65),p,.18,2,[.6,.68,.54],0,"meadow");const[h,b]=m(c+V(2.2,5.67));if(!n(h,b))continue;const v=V();if(v<.066)e(h,b,V(6.7,13.5));else if(v<.087)no(h,b,V(3.5,4.8));else if(v<.36){const x=V(.77,1.84);for(let A=0;A<2;A++)ut(h,0,b,x*1.68,x,p+De*.5*A,.05,3,[.85,1,.87])}}}const t=new Set;for(const{x:o,z:i,dx:r,dz:a,len:s,half:c,idx:f}of Jr)for(const u of[-1,1])for(let l=0;l<(f<2?5:4);l++){const d=[4.3,5.4,6.3,7.8,9.1][l];for(let m=V(.1,d);m<s;m+=d*V(.76,1.15)){const g=m/s,_=u*(c+[4.4,9.9,16.8,25.6,37][l]+V(-1.7,1.7))/s,p=o+r*g-a*_,h=i+a*g+r*_;if(St(p,h)>539||gn(p,h)||Nt(p,h)<2.42||Lt(p,h,1.48)||p>-25&&p<23&&h>-32&&h<39&&l===0)continue;const b=Math.floor(p/3.88)*4096+Math.floor(h/3.88);if(t.has(b))continue;t.add(b);const v=V(6.9,12.4)+l*1.16;l<2&&V()<.26?no(p,h,V(3.2,5.6)):(e(p,h,v),St(p,h)<137&&pr(p,h,v*.45,.57));const x=l===0?3:2;for(let A=0;A<x;A++){const T=p+V(-2.41,2.41),E=h+V(-2.41,2.41);if(gn(T,E)||Lt(T,E,.59)||Nt(T,E)<1.48)continue;const R=V(0,De),S=V(1.5,3.2)+.5*l,M=Ae([.73,.86,.73],V(.67,1.06)),w=Kt([0,1,3,3]);for(const y of[R,R+De/2])ut(T,-.067,E,S*1.45,S,y,.16,w,M,l===0?.16:0)}}}}function O2(){for(let e=-536;e<536;e+=9)for(let n=-536;n<536;n+=9){const t=e+V(-3.5,3.5),o=n+V(-3.5,3.5);if(St(t,o)>540||gn(t,o)||Nt(t,o)<26||Lt(t,o,1.7))continue;const i=V(0,De),r=V(4.7,9.1),a=Ae([.63,.75,.68],V(.83,1.14)),s=V()<.31?1:0;for(const u of[i,i+De/2])ut(t,-.09,o,r*1.28,r,u,.27,s,a);const c=t+3.6,f=o+V(-4,4);if(!Lt(c,f,.64)&&!gn(c,f))for(const u of[i,i+De/2])ut(c,-.075,f,5.3,r*.45,u,.19,3,[.71,.79,.69])}}function F2(){for(const[e,n]of[[-102,-55],[-225,-165],[-330,-301],[92,121]])for(let t=e;t<n;t+=.88)for(const o of[-1,1]){const i=Le(t)+o*V(3.57,4.42);gn(i,t)||Lt(i,t,.48)||Nt(i,t)<1.08||(V()<.06?vo(i,t,V(7.1,11.9),!1):V()<.09?no(i,t,V(2.69,4.7)):pt(i,t,V(.72,1.85)))}}function B2(){F2();for(const{x:e,z:n,len:t,dx:o,dz:i,half:r}of Jr){const a=Math.atan2(-i,o);for(let s=0;s<t;s+=V(1.27,2.37)){const c=e+o*s/t,f=n+i*s/t;if(St(c,f)>528)continue;const u=St(c,f)<132;for(const l of[-1,1]){const d=new $e(c,f,a),m=r+V(.23,.56),[g,_]=d.xz(0,m*l);if(gn(g,_)||Nt(g,_)<.14||Lt(g,_,.18))continue;const p=V(.14,.54),h=V();if(h>.56&&hn(...d.xz(0,l*(m+.48)))>-.025){const b=V(.68,1.56),v=m*l;d.face([-b*.55,.022,v+l*.54],[b*.5,.019,v+l*.47],[b*.36,.021,v-l*.21],[-b*.23,.019,v-l*.1],[[.67,.68,.46],[.61,.59,.46],[.87,.79,.72],[.87,.76,.54]],"litter",[b*.42,.41])}for(let b=0;b<(u?5:3);b++){const v=m+.53*b/3,[x,A]=d.xz(V(-.61,.61),l*v);if(gn(x,A)||Nt(x,A)<.12||Lt(x,A,.17))continue;const[T,E]=d.xz(0,l*(v+.3)),[R,S]=d.xz(0,l*(v-.3));if(hn(T,E)<-.025||hn(R,S)<-.025)continue;const M=p*V(.67,1.28)*(b===0?.68:1),w=b>0&&h<.27;ut(x,-M*(w?.15:.061),A,M*(w?1.21:1.06),M*.71,a+V(-1.34,1.34),M*V(-.13,.12),w?2:1,Ae([.74,.79,.84],V(.53,.99)),0,"verge")}if(h>.83){const[b,v]=d.xz(0,l*V(r+1.26,r+2.27));if(gn(b,v)||Nt(b,v)<.95||Lt(b,v,.79))continue;const x=V(.94,2.12);Oe.ao(b,v,x*.87,x*.83,.022);for(let A=0;A<2;A++)ut(b,-.099*x,v,x,x,a+A*De*.5,.08,3,[.52,.64,.67],.06,"verge")}if(u&&h>.4)for(let b=0;b<5;b++){const v=V(-.9,.91),x=l*(r+V(-.29,.26)),A=d.at(v,x,V(0,De)),T=V(.03,.097),E=Kt(["#b08d46","#735236","#7e6b44","#a78c56","#826949"]);A.face([-T,.047,0],[0,.048,.48*T],[T,.054,0],[.15*T,.053,-.31*T],[E,E,Ae(E,.63),Ae(E,.48)],"leaf")}}}}}const G2=[[1367,1347,1329,1317,1320,1333,1318,1279,1273,1252,1239,1244,1239,1237,1244,1249,1256,1257,1276,1306,1334,1353,1405,1424,1428,1450,1444,1443,1452,1447,1482,1497,1509,1516,1519,1534,1581,1637,1663,1684,1703,1689,1665,1639,1582,1524,1474,1435,1391,1354,1315,1277,1239,1198,1163,1129,1097,1065,1030,999,966,936,904,868,829,798,763,729,702,691,683,647,607,584,566,545,527,506,487,469,450,437,426,412,388,374,356,346,333,321,308,303,288,277,269,260,253,243,240,230,223,216,209,205,199,192,185,177,185,207,197,188,188,165,173,160,147,141,133,127,121,99,95,89,84,79,72,70,64,58,53,49,45,39,35,30,26,22,18,13,9,2,0,-6,-7,-13,-17,-24,-23,-21,-27,-40,-43,-45,-52,-55,-58,-61,-61,-54,-57,-61,-68,-75,-73,-75,-80,-82,-85,-87,-87,-89,-89,-91,-93,-94,-94,-93,-95,-96,-96,-95,-95,-96,-95,-94,-97,-97,-95,-97,-96,-94,-97,-97,-98,-98,-94,-96,-95,-96,-95,-94,-92,-91,-90,-92,-90,-94,-96,-96,-97,-97,-97,-97,-93,-94,-93,-92,-93,-92,-93,-92,-91,-89,-90,-92,-93,-94,-92,-93,-92,-89,-88,-88,-84,-73,-61,-57,-51,-35,-19,-28,-24,4,21,20,63,66,69,71,71,67,50,56,56,52,46,42,40,35,35,30,24,25,20,18,13,15,7,5,3,1,-1,0,3,-6,-6,-10,-8,-13,-24,-3,23,45,57,34,30,43,33,45,60,82,88,96,99,91,102,115,114,111,92,70,48,32,10,-2,-15,-19,-24,-30,-44,-34,-31,-19,0,-5,2,1,3,15,29,24,26,22,8,23,27,34,35,36,22,3,0,-6,-2,-32,-34,-4,22,36,59,68,40,-2,40,63,17,-29,-35,-50,-43,-37,-42,-45,-38,-18,-1,7,-29,-76,-106,-107,-106,-107,-107,-107,-104,-104,-105,-103,-104,-103,-104,-102,-96,-89,-89,-82,-76,-70,-67,-62,-59,-54,-50,-40,-39,-31,-24,-22,-33,-38,-44,-29,-30,-27,-20,-15,-14,2,2,12,13,12,30,30,35,42,42,44,52,51,35,30,16,28,32,31,32,33,20,0,-2,0,7,7,4,0,12,6,10,6,-12,-13,-10,-33,-39,-25,-31,-32,-23,-25,-13,-29,-25,-35,-27,12,33,27,45,76,96,94,96,91,100,117,129,125,134,147,165,186,187,194,185,160,130,118,106,81,80,54,61,60,48,53,51,63,78,92,110,125,107,94,104,149,150,149,147,156,158,158,145,149,140,133,128,124,120,136,135,116,117,117,109,107,79,58,76,58,29,45,33,66,74,58,48,42,75,87,67,56,43,20,-4,-23,-7,3,18,9,5,-13,-19,6,12,18,18,34,52,75,75,59,46,40,41,46,66,69,62,96,110,130,147,144,155,165,203,207,205,209,216,201,188,170,154,160,183,183,193,203,192,190,164,157,152,149,136,134,140,155,162,175,180,177,178,186,186,181,171,165,159,155,144,149,156,163,163,153,160,175,173,156,170,159,161,170,180,202,212,221,235,251,267,267,269,273,276,280,294,308,320,332,342,352,359,362,392,421,431,436,456,469,483,523,536,550,567,576,601,614,605,647,676,675,677,714,748,789,802,820,861,879,902,907,914,933,950,961,978,991,1021,1039,1043,1036,1039,1054,1054,1056,1062,1057,1061,1047,1032,1014,1019,1017,1022,1025,1038,1059,1063,1070,1078,1070,1056,1069,1106,1127,1155,1162,1188,1209,1218,1239,1246,1264,1273,1298,1323,1331,1321,1329,1317,1314,1321,1321,1315,1318,1317,1322,1333,1354,1368,1372,1357,1374,1382,1370],[1004,1034,1058,1060,1049,1035,1011,970,942,937,929,901,900,877,835,807,791,783,768,799,802,800,828,841,841,832,832,824,841,845,848,823,775,736,700,667,624,589,536,487,462,447,398,376,343,310,291,278,288,278,278,335,366,384,384,375,353,344,327,312,303,293,288,275,274,271,262,258,253,245,242,246,245,257,266,274,282,290,295,297,299,297,291,287,281,272,253,240,214,196,191,180,171,176,181,162,155,135,102,68,57,52,45,39,27,30,25,17,13,12,-1,-10,-22,-33,-46,-70,-82,-82,-88,-99,-88,-84,-78,-87,-88,-93,-97,-101,-102,-104,-112,-110,-118,-122,-125,-127,-129,-131,-132,-123,-136,-132,-135,-143,-145,-148,-150,-153,-156,-159,-160,-163,-164,-167,-169,-171,-170,-172,-178,-180,-182,-185,-185,-190,-196,-198,-199,-202,-205,-204,-205,-208,-210,-209,-209,-209,-210,-211,-212,-210,-214,-216,-218,-217,-219,-219,-223,-224,-226,-228,-228,-230,-230,-231,-234,-238,-240,-241,-239,-240,-243,-246,-249,-252,-253,-253,-253,-253,-253,-251,-254,-258,-258,-260,-261,-260,-262,-264,-267,-269,-269,-271,-274,-270,-269,-275,-275,-275,-272,-275,-279,-278,-278,-277,-277,-275,-272,-271,-269,-267,-266,-265,-265,-265,-258,-255,-253,-255,-254,-254,-254,-245,-242,-246,-250,-250,-250,-245,-260,-268,-281,-276,-269,-261,-269,-260,-250,-243,-237,-226,-223,-215,-208,-201,-197,-201,-203,-209,-219,-240,-242,-236,-229,-207,-188,-181,-171,-159,-162,-171,-179,-204,-222,-219,-237,-226,-234,-255,-245,-232,-254,-254,-248,-236,-221,-216,-215,-223,-219,-209,-217,-225,-227,-225,-221,-216,-215,-216,-229,-233,-238,-237,-230,-219,-218,-218,-226,-231,-224,-222,-219,-216,-218,-216,-223,-215,-207,-204,-205,-202,-188,-176,-167,-162,-162,-165,-162,-152,-149,-145,-141,-138,-135,-132,-132,-132,-134,-124,-123,-126,-115,-110,-109,-109,-108,-112,-106,-103,-101,-95,-93,-90,-92,-99,-104,-109,-112,-111,-112,-120,-145,-166,-189,-196,-194,-194,-199,-201,-187,-177,-171,-164,-159,-163,-153,-149,-130,-114,-93,-81,-60,-61,-74,-85,-84,-111,-140,-152,-120,-94,-114,-154,-142,-100,-83,-103,-117,-132,-158,-178,-195,-204,-224,-238,-232,-216,-199,-192,-197,-209,-215,-215,-220,-218,-219,-228,-223,-214,-210,-201,-199,-201,-176,-174,-174,-182,-188,-158,-131,-115,-104,-101,-97,-100,-98,-97,-98,-97,-103,-103,-99,-100,-99,-100,-108,-107,-101,-102,-102,-101,-100,-100,-103,-106,-104,-102,-95,-104,-101,-97,-95,-70,-46,-25,-19,-16,-5,-26,-39,-50,-61,-66,-73,-80,-77,-78,-77,-73,-81,-80,-80,-80,-79,-72,-65,-59,-56,-58,-43,-29,-29,-27,-31,-39,-29,-23,-33,-26,-15,-10,-13,-14,-13,-4,7,1,-6,-8,4,5,-7,6,-5,-3,7,18,10,16,32,47,39,33,28,30,42,48,49,45,47,45,50,55,60,64,67,69,69,68,72,78,83,82,80,81,83,83,80,80,95,111,113,113,110,103,102,98,97,95,95,96,104,103,97,105,108,113,116,118,125,135,140,138,133,133,137,143,148,149,141,133,129,123,108,87,70,81,102,116,112,117,117,118,119,123,131,141,147,151,160,169,176,183,184,191,197,209,214,218,231,239,251,258,261,268,276,291,290,296,307,323,343,369,393,422,462,489,510,524,522,521,516,484,451,441,434,468,505,536,548,556,558,556,562,560,551,557,574,591,587,598,628,659,682,687,702,722,737,746,756,782,782,788,798,814,793,821,858,879,880,851,797,778,783,795,818,841,842,853,851,842,807,773,762,769,773,759,715,674,654,659,675,705,724,782,798,821,868,887,918,963],[317,315,312,310,305,296,288,280,272,264,257,249,242,234,227,233,238,243,248,253,253,253,254,255,257,253,247,240,233,226,219,211,206,201,196,191,187,186,185,183,180,179,180,181,183,182,181,184,190,195,199,202,204,204,203,202,200,197,190,177,168,159,151,143,136,130,123,113,105,100,95,96,99,102,104,105,105,104,103,102,100,99,97,96,93,90,85,79,76,74,74,75,77,75,59,47,51,54,42,41,44,45,47,54,56,54,32,12,-6,-19,-32,-41,-35,-32,-35,-40,-46,-52,-58,-66,-72,-61,-47,-30,-11,0,10,22,34,36,29,13,-1,-14,-27,-38,-48,-53,-59,-71,-83,-94,-104,-111,-116,-121,-125,-129,-137,-137,-139,-139,-137,-134,-135,-145,-155,-164,-169,-177,-187,-191,-195,-197,-203,-203,-204,-211,-227,-240,-245,-253,-253,-255,-260,-265,-270,-275,-277,-278,-282,-285,-289,-292,-294,-297,-299,-301,-307,-314,-317,-319,-320,-322,-323,-326,-338,-348,-353,-359,-364,-370,-366,-363,-360,-359,-362,-366,-366,-364,-363,-366,-368,-373,-380,-387,-390,-386,-382,-380,-384,-387,-392,-397,-396,-393,-396,-415,-423,-425,-428,-420,-416,-412,-407,-401,-402,-407,-404,-390,-394,-393,-396,-383,-381,-374,-366,-361,-366,-380,-388,-381,-380,-384,-395,-398,-398,-404,-412,-423,-417,-419,-425,-431,-423,-423,-431,-424,-418,-420,-423,-417,-413,-413,-406,-395,-387,-401,-406,-406,-408,-404,-399,-397,-404,-417,-420,-424,-431,-432,-428,-428,-427,-411,-393,-391,-392,-391,-395,-396,-399,-405,-406,-407,-401,-388,-380,-373,-370,-372,-374,-377,-385,-385,-386,-384,-386,-386,-392,-402,-414,-410,-392,-380,-362,-353,-353,-351,-359,-372,-388,-387,-384,-380,-365,-354,-345,-346,-353,-356,-348,-341,-339,-340,-339,-340,-358,-382,-392,-388,-375,-362,-356,-356,-355,-357,-355,-352,-356,-348,-339,-332,-326,-324,-322,-318,-312,-307,-305,-305,-312,-311,-306,-307,-307,-311,-322,-317,-308,-297,-296,-297,-301,-310,-309,-302,-295,-298,-300,-304,-289,-277,-274,-277,-279,-269,-265,-261,-256,-249,-244,-239,-235,-231,-226,-220,-215,-215,-216,-216,-217,-223,-220,-218,-216,-224,-235,-222,-200,-184,-181,-173,-164,-158,-149,-142,-135,-126,-121,-116,-104,-108,-104,-104,-109,-114,-125,-125,-128,-127,-130,-125,-131,-135,-136,-138,-142,-141,-138,-118,-100,-92,-90,-88,-94,-99,-104,-99,-91,-84,-85,-88,-96,-108,-119,-117,-109,-114,-125,-143,-148,-150,-156,-163,-152,-154,-157,-142,-126,-113,-109,-110,-106,-100,-98,-95,-98,-93,-87,-82,-87,-96,-88,-86,-84,-82,-76,-78,-79,-79,-78,-76,-90,-91,-89,-87,-85,-77,-73,-70,-68,-65,-60,-49,-36,-43,-58,-51,-47,-44,-40,-39,-40,-41,-38,-38,-34,-30,-25,-20,-17,-13,-14,-14,-4,-5,-4,0,5,12,11,14,15,16,19,22,26,29,30,40,45,50,54,56,53,52,55,58,65,71,69,62,64,64,63,63,75,89,99,104,109,114,119,123,128,133,137,142,147,150,151,153,154,155,156,158,161,164,168,172,174,175,175,175,175,175,177,179,182,185,187,189,187,194,198,201,201,200,200,202,202,207,212,204,204,206,207,214,220,226,231,234,233,232,232,233,234,237,236,234,231,233,238,245,250,249,248,244,239,233,227,219,210,204,198,196,193,204,217,219,220,221,222,227,237,247,257,266,277,289,302,316,327,330,327,324,321,319,323,324,324,323,321,319,316,314,312,311,309,306,303,299,297,297,296,296,297,301,305,306,311,315,318,318,315,311,307,301,299,300,301,302,304,306,311,316,322,328,334,335,336,338,339,341,338,334,330,326,322,319]],H2={ridges:G2};function k2(e){const n=new st(new Wt(490,64,42),new It({map:Vt("kloofendal_48d_partly_cloudy_puresky"),side:nn,fog:!1,depthWrite:!1,color:new Te(1.12,1.28,1.38)}));return n.rotation.y=-1.15,n.renderOrder=-5,e.add(n),e.background=new Te(10935802),e.fog=new ea(13161421,31,103),Ut("far",{fog:!1},!0),H2.ridges.forEach((t,o)=>{const i=326-o*53;let r;for(let a=0;a<=t.length;a++){const s=dn*a/t.length,c=We(s)*i,f=-ze(s)*i,u=t[a%t.length]*i/1e4-mt(c,f),l=[[c,-95-mt(c,f),f],[c,u,f]];if(r){const d=["#a7bac8","#849eac","#678b86"][o],m=t[(a+1)%t.length]-t[(a+t.length-1)%t.length],g=Ae(d,1+Math.max(-.11,Math.min(.11,m*.0016)));Oe.face(r[0],l[0],l[1],r[1],["#f2f0dc","#f2f0dc",g,g],"far")}r=l}}),n}function V2({path:e,width:n},t){const o=n/2;let i=0,r;const a=e.slice(1).map(([m,g],_)=>{const[p,h]=e[_],b=St(m-p,g-h);return{x:(h-g)/b,z:(m-p)/b,len:b}}),s=jc(t),c=[-o-s,-o,-o+.135,-o*.69,-o*.52,-o*.32,0,o*.34,o*.52,o*.69,o-.135,o,o+s],f=[.45,.79,1.02,.91,.79,.94,.99,.9,.79,.92,.99,.74,.46],u=Ou(t),l=[1.57,1.34,1.08];let d=19;for(let m=0;m<a.length;m++){const[g,_]=e[m],p=a[m],h=Math.ceil(p.len/1.89);for(let b=m?1:0;b<=h;b++){const v=b/h,x=i+p.len*v;let A=p.x,T=p.z;if(b===h&&a[m+1]){const y=a[m+1],U=Math.max(.8,1+p.x*y.x+p.z*y.z);A=(A+y.x)/U,T=(T+y.z)/U}const E=g+p.z*p.len*v,R=_-p.x*p.len*v,S=o,M=(y,U=0,D=u)=>[E+A*y+p.z*U,(D-Nu(t,y,S))*Math.min(1,Math.max(0,(o+s-Math.abs(y))/s)),R+T*y-p.x*U],w=c.map((y,U)=>{const D=U<=2||U>=10,I=U===0||U===12,O=V(-1,1)*(I?.064:D?.024:.031)+.023*We(x*.91+U*.065)+(I?Math.sign(y)*.056*ze(x*.57+U):0),B=(.98+.055*We(.86*x+y)+.041*ze(x*.36-y*3.9)+V(-.034,.034))*f[U],F=U===1||U===11||I?y:y+O;return{u:F,l:x,point:M(F),color:Ae(l,B)}});if(r)for(let y=0;y<w.length-1;y++){const U=y===0||y===w.length-2,D=[r[y],r[y+1],w[y+1],w[y]],I=D.map(B=>B.point),O=U?2.2:5.6;Oe.face(...I,D.map(B=>U?Ae([1.32,1.13,.97],V(.94,1.05)):B.color),U?"gravel":"asphalt",null,D.map(B=>[B.u/O,B.l/O]))}if(r&&St(E,R)<121)for(const y of[-1,1]){const U=y*S;for(let D=0;D<7;D++){const I=-D*p.len/(h*7),O=V(.02,.105),B=U+y*(.032*We(x*5.73+D)+V(-.034,.03)),F=B-y*O,K=B+y*V(.02,.15);Oe.face(M(F,I,u+.002),M(K,I+.08,u+.002),M(K,I-.179,u+.002),M(B,I-.084,u+.002),Ae([.82,.76,.64],V(.8,1.38)),"gravel",[.13,.162])}}if(V()<.105&&b>0){let y=V(-.72,.72)*o,U=-.65;const D=V(-.4,.4);for(let I=0;I<10;I++){const O=Math.min(o-.07,Math.max(-o+.07,y+V(-.126,.13)+D*.23)),B=U+V(.055,.214),F=V(.003,.014);Oe.face(M(y-F,U,u+.002),M(y+F,U,u+.002),M(O+F,B,u+.002),M(O-F,B,u+.002),"#383839","cracks"),y=O,U=B}}if(b%2===0)for(let y=0;y<2;y++){const U=(V()>.5?-1:1)*(o+V(-.22,.58)),[D,I,O]=M(U,V(-.54,.54),u+.008),B=V(.008,.046);Nt(D,O)<-.28||Oe.face([D-B,I,O],[D,I+.005,O+B*.6],[D+B,I,O-B*.55],null,Kt(["#827767","#69635c","#a39888","#544e42"]),"leaf")}if(x>d&&(d=x+36,St(E,R)>137)){const[y,,U]=M(S+1.42);if(Nt(y,U)>.28&&!Lt(y,U,.4)){const D=new $e(y,U,Math.atan2(-p.x,-p.z));D.post(0,0,.102,6.2,"#928473",6),D.block(0,0,.19,.19,6.2),D.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),D.box(0,5.99,1.8,.43,.12,.62,"#494b49"),Ma(D,0,1.8,5.9)}}r=w}i+=p.len}}function z2(e){const t=56/br;for(let o=-Li;o<Li;o+=56)for(let i=-Li;i<Li;i+=56){if(o>=560||i<-560||o<-560||i>=560)continue;const r=[],a=[],s=[],c=[],f=[];for(let d=0;d<=t;d++)for(let m=0;m<=t;m++){const g=o+m*br,_=i+d*br,p=va(g,_),h=1/Math.hypot(p.x,1,p.z),b=.86+.14*ze(.123*g+.059*_)+.06*We(.33*_)*We(.22*g);r.push(g,St(g,_)>576?en(g,_):mt(g,_),_);const v=Math.min(1,Math.max(0,(Math.hypot(p.x,p.z)-.075)*6.6));a.push((1.18+.2*v)*b,(1.33-.19*v)*b,(.97-.23*v)*b),s.push(g/6.08,-_/6.08),f.push(-p.x*h,h,-p.z*h);const x=m+d*(t+1);m<t&&d<t&&!Iu(g,_)&&c.push(x,x+t+1,x+1,x+t+1,x+t+2,x+1)}const u=new Yt;for(const[d,m,g]of[["position",r,3],["normal",f,3],["color",a,3],["uv",s,2]])u.setAttribute(d,new wn(m,g));u.setIndex(c),u.computeBoundingSphere();const l=new st(u,tt.grass);l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.name="grass",e.add(l),To.push([l,"grass"])}}function W2(e){Ut("cracks"),z2(e);const n=new Map;for(const{x:o,z:i,n:r,step:a}of Uu){const s=Math.floor(o/16)*2048+Math.floor(i/16);n.has(s)||n.set(s,{v:[],color:[],uv:[],index:[]});const{v:c,color:f,uv:u,index:l}=n.get(s),d=c.length/3;for(let m=0;m<=r;m++)for(let g=0;g<=r;g++){const _=o+g*a,p=i+m*a,h=hn(_,p),b=Math.min(1,-Math.min(0,h)*4),v=Math.min(1,Math.max(0,h)*2),x=Math.min(1,Math.hypot(hn(_+.125,p)-hn(_-.125,p),hn(_,p+.125)-hn(_,p-.125))*4.2);c.push(_,St(_,p)>576?en(_,p):mt(_,p),p),u.push(_/6.08,-p/6.08);const A=.86+.14*ze(.123*_+.059*p)+.06*We(.33*p)*We(.22*_);f.push(A*(1.18-b*.94+v*.14+x*.21),A*(1.33-b*.94-v*.26-x*.22),A*(.97-b*.56-v*.06-x*.24));const T=d+m*(r+1)+g;g<r&&m<r&&l.push(T,T+r+1,T+1,T+r+1,T+r+2,T+1)}}for(const{v:o,color:i,uv:r,index:a}of n.values()){const s=new Yt;for(const[f,u,l]of[["position",o,3],["color",i,3],["uv",r,2]])s.setAttribute(f,new wn(u,l));s.setIndex(a),s.computeVertexNormals(),s.computeBoundingSphere();const c=new st(s,tt.grass);c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.name="grass",e.add(c),To.push([c,"grass"])}y2(Ms),Ms.forEach((o,i)=>{i>1&&V2(o,i)});const t=Math.ceil(ai*dn/2.32);for(let o=0;o<t;o++){const i=o*dn/t;Du(ai*We(i),ai*ze(i))>.1||new $e((ai-.18)*We(i),(ai-.18)*ze(i),i).ground(0,0,1.45,.16,"#ffcd75","solid",.068)}}function X2(e,n,t){const o=new Lu(15199999,15850176,1.26),i=new ga(16773082,3.15);e.add(o,i,i.target),i.castShadow=!0;const r=19;Object.assign(i.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:113}),i.shadow.mapSize.setScalar(1024),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-25e-5,i.shadow.normalBias=.025,i.shadow.radius=2,n.shadowMap.type=ma,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1;let a=1e3,s=1e3;return(c,f,u,l=!1)=>{o.color.copy(u.ambient),o.groundColor.copy(u.ground),o.intensity=u.hemi,i.color.copy(u.sun),i.intensity=u.power,!(!l&&St(c-a,f-s)<5)&&(a=c,s=f,i.position.set(c,at(c,f),f).addScaledVector(u.dir,57),i.target.position.set(c,at(c,f),f),n.shadowMap.needsUpdate=!0)}}function K2(e,n=fn.maps,t=!0){return n.source==="reconstruction"?"":n.source!=="google"?"Sumber peta tidak dikenali.":n.key.trim()?!n.surveyed||!Number.isFinite(n.altitude)?"Cakupan permukaan atau tinggi survei belum terverifikasi.":e?t?"":"Google 3D memerlukan internet.":"Google 3D memerlukan WebGL 2.":"Kunci Map Tiles API belum diisi."}function gc(e){return e===401||e===403||e===400?"Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.":e===429?"Kuota Google Maps habis.":e===408?"Waktu tunggu peta Google habis.":"Data 3D Google gagal dimuat. Periksa koneksi dan cakupan."}async function Y2(e,n,t,o,i){const r=()=>new Promise(z=>requestAnimationFrame(()=>z())),a=async z=>{o(z),await r()},s={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"},c=document.createElement("canvas").getContext("webgl2"),f=c?.getExtension("WEBGL_debug_renderer_info"),u=f&&/SwiftShader|llvmpipe|softpipe|software/i.test(c.getParameter(f.UNMASKED_RENDERER_WEBGL));c?.getExtension("WEBGL_lose_context")?.loseContext();const l=u&&fn.maps.source!=="google"?null:e.getContext("webgl2",s),d=l?new Rh({canvas:e,context:l,...s}):null,m=d??(await Ss(async()=>{const{software:z}=await import("./cpu-shIpDM2O.js");return{software:z}},__vite__mapDeps([0,1,2]),import.meta.url)).software(e),g=new Fu,_=new Ro(55,1,.055,2850);await a("Membentuk jalan dan permukaan tanah…"),Bu();const p=k2(g),h=X2(g,m);W2(g),No(10876),L2(),P2(),R2(),fo(g),await a("Menempatkan bangunan dan penghalang…"),No(126483),b2(),T2(),Ym(),fo(g),No(84679),await a("Menata pohon pisang, kelapa dan semak…"),I2(),fo(g),await a("Menyiapkan jalan dan rumah hingga 500 m…"),No(81481),S2(),fo(g),await a("Menyiapkan kebun dan lampu jalan…"),No(42361),N2(),fo(g),await a("Merapikan bahu jalan dan rumput…"),B2(),fo(g),No(19771),O2(),fo(g),im(To);const b=Jm(g,p,h,d),v=Vh(g,d),x=Gu(d),A=jm(d,g,p);await a("Menata Kali Logawa dan batuan sungai…");const T=await Bh(g,!!d,a);let E=!1;function R(z){E=z}Reflect.get(tt,"far").depthWrite=!1;const S=To.filter(([,z])=>z==="far").map(([z])=>z);await a("Memuat karakter dan animasi…");const M=await Wm((z,se)=>({x:at(z+.5,se)-at(z-.5,se),z:at(z,se+.5)-at(z,se-.5)})),w=em(g,M.pedestrian);g.add(M.root);const y=g.children.find(z=>z instanceof ga);let U={k:1,good:0},D=1,I=60,O=1/0,B=1/0,F=-1,K=!1,ie=0,re=0;const le=matchMedia("(prefers-reduced-motion: reduce)");let ue,X=4/3,ee=!1,ae;function oe(z,se){ae={fov:Tr(z,se).fov,bias:z.y-at(z.x,z.z)-fn.camera.eye,x:z.x,z:z.z,zoom:n.zoom,portrait:se<1}}function Re(z,se=4/3,ge=!1){ee=ge,z&&(ae=void 0);const Q=!!ue!=!!z||se!==X;ue=z,X=se,Q&&(O=1/0,Ze())}function J(){const z=_.aspect<=1;ae&&(!n.firstPerson||n.zoom!==ae.zoom||n.riding||K)&&(ae=void 0);const se=ue?Tr(ue,X).fov:!K&&n.portrait?z?47:33:K?z?77:Math.min(76,360/Math.PI*Math.atan(1.072/_.aspect)):n.firstPerson?ae&&ae.portrait===z?ae.fov:(z?81:69)+(n.zoom-fn.camera.distance)*5:z?64:55;_.fov!==se&&(_.fov=se,_.updateProjectionMatrix())}let de=fn.reference.junction,Xe=fn.reference.heading,Fe=fn.reference.tilt;function Ue(z,se){K&&(Xe-=z*.13,Fe=Math.max(-62,Math.min(64,Fe+se*.117)))}function N(z,se=fn.reference){de=se.junction,Xe=se.heading,Fe=se.tilt,K=z,O=1/0,Ze()}function Ze(){if(ue){const Q=document.getElementById("stage").getBoundingClientRect(),pe=Math.min(Q.width,Q.height*X);for(const Ee of[e,document.getElementById("weatherFX")])Object.assign(Ee.style,{inset:"auto",left:Q.left+(Q.width-pe)/2+"px",top:Q.top+(Q.height-pe/X)/2+"px",width:pe+"px",height:pe/X+"px"})}else for(const Q of[e,document.getElementById("weatherFX")])for(const pe of["inset","left","top","width","height"])Q.style.removeProperty(pe);const z=e.clientWidth||innerWidth,se=e.clientHeight||innerHeight;_.aspect=z/se,J(),_.updateProjectionMatrix();const ge=fn.quality[t];"setMotionBudget"in m&&m.setMotionBudget(t==="Tinggi"?282e3:t==="Sedang"?76e3:73500),D=d?Vu(t,z,se,devicePixelRatio)*U.k:Math.min(ge.ratio,devicePixelRatio),m.setPixelRatio(D),m.setSize(z,se,!1)}function Be(z){O=1/0,t=z,U={k:1,good:0};const se=fn.quality[z];if(D=Math.min(devicePixelRatio,se.ratio),I=d?se.detail:Math.min(se.detail,36),d){for(const[Q,pe]of Object.entries({roof:.023,cement:.009,palm:.016,teras:.006,gravel:.014})){const Ee=Reflect.get(tt,Q);Ee.bumpMap=z==="Rendah"?null:Ee.map,Ee.bumpScale=pe}const ge=y.shadow;ge.map?.dispose(),ge.map=null,ge.mapSize.setScalar(se.shadow||512),d.shadowMap.enabled=!0,d.shadowMap.type=z==="Rendah"?pa:ma,d.shadowMap.needsUpdate=!0,g.traverse(Q=>{Q instanceof st&&(Q.material.needsUpdate=!0)})}g.fog instanceof ea&&(g.fog.far=z==="Rendah"?98:z==="Sedang"?122:139),Ze()}Be(t),addEventListener("resize",Ze);const ke=To.filter(([,z])=>z!=="far");function ye(z){if(!(Math.hypot(O-z.x,B-z.z)<2)){O=z.x,B=z.z;for(const[se,ge]of ke){const Q=se.geometry.boundingSphere,pe=ge==="verge"||ge==="litter"?Math.min(I,d?t==="Tinggi"?55:38:24):["meadow","meadowSoil","leaf","shadow","vehicle","cracks"].includes(ge)?I:d?t==="Rendah"?98:t==="Sedang"?122:146:91;se.visible=Math.hypot(Q.center.x-z.x,Q.center.z-z.z)<pe+Q.radius}}}let Ke;const Pe=K2(!!d,fn.maps,navigator.onLine);function L(z){g.add(M.root),Ke?.dispose(),Ke=void 0,i(z+" Menggunakan rekonstruksi.")}if(Pe)L(Pe);else if(fn.maps.source==="google"&&d){await a("Menghubungkan Google Maps…");try{Ke=(await Ss(async()=>{const{createStream:z}=await import("./tiles-Q73Zo_A3.js");return{createStream:z}},__vite__mapDeps([3,1,2]),import.meta.url)).createStream(d,_,o),Ke.scene.add(M.root)}catch{L(gc())}}const C=()=>{Ke&&L("Koneksi terputus.")};addEventListener("offline",C);let W=0,Z=0;function ne(z,se){J();const ge=ue??(K?de:n);if(M.root.visible=!K&&!ue,ue){const ce=Tr(ue,X).heading*Math.PI/180;_.position.set(ue.x,ue.y,ue.z),_.lookAt(ue.x+Math.sin(ce),ue.y+Math.tan(ue.tilt*Math.PI/180),ue.z-Math.cos(ce))}else if(K){const ce=Xe*Math.PI/180;_.position.set(ge.x,at(ge.x,ge.z)+2.26,ge.z),_.lookAt(ge.x+Math.sin(ce),_.position.y+Math.tan(Fe*Math.PI/180),ge.z-Math.cos(ce))}else if(n.portrait){M.update(n,z,!1);const ce=n.facing+n.orbit,he=n.y+(n.riding?1.628:1.596),Ge=n.portraitZoom;_.position.set(n.x+Math.sin(ce)*Ge,he+n.portraitTilt*Ge,n.z-Math.cos(ce)*Ge),_.lookAt(n.x,he,n.z)}else if(n.firstPerson){ie=n.stride*Math.PI*2,re+=(Math.min(1,n.speed/1.55)-re)*(1-Math.exp(-16*z));const ce=n.eyePose(ie,le.matches||re<.01?0:re);if(ae?.bias){const he=Math.hypot(n.x-ae.x,n.z-ae.z),Ge=ae.bias*Math.max(0,1-he/1.6);ce.y+=Ge,ce.ty+=Ge,he>1.6&&(ae.bias=0)}_.position.set(ce.x,ce.y,ce.z),_.lookAt(ce.tx,ce.ty,ce.tz),M.update(n,z,!0)}else{const ce=n.camera(z,_.aspect);if(_.position.set(ce.x,ce.y,ce.z),!le.matches&&!ce.hide){const he=Math.min(1,n.speed/1.53)*(1-n.prone)*(n.riding?0:1),Ge=n.stride*Math.PI*2,He=.024*Math.sin(Ge)*he+(n.cinema?.008*Math.sin(se*2.83):0);_.position.x+=Math.cos(n.lookYaw)*He,_.position.z+=Math.sin(n.lookYaw)*He,_.position.y+=.019*he*Math.sin(2*Ge)+(n.cinema?.008*Math.sin(se*2.1):0)}_.lookAt(ce.tx,ce.target,ce.tz),M.update(n,z,ce.hide)}if(Ke){try{if(Ke.update())return m.render(Ke.scene,_),!0}catch(ce){L(ce instanceof Error&&/^(Akses|Kuota|Waktu|Data)/.test(ce.message)?ce.message:gc())}if(Ke)return!1}const Q=E&&!ue&&!K,pe=Q&&n.z<-525;if(Q){M.root.visible=!1;const ce=n.x>jn.x-70&&n.z>-180,he=ce?jn.x+Sn(n.z-jn.z-34):n.x,Ge=n.z-(ce?34:0),He=pe?162:ce?42:66,ct=n.lookYaw+.22*Math.sin(se*.08);_.position.set(he-He*Math.sin(ct),n.y+He*(.78+n.lookPitch*.44),Ge+He*Math.cos(ct)),_.lookAt(he,n.y+2,Ge)}ye(ge);for(const ce of S)ce.renderOrder=-4,ce.visible=_.position.y<70,ce.position.copy(_.position),ce.updateMatrix();_.updateMatrixWorld();const Ee=b(ge,_,se,t,K);if(g.fog instanceof ea){const ce=Xc(Ee.fog,t),he=Math.min(1,Math.max(0,(Math.hypot(ge.x,ge.z)-470)/110));g.fog.near=ce.near,g.fog.far=Q?Math.max(ce.far,pe?440:235):ce.far+(165-ce.far)*he*(1-Ee.fog)}if(T(_,Ee,se,Q),v(ge,se,Ee,t),w(ue?{x:ue.x,z:ue.z,cinema:!1}:n,_,z,Ee,K||!!ue&&!ee,!!ue&&ee),zu(ge,_,Ee,!K&&(ue?ee:$r.life)),M.shadows(Ee.dir,Ee.shadow,Ee.day),d&&se-F>(t==="Tinggi"?.1:t==="Sedang"?.24:.45)&&(d.shadowMap.needsUpdate=!0,F=se),p.position.copy(_.position),A.update(_,Ee,se,U.k<.83?"Rendah":t,D),x&&$r.natural&&(ue||U.k>.7)?x.draw(g,_,Ee,t,D,le.matches?0:n.turning):m.render(g,_),d&&!ue&&!K&&se>1&&(W+=z,Z++,W>2.4)){const ce=U.k;U=Wu(ce,Z/W,U.good),Math.abs(U.k-ce)>.001&&Ze(),W=0,Z=0}return!0}await a("Memeriksa material dan jalur awal…");let $;const we=await Promise.race([Promise.all(ol).then(()=>!0),new Promise(z=>$=window.setTimeout(()=>z(!1),9500))]);for(clearTimeout($),(!we||il.length)&&i("Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh."),await a("Menyiapkan tampilan 3D…");!ne(.016,0);)await r();return n.connected=!Ke,n.ready(),{draw:ne,aerial:R,studyView:N,filmView:Re,matchView:oe,panStudy:Ue,change:Be,get mode(){return Ke?"Google Maps 3D":"Rekonstruksi · Perkiraan"},get credits(){return Ke?.credits()},backend:d?"WebGL 2":"Canvas CPU",diagnostics(){const{blocked:z}=Hu();return{blocked:z,obstacles:ku.length,ground:at(n.x,n.z)}},dispose(){removeEventListener("resize",Ze),removeEventListener("offline",C),M.dispose(),g.add(M.root),Ke?.dispose(),g.traverse(z=>{(z instanceof st||z instanceof _a)&&(z.geometry.dispose(),z.material.map?.dispose(),z.material.normalMap?.dispose(),z.material.roughnessMap?.dispose(),z.material.dispose())}),To.length=0,x?.dispose(),A.dispose(),y.shadow.dispose(),d?.dispose(),g.clear()}}}const $2=Object.freeze(Object.defineProperty({__proto__:null,createWorld:Y2},Symbol.toStringTag,{value:"Module"}));export{lm as G,Rh as W,q2 as e,gc as m,$2 as w};
