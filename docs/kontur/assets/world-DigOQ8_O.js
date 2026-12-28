const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cpu-CaShckYB.js","./index-GPnoplad.js","./index-CkIcEfKN.css","./tiles-DMut3DjJ.js"])))=>i.map(i=>d[i]);
import{c as of,N as mo,S as io,C as ye,R as rf,V as jt,w as nr,M as un,F as Oc,W as ko,a as Lt,L as Po,H as Rr,U as Ho,D as Mt,B as fn,b as si,t as af,d as sf,e as Me,f as dn,p as cf,g as lf,E as ff,h as Gt,P as No,A as uf,i as Ur,j as to,k as mr,l as La,m as Oi,n as Fi,o as Fc,q as df,r as Qn,s as gr,u as pf,v as hf,x as _i,O as mf,y as gf,z as _f,G as vf,I as xf,J as Mf,K as Sf,Q as Ef,T as bf,X as Tf,Y as Af,Z as Rf,_ as wf,$ as yf,a0 as Cf,a1 as Bc,a2 as Gc,a3 as ci,a4 as or,a5 as no,a6 as Ti,a7 as kc,a8 as Oo,a9 as Pf,aa as Lf,ab as Uf,ac as Df,ad as Hc,ae as If,af as Nf,ag as Of,ah as zc,ai as it,aj as Vc,ak as Wc,al as Ff,am as ro,an as qt,ao as Yt,ap as at,aq as Ua,ar as Fo,as as Kn,at as _r,au as Xc,av as Kc,aw as vr,ax as On,ay as Bf,az as Gf,aA as kf,aB as jc,aC as Lo,aD as Hf,aE as zf,aF as Vf,aG as Yc,aH as Wf,aI as qc,aJ as $c,aK as Dr,aL as Ir,aM as Nr,aN as Or,aO as vt,aP as Ja,aQ as es,aR as ts,aS as ns,aT as os,aU as is,aV as rs,aW as as,aX as ss,aY as cs,aZ as ls,a_ as fs,a$ as us,b0 as ds,b1 as ps,b2 as hs,b3 as ms,b4 as gs,b5 as _s,b6 as vs,b7 as xs,b8 as Fr,b9 as Ms,ba as Ss,bb as Xf,bc as Es,bd as bs,be as Ts,bf as ia,bg as ra,bh as aa,bi as sa,bj as ca,bk as la,bl as fa,bm as Kf,bn as As,bo as jf,bp as ir,bq as Yf,br as Rs,bs as ws,bt as xr,bu as ua,bv as da,bw as qf,bx as Zc,by as $f,bz as wr,bA as Zf,bB as Qf,bC as Qc,bD as hi,bE as ys,bF as Da,bG as Cs,bH as Jc,bI as Bi,bJ as li,bK as el,bL as Bt,bM as Jf,bN as eu,bO as tu,bP as Ps,bQ as en,bR as nu,bS as Ia,bT as ou,bU as iu,bV as ru,bW as au,bX as su,bY as cu,bZ as lu,b_ as fu,b$ as uu,c0 as du,c1 as pu,c2 as hu,c3 as mu,c4 as gu,c5 as _u,c6 as Vo,c7 as yr,c8 as Na,c9 as vu,ca as Ae,cb as Dt,cc as tl,cd as wt,ce as rt,cf as oi,cg as In,ch as tt,ci as Ft,cj as qo,ck as tn,cl as $n,cm as nn,cn as Nn,co as xu,cp as nl,cq as ol,cr as Qo,cs as rr,ct as Mu,cu as mn,cv as jn,cw as Zn,cx as Ls,cy as Ro,cz as Ai,cA as Ln,cB as Jn,cC as Pn,cD as Su,cE as Eu,cF as bu,cG as Tu,cH as Au,cI as Sn,cJ as Ru,cK as wu,cL as pt,cM as yu,cN as pa,cO as il,cP as Gi,cQ as fi,cR as rl,cS as Xt,cT as Je,cU as ar,cV as Us,cW as zn,cX as En,cY as Pi,cZ as Cu,c_ as Li,c$ as al,d0 as Vn,d1 as Pu,d2 as ha,d3 as Oa,d4 as Lu,d5 as sl,d6 as Uu,d7 as Du,d8 as Iu,d9 as Br,da as Nu,db as Ou,dc as Fu,dd as Fa,de as Bu,df as Gu,dg as ku,dh as Hu,di as cl,dj as zu,dk as Vu,dl as ll,dm as Wu,dn as Ds,dp as Is,dq as Ns,dr as Xu,ds as Ku,dt as ju,du as fl,dv as Yu,dw as qu,dx as Os,dy as Xi,dz as $u,dA as ul,dB as Zu,dC as Qu,dD as Ju,dE as dl,dF as pl,dG as Tt,dH as ed,dI as fo,dJ as Fs,dK as hl,dL as ml,dM as Mr,dN as gl,dO as ma,dP as td,dQ as nd,dR as od,dS as Bs,dT as id,dU as ga,dV as _l,dW as _a,dX as rd,dY as ad,dZ as Gs,d_ as sd,d$ as vi,e0 as Ki,e1 as cd,e2 as Gr,e3 as ld,e4 as fd,e5 as _n,e6 as ks,e7 as ud,e8 as dd,e9 as pd,ea as hd,eb as md,ec as gd,ed as _d,ee as vd,ef as kr}from"./index-GPnoplad.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vl(){let e=null,n=!1,t=null,o=null;function i(r,a){t(r,a),o=e.requestAnimationFrame(i)}return{start:function(){n!==!0&&t!==null&&(o=e.requestAnimationFrame(i),n=!0)},stop:function(){e.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function xd(e){const n=new WeakMap;function t(s,c){const f=s.array,d=s.usage,l=f.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,f,d),s.onUploadCallback();let m;if(f instanceof Float32Array)m=e.FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=e.SHORT;else if(f instanceof Uint32Array)m=e.UNSIGNED_INT;else if(f instanceof Int32Array)m=e.INT;else if(f instanceof Int8Array)m=e.BYTE;else if(f instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:l}}function o(s,c,f){const d=c.array,l=c.updateRanges;if(e.bindBuffer(f,s),l.length===0)e.bufferSubData(f,0,d);else{l.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<l.length;m++){const g=l[u],_=l[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,l[u]=_)}l.length=u+1;for(let m=0,g=l.length;m<g;m++){const _=l[m];e.bufferSubData(f,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const d=n.get(s);(!d||d.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,t(s,c));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(f.buffer,s,c),f.version=s.version}}return{get:i,remove:r,update:a}}var Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vd=`#define PI 3.141592653589793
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,v0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ip=`float getShadowMask() {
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mp=`uniform sampler2D t2D;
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`#include <common>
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
}`,Rp=`#if DEPTH_PACKING == 3200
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
}`,wp=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,Gp=`#define NORMAL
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
}`,kp=`#define NORMAL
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
}`,Hp=`#define PHONG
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
}`,zp=`#define PHONG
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
}`,Vp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,Kp=`#define TOON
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
}`,jp=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,Zp=`uniform float rotation;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Md,alphahash_pars_fragment:Sd,alphamap_fragment:Ed,alphamap_pars_fragment:bd,alphatest_fragment:Td,alphatest_pars_fragment:Ad,aomap_fragment:Rd,aomap_pars_fragment:wd,batching_pars_vertex:yd,batching_vertex:Cd,begin_vertex:Pd,beginnormal_vertex:Ld,bsdfs:Ud,iridescence_fragment:Dd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Bd,color_fragment:Gd,color_pars_fragment:kd,color_pars_vertex:Hd,color_vertex:zd,common:Vd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:Xd,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:Yd,emissivemap_pars_fragment:qd,colorspace_fragment:$d,colorspace_pars_fragment:Zd,envmap_fragment:Qd,envmap_common_pars_fragment:Jd,envmap_pars_fragment:e0,envmap_pars_vertex:t0,envmap_physical_pars_fragment:d0,envmap_vertex:n0,fog_vertex:o0,fog_pars_vertex:i0,fog_fragment:r0,fog_pars_fragment:a0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:c0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:f0,lights_pars_begin:u0,lights_toon_fragment:p0,lights_toon_pars_fragment:h0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:_0,lights_physical_pars_fragment:v0,lights_fragment_begin:x0,lights_fragment_maps:M0,lights_fragment_end:S0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:w0,map_particle_fragment:y0,map_particle_pars_fragment:C0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:L0,morphinstance_vertex:U0,morphcolor_vertex:D0,morphnormal_vertex:I0,morphtarget_pars_vertex:N0,morphtarget_vertex:O0,normal_fragment_begin:F0,normal_fragment_maps:B0,normal_pars_fragment:G0,normal_pars_vertex:k0,normal_vertex:H0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:K0,opaque_fragment:j0,packing:Y0,premultiplied_alpha_fragment:q0,project_vertex:$0,dithering_fragment:Z0,dithering_pars_fragment:Q0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:op,shadowmask_pars_fragment:ip,skinbase_vertex:rp,skinning_pars_vertex:ap,skinning_vertex:sp,skinnormal_vertex:cp,specularmap_fragment:lp,specularmap_pars_fragment:fp,tonemapping_fragment:up,tonemapping_pars_fragment:dp,transmission_fragment:pp,transmission_pars_fragment:hp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:_p,worldpos_vertex:vp,background_vert:xp,background_frag:Mp,backgroundCube_vert:Sp,backgroundCube_frag:Ep,cube_vert:bp,cube_frag:Tp,depth_vert:Ap,depth_frag:Rp,distanceRGBA_vert:wp,distanceRGBA_frag:yp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Lp,linedashed_frag:Up,meshbasic_vert:Dp,meshbasic_frag:Ip,meshlambert_vert:Np,meshlambert_frag:Op,meshmatcap_vert:Fp,meshmatcap_frag:Bp,meshnormal_vert:Gp,meshnormal_frag:kp,meshphong_vert:Hp,meshphong_frag:zp,meshphysical_vert:Vp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:Kp,points_vert:jp,points_frag:Yp,shadow_vert:qp,shadow_frag:$p,sprite_vert:Zp,sprite_frag:Qp},he={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Bn={basic:{uniforms:en([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:en([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:en([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:en([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:en([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:en([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:en([he.points,he.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:en([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:en([he.common,he.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:en([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:en([he.sprite,he.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:en([he.common,he.displacementmap,{referencePosition:{value:new Me},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:en([he.lights,he.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Bn.physical={uniforms:en([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const ji={r:0,b:0,g:0},xo=new Da,Jp=new un;function e1(e,n,t,o,i,r,a){const s=new ye(0);let c=r===!0?0:1,f,d,l=null,u=0,m=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:n).get(x)),x}function _(v){let x=!1;const A=g(v);A===null?h(s,c):A&&A.isColor&&(h(A,1),x=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?o.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&o.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(v,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===wr)?(d===void 0&&(d=new at(new hi(1,1,1),new ro({name:"BackgroundCubeMaterial",uniforms:ys(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),xo.copy(x.backgroundRotation),xo.x*=-1,xo.y*=-1,xo.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(xo)),d.material.toneMapped=Lt.getTransfer(A.colorSpace)!==vt,(l!==A||u!==A.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,l=A,u=A.version,m=e.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new at(new On(2,2),new ro({name:"BackgroundMaterial",uniforms:ys(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.toneMapped=Lt.getTransfer(A.colorSpace)!==vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(l!==A||u!==A.version||m!==e.toneMapping)&&(f.material.needsUpdate=!0,l=A,u=A.version,m=e.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null))}function h(v,x){v.getRGB(ji,Qc(e)),o.buffers.color.setClear(ji.r,ji.g,ji.b,x,a)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(v,x=1){s.set(v),c=x,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,h(s,c)},render:_,addToRenderList:p,dispose:S}}function t1(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),o={},i=u(null);let r=i,a=!1;function s(T,w,C,U,D){let I=!1;const O=l(U,C,w);r!==O&&(r=O,f(r.object)),I=m(T,U,C,D),I&&g(T,U,C,D),D!==null&&n.update(D,e.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(T,w,C,U),D!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(D).buffer))}function c(){return e.createVertexArray()}function f(T){return e.bindVertexArray(T)}function d(T){return e.deleteVertexArray(T)}function l(T,w,C){const U=C.wireframe===!0;let D=o[T.id];D===void 0&&(D={},o[T.id]=D);let I=D[w.id];I===void 0&&(I={},D[w.id]=I);let O=I[U];return O===void 0&&(O=u(c()),I[U]=O),O}function u(T){const w=[],C=[],U=[];for(let D=0;D<t;D++)w[D]=0,C[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:U,object:T,attributes:{},index:null}}function m(T,w,C,U){const D=r.attributes,I=w.attributes;let O=0;const B=C.getAttributes();for(const F in B)if(B[F].location>=0){const ie=D[F];let ae=I[F];if(ae===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(ae=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(ae=T.instanceColor)),ie===void 0||ie.attribute!==ae||ae&&ie.data!==ae.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(T,w,C,U){const D={},I=w.attributes;let O=0;const B=C.getAttributes();for(const F in B)if(B[F].location>=0){let ie=I[F];ie===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(ie=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(ie=T.instanceColor));const ae={};ae.attribute=ie,ie&&ie.data&&(ae.data=ie.data),D[F]=ae,O++}r.attributes=D,r.attributesNum=O,r.index=U}function _(){const T=r.newAttributes;for(let w=0,C=T.length;w<C;w++)T[w]=0}function p(T){h(T,0)}function h(T,w){const C=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;C[T]=1,U[T]===0&&(e.enableVertexAttribArray(T),U[T]=1),D[T]!==w&&(e.vertexAttribDivisor(T,w),D[T]=w)}function S(){const T=r.newAttributes,w=r.enabledAttributes;for(let C=0,U=w.length;C<U;C++)w[C]!==T[C]&&(e.disableVertexAttribArray(C),w[C]=0)}function v(T,w,C,U,D,I,O){O===!0?e.vertexAttribIPointer(T,w,C,D,I):e.vertexAttribPointer(T,w,C,U,D,I)}function x(T,w,C,U){_();const D=U.attributes,I=C.getAttributes(),O=w.defaultAttributeValues;for(const B in I){const F=I[B];if(F.location>=0){let j=D[B];if(j===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(j=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(j=T.instanceColor)),j!==void 0){const ie=j.normalized,ae=j.itemSize,re=n.get(j);if(re===void 0)continue;const Ee=re.buffer,K=re.type,ee=re.bytesPerElement,te=K===e.INT||K===e.UNSIGNED_INT||j.gpuType===jc;if(j.isInterleavedBufferAttribute){const ne=j.data,ve=ne.stride,Z=j.offset;if(ne.isInstancedInterleavedBuffer){for(let ue=0;ue<F.locationSize;ue++)h(F.location+ue,ne.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ue=0;ue<F.locationSize;ue++)p(F.location+ue);e.bindBuffer(e.ARRAY_BUFFER,Ee);for(let ue=0;ue<F.locationSize;ue++)v(F.location+ue,ae/F.locationSize,K,ie,ve*ee,(Z+ae/F.locationSize*ue)*ee,te)}else{if(j.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)h(F.location+ne,j.meshPerAttribute);T.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ne=0;ne<F.locationSize;ne++)p(F.location+ne);e.bindBuffer(e.ARRAY_BUFFER,Ee);for(let ne=0;ne<F.locationSize;ne++)v(F.location+ne,ae/F.locationSize,K,ie,ae*ee,ae/F.locationSize*ne*ee,te)}}else if(O!==void 0){const ie=O[B];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(F.location,ie);break;case 3:e.vertexAttrib3fv(F.location,ie);break;case 4:e.vertexAttrib4fv(F.location,ie);break;default:e.vertexAttrib1fv(F.location,ie)}}}}S()}function A(){R();for(const T in o){const w=o[T];for(const C in w){const U=w[C];for(const D in U)d(U[D].object),delete U[D];delete w[C]}delete o[T]}}function b(T){if(o[T.id]===void 0)return;const w=o[T.id];for(const C in w){const U=w[C];for(const D in U)d(U[D].object),delete U[D];delete w[C]}delete o[T.id]}function E(T){for(const w in o){const C=o[w];if(C[T.id]===void 0)continue;const U=C[T.id];for(const D in U)d(U[D].object),delete U[D];delete C[T.id]}}function R(){M(),a=!0,r!==i&&(r=i,f(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function n1(e,n,t){let o;function i(f){o=f}function r(f,d){e.drawArrays(o,f,d),t.update(d,o,1)}function a(f,d,l){l!==0&&(e.drawArraysInstanced(o,f,d,l),t.update(d,o,l))}function s(f,d,l){if(l===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,f,0,d,0,l);let m=0;for(let g=0;g<l;g++)m+=d[g];t.update(m,o,1)}function c(f,d,l,u){if(l===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)a(f[g],d[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(o,f,0,d,0,u,0,l);let g=0;for(let _=0;_<l;_++)g+=d[_]*u[_];t.update(g,o,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function o1(e,n,t,o){let i;function r(){if(i!==void 0)return i;if(n.has("EXT_texture_filter_anisotropic")===!0){const E=n.get("EXT_texture_filter_anisotropic");i=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==to&&o.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){const R=E===Rr&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(E!==Ho&&o.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Lo&&!R)}function c(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const d=c(f);d!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);const l=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:l,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:b}}function i1(e){const n=this;let t=null,o=0,i=!1,r=!1;const a=new zc,s=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const m=l.length!==0||u||o!==0||i;return i=u,o=l.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,u){t=d(l,u,0)},this.setState=function(l,u,m){const g=l.clippingPlanes,_=l.clipIntersection,p=l.clipShadows,h=e.get(l);if(!i||g===null||g.length===0||r&&!p)r?d(null):f();else{const S=r?0:o,v=S*4;let x=h.clippingState||null;c.value=x,x=d(g,u,v,m);for(let A=0;A!==v;++A)x[A]=t[A];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=o>0),n.numPlanes=o,n.numIntersection=0}function d(l,u,m,g){const _=l!==null?l.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const h=m+_*4,S=u.matrixWorldInverse;s.getNormalMatrix(S),(p===null||p.length<h)&&(p=new Float32Array(h));for(let v=0,x=m;v!==_;++v,x+=4)a.copy(l[v]).applyMatrix4(S,s),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=_,n.numIntersection=0,p}}function r1(e){let n=new WeakMap;function t(a,s){return s===ua?a.mapping=Bi:s===da&&(a.mapping=li),a}function o(a){if(a&&a.isTexture){const s=a.mapping;if(s===ua||s===da)if(n.has(a)){const c=n.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const f=new qf(c.height);return f.fromEquirectangularTexture(e,a),n.set(a,f),a.addEventListener("dispose",i),t(f.texture,a.mapping)}else return null}}return a}function i(a){const s=a.target;s.removeEventListener("dispose",i);const c=n.get(s);c!==void 0&&(n.delete(s),c.dispose())}function r(){n=new WeakMap}return{get:o,dispose:r}}const Jo=4,Hs=[.125,.215,.35,.446,.526,.582],Co=20,Hr=new el,zs=new ye;let zr=null,Vr=0,Wr=0,Xr=!1;const wo=(1+Math.sqrt(5))/2,Xo=1/wo,Vs=[new Me(-wo,Xo,0),new Me(wo,Xo,0),new Me(-Xo,0,wo),new Me(Xo,0,wo),new Me(0,wo,-Xo),new Me(0,wo,Xo),new Me(-1,1,-1),new Me(1,1,-1),new Me(-1,1,1),new Me(1,1,1)],a1=new Me;class Ws{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,o=.1,i=100,r={}){const{size:a=256,position:s=a1}=r;zr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,o,i,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=js(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ks(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(zr,Vr,Wr),this._renderer.xr.enabled=Xr,n.scissorTest=!1,Yi(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Bi||n.mapping===li?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),zr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const o=t||this._allocateTargets();return this._textureToCubeUV(n,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,o={magFilter:no,minFilter:no,generateMipmaps:!1,type:Rr,format:to,colorSpace:dn,depthBuffer:!1},i=Xs(n,t,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xs(n,t,o);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s1(r)),this._blurMaterial=c1(r,n,t)}return i}_compileMaterial(n){const t=new at(this._lodPlanes[0],n);this._renderer.compile(t,Hr)}_sceneToCubeUV(n,t,o,i,r){const c=new No(90,1,t,o),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,m=l.toneMapping;l.getClearColor(zs),l.toneMapping=mo,l.autoClear=!1;const g=new Bt({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),_=new at(new hi,g);let p=!1;const h=n.background;h?h.isColor&&(g.color.copy(h),n.background=null,p=!0):(g.color.copy(zs),p=!0);for(let S=0;S<6;S++){const v=S%3;v===0?(c.up.set(0,f[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[S],r.y,r.z)):v===1?(c.up.set(0,0,f[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[S],r.z)):(c.up.set(0,f[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[S]));const x=this._cubeSize;Yi(i,v*x,S>2?x:0,x,x),l.setRenderTarget(i),p&&l.render(_,c),l.render(n,c)}_.geometry.dispose(),_.material.dispose(),l.toneMapping=m,l.autoClear=u,n.background=h}_textureToCubeUV(n,t){const o=this._renderer,i=n.mapping===Bi||n.mapping===li;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=js()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ks());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;Yi(t,0,0,3*c,2*c),o.setRenderTarget(t),o.render(a,Hr)}_applyPMREM(n){const t=this._renderer,o=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Vs[(i-r-1)%Vs.length];this._blur(n,r-1,r,a,s)}t.autoClear=o}_blur(n,t,o,i,r){const a=this._pingPongRenderTarget;this._halfBlur(n,a,t,o,i,"latitudinal",r),this._halfBlur(a,n,o,o,i,"longitudinal",r)}_halfBlur(n,t,o,i,r,a,s){const c=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,l=new at(this._lodPlanes[i],f),u=f.uniforms,m=this._sizeLods[o]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Co-1),_=r/g,p=isFinite(r)?1+Math.floor(d*_):Co;p>Co&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Co}`);const h=[];let S=0;for(let E=0;E<Co;++E){const R=E/_,M=Math.exp(-R*R/2);h.push(M),E===0?S+=M:E<p&&(S+=2*M)}for(let E=0;E<h.length;E++)h[E]=h[E]/S;u.envMap.value=n.texture,u.samples.value=p,u.weights.value=h,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-o;const x=this._sizeLods[i],A=3*x*(i>v-Jo?i-v+Jo:0),b=4*(this._cubeSize-x);Yi(t,A,b,3*x,2*x),c.setRenderTarget(t),c.render(l,Hr)}}function s1(e){const n=[],t=[],o=[];let i=e;const r=e-Jo+1+Hs.length;for(let a=0;a<r;a++){const s=Math.pow(2,i);t.push(s);let c=1/s;a>e-Jo?c=Hs[a-e+Jo-1]:a===0&&(c=0),o.push(c);const f=1/(s-2),d=-f,l=1+f,u=[d,d,l,d,l,l,d,d,l,l,d,l],m=6,g=6,_=3,p=2,h=1,S=new Float32Array(_*g*m),v=new Float32Array(p*g*m),x=new Float32Array(h*g*m);for(let b=0;b<m;b++){const E=b%3*2/3-1,R=b>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(M,_*g*b),v.set(u,p*g*b);const T=[b,b,b,b,b,b];x.set(T,h*g*b)}const A=new qt;A.setAttribute("position",new Yt(S,_)),A.setAttribute("uv",new Yt(v,p)),A.setAttribute("faceIndex",new Yt(x,h)),n.push(A),i>Jo&&i--}return{lodPlanes:n,sizeLods:t,sigmas:o}}function Xs(e,n,t){const o=new ko(e,n,t);return o.texture.mapping=wr,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Yi(e,n,t,o,i){e.viewport.set(n,t,o,i),e.scissor.set(n,t,o,i)}function c1(e,n,t){const o=new Float32Array(Co),i=new Me(0,1,0);return new ro({name:"SphericalGaussianBlur",defines:{n:Co,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Fo,depthTest:!1,depthWrite:!1})}function Ks(){return new ro({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Fo,depthTest:!1,depthWrite:!1})}function js(){return new ro({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fo,depthTest:!1,depthWrite:!1})}function Ba(){return`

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
	`}function l1(e){let n=new WeakMap,t=null;function o(s){if(s&&s.isTexture){const c=s.mapping,f=c===ua||c===da,d=c===Bi||c===li;if(f||d){let l=n.get(s);const u=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return t===null&&(t=new Ws(e)),l=f?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),l.texture;if(l!==void 0)return l.texture;{const m=s.image;return f&&m&&m.height>0||d&&m&&i(m)?(t===null&&(t=new Ws(e)),l=f?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,n.set(s,l),s.addEventListener("dispose",r),l.texture):null}}}return s}function i(s){let c=0;const f=6;for(let d=0;d<f;d++)s[d]!==void 0&&c++;return c===f}function r(s){const c=s.target;c.removeEventListener("dispose",r);const f=n.get(c);f!==void 0&&(n.delete(c),f.dispose())}function a(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:o,dispose:a}}function f1(e){const n={};function t(o){if(n[o]!==void 0)return n[o];let i;switch(o){case"WEBGL_depth_texture":i=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=e.getExtension(o)}return n[o]=i,i}return{has:function(o){return t(o)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(o){const i=t(o);return i===null&&nr("THREE.WebGLRenderer: "+o+" extension not supported."),i}}}function u1(e,n,t,o){const i={},r=new WeakMap;function a(l){const u=l.target;u.index!==null&&n.remove(u.index);for(const g in u.attributes)n.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const m=r.get(u);m&&(n.remove(m),r.delete(u)),o.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(l,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function c(l){const u=l.attributes;for(const m in u)n.update(u[m],e.ARRAY_BUFFER)}function f(l){const u=[],m=l.index,g=l.attributes.position;let _=0;if(m!==null){const S=m.array;_=m.version;for(let v=0,x=S.length;v<x;v+=3){const A=S[v+0],b=S[v+1],E=S[v+2];u.push(A,b,b,E,E,A)}}else if(g!==void 0){const S=g.array;_=g.version;for(let v=0,x=S.length/3-1;v<x;v+=3){const A=v+0,b=v+1,E=v+2;u.push(A,b,b,E,E,A)}}else return;const p=new(tu(u)?Jf:eu)(u,1);p.version=_;const h=r.get(l);h&&n.remove(h),r.set(l,p)}function d(l){const u=r.get(l);if(u){const m=l.index;m!==null&&u.version<m.version&&f(l)}else f(l);return r.get(l)}return{get:s,update:c,getWireframeAttribute:d}}function d1(e,n,t){let o;function i(u){o=u}let r,a;function s(u){r=u.type,a=u.bytesPerElement}function c(u,m){e.drawElements(o,m,r,u*a),t.update(m,o,1)}function f(u,m,g){g!==0&&(e.drawElementsInstanced(o,m,r,u*a,g),t.update(m,o,g))}function d(u,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,m,0,r,u,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,o,1)}function l(u,m,g,_){if(g===0)return;const p=n.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<u.length;h++)f(u[h]/a,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(o,m,0,r,u,0,_,0,g);let h=0;for(let S=0;S<g;S++)h+=m[S]*_[S];t.update(h,o,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function p1(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function o(r,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:i,update:o}}function h1(e,n,t){const o=new WeakMap,i=new jt;function r(a,s,c){const f=a.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=d!==void 0?d.length:0;let u=o.get(s);if(u===void 0||u.count!==l){let M=function(){E.dispose(),o.delete(s),s.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const m=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,_=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],h=s.morphAttributes.normal||[],S=s.morphAttributes.color||[];let v=0;m===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=s.attributes.position.count*v,A=1;x>n.maxTextureSize&&(A=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const b=new Float32Array(x*A*4*l),E=new Zc(b,x,A,l);E.type=Lo,E.needsUpdate=!0;const R=v*4;for(let T=0;T<l;T++){const w=p[T],C=h[T],U=S[T],D=x*A*4*T;for(let I=0;I<w.count;I++){const O=I*R;m===!0&&(i.fromBufferAttribute(w,I),b[D+O+0]=i.x,b[D+O+1]=i.y,b[D+O+2]=i.z,b[D+O+3]=0),g===!0&&(i.fromBufferAttribute(C,I),b[D+O+4]=i.x,b[D+O+5]=i.y,b[D+O+6]=i.z,b[D+O+7]=0),_===!0&&(i.fromBufferAttribute(U,I),b[D+O+8]=i.x,b[D+O+9]=i.y,b[D+O+10]=i.z,b[D+O+11]=U.itemSize===4?i.w:1)}}u={count:l,texture:E,size:new Gt(x,A)},o.set(s,u),s.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<f.length;_++)m+=f[_];const g=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",f)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function m1(e,n,t,o){let i=new WeakMap;function r(c){const f=o.render.frame,d=c.geometry,l=n.get(c,d);if(i.get(l)!==f&&(n.update(l),i.set(l,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),i.get(c)!==f&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),i.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==f&&(u.update(),i.set(u,f))}return l}function a(){i=new WeakMap}function s(c){const f=c.target;f.removeEventListener("dispose",s),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:a}}const xl=new vr,Ys=new Fc(1,1),Ml=new Zc,Sl=new uu,El=new fu,qs=[],$s=[],Zs=new Float32Array(16),Qs=new Float32Array(9),Js=new Float32Array(4);function mi(e,n,t){const o=e[0];if(o<=0||o>0)return e;const i=n*t;let r=qs[i];if(r===void 0&&(r=new Float32Array(i),qs[i]=r),n!==0){o.toArray(r,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(r,s)}return r}function kt(e,n){if(e.length!==n.length)return!1;for(let t=0,o=e.length;t<o;t++)if(e[t]!==n[t])return!1;return!0}function Ht(e,n){for(let t=0,o=n.length;t<o;t++)e[t]=n[t]}function Cr(e,n){let t=$s[n];t===void 0&&(t=new Int32Array(n),$s[n]=t);for(let o=0;o!==n;++o)t[o]=e.allocateTextureUnit();return t}function g1(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function _1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(kt(t,n))return;e.uniform2fv(this.addr,n),Ht(t,n)}}function v1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(kt(t,n))return;e.uniform3fv(this.addr,n),Ht(t,n)}}function x1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(kt(t,n))return;e.uniform4fv(this.addr,n),Ht(t,n)}}function M1(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(kt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Ht(t,n)}else{if(kt(t,o))return;Js.set(o),e.uniformMatrix2fv(this.addr,!1,Js),Ht(t,o)}}function S1(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(kt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Ht(t,n)}else{if(kt(t,o))return;Qs.set(o),e.uniformMatrix3fv(this.addr,!1,Qs),Ht(t,o)}}function E1(e,n){const t=this.cache,o=n.elements;if(o===void 0){if(kt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Ht(t,n)}else{if(kt(t,o))return;Zs.set(o),e.uniformMatrix4fv(this.addr,!1,Zs),Ht(t,o)}}function b1(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function T1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(kt(t,n))return;e.uniform2iv(this.addr,n),Ht(t,n)}}function A1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(kt(t,n))return;e.uniform3iv(this.addr,n),Ht(t,n)}}function R1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(kt(t,n))return;e.uniform4iv(this.addr,n),Ht(t,n)}}function w1(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function y1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(kt(t,n))return;e.uniform2uiv(this.addr,n),Ht(t,n)}}function C1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(kt(t,n))return;e.uniform3uiv(this.addr,n),Ht(t,n)}}function P1(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(kt(t,n))return;e.uniform4uiv(this.addr,n),Ht(t,n)}}function L1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i);let r;this.type===e.SAMPLER_2D_SHADOW?(Ys.compareFunction=Hc,r=Ys):r=xl,t.setTexture2D(n||r,i)}function U1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTexture3D(n||Sl,i)}function D1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTextureCube(n||El,i)}function I1(e,n,t){const o=this.cache,i=t.allocateTextureUnit();o[0]!==i&&(e.uniform1i(this.addr,i),o[0]=i),t.setTexture2DArray(n||Ml,i)}function N1(e){switch(e){case 5126:return g1;case 35664:return _1;case 35665:return v1;case 35666:return x1;case 35674:return M1;case 35675:return S1;case 35676:return E1;case 5124:case 35670:return b1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return w1;case 36294:return y1;case 36295:return C1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return I1}}function O1(e,n){e.uniform1fv(this.addr,n)}function F1(e,n){const t=mi(n,this.size,2);e.uniform2fv(this.addr,t)}function B1(e,n){const t=mi(n,this.size,3);e.uniform3fv(this.addr,t)}function G1(e,n){const t=mi(n,this.size,4);e.uniform4fv(this.addr,t)}function k1(e,n){const t=mi(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function H1(e,n){const t=mi(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function z1(e,n){const t=mi(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function V1(e,n){e.uniform1iv(this.addr,n)}function W1(e,n){e.uniform2iv(this.addr,n)}function X1(e,n){e.uniform3iv(this.addr,n)}function K1(e,n){e.uniform4iv(this.addr,n)}function j1(e,n){e.uniform1uiv(this.addr,n)}function Y1(e,n){e.uniform2uiv(this.addr,n)}function q1(e,n){e.uniform3uiv(this.addr,n)}function $1(e,n){e.uniform4uiv(this.addr,n)}function Z1(e,n,t){const o=this.cache,i=n.length,r=Cr(t,i);kt(o,r)||(e.uniform1iv(this.addr,r),Ht(o,r));for(let a=0;a!==i;++a)t.setTexture2D(n[a]||xl,r[a])}function Q1(e,n,t){const o=this.cache,i=n.length,r=Cr(t,i);kt(o,r)||(e.uniform1iv(this.addr,r),Ht(o,r));for(let a=0;a!==i;++a)t.setTexture3D(n[a]||Sl,r[a])}function J1(e,n,t){const o=this.cache,i=n.length,r=Cr(t,i);kt(o,r)||(e.uniform1iv(this.addr,r),Ht(o,r));for(let a=0;a!==i;++a)t.setTextureCube(n[a]||El,r[a])}function eh(e,n,t){const o=this.cache,i=n.length,r=Cr(t,i);kt(o,r)||(e.uniform1iv(this.addr,r),Ht(o,r));for(let a=0;a!==i;++a)t.setTexture2DArray(n[a]||Ml,r[a])}function th(e){switch(e){case 5126:return O1;case 35664:return F1;case 35665:return B1;case 35666:return G1;case 35674:return k1;case 35675:return H1;case 35676:return z1;case 5124:case 35670:return V1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return K1;case 5125:return j1;case 36294:return Y1;case 36295:return q1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return eh}}class nh{constructor(n,t,o){this.id=n,this.addr=o,this.cache=[],this.type=t.type,this.setValue=N1(t.type)}}class oh{constructor(n,t,o){this.id=n,this.addr=o,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=th(t.type)}}class ih{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,o){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const s=i[r];s.setValue(n,t[s.id],o)}}}const Kr=/(\w+)(\])?(\[|\.)?/g;function ec(e,n){e.seq.push(n),e.map[n.id]=n}function rh(e,n,t){const o=e.name,i=o.length;for(Kr.lastIndex=0;;){const r=Kr.exec(o),a=Kr.lastIndex;let s=r[1];const c=r[2]==="]",f=r[3];if(c&&(s=s|0),f===void 0||f==="["&&a+2===i){ec(t,f===void 0?new nh(s,e,n):new oh(s,e,n));break}else{let l=t.map[s];l===void 0&&(l=new ih(s),ec(t,l)),t=l}}}class sr{constructor(n,t){this.seq=[],this.map={};const o=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let i=0;i<o;++i){const r=n.getActiveUniform(t,i),a=n.getUniformLocation(t,r.name);rh(r,a,this)}}setValue(n,t,o,i){const r=this.map[t];r!==void 0&&r.setValue(n,o,i)}setOptional(n,t,o){const i=t[o];i!==void 0&&this.setValue(n,o,i)}static upload(n,t,o,i){for(let r=0,a=t.length;r!==a;++r){const s=t[r],c=o[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,i)}}static seqWithValue(n,t){const o=[];for(let i=0,r=n.length;i!==r;++i){const a=n[i];a.id in t&&o.push(a)}return o}}function tc(e,n,t){const o=e.createShader(n);return e.shaderSource(o,t),e.compileShader(o),o}const ah=37297;let sh=0;function ch(e,n){const t=e.split(`
`),o=[],i=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let a=i;a<r;a++){const s=a+1;o.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return o.join(`
`)}const nc=new it;function lh(e){Lt._getMatrix(nc,Lt.workingColorSpace,e);const n=`mat3( ${nc.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Jc:return[n,"LinearTransferOETF"];case vt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function oc(e,n,t){const o=e.getShaderParameter(n,e.COMPILE_STATUS),i=e.getShaderInfoLog(n).trim();if(o&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ch(e.getShaderSource(n),a)}else return i}function fh(e,n){const t=lh(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uh(e,n){let t;switch(n){case lu:t="Linear";break;case cu:t="Reinhard";break;case su:t="Cineon";break;case au:t="ACESFilmic";break;case ru:t="AgX";break;case iu:t="Neutral";break;case ou:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qi=new Me;function dh(){Lt.getLuminanceCoefficients(qi);const e=qi.x.toFixed(4),n=qi.y.toFixed(4),t=qi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ph(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ri).join(`
`)}function hh(e){const n=[];for(const t in e){const o=e[t];o!==!1&&n.push("#define "+t+" "+o)}return n.join(`
`)}function mh(e,n){const t={},o=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let i=0;i<o;i++){const r=e.getActiveAttrib(n,i),a=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[a]={type:r.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function Ri(e){return e!==""}function ic(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function rc(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const gh=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(e){return e.replace(gh,vh)}const _h=new Map;function vh(e,n){let t=Ye[n];if(t===void 0){const o=_h.get(n);if(o!==void 0)t=Ye[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw new Error("Can not resolve #include <"+n+">")}return va(t)}const xh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ac(e){return e.replace(xh,Mh)}function Mh(e,n,t,o){let i="";for(let r=parseInt(n);r<parseInt(t);r++)i+=o.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sc(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}function Sh(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ua?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ia?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Kn&&(n="SHADOWMAP_TYPE_VSM"),n}function Eh(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Bi:case li:n="ENVMAP_TYPE_CUBE";break;case wr:n="ENVMAP_TYPE_CUBE_UV";break}return n}function bh(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case li:n="ENVMAP_MODE_REFRACTION";break}return n}function Th(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case mu:n="ENVMAP_BLENDING_MULTIPLY";break;case hu:n="ENVMAP_BLENDING_MIX";break;case pu:n="ENVMAP_BLENDING_ADD";break}return n}function Ah(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:o,maxMip:t}}function Rh(e,n,t,o){const i=e.getContext(),r=t.defines;let a=t.vertexShader,s=t.fragmentShader;const c=Sh(t),f=Eh(t),d=bh(t),l=Th(t),u=Ah(t),m=ph(t),g=hh(r),_=i.createProgram();let p,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ri).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ri).join(`
`),h.length>0&&(h+=`
`)):(p=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),h=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mo?"#define TONE_MAPPING":"",t.toneMapping!==mo?Ye.tonemapping_pars_fragment:"",t.toneMapping!==mo?uh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,fh("linearToOutputTexel",t.outputColorSpace),dh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ri).join(`
`)),a=va(a),a=ic(a,t),a=rc(a,t),s=va(s),s=ic(s,t),s=rc(s,t),a=ac(a),s=ac(s),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Ps?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ps?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=S+p+a,x=S+h+s,A=tc(i,i.VERTEX_SHADER,v),b=tc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,A),i.attachShader(_,b),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(w){if(e.debug.checkShaderErrors){const C=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(A).trim(),D=i.getShaderInfoLog(b).trim();let I=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,_,A,b);else{const B=oc(i,A,"vertex"),F=oc(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+C+`
`+B+`
`+F)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(U===""||D==="")&&(O=!1);O&&(w.diagnostics={runnable:I,programLog:C,vertexShader:{log:U,prefix:p},fragmentShader:{log:D,prefix:h}})}i.deleteShader(A),i.deleteShader(b),R=new sr(i,_),M=mh(i,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(_,ah)),T},this.destroy=function(){o.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sh++,this.cacheKey=n,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=b,this}let wh=0;class yh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,o=n.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(o),a=this._getShaderCacheForMaterial(n);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const o of t)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let o=t.get(n);return o===void 0&&(o=new Set,t.set(n,o)),o}_getShaderStage(n){const t=this.shaderCache;let o=t.get(n);return o===void 0&&(o=new Ch(n),t.set(n,o)),o}}class Ch{constructor(n){this.id=wh++,this.code=n,this.usedTimes=0}}function Ph(e,n,t,o,i,r,a){const s=new nu,c=new yh,f=new Set,d=[],l=i.logarithmicDepthBuffer,u=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return f.add(M),M===0?"uv":`uv${M}`}function p(M,T,w,C,U){const D=C.fog,I=U.geometry,O=M.isMeshStandardMaterial?C.environment:null,B=(M.isMeshStandardMaterial?t:n).get(M.envMap||O),F=B&&B.mapping===wr?B.image.height:null,j=g[M.type];M.precision!==null&&(m=i.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ae=ie!==void 0?ie.length:0;let re=0;I.morphAttributes.position!==void 0&&(re=1),I.morphAttributes.normal!==void 0&&(re=2),I.morphAttributes.color!==void 0&&(re=3);let Ee,K,ee,te;if(j){const ft=Bn[j];Ee=ft.vertexShader,K=ft.fragmentShader}else Ee=M.vertexShader,K=M.fragmentShader,c.update(M),ee=c.getVertexShaderID(M),te=c.getFragmentShaderID(M);const ne=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),Z=U.isInstancedMesh===!0,ue=U.isBatchedMesh===!0,He=!!M.map,Be=!!M.matcap,Pe=!!B,N=!!M.aoMap,Qe=!!M.lightMap,ke=!!M.bumpMap,ze=!!M.normalMap,Se=!!M.displacementMap,et=!!M.emissiveMap,Ce=!!M.metalnessMap,L=!!M.roughnessMap,y=M.anisotropy>0,W=M.clearcoat>0,J=M.dispersion>0,se=M.iridescence>0,Q=M.sheen>0,be=M.transmission>0,de=y&&!!M.anisotropyMap,Le=W&&!!M.clearcoatMap,Ne=W&&!!M.clearcoatNormalMap,k=W&&!!M.clearcoatRoughnessMap,oe=se&&!!M.iridescenceMap,ge=se&&!!M.iridescenceThicknessMap,xe=Q&&!!M.sheenColorMap,pe=Q&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,je=!!M.specularColorMap,lt=!!M.specularIntensityMap,G=be&&!!M.transmissionMap,me=be&&!!M.thicknessMap,$=!!M.gradientMap,X=!!M.alphaMap,fe=M.alphaTest>0,le=!!M.alphaHash,Ge=!!M.extensions;let mt=mo;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(mt=e.toneMapping);const Wt={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Ee,fragmentShader:K,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:ue,batchingColor:ue&&U._colorsTexture!==null,instancing:Z,instancingColor:Z&&U.instanceColor!==null,instancingMorph:Z&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:dn,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:Be,envMap:Pe,envMapMode:Pe&&B.mapping,envMapCubeUVHeight:F,aoMap:N,lightMap:Qe,bumpMap:ke,normalMap:ze,displacementMap:u&&Se,emissiveMap:et,normalMapObjectSpace:ze&&M.normalMapType===Qf,normalMapTangentSpace:ze&&M.normalMapType===Zf,metalnessMap:Ce,roughnessMap:L,anisotropy:y,anisotropyMap:de,clearcoat:W,clearcoatMap:Le,clearcoatNormalMap:Ne,clearcoatRoughnessMap:k,dispersion:J,iridescence:se,iridescenceMap:oe,iridescenceThicknessMap:ge,sheen:Q,sheenColorMap:xe,sheenRoughnessMap:pe,specularMap:Oe,specularColorMap:je,specularIntensityMap:lt,transmission:be,transmissionMap:G,thicknessMap:me,gradientMap:$,opaque:M.transparent===!1&&M.blending===ir&&M.alphaToCoverage===!1,alphaMap:X,alphaTest:fe,alphaHash:le,combine:M.combine,mapUv:He&&_(M.map.channel),aoMapUv:N&&_(M.aoMap.channel),lightMapUv:Qe&&_(M.lightMap.channel),bumpMapUv:ke&&_(M.bumpMap.channel),normalMapUv:ze&&_(M.normalMap.channel),displacementMapUv:Se&&_(M.displacementMap.channel),emissiveMapUv:et&&_(M.emissiveMap.channel),metalnessMapUv:Ce&&_(M.metalnessMap.channel),roughnessMapUv:L&&_(M.roughnessMap.channel),anisotropyMapUv:de&&_(M.anisotropyMap.channel),clearcoatMapUv:Le&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:pe&&_(M.sheenRoughnessMap.channel),specularMapUv:Oe&&_(M.specularMap.channel),specularColorMapUv:je&&_(M.specularColorMap.channel),specularIntensityMapUv:lt&&_(M.specularIntensityMap.channel),transmissionMapUv:G&&_(M.transmissionMap.channel),thicknessMapUv:me&&_(M.thicknessMap.channel),alphaMapUv:X&&_(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ze||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(He||X),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:re,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&Lt.getTransfer(M.map.colorSpace)===vt,decodeVideoTextureEmissive:et&&M.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(M.emissiveMap.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Mt,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||ue)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Wt.vertexUv1s=f.has(1),Wt.vertexUv2s=f.has(2),Wt.vertexUv3s=f.has(3),f.clear(),Wt}function h(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const w in M.defines)T.push(w),T.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(S(T,M),v(T,M),T.push(e.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function S(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function v(M,T){s.disableAll(),T.supportsVertexTextures&&s.enable(0),T.instancing&&s.enable(1),T.instancingColor&&s.enable(2),T.instancingMorph&&s.enable(3),T.matcap&&s.enable(4),T.envMap&&s.enable(5),T.normalMapObjectSpace&&s.enable(6),T.normalMapTangentSpace&&s.enable(7),T.clearcoat&&s.enable(8),T.iridescence&&s.enable(9),T.alphaTest&&s.enable(10),T.vertexColors&&s.enable(11),T.vertexAlphas&&s.enable(12),T.vertexUv1s&&s.enable(13),T.vertexUv2s&&s.enable(14),T.vertexUv3s&&s.enable(15),T.vertexTangents&&s.enable(16),T.anisotropy&&s.enable(17),T.alphaHash&&s.enable(18),T.batching&&s.enable(19),T.dispersion&&s.enable(20),T.batchingColor&&s.enable(21),M.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reverseDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),M.push(s.mask)}function x(M){const T=g[M.type];let w;if(T){const C=Bn[T];w=$f.clone(C.uniforms)}else w=M.uniforms;return w}function A(M,T){let w;for(let C=0,U=d.length;C<U;C++){const D=d[C];if(D.cacheKey===T){w=D,++w.usedTimes;break}}return w===void 0&&(w=new Rh(e,T,M,r),d.push(w)),w}function b(M){if(--M.usedTimes===0){const T=d.indexOf(M);d[T]=d[d.length-1],d.pop(),M.destroy()}}function E(M){c.remove(M)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:d,dispose:R}}function Lh(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function o(a){e.delete(a)}function i(a,s,c){e.get(a)[s]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:o,update:i,dispose:r}}function Uh(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function cc(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function lc(){const e=[];let n=0;const t=[],o=[],i=[];function r(){n=0,t.length=0,o.length=0,i.length=0}function a(l,u,m,g,_,p){let h=e[n];return h===void 0?(h={id:l.id,object:l,geometry:u,material:m,groupOrder:g,renderOrder:l.renderOrder,z:_,group:p},e[n]=h):(h.id=l.id,h.object=l,h.geometry=u,h.material=m,h.groupOrder=g,h.renderOrder=l.renderOrder,h.z=_,h.group=p),n++,h}function s(l,u,m,g,_,p){const h=a(l,u,m,g,_,p);m.transmission>0?o.push(h):m.transparent===!0?i.push(h):t.push(h)}function c(l,u,m,g,_,p){const h=a(l,u,m,g,_,p);m.transmission>0?o.unshift(h):m.transparent===!0?i.unshift(h):t.unshift(h)}function f(l,u){t.length>1&&t.sort(l||Uh),o.length>1&&o.sort(u||cc),i.length>1&&i.sort(u||cc)}function d(){for(let l=n,u=e.length;l<u;l++){const m=e[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:o,transparent:i,init:r,push:s,unshift:c,finish:d,sort:f}}function Dh(){let e=new WeakMap;function n(o,i){const r=e.get(o);let a;return r===void 0?(a=new lc,e.set(o,[a])):i>=r.length?(a=new lc,r.push(a)):a=r[i],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ih(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Me,color:new ye};break;case"SpotLight":t={position:new Me,direction:new Me,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Me,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Me,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new Me,halfWidth:new Me,halfHeight:new Me};break}return e[n.id]=t,t}}}function Nh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Oh=0;function Fh(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Bh(e){const n=new Ih,t=Nh(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)o.probe.push(new Me);const i=new Me,r=new un,a=new un;function s(f){let d=0,l=0,u=0;for(let M=0;M<9;M++)o.probe[M].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,S=0,v=0,x=0,A=0,b=0,E=0;f.sort(Fh);for(let M=0,T=f.length;M<T;M++){const w=f[M],C=w.color,U=w.intensity,D=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=C.r*U,l+=C.g*U,u+=C.b*U;else if(w.isLightProbe){for(let O=0;O<9;O++)o.probe[O].addScaledVector(w.sh.coefficients[O],U);E++}else if(w.isDirectionalLight){const O=n.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const B=w.shadow,F=t.get(w);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,o.directionalShadow[m]=F,o.directionalShadowMap[m]=I,o.directionalShadowMatrix[m]=w.shadow.matrix,S++}o.directional[m]=O,m++}else if(w.isSpotLight){const O=n.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(C).multiplyScalar(U),O.distance=D,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,o.spot[_]=O;const B=w.shadow;if(w.map&&(o.spotLightMap[A]=w.map,A++,B.updateMatrices(w),w.castShadow&&b++),o.spotLightMatrix[_]=B.matrix,w.castShadow){const F=t.get(w);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,o.spotShadow[_]=F,o.spotShadowMap[_]=I,x++}_++}else if(w.isRectAreaLight){const O=n.get(w);O.color.copy(C).multiplyScalar(U),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),o.rectArea[p]=O,p++}else if(w.isPointLight){const O=n.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){const B=w.shadow,F=t.get(w);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,o.pointShadow[g]=F,o.pointShadowMap[g]=I,o.pointShadowMatrix[g]=w.shadow.matrix,v++}o.point[g]=O,g++}else if(w.isHemisphereLight){const O=n.get(w);O.skyColor.copy(w.color).multiplyScalar(U),O.groundColor.copy(w.groundColor).multiplyScalar(U),o.hemi[h]=O,h++}}p>0&&(e.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=he.LTC_FLOAT_1,o.rectAreaLTC2=he.LTC_FLOAT_2):(o.rectAreaLTC1=he.LTC_HALF_1,o.rectAreaLTC2=he.LTC_HALF_2)),o.ambient[0]=d,o.ambient[1]=l,o.ambient[2]=u;const R=o.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==h||R.numDirectionalShadows!==S||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==E)&&(o.directional.length=m,o.spot.length=_,o.rectArea.length=p,o.point.length=g,o.hemi.length=h,o.directionalShadow.length=S,o.directionalShadowMap.length=S,o.pointShadow.length=v,o.pointShadowMap.length=v,o.spotShadow.length=x,o.spotShadowMap.length=x,o.directionalShadowMatrix.length=S,o.pointShadowMatrix.length=v,o.spotLightMatrix.length=x+A-b,o.spotLightMap.length=A,o.numSpotLightShadowsWithMaps=b,o.numLightProbes=E,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=h,R.numDirectionalShadows=S,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=E,o.version=Oh++)}function c(f,d){let l=0,u=0,m=0,g=0,_=0;const p=d.matrixWorldInverse;for(let h=0,S=f.length;h<S;h++){const v=f[h];if(v.isDirectionalLight){const x=o.directional[l];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),l++}else if(v.isSpotLight){const x=o.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const x=o.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const x=o.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){const x=o.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:s,setupView:c,state:o}}function fc(e){const n=new Bh(e),t=[],o=[];function i(d){f.camera=d,t.length=0,o.length=0}function r(d){t.push(d)}function a(d){o.push(d)}function s(){n.setup(t)}function c(d){n.setupView(t,d)}const f={lightsArray:t,shadowsArray:o,camera:null,lights:n,transmissionRenderTarget:{}};return{init:i,state:f,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:a}}function Gh(e){let n=new WeakMap;function t(i,r=0){const a=n.get(i);let s;return a===void 0?(s=new fc(e),n.set(i,[s])):r>=a.length?(s=new fc(e),a.push(s)):s=a[r],s}function o(){n=new WeakMap}return{get:t,dispose:o}}const kh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hh=`uniform sampler2D shadow_pass;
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
}`;function zh(e,n,t){let o=new Oc;const i=new Gt,r=new Gt,a=new jt,s=new Vc({depthPacking:Wc}),c=new Ff,f={},d=t.maxTextureSize,l={[si]:fn,[fn]:si,[Mt]:Mt},u=new ro({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:kh,fragmentShader:Hh}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new qt;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new at(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let h=this.type;this.render=function(b,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const M=e.getRenderTarget(),T=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),C=e.state;C.setBlending(Fo),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const U=h!==Kn&&this.type===Kn,D=h===Kn&&this.type!==Kn;for(let I=0,O=b.length;I<O;I++){const B=b[I],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const j=F.getFrameExtents();if(i.multiply(j),r.copy(F.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/j.x),i.x=r.x*j.x,F.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/j.y),i.y=r.y*j.y,F.mapSize.y=r.y)),F.map===null||U===!0||D===!0){const ae=this.type!==Kn?{minFilter:Oo,magFilter:Oo}:{};F.map!==null&&F.map.dispose(),F.map=new ko(i.x,i.y,ae),F.map.texture.name=B.name+".shadowMap",F.camera.updateProjectionMatrix()}e.setRenderTarget(F.map),e.clear();const ie=F.getViewportCount();for(let ae=0;ae<ie;ae++){const re=F.getViewport(ae);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),C.viewport(a),F.updateMatrices(B,ae),o=F.getFrustum(),x(E,R,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===Kn&&S(F,R),F.needsUpdate=!1}h=this.type,p.needsUpdate=!1,e.setRenderTarget(M,T,w)};function S(b,E){const R=n.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ko(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(E,null,R,u,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(E,null,R,m,_,null)}function v(b,E,R,M){let T=null;const w=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)T=w;else if(T=R.isPointLight===!0?c:s,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=T.uuid,U=E.uuid;let D=f[C];D===void 0&&(D={},f[C]=D);let I=D[U];I===void 0&&(I=T.clone(),D[U]=I,E.addEventListener("dispose",A)),T=I}if(T.visible=E.visible,T.wireframe=E.wireframe,M===Kn?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:l[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,R.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const C=e.properties.get(T);C.light=R}return T}function x(b,E,R,M,T){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Kn)&&(!b.frustumCulled||o.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const U=n.update(b),D=b.material;if(Array.isArray(D)){const I=U.groups;for(let O=0,B=I.length;O<B;O++){const F=I[O],j=D[F.materialIndex];if(j&&j.visible){const ie=v(b,j,M,T);b.onBeforeShadow(e,b,E,R,U,ie,F),e.renderBufferDirect(R,null,U,ie,b,F),b.onAfterShadow(e,b,E,R,U,ie,F)}}}else if(D.visible){const I=v(b,D,M,T);b.onBeforeShadow(e,b,E,R,U,I,null),e.renderBufferDirect(R,null,U,I,b,null),b.onAfterShadow(e,b,E,R,U,I,null)}}const C=b.children;for(let U=0,D=C.length;U<D;U++)x(C[U],E,R,M,T)}function A(b){b.target.removeEventListener("dispose",A);for(const R in f){const M=f[R],T=b.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}const Vh={[fa]:la,[ca]:ra,[sa]:ia,[gr]:aa,[la]:fa,[ra]:ca,[ia]:sa,[aa]:gr};function Wh(e,n){function t(){let G=!1;const me=new jt;let $=null;const X=new jt(0,0,0,0);return{setMask:function(fe){$!==fe&&!G&&(e.colorMask(fe,fe,fe,fe),$=fe)},setLocked:function(fe){G=fe},setClear:function(fe,le,Ge,mt,Wt){Wt===!0&&(fe*=mt,le*=mt,Ge*=mt),me.set(fe,le,Ge,mt),X.equals(me)===!1&&(e.clearColor(fe,le,Ge,mt),X.copy(me))},reset:function(){G=!1,$=null,X.set(-1,0,0,0)}}}function o(){let G=!1,me=!1,$=null,X=null,fe=null;return{setReversed:function(le){if(me!==le){const Ge=n.get("EXT_clip_control");le?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),me=le;const mt=fe;fe=null,this.setClear(mt)}},getReversed:function(){return me},setTest:function(le){le?ne(e.DEPTH_TEST):ve(e.DEPTH_TEST)},setMask:function(le){$!==le&&!G&&(e.depthMask(le),$=le)},setFunc:function(le){if(me&&(le=Vh[le]),X!==le){switch(le){case fa:e.depthFunc(e.NEVER);break;case la:e.depthFunc(e.ALWAYS);break;case ca:e.depthFunc(e.LESS);break;case gr:e.depthFunc(e.LEQUAL);break;case sa:e.depthFunc(e.EQUAL);break;case aa:e.depthFunc(e.GEQUAL);break;case ra:e.depthFunc(e.GREATER);break;case ia:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}X=le}},setLocked:function(le){G=le},setClear:function(le){fe!==le&&(me&&(le=1-le),e.clearDepth(le),fe=le)},reset:function(){G=!1,$=null,X=null,fe=null,me=!1}}}function i(){let G=!1,me=null,$=null,X=null,fe=null,le=null,Ge=null,mt=null,Wt=null;return{setTest:function(ft){G||(ft?ne(e.STENCIL_TEST):ve(e.STENCIL_TEST))},setMask:function(ft){me!==ft&&!G&&(e.stencilMask(ft),me=ft)},setFunc:function(ft,Tn,Wn){($!==ft||X!==Tn||fe!==Wn)&&(e.stencilFunc(ft,Tn,Wn),$=ft,X=Tn,fe=Wn)},setOp:function(ft,Tn,Wn){(le!==ft||Ge!==Tn||mt!==Wn)&&(e.stencilOp(ft,Tn,Wn),le=ft,Ge=Tn,mt=Wn)},setLocked:function(ft){G=ft},setClear:function(ft){Wt!==ft&&(e.clearStencil(ft),Wt=ft)},reset:function(){G=!1,me=null,$=null,X=null,fe=null,le=null,Ge=null,mt=null,Wt=null}}}const r=new t,a=new o,s=new i,c=new WeakMap,f=new WeakMap;let d={},l={},u=new WeakMap,m=[],g=null,_=!1,p=null,h=null,S=null,v=null,x=null,A=null,b=null,E=new ye(0,0,0),R=0,M=!1,T=null,w=null,C=null,U=null,D=null;const I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=B>=2);let j=null,ie={};const ae=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),Ee=new jt().fromArray(ae),K=new jt().fromArray(re);function ee(G,me,$,X){const fe=new Uint8Array(4),le=e.createTexture();e.bindTexture(G,le),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ge=0;Ge<$;Ge++)G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?e.texImage3D(me,0,e.RGBA,1,1,X,0,e.RGBA,e.UNSIGNED_BYTE,fe):e.texImage2D(me+Ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,fe);return le}const te={};te[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),ne(e.DEPTH_TEST),a.setFunc(gr),ke(!1),ze(As),ne(e.CULL_FACE),N(Fo);function ne(G){d[G]!==!0&&(e.enable(G),d[G]=!0)}function ve(G){d[G]!==!1&&(e.disable(G),d[G]=!1)}function Z(G,me){return l[G]!==me?(e.bindFramebuffer(G,me),l[G]=me,G===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=me),G===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=me),!0):!1}function ue(G,me){let $=m,X=!1;if(G){$=u.get(me),$===void 0&&($=[],u.set(me,$));const fe=G.textures;if($.length!==fe.length||$[0]!==e.COLOR_ATTACHMENT0){for(let le=0,Ge=fe.length;le<Ge;le++)$[le]=e.COLOR_ATTACHMENT0+le;$.length=fe.length,X=!0}}else $[0]!==e.BACK&&($[0]=e.BACK,X=!0);X&&e.drawBuffers($)}function He(G){return g!==G?(e.useProgram(G),g=G,!0):!1}const Be={[_i]:e.FUNC_ADD,[hf]:e.FUNC_SUBTRACT,[pf]:e.FUNC_REVERSE_SUBTRACT};Be[gu]=e.MIN,Be[_u]=e.MAX;const Pe={[Cf]:e.ZERO,[yf]:e.ONE,[wf]:e.SRC_COLOR,[Rf]:e.SRC_ALPHA,[Af]:e.SRC_ALPHA_SATURATE,[Tf]:e.DST_COLOR,[bf]:e.DST_ALPHA,[Ef]:e.ONE_MINUS_SRC_COLOR,[Sf]:e.ONE_MINUS_SRC_ALPHA,[Mf]:e.ONE_MINUS_DST_COLOR,[xf]:e.ONE_MINUS_DST_ALPHA,[vf]:e.CONSTANT_COLOR,[_f]:e.ONE_MINUS_CONSTANT_COLOR,[gf]:e.CONSTANT_ALPHA,[mf]:e.ONE_MINUS_CONSTANT_ALPHA};function N(G,me,$,X,fe,le,Ge,mt,Wt,ft){if(G===Fo){_===!0&&(ve(e.BLEND),_=!1);return}if(_===!1&&(ne(e.BLEND),_=!0),G!==Yf){if(G!==p||ft!==M){if((h!==_i||x!==_i)&&(e.blendEquation(e.FUNC_ADD),h=_i,x=_i),ft)switch(G){case ir:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xr:e.blendFunc(e.ONE,e.ONE);break;case ws:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rs:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ir:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xr:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case ws:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rs:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,v=null,A=null,b=null,E.set(0,0,0),R=0,p=G,M=ft}return}fe=fe||me,le=le||$,Ge=Ge||X,(me!==h||fe!==x)&&(e.blendEquationSeparate(Be[me],Be[fe]),h=me,x=fe),($!==S||X!==v||le!==A||Ge!==b)&&(e.blendFuncSeparate(Pe[$],Pe[X],Pe[le],Pe[Ge]),S=$,v=X,A=le,b=Ge),(mt.equals(E)===!1||Wt!==R)&&(e.blendColor(mt.r,mt.g,mt.b,Wt),E.copy(mt),R=Wt),p=G,M=!1}function Qe(G,me){G.side===Mt?ve(e.CULL_FACE):ne(e.CULL_FACE);let $=G.side===fn;me&&($=!$),ke($),G.blending===ir&&G.transparent===!1?N(Fo):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const X=G.stencilWrite;s.setTest(X),X&&(s.setMask(G.stencilWriteMask),s.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),s.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),et(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function ke(G){T!==G&&(G?e.frontFace(e.CW):e.frontFace(e.CCW),T=G)}function ze(G){G!==Kf?(ne(e.CULL_FACE),G!==w&&(G===As?e.cullFace(e.BACK):G===jf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ve(e.CULL_FACE),w=G}function Se(G){G!==C&&(O&&e.lineWidth(G),C=G)}function et(G,me,$){G?(ne(e.POLYGON_OFFSET_FILL),(U!==me||D!==$)&&(e.polygonOffset(me,$),U=me,D=$)):ve(e.POLYGON_OFFSET_FILL)}function Ce(G){G?ne(e.SCISSOR_TEST):ve(e.SCISSOR_TEST)}function L(G){G===void 0&&(G=e.TEXTURE0+I-1),j!==G&&(e.activeTexture(G),j=G)}function y(G,me,$){$===void 0&&(j===null?$=e.TEXTURE0+I-1:$=j);let X=ie[$];X===void 0&&(X={type:void 0,texture:void 0},ie[$]=X),(X.type!==G||X.texture!==me)&&(j!==$&&(e.activeTexture($),j=$),e.bindTexture(G,me||te[G]),X.type=G,X.texture=me)}function W(){const G=ie[j];G!==void 0&&G.type!==void 0&&(e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function J(){try{e.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{e.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{e.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{e.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{e.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{e.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function k(){try{e.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{e.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{e.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(G){Ee.equals(G)===!1&&(e.scissor(G.x,G.y,G.z,G.w),Ee.copy(G))}function pe(G){K.equals(G)===!1&&(e.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function Oe(G,me){let $=f.get(me);$===void 0&&($=new WeakMap,f.set(me,$));let X=$.get(G);X===void 0&&(X=e.getUniformBlockIndex(me,G.name),$.set(G,X))}function je(G,me){const X=f.get(me).get(G);c.get(me)!==X&&(e.uniformBlockBinding(me,X,G.__bindingPointIndex),c.set(me,X))}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},j=null,ie={},l={},u=new WeakMap,m=[],g=null,_=!1,p=null,h=null,S=null,v=null,x=null,A=null,b=null,E=new ye(0,0,0),R=0,M=!1,T=null,w=null,C=null,U=null,D=null,Ee.set(0,0,e.canvas.width,e.canvas.height),K.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),s.reset()}return{buffers:{color:r,depth:a,stencil:s},enable:ne,disable:ve,bindFramebuffer:Z,drawBuffers:ue,useProgram:He,setBlending:N,setMaterial:Qe,setFlipSided:ke,setCullFace:ze,setLineWidth:Se,setPolygonOffset:et,setScissorTest:Ce,activeTexture:L,bindTexture:y,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:se,texImage2D:oe,texImage3D:ge,updateUBOMapping:Oe,uniformBlockBinding:je,texStorage2D:Ne,texStorage3D:k,texSubImage2D:Q,texSubImage3D:be,compressedTexSubImage2D:de,compressedTexSubImage3D:Le,scissor:xe,viewport:pe,reset:lt}}function Xh(e,n,t,o,i,r,a){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Gt,d=new WeakMap;let l;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,y){return m?new OffscreenCanvas(L,y):du("canvas")}function _(L,y,W){let J=1;const se=Ce(L);if((se.width>W||se.height>W)&&(J=W/Math.max(se.width,se.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Q=Math.floor(J*se.width),be=Math.floor(J*se.height);l===void 0&&(l=g(Q,be));const de=y?g(Q,be):l;return de.width=Q,de.height=be,de.getContext("2d").drawImage(L,0,0,Q,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+be+")."),de}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function p(L){return L.generateMipmaps}function h(L){e.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(L,y,W,J,se=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=y;if(y===e.RED&&(W===e.FLOAT&&(Q=e.R32F),W===e.HALF_FLOAT&&(Q=e.R16F),W===e.UNSIGNED_BYTE&&(Q=e.R8)),y===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(Q=e.R8UI),W===e.UNSIGNED_SHORT&&(Q=e.R16UI),W===e.UNSIGNED_INT&&(Q=e.R32UI),W===e.BYTE&&(Q=e.R8I),W===e.SHORT&&(Q=e.R16I),W===e.INT&&(Q=e.R32I)),y===e.RG&&(W===e.FLOAT&&(Q=e.RG32F),W===e.HALF_FLOAT&&(Q=e.RG16F),W===e.UNSIGNED_BYTE&&(Q=e.RG8)),y===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(Q=e.RG8UI),W===e.UNSIGNED_SHORT&&(Q=e.RG16UI),W===e.UNSIGNED_INT&&(Q=e.RG32UI),W===e.BYTE&&(Q=e.RG8I),W===e.SHORT&&(Q=e.RG16I),W===e.INT&&(Q=e.RG32I)),y===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),W===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),W===e.UNSIGNED_INT&&(Q=e.RGB32UI),W===e.BYTE&&(Q=e.RGB8I),W===e.SHORT&&(Q=e.RGB16I),W===e.INT&&(Q=e.RGB32I)),y===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),W===e.UNSIGNED_INT&&(Q=e.RGBA32UI),W===e.BYTE&&(Q=e.RGBA8I),W===e.SHORT&&(Q=e.RGBA16I),W===e.INT&&(Q=e.RGBA32I)),y===e.RGB&&W===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),y===e.RGBA){const be=se?Jc:Lt.getTransfer(J);W===e.FLOAT&&(Q=e.RGBA32F),W===e.HALF_FLOAT&&(Q=e.RGBA16F),W===e.UNSIGNED_BYTE&&(Q=be===vt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Q}function x(L,y){let W;return L?y===null||y===Fi||y===Oi?W=e.DEPTH24_STENCIL8:y===Lo?W=e.DEPTH32F_STENCIL8:y===_r&&(W=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fi||y===Oi?W=e.DEPTH_COMPONENT24:y===Lo?W=e.DEPTH_COMPONENT32F:y===_r&&(W=e.DEPTH_COMPONENT16),W}function A(L,y){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Oo&&L.minFilter!==no?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function b(L){const y=L.target;y.removeEventListener("dispose",b),R(y),y.isVideoTexture&&d.delete(y)}function E(L){const y=L.target;y.removeEventListener("dispose",E),T(y)}function R(L){const y=o.get(L);if(y.__webglInit===void 0)return;const W=L.source,J=u.get(W);if(J){const se=J[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(L),Object.keys(J).length===0&&u.delete(W)}o.remove(L)}function M(L){const y=o.get(L);e.deleteTexture(y.__webglTexture);const W=L.source,J=u.get(W);delete J[y.__cacheKey],a.memory.textures--}function T(L){const y=o.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),o.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let se=0;se<y.__webglFramebuffer[J].length;se++)e.deleteFramebuffer(y.__webglFramebuffer[J][se]);else e.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)e.deleteFramebuffer(y.__webglFramebuffer[J]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const W=L.textures;for(let J=0,se=W.length;J<se;J++){const Q=o.get(W[J]);Q.__webglTexture&&(e.deleteTexture(Q.__webglTexture),a.memory.textures--),o.remove(W[J])}o.remove(L)}let w=0;function C(){w=0}function U(){const L=w;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),w+=1,L}function D(L){const y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function I(L,y){const W=o.get(L);if(L.isVideoTexture&&Se(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,L,y);return}}t.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+y)}function O(L,y){const W=o.get(L);if(L.version>0&&W.__version!==L.version){K(W,L,y);return}t.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+y)}function B(L,y){const W=o.get(L);if(L.version>0&&W.__version!==L.version){K(W,L,y);return}t.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+y)}function F(L,y){const W=o.get(L);if(L.version>0&&W.__version!==L.version){ee(W,L,y);return}t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+y)}const j={[ci]:e.REPEAT,[Gc]:e.CLAMP_TO_EDGE,[Bc]:e.MIRRORED_REPEAT},ie={[Oo]:e.NEAREST,[kc]:e.NEAREST_MIPMAP_NEAREST,[Ti]:e.NEAREST_MIPMAP_LINEAR,[no]:e.LINEAR,[or]:e.LINEAR_MIPMAP_NEAREST,[Po]:e.LINEAR_MIPMAP_LINEAR},ae={[Of]:e.NEVER,[Nf]:e.ALWAYS,[If]:e.LESS,[Hc]:e.LEQUAL,[Df]:e.EQUAL,[Uf]:e.GEQUAL,[Lf]:e.GREATER,[Pf]:e.NOTEQUAL};function re(L,y){if(y.type===Lo&&n.has("OES_texture_float_linear")===!1&&(y.magFilter===no||y.magFilter===or||y.magFilter===Ti||y.magFilter===Po||y.minFilter===no||y.minFilter===or||y.minFilter===Ti||y.minFilter===Po)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,j[y.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,j[y.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,j[y.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,ie[y.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,ie[y.minFilter]),y.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,ae[y.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Oo||y.minFilter!==Ti&&y.minFilter!==Po||y.type===Lo&&n.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||o.get(y).__currentAnisotropy){const W=n.get("EXT_texture_filter_anisotropic");e.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),o.get(y).__currentAnisotropy=y.anisotropy}}}function Ee(L,y){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",b));const J=y.source;let se=u.get(J);se===void 0&&(se={},u.set(J,se));const Q=D(y);if(Q!==L.__cacheKey){se[Q]===void 0&&(se[Q]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0),se[Q].usedTimes++;const be=se[L.__cacheKey];be!==void 0&&(se[L.__cacheKey].usedTimes--,be.usedTimes===0&&M(y)),L.__cacheKey=Q,L.__webglTexture=se[Q].texture}return W}function K(L,y,W){let J=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=e.TEXTURE_3D);const se=Ee(L,y),Q=y.source;t.bindTexture(J,L.__webglTexture,e.TEXTURE0+W);const be=o.get(Q);if(Q.version!==be.__version||se===!0){t.activeTexture(e.TEXTURE0+W);const de=Lt.getPrimaries(Lt.workingColorSpace),Le=y.colorSpace===Qn?null:Lt.getPrimaries(y.colorSpace),Ne=y.colorSpace===Qn||de===Le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let k=_(y.image,!1,i.maxTextureSize);k=et(y,k);const oe=r.convert(y.format,y.colorSpace),ge=r.convert(y.type);let xe=v(y.internalFormat,oe,ge,y.colorSpace,y.isVideoTexture);re(J,y);let pe;const Oe=y.mipmaps,je=y.isVideoTexture!==!0,lt=be.__version===void 0||se===!0,G=Q.dataReady,me=A(y,k);if(y.isDepthTexture)xe=x(y.format===mr,y.type),lt&&(je?t.texStorage2D(e.TEXTURE_2D,1,xe,k.width,k.height):t.texImage2D(e.TEXTURE_2D,0,xe,k.width,k.height,0,oe,ge,null));else if(y.isDataTexture)if(Oe.length>0){je&&lt&&t.texStorage2D(e.TEXTURE_2D,me,xe,Oe[0].width,Oe[0].height);for(let $=0,X=Oe.length;$<X;$++)pe=Oe[$],je?G&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,pe.width,pe.height,oe,ge,pe.data):t.texImage2D(e.TEXTURE_2D,$,xe,pe.width,pe.height,0,oe,ge,pe.data);y.generateMipmaps=!1}else je?(lt&&t.texStorage2D(e.TEXTURE_2D,me,xe,k.width,k.height),G&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,k.width,k.height,oe,ge,k.data)):t.texImage2D(e.TEXTURE_2D,0,xe,k.width,k.height,0,oe,ge,k.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){je&&lt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,me,xe,Oe[0].width,Oe[0].height,k.depth);for(let $=0,X=Oe.length;$<X;$++)if(pe=Oe[$],y.format!==to)if(oe!==null)if(je){if(G)if(y.layerUpdates.size>0){const fe=Cs(pe.width,pe.height,y.format,y.type);for(const le of y.layerUpdates){const Ge=pe.data.subarray(le*fe/pe.data.BYTES_PER_ELEMENT,(le+1)*fe/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,le,pe.width,pe.height,1,oe,Ge)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,pe.width,pe.height,k.depth,oe,pe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,xe,pe.width,pe.height,k.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?G&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,pe.width,pe.height,k.depth,oe,ge,pe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,$,xe,pe.width,pe.height,k.depth,0,oe,ge,pe.data)}else{je&&lt&&t.texStorage2D(e.TEXTURE_2D,me,xe,Oe[0].width,Oe[0].height);for(let $=0,X=Oe.length;$<X;$++)pe=Oe[$],y.format!==to?oe!==null?je?G&&t.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,pe.width,pe.height,oe,pe.data):t.compressedTexImage2D(e.TEXTURE_2D,$,xe,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?G&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,pe.width,pe.height,oe,ge,pe.data):t.texImage2D(e.TEXTURE_2D,$,xe,pe.width,pe.height,0,oe,ge,pe.data)}else if(y.isDataArrayTexture)if(je){if(lt&&t.texStorage3D(e.TEXTURE_2D_ARRAY,me,xe,k.width,k.height,k.depth),G)if(y.layerUpdates.size>0){const $=Cs(k.width,k.height,y.format,y.type);for(const X of y.layerUpdates){const fe=k.data.subarray(X*$/k.data.BYTES_PER_ELEMENT,(X+1)*$/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,k.width,k.height,1,oe,ge,fe)}y.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,oe,ge,k.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,xe,k.width,k.height,k.depth,0,oe,ge,k.data);else if(y.isData3DTexture)je?(lt&&t.texStorage3D(e.TEXTURE_3D,me,xe,k.width,k.height,k.depth),G&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,oe,ge,k.data)):t.texImage3D(e.TEXTURE_3D,0,xe,k.width,k.height,k.depth,0,oe,ge,k.data);else if(y.isFramebufferTexture){if(lt)if(je)t.texStorage2D(e.TEXTURE_2D,me,xe,k.width,k.height);else{let $=k.width,X=k.height;for(let fe=0;fe<me;fe++)t.texImage2D(e.TEXTURE_2D,fe,xe,$,X,0,oe,ge,null),$>>=1,X>>=1}}else if(Oe.length>0){if(je&&lt){const $=Ce(Oe[0]);t.texStorage2D(e.TEXTURE_2D,me,xe,$.width,$.height)}for(let $=0,X=Oe.length;$<X;$++)pe=Oe[$],je?G&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,oe,ge,pe):t.texImage2D(e.TEXTURE_2D,$,xe,oe,ge,pe);y.generateMipmaps=!1}else if(je){if(lt){const $=Ce(k);t.texStorage2D(e.TEXTURE_2D,me,xe,$.width,$.height)}G&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,ge,k)}else t.texImage2D(e.TEXTURE_2D,0,xe,oe,ge,k);p(y)&&h(J),be.__version=Q.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function ee(L,y,W){if(y.image.length!==6)return;const J=Ee(L,y),se=y.source;t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+W);const Q=o.get(se);if(se.version!==Q.__version||J===!0){t.activeTexture(e.TEXTURE0+W);const be=Lt.getPrimaries(Lt.workingColorSpace),de=y.colorSpace===Qn?null:Lt.getPrimaries(y.colorSpace),Le=y.colorSpace===Qn||be===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ne=y.isCompressedTexture||y.image[0].isCompressedTexture,k=y.image[0]&&y.image[0].isDataTexture,oe=[];for(let X=0;X<6;X++)!Ne&&!k?oe[X]=_(y.image[X],!0,i.maxCubemapSize):oe[X]=k?y.image[X].image:y.image[X],oe[X]=et(y,oe[X]);const ge=oe[0],xe=r.convert(y.format,y.colorSpace),pe=r.convert(y.type),Oe=v(y.internalFormat,xe,pe,y.colorSpace),je=y.isVideoTexture!==!0,lt=Q.__version===void 0||J===!0,G=se.dataReady;let me=A(y,ge);re(e.TEXTURE_CUBE_MAP,y);let $;if(Ne){je&&lt&&t.texStorage2D(e.TEXTURE_CUBE_MAP,me,Oe,ge.width,ge.height);for(let X=0;X<6;X++){$=oe[X].mipmaps;for(let fe=0;fe<$.length;fe++){const le=$[fe];y.format!==to?xe!==null?je?G&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe,0,0,le.width,le.height,xe,le.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe,Oe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe,0,0,le.width,le.height,xe,pe,le.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe,Oe,le.width,le.height,0,xe,pe,le.data)}}}else{if($=y.mipmaps,je&&lt){$.length>0&&me++;const X=Ce(oe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,me,Oe,X.width,X.height)}for(let X=0;X<6;X++)if(k){je?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,oe[X].width,oe[X].height,xe,pe,oe[X].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Oe,oe[X].width,oe[X].height,0,xe,pe,oe[X].data);for(let fe=0;fe<$.length;fe++){const Ge=$[fe].image[X].image;je?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe+1,0,0,Ge.width,Ge.height,xe,pe,Ge.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe+1,Oe,Ge.width,Ge.height,0,xe,pe,Ge.data)}}else{je?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,xe,pe,oe[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Oe,xe,pe,oe[X]);for(let fe=0;fe<$.length;fe++){const le=$[fe];je?G&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe+1,0,0,xe,pe,le.image[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe+1,Oe,xe,pe,le.image[X])}}}p(y)&&h(e.TEXTURE_CUBE_MAP),Q.__version=se.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function te(L,y,W,J,se,Q){const be=r.convert(W.format,W.colorSpace),de=r.convert(W.type),Le=v(W.internalFormat,be,de,W.colorSpace),Ne=o.get(y),k=o.get(W);if(k.__renderTarget=y,!Ne.__hasExternalTextures){const oe=Math.max(1,y.width>>Q),ge=Math.max(1,y.height>>Q);se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Le,oe,ge,y.depth,0,be,de,null):t.texImage2D(se,Q,Le,oe,ge,0,be,de,null)}t.bindFramebuffer(e.FRAMEBUFFER,L),ze(y)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,se,k.__webglTexture,0,ke(y)):(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,se,k.__webglTexture,Q),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ne(L,y,W){if(e.bindRenderbuffer(e.RENDERBUFFER,L),y.depthBuffer){const J=y.depthTexture,se=J&&J.isDepthTexture?J.type:null,Q=x(y.stencilBuffer,se),be=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=ke(y);ze(y)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de,Q,y.width,y.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,de,Q,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Q,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,be,e.RENDERBUFFER,L)}else{const J=y.textures;for(let se=0;se<J.length;se++){const Q=J[se],be=r.convert(Q.format,Q.colorSpace),de=r.convert(Q.type),Le=v(Q.internalFormat,be,de,Q.colorSpace),Ne=ke(y);W&&ze(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne,Le,y.width,y.height):ze(y)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne,Le,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Le,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(L,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=o.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),I(y.depthTexture,0);const se=J.__webglTexture,Q=ke(y);if(y.depthTexture.format===La)ze(y)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(y.depthTexture.format===mr)ze(y)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Z(L){const y=o.get(L),W=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){const se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",se)};J.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=J}if(L.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const J=L.texture.mipmaps;J&&J.length>0?ve(y.__webglFramebuffer[0],L):ve(y.__webglFramebuffer,L)}else if(W){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=e.createRenderbuffer(),ne(y.__webglDepthbuffer[J],L,!1);else{const se=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Q)}}else{const J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),ne(y.__webglDepthbuffer,L,!1);else{const se=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Q)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(L,y,W){const J=o.get(L);y!==void 0&&te(J.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&Z(L)}function He(L){const y=L.texture,W=o.get(L),J=o.get(y);L.addEventListener("dispose",E);const se=L.textures,Q=L.isWebGLCubeRenderTarget===!0,be=se.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=y.version,a.memory.textures++),Q){W.__webglFramebuffer=[];for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[de]=[];for(let Le=0;Le<y.mipmaps.length;Le++)W.__webglFramebuffer[de][Le]=e.createFramebuffer()}else W.__webglFramebuffer[de]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)W.__webglFramebuffer[de]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(be)for(let de=0,Le=se.length;de<Le;de++){const Ne=o.get(se[de]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=e.createTexture(),a.memory.textures++)}if(L.samples>0&&ze(L)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){const Le=se[de];W.__webglColorRenderbuffer[de]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[de]);const Ne=r.convert(Le.format,Le.colorSpace),k=r.convert(Le.type),oe=v(Le.internalFormat,Ne,k,Le.colorSpace,L.isXRRenderTarget===!0),ge=ke(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,oe,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,W.__webglColorRenderbuffer[de])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),ne(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Q){t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),re(e.TEXTURE_CUBE_MAP,y);for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0)for(let Le=0;Le<y.mipmaps.length;Le++)te(W.__webglFramebuffer[de][Le],L,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le);else te(W.__webglFramebuffer[de],L,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(y)&&h(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let de=0,Le=se.length;de<Le;de++){const Ne=se[de],k=o.get(Ne);t.bindTexture(e.TEXTURE_2D,k.__webglTexture),re(e.TEXTURE_2D,Ne),te(W.__webglFramebuffer,L,Ne,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,0),p(Ne)&&h(e.TEXTURE_2D)}t.unbindTexture()}else{let de=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(de,J.__webglTexture),re(de,y),y.mipmaps&&y.mipmaps.length>0)for(let Le=0;Le<y.mipmaps.length;Le++)te(W.__webglFramebuffer[Le],L,y,e.COLOR_ATTACHMENT0,de,Le);else te(W.__webglFramebuffer,L,y,e.COLOR_ATTACHMENT0,de,0);p(y)&&h(de),t.unbindTexture()}L.depthBuffer&&Z(L)}function Be(L){const y=L.textures;for(let W=0,J=y.length;W<J;W++){const se=y[W];if(p(se)){const Q=S(L),be=o.get(se).__webglTexture;t.bindTexture(Q,be),h(Q),t.unbindTexture()}}}const Pe=[],N=[];function Qe(L){if(L.samples>0){if(ze(L)===!1){const y=L.textures,W=L.width,J=L.height;let se=e.COLOR_BUFFER_BIT;const Q=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=o.get(L),de=y.length>1;if(de)for(let Ne=0;Ne<y.length;Ne++)t.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const Le=L.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ne=0;Ne<y.length;Ne++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=e.STENCIL_BUFFER_BIT)),de){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);const k=o.get(y[Ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0)}e.blitFramebuffer(0,0,W,J,0,0,W,J,se,e.NEAREST),c===!0&&(Pe.length=0,N.length=0,Pe.push(e.COLOR_ATTACHMENT0+Ne),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Pe.push(Q),N.push(Q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,N)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),de)for(let Ne=0;Ne<y.length;Ne++){t.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);const k=o.get(y[Ne]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,k,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const y=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function ke(L){return Math.min(i.maxSamples,L.samples)}function ze(L){const y=o.get(L);return L.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Se(L){const y=a.render.frame;d.get(L)!==y&&(d.set(L,y),L.update())}function et(L,y){const W=L.colorSpace,J=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==dn&&W!==Qn&&(Lt.getTransfer(W)===vt?(J!==to||se!==Ho)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function Ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(f.width=L.naturalWidth||L.width,f.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(f.width=L.displayWidth,f.height=L.displayHeight):(f.width=L.width,f.height=L.height),f}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=F,this.rebindTextures=ue,this.setupRenderTarget=He,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ze}function Kh(e,n){function t(o,i=Qn){let r;const a=Lt.getTransfer(i);if(o===Ho)return e.UNSIGNED_BYTE;if(o===Xc)return e.UNSIGNED_SHORT_4_4_4_4;if(o===Kc)return e.UNSIGNED_SHORT_5_5_5_1;if(o===Bf)return e.UNSIGNED_INT_5_9_9_9_REV;if(o===Gf)return e.BYTE;if(o===kf)return e.SHORT;if(o===_r)return e.UNSIGNED_SHORT;if(o===jc)return e.INT;if(o===Fi)return e.UNSIGNED_INT;if(o===Lo)return e.FLOAT;if(o===Rr)return e.HALF_FLOAT;if(o===Hf)return e.ALPHA;if(o===zf)return e.RGB;if(o===to)return e.RGBA;if(o===La)return e.DEPTH_COMPONENT;if(o===mr)return e.DEPTH_STENCIL;if(o===Vf)return e.RED;if(o===Yc)return e.RED_INTEGER;if(o===Wf)return e.RG;if(o===qc)return e.RG_INTEGER;if(o===$c)return e.RGBA_INTEGER;if(o===Dr||o===Ir||o===Nr||o===Or)if(a===vt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(o===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(o===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Ja||o===es||o===ts||o===ns)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(o===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===es)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===ts)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===ns)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===os||o===is||o===rs)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(o===os||o===is)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(o===rs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===as||o===ss||o===cs||o===ls||o===fs||o===us||o===ds||o===ps||o===hs||o===ms||o===gs||o===_s||o===vs||o===xs)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(o===as)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===ss)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===cs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===ls)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===fs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===us)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===ds)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===ps)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===hs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===ms)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===gs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===_s)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===vs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===xs)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===Fr||o===Ms||o===Ss)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(o===Fr)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===Ms)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Ss)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===Xf||o===Es||o===bs||o===Ts)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(o===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(o===Es)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===Ts)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Oi?e.UNSIGNED_INT_24_8:e[o]!==void 0?e[o]:null}return{convert:t}}const jh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yh=`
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

}`;class qh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,o){if(this.texture===null){const i=new vr,r=n.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==o.depthNear||t.depthFar!==o.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,o=new ro({vertexShader:jh,fragmentShader:Yh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new On(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $h extends ff{constructor(n,t){super();const o=this;let i=null,r=1,a=null,s="local-floor",c=1,f=null,d=null,l=null,u=null,m=null,g=null;const _=new qh,p=t.getContextAttributes();let h=null,S=null;const v=[],x=[],A=new Gt;let b=null;const E=new No;E.viewport=new jt;const R=new No;R.viewport=new jt;const M=[E,R],T=new uf;let w=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=v[K];return ee===void 0&&(ee=new Ur,v[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=v[K];return ee===void 0&&(ee=new Ur,v[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=v[K];return ee===void 0&&(ee=new Ur,v[K]=ee),ee.getHandSpace()};function U(K){const ee=x.indexOf(K.inputSource);if(ee===-1)return;const te=v[ee];te!==void 0&&(te.update(K.inputSource,K.frame,f||a),te.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",I);for(let K=0;K<v.length;K++){const ee=x[K];ee!==null&&(x[K]=null,v[K].disconnect(ee))}w=null,C=null,_.reset(),n.setRenderTarget(h),m=null,u=null,l=null,i=null,S=null,Ee.stop(),o.isPresenting=!1,n.setPixelRatio(b),n.setSize(A.width,A.height,!1),o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(K){f=K},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return l},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(h=n.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",D),i.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=n.getPixelRatio(),n.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ne=null,ve=null;p.depth&&(ve=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?mr:La,ne=p.stencil?Oi:Fi);const Z={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};l=new XRWebGLBinding(i,t),u=l.createProjectionLayer(Z),i.updateRenderState({layers:[u]}),n.setPixelRatio(1),n.setSize(u.textureWidth,u.textureHeight,!1),S=new ko(u.textureWidth,u.textureHeight,{format:to,type:Ho,depthTexture:new Fc(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:n.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new ko(m.framebufferWidth,m.framebufferHeight,{format:to,type:Ho,colorSpace:n.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await i.requestReferenceSpace(s),Ee.setContext(i),Ee.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I(K){for(let ee=0;ee<K.removed.length;ee++){const te=K.removed[ee],ne=x.indexOf(te);ne>=0&&(x[ne]=null,v[ne].disconnect(te))}for(let ee=0;ee<K.added.length;ee++){const te=K.added[ee];let ne=x.indexOf(te);if(ne===-1){for(let Z=0;Z<v.length;Z++)if(Z>=x.length){x.push(te),ne=Z;break}else if(x[Z]===null){x[Z]=te,ne=Z;break}if(ne===-1)break}const ve=v[ne];ve&&ve.connect(te)}}const O=new Me,B=new Me;function F(K,ee,te){O.setFromMatrixPosition(ee.matrixWorld),B.setFromMatrixPosition(te.matrixWorld);const ne=O.distanceTo(B),ve=ee.projectionMatrix.elements,Z=te.projectionMatrix.elements,ue=ve[14]/(ve[10]-1),He=ve[14]/(ve[10]+1),Be=(ve[9]+1)/ve[5],Pe=(ve[9]-1)/ve[5],N=(ve[8]-1)/ve[0],Qe=(Z[8]+1)/Z[0],ke=ue*N,ze=ue*Qe,Se=ne/(-N+Qe),et=Se*-N;if(ee.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(et),K.translateZ(Se),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ve[10]===-1)K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ce=ue+Se,L=He+Se,y=ke-et,W=ze+(ne-et),J=Be*He/L*Ce,se=Pe*He/L*Ce;K.projectionMatrix.makePerspective(y,W,J,se,Ce,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function j(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ee=K.near,te=K.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(te=_.depthFar)),T.near=R.near=E.near=ee,T.far=R.far=E.far=te,(w!==T.near||C!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),w=T.near,C=T.far),E.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,T.layers.mask=E.layers.mask|R.layers.mask;const ne=K.parent,ve=T.cameras;j(T,ne);for(let Z=0;Z<ve.length;Z++)j(ve[Z],ne);ve.length===2?F(T,E,R):T.projectionMatrix.copy(E.projectionMatrix),ie(K,T,ne)};function ie(K,ee,te){te===null?K.matrix.copy(ee.matrixWorld):(K.matrix.copy(te.matrixWorld),K.matrix.invert(),K.matrix.multiply(ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=df*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let ae=null;function re(K,ee){if(d=ee.getViewerPose(f||a),g=ee,d!==null){const te=d.views;m!==null&&(n.setRenderTargetFramebuffer(S,m.framebuffer),n.setRenderTarget(S));let ne=!1;te.length!==T.cameras.length&&(T.cameras.length=0,ne=!0);for(let ue=0;ue<te.length;ue++){const He=te[ue];let Be=null;if(m!==null)Be=m.getViewport(He);else{const N=l.getViewSubImage(u,He);Be=N.viewport,ue===0&&(n.setRenderTargetTextures(S,N.colorTexture,N.depthStencilTexture),n.setRenderTarget(S))}let Pe=M[ue];Pe===void 0&&(Pe=new No,Pe.layers.enable(ue),Pe.viewport=new jt,M[ue]=Pe),Pe.matrix.fromArray(He.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(He.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Be.x,Be.y,Be.width,Be.height),ue===0&&(T.matrix.copy(Pe.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ne===!0&&T.cameras.push(Pe)}const ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&l){const ue=l.getDepthInformation(te[0]);ue&&ue.isValid&&ue.texture&&_.init(n,ue,i.renderState)}}for(let te=0;te<v.length;te++){const ne=x[te],ve=v[te];ne!==null&&ve!==void 0&&ve.update(ne,ee,f||a)}ae&&ae(K,ee),ee.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Ee=new vl;Ee.setAnimationLoop(re),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}}const Mo=new Da,Zh=new un;function Qh(e,n){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function o(p,h){h.color.getRGB(p.fogColor.value,Qc(e)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function i(p,h,S,v,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),l(p,h)):h.isMeshPhongMaterial?(r(p,h),d(p,h)):h.isMeshStandardMaterial?(r(p,h),u(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&s(p,h)):h.isPointsMaterial?c(p,h,S,v):h.isSpriteMaterial?f(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===fn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===fn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const S=n.get(h),v=S.envMap,x=S.envMapRotation;v&&(p.envMap.value=v,Mo.copy(x),Mo.x*=-1,Mo.y*=-1,Mo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mo.y*=-1,Mo.z*=-1),p.envMapRotation.value.setFromMatrix4(Zh.makeRotationFromEuler(Mo)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function s(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,S,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*S,p.scale.value=v*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function f(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function l(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function u(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,S){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===fn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const S=n.get(h).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:i}}function Jh(e,n,t,o){let i={},r={},a=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){const x=v.program;o.uniformBlockBinding(S,x)}function f(S,v){let x=i[S.id];x===void 0&&(g(S),x=d(S),i[S.id]=x,S.addEventListener("dispose",p));const A=v.program;o.updateUBOMapping(S,A);const b=n.render.frame;r[S.id]!==b&&(u(S),r[S.id]=b)}function d(S){const v=l();S.__bindingPointIndex=v;const x=e.createBuffer(),A=S.__size,b=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,A,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,x),x}function l(){for(let S=0;S<s;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const v=i[S.id],x=S.uniforms,A=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let b=0,E=x.length;b<E;b++){const R=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,T=R.length;M<T;M++){const w=R[M];if(m(w,b,M,A)===!0){const C=w.__offset,U=Array.isArray(w.value)?w.value:[w.value];let D=0;for(let I=0;I<U.length;I++){const O=U[I],B=_(O);typeof O=="number"||typeof O=="boolean"?(w.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,C+D,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=0,w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=0,w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=0):(O.toArray(w.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,C,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(S,v,x,A){const b=S.value,E=v+"_"+x;if(A[E]===void 0)return typeof b=="number"||typeof b=="boolean"?A[E]=b:A[E]=b.clone(),!0;{const R=A[E];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[E]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(S){const v=S.uniforms;let x=0;const A=16;for(let E=0,R=v.length;E<R;E++){const M=Array.isArray(v[E])?v[E]:[v[E]];for(let T=0,w=M.length;T<w;T++){const C=M[T],U=Array.isArray(C.value)?C.value:[C.value];for(let D=0,I=U.length;D<I;D++){const O=U[D],B=_(O),F=x%A,j=F%B.boundary,ie=F+j;x+=j,ie!==0&&A-ie<B.storage&&(x+=A-ie),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=B.storage}}}const b=x%A;return b>0&&(x+=A-b),S.__size=x,S.__cache={},this}function _(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function p(S){const v=S.target;v.removeEventListener("dispose",p);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),e.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function h(){for(const S in i)e.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:c,update:f,dispose:h}}class em{constructor(n={}){const{canvas:t=of(),context:o=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:u=!1}=n;this.isWebGLRenderer=!0;let m;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=o.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=io;let b=0,E=0,R=null,M=-1,T=null;const w=new jt,C=new jt;let U=null;const D=new ye(0);let I=0,O=t.width,B=t.height,F=1,j=null,ie=null;const ae=new jt(0,0,O,B),re=new jt(0,0,O,B);let Ee=!1;const K=new Oc;let ee=!1,te=!1;const ne=new un,ve=new un,Z=new Me,ue=new jt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Pe(){return R===null?F:1}let N=o;function Qe(P,H){return t.getContext(P,H)}try{const P={alpha:!0,depth:i,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rf}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",le,!1),N===null){const H="webgl2";if(N=Qe(H,P),N===null)throw Qe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ke,ze,Se,et,Ce,L,y,W,J,se,Q,be,de,Le,Ne,k,oe,ge,xe,pe,Oe,je,lt,G;function me(){ke=new f1(N),ke.init(),je=new Kh(N,ke),ze=new o1(N,ke,n,je),Se=new Wh(N,ke),ze.reverseDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),et=new p1(N),Ce=new Lh,L=new Xh(N,ke,Se,Ce,ze,je,et),y=new r1(x),W=new l1(x),J=new xd(N),lt=new t1(N,J),se=new u1(N,J,et,lt),Q=new m1(N,se,J,et),xe=new h1(N,ze,L),k=new i1(Ce),be=new Ph(x,y,W,ke,ze,lt,k),de=new Qh(x,Ce),Le=new Dh,Ne=new Gh(ke),ge=new e1(x,y,W,Se,Q,m,c),oe=new zh(x,Q,ze),G=new Jh(N,et,ze,Se),pe=new n1(N,ke,et),Oe=new d1(N,ke,et),et.programs=be.programs,x.capabilities=ze,x.extensions=ke,x.properties=Ce,x.renderLists=Le,x.shadowMap=oe,x.state=Se,x.info=et}me();const $=new $h(x,N);this.xr=$,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=ke.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ke.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(O,B,!1))},this.getSize=function(P){return P.set(O,B)},this.setSize=function(P,H,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,B=H,t.width=Math.floor(P*F),t.height=Math.floor(H*F),Y===!0&&(t.style.width=P+"px",t.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(O*F,B*F).floor()},this.setDrawingBufferSize=function(P,H,Y){O=P,B=H,F=Y,t.width=Math.floor(P*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(ae)},this.setViewport=function(P,H,Y,q){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,H,Y,q),Se.viewport(w.copy(ae).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,H,Y,q){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,H,Y,q),Se.scissor(C.copy(re).multiplyScalar(F).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(P){Se.setScissorTest(Ee=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){ie=P},this.getClearColor=function(P){return P.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,Y=!0){let q=0;if(P){let z=!1;if(R!==null){const ce=R.texture.format;z=ce===$c||ce===qc||ce===Yc}if(z){const ce=R.texture.type,_e=ce===Ho||ce===Fi||ce===_r||ce===Oi||ce===Xc||ce===Kc,Te=ge.getClearColor(),we=ge.getClearAlpha(),Ke=Te.r,Ve=Te.g,De=Te.b;_e?(g[0]=Ke,g[1]=Ve,g[2]=De,g[3]=we,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Ke,_[1]=Ve,_[2]=De,_[3]=we,N.clearBufferiv(N.COLOR,0,_))}else q|=N.COLOR_BUFFER_BIT}H&&(q|=N.DEPTH_BUFFER_BIT),Y&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",le,!1),ge.dispose(),Le.dispose(),Ne.dispose(),Ce.dispose(),y.dispose(),W.dispose(),Q.dispose(),lt.dispose(),G.dispose(),be.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ka),$.removeEventListener("sessionend",ja),_o.stop()};function X(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=et.autoReset,H=oe.enabled,Y=oe.autoUpdate,q=oe.needsUpdate,z=oe.type;me(),et.autoReset=P,oe.enabled=H,oe.autoUpdate=Y,oe.needsUpdate=q,oe.type=z}function le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ge(P){const H=P.target;H.removeEventListener("dispose",Ge),mt(H)}function mt(P){Wt(P),Ce.remove(P)}function Wt(P){const H=Ce.get(P).programs;H!==void 0&&(H.forEach(function(Y){be.releaseProgram(Y)}),P.isShaderMaterial&&be.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,Y,q,z,ce){H===null&&(H=He);const _e=z.isMesh&&z.matrixWorld.determinant()<0,Te=Zl(P,H,Y,q,z);Se.setMaterial(q,_e);let we=Y.index,Ke=1;if(q.wireframe===!0){if(we=se.getWireframeAttribute(Y),we===void 0)return;Ke=2}const Ve=Y.drawRange,De=Y.attributes.position;let nt=Ve.start*Ke,st=(Ve.start+Ve.count)*Ke;ce!==null&&(nt=Math.max(nt,ce.start*Ke),st=Math.min(st,(ce.start+ce.count)*Ke)),we!==null?(nt=Math.max(nt,0),st=Math.min(st,we.count)):De!=null&&(nt=Math.max(nt,0),st=Math.min(st,De.count));const Nt=st-nt;if(Nt<0||Nt===1/0)return;lt.setup(z,q,Te,Y,we);let yt,ot=pe;if(we!==null&&(yt=J.get(we),ot=Oe,ot.setIndex(yt)),z.isMesh)q.wireframe===!0?(Se.setLineWidth(q.wireframeLinewidth*Pe()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(z.isLine){let Ie=q.linewidth;Ie===void 0&&(Ie=1),Se.setLineWidth(Ie*Pe()),z.isLineSegments?ot.setMode(N.LINES):z.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else z.isPoints?ot.setMode(N.POINTS):z.isSprite&&ot.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))ot.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ie=z._multiDrawStarts,zt=z._multiDrawCounts,ct=z._multiDrawCount,An=we?J.get(we).bytesPerElement:1,Wo=Ce.get(q).currentProgram.getUniforms();for(let rn=0;rn<ct;rn++)Wo.setValue(N,"_gl_DrawID",rn),ot.render(Ie[rn]/An,zt[rn])}else if(z.isInstancedMesh)ot.renderInstances(nt,Nt,z.count);else if(Y.isInstancedBufferGeometry){const Ie=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,zt=Math.min(Y.instanceCount,Ie);ot.renderInstances(nt,Nt,zt)}else ot.render(nt,Nt)};function ft(P,H,Y){P.transparent===!0&&P.side===Mt&&P.forceSinglePass===!1?(P.side=fn,P.needsUpdate=!0,Wi(P,H,Y),P.side=si,P.needsUpdate=!0,Wi(P,H,Y),P.side=Mt):Wi(P,H,Y)}this.compile=function(P,H,Y=null){Y===null&&(Y=P),h=Ne.get(Y),h.init(H),v.push(h),Y.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),P!==Y&&P.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();const q=new Set;return P.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ce=z.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){const Te=ce[_e];ft(Te,Y,z),q.add(Te)}else ft(ce,Y,z),q.add(ce)}),h=v.pop(),q},this.compileAsync=function(P,H,Y=null){const q=this.compile(P,H,Y);return new Promise(z=>{function ce(){if(q.forEach(function(_e){Ce.get(_e).currentProgram.isReady()&&q.delete(_e)}),q.size===0){z(P);return}setTimeout(ce,10)}ke.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Tn=null;function Wn(P){Tn&&Tn(P)}function Ka(){_o.stop()}function ja(){_o.start()}const _o=new vl;_o.setAnimationLoop(Wn),typeof self<"u"&&_o.setContext(self),this.setAnimationLoop=function(P){Tn=P,$.setAnimationLoop(P),P===null?_o.stop():_o.start()},$.addEventListener("sessionstart",Ka),$.addEventListener("sessionend",ja),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(H),H=$.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,H,R),h=Ne.get(P,v.length),h.init(H),v.push(h),ve.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K.setFromProjectionMatrix(ve),te=this.localClippingEnabled,ee=k.init(this.clippingPlanes,te),p=Le.get(P,S.length),p.init(),S.push(p),$.enabled===!0&&$.isPresenting===!0){const ce=x.xr.getDepthSensingMesh();ce!==null&&Pr(ce,H,-1/0,x.sortObjects)}Pr(P,H,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(j,ie),Be=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Be&&ge.addToRenderList(p,P),this.info.render.frame++,ee===!0&&k.beginShadows();const Y=h.state.shadowsArray;oe.render(Y,P,H),ee===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,z=p.transmissive;if(h.setupLights(),H.isArrayCamera){const ce=H.cameras;if(z.length>0)for(let _e=0,Te=ce.length;_e<Te;_e++){const we=ce[_e];qa(q,z,P,we)}Be&&ge.render(P);for(let _e=0,Te=ce.length;_e<Te;_e++){const we=ce[_e];Ya(p,P,we,we.viewport)}}else z.length>0&&qa(q,z,P,H),Be&&ge.render(P),Ya(p,P,H);R!==null&&E===0&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(x,P,H),lt.resetDefaultState(),M=-1,T=null,v.pop(),v.length>0?(h=v[v.length-1],ee===!0&&k.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function Pr(P,H,Y,q){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)h.pushLight(P),P.castShadow&&h.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||K.intersectsSprite(P)){q&&ue.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ve);const _e=Q.update(P),Te=P.material;Te.visible&&p.push(P,_e,Te,Y,ue.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||K.intersectsObject(P))){const _e=Q.update(P),Te=P.material;if(q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ue.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ue.copy(_e.boundingSphere.center)),ue.applyMatrix4(P.matrixWorld).applyMatrix4(ve)),Array.isArray(Te)){const we=_e.groups;for(let Ke=0,Ve=we.length;Ke<Ve;Ke++){const De=we[Ke],nt=Te[De.materialIndex];nt&&nt.visible&&p.push(P,_e,nt,Y,ue.z,De)}}else Te.visible&&p.push(P,_e,Te,Y,ue.z,null)}}const ce=P.children;for(let _e=0,Te=ce.length;_e<Te;_e++)Pr(ce[_e],H,Y,q)}function Ya(P,H,Y,q){const z=P.opaque,ce=P.transmissive,_e=P.transparent;h.setupLightsView(Y),ee===!0&&k.setGlobalState(x.clippingPlanes,Y),q&&Se.viewport(w.copy(q)),z.length>0&&Vi(z,H,Y),ce.length>0&&Vi(ce,H,Y),_e.length>0&&Vi(_e,H,Y),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function qa(P,H,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new ko(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Rr:Ho,minFilter:Po,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));const ce=h.state.transmissionRenderTarget[q.id],_e=q.viewport||w;ce.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const Te=x.getRenderTarget();x.setRenderTarget(ce),x.getClearColor(D),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Be&&ge.render(Y);const we=x.toneMapping;x.toneMapping=mo;const Ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),ee===!0&&k.setGlobalState(x.clippingPlanes,q),Vi(P,Y,q),L.updateMultisampleRenderTarget(ce),L.updateRenderTargetMipmap(ce),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let De=0,nt=H.length;De<nt;De++){const st=H[De],Nt=st.object,yt=st.geometry,ot=st.material,Ie=st.group;if(ot.side===Mt&&Nt.layers.test(q.layers)){const zt=ot.side;ot.side=fn,ot.needsUpdate=!0,$a(Nt,Y,q,yt,ot,Ie),ot.side=zt,ot.needsUpdate=!0,Ve=!0}}Ve===!0&&(L.updateMultisampleRenderTarget(ce),L.updateRenderTargetMipmap(ce))}x.setRenderTarget(Te),x.setClearColor(D,I),Ke!==void 0&&(q.viewport=Ke),x.toneMapping=we}function Vi(P,H,Y){const q=H.isScene===!0?H.overrideMaterial:null;for(let z=0,ce=P.length;z<ce;z++){const _e=P[z],Te=_e.object,we=_e.geometry,Ke=_e.group;let Ve=_e.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),Te.layers.test(Y.layers)&&$a(Te,H,Y,we,Ve,Ke)}}function $a(P,H,Y,q,z,ce){P.onBeforeRender(x,H,Y,q,z,ce),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),z.onBeforeRender(x,H,Y,q,P,ce),z.transparent===!0&&z.side===Mt&&z.forceSinglePass===!1?(z.side=fn,z.needsUpdate=!0,x.renderBufferDirect(Y,H,q,z,P,ce),z.side=si,z.needsUpdate=!0,x.renderBufferDirect(Y,H,q,z,P,ce),z.side=Mt):x.renderBufferDirect(Y,H,q,z,P,ce),P.onAfterRender(x,H,Y,q,z,ce)}function Wi(P,H,Y){H.isScene!==!0&&(H=He);const q=Ce.get(P),z=h.state.lights,ce=h.state.shadowsArray,_e=z.state.version,Te=be.getParameters(P,z.state,ce,H,Y),we=be.getProgramCacheKey(Te);let Ke=q.programs;q.environment=P.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(P.isMeshStandardMaterial?W:y).get(P.envMap||q.environment),q.envMapRotation=q.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",Ge),Ke=new Map,q.programs=Ke);let Ve=Ke.get(we);if(Ve!==void 0){if(q.currentProgram===Ve&&q.lightsStateVersion===_e)return Qa(P,Te),Ve}else Te.uniforms=be.getUniforms(P),P.onBeforeCompile(Te,x),Ve=be.acquireProgram(Te,we),Ke.set(we,Ve),q.uniforms=Te.uniforms;const De=q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(De.clippingPlanes=k.uniform),Qa(P,Te),q.needsLights=Jl(P),q.lightsStateVersion=_e,q.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.lightProbe.value=z.state.probe,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.directionalShadowMap.value=z.state.directionalShadowMap,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotShadowMap.value=z.state.spotShadowMap,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMap.value=z.state.pointShadowMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Ve,q.uniformsList=null,Ve}function Za(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=sr.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Qa(P,H){const Y=Ce.get(P);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Zl(P,H,Y,q,z){H.isScene!==!0&&(H=He),L.resetTextureUnits();const ce=H.fog,_e=q.isMeshStandardMaterial?H.environment:null,Te=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:dn,we=(q.isMeshStandardMaterial?W:y).get(q.envMap||_e),Ke=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ve=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!Y.morphAttributes.position,nt=!!Y.morphAttributes.normal,st=!!Y.morphAttributes.color;let Nt=mo;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Nt=x.toneMapping);const yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ot=yt!==void 0?yt.length:0,Ie=Ce.get(q),zt=h.state.lights;if(ee===!0&&(te===!0||P!==T)){const Zt=P===T&&q.id===M;k.setState(q,P,Zt)}let ct=!1;q.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==zt.state.version||Ie.outputColorSpace!==Te||z.isBatchedMesh&&Ie.batching===!1||!z.isBatchedMesh&&Ie.batching===!0||z.isBatchedMesh&&Ie.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ie.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ie.instancing===!1||!z.isInstancedMesh&&Ie.instancing===!0||z.isSkinnedMesh&&Ie.skinning===!1||!z.isSkinnedMesh&&Ie.skinning===!0||z.isInstancedMesh&&Ie.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ie.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ie.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ie.instancingMorph===!1&&z.morphTexture!==null||Ie.envMap!==we||q.fog===!0&&Ie.fog!==ce||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==k.numPlanes||Ie.numIntersection!==k.numIntersection)||Ie.vertexAlphas!==Ke||Ie.vertexTangents!==Ve||Ie.morphTargets!==De||Ie.morphNormals!==nt||Ie.morphColors!==st||Ie.toneMapping!==Nt||Ie.morphTargetsCount!==ot)&&(ct=!0):(ct=!0,Ie.__version=q.version);let An=Ie.currentProgram;ct===!0&&(An=Wi(q,H,z));let Wo=!1,rn=!1,gi=!1;const Et=An.getUniforms(),pn=Ie.uniforms;if(Se.useProgram(An.program)&&(Wo=!0,rn=!0,gi=!0),q.id!==M&&(M=q.id,rn=!0),Wo||T!==P){Se.buffers.depth.getReversed()?(ne.copy(P.projectionMatrix),af(ne),sf(ne),Et.setValue(N,"projectionMatrix",ne)):Et.setValue(N,"projectionMatrix",P.projectionMatrix),Et.setValue(N,"viewMatrix",P.matrixWorldInverse);const Jt=Et.map.cameraPosition;Jt!==void 0&&Jt.setValue(N,Z.setFromMatrixPosition(P.matrixWorld)),ze.logarithmicDepthBuffer&&Et.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Et.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,rn=!0,gi=!0)}if(z.isSkinnedMesh){Et.setOptional(N,z,"bindMatrix"),Et.setOptional(N,z,"bindMatrixInverse");const Zt=z.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Et.setValue(N,"boneTexture",Zt.boneTexture,L))}z.isBatchedMesh&&(Et.setOptional(N,z,"batchingTexture"),Et.setValue(N,"batchingTexture",z._matricesTexture,L),Et.setOptional(N,z,"batchingIdTexture"),Et.setValue(N,"batchingIdTexture",z._indirectTexture,L),Et.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Et.setValue(N,"batchingColorTexture",z._colorsTexture,L));const hn=Y.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&xe.update(z,Y,An),(rn||Ie.receiveShadow!==z.receiveShadow)&&(Ie.receiveShadow=z.receiveShadow,Et.setValue(N,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(pn.envMap.value=we,pn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(pn.envMapIntensity.value=H.environmentIntensity),rn&&(Et.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&Ql(pn,gi),ce&&q.fog===!0&&de.refreshFogUniforms(pn,ce),de.refreshMaterialUniforms(pn,q,F,B,h.state.transmissionRenderTarget[P.id]),sr.upload(N,Za(Ie),pn,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(sr.upload(N,Za(Ie),pn,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Et.setValue(N,"center",z.center),Et.setValue(N,"modelViewMatrix",z.modelViewMatrix),Et.setValue(N,"normalMatrix",z.normalMatrix),Et.setValue(N,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Zt=q.uniformsGroups;for(let Jt=0,Lr=Zt.length;Jt<Lr;Jt++){const vo=Zt[Jt];G.update(vo,An),G.bind(vo,An)}}return An}function Ql(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Jl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,H,Y){const q=Ce.get(P);q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ce.get(P.texture).__webglTexture=H,Ce.get(P.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){const Y=Ce.get(P);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const ef=N.createFramebuffer();this.setRenderTarget=function(P,H=0,Y=0){R=P,b=H,E=Y;let q=!0,z=null,ce=!1,_e=!1;if(P){const we=Ce.get(P);if(we.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(we.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(we.__hasExternalTextures)L.rebindTextures(P,Ce.get(P.texture).__webglTexture,Ce.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const De=P.depthTexture;if(we.__boundDepthTexture!==De){if(De!==null&&Ce.has(De)&&(P.width!==De.image.width||P.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const Ke=P.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(_e=!0);const Ve=Ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?z=Ve[H][Y]:z=Ve[H],ce=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?z=Ce.get(P).__webglMultisampledFramebuffer:Array.isArray(Ve)?z=Ve[Y]:z=Ve,w.copy(P.viewport),C.copy(P.scissor),U=P.scissorTest}else w.copy(ae).multiplyScalar(F).floor(),C.copy(re).multiplyScalar(F).floor(),U=Ee;if(Y!==0&&(z=ef),Se.bindFramebuffer(N.FRAMEBUFFER,z)&&q&&Se.drawBuffers(P,z),Se.viewport(w),Se.scissor(C),Se.setScissorTest(U),ce){const we=Ce.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,we.__webglTexture,Y)}else if(_e){const we=Ce.get(P.texture),Ke=H;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.__webglTexture,Y,Ke)}else if(P!==null&&Y!==0){const we=Ce.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(P,H,Y,q,z,ce,_e){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){Se.bindFramebuffer(N.FRAMEBUFFER,Te);try{const we=P.texture,Ke=we.format,Ve=we.type;if(!ze.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-q&&Y>=0&&Y<=P.height-z&&N.readPixels(H,Y,q,z,je.convert(Ke),je.convert(Ve),ce)}finally{const we=R!==null?Ce.get(R).__webglFramebuffer:null;Se.bindFramebuffer(N.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(P,H,Y,q,z,ce,_e){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te)if(H>=0&&H<=P.width-q&&Y>=0&&Y<=P.height-z){Se.bindFramebuffer(N.FRAMEBUFFER,Te);const we=P.texture,Ke=we.format,Ve=we.type;if(!ze.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const De=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,De),N.bufferData(N.PIXEL_PACK_BUFFER,ce.byteLength,N.STREAM_READ),N.readPixels(H,Y,q,z,je.convert(Ke),je.convert(Ve),0);const nt=R!==null?Ce.get(R).__webglFramebuffer:null;Se.bindFramebuffer(N.FRAMEBUFFER,nt);const st=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cf(N,st,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,De),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ce),N.deleteBuffer(De),N.deleteSync(st),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,Y=0){const q=Math.pow(2,-Y),z=Math.floor(P.image.width*q),ce=Math.floor(P.image.height*q),_e=H!==null?H.x:0,Te=H!==null?H.y:0;L.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,_e,Te,z,ce),Se.unbindTexture()};const tf=N.createFramebuffer(),nf=N.createFramebuffer();this.copyTextureToTexture=function(P,H,Y=null,q=null,z=0,ce=null){ce===null&&(z!==0?(nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=z,z=0):ce=0);let _e,Te,we,Ke,Ve,De,nt,st,Nt;const yt=P.isCompressedTexture?P.mipmaps[ce]:P.image;if(Y!==null)_e=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Ke=Y.min.x,Ve=Y.min.y,De=Y.isBox3?Y.min.z:0;else{const hn=Math.pow(2,-z);_e=Math.floor(yt.width*hn),Te=Math.floor(yt.height*hn),P.isDataArrayTexture?we=yt.depth:P.isData3DTexture?we=Math.floor(yt.depth*hn):we=1,Ke=0,Ve=0,De=0}q!==null?(nt=q.x,st=q.y,Nt=q.z):(nt=0,st=0,Nt=0);const ot=je.convert(H.format),Ie=je.convert(H.type);let zt;H.isData3DTexture?(L.setTexture3D(H,0),zt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),zt=N.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),zt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const ct=N.getParameter(N.UNPACK_ROW_LENGTH),An=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Wo=N.getParameter(N.UNPACK_SKIP_PIXELS),rn=N.getParameter(N.UNPACK_SKIP_ROWS),gi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ke),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),N.pixelStorei(N.UNPACK_SKIP_IMAGES,De);const Et=P.isDataArrayTexture||P.isData3DTexture,pn=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){const hn=Ce.get(P),Zt=Ce.get(H),Jt=Ce.get(hn.__renderTarget),Lr=Ce.get(Zt.__renderTarget);Se.bindFramebuffer(N.READ_FRAMEBUFFER,Jt.__webglFramebuffer),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,Lr.__webglFramebuffer);for(let vo=0;vo<we;vo++)Et&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(P).__webglTexture,z,De+vo),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,ce,Nt+vo)),N.blitFramebuffer(Ke,Ve,_e,Te,nt,st,_e,Te,N.DEPTH_BUFFER_BIT,N.NEAREST);Se.bindFramebuffer(N.READ_FRAMEBUFFER,null),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||P.isRenderTargetTexture||Ce.has(P)){const hn=Ce.get(P),Zt=Ce.get(H);Se.bindFramebuffer(N.READ_FRAMEBUFFER,tf),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,nf);for(let Jt=0;Jt<we;Jt++)Et?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,hn.__webglTexture,z,De+Jt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,hn.__webglTexture,z),pn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zt.__webglTexture,ce,Nt+Jt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Zt.__webglTexture,ce),z!==0?N.blitFramebuffer(Ke,Ve,_e,Te,nt,st,_e,Te,N.COLOR_BUFFER_BIT,N.NEAREST):pn?N.copyTexSubImage3D(zt,ce,nt,st,Nt+Jt,Ke,Ve,_e,Te):N.copyTexSubImage2D(zt,ce,nt,st,Ke,Ve,_e,Te);Se.bindFramebuffer(N.READ_FRAMEBUFFER,null),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else pn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(zt,ce,nt,st,Nt,_e,Te,we,ot,Ie,yt.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(zt,ce,nt,st,Nt,_e,Te,we,ot,yt.data):N.texSubImage3D(zt,ce,nt,st,Nt,_e,Te,we,ot,Ie,yt):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ce,nt,st,_e,Te,ot,Ie,yt.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ce,nt,st,yt.width,yt.height,ot,yt.data):N.texSubImage2D(N.TEXTURE_2D,ce,nt,st,_e,Te,ot,Ie,yt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,An),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wo),N.pixelStorei(N.UNPACK_SKIP_ROWS,rn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,gi),ce===0&&H.generateMipmaps&&N.generateMipmap(zt),Se.unbindTexture()},this.copyTextureToTexture3D=function(P,H,Y=null,q=null,z=0){return nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,H,Y,q,z)},this.initRenderTarget=function(P){Ce.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),Se.unbindTexture()},this.resetState=function(){b=0,E=0,R=null,Se.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lf}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(n),t.unpackColorSpace=Lt._getUnpackColorSpace()}}const bl={roof:.63,palm:.78,gravel:.65,grass:.49,cement:.37,asphalt:.57};function tm(e){const n=new DataView(e),t=[];let o=0;for(let i=0;i<2*Object.keys(bl).length;i++){const r=n.getUint32(o,!0);if(o+=4,r<12||r>e.byteLength-o||n.getUint32(o+8)!==1464156752)throw Error("Data WebP rusak");t.push(new Blob([new Uint8Array(e,o,r)],{type:"image/webp"})),o+=r}if(o!==e.byteLength)throw Error("Versi material berbeda");return t}async function nm(e){const n=URL.createObjectURL(e);try{const t=await new yr().loadAsync(n);return t.colorSpace=Qn,t.wrapS=t.wrapT=ci,t.anisotropy=2,t}finally{URL.revokeObjectURL(n)}}async function om(e,n,t){const o=new AbortController,i=setTimeout(()=>o.abort(),9e3);try{const r=await fetch(new URL(""+new URL("materials-B2FhRNUm.bin",import.meta.url).href,import.meta.url),{signal:o.signal});if(!r.ok)throw Error(String(r.status));const a=await Promise.all(tm(await r.arrayBuffer()).map(nm));let s=0;for(const[f,d]of Object.entries(bl)){const l=e[f],u=l.isMeshStandardMaterial?l:new Vo({map:l.map,side:l.side,vertexColors:!0,metalness:0,color:l.color});if(u!==l){e[f]=u;for(const[m]of n)m.material===l&&(m.material=u);l.dispose()}u.normalMap=a[s++],u.normalScale.setScalar(d),u.roughnessMap=u.aoMap=a[s++],u.aoMapIntensity=.58,u.needsUpdate=!0}t.dataset.pbr=String(s/2);let c=-1;return f=>{if(c!==f){c=f;for(const d of["gravel","grass","roof","cement","palm"]){const l=d==="gravel"?.27:d==="roof"?.1:.16;e[d].color.setScalar(1-f*l),e[d].roughness=1-f*(d==="roof"?.31:.19)}}}}catch(r){t.dataset.pbr="fallback",console.warn("Menggunakan material dasar.",r)}finally{clearTimeout(i)}}function im(e,n,t){const o=e-Ae(n),i=[];for(let r=0;r<6;r++){const a=n*3.93+r*2.39996,s=n+(r%2?-1:1)*(.145+.061*r),c=Ae(s)+o+.135*Math.sin(a);Dt(c,s)<=.65||tl(c,s)||wt(c,s,.18)||i.push([c,rt(c,s)-.024,s,a,t*(.49+.18*Math.cos(a)),1+(r>>1)])}return i}function rm(e,n){const t=new Map,o=[];for(const f of e.children)!f.isMesh||!f.userData.range||(f.layers.enable(1),t.has(f.geometry)||t.set(f.geometry,[]),t.get(f.geometry).push(f));let i=0,r=0;for(const[f,d]of t){if(d.length<2)continue;const l=[];for(const m of d){if(m.updateMatrix(),l.push({world:m.matrix.clone(),range:m.userData.range,min:0}),f.name==="grass_clump")for(const[g,_,p,h,S,v]of im(m.position.x,m.position.z,m.scale.x)){const x=new un().makeRotationY(h).scale(new Me(S,S,S)).setPosition(g,_,p);l.push({world:x,range:18,min:v}),r++}e.remove(m)}const u=new Na(f,d[0].material,l.length);u.name=d[0].name,u.instanceMatrix.setUsage(vu),u.receiveShadow=!0,u.layers.enable(1),e.add(u),o.push({mesh:u,entries:l}),i+=l.length}n.dataset.instances=String(i),n.dataset.batches=String(o.length),n.dataset.shoots=String(r);let a=1/0,s=0,c="";return(f,d,l)=>{if(d===c&&(a-f.x)**2+(s-f.z)**2<.49)return;a=f.x,s=f.z,c=d;const u=d==="Tinggi"?3:d==="Sedang"?2:1;let m=0;for(const{mesh:g,entries:_}of o){let p=0,h=1/0;for(const{world:S,range:v,min:x}of _){if(x>u)continue;const A=S.elements,b=(A[12]-a)**2+(A[14]-s)**2;b>(v*l)**2||(h=Math.min(h,b),g.setMatrixAt(p++,S))}g.visible=p>0,g.count=p,m+=p,p&&(g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),g.boundingSphere.radius+=.3,g.castShadow=h<(d==="Tinggi"?36:19)**2)}n.dataset.activeInstances=String(m)}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var cn=Uint8Array,ei=Uint16Array,am=Int32Array,Tl=new cn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Al=new cn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),sm=new cn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Rl=function(e,n){for(var t=new ei(31),o=0;o<31;++o)t[o]=n+=1<<e[o-1];for(var i=new am(t[30]),o=1;o<30;++o)for(var r=t[o];r<t[o+1];++r)i[r]=r-t[o]<<5|o;return{b:t,r:i}},wl=Rl(Tl,2),yl=wl.b,cm=wl.r;yl[28]=258,cm[258]=28;var lm=Rl(Al,0),fm=lm.b,xa=new ei(32768);for(var St=0;St<32768;++St){var ao=(St&43690)>>1|(St&21845)<<1;ao=(ao&52428)>>2|(ao&13107)<<2,ao=(ao&61680)>>4|(ao&3855)<<4,xa[St]=((ao&65280)>>8|(ao&255)<<8)>>1}var Ui=(function(e,n,t){for(var o=e.length,i=0,r=new ei(n);i<o;++i)e[i]&&++r[e[i]-1];var a=new ei(n);for(i=1;i<n;++i)a[i]=a[i-1]+r[i-1]<<1;var s;if(t){s=new ei(1<<n);var c=15-n;for(i=0;i<o;++i)if(e[i])for(var f=i<<4|e[i],d=n-e[i],l=a[e[i]-1]++<<d,u=l|(1<<d)-1;l<=u;++l)s[xa[l]>>c]=f}else for(s=new ei(o),i=0;i<o;++i)e[i]&&(s[i]=xa[a[e[i]-1]++]>>15-e[i]);return s}),zi=new cn(288);for(var St=0;St<144;++St)zi[St]=8;for(var St=144;St<256;++St)zi[St]=9;for(var St=256;St<280;++St)zi[St]=7;for(var St=280;St<288;++St)zi[St]=8;var Cl=new cn(32);for(var St=0;St<32;++St)Cl[St]=5;var um=Ui(zi,9,1),dm=Ui(Cl,5,1),jr=function(e){for(var n=e[0],t=1;t<e.length;++t)e[t]>n&&(n=e[t]);return n},Rn=function(e,n,t){var o=n/8|0;return(e[o]|e[o+1]<<8)>>(n&7)&t},Yr=function(e,n){var t=n/8|0;return(e[t]|e[t+1]<<8|e[t+2]<<16)>>(n&7)},pm=function(e){return(e+7)/8|0},hm=function(e,n,t){return(t==null||t>e.length)&&(t=e.length),new cn(e.subarray(n,t))},mm=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Cn=function(e,n,t){var o=new Error(n||mm[e]);if(o.code=e,Error.captureStackTrace&&Error.captureStackTrace(o,Cn),!t)throw o;return o},gm=function(e,n,t,o){var i=e.length,r=0;if(!i||n.f&&!n.l)return t||new cn(0);var a=!t,s=a||n.i!=2,c=n.i;a&&(t=new cn(i*3));var f=function(He){var Be=t.length;if(He>Be){var Pe=new cn(Math.max(Be*2,He));Pe.set(t),t=Pe}},d=n.f||0,l=n.p||0,u=n.b||0,m=n.l,g=n.d,_=n.m,p=n.n,h=i*8;do{if(!m){d=Rn(e,l,1);var S=Rn(e,l+1,3);if(l+=3,S)if(S==1)m=um,g=dm,_=9,p=5;else if(S==2){var b=Rn(e,l,31)+257,E=Rn(e,l+10,15)+4,R=b+Rn(e,l+5,31)+1;l+=14;for(var M=new cn(R),T=new cn(19),w=0;w<E;++w)T[sm[w]]=Rn(e,l+w*3,7);l+=E*3;for(var C=jr(T),U=(1<<C)-1,D=Ui(T,C,1),w=0;w<R;){var I=D[Rn(e,l,U)];l+=I&15;var v=I>>4;if(v<16)M[w++]=v;else{var O=0,B=0;for(v==16?(B=3+Rn(e,l,3),l+=2,O=M[w-1]):v==17?(B=3+Rn(e,l,7),l+=3):v==18&&(B=11+Rn(e,l,127),l+=7);B--;)M[w++]=O}}var F=M.subarray(0,b),j=M.subarray(b);_=jr(F),p=jr(j),m=Ui(F,_,1),g=Ui(j,p,1)}else Cn(1);else{var v=pm(l)+4,x=e[v-4]|e[v-3]<<8,A=v+x;if(A>i){c&&Cn(0);break}s&&f(u+x),t.set(e.subarray(v,A),u),n.b=u+=x,n.p=l=A*8,n.f=d;continue}if(l>h){c&&Cn(0);break}}s&&f(u+131072);for(var ie=(1<<_)-1,ae=(1<<p)-1,re=l;;re=l){var O=m[Yr(e,l)&ie],Ee=O>>4;if(l+=O&15,l>h){c&&Cn(0);break}if(O||Cn(2),Ee<256)t[u++]=Ee;else if(Ee==256){re=l,m=null;break}else{var K=Ee-254;if(Ee>264){var w=Ee-257,ee=Tl[w];K=Rn(e,l,(1<<ee)-1)+yl[w],l+=ee}var te=g[Yr(e,l)&ae],ne=te>>4;te||Cn(3),l+=te&15;var j=fm[ne];if(ne>3){var ee=Al[ne];j+=Yr(e,l)&(1<<ee)-1,l+=ee}if(l>h){c&&Cn(0);break}s&&f(u+131072);var ve=u+K;if(u<j){var Z=r-j,ue=Math.min(j,ve);for(Z+u<0&&Cn(3);u<ue;++u)t[u]=o[Z+u]}for(;u<ve;++u)t[u]=t[u-j]}}n.l=m,n.p=re,n.b=u,n.f=d,m&&(d=1,n.m=_,n.d=g,n.n=p)}while(!d);return u!=t.length&&a?hm(t,0,u):t.subarray(0,u)},_m=new cn(0),vm=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&Cn(6,"invalid gzip data");var n=e[3],t=10;n&4&&(t+=(e[10]|e[11]<<8)+2);for(var o=(n>>3&1)+(n>>4&1);o>0;o-=!e[t++]);return t+(n&2)},xm=function(e){var n=e.length;return(e[n-4]|e[n-3]<<8|e[n-2]<<16|e[n-1]<<24)>>>0};function Mm(e,n){var t=vm(e);return t+8>e.length&&Cn(6,"invalid gzip data"),gm(e.subarray(t,-8),{i:2},new cn(xm(e)),n)}var Sm=typeof TextDecoder<"u"&&new TextDecoder,Em=0;try{Sm.decode(_m,{stream:!0}),Em=1}catch{}const Bo=new Map;let oo,Ma,Ga;const Pl={value:0},Ll={value:0};function bm(e){const n=Mm(e),t=new DataView(n.buffer,n.byteOffset,n.byteLength),o=t.getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+o)));let r=4+o;function a(s,c){const f=r;if(r+=s.BYTES_PER_ELEMENT*c,r>n.length)throw new Error("Data aset tidak lengkap");return new s(n.slice(f,r).buffer)}for(const[s,[c,f,d,l]]of Object.entries(i)){const u=a(Uint16Array,3*c),m=a(Uint16Array,2*c),g=a(Int8Array,3*c),_=a(Uint8Array,3*c),p=a(Uint8Array,c),h=a(Uint16Array,f),S=new qt,v=(b,E,R)=>S.setAttribute(b,new Yt(E,R));v("position",Float32Array.from(u,(b,E)=>d[E%3]+b*l[E%3]/65535),3),v("normal",Float32Array.from(g,b=>b/127),3);const x=s==="store_shelf"?.27:["goods_sack","gas_cylinder","wooden_crate","plastic_stool"].includes(s)?.38:["tea_bottle","coffee_sachets","energy_drink","instant_noodle_pack","instant_noodle_cup","water_gallon","condensed_milk"].includes(s)?.61:1,A=Float32Array.from(_,b=>(b/255)**2*x);for(let b=0;b<c;b++){const E=3*b,R=d[1]+l[1]*u[E+1]/65535;if(s==="banana_plant"&&p[b]===0&&R<3.2&&A[E+1]>A[E]){const M=Math.min(1,Math.max(0,(2.65-R)*.49));A[E]*=1+M*.35,A[E+1]*=1-M*.53,A[E+2]*=1-M*.24}if(s==="store_shelf")for(let M=0;M<3;M++)A[E+M]*=.45+.55*u[E+2]/65535}v("color",A,3),v("uv",Float32Array.from(m,b=>b/65535),2),S.setAttribute("sway",new Yt(p,1,!0)),S.setIndex(new Yt(h,1)),S.computeBoundingSphere(),S.name=s,Bo.set(s,S)}if(r!==n.length||Bo.size!==29)throw new Error("Versi aset berbeda")}async function Tm(e,n){const t=new AbortController,o=setTimeout(()=>t.abort(),14e3);Bo.clear(),oo=Ga=void 0;try{const[i,r]=await Promise.all([fetch(new URL(""+new URL("asia-BQGpIAFp.bin",import.meta.url).href,import.meta.url),{signal:t.signal}),fetch(new URL(""+new URL("asia-DVftw43H.webp",import.meta.url).href,import.meta.url),{signal:t.signal})]);if(!i.ok||!r.ok)throw new Error("Paket belum tersedia");const[a,s]=await Promise.all([i.arrayBuffer(),r.blob()]),c=URL.createObjectURL(s);let f;try{f=await new yr().loadAsync(c)}finally{URL.revokeObjectURL(c)}f.colorSpace=io,f.anisotropy=2,bm(new Uint8Array(a)),Ma=new oi({side:Mt,map:f,vertexColors:!0,alphaTest:.37}),Ma.onBeforeCompile=d=>{Object.assign(d.uniforms,{villageTime:Pl,villageWind:Ll}),d.vertexShader=`attribute float sway; uniform float villageTime, villageWind;
`+d.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec4 anchor=vec4(position,1.);
       #ifdef USE_INSTANCING
         anchor=instanceMatrix*anchor;
       #endif
       vec3 ptA=(modelMatrix*anchor).xyz;
       float phaseA=dot(ptA.xz,vec2(.59,.28))+villageTime*1.33;
       float strengthA=sway*(.045+.18*villageWind)*(.73*sin(phaseA)+.27*sin(2.9*phaseA));
       transformed.xz+=strengthA*vec2(.79,.46);
       transformed.y-=abs(strengthA)*.15;
     `)},oo=new In,oo.name="Asia 3D Assets • PandhuWibowo",e.add(oo),n.dataset.asia=String(Bo.size)}catch(i){Bo.clear(),n.dataset.asia="fallback",console.warn("Menggunakan bentuk lokal Pageraji.",i)}finally{clearTimeout(o)}}const on=()=>!!oo&&Bo.size>0;function Kt(e,n,t,o,i=0,r=1,a=40,s=oo){if(!on())return null;const c=Bo.get(e);if(!c)throw new Error("Model tidak dikenal "+e);const f=new at(c,Ma);return f.name="Asia/"+e,f.castShadow=!0,f.receiveShadow=!0,f.position.set(n,t,o),f.rotation.order="YXZ",f.rotation.y=i,f.scale.setScalar(r),f.userData.range=a,s.add(f),f}function Am(e){if(!on())return;const n=(o,i,r,a,s=1,c=0,f=17)=>{const[d,l]=e.xz(i,a);return Kt(o,d,e.level+.24+r,l,e.yaw+c,s,f)};n("store_shelf",-1.17,0,2.29,1.23,0,28),n("goods_sack",-1.4,0,2.917,.82,.08),n("wooden_crate",-.25,0,2.67,.86,-.12),n("plastic_stool",1.77,0,2.36,.93),n("gas_cylinder",-.3,0,3.18,1);for(let o=0;o<3;o++)n("water_gallon",-1.61+o*.35,.005,3.46,1.06);for(let o=0;o<5;o++)n("coffee_sachets",-1.84+.182*o,2.128,3.84,1.05);["tea_bottle","tea_bottle","energy_drink","energy_drink","condensed_milk","instant_noodle_pack","instant_noodle_cup","fish_sauce","chili_sauce","tea_bottle"].forEach((o,i)=>n(o,.25+i*.17,1.145,3.17+.046*Math.sin(3*i),1,0,15));for(let o=0;o<3;o++)n("instant_noodle_pack",.39+o*.154,1.145,3.404,1,-.12,13)}function Rm(e,n){if(!on()||e.x!==5.64&&e.x!==-8.12)return!1;const t=e.yaw-Math.PI/2,o=.62*Math.sin(t),i=.62*Math.cos(t),r=tt(e.x+o,e.z+i),a=tt(e.x-o,e.z-i),s=Kt(n?"maxi_scooter_elegant":"underbone_motorcycle",e.x,(r+a)/2+.009,e.z,t,n?.96:1,49);return s.rotation.x=-Math.atan2(r-a,1.24),n&&Kt("ojol_helmet",e.x-.27*Math.sin(t),s.position.y+.87,e.z-.27*Math.cos(t),t+.18,.93,23),!0}function wm(e,n){if(on()){for(const[t,o,i]of[[90,-3.45,.47],[89,-3.74,.4],[87,-4.25,.89],[86.4,-4,.97],[85.8,-4.3,.91],[84.7,-4.19,.73],[93,3.67,.47],[88,3.73,.35],[87.28,4,.69],[83.41,3.18,.54],[80.4,3.31,.51],[-.12,3.16,.41],[-1.18,3.42,.76],[-1.67,3.28,.65],[-2.16,3.46,.53],[-2.59,3.62,.44],[-4.25,3.38,.94],[-5,3.4,.86],[-43.3,3.53,.77],[-44.5,3.59,.79],[-46.7,-3.1,.33],[-51.6,-3.05,.37],[-52.75,-3.09,.35]]){const r=Ae(t)+o;Dt(r,t)>.65&&!wt(r,t,.18)&&Kt("grass_clump",r,rt(r,t)-.04,t,t*.77,i,25)}for(const t of[-44.1,-18,66]){const o=Ae(t)-(t===-44.1?3.48:2.87);Kt("utility_pole",o,rt(o,t),t,Math.PI/2,.79,34).scale.set(.83,.795,.86)}for(const[t,o,i]of[[-7,4.2,1.44],[-12,-11,1.76],[-19,-3.8,1.2],[-28,9,1.24],[-39,-6,1.71],[-51,1,1.5],[-62,7,1.85],[-78,3,1.15],[-94,-6,1.73],[-125,3,1.36],[-148,-4,1.44],[-176,6,1.55],[-207,-8,1.32],[9,-7,1.56],[16,2,1.3]]){const r=Kt("boulders",Ft.x+tn(t)+o,Ft.y+qo(t)-.34,Ft.z+t,t*1.36,i,124);r.scale.y*=1.18}for(const[t,o,i,r,a]of[[-14,1,6,"bamboo_clump",1.15],[-26,-1,9,"mango_tree",1.22],[-38,1,4,"rain_tree",1.38],[-59,-1,10,"bamboo_clump",1.12],[-80,1,6,"mango_tree",1.2],[-101,-1,9,"rain_tree",1.1],[-125,1,6,"bamboo_clump",.99],[-166,-1,11,"rain_tree",1.26],[-205,1,7,"bamboo_clump",1.05],[12,-1,9,"mango_tree",1.13]]){const s=Ft.x+tn(t)+o*($n(t)+i),c=Ft.z+t;Kt(r,s,nn(s,c)-.16,c,t*.39,a,112)}n&&(Ga=rm(oo,e))}}function ym(e,n,t,o,i){if(!oo)return;Pl.value=n,Ll.value=t.wind;const r=i?o==="Tinggi"?1.25:o==="Sedang"?1.05:.85:.75;Ga?.(e,o,r);for(const a of oo.children){if(a.isInstancedMesh)continue;const s=(a.position.x-e.x)**2+(a.position.z-e.z)**2;a.visible=s<(a.userData.range*r)**2,a.castShadow=i&&s<(o==="Tinggi"?36:19)**2}}let cr=71979;function Ko(e){cr=e}function V(e=0,n=1){return cr=Math.imul(cr,1664525)+1013904223>>>0,e+(n-e)*cr/4294967296}const Qt=e=>e[Math.floor(V(0,e.length))],Ue=Math.PI,xn=Ue*2,Xe=Math.sin,We=Math.cos;function Fn(e,n,t){const o=document.createElement("canvas");o.width=e,o.height=n;const i=o.getContext("2d");t(i,e,n);const r=new ol(o);return r.colorSpace=io,r.anisotropy=4,r}const Cm=new yr,Ul=[],Dl=[];function $t(e){let n;Ul.push(new Promise(o=>n=o));const t=Cm.load("./../assets/"+e+".webp",n,void 0,()=>{Dl.push(e);const o=document.createElement("canvas");o.width=o.height=1;const i=o.getContext("2d");i.fillStyle="#ccc",i.fillRect(0,0,1,1),t.image=o,t.needsUpdate=!0,n()});return t.colorSpace=io,t.anisotropy=4,t.wrapS=t.wrapT=ci,t}const Ze={};function It(e,n={},t=!1){const o=t?Bt:oi;return Ze[e]=new o({side:Mt,vertexColors:!0,...n})}It("solid");It("cement",{map:$t("beton")});It("litter",{map:$t("serasah")});const Il=$t("pematang");Il.anisotropy=1;It("verge",{map:Il,alphaTest:.46},!0);It("teras",{map:$t("teras")});for(const[e,n]of[["foliage","kebun"],["fronds","tajuk"],["meadow","tajuk"]]){const t=e==="meadow"?Ze.fronds.map:$t(n);t.anisotropy=1,It(e,{map:t,alphaTest:e==="meadow"?.72:.52},e==="meadow")}function go(e,n,t,o,i,r,a,s="#fff"){const c=a%2*.5,f=a<2?.5:0,d=c+.006,l=c+.494,u=f+.006,m=f+.494;e.face([n-i/2,t,o],[n+i/2,t,o],[n+i/2,t+r,o],[n-i/2,t+r,o],s,a===1?"windows":"teras",null,[[d,u],[l,u],[l,m],[d,m]])}function At(e,n,t,o,i,r,a=!1,s=[1.14,1.12,1.1]){const c=Math.max(1,Math.round(i/(a?1.44:3.3))),f=a?0:.5;for(let d=0;d<c;d++){const l=n+i*(d/c-.5),u=l+i/c,m=f+(d%2?.494:.006),g=f+(d%2?.006:.494),_=.006+Math.min(.488,r*(a?.32:.135)),p=Re(s,.61);e.face([l,t,o],[u,t,o],[u,t+r,o],[l,t+r,o],[p,p,s,s],"teras",null,[[m,.006],[g,.006],[g,_],[m,_]])}}It("leaf");It("vehicle");It("grass",{map:$t("grass_ground")});It("windows",{map:Ze.teras.map,emissiveMap:Ze.teras.map});It("bulbs",{},!0);It("pools",{map:Fn(96,96,(e,n,t)=>{const o=e.createRadialGradient(48,48,1,48,48,48);o.addColorStop(0,"rgba(255,191,110,.73)"),o.addColorStop(.44,"rgba(255,159,76,.36)"),o.addColorStop(1,"rgba(254,171,78,0)"),e.fillStyle=o,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1,blending:xr,opacity:0},!0);const Nl=$t("worn_asphalt_nor_gl"),Ol=$t("worn_asphalt_rough");Nl.colorSpace=Ol.colorSpace=Qn;const kn={sheet:{value:null},mirrorProjection:{value:new un},reflection:{value:0},water:{value:0},rainClock:{value:new Gt},haze:{value:new ye},aggregate:{value:$t("worn_asphalt")}},Fl=Ze.asphalt=new Vo({map:$t("aerial_asphalt_01"),normalMap:Nl,normalScale:new Gt(.52,.52),roughnessMap:Ol,roughness:1,vertexColors:!0,side:Mt});Fl.map.anisotropy=8;Fl.onBeforeCompile=e=>{Object.assign(e.uniforms,kn),e.vertexShader=`varying vec4 mirrorCoord; uniform mat4 mirrorProjection;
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
 `)};function ka(e,n,t,o=5.86){e.bulb(n,o,t,.264,.076,.145,"#fff7d6","bulbs",0),e.face([n-4.9,.061,t+5.4],[n+4.9,.061,t+5.4],[n+4.9,.061,t-5.4],[n-4.9,.061,t-5.4],"#fff","pools"),Ha.push([...e.xz(n,t),o])}const Ha=[];It("gravel",{map:$t("brown_mud_dry")});It("roof",{map:$t("roof_tiles")});It("palm",{map:$t("palm_tree_bark")});It("shadow",{map:Fn(128,128,(e,n,t)=>{const o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#1b1720b0"),o.addColorStop(.55,"#1b17204a"),o.addColorStop(1,"#1b172000"),e.fillStyle=o,e.fillRect(0,0,n,t)}),transparent:!0,depthWrite:!1},!0);const qr=new Map;function Re(e,n=1){if(typeof e!="string")return n===1?e:e.map(o=>o*n);qr.has(e)||qr.set(e,new ye(e).toArray());const t=qr.get(e);return n===1?t:[t[0]*n,t[1]*n,t[2]*n]}const Di=new hi,Pm=new nl(1,0),Lm=new nl(1,1),Um=(()=>{const e=Di.attributes.position,n=Di.attributes.normal,t=Array.from(Di.index.array),o=[],i=[];for(let a=0;a<24;a++){const s=new Me().fromBufferAttribute(e,a),c=new Me().fromBufferAttribute(n,a),f=+(s.x>0)+2*(s.y>0)+4*(s.z>0);(i[f]??=[]).push(a),o.push(s.multiplyScalar(.82).addScaledVector(c,.09))}function r(a,s,c){const f=o[a],d=o[s].clone().sub(f),l=o[c].clone().sub(f);d.cross(l).dot(f)<0?t.push(a,c,s):t.push(a,s,c)}for(let a=0;a<8;a++){r(...i[a]);for(let s=0;s<3;s++){if(a&1<<s)continue;const c=m=>i[m].filter(g=>!n.getComponent(g,s)),[f,d]=c(a),[l,u]=c(a|1<<s);r(f,d,u),r(f,u,l)}}return t})(),uo=[],Ii=new Map;function So(e){for(const[n,t]of Ii){const o=new qt;o.setAttribute("position",new Nn(t.v,3)),o.setAttribute("color",new Nn(t.col,3)),o.setAttribute("uv",new Nn(t.uv,2)),o.setIndex(t.i),o.computeVertexNormals(),o.computeBoundingSphere();const i=new at(o,Ze[t.name]);i.castShadow=!["asphalt","stream","gravel","shadow","grass","far","meadow","litter","verge","pools","bulbs","cracks"].includes(t.name),i.receiveShadow=!0,i.name=t.name,i.matrixAutoUpdate=!1,e.add(i),uo.push([i,t.name]),Ii.delete(n)}}function xi(e,n,t){const o=e==="verge"||e==="litter"?23:e==="far"?999:Math.abs(n)>125||Math.abs(t)>125?56:["solid","vehicle","leaf","foliage","meadow","fronds","palm"].includes(e)?21:73,i=e+Math.floor(n/o+.5)+"_"+Math.floor(t/o+.5);return Ii.has(i)||Ii.set(i,{name:e,v:[],col:[],uv:[],i:[]}),Ii.get(i)}class qe{constructor(n=0,t=0,o=0){this.x=n,this.z=t,this.yaw=o,this.c=We(o),this.s=Xe(o)}xz(n,t){return[this.x+n*this.c+t*this.s,this.z+t*this.c-n*this.s]}at(n,t,o=0){const i=new qe(...this.xz(n,t),this.yaw+o);return i.level=this.level,i}levelHouse(n,t,o){this.level=rt(this.x,this.z);for(const i of[-1,1])for(const r of[-1,1])this.level=Math.max(this.level,rt(...this.xz(i*n/2,r*t/2))-o+.16)}block(n,t,o,i,r=4){xu(...this.xz(n,t),o,i,this.yaw,r)}vertex(n,t,o,i,r,a,s){const c=this.x+t*this.c+i*this.s,f=this.z+i*this.c-t*this.s,d=this.level!==void 0&&!["shadow","gravel"].includes(n.name),l=d&&o>.009?this.level:rt(c,f)-(d?.07:0);n.v.push(c,o+l,f),n.col.push(r[0],r[1],r[2]),n.uv.push(a,s)}face(n,t,o,i,r,a="solid",s=[1,1],c){const f=xi(a,...this.xz(n[0],n[2])),d=f.v.length/3,[l,u]=s||[1,1],m=c||[[0,0],[l,0],[l,u],[0,u]],g=Array.isArray(r)&&typeof r[0]!="number",_=i?[n,t,o,i]:[n,t,o];for(let p=0;p<_.length;p++){const h=_[p];this.vertex(f,h[0],h[1],h[2],Re(g?r[p]:r),m[p][0],m[p][1])}f.i.push(d,d+1,d+2),i&&f.i.push(d,d+2,d+3)}plane(n,t,o,i,r,a,s="solid",c){this.face([n-i/2,t-r/2,o],[n+i/2,t-r/2,o],[n+i/2,t+r/2,o],[n-i/2,t+r/2,o],a,s,c)}ground(n,t,o,i,r,a="solid",s=.012,c=1){this.face([n-o/2,s,t+i/2],[n+o/2,s,t+i/2],[n+o/2,s,t-i/2],[n-o/2,s,t-i/2],r,a,[o/c,i/c])}ao(n,t,o,i,r=.038){this.ground(n,t,o,i,"#ffffff","shadow",r,1),xi("shadow",...this.xz(n-o/2,t+i/2)).uv.splice(-8,8,0,0,1,0,1,1,0,1)}box(n,t,o,i,r,a,s,c="solid",f=1){const d=xi(c,...this.xz(n,o)),l=d.v.length/3,u=Di.attributes,m=Math.min(i,r,a),g=Math.abs(this.x)<132&&Math.abs(this.z)<142,_=m>.018&&(g||m>.19&&Math.abs(this.x)<88)?Math.min(.22*m,m>.58?.065:.032):0,p=Re(s),h=Re(p,t<=r*.52?.64:.91);for(let S=0;S<24;S++){const v=u.position.getX(S),x=u.position.getY(S),A=u.position.getZ(S);this.vertex(d,n+v*(i-(S<8?0:2*_)),t+x*(r-(S>=8&&S<16?0:2*_)),o+A*(a-(S>=16?0:2*_)),x<0?h:p,u.uv.getX(S)*(S<8?a:i)/f,u.uv.getY(S)*(S>=8&&S<16?a:r)/f)}for(const S of _?Um:Di.index.array)d.i.push(l+S)}bulb(n,t,o,i,r,a,s,c="leaf",f=.08){const d=xi(c,...this.xz(n,o)),l=(Math.max(i,r,a)>.067&&Math.hypot(this.x+n,this.z+o)<102?Lm:Pm).attributes.position,u=d.v.length/3,m=Re(s),g=V(-1,1);for(let _=0;_<l.count;_++){const p=l.getX(_),h=l.getY(_),S=l.getZ(_),v=1+f*Xe(21*p-56*h+93*S+5*g);this.vertex(d,n+p*i*v,t+h*r*v,o+S*a*v,Re(m,.87+.28*h+.06*v),p,h),d.i.push(u+_)}}rod(n,t,o,i,r,a=6,s="solid",c=1){a>=5&&Math.max(o,i)>=.041&&Math.abs(this.x+n[0])<95&&Math.abs(this.z+n[2])<123&&(a=Math.max(a,Math.max(o,i)>.085?14:10));const f=new Me(t[0]-n[0],t[1]-n[1],t[2]-n[2]).normalize(),d=new Me(Math.abs(f.x)<.8?1:0,Math.abs(f.x)<.8?0:1,0).cross(f).normalize(),l=new Me().crossVectors(f,d),u=xi(s,...this.xz(n[0],n[2])),m=u.v.length/3,g=Re(r),_=Re(g,.86);for(let p=0;p<=a;p++){const h=We(xn*p/a),S=Xe(xn*p/a),v=h*d.x+S*l.x,x=h*d.y+S*l.y,A=h*d.z+S*l.z;this.vertex(u,n[0]+v*o,n[1]+x*o,n[2]+A*o,_,p/a,0),this.vertex(u,t[0]+v*i,t[1]+x*i,t[2]+A*i,g,p/a,c);let b=m+p*2;p<a&&u.i.push(b,b+2,b+1,b+2,b+3,b+1)}}post(n,t,o,i,r,a=7,s="solid"){this.rod([n,0,t],[n,i,t],o,o*.88,r,a,s,Math.max(i/3,1))}}const Fe=new qe;function Dm(e,n,t,o,i=3,r=null){const a=Fn(1024,Math.round(1024/i),(s,c,f)=>{s.fillStyle=t,s.fillRect(0,0,c,f),s.strokeStyle=o,s.lineWidth=5,s.strokeRect(12,12,c-24,f-24),s.textAlign="center",s.textBaseline="middle",s.fillStyle=o;for(const[d,l,u,m]of n)s.fillStyle=m||o,s.font="bold "+Math.round(f*u)+"px sans-serif",s.fillText(d,c/2,f*l,c*.91);r&&r(s,c,f)});return It(e,{map:a}),e}const wi={sheet:{value:null},mirrorProjection:{value:new un},reflection:{value:0}};function Im(e,n){const t=n.clone().applyMatrix4(e.matrixWorldInverse),o=new jt(...t.normal.toArray(),t.constant),i=e.projectionMatrix.elements,r=new jt((Math.sign(o.x)+i[8])/i[0],(Math.sign(o.y)+i[9])/i[5],-1,(1+i[10])/i[14]),a=o.dot(r);a<=.001||(o.multiplyScalar(2/a),i[2]=o.x,i[6]=o.y,i[10]=o.z+1-25e-5,i[14]=o.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert())}function Nm(e,n,t){const o=new Me,i=new zc,r=new Me,a=new No,s=new Me,c=new Me,f=new Me,d=new Set(["teras","windows","palm","roof","fronds","foliage","bulbs","far","solid","cement","vehicle","wrap","leaf"]);for(const p of n.children)(p.isLight||p===t||d.has(p.name))&&p.layers.enable(1);a.layers.set(1);let l,u="",m=-10;function g(){return u="",kn.reflection.value=wi.reflection.value=0,"off"}function _(p,h,S,v,x){if(!e||!x)return g();const A=p.position,b=A.z-Ft.z,E=b>=-380&&b<=150&&Math.abs(A.x-Ft.x-tn(b))<72;if(!E&&(h.water<.07||Math.hypot(A.x,A.z)>555))return g();const R=E?wi:kn,M=E?"logawa":"aspal",T=v==="Tinggi",w=v==="Rendah",C=T?512:w?192:320,U=M+":"+h.key+":"+C+":"+p.aspect+":"+p.fov;if(p.getWorldDirection(s),l&&u===U&&S-m<.95&&(S-m<(T?.082:w?.22:.125)&&c.distanceToSquared(A)<1||c.distanceToSquared(A)<.006&&s.distanceToSquared(f)<7e-5))return M;if(E)r.set(Ft.x,Ft.y,Ft.z),o.set(0,1,.013).normalize();else{const ie=A.x+s.x*5,ae=A.z+s.z*5;r.set(ie,rt(ie,ae)+.038,ae),o.set((Qo(ie-1,ae)-Qo(ie+1,ae))*.5,1,(Qo(ie,ae-1)-Qo(ie,ae+1))*.5).normalize()}i.setFromNormalAndCoplanarPoint(o,r);const D=i.distanceToPoint(A);if(D<.04||D>53)return g();u=U,m=S,f.copy(s),c.copy(A);const I=Math.max(2,Math.round(C*Math.min(1,p.aspect))),O=Math.max(2,Math.round(C*Math.min(1,1/p.aspect)));l||(l=new ko(I,O)),l.setSize(I,O);const B=E?kn:wi;B.sheet.value=null,B.reflection.value=0,a.position.copy(c).addScaledVector(o,-2*D),a.up.set(0,1,0).applyQuaternion(p.quaternion).reflect(o),a.lookAt(s.reflect(o).add(a.position)),a.projectionMatrix.copy(p.projectionMatrix),a.projectionMatrixInverse.copy(p.projectionMatrixInverse),a.updateMatrixWorld(),Im(a,i),R.mirrorProjection.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);const F=e.getRenderTarget(),j=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{e.setRenderTarget(l),e.render(n,a),R.sheet.value=l.texture,R.reflection.value=.94}finally{e.setRenderTarget(F),e.shadowMap.needsUpdate=j}return M}return{update:_,dispose(){g(),kn.sheet.value=wi.sheet.value=null,l?.dispose()}}}function Om(e=!1){const{half:n,heights:t,step:o}=rr.overview,i=n*2+1,r=e?3072.88:rr.east,a=e?18489.18:rr.north,s=[],c=[],f=[],d=[],l=new ye;for(let g=0;g<i;g++)for(let _=0;_<i;_++){const p=g*i+_,h=r+(_-n)*o,S=(g-n)*o-a,v=Math.hypot(h,S),x=405-153*g/i,A=Math.max(-.45,Math.min(.5,((t[p+1]||t[p])-(t[p-1]||t[p]))/197)),b=Math.max(0,Math.min(1,(t[p]-350)/500,(n-Math.abs(_-n))/9,(i-1-g)/7)),E=Math.max(0,t[p]-(e?125:232))*x/v;s.push(h*x/v,E*(e?1.88:1.44)*b-5*(1-b),S*x/v),l.set(t[p]>2970?"#777b88":"#325566").multiplyScalar(.96+A),l.lerp(new ye("#bfd8ea"),.1+.15*(1-g/i)+.11*(1-b)),l.lerp(new ye("#c7e0ee"),Math.pow(1-Math.min(1,E*b/68),2)),c.push(l.r,l.g,l.b),d.push(_/i,g/i),_*g&&f.push(p-i-1,p-1,p,p-i-1,p,p-i)}const u=new qt;for(const[g,_,p]of[["position",s,3],["color",c,3],["uv",d,2]])u.setAttribute(g,new Nn(_,p));u.setIndex(f),u.computeVertexNormals();const m=new at(u,new Bt({vertexColors:!0,fog:!1,side:Mt}));return m.name="Gunung Slamet • GLO-30",m.renderOrder=-3,m}const{cos:Ut,sin:gt,PI:lo}=Math,Eo=2*lo,_t=(e,n=1)=>new ye(e).multiplyScalar(n).toArray(),wn=(e,n,t=1)=>e.map((o,i)=>o+n[i]*t),Fm=(e,n,t)=>e.map((o,i)=>Ai(o,n[i],t));function Bm(e,n=!1){const t=Mu(e),o=new Map,i=[];let r=e?5214:2629;const a=(x=0,A=1)=>x+(A-x)*((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296);function s(x,A){const b=x+A;return o.has(b)||o.set(b,{name:x,part:A,p:[],c:[],u:[],ix:[]}),o.get(b)}function c(x,A,b,E,R){return x.p.push(...A),x.c.push(...b),x.u.push(E,R),x.p.length/3-1}function f(x,A,b,E,R,M,T=[0,0,1,1],w=M){const[C,U,D,I]=T,O=c(x,A,M,C,U);c(x,b,M,D,U),c(x,E,w,D,I),c(x,R,w,C,I),x.ix.push(O,O+1,O+2,O,O+2,O+3)}function d(x,A,b,E){for(let R=0;R<b.length;R++)for(let M=0;M<A.length;M++){const T=E(A[M],b[R],M,R),w=c(x,...T),C=A.length;M*R&&x.ix.push(w-C-1,w-1,w,w-C-1,w,w-C)}}const l=(x,A,b)=>Array.from({length:b+1},(E,R)=>Ai(x,A,R/b));function u(x,A,b,E,R,M="palm"){const T=new Me(...A).sub(new Me(...x)),w=T.length();T.normalize();const C=new Me(0,0,1);Math.abs(T.z)>.9&&C.set(1,0,0),C.cross(T).normalize();const U=T.clone().cross(C);function D(O){return C.clone().multiplyScalar(Ut(O)).addScaledVector(U,gt(O)).toArray()}const I=s(M,"Struktur");for(let O=0;O<7;O++){const B=D(O*Eo/7),F=D((O+1)*Eo/7);f(I,wn(x,B,b),wn(x,F,b),wn(A,F,E),wn(A,B,E),R,[O/7,0,(O+1)/7,w*.5])}}function m(x,A,b,E,R,M=!1,T=!1){const w=s("lava",M?"Bongkah":"Andesit"),C=a(0,Eo),U=a(.55,1.12),D=T?14:E>.54?9:5,I=T?8:E>.54?6:3,O=a(.42,1.29),B=_t(e?"#928e88":"#8d8383",O),F=a(-.27,.27),j=l(0,1,I),ie=l(0,Eo,D);if(d(w,ie,j,(ae,re)=>{const Ee=.9+.095*gt(3*ae+C)+.102*Ut(2*ae-3*re+C)+.05*gt(5*ae+re*2),K=Math.pow(Math.max(0,gt(re*lo)),.41+.2*Ut(C))*E*Ee,ee=Ut(ae)*K+F*E*re,te=gt(ae)*K*U,ne=A+R*(-Ut(lo*re)+.18*gt(ae*2+C)*gt(re*lo)+.085*Ut(ae*4-C)*gt(re*lo)+.17*F),ve=M?Ai(.31,1,Ln((ne-qo(b)-.1)/.24,0,1)):.62+.44*re;return[[x+ee*Ut(C)-te*gt(C),ne,b+ee*gt(C)+te*Ut(C)],B.map(Z=>Z*ve*Ee),ae*E*.36,re*R*.83]}),M&&E>.56){const ae=s("froth","Buih");d(ae,l(0,Eo,16),[.58,1,1.23],(re,Ee)=>{const K=E*Ee*(.95+.136*Ut(3*re+C)),ee=x+Ut(re)*K,te=b+gt(re)*K*U+.26*E;return[[ee,qo(te)+.049,te],_t("#def5ee",Ee===1?.94:.055),re*E,Ee]})}}function g(x,A,b,E,R,M=E,T=1,w=a(0,lo)){const C=s("fronds",E>3?"Tajuk":"Semak");!e&&R<4&&(R=R===2?1:2),e||(M=Math.min(M,Math.max(1,Math.abs(x-Zn(b))*1.25-1.36)));const U=R>=4?3:R===0&&e?0:1,D=U%2*.5,I=U<2?.5:0;for(let O=0;O<2;O++){const B=w+lo*O/2,F=M*.5*Ut(B),j=M*.5*gt(B);f(C,[x-F,A,b-j],[x+F,A,b+j],[x+F,A+E,b+j],[x-F,A+E,b-j],_t("#cacfc3",T*.64),[D+.003,I+.005,D+.494,I+.495],_t("#fffef8",T*1.13))}}function _(x,A,b,E,R){const M=s("leaf","Rumpun"),T=R?"#c8a169":"#8fa345";for(let w=0;w<7;w++){const C=a(0,Eo),U=Ut(C),D=gt(C),I=E*.036,O=E*a(.25,.87),B=x+.19*E*U,F=b+.19*E*D,j=c(M,[B+I*D,A,F-I*U],_t("#453d24"),0,0);c(M,[B-I*D,A,F+I*U],_t("#51442d"),0,1),c(M,[B+O*U,A+E*a(.45,1.23),F+O*D],_t(T,a(.78,1.42)),1,1),M.ix.push(j,j+1,j+2)}}const p=s("upland","Lereng"),h=s("earth","Jalur");if(e){d(s("current","Arus"),l(-1,1,38),l(-392,186,289),(A,b)=>{const E=tn(b)+A*($n(b)+.84);return[[E,qo(b),b],_t("#377572",1+.44*A*A+.12*Ut(b*.5+A*4)),E,b]});for(const A of[-1,1]){d(p,l(-1.1,76,54),l(-392,186,395),(b,E)=>{const R=tn(E)+A*($n(E)+b),M=jn(R,E);return[[R,M,E],_t(b<2?"#95867a":"#80a443",a(.53,1.12)),R/4,E/4]});for(let b=0;b<760;b++){const E=a(-350,130),R=a(1,42),M=tn(E)+A*($n(E)+R);if(Math.abs(M-mn(E))<2.15||Math.abs(E)<2.4||n&&A<0&&(E<-220&&E>-321||M<-22&&Math.abs(E)<6))continue;const T=jn(M,E),w=a();if(R<5||w<.26){g(M,T-.21,E,a(.93,3.1),a()>.16?5:6);continue}const C=a(5.7,14.6)*Math.min(1,.44+R/14),U=Math.abs(M-mn(E))<8.4;g(M,T-.57,E,C,U?2:[0,1,2,2,3][b%5],Math.min(C*a(.66,1),1.45*Math.abs(M-mn(E))-1.8),a(.63,.98)),b%2===0&&u([M,T-.3,E],[M+.067,T+C*.58,E],.12,.06,_t("#957452"))}for(let b=0;b<790;b++){const E=a(-272,97),R=tn(E)+A*($n(E)+a(-.12,2.11));Math.abs(R-mn(E))>1.42&&_(R,jn(R,E)-.06,E,a(.22,.84),!1)}}for(const[A,b,E]of[[-9,-1,10],[-22,1,11.3],[-46,-1,13.5],[-37,1,9.6],[-74,-1,11],[-109,1,13],[-135,-1,11],[-165,1,12],[-204,-1,13]]){const R=tn(A)+b*($n(A)+2.15),M=jn(R,A),T=[R-1.26*b,M+E,A+.5];u([R,M-.4,A],T,.192,.087,_t("#fff0c9"));const w=s("leaf","Palem");for(let C=0;C<18;C++){const U=C*2.4,D=a(2.1,4.35),I=_t(C>14?"#97864e":"#729331",a(.63,1.28)),O=B=>wn(T,[D*B*Ut(U),D*B*(1.7-C/18)-D*B*B*1.15,D*B*gt(U)]);for(let B=0;B<16;B++){const F=O(B/16),j=O((B+1)/16);for(const ie of[-1,1]){const ae=(.12+.6*gt(lo*B/16))*ie,re=[-ae*gt(U)+.35*Ut(U),-.36*Math.abs(ae),ae*Ut(U)+.35*gt(U)];f(w,F,j,wn(j,re,.88),wn(F,re),I,[0,0,1,1],I.map(Ee=>Ee*.6))}}}}for(let A=0;A<440;A++){const b=a(-316,98),E=a(-.99,.99),R=tn(b)+E*$n(b),M=a(.38,2.23);Math.abs(b)<4||Math.abs(R-mn(b))<M+1.1||m(R,qo(b)-M*.14,b,M,M*a(.51,1.05),!0,M>1.26)}for(const[A,b,E]of[[-5,-10,3],[7,-15,2.7],[1,-22,2.55],[-9,-29,2.1],[8,-45,3.1],[-6,-74,3.9],[4,-91,3.2],[-10,-115,3.1],[1,-163,3.9]])m(tn(b)+A,qo(b)-.31,b,E,.76*E,!0,!0);const x=s("palm","Jembatan");for(let A=-90;A<91;A++){const b=A*.271;f(x,[b,2.85,1.46],[b+.268,2.85,1.46],[b+.268,2.85,-1.46],[b,2.85,-1.46],_t("#dfbd95",a(.55,1.36)),[0,0,.74,2.5])}for(const A of[-1,1]){const b=_t("#e3c291");for(let E=-24;E<=24;E+=3)A<0&&E>=-21&&E<=-18||(u([E,2.51,A*1.32],[E,3.86,A*1.32],.086,.077,b),E%12===0&&u([E,-.7,A*1.21],[E,2.85,A*1.21],.23,.19,b));for(const E of[2.74,3.28,3.8]){const R=E<3?.165:E<3.4?.031:.067;u([A<0&&E>3?-20.84:-24,E,A*1.32],[24,E,A*1.32],R,R,b),A<0&&E>3&&u([-24,E,-1.32],[-23.74,E,-1.32],R,R,b)}}d(h,[-1.15,0,1.15],l(-1.29,-12.6,36),(A,b)=>{const E=mn(b)+A,R=Ai(2.85,jn(mn(b),b),Ln(-b/12,0,1));return[[E,R+.072,b],_t("#e0bb8a"),A/2,b/3]});for(let A=0;A<2;A++)for(const b of[.09,.87]){const E=A?1:-1;for(let R=1;R<=11;R++){const M=T=>[mn(-T)+E*1.14,Ai(2.85,jn(mn(-T),-T),T/12)+b,-T];u(M(R),M(R+1),.062,.061,_t("#f1c59d")),R%3===1&&b<.15&&u(M(R),wn(M(R),[0,.83,0]),.069,.064,_t("#f2cca4"))}}n||i.push({name:"skyline",part:"Slamet",g:Om(!0).geometry})}else{const x=[...l(-540,-16,66),...l(-15,-3,12),...l(-2.5,2.5,10),...l(3,15,12),...l(16,540,66)],A=[...l(-420,-6,70),...l(-5,358,484),...l(360,420,12)];if(d(p,x,A,(b,E)=>{const R=Zn(E)+b,M=Ro(R,E),T=Ls(R,E),w=Ln((Math.abs(b)-1.24)/1.53,0,1),C=Ln((T-2630+71*Ut(.2*R)+48*gt(.25*E))/428,0,1),U=Fm(_t("#84a053"),_t("#98827c"),C),D=a(-.14,.16)+.1*gt(R*2+E*3);return[[R,M+D*w,E],U.map(I=>I*(1+D*1.9)),R/4.25,E/4.25]}),!n){const{half:b,heights:E,step:R}=rr.overview;d(s("hills","Punggung"),l(-b,b,2*b),l(-b,b,2*b),(M,T)=>{const w=M*R/10,C=T*R/10,U=E[Math.round((T+b)*(2*b+1)+M+b)];return[[w,(U-1750)/11.6-9,C],_t(U>2860?"#786863":"#42604b",a(.85,1.14)),M,T]}),d(s("hills","Lembah"),l(0,Eo,154),[-1,0,1],(M,T)=>{const w=941-60*T;return[[gt(M)*w,T===-1?-375:-48+68*T+20*gt(4*M)+5*Ut(14*M),Ut(M)*w],_t("#638477"),M,T]})}for(let b=0;b<1850;b++){const E=a(-51,381),R=a(1.8,76)*(b%2?1:-1),M=Zn(E)+R,T=Ls(M,E),w=Ro(M,E);if(!(E<13&&E>-7&&Math.abs(M)<10||n&&E>347&&Math.abs(R)<26))if(T<2670&&Math.abs(R)>3&&b%2===0){const C=a(2.4,9.3)*Ln((2830-T)/600,.45,1);g(M,w-.58,E,C,b%3?2:1,C*1.04,a(.54,.91))}else if(T<3050&&b%3!==1){const C=a(.69,3.55)*Ln((3350-T)/622,.49,1);g(M,w-.17,E,C,5,C*1.55,a(.48,.91))}else{const C=Math.min(a(.28,2.61),Math.abs(R)-1.47);m(M,w-C*.27,E,C,C*a(.52,1.05))}}for(let b=0;b<3200;b++){const E=a(-3,358),R=Zn(E)+(b%2?1:-1)*a(1.22,7.4),M=Ro(R,E);if(E>98&&a()>.08)_(R,M-.092,E,a(.23,.85),E<175);else{const T=a(.078,.45);m(R,M,E,T,T*.63)}}for(const b of t.steps){const E=t.at(b*t.len),R=b===1?[-4.35,Ro(-4.35,7.7)-.3,7.7]:[E.x-1.32,E.y-.4,E.z];if(u(R,wn(R,[0,b===1?5.85:2.21,0]),.06,.052,_t("#bfb39b")),b===1)for(let M=0;M<2;M++){const T=s("flag","Merah Putih");d(T,l(0,1,22),[0,1],(w,C)=>[[R[0]-2.34*w,R[1]+5.79-.74*(M+1-C)-.17*w,R[2]+.32*gt(w*8)*w],_t(M?"#f9f5ed":"#dc1920"),w,C])}else for(let M=0;M<3;M++)u(wn(R,[0,1.52+M*.2,0]),wn(R,[0,1.72+M*.2,0]),.073,.073,_t(M%2?"#ffffff":"#d4602b"),"solid")}}const S=e?-11.8:352,v=e?-245:-1;d(h,[-1,-.86,-.32,.31,.78,1],l(S,v,Math.ceil((S-v)*2)),(x,A)=>{const b=e?mn(A):Zn(A),E=e?1.11:.84+.1*gt(A*.29),R=b+x*(E+.064*gt(A*1.7)+.061*Ut(A*.51)),M=(e?jn(R,A):Ro(R,A))+.082+(e?0:.014*gt(A*1.08));return[[R,M,A],_t(e?"#be9e76":A>93?"#d5b48b":"#9d948b",(.93+.28*Ut(4*x))*a(.84,1.25)),x*.4,A/3]});for(let x=0;x<1550;x++){const A=a(v,e?-13:S),b=a(-.98,.98),E=(e?mn(A):Zn(A))+b,R=e?jn(mn(A),A):Ro(E,A),M=a(.024,.091);m(E,R+.065,A,M,M*.53)}for(const{name:x,part:A,p:b,c:E,u:R,ix:M}of o.values()){const T=new qt;for(const[w,C,U]of[["position",b,3],["color",E,3],["uv",R,2]])T.setAttribute(w,new Nn(C,U));T.setIndex(M),T.computeVertexNormals(),T.computeBoundingSphere(),i.push({name:x,part:A,g:T})}return{out:i,trail:t}}const{abs:an,cos:so,sin:bo,hypot:uc}=Math;function Bl(e){return e.computeVertexNormals(),e.computeBoundingSphere(),e}function jo(){const e=[],n=[],t=[],o=[];function i(c,f,d,l,u,m){return e.push(c,f,d),t.push(...l),n.push(u,m),e.length/3-1}function r(c,f,d,l){o.push(c,f,d,c,d,l)}function a(){const c=new qt;for(const[f,d,l]of[["position",e,3],["uv",n,2],["color",t,3]])c.setAttribute(f,new Nn(d,l));return c.setIndex(o),Bl(c)}function s(...c){o.push(...c)}return{add:i,face:r,build:a,triangles:s}}function dc(e){const n=e?Ft:Jn,{out:t}=Bm(e,!0);for(const{g:o,part:i}of t){const r=o.attributes.position,a=i==="Lereng";for(let s=0;s<r.count;s++){const c=r.getX(s),f=r.getZ(s),d=n.x+c,l=n.z+f;let u=n.y+r.getY(s);if(e)if(a){const m=an(c-tn(f))-$n(f);u=nn(d,l)-4*Pn(m,48,76)-4*Pn(an(f+103),251,288)}else["Arus","Buih","Jembatan","Bongkah","Struktur","Jalur"].includes(i)||(u+=nn(d,l)-Ft.y-jn(c,f));else u+=nn(d,l)-Jn.y-Ro(c,f),a&&(u-=7*Pn(an(c-Zn(f)),476,537)+6*Pn(an(f),396,420));r.setXYZ(s,d,u,l)}Bl(o)}return t}function Gm(){const e=[],n=jo(),t=4,o=-720,i=1200,r=-1664,a=560,s=(i-o)/t+1;for(let S=r;S<=a;S+=t)for(let v=o;v<=i;v+=t){const x=v-Ft.x,A=S-Ft.z,b=an(x-tn(A))-$n(A),E=(1-Pn(b,20,46))*(1-Pn(an(A+103),212,250)),R=(1-Pn(an(S-Jn.z),365,393))*(1-Pn(an(v-Jn.x-Zn(S-Jn.z)),367,431)),M=nn(v,S),T=M-5.2*E-7*R,w=.83+.081*bo(.088*v+.14*S)+.12*bo(.056*v-.09*S)+.06*so(.317*v+S*.02),C=n.add(v,T,S,[.28*w,.42*w,.145*w],v/5,S/5);S>r&&v>o&&!(v>-560&&v<=560&&S>-560&&S<=560)&&n.triangles(C-s-1,C-1,C-s,C-1,C,C-s)}const c=n.build();e.push({g:c,name:"upland",part:"Perbukitan"});const f=jo(),d=jo(),l=jo(),u=jo(),m=jo();let g=6349;const _=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;function p(S,v,x,A){const b=nn(S,v)-Math.min(.7,.1*x),E=_()*3,R=.48+.48*_(),M=(.33+_()*.145)*x,T=.5,w=A?0:.5;for(let C=0;C<2;C++){const U=E+C*1.570796,D=M*so(U),I=M*bo(U),O=[.32*R,.41*R,.33*R],B=[R,R,.9*R],F=l.add(S-D,b,v-I,O,T+.004,w+.005);l.add(S+D,b,v+I,O,T+.493,w+.005),l.add(S+D,b+x,v+I,B,T+.493,w+.495),l.add(S-D,b+x,v-I,B,T+.004,w+.495),l.face(F,F+1,F+2,F+3)}}function h(S,v){const x=nn(S,v);for(let A=0;A<6;A++){const b=(E,R)=>[S+so(E)*.084,x+R,v+bo(E)*.084];for(const[E,R,M]of[[-.23,.73,[.22,.132,.06]],[.73,.84,[.96,.7,.2]],[.84,.96,[.66,.215,.046]]]){const T=A*1.047198,w=T+1.047198,C=u.add(...b(T,E),M,0,0);u.add(...b(T,R),M,0,1),u.add(...b(w,R),M,1,1),u.add(...b(w,E),M,1,0),u.face(C,C+1,C+2,C+3)}}}Su.forEach((S,v)=>{const x=[-16,-11,-8,-6,-4,-3,-2,-1,0,1,2,3,4,6,8,11,16],A=[-1,-.91,-.6,-.25,.15,.53,.92,1],b=(M,T,w)=>v?[M+w,T]:[M,T+w];let E=0,R=-4;for(let M=0;M<S.length;M++){const[T,w]=S[M],C=v?1.23:1.55;M&&(E+=uc(T-S[M-1][0],w-S[M-1][1]));const U=Pn(M,0,12)*Pn(S.length-1-M,0,14);for(const D of[x,A]){const I=D===x,O=I?d:f;for(let B=0;B<D.length;B++){const F=D[B],j=I?F:F*(C+.073*bo(E*1.8)+.06*so(E*.84)),[ie,ae]=b(T,w,j),re=nn(ie,ae),Ee=.8+_()*.24+.084*so(E*.68)+(I?0:.27*so(F*3)),K=I?[.31*Ee,.51*Ee,.111*Ee]:[.69*Ee,.455*Ee,.237*Ee],ee=re+(I?.024-1.4*Pn(an(F),10,16)-.66*(1-U):.085),te=O.add(ie,ee,ae,K,j/3,E/3);if(B&&M){const ne=D.length;O.face(te-ne-1,te-1,te,te-ne)}}}if(!(M<18||M>=S.length-25)){E>R+24&&(h(...b(T,w,-C-.42)),R=E);for(const D of[-1,1]){const[I,O]=b(T,w,D*(C+.5+_()*1.51)),B=nn(I,O)-.05;for(let F=0;F<6;F++){const j=F*2.4,ie=.1+_()*.35,ae=I+.12*so(j),re=O+.12*bo(j),Ee=m.add(ae-.022,B,re,[.06,.11,.023],0,0);m.add(ae+.022,B,re,[.063,.14,.029],1,0),m.add(ae+ie*so(j),B+ie*1.46,re+ie*bo(j),[.36,.5,.095],.5,1),m.triangles(Ee,Ee+1,Ee+2)}if(_()>.53&&p(...b(T,w,D*(C+1.45+_()*3)),.63+2*_(),!0),_()>.63){const F=6+_()*63;p(...b(T,w,D*F),Math.min(F*.91,5+_()*12),!1)}}}}});for(let S=0;S<6500;S++){const v=_()*1260-215,x=-924+_()*1250;uc(v,x)<583||an(v-Ft.x-tn(x-Ft.z))<65||an(v-Eu(x))<27||an(x-bu(v))<20||an(v-Jn.x-Zn(x-Jn.z))<19||p(v,x,6+_()*13,!1)}for(const[S,v,x]of[[f,"earth","Setapak"],[d,"upland","Bahu"],[l,"fronds","Rimba"],[u,"solid","Patok"],[m,"leaf","Ilalang"]])e.push({name:v,part:x,g:S.build()});return e}const Sa={value:0},Gl={value:new ye(1,1,1)};function pc(e){const n=$t("worn_asphalt_nor_gl");return n.colorSpace=Qn,new ro({uniforms:{...wi,t:Sa,n:{value:n},sun:Gl},transparent:e,depthWrite:!e,side:Mt,vertexColors:!0,vertexShader:`
   varying vec3 pos,shade;
   uniform float t;
   void main(){
    pos=position;shade=color;
    pos.y+=.025*sin(pos.z*3.6-t*3.+pos.x)+.022*sin(pos.x*4.+pos.z-t*2.);
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:`
   varying vec3 pos,shade;
   uniform float t;uniform vec3 sun;uniform sampler2D n,sheet;
   uniform mat4 mirrorProjection;
   uniform float reflection;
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
    vec3 lit=water*sun;
    if(reflection>0.){
      vec4 projected=mirrorProjection*vec4(pos,1.);
      vec2 uv=projected.xy/max(.001,projected.w)*.5+.5;
      float edge=smoothstep(.0,.052,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
      vec2 warp=N.xz*vec2(.033,.096)+vec2(.003*fold,.004*riffle);
      vec3 sceneLight=texture2D(sheet,clamp(uv+warp,.002,.998)).rgb;
      float weight=edge*reflection*(.26+.59*fres)*(1.-smoothstep(51.,120.,length(cameraPosition-pos)));
      lit=mix(lit,sceneLight,weight);
    }
    ${e?"gl_FragColor=vec4(sun*vec3(.82,.98,.92),smoothstep(.15,.8,shade.g)*(.23+.65*ripple));":"gl_FragColor=vec4(lit,1.);"}
    #include <colorspace_fragment>
   }`})}function km(e){const n=[],t=[],o=[],i=[],r=e?8:18,a=Math.ceil(2580/r)+1;for(let u=0;u<a;u++)for(let m=0;m<a;m++){const g=-976+m*r,_=-1872+u*r,p=u*a+m,h=nn(g,_),S=Ln(1-Math.min(m,u,a-1-m,a-1-u)*r/255,0,1),v=h-(e?4:9)-S*S*480,x=Ln((h-288+9*Math.sin(.084*g+.05*_))/98,0,1),A=Ln((h-4)/180,0,1),b=(nn(g+6,_)-nn(g-6,_))/12,E=Ln(.92-b*.63+.035*Math.cos(g+_),.38,1.5),R=new ye("#73945e").lerp(new ye("#29475a"),A).lerp(new ye("#7d7681"),x).multiplyScalar(E);n.push(g,v,_),t.push(R.r,R.g,R.b),o.push(m,u),m*u&&i.push(p-a-1,p-1,p-a,p-1,p,p-a)}const s=new qt;for(const[u,m,g]of[["position",n,3],["color",t,3],["uv",o,2]])s.setAttribute(u,new Nn(m,g));s.setIndex(i),s.computeVertexNormals(),s.computeBoundingSphere();const c=new Bt({vertexColors:!0,fog:!1,side:Mt}),f={value:new ye},d={value:0};c.onBeforeCompile=u=>{u.uniforms.haze=f,u.uniforms.humidity=d,u.vertexShader=`varying vec2 terrain;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 terrain=vec2(length(cameraPosition-position),position.y);`),u.fragmentShader=`varying vec2 terrain; uniform vec3 haze; uniform float humidity;
`+u.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  float air=1.-exp(-terrain.x*.00036);
  float low=(1.-smoothstep(0.,389.,terrain.y))*smoothstep(50.,380.,terrain.x);
  float blend=clamp(air*.52+low*.37+humidity*smoothstep(28.,260.,terrain.x),0.,1.);
  vec3 sky=haze*mix(vec3(.49,.71,.94),vec3(1.),low);
  diffuseColor.rgb=mix(diffuseColor.rgb,sky,blend);`)};const l=new at(s,c);return l.userData.relief=!0,l.name="Slamet • relief",l.renderOrder=-2,{mesh:l,update(u){c.color.setScalar(.088+.91*u.day),f.value.copy(u.mist),d.value=u.fog*1.25+u.cloud*.13}}}function*Hm(e){const n=e.index.array,t=e.attributes.position.array,o=new Map,i=72;for(let a=0;a<n.length;a+=3){const s=n[a]*3,c=Math.floor(t[s]/i)*512+Math.floor(t[s+2]/i);o.has(c)||o.set(c,[]),o.get(c).push(n[a],n[a+1],n[a+2])}const r=new Int32Array(t.length/3);for(const a of o.values()){const s=[],c=[];for(const d of a)r[d]||(r[d]=c.push(d)),s.push(r[d]-1);const f=new qt;for(const[d,l]of Object.entries(e.attributes)){const u=l.itemSize,m=new Float32Array(c.length*u);for(let g=0;g<c.length;g++)for(let _=0;_<u;_++)m[g*u+_]=l.array[c[g]*u+_];f.setAttribute(d,new Yt(m,u))}for(const d of c)r[d]=0;f.setIndex(s),f.computeBoundingSphere(),yield f}}async function zm(e,n,t){const o=km(n);e.add(o.mesh),o.mesh.layers.enable(1);const i=Ze.gravel.map,r={upland:Ze.grass.clone(),lava:new oi({vertexColors:!0,side:Mt,map:i,color:new ye(2.9,4.4,6.8)}),flag:new oi({vertexColors:!0,side:Mt}),earth:Ze.gravel.clone(),current:n?pc(!1):new oi({vertexColors:!0,side:Mt}),froth:n?pc(!0):new Bt({vertexColors:!0,side:Mt,transparent:!0,opacity:.43}),fronds:Ze.fronds.clone(),palm:Ze.palm.clone(),leaf:Ze.leaf.clone(),solid:Ze.solid};r.upland.color.setRGB(2.88,2.86,2.88),r.earth.color.setRGB(3.87,3.81,3.74),r.lava.flatShading=!1,r.lava.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
   vec3 grain=texture2D(map,vMapUv).rgb;
   float dry=.36+min(1.3,1.99*grain.r+.33*texture2D(map,vMapUv*4.).r);
   diffuseColor.rgb*=vec3(.35,.225,.155)*dry;
  `)},r.upland.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
   vec3 grain=texture2D(map,vMapUv).rgb;
   float dust=dot(grain,vec3(.45,.31,.24));
   diffuseColor.rgb*=mix(grain,vec3(dust),.67);
  `)},r.fronds.alphaTest=.45;for(const f of["leaf","fronds","flag"])r[f].onBeforeCompile=d=>{d.uniforms.flowClock=Sa;const l=f==="flag"?"transformed.z+=.24*uv.x*sin(flowClock*4.+uv.x*11.);":f==="leaf"?"transformed.x+=.074*uv.y*sin(position.x+position.z+flowClock*2.);":"transformed.x+=.056*fract(uv.y*2.)*sin(position.z*.6+flowClock*1.7);";f==="fronds"&&(d.fragmentShader=d.fragmentShader.replace("#include <fog_fragment>",Ye.fog_fragment.replace("fogColor, fogFactor","fogColor * vec3(.72,.84,.86), fogFactor"))),d.vertexShader=`uniform float flowClock;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+l)},r[f].customProgramCacheKey=()=>f;const a=[];function s(f){for(const{g:d,name:l,part:u}of f){for(const m of Hm(d)){const g=new at(m,r[l]);l!=="current"&&l!=="froth"&&g.layers.enable(1),g.name=u,g.receiveShadow=!0,g.castShadow=["lava","fronds","palm","flag","solid"].includes(l),g.visible=!1,g.matrixAutoUpdate=!1,a.push(g),e.add(g)}d.dispose()}}s(dc(!0)),await t("Merangkai jalur pendakian dan puncak…"),s(dc(!1)),await t("Menyambung jalan desa dengan jembatan dan hutan…"),s(Gm());const c=new In;if(n){const f=document.createElement("canvas");f.width=f.height=128;const d=f.getContext("2d"),l=d.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(255,255,255,.94)"),l.addColorStop(.46,"rgba(255,255,255,.4)"),l.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=l,d.fillRect(0,0,128,128);const u=new Tu({map:new ol(f),opacity:.46,depthWrite:!1,fog:!1});for(let m=0;m<94;m++){const g=m*2.399,_=646+122*Math.sin(m*6.061),p=new Au(u);p.position.set(Jn.x+Math.sin(g)*_,143+21*Math.sin(m*.57),Jn.z+Math.cos(g)*_),p.scale.set(182+77*Math.sin(m*5),45+16*Math.cos(m),1),c.add(p)}e.add(c)}return(f,d,l,u)=>{o.update(d),Sa.value=l,Gl.value.copy(d.tint).multiplyScalar(.25+.75*d.day);const m=f.position,g=u?390:n?171:97;for(const _ of a){const{center:p,radius:h}=_.geometry.boundingSphere;_.visible=(m.x-p.x)**2+(m.z-p.z)**2<(h+g)**2}if(n&&(c.visible=m.y>190,c.visible)){c.position.x=17*Math.sin(l*.05);const _=c.children[0].material;_.color.copy(d.mist),_.opacity=.55*Ln((m.y-190)/52,0,1)}}}const{sin:Rt,cos:$o,PI:$i,hypot:hc}=Math,lr=new Map,Ea=[],ui=4,za=(e,n)=>e*4096+n;function Vm(e,n,t,o,i){const r=za(Math.floor(e/ui),Math.floor(n/ui));lr.has(r)||lr.set(r,[]),lr.get(r).push({x:e,z:n,h:t,red:o,base:i})}function kl(e,n,t,o,i){Ea.push({x:e,z:n,h:t,kind:o,span:i})}function Hl(e){let n=e|0;return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}const Wm=[5861428,7441207,5795626,5865024,7702071,6847791,4810791,4415012,8951096,4810550,5468471,8820792,8414264,9862470,6825011,9453618,11029303,3625514].map(e=>new ye(e));class zl{constructor(n){this.rand=Hl(n),this.xyz=[],this.rgb=[],this.uv=[],this.ix=[],this.flex=[]}vertex(n,t,o,i,r,a,s,c){const f=Wm[i];this.xyz.push(n,t,o),this.uv.push(a,s),this.rgb.push(f.r*r,f.g*r,f.b*r),this.flex.push(c)}blade(n,t,o,i,r,a,s,c,f,d,l,u=0,m=1){const g=Rt(i),_=$o(i),p=(this.rand()-.5)*r*.22,h=l?3:2,S=(this.rand()-.5)*.79;for(let v=0;v<=d;v++){const x=v/d,A=r*x,b=p*x*x,E=a*(l?.05+.95*Rt($i*(.015+.975*x))**.64:.055+.945*(1-x*x)),R=t+s*x-c*x*x,M=m*(.43+.62*x+.19*Rt(x*$i)),T=u+.32*x*(Math.abs(s)+r)*(.37+.63*x),w=this.flex.length;for(let C=0;C<h;C++){const U=2*C/(h-1)-1,D=b+E*U;if(this.vertex(n+g*A+_*D,R+E*(U*S-.24*Math.abs(U)*l),o+_*A-g*D,f,M*(U===0?1.28:U>0?.89:1.03),C/(h-1),x,T),v&&C){const I=w+C;this.ix.push(I-h-1,I-1,I,I-h-1,I,I-h)}}}}grass(n,t,o,i,r){const a=this.rand,s=a()*6.28,c=Math.floor(5*a()),f=.65+.46*a();for(let d=0;d<r;d++){const l=s+d*2.399+a()*.32,u=i*(.51+.65*a()),m=.05+.22*a(),g=a()<.055?12:(c+d)%8;this.blade(n+Rt(l)*m*i,t-.012,o+$o(l)*m*i,l,u*(.13+.64*a()),.004+.011*a(),u*(.98+.31*a()),u*(.13+.57*a()),g,3,!1,0,f)}}bush(n,t,o,i,r){const a=this.rand,s=5+(i>.9?2:0);for(let c=0;c<s;c++){const f=c*2.4+Rt(n+o)*3,d=i*(.17+.31*a()),l=i*(.57+.45*a()),u=i*(.14+.12*a());this.blade(n,t,o,f,d,.009*i,l,0,12,2,!1);for(let m=0;m<6;m++){const g=.28+m*.142,_=n+Rt(f)*d*g,p=t+l*g,h=o+$o(f)*d*g,S=f+(m%2?-1:1)*(.29+a()*1.26),v=u*(.58+a()*.63);this.blade(_,p,h,S,v,v*(.135+a()*.17),v*(.45+.76*a()),v*(.41+a()*.81),r?14+Math.floor(3*a()):Math.floor(11*a()),3,!0,.32*g*(d+l),.7+.39*g)}}}banana(n){const t=this.rand,o=n*.57;for(let i=0;i<8;i++){const r=i*2.399+t()*.5,a=i/7,s=n*(.215+.235*a)*(.87+.23*t()),c=n*(.427+.214*t()),f=n*(.074+.647*a),d=i===7?12:i<3?9:[10,6,7,17][Math.floor(4*t())],l=n*(.05+.029*t()),u=o-.14*a,m=Rt(r),g=$o(r);for(const _ of[-1,1]){let p=-1;const h=18;for(let S=0;S<=h;S++){const v=S/h,x=.68+.46*v,A=l*(.04+.96*Rt(v*$i)**.57)*(.94+.09*t()),b=s*v*m,E=s*v*g,R=u+c*v-f*v*v,M=v*v*s*.49,T=this.flex.length;this.vertex(b,R,E,d,x*1.37,.5,v,M);const w=S>4&&S<h-1&&t()<.16,C=_*A*(w?.22:1);this.vertex(b+g*C+.03*m,R-.22*A+_*A*.31*Rt(v*4+i)+.014*Rt(7*S),E-m*C+.03*g,d,x*(_>0?.78:.99),_>0?1:0,v,M),p>=0&&this.ix.push(p,T,T+1,T+1,p+1,p),p=T}}this.blade(0,u+.004,0,r,s,.013,c,f,11,16,!1,0,1.06)}for(let i=0;i<6;i++)this.blade(0,-.074,0,i*1.047,.06,.084,o+.12,0,i%2?12:7,3,!1,0,.72)}palm(n,t){const o=this.rand;for(let i=0;i<12;i++){const r=i*2.399+.45*o(),a=i/11,s=t*(.3+o()*.18),c=s*(.63+.7*a),f=s*(1.31-.77*a),d=i===11?12:Math.floor(7*o());this.blade(0,n,0,r,s,.057,f,c,5,12,!1);for(let l=1;l<=18;l++){const u=l/19,m=Rt(r)*s*u,g=$o(r)*s*u,_=n+f*u-c*u*u,p=s*(.087+.155*Rt($i*u))*(.82+.26*o());for(const h of[-1,1])this.blade(m,_,g,r+h*(1.19-.72*u),p,.036+.022*o(),.058,p*(.66+.33*o()),d,3,!1,u*s*.78,.62+.39*o())}}}geometry(){const n=new qt;for(const[t,o,i]of[["position",this.xyz,3],["color",this.rgb,3],["uv",this.uv,2],["flex",this.flex,1]])n.setAttribute(t,new Nn(o,i));return n.setIndex(this.ix),n.computeVertexNormals(),n.computeBoundingSphere(),n.boundingSphere.radius+=.6,n}}function Xm(e,n,t){const o=e*ui,i=n*ui,r=new zl(Math.imul(e,10939)^Math.imul(n,19081)^29317),a=r.rand,s=Dt(o+2,i+2);if(s>7||s<-3)return;const c=rt(o,i);for(const f of lr.get(za(e,n))||[])r.bush(f.x-o,rt(f.x,f.z)-c+Math.max(-.045,f.base-.13),f.z-i,f.h,f.red);for(let f=0;f<109;f++){const d=Math.abs(i)<104&&Math.abs(o-Ae(i))<12,l=d?(f%11+.5)*4/11:a()*4,u=d?(Math.floor(f/11)+.5)*.4:a()*4,m=o+l,g=i+u;if(tl(m,g))continue;const _=Dt(m,g);if(_<.335||_>3.4||Sn(m,g)<-.026||wt(m,g,.08)||_<1.5&&Ru(m,g)||Number.isFinite(wu(m,g)))continue;const p=.52+.21*Rt(2.75*m+1.2*g)+.18*$o(g*4.3-m)+.19*Rt(g*7-m*3);if(p<.23||_>1.8&&a()>.33)continue;const h=(.07+p*.29)*pt(_/.62,.47,1),S=tt(m,g)-c;if(r.grass(l,S,u,h,t?8:5),p>.64&&a()>.74)for(let v=0;v<5;v++)r.blade(l,S,u,v*2.4,h*.98,.025+.024*a(),h*1.11,h*(.45+.52*a()),v%2?8:10,4,!0)}if(r.ix.length)return{x:o,y:c,z:i,flora:r}}function Km(e,n){const t=new In;e.add(t);const o=Fn(256,512,(_,p,h)=>{const S=Hl(82),v=_.createImageData(p,h);for(let x=0;x<h;x++)for(let A=0;A<p;A++){const b=(A-128)/128,E=Math.abs(b),R=x/512,M=Rt(451*R+71*E+1.7*Rt(57*R)+2*Rt(5*E)),T=(R*23+E*1.74+.12*Rt(39*R)+.2*E*E)%1,w=Math.max(0,1-E*49),C=218+7*M+10*Rt(58*R+28*E)+S()*13+(T<.093?19:0)-23*E**3-9*Rt(E*13+R*51),U=(x*p+A)*4;v.data[U]=C+w*56,v.data[U+1]=C+6+w*38,v.data[U+2]=C-5+w*19,v.data[U+3]=255}_.putImageData(v,0,0)}),i=new Vo({side:Mt,map:o,vertexColors:!0,roughness:.73,metalness:0}),r={value:0},a={value:0},s={value:new Me},c=`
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
    `)};const d=new Vc({depthPacking:Wc});d.onBeforeCompile=f;const l=new Map;function u(_,p,h=!1){if(!_){l.set(p,null);return}const{x:S,y:v,z:x,flora:A}=_,b=A.geometry(),E=new at(b,i);E.name="botany",E.receiveShadow=!0,E.castShadow=h,h&&E.layers.enable(1),E.customDepthMaterial=d,E.position.set(S,v,x),t.add(E),E.userData.rest=n?null:b.attributes.position.array.slice(),E.userData.crown=h,l.set(p,E)}let m="",g=-1;return(_,p,h,S)=>{const v=Math.floor(_.x/ui),x=Math.floor(_.z/ui),A=v+"/"+x+"/"+S;if(A!==m){m=A;const b=new Set,E=n?S==="Rendah"?3:S==="Sedang"?4:5:2;for(let R=v-E;R<=v+E;R++)for(let M=x-E;M<=x+E;M++){if((R-v)**2+(M-x)**2>(E+.55)**2)continue;const T=za(R,M)+"/"+S;b.add(T),l.has(T)||u(Xm(R,M,!!n&&S!=="Rendah"),T)}for(let R=0;R<Ea.length;R++){const{x:M,z:T,h:w,kind:C,span:U}=Ea[R];if(hc(M-_.x,T-_.z)>(n?52:28))continue;const D="c"+R;if(b.add(D),!l.has(D)){const I=new zl(4201+R*17);C==="palm"?I.palm(w,U):I.banana(w),u({x:M,z:T,y:rt(M,T),flora:I},D,!0)}}for(const[R,M]of l)b.has(R)||(M&&(t.remove(M),M.geometry.dispose()),l.delete(R))}if(r.value=.12+.52*h.wind,a.value=p,s.value.set(_.x,_.y??tt(_.x,_.z),_.z),i.roughness=.82-.34*h.water,!(n||p-g<1/24)){g=p;for(const b of t.children){const E=b.geometry,R=E.attributes.position.array,M=b.userData.rest,T=E.attributes.flex.array,w=b.position.x,C=b.position.z,U=hc(w+2-_.x,C+2-_.z);if(b.visible=U<(b.userData.crown?21:8.4),!b.visible||U>14)continue;const D=p*(1.24+r.value)+w*.78+C*.36,I=r.value*(.72+.24*Rt(w*.24+C*.13-p*.82))*(.67*Rt(D)+.19*Rt(D*2.13));for(let O=0,B=0;B<R.length;B+=3,O++){const F=T[O]*I,j=w+M[B]-_.x,ie=C+M[B+2]-_.z,ae=b.userData.crown?0:Math.max(0,1-3.4*(j*j+ie*ie))*Math.min(1,T[O]*4);R[B]=M[B]+F*.66+j*ae,R[B+1]=M[B+1]-.11*ae-.14*Math.abs(F),R[B+2]=M[B+2]+F*.25+ie*ae}}}}}const Mi=new Me;function gn(e,n,t,o,i,r){const a=2*Math.PI*i/4,s=Math.max(r-2*i,0),c=Math.PI/4;Mi.copy(n),Mi[o]=0,Mi.normalize();const f=.5*a/(a+s),d=1-Mi.angleTo(e)/c;return Math.sign(Mi[t])===1?d*f:s/(a+s)+f+f*(1-d)}class jm extends hi{constructor(n=1,t=1,o=1,i=2,r=.1){if(i=i*2+1,r=Math.min(n/2,t/2,o/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new Me,c=new Me,f=new Me(n,t,o).divideScalar(2).subScalar(r),d=this.attributes.position.array,l=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,g=new Me,_=.5/i;for(let p=0,h=0;p<d.length;p+=3,h+=2)switch(s.fromArray(d,p),c.copy(s),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),d[p+0]=f.x*Math.sign(s.x)+c.x*r,d[p+1]=f.y*Math.sign(s.y)+c.y*r,d[p+2]=f.z*Math.sign(s.z)+c.z*r,l[p+0]=c.x,l[p+1]=c.y,l[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),u[h+0]=gn(g,c,"z","y",r,o),u[h+1]=1-gn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),u[h+0]=1-gn(g,c,"z","y",r,o),u[h+1]=1-gn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),u[h+0]=1-gn(g,c,"x","z",r,n),u[h+1]=gn(g,c,"z","x",r,o);break;case 3:g.set(0,-1,0),u[h+0]=1-gn(g,c,"x","z",r,n),u[h+1]=1-gn(g,c,"z","x",r,o);break;case 4:g.set(0,0,1),u[h+0]=1-gn(g,c,"x","y",r,n),u[h+1]=1-gn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),u[h+0]=gn(g,c,"x","y",r,n),u[h+1]=1-gn(g,c,"y","x",r,t);break}}}function Va(e,n=!1){const t=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),r={},a={},s=e[0].morphTargetsRelative,c=new qt;let f=0;for(let d=0;d<e.length;++d){const l=e[d];let u=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in l.attributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(l.attributes[m]),u++}if(u!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(s!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in l.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(l.morphAttributes[m])}if(n){let m;if(t)m=l.index.count;else if(l.attributes.position!==void 0)m=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,m,d),f+=m}}if(t){let d=0;const l=[];for(let u=0;u<e.length;++u){const m=e[u].index;for(let g=0;g<m.count;++g)l.push(m.getX(g)+d);d+=e[u].attributes.position.count}c.setIndex(l)}for(const d in r){const l=mc(r[d]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,l)}for(const d in a){const l=a[d][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<l;++u){const m=[];for(let _=0;_<a[d].length;++_)m.push(a[d][_][u]);const g=mc(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function mc(e){let n,t,o,i=-1,r=0;for(let f=0;f<e.length;++f){const d=e[f];if(n===void 0&&(n=d.array.constructor),n!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=d.normalized),o!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=d.gpuType),i!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new n(r),s=new Yt(a,t,o);let c=0;for(let f=0;f<e.length;++f){const d=e[f];if(d.isInterleavedBufferAttribute){const l=c/t;for(let u=0,m=d.count;u<m;u++)for(let g=0;g<t;g++){const _=d.getComponent(u,g);s.setComponent(u+l,g,_)}}else a.set(d.array,c);c+=d.count*t}return i!==void 0&&(s.gpuType=i),s}function Qg(e){let n=0;for(const o in e.attributes){const i=e.getAttribute(o);n+=i.count*i.itemSize*i.array.BYTES_PER_ELEMENT}const t=e.getIndex();return n+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,n}function gc(e,n){if(n===yu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===pa||n===il){let t=e.getIndex();if(t===null){const a=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)a.push(c);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const o=t.count-2,i=[];if(n===pa)for(let a=1;a<=o;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<o;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==o&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const{PI:sn,sin:bt,cos:Uo,hypot:ba}=Math,Do=(e,n=0,t=0,o=0)=>{const i=new In;return e.add(i),i.position.set(n,t,o),i},ln=(e,n=.7,t=0)=>new Vo({color:e,roughness:n,metalness:t}),Sr=e=>new Bt({color:e}),xt=(e,n,t,o=0,i=0,r=0)=>{const a=new at(n,t);return e.add(a),a.position.set(o,i,r),a.receiveShadow=!t.isMeshBasicMaterial,a.castShadow=a.receiveShadow,a.layers.enable(1),a};function Ot(e,n,t,o,i,r,a,s,c=.025){return xt(e,new jm(r,a,s,1,c),n,t,o,i)}function Wa(e,n,t){const o=xt(e,new On(n,t),Ze.shadow,0,.017,0);return o.rotation.x=-sn/2,o}function Ym(e){const n=Do(e),t=Do(n),o=[],i=ln(6589324,.28,.31),r=ln(2308420,.18,.28),a=ln(1383456),s=ln(1118998,.94),c=ln(13949143,.31,.59),f=Sr(16772027),d=Sr(14953234);function l(p,h){const S=[],v=[];p.forEach(([b,E,R,M],T)=>{for(let w=0;w<24;w++){const C=w*sn*2/24,U=Math.sign(bt(C))*Math.abs(bt(C))**.42;S.push(E*(1-.12*Math.max(U,0))*Math.sign(Uo(C))*Math.abs(Uo(C))**.36,(R+M+(M-R)*U)/2,b);const D=24*T+w,I=T*24+(w+1)%24;T&&v.push(D-24,I-24,D,D,I-24,I),T===0&&w>=2&&v.push(0,w,w-1),T===p.length-1&&w>=2&&v.push(T*24,D-1,D)}});const A=new qt;A.setAttribute("position",new Nn(S,3)),A.setIndex(v),A.computeVertexNormals(),h.side=Mt,xt(t,A,h)}l([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],[.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],i),l([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],[.42,.741,.89,1.4],[1.12,.764,.86,.93]],r),l([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],i),Ot(t,a,0,.497,2.008,1.22,.252,.103,.046),Ot(t,c,0,.6,2.064,1.13,.019,.012),Ot(t,a,0,.34,-1.99,1.46,.096,.11);for(const p of[-2.063,2.074])Ot(t,c,0,.476,p,.424,.13,.012);for(const p of[-1,1]){Ot(t,f,p*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*p,Ot(t,d,p*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*p,Ot(t,r,p*.849,.965,.759,.229,.11,.164,.052),Ot(t,a,p*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*p,Ot(t,i,p*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61,Ot(t,i,p*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;for(const h of[-.94,-.232])Ot(t,c,p*.818,.81,h,.043,.038,.16);for(const h of[-1.285,1.27]){const S=Do(n,.792*p,.323,h),v=Do(S),x=xt(v,new Gi(.253,.072,8,26),s);x.rotation.y=sn/2,xt(v,new fi(.209,.209,.152,22),a).rotation.z=sn/2;const A=xt(v,new Gi(.183,.013,6,22),c,.091*p,0,0);A.rotation.y=sn/2;const b=Array.from({length:6},(E,R)=>new hi(.024,.181,.032).translate(.094*p,.091,0).rotateX(R*sn/3));xt(v,Va(b),c),b.forEach(E=>E.dispose()),o.push({axle:S,disk:v,z:h,s:p})}}const u=Wa(n,2.72,5.1);let m=0,g=0,_=0;return(p,h,S,v,x)=>{const{x:A,z:b,dir:E}=p,R=A-h.x,M=b-h.z,T=ba(R,M),w=(R*S.matrixWorld.elements[0]+M*S.matrixWorld.elements[2])/Math.max(.5,T);if(rl(T<28?.93/(1+.06*T*T):0,w),n.visible=T<66&&ba(S.position.x-A,S.position.z-b)>1.21,!n.visible)return;const C=Math.atan2((Ae(b+.75)-Ae(b-.75))*E,1.5*E),U=tt(A,b);n.position.set(A,U,b),n.rotation.y=C;let D=0,I=0,O=0;for(const j of o){const ie=A+j.s*.765*Uo(C)+j.z*bt(C),ae=b+j.z*Uo(C)-j.s*.765*bt(C),re=tt(ie,ae)-U+.0045*bt(p.distance*3.31+j.z);j.axle.position.y=.325+re,D+=re*.25,I+=Math.sign(j.z)*re/5.1,O+=j.s*re/3.06,j.disk.rotation.x=p.distance/.325}const B=_>p.speed+.008||p.speed<.1;_=p.speed;const F=D+.012*bt(p.distance*1.68)*Math.min(1,p.speed/3);for(let j=v;j>0;j-=.01){const ie=Math.min(.01,j);g+=((F-m)*136-g*15)*ie,m+=g*ie}t.position.y=m,t.rotation.x+=(-I+(B?.029:0)-t.rotation.x)*(1-Math.exp(-v*9)),t.rotation.z+=(O-t.rotation.z)*(1-Math.exp(-v*7)),u.rotation.x=-sn/2-I,d.color.setRGB(B?3.4:1.2,.034,.015),f.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+x.gold+x.glow)}}function qm(e){const n=on()?2.14:1.695,t=Do(e,n,tt(n,-9.46)+.011,-9.46);t.rotation.y=.29;const o=ln(8409910),i=ln(10002846,.4,.39),r=ln(8205863),a=Sr(16760427),s=on();if(s){Kt("bakso_cart_aluminium",0,.01,0,0,.94,30,t);const l=Do(e,4.87,tt(4.87,-7.49)-.012,-7.49);l.rotation.y=1.56;const u=m=>tt(l.position.x+m*Uo(l.rotation.y),l.position.z-m*bt(l.rotation.y))-l.position.y-.012;Kt("wooden_table",0,0,0,0,.76,18,l),Kt("plastic_chair",.79,u(.79),0,-1.48,.96,18,l),Kt("plastic_chair",-.79,u(-.79),0,1.6,.96,18,l),Kt("fish_sauce",.14,.57,.09,0,.82,18,l),Kt("chili_sauce",.24,.57,.08,0,.94,18,l)}let c;if(s)Ot(t,a,0,1.51,.06,.7,.024,.034);else{for(const u of[-.57,.57])for(const m of[-.27,.27])Ot(t,o,u,1.02,m,.047,2.05,.047);Ot(t,r,0,.51,0,1.19,.773,.63),Ot(t,o,0,.91,0,1.34,.074,.71),Ot(t,r,0,2,0,1.55,.073,1.13).rotation.x=.09;const l=Fn(512,116,(u,m,g)=>{u.fillStyle="#331f18",u.fillRect(0,0,m,g),u.strokeStyle="#ff895a",u.lineWidth=6,u.strokeRect(7,7,m-14,g-14),u.font="bold 73px sans-serif",u.textAlign="center",u.fillStyle="#ffda83",u.shadowColor="#fa6824",u.shadowBlur=11,u.fillText("BAKSO",256,84)});c=new Bt({map:l,side:Mt}),xt(t,new On(1.33,.301),c,0,1.818,.544),Ot(t,a,0,1.833,.189,1.11,.035,.058),xt(t,new fi(.202,.186,.295,20),i,.306,1.09,0),xt(t,new Gi(.2,.012,6,22),i,.306,1.242,0).rotation.x=sn/2;for(let u=0;u<4;u++)xt(t,new fi(.107,.062,.069,16),i,-.316,1+u*.046,0)}const f=Fn(64,64,l=>{const u=l.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"#fffaf2dd"),u.addColorStop(1,"#fffaf200"),l.fillStyle=u,l.fillRect(0,0,64,64)}),d=Array.from({length:8},()=>xt(t,new On(1,1),new Bt({side:Mt,transparent:!0,depthWrite:!1,map:f,opacity:.15})));return Wa(t,2.1,1.16),(l,u,m)=>{const _=.68+pt(u.gold+u.glow*2,0,1)*(.8+.05*bt(l*2.17));a.color.setRGB(1,.59,.32).multiplyScalar(_),c&&c.color.setRGB(1,.96,.87).multiplyScalar(_),d.forEach((p,h)=>{const S=(h/8+l*.59)%1;p.position.set(.31+.14*S*bt(7*S+l)+u.wind*S*.31,1.25+.55*S,.066*bt(l*3+S*6)),p.scale.setScalar(.126+.32*S),p.material.opacity=.28*bt(S*sn),p.lookAt(m.position)})}}function $m(e,n,t){const o=n.clone(!0),i=t===1,r=[1.73,2.63,3.38][t],a=[-10.15,-8.71,-7.31][t];e.add(o),o.scale.setScalar([.97,1.025,.935][t]),o.position.set(r,tt(r,a)+.016,a),o.rotation.y=[-3.05,1.02,.91][t];const s=v=>o.getObjectByName(v);o.traverse(v=>{v.isMesh&&(v.layers.enable(1),v.receiveShadow=!0,v.castShadow=!0,(v.parent.name==="Chest"||v.parent.name.startsWith("UpperArm")&&v.geometry.attributes.color.getZ(0)>v.geometry.attributes.color.getX(0))&&(v.material=v.material.clone(),v.material.color.set([10245442,4745845,13412184][t])))});const c=s("Head"),f=s("Chest"),d=s("Pelvis"),l=ln([9919806,11959894,13079664][t]),u=ln(2235160);c.clear(),xt(c,new fi(.061,.066,.16,10),l,0,.042,0),xt(c,new Xt(1,16,12),l,0,.151,-.009).scale.set(.093,.124,.101),xt(c,new Xt(1,14,10),u,0,.208,.015).scale.set(.104,.094,.112),xt(c,new Xt(1,10,7),l,0,.143,-.104).scale.set(.017,.025,.019);for(const v of[-1,1])xt(c,new Xt(1,8,5),u,.038*v,.164,-.101).scale.set(.013,.004,.004);const m=ln(9193273);xt(c,new Xt(1,10,7),m,0,.112,-.101).scale.set(.024,.005,.006);for(const v of[-1,1])xt(c,new Xt(1,9,7),l,.089*v,.15,.007).scale.set(.019,.032,.021),xt(c,new Xt(1,9,7),u,.037*v,.183,-.1).scale.set(.022,.005,.006);if(xt(c,new Xt(1,12,9),u,0,.169,.066).scale.set(.09,.101,.065),t===1){const v=ln(2108982);xt(c,new Xt(1,14,9),v,0,.236,-.003).scale.set(.114,.083,.128),xt(c,new Xt(1,13,7),v,0,.216,-.113).scale.set(.102,.009,.084)}t===2&&xt(c,new Xt(1,12,8),u,0,.218,.132).scale.set(.058,.068,.064);const g=s("UpperArmR"),_=s("ForearmR"),p=s("UpperArmL");i&&(Ot(_,u,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49,Ot(_,Sr(7839148),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49),Wa(o,1,.8);const h=["L","R"].map(v=>[s("Thigh"+v),s("Calf"+v),s("Shoe"+v)]),S=d.position.y;return(v,x)=>{if(t===2){const E=v%17,R=pt(E/3,0,1),M=pt((E-9)/3,0,1),T=R-M,w=pt(6*Math.min(T,1-T),0,1),C=3.87-2.07*T,U=-6.48-1.594*T;o.position.set(C,tt(C,U)+.014,U),o.rotation.y=.915+sn*pt((E-7.96)/1.03,0,1)+sn*pt((E-15.8)/1.15,0,1)-.73*pt((E-3)/.8,0,1)*(1-pt((E-7.42)/.54,0,1));const D=T*4*sn;d.position.y=S+.032*w*Math.abs(bt(D)),h.forEach(([I,O,B],F)=>{const j=D+sn*F;I.rotation.x=w*.46*bt(j),O.rotation.x=-w*.51*Math.max(0,Uo(j)*(E>9?-1:1)),B.rotation.x=-I.rotation.x-O.rotation.x})}const A=Math.hypot(o.position.x-x.position.x,o.position.z-x.position.z);if(o.visible=A<20&&A>.49,!o.visible)return;const b=v+t*1.4;d.position.x=.019*bt(b),f.rotation.y=bt(.77*b)*.086,c.rotation.x=i?-.31+.13*bt(b):-.065+.06*bt(b*2.6),c.rotation.y=.19*Uo(b*.88),g.rotation.x=i?.28:.12+.125*bt(b*1.82),_.rotation.x=i?1.95:.99+.55*bt(b*1.67),p.rotation.x=-.17+.1*bt(b)}}function Zm(e,n){const t=Ym(e),o=Do(e),i=qm(o),r=[0,1,2].map(c=>$m(o,n,c)),a=ln(12165756),s=Array.from({length:11},()=>xt(o,new On(.102,.061,2,1),a));return a.side=Mt,(c,f,d,l,u,m)=>{if(t(m,c,f,l,u),o.visible=ba(c.x-5,c.z+9)<31,!o.visible)return;const g=u.minute>355&&u.minute<1245&&u.rain<.8;o.visible=g,g&&(i(d,u,f),r.forEach(_=>_(d,f)),s.forEach((_,p)=>{const h=-12+p*1.54+.8*bt(p+d*.44),S=Ae(h)+(p%2?1:-1)*(1.96+u.wind*bt(1.38*d+p)*1.28),v=Math.max(0,bt(d*2.44+p*1.263));_.position.set(S,tt(S,h)+.017+u.wind*v*.12,h),_.rotation.set(-1.56+v*.33,p,.48*bt(p+d*1.9))}))}}const ti=4.38,Ni=-6.98,fr=5.96,_c=Ae(Ni)-1.07;function ur(e){if(e<0)return{x:ti+e,z:Je(ti+e)-.475};if(e>fr){const r=Ni-(e-fr);return{x:Ae(r)-1.07,z:r}}const n=e/fr,t=1-n,o=t*t*t*ti+3*t*t*n*6.78+3*t*n*n*(_c-.235)+n*n*n*_c,i=t*t*t*(Je(ti)-.475)+3*t*t*n*(Je(6.78)-.475)+3*t*n*n*(Ni+1.8)+n*n*n*Ni;return{x:o,z:i}}function vc(e){const n=ur(e),t=ur(e-.48),o=ur(e+.48),i=Math.hypot(o.z-t.z,o.x-t.x),r=Math.atan2(o.x-t.x,o.z-t.z),a=-Math.atan2(tt(o.x,o.z)-tt(t.x,t.z),i);return{...n,yaw:r,pitch:a,y:tt(n.x,n.z)}}const Qm=()=>({m:-13,speed:2.45,travel:0});function Jm(e,n,t,o,i){const{x:r,z:a,yaw:s}=vc(e.m),c=(e.m<-6?3.45:e.m<fr?2.64:6.3)*(1-.34*i),f=(_,p)=>(_-r)*Math.sin(s)+(p-a)*Math.cos(s),d=(_,p)=>Math.abs((_-r)*Math.cos(s)-(p-a)*Math.sin(s));let l=1/0;e.m<0&&o.some(_=>_.dir<0&&_.z>=Ni-4&&_.z<19)&&(l=Math.max(0,-e.m-.34)),d(t.x,t.z)<.89&&f(t.x,t.z)>-.33&&(l=Math.min(l,f(t.x,t.z)-1.72));for(const _ of o){const p=f(_.x,_.z);p>0&&d(_.x,_.z)<1.27&&(l=Math.min(l,p-(_.auto?3.8:2.66)))}for(const _ of[1.16,2.1,3.6]){const p=ur(e.m+_);wt(p.x,p.z,.29)&&(l=Math.min(l,_-1.16))}const u=Math.max(0,l),m=Math.min(c,Math.sqrt(5.2*u));e.speed+=pt(m-e.speed,-n*5.1,n*1.7);const g=Math.min(u,e.speed*n);return e.m+=g,e.travel+=g,g===0&&(e.speed=0),e.m>118&&Math.hypot(r-t.x,a-t.z)>75&&Math.hypot(ti-79-t.x,Je(ti-79)-t.z)>73&&(e.m=-79,e.speed=2.68),vc(e.m)}function xc(){const e=[];for(const n of[1,-1])for(let t=0;t<6;t++){const o=(n===1?-42:33)+(t-3)*155,i=n*1.07,r=5.25+(t*11+(n+1)*7)%17*.145;e.push({auto:n===1&&t===3,z:o,x:Ae(o)+i,speed:r,dir:n,desired:r,offset:i,distance:0})}return e}function e2(e,n,t,o,i,r){for(const a of e){const{dir:s}=a,c=(o-a.z)*s,f=t-Ae(o),d=Math.abs(f-a.offset),l=c>-.7&&c<15,u=s*(l&&!a.auto&&Math.abs(f)<.75?1.46:1.07);a.offset+=pt(u-a.offset,-n*.82,n*.82);let m=l&&d<(a.auto?1.17:.91)?c-(a.auto?2.56:1.94):1/0;r&&s===-1&&a.z>r.z&&Math.abs(r.x-Ae(r.z)-a.offset)<1.29&&(m=Math.min(m,a.z-r.z-3.23));for(const p of e){if(p===a||p.dir!==s)continue;const h=(p.z-a.z)*s;h>0&&(m=Math.min(m,h-(a.auto||p.auto?5.14:3.2)))}const g=Math.min(a.desired*(1-i*.29),Math.sqrt(Math.max(0,6.5*m)));a.speed+=pt(g-a.speed,-n*6.45,n*2.18);const _=Math.min(n*a.speed,Math.max(0,m));a.distance+=_,a.z+=_*s,a.z>529&&(a.z-=1018),a.z<-489&&(a.z+=1018),a.x=Ae(a.z)+a.offset}}const{PI:ii,sin:Ct,cos:yn,atan2:Zi,hypot:Yo}=Math,yi=(...e)=>new Me(...e),t2=yi(0,1,0);function Hn(e,n=0,t=0,o=0){const i=new In;return e.add(i),i.position.set(n,t,o),i}function Go(e){const n=[],t=(a,s,c,f,d)=>{const l=new Float32Array(a.attributes.position.count*3),u=new ye(s);for(let m=0;m<l.length;m+=3)u.toArray(l,m);a.setAttribute("color",new Yt(l,3)),a.clearGroups(),n.push(a.translate(c,f,d))};return{oval:(a,s,c,f,d,l,u,m=0,g=10)=>t(new Xt(1,g,Math.max(5,g/2|0)).scale(d,l,u).rotateX(m),a,s,c,f),rod:(a,s,c,f,d=f,l=7)=>{const u=yi(...c).sub(yi(...s)),m=new fi(d,f,u.length(),l);m.applyQuaternion(new zn().setFromUnitVectors(t2,u.normalize())),t(m,a,...yi(...s).lerp(yi(...c),.5).toArray())},add:t,done:()=>{const a=new at(Va(n),new oi({vertexColors:!0}));return a.name="life",a.receiveShadow=!0,e.add(a),n.forEach(s=>s.dispose()),a}}}function Vl(e,n,t){const o=new at(new On(n,t),Ze.shadow);o.rotation.x=-ii/2,o.position.y=.016,e.add(o)}function Mc(e,n){const t=Hn(e),o=Hn(t),i="#1d2022",r="#292c2d",a="#b9bab7",s="#5e6066",c=["#9e3926","#32464c","#dfd8c6","#404447"][n%4],f=["#8b6744","#335657","#5a6578","#6d4741"][n%4],d=[];for(const p of[-.61,.608]){const h=Hn(o,0,.295,p),S=Go(h);for(const[v,x,A]of[[.242,.053,i],[.188,.021,a],[.112,.012,s]])S.add(new Gi(v,x,7,28).rotateY(ii/2),A,0,0,0);for(let v=0;v<7;v++){const x=v*ii*2/7;S.rod(s,[0,0,0],[0,.185*Ct(x),.185*yn(x)],.019,.008,5)}S.rod(s,[-.095,0,0],[.095,0,0],.054),S.done(),d.push(h)}const{rod:l,oval:u,done:m}=Go(o);u(c,0,.62,-.403,.202,.171,.534,-.19,16),u(i,0,.765,-.359,.194,.077,.449,-.11,14),u(r,0,.335,-.255,.149,.153,.28,.04),u(r,0,.321,.164,.21,.059,.31),u(c,0,.644,.421,.225,.365,.113,.31,14),u(c,0,.601,.617,.102,.053,.242,.085),u(c,0,1.002,.51,.215,.116,.157,.13,14),u("#fdf4d7",0,1.006,.633,.14,.073,.05),u("#e74927",0,.723,-.886,.122,.055,.042),l(s,[0,.74,.47],[0,1,.439],.044),l(s,[-.39,.974,.329],[.39,.974,.329],.022),l(s,[.144,.21,-.787],[.145,.25,-.166],.063),u("#313436",0,.861,-.18,.19,.134,.18),u(f,0,1.142,-.12,.237,.33,.167,.17,14),u("#383c40",0,1.348,-.076,.188,.079,.138),u(n%3===1?"#c7c4ad":"#292e36",0,1.535,-.031,.154,.18,.163,-.08,16),u("#203038",0,1.544,.055,.15,.099,.101),u("#414348",0,1.434,.05,.125,.056,.093);for(const p of[-1,1]){l(s,[.083*p,.295,.608],[p*.061,.843,.414],.023),l(s,[.094*p,.295,-.61],[.09*p,.345,-.17],.022),l(a,[.265*p,.96,.367],[.345*p,1.206,.343],.008),u(r,.346*p,1.202,.34,.083,.042,.019);const h=[.121*p,.843,-.168],S=[.181*p,.713,.206],v=[.161*p,.444,.097];l("#344052",h,S,.104,.081),u("#344052",...S,.082,.084,.08),l("#324055",S,v,.078,.057),u("#29262b",p*.162,.402,.157,.069,.044,.127);const x=[p*.191,1.306,-.079],A=[p*.28,1.036,.046],b=[p*.313,.99,.322];u(f,...x,.08,.08,.08),l(f,x,A,.079,.061),u(f,...A,.06,.062,.068),l(f,A,b,.062,.042),u(r,...b,.049,.045,.061)}m();const g=new at(new Xt(1,10,6),new Bt({color:"#fff4be"}));g.scale.set(.114,.059,.036),g.position.set(0,1.01,.662),o.add(g),Vl(t,1.05,2.82);const _=new at(new On(3.18,6.9),Ze.pools.clone());return _.name="pools",_.material.color.setRGB(1,.99,.82),_.rotation.x=-ii/2,_.position.set(0,.023,3.18),t.add(_),{root:t,body:o,wheels:d,lamp:g,beam:_}}function n2(e,n){const t=Hn(e),o=Hn(t,0,.201,0),i=Hn(o,0,.082,.122),r=["#995226","#e6cd9c","#553b30","#b87539"][n%4],a=Go(o),s=Go(i);a.oval(r,0,0,0,.109,.116,.176,.11,12);for(const f of[-1,1]){a.oval(n%2?"#ae703c":"#6b4229",f*.078,0,-.027,.043,.083,.141,.17);for(let d=0;d<3;d++)a.oval(d%2?"#293a36":"#392820",(.026+d*.009)*f,.078+d*.019,-.159,.023,.029,.118,.53+.27*d);s.oval("#2f241f",f*.042,.071,.049,.008,.008,.009)}s.oval(r,0,.02,.014,.055,.105,.056,.3),s.oval(r,0,.071,.036,.047,.051,.052),s.rod("#dba343",[0,.063,.067],[0,.052,.129],.022,.002),s.oval("#b43220",0,.12,.033,.012,.025,.039),s.oval("#aa241a",0,.032,.077,.013,.025,.011),a.done(),s.done();const c=[-1,1].map(f=>{const d=Hn(t,f*.043,.144,0),l=Go(d);l.rod("#b68241",[0,0,0],[0,-.129,.004],.01,.007);for(const u of[-1,1])l.rod("#b98241",[0,-.129,.004],[.021*u,-.133,.054],.006,.002);return l.done(),d});return Vl(t,.42,.58),{root:t,bird:o,face:i,feet:c}}function o2(e){const n=Hn(e),t=Go(n);t.oval("#2b3332",0,0,0,.032,.031,.136),t.done();const o=[-1,1].map(i=>{const r=Hn(n),a=Go(r);return a.rod("#29312e",[0,0,.031],[i*.12,.03,0],.031,.021,4),a.rod("#29312e",[i*.12,.03,0],[i*.247,0,-.102],.024,.001,4),a.done(),r});return{obj:n,wings:o}}function i2(e,n){const t=Hn(e),o=xc(),i=Array.from({length:4},(g,_)=>Mc(t,_)),r=Mc(t,5),a=Qm(),s=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[.32,-1],[-.48,-1],[-42,-1],[-63,1]].map(([g,_],p)=>{const h=n2(t,p);return p%3===1&&h.root.scale.setScalar(.73),{...h,x:g,z:p===4||p===5?-8.31:Je(g)+_*1.02,phase:3*p}}),c=Array.from({length:6},()=>o2(t)),f=new Bt({color:16773016}),d=Array.from({length:29},(g,_)=>{const p=new at(new Xt(.013,5,4),f);t.add(p);const h=-27+35*Math.abs(Ct(_*8.1)),S=Je(h)+(_%2?1:-1)*(2.8+1.3*Ct(_));return{m:p,x:h,z:S,y:tt(h,S)+1.41+Ct(_*.78)*.75}}),l=Zm(t,n);let u=0,m=!1;return(g,_,p,h,S,v=!1)=>{const x=(v||g.cinema||ar.life)&&!S;if(t.visible=x,!x){Us(0,0,0),rl(0,0);return}u+=p;const A=u;g.cinema&&!m&&(u=0,o.splice(0,o.length,...xc()),o[3].z=-34,o[3].speed=o[3].desired=5.88),m=g.cinema;const b=Jm(a,p,g,o,h.rain),E=Yo(b.x-g.x,b.z-g.z);r.root.visible=E<68&&Yo(b.x-_.position.x,b.z-_.position.z)>1,r.root.visible&&(r.root.position.set(b.x,b.y+.01,b.z),r.root.rotation.set(b.pitch,b.yaw,0,"YXZ"),r.body.rotation.z=a.m>0&&a.m<5.96?.084*Ct(a.m/5.96*ii)*Math.min(1,a.speed*.45):0,r.wheels.forEach(C=>C.rotation.x=a.travel/.295),r.lamp.material.color.setRGB(1,.88,.61).multiplyScalar(.86+h.glow*2.3),r.beam.visible=h.glow>.04,r.beam.material.opacity=h.glow*.61),e2(o,p,g.x,g.z,h.rain,a.m>2?b:void 0),g.autoX=o[3].x,g.autoZ=o[3].z,l(g,_,A,p,h,o[3]);let R=0,M=45,T=0,w=0;for(const C of o){if(C===o[3])continue;const{x:U,z:D,dir:I}=C,O=U-g.x,B=D-g.z,F=Yo(O,B);if(F>88||R>=i.length)continue;const{root:j,body:ie,wheels:ae,lamp:re,beam:Ee}=i[R++],K=Zi((Ae(D+.7)-Ae(D-.7))*I,1.4*I),ee=tt(U+.6*Ct(K),D+.6*yn(K))-tt(U-.6*Ct(K),D-.6*yn(K));j.visible=Yo(_.position.x-U,_.position.z-D)>.92,j.position.set(U,tt(U,D)+.009,D),j.rotation.set(-Zi(ee,1.2),K,0,"YXZ"),ie.rotation.z=.014*Ct(2.2*A+I),re.material.color.setRGB(1,.88,.61).multiplyScalar(.85+h.glow*2.5),Ee.visible=h.glow>.04,Ee.material.opacity=h.glow*.65,ae.forEach(te=>te.rotation.x=C.distance/.295),F<M&&(M=F,T=(O*_.matrixWorld.elements[0]+B*_.matrixWorld.elements[2])/Math.max(1,F),w=C.speed)}for(;R<i.length;R++)i[R].root.visible=!1;E<M&&(M=E,w=a.speed,T=((b.x-g.x)*_.matrixWorld.elements[0]+(b.z-g.z)*_.matrixWorld.elements[2])/Math.max(1,E)),Us(M>=45?0:1/(1+.105*M*M),T,w),s.forEach(({root:C,bird:U,face:D,feet:I,x:O,z:B,phase:F},j)=>{const ie=A*.68+F,ae=yn(ie),re=A*11+F,Ee=O-g.x,K=B-g.z,ee=Yo(Ee,K);if(C.visible=ee<31&&h.day>.18&&h.rain<.58,!C.visible)return;const te=pt(2.32-ee,0,1);let ne=O+.72*Ct(ie)+te*Ee/(ee+.25),ve=B+.19*Ct(2*ie)+te*K/(ee+.25);wt(ne,ve,.095)&&(ne=O,ve=B),C.position.set(ne,tt(ne,ve),ve);const Z=Zi(.72*ae,.38*yn(ie*2));C.rotation.y+=Zi(Ct(Z-C.rotation.y),yn(Z-C.rotation.y))*(1-Math.exp(-p*7));const ue=Math.max(0,1-Math.abs(ae)*2.8)*(.5+.5*yn(13*A));U.rotation.x=ue*1.03+.04*Ct(re),U.position.y=.201+.009*Math.abs(Ct(re)*ae),D.rotation.x=.82*ue+.1*Ct(re),I.forEach((He,Be)=>He.rotation.x=(Be?1:-1)*.5*Ct(re)*Math.abs(ae))}),c.forEach(({obj:C,wings:U},D)=>{const I=.34*A+D*.19,O=9+22*Ct(I)+D*1.3,B=-7+23*yn(I)-D*1.9;C.visible=h.day>.32&&h.rain<.45&&Yo(O-g.x,B-g.z)<75;const F=pt((u-1.38-D*.102)/6,0,1),j=F*F*(3-2*F),ie=6.78-.244*D,ae=-5.3-.32*D,re=tt(ie,ae)+.141;C.position.set(ie+(O-ie)*j,re+(12.3+.58*D+1.3*Ct(I*3.1)-re)*F,ae+(B-ae)*j),C.rotation.set(-.13*yn(3.1*I),I+ii/2,.21*Ct(I*2),"YXZ"),U.forEach((Ee,K)=>Ee.rotation.z=(K?1:-1)*(.13+.82*yn(A*39+D)*Math.max(0,Ct(A*2.9+D))))}),d.forEach(({m:C,x:U,y:D,z:I},O)=>{const B=Ct(A*2.61+O*3.64);C.visible=h.night>.28&&h.rain<.27&&B>.02,C.visible&&(C.position.set(U+Ct(A*.66+O),D+.3*Ct(A*.93+O),I+.6*yn(A*.45+O)),C.scale.setScalar(B))})}}const ri=512,ni=new Float32Array(ri*ri);function ki(e,n,t,o){const i=256+2*e,r=256+2*n,a=t*2,s=1/(a*a);for(let c=Math.max(0,Math.ceil(r-a));c<=Math.min(511,r+a);c++)for(let f=Math.max(0,Math.ceil(i-a));f<=Math.min(511,i+a);f++){const d=Math.max(0,1-((f-i)**2+(c-r)**2)*s);ni[c*ri+f]+=o*d*d}}function r2(e,n){const t=256+2*e,o=256+2*n,i=Math.floor(t),r=Math.floor(o),a=t-i,s=o-r,c=r*ri+i,f=(1-s)*(ni[c]*(1-a)+ni[c+1]*a)+s*(ni[c+ri]*(1-a)+ni[c+ri+1]*a);return Math.min(1,(127-Math.max(Math.abs(e),Math.abs(n)))/16)*f/(1+f)}const a2=new Set(["far","shadow","bulbs","pools","meadow"]),s2=new Set(["cement","teras","solid","palm"]);function c2(e){const n=Math.cos(En.yaw),t=Math.sin(En.yaw);for(const[o,i]of e){if(a2.has(i))continue;const r=o.geometry,a=r.boundingSphere;if(Math.max(Math.abs(a.center.x),Math.abs(a.center.z))>127+a.radius)continue;const s=r.attributes.position.array,c=r.attributes.color.array,f=s2.has(i);for(let d=0;d<s.length;d+=3){const l=s[d],u=s[d+2];if(Math.abs(l)>=127||Math.abs(u)>=127)continue;const m=Math.max(0,s[d+1]-rt(l,u)),g=r2(l,u)*Math.max(0,1-m/7);if(f&&m>.02&&m<2.55){const p=(1-m/2.55)*(.8-.36*g);c[d]*=1+.139*p,c[d+1]*=1+.084*p,c[d+2]*=1+.026*p}if(l>0&&l<7&&u>-15.7&&u<-10.1&&m<4.4){const p=l-En.x,h=u-En.z,S=p*n-h*t,v=p*t+h*n;if(Math.abs(S)<2.6&&v>1.76&&v<4.56){const x=1-.74*Math.min(1,(4.56-v)/1.91);c[d]*=x,c[d+1]*=x,c[d+2]*=x}}const _=f?1-.27*Math.max(0,1-m/.85):1;c[d]*=_*(1-.52*g),c[d+1]*=_*(1-.44*g),c[d+2]*=_*(1-.32*g)}}ni.fill(0)}const{sin:$r,cos:Qi,PI:Ji}=Math,ut=Pi.lerp;function l2(e){const n=x=>e.getObjectByName(x),t=n("Pelvis"),o=n("Chest"),i=n("Head"),r=["L","R"].map((x,A)=>({s:A?1:-1,upper:n("Thigh"+x),lower:n("Calf"+x),shoe:n("Shoe"+x),arm:n("UpperArm"+x),elbow:n("Forearm"+x)})),a=new Me(0,-1,0),s=new Me,c=new Me,f=new Me,d=new zn,l=new zn,u=new zn,m=new Da;let g=0,_=0,p=0,h=0,S=1;function v(x,A,b,E){const R=-x.lower.position.y,M=-x.shoe.position.y,T=pt(s.length(),.045,R+M-1e-4);s.normalize();const w=(R*R-M*M+T*T)/(2*T);c.addScaledVector(s,-c.dot(s)).normalize(),f.copy(s).multiplyScalar(w).addScaledVector(c,Math.sqrt(Math.max(0,R*R-w*w))),s.multiplyScalar(T).sub(f),d.setFromUnitVectors(a,f.normalize()),l.setFromUnitVectors(a,s.normalize()),u.setFromEuler(m.set(A,b,0)),x.upper.quaternion.slerp(d,E),x.lower.quaternion.slerp(d.invert().multiply(l),E),x.shoe.quaternion.slerp(l.invert().multiply(u),E)}return function(A,b){if(A.riding||A.portrait){g=_=p=h=0;return}const E=1-Math.exp(-b*19),R=Math.hypot(A.localRight,A.localForward);R>.09&&(_=ut(_,A.localRight/R,E),g=ut(g,A.localForward/R,E));const M=pt(Math.abs(A.turning)*.32,0,1);p=ut(p,pt(R/.84,0,1),E),A.airborne&&h<.03&&(S=Qi(A.stride*Ji*2)>0?1:-1),h=ut(h,A.airborne?1:0,1-Math.exp(-b*(A.airborne?17:23)));const{duck:T,prone:w,landing:C}=A,U=M*(1-p)*(1-w),D=1-h,I=Math.max(p,U,T,w,h,C),O=A.stride*2*Ji,B=Qi(O),F=$r(O),j=pt((A.speed-1.8)/1.9,0,1)*(1-T),ie=_*_,ae=ie*p,re=D*p,Ee=Math.max(0,-g),K=re*(1-w),ee=pt(A.peekX,-1.12,1.12)*(1-.64*w),te=-B*g*K*(.15+.08*j);if(i.rotation.y-=ee*.68,i.rotation.x-=pt(A.lookPitch-.105,-.44,.7)*.36,I<.001){o.rotation.y-=ee*.19;return}const ne=T*(1-w),ve=$r(O+j*.45)**2,Z=.811+.048*ve-.062*j-.035*ae,ue=ut(ut(.862,Z,p),.556+.035*ve*re,T);t.position.y=ut(t.position.y,ut(ue,.157+.015*re*Qi(2*O),w)-.119*C-.072*h,Math.min(1,I*1.6)),t.position.x=ut(t.position.x,.024*F*re+.031*re*w*B,I),t.position.z=.065*ne+.055*C,t.rotation.y=ut(t.rotation.y,-.25*te+.082*w*B*p,I);const He=-.031-(.05+.17*j)*g*p-.36*ne-.17*h-.26*C,Be=ut(He,-1.31,w);o.rotation.x=ut(o.rotation.x,Be,I),o.rotation.z=ut(o.rotation.z,-_*re*(.065+.1*j)+.026*K*F,I),o.rotation.y=ut(o.rotation.y,te-.135*_*K-.115*w*B*p,I)-ee*.19,i.rotation.x=ut(i.rotation.x,-Be*.85-.32*pt(A.lookPitch-.105,-.45,.58),I),i.rotation.y=ut(i.rotation.y,-te*.67+.09*_*K-ee*.68,I);for(const Pe of r){const{s:N,arm:Qe,elbow:ke}=Pe,ze=(A.stride+(N>0?0:.5))%1,Se=.5-.172*j,et=Math.max(0,(ze-Se)/(1-Se)),Ce=$r(Ji*et)**2,L=et?-.5*Qi(Ji*et):.5-ze/Se,y=(.7+.14*j-.208*ne)*(1-.41*ie),W=re*y*L;let J=N*(.032+.052*ne+.029*ae)+_*W-.62*t.position.x;J=N*Math.max(-.035,N*J);let se=-g*W+.057*_*re*N-.043*N*(1-p)+U*.085*B*N*Math.sign(A.turning),Q=.112+.008-t.position.y+Ce*((.106+.17*j)*re+.064*U);const be=S===N;J=ut(J,N*.05,h),se=ut(se,be?-.25:.23,h),Q=ut(Q,be?-.34-.12*pt(-A.vy/4,0,1):-.495,h);const de=N*B*re;s.set(ut(J,N*(.089+.053*de),w),ut(Q,-.024+.052*Ce*re,w),ut(se,.684-.072*de,w)),c.set(N*(.11+.22*ne+.9*w)+.34*_*K,-.07*w,-1+.91*w);const Le=ut(-(.22+.31*j)*Ce*re*(1-1.4*Ee)-.29*h,-1.12,w);v(Pe,Le,-N*(.086+.13*ne+.23*w)-_*K*.23,I);const k=-N*B*K*(.32+.36*j)*(g+.22*_)-.13-.26*j+.17*ne+.09*C+h*(be?-.5:.45),oe=.35+j*.89+.48*ne+.32*ae+.52*h;Qe.rotation.x=ut(Qe.rotation.x,ut(k,1.61-.28*de,w),I),Qe.rotation.z=ut(Qe.rotation.z,N*(.146+.19*ae+.32*h+.17*C+.21*w)-.16*B*_*re,I),ke.rotation.x=ut(ke.rotation.x,ut(oe,1.22+.29*de,w),I),ke.rotation.z=ut(ke.rotation.z,-N*(.065+.16*ne+.27*w),I)}}}const Io=(...e)=>new Me(...e),{sin:dr,cos:pr,PI:Xa}=Math,po="#b2b8b6",hr="#191d22",f2="#e9642f",Yn="#243038",Wl="#ffa329",u2=Io(0,1,0);function Ci(e){const n=new In,t=[];e.add(n);function o(c,f,d){c.clearGroups();const l=new Float32Array(c.attributes.position.count*3),u=new ye(f);for(let m=0;m<l.length;m+=3)u.toArray(l,m);c.setAttribute("color",new Yt(l,3)),c.translate(...d),t.push(c)}function i(c,f,d,l=f2,u=8){const m=Io(...f).sub(Io(...c)),g=Io(...c).lerp(Io(...f),.5),_=new fi(d,d,m.length(),u);_.applyQuaternion(new zn().setFromUnitVectors(u2,m.normalize())),o(_,l,g.toArray())}function r(c,f,d,l=[0,0,0],u=36){o(new Gi(c,f,7,u).rotateY(Xa/2),d,l)}function a(c,f,d){o(new hi(...f),d,c)}function s(){const c=new at(Va(t),new Vo({vertexColors:!0,roughness:.62,metalness:.16}));c.receiveShadow=!0,n.add(c);for(const f of t)f.dispose();return n}return{group:n,tube:i,torus:r,box:a,put:o,finish:s}}function Sc(e,n){const t=Ci(e);t.torus(.317,.028,hr),t.torus(.289,.014,po),t.torus(.283,.007,Yn),t.tube([-.079,0,0],[.079,0,0],.024,po),t.torus(.071,.006,po,[-.041,0,0],18);for(let i=0;i<22;i++){const r=2*Xa*i/22;t.tube([i%2?.036:-.036,0,0],[0,.286*pr(r),.286*dr(r)],.00165,"#929da4",4)}for(const i of[-1,1])t.box([0,i*.224,0],[.024,.046,.087],Wl);const o=t.finish();return o.position.set(0,.345,n),o}function d2(e){const n=new In;e.add(n);const t=Ci(n),o=[0,.304,.052],i=[0,.745,.168],r=[0,.789,-.397];t.tube(o,[0,.693,-.437],.038),t.tube(i,r,.026),t.tube(o,i,.03),t.tube(i,[0,.85,.19],.019,po),t.tube([0,.666,-.438],[0,.85,-.38],.034),t.tube([-.07,.304,.052],[.07,.304,.052],.041,Yn),t.torus(.096,.009,Yn,[.063,.304,.052],26),t.torus(.048,.008,po,[.063,.345,.55],20);for(const v of[-1,1]){const x=[v*.062,.345,.55];t.tube([v*.037,.304,.052],x,.016),t.tube(i,x,.014),t.tube([.066,.304+v*.095,.052],[.066,.345+v*.048,.55],.005,Yn,5)}t.put(new Xt(1,14,7).scale(.084,.032,.123),hr,[0,.851,.19]),t.box([0,.845,.1],[.074,.038,.133],hr),t.box([0,.795,.223],[.063,.035,.024],"#ea2316"),t.tube([0,.48,-.122],[0,.587,-.223],.04,"#fff1cd"),t.finish();const a=Ci(n);a.group.position.z=-.535;for(const v of[-1,1])a.tube([.059*v,.345,0],[.047*v,.676,.095],.018,Yn),a.tube([.047*v,.676,.095],[0,.691,.1],.019,Yn),a.tube([0,.98,.065],[.203*v,1.011,.083],.014,po),a.tube([.194*v,1.01,.083],[.315*v,1.01,.101],.021,hr),a.tube([.184*v,1.011,.072],[.274*v,.99,.024],.008,Yn);a.tube([0,.808,.145],[0,.951,.167],.018,po),a.tube([0,.951,.167],[0,.98,.065],.021,Yn),a.box([0,.947,.048],[.063,.041,.038],"#fff8d4"),a.finish();const s=Sc(a.group,0),c=Sc(n,.55),f=[-1,1].map(v=>{const x=Ci(n);x.box([0,0,0],[.112,.024,.088],Yn),x.box([0,0,.046],[.079,.012,.005],Wl);const A=Ci(n);return A.tube([0,0,0],[0,.164,0],.012,po),A.group.position.set(v*.081,.304,.052),{s:v,foot:x.finish(),lever:A.finish()}}),d=v=>e.getObjectByName(v),l=d("Pelvis"),u=d("Chest"),m=d("Head"),g=f.map(({s:v})=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(x=>d(x+(v<0?"L":"R")))),_=new Me;function p(v,x,A,b,E,R,M){const T=M*Math.acos(Pi.clamp((E*E+R*R-A*A-b*b)/(2*A*b),-1,1)),w=Math.atan2(R,E)-Math.atan2(b*dr(T),A+b*pr(T));return v.rotation.set(w,0,0),x.rotation.set(T,0,0),w+T}let h=1;function S(v,x){if(n.visible=v.riding,!v.riding){h=1;return}h+=((v.speed<.22?1:0)-h)*(1-Math.exp(-x*13));const A=v.pedalPhase,b=Math.min(1,v.speed/2.4),E=.012*b*dr(A);s.rotation.x=c.rotation.x=-v.odometer/.345,a.group.rotation.y=-v.steering*.41,l.position.set(E-.024*h,.955+.006*b*pr(A*2)-.079*h,.177-.069*h),l.rotation.set(0,0,E*1.2);const R=-.5-.11*b;u.rotation.set(R,E*1.8,-E*1.8),m.rotation.set(-R*.92,-v.steering*.28,E);for(let M=0;M<2;M++){const{s:T,foot:w,lever:C}=f[M],[U,D,I,O,B]=g[M],F=A+(T===1?0:Xa);C.rotation.x=-F,w.position.set(.114*T,.304+.164*pr(F),.052-.164*dr(F));const j=M===0?h:0,ie=l.position.y-.008-Pi.lerp(w.position.y+.126,.113,j),ae=Pi.lerp(l.position.z-w.position.z-.081,.061,j),re=p(U,D,.39,.377,ie,ae,-1);U.rotation.z=(.034+.147*j)*T,I.rotation.set(-re,0,-U.rotation.z),_.set(.254*T,1.01,.092).applyQuaternion(a.group.quaternion).add(a.group.position).sub(l.position).applyAxisAngle(Io(0,0,1),-l.rotation.z).sub(u.position).applyAxisAngle(Io(1,0,0),-R).sub(O.position),p(O,B,.288,.308,-_.y,-_.z,1),O.rotation.z=T*.088}}return{animate:S,vehicle:n}}class p2 extends Cu{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new v2(t)}),this.register(function(t){return new x2(t)}),this.register(function(t){return new y2(t)}),this.register(function(t){return new C2(t)}),this.register(function(t){return new P2(t)}),this.register(function(t){return new S2(t)}),this.register(function(t){return new E2(t)}),this.register(function(t){return new b2(t)}),this.register(function(t){return new T2(t)}),this.register(function(t){return new _2(t)}),this.register(function(t){return new A2(t)}),this.register(function(t){return new M2(t)}),this.register(function(t){return new w2(t)}),this.register(function(t){return new R2(t)}),this.register(function(t){return new m2(t)}),this.register(function(t){return new L2(t)}),this.register(function(t){return new U2(t)})}load(n,t,o,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const f=Li.extractUrlBase(n);a=Li.resolveURL(f,this.path)}else a=Li.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){i?i(f):console.error(f),r.manager.itemError(n),r.manager.itemEnd(n)},c=new al(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(f){try{r.parse(f,a,function(d){t(d),r.manager.itemEnd(n)},s)}catch(d){s(d)}},o,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,o,i){let r;const a={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===Xl){try{a[$e.KHR_BINARY_GLTF]=new D2(n)}catch(l){i&&i(l);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new K2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const l=this.pluginCallbacks[d](f);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[l.name]=l,a[l.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const l=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(l){case $e.KHR_MATERIALS_UNLIT:a[l]=new g2;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[l]=new I2(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[l]=new N2;break;case $e.KHR_MESH_QUANTIZATION:a[l]=new O2;break;default:u.indexOf(l)>=0&&s[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}f.setExtensions(a),f.setPlugins(s),f.parse(o,i)}parseAsync(n,t){const o=this;return new Promise(function(i,r){o.parse(n,t,i,r)})}}function h2(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class m2{constructor(n){this.parser=n,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let o=0,i=t.length;o<i;o++){const r=t[o];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,o="light:"+n;let i=t.cache.get(o);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let f;const d=new ye(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],dn);const l=c.range!==void 0?c.range:0;switch(c.type){case"directional":f=new Oa(d),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new ha(d),f.distance=l;break;case"spot":f=new Pu(d),f.distance=l,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,f.angle=c.spot.outerConeAngle,f.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return f.position.set(0,0,0),qn(f,c),c.intensity!==void 0&&(f.intensity=c.intensity),f.name=t.createUniqueName(c.name||"light_"+n),i=Promise.resolve(f),t.cache.add(o,i),i}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,o=this.parser,r=o.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return o._getNodeRef(t.cache,s,c)})}}class g2{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(n,t,o){const i=[];n.color=new ye(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;n.color.setRGB(a[0],a[1],a[2],dn),n.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(o.assignTexture(n,"map",r.baseColorTexture,io))}return Promise.all(i)}}class _2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class v2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(o.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(o.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(o.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Gt(s,s)}return Promise.all(r)}}class x2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class M2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(o.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(o.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class S2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],dn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(o.assignTexture(t,"sheenColorMap",a.sheenColorTexture,io)),a.sheenRoughnessTexture!==void 0&&r.push(o.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class E2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(o.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class b2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(o.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(s[0],s[1],s[2],dn),Promise.all(r)}}class T2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const i=this.parser.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class A2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(o.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(s[0],s[1],s[2],dn),a.specularColorTexture!==void 0&&r.push(o.assignTexture(t,"specularColorMap",a.specularColorTexture,io)),Promise.all(r)}}class R2{constructor(n){this.parser=n,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(o.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class w2{constructor(n){this.parser=n,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const o=this.parser.json.materials[n];return!o.extensions||!o.extensions[this.name]?null:Vn}extendMaterialParams(n,t){const o=this.parser,i=o.json.materials[n];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(o.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class y2{constructor(n){this.parser=n,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,o=t.json,i=o.textures[n];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(o.extensionsRequired&&o.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,a)}}class C2{constructor(n){this.parser=n,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,o=this.parser,i=o.json,r=i.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=i.images[a.source];let c=o.textureLoader;if(s.uri){const f=o.options.manager.getHandler(s.uri);f!==null&&(c=f)}return o.loadTextureImage(n,a.source,c)}}class P2{constructor(n){this.parser=n,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,o=this.parser,i=o.json,r=i.textures[n];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],s=i.images[a.source];let c=o.textureLoader;if(s.uri){const f=o.options.manager.getHandler(s.uri);f!==null&&(c=f)}return o.loadTextureImage(n,a.source,c)}}class L2{constructor(n){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,o=t.bufferViews[n];if(o.extensions&&o.extensions[this.name]){const i=o.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=i.byteOffset||0,f=i.byteLength||0,d=i.count,l=i.byteStride,u=new Uint8Array(s,c,f);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,l,u,i.mode,i.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(d*l);return a.decodeGltfBuffer(new Uint8Array(m),d,l,u,i.mode,i.filter),m})})}else return null}}class U2{constructor(n){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,o=t.nodes[n];if(!o.extensions||!o.extensions[this.name]||o.mesh===void 0)return null;const i=t.meshes[o.mesh];for(const f of i.primitives)if(f.mode!==vn.TRIANGLES&&f.mode!==vn.TRIANGLE_STRIP&&f.mode!==vn.TRIANGLE_FAN&&f.mode!==void 0)return null;const a=o.extensions[this.name].attributes,s=[],c={};for(const f in a)s.push(this.parser.getDependency("accessor",a[f]).then(d=>(c[f]=d,c[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const d=f.pop(),l=d.isGroup?d.children:[d],u=f[0].count,m=[];for(const g of l){const _=new un,p=new Me,h=new zn,S=new Me(1,1,1),v=new Na(g.geometry,g.material,u);for(let x=0;x<u;x++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&h.fromBufferAttribute(c.ROTATION,x),c.SCALE&&S.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(p,h,S));for(const x in c)if(x==="_COLOR_0"){const A=c[x];v.instanceColor=new Lu(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);sl.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return d.isGroup?(d.clear(),d.add(...m),d):m[0]}))}}const Xl="glTF",Si=12,Ec={JSON:1313821514,BIN:5130562};class D2{constructor(n){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Si),o=new TextDecoder;if(this.header={magic:o.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xl)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Si,r=new DataView(n,Si);let a=0;for(;a<i;){const s=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Ec.JSON){const f=new Uint8Array(n,Si+a,s);this.content=o.decode(f)}else if(c===Ec.BIN){const f=Si+a;this.body=n.slice(f,f+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class I2{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const o=this.json,i=this.dracoLoader,r=n.extensions[this.name].bufferView,a=n.extensions[this.name].attributes,s={},c={},f={};for(const d in a){const l=Ta[d]||d.toLowerCase();s[l]=a[d]}for(const d in n.attributes){const l=Ta[d]||d.toLowerCase();if(a[d]!==void 0){const u=o.accessors[n.attributes[d]],m=ai[u.componentType];f[l]=m.name,c[l]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(l,u){i.decodeDracoFile(d,function(m){for(const g in m.attributes){const _=m.attributes[g],p=c[g];p!==void 0&&(_.normalized=p)}l(m)},s,f,dn,u)})})}}class N2{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class O2{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class Kl extends Xu{constructor(n,t,o,i){super(n,t,o,i)}copySampleValue_(n){const t=this.resultBuffer,o=this.sampleValues,i=this.valueSize,r=n*i*3+i;for(let a=0;a!==i;a++)t[a]=o[r+a];return t}interpolate_(n,t,o,i){const r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,c=s*2,f=s*3,d=i-t,l=(o-t)/d,u=l*l,m=u*l,g=n*f,_=g-f,p=-2*m+3*u,h=m-u,S=1-p,v=h-u+l;for(let x=0;x!==s;x++){const A=a[_+x+s],b=a[_+x+c]*d,E=a[g+x+s],R=a[g+x]*d;r[x]=S*A+v*b+p*E+h*R}return r}}const F2=new zn;class B2 extends Kl{interpolate_(n,t,o,i){const r=super.interpolate_(n,t,o,i);return F2.fromArray(r).normalize().toArray(r),r}}const vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ai={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bc={9728:Oo,9729:no,9984:kc,9985:or,9986:Ti,9987:Po},Tc={33071:Gc,33648:Bc,10497:ci},Zr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ta={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},co={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},G2={CUBICSPLINE:void 0,LINEAR:ll,STEP:Vu},Qr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function k2(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Vo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),e.DefaultMaterial}function To(e,n,t){for(const o in t.extensions)e[o]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[o]=t.extensions[o])}function qn(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function H2(e,n,t){let o=!1,i=!1,r=!1;for(let f=0,d=n.length;f<d;f++){const l=n[f];if(l.POSITION!==void 0&&(o=!0),l.NORMAL!==void 0&&(i=!0),l.COLOR_0!==void 0&&(r=!0),o&&i&&r)break}if(!o&&!i&&!r)return Promise.resolve(e);const a=[],s=[],c=[];for(let f=0,d=n.length;f<d;f++){const l=n[f];if(o){const u=l.POSITION!==void 0?t.getDependency("accessor",l.POSITION):e.attributes.position;a.push(u)}if(i){const u=l.NORMAL!==void 0?t.getDependency("accessor",l.NORMAL):e.attributes.normal;s.push(u)}if(r){const u=l.COLOR_0!==void 0?t.getDependency("accessor",l.COLOR_0):e.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c)]).then(function(f){const d=f[0],l=f[1],u=f[2];return o&&(e.morphAttributes.position=d),i&&(e.morphAttributes.normal=l),r&&(e.morphAttributes.color=u),e.morphTargetsRelative=!0,e})}function z2(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,o=n.weights.length;t<o;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let o=0,i=t.length;o<i;o++)e.morphTargetDictionary[t[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function V2(e){let n;const t=e.extensions&&e.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Jr(t.attributes):n=e.indices+":"+Jr(e.attributes)+":"+e.mode,e.targets!==void 0)for(let o=0,i=e.targets.length;o<i;o++)n+=":"+Jr(e.targets[o]);return n}function Jr(e){let n="";const t=Object.keys(e).sort();for(let o=0,i=t.length;o<i;o++)n+=t[o]+":"+e[t[o]]+";";return n}function Aa(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function W2(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const X2=new un;class K2{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new h2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let o=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;o=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);i=o&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,a=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||o&&i<17||r&&a<98?this.textureLoader=new yr(this.options.manager):this.textureLoader=new Uu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new al(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const o=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([o.getDependencies("scene"),o.getDependencies("animation"),o.getDependencies("camera")])}).then(function(a){const s={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:o,userData:{}};return To(r,s,i),qn(s,i),Promise.all(o._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],o=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let s=0,c=a.length;s<c;s++)n[a[s]].isBone=!0}for(let i=0,r=n.length;i<r;i++){const a=n[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(o[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,o){if(n.refs[t]<=1)return o;const i=o.clone(),r=(a,s)=>{const c=this.associations.get(a);c!=null&&this.associations.set(s,c);for(const[f,d]of a.children.entries())r(d,s.children[f])};return r(o,i),i.name+="_instance_"+n.uses[t]++,i}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let o=0;o<t.length;o++){const i=n(t[o]);if(i)return i}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const o=[];for(let i=0;i<t.length;i++){const r=n(t[i]);r&&o.push(r)}return o}getDependency(n,t){const o=n+":"+t;let i=this.cache.get(o);if(!i){switch(n){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!i)throw new Error("Unknown type: "+n);break}this.cache.add(o,i)}return i}getDependencies(n){let t=this.cache.get(n);if(!t){const o=this,i=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return o.getDependency(n,a)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],o=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){o.load(Li.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(o){const i=t.byteLength||0,r=t.byteOffset||0;return o.slice(r,r+i)})}loadAccessor(n){const t=this,o=this.json,i=this.json.accessors[n];if(i.bufferView===void 0&&i.sparse===void 0){const a=Zr[i.type],s=ai[i.componentType],c=i.normalized===!0,f=new s(i.count*a);return Promise.resolve(new Yt(f,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const s=a[0],c=Zr[i.type],f=ai[i.componentType],d=f.BYTES_PER_ELEMENT,l=d*c,u=i.byteOffset||0,m=i.bufferView!==void 0?o.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(m&&m!==l){const h=Math.floor(u/m),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+h+":"+i.count;let v=t.cache.get(S);v||(_=new f(s,h*m,i.count*m/d),v=new Du(_,m/d),t.cache.add(S,v)),p=new Wu(v,c,u%m/d,g)}else s===null?_=new f(i.count*c):_=new f(s,u,i.count*c),p=new Yt(_,c,g);if(i.sparse!==void 0){const h=Zr.SCALAR,S=ai[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,A=new S(a[1],v,i.sparse.count*h),b=new f(a[2],x,i.sparse.count*c);s!==null&&(p=new Yt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,R=A.length;E<R;E++){const M=A[E];if(p.setX(M,b[E*c]),c>=2&&p.setY(M,b[E*c+1]),c>=3&&p.setZ(M,b[E*c+2]),c>=4&&p.setW(M,b[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(n){const t=this.json,o=this.options,r=t.textures[n].source,a=t.images[r];let s=this.textureLoader;if(a.uri){const c=o.manager.getHandler(a.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,t,o){const i=this,r=this.json,a=r.textures[n],s=r.images[t],c=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const f=this.loadImageSource(t,o).then(function(d){d.flipY=!1,d.name=a.name||s.name||"",d.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(d.name=s.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=bc[u.magFilter]||no,d.minFilter=bc[u.minFilter]||Po,d.wrapS=Tc[u.wrapS]||ci,d.wrapT=Tc[u.wrapT]||ci,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Oo&&d.minFilter!==no,i.associations.set(d,{textures:n}),d}).catch(function(){return null});return this.textureCache[c]=f,f}loadImageSource(n,t){const o=this,i=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(l=>l.clone());const a=i.images[n],s=self.URL||self.webkitURL;let c=a.uri||"",f=!1;if(a.bufferView!==void 0)c=o.getDependency("bufferView",a.bufferView).then(function(l){f=!0;const u=new Blob([l],{type:a.mimeType});return c=s.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(l){return new Promise(function(u,m){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const p=new vr(_);p.needsUpdate=!0,u(p)}),t.load(Li.resolveURL(l,r.path),g,void 0,m)})}).then(function(l){return f===!0&&s.revokeObjectURL(c),qn(l,a),l.userData.mimeType=a.mimeType||W2(a.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),l});return this.sourceCache[n]=d,d}assignTexture(n,t,o,i){const r=this;return this.getDependency("texture",o.index).then(function(a){if(!a)return null;if(o.texCoord!==void 0&&o.texCoord>0&&(a=a.clone(),a.channel=o.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){const s=o.extensions!==void 0?o.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),n[t]=a,a})}assignFinalMaterial(n){const t=n.geometry;let o=n.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+o.uuid;let c=this.cache.get(s);c||(c=new Iu,Br.prototype.copy.call(c,o),c.color.copy(o.color),c.map=o.map,c.sizeAttenuation=!1,this.cache.add(s,c)),o=c}else if(n.isLine){const s="LineBasicMaterial:"+o.uuid;let c=this.cache.get(s);c||(c=new Nu,Br.prototype.copy.call(c,o),c.color.copy(o.color),c.map=o.map,this.cache.add(s,c)),o=c}if(i||r||a){let s="ClonedMaterial:"+o.uuid+":";i&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=o.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(o))),o=c}n.material=o}getMaterialType(){return Vo}loadMaterial(n){const t=this,o=this.json,i=this.extensions,r=o.materials[n];let a;const s={},c=r.extensions||{},f=[];if(c[$e.KHR_MATERIALS_UNLIT]){const l=i[$e.KHR_MATERIALS_UNLIT];a=l.getMaterialType(),f.push(l.extendParams(s,r,t))}else{const l=r.pbrMetallicRoughness||{};if(s.color=new ye(1,1,1),s.opacity=1,Array.isArray(l.baseColorFactor)){const u=l.baseColorFactor;s.color.setRGB(u[0],u[1],u[2],dn),s.opacity=u[3]}l.baseColorTexture!==void 0&&f.push(t.assignTexture(s,"map",l.baseColorTexture,io)),s.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,s.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(s,"metalnessMap",l.metallicRoughnessTexture)),f.push(t.assignTexture(s,"roughnessMap",l.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=Mt);const d=r.alphaMode||Qr.OPAQUE;if(d===Qr.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,d===Qr.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bt&&(f.push(t.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new Gt(1,1),r.normalTexture.scale!==void 0)){const l=r.normalTexture.scale;s.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&a!==Bt&&(f.push(t.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bt){const l=r.emissiveFactor;s.emissive=new ye().setRGB(l[0],l[1],l[2],dn)}return r.emissiveTexture!==void 0&&a!==Bt&&f.push(t.assignTexture(s,"emissiveMap",r.emissiveTexture,io)),Promise.all(f).then(function(){const l=new a(s);return r.name&&(l.name=r.name),qn(l,r),t.associations.set(l,{materials:n}),r.extensions&&To(i,l,r),l})}createUniqueName(n){const t=Ou.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,o=this.extensions,i=this.primitiveCache;function r(s){return o[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return Ac(c,s,t)})}const a=[];for(let s=0,c=n.length;s<c;s++){const f=n[s],d=V2(f),l=i[d];if(l)a.push(l.promise);else{let u;f.extensions&&f.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?u=r(f):u=Ac(new qt,f,t),i[d]={primitive:f,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(n){const t=this,o=this.json,i=this.extensions,r=o.meshes[n],a=r.primitives,s=[];for(let c=0,f=a.length;c<f;c++){const d=a[c].material===void 0?k2(this.cache):this.getDependency("material",a[c].material);s.push(d)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(c){const f=c.slice(0,c.length-1),d=c[c.length-1],l=[];for(let m=0,g=d.length;m<g;m++){const _=d[m],p=a[m];let h;const S=f[m];if(p.mode===vn.TRIANGLES||p.mode===vn.TRIANGLE_STRIP||p.mode===vn.TRIANGLE_FAN||p.mode===void 0)h=r.isSkinnedMesh===!0?new Fu(_,S):new at(_,S),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),p.mode===vn.TRIANGLE_STRIP?h.geometry=gc(h.geometry,il):p.mode===vn.TRIANGLE_FAN&&(h.geometry=gc(h.geometry,pa));else if(p.mode===vn.LINES)h=new Fa(_,S);else if(p.mode===vn.LINE_STRIP)h=new Bu(_,S);else if(p.mode===vn.LINE_LOOP)h=new Gu(_,S);else if(p.mode===vn.POINTS)h=new ku(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(h.geometry.morphAttributes).length>0&&z2(h,r),h.name=t.createUniqueName(r.name||"mesh_"+n),qn(h,r),p.extensions&&To(i,h,p),t.assignFinalMaterial(h),l.push(h)}for(let m=0,g=l.length;m<g;m++)t.associations.set(l[m],{meshes:n,primitives:m});if(l.length===1)return r.extensions&&To(i,l[0],r),l[0];const u=new In;r.extensions&&To(i,u,r),t.associations.set(u,{meshes:n});for(let m=0,g=l.length;m<g;m++)u.add(l[m]);return u})}loadCamera(n){let t;const o=this.json.cameras[n],i=o[o.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return o.type==="perspective"?t=new No(Pi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):o.type==="orthographic"&&(t=new el(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),o.name&&(t.name=this.createUniqueName(o.name)),qn(t,o),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],o=[];for(let i=0,r=t.joints.length;i<r;i++)o.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?o.push(this.getDependency("accessor",t.inverseBindMatrices)):o.push(null),Promise.all(o).then(function(i){const r=i.pop(),a=i,s=[],c=[];for(let f=0,d=a.length;f<d;f++){const l=a[f];if(l){s.push(l);const u=new un;r!==null&&u.fromArray(r.array,f*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new Hu(s,c)})}loadAnimation(n){const t=this.json,o=this,i=t.animations[n],r=i.name?i.name:"animation_"+n,a=[],s=[],c=[],f=[],d=[];for(let l=0,u=i.channels.length;l<u;l++){const m=i.channels[l],g=i.samplers[m.sampler],_=m.target,p=_.node,h=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",h)),c.push(this.getDependency("accessor",S)),f.push(g),d.push(_))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(c),Promise.all(f),Promise.all(d)]).then(function(l){const u=l[0],m=l[1],g=l[2],_=l[3],p=l[4],h=[];for(let S=0,v=u.length;S<v;S++){const x=u[S],A=m[S],b=g[S],E=_[S],R=p[S];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const M=o._createAnimationTracks(x,A,b,E,R);if(M)for(let T=0;T<M.length;T++)h.push(M[T])}return new cl(r,void 0,h)})}createNodeMesh(n){const t=this.json,o=this,i=t.nodes[n];return i.mesh===void 0?null:o.getDependency("mesh",i.mesh).then(function(r){const a=o._getNodeRef(o.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let c=0,f=i.weights.length;c<f;c++)s.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(n){const t=this.json,o=this,i=t.nodes[n],r=o._loadNodeShallow(n),a=[],s=i.children||[];for(let f=0,d=s.length;f<d;f++)a.push(o.getDependency("node",s[f]));const c=i.skin===void 0?Promise.resolve(null):o.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(f){const d=f[0],l=f[1],u=f[2];u!==null&&d.traverse(function(m){m.isSkinnedMesh&&m.bind(u,X2)});for(let m=0,g=l.length;m<g;m++)d.add(l[m]);return d})}_loadNodeShallow(n){const t=this.json,o=this.extensions,i=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],a=r.name?i.createUniqueName(r.name):"",s=[],c=i._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(i.getDependency("camera",r.camera).then(function(f){return i._getNodeRef(i.cameraCache,r.camera,f)})),i._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let d;if(r.isBone===!0?d=new zu:f.length>1?d=new In:f.length===1?d=f[0]:d=new sl,d!==f[0])for(let l=0,u=f.length;l<u;l++)d.add(f[l]);if(r.name&&(d.userData.name=r.name,d.name=a),qn(d,r),r.extensions&&To(o,d,r),r.matrix!==void 0){const l=new un;l.fromArray(r.matrix),d.applyMatrix4(l)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=n,d}),this.nodeCache[n]}loadScene(n){const t=this.extensions,o=this.json.scenes[n],i=this,r=new In;o.name&&(r.name=i.createUniqueName(o.name)),qn(r,o),o.extensions&&To(t,r,o);const a=o.nodes||[],s=[];for(let c=0,f=a.length;c<f;c++)s.push(i.getDependency("node",a[c]));return Promise.all(s).then(function(c){for(let d=0,l=c.length;d<l;d++)r.add(c[d]);const f=d=>{const l=new Map;for(const[u,m]of i.associations)(u instanceof Br||u instanceof vr)&&l.set(u,m);return d.traverse(u=>{const m=i.associations.get(u);m!=null&&l.set(u,m)}),l};return i.associations=f(r),r})}_createAnimationTracks(n,t,o,i,r){const a=[],s=n.name?n.name:n.uuid,c=[];co[r.path]===co.weights?n.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(s);let f;switch(co[r.path]){case co.weights:f=Is;break;case co.rotation:f=Ns;break;case co.translation:case co.scale:f=Ds;break;default:switch(o.itemSize){case 1:f=Is;break;case 2:case 3:default:f=Ds;break}break}const d=i.interpolation!==void 0?G2[i.interpolation]:ll,l=this._getArrayFromAccessor(o);for(let u=0,m=c.length;u<m;u++){const g=new f(c[u]+"."+co[r.path],t.array,l,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const o=Aa(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*o;t=i}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(o){const i=this instanceof Ns?B2:Kl;return new i(this.times,this.values,this.getValueSize()/3,o)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function j2(e,n,t){const o=n.attributes,i=new Ku;if(o.POSITION!==void 0){const s=t.json.accessors[o.POSITION],c=s.min,f=s.max;if(c!==void 0&&f!==void 0){if(i.set(new Me(c[0],c[1],c[2]),new Me(f[0],f[1],f[2])),s.normalized){const d=Aa(ai[s.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new Me,c=new Me;for(let f=0,d=r.length;f<d;f++){const l=r[f];if(l.POSITION!==void 0){const u=t.json.accessors[l.POSITION],m=u.min,g=u.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),u.normalized){const _=Aa(ai[u.componentType]);c.multiplyScalar(_)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(s)}e.boundingBox=i;const a=new ju;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=a}function Ac(e,n,t){const o=n.attributes,i=[];function r(a,s){return t.getDependency("accessor",a).then(function(c){e.setAttribute(s,c)})}for(const a in o){const s=Ta[a]||a.toLowerCase();s in e.attributes||i.push(r(o[a],s))}if(n.indices!==void 0&&!e.index){const a=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});i.push(a)}return Lt.workingColorSpace!==dn&&"COLOR_0"in o&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Lt.workingColorSpace}" not supported.`),qn(e,n),j2(e,n,t),Promise.all(i).then(function(){return n.targets!==void 0?H2(e,n.targets,t):e})}async function Y2(e=fl){const n=new AbortController,t=setTimeout(()=>n.abort(),18e3);try{let o=function(Z,ue,He){ve=.16+.84*He,D.material.opacity=.38*ue;const Be=Z.x/Math.max(.85,Z.y),Pe=Z.z/Math.max(.85,Z.y);Be===ie&&Pe===ae||(ie=Be,ae=Pe,D.position.set(-.88*Be,.019-.88*(Be*E.x+Pe*E.z),-.88*Pe),j=-1,i())},i=function(){if(!(ee<.02&&j>=0&&j<.02&&!re)){j=ee,C.updateMatrixWorld(!0),I.clearRect(0,0,128,128),I.strokeStyle="#121924",I.lineCap="round",I.lineJoin="round";for(const{nodes:Z,size:ue}of B)I.beginPath(),I.lineWidth=ue,Z.forEach((He,Be)=>{F.setFromMatrixPosition(He.matrixWorld).sub(C.position);const Pe=He.name==="Head"?.155:0,N=64+40*(F.x-ie*(F.y+K+Pe-.88)),Qe=64+40*(F.z-ae*(F.y+K+Pe-.88));Be?I.lineTo(N,Qe):(I.moveTo(N,Qe),I.lineTo(N+.1,Qe))}),I.stroke();if(u.vehicle.visible){I.lineWidth=1.9;const Z=(ue,He,Be=!1)=>{F.set(0,ue,He).applyMatrix4(u.vehicle.matrixWorld).sub(C.position);const Pe=64+40*(F.x-ie*(F.y-.88)),N=64+40*(F.z-ae*(F.y-.88));Be?I.moveTo(Pe,N):I.lineTo(Pe,N)};I.beginPath();for(const ue of[-.535,.55])for(let He=0;He<=24;He++){const Be=He*Math.PI/12;Z(.345+.317*Math.sin(Be),ue+.317*Math.cos(Be),!He)}Z(.345,.55,!0),Z(.306,.05),Z(.69,-.43),Z(.345,-.535),Z(.345,.55,!0),Z(.74,.16),Z(.78,-.4),Z(.96,-.43),I.stroke()}U.needsUpdate=!0}},r=function(Z,ue,He){if((C.position.x!==Z.x||C.position.z!==Z.z)&&(E=e(Z.x,Z.z),E.x=pt(E.x,-.18,.18),E.z=pt(E.z,-.18,.18),w.quaternion.setFromUnitVectors(x,A.set(-E.x,1,-E.z).normalize()),p.setFromUnitVectors(_,A),D.quaternion.copy(w.quaternion),D.position.set(-.88*ie,.019-.88*(ie*E.x+ae*E.z),-.88*ae)),C.position.set(Z.x,Z.y+.003,Z.z),h.setFromAxisAngle(_,-Z.facing),c.quaternion.copy(p).multiply(h),Z.riding){const Qe=Math.sin(Z.facing),ke=-Math.cos(Z.facing),ze=tt(Z.x+Qe*.535,Z.z+ke*.535),Se=tt(Z.x-Qe*.55,Z.z-ke*.55),et=Math.atan2(ze-Se,1.085);C.position.y=Math.max(C.position.y-.04,(ze+Se)*.5+.003),c.quaternion.copy(h),c.rotateX(et),c.rotateZ(Z.lean)}c.visible=!He,K=Z.lift;const Be=Z.facing+Z.duck+2*Z.prone+Z.lift+Z.landing+Z.peekX;re=Math.abs(Be-Ee)>5e-4,Ee=Be,w.position.y=.013-K,w.material.opacity=1-.88*K,w.scale.y=1+Z.prone*.68,w.scale.x=1+Z.prone*.44,D.position.y=.019-.88*(ie*E.x+ae*E.z)-K,ee+=(Z.speed-ee)*(1-Math.exp(-ue*23));const Pe=pt(ee/.48,0,1),N=pt((ee-1.8)/1.9,0,1);R.weight=1-Pe,M.weight=Pe*(1-N),T.weight=Pe*N,te=Z.stride,M.timeScale=T.timeScale=0,M.time=te*M.getClip().duration,T.time=te*T.getClip().duration;for(const{bone:Qe,q:ke,pos:ze}of b)Qe.quaternion.copy(ke),Qe.position.copy(ze);f.update(ue);for(const{bone:Qe,q:ke,pos:ze}of b)ke.copy(Qe.quaternion),ze.copy(Qe.position);m(Z,ue),S.copy(h).invert().multiply(p).multiply(h).invert(),v.quaternion.premultiply(S),ne+=(Z.turning-ne)*(1-Math.exp(-ue*10)),v.rotateZ(-ne*.022*Pe),v.rotateX(-.04*pt((Z.speed-ee)*3,-1,1)),d.rotateY(-.085*ne),Z.riding!==u.vehicle.visible&&(j=-1),u.animate(Z,ue),i()};const a=await fetch(qu("penjelajah.glb"),{signal:n.signal});if(!a.ok)throw Error();const s=await new p2().parseAsync(await a.arrayBuffer(),""),c=s.scene,f=new Yu(c),d=c.getObjectByName("Head"),l=c.clone(!0),u=d2(c),m=l2(c),g=$t("kain");c.traverse(Z=>{Z instanceof at&&(Z.receiveShadow=!0,Z.material.name==="Kain"&&(Z.material.map=g,Z.material.needsUpdate=!0))});const _=new Me(0,1,0),p=new zn,h=new zn,S=new zn,v=c.getObjectByName("Chest"),x=new Me(0,0,1),A=new Me,b=["Pelvis","Chest","Head",...["L","R"].flatMap(Z=>["Thigh","Calf","Shoe","UpperArm","Forearm"].map(ue=>ue+Z))].map(Z=>{const ue=c.getObjectByName(Z);return{bone:ue,q:ue.quaternion.clone(),pos:ue.position.clone()}});let E=e(0,0);const[R,M,T]=["Idle","Walk","Run"].map(Z=>f.clipAction(cl.findByName(s.animations,Z)).play()),w=new at(new On(1.26,1.07),new Bt({map:Fn(96,96,Z=>{const ue=Z.createRadialGradient(48,48,0,48,48,48);ue.addColorStop(0,"#151323cc"),ue.addColorStop(.52,"#211d2c66"),ue.addColorStop(1,"#16132200"),Z.fillStyle=ue,Z.fillRect(0,0,96,96)}),transparent:!0,depthWrite:!1}));w.quaternion.setFromUnitVectors(new Me(0,0,1),new Me(-E.x,1,-E.z).normalize());const C=new In;C.add(c,w);const U=Fn(128,128,()=>{});U.name="cast";const D=new at(new On(3.2,3.2),new Bt({map:U,transparent:!0,depthWrite:!1,opacity:.38}));D.quaternion.copy(w.quaternion),D.position.set(-.7,.019-.7*E.x-.35*E.z,-.35),C.add(D);const I=U.image.getContext("2d",{willReadFrequently:!0}),O=[[["Pelvis","Chest","Head"],16],[["Head"],13]];for(const Z of["L","R"])O.push([["Thigh"+Z,"Calf"+Z,"Shoe"+Z],6.5],[["UpperArm"+Z,"Forearm"+Z],6]);const B=O.map(([Z,ue])=>({nodes:Z.map(He=>c.getObjectByName(He)),size:ue})),F=new Me;let j=-1,ie=.84,ae=.4,re=!0,Ee=0,K=0,ee=0,te=0,ne=0,ve=1;return{root:C,pedestrian:l,update:r,shadows:o,dispose(){f.stopAllAction(),f.uncacheRoot(c)}}}catch{throw new Error("Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.")}finally{clearTimeout(t)}}const Xn="#191a1c",Ei="#a6a9aa",Ao="#525657",q2="#f5efc6",$2="#303033";function bi(e,n,t,o,i=!1){const r=new qe(e,n,t),a=(d,l,u,m=Ao,g=6)=>r.rod(d,l,u,u,m,g,"vehicle"),s=(d,l,u,m,g,_,p)=>r.box(d,l,u,m,g,_,p,"vehicle");if(r.block(0,0,1.925,.55,1.24),r.ao(0,0,2.82,1.31,.049),Rm(r,i))return;function c(d,l,u=12){let m;for(const[g,_,p,h,S=0]of d){const v=Array.from({length:u},(x,A)=>[g,_+p*We(A*xn/u),S+h*Xe(A*xn/u)]);if(m)for(let x=0;x<u;x++){const A=(x+1)%u,b=Re(l,.79+.32*We(x*xn/u)),E=Re(l,.79+.32*We(A*xn/u));r.face(m[x],m[A],v[A],v[x],[b,E,E,b],"vehicle")}m=v}}function f(d,l,u,m,g,_=22){for(let p=0;p<_;p++){const h=xn*p/_,S=xn*(p+1)/_;for(const v of[-1,1]){const x=(A,b,E)=>[d+We(A)*b,.328+Xe(A)*b,v*E];r.face(x(h,l-m,u*.82),x(S,l-m,u*.82),x(S,l,u),x(h,l,u),g,"vehicle"),r.face(x(h,l,u),x(S,l,u),x(S,l+m*.31,0),x(h,l+m*.31,0),g,"vehicle")}}}for(const d of[-.624,.624]){r.ao(d,0,.42,.31,.05),f(d,.269,.057,.069,Xn),f(d,.21,.039,.019,Ei),a([d,.328,-.084],[d,.328,.084],.056,Ao,10);for(let l=0;l<10;l++){const u=l*xn/10;a([d,.328,0],[d+.205*We(u),.328+.205*Xe(u),0],.01,Ei,4)}for(const l of[-1,1])s(d,.329,l*.087,.035,.038,.016,Ei),d>0?a([d,.33,l*.078],[.442,.846,l*.079],.027,Ei):(a([d,.33,l*.082],[-.42,.664,l*.113],.031,"#814536"),a([d,.33,l*.086],[-.089,.319,l*.091],.039,Ao))}c([[-.93,.757,0,0],[-.772,.718,.079,.126],[-.433,.618,.15,.183],[-.173,.553,.176,.175],[.073,.417,.045,.117],[.143,.368,0,0]],o),c([[-.89,.817,0,0],[-.784,.811,.05,.132],[-.54,.806,.074,.174],[-.279,.763,.071,.178],[-.098,.746,.05,.116],[-.051,.734,0,0]],$2),c([[-.92,.72,0,0],[-.905,.734,.045,.119],[-.783,.725,.043,.112]],"#bd1d1a",8),c([[-.151,.413,0,0],[.047,.383,.084,.148],[.289,.4,.084,.14],[.389,.482,.12,.16],[.469,.671,.19,.194],[.55,.815,.111,.146],[.595,.846,0,0]],o),c([[.334,.516,0,0],[.446,.584,.054,.096],[.67,.618,.049,.085],[.831,.573,0,0]],o,8),c([[.302,.982,0,0],[.413,1.014,.115,.188],[.598,1.019,.116,.197],[.664,1.01,0,0]],o,10),c([[.58,1.031,.086,.135],[.642,1.023,.073,.123],[.674,1.022,0,0]],q2,10),a([.373,.487,0],[.437,1.009,0],.055,Xn),a([.482,1,0],[.342,.983,-.384],.025,Xn),a([.482,1,0],[.342,.983,.384],.025,Xn),a([-.205,.389,-.144],[-.205,.389,.144],.121,Ao,12),s(-.222,.326,0,.33,.147,.289,Xn),a([-.84,.349,.153],[-.123,.254,.153],.061,Ao,12),a([-.802,.352,.185],[-.276,.285,.185],.048,Ei,9),a([-.19,.37,-.125],[-.339,.034,-.314],.018,Ao),s(-.844,.557,0,.036,.146,.245,Xn),s(.62,.828,0,.043,.097,.275,Xn);for(const d of[-1,1]){const l=d*.182;a([.426,1.052,l],[.417,1.261,l*1.83],.009,Ao),c([[.38,1.27,0,0,l*1.85],[.397,1.27,.052,.087,l*1.85],[.441,1.27,.043,.076,l*1.85],[.451,1.27,0,0,l*1.85]],Xn,8),a([.52,1.01,l],[.577,1.01,l],.038,"#db932e"),a([-.682,.699,l*.76],[-.23,.615,l*1.02],.012,"#c8c6b6",4),a([-.166,.319,0],[-.166,.319,l*1.35],.019,Xn,5)}i&&(c([[-.71,.986,0,0],[-.65,.997,.107,.118],[-.522,1.021,.156,.16],[-.394,1,.13,.125],[-.352,1,.084,.069],[-.341,.953,0,0]],"#dcdfd7"),c([[-.476,1.015,.063,.163],[-.383,1.021,.081,.142],[-.323,1.015,.053,.074],[-.32,1.019,0,0]],"#33434e"))}function Z2(){bi(5.64,-8.94,.134,"#493b38"),bi(-8.12,Je(-8.12)+1.118,-.173,"#394857",!0),bi(Ae(-124)+4.8,-124,Ue*.48,"#853326"),bi(Ae(39)-2.72,39,-Ue*.62,"#283333",!0),bi(-34.6,Je(-34.6)+1.91,-.58,"#873836")}function Q2(e){const t=new qt,o=new Float32Array(8500*6),i=new Float32Array(8500*2);for(let l=0;l<8500;l++){const u=Math.random(),m=Math.random(),g=Math.random();o.set([u,m,g,u,m,g],6*l),i[2*l+1]=1}t.setAttribute("position",new Yt(o,3)),t.setAttribute("tip",new Yt(i,1));const r={drift:{value:0},tick:{value:0},wind:{value:0},strength:{value:0},baseTint:{value:new ye}},a=new ro({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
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
    }`}),s=new Fa(t,a);s.frustumCulled=!1,s.renderOrder=4,s.visible=!1,s.name="Hujan",e.add(s);let c=0,f=0,d=0;return(l,u,m,g)=>{const _=Math.min(.25,Math.max(0,u-d));if(d=u,s.visible=l.rain>.001,!s.visible)return;const p=m==="Rendah"?3100:m==="Sedang"?6400:8500;t.setDrawRange(0,2*Math.floor(p*l.rain*(g?.36:1))),c+=_,f+=_*l.wind*(.86+.14*Math.sin(u*.57)),r.tick.value=c,r.wind.value=l.wind,r.drift.value=f,r.strength.value=l.rain,r.baseTint.value.setRGB(.69,.81,.96).multiplyScalar(.45+.55*l.day)}}const Zo=(e,n,t)=>new ye(e).lerp(new ye(n),t),Hi=e=>Math.max(0,Math.min(1,e)),Ra=2*Math.PI,wa={seconds:{value:0},strength:{value:.14}},Rc=["foliage","fronds","meadow","verge"];function J2(e){e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Ye.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )",".59 + .31 * abs(dot(geometryNormal,directLight.direction))")),e.fragmentShader=e.fragmentShader.replace("#include <fog_fragment>",Ye.fog_fragment.replace("fogColor, fogFactor","fogColor * vec3(.72,.84,.86), fogFactor")),Object.assign(e.uniforms,wa),e.vertexShader=`uniform float seconds; uniform float strength;
`+e.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.65+.22*sin(dot(position.xz,vec2(.13,.19))-.87*seconds)+.13*sin(dot(position.xz,vec2(.23,-.08))-.42*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `)}function eg(e){const n=e.material.map,t=Fn(1536,768,()=>{}),o=t.image,i=o.getContext("2d"),r=o.width,a=o.height;t.name="liveSky",e.material.color.set(16777215),Ze.windows.onBeforeCompile=c=>{c.uniforms.skyGlass={value:t},c.uniforms.skyYaw={value:e.rotation.y},c.fragmentShader=`uniform sampler2D skyGlass; uniform float skyYaw;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `)};let s="";return c=>{const f=c.key+"-"+!!n.image;if(f===s)return;s=f;const{gold:d,day:l,night:u,cloud:m,fog:g,dir:_}=c,p=1-l,h=Zo(1334714,12898010,m).lerp(new ye(330788),p),S=c.mist.clone().lerp(new ye(16751698),d*.76).lerp(new ye(2635863),u*.6),v=i.createLinearGradient(0,0,0,.56*a);if(v.addColorStop(0,h.getStyle()),v.addColorStop(.53,h.clone().lerp(S,.21).getStyle()),v.addColorStop(.89,S.getStyle()),v.addColorStop(1,c.mist.getStyle()),i.fillStyle=v,i.fillRect(0,0,r,a),n.image?.width>4&&(i.globalAlpha=(.82-.32*d-m*.47*(1-c.rain))*(.13+l*.87)*(1-.72*g),i.filter="saturate("+Math.max(.01,1-m*1.05)+") brightness("+(1.12+m*.17-.46*c.rain)+")",i.drawImage(n.image,0,0,r,a),i.filter="none",i.globalAlpha=1),u>.1&&m<.8)for(let E=1;E<720;E++){const R=Math.sin(E*78.298)*5261.133;i.fillStyle="rgba(234,243,255,"+u*(1-m)*(.23+.65*(R-Math.floor(R)))+")",i.fillRect(E*271.147%r,Math.abs(Math.cos(E*31.181))*a*.449,E%7?1:1.74,E%7?1:1.74)}const x=_.clone().applyAxisAngle(new Me(0,1,0),-e.rotation.y),A=(Math.atan2(x.z,-x.x)/Ra+1)%1*r,b=a*(.5-Math.asin(x.y)/Math.PI);i.globalAlpha=(1-m*.99)*(1-g)*Hi(l+u+.1);for(const E of[A-r,A,A+r]){const R=i.createRadialGradient(E,b,1,E,b,u>.6?64:170);R.addColorStop(0,u>.6?"#f8faff":"#fff8da"),R.addColorStop(.11,u>.6?"#9abced87":"#ffdc867d"),R.addColorStop(1,u>.6?"#73a5fc00":"#ffab4700"),i.fillStyle=R,i.fillRect(E-180,b-180,360,360),i.fillStyle=u>.6?"#e1edff":"#fff7d9",i.beginPath(),i.ellipse(E,b,5.4/Math.max(.23,Math.hypot(_.x,_.z)),5.4,0,0,Ra),i.fill()}i.globalAlpha=1,t.needsUpdate=!0,e.material.map=t}}function tg(e){const{altitude:n,cloud:t,day:o,gold:i,night:r,fog:a,rain:s,sun:c,heat:f}=e,d=n<-.09?-1:1,l=new Me(d*Math.cos(e.a),Math.max(.07,n*d),.145+.14*Math.cos(e.a)).normalize(),u=Zo(13623519,12569297,t).lerp(new ye(16758147),i*.75).lerp(new ye(2373199),1-o),m=Zo(15200255,15528442,t).lerp(new ye(16763301),i*.47).lerp(new ye(9547483),1-o),g=Zo(16047300,15391946,t).lerp(new ye(7834802),1-o),_=Zo(16774375,16747335,i).lerp(new ye(10865407),1-o),p=o*c*3.12*f+r*.32*(1-t*.79),h=.625+o*(.73+t*1.19-1.02*s-.2*i),S=Zo(16185847,14936303,t).lerp(new ye(16623477),i*.66).lerp(new ye(8560083),1-o).multiplyScalar(.16+o*(.91-.25*t-.22*s)*f);return{...e,dir:l,mist:u,hemi:h,power:p,tint:S,ambient:m,ground:g,sun:_,glow:Math.max(r,1-o),shadow:Hi(p/2.4)}}function ng(e,n,t,o){const i=eg(n);let r="",a,s="";const c=Fn(96,96,(g,_,p)=>{const h=g.createRadialGradient(48,48,1,48,48,48);h.addColorStop(0,"#fffcef"),h.addColorStop(.14,"#ffde9ca1"),h.addColorStop(.38,"#ffae5d3b"),h.addColorStop(1,"#ff993300"),g.fillStyle=h,g.fillRect(0,0,_,p)}),f=Array.from({length:7},()=>{const g=new at(new On(3.85,3.85),new Bt({map:c,transparent:!0,blending:xr,depthWrite:!1}));return g.visible=!1,e.add(g),g}),d=new ha(16759402,0,12,1.87),l=new ha(16760692,0,11,1.78);o&&e.add(l,d);for(const g of Rc)Ze[g].onBeforeCompile=J2;const u=og(o?Q2(e):null);return(g,_,p,h,S)=>{const v=S?"ref":Math.floor(Xi.minute)+Xi.preset+Xi.values.join("/"),x=v!==r||h!==s;if(x){r=v,s=h,a=tg($u(S?{minute:555,values:[8,0,0,17,0],preset:"Cerah"}:Xi)),e.userData.weather=a,Object.assign(e.fog,ul(a.fog,h)),e.fog.color.copy(a.mist),e.background.copy(a.mist),Ze.far.color.copy(a.mist).multiplyScalar(1.23),Ze.far.color.r*=1.24,Ze.far.color.lerp(a.mist,.5),Ze.far.color.multiplyScalar(1.02+.29*a.cloud*a.day);for(const A of Rc){const b=Ze[A];b.isMeshBasicMaterial?b.color.copy(a.tint).multiplyScalar(.86):b.color.setRGB(.91,.91,1.13).multiplyScalar(1.02+a.cloud*.19+a.night*.09)}Ze.asphalt.roughness=1-.39*a.water,Ze.asphalt.normalScale.setScalar(.57-.27*a.water),Ze.asphalt.color.setScalar(1-.16*a.water),kn.water.value=a.water,kn.haze.value.copy(a.mist),Ze.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.025+.58*a.glow),Ze.windows.emissive.setRGB(5.6,2.24,.58).multiplyScalar(a.glow),Ze.pools.opacity=a.glow*(o?.38:.68),Ze.bulbs.color.setRGB(.72+1.5*a.glow,.69+.71*a.glow,.57+.31*a.glow),o&&Ze.bulbs.color.multiplyScalar(1+2.15*a.glow),wa.strength.value=a.wind}if(i(a),t(g.x,g.z,a,x),a.glow>.015){const A=[];for(const[b,E,R]of Ha){const M=Math.hypot(b-g.x,E-g.z);M<58&&A.push({x:b,z:E,y:rt(b,E)+R,d:M})}A.sort((b,E)=>b.d-E.d);for(let b=0;b<f.length;b++){const E=f[b],R=A[b];if(E.visible=!!R,R&&(E.position.set(R.x,R.y-.066,R.z),E.quaternion.copy(_.quaternion),E.material.opacity=a.glow*.81*Hi((58-R.d)/22)),b>1||!o)continue;const M=b===0?l:d;R?(M.position.set(R.x,R.y-.18,R.z),M.intensity=a.glow*(b?50:55)*Hi((27-R.d)/7)):M.intensity=0}}else{l.intensity=d.intensity=0;for(const A of f)A.visible=!1}return kn.rainClock.value.set(p,a.rain),wa.seconds.value=p,u(a,p,h,_),a}}function og(e){const n=document.getElementById("weatherFX"),t=n.getContext("2d"),o=matchMedia("(prefers-reduced-motion:reduce)").matches,i=Array.from({length:860},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);let r=6,a=-100,s=!0;return(c,f,d,l)=>{if(e&&e(c,f,d,o),c.rain<=0){s||t.clearRect(0,0,n.width,n.height),s=!0,r=f+5,Os(c);return}const u=Math.min(d==="Rendah"?1:1.35,devicePixelRatio),m=Math.ceil(innerWidth*u),g=Math.ceil(innerHeight*u);(n.width!==m||n.height!==g)&&(n.width=m,n.height=g),t.clearRect(0,0,m,g),s=!1;let _=!1;if(c.storm&&f>r&&(r=f+6+Math.random()*9,a=f,_=!0),c.storm&&!o&&f-a<.29&&(t.fillStyle="rgba(204,220,255,"+.19*(1-(f-a)/.29)+")",t.fillRect(0,0,m,g)),Os(c,_),e)return;const p=Math.min(i.length,(d==="Rendah"?344:d==="Sedang"?584:850)*(o?.52:1)*c.rain),h=c.wind*.47*(.85+.15*Math.sin(f*.56));t.lineCap="round";for(let v=0;v<3;v++){t.lineWidth=(.62+.35*v)*u,t.strokeStyle="rgba(209,227,243,"+(.16+v*.084)*(.68+c.day*.32)+")",t.beginPath();for(let x=v;x<p;x+=3){const[A,b,E,R]=i[x],M=.64+v*.63+.48*E,T=f*M+b,w=T%1,C=(A+h*T*g/(m+80)+Math.floor(T)*.431)%1*(m+80)-40,U=w*(g+60)-30,D=(5+5.4*v+7*R)*(c.rain*.57+.62)*u;t.moveTo(C,U),t.lineTo(C+h*D,U+D)}t.stroke()}const S=Hi(.53+l.matrixWorld.elements[9]*l.projectionMatrix.elements[5]*.5);t.lineWidth=u,t.strokeStyle="rgba(218,231,242,.24)",t.beginPath();for(let v=0;v<p*.16;v++){const[x,A,b,E]=i[v],R=f*2.8+x,M=R%1;if(M>.57)continue;const T=g*(S+(1-S)*(.21+b*.79)),w=m*((A+Math.floor(R)*.192)%1);Math.abs(w-m*.5)<m*.084&&T<g*.91||(t.moveTo(w+M*12*b,T),t.ellipse(w,T,M*12*b,M*2.7*b,0,0,Ra))}t.stroke()}}function ig(e,n){const t=(.87+.064*Math.cos(e*4.7+n*17.1))*(e===0?.51:e===1?.71:1);return[.81*t,.803*t,.764*t]}function rg(e){const{x:n,z:t,d:o,yaw:i}=e,r=e.w-2.74,a=new qe(n,t,i).at(-.86,-.18);a.levelHouse(r,o,.4);const s=new qe(n,t,i);s.level=a.level,s.box(0,.08,0,e.w,.42,e.d,"#827868","cement",4);const c=o/2,f=r/2,d=3.39,l=c-2.54;a.box(0,-.36,0,r-.04,.82,o-.04,"#595442","cement",1.8),a.box(0,.2,0,r,.4,o,"#827769","cement",2),a.box(0,1.81,-1.27,r,2.98,o-2.54,"#afa79a","cement",3),At(a,0,.4,l+.02,r,2.94,!1,[.63,1.68,1.24]);const u=a.at(0,l+.08);u.box(0,1.55,0,1.28,2.32,.12,"#38251f");for(const S of[-1,1]){u.box(S*.517,1.56,.071,.096,2.22,.05,"#684135"),a.box(S*(f-.29),1.73,c-.16,.23,2.91,.23,"#60b08a");const v=a.at(S*f,-1.27,S*Ue/2);At(v,0,.43,.012,o-2.56,2.87,!1,[1.67,1.64,1.53]),v.box(0,.54,.045,o-2.54,.24,.07,"#746d62");for(const x of[-1.85,-.42,.86,2.13])v.box(x,2.83,.061,.84,.28,.062,"#3d3b37")}const m=f+.45,g=c+.47,_=6.06;for(const S of[-1,1])a.face([-f,d,S*c],[f,d,S*c],[0,_,S*c],null,"#57bd96"),a.face([0,_,-g],[0,_,g],[S*m,d,g],[S*m,d,-g],"#ad8f7e","roof",[4,2]),a.rod([S*m,d,g],[0,_,g],.095,.09,"#544135",5);a.face([-m,2.91,g+.36],[m,2.91,g+.36],[m,3.47,l],[-m,3.47,l],"#7a6555"),a.box(0,2.89,g+.34,2*m,.13,.137,"#4b3729");const p=a.at(-r*.068,c+.03);for(const S of[-.31*r,.22*r,.462*r])a.box(S,1.754,c-.24,.159,2.802,.182,"#613f30"),a.box(S,.518,c-.24,.27,.38,.274,"#7c7863","cement");for(let S=0;S<3;S++)a.box(-3.6,.345-S*.112,c+.152+S*.31,2.81,.109,.325,"#a5967c","cement",1.2);a.box(0,3.264,c-.55,r,.128,1.61,"#483631"),a.box(.63,3.251,c+.035,r-.92,.235,.174,"#563e2a");for(const S of[2.1,3.51])a.box(S,1.84,l+.082,1.13,1.69,.082,"#4b3526"),a.box(S,1.84,l+.127,.977,1.48,.048,"#25343a"),a.box(S,1.84,l+.157,.056,1.51,.028,"#735444");a.box(0,.123,c+.008,r,.51,.15,"#686353","cement",2.7),p.box(0,1.64,0,r*.34,2.78,.15,"#8a8477");const h=r*.34;for(let S=0;S<12;S++){let v=-h/2,x=0;for(;v<h/2-.001;){const A=Math.min(h/2,v+(S%2&&x===0?.267:.534)),b=ig(S,x);p.face([v+.006,.267+S*.23,.082],[A-.006,.267+S*.23,.082],[A-.006,.484+S*.23,.082],[v+.006,.484+S*.23,.082],b,"solid"),v=A,x++}}p.box(0,.44,.099,h,.17,.085,"#786650","cement",1.6);for(const S of[-.76,.64])p.box(S,2.635,.112,.811,.303,.055,"#948e82"),p.box(S,2.636,.15,.693,.201,.032,"#30312a"),p.box(S,2.516,.167,.794,.041,.076,"#b4a995"),p.box(S,2.636,.17,.032,.21,.027,"#716f66");a.rod([-.3,3.36,c+.09],[-.3,5.31,c+.09],.068,.073,"#5cb88d");for(let S=-9;S<=9;S++)a.box(S*.64,2.864,g+.394,.048,.087,.39,"#655040");p.box(0,2.98,.08,r*.35,.14,.25,"#604c3c"),a.box(0,_,0,.24,.15,2*g,"#754f40")}function ag(){for(let i=0;i<6;i++){const r=-56.82+(i+.5)*11.619999999999997/6,a=(-45.2- -56.82)/6*1.008+.01,s=new qe(Ae(r)-3.59,r,Ue/2+Math.atan((Ae(r+1)-Ae(r-1))/2));s.box(0,.15,0,a,.56,.245,"#716e64","cement",1.5),At(s,0,.005,.132,a,.43,!0,[.77,.81,.71]),s.box(0,.741,0,a,.67,.154,"#e8e7df"),s.box(0,1.083,0,a,.046,.19,"#d3d0be");for(const c of i===5?[-a/2,a/2]:[-a/2])s.box(c,.701,0,.275,1.37,.284,"#f1f0e9"),s.box(c,.183,.011,.29,.41,.29,"#8d897b","cement",1.6);s.block(0,0,a,.3,1.39);for(let c=0;c<9;c++){const f=-a/2+(c+.5)*a/9,d=.025+.046*(1+Math.cos(i*13+c*1.8));s.face([f-.14,.41,.151],[f+.14,.41,.151],[f+.16,.41+d,.152],[f-.135,.41+d*.7,.153],["#434a2f","#4e5437","#707052","#5d6045"],"leaf")}if(i===5){s.box(a/2,.26,.019,.293,.545,.3,"#938367","cement",1),s.box(a/2,1.395,.005,.294,.048,.302,"#ede9e2");for(const c of[-1,1])s.box(a/2+c*.102,.62,.155,.016,.211,.006,"#b7ad89")}}for(let i=0;i<5;i++){const r=-67.92+i*1.97,a=new qe(Ae(r)-4.42,r,Ue/2-.123);a.box(0,.18,0,2.02,.51,.21,"#776958","cement",1.6),a.box(0,.731,0,2.02,.71,.19,"#aaca84"),a.box(.95,.7,0,.237,1.36,.27,"#bddf94"),a.box(.95,1.38,0,.277,.061,.31,"#c4c5a7"),a.block(0,0,2,.24,1.46)}const t=new qe(Ae(81.8)+3.53,81.8,Ue/2-.148);for(let i=0;i<6;i++){const r=t.at(-4.1+1.64*i,0,Ue);r.box(0,.27,0,1.65,.77,.27,"#676656","cement",1.6),At(r,0,.005,.14,1.65,.647,!0,[.8,.87,.73]),r.box(0,.66,0,1.65,.046,.32,"#ada494"),r.block(0,0,1.65,.3,.68)}const o=t.at(-4.93,2.72,-Ue/2);o.box(0,.26,0,5.8,.76,.32,"#777263","cement",2),At(o,0,0,.17,5.79,.64,!0,[.89,.89,.83]),o.block(0,0,5.8,.34,.68);for(let i=0;i<4;i++)for(let r=0;r<19;r++){const a=Math.sin(i*7+r*2.14),s=-2.765+r*.299+.084*(i%2),c=.077+i*.159+.018*a;o.bulb(s,c,.156,.135+.014*a,.073+.009*a,.058,["#696655","#89836f","#63604e","#7f785e","#787762"][(r+3*i)%5])}o.box(0,.65,0,5.84,.047,.346,"#b0a68d","cement",.7)}const{sin:Mn,cos:ya,PI:Er}=Math;function jl(e,n,t,o,i,r=0){if(on()&&e.level!==void 0&&Math.hypot(e.x,e.z)<98){const[c,f]=e.xz(n,o);Kt("potted_plant",c,e.level+t,f,e.yaw+r,i*2.45,35);return}const a=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]],s=["#a04e31","#725a46","#b56e46","#68675e"][r%4];for(let c=1;c<a.length;c++){const[f,d]=a[c-1],[l,u]=a[c];e.rod([n,t+f*i,o],[n,t+l*i,o],d*i,u*i,Re(s,[1,.6,.93,1,1.15,.91,1.2][c]),16)}e.rod([n,t+.86*i,o],[n,t+.87*i,o],.43*i,.003,"#392a20",16);for(let c=0;c<17;c++){const f=c*2.399+r,d=i*(.49+.72*c/16),l=i*(2.77-1.03*c/16+.24*Mn(c*23)),u=["#527334","#6e8c39","#3e672f","#769247","#7e932e"][c%5],m=(g,_)=>{const p=_*i*Math.pow(Math.sin(Er*g),.63)*.135,h=g*d;return[n+h*ya(f)-p*Mn(f),t+.86*i+l*(g-.48*g*g)-.8*d*g**4+.27*Math.abs(p),o+h*Mn(f)+p*ya(f)]};for(let g=0;g<5;g++)for(const _ of[-1,1]){const p=g/5,h=(g+1)/5;e.face(m(p,0),m(h,0),m(h,_),m(p,_),[Re(u,.55+p),Re(u,.55+h),Re(u,1.12+.48*h),Re(u,1.02+.38*p)],"leaf")}}}function sg(){const e=Fn(512,512,(n,t,o)=>{const i=["#9b2e24","#246347","#d9941a","#38898b","#ac5241","#578340","#d88726","#275683"];for(let r=0;r<8;r++){n.save(),n.translate(0,r*64),n.fillStyle=i[r],n.fillRect(0,0,t,64),n.fillStyle="#f1e0b4",n.fillRect(0,5,t,2),n.fillRect(0,57,t,3);for(let a=0;a<4;a++){const s=58+a*128;n.fillStyle="#ffedbd",n.beginPath(),n.ellipse(s,29,39,15,-.15,0,Math.PI*2),n.fill(),n.fillStyle=i[r],n.font="italic bold 16px sans-serif",n.textAlign="center",n.fillText(["Kopi","Teh","Madu","Susu","Sambal","Beras","Roti","Air"][r],s,34),n.fillStyle="#f1e9c8",n.fillRect(s-20,50,40,2)}for(let a=0;a<512;a+=4)n.fillStyle="rgba(0,0,0,"+(.067+.057*Mn(a*57))+")",n.fillRect(a,0,3,64);n.restore()}});It("wrap",{map:e,emissiveMap:e})}function wc(e,n,t,o,i,r,a){const s=[.48,.43,.38],c=(f,d)=>[n+(f-.5)*i,t+d*r,o+.019*Mn(f*Er)+.015*Mn(d*Er)];for(let f=0;f<3;f++){const d=f/3,l=(f+1)/3;e.face(c(d,0),c(l,0),c(l,1),c(d,1),s,"wrap",null,[[d,0],[l,0],[l,1],[d,1]].map(([u,m])=>[.003+.24*u,1-(a+.97-.94*m)/8]))}}function yc(e,n,t,o,i,r,a,s){const c=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];for(let f=1;f<c.length;f++){const[d,l]=c[f-1],[u,m]=c[f];e.rod([n,t+r*d,o],[n,t+r*u,o],i*l,i*m,f>5?s:a,9)}e.rod([n,t+.21*r,o],[n,t+.59*r,o],i*1.023,i*1.023,"#e1ddbf",9),e.rod([n,t+.28*r,o],[n,t+.44*r,o],i*1.032,i*1.032,s,9),e.rod([n,t+r,o],[n,t+r+.002,o],i*.47,3e-4,s,9)}function cg(e){sg(),Dm("tokoBanner",[],"#952738","#c05e62",4.7,(i,r,a)=>{i.fillStyle="#b64e55",i.fillRect(0,0,r,.095*a),i.fillStyle="#82253a",i.fillRect(0,.79*a,r,.21*a),i.fillStyle="#e3c5a2",i.fillRect(.09*r,.165*a,.214*r,.547*a),i.fillStyle="#f7e8d2",i.beginPath(),i.moveTo(.56*r,.16*a),i.lineTo(.985*r,.16*a),i.lineTo(.985*r,.746*a),i.lineTo(.603*r,.746*a),i.fill(),i.font="bold "+Math.round(a*.32)+"px sans-serif",i.fillStyle="#382938",i.fillText("TOKO GP",r*.786,a*.437,r*.34),i.fillStyle="#fff1c4",i.fillRect(0,.03*a,r,.026*a)});for(let i=0;i<32;i++){const r=l=>[-2.013+4.066*l,3.155-.051*Mn(l*Er),5.185+.024*Mn(l*24)],a=i/32,s=(i+1)/32,c=r(a),f=r(s),d=l=>[l[0],l[1]-.818,l[2]+.078];e.face(d(c),d(f),f,c,"#ffffff","tokoBanner",null,[[a,0],[s,0],[s,1],[a,1]])}for(const i of[-1,1])e.rod([2.02*i,3.16,5.185],[2.12*i,3.35,5.12],.011,.011,"#574e40",4),e.rod([2.58*i,.23,4.74],[2.58*i,3.31,4.74],.045,.048,"#473f36",12),e.rod([2.58*i,2.01,4.74],[2.58*i,3.22,5.12],.019,.022,"#3d3631"),jl(e,i*2.21,.232,3.77,.395,i+1);const n=e.at(2.31,4.37);n.box(0,4.19,0,1.436,.929,.033,"#326579");for(const i of[3.79,4.59])n.box(0,i,.027,1.32,.03,.013,"#e8e4cd");for(const i of[-1,1])n.box(.672*i,4.19,.025,.018,.81,.012,"#cbdacc");for(let i=0;i<4;i++)for(let r=0;r<12;r++){const a=.038+.033*(1+Mn(i+r*19.8))*.5;n.box(-.57+r*.103,4.45-.16*i,.03,a,.084-.011*i,.017,i<2?"#c5d5ce":"#92b2b2")}if(n.box(0,4.18,.029,1.307,.029,.016,"#b3c6c5"),n.box(0,3.852,.029,1.255,.057,.016,"#789da7"),!on())for(let i=0;i<4;i++)for(let r=0;r<9;r++)wc(e,-1.99+r*.206,.641+.49*i,2.346,.181,.218+.06*(.5+.5*Mn(r+i)),(i*3+r)%8);for(let i=0;i<6;i++)for(let r=0;r<7;r++)wc(e,-1.89+i*.154,2.61-r*.145+.011*Mn(i*2),3.91+.04*Mn(r*.48+i),.147,.141,(i+1)%8);for(let i=0;i<11;i++)on()||yc(e,.31+i*.135,1.385,3.17,.051,.28+.06*ya(i),["#6a913f","#824b21","#6fadb4"][i%3],["#933723","#247867","#b87922"][i%3]),e.box(.27+i*.15,.806,3.51,.136,.9,.038,i%2?"#92633d":"#724b32");if(!on())for(let i=0;i<3;i++)yc(e,-1.61+i*.349,.245,3.38,.152,.53,"#47819a","#2f526c");At(e,0,0,4.064,5.53,.217,!0,[1.22,1.12,1.04]);for(let i=0;i<En.steps;i++){const r=e.at(.14,4.06+(i+.5)*En.tread);r.level=En.floor-(i+1)*En.rise-.136,r.box(0,.068,0,3.26,.136,.295,[1.43,1.32,1.19],"cement",1.52),r.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],"cement",1.46)}const t=e.at(0,0);for(const i of[-1,1])t.box(i*2.58,.135,4.74,.172,.27,.17,"#817365","cement",.79);e.box(-.99,2.694,3.89,2.17,.047,.05,"#67584d"),e.box(.65,2.247,2.82,1.15,.065,.093,"#cdc5a4","bulbs"),Ha.push([...e.xz(.35,4.48),e.level+2.08-.45]);const o=e.at(.23,5.81);o.level=void 0,o.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],"#ffda94","pools")}function lg(){const e=new qe(En.x,En.z,En.yaw);e.level=En.floor-.24,e.block(0,-.55,5.56,6.94,4.4),e.box(0,.12,0,5.62,.24,8.12,"#aba596","cement",2),e.box(0,2.13,-1.07,5.5,3.92,5.93,"#d1d0cc");for(const n of[-1,1]){const t=e.at(n*2.76,-.5,n*Math.PI/2);for(let o=0;o<4;o++){t.box(-3+o*2,2.08,.025,.115,3.89,.078,"#adada7");for(let i=0;i<4;i++)t.box(-2.64+o*2+i*.22,3.39,.032,.12,.145,.08,"#565651")}At(t,0,.65,.019,6.78,3.06,!1,[1.46,1.54,1.61]),t.box(0,.43,.034,7,.54,.08,"#8d8779"),t.box(0,3.81,.034,7,.105,.08,"#a19b90")}e.box(0,2.14,1.93,5.07,3.7,.08,"#292526");for(const n of[-1,1]){e.box(n*2.69,2.15,2.8,.19,4,2.38,"#c9c9c5"),e.block(n*2.6,4.75,.12,.12,3.22),e.box(n*2.64,2.03,3.94,.27,4.1,.29,"#b9b6ae");for(let t=0;t<8;t++)e.box(n*(2.41-.054*t),1.75,3.94,.036,3,.06,"#54504d")}if(on())Am(e);else for(let n=0;n<4;n++){e.box(-1.17,.61+.49*n,2.22,1.94,.05,.46,"#84624a");for(let t=0;t<9;t++)e.box(-1.99+t*.206,.763+.49*n,2.25,.154,.235+.07*Math.sin(t+n),.18,["#935440","#906c32","#646948","#52676b","#a69880"][(t+3*n)%5])}e.box(1.04,.77,3.12,1.78,1.07,.76,"#674938"),e.box(1.04,1.34,3.12,1.96,.09,.84,"#a69478"),e.box(0,4,0,5.85,.18,8.31,"#7e8081"),e.box(0,3.88,4.02,5.74,1.19,.24,"#9396a1"),e.box(0,3.913,4.156,5.69,1.072,.032,"#a0a4af"),e.box(-2.71,2.134,4.256,.515,4.32,.186,"#b9b9b5","cement",2);for(let n=0;n<22;n++){const t=-2.71+.257*n;e.box(t,3.343,5.159,.223,.067,.09,n%2?"#716e64":"#78766c")}for(let n=0;n<8;n++)e.box(-2.26+n*.644,3.229,4.616,.039,.043,1.059,"#443e38");e.box(0,3.217,5.151,5.731,.071,.076,"#544e46"),e.face([2.52,3.159,5.092],[2.57,3.13,4.133],[2.561,1.768,4.177],null,"#736d6a","solid"),e.rod([2.52,3.159,5.092],[2.561,1.768,4.177],.021,.021,"#a4776e"),e.box(2.284,3.35,4.361,.958,.445,.045,"#717e54"),e.box(2.284,3.35,4.395,.872,.323,.014,"#bcbf93"),e.box(0,4.51,4.02,5.92,.105,.35,"#575c60"),e.box(0,3.35,4.175,5.87,.096,.15,"#383939");for(const n of[-2.66,2.66])e.box(n,2.31,4.16,.144,4.36,.17,"#626569");e.box(0,3.31,4.5,5.92,.1,1.32,"#615f5c");for(let n=0;n<26;n++)e.box(-2.84+n*.225,3.37,4.51,.024,.038,1.34,"#a8aaaa");e.box(2.31,4.19,4.28,1.47,.97,.16,"#285e6b"),cg(e),e.rod([2.51,4.4,4.05],[3.43,4.84,4.52],.023,.023,"#454644"),e.rod([3.43,4.84,4.52],[3.47,4.71,4.53],.02,.021,"#454644"),e.rod([3.47,4.755,4.53],[3.47,4.646,4.53],.071,.169,"#434745",12),e.bulb(3.47,4.631,4.53,.098,.057,.097,"#dbd6bd","bulbs"),e.ao(0,3.65,5.48,.72,.244)}function er(e,n,t,o){const i=Math.ceil((n-e)/2.1);for(let r=0;r<i;r++){const a=e+(n-e)*r/i,s=e+(n-e)*(r+1)/i,c=(a+s)/2,f=Ae(s)-Ae(a),d=new qe(Ae(c)+t*3.03,c,Math.PI/2+Math.atan2(f,s-a)),l=Math.hypot(f,s-a)+.012,u=.65;d.box(0,u/2,0,l,u,.27,"#77786e","cement",1.8),At(d,0,0,-t*.141,l,u,!0,[.82,.85,.84]),d.box(0,u+.035,0,l,.07,.33,"#c0b8a6"),d.block(0,0,l,.27,u)}}function fg(){const e=new qe(70,-464.6,-.096),n="#d5ddbe",t="#47765a",o="#767362";for(let i=-17;i<6;i++)e.ground(0,i*.48,6.4,.485,"#beb5a1","cement",.05,2.1);for(const i of[-1,1]){const r=i*2.79;e.block(r,0,.88,.84,4.51),e.box(r,2.22,0,.78,4.44,.79,n);for(const a of[.72,3.72]){e.box(r,a,0,.89,1.4,.88,o,"cement",1.6);for(let s=0;s<8;s++)e.box(r,a-.61+s*.17,.447,.89,.016,.02,"#a49c85")}e.box(r,2.22,.405,.16,1.08,.05,t),e.box(5.84*i,.31,0,5.36,.62,.32,t),e.box(5.84*i,1.1,0,5.36,.12,.32,"#774d37");for(let a=0;a<12;a++)e.box(i*(3.33+a*.45),.82,0,.26,.51,.21,n);e.block(5.84*i,0,5.36,.34,1.18);for(let a=0;a<7;a++)e.box(i*(2.29-a*.124),.84,0,.033,1.68,.04,"#282923");for(const a of[.1,.68,1.58])e.box(i*1.92,a,0,.82,.049,.07,"#302f2e");e.block(i*1.92,0,.83,.08,1.7)}e.box(0,4.51,0,6.73,.24,1.02,t),e.box(0,4.74,0,7.1,.28,1.39,"#4b5147");for(let i=0;i<40;i++)e.box(-3.47+i*.178,4.92,0,.14,.18,1.5,"#434640");e.box(5.4,1.82,0,3.29,1.1,.16,t),e.box(5.4,2.42,0,3.46,.13,.32,"#426047"),e.box(-5.46,1.97,-8.74,14.36,3.94,2.84,"#d7d092","cement",2.8),e.block(-5.46,-8.74,14.36,2.84,4);for(let i=0;i<6;i++){const r=-11.7+i*2.39;e.box(r,1.99,-5.91,.19,3.98,.21,t),go(e,r+.78,1.02,-7.29,1.36,1.83,1)}e.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],"#bb825b","roof",[5,1.8]),e.box(-5.5,3.96,-5.56,15,.2,.2,t)}function ug(){lg(),dg()}function dg(){ag(),er(-210,-195,-1),er(-208,-194,1),er(-330,-309,-1),er(98,117,1),fg()}function Yl(e){if(!e.outline)return!1;const n=e.points.map(([l,u])=>[l-e.x,u-e.z]);Zu(n)<0&&n.reverse();const t=new qe(e.x,e.z),o=3.32+.147*(e.id%4),i=.32;t.level=Math.max(...e.points.map(([l,u])=>rt(l,u)))-.126;const r=Re(["#f0e7d6","#e8d9ae","#dbebce","#edd9ce","#f4e7c8"][e.id%5],1.281),a=n.map(([l,u],m)=>{const[g,_]=n[(m+1)%n.length],p=Math.hypot(g-l,_-u),h=t.at((l+g)*.5,(u+_)*.5,Math.atan2(_-u,l-g)),S=p<2.1?1e5:Dt(...h.xz(0,1.64))-.105*Math.min(p,13);return{q:h,L:p,score:S}}),s=a.reduce((l,u)=>u.score<l.score?u:l);for(const l of a){const{q:u,L:m}=l;At(u,0,0,0,m,i,!0,[.89,.88,.79]),At(u,0,i,0,m,o-i,!1,r),u.box(0,o-.08,.064,m+.12,.172,.246,"#674937");const g=Math.floor(m/2.64)||1;if(!(m<1.63))for(let _=0;_<g;_++){const p=m*((_+.5)/g-.5),h=l===s&&_===Math.floor(g/2);if(!h&&l!==s&&_%2===1)continue;const S=Math.min(1.488,m/g-.416),v=h?2.309:1.438,x=h?i:i+.728;u.box(p,x+v/2,.022,S+.115,v+.13,.074,"#714e3b"),go(u,p,x,.064,S,v,h?0:1),h&&(u.face([p-1.017,2.789,.71],[p+1.017,2.789,.71],[p+1.017,3.142,0],[p-1.017,3.142,0],"#bd9480","roof",[.71,.33]),u.box(p,2.75,.683,2.047,.076,.108,"#735340"))}}const c=Qu.triangulateShape(n.map(([l,u])=>new Gt(l,u)),[]),f=Math.max(5,Math.min(13,Math.ceil(Math.max(e.w,e.d)/1.9))),d=["#c3a790","#bd9183","#ddc0aa","#cda190"][e.id%4];for(const[l,u,m]of c){let S=function(v,x,A){t.face(v,x,A,null,d,"roof",null,[v,x,A].map(([b,,E])=>[b/3.63,E/3.63]))};const g=n[l],_=n[u],p=n[m],h=[];for(let v=0;v<=f;v++){const x=[];for(let A=0;A<=f-v;A++){const b=(g[0]*(f-v-A)+_[0]*v+p[0]*A)/f,E=(g[1]*(f-v-A)+_[1]*v+p[1]*A)/f,R=Math.min(3.65,Math.abs(Ju(n,b,E))*.534);x.push([b,o+R,E])}h.push(x)}for(let v=0;v<f;v++)for(let x=0;x<f-v;x++){const A=h[v],b=h[v+1];S(A[x],A[x+1],b[x]),x<f-v-1&&S(b[x],A[x+1],b[x+1])}}return!0}const zo="#65412c",pg="#989588",hg="#f0e8d2";function di(e,n,t,o,i,r){e.box(0,o/2,0,n+.09,o,t+.09,"#868071","cement",1.6),e.box(0,(i+o)/2,0,n,i-o,t,r);for(const[a,s,c]of[[0,t/2,n],[Ue,t/2,n],[Ue/2,n/2,t],[-Ue/2,n/2,t]]){const f=e.at(0,0,a);At(f,0,o,s+.012,c,i-o,!1,Re(r,1.48)),At(f,0,0,s+.058,c+.08,o,!0,[.93,.88,.81])}}function Un(e,n,t,o,i,r,a=1,s=zo,c=!1){e.box(n,o+r/2,t+.038,i+.13,r+.13,.088,s);const f=i/a;for(let d=0;d<a;d++){const l=n+f*(d+.5-a/2);e.box(l,o+r/2,t+.085,f-.052,r,.031,"#252425"),c?go(e,l,o+.018,t+.104,f-.06,r-.29,0,[.91,.73,.62]):(e.box(l,o+.435*r,t+.105,f-.098,.81*r,.024,"#34413e"),e.box(l,o+.445*r,t+.121,f-.062,.036,.029,s),e.box(l,o+.81*r,t+.126,f-.09,.027,.02,"#887a61")),e.box(l,o+r-.236,t+.122,f,.056,.056,s),e.box(l,o+r-.118,t+.124,.03,.214,.023,s)}e.box(n,o-.042,t+.109,i+.21,.074,.18,s)}function br(e,n,t,o,i,r,a="#bda392",s=0,c=0){const f=-n/2,d=n/2,l=o+i,u=t/2+.52;for(const m of[-1,1]){const g=m<0?f:d,_=o-(m>0?c:0),p=g+.46*m,h=_-(l-_)*.46/Math.abs(g-s),S=u*m;e.face([p,h,S],[p,h,-S],[s,l,-S],[s,l,S],Re(a,1.29),"roof",[2*u/3.6,Math.hypot(s-p,l-h)/3.6]),e.box(p,h-.075,0,.095,.17,u*2+.05,"#50372b");for(const x of[-u,u])e.rod([p,h-.04,x],[s,l-.04,x],.102,.102,zo,6),e.rod([p,h+.04,x],[s,l+.04,x],.05,.064,"#986047",7);const v=e.at(0,m*t/2,m<0?Ue:0);v.face([m*f,o-c,0],[m*d,o-c,0],[s*m,l,0],null,r),c&&v.face([m*f,o-c,0],[s*m,l,0],[m*f,o,0],null,r),e.box(0,o-c-.015,m*t/2,n,.115,.11,zo)}e.rod([s,l,-u-.11],[s,l,u+.11],.112,.112,"#995338",8)}function Tr(e,n,t,o,i,r,a,s=!0){const c=e.at(n,t),f=i/2,d=r+a;c.face([-f,r,o],[f,r,o],[f,d,0],[-f,d,0],s?pg:"#d4ad99",s?"solid":"roof",[i/3.1,o/3.1]),c.box(0,r-.064,o,i+.06,.123,.097,s?"#898578":"#764533");const l=Math.ceil(i/(s?.135:.44));for(let u=0;u<=l;u++){const m=i*(u/l-.5),g=s?.006:-.094;c.rod([m,d+g,0],[m,r+g,o],s?.017:.05,s?.017:.05,s?"#b5b3a9":zo,4)}c.box(0,r-.128,o-.49,i-.15,.145,.102,"#514436")}function Ar(e,n,t,o,i,r=.19,a=hg){e.box(n,(i+o)/2,t,r,i-o,r,a);for(const[s,c,f]of[[o+.17,.34,.095],[o+.368,.056,.123],[i-.169,.162,.062],[i-.058,.057,.138]])e.box(n,s,t,r+f,c,r+f,a)}function mg(e,n,t,o){const a=t/2,s=2.14,c=a-s,f=e.at(0,-s/2);di(f,n,t-s,.36,3.58,"#e2c597"),o(f,3.58,n,t-s,1.95,"#b29582");const d=e.at(-n/2,-s/2,-Ue/2),l=t-s;d.box(0,.36+.2,.034,l,.402,.082,"#8d7b60");for(let m=0;m<77;m++){const g=(m+.5)/77-.5;d.box(l*g,2.09,.027,.013,2.62,.018,m%3?"#a0825e":"#907252")}for(const m of[-4.32,-2.76,.47,3.63])Un(d,m,.043,1.32,.69,1.49,1,"#5c3b25");for(const m of[-3.75,-1.05,1.65,3.75])Un(e,m,c,m===-1.05?.36:1.13,1.15,m===-1.05?2.23:1.47,2,zo,m===-1.05);e.box(0,.36/2,a-s/2,n+.15,.36,s+.075,"#b5a590"),e.box(-.97,.086,a+.22,1.83,.172,.424,"#978c75"),e.box(-n/2+.91,.072,a+.207,1.871,.144,.404,"#a79886"),e.block(-n/2+.91,a+.207,1.871,.404,.144),e.block(-.97,a+.22,1.83,.423,.18);const u=[-n/2+.16,-1.9,.05,2.41,n/2-.16];for(const[m,g]of u.entries()){if(Ar(e,g,a-.12,.36,2.97,m===0?.35:.243),m===2||!m)continue;const _=(g+u[m-1])/2,p=g-u[m-1];e.box(_,.36+.378,a-.12,p,.756,.18,"#e6dfcc"),e.box(_,.36+.78,a-.12,p,.088,.218,"#9b8064")}e.box(-n/2+.124,.36+.39,a-s/2,.217,.78,s,"#d0c7b3"),e.box(-n/2+.124,.36+.811,a-s/2,.26,.068,s,"#7d694e"),Tr(e,0,c-.035,2.79,n+1.06,3.05,.51)}function gg(e,n,t){const o=t/2,i=.29,r=-.89,a=o-1.43,s=n-1.72,c=e.at(.86,(a+r)/2);di(c,s,a-r,i,3.03,"#c14d36");const f=e.at(.86,a);br(c,s,a-r,3.67,1.63,"#4c4a38","#bd9982",-.98,.64),f.box(-.98,3.372,.012,5.42,.695,.052,"#9f4432");for(let u=0;u<8;u++)f.box(-.98,3.76+u*.145,.047,5.1-.45*u,.052,.058,"#785636");for(const[u,m,g,_]of[[-3.67,3.69,1.67,3.69],[-3.63,3.69,-.98,5.256],[-.98,5.256,1.63,3.69],[-.98,3.69,-.98,5.2],[-2.37,3.69,-2.37,4.39],[.35,3.69,.35,4.4],[-2.34,4.39,-.98,3.7],[.35,4.39,-.98,3.7]])f.rod([u,m,.102],[g,_,.102],.055,.055,"#c19665",4);f.box(-1,3.05,.08,5.51,.166,.144,"#6e3928"),Un(f,-2.75,.018,1.008,.87,1.62,1,"#9e6338"),Un(f,.42,.018,i+.033,1.02,2.31,1,"#824526",!0),Un(f,2.49,.018,.885,1.69,1.74,2,"#c38b54");for(const u of[-3.69,1.491,3.691])f.box(u,1.681,.031,.075,2.719,.089,"#8e3c29");f.box(-1.05,.146,.77,5.52,.292,1.65,"#ce8873"),f.box(-1.05,.075,1.712,5.74,.15,.32,"#a36958"),f.box(-1.05,.284,1.573,5.56,.053,.097,"#e4a086");for(const u of[-3.556,1.37])Ar(f,u,1.283,i,2.777,.181,"#f6ebd8");Tr(f,-1.062,-.083,1.97,6.011,2.883,.543,!1);const d=e.at(-.156,(r-o)/2);di(d,n-.312,o+r,.203,3.058,"#e3ab86"),br(d,n-.312,o+r,3.058,1.69,"#b66f53");const l=d.at(0,(o+r)/2);Un(l,-3.81,.015,.91,1.31,1.52,2,"#964333"),Un(l,-2.39,.016,.21,.959,2.26,1,"#8a3725",!0),Tr(l,-2.78,0,1.41,4.23,2.694,.358),Ar(l,-4.18,1.04,.205,2.65,.125),l.box(-3.55,.106,.566,1.89,.212,1.196,"#c29c87"),l.block(-3.55,.566,1.89,1.196,.214);for(const u of[2.89,4.53])f.rod([u,0,4.15],[u+.065,2.25,4.15],.041,.029,zo),f.block(u,4.15,.08,.08,2.25);f.rod([2.95,2.04,4.15],[4.6,2.1,4.15],.012,.012,"#66563f",4)}function _g(e,n,t){const i=n-2.38,r=t/2,a=3.52,s=e.at(2.38/2,0);di(s,i,t,.44,a,"#b7694a"),br(s.at(0,0,Ue/2),t,i,a,2.49,"#ac5e40","#b6937e");const c=s.at(i/2,0,Ue/2);for(let d=0;d<55;d++){const l=.47+d*.099,u=Math.min(t,Math.max(0,(6-l)/2.49*t));c.box(0,l,.025,u,.012,.016,"#bd9077");for(let m=-6;m<=6;m++){const g=m*.891+d%2*.448;Math.abs(g)<u/2&&c.box(g,l+.045,.027,.012,.089,.009,"#a57e61")}}for(const d of[-5.738,-2.69,.34,3.326,5.738])c.box(d,1.82,.06,.145,3.64,.162,"#a29683");for(const d of[.98,3.96])Un(c,d,.061,1.491,.78,1.196,1,"#6d513b");At(s,0,.44,r+.032,i,a-.44,!1,[1.48,1.21,.85]);for(let d=-3.43;d<3.8;d+=.66)s.box(d,3.023,r+.051,.471,.22,.072,"#49342b");s.box(-1.15,1.54,r+.08,1.61,2.37,.115,"#352d26");for(const d of[-2.03,-.27])s.box(d,1.54,r+.167,.114,2.52,.188,"#945138");s.box(-1.15,.181,r+.194,1.87,.362,.411,"#a39176"),Un(s,2.05,r+.041,1.131,1.609,1.532,2);const f=e.at(-i/2,-.4);di(f,2.38,t-.8,.313,3.071,"#d5b995"),br(f.at(0,0,Ue/2),t-.8,2.38,3.071,1.823,"#b88963"),Un(f,0,r-.4,.985,1.31,1.47,2)}function vg(e,n,t,o,i=!1){const r=i?1.707:2.321,a=t/2,s=a-r,c=i?3.89:3.348,f=.29,d=e.at(0,-r/2);di(d,n,t-r,f,c,i?"#faf6e8":"#b2d7bd"),o(d,c,n,t-r,i?2.311:2.14,i?"#cba893":"#a28a78"),e.box(0,f/2,a-r/2,n,f,r,"#898277");for(let l=-2;l<=2;l++){const u=l*n/5;l===0?e.box(0,f+1.154,s+.039,1.049,2.31,.106,"#352e29"):(Un(e,u,s,.914,1.223,1.59,2,zo),e.box(u,.642,a-.144,n/5,.701,.153,i?"#ccc9b6":"#88877d"),e.box(u,1.014,a-.144,n/5+.007,.097,.186,"#a7a79d"))}for(let l=0;l<6;l++)Ar(e,(l/5-.5)*(n-.223),a-.147,f,2.843,.132);Tr(e,0,s-.03,r+.573,n+.904,2.943,.485,!i)}function xg(e,n){if(![12,14,15,16,28].includes(e.id))return!1;const t=new qe(e.x,e.z,e.yaw);return t.levelHouse(e.w,e.d,.29),t.ao(0,0,e.w*1.32,e.d*1.24),e.id===28?mg(t,e.w,e.d,n):e.id===14?gg(t,e.w,e.d):e.id===15?_g(t,e.w,e.d):vg(t,e.w,e.d,n,e.id===12),!0}const Cc="#c7bca8",Mg="#78412b",ql=["#f0daaf","#eedebf","#c7d8bf","#f8e4b4","#eceacb","#a0cdbd","#ffd692","#c5e2e3"];function Ca(e,n,t,o,i,r,a=!1){const s=t/2+.55,c=o/2+.56,f=[-s,n,c],d=[s,n,c],l=[s,n,-c],u=[-s,n,-c],m=Math.max(.24,s-Math.min(c*.84,s*.74)),g=[-m,n+i,0],_=[m,n+i,0],p=2*s/3.7,h=2*c/3.7,S=(s-m)/3.7,v=Math.hypot(c,i)/3.7,x=Math.hypot(s-m,i)/3.7,A=Re(r,1.35);if(e.face(f,d,_,g,A,"roof",null,[[0,0],[p,0],[p-S,v],[S,v]]),e.face(l,u,g,_,A,"roof",null,[[0,0],[p,0],[p-S,v],[S,v]]),e.face(d,l,_,null,A,"roof",null,[[0,0],[h,0],[h/2,x]]),e.face(u,f,g,null,A,"roof",null,[[0,0],[h,0],[h/2,x]]),a){e.box(0,n-.095,0,s*2,.2,c*2,Cc);return}for(const[b,E]of[[f,g],[d,_],[l,_],[u,g],[g,_]])e.rod(b,E,.099,.098,"#854e3e");e.box(0,n-.102,0,s*2,.205,c*2,"#714630"),e.box(0,n-.09,0,s*2+.04,.085,c*2+.04,Cc)}function Pc(e,n,t,o,i,r,a){e.box(n,t,o+.027,i+.13,r+.14,.13,"#574233"),go(e,n,t-r/2,o+.103,i,r,1,[1.1,1.08,1.06]);for(const s of[-1,1])e.box(n+s*(i/2+.017),t,o+.1,.065,r+.08,.083,a);e.box(n,t-r/2-.064,o+.112,i+.28,.098,.23,"#b3a698"),e.box(n,t+r/2+.056,o+.083,i+.18,.08,.157,a)}function Sg(e){if(e.osm==851182190)return rg(e);if(xg(e,Ca)||Yl(e))return;const{x:n,z:t,yaw:o,w:i,d:r,id:a}=e,s=new qe(n,t,o),c=ed.includes(a),f=r/2,d=Tt(n,t)<51,l=V(.19,.47),u=l+(c?3.48:V(2.83,3.47)),m=Math.min(r*.25,V(1.24,2.13)),g=f-m;s.levelHouse(i,r,l);const _=c?"#edcc92":Qt(ql),p=c?"#447260":Qt([Mg,"#5b473c","#876348","#607772","#4c564a"]),h=Re(_,1.17);s.box(0,(u+l)/2-.059,-m/2,i,u-l-.08,r-m,"#bdb4a1"),s.box(0,l/2,0,i+.27,l,r+.19,[.76,.67,.55],"cement",2.25),s.box(0,l-.045,0,i+.35,.114,r+.3,[1.35,1.31,1.17],"cement",2.5),s.ao(0,0,i*1.6,r*1.5);const S=u-.18;At(s,0,l,g+.014,i,S-l,!1,Re(h,.68)),l>.3&&At(s,0,0,f+.104,i+.245,l-.098,!0);const v=s.at(0,-f,Ue);At(v,0,l,.014,i,S-l,!1,h);for(const E of[-1,1]){const R=s.at(E*i/2,-m/2,E*Ue/2);if(At(R,0,l,.014,r-m,S-l,!1,h),d&&At(R,E*-m/2,0,.14,r+.185,l-.088,!0),d||r>13)for(const M of[-1,1])Pc(R,M*(r-m)*.226,l+1.585,.021,1.47,1.53,p);a%2===0&&R.box(0,l+.19,.027,r-m,.38,.056,"#807465")}if(Ca(s,u,i,r,Math.min(3.28,Math.min(i,r)*V(.21,.32)),Qt(["#d1aca3","#d6c1ab","#c7aba3","#cda692","#d8c0aa"])),Tt(n,t)>112)return;const x=Math.max(2,Math.round(i/3.5)),A=c?"#538471":Qt(["#dad1bc","#a6987c","#d7c8b0","#786459"]),b=c?"#4e8065":"#877461";for(let E=0;E<=x;E++){const R=(i-.45)*(E/x-.5);if(a%3!==2)for(const[T,w,C,U]of[[l+.66,l+.81,.146,.106],[l+.81,u-.45,.106,.092],[u-.45,u-.37,.092,.133],[u-.37,u-.29,.134,.14]])s.rod([R,T,f-.16],[R,w,f-.16],C,U,A,14);else s.box(R,(l+u)/2-.08,f-.16,.2,u-l-.09,.22,A);if(s.box(R,l+.34,f-.16,.28,.68,.3,b),s.box(R,l+.697,f-.16,.32,.095,.36,"#d7c9b4"),s.box(R,u-.36,f-.16,.28,.24,.34,p),d&&E!==0&&(E+a)%2===0&&jl(s,R-.49,l+.02,f-.47,.365,a%4),E===x)continue;const M=(i-.45)*((E+.5)/x-.5);if(d){const T=u-.52;if(T-.165>l+2.45){s.box(M,T,g+.03,1.28,.235,.063,"#3a322a");for(let w=-1;w<=1;w++)s.box(M,T+.082*w,g+.074,1.32,.039,.08,p)}}if(E===Math.floor(x/2)||c&&E%2===1){s.box(M,l+1.225,g+.044,1.67,2.45,.151,"#514339"),go(s,M,l+.01,g+.127,1.57,2.39,0,[1.22,1.16,1.1]);for(const w of[-1,1])s.box(M+w*.124,l+1.14,g+.154,.032,.188,.056,"#af9155");if(d){const w=f-.7;s.rod([M,u-.16,w],[M,u-.47,w],.014,.014,"#39382e",5),s.rod([M,u-.55,w],[M,u-.43,w],.179,.046,"#475142",10),s.bulb(M,u-.574,w,.063,.085,.063,"#f1e7bb","bulbs",0),s.ground(M,g+.48,1.03,.55,"#8e643d","solid",l+.023);for(const C of[-1,1])s.ground(M+.39*C,g+.48,.041,.54,"#443927","solid",l+.027)}const T=Math.max(1,Math.ceil(l/.18)-1);for(let w=1;w<=T;w++){const C=l*(1-w/(T+1));s.box(M,C/2,f+.12+w*.274,2.06,C,.287,[1.08,1.06,1.02],"cement",1.55),s.box(M,C-.016,f+.134+w*.274,2.09,.037,.303,[1.65,1.65,1.53],"cement",1.55)}s.block(M,f+.23+T*.138,2.09,.29*T+.16,l)}else if(Pc(s,M,l+1.54,g+.02,Math.min(i/x-.6,2.04),1.66,p),d&&E%2===0){const T=l+.021,w=f-.52;for(const C of[-1,1]){const U=M+C*.59,D=w,I=s.at(U,D,.14*E),O=C===-1?"#9a5540":"#77543a";I.rod([0,T,0],[0,T+.247,0],.109,.163,O,9),I.rod([0,T+.212,0],[0,T+.26,0],.177,.177,"#b56f4d",9),I.bulb(0,T+.24,0,.16,.039,.16,"#332e20","solid",0);const B=.59+.126*Math.sin(E+a+C);for(let F=0;F<3;F++)I.at(0,0,F*Ue/3).face([-B*.66,T+.15,0],[B*.66,T+.15,0],[B*.66,T+.15+B,.035],[-B*.66,T+.15+B,.035],[[.38,.39,.33],[.38,.39,.33],[.85,.84,.78],[.85,.84,.78]],"verge",null,[[.008,.005],[.492,.005],[.492,.493],[.008,.493]])}}}if(d){s.box(0,u-.29,f-.13,i+.14,.22,.25,b);for(let R=-i/2;R<i/2;R+=.53)s.box(R,u-.235,f-m/2,.082,.124,m+.81,"#5d4b3a");const E=s.at(0,f+.4);E.rod([-i/2-.54,u-.133,0],[i/2+.56,u-.133,0],.054,.054,"#746d62"),E.rod([i/2-.15,0,-.51],[i/2-.15,u-.13,0],.051,.051,"#7a756e")}c||s.ground(0,f+1.37,i+.48,2.74,[1.47,1.43,1.3],"gravel",.013,3.9)}function Lc(e,n,t,o,i,r=!1){const a=new qe(e,n,t);a.box(0,i/2-.03,0,o,i+.06,.32,"#6e695d");for(const s of[0,Ue])At(a.at(0,0,s),0,0,.166,o,i,!0,[.916,.978,.93]);for(const s of[-1,1])At(a.at(s*(o/2+.003),0,s*Ue/2),0,0,0,.324,i,!0,[.82,.865,.87]);r&&a.box(0,i,0,o+.01,.072,.363,[1,1.04,1.02],"cement",1.66),a.block(0,0,o,.326,i+.04)}function Eg(){const e=-Math.atan2(19.354,111.79);Lc(-3.156,Je(-3.156)+2.087,e,17.605,.473);for(let i=0;i<127;i++){const r=V(-11.34,5.44),a=V(.043,.111);Fe.bulb(r,V(.043,.427),Je(r)+1.94,a*1.27,a,.087,Qt(["#786c58","#775f53","#6e6b57","#615645"]),"leaf",.167)}Lc(-21.98,Je(-21.98)-2.93,e,11.53,.52,!0);const n=Ue/2-.132;for(const i of[-101])for(const r of i===-101?[1,-1]:[1]){const a=new qe(Ae(i)-2.547*r,i,n),s=i===-101?2.18:1.71;a.level=Qo(a.x,a.z),a.box(0,.262,0,s,.524,.264,"#d5d1be"),a.box(0,.536,0,s+.032,.075,.291,"#ebe7de"),a.block(0,0,s,.265,.57)}for(const[i,r]of[[-24.5,-11.95],[.08,35.3]]){const a=Math.ceil((r-i)/1.34);for(let s=0;s<a;s++){const c=i+(s+.5)/a*(r-i),f=Ae(c)-3.18,d=Ue/2-Math.atan((Ae(c-.56)-Ae(c+.56))/1.12),l=new qe(f,c,d),u=(c<0?.917:.55)+V(-.018,.021),m=(r-i)*1.015/a;l.level=Qo(f,c),l.box(0,u/2,0,m,u,.372,"#79694e"),At(l,0,0,.194,m,u,!0,[.99,.931,.779]);for(let g=0;g<9;g++)l.bulb(V(-.57,.57),V(.085,u-.061),.17,V(.093,.173),V(.071,.121),.081,Qt(["#75695c","#70634c","#595446","#837460"]),"leaf",.156);l.block(0,0,m,.401,u)}}for(let i=0;i<102;i++){const r=-14.6+.197*i;if(r>0)continue;const a=new qe(r,Je(r)-2.369,e);a.ground(0,0,.202,.224,[.459,.44,.387],"gravel",.017,2.3),i%3===0&&a.bulb(0,.038,V(-.29,.27),.089,.057,.071,"#6e654c")}const t=new qe(-.594,-26.62,-.116);for(let i=0;i<40;i++){const r=(i-19.5)*.465;t.face([r-.233,.019,-.78],[r+.233,.019,-.78],[r+.233,.019,.78],[r-.233,.019,.78],[1.36,1.17,.974],"gravel",null,[[r/3.5,0],[(r+.465)/3.5,0],[(r+.465)/3.5,.44],[r/3.5,.44]])}for(let i=0;i<36;i++){const r=26.004+.38*i,a=Ae(r)+Math.max(2.3,2.36+Math.abs(r-33)*.418+V(-.24,.24)),s=r<32?21.93:14.23,c=new qe((s+a)/2,r),f=(s-a)/2;c.face([-f,.016,-.19],[f,.016,-.19],[f,.016,.19],[-f,.016,.19],[1.47,1.39,1.27],"gravel",null,[[a/2,r/2],[s/2,r/2],[s/2,(r+.38)/2],[a/2,(r+.38)/2]])}for(const[i,r]of[[9.38,10.26],[21.28,9.85]])new qe(13.73,i,.165).ground(0,0,r,10.1,[1.43,1.27,1.06],"gravel",.014,3.51);const o=new qe(-13.69,Je(-13.69)+2.43,e);for(const i of[-1.41,1.41])o.box(i,1.06,0,.38,2.12,.38,"#965338"),o.box(i,2.075,0,.54,.139,.52,"#815034"),o.box(i,2.207,0,.47,.135,.47,"#c99771"),o.block(i,0,.41,.41,2.3)}function bg(){const e=new qe(-36,Je(-36)-2.51,-.19),n=["#c9b98b","#b79073","#98a691","#c6b693","#bd8776"];for(let t=0;t<12;t++){if(t===5)continue;const o=(t-5.5)*3.18;e.box(o,.31,0,3.18,.62,.19,"#777c70"),e.box(o,.807,0,3.18,.38,.169,n[t%5]),e.box(o,1.03,0,3.22,.07,.213,"#72795a"),e.box(o-1.54,.556,0,.175,1.11,.257,"#977155"),e.block(o,0,3.18,.18,1.08)}}function Tg(e=Ag){dl.slice(pl).forEach(e)}function Ag(e){{if(Yl(e))return;const{x:n,z:t,w:o,d:i,yaw:r,id:a}=e,s=new qe(n,t,r),c=V(.16,.5),f=c+V(2.95,3.62),d=i/2,l=Math.min(i*.23,1.38),u=d-l;s.levelHouse(o,i,c);const m=Re(Qt(ql),1.04);s.box(0,c/2,0,o+.19,c,i+.2,[1.01,.98,.9],"cement",2.5),s.ao(0,0,o*1.52,i*1.5),At(s,0,c,u,o,f-c,!1,Re(m,.74)),At(s.at(0,0,Ue),0,c,d,o,f-c,!1,m),go(s,0,c,u+.023,Math.min(1.55,o*.45),2.36,0);for(const g of[-1,1]){const _=s.at(g*o/2,-l/2,g*Ue/2);At(_,0,c,0,i-l,f-c,!1,m),i>4.5&&go(_,0,c+.71,.026,1.48,1.49,1),o>5.5&&go(s,g*o*.304,c+.71,u+.027,Math.min(1.85,o*.236),1.49,1),s.box(g*(o/2-.21),f/2,d-.14,.19,f,.19,a%3===0?"#8e7250":"#e8ddc2")}Ca(s,f,o,i,Math.min(3.18,Math.min(o,i)*V(.21,.35)),Qt(["#d2c1af","#d1a897","#b09188","#cd9780"]),!0)}}function Rg(e=Sg){dl.slice(0,pl).forEach(e),bg(),Eg(),ug()}function wg(){const e=[[-145,-111,-81,-44.1,-18,18,42,66,96,120,143].map(n=>[Ae(n)-(n===-44.1?3.48:2.87),n]),[-117,-93,-63,-39].map(n=>[n,Je(n)+2.37])];for(const n of e)n.forEach(([t,o],i)=>{const r=new qe(t,o);if(r.post(0,0,o===-44.1?.09:.13,7.42,o===-44.1?"#373937":"#756f63",9),r.block(0,0,.23,.23,7.42),r.box(0,6.92,0,1.03,.073,.12,"#4a5051"),o!==-44.1&&(!on()||o!==-18&&o!==66)&&r.box(0,5.41,0,.38,.42,.33,"#5a5851"),Math.abs(o)>100)for(let s=0;s<4;s++){const c=s===3?"#eae2ca":s%2?"#41454a":"#d4513e";r.rod([0,.31*s,0],[0,.31*s+.305,0],.153,.154,c,8)}const a=n===e[1];if(o===-44.1){r.box(.095,2.72,.089,.31,.473,.135,"#cbcabe"),r.box(.095,2.962,.1,.34,.036,.16,"#a4a393");for(const c of[2.54,2.88,3.36])r.rod([0,c,0],[0,c+.036,0],.105,.105,"#949684",9);for(const c of[2.57,2.71,2.85])r.box(.098,c,.159,.036,.036,.016,"#303b35");const s=[[.14,2.95,.108],[.2,3.12,.102],[.18,3.25,.09],[.1,3.43,.03],[.086,5.51,.02]];for(let c=1;c<s.length;c++)r.rod(s[c-1],s[c],.013,.013,"#373832",5)}if(i%2===1&&o!==-44.1||a){const s=a?r.at(0,0,Math.PI*.5):r,c=a?4.63:5.8;s.rod([0,c,0],[1.67,c+.5,0],.037,.037,"#504d44"),s.bulb(1.8,c+.476,0,.38,.11,.19,"#464645"),ka(s,1.852,0,c+.401)}if(i)for(let s=0;s<4;s++){const c=(s-1.5)*.264,f=s<3?7.03:5.43;r.box(c,f,0,.085,.196,.093,"#362f2e");const[d,l]=n[i-1];let u;const m=rt(d+c,l),g=rt(t+c,o),_=Math.hypot(t-d,o-l),p=Math.ceil(_/2);for(let h=0;h<=p;h++){const S=h/p,v=d+(t-d)*S+c,x=l+(o-l)*S,A=Math.min(.97,_*(s===3?.023:.014))*(1+.05*s),b=[v,f+m+(g-m)*S-4*A*S*(1-S)-rt(v,x),x];u&&Fe.rod(u,b,s===3?.022:.012,s===3?.022:.012,"#322d2c",3),u=b}}})}const{sin:Pt,cos:Dn,PI:pi}=Math;function yg(e,n,t,o,i,r,a,s){const c=(f,d)=>{const l=a*d*Pt(pi*f),u=r*(f-.5);return[n+Dn(i)*u+l*Pt(i),t+.004+.004*f+.015*d*d*Pt(f*pi),o-Pt(i)*u+l*Dn(i)]};for(const f of[-1,1])for(let d=0;d<2;d++){const l=d*.5,u=l+.5;e.face(c(l,0),c(l,f),c(u,f),c(u,0),Re(s,f<0?.81:1.04),"leaf")}}function Cg(){for(const[a,s,c]of[[1,-19,-16],[1,-13,-8.6],[-1,-35,-30],[-1,-44,-39],[1,-44,-40],[1,90.5,94],[-1,81,86],[-1,91.9,94.1]])for(let f=0;f<18;f++){const d=s+(c-s)*(f+.5+.4*Dn(39*f+s))/18,l=fo(d,a,.13+.081*Pt(f*33)+.059*Dn(f*1.48));yg(Fe,l,tt(l,d)-rt(l,d)+.005,d,f*2.4,.091+.042*Dn(d),.029,["#765633","#957240","#916634","#aca25d","#625434"][f%5])}const e=(a,s)=>{const c=-3.76+5.82*a,f=fo(c,-1)+.028+1.03*Pt(a*1.49)+s;return[f,tt(f,c)-rt(f,c)+.0028,c]};for(let a=0;a<32;a++){const s=a/32,c=s+1/32,f=.004+.005*Pt(pi*s);a>24&&a%2||Fe.face(e(s,-f),e(c,-f),e(c,f),e(s,f),Re("#aa9478",.67+.17*Pt(a*2.63)),"leaf")}for(let a=0;a<6;a++){const s=-40.8-a*.49,c=Ae(s)-3.74,f=new qe(c,s,1.446);f.box(0,.081,0,.51,.224,.269,"#675f49","cement",.6),f.block(0,0,.51,.269,.204);for(let d=0;d<5;d++){const l=.093*d-.19;f.face([l-.05,.196,-.13],[l+.051,.196,-.131],[l+.046,.196,.142],[l-.049,.196,.142],Re("#717344",.65+.31*Pt(a*4.2+d)),"leaf"),f.face([l-.05,.197,.141],[l+.051,.197,.141],[l+.053,.14+.045*Pt(d),.141],[l-.041,.11,.143],Re("#5b6239",.75+.28*Pt(a+d*2.14)),"leaf")}}const n=-42.56,t=new qe(Ae(n)+5.08,n,-.21),o=(a,s)=>[(a-.5)*1.35,.413+.164*Pt(s*pi)+.039*Dn(29*a+s*2.4)-.081*a-.12*(2*a-1)**4,s*.86];for(let a=0;a<7;a++)for(let s=0;s<28;s++){const c=s/28,f=a/7;t.face(o(c,f),o(c+1/28,f),o(c+1/28,f+1/7),o(c,f+1/7),Re(s<21?"#b57695":"#50798b",.89+.14*Pt(s*1.01)),"leaf")}const i=Ae(-5.97)+3.96,r=new qe(i,-5.97);r.post(0,0,.064,7.38,"#96948a",9),r.block(0,0,.13,.13,7.38),r.box(0,7.22,0,.23,.074,1.04,"#585957");for(let a=0;a<3;a++){const s=-5.97+.365*(a-1),c=Ae(-18)-2.87,f=rt(i,s)+7.369,d=rt(c,-18)+7.03;r.rod([0,7.22,s+5.97],[0,7.38,s+5.97],.037,.031,"#585247");let l;for(let u=0;u<=16;u++){const m=u/16,g=i+(c-i)*m,_=s+(-18-s)*m,p=[g,f+(d-f)*m-.98*m*(1-m)-rt(g,_),_];l&&Fe.rod(l,p,.008,.008,"#4f4d48",4),l=p}}}function Pg(e,n,t){const o=new qe(e,n);o.level=rt(e,n);const i=t*.56;for(let r=0;r<12;r++){const a=r*2.4,s=i*(.63+.31*(r%4)/3),c=.057+.041*Pt(r*3.81),f=[.081*Dn(a),.012,.081*Pt(a)],d=[.048*Dn(a),s,.048*Pt(a)];o.rod(f,d,.056,.047,r%3===0?"#7c7846":"#856b40",6,"palm",1.42);const l=(u,m)=>{const g=.108+u*c+.114*Pt(u*pi)+u*u*.134,_=(.059+.035*Pt(4*u+r))*(1-.58*u)*m;return[g*Dn(a)-_*Pt(a),s+.021*Pt(24*u+r)-u*(.46+.051*r)+.07*Pt(pi*u),g*Pt(a)+_*Dn(a)]};for(let u=0;u<5;u++)for(const m of[-1,1]){const g=u*.2;o.face(l(g,0),l(g,m),l(g+.2,m),l(g+.2,0),Re(["#b69868","#84633e","#836447","#9b7b5d"][r%4],.72+.15*m+.17*Dn(8*u+r)),"leaf")}}}function Lg(e,n,t){const o=t===1,i=n*.5,r=hl(t),a=e.slice(1).map(([d,l],u)=>{const[m,g]=e[u],_=Math.hypot(d-m,l-g);return{x:(g-l)/_,z:(d-m)/_,len:_}});function s(d){const l=a[Math.max(0,d-1)],u=a[Math.min(a.length-1,d)],m=Math.max(.75,1+l.x*u.x+l.z*u.z);return{x:(l.x+u.x)/m,z:(l.z+u.z)/m}}let c=0;const f=[];for(let d=0;d<a.length;d++){const l=a[d],u=s(d),m=s(d+1),[g,_]=e[d],p=o&&d===a.length-1?(Fs-g)/l.z:l.len,h=Math.min(Math.abs(_),Math.abs(e[d+1][1]))<125,S=Math.ceil(p/(o?.285:h?.46:1.07));for(let v=d?1:0;v<=S;v++){const x=v*p/S,A=x/l.len,b=c+x,E=g+l.z*x,R=_-l.x*x,M=u.x+(m.x-u.x)*A,T=u.z+(m.z-u.z)*A,w=ml(t,i,E),C=o&&v===S&&d===a.length-1,U=o?Math.max(0,Math.min(1,(E-5.38)/(Fs-5.38))):0,D=(I,O=0)=>{const B=R+I*T,F=C?fo(B,-1)+.004:E+I*M,j=Math.abs(I)-w;let ie=Mr(t,j,w);return o&&(ie+=(Mr(0,0,gl)-ie)*U+.0018*U),[F,ie+O,B]};f.push({X:E,Z:R,nx:M,nz:T,point:D,w,sw:r,l:b,seg:d})}c+=p}return f}const{sin:Vt,cos:Gn,PI:ea,abs:ta,hypot:Uc}=Math,eo=e=>Math.min(1,Math.max(0,e)),na=(e,n,t)=>e.map((o,i)=>o+(n[i]-o)*t);function Dc({path:e,width:n},t){const o=t===1,i=Lg(e,n,t);let r,a=19;const s=o?[1.6,1.39,1.115]:[1.53,1.407,1.164];for(const c of i){const{X:f,Z:d,w:l,sw:u,point:m,l:g}=c,_=Uc(f,d)<114,p=.44+.16*Vt(g*1.86)+.079*Gn(7.45*g),S=[-l-u,-l-.105,-l,-l+.065,-l+.23,-l*.68,-l*.48,-l*.26,0,l*.26,l*.48,l*.68,l-.23,l-.065,l,l+.105,l+u].map((v,x)=>{const A=ta(v)-l,b=A>0,E=m(v),R=Math.sign(v),M=g*R,T=eo(p+.13*Vt(M*2.41)+.21*Gn(M*.38+.48)),w=.034*Vt(g*.88+v*.15)+.023*Gn(g*.5-v*3.2)+.018*Vt(g*3.73+x*8.56),C=.066*Math.exp(-(((ta(v)/l-.5)/.176)**2)),U=eo(1+A/(.13+.24*T)),D=Re(na(s,[1.42,1.21,.93],U),1.03-C+w+U*(.11*T-.05)),I=Re(na([1.15,1.09,.985],[.62,.54,.38],T),1.05+w-.19*eo(A/u));return{u:v,l:g,p:E,color:D,concrete:I,edge:A,outer:b}});if(r){for(let v=0;v<S.length-1;v++){const x=[r[v],r[v+1],S[v+1],S[v]],A=S[v].outer||S[v+1].outer,b=o&&f>2.7&&!A,E=A?o?"gravel":"cement":b?"gravel":"asphalt",R=A?1.54:o?2.88:3.91;Fe.face(...x.map(M=>M.p),x.map(M=>A?M.concrete:b?na([.87,.81,.69],[1.93,1.72,1.43],eo((M.p[0]-2.72)*.95+.09*Vt(M.p[2]*3.5)+.066*Gn(M.p[0]*2.55))):M.color),E,null,x.map(M=>[M.u/R+.14,M.l/R+.31]))}if(_&&(!o||f<4.83))for(const v of[-1,1]){const x=o?v:-v;if(!o&&x<0&&ta(d-Je(f-2.25))<2.45)continue;const A=v<0?2:14,b=r[A],E=S[A],R=.031+.024*(.5+.5*Vt(g*2.17+v))+.032*(.5+.5*Gn(g*7+v)),M=(w,C,U)=>{const D=b.p[0]+w*(E.p[0]-b.p[0])+v*c.nx*C,I=b.p[2]+w*(E.p[2]-b.p[2])+v*c.nz*C;return[D,Mr(t,C,l)+U,I]},T=Re([1.31,1.14,.884],.79+.15*Gn(g*3.42));if(Fe.face(M(0,-R*.45,.002),M(1,-R,.002),M(1,.037+R,.003),M(0,.09,.003),T,"gravel",[.23,.086]),!o&&Math.floor(g/2.93)!==Math.floor(b.l/2.93)){const w=(Math.floor(g/2.93)*2.93-b.l)/(g-b.l);Fe.face(M(w,.032,.004),M(w+.026,.032,.004),M(w+.11,u,.004),M(w+.084,u,.004),["#827a6c","#807668","#625545","#645540"])}for(let w=0;w<3;w++){const C=Vt(g*81.29+w*27+v),U=(w+.45+.3*C)/3,D=.105+.101*Vt(w*16+g*34+v),I=.007+.01*(C+1),O=M(U,D,.003),B=Re([.31,.26,.192],1+.33*C);Fe.face([O[0]-I,O[1],O[2]],[O[0]+.2*I,O[1]+.42*I,O[2]+I],[O[0]+I,O[1],O[2]-I],null,B,"leaf")}}}if(!o&&g>a&&(a=g+36,!_&&Uc(f,d)>137)){const[v,,x]=m(l+1.42);if(Dt(v,x)>.28&&!wt(v,x,.4)){const A=new qe(v,x,Math.atan2(-c.nx,-c.nz));A.post(0,0,.102,6.2,"#928473",6),A.block(0,0,.19,.19,6.2),A.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),A.box(0,5.99,1.8,.43,.12,.62,"#494b49"),ka(A,0,1.8,5.9)}}r=S}}function Ug(e){Dc(e[0],0),Dc(e[1],1)}function Dg(){const e=a=>Je(a)-ml(1,td,a)*1.015,n=(a,s)=>{let c=-12.15+7.4*s,f=.42+(fo(c,-1)-.43)*a;for(let l=0;l<3;l++)c=-12.15+(e(f)+12.17)*s,f=.42+.38*Vt(ea*s)*(1-a)+(fo(c,-1)-.43)*a;const d=.032*eo((fo(c,-1)-f)/.46)*eo((f-.1)/1.05)*eo((c+12.4)/.7);return[f,Math.max(d,.021*eo((f-3.6)/.55))+.002,c]};function t(a,s,c,f,d,l){for(let u=0;u<s;u++)for(let m=0;m<a;m++){const g=[c(m/a,u/s),c(m/a,(u+1)/s),c((m+1)/a,(u+1)/s),c((m+1)/a,u/s)],_=g.map(([p,,h])=>Re(f,.9+.055*Gn(4*p+h)+.076*Vt(3*h+p)+.028*Gn(p*17+h*24)));Fe.face(...g,_,d,null,g.map(([p,,h])=>[p/l,-h/l]))}for(const u of[0,1])for(const m of[0,1]){const g=m?s:a,_=h=>m?c(u,h/g):c(h/g,u),p=([h,S,v])=>[h,Math.min(-.07,S-.124),v];for(let h=0;h<g;h++){const S=_(h),v=_(h+1);Fe.face(S,v,p(v),p(S),[Re(f,.74),Re(f,.74),Re(f,.32),Re(f,.32)],d,[.15,.11])}}}t(23,25,n,[1.98,1.78,1.5],"gravel",2.58);for(const a of[-1,1])t(19,10,(c,f)=>{const d=a>0?86.8+f*2.73+.054*c:88.52+c*.71+f*(2.87-.83*c)+.095*Vt(c*14+f*3),l=fo(d,a,.06+c*(a>0?4.86:5.39)),u=eo(8*Math.min(f,1-f,1-c));return[l,.006+.013*(1-c)**9+u*(.015+.008*Vt(c*ea)+.003*Vt(f*ea))-Math.min(0,Sn(l,d)),d]},a>0?[1.92,1.73,1.49]:[1.15,.99,.794],"gravel",2.46);const o=new qe(Ae(86.79)+3.06,86.79,-.148);for(const a of[-1,1])o.box(.41*a,-.053,0,.136,.324,.19,"#958e78","cement",.6),o.box(.41*a,.099,0,.172,.046,.214,"#c7bea7","cement",.5);o.box(0,.03,.056,1.04,.086,.23,"#b0a88c","cement",.65),o.box(0,-.097,.09,.69,.168,.03,"#393728");const i=new qe(Ae(-14.68)+2.91,-14.68,-.2);i.post(0,0,.033,1.4,"#81796b",7),i.box(0,1.16,.046,.257,.371,.036,"#d6d5c4");for(const a of[1.05,1.27])i.box(0,a,.066,.018,.018,.01,"#655f50");const r=new qe(Ae(-6.8)+2.79,-6.8,-.13);r.box(.55,.127,0,1.12,.48,.28,"#8e836b","cement",.8),r.box(.085,.122,0,.163,.489,.307,"#796e5a","cement",.45);for(let a=0;a<3;a++){const s=.18*a;r.box(.055,-.059+s,.157,.077,.046,.011,"#736954","cement",.16)}r.box(.55,.347,0,1.17,.063,.314,"#ada286","cement",.5),r.block(.55,0,1.12,.28,.39);for(const a of[-1,1])for(let s=0;s<838;s++){const c=-104.75+s*.25;if(ma(a,c)||ma(a,c+.25))continue;const f=(d,l)=>{const u=c+d,m=.5+.25*Vt(u*2.09+a)+.18*Vt(u*.84)+.07*Gn(u*8.9),g=l===0?.185+.111*m:l===1?.343:.405+.117*m;return[fo(u,a,g),Mr(0,g,gl)+.003,u]};for(let d=0;d<2;d++){const l=[f(0,d),f(.25,d),f(.25,d+1),f(0,d+1)],u=Re([1.01,.89,.69],.81+.117*Vt(c*3.1)+.094*Gn(c*4.2+a)+.063*Vt(c*.8));Fe.face(...l,[u,u,Re(u,.8),Re(u,.8)],"gravel",null,l.map(([m,,g])=>[m/1.14,g/1.14]))}}}function $l(e,n,t,o){const[i,r]=id(e,n,t);return[i,o-Sn(i,r),r]}function Ic(e,n=!1){const t=Math.ceil((e.end-e.start)/(n?.45:1.19)),o=(i,r,a)=>$l(e,i,r,a);for(let i=0;i<t;i++){let m=function(p,h,S,v,x,A,b,E="solid",R=[1,1]){const[M,T]=u(p,h,S),[w,C]=u(v,x,A);Fe.face(M,T,C,w,b,E,R)};const r=e.start+(e.end-e.start)*i/t,a=e.start+(e.end-e.start)*(i+1)/t,s=Bs(e,r),c=Bs(e,a),f=n?.091:.184,d=-e.depth*.55*s+.012,l=-e.depth*.55*c+.012,u=(p,h,S)=>[o(r,p,h),o(a,p,S)],g=Re(n?"#302e21":"#233733",V(.81,1.07)),_=Re(n?"#4f513c":"#5b7872",V(.82,1.15));if(m(-f,d,l,0,d+.004,l+.004,[g,g,_,_],"stream"),m(0,d+.004,l+.004,f,d,l,[_,_,g,g],"stream"),s*c>.5&&V()>.18){const p=r+V(.1,.7)*(a-r),h=d+(l-d)*(p-r)/(a-r)+.008;Fe.face(o(p,-f*.62,h),o(p+.013,-.01,h),o(p+.04,f*.47,h),null,"#8ba195")}if(n){for(const p of[-1,1]){const h=x=>.28+.044*Math.sin(2.14*x+p)+.022*Math.sin(7.34*x),S=o(r,p*h(r),-.043),v=o(a,p*h(a),-.043);Fe.face(o(r,p*.084,d-.018),o(a,p*.084,l-.018),v,S,[[.17,.14,.092],[.19,.15,.09],[.86,.78,.48],[.77,.67,.46]],"gravel",[.51,.28]),Fe.face(S,v,o(a,p*.439,.004),o(r,p*.439,.004),[[.47,.56,.32],[.42,.53,.29],[1.18,1.43,.84],[1.12,1.29,.8]],"grass",[.19,.1])}continue}for(const p of[-1,1]){const h=.045+.006*Math.sin(r*.74+p),S=.045+.006*Math.sin(a*.74+p),v=V(.8,1.07),x=Re([1.2,1.15,1.07],v),A=Re([.48,.54,.38],v);m(p*.116,d-.07,l-.07,p*.302,h,S,[[.095,.12,.1],[.092,.11,.1],A,A],"cement",[.64,.29]),m(p*.302,h,S,p*.443,h-.007,S-.007,[A,A,x,x],"cement",[.69,.115]),m(p*.443,h-.007,S-.007,p*.48,-.042,-.042,[x,x,A,A],"cement",[.72,.09]),i%2===0&&Fe.face(o(r,p*.302,h+.002),o(r+.016,p*.302,h+.002),o(r+.018,p*.443,h-.004),o(r,p*.443,h-.004),"#524f41")}}}function Ig(){const e=It("stream");e.onBeforeCompile=n=>{n.uniforms.rainClock=kn.rainClock,n.uniforms.haze=kn.haze,n.vertexShader=`varying vec3 riverPos;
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
        #include <opaque_fragment>`)},nd.forEach(n=>Ic(n,!n.lane)),Ic({lane:!0,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},!0);for(const{r:n,t,half:o,grate:i}of od){const r=t-o,a=t+o,s=(f,d,l)=>$l(n,f,d,l),c=(f,d,l,u,m,g,_="solid")=>Fe.face(s(f,l,m),s(d,l,m),s(d,u,m),s(f,u,m),g,_,[(d-f)/1.8,(u-l)/1.8]);if(i){for(const f of[-1,1])c(r,a,.237*f,.387*f,.065,"#302f29");for(let f=r;f<a;f+=.088)c(f,f+.038,-.354,.354,.072,"#706c5b"),Fe.face(s(f,-.354,.072),s(f,.354,.072),s(f,.354,.033),s(f,-.354,.033),"#342e2a")}else{c(r,a,-.505,.505,.072,[1.25,1.16,1.08],"cement"),c(t-.012,t+.012,-.492,.492,.074,"#45453e");for(const f of[r,a])Fe.face(s(f,-.505,.072),s(f,.505,.072),s(f,.505,-.04),s(f,-.505,-.04),["#aaa595","#aaa595","#403b33","#403b33"])}}}function dt(e,n,t,o,i,r,a,s,c,f=0,d="foliage"){const l=new qe(e,t,r),u=s%2*.5,m=s<2?.5:0,g=Re(c,s===0?.76:.48),_=Re(c,1.19),p=f?2:1;for(let h=0;h<p;h++){const S=h/p,v=(h+1)/p,x=(E,R)=>[(E-.5)*o,n+R*i,f*(1-Math.abs(2*E-1))+R*a],A=u+.006+.488*S,b=u+.006+.488*v;l.face(x(S,0),x(v,0),x(v,1),x(S,1),[g,g,_,_],d,null,[[A,m+.006],[b,m+.006],[b,m+.494],[A,m+.494]])}}function ht(e,n,t,o=!1,i=0){Vm(e,n,t,o,i);const r=V(0,Ue),a=t*V(1.09,1.49);_l(e,n,.334*a,i+t),i<.08&&t>.65&&Fe.ao(e,n,a*1.22,a*.95,.025);const s=o?[1.17,1.11,1.23]:Qt([[.83,.88,.96],[.77,.86,1.17],[1,.97,.91],[.82,.91,1.03]]);for(let c=0;c<2;c++){const f=r+c*Ue/2;dt(e,i-.056,n,a*.83,t*.81,f,V(-.26,.26)*t,o?2:3,Re(s,.8),t>.95?.15*t:0)}}function ho(e,n,t){const o=on()&&[-1.33,-43.66,86.5,84,-45.2,-47.2,-53,-5.87,-11,-28,-49.1,1.045,-4.42,72].includes(n);if(o){const r=n===-1.33?-1.12:n*.78,a=Kt("banana_plant",e,rt(e,n)-.024,n,r,t/4.85,79);n===-1.33&&a.scale.multiplyScalar(1.12)}else kl(e,n,t,"banana",0);Tt(e,n)<103&&Math.abs(e-Ae(n))<9&&Pg(e,n,t),ki(e,n,t*.85,.75),_l(e,n,t*.524,t);const i=V(0,Ue);for(let r=0;r<2;r++){const a=i+r*Ue/2,s=t*V(.81,1.13),c=t*V(.91,1.06),f=V(-.094,.094)*t;!o&&Tt(e,n)>18&&dt(e,0,n,s*.67,c*.8,a,f,1,[.87,.85,.78],.05*t)}o||Fe.rod([e,0,n],[e+.07,1.19,n],.125,.076,"#a59856",6,"palm"),Fe.ao(e,n,t*.77,t*.82),Fe.block(e,n,.21,.21,1.6)}function yo(e,n,t,o=!0){const i=e+V(-.56,.56),r=n+V(-.6,.62),a=t*V(.34,.458),s=t*V(.017,.027)*(Tt(e,n)<26?.648:1);ki(i,r,t*.55,1.4);const c=Qt([[1.25,1.18,1.28],[1.38,1.29,.94],[1.3,1.44,1.66],[1.15,1.24,1.19]]);if(Fe.rod([e,-.05,n],[i,a,r],s,s*.64,[.8,.747,.71],7,"palm",a/2.6),Fe.block(e,n,s*1.87,s*1.87,a),o&&(Fe.ao(e,n,4.5,4.5),Tt(e,n)<32))for(let u=0;u<5;u++)Fe.rod([e+Xe(u*2.4)*s*2.84,.014,n+We(u*2.4)*s*2.84],[e,s*3.8,n],.026,.121,"#574b35",5);const f=o?5:3,d=V()>.41,l=d?[.587,.61,.6]:[.861,.828,.786];for(let u=0;u<f;u++){const m=u*2.4,g=t*(u?V(.13,.269):.02),_=t*(u?V(.53,.74):.84),p=i+g*Xe(m),h=r+g*We(m),S=t*V(.365,.514),v=.52+.2*Xe(u*7.91+e),x=a*v,A=x+(_-x)*.69,b=[e+(i-e)*v,x,n+(r-n)*v],E=[i+(p-i)*.68+.422*Xe(e+u*4.811),A,r+(h-r)*.59+.3*We(n+u)],R=[.586,.528,.461];if(o&&Tt(e,n)<101&&Math.abs(Ae(n)-e)<9&&u%2===0){const T=A*.72,w=.47*Xe(m+n),C=.77*We(m+n),U=[E[0]+w,T+.6,E[2]+C];Fe.rod(b,U,s*.42,.018,R,5,"palm");for(let D=0;D<3;D++){const I=m+D*1.81;dt(U[0]+.47*Xe(I),U[1]-.63,U[2]+.58*We(I),S*.57,S*.54,I,.15,3,[.51,.56,.53],.22,"fronds")}}if(o&&Tt(e,n)<55){if(Fe.rod(b,E,s*.706,s*.39,R,6,"palm",1.56),Fe.rod(E,[p,_,h],s*.39,s*.085,R,5,"palm"),u%2===1){const T=[E[0]+.86*We(m),A+1.07,E[2]-.62*Xe(m)];Fe.rod(E,T,s*.25,.023,R,4,"palm"),dt(T[0],T[1]-.77,T[2],S*.6,S*.57,m+1.78,.24,3,[.47,.5,.49],0,"fronds")}}else Fe.rod([i,a-.12,r],[p,_,h],s*.61,s*.115,R,4,"palm");const M=2;for(let T=0;T<M;T++){const w=m+T*Ue/M,C=S*V(-.18,.2),U=d||u===0;dt(p+C*Xe(w),_-.31*S,h+C*We(w),S*(o?1.04:1.5),S*V(.83,1.22),w,V(-.38,.38)*S,U?u%2?1:3:0,U?Re(l,V(.71,1.11)):Re(c,.774),0,U?"fronds":"foliage")}}}function tr(e,n,t){const o=V(-.13,.13)*t,i=V(-.11,.11)*t,r=e+o,a=n+i;if(Fe.block(e,n,.33,.33,t),on()&&[79.2,69,54,-51.3,-69,-78,-97,-22.15,-9.13,6.9,-33.2].includes(n)){const f=Kt("coconut_palm",e,rt(e,n)-.035,n,Math.atan2(-i,o),t/9.76,132);f.scale.x*=.93,f.scale.z*=.93,ki(r,a,t*.51,.88);return}const s=[e+o*.62,t*.56,n+i*.62];Fe.rod([e,-.03,n],s,.22,.16,"#d9cbbc",8,"palm",t*.28),Fe.rod(s,[r,t,a],.16,.121,"#c1b7ae",8,"palm",t*.23);const c=Math.min(8.75,t*.79);kl(r,a,t+rt(e,n)-rt(r,a),"palm",c),ki(r,a,c*.68,.88);for(let f=0;f<3;f++){const d=Ue*f/3;dt(r,t-c*.32,a,c*.62,c*.61,d,0,0,[.62,.69,.56],0,"fronds")}for(let f=0;f<4;f++)Fe.bulb(r+Xe(f*2)*.17,t-.26,a+We(f*2)*.15,.14,.185,.14,"#677142")}function Ng(e,n,t){const o=t*.44;for(let i=0;i<4;i++){const r=e+V(-.31,.28),a=n+V(-.32,.31);Fe.rod([r,0,a],[r+V(-.13,.19),o+.28,a+.065],.025,.019,"#887557",4)}ht(e,n,t-o,!1,o-.117),dt(e,o-.191,n,t*.64,t*.61,Ue*.44,.083,0,[.74,.87,.58],.117)}const Pa=(e,n)=>n>=-103&&n<=103&&Math.abs(e-Ae(n))<11.5,bn=(e,n)=>Pa(e,n)||e>3.8&&e<8.4&&Math.abs(n-Je(e))<1.93||Sn(e,n)<-.05||e>0&&e<8.4&&n<-5.1&&n>-21||e>65&&e<75&&n<-459&&n>-476||n>26&&n<39.5&&e>Ae(n)+2.3&&e<22;function oa(e,n,t){Fe.rod([e,0,n],[e+.067,t*.82,n+.25],.059,.013,"#7d7355",5);for(let o=0;o<7;o++){const i=o*2.4,r=t*(.59+.059*o),a=e+.73*Xe(i),s=n+.71*We(i);Fe.rod([e+.044,r-.72,n+.164],[a,r,s],.022,.009,"#786d56",4),dt(a,r-.27,s,1.46,.89,i,.1,0,[.77,.86,.54],.125)}Fe.block(e,n,.084,.094,t*.9)}function Og(){const e=(n,t,o,i,r,a=!1)=>{const s=Ae(t)+n*o,c=new qe(s,t,0);c.level=rt(s,t);for(let f=0;f<17;f++){const d=f*2.4+t*1.65,l=i*(.69+.27*We(f*4.177)+.065*Xe(f*3+t)),u=r*(.32+.67*f/16),m=_=>{const p=(a?.058:.022)*(.06+.94*Xe(Ue*_)**.66),h=.02+l*(1.3*_-.46*_*_)-_*_*_*.76*u;return[-1,1].map(S=>[u*_*_*We(d)+S*p*Xe(d),h,u*_*_*Xe(d)-S*p*We(d)])},g=a?["#913441","#b74949","#9e4056"][f%3]:["#67803b","#638a49","#95a54b","#62753c"][f%4];for(let _=0;_<4;_++){const[p,h]=m(_/4),[S,v]=m((_+1)/4),x=Re(g,.34+_*.24);c.face(p,h,v,S,[x,Re(x,.91),Re(x,1.2),Re(x,1.36)],"leaf")}}};for(let n=0;n<10;n++)ht(Ae(86.27)+3.98+.49*n,86.27-.071*n,.91+.07*We(n),!1,.59);for(let n=0;n<10;n++)ht(Ae(87.2)-4.3-.43*n,87.2-.061*n,.79+.09*Xe(n),!1,.06);for(const[n,t,o,i,r,a]of[[-1,91.82,3.11,.38,.28],[-1,92.18,3.68,.56,.36],[-1,92.49,4.07,.61,.3],[-1,83.6,3.9,1.63,.83],[-1,84.3,4.38,1.58,.8],[-1,83.2,4.75,1.53,.74],[1,90.27,4.28,.71,.58],[1,90.78,4.45,.51,.71],[1,91.4,3.89,.55,.45],[-1,-.46,4.73,1.39,.54,!0],[-1,-.02,4.6,1.05,.47,!0],[1,2.17,3.45,.92,.54],[1,1.8,3.63,1.04,.53],[1,-.1,3.41,.65,.46],[1,-3.99,4.26,1.26,.71],[1,-3.34,3.79,.84,.64],[1,-2.99,4.11,1.12,.61],[1,-2.02,3.72,.76,.52],[1,-1.61,4.41,.95,.61],[1,-.96,4.08,.86,.68],[1,-.68,3.86,.78,.59],[1,-5.68,3.49,.78,.53],[1,-6.21,3.58,.81,.57],[1,-11.27,3.37,1.29,.47],[1,-42.02,4.08,1.35,.54,!0],[1,-42.89,4.1,1.11,.54,!0],[1,-43.35,3.62,.87,.53],[-1,-45.15,4.23,1.13,.54],[-1,-39.94,3.42,1.18,.53]])e(n,t,o,i,r,a);for(const[n,t,o,i]of[[1,89.6,99,.43],[1,72,85.62,.52],[-1,72.5,87.8,.67],[1,-5.93,4.36,.46],[1,-13.18,-7.58,1.04],[1,-23.7,-15.44,.98],[1,-37.9,-26.3,.56],[1,-63,-42.98,.97],[-1,-43,-37.2,.81],[-1,-56.8,-45.25,.32],[1,-94,-69,.61],[-1,14,24,.51],[1,44,68,.71],[-1,91.73,96.6,.42]])for(let r=t;r<o;r+=.51){const a=Ae(r)+n*(3.46+.085*Xe(r*4.02));if(wt(a,r,.09))continue;const s=n>0&&r>-15.9&&r<-4.55?.48:1,c=i*s*(.89+.18*We(r*1.92)+.19*Xe(3.88*r));ht(a,r,c,!1,.012),c>.48&&dt(a-n*.34,.09,r,1.12,c*.78,.76*Xe(r*4),-.14,3,[1.16,1.21,.96],.14)}for(const[n,t,o]of[[-1,91.55,97.3],[-1,86.54,88.29],[1,89.87,96.4]])for(let i=t;i<o;i+=.183)for(let r=0;r<5;r++){const a=(n>0?3.49:2.77)+r*.333+.066*We(i*15),s=Ae(i)+n*a,c=.22+.091*We(i*4+r*5)+.043*Xe(i*17);dt(s,-.017,i,.65,c,.9*Xe(i*8.61+r),.027,1,[.78,.94,.66],.079,"verge")}for(const[n,t,o,i,r]of[[1,-44,3.91,1.92,2.18],[1,-44.45,4.23,2.4,2.52],[-1,-41.22,4.32,2.43,2.08],[-1,-43.71,4.23,3.11,2.54],[1,-6.3,5.4,1.75,2.14],[1,-3.48,5.35,1.12,1.71],[1,-1.31,6.24,.93,1.67],[1,1.43,4.96,.79,1.26],[-1,82.42,4.69,2.65,2.02]])for(let a=0;a<3;a++)dt(Ae(t)+n*o,-.018,t,r,i,.48+a*1.05,.15,3,[.55,.65,.58],.159,"fronds");for(let n=0;n<37;n++){const t=-4.65+n*.161,o=Ae(t)+3.83+.22*Xe(n);dt(o,-.05,t,1.21,.67+.18*We(n*.85),n*.818,.082,3,[.57,.65,.57],.131,"fronds")}for(let n=0;n<19;n++){const t=-44.64-n*1.015;ht(Ae(t)-5.1,t,2.72+.49*We(n*2.21),!1,.23)}}function Fg(){const e=(o,i,r=1)=>!bn(o,i)&&Dt(o,i)>r&&!wt(o,i,Math.min(.97,r)),n=(o,i,r,a)=>{(!Pa(o,i)&&e(o,i,.39)||Pa(o,i)&&i<46&&i>-39&&Dt(o,i)>.69&&!wt(o,i,.33))&&a(o,i,r)};for(const[o,i,r]of[[-6.17,-1.95,9.63],[-12.21,-2.38,11.56],[-21.08,-3.9,9.18],[-41.54,-13.58,9.67],[-45,-6.95,11.6],[-22.72,-13.1,9.95],[-35,1.2,8.2],[13.98,-6.8,8.6],[14.56,1.6,9.14],[14.6,8.74,8.25],[16.55,-19,11],[1.6,-30.15,10.6],[-7.45,9.21,10],[-16.77,20,9.55],[29.4,2.9,12],[18.15,43.75,11.2],[9.71,42.7,8.45],[3.1,15,7.62],[-52,-9,11],[19.1,-26.5,8.91],[20,-14.26,13.31],[-19.95,-7.27,8.53],[36.91,34.5,8.914],[32.3,31.87,11.7]])n(o,i,r,yo);for(const[o,i,r]of[[-2.62,6.9,12.45],[-10.7,-9.13,11.87],[-17.2,-22.15,11.5],[2.48,-15.61,12.3],[2.68,-19.35,10.84],[17,-7,13],[19,1,10.4],[-24,-16,13],[-28,3,12],[-.28,12,9.8],[13.8,12,13.1],[-1.52,-24.36,12],[-27,-19,13],[-23,-4.2,10.7],[4.65,-33.2,14.9],[14.7,44.9,10.71],[3.76,39.54,10.51]])n(o,i,r,tr);for(const[o,i,r]of[[2.44,1.045,4.13],[.032,.137,3.93],[3.58,3.31,4.6],[-2,1.17,4.49],[-4.85,.23,3.87],[-.55,2.69,4.37],[13.21,-4.42,4.74],[1.53,-23.62,4.25],[14.29,2.54,3.9],[15.29,-12.15,4.1],[-13,-1.46,4.18],[-21,1,4.5],[3.31,-24.3,4.41],[10.89,35.354,2.729],[9.48,39.75,4.08],[10.7,21.75,3.88],[12.44,14.65,4.011],[14.8,-23.4,4.41],[3.35,7.44,4.125],[1.29,17.47,3.96]])n(o,i,r,ho);oa(-3.61,Je(-3.61)-3.8,4.561),oa(-1.52,Je(-1.52)-3.774,4.396);for(let o=0;o<26;o++){const i=-9.77+.39*o,r=Je(i)-3.09;ht(i,r,V(.26,.595))}for(let o=0;o<195;o++){const i=-11.84+o%65*.2,r=Je(i)-(2.91+.58*Math.floor(o/65)),a=V(.225,.61),s=V(0,Ue);if(i+.84*a>.27)continue;const c=.81+.19*Xe(1.86*i-.96*r);dt(i,-.035,r,a*1.68,a*c,s,.15*We(o*2.4),2,[.51*c,.72*c,.62*c],.084,"meadow"),o%3===0&&dt(i,-.035,r,a*1.32,a*.83,s+Ue/2,-.07,2,[.42,.59,.51],.06,"meadow")}for(let o=0;o<26;o++){const i=V(-8.8,5.28);ht(i,Je(i)+V(2.08,2.45),V(.57,1.126),!1,V(.186,.332))}for(const o of[-.33,1.23,1.91,2.84])ht(o,Je(o)+2.16,V(.89,1.319),!0,.341);for(let o=-24;o<-21.4;o+=.776)ht(Ae(o)-4.64,o,V(1.46,2.227),!1,.345),ht(Ae(o)-3.59,o,V(.312,.688));for(let o=38;o<45;o+=.87)ht(10.8,o,V(1.13,2.224));for(let o=0;o<11;o++)ht(28+.64*o,31.235,V(1.05,2.244));oa(11.49,26.256,4.47);for(let o=0;o<7;o++)ht(4.44+.57*We(o),-1.117+.85*Xe(o),1.157,!1,.129);for(let o=26.7;o<39.2;o+=.615)o>28.6&&o<36.7||ht(Ae(o)+4.293,o,.47);for(let o=-11.79;o<4.39;o+=.88)ht(o,Je(o)+V(2.51,2.89),V(.91,1.53),!1,.358),o>-5&&Ng(o,Je(o)+V(3.53,3.97),V(1.99,2.93));for(const o of[3.75,-3.79,-8.76])ht(o,Je(o)+2.25,V(.71,1.255),!0,.326);for(let o=-18;o<5;o+=.773){const i=o>0?-.37-.14*We(o*3):o;(o<-6.19||o>2.15)&&ht(i,Je(i)-V(3.81,4.07)-Math.max(0,o)*.79,V(.412,1.186)),o<3.3&&ht(i,Je(i)-V(2.741,3.28)-Math.max(0,o)*.72,V(.23,.517))}for(const[o,i,r]of[[-1.33,4.93,3.68],[-43.66,6.21,3.01],[86.5,7,4.4]])ho(Ae(o)+i,o,r);for(const[o,i,r]of[[83.6,-5.56,2.43],[83.7,-6.3,1.8],[84,-4.8,1.63],[-1.2,-4.3,1.45],[-.5,-4,1.44],[.3,-4.35,1.17],[1,-4,1.05],[-39.5,-4.1,1.81],[-40.2,4,1.84],[-43.8,4.5,1.34]])ht(Ae(o)+i,o,r,o===-.5);for(let o=92.9;o<97.2;o+=.51)ht(Ae(o)-5.65,o,.97,!1,.045);for(let o=77.4;o<86.4;o+=.56)ht(Ae(o)+4.44,o,1.14,!1,.34);const t=(o,i,r,a)=>{const s=Ae(i)+r;wt(s,i,.23)||o(s,i,a)};for(const[o,i,r]of[[3.9,7.45,11.9],[-12,7.8,10],[-45,6.4,10.4],[-54.3,-5.6,9.9],[87.9,8,11],[82,6,8.3],[74.5,-6.35,7.5],[72,6,10],[61,5,8],[52,-6,9.6],[47,7,12],[-5.3,5.4,9],[-14,5.9,9.3],[-26,5.5,11],[-35,6.4,9.7],[-44.5,4.95,13.15],[-50.6,5.3,9.6],[-56,6,9.4],[-68,5,12],[-76,-7,11],[-86,4.9,9],[-95,-6,9]])t(yo,o,i,r);for(const[o,i]of[[79.2,7.2],[69,-9],[54,6],[-51.3,-6.65],[-69,7],[-78,8],[-97,-6]])t(tr,o,i,12.8);for(const[o,i,r]of[[.25,7.77,4.6],[-48.8,5,4.7],[84,7,4.2],[72,4.9,4],[57,-4,4.5],[-5.87,5.64,3.92],[-11,4.5,4],[-23,4.8,4.9],[-28,-4.5,4.1],[-45.2,-5,5.3],[-47.2,5.78,5.15],[-53,-5,4.8],[-59,-6,4.1],[-71,5.6,4.3],[-98,6,4.9]])t(ho,o,i,r);for(const[o,i,r,a]of[[84,88,-6.1,.75],[68,80,-4.6,1.12],[51,76,4.2,1.42],[47,61,-4.5,1.3],[-24,3,4.73,1.57],[-42,-24,4.73,1.41],[-90,-53,4.3,1.94],[-53,-42,4.6,1.33],[-97,-72,-4.1,1.6],[-42,-36,-4,1.2],[-65,-56.92,-5.17,2.01],[-35,-25,-5.2,1.42],[2,14,-3.9,1.5],[23,35,-3.9,1.5]])for(let s=o;s<=i;s+=.72){const c=s>-5.9&&s<1.13&&r>0,f=Ae(s)+r+(c?1.67:.18*We(s*1.24)),d=c?.84+.54*We(s*1.87):a*(.96+.17*We(s*1.8)+.13*Xe(s*.84)+.073*We(s*3.8));wt(f,s,.11)||ht(f,s,d,!1,0)}for(const[o,i,r,a]of[[84,87.41,-5.37,.95],[10.32,16.2,4.19,.72],[72.62,78.13,4.43,1.28],[-55,-48,-4.34,.65]])for(let s=o;s<i;s+=.55)ht(Ae(s)+r,s,a+.051*Xe(s*6),!1,.012);for(const[o,i,r]of[[77.76,-5.94,3.57],[81.21,-5.47,2.89],[-49.1,5.8,4.71],[9.3,5.44,4.12],[15.11,-5.67,5.46]])t(ho,o,i,r);for(let o=-99;o<=99;o+=.38)for(const i of[-1,1]){if(ma(i,o))continue;const r=Ae(o)+i*(2.76+.067*We(2*o));Dt(r,o)>.22&&!wt(r,o,.12)&&dt(r,-.021,o,.64,.155+.065*We(o*3),1.14+1.7*Xe(o*6.8),.08,2,[.6,.76,.54],.06,"meadow")}for(let o=0;o<176;o++){const i=V(-124,61),r=V(-123,124);!e(i,r,3.4)||i>-25&&i<26&&r>-42&&r<45||(o%4===0?tr(i,r,V(8,15)):yo(i,r,V(7,14),Tt(i,r)<78))}for(let o=0;o<82;o++){const i=o*2.4,r=V(113,144);e(Xe(i)*r,We(i)*r,1.4)&&yo(Xe(i)*r,We(i)*r,V(10,19),!1)}for(const o of[!1,!0])for(let i=-107;i<(o?109:-16);i+=1.56)for(const r of[-1,1]){if(o&&i>-41&&i<47)continue;const a=o?Ae(i)+r*V(3.44,6.37):i,s=o?i:Je(i)+r*V(2.43,5.41);if(!e(a,s,.74))continue;const c=V();c<.113?yo(a,s,V(6.5,11.81)):c<.158?tr(a,s,V(7,14)):c<.266?ho(a,s,V(2.9,4.76)):c<.88&&ht(a,s,V(.77,1.87),c<.321)}for(let o=-76;o<-38;o+=4.6)for(const i of[-1,1]){const r=Je(o)+i*3.05;e(o,r,.51)&&yo(o,r,8.32+1.72*We(o),!1),ht(o,Je(o)+i*2.71,1.93)}for(let o=0;o<83;o++){const i=5-o*.365;for(const r of[-1,1]){const a=Je(i)+r*(1.702+.185*Xe(o*4.251+r));bn(i,a)||dt(i,-.016,a,.384+.13*We(o*5),.168+.08*Xe(o*2),Ue*(.4+.354*We(o*7.6+r)),.015,2,[.48,.53,.45],0,"meadow")}}for(let o=0;o<1710;o++){const i=V()<.61,r=o<668?V(-21,5):i?V(-108,108):V(-110,4),a=Qt([-1,1])*(V(.13,1.73)+(i?2.25:1.24)),s=i?Ae(r)+a:r,c=i?r:Je(r)+a;if(bn(s,c)||Dt(s,c)<.13)continue;const f=V(.103,.387),d=V(0,Ue);dt(s,-.026,c,.47,f,d,.023,2,[.55,.7,.53],0,"meadow"),o<360&&dt(s,-.015,c,.51,f,d+Ue/2,0,2,[.51,.58,.47],0,"meadow")}for(const o of[-62,-64,-69,-74,-80,-88,-93,-98,-111])for(const i of[-1,1]){const r=Je(o)+i*3.12;dt(o,0,r,6.81,6.62,Ue/2+.22*i,.4,0,[.7,.82,.73],0),dt(o,0,r,4.75,3.81,Ue/2-.27*i,.15,3,[.78,.8,.73],0)}Og()}function Bg(){function e(o,i,r){const a=.017*r,s=V(0,Ue),c=V()>.78,f=r*(c?.54:.34),d=r*(c?.68:.85);Fe.rod([o,0,i],[o,f+.18*r,i],a,a*.62,[.79,.73,.65],5,"palm",r/4),Fe.block(o,i,a*1.9,a*1.9,f+.12*r),Fe.ao(o,i,3.1,3.1,.024);const l=c?0:Qt([1,3]),u=Re([.61,.64,.57],V(.88,1.27));for(let m=0;m<3;m++)dt(o,f-r*.08,i,d,r-f,s+m*Ue/3,V(-.46,.46),l,u,0,"fronds");c||dt(o,f-r*.16,i,d*.77,r*.53,s+Ue*.57,.47,0,[.74,.81,.74])}function n(o,i){return i<-457&&i>-475&&Math.abs(o-70)<8?!1:Tt(o,i)>114&&Tt(o,i)<563&&!wt(o,i,1.45)&&Dt(o,i)>1.5}for(let o=0;o<1300;o++){const i=V(-555,555),r=V(-555,555);n(i,r)&&(e(i,r,V(5.8,14.7)),o%4===0&&n(i+4,r+3)&&e(i+4,r+3,V(6,12)))}for(const{x:o,z:i,len:r,dx:a,dz:s,half:c}of ga)for(let f=.32;f<r;f+=V(.65,1.63)){const d=o+a*f/r,l=i+s*f/r;if(!(Tt(d,l)<106||Tt(d,l)>536))for(const u of[-1,1]){const m=x=>[d-s*x*u/r,l+a*x*u/r],[g,_]=m(c+V(.23,1.57));if(bn(g,_)||Dt(g,_)<.15||wt(g,_,.13))continue;const p=V(0,Ue);dt(g,-.01,_,V(.58,1.56),V(.15,.65),p,.18,2,[.6,.68,.54],0,"meadow");const[h,S]=m(c+V(2.2,5.67));if(!n(h,S))continue;const v=V();if(v<.066)e(h,S,V(6.7,13.5));else if(v<.087)ho(h,S,V(3.5,4.8));else if(v<.36){const x=V(.77,1.84);for(let A=0;A<2;A++)dt(h,0,S,x*1.68,x,p+Ue*.5*A,.05,3,[.85,1,.87])}}}const t=new Set;for(const{x:o,z:i,dx:r,dz:a,len:s,half:c,idx:f}of ga)for(const d of[-1,1])for(let l=0;l<(f<2?5:4);l++){const u=[4.3,5.4,6.3,7.8,9.1][l];for(let m=V(.1,u);m<s;m+=u*V(.76,1.15)){const g=m/s,_=d*(c+[4.4,9.9,16.8,25.6,37][l]+V(-1.7,1.7))/s,p=o+r*g-a*_,h=i+a*g+r*_;if(Tt(p,h)>539||bn(p,h)||Dt(p,h)<2.42||wt(p,h,1.48)||p>-25&&p<23&&h>-32&&h<39&&l===0)continue;const S=Math.floor(p/3.88)*4096+Math.floor(h/3.88);if(t.has(S))continue;t.add(S);const v=V(6.9,12.4)+l*1.16;l<2&&V()<.26?ho(p,h,V(3.2,5.6)):(e(p,h,v),Tt(p,h)<137&&ki(p,h,v*.45,.57));const x=l===0?3:2;for(let A=0;A<x;A++){const b=p+V(-2.41,2.41),E=h+V(-2.41,2.41);if(bn(b,E)||wt(b,E,.59)||Dt(b,E)<1.48)continue;const R=V(0,Ue),M=V(1.5,3.2)+.5*l,T=Re([.73,.86,.73],V(.67,1.06)),w=Qt([0,1,3,3]);for(const C of[R,R+Ue/2])dt(b,-.067,E,M*1.45,M,C,.16,w,T,l===0?.16:0)}}}}function Gg(){for(let e=-536;e<536;e+=9)for(let n=-536;n<536;n+=9){const t=e+V(-3.5,3.5),o=n+V(-3.5,3.5);if(Tt(t,o)>540||bn(t,o)||Dt(t,o)<26||wt(t,o,1.7))continue;const i=V(0,Ue),r=V(4.7,9.1),a=Re([.63,.75,.68],V(.83,1.14)),s=V()<.31?1:0;for(const d of[i,i+Ue/2])dt(t,-.09,o,r*1.28,r,d,.27,s,a);const c=t+3.6,f=o+V(-4,4);if(!wt(c,f,.64)&&!bn(c,f))for(const d of[i,i+Ue/2])dt(c,-.075,f,5.3,r*.45,d,.19,3,[.71,.79,.69])}}function kg(){for(const[e,n]of[[-102,-55],[-225,-165],[-330,-301],[92,121]])for(let t=e;t<n;t+=.88)for(const o of[-1,1]){const i=Ae(t)+o*V(3.57,4.42);bn(i,t)||wt(i,t,.48)||Dt(i,t)<1.08||(V()<.06?yo(i,t,V(7.1,11.9),!1):V()<.09?ho(i,t,V(2.69,4.7)):ht(i,t,V(.72,1.85)))}}function Hg(){kg();for(const{x:e,z:n,len:t,dx:o,dz:i,half:r}of ga){const a=Math.atan2(-i,o);for(let s=0;s<t;s+=V(1.27,2.37)){const c=e+o*s/t,f=n+i*s/t;if(Tt(c,f)>528)continue;const d=Tt(c,f)<132;for(const l of[-1,1]){const u=new qe(c,f,a),m=r+V(.23,.56),[g,_]=u.xz(0,m*l);if(bn(g,_)||Dt(g,_)<.14||wt(g,_,.18))continue;const p=V(.14,.54),h=V();if(h>.56&&Sn(...u.xz(0,l*(m+.48)))>-.025){const S=V(.68,1.56),v=m*l;u.face([-S*.55,.022,v+l*.54],[S*.5,.019,v+l*.47],[S*.36,.021,v-l*.21],[-S*.23,.019,v-l*.1],[[.67,.68,.46],[.61,.59,.46],[.87,.79,.72],[.87,.76,.54]],"litter",[S*.42,.41])}for(let S=0;S<(d?5:3);S++){const v=m+.53*S/3,[x,A]=u.xz(V(-.61,.61),l*v);if(bn(x,A)||Dt(x,A)<.12||wt(x,A,.17))continue;const[b,E]=u.xz(0,l*(v+.3)),[R,M]=u.xz(0,l*(v-.3));if(Sn(b,E)<-.025||Sn(R,M)<-.025)continue;const T=p*V(.67,1.28)*(S===0?.68:1),w=S>0&&h<.27;dt(x,-T*(w?.15:.061),A,T*(w?1.21:1.06),T*.71,a+V(-1.34,1.34),T*V(-.13,.12),w?2:1,Re([.74,.79,.84],V(.53,.99)),0,"verge")}if(h>.83){const[S,v]=u.xz(0,l*V(r+1.26,r+2.27));if(bn(S,v)||Dt(S,v)<.95||wt(S,v,.79))continue;const x=V(.94,2.12);Fe.ao(S,v,x*.87,x*.83,.022);for(let A=0;A<2;A++)dt(S,-.099*x,v,x,x,a+A*Ue*.5,.08,3,[.52,.64,.67],.06,"verge")}if(d&&h>.4)for(let S=0;S<5;S++){const v=V(-.9,.91),x=l*(r+V(-.29,.26)),A=u.at(v,x,V(0,Ue)),b=V(.03,.097),E=Qt(["#b08d46","#735236","#7e6b44","#a78c56","#826949"]);A.face([-b,.047,0],[0,.048,.48*b],[b,.054,0],[.15*b,.053,-.31*b],[E,E,Re(E,.63),Re(E,.48)],"leaf")}}}}}const zg=[[1367,1347,1329,1317,1320,1333,1318,1279,1273,1252,1239,1244,1239,1237,1244,1249,1256,1257,1276,1306,1334,1353,1405,1424,1428,1450,1444,1443,1452,1447,1482,1497,1509,1516,1519,1534,1581,1637,1663,1684,1703,1689,1665,1639,1582,1524,1474,1435,1391,1354,1315,1277,1239,1198,1163,1129,1097,1065,1030,999,966,936,904,868,829,798,763,729,702,691,683,647,607,584,566,545,527,506,487,469,450,437,426,412,388,374,356,346,333,321,308,303,288,277,269,260,253,243,240,230,223,216,209,205,199,192,185,177,185,207,197,188,188,165,173,160,147,141,133,127,121,99,95,89,84,79,72,70,64,58,53,49,45,39,35,30,26,22,18,13,9,2,0,-6,-7,-13,-17,-24,-23,-21,-27,-40,-43,-45,-52,-55,-58,-61,-61,-54,-57,-61,-68,-75,-73,-75,-80,-82,-85,-87,-87,-89,-89,-91,-93,-94,-94,-93,-95,-96,-96,-95,-95,-96,-95,-94,-97,-97,-95,-97,-96,-94,-97,-97,-98,-98,-94,-96,-95,-96,-95,-94,-92,-91,-90,-92,-90,-94,-96,-96,-97,-97,-97,-97,-93,-94,-93,-92,-93,-92,-93,-92,-91,-89,-90,-92,-93,-94,-92,-93,-92,-89,-88,-88,-84,-73,-61,-57,-51,-35,-19,-28,-24,4,21,20,63,66,69,71,71,67,50,56,56,52,46,42,40,35,35,30,24,25,20,18,13,15,7,5,3,1,-1,0,3,-6,-6,-10,-8,-13,-24,-3,23,45,57,34,30,43,33,45,60,82,88,96,99,91,102,115,114,111,92,70,48,32,10,-2,-15,-19,-24,-30,-44,-34,-31,-19,0,-5,2,1,3,15,29,24,26,22,8,23,27,34,35,36,22,3,0,-6,-2,-32,-34,-4,22,36,59,68,40,-2,40,63,17,-29,-35,-50,-43,-37,-42,-45,-38,-18,-1,7,-29,-76,-106,-107,-106,-107,-107,-107,-104,-104,-105,-103,-104,-103,-104,-102,-96,-89,-89,-82,-76,-70,-67,-62,-59,-54,-50,-40,-39,-31,-24,-22,-33,-38,-44,-29,-30,-27,-20,-15,-14,2,2,12,13,12,30,30,35,42,42,44,52,51,35,30,16,28,32,31,32,33,20,0,-2,0,7,7,4,0,12,6,10,6,-12,-13,-10,-33,-39,-25,-31,-32,-23,-25,-13,-29,-25,-35,-27,12,33,27,45,76,96,94,96,91,100,117,129,125,134,147,165,186,187,194,185,160,130,118,106,81,80,54,61,60,48,53,51,63,78,92,110,125,107,94,104,149,150,149,147,156,158,158,145,149,140,133,128,124,120,136,135,116,117,117,109,107,79,58,76,58,29,45,33,66,74,58,48,42,75,87,67,56,43,20,-4,-23,-7,3,18,9,5,-13,-19,6,12,18,18,34,52,75,75,59,46,40,41,46,66,69,62,96,110,130,147,144,155,165,203,207,205,209,216,201,188,170,154,160,183,183,193,203,192,190,164,157,152,149,136,134,140,155,162,175,180,177,178,186,186,181,171,165,159,155,144,149,156,163,163,153,160,175,173,156,170,159,161,170,180,202,212,221,235,251,267,267,269,273,276,280,294,308,320,332,342,352,359,362,392,421,431,436,456,469,483,523,536,550,567,576,601,614,605,647,676,675,677,714,748,789,802,820,861,879,902,907,914,933,950,961,978,991,1021,1039,1043,1036,1039,1054,1054,1056,1062,1057,1061,1047,1032,1014,1019,1017,1022,1025,1038,1059,1063,1070,1078,1070,1056,1069,1106,1127,1155,1162,1188,1209,1218,1239,1246,1264,1273,1298,1323,1331,1321,1329,1317,1314,1321,1321,1315,1318,1317,1322,1333,1354,1368,1372,1357,1374,1382,1370],[1004,1034,1058,1060,1049,1035,1011,970,942,937,929,901,900,877,835,807,791,783,768,799,802,800,828,841,841,832,832,824,841,845,848,823,775,736,700,667,624,589,536,487,462,447,398,376,343,310,291,278,288,278,278,335,366,384,384,375,353,344,327,312,303,293,288,275,274,271,262,258,253,245,242,246,245,257,266,274,282,290,295,297,299,297,291,287,281,272,253,240,214,196,191,180,171,176,181,162,155,135,102,68,57,52,45,39,27,30,25,17,13,12,-1,-10,-22,-33,-46,-70,-82,-82,-88,-99,-88,-84,-78,-87,-88,-93,-97,-101,-102,-104,-112,-110,-118,-122,-125,-127,-129,-131,-132,-123,-136,-132,-135,-143,-145,-148,-150,-153,-156,-159,-160,-163,-164,-167,-169,-171,-170,-172,-178,-180,-182,-185,-185,-190,-196,-198,-199,-202,-205,-204,-205,-208,-210,-209,-209,-209,-210,-211,-212,-210,-214,-216,-218,-217,-219,-219,-223,-224,-226,-228,-228,-230,-230,-231,-234,-238,-240,-241,-239,-240,-243,-246,-249,-252,-253,-253,-253,-253,-253,-251,-254,-258,-258,-260,-261,-260,-262,-264,-267,-269,-269,-271,-274,-270,-269,-275,-275,-275,-272,-275,-279,-278,-278,-277,-277,-275,-272,-271,-269,-267,-266,-265,-265,-265,-258,-255,-253,-255,-254,-254,-254,-245,-242,-246,-250,-250,-250,-245,-260,-268,-281,-276,-269,-261,-269,-260,-250,-243,-237,-226,-223,-215,-208,-201,-197,-201,-203,-209,-219,-240,-242,-236,-229,-207,-188,-181,-171,-159,-162,-171,-179,-204,-222,-219,-237,-226,-234,-255,-245,-232,-254,-254,-248,-236,-221,-216,-215,-223,-219,-209,-217,-225,-227,-225,-221,-216,-215,-216,-229,-233,-238,-237,-230,-219,-218,-218,-226,-231,-224,-222,-219,-216,-218,-216,-223,-215,-207,-204,-205,-202,-188,-176,-167,-162,-162,-165,-162,-152,-149,-145,-141,-138,-135,-132,-132,-132,-134,-124,-123,-126,-115,-110,-109,-109,-108,-112,-106,-103,-101,-95,-93,-90,-92,-99,-104,-109,-112,-111,-112,-120,-145,-166,-189,-196,-194,-194,-199,-201,-187,-177,-171,-164,-159,-163,-153,-149,-130,-114,-93,-81,-60,-61,-74,-85,-84,-111,-140,-152,-120,-94,-114,-154,-142,-100,-83,-103,-117,-132,-158,-178,-195,-204,-224,-238,-232,-216,-199,-192,-197,-209,-215,-215,-220,-218,-219,-228,-223,-214,-210,-201,-199,-201,-176,-174,-174,-182,-188,-158,-131,-115,-104,-101,-97,-100,-98,-97,-98,-97,-103,-103,-99,-100,-99,-100,-108,-107,-101,-102,-102,-101,-100,-100,-103,-106,-104,-102,-95,-104,-101,-97,-95,-70,-46,-25,-19,-16,-5,-26,-39,-50,-61,-66,-73,-80,-77,-78,-77,-73,-81,-80,-80,-80,-79,-72,-65,-59,-56,-58,-43,-29,-29,-27,-31,-39,-29,-23,-33,-26,-15,-10,-13,-14,-13,-4,7,1,-6,-8,4,5,-7,6,-5,-3,7,18,10,16,32,47,39,33,28,30,42,48,49,45,47,45,50,55,60,64,67,69,69,68,72,78,83,82,80,81,83,83,80,80,95,111,113,113,110,103,102,98,97,95,95,96,104,103,97,105,108,113,116,118,125,135,140,138,133,133,137,143,148,149,141,133,129,123,108,87,70,81,102,116,112,117,117,118,119,123,131,141,147,151,160,169,176,183,184,191,197,209,214,218,231,239,251,258,261,268,276,291,290,296,307,323,343,369,393,422,462,489,510,524,522,521,516,484,451,441,434,468,505,536,548,556,558,556,562,560,551,557,574,591,587,598,628,659,682,687,702,722,737,746,756,782,782,788,798,814,793,821,858,879,880,851,797,778,783,795,818,841,842,853,851,842,807,773,762,769,773,759,715,674,654,659,675,705,724,782,798,821,868,887,918,963],[317,315,312,310,305,296,288,280,272,264,257,249,242,234,227,233,238,243,248,253,253,253,254,255,257,253,247,240,233,226,219,211,206,201,196,191,187,186,185,183,180,179,180,181,183,182,181,184,190,195,199,202,204,204,203,202,200,197,190,177,168,159,151,143,136,130,123,113,105,100,95,96,99,102,104,105,105,104,103,102,100,99,97,96,93,90,85,79,76,74,74,75,77,75,59,47,51,54,42,41,44,45,47,54,56,54,32,12,-6,-19,-32,-41,-35,-32,-35,-40,-46,-52,-58,-66,-72,-61,-47,-30,-11,0,10,22,34,36,29,13,-1,-14,-27,-38,-48,-53,-59,-71,-83,-94,-104,-111,-116,-121,-125,-129,-137,-137,-139,-139,-137,-134,-135,-145,-155,-164,-169,-177,-187,-191,-195,-197,-203,-203,-204,-211,-227,-240,-245,-253,-253,-255,-260,-265,-270,-275,-277,-278,-282,-285,-289,-292,-294,-297,-299,-301,-307,-314,-317,-319,-320,-322,-323,-326,-338,-348,-353,-359,-364,-370,-366,-363,-360,-359,-362,-366,-366,-364,-363,-366,-368,-373,-380,-387,-390,-386,-382,-380,-384,-387,-392,-397,-396,-393,-396,-415,-423,-425,-428,-420,-416,-412,-407,-401,-402,-407,-404,-390,-394,-393,-396,-383,-381,-374,-366,-361,-366,-380,-388,-381,-380,-384,-395,-398,-398,-404,-412,-423,-417,-419,-425,-431,-423,-423,-431,-424,-418,-420,-423,-417,-413,-413,-406,-395,-387,-401,-406,-406,-408,-404,-399,-397,-404,-417,-420,-424,-431,-432,-428,-428,-427,-411,-393,-391,-392,-391,-395,-396,-399,-405,-406,-407,-401,-388,-380,-373,-370,-372,-374,-377,-385,-385,-386,-384,-386,-386,-392,-402,-414,-410,-392,-380,-362,-353,-353,-351,-359,-372,-388,-387,-384,-380,-365,-354,-345,-346,-353,-356,-348,-341,-339,-340,-339,-340,-358,-382,-392,-388,-375,-362,-356,-356,-355,-357,-355,-352,-356,-348,-339,-332,-326,-324,-322,-318,-312,-307,-305,-305,-312,-311,-306,-307,-307,-311,-322,-317,-308,-297,-296,-297,-301,-310,-309,-302,-295,-298,-300,-304,-289,-277,-274,-277,-279,-269,-265,-261,-256,-249,-244,-239,-235,-231,-226,-220,-215,-215,-216,-216,-217,-223,-220,-218,-216,-224,-235,-222,-200,-184,-181,-173,-164,-158,-149,-142,-135,-126,-121,-116,-104,-108,-104,-104,-109,-114,-125,-125,-128,-127,-130,-125,-131,-135,-136,-138,-142,-141,-138,-118,-100,-92,-90,-88,-94,-99,-104,-99,-91,-84,-85,-88,-96,-108,-119,-117,-109,-114,-125,-143,-148,-150,-156,-163,-152,-154,-157,-142,-126,-113,-109,-110,-106,-100,-98,-95,-98,-93,-87,-82,-87,-96,-88,-86,-84,-82,-76,-78,-79,-79,-78,-76,-90,-91,-89,-87,-85,-77,-73,-70,-68,-65,-60,-49,-36,-43,-58,-51,-47,-44,-40,-39,-40,-41,-38,-38,-34,-30,-25,-20,-17,-13,-14,-14,-4,-5,-4,0,5,12,11,14,15,16,19,22,26,29,30,40,45,50,54,56,53,52,55,58,65,71,69,62,64,64,63,63,75,89,99,104,109,114,119,123,128,133,137,142,147,150,151,153,154,155,156,158,161,164,168,172,174,175,175,175,175,175,177,179,182,185,187,189,187,194,198,201,201,200,200,202,202,207,212,204,204,206,207,214,220,226,231,234,233,232,232,233,234,237,236,234,231,233,238,245,250,249,248,244,239,233,227,219,210,204,198,196,193,204,217,219,220,221,222,227,237,247,257,266,277,289,302,316,327,330,327,324,321,319,323,324,324,323,321,319,316,314,312,311,309,306,303,299,297,297,296,296,297,301,305,306,311,315,318,318,315,311,307,301,299,300,301,302,304,306,311,316,322,328,334,335,336,338,339,341,338,334,330,326,322,319]],Vg={ridges:zg};function Wg(e){const n=new at(new Xt(490,64,42),new Bt({map:$t("kloofendal_48d_partly_cloudy_puresky"),side:fn,fog:!1,depthWrite:!1,color:new ye(1.12,1.28,1.38)}));return n.rotation.y=-1.15,n.renderOrder=-5,e.add(n),e.background=new ye(10935802),e.fog=new _a(13161421,31,103),It("far",{fog:!1},!0),Vg.ridges.forEach((t,o)=>{const i=326-o*53;let r;for(let a=0;a<=t.length;a++){const s=xn*a/t.length,c=Xe(s)*i,f=-We(s)*i,d=t[a%t.length]*i/1e4-rt(c,f),l=[[c,-95-rt(c,f),f],[c,d,f]];if(r){const u=["#a7bac8","#849eac","#678b86"][o],m=t[(a+1)%t.length]-t[(a+t.length-1)%t.length],g=Re(u,1+Math.max(-.11,Math.min(.11,m*.0016)));Fe.face(r[0],l[0],l[1],r[1],["#f2f0dc","#f2f0dc",g,g],"far")}r=l}}),n}function Xg({path:e,width:n},t){const o=n/2;let i=0,r;const a=e.slice(1).map(([m,g],_)=>{const[p,h]=e[_],S=Tt(m-p,g-h);return{x:(h-g)/S,z:(m-p)/S,len:S}}),s=hl(t),c=[-o-s,-o,-o+.135,-o*.69,-o*.52,-o*.32,0,o*.34,o*.52,o*.69,o-.135,o,o+s],f=[.45,.79,1.02,.91,.79,.94,.99,.9,.79,.92,.99,.74,.46],d=fd(t),l=[1.57,1.34,1.08];let u=19;for(let m=0;m<a.length;m++){const[g,_]=e[m],p=a[m],h=Math.ceil(p.len/1.89);for(let S=m?1:0;S<=h;S++){const v=S/h,x=i+p.len*v;let A=p.x,b=p.z;if(S===h&&a[m+1]){const C=a[m+1],U=Math.max(.8,1+p.x*C.x+p.z*C.z);A=(A+C.x)/U,b=(b+C.z)/U}const E=g+p.z*p.len*v,R=_-p.x*p.len*v,M=o,T=(C,U=0,D=d)=>[E+A*C+p.z*U,(D-ld(t,C,M))*Math.min(1,Math.max(0,(o+s-Math.abs(C))/s)),R+b*C-p.x*U],w=c.map((C,U)=>{const D=U<=2||U>=10,I=U===0||U===12,O=V(-1,1)*(I?.064:D?.024:.031)+.023*Xe(x*.91+U*.065)+(I?Math.sign(C)*.056*We(x*.57+U):0),B=(.98+.055*Xe(.86*x+C)+.041*We(x*.36-C*3.9)+V(-.034,.034))*f[U],F=U===1||U===11||I?C:C+O;return{u:F,l:x,point:T(F),color:Re(l,B)}});if(r)for(let C=0;C<w.length-1;C++){const U=C===0||C===w.length-2,D=[r[C],r[C+1],w[C+1],w[C]],I=D.map(B=>B.point),O=U?2.2:5.6;Fe.face(...I,D.map(B=>U?Re([1.32,1.13,.97],V(.94,1.05)):B.color),U?"gravel":"asphalt",null,D.map(B=>[B.u/O,B.l/O]))}if(r&&Tt(E,R)<121)for(const C of[-1,1]){const U=C*M;for(let D=0;D<7;D++){const I=-D*p.len/(h*7),O=V(.02,.105),B=U+C*(.032*Xe(x*5.73+D)+V(-.034,.03)),F=B-C*O,j=B+C*V(.02,.15);Fe.face(T(F,I,d+.002),T(j,I+.08,d+.002),T(j,I-.179,d+.002),T(B,I-.084,d+.002),Re([.82,.76,.64],V(.8,1.38)),"gravel",[.13,.162])}}if(V()<.105&&S>0){let C=V(-.72,.72)*o,U=-.65;const D=V(-.4,.4);for(let I=0;I<10;I++){const O=Math.min(o-.07,Math.max(-o+.07,C+V(-.126,.13)+D*.23)),B=U+V(.055,.214),F=V(.003,.014);Fe.face(T(C-F,U,d+.002),T(C+F,U,d+.002),T(O+F,B,d+.002),T(O-F,B,d+.002),"#383839","cracks"),C=O,U=B}}if(S%2===0)for(let C=0;C<2;C++){const U=(V()>.5?-1:1)*(o+V(-.22,.58)),[D,I,O]=T(U,V(-.54,.54),d+.008),B=V(.008,.046);Dt(D,O)<-.28||Fe.face([D-B,I,O],[D,I+.005,O+B*.6],[D+B,I,O-B*.55],null,Qt(["#827767","#69635c","#a39888","#544e42"]),"leaf")}if(x>u&&(u=x+36,Tt(E,R)>137)){const[C,,U]=T(M+1.42);if(Dt(C,U)>.28&&!wt(C,U,.4)){const D=new qe(C,U,Math.atan2(-p.x,-p.z));D.post(0,0,.102,6.2,"#928473",6),D.block(0,0,.19,.19,6.2),D.rod([0,5.6,0],[0,6,1.72],.045,.04,"#534e43",5),D.box(0,5.99,1.8,.43,.12,.62,"#494b49"),ka(D,0,1.8,5.9)}}r=w}i+=p.len}}function Kg(e){const t=56/Gr;for(let o=-Ki;o<Ki;o+=56)for(let i=-Ki;i<Ki;i+=56){if(o>=560||i<-560||o<-560||i>=560)continue;const r=[],a=[],s=[],c=[],f=[];for(let u=0;u<=t;u++)for(let m=0;m<=t;m++){const g=o+m*Gr,_=i+u*Gr,p=fl(g,_),h=1/Math.hypot(p.x,1,p.z),S=.86+.14*We(.123*g+.059*_)+.06*Xe(.33*_)*Xe(.22*g);r.push(g,Tt(g,_)>576?nn(g,_):rt(g,_),_);const v=Math.min(1,Math.max(0,(Math.hypot(p.x,p.z)-.075)*6.6));a.push((1.18+.2*v)*S,(1.33-.19*v)*S,(.97-.23*v)*S),s.push(g/6.08,-_/6.08),f.push(-p.x*h,h,-p.z*h);const x=m+u*(t+1);m<t&&u<t&&!cd(g,_)&&c.push(x,x+t+1,x+1,x+t+1,x+t+2,x+1)}const d=new qt;for(const[u,m,g]of[["position",r,3],["normal",f,3],["color",a,3],["uv",s,2]])d.setAttribute(u,new Nn(m,g));d.setIndex(c),d.computeBoundingSphere();const l=new at(d,Ze.grass);l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.name="grass",e.add(l),uo.push([l,"grass"])}}function jg(e){It("cracks"),Kg(e);const n=new Map;for(const{x:o,z:i,n:r,step:a}of ad){const s=Math.floor(o/16)*2048+Math.floor(i/16);n.has(s)||n.set(s,{v:[],color:[],uv:[],index:[]});const{v:c,color:f,uv:d,index:l}=n.get(s),u=c.length/3;for(let m=0;m<=r;m++)for(let g=0;g<=r;g++){const _=o+g*a,p=i+m*a,h=Sn(_,p),S=Math.min(1,-Math.min(0,h)*4),v=Math.min(1,Math.max(0,h)*2),x=Math.min(1,Math.hypot(Sn(_+.125,p)-Sn(_-.125,p),Sn(_,p+.125)-Sn(_,p-.125))*4.2);c.push(_,Tt(_,p)>576?nn(_,p):rt(_,p),p),d.push(_/6.08,-p/6.08);const A=.86+.14*We(.123*_+.059*p)+.06*Xe(.33*p)*Xe(.22*_);f.push(A*(1.18-S*.94+v*.14+x*.21),A*(1.33-S*.94-v*.26-x*.22),A*(.97-S*.56-v*.06-x*.24));const b=u+m*(r+1)+g;g<r&&m<r&&l.push(b,b+r+1,b+1,b+r+1,b+r+2,b+1)}}for(const{v:o,color:i,uv:r,index:a}of n.values()){const s=new qt;for(const[f,d,l]of[["position",o,3],["color",i,3],["uv",r,2]])s.setAttribute(f,new Nn(d,l));s.setIndex(a),s.computeVertexNormals(),s.computeBoundingSphere();const c=new at(s,Ze.grass);c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.name="grass",e.add(c),uo.push([c,"grass"])}Ug(Gs),Gs.forEach((o,i)=>{i>1&&Xg(o,i)});const t=Math.ceil(vi*xn/2.32);for(let o=0;o<t;o++){const i=o*xn/t;sd(vi*Xe(i),vi*We(i))>.1||new qe((vi-.18)*Xe(i),(vi-.18)*We(i),i).ground(0,0,1.45,.16,"#ffcd75","solid",.068)}}function Yg(e,n,t){const o=new rd(15199999,15850176,1.26),i=new Oa(16773082,3.15);e.add(o,i,i.target),i.castShadow=!0;const r=19;Object.assign(i.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:113}),i.shadow.mapSize.setScalar(1024),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-25e-5,i.shadow.normalBias=.025,i.shadow.radius=2,n.shadowMap.type=Ia,n.shadowMap.enabled=!0,n.shadowMap.autoUpdate=!1;let a=1e3,s=1e3;return(c,f,d,l=!1)=>{o.color.copy(d.ambient),o.groundColor.copy(d.ground),o.intensity=d.hemi,i.color.copy(d.sun),i.intensity=d.power,!(!l&&Tt(c-a,f-s)<5)&&(a=c,s=f,i.position.set(c,tt(c,f),f).addScaledVector(d.dir,57),i.target.position.set(c,tt(c,f),f),n.shadowMap.needsUpdate=!0)}}function qg(e,n=_n.maps,t=!0){return n.source==="reconstruction"?"":n.source!=="google"?"Sumber peta tidak dikenali.":n.key.trim()?!n.surveyed||!Number.isFinite(n.altitude)?"Cakupan permukaan atau tinggi survei belum terverifikasi.":e?t?"":"Google 3D memerlukan internet.":"Google 3D memerlukan WebGL 2.":"Kunci Map Tiles API belum diisi."}function Nc(e){return e===401||e===403||e===400?"Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.":e===429?"Kuota Google Maps habis.":e===408?"Waktu tunggu peta Google habis.":"Data 3D Google gagal dimuat. Periksa koneksi dan cakupan."}async function $g(e,n,t,o,i){const r=()=>new Promise(k=>requestAnimationFrame(()=>k())),a=async k=>{o(k),await r()},s={antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"},c=document.createElement("canvas").getContext("webgl2"),f=c?.getExtension("WEBGL_debug_renderer_info"),d=f&&/SwiftShader|llvmpipe|softpipe|software/i.test(c.getParameter(f.UNMASKED_RENDERER_WEBGL));c?.getExtension("WEBGL_lose_context")?.loseContext();const l=d&&_n.maps.source!=="google"?null:e.getContext("webgl2",s),u=l?new em({canvas:e,context:l,...s}):null,m=u??(await ks(async()=>{const{software:k}=await import("./cpu-CaShckYB.js");return{software:k}},__vite__mapDeps([0,1,2]),import.meta.url)).software(e),g=new ud,_=new No(55,1,.055,2850);await a("Membentuk jalan dan permukaan tanah…");const p=u?om(Ze,uo,e):null,h=Tm(g,e);dd();const S=Wg(g),v=Yg(g,m);jg(g),Ko(10876),Ig(),Dg(),Cg(),So(g),await a("Menempatkan bangunan dan penghalang…"),Ko(126483),await h,Rg(),wg(),Z2(),So(g),Ko(84679),await a("Menata pohon pisang, kelapa dan semak…"),Fg(),So(g),await a("Menyiapkan jalan dan rumah hingga 500 m…"),Ko(81481),Tg(),So(g),await a("Menyiapkan kebun dan lampu jalan…"),Ko(42361),Bg(),So(g),await a("Merapikan bahu jalan dan rumput…"),Hg(),So(g),Ko(19771),Gg(),So(g),wm(e,!!u);const x=await p;c2(uo);const A=ng(g,S,v,u),b=Km(g,u),E=Nm(u,g,S);await a("Menata Kali Logawa dan batuan sungai…");const R=await zm(g,!!u,a);let M=!1;function T(k){M=k}Reflect.get(Ze,"far").depthWrite=!1;const w=uo.filter(([,k])=>k==="far").map(([k])=>k);await a("Memuat karakter dan animasi…");const C=await Y2((k,oe)=>({x:tt(k+.5,oe)-tt(k-.5,oe),z:tt(k,oe+.5)-tt(k,oe-.5)})),U=i2(g,C.pedestrian);g.add(C.root);const D=g.children.find(k=>k instanceof Oa),I=pd(u,g,D);let O={k:1,good:0},B=1,F=60,j=1/0,ie=1/0,ae=-1,re=!1,Ee=0,K=0;const ee=matchMedia("(prefers-reduced-motion: reduce)");let te,ne=4/3,ve=!1,Z;function ue(k,oe){Z={fov:kr(k,oe).fov,bias:k.y-tt(k.x,k.z)-_n.camera.eye,x:k.x,z:k.z,zoom:n.zoom,portrait:oe<1}}function He(k,oe=4/3,ge=!1){ve=ge,k&&(Z=void 0);const xe=!!te!=!!k||oe!==ne;te=k,ne=oe,xe&&(j=1/0,Se())}function Be(){const k=_.aspect<=1;Z&&(!n.firstPerson||n.zoom!==Z.zoom||n.riding||re)&&(Z=void 0);const oe=te?kr(te,ne).fov:!re&&n.portrait?k?47:33:re?k?77:Math.min(76,360/Math.PI*Math.atan(1.072/_.aspect)):n.firstPerson?Z&&Z.portrait===k?Z.fov:(k?81:69)+(n.zoom-_n.camera.distance)*5:k?64:55;_.fov!==oe&&(_.fov=oe,_.updateProjectionMatrix())}let Pe=_n.reference.junction,N=_n.reference.heading,Qe=_n.reference.tilt;function ke(k,oe){re&&(N-=k*.13,Qe=Math.max(-62,Math.min(64,Qe+oe*.117)))}function ze(k,oe=_n.reference){Pe=oe.junction,N=oe.heading,Qe=oe.tilt,re=k,j=1/0,Se()}function Se(){if(te){const xe=document.getElementById("stage").getBoundingClientRect(),pe=Math.min(xe.width,xe.height*ne);for(const Oe of[e,document.getElementById("weatherFX")])Object.assign(Oe.style,{inset:"auto",left:xe.left+(xe.width-pe)/2+"px",top:xe.top+(xe.height-pe/ne)/2+"px",width:pe+"px",height:pe/ne+"px"})}else for(const xe of[e,document.getElementById("weatherFX")])for(const pe of["inset","left","top","width","height"])xe.style.removeProperty(pe);const k=e.clientWidth||innerWidth,oe=e.clientHeight||innerHeight;_.aspect=k/oe,Be(),_.updateProjectionMatrix();const ge=_n.quality[t];"setMotionBudget"in m&&m.setMotionBudget(t==="Tinggi"?282e3:t==="Sedang"?76e3:73500),B=u?gd(t,k,oe,devicePixelRatio)*O.k:Math.min(ge.ratio,devicePixelRatio),m.setPixelRatio(B),m.setSize(k,oe,!1)}function et(k){j=1/0,t=k,O={k:1,good:0};const oe=_n.quality[k];if(B=Math.min(devicePixelRatio,oe.ratio),F=u?oe.detail:Math.min(oe.detail,36),u){const ge=Reflect.get(Ze,"teras");ge.bumpMap=k==="Rendah"?null:ge.map,ge.bumpScale=.006;const xe=D.shadow;xe.map?.dispose(),xe.map=null,xe.mapSize.setScalar(oe.shadow||512),u.shadowMap.enabled=!0,u.shadowMap.type=k==="Rendah"?Ua:Ia,u.shadowMap.needsUpdate=!0,g.traverse(pe=>{pe instanceof at&&(pe.material.needsUpdate=!0)})}g.fog instanceof _a&&(g.fog.far=k==="Rendah"?98:k==="Sedang"?122:139),Se()}et(t),addEventListener("resize",Se);const Ce=uo.filter(([,k])=>k!=="far");function L(k){if(!(Math.hypot(j-k.x,ie-k.z)<2)){j=k.x,ie=k.z;for(const[oe,ge]of Ce){const xe=oe.geometry.boundingSphere,pe=ge==="verge"||ge==="litter"?Math.min(F,u?t==="Tinggi"?55:38:24):["meadow","meadowSoil","leaf","shadow","vehicle","cracks"].includes(ge)?F:u?t==="Rendah"?98:t==="Sedang"?122:146:91;oe.visible=Math.hypot(xe.center.x-k.x,xe.center.z-k.z)<pe+xe.radius}}}let y;const W=qg(!!u,_n.maps,navigator.onLine);function J(k){g.add(C.root),y?.dispose(),y=void 0,i(k+" Menggunakan rekonstruksi.")}if(W)J(W);else if(_n.maps.source==="google"&&u){await a("Menghubungkan Google Maps…");try{y=(await ks(async()=>{const{createStream:k}=await import("./tiles-DMut3DjJ.js");return{createStream:k}},__vite__mapDeps([3,1,2]),import.meta.url)).createStream(u,_,o),y.scene.add(C.root)}catch{J(Nc())}}const se=()=>{y&&J("Koneksi terputus.")};addEventListener("offline",se);let Q=0,be=0;function de(k,oe){Be();const ge=te??(re?Pe:n);if(C.root.visible=!re&&!te,te){const X=kr(te,ne).heading*Math.PI/180;_.position.set(te.x,te.y,te.z),_.lookAt(te.x+Math.sin(X),te.y+Math.tan(te.tilt*Math.PI/180),te.z-Math.cos(X))}else if(re){const X=N*Math.PI/180;_.position.set(ge.x,tt(ge.x,ge.z)+2.26,ge.z),_.lookAt(ge.x+Math.sin(X),_.position.y+Math.tan(Qe*Math.PI/180),ge.z-Math.cos(X))}else if(n.portrait){C.update(n,k,!1);const X=n.facing+n.orbit,fe=n.y+(n.riding?1.628:1.596),le=n.portraitZoom;_.position.set(n.x+Math.sin(X)*le,fe+n.portraitTilt*le,n.z-Math.cos(X)*le),_.lookAt(n.x,fe,n.z)}else if(n.firstPerson){Ee=n.stride*Math.PI*2,K+=(Math.min(1,n.speed/1.55)-K)*(1-Math.exp(-16*k));const X=n.eyePose(Ee,ee.matches||K<.01?0:K);if(Z?.bias){const fe=Math.hypot(n.x-Z.x,n.z-Z.z),le=Z.bias*Math.max(0,1-fe/1.6);X.y+=le,X.ty+=le,fe>1.6&&(Z.bias=0)}_.position.set(X.x,X.y,X.z),_.lookAt(X.tx,X.ty,X.tz),C.update(n,k,!0)}else{const X=n.camera(k,_.aspect);if(_.position.set(X.x,X.y,X.z),!ee.matches&&!X.hide){const fe=Math.min(1,n.speed/1.53)*(1-n.prone)*(n.riding?0:1),le=n.stride*Math.PI*2,Ge=.024*Math.sin(le)*fe+(n.cinema?.008*Math.sin(oe*2.83):0);_.position.x+=Math.cos(n.lookYaw)*Ge,_.position.z+=Math.sin(n.lookYaw)*Ge,_.position.y+=.019*fe*Math.sin(2*le)+(n.cinema?.008*Math.sin(oe*2.1):0)}_.lookAt(X.tx,X.target,X.tz),C.update(n,k,X.hide)}if(y){try{if(y.update())return m.render(y.scene,_),!0}catch(X){J(X instanceof Error&&/^(Akses|Kuota|Waktu|Data)/.test(X.message)?X.message:Nc())}if(y)return!1}const xe=M&&!te&&!re,pe=xe&&n.z<-525;if(xe){C.root.visible=!1;const X=n.x>Ft.x-70&&n.z>-180,fe=X?Ft.x+tn(n.z-Ft.z-34):n.x,le=n.z-(X?34:0),Ge=pe?162:X?42:66,mt=n.lookYaw+.22*Math.sin(oe*.08);_.position.set(fe-Ge*Math.sin(mt),n.y+Ge*(.78+n.lookPitch*.44),le+Ge*Math.cos(mt)),_.lookAt(fe,n.y+2,le)}L(ge);for(const X of w)X.renderOrder=-4,X.visible=_.position.y<70,X.position.copy(_.position),X.updateMatrix();_.updateMatrixWorld();const Oe=A(ge,_,oe,t,re);if(g.fog instanceof _a){const X=ul(Oe.fog,t),fe=Math.min(1,Math.max(0,(Math.hypot(ge.x,ge.z)-470)/110));g.fog.near=X.near,g.fog.far=xe?Math.max(X.far,pe?440:235):X.far+(165-X.far)*fe*(1-Oe.fog)}x?.(Oe.water),R(_,Oe,oe,xe),ym(ge,oe,Oe,t,!!u),b(ge,oe,Oe,t),U(te?{x:te.x,z:te.z,cinema:!1}:n,_,k,Oe,re||!!te&&!ve,!!te&&ve),_d(ge,_,Oe,!re&&(te?ve:ar.life)),C.shadows(Oe.dir,Oe.shadow,Oe.day),u&&oe-ae>(t==="Tinggi"?.1:t==="Sedang"?.24:.45)&&(u.shadowMap.needsUpdate=!0,ae=oe),S.position.copy(_.position);const je=te||re?1:O.k,lt=je<.84?"Rendah":t,G=!!u&&ar.natural,me=E.update(_,Oe,oe,lt,G&&ar.reflections&&je>.67);let $="off";if(I&&G?$=I.draw(g,_,Oe,lt,B,ee.matches?0:n.turning,je>.67):m.render(g,_),e.dataset.mirror!==me&&(e.dataset.mirror=me),e.dataset.light!==$&&(e.dataset.light=$),u&&!te&&!re&&oe>1&&(Q+=k,be++,Q>2.4)){const X=O.k;O=vd(X,be/Q,O.good),Math.abs(O.k-X)>.001&&Se(),Q=0,be=0}return!0}await a("Memeriksa material dan jalur awal…");let Le;const Ne=await Promise.race([Promise.all(Ul).then(()=>!0),new Promise(k=>Le=window.setTimeout(()=>k(!1),9500))]);for(clearTimeout(Le),(!Ne||Dl.length)&&i("Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh."),await a("Menyiapkan tampilan 3D…");!de(.016,0);)await r();return n.connected=!y,n.ready(),{draw:de,aerial:T,studyView:ze,filmView:He,matchView:ue,panStudy:ke,change:et,get mode(){return y?"Google Maps 3D":"Rekonstruksi · Perkiraan"},get credits(){return y?.credits()},backend:u?"WebGL 2":"Canvas CPU",diagnostics(){const{blocked:k}=hd();return{blocked:k,obstacles:md.length,ground:tt(n.x,n.z)}},dispose(){removeEventListener("resize",Se),removeEventListener("offline",se),C.dispose(),g.add(C.root),y?.dispose(),g.traverse(k=>{(k instanceof at||k instanceof Fa)&&(k instanceof Na&&k.dispose(),k.geometry.dispose(),k.material.map?.dispose(),k.material.normalMap?.dispose(),k.material.roughnessMap?.dispose(),k.material.dispose())}),uo.length=0,I?.dispose(),E.dispose(),D.shadow.dispose(),u?.dispose(),g.clear()}}}const Jg=Object.freeze(Object.defineProperty({__proto__:null,createWorld:$g},Symbol.toStringTag,{value:"Module"}));export{p2 as G,em as W,Qg as e,Nc as m,Jg as w};
